# Personal photo cloud (Immich on a laptop + Tailscale): fixes for always-on, offline viewing, and backup safety

Research date: 2026-12-14. Note: in this research session, immich.app, docs.immich.app, tailscale.com and freepressjournal.in could not be fetched directly (network blocked). Immich docs were read from the GitHub raw markdown instead. Tailscale and Google One facts come from search snippets and should be re-checked on the vendor pages.

## (A) Keeping the server reachable: laptop power settings, Wake-on-LAN, cheap always-on hardware, split ML

### Takeaway
Waking a sleeping laptop remotely over Tailscale is unreliable. Wake-on-LAN magic packets are Layer 2 broadcasts that Tailscale (Layer 3) cannot carry by itself, so you need another always-on device on the home LAN to send them. Wi-Fi wake on laptops depends on the vendor, driver and standby mode. The simplest zero-cost fix is "lid closed = do nothing" while plugged in. The robust fix is to move the light Immich server to an always-on low-power box (Pi 5 8GB about ₹7–8.5k, or an N100/N150 mini PC about ₹20–35k+). Immich officially supports keeping machine learning on the laptop via "remote machine learning", with local fallback.

### Cited Findings
**Wake-on-LAN over Tailscale**
- Tailscale's own blog (Aug 19, 2025) says standard WoL typically works only on the local network. It pairs Tailscale with a helper device on the home LAN (UpSnap, a self-hosted WoL web dashboard, on a Raspberry Pi) that sends the magic packet. The magic packet is Layer 2, below Tailscale's Layer 3. — [Tailscale blog: WoL with UpSnap](https://tailscale.com/blog/wake-on-lan-tailscale-upsnap) (via search snippet; page not directly fetchable)
- Tailscale 1.26 release notes list "add Wake-on-LAN function to PeerAPI (no UI for it yet)". It still needs another tailnet node on the same LAN to send the packet. I found no current docs page showing a user-facing feature. — [Tailscale 1.26 wiki](https://www.github.com/tailscale/tailscale/wiki/Tailscale-1.26)
- Community alternatives include a Docker image that wakes LAN devices from any tailnet device. — [andygrundman/tailscale-wakeonlan](https://hub.docker.com/r/andygrundman/tailscale-wakeonlan); [HackerNoon: dedicated WoL server with Tailscale](https://hackernoon.com/make-a-dedicated-wake-on-lan-server-with-tailscale)
- Windows Modern Standby (laptop lid close enters it). Pattern-match wake on Wi-Fi works only during Modern Standby. In "disconnected standby", no wake patterns are configured for LAN or Wi-Fi. — [Microsoft: Wi-Fi power management for Modern Standby](https://learn.microsoft.com/nb-no/windows-hardware/design/device-experiences/wi-fi-power-management-for-modern-standby-platforms); [Microsoft: Networking power management for Modern Standby](https://learn.microsoft.com/el-gr/windows-hardware/design/device-experiences/networking-power-management-for-modern-standby-platforms)
- Older Microsoft guidance (Win10 1809/1903) says WoL is supported only from S3 sleep, or from hibernate if explicitly requested. — [Microsoft KB: Wake on LAN feature](https://learn.microsoft.com/en-US/troubleshoot/windows-client/deployment/wake-on-lan-feature)
- Example of vendor limits: Dell says Alienware x14 laptops cannot be woken from sleep via WoL on Windows 11. — [Dell KB 000195770](https://www.dell.com/support/kbdoc/en-gy/000195770/alienware-x14-laptops-do-not-support-wake-on-lan)
- On Modern Standby systems the adapter's power-management options can be greyed out. — [Intel support article](https://www.intel.com/content/www/us/en/support/articles/000059062/wireless.html)

**macOS lid-closed operation**
- Clamshell mode (lid closed) is officially supported with power plus an external display. Amphetamine's "Closed-Display Mode" needs the power adapter connected. It is unclear whether it works on battery with no monitor. — [Amphetamine (App Store India)](https://apps.apple.com/in/app/amphetamine/id937984704); [Amphetamine Closed-Display Mode support doc](https://iffy.freshdesk.com/support/solutions/articles/48001077199-amphetamine-closed-display-mode)
- `sudo pmset -a disablesleep 1` keeps a MacBook awake with the lid closed (undo with `sudo pmset -a disablesleep 0`; check with `pmset -g | grep SleepDisabled`). One guide warns that the internal display may stay lit under the lid. One tool author reports it works on macOS 26.3 on Apple Silicon (single first-hand report). — [9to5Mac, Jun 2026](https://9to5mac.com/2026/06/12/how-to-keep-your-mac-awake-even-when-your-macbook-lid-is-closed/); [Sleepless (GitHub)](https://github.com/Aboudjem/Sleepless); [Gadget Hacks](https://apple.gadgethacks.com/how-to/how-to-keep-macbook-awake-with-lid-closed-3-scenarios-explained/)

**Raspberry Pi 5 as always-on Immich host**
- Pi 5 8GB price in India is roughly ₹6,955–8,530 across retailers (ThinkRobotics guide, 2025; ThinkRobotics own price ₹8,249). IndiaMART sellers list it at about ₹6,800–8,200. Some aggregator listings (Smartprix ₹23,749, Ubuy ₹25,668) are stale or imports. A 2026 Robu price could not be verified. — [ThinkRobotics guide](https://thinkrobotics.com/blogs/learn/raspberry-pi-5-8gb-price-in-india-complete-buying-guide-2025); [Robocraze Pi 5 buying guide India 2026](https://robocraze.com/blogs/post/complete-raspberry-pi-5-buying-guide-india-2026); [IndiaMART listing](https://m.indiamart.com/proddetail/raspberry-pi-5-8gb-ram-all-new-raspberry-pi-5-board-2852893559488.html)
- A Pi running Immich draws about 5–15 W (guide figure, workload unspecified). In LinuxLinks tests, the Pi 5 had the lowest idle draw among the mini PCs compared. — [SunFounder: Immich on Raspberry Pi](https://www.sunfounder.com/blogs/news/immich-on-raspberry-pi-build-your-own-private-ai-photo-server); [LinuxLinks Pi 5 power consumption](https://www.linuxlinks.com/raspberry-pi5-mini-pc-power-consumption/)
- On a Pi, face detection can take 3–5x longer than on a desktop CPU. Guides suggest limiting the ML container to one worker or dropping ML entirely, which loses face recognition and smart search. An 8 GB Pi 5 is recommended when AI features are on. — [SSD Nodes: Immich on a Raspberry Pi, what works](https://www.ssdnodes.com/learn/lang/ja/immich-on-a-raspberry-pi-what-works); [selfhosting.sh: Immich on Raspberry Pi](https://selfhosting.sh/apps/immich/raspberry-pi/); [RaspberryTips](https://raspberrytips.com/immich-raspberry-pi-photos/)
- Hailo / Pi AI HAT acceleration for Immich ML is only a feature request. I found no confirmation that it is supported. — [Immich discussion #17230](https://github.com/immich-app/immich/discussions/17230)

**N100/N150 mini PC (India)**
- MSI Cubi N (N100, 16GB) costs ₹20,499 at a third-party retailer (price unverified). GMKtec G3 Plus (N150, 16GB/512GB) is ₹34,299 on Amazon (MRP ₹44,999). Skullsaints Agni (N150, 16GB/128GB) is ₹33,999 on Smartprix (updated Oct 28, 2026). Beelink imports via Ubuy cost about ₹48–50k. A DesiDime thread says Chinese mini PC brands are scarce in India or cost 2–3x the US price. — [Variety Infotech](https://varietyinfotech.com/?p=59734); [PriceBefore GMKtec](https://www.pricebefore.com/gmktec-mini-pc-intel-twin-lake-p1078173.html); [Smartprix mini PCs](https://www.smartprix.com/computers/mini-type); [DesiDime](https://www.desidime.com/discussions/intel-n100-n150-pc-efficient-from-asus-now-available-in-india)

**Old Android phone as server**
- There is a working community port, "immich-native-android", for Termux on aarch64. It runs Node.js, Redis and Python ML natively, with PostgreSQL inside a proot Debian container because Android lacks glibc and kernel features. — [DEV: Immich on Android/Termux without Docker or root](https://dev.to/gennyi07/immich-on-androidtermux-without-docker-root-or-glibc-aarch64-port-301i)
- PostgreSQL on old phone kernels can fail with "could not create shared memory segment: Function not implemented" (no System V IPC). — [DEV: PostgreSQL on a kernel with no SysV IPC](https://dev.to/raphplt/i-ran-postgresql-on-a-kernel-with-no-system-v-ipc-and-turned-an-old-phone-into-a-247-photo-server-50ja)
- Getting Docker running reliably in Termux is the main obstacle (r/selfhosted, May 2025). Immich-class apps want 6 GB+ RAM, and Android may kill background processes. — [r/selfhosted thread (mirror)](https://redlib.hbubli.cc/r/selfhosted/comments/1kctl1f/viability_check_running_docker_services_eg_immich); [HomeDroid listing](https://openapps.pro/apps/homedroid)
- An Android Authority writer (May 2026) used an old Pixel via Termux for a different photo server (Lychee), not Immich. — [Android Authority](https://androidauthority.com/google-photos-alternative-self-hosting-pixel-3665971)

**Split server: light always-on host + ML on laptop**
- Immich officially supports "remote machine learning". The server sends previews to an ML container on another machine. Only Smart Search and Face Detection run remotely; Facial Recognition (clustering) runs server-side. Both hosts need the same Immich version. Add the remote URL in Admin > Machine Learning Settings. — [Immich docs: remote-machine-learning.md (GitHub)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/guides/remote-machine-learning.md)
- Multiple ML URLs are tried in order. If you keep the local URL as a fallback alongside the remote one, jobs still run locally when the laptop is off. If you list only the remote URL, jobs fail while it is offline and must be re-queued via "Missing" on the Job Status page. The ML container has no built-in auth, so expose it only over the tailnet or LAN. — [same doc](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/guides/remote-machine-learning.md)

### Inferences
- **Zero-cost "stay on" recipe.** On Windows: Control Panel > Power Options > "Choose what closing the lid does" > Plugged in: Do nothing, and Sleep: Never (plugged in). Also turn off "Allow the computer to turn off this device to save power" on the network adapter. On Mac: System Settings > Battery/Energy > "Prevent automatic sleeping when the display is off" on power adapter, plus `pmset disablesleep 1` or Amphetamine for lid-closed use. These Windows menu paths are standard but were not verified against a source in this session.
- WoL is not a good fit for non-technical friends. It needs a second always-on LAN device, Ethernet is far more reliable than Wi-Fi, and laptop support varies. If you already own an always-on device (Pi), it is simpler to run Immich on that device.
- **Recommended architecture for friends who want face search.** Run Immich server + Postgres on a Pi 5 8GB (or an old spare laptop) with photos on a USB SSD/HDD. Point ML at the laptop as remote ML, with the Pi's own ML (or none) as fallback. Photos stay viewable 24x7 and heavy indexing catches up when the laptop is on.
- **Power cost estimate.** This assumes a typical Indian residential tariff of about ₹6–8/kWh, which I did not verify. A Pi 5 at about 5–8 W average uses roughly 4–6 kWh/month, about ₹25–50/month. An N100 mini PC at about 8–15 W idle uses about 6–11 kWh/month, about ₹40–90/month. A laptop left on 24x7 at about 10–25 W uses about 7–18 kWh/month, about ₹45–145/month.
- An old Android phone is not recommended for non-technical users: it needs a community port, a proot Postgres, and battery-swelling risk from always being on charge.
- An old spare laptop running Linux (or the same Docker setup), plugged in with the lid "do nothing" setting, is the true ₹0 always-on option. It also acts as a UPS for power cuts.

### Gaps
- Exact current (Dec 2026) Pi 5 price on Robu.in/official resellers could not be confirmed.
- No measured wattage for Immich + ML on a Pi 5 at idle was found.
- Tailscale's PeerAPI WoL capability is unclear: whether it is user-exposed and which node sends the packet.
- Indian electricity tariffs were not sourced; the cost figures above are assumptions.

## (B) Viewing photos when the laptop/server is off

### Takeaway
As of late 2026, the official Immich iOS app does not offer "make album available offline". That request (#7627) is still an open feature request, with comments as recent as Nov 5, 2026. Thumbnails are cached only opportunistically. Photos that still exist in the phone's own library stay viewable, because the app shows local assets. So the practical answer is: don't use Immich's "Free Up Space" on items you want offline, or keep a small low-res copy elsewhere, for example a free 10 GB Ente account or an exported album.

### Cited Findings
- Feature request "Make an album available offline" (#7627) is still open with no maintainer commitment. A maintainer cross-referenced #1641 on Oct 19, 2026. The latest comments are dated Nov 5, 2026. A user (rcarpa) built an unofficial iOS fork with offline albums via TestFlight but does not plan to maintain it. Albums can be downloaded from the web UI but not in the mobile app. — [Immich discussion #7627](https://github.com/immich-app/immich/discussions/7627)
- Users report that cached thumbnails get cleared, and they request full local caching of thumbnails/previews. — [Immich discussion #9706: Improved caching on mobile app](https://github.com/immich-app/immich/discussions/9706)
- A report on the new iOS timeline (server 2.3.1) says the timeline reloads every time the app opens, whereas the old timeline loaded thumbnails instantly. — [Immich issue #26873](https://github.com/immich-app/immich/issues/26873)
- The app has thumbnail/full-image cache size settings and a clear-cache button (commit, ship date unclear). Thumbnails are cached unless "Prefer Remote Images" is enabled. — [commit mirror](https://ark.sudovanilla.org/Infrastructure/immich/commit/25e68cf8262ace1524e82e48cf75ac1d6d5b59b8); [Answer Overflow thread](https://www.answeroverflow.com/m/1305106477836406867)
- Immich v2.5.0 added "Free Up Space", which removes local copies of already-backed-up media. That is the opposite of offline viewing. v2.6.0 (Mar 19, 2026) and v3.0.0 (Jul 1, 2026) release highlights do not mention offline albums. — [Immich v2.6.0 release](https://immich.app/blog/v2.6.0-release); [Immich v3.0.0 release](https://immich.app/blog/v3.0.0-release) (via search snippets)
- Ente offers 10 GB free "forever". Paid plans start at 50 GB, and a 2025 price was $2.49/month for 50 GB. Ente uses a single global price, with no INR-specific price found. — [Ente help: Storage and Plans](https://help.ente.io/photos/faq/storage-and-plans); [Ente pricing update blog](https://ente.com/blog/pricing-update/); [TechCrunch, Apr 2025](https://techcrunch.com/2025/04/01/ente-wants-to-take-on-google-photos-with-its-privacy-first-photo-storage-service)

### Inferences
- **Easiest zero-cost approach.** Keep the photos you care about in the iPhone's Photos library. Immich backs them up but still shows them from the device. If iCloud Photos is on, iOS "Optimize iPhone Storage" keeps small local versions. Don't run Immich's "Free Up Space" on everything.
- **For an offline "favourites" set.** Periodically export a favourites album from the Immich web UI at reduced size, then save it into the phone's Photos or Files app. Alternatively, upload that small set to a free Ente 10 GB account. At about 0.3–0.5 MB per downscaled JPEG (an assumption), 10 GB holds roughly 20k–30k previews.
- Scrolling the Immich timeline while at home warms the thumbnail cache, which helps partially, but it is not guaranteed to persist.
- The best structural fix for (B) is fixing (A): run an always-on server so "laptop off" no longer matters.

### Gaps
- I could not read the Immich mobile-app docs page or full v3.x changelogs directly, so a minor 2026 offline-caching improvement can't be fully ruled out.
- Google Photos "Storage saver" free-tier terms were not researched in this session. Google Photos has had no unlimited free tier since 2021, and anything uploaded counts against the 15 GB Google account quota; this is from background knowledge, not a source fetched here.

## (C) Backup safety: getting a second (and third) copy for free or near-free

### Takeaway
Immich explicitly does not back up your files; it only auto-dumps its database, daily at 02:00 with 14 kept, to `UPLOAD_LOCATION/backups`. Minimal 3-2-1:
1. The originals on the laptop.
2. A scheduled copy of the whole `UPLOAD_LOCATION` to an external USB drive (robocopy/FreeFileSync on Windows, Time Machine on Mac).
3. An off-site copy via Syncthing over Tailscale to a friend's or relative's PC, receive-only with staggered versioning.

All three cost ₹0 beyond a drive. Free cloud tiers (B2 10 GB, Ente 10 GB, MEGA 20 GB, Google 15 GB) only cover a small library or the database dumps. Cheapest paid off-site: Google One 2 TB at about ₹650/month list (frequent promos), or Backblaze B2 at $6.95/TB/month (raised in 2026).

### Cited Findings
**Immich's own backup**
- Immich automatically creates database dumps in `UPLOAD_LOCATION/backups`: daily at 2:00 AM, keeping the last 14. This is configurable under Administration > Settings > Database Dump Settings, and a dump can be triggered manually from Job Queues. — [Immich docs: backup-and-restore.md (GitHub)](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/administration/backup-and-restore.md)
- Critical folders are `library`, `upload` and `profile` (originals), plus `backups` (DB dumps). `thumbs` and `encoded-video` can be regenerated. The docs recommend backing up all of `UPLOAD_LOCATION` and a 3-2-1 strategy. Immich does not do filesystem backups for you. — [same doc](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/administration/backup-and-restore.md)
- DB dumps contain only metadata. Back up the DB and the files together, ideally with immich-server stopped, or DB first and then files. Don't edit files in these folders by hand. Backup/restore changed in v2.5.0. — [same doc](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/administration/backup-and-restore.md)

**Syncthing to a friend's PC**
- Versioning is per folder and per device, and applies to changes received from other devices. On a receive-only folder, use "Staggered" versioning to keep deleted or replaced files in `.stversions`; a max age of 0 keeps them forever. Without versioning, deletions still propagate to the receive-only copy. Syncthing maintainers say it is not a full backup system on its own. — [Syncthing docs: File Versioning](https://docs.syncthing.net/users/versioning); [Syncthing forum: versioning and folder types](https://forum.syncthing.net/t/confused-about-versioning-and-folder-types/16311)

**Cloud tiers and prices**
- Backblaze B2: the first 10 GB is free permanently. The price rose from $6 to $6.95/TB/month in 2026 (sources disagree on March vs 1 May 2026). Egress up to 3x stored data is free. Pay-as-you-go API calls are free. — [Backblaze B2 pricing](https://www.backblaze.com/cloud-storage/pricing); [Backblaze blog: pricing and product updates](https://backblaze.com/blog/backblaze-pricing-and-product-updates/); [Cloudwards 2026](https://www.cloudwards.net/backblaze-pricing/)
- Google One India: 2 TB is listed at ₹650/month (₹6,500/year). Promos exist, e.g. Diwali 2025: 2 TB at ₹11/month for 3 months (expired Oct 31, 2025). A Dec 2025 report says Google cut annual-plan prices in India, but the new figures were not retrieved. There is also a 30 GB "Lite" plan in India. — [Free Press Journal: Google One in India](https://www.freepressjournal.in/tech/google-one-in-india-plans-benefits-is-it-worth-subscribing); [Digit: Diwali 2025 offers](https://www.digit.in/news/general/google-one-diwali-2025-offers-cloud-storage-plans-now-start-at-just-rs-11-for-3-months-all-plans-here.html); [Free Press Journal: price cuts on annual plans](https://www.freepressjournal.in/tech/google-one-slashes-prices-on-annual-plans-in-india-what-you-need-to-know); [Croma: Google One Lite](https://croma.com/unboxed/google-one-lite-plan-launched)
- MEGA free plan: 20 GB with a limited (unspecified) transfer quota. — [Cloudwards MEGA review](https://www.cloudwards.net/mega-review/); [ITPro MEGA review](https://www.itpro.com/cloud/cloud-storage/367993/mega-cloud-storage-review)
- Ente free plan: 10 GB forever, end-to-end encrypted. — [Ente help](https://help.ente.io/photos/faq/storage-and-plans)

### Inferences
- **Minimal 3-2-1 for a non-technical friend (₹0 recurring, about ₹4–6k one-time for a 1–2 TB USB HDD; price not sourced).**
  1. **Copy 1:** the laptop.
  2. **Copy 2:** the USB drive.
     - Windows: a Task Scheduler job running `robocopy "D:\immich" "E:\immich-backup" /MIR /R:1 /W:1 /LOG:E:\backup.log` nightly after 02:30, once the DB dump has run. Note that `/MIR` propagates deletions, so keep the DB dumps (14 days) or use FreeFileSync's "Versioning" deletion mode for safety.
     - Mac: point Time Machine at the drive. It is hourly and versioned automatically.
  3. **Copy 3:** Syncthing over Tailscale to a relative's or friend's PC. The friend's folder is receive-only with Staggered versioning, so ransomware or accidental deletion on your laptop doesn't wipe the off-site copy.
- restic or Kopia (both free) give encrypted, deduplicated, versioned snapshots to a USB drive or to B2/SFTP. They suit the technically inclined, and Kopia has a GUI. These tools were not separately sourced in this session.
- Free cloud only works for small libraries. Combined free tiers (Ente 10 GB + B2 10 GB + MEGA 20 GB + Google 15 GB, shared with Gmail; OneDrive 5 GB) total about 60 GB, and splitting across them is fragile. Use free cloud for the DB dumps plus a favourites set, not the whole library.
- **Cheapest paid off-site for about 1 TB.** B2 costs about $6.95/month (about ₹600 at about ₹86/USD, an assumed rate). Google One 2 TB costs ₹650/month list, or less on annual or promo pricing, and it is easier for non-technical users via the Drive desktop app. Backblaze Personal Backup (unlimited, flat-rate) was not researched.

### Gaps
- The current (Dec 2026) Google One India 2 TB annual price after the Dec 2025 cut was not retrieved.
- Google Drive 15 GB and OneDrive 5 GB free quotas were not re-verified with a source this session.
- Backblaze Personal Backup current pricing and Indian availability were not researched.
- Indian prices for external HDDs/SSDs were not sourced.
