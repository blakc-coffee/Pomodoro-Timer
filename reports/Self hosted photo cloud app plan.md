# Build the plumbing Immich leaves out

A photo cloud whose originals live on the user's own PC is buildable in late 2026. It can also beat today's options on most of the listed limitations, but only as a **hybrid**. The home drive holds the originals. A small, end-to-end encrypted cloud layer holds an upload buffer, thumbnails and share copies. A peer-to-peer link with a throttled relay handles everything else. That design takes care of CGNAT, tunnel size caps, the PC being off, sharing with people who have no account, and slow home upload. Single-drive risk is reduced by an automatic encrypted off-site or friend-device copy. The competitive opening is real. **Immich has already won the photo-management feature race** (stable since v2.0.0 in October 2025, v3.x through 2026) ([Immich blog](https://immich.app/blog/v2.0.0-release)), yet it still hands users Docker, networking, backup and iOS upload reliability. No product combines a one-click PC install, built-in NAT traversal with no size cap, reliable iOS upload, an automatic second copy, links for non-users and a free plan. A free tier is affordable if the company stores only thumbnails and relays only a little traffic. By my estimates, such a user costs about a cent or two a month. Full-resolution cloud backup and heavy video relay are what must be paid. Two limits remain no matter what: iOS still decides when background uploads run, and a sleeping PC cannot serve originals. A solo developer can realistically ship a narrow version. The best path is to build the connectivity, upload and backup layer first, possibly as a companion to Immich, rather than another Google Photos clone. Rebuilding the gallery as well is a multi-year job.

## Immich won the gallery; the gaps are install, network, backup and iOS

The self-hosted field is crowded but uneven. **Immich** ships often and well:

- "free up space" on mobile and database backup in v2.5.0 (Jan 2026);
- duplicate resolution in v2.7.0;
- a major v3.0.0 on July 1, 2026;
- people sharing in v3.3.0 (Oct 2026).

Sources: [v2.5.0](https://immich.app/blog/v2.5.0-release); [v3.0.0](https://immich.app/blog/v3.0.0-release); [blog index](https://immich.app/blog?type=post). Families report a good experience once it is running ([HN](https://hn.svelte.dev/item/48761944)). Around it, the alternatives are weaker:

- **PhotoPrism** is "very powerful, but resource intensive" ([esp32.co.uk](https://esp32.co.uk/synology-photos-vs-immich-vs-photoprism-choosing-a-private-photo-library/)).
- **Nextcloud Memories** runs only inside Nextcloud ([hometechops](https://hometechops.com/self-hosting/immich-vs-photoprism-vs-nextcloud)).
- **Plex** has pushed photos into a standalone app that users describe as missing search, timeline, map and downloads ([Plex forum](https://forums.plex.tv/t/plex-photo-app-missing-major-features/921604.md)).
- **Synology QuickConnect** solves remote access, but only for people who buy a Synology NAS, and viewing speed is still capped by home upload bandwidth ([esp32.co.uk](https://esp32.co.uk/synology-photos-vs-immich-vs-photoprism-choosing-a-private-photo-library/)).
- **ZimaOS** and **Umbrel** make Immich a one-click install, but on a dedicated box ([ZimaOS docs](https://www.zimaspace.com/docs/zimaos/sync-photos-with-immich); [CNX Software](https://www.cnx-software.com/2026/04/12/umbrelos-a-debian-based-personal-home-cloud-os-with-a-slick-user-interface/)).

The complaints all sit below the gallery, in the plumbing:

- **Cloudflare Tunnel** rejects request bodies over **100 MB on Free and Pro plans**, which breaks video uploads. Chunking helps only partly ([Immich #13573](https://github.com/immich-app/immich/discussions/13573); [Cloudflare limits](https://developers.cloudflare.com/workers/platform/limits)).
- **Tailscale** avoids both the size cap and CGNAT. The price is a VPN client on every viewing device ([Tailscale CGNAT doc](https://tailscale.com/docs/reference/cgnat-interoperability)), which rules out casual sharing with family.
- **Immich is not a backup.** Commentators call such a server "one drive failure away from data loss" ([TechRepublic](https://www.techrepublic.com/article/news-immich-self-hosted-photo-cloud/)).
- On iOS, Immich's own docs admit the app "cannot control when the background upload task will run" ([Immich docs](https://docs.immich.app/features/mobile-backup)).

Hosted options set the price ceiling. **iCloud+ costs $9.99/month for 2 TB, and Google's 2 TB tier is also $9.99** ([Activepieces](https://www.activepieces.com/blog/icloud-storage-price-2026-every-plan-from-50gb-to-12tb.md)). Ente, the privacy-first rival, offers **10 GB free** and paid tiers up to multi-TB ([Ente help](https://help.ente.io/photos/faq/storage-and-plans)). Amazon Photos gives Prime members unlimited full-resolution photos but only 5 GB of video ([About Amazon](https://aboutamazon.com/news/amazon-prime/how-to-use-amazon-photos-storage)). For the target user, whose iPhone and iCloud are both full, a drive at home replaces a recurring **~$120/year** bill.

History adds a warning. **Lima** had about 80,000 users of its personal cloud device and shut its servers in March 2019 because it was "unable to raise money". Devices kept working locally but lost remote access and sharing ([Lima on Medium](https://medium.com/@MeetLima/this-time-its-goodbye-5573a97be7d4)). Western Digital also ended remote-access apps for its My Cloud line ([WD OS3 EOS](https://www.westerndigital.com/support/software/my-cloud-os/os3/os3-eos)). **Bitcasa** nearly went bankrupt offering unlimited cloud storage that cost more than users paid ([Data Center Knowledge](https://www.datacenterknowledge.com/archives/2014/11/26/unlimited-cloud-storage-nearly-drove-bitcasa-bankruptcy)). Two lessons follow. Never promise company-paid unlimited storage. And design so the product survives the company: open-source clients, a relay users can self-host, and plain files on disk.

| Limitation in existing options | Who suffers from it | How the proposed design addresses it |
|---|---|---|
| PC must be always on | Immich, PhotoPrism, Nextcloud, Plex | Encrypted cloud upload buffer and thumbnail cache, so the phone backs up and browses while the PC sleeps |
| iOS background upload limits | Everyone, including Immich | PhotoKit background upload extension (iOS 26.1+) plus user-started bulk runs; reduced but not eliminated |
| Remote access behind CGNAT | Port forwarding, DIY reverse proxies | Built-in hole punching (iroh or embedded Tailscale) with a vendor relay fallback |
| Tunnel upload size limits | Cloudflare Tunnel (100 MB) | Resumable chunked uploads, sent P2P or directly to object storage, never through a proxy body limit |
| Single-drive backup risk | All self-hosted options | Automatic encrypted, deduplicated backup to B2 or R2, or to a friend's PC; SMART health alerts |
| Setup complexity | Immich, Nextcloud, Ente self-host | One native installer for Windows and macOS with tray icon and autostart; no Docker, SQLite instead of Postgres |
| Sharing with non-users | Tailscale (needs a client) | Encrypted share copy on object storage, opened in a browser with the key in the URL fragment |
| Home upload bandwidth | Synology, Immich, Plex | Previews served from the cloud cache; originals fetched only on demand |

## A hybrid design: originals at home, an encrypted cloud layer for everything else

The central choice is to stop treating the home PC as a server that must always be reachable. Instead it is the **authoritative store**, synchronized through a small cloud layer the company runs. Every other technical decision follows from that.

### Connectivity: direct connections first, a throttled relay as backup

Peer-to-peer connections fail often enough that a relay is mandatory. The first large-scale production measurement of libp2p hole punching found **70% ± 7.1% success** ([arXiv 2604.12484](https://arxiv.org/abs/2604.12484)). An older study reported 88% for TCP ([arXiv 2510.27500](https://arxiv.org/pdf/2510.27500)). Vendor claims of "90%+" for Tailscale and iroh come only from third-party summaries ([SitePoint](https://www.sitepoint.com/tailscale-peer-relays-nat-traversal-derp/); [Pinggy](https://pinggy.io/blog/iroh_1_0_dial_keys_not_ips/)). Tailscale itself says "there will always be cases where a relay is needed" ([Tailscale](https://tailscale.com/blog/nat-traversal-improvements-pt3-looking-ahead)). IPv6 helps in some countries. Native IPv6 access to Google passed **50%** in March 2026, but the spread is huge: France 73%, Spain 10% ([Internet Society Pulse](https://pulse.internetsociety.org/en/blog/18-years-later-ipv6-reaches-majority/)).

There are two mature building blocks, and the language of the core decides between them:

- **iroh 1.0** (Rust). It dials by public key over QUIC, tries hole punching first, falls back to relays, and ships a self-hostable `iroh-relay` crate ([iroh blog](https://iroh.computer/blog/v1); [iroh-relay](https://docs.rs/crate/iroh-relay/1.0.0)).
- **tsnet** (Go). It embeds Tailscale behind ordinary `net.Listener` interfaces ([tsnet docs](https://tailscale.com/docs/features/tsnet)).

Choose iroh for a Rust core shared with the mobile apps. Choose tsnet for a Go core that can embed Kopia for backup.

Every vendor caps relay throughput, because relay bandwidth is the cost that can blow up. **Plex Relay is capped at 1 Mbps free and 2 Mbps paid** ([Plex forum](https://forums.plex.tv/t/need-help-understanding-plex-relay/587558)). Syncthing's volunteer relays come with "no guarantees" ([Syncthing docs](https://docs.syncthing.net/users/relaying)). Tailscale's peer relays raised one Delhi–Minneapolis path from **2.2 to 27.5 Mbit/s** by moving relay work onto user-owned nodes ([Tailscale](https://tailscale.com/blog/peer-relays-international-networks)). That same trick lets a product offer an unlimited free relay at no cost to itself: the user's own VPS or a friend's machine does the relaying.

### The cloud layer: an upload buffer, a thumbnail cache, and share copies

Object storage covers the cases P2P cannot: the PC is asleep, the network blocks direct connections, or the viewer is a browser.

**Cloudflare R2** fits this role. It costs **$0.015/GB-month with zero egress**, and the first 10 GB-month is free ([R2 pricing](https://developers.cloudflare.com/r2/pricing/)). Here is how an upload flows:

1. The phone encrypts each file and uploads it in chunks directly to R2, using presigned multipart URLs.
2. The home PC, whenever it is on, pulls the chunks, verifies them, writes the original to disk and generates previews.
3. The PC then deletes the buffer copies.

**Wasabi** is a poor fit for this short-lived buffer. Its **90-day minimum storage duration and 1 TB minimum** make objects that are deleted quickly expensive ([Wasabi FAQ](https://docs.wasabi.com/docs/may-2026-wasabi-pricing-faqs)).

By my estimate, 50,000 photos with roughly 30 KB thumbnails and 300 KB previews take about 16.5 GB, or roughly $0.25/month on R2. This is the layer that fixes home upload bandwidth: remote browsing reads previews from R2, and only an explicit "download original" touches the home connection.

Chunking also removes the 100 MB problem. The approach has two parts:

- Send all uploads as resumable chunks of 8–64 MB. Use the **tus 1.0** protocol toward the PC ([tus](https://tus.io/protocols/resumable-upload)) and S3 multipart toward object storage.
- Implement the **IETF Resumable Uploads draft** (draft-14) ([IETF](https://datatracker.ietf.org/doc/html/draft-ietf-httpbis-resumable-upload-14)). Apple's iOS background upload extension requires it, as the next section explains.

### Encryption: follow Ente's key model

**Ente's** design is the template:

- A master key never leaves the device unencrypted. It wraps per-album keys, which in turn wrap per-file keys.
- The cryptography uses libsodium and Argon2 and has been audited by Cure53 ([Ente architecture](https://ente.com/architecture/); [Cure53](https://cure53.de/audit-report_ente-crypto.pdf)).
- Public links put the album key in the URL fragment, the part after `#`, which browsers never send to the server. A recipient opens a link like `albums.ente.io/{token}#{key}` with no app and no account ([Ente blog](https://ente.io/blog/building-shareable-links)).

Applied here, a share uploads a resized, encrypted copy to R2. A static web viewer then decrypts it in the recipient's browser. Sharing keeps working while the PC is off, and the user's home IP is never exposed.

The home PC is the user's own trusted machine, so it can run face recognition and CLIP-style search on plaintext. Immich already does this with optional CUDA, ROCm and OpenVINO acceleration ([Immich ML](https://docs.immich.app/features/ml-hardware-acceleration)). The PC can then sync an encrypted search index to the phone. One caveat: initial indexing of 10,000 photos on NAS-class hardware takes **8–15 hours** ([needtoknowit](https://needtoknowit.com.au/blog/immich-ai-features-guide/)). Ship this as background work, not a launch feature.

### Backup and packaging

Single-drive risk needs automatic redundancy, not documentation telling users to arrange it. **Restic** and **Kopia** both offer encrypted, deduplicated, content-defined chunking to B2 or any S3-compatible store ([selfhosting.sh](https://selfhosting.sh/compare/kopia-vs-restic/)). **Backblaze B2** costs **$6.95/TB-month**, with free egress up to three times the amount stored ([Backblaze](https://www.backblaze.com/cloud-storage/pricing)). A friend's PC reached over the same P2P link can serve as a free second site.

The binding constraint is upload speed. By my arithmetic, 1 TB at 20 Mbit/s takes about **4.6 days** of continuous upload, so the first backup must be scheduled and must send the newest photos first.

For packaging:

- Ship a native Go or Rust binary inside **Tauri**. One test measured a **57 MB bundle versus 323 MB for Electron**, with idle memory of roughly 30–50 MB versus 120–400 MB ([Better Stack](https://betterstack.com/community/guides/scaling-nodejs/tauri-vs-electron-vs-deno-vs-electrobun/)).
- Use OS sleep-inhibit APIs while work is pending. On Windows, `SetThreadExecutionState` blocks idle sleep, though not a closed lid or the power button ([Microsoft Learn](https://learn.microsoft.com/windows/win32/api/winbase/nf-winbase-setthreadexecutionstate)).
- Use **libvips with libheif** for HEIC thumbnails and ffmpeg for video and Live Photo motion clips ([libvips](https://www.libvips.org/2019/04/22/What's-new-in-8.8.html)).
- Expect packaging bugs. libheif's switch to plugins in 1.16 produced black thumbnails for some Debian users ([KDE bug](https://bugs.kde.org/show_bug.cgi?id=463486)).
- Use SQLite instead of Postgres. It removes the main reason Immich needs Docker.

## iOS is the hard part, but iOS 26.1 opened a real door

Background upload is where every competitor struggles, and it is where a new entrant has the clearest technical opening.

### The new PhotoKit extension

Since **iOS 26.1**, Apple has offered a **PhotoKit Background Resource Upload extension**. The system runs the uploads itself "even when people switch to other apps or lock their devices". It also downloads iCloud-only originals automatically ([Apple](https://developer.apple.com/documentation/photokit/uploading-asset-resources-in-the-background); [Dev Forums 819034](https://developer.apple.com/forums/thread/819034)). iOS 27 adds an async replacement class ([Apple doc](https://developer.apple.com/tutorials/data/documentation/photokit/uploading-asset-resources-in-the-background.md)).

The requirements:

- The server URL is fixed in Info.plist under the key `BackgroundUploadURLBase`.
- Each request body is the raw file, with metadata and authentication carried in headers.
- The user must grant **Full** photo library access.
- Resumable uploads need the IETF draft protocol: an `OPTIONS` preflight and a `104 Upload Resumption Supported` interim response. Without them, an interrupted upload starts over.

### Why this favors a new product over Immich

Immich has not adopted the extension. A contributor's proof of concept hit two walls: every self-hosted instance has its own URL, and Immich's multipart API does not fit raw-body uploads. A maintainer called adoption "not likely to be added soon" ([Immich #23245](https://github.com/immich-app/immich/discussions/23245)).

A product with a **stable, company-run upload hostname** has neither problem. The upload target is the R2 buffer behind a fixed domain, and the API is designed from day one to accept raw bodies with header metadata. This is the most concrete technical advantage the new app can claim.

### The extension is new and still buggy

Developers report two serious problems:

- On iOS 26.2, jobs were created but never uploaded ([Forums 815316](https://developer.apple.com/forums/thread/815316)).
- On iOS 26.4, the extension never ran when iCloud Photos was enabled ([Forums 822256](https://developer.apple.com/forums/thread/822256)). That is exactly the target user's setup. No fix was confirmed.

So the app also needs fallbacks:

- **BGContinuedProcessingTask** (iOS 26) for user-started "back up everything now" runs, shown with a Live Activity. It also expires unpredictably ([Apple](https://developer.apple.com/documentation/backgroundtasks/bgcontinuedprocessingtask); [Forums 805554](https://developer.apple.com/forums/thread/805554)).
- **Charging and location triggers** of the kind PhotoSync uses. Each run gets about **three minutes**, and location triggers need "Always" location permission ([PhotoSync](https://www.photosync-app.com/support/ios/answers/how-do-i-automatically-transfer-photos-when-i-arrive-at-a-pre-selected-location)).

### Freeing up space and leaving iCloud

The "free up space" promise has hard edges. Apps can delete photos only through `deleteAssets`, which always shows a system confirmation. Deleted items sit in Recently Deleted for about 30 days, still using space, and no API can empty that folder ([Forums 719540](https://developer.apple.com/forums/thread/719540)). With iCloud Photos on, a delete removes the photo from iCloud and from every device. That is the goal when someone is leaving iCloud, and catastrophic otherwise. So the app must verify each file's checksum on the server before offering deletion, and it must warn explicitly about the iCloud effect.

Bulk migration out of iCloud does not belong in the phone app:

- Apple's privacy.apple.com transfer service only sends to Google Photos, drops Live Photo pairing, and requires Advanced Data Protection (ADP) to be off ([Apple 118257](https://support.apple.com/118257)).
- **icloudpd** is volunteer-maintained and breaks when Apple changes its login flow. A May 2026 release had to restore 2FA after such a change ([icloudpd](https://github.com/icloud-photos-downloader/icloud_photos_downloader); [v1.32.3](https://newreleases.io/project/github/icloud-photos-downloader/icloud_photos_downloader/release/v1.32.3)).

The reliable route is a desktop importer that reads a Mac Photos library set to "Download Originals". icloudpd can be an optional incremental puller. The phone handles only new photos.

### Android and the web

**Android** is more permissive but has its own limits:

- For apps targeting Android 15+, **dataSync foreground services are capped at 6 hours per 24** ([Android](https://developer.android.com/develop/background-work/services/fgs/timeout)).
- Large user-started backups should use **user-initiated data transfer (UIDT)** jobs on Android 14+ ([Android UIDT](https://developer.android.com/develop/background-work/background-tasks/uidt)). Incremental backup should use WorkManager.
- Google Play requires a Photo & Video Permissions declaration. Gallery and backup apps are the intended qualifying case ([Play policy](https://support.google.com/googleplay/android-developer/answer/14115180)).

A **PWA cannot do backup on iOS**: there is no Background Sync and no PhotoKit access ([MagicBell](https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide)). The web app is for viewing, desktop use and share links only. The phone apps must be native, or Flutter with native modules for the iOS extension.

## A free tier costs cents, as long as the company never stores originals

The economics work because the user supplies the storage. That is the reverse of the Bitcasa trap.

### What a free user costs

The table below uses Cloudflare TURN at **$0.05/GB after 1 TB free** ([Cloudflare](https://developers.cloudflare.com/realtime/pricing/)), Hetzner's roughly **20 TB of included egress per server** ([fivenines](https://fivenines.io/tools/bandwidth-cost-calculator)), and the storage prices above. My estimates assume a free user with 20,000 photos who browses about 2 GB a month remotely, with 10–20% of sessions relayed.

| Cost component per free user | Estimated monthly cost |
|---|---|
| Coordination only (auth, signaling, STUN) | under $0.005 |
| Relay on Hetzner/OVH included bandwidth, ~0.3 GB | $0.001–0.01 |
| Relay on Cloudflare TURN, ~0.3 GB | ~$0.015 |
| 1 GB thumbnail cache (R2 / B2) | $0.015 / $0.007 |
| Heavy user relaying 50 GB of video (Cloudflare / Hetzner) | $2.50 / ~€0.05 plus server share |
| 100 GB cloud backup (R2 / B2) | $1.50 / $0.70 |

The free tier pays for itself under ordinary assumptions. Freemium apps convert at a median of about **2.2%** ([Adapty](https://adapty.io/blog/freemium-app-monetization-strategies/)), and 3–5% counts as good for self-serve SaaS ([ChartMogul](https://chartmogul.com/reports/saas-conversion-report/)). Dropbox's 18.16 million paying users out of 700 million or more registered implies about 2.6% ([Dropbox 10-Q](https://www.sec.gov/Archives/edgar/data/1467623/000146762325000060/dbx-20250331.htm)). At 2.5% conversion and $3/month net of a 15% store fee, each free user brings in about **$0.064/month**. That is several times what a well-behaved free user costs.

Three things it does not cover:

- unlimited free video relay on metered providers;
- free full-resolution cloud backup above roughly 5–10 GB;
- support and trust-and-safety staff. These fixed costs will exceed infrastructure for years.

### Where to draw the free and paid line

| Tier | Contents | Rationale |
|---|---|---|
| **Free, forever** | Unlimited photos on own drive, unlimited devices, P2P remote access, relay capped at ~5–10 GB/month or ~2–5 Mbps, ~1–2 GB encrypted thumbnail cache, small upload buffer, unlimited self-hosted or friend relay, LAN mode | Costs cents; matches Tailscale's "low scaling cost" logic ([Tailscale](https://tailscale.com/blog/free-plan)) |
| **Plus (~$3/month)** | Larger buffer and preview cache, fast relay, public share links with expiry, family members, video preview transcode cache | Mirrors Ente gating links ([Ente](https://help.ente.io/photos/faq/storage-and-plans)) and Plex charging for remote convenience |
| **Backup add-on** | Encrypted off-site copy priced per 100 GB or TB at a margin over B2's $6.95/TB | Off-site storage is the only large variable cost; charge for it at cost-plus |
| **Supporter key** | One-time payment, no feature lock | Immich's $24.99 individual / $99.99 server model funds an AGPL project ([Immich](https://immich.app/blog/2024/immich-licensing)) |

### Lessons from Plex, and app store fees

Decide the free/paid line before launch and never move features back behind a paywall. Plex put remote streaming of users' own media behind a pass in April 2025 and raised its lifetime price from $119.99 to $249.99 ([Plex blog](https://plex.tv/blog/important-2025-plex-updates/)). The backlash it drew is the risk this product must avoid, since remote access to one's own photos is its core promise.

On fees:

- **Google Play** takes 15% on subscriptions from day one.
- **Apple** takes 15% under its Small Business Program ([RevenueCat](https://www.revenuecat.com/blog/engineering/app-store-fees)).
- US apps may currently link out to web checkout. Apple's proposed link-out fee awaits court approval ([MacRumors](https://www.macrumors.com/2026/08/13/app-store-fees-apple-link-outs/)).
- In the EU, Apple's alternative-payment rate is **10% for small developers** from October 2026 ([Apple Newsroom](https://apple.com/newsroom/2026/08/apple-announces-changes-for-apps-in-the-european-union)).

Sell on the web where allowed and use in-app purchase elsewhere.

### Licensing

The strongest comparables all keep their code open. Immich and Ente use AGPL, and Nextcloud is open source. A clean split is open-source clients and home agent, so outsiders can audit the encryption claims, plus a hosted coordination and relay service that users can replace with their own. Immich declined to use a contributor license agreement (CLA), which earned it goodwill. This structure is also the continuity guarantee Lima's users never had.

## Legal duties concentrate on share links, not on the relay

Even a service that never sees photo content controls account data: email addresses, device IDs, IP addresses and logs. That brings it under GDPR, CCPA and India's DPDP Act. **DPDP's core obligations (notice, consent, security, breach reporting, user rights) apply from about May 13, 2027** ([PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2190655); [India Briefing](https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html)). Keeping face recognition on the user's own PC avoids processing biometric data on company servers. This is my inference about GDPR Article 9 exposure, not legal advice.

The EU Digital Services Act classifies services by technical function ([Taylor Wessing](https://www.taylorwessing.com/de/interface/2022/the-eus-digital-services-act/online-intermediaries-and-illegal-content-under-the-digital-services-act)):

- An encrypted relay is plausibly a "mere conduit".
- The thumbnail cache and share-link hosting are "hosting", which triggers notice-and-action duties.
- Companies with fewer than 50 staff are spared some transparency obligations, but not the liability conditions.

On child sexual abuse material (CSAM):

- US law (18 USC 2258A) requires reporting apparent CSAM the provider knows about to NCMEC.
- The 2024 REPORT Act extended preservation after a report to one year and raised penalties ([Pub. L. 118-59](https://www.congress.gov/118/plaws/publ59/PLAW-118publ59.htm)).
- The EU's voluntary-scanning exemption lapsed in April 2026. It was reinstated until **April 3, 2028** ([eucrim](https://eucrim.eu/news/interim-rules-on-voluntary-csam-detection-reinstated-until-2028/)). The permanent EU regulation remains unsettled.
- The IWF urges client-side hash matching before upload in end-to-end encrypted services ([IWF](https://www.iwf.org.uk/policy-work/preventing-the-upload-of-child-sexual-abuse-material-in-end-to-end-encrypted-e2ee-environments/)). This is controversial with privacy-focused users.

**Public links are the main risk surface.** The mitigations follow Ente and Proton: Ente excludes public links from its free tier, and Proton generates links client-side so it cannot decrypt shared files ([Proton](https://proton.me/drive/privacy-policy)). Concretely:

- Limit free links, or put them behind an email-verified account.
- Make links expire, with a password option and download caps.
- Serve them from a separate domain.
- Add a report button and the ability to revoke links on the server without decrypting anything.

The relay should carry traffic only between a user's own devices or explicit shares. It must never become an open proxy.

The terms of service must state plainly that the company is **not a backup unless the backup tier is active**. EU and UK consumer law limits how much liability can be disclaimed, and the research did not cover that in detail.

## Ship the plumbing in phases, and accept two permanent limits

The roadmap below orders work by which of the listed limitations it removes and how much it costs a solo builder. The timelines are my judgment, not sourced estimates.

| Phase | Scope | Limitations addressed | Rough solo effort |
|---|---|---|---|
| **0. Spike (1–2 months)** | iroh or tsnet connectivity between a desktop agent and an iOS test app; raw-body plus IETF-resumable upload endpoint; PhotoKit extension proof of concept | CGNAT, size caps, iOS upload feasibility | Decides go or no-go |
| **1. MVP (4–8 months)** | Tauri desktop agent for Windows and macOS (SQLite, libvips/libheif, ffmpeg); native iOS uploader with extension, bulk-run fallback and checksum-verified "free up space"; R2 encrypted buffer and thumbnail cache; basic web and mobile timeline; free tier only | Always-on PC, setup complexity, upload bandwidth, iPhone storage | Hardest stretch is iOS |
| **2. Trust (3–4 months)** | Automatic encrypted backup to B2 or a friend's PC; SMART alerts; E2EE share links; Mac Photos and icloudpd importer; Plus tier and billing | Single-drive risk, non-user sharing, iCloud exit | Adds revenue |
| **3. Breadth (6+ months)** | Android (WorkManager/UIDT), on-PC ML search and faces, family accounts, Linux/NAS/Docker build, self-hostable relay, open-source release | Android users, feature parity | Can be community-assisted |

Two limits survive any architecture.

**First, iOS retains final say over background execution.** The upload extension is the best tool available, yet it has documented bugs exactly when iCloud Photos is enabled. Reliable backup will still sometimes require opening the app.

**Second, a powered-off PC cannot serve originals.** The cloud cache provides previews and the buffer accepts uploads, but a full-resolution download or a large video while the PC sleeps needs either Wake-on-LAN, which this research did not validate, or paid cloud backup. A truly full home drive is equally unsolvable in software. Neither is a weak home uplink. A 1 TB initial backup at 20 Mbit/s takes days, and video streaming from home is capped at the uplink speed.

Several things remain uncertain. No primary source gives the real share of consumer connections that need a relay. The extension's runtime and job limits are undocumented. Whether App Review accepts the extension in apps whose server addresses vary was not verified.

**Feasibility verdict.** For a solo developer with solid Rust or Go and Swift skills, the product as scoped in phases 0–2 is ambitious but realistic in about a year of focused work. Every hard component exists as a library: iroh or tsnet, tus, libsodium, libvips, Kopia or restic, and Tauri. The remaining risk lies in integration and the iOS edge cases, not in research. Matching Immich's full gallery, ML, Android support and family features on top of that is not realistic for one person on a competitive timeline. Immich has a funded team and over 90,000 GitHub stars ([Immich v2.5.0](https://immich.app/blog/v2.5.0-release)).

So the recommended path is to **compete on plumbing, not pixels**. Start with the connectivity, upload and backup layer and the iOS extension uploader, which Immich has said it will not ship soon. Either ship it as a minimal standalone app, or position it as a companion that delivers photos into an Immich library on the PC. Ship an open-source agent and an open relay protocol from day one. Charge only for cloud bytes and convenience, and fix the free/paid line before the first user arrives.

## Conclusion

This opportunity is mostly about distribution and trust, not invention. The pieces that beat today's options matured within the last 18 months: iroh 1.0, Apple's background upload extension, R2's zero-egress pricing, and Ente-style key-in-fragment sharing. No incumbent has assembled them for the "my drive at home" user. That window is narrow. Immich could adopt the iOS extension, or Tailscale could productize consumer photo access. The defensible moat is therefore reliability and openness, not features.

The economics are also counter-intuitive. A home-drive design makes the free tier cheap and the paid tier hard to justify: users who already own the storage will pay for peace of mind (off-site backup, fast sharing, a guaranteed upload path) rather than gigabytes. Price and market the product around that.
