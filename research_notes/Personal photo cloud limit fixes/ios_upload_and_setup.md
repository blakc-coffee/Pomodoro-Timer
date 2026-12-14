# Immich on a home laptop + iPhone via Tailscale: more reliable iOS background backup, and a lighter/simpler setup (as of Dec 2026)

Research note: immich.app, docs.immich.app, tailscale.com, apps.apple.com and newreleases.io could not be fetched from this research environment because they are not on its allowed network list. Facts from those sites come from search-result summaries. Where possible, Immich docs were read from their source files on GitHub (raw.githubusercontent.com), which is the same content. Treat search-summary-only claims as slightly less verified.

## (A1) Immich iOS app state in late 2026: version, background mechanism, iOS 26.1 PhotoKit background upload extension

### Takeaway
As of mid-December 2026 the current stable release is Immich v3.4.2 (18 Nov 2026); v4.0.0 is at release candidate stage. The iOS app still uses iOS's standard Background App Refresh scheduling, which iOS controls. Since v3.0 (1 Jul 2026), its sync and upload steps run in parallel so uploads can start inside iOS's short background window. Immich has NOT adopted Apple's iOS 26.1 PhotoKit background upload extension. The API has structural mismatches with Immich, and Apple has deprecated it as of iOS 27.

### Cited Findings
- Release status on GitHub: v3.4.2 is "Latest stable" (18 Nov). v3.4.1 is from 11 Nov and v3.4.0 from 10 Nov. v4.0.0-rc.0 (4 Dec) and v4.0.0-rc.1 (7 Dec) are pre-releases. The release candidates warn they are "a release candidate, not a stable release" and tell users to back up the database and library before upgrading. — [Immich GitHub releases](https://github.com/immich-app/immich/releases)
- v3.0.0 shipped July 2026. On iOS, "the background refresh task now runs its sync and upload work in parallel, so uploads actually start within the short time window iOS allows." Android background backup became "significantly more reliable" (before, it covered only newly taken photos). — [Immich v3.0.0 release blog (via search summary)](https://immich.app/blog/v3.0.0-release); [AlternativeTo news](https://alternativeto.net/news/2026/7/immich-3-0-adds-non-destructive-editing-and-ocr-on-mobile-workflows-and-improved-backups/); [PixelUnion: Immich v3.0 is here](https://pixelunion.eu/blog/2026/07/immich-v3/)
- v3.0 also added uploading local photos directly into an album from the mobile app. — [Immich v3.0.0 release blog (via search summary)](https://immich.app/blog/v3.0.0-release)
- v3.4.0 cancels iOS background uploads when a foreground backup starts, so the two no longer collide. v4.0.0-rc.0 adds background uploads to synced albums. — [Immich GitHub releases](https://github.com/immich-app/immich/releases)
- Apple's API: on iOS 26.1 the feature is offered through `PHBackgroundResourceUploadExtension`. The system manages uploads for the app, including after the user switches apps or locks the phone. Apple's docs mark it deprecated as of iOS 27. — [Apple: Uploading asset resources in the background](https://developer.apple.com/documentation/PhotoKit/uploading-asset-resources-in-the-background) (via search summary); the extension is not available in Simulator — [Apple Developer Forums thread 807591](https://developer.apple.com/forums/thread/807591)
- Why it does not fit Immich: (1) Apple requires the upload URL to be hardcoded in the app's Info.plist, but each Immich user has their own server URL. (2) The request body can contain only the asset bytes, while Immich's upload endpoint needs `multipart/form-data` with metadata fields such as device identifiers. The developer's own test build failed even with a hardcoded URL, and the repo describes the project as not working. — [johannesvogel/photo-uploader-for-immich (GitHub)](https://github.com/johannesvogel/photo-uploader-for-immich); also discussed in [Immich discussion #23358](https://github.com/immich-app/immich/discussions/23358)
- Feature requests to adopt the API: #23245, #23253, #23296, #23358, #23583 and #25777. #25777 (opened 1 Feb 2026) is marked Closed with no maintainer reply on the page. On 30 Nov 2026 a user asked whether it had been implemented and said "iOS background photo sync is still poor." — [Immich discussion #25777](https://github.com/immich-app/immich/discussions/25777); [#23245](https://github.com/immich-app/immich/discussions/23245); [#23583](https://github.com/immich-app/immich/discussions/23583)
- App Store reviews still include complaints that background upload "does not work at all" and that the app shows "background processes queued" while nothing uploads. — [Immich on the App Store (via search summary)](https://apps.apple.com/ch/app/immich/id1613945652?l=en-GB)

### Inferences
- A late-2026 user should not expect iCloud-like, always-on background upload from Immich on iPhone. Background upload is best-effort, and the most reliable path is still opening the app now and then (see A2).
- Since Apple deprecates the extension in iOS 27, Immich adopting it seems unlikely unless Apple ships a replacement that allows a user-configurable URL and multipart bodies. This is speculation; I found no statement from Apple or Immich.
- Users on Immich older than v3.0 should upgrade (server and app) for the parallel-upload change. That is the single biggest iOS background improvement in 2026.

### Gaps
- The full v3.0.0 and v3.4.x release notes could not be read directly (immich.app and newreleases.io were blocked). Details come from search summaries and the GitHub releases list.
- No Immich maintainer statement on whether or when they would adopt any Apple background API was found.

## (A2) Known issues and recommended iPhone settings (iCloud Optimize Storage, Low Power Mode, Background App Refresh, Wi-Fi only, charging, keep app open)

### Takeaway
Official guidance comes down to three steps. Turn on Background App Refresh for Immich, because it is required. Open the app often, because iOS runs background tasks more for apps you use. Remember that iOS alone decides when a background task runs. Optimize iPhone Storage forces Immich to download each original from iCloud before hashing and uploading, which is slow, uses data and storage, and often fails within iOS's background window. Do the initial bulk backup in the foreground, on Wi-Fi, plugged in.

### Cited Findings
- "You must enable **Background App Refresh** for the app to work in the background" (Settings > General > Background App Refresh). "iOS automatically manages background tasks; the app cannot control when the background upload task will run." Opening the app more often makes background tasks run more often. Backup also starts "when you open or resume the app." — [Immich docs: mobile-backup.md (GitHub source)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)
- Wi-Fi only is the default: "By default, Immich will only upload photos and videos when connected to Wi-Fi." This can be changed on the backup settings page. — [Immich docs: mobile-backup.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)
- The docs list "charging only" and "minimum delay" options under Android only, not iOS. — [Immich docs: mobile-backup.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)
- iCloud: assets stored in iCloud are pulled down and "temporarily stored in the app's cache folder." The temporary files are removed after hashing and upload. This can use extra data and device storage with a large iCloud library. — [Immich docs: mobile-backup.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)
- FAQ: "On iOS (iPhone and iPad), the operating system determines if a particular app can invoke background tasks." It recommends turning on Background App Refresh for Immich and turning it off for apps that don't need it. — [Immich FAQ (GitHub source)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx); [search summary of docs.immich.app](https://docs.immich.app/features/mobile-backup)
- In one reported bug, the app kept saying Background App Refresh was off when it was on. Toggling the iOS setting off and on fixed it. — [Immich issue #22661 (via search summary)](https://github.com/immich-app/immich/issues/22661)
- A large library with Optimize Storage needed the app to download tens of thousands of photos from iCloud before duplicate checking and upload. Background scheduling may not sustain that. — [Immich discussion #23245 (via search summary)](https://github.com/immich-app/immich/discussions/23245)
- Third-party troubleshooting guides advise using foreground uploads for bulk imports. They also say to check Low Power Mode, photo-library permission ("Full Access", not "Limited"), local-network permission and Background App Refresh. — [HomeTechOps: Immich photos not backing up](https://hometechops.com/self-hosting/immich-photos-not-backing-up); [ZimaSpace: Why phone photo backup stops in background](https://shop.zimaspace.com/blogs/support-tips/why-phone-photo-backup-stops-in-background)

### Inferences
- Low Power Mode pauses Background App Refresh system-wide. This is standard iOS behaviour, but I found no Immich-specific source for it in this session, so the writer should present it as standard iOS behaviour. Practical tip: overnight charging with Low Power Mode off gives iOS the best chance to grant background time.
- Do not force-quit (swipe away) the Immich app. iOS generally won't schedule background refresh for apps the user force-quit. This is common iOS developer knowledge, not verified here; treat it as a likely tip.
- Ranked iPhone tips (high impact, low effort): (1) Settings > General > Background App Refresh: On (and Wi-Fi & Cellular if wanted), with Immich toggled on. (2) Photos access: Full Access. (3) Do the first big backup in the foreground: plugged in, on Wi-Fi, app open, Auto-Lock temporarily set to Never. (4) Open Immich about once a day. (5) Avoid Low Power Mode overnight. (6) With "Optimize iPhone Storage", expect slow, data-heavy backups; consider "Download and Keep Originals" during the initial import if there is space.
- Charging-only for iOS: not a documented iOS option in Immich. iOS itself tends to favour background work while charging, but this is unverified here.

### Gaps
- No source found for Low Power Mode's documented effect on Immich specifically.
- No Immich-documented iOS Shortcuts or Focus automation. I found no reliable source showing that a Shortcuts automation (for example "When charger connected → Open Immich") measurably improves backup. It is a commonly suggested community trick, but it remains unverified here. Note: since iOS 17, charger and arrive-home personal automations can run without asking, but an "Open App" action brings the app to the foreground only while the phone is unlocked. This is unverified in this session.
- Apple's iOS background refresh policy (how frequency is weighted by usage and charging) is not publicly documented in detail.

## (A3) Does Tailscale On Demand work with Immich background backup?

### Takeaway
Probably, with the right settings, but no source tests the combination directly. Tailscale's iOS VPN On Demand can bring the tunnel up automatically, either on Wi-Fi or whenever the phone tries to reach a `*.ts.net` hostname. That second rule is the natural fit for a background upload aimed at a Tailscale address. Use the MagicDNS `*.ts.net` name as Immich's server URL, and keep Tailscale up (On Demand "Always" or on Wi-Fi). Then a background task won't find the server unreachable.

### Cited Findings
- Tailscale's iOS/macOS client can automatically start or stop the VPN tunnel based on several criteria. By default it connects on Wi-Fi, set to "Only On". Custom rules replace that default. One option connects automatically when iOS detects a connection to a hostname ending in `*.ts.net`. Only one VPN app with On Demand enabled can be active at a time on iOS. — [Tailscale docs: Using VPN On Demand for iOS and macOS (via search summary; site not fetchable here)](https://tailscale.com/kb/1291/ios-vpn-on-demand)
- A bug where the On Demand toggles wouldn't stay off (Tailscale 1.92.3, iOS 26.2) was opened Dec 2025 and fixed by April 2026. Keep the Tailscale app updated. — [tailscale/tailscale issue #18292](https://github.com/tailscale/tailscale/issues/18292)
- No source directly links Tailscale On Demand to Immich background upload success or failure. — (search found none: [Tailscale On Demand docs](https://tailscale.com/kb/1291/ios-vpn-on-demand), [Immich #23358](https://github.com/immich-app/immich/discussions/23358))

### Inferences
- Simplest reliable setup for a non-technical user: leave Tailscale switched on all the time with On Demand enabled for Wi-Fi and cellular. Battery cost is modest according to common reports, but that is unverified here. Set the Immich server URL to the laptop's MagicDNS name (e.g. `http://laptop-name.tailnet-name.ts.net:2283`). The `*.ts.net` On Demand rule then helps if the tunnel had dropped.
- If the user runs another VPN with On Demand (e.g. a commercial VPN), it will conflict, because only one On Demand VPN can be active.
- The Immich app supports multiple server URLs (a local Wi-Fi URL plus an external URL). Using the home LAN IP while home avoids depending on the tunnel at all. This is based on the app's "automatic URL switching" networking feature from earlier releases; this session did not re-verify it for v3.x.
- The laptop must be awake. A sleeping laptop is a very common cause of "background backup does nothing" and is likely a bigger factor than Tailscale.

### Gaps
- Could not fetch tailscale.com directly. No test reports of Immich background uploads through On Demand were found.

## (A4) Alternative free iOS uploaders for Immich

### Takeaway
No alternative clearly beats the official app for background reliability. All third-party apps face the same iOS limits, and the PhotoKit extension route does not work with Immich's API. YAIIU ("Yet Another Immich iOS Uploader") is an unofficial uploader that is still maintained (supports iOS 26.4). Timich can do uploads only when paired with its own agent, and cairn only syncs deletions. PhotoSync is paid, and its Immich support was not confirmed.

### Cited Findings
- YAIIU: "An unofficial app to upload photos/videos to your Immich server." A recent update added iOS 26.4 support. — [App Store listing id6757139615 (via search summary)](https://apps.apple.com/app/id6757139615)
- Timich: mainly for browsing. Its v1.4.0 added local iPhone upload settings, but only for setups paired with the Timich Agent. — [Timich on App Store (via search summary)](https://apps.apple.com/us/app/timich/id6760553229)
- cairn: uses Immich's public API to mirror deletions. It "doesn't upload photos." — [cairn — Immich sync (via search summary)](https://apps.apple.com/app/id6763392945)
- Photo Uploader for Immich (built on the PhotoKit background extension) does not work, for the reasons in A1. — [GitHub repo](https://github.com/johannesvogel/photo-uploader-for-immich)
- A forum comment called PhotoSync paid software. I found no confirmation of native Immich support. — [ifun.de (via search summary)](https://www.ifun.de/immich-private-alternative-zu-icloud-photos-startet-offiziell-266397/)
- Another option is ImmiBridge (a community project) — [README](https://raw.githubusercontent.com/emerysilb/immibridge/main/README.md). Its function was not verified in this session.

### Inferences
- For a non-technical user, sticking with the official Immich app (v3.4+) is lowest risk. Third-party uploaders add another component without escaping iOS scheduling limits.
- A zero-cost fallback that isn't backup-in-background: periodically plug the iPhone into the laptop and import with Photos (Mac) or the Windows Photos app, then let Immich pick the files up via an External Library. This is untested in this session.

### Gaps
- Pricing, background mechanism and reliability of YAIIU could not be verified (App Store not fetchable).

## (B1) Immich hardware minimums and cutting RAM (disable ML, remote ML, model choice)

### Takeaway
Official requirements are 6 GB RAM minimum (8 GB recommended) and 2 cores minimum (4 recommended). A 4 GB system can run Immich with machine learning disabled. On a laptop the RAM goes into the Docker VM, so a 16 GB laptop is comfortable and 8 GB is tight. To save RAM, disable ML in the admin settings and remove the ML container. Alternatively, run ML on another, more powerful computer, with fallback to local.

### Cited Findings
- RAM: minimum 6 GB, recommended 8 GB. "Systems with 4GB can run Immich with machine learning disabled." CPU: minimum 2 cores, recommended 4. Since v3, the amd64 ML container requires x86-64-v2. The last x86-64-v1 version is v2.7.5, which is unsupported. Thumbnails and transcodes add about 10–20% to library size, and the Postgres database is typically 1–3 GB. If Docker resource limits are set, Postgres needs at least 2 GB. — [Immich docs: requirements.md (GitHub source)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)
- "Machine learning can be disabled under Administration > Settings > Machine Learning Settings." — [Immich FAQ (GitHub source)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)
- Remote ML: run the ML container on another machine with Docker and point the server at `http://ip:port`. The versions must match on both hosts. Smart Search and Face Detection run remotely, while Facial Recognition does not. The recommended setup is to *add* the remote URL and keep the local one for fallback. With remote-only, jobs fail while the remote is down and must be re-run with "Missing" on the Job Status page; in that case you can delete the local ML service to save resources. The ML container has no built-in security, so restrict access to it. — [Immich docs: remote-machine-learning.md (GitHub source)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/guides/remote-machine-learning.md)
- ML memory: v3.4.0 release candidates recommend `MACHINE_LEARNING_MODEL_REVISION=v2` "for the memory and performance improvements." v3.3.6 disabled onnxruntime telemetry, which had been sending anonymous metrics to Microsoft by default. v4.0.0-rc.0 changes the default model for new instances to `ViT-B-16-SigLIP2__webli`. — [Immich GitHub releases](https://github.com/immich-app/immich/releases)
- The FAQ notes Immich "can be too heavy to run on a Raspberry Pi" and links to remote ML as a workaround. — [Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)

### Inferences
- For a single-user laptop server, ranked RAM savers: (1) keep ML but set `MACHINE_LEARNING_MODEL_REVISION=v2` (low effort, keeps search and faces). (2) Disable ML in admin settings and comment out the `immich-machine-learning` service in docker-compose.yml. This saves the most RAM but loses smart search and face grouping. (3) Remote ML on a desktop PC: medium effort, and only useful if another always-on machine exists.
- Alternative to disabling ML permanently: run ML jobs only during the initial import, then pause them. ML jobs can also be paused in the Job Status page (from general Immich knowledge; not re-verified here).
- Old Intel laptops: the ML container needs an x86-64-v2 CPU, roughly any Intel/AMD CPU from about 2009 onward (inference; not verified for specific models).

### Gaps
- No official per-container RAM figures (server vs ML vs Postgres) were found in this session.

## (B2) Container runtime choices on Mac and Windows: resources, licensing, autostart

### Takeaway
Immich officially supports Docker Desktop on macOS and either Docker Desktop or WSL 2 on Windows, but with "limited" support for non-Linux. Docker Desktop is free for personal use. OrbStack (Mac only) is free for personal use and is widely seen as lighter, but Immich does not officially document it. On Windows, the biggest pitfall is the database location: never put Postgres on NTFS or on a `/mnt/c` path. Use a Docker named volume.

### Cited Findings
- Immich: "Linux is strongly recommended. On Windows, use Docker Desktop or WSL 2. Support for non-Linux systems is limited." macOS: "Use Docker Desktop for Mac", and APFS is supported. The database cannot live on NTFS or exFAT/FAT32. It "will not work in WSL when using a mounted host directory, typically under /mnt." The workaround is to set `DB_DATA_LOCATION` to a named Docker volume (e.g. `pgdata`) and declare it in docker-compose.yml. The `docker compose` (v2) command is required, and `docker-compose` (v1) is unsupported. Network shares of any kind are not acceptable for the DB, and it should live on local SSD. — [Immich docs: requirements.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)
- Database ownership errors: "NTFS and ex/FAT/32 filesystems are not supported." — [Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)
- Docker Desktop licence: free for personal use, education, non-commercial open source, and small businesses (fewer than 250 employees AND less than $10M annual revenue). Larger organisations need a paid subscription. — [Docker Desktop license agreement](https://docs.docker.com/subscription/desktop-license/); [Docker Personal](https://www.docker.com/products/personal/); [Docker pricing FAQ](https://www.docker.com/pricing/faq/)
- OrbStack licence: free for personal use, while freelance, business and commercial users must buy a licence (about $8/user/month). A new install gets a 30-day Pro trial and then drops to Free (personal use only). — [OrbStack docs: Licensing (via search summary)](https://docs.orbstack.dev/licensing); [OrbStack FAQ](https://docs.orbstack.dev/faq). Conflict: third-party sites mention a $10,000/yr income threshold for free use that is not on the official page — [aicoolies](https://aicoolies.com/pricing/orbstack), [The New Stack](https://thenewstack.io/orbstack-a-deep-dive-for-container-and-kubernetes-development/).
- Third-party comparisons of 2026 Mac container runtimes (OrbStack, Rancher Desktop, Colima, Apple Containers) exist, but they are secondary blogs. — [tech-insider: OrbStack vs Rancher Desktop vs Colima 2026](https://tech-insider.org/au/orbstack-vs-rancher-desktop-vs-colima-2026/); [Bitdoze: best Docker Desktop alternatives](https://www.bitdoze.com/best-docker-desktop-alternatives/)

### Inferences
- Mac recommendation for a non-technical personal user: OrbStack (free for personal use; widely reported as lower idle RAM/CPU and faster start than Docker Desktop, with Docker-compatible `docker compose`). Docker Desktop is the "officially documented" fallback. The resource claims are not independently verified in this session.
- Windows recommendation: Docker Desktop with the WSL 2 backend is simplest for a non-technical user. Installing Docker Engine directly inside a WSL 2 Ubuntu distro avoids Docker Desktop but needs command-line work and a manual autostart. Lower priority for non-technical users.
- Podman Desktop and Rancher Desktop: free and open source, but Immich does not document them. They add compatibility risk (compose behaviour, volume permissions), so they are not recommended for non-technical users.
- Autostart: the Immich compose file already sets `restart: always` on its services, from general knowledge of the compose file and not re-verified. Containers come back whenever the runtime starts, so the only step is enabling "Start Docker Desktop when you sign in" (or OrbStack's "Start at login"). Also stop the laptop from sleeping on AC power (macOS: Battery > Options > "Prevent automatic sleeping on power adapter when the display is off"; Windows: Power settings > Sleep: Never when plugged in). Menu wording is from general knowledge; verify.
- Windows: limit the WSL 2 VM's memory via `%UserProfile%\.wslconfig` (`[wsl2] memory=6GB`) to stop Docker or WSL from taking too much laptop RAM. This is a standard WSL setting, not verified in this session.

### Gaps
- No primary measurements of idle RAM for Docker Desktop vs OrbStack vs Rancher vs Podman running Immich were found.
- docs.docker.com autostart docs and OrbStack docs could not be fetched for exact wording.

## (B3) Native, non-Docker, or one-click options (native ports, Umbrel/CasaOS, scripts)

### Takeaway
There is no official native Windows or macOS installer and no "immich-desktop" app. Docker is still the only officially supported install. Community native ports exist (Linux: arter97/immich-native; macOS: 4v3ngR/immich-native-macos, tested on Intel Monterey/Sonoma), but they lag behind releases and are unsupported, so they are not recommended for non-technical users. Running Umbrel or CasaOS in a VM adds a layer rather than removing one.

### Cited Findings
- Official docs list Docker as required, and Immich's ability to help with non-Linux setups is "severely reduced". — [Immich docs requirements (search summary)](https://docs.immich.app/install/requirements); [requirements.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)
- arter97/immich-native: scripts to install Immich without Docker on Linux, originally written for v1.97.0, so they may be out of date. — [GitHub: arter97/immich-native](https://github.com/arter97/immich-native)
- 4v3ngR/immich-native-macos: tested on macOS Monterey and Sonoma (x86) and installs to `/opt/services/immich`. No evidence of Apple Silicon testing was found. — [GitHub: 4v3ngR/immich-native-macos](https://github.com/4v3ngR/immich-native-macos)
- The long-running feature request for native deployments includes community requests for a Windows script. No Windows native port was found. — [Immich discussion #1657](https://github.com/immich-app/immich/discussions/1657)
- Other packaged routes are NAS-focused (TrueNAS community app). — [TrueNAS docs: Immich](https://www.truenas.com/docs/truenasapps/communityapps/immich)

### Inferences
- The simplest "light" path for a non-technical user is still the official docker-compose.yml plus .env, run with OrbStack (Mac) or Docker Desktop (Windows), with ML turned down or off. Native ports trade one-time simplicity for fragile updates.
- Umbrel or CasaOS in a VM on a laptop adds a VM's RAM overhead on top of Immich and is not lighter. This is reasoning only; no source was found.

### Gaps
- No 2026-dated activity was verified for the community native ports. No "immich-desktop" project was found.

## (B4) Common setup failures, prevention, and update safety

### Takeaway
The most common avoidable failures are these: the database on an unsupported filesystem (NTFS/exFAT, WSL `/mnt/c`, network share); using legacy `docker-compose`; mismatched server and ML versions; the laptop sleeping; and blind major upgrades. Pin the major version in `.env` (e.g. `IMMICH_VERSION=v3`), avoid release candidates (v4.0.0-rc is current in Dec 2026), back up the DB and library before upgrading, and read the release notes for breaking changes.

### Cited Findings
- DB must be on local SSD, never a network share, and not NTFS/exFAT. WSL `/mnt` paths fail, so use a named volume. `docker compose` v2 is required. — [requirements.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)
- Upgrade to v3: set `IMMICH_VERSION=v3` in `.env`, then `docker compose pull` and `docker compose up -d`. Assets imported before v3 may need Metadata Extraction re-run. — [Immich v3.0.0 release blog (via search summary)](https://immich.app/blog/v3.0.0-release); [Codeberg mirror of v3 upgrade PR](https://codeberg.org/christopher-besch/docker_setups/pulls/186)
- Release candidates "may contain bugs or breaking changes", so back up the database and library first. v4.0.0-rc breaking changes include stricter validation, shared links no longer allowing uploads by default, removal of deprecated `deviceId`/`deviceAssetId` fields, and rejection of empty passwords. — [Immich GitHub releases](https://github.com/immich-app/immich/releases)
- Postgres major upgrades are "not as simple as just changing the version of the container image." — [Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)
- The mobile app can lag the server by a few days because "The app stores can take a few days to approve new builds of the app." — [Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)
- Remote ML versions must match the server's. — [remote-machine-learning.md](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/guides/remote-machine-learning.md)

### Inferences
- Safe update routine for non-technical users: (1) wait about a week after a new minor release, until patch releases land (e.g. v3.4.0 was followed by v3.4.1 a day later and v3.4.2 a week later). (2) Keep `IMMICH_VERSION=v3` and don't jump to v4 until v4.0.x has had patches. (3) Before updating, rely on Immich's built-in automatic database dumps or copy the library folder. (4) Update the iPhone app at about the same time as the server.
- Don't change `DB_PASSWORD` after first start, and don't edit the compose file beyond the documented `.env` values (general Immich knowledge; not re-verified).

### Gaps
- The built-in automatic database backup feature and its default schedule were not re-verified in this session (docs site blocked).
- Exact v4.0.0 GA date unknown; still RC as of 7 Dec 2026.
