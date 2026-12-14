# Mobile Platform Constraints for a Third-Party Photo Backup / Gallery App (iOS + Android, as of Dec 2026)

Research date: 2026-12-14. Version context: iOS 26 shipped Sept 2025; iOS 26.1 added PhotoKit's Background Resource Upload extension; Apple docs now reference iOS 27 (the 2026 release), which adds an async replacement protocol. Items marked [OLDER] predate 2025. One host (webkit.org) could not be reached from the research environment, so WebKit primary sources on PWA storage were not verified.

## 1. iOS background execution for automatic backup

### Takeaway
The big change: since iOS 26.1 Apple offers a purpose-built, system-scheduled **PhotoKit Background Resource Upload extension**. The system runs the uploads for you, even with the device locked, and pulls iCloud-only originals itself. It is the first "real" background-backup API for third parties. But it is new and buggy (regressions in 26.2, reports that it never schedules when iCloud Photos is on in 26.4), and it is awkward for self-hosted servers: the base URL is fixed in Info.plist and the request body is the raw file. Everything else (BGProcessingTask, BGAppRefreshTask, background URLSession, geofence wakeups, BGContinuedProcessingTask) is best-effort or needs the user to start it.

### Cited Findings
**PhotoKit Background Resource Upload extension (iOS 26.1+, revised in iOS 27)**
- The system manages uploads on the app's behalf and processes them "even when people switch to other apps or lock their devices". It schedules work based on network, power state and device activity. — [Apple: Uploading asset resources in the background](https://developer.apple.com/documentation/photokit/uploading-asset-resources-in-the-background)
- iOS 26.1 has `PHBackgroundResourceUploadExtension`. iOS 27 / macOS 27 add the async `PHBackgroundResourceUploadJobExtension` and deprecate the 26.1 class. It is not available in the Simulator. — [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)
- Requirements:
  - Extension point `com.apple.photos.background-upload`.
  - A required Info.plist key `BackgroundUploadURLBase`, which is the base URL of the upload server and is used "for network access validation".
  - **Full** library access (`.readWrite` must be `.authorized`, so Limited access is not enough) before the host app calls `setUploadJobExtensionEnabled(true)`.
  - Source: [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)
- How jobs work:
  - Each `PHAssetResource` is one job, with a destination `URLRequest` that can carry an auth header and metadata headers.
  - The system enforces an inflight job limit (`limitExceeded`). Apps must acknowledge completed or failed jobs, and they can retry with a new destination (for example, a refreshed token).
  - Server response headers are exposed to the extension.
  - Change tracking uses `fetchPersistentChanges(since:)` with a token, and the system can prune that history (`persistentChangeTokenExpired`).
  - The system can terminate the extension at any time, and a per-invocation runtime limit applies in production.
  - Source: [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)
