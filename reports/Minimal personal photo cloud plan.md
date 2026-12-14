# Run Immich plus Tailscale, then script the install

The best zero-cost personal photo cloud in late 2026 is **Immich on the laptop, reached from the iPhone through Tailscale's free Personal plan**. Building a custom photo app is not worth it. If you build anything with AI, make it a one-click installer and a backup script around Immich. Immich has the best free iPhone app of any self-hosted option, with automatic background backup, a timeline, albums and downloads. It keeps originals as ordinary files in a folder you choose. Tailscale gets around the carrier-grade NAT (CGNAT, where the ISP shares one public address among many homes) that most Jio and Airtel home connections use, with no port forwarding and no domain to buy. The catch is setup. Immich ships only as Docker, its docs "strongly discourage" Windows and Mac hosts, and a careful non-technical person needs roughly **30–90 minutes** to follow a guide. A no-Docker fallback exists: **copyparty**, a single download that serves a browsable gallery and accepts uploads. Its cost is that free iPhone uploads are manual. Four limits apply to every option:

- The laptop must be awake and plugged in.
- iOS, not the app, decides when background uploads run.
- Remote transfers that fall back to Tailscale's relays can drop to a few Mbps on Indian CGNAT.
- A single laptop drive is not a backup until a second copy exists.

## Immich is the only free option with real iPhone auto-backup

The deciding requirement is automatic backup from the iPhone to the user's own drive, and that eliminates most candidates. The comparison below ranks the options against that requirement. All are free except where noted.

| Option | Runs on a Windows or Mac laptop | Free iPhone experience | Photos stored as plain files | Verdict |
|---|---|---|---|---|
| **Immich** | Docker Desktop (Win) or OrbStack (Mac); 6 GB+ RAM | Native app, background backup, timeline, albums | Yes, in `UPLOAD_LOCATION` | **Default choice** |
| Ente self-host | Docker; 1 GB RAM; Windows guide needs manual MinIO bucket and CORS setup | Excellent official app, pointed at your server via a hidden setting | No, encrypted in object storage | Good, but fails "files on my drive" |
| Nextcloud AIO + Memories | Docker; 8 GB RAM and 4 cores | iOS auto-upload works mainly in the foreground | Yes | Too heavy for the gain |
| PhotoPrism | Docker | Web app (PWA) only; full-quality upload needs paid PhotoSync | Yes | Viewer, not backup |
| Lychee, PiGallery2, Photoview, LibrePhotos | Docker-first | No real phone backup | Yes | Galleries only |
| **copyparty** | Single `.exe` on Windows, Homebrew on Mac, no Docker | Safari upload (manual, resumable), web gallery | Yes | **Fallback for low-RAM laptops** |
| dufs, FileBrowser Quantum | Single binary | Upload and WebDAV, no documented gallery or HEIC previews | Yes | File drop, not photo cloud |
| Syncthing + Synctrain | Native apps | Semi-automatic photo export, on iOS's schedule | Yes | Free, but opportunistic |

Immich's hardware guidance is **at least 6 GB RAM, with 4 GB workable if machine learning is disabled** ([Immich requirements](https://docs.immich.app/install/requirements)). On Windows its Postgres database must stay in a Docker volume, not on an NTFS or exFAT drive ([SSD Nodes](https://www.ssdnodes.com/learn/lang/zh-hant/immich-on-windows-what-works)). The maintainers have said flatly there "won't be" a native Windows version ([GitHub #11785](https://github.com/immich-app/immich/discussions/11785)). The only community no-Docker desktop wrapper, emrisca/immich-desktop, has **1 star, no published release and unsigned installers** ([GitHub](https://github.com/emrisca/immich-desktop)), so it is not ready to give friends.

