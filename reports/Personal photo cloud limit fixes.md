# Fix your home photo cloud's seven weak spots

Your free photo cloud is a laptop at home that stores your iPhone photos, plus a private tunnel that lets your phone reach it from anywhere. It works well, but it has seven weak spots, and most of them can be fixed for free with a few settings changes. **Four limits cannot be fully removed without spending a little money or accepting a trade-off.** First, the laptop is the server, so when it sleeps, the cloud is gone. Second, Apple, not the Immich app, decides when the iPhone uploads in the background. Third, connections away from home can be slow because Jio and Airtel hide homes behind shared addresses. Fourth, a single laptop is not a backup. The cheapest change with the biggest effect is free: make the laptop never sleep while plugged in, and do big uploads on home Wi-Fi. A USB drive that keeps a second copy is the cheapest paid fix. The biggest upgrade, at about ₹7,000–8,500, is moving the server onto a small always-on Raspberry Pi 5 ([ThinkRobotics](https://thinkrobotics.com/blogs/learn/raspberry-pi-5-8gb-price-in-india-complete-buying-guide-2025)). This report explains how the system works in plain words, ranks the fixes for each limit, is honest about what stays broken, and ends with a two-tier plan and a checklist.

## How the system works: a locker, a private corridor and a courier

Think of it as three parts.

**The locker is Immich on your laptop.** Immich is free software that works like your own Google Photos. It keeps your original photos as normal files in a folder you choose, and it shows them as a timeline with albums. It runs inside **Docker**, a tool that packs a program and everything it needs into sealed boxes called "containers". Docker is why setup feels technical: it is an extra layer between Immich and Windows or macOS.

**The private corridor is Tailscale.** Indian home internet from Jio and Airtel usually uses **CGNAT** (carrier-grade NAT). That means many homes share one public internet address, like a building with one street number and no flat numbers. Outsiders cannot knock on your flat's door directly. Tailscale gets around this. Both your laptop and your iPhone call out to Tailscale, and Tailscale introduces them so they can talk through an encrypted private network. It is free for personal use with up to 6 users ([Tailscale pricing](https://tailscale.com/blog/pricing-v4)).

**The courier is the Immich iPhone app.** It picks up new photos and carries them through the corridor to the locker. The catch is that Apple only lets the courier work in short bursts. iOS decides when those bursts happen, not the app ([Immich docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)).

Each of the seven limits below comes from one of these three parts. The tables rank fixes from "do this first" to "only if you need it".

## Limits 1 and 7: the laptop is the cloud, so when it sleeps, the cloud is gone

### Limit 1: the laptop must stay awake

A sleeping laptop is like a locked shop. The phone does not lose photos, because it waits and uploads later. But nothing new backs up, and nothing can be viewed while the laptop sleeps.

| Rank | Fix | Cost | Effort |
|---|---|---|---|
| 1 | Change power settings: never sleep when plugged in, and "do nothing" when the lid closes | Free | 5 minutes |
| 2 | Make Docker (or OrbStack) start at login, so Immich returns after a restart | Free | 2 minutes |
| 3 | Mac with the lid closed: use the free Amphetamine app's Closed-Display Mode, or one Terminal command | Free | 10 minutes |
| 4 | Move the server to an always-on Raspberry Pi 5 (8 GB) or an old spare laptop | ₹0–8,500 | An afternoon |
| 5 | Keep face search on the laptop, but run the main server on the Pi ("remote machine learning") | Free once you have the Pi | An hour |

On **Windows**, go to Power Options. Set "When I close the lid" to *Do nothing* and Sleep to *Never* when plugged in. In the network adapter settings, untick "Allow the computer to turn off this device to save power". On a **Mac**, turn on "Prevent automatic sleeping when the display is off" for the power adapter. Closing a MacBook lid still forces sleep. Amphetamine's Closed-Display Mode handles that, but only on charger ([Amphetamine](https://apps.apple.com/in/app/amphetamine/id937984704)). The Terminal command `sudo pmset -a disablesleep 1` keeps a closed MacBook awake; undo it with `sudo pmset -a disablesleep 0` ([9to5Mac](https://9to5mac.com/2026/06/12/how-to-keep-your-mac-awake-even-when-your-macbook-lid-is-closed/)).

**Skip "wake the laptop remotely" (Wake-on-LAN).** It sounds like the perfect fix, but the wake-up signal only travels inside your home network. Tailscale cannot carry it alone, so you would need a second always-on device at home to send it ([Tailscale blog](https://tailscale.com/blog/wake-on-lan-tailscale-upsnap)). Many modern Windows laptops cannot be woken this way from sleep at all ([Microsoft](https://learn.microsoft.com/nb-no/windows-hardware/design/device-experiences/wi-fi-power-management-for-modern-standby-platforms); [Dell example](https://www.dell.com/support/kbdoc/en-gy/000195770/alienware-x14-laptops-do-not-support-wake-on-lan)). If you are going to buy a second always-on device anyway, simply run Immich on it.

**The real cure is a small dedicated box.** A Raspberry Pi 5 with 8 GB of memory costs about **₹6,955–8,530** in India ([ThinkRobotics](https://thinkrobotics.com/blogs/learn/raspberry-pi-5-8gb-price-in-india-complete-buying-guide-2025)). It draws roughly **5–15 watts**, about the same as a phone charger to a small bulb ([SunFounder](https://www.sunfounder.com/blogs/news/immich-on-raspberry-pi-build-your-own-private-ai-photo-server)). The trade-off is that the Pi is slow at the "smart" features: face detection can take **3–5 times longer** than on a desktop ([SSD Nodes](https://www.ssdnodes.com/learn/lang/ja/immich-on-a-raspberry-pi-what-works)). Immich officially lets the Pi hand that heavy work to your laptop whenever the laptop is on. If you keep the Pi's own processing listed as a fallback, nothing breaks when the laptop is off ([Immich remote ML docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/guides/remote-machine-learning.md)). An old spare laptop with the same "never sleep" settings is the true ₹0 version, and its battery doubles as protection against power cuts. N100-class mini PCs are faster but cost **₹20,000–35,000** in India ([Smartprix](https://www.smartprix.com/computers/mini-type); [PriceBefore](https://www.pricebefore.com/gmktec-mini-pc-intel-twin-lake-p1078173.html)). That is overkill for one person.

**Old Android phones are not a good server.** It can be done, but only with community hacks and workarounds for the database ([DEV](https://dev.to/gennyi07/immich-on-androidtermux-without-docker-root-or-glibc-aarch64-port-301i)).

### Limit 7: viewing photos when the laptop is off

**This cannot be fully fixed inside Immich today.** The request to "make an album available offline" in the iPhone app is still open as of November 2026, with no promise from the developers ([Immich #7627](https://github.com/immich-app/immich/discussions/7627)). Thumbnails are stored on the phone only loosely and can be cleared ([Immich #9706](https://github.com/immich-app/immich/discussions/9706)).

There is a simple free workaround. **Photos still in your iPhone's own Photos library stay visible no matter what**, and the Immich app shows them from the phone. So do not use Immich's "Free Up Space" button on photos you want with you, because it deletes the phone copies of backed-up items ([Immich v2.5 notes via v2.6 blog](https://immich.app/blog/v2.6.0-release)). For a "favourites to carry everywhere" set, download a favourites album from the Immich website at smaller size and save it into Photos or Files. You can also upload that set to a free Ente account, which gives **10 GB free forever** ([Ente](https://help.ente.io/photos/faq/storage-and-plans)). The only structural fix is the one for Limit 1: a server that never turns off.

## Limits 2 and 3: the phone and the network decide your speed

### Limit 2: iPhone background uploads are unreliable

Apple treats background work like a strict school bell. The app gets a short break when iOS chooses, and must stop when the bell rings. Immich's docs say plainly that the app **"cannot control when the background upload task will run"** ([Immich docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md)). Immich v3.0 (July 2026) made the most of those breaks by starting uploads right away instead of waiting ([Immich v3.0](https://immich.app/blog/v3.0.0-release)). Apple added a new background-upload feature in iOS 26.1, but it needs the server address built into the app. That does not fit Immich, where everyone has their own server. Apple has already marked the feature as deprecated (being phased out) in iOS 27 ([Apple](https://developer.apple.com/documentation/PhotoKit/uploading-asset-resources-in-the-background); [test project](https://github.com/johannesvogel/photo-uploader-for-immich)). Users still complained in late November 2026 that background sync is "still poor" ([Immich #25777](https://github.com/immich-app/immich/discussions/25777)).

| Rank | Fix | Cost | Effort |
|---|---|---|---|
| 1 | Update the server and the app to Immich v3.4 or newer (stay off the v4 test versions) | Free | 10 minutes |
| 2 | Turn on Background App Refresh for Immich, and give it Full photo access (not "Limited") | Free | 1 minute |
| 3 | Do the first big backup with the app open, on home Wi-Fi, plugged in, with Auto-Lock set to Never | Free | One night |
| 4 | Open the Immich app about once a day; this is the most reliable "upload now" button | Free | Habit |
| 5 | Keep Tailscale on, with On Demand enabled, and use the laptop's Tailscale name as the server address | Free | 5 minutes |
| 6 | Avoid Low Power Mode overnight, and don't swipe Immich away in the app switcher | Free | Habit |

The current stable version is **v3.4.2 (18 November 2026)**. The v4.0 release candidates are test versions that warn you to back up first ([Immich releases](https://github.com/immich-app/immich/releases)). iOS runs background tasks more often for apps you open often ([Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx)). Opening the app also starts a backup immediately. If the app wrongly says Background App Refresh is off, switch it off and on again in iOS Settings ([Immich #22661](https://github.com/immich-app/immich/issues/22661)). Tip 6 is standard iOS behaviour rather than something Immich documents.

**If you use iCloud with "Optimize iPhone Storage", expect slow uploads.** In that mode the phone holds only small copies, so Immich must first download each original from iCloud before it can upload it. That uses data and storage and often runs out of background time ([Immich docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/features/mobile-backup.md); [Immich #23245](https://github.com/immich-app/immich/discussions/23245)). Do the first import in the foreground.

**Tailscale caveat:** only one VPN app with "On Demand" can be active on an iPhone. A commercial VPN will knock Tailscale off ([Tailscale On Demand](https://tailscale.com/kb/1291/ios-vpn-on-demand)).

**Third-party uploader apps do not escape Apple's rules** ([YAIIU](https://apps.apple.com/app/id6757139615); [cairn](https://apps.apple.com/app/id6763392945)), so stick with the official app. **What stays unfixable:** iCloud-style instant, invisible background upload. Realistically, expect "backed up by the next morning, or whenever I open the app".

### Limit 3: slow connections away from home

When your phone and laptop are both behind Jio or Airtel's shared addresses, Tailscale sometimes cannot connect them directly. It then routes traffic through its own shared relay servers, called **DERP**. Picture a post office that forwards your parcel instead of you handing it over directly. Tailscale has one in Bengaluru ([Tailscale DERP list](https://tailscale.com/docs/reference/derp-servers)), but it is shared by many users. One Delhi user described his relayed connection as **"barely usable"** ([Tailscale blog](https://tailscale.com/blog/peer-relays-international-networks)).

**First, check whether you even have the problem.** On the laptop, open a terminal and run `tailscale ping <iphone-name>` while the phone is on mobile data. "via DERP(blr)" means the connection is relayed. An IP address and port number means it is direct ([Tailscale connection types](https://tailscale.com/docs/reference/connection-types)). The iPhone's Tailscale app also shows each device's connection type.

| Rank | Fix | Cost | Effort |
|---|---|---|---|
| 1 | Do big uploads and video viewing on home Wi-Fi, where the connection is always direct and fast | Free | Habit |
| 2 | Turn on IPv6 in your Jio/Airtel router settings | Free | 15 minutes |
| 3 | Ask your ISP to enable IPv6, or ask Airtel to take you off CGNAT | Free | A phone call or email |
| 4 | Set up a free "peer relay" (your own private forwarding point) on a free Oracle Cloud server in Mumbai or Hyderabad | Free, card needed to sign up | 1–2 hours, technical |

**IPv6 is the best free fix.** IPv6 is the newer internet address system, with enough addresses for every device to have its own "flat number". Tailscale treats IPv6 devices as easy to connect directly **"in almost every situation"** ([Tailscale](https://tailscale.com/docs/reference/device-connectivity)). Jio and Airtel mobile data already run mostly on IPv6 ([Jio at APNIC](https://conference.apnic.net/50/assets/files/APCS790/Harnessing-the-power-of-IPv6.pdf)). Home routers often give out IPv6 too, but sometimes with a firewall that blocks it. Results vary from house to house ([DesiDime](https://desidime.com/discussions/port-forwarding-in-jio); [TechEnclave](https://techenclave.com/t/airtel-fiber-port-forwarding-over-ipv6/274228)). Set the router to "IPv4 + IPv6" (dual stack), then run the ping test again.

**Peer relays are the strong fallback.** Since February 2026 they are **free on the Personal plan** ([Tailscale](https://tailscale.com/blog/peer-relays-ga)). In the Delhi case, switching to one made the connection **12.5 times faster** ([Tailscale blog](https://tailscale.com/blog/peer-relays-international-networks)). Oracle's free tier includes 10 TB a month of outgoing traffic ([Oracle](https://www.oracle.com/cloud/free/)), far more than one person's photos will ever use. Your photos stay encrypted the whole way, so the relay cannot see them. The caveats are real, though. Oracle's free limits reportedly changed in 2026, free servers are sometimes unavailable, and accounts can be disabled ([InfoQ](https://infoq.com/news/2026/07/oracle-cloud-free-tier-limits/)). The setup also needs a command line ([Tailscale peer relay docs](https://tailscale.com/docs/features/peer-relay)). Treat it as optional and disposable.

**What stays unfixable:** your home **upload** speed is the ceiling when you view photos from outside. Even a perfect direct connection cannot beat it.

## Limits 4, 5 and 6: safety, weight and sharing

### Limit 4: one laptop is not a backup

If the laptop's drive dies, is stolen or gets a virus, every photo goes with it. **Immich does not back up your photos.** It only saves daily snapshots of its own database (its index of albums, faces and so on). It keeps 14 of them, made at 2 AM, inside the photo folder ([Immich backup docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/administration/backup-and-restore.md)). The standard rule is **3-2-1**: three copies, on two kinds of storage, one of them in a different building.

| Rank | Fix | Cost | Effort |
|---|---|---|---|
| 1 | Keep iCloud or Google Photos until copies 2 and 3 exist and you have checked them | Whatever you already pay | None |
| 2 | Nightly copy of the whole Immich photo folder to a USB hard drive (Mac: Time Machine; Windows: FreeFileSync with "Versioning") | Price of a 1–2 TB drive | 20 minutes |
| 3 | Off-site copy: free Syncthing over Tailscale to a relative's PC, set as "receive only" with "Staggered" versioning | Free | 30–60 minutes |
| 4 | Paid cloud copy, if no relative's PC is available: Backblaze B2 at $6.95 per TB per month, or Google One 2 TB at ₹650 a month list price | Small monthly fee | 30 minutes |

Back up the **whole** photo folder (Immich calls it `UPLOAD_LOCATION`), because it holds both the originals and the database snapshots ([Immich backup docs](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/administration/backup-and-restore.md)). **Deletion is the hidden danger.** A plain "mirror" copy also mirrors your mistakes: delete a photo by accident and the backup deletes it too. That is why the table says "Versioning" (keep old and deleted files in a side folder). On the relative's PC, use Syncthing's Staggered versioning, because without it deletions still flow through ([Syncthing docs](https://docs.syncthing.net/users/versioning)). Free cloud plans are too small for a whole library: Ente 10 GB ([Ente](https://help.ente.io/photos/faq/storage-and-plans)), Backblaze B2 10 GB ([Backblaze](https://www.backblaze.com/cloud-storage/pricing)), MEGA 20 GB ([Cloudwards](https://www.cloudwards.net/mega-review/)). They are fine for the database snapshots or a favourites set. Google One prices in India have had deep promotions, such as ₹11 a month for three months at Diwali 2025, and annual plans were cut in December 2025 ([Digit](https://www.digit.in/news/general/google-one-diwali-2025-offers-cloud-storage-plans-now-start-at-just-rs-11-for-3-months-all-plans-here.html); [Free Press Journal](https://www.freepressjournal.in/tech/google-one-slashes-prices-on-annual-plans-in-india-what-you-need-to-know)). Check the current price before paying.

### Limit 5: Docker is heavy and setup is fiddly

Immich wants **at least 6 GB of memory (8 GB recommended)**. It can get by on **4 GB if you switch off machine learning**, the "AI" part that finds faces and lets you search "beach" ([Immich requirements](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)). On a laptop that memory is taken from everything else you run. There is **no official no-Docker version for Windows or Mac**. The community versions lag behind and are unsupported ([immich-native-macos](https://github.com/4v3ngR/immich-native-macos); [Immich #1657](https://github.com/immich-app/immich/discussions/1657)).

| Rank | Fix | Cost | Effort |
|---|---|---|---|
| 1 | Mac: use OrbStack instead of Docker Desktop (free for personal use, generally lighter) | Free | 10 minutes |
| 2 | Add `MACHINE_LEARNING_MODEL_REVISION=v2` to the settings file for a lighter AI model | Free | 2 minutes |
| 3 | Low on memory: turn machine learning off in Administration > Settings and remove that container | Free, but you lose face and smart search | 10 minutes |
| 4 | Windows: cap Docker's memory with a `.wslconfig` file (for example `memory=6GB`) | Free | 5 minutes |
| 5 | Pin the version (`IMMICH_VERSION=v3`) and update about a week after each new release, never to test ("rc") versions | Free | Habit |

These come from Immich's own guidance ([Immich FAQ](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/FAQ.mdx); [Immich releases](https://github.com/immich-app/immich/releases)) and OrbStack's licence terms ([OrbStack](https://docs.orbstack.dev/licensing)). Docker Desktop is also free for personal use ([Docker](https://docs.docker.com/subscription/desktop-license/)). **The Windows trap that breaks most installs:** Immich's database must stay in Docker's own storage ("named volume"). It must never sit on a normal Windows drive (NTFS), a USB drive formatted as exFAT, or a network share ([Immich requirements](https://raw.githubusercontent.com/immich-app/immich/main/docs/docs/install/requirements.md)). Leave the default setting alone and only point the *photo* folder where you want it. The `.wslconfig` tip is a standard Windows setting rather than Immich advice. **What stays unfixable:** on Windows and Mac, Docker remains a hidden virtual machine that uses memory. A Raspberry Pi running Linux removes that overhead entirely.

### Limit 6: sharing with people who have no app

Tailscale is a private club, so a friend without it cannot open your links. Opening the whole Immich server to the internet is the risky move to avoid, because any future security bug would then be exposed ([IPP author](https://scribe.disroot.org/post/1283362)).

| Rank | Fix | Cost | Effort | Laptop must be on? |
|---|---|---|---|---|
| 1 | Download the album from Immich, upload it to Google Drive or Ente, and share that link | Free (within 15 GB / 10 GB) | 5 minutes per share | No |
| 2 | Immich Public Proxy (IPP) plus Tailscale Funnel: real Immich share links, with nothing else exposed | Free | An hour, once | Yes |
| 3 | IPP plus a Cloudflare Tunnel on your own domain | About the price of a domain | Technical | Yes |

**Option 1 is right for most people.** Nothing at home is exposed, and the link works even when the laptop is off. Ente's 10 GB free plan now lists no-account public links, but one older Ente page still says otherwise ([Ente public links](https://ente.com/help/photos/features/sharing-and-collaboration/public-links); [Privacy Guides](https://discuss.privacyguides.net/t/ente-photos-free-users-can-now-share-album-links/34611)).

**Option 2** is for people who share often. IPP is a small add-on that sits like a receptionist in front of Immich. It shows visitors only what you deliberately shared and answers "not found" to everything else ([IPP](https://github.com/alangrainger/immich-public-proxy)). Tailscale Funnel gives it a free public `https://…ts.net` address with no domain to buy. Funnel has unpublished speed limits, so it suits viewing an album, not bulk downloads ([Tailscale Funnel](https://tailscale.com/docs/features/tailscale-funnel)). For every link, set a password and an expiry date, and switch off "show metadata" so your GPS location is hidden ([Immich sharing](https://docs.immich.app/features/sharing/)).

## Two upgraded plans: ₹0 now, about ₹12,000 for "real cloud"

| Area | Free tier (₹0) | Small-spend tier (roughly ₹12–15k one-time) |
|---|---|---|
| Server | Laptop, never sleeps on charger, Docker/OrbStack starts at login | Raspberry Pi 5 8 GB (about ₹7–8.5k) running Immich 24x7; laptop lends AI power when on |
| Storage | Laptop's internal drive | USB SSD or hard drive attached to the Pi |
| iPhone upload | Immich v3.4+, Background App Refresh on, first backup overnight on Wi-Fi, open app daily | Same; the always-on server means uploads never hit a sleeping laptop |
| Remote speed | Home Wi-Fi for big jobs; IPv6 turned on in the router | Same, and the Pi can also act as your peer relay if it gets IPv6 |
| Backup | Keep iCloud for now; Syncthing to a relative's PC with versioning | Second USB drive with versioned nightly copy, plus the relative's PC; then drop iCloud |
| Weight | ML model v2, or ML off on low-memory laptops | Linux on the Pi removes Docker's hidden VM overhead |
| Sharing | Download and share via Google Drive or Ente | IPP plus Funnel from the Pi: always-available links |
| Offline viewing | Keep favourites in iPhone Photos; never "Free Up Space" on them | Mostly unnecessary, because the server never turns off |

The Pi price is sourced ([ThinkRobotics](https://thinkrobotics.com/blogs/learn/raspberry-pi-5-8gb-price-in-india-complete-buying-guide-2025)). The tier total is my estimate, including a drive, power supply and case, whose Indian prices were not researched. An old spare laptop can replace the Pi at ₹0.

**Checklist**

- [ ] Laptop: Sleep = Never and Lid = Do nothing when plugged in (Mac: Amphetamine or `pmset`)
- [ ] Docker Desktop / OrbStack set to start at login
- [ ] Immich server and app on v3.4.x; `IMMICH_VERSION=v3` pinned; no "rc" versions
- [ ] Database left in Docker's default storage; only the photo folder moved
- [ ] `MACHINE_LEARNING_MODEL_REVISION=v2` added (or ML off if under 8 GB RAM)
- [ ] iPhone: Background App Refresh on, Photos access = Full, Low Power Mode off overnight
- [ ] Server address = laptop's Tailscale name; Tailscale On Demand on; no other On-Demand VPN
- [ ] First full backup done overnight on home Wi-Fi with the app open and charging
- [ ] `tailscale ping` checked from mobile data; IPv6 turned on in the router if relayed
- [ ] Nightly versioned copy to a USB drive working, and one file test-restored
- [ ] Off-site copy (relative's PC via Syncthing, or paid cloud) set to keep deleted files
- [ ] Favourites kept in iPhone Photos; "Free Up Space" not used on them
- [ ] Sharing done by export to Drive/Ente, or IPP + Funnel with password and expiry
- [ ] iCloud cancelled only after copies 2 and 3 are verified

## Conclusion

Most of the seven limits are not really separate problems. Four of them (sleeping laptop, offline viewing, unreliable sharing links, and much of the "backup did nothing" frustration) disappear together once the server never turns off. That makes a ₹7–8.5k Pi, or a free old laptop, the highest-value upgrade by far. The two limits money cannot buy away belong to other companies. Apple controls background uploads, and your ISP controls your upload speed and whether IPv6 works. So the most durable habits are human ones: open the app now and then, and let big transfers happen at home.

The safety picture deserves the most care, because it is the only limit where a mistake is permanent. A slow upload or a sleeping laptop costs you time. A mirror backup that copies a deletion costs you photos. Versioned copies, and keeping iCloud until they are verified, turn a hobby setup into something trustworthy. Two developments could change this advice: an Apple background-upload feature that Immich can actually use, and the offline-albums request (#7627) being built. Neither was on the horizon as of December 2026.