- Resumable uploads use the draft IETF "Resumable Uploads for HTTP" protocol. The server must answer an `OPTIONS` preflight with `Upload-Limit` and send a `104 Upload Resumption Supported` interim response. Without this support, interrupted uploads restart from the beginning. — [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)
- iCloud-optimized assets: per Apple DTS, the extension "automatically downloads resources from iCloud Photos when they are not stored locally". Downloads can fail, for example when storage is full, so check `job.error`. There are also "download-only" jobs, whose downloaded files the system may purge. — [Apple Dev Forums 819034](https://developer.apple.com/forums/thread/819034); [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)
- Photos controls scheduling, and the host app's own background activity does not affect it (DTS). — [Apple Dev Forums 809775](https://developer.apple.com/forums/thread/809775)
- Reported bugs:
  - iOS 26.2: jobs are created but never upload, while the same setup worked on 26.1. — [Forums 815316](https://developer.apple.com/forums/thread/815316)
  - iOS 26.4: the extension is never invoked when iCloud Photos is enabled, but works when it is disabled. No Apple reply was found. — [Forums 822256](https://developer.apple.com/forums/thread/822256)
  - iOS 27 adds Settings > Developer > "Resource Upload Test Mode" to make testing easier. — [Forums 819035](https://developer.apple.com/forums/thread/819035)
- Why Immich has not adopted it (contributor PoC, Dec 2025):
  1. The upload URL is hardcoded in Info.plist, but each self-hosted instance has its own URL.
  2. The body is only the raw asset bytes, while Immich's `/api/assets` expects multipart form fields (`deviceAssetId`, `deviceId`).
  - Workarounds discussed: a 307-redirect proxy; a header-based metadata endpoint; and the finding that `BackgroundUploadURLBase` only checks connectivity and need not match the real server, which is an unofficial hack.
  - The maintainer said it is "not likely to be added soon". The third-party iOS client "YAIIU" reportedly uses it.
  - Source: [Immich discussion #23245](https://github.com/immich-app/immich/discussions/23245); see also [#23583](https://github.com/immich-app/immich/discussions/23583) and [#23358](https://github.com/immich-app/immich/discussions/23358)

**BGContinuedProcessingTask (iOS 26.0+)**
- The task "starts in the foreground and can continue running in the background". The system shows progress in a Live Activity, and the user can cancel it. The system may terminate it under resource constraints and prioritizes killing tasks that show little progress, so apps must report progress. — [Apple: BGContinuedProcessingTask](https://developer.apple.com/documentation/backgroundtasks/bgcontinuedprocessingtask); [WWDC25 session 227](https://developer.apple.com/videos/play/wwdc2025/227/)
- Developer reports:
  - The task expired after the device locked even though an S3 upload was still running (iOS 26.1). — [Forums 796138](https://developer.apple.com/forums/thread/796138)
  - Tasks expire unpredictably. — [Forums 805554](https://developer.apple.com/forums/thread/805554)
  - It did not work on the initial iOS 26 release. — [Forums 801126](https://developer.apple.com/forums/thread/801126)
  - CPU/ML work ran 4–5× slower in the background. — [Forums 807957](https://developer.apple.com/forums/thread/807957)

**Legacy techniques ([OLDER] but still in use)**
- Immich docs say iOS manages background tasks and the app "cannot control when the background upload task will run". The more often the user opens the app, the more often background tasks run. — [Immich docs: automatic backup](https://docs.immich.app/features/automatic-backup); [mobile backup](https://docs.immich.app/features/mobile-backup)
- Immich issues:
  - The app claimed Background App Refresh was off when it was on. — [#8611](https://github.com/immich-app/immich/issues/8611)
  - Sync/backup got stuck (server 2.0.1). — [#22661](https://github.com/immich-app/immich/issues/22661)
- Third-party guidance from April 2026: iPhone background uploads "do not run continuously the way they can on Android", so do bulk imports in the foreground. — [PixelUnion blog](https://pixelunion.eu/blog/2026/04/immich-background-backup/)
- PhotoSync's approach:
  - Geofence ("arrive at location") wakeups need "Always" location permission. They use cell/Wi-Fi positioning accurate to about 150 m and fire only when the user arrives from elsewhere.
  - Each background run gets about **3 minutes**. PhotoSync sends a notification 30 s before the end so the user can foreground the app.
  - Other triggers: a charging trigger and a time-of-day trigger (time-of-day runs only while charging, and the app must be in the recent-apps list).
  - Sources: [PhotoSync: location trigger](https://www.photosync-app.com/support/ios/answers/how-do-i-automatically-transfer-photos-when-i-arrive-at-a-pre-selected-location); [PhotoSync: once a day](https://www.photosync-app.com/support/ios/answers/how-do-i-automatically-transfer-photos-once-a-day); [PhotoSync troubleshooting](https://www.photosync-app.com/support/ios/answers/how-to-solve-my-autotransfer-problems-on-ios)

### Inferences
- A late-2026 native iOS app should support two paths:
  - **(a)** The PhotoKit upload extension as the primary automatic-backup path.
  - **(b)** BGContinuedProcessingTask for user-started bulk "back up everything now" runs.
- On top of these, keep opportunistic BGProcessingTask / BGAppRefreshTask work plus a foreground upload.
- For a self-hosted server you control, design the upload API to fit Apple's model:
  - accept a raw-body POST with metadata and auth in headers;
  - implement the IETF resumable-upload draft (OPTIONS + 104);
  - return a server asset ID in a response header.
  - Put a stable relay hostname in `BackgroundUploadURLBase`, or rely on the "connectivity-only" behavior; the latter is unofficial and risky.
- The extension needs Full access. Under Limited access, background backup effectively cannot work.

### Gaps
- No official numbers for the extension's runtime limit, inflight job limit, or real-world throughput.
- I could not confirm whether the iOS 26.4 iCloud-Photos scheduling bug is fixed in iOS 27.
- No primary source found on how Google Photos or Ente achieve iOS background upload in 2026, or whether they adopted the new extension.
- Location "significant-change" hacks are documented only by PhotoSync's own support pages. App Review's stance on location used solely as a wakeup trigger was not verified.

## 2. iCloud "Optimize iPhone Storage": fetching originals, formats, metadata

### Takeaway
When Optimize Storage is on, the originals live only in iCloud, so the app must download each one before uploading it. The new upload extension does this download automatically. Otherwise the app must use `PHAssetResourceManager`/`PHImageManager` with network access allowed. Failures come from low disk space and iCloud throttling.

### Cited Findings
- The upload extension downloads non-local originals itself. Failures, for example from full storage, show up in `job.error`. A developer reported that optimized assets appeared to be "silently skipped", and Apple's reply did not address this directly. — [Forums 819034](https://developer.apple.com/forums/thread/819034)
- Users report iCloud throttling downloads, for example "1 image every 30 seconds" in Photos sync [OLDER, community]. — [Apple Community 254930449](https://origin-discussions2-us-dr-prz.apple.com/thread/254930449)
- Formats:
  - Each `PHAssetResource` is uploaded as a separate job. A Live Photo is therefore at least a photo resource plus a paired-video resource.
  - Edited assets have additional full-size rendered resources alongside the originals.
  - Source: [Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md) (per-resource jobs). The edited/original detail is inferred from the PhotoKit resource model.
- 48 MP DNG (ProRAW) deletes sometimes never call the completion handler, and the confirmation dialog stops appearing afterwards. — [Forums 840122](https://developer.apple.com/forums/thread/840122)

### Inferences
- Back up all resources per asset: the original photo, the paired video, and the adjustment data plus the rendered version when edited. Doing so preserves the Live Photo pairing and allows non-destructive edits to be restored.
- Uploading `PHAssetResource` bytes as-is keeps the original HEIC/HEVC/DNG files and their embedded EXIF/GPS metadata. Exporting through `PHImageManager` re-encodes the image and can strip metadata.
- Pre-flight check: make sure there is enough free space for downloads. On a nearly full phone, the uploader should work in small batches.

### Gaps
- No measured per-asset download speeds or quantified error rates from `PHAssetResourceManager` for 2026.
- No Apple doc fetched this session on `isNetworkAccessAllowed` behavior or on how `PHAssetResourceManager` handles cancellation.

## 3. Deleting from device / "free up space"

### Takeaway
An app can request deletion only through `PHAssetChangeRequest.deleteAssets`. iOS always shows a system confirmation dialog. Deleted items go to Recently Deleted and stay there for about 30 days, still taking space. If iCloud Photos is on, the deletion applies to iCloud and every device. So a third-party app cannot "free up space" on the phone while keeping the photo in iCloud.

### Cited Findings
- `deleteAssets` triggers an "Allow to Delete Photo" system confirmation. A bug reported in 2026 makes later confirmations stop appearing after a 48 MP DNG delete, and a restart fixes it. — [Forums 840122](https://developer.apple.com/forums/thread/840122). On iOS 26, the completion handler sometimes isn't called. — [Forums 806349](https://developer.apple.com/forums/thread/806349)
- Deleted assets move to "Recently Deleted", which "is still holding memory on the device" [OLDER, 2021]. — [Forums 678736](https://developer.apple.com/forums/thread/678736)
- They are purged after 30 days (secondary source). — [classmethod article](https://dev.classmethod.jp/articles/ios8-photo-kit-5/)
- No PhotoKit API can fetch or empty Recently Deleted. — [Forums 719540](https://developer.apple.com/forums/thread/719540)
- Apple's reference describes `deleteAssets` only as "Requests that the specified assets be deleted". — [PHAssetChangeRequest](https://developer.apple.com/documentation/photos/phassetchangerequest)

### Inferences
- A "Free up space" feature must:
  - verify each asset server-side, by checksum, before deleting it;
  - batch deletes so the user sees one confirmation;
  - tell the user to empty Recently Deleted manually.
- If the user has iCloud Photos on, warn them clearly that deleting removes the photo from iCloud and all their devices. That is the intended outcome when migrating off iCloud, and data loss otherwise.
- The safe alternative is to leave "Optimize iPhone Storage" on. Apple already offloads originals that way, but the user keeps paying for iCloud.

### Gaps
- I did not fetch Apple's support page on iCloud Photos deletion propagating to all devices. This is widely known, but not verified this session.

## 4. Exporting a large existing library out of iCloud

### Takeaway
There are four realistic routes:
1. **icloudpd**: scriptable and incremental, preserves originals. It is maintained by volunteers, needs "Access iCloud Data on the Web", and Apple's auth changes break it periodically.
2. **privacy.apple.com**: a data copy (zip archives) or Apple's direct transfer to Google Photos (3–7 days).
3. **Mac Photos / iCloud for Windows** with "Download Originals".
4. **icloud.com**, which is capped at about 1,000 items per selection.

Advanced Data Protection blocks or complicates every web-based route.

### Cited Findings
- **icloudpd**:
  - The README says it is "Looking for MAINTAINER" and is maintained by volunteers. The install section links to v1.36.2.
  - It requires "Access iCloud Data on the Web".
  - With ADP on, the user must either disable ADP or run with `--adp-web-access`; otherwise Apple returns ACCESS_DENIED.
  - Live Photos are saved as separate image and video files. RAW and RAW+JPEG are supported. `--set-exif-datetime` can write the date into EXIF.
  - Modes: copy, sync (`--auto-delete`), and move (`--keep-icloud-recent-days`, which deletes from iCloud).
  - Source: [icloudpd GitHub](https://github.com/icloud-photos-downloader/icloud_photos_downloader)
- icloudpd v1.32.3 (2026-05-29) "fix: restore 2FA for Apple's updated auth flow (2026+) #1322". Earlier in 2026 login broke at the 2FA step. — [newreleases.io v1.32.3](https://newreleases.io/project/github/icloud-photos-downloader/icloud_photos_downloader/release/v1.32.3); [docker-icloudpd #925](https://github.com/boredazfcuk/docker-icloudpd/issues/925)
- **Apple's transfer service** ([Apple 118257](https://support.apple.com/118257); [Google Photos help](https://support.google.com/photos/answer/10502587)):
  - It copies iCloud Photos to Google Photos from privacy.apple.com and takes 3–7 days.
  - It requires 2FA and ADP **off**.
  - It does not transfer shared albums, smart albums, Photo Stream, Live Photos (as Live), or photos not stored in iCloud. It is not continuous.
  - It does not remove anything from iCloud.
  - It is available in more than 240 countries and regions, but not for child or Managed Apple Accounts.
  - Google Photos is the documented destination. **A self-hosted server cannot be a target.**
- **icloud.com**: about a 1,000-item limit per download or delete selection, with reports of incomplete zips (community reports). — [Apple Community 251399855](https://discussions.apple.com/thread/251399855); [256205543](https://discussions.apple.com/thread/256205543)
- **privacy.apple.com "data copy"**: zips of up to 25 GB each (secondary source, unverified). — [EaseUS guide](https://mobi.easeus.com/iphone-data-transfer/download-more-than-1000-photos-from-icloud.html)
- ADP turns off iCloud.com web access by default. — [Apple Platform Security: ADP](https://support.apple.com/guide/security/sec973254c5f/web)

### Inferences
- Recommended migration path for a self-hosted app:
  - Use a Mac with Photos, "Download Originals" enabled, and ample disk, then import the library folder or an export into the server (Immich offers immich-go for this). Alternatively, run icloudpd on the server for an incremental pull.
  - The phone app should only handle new captures plus the local delta.
- Using Google Photos as a waypoint (Apple transfer, then Google Takeout) loses Live Photo pairing and adds JSON-sidecar metadata issues.

### Gaps
- I did not verify the current privacy.apple.com "data copy" format, timing or size limits from Apple directly.
- I did not verify that the iCloud for Windows bulk-download behavior is still current in 2026.
- I could not confirm whether Apple's transfer service added destinations beyond Google Photos by late 2026.

## 5. Android: background work, foreground services, MediaStore, OEM killers

### Takeaway
Android is much more permissive for continuous backup, with three constraints:
1. **dataSync foreground services are capped at 6 h per 24 h** for apps targeting Android 15+.
2. Google pushes apps toward WorkManager and **user-initiated data transfer (UIDT) jobs** (Android 14+).
3. Google Play's Photo & Video Permissions policy requires a declaration to justify broad `READ_MEDIA_IMAGES`/`VIDEO` access. Gallery and backup apps are the intended qualifying case.

OEM battery managers remain the main reliability problem.

### Cited Findings
- Android 15+ targets: dataSync and mediaProcessing foreground services each get 6 h per 24 h, tracked separately. At the limit `onTimeout` fires and the service has a few seconds to `stopSelf()`, or the app crashes with RemoteServiceException. Restarting is blocked (ForegroundServiceStartNotAllowedException) until the user foregrounds the app. Google recommends WorkManager instead. — [Android: FGS timeouts](https://developer.android.com/develop/background-work/services/fgs/timeout)
- UIDT jobs (API 34+):
  - Require the `RUN_USER_INITIATED_JOBS` permission (auto-granted) and `setUserInitiated()`.
  - Are exempt from App Standby Bucket quotas, but can stop when constraints fail or the device runs hot.
  - Have no Jetpack/WorkManager support, so the fallback is a WorkManager foreground worker.
  - Source: [Android: UIDT](https://developer.android.com/develop/background-work/background-tasks/uidt); [Data transfer options](https://developer.android.com/develop/background-work/background-tasks/data-transfer-options)
- Play policy:
  - Persistent or frequent access to photos and videos requires a core use case, for example a gallery or photo manager.
  - Infrequent use must go through the system Photo Picker.
  - A Play Console declaration must explain why the picker is insufficient (apps targeting API 33+).
  - Source: [Play: Photo & Video Permissions](https://support.google.com/googleplay/android-developer/answer/14115180)
- Immich FAQ: background behavior differs by device manufacturer and OS. — [Immich docs](https://docs.immich.app/features/automatic-backup)

### Inferences
- Architecture options:
  - A content-URI–triggered WorkManager job (MediaStore observer) for incremental backup.
  - A UIDT job for big user-started backups on Android 14+.
  - Avoid long-lived dataSync foreground services: the 6 h cap rules out "always-on" sync services.
- Request `ACCESS_MEDIA_LOCATION` to get unredacted GPS EXIF from MediaStore. This comes from general platform knowledge and was not verified this session.
- On Android 14+, users can grant partial access (`READ_MEDIA_VISUAL_USER_SELECTED`). Handle it the way iOS Limited access is handled.
- Deleting on Android 11+ uses `MediaStore.createDeleteRequest` / `createTrashRequest` with a system dialog. This is the analog of iOS and also comes from general knowledge, unverified this session.

### Gaps
- I did not verify Android 16-specific changes (job quota or FGS changes in 2025–2026).
- No current dontkillmyapp.com rankings were fetched.
- I did not verify Play's handling of `MANAGE_EXTERNAL_STORAGE` for backup apps.

## 6. App Store / Play Store review rules

### Takeaway
In the US, apps may link out to web purchases since the May 2025 guideline changes. In Dec 2025 the Ninth Circuit let Apple charge some cost-based commission on linked purchases and sent the rate back to the lower court. Outside the US, digital subscriptions still need IAP unless a regional exception applies (EU DMA, etc.). Self-hosted "bring your own server" clients are common on the App Store (Immich, Nextcloud, etc.).

### Cited Findings
- On May 1, 2025, Apple revised guidelines 3.1.1, 3.1.1(a), 3.1.3 and 3.1.3(a) for the **US storefront**: no entitlement is needed for buttons or links to external purchase. — [MacRumors](https://www.macrumors.com/2025/05/01/apple-updates-u-s-app-review-guidelines-epic/); [9to5Mac](https://9to5mac.com/2025/05/01/apple-app-store-guidelines-external-links/)
- On Dec 11, 2025, the Ninth Circuit affirmed the contempt finding but rejected the total ban on commissions. Apple may charge a commission tied to genuine costs, with the rate remanded. The court also found the total bans on link restrictions overbroad. — [9to5Mac](https://9to5mac.com/2025/12/11/apple-defeats-ban-on-charging-commission-on-linked-out-purchases-from-ios-apps/); [Fenwick](https://www.fenwick.com/insights/publications/ninth-circuit-largely-upholds-ruling-in-epic-v-apple)
- Later events:
  - April 2026: Apple lost a stay bid at the Ninth Circuit. — [MacRumors 2026-04-29](https://www.macrumors.com/2026/04/29/epic-games-wins-reversal-app-store-fee-battle/)
  - A tracker reports SCOTUS denied a stay on 6 May 2026 (unverified against the docket). — [Digital Policy Alert](https://digitalpolicyalert.org/event/39719-us-court-of-appeals-for-the-ninth-circuit-affirmed-contempt-finding-and-remanded-on-commission-rate-in-epic-games-v-apple)

### Inferences
- A free, open-source client for a user's own server needs no IAP. Selling a hosted-storage subscription inside the iOS app needs IAP outside the US, or a US link-out whose commission is still being litigated.
- The PhotoKit upload extension's fixed `BackgroundUploadURLBase` may draw review questions for apps where users enter arbitrary server URLs. This is speculative.

### Gaps
- I did not fetch the current text of App Review Guidelines 3.1.1 / 3.1.3 as of Dec 2026, so the commission rate set on remand is unknown.
- I did not research the EU DMA alternative-payment terms or the status of Japan's MSCA.

## 7. PWA on iOS: viable?

### Takeaway
No, not for backup. iOS web apps get no Background Sync and no PhotoKit access; uploads happen only while the page is open, through file-picker selection. A PWA can still serve as the remote viewing and browsing client.

### Cited Findings
- iOS has no Background Sync API. — [MagicBell PWA iOS guide](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide); [swoff docs](https://swoff.netlify.app/docs/concepts/ios-safari-limitations) (third-party)
- Storage eviction ([OLDER]):
  - The 7-day script-writable storage cap applies to Safari tabs. Home Screen web apps reportedly have their own "days of use" counter, but this is disputed. — [WebKit bug 232302](https://bugs.webkit.org/show_bug.cgi?id=232302); [Apple Forums 710157](https://developer.apple.com/forums/thread/710157); [iTnews 2020](https://www.itnews.com.au/news/apple-cops-flak-for-deleting-local-browser-storage-after-7-days-539833)
  - Quota figures conflict: one source says 50 MB, another says about 20% of disk per origin (60% for home-screen apps).

### Inferences
- Plan a native app, using Swift or Flutter/React Native with native modules for the iOS extension. A PWA or web UI is fine as a secondary viewer, and as the desktop/browser client.

### Gaps
- WebKit's own storage-policy post could not be fetched because webkit.org is blocked in the research environment. The quota figures are unverified.