Ente has the simplest server: a one-command quickstart needing only Docker and **1 GB RAM** ([Ente quickstart](https://help.ente.io/self-hosting/installation/quickstart)). Its official iPhone app connects to your own server after **seven taps on the onboarding screen** ([Ente custom server](https://help.ente.io/self-hosting/guides/custom-server)). But phones fail to load photos until the storage endpoint in `museum.yaml` is changed from `localhost` ([Ente post-install](https://help.ente.io/self-hosting/installation/post-install)). The Windows path also needs manual bucket and CORS setup ([Ente Windows guide](https://ente.com/help/self-hosting/guides/windows)). Because Ente stores photos encrypted rather than as browsable files, it misses the point of "my photos on my drive". Nextcloud's iOS background upload has been reported as foreground-only from 2019 through December 2024 ([Nextcloud forum](https://help.nextcloud.com/t/ios-client-background-upload-not-working/65294); [GitHub nextcloud/ios #2026](https://github.com/nextcloud/ios/issues/2026)).

The lightweight route is weaker than it looks because the iPhone end is the bottleneck. copyparty's browser uploader splits files into checksummed chunks, resumes after drops or restarts, and has no size limit. It also offers WebDAV and a thumbnail gallery, but **HEIC thumbnails need the optional libvips library** ([copyparty README](https://github.com/9001/copyparty)). No free iPhone app backs up automatically to such a server. **PhotoSync's free tier sends reduced-quality JPEG conversions**. Full quality requires the one-time Pro purchase, and background Autotransfer is a Premium feature at about **$6.49/year or $25–30 lifetime** ([PhotoSync App Store](https://apps.apple.com/app/id415850124)). Synctrain is an open-source Syncthing client for iOS that can export the photo library into a synced folder. It runs in the background only "to the extent possible" ([sushitrain GitHub](https://github.com/pixelspark/sushitrain)).

## Tailscale is the only zero-cost tunnel that survives Jio and Airtel

Remote access decides whether this is a cloud or just a home server. In India, the default assumption must be that port forwarding fails. A Tailscale engineer writes that **Jio and Airtel put most home users behind CGNAT** ([Tailscale blog](https://tailscale.com/blog/peer-relays-international-networks)). Dynamic DNS does not help there ([GL.iNet forum](https://forum.gl-inet.com/t/configuring-port-forwarding-with-cgnat/67995?page=2)). Some Airtel lines have public IPs and some Jio Fiber users expose services over IPv6 ([DEV Community](https://dev.to/jagadeesh0074/exposing-services-behing-cgnat-my-home-lab-experience-with-jio-fiber-2ed2)). Even so, exposing a personal photo server to the internet is the highest-risk, highest-maintenance option and is wrong for a non-technical friend.

Tailscale's April 2026 pricing change kept the **Personal plan free for 6 users with unlimited devices, for non-commercial use** ([Tailscale pricing v4](https://tailscale.com/blog/pricing-v4)). That covers one owner several times over, and each friend runs their own free tailnet. Immich's own remote-access guide recommends it when ports cannot be opened. Its main downside is that the client must run on both the laptop and the phone ([Immich remote access](https://docs.immich.app/guides/remote-access/)).

The alternatives each break something. **Cloudflare Tunnel caps request bodies at 100 MB on the Free plan** ([Cloudflare limits](https://developers.cloudflare.com/workers/platform/limits/)). Immich users report video uploads over that size failing ([Immich #13573](https://github.com/immich-app/immich/discussions/13573)). A stable Cloudflare URL also needs a domain you pay for. **ngrok's free plan caps traffic at 1 GB a month** and shows an interstitial page ([ngrok limits](https://ngrok.com/docs/pricing-limits/free-plan-limits)). Pinggy's free tunnels end after 60 minutes ([agentdeals](https://agentdeals.dev/vendor/pinggy)). ZeroTier's free plan now allows **10 devices** for new accounts ([ZeroTier pricing](https://www.zerotier.com/pricing)), enough for one person, but it is no easier than Tailscale. NetBird's cloud free tier is generous at 5 users and 100 machines ([NetBird plans](https://docs.netbird.io/manage/settings/plans-and-billing)), with no ease-of-use advantage either.

Two Tailscale caveats matter on an iPhone. **Only one VPN app can use On Demand at a time**, so a commercial VPN on the phone will knock Tailscale off ([Tailscale iOS On Demand](https://tailscale.com/kb/1291/ios-vpn-on-demand)). Battery drain is also a recurring complaint ([Tailscale forum](https://forum.tailscale.com/t/ios-iphone-battery-draining-issue/1021)). To share one album with someone who installs nothing, **Tailscale Funnel** publishes the server on a free `ts.net` HTTPS address. It has "non-configurable" bandwidth limits and exposes the whole Immich login page to the internet ([Tailscale Funnel](https://tailscale.com/kb/1223/tailscale-funnel)). Turn it on only while sharing.

## Four limits no setup removes

**The laptop must be awake.** A sleeping laptop is unreachable. The iPhone queues photos and uploads them when the server comes back, so nothing is lost, but backup stops being continuous. On a Mac, enable "prevent automatic sleeping on power adapter". Closing the lid still sleeps the machine unless it is in clamshell mode or changed with `pmset` ([BlueBubbles docs](https://docs.bluebubbles.app/server/basic-guides/preventing-macos-from-sleeping)). On Windows, change both the plugged-in sleep timer and the lid-close action ([guide](https://pasqualepillitteri.it/en/news/779/disable-laptop-sleep-lid-close-ai-agents)). The realistic model is a laptop that stays plugged in at home on a desk.

**iOS controls background upload.** Immich's docs state the app **cannot control when iOS runs the background task**. Background App Refresh must be on, and opening the app more often makes background runs more frequent ([Immich automatic backup](https://docs.immich.app/features/automatic-backup)). Immich v3.0.0 (July 2026) added a scheduler built to back up a whole library in the background and runs sync and upload in parallel inside iOS's short window ([Immich v3.0.0](https://immich.app/blog/v3.0.0-release)). Apple's newer iOS 26.1 background-upload API had not been adopted as of the threads found ([Immich #23358](https://github.com/immich-app/immich/discussions/23358)). Expect "backs up within a day or when I open the app", not instant mirroring. One known bug reported Background App Refresh as off when it was on; toggling it in iOS Settings fixed it ([Immich #8611](https://github.com/immich-app/immich/issues/8611)).

**Relay speed is the CGNAT tax.** When both ends sit behind NAT and a direct connection fails, Tailscale falls back to its shared DERP relays. In the one India-sourced measurement, a peer relay improved throughput about **12.5x** over that DERP baseline ([Tailscale blog](https://tailscale.com/blog/peer-relays-international-networks)). A summary puts the baseline at roughly 2 Mbps ([summary](https://cluster-site.onrender.com/posts/how-tailscale-peer-relays-saved-my-holiday-a-12.5x-performance-boost-from-india/)). That measurement was India to North America; India-to-India relay speeds are unmeasured. Browsing thumbnails over a relay is tolerable; pulling a 4K video is slow. The fix costs nothing. Do the big initial upload and most new backups at home on the same Wi-Fi. There Tailscale connects directly over the LAN, so one Tailscale address works everywhere and you avoid Immich's unreliable automatic URL switching ([Immich #15220](https://github.com/immich-app/immich/issues/15220)).

**One drive is not a backup.** Copy the photo folder to an external USB drive on a schedule. Better, sync it one-way to a friend's PC, which can join your free tailnet. Use add-only transfers so a deletion on the phone cannot wipe the archive. Synctrain's album-sync mode, for example, **propagates iPhone deletions** ([sushitrain GitHub](https://github.com/pixelspark/sushitrain)). Keep iCloud until the laptop copy and the second copy are both verified.

## A friend-proof setup in nine steps

The plan below assumes a laptop with at least 8 GB RAM (16 GB is comfortable) and an internal drive with room for the library. Avoid external drives on Windows, where Docker struggles with them ([Immich Discord](https://www.answeroverflow.com/m/1382805260594057248)).

| Step | What to do | Why it matters |
|---|---|---|
| 1. Power | Set "never sleep when plugged in" and "do nothing on lid close" (Windows), or prevent sleep on power adapter (Mac) | A sleeping laptop is offline |
| 2. Docker | Windows: enable virtualization in BIOS, install Docker Desktop with WSL2, tick "start at login". Mac: install OrbStack (macOS 13+) | Immich runs only in Docker ([Docker WSL docs](https://docs.docker.com/desktop/features/wsl/); [OrbStack](https://docs.orbstack.dev/install)) |
| 3. Immich | Download `docker-compose.yml` and `.env` from the Immich release into a folder such as `C:\immich` | Official install path |
| 4. Photo folder | In `.env`, set `UPLOAD_LOCATION` to a folder on the internal drive; leave the database in its default Docker volume | Prevents the NTFS database failure |
| 5. Start | In a terminal in that folder, run `docker compose up -d`, open `http://localhost:2283`, create the admin account | First run |
| 6. Tailscale | Install Tailscale on the laptop and the iPhone, log in with the same account, note the laptop's MagicDNS name | Reachable from anywhere, CGNAT-proof |
| 7. iPhone | Install Immich, enter `http://<laptop-name>:2283`, turn on backup and Background App Refresh, enable Tailscale On Demand | Automatic backup |
| 8. First sync | Leave the phone on home Wi-Fi with the Immich app open and charging overnight | Big transfer goes over the fast LAN path |
| 9. Second copy | Schedule a nightly copy of the photo folder to an external drive (robocopy on Windows, Time Machine or rsync on Mac) | Real backup |

Pin the Immich version and update deliberately, because threads describe instances failing after an image update ([answeroverflow](https://www.answeroverflow.com/m/1328784057546575902)). If Docker Desktop will not start, antivirus or Hyper-V conflicts are the usual cause ([Docker troubleshooting](https://docs.docker.com/desktop/troubleshoot-and-support/troubleshoot/topics/)). For a friend whose laptop has 4–8 GB RAM, or who refuses Docker, replace steps 2–5 with copyparty. That means a single `copyparty.exe` on Windows or `brew install copyparty ffmpeg` on Mac ([copyparty README](https://github.com/9001/copyparty)). Upload from Safari, or set the iPhone camera to "Most Compatible" to avoid HEIC preview gaps on Windows. Paying about $25 once for PhotoSync Premium restores automatic upload, but that breaks the zero-cost rule.

## Get originals out of iCloud before cancelling it

The trap in leaving iCloud is ending up with space-saving copies instead of originals. Phone-side imports suffer from this too: with "Optimize iPhone Storage" on, the phone itself may hold only reduced versions.

On a Mac, the route is to set Photos to "Download Originals to this Mac", wait for the download to finish, then use File > Export > Export Unmodified Original. These menu steps come from general knowledge; Apple's support pages could not be fetched.

On Windows, iCloud for Windows downloads space-saving versions by default. Select everything and choose **"Always keep on this device"** to force full files ([Apple Community](https://discussions.apple.com/thread/251430295)). Some users report only reduced-resolution copies even so ([Apple Community](https://discussions.apple.com/thread/252110183)).

The most reliable cross-platform tool is **icloudpd**, a free command-line downloader with prebuilt executables. It saves Live Photos as image plus video and handles RAW+JPEG pairs. It also moves files it thinks are orphaned into a `.icloudpd-pruned` folder instead of deleting them. It requires "Access iCloud Data on the Web" to be enabled, and Advanced Data Protection to be off or bypassed with `--adp-web-access` ([icloudpd README](https://github.com/icloud-photos-downloader/icloud_photos_downloader)). It is volunteer-maintained and currently seeking a maintainer, so treat it as a migration tool rather than a permanent dependency.

Once the originals are on the laptop, add them to Immich through its web uploader or its command-line upload tool. Compare item counts against iCloud. Make the second copy, and only then reduce the iCloud plan.

## What is worth building with AI, and what is not

A custom photo server mostly re-creates copyparty or dufs. The hard parts are not the code an AI assistant writes quickly. **HEIC and HEVC decoding** needs external libraries such as libheif or libvips ([dev.to](https://dev.to/swapfileio/why-windows-still-cant-open-heic-files-in-2026-and-what-actually-works-5513)). Live Photos arrive as paired files, and large videos need resumable uploads. Above all, automatic background upload is impossible from a web app. iOS Shortcuts uploads **stop when the screen turns off** ([iphone-shortcuts-media-transfer](https://www.Github.com/bariseksi/iphone-shortcuts-media-transfer)). A native iOS app needs a Mac with Xcode. Signed with a free Apple ID, it **expires every 7 days** and is limited to 3 apps and 3 devices ([Apple Developer](https://developer.apple.com/support/compare-memberships/); [Expo](https://expo.dev/blog/apple-developer-program-explained-free-vs-paid)). That rules out handing it to friends without the paid program. Rebuilding what Immich's app already does well is weeks of work that ends up worse.

Two small tools close the real gap, which is setup and safety. Both estimates are reasoning, not measured data.

**The installer is the one piece worth real effort.** It would be a Windows PowerShell script plus a Mac shell script that:

- checks RAM and virtualization;
- installs Docker Desktop or OrbStack and Tailscale;
- downloads a pinned Immich release and writes `.env` with the photo folder the user picks;
- sets autostart and the no-sleep-when-plugged-in power settings;
- prints the laptop's Tailscale address and a QR code to scan into the iPhone app.

A beginner working with an AI assistant could get this working in **a weekend to two weeks**, most of it spent testing on a clean Windows machine and a clean Mac. It turns the 30–90-minute guide into "run one file, log in to Tailscale twice".

**The backup script takes hours, not days.** It makes a scheduled one-way copy of `UPLOAD_LOCATION` to an external drive or a friend's tailnet machine, with no deletions, and sends a weekly "last backup succeeded" notification.

Anything beyond these two, such as a custom gallery, a tray app or a native iPhone uploader, should wait until the Immich route has been lived with for a few months and a specific gap is known.

## Conclusion

The free personal photo cloud is already assembled from parts. The one missing piece is the first twenty minutes of setup. That reframes the AI-building question. The valuable artifact is not software that stores or shows photos but a repeatable installer and a written runbook that turn a friend's laptop into an Immich box without them opening a terminal. Even then, a laptop is a stopgap server. A friend who likes the result will get more from moving the same setup onto a spare always-on machine than from any custom code. Until then, the setup works if you accept "backs up overnight at home", keep a second copy, and keep iCloud until both copies are verified.

Two uncertainties deserve watching, because either would change the advice. The first is whether Immich adopts Apple's iOS 26.1 background-upload extension, which would make the iPhone side more dependable. The second is India-to-India relay speed on Tailscale, which is unmeasured. If it turns out acceptable, remote video access stops being a weak spot. If not, the home-Wi-Fi-first habit becomes permanent.
