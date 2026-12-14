# Competitive Landscape: Personal Photo/File Clouds Where the Photos Live on Your Own Drive (as of Dec 2026)

Research date: 2026-12-14. Method: web search (15 tool calls). Note: immich.app could not be fetched directly from this session (host blocked), so Immich version facts come from search snippets of the official blog plus an aggregator (releasebot.io). Many pricing figures come from third-party comparison sites, not vendor pages; these are flagged.

## 1. Self-hosted options (Immich, PhotoPrism, Nextcloud/Memories, Ente self-host, Synology, home-server OSes, Plex): features, setup burden, remote access

### Takeaway
Immich is the clear self-hosted leader (stable since v2.0.0, Oct 2025; v3.x through late 2026) but still requires Docker-class setup, a separate remote-access solution (port forward/reverse proxy, Cloudflare Tunnel, or Tailscale), and the user's own backup strategy; its iOS background upload is limited by iOS itself. Turnkey OSes (ZimaOS, Umbrel) and NAS vendors (Synology QuickConnect) reduce setup but either require buying hardware or still leave remote access, bandwidth and backup unsolved.

### Cited Findings
**Immich**
- v2.0.0 was Immich's first "stable" release, on October 1, 2025 — [Immich blog: v2.0.0 release](https://immich.app/blog/v2.0.0-release); [LinuxToday](https://www.linuxtoday.com/blog/immich-reaches-first-ever-stable-release-with-version-2-0)
- 2026 releases: v2.5.0 (Jan 27, 2026: "free up space" on mobile, DB backup/restore in web UI); v2.6.0 (Mar 19, 2026: map side panel, share-link slugs on mobile, native HTTP clients); v2.7.0 (Apr 7, 2026: duplicate resolution); v3.0.0 (Jul 1, 2026: first major release since v2, first to go through release candidates — four RCs); v3.3.0 (Oct 7, 2026: people sharing, birthday memories, auto-stacked mobile edits) — [Immich blog v2.5.0](https://immich.app/blog/v2.5.0-release); [v2.6.0](https://immich.app/blog/v2.6.0-release); [v3.0.0](https://immich.app/blog/v3.0.0-release); [blog index](https://immich.app/blog?type=post)
- Latest release seen: v3.4.2, dated Nov 18, 2026 (aggregator, not verified on GitHub) — [Releasebot Immich feed](https://releasebot.io/updates/immich)
- Immich docs: "iOS automatically manages background tasks; the app cannot control when the background upload task will run"; opening the app more often makes background tasks run more often — [Immich docs: mobile backup](https://docs.immich.app/features/mobile-backup)
- GitHub reports: iOS sync/backup "stuck and won't move" on server 2.0.1; app keeps asking to enable Background App Refresh even when it's on; uploads stop when phone locks or app is backgrounded (iPhone 12, iOS 17.3.1) — [Issue #22661](https://github.com/immich-app/immich/issues/22661); [Issue #8611](https://github.com/immich-app/immich/issues/8611); [Discussion #9589](https://www.Github.com/immich-app/immich/discussions/9589)
- Users requested adoption of Apple's iOS 26.1 background upload extension (PHBackgroundResourceUploadExtension); a contributor stated two limitations currently make it impossible for Immich to use it — [Discussion #23583](https://github.com/immich-app/immich/discussions/23583); [Discussion #23245](https://github.com/immich-app/immich/discussions/23245); [Discussion #23358](https://github.com/immich-app/immich/discussions/23358)
- For large libraries, guides report the mobile app had to process tens of thousands of photos for dedup before upload; symptom pattern "foreground works, background stops" — [hometechops](https://hometechops.com/self-hosting/immich-photos-not-backing-up); [ZimaSpace support](https://shop.zimaspace.com/blogs/support-tips/why-phone-photo-backup-stops-in-background)
- Immich is not itself a backup: server is "one drive failure away from data loss"; automatic DB backups contain metadata, not originals — [TechRepublic](https://www.techrepublic.com/article/news-immich-self-hosted-photo-cloud/); [dev.to review](https://dev.to/pickuma/immich-review-self-hosted-google-photos-alternative-for-developers-1279)
- No E2EE; server has full access to photos and runs ML on them — [Privacy Guides forum](https://discuss.privacyguides.net/t/immich-photo-manager-self-hosted/17033?page=4)
- Families report good UX once set up (parents adding to shared albums; easy transition from Google Photos) — [HN mirror](https://hn.svelte.dev/item/48761944); [mjtsai](https://mjtsai.com/blog/2023/07/19/immich/)
- Immich guidance warns against forwarding port 2283 directly (exposes web UI over HTTP); tunnels or HTTPS reverse proxy recommended — [localtonet guide](https://localtonet.com/blog/how-to-self-host-immich-and-access-your-photo-library-from-anywhere)
- Third-party guide titles itself "13 Steps" for self-hosting Immich — [tech-insider](https://tech-insider.org/au/self-host-immich-photo-backup-2026/) (illustrates setup complexity; step count is that guide's, not official)

**PhotoPrism / Nextcloud Memories / others**
- PhotoPrism: framed as searchable archive; described as "very powerful, but resource intensive"; CPU-only operation; ~3–4 GB RAM for PhotoPrism — [esp32.co.uk comparison](https://esp32.co.uk/synology-photos-vs-immich-vs-photoprism-choosing-a-private-photo-library/); [MacPowerUsers forum](https://talk.macpowerusers.com/t/synology-photos-versus-photoprism/32223); [ZimaSpace NAS tools 2026](https://shop.zimaspace.com/en-ca/blogs/zima-campaign-hub/best-photo-management-software-for-nas-in-2026-10-tools-compared)
- Nextcloud Memories: runs only inside Nextcloud (cannot be installed separately); timeline, map, albums, metadata edit, AI tagging via companion apps — [ZimaSpace Synology alternatives](https://shop.zimaspace.com/blogs/product-comparisons/8-best-synology-photos-alternatives-for-any-nas-or-home-server); [hometechops](https://hometechops.com/self-hosting/immich-vs-photoprism-vs-nextcloud)
- Nextcloud users also hit Cloudflare upload failures for large files via share links — [Nextcloud forum](https://help.nextcloud.com/t/large-uploads-via-public-share-link-fail-at-the-end-behind-cloudflare-assembly-move-aborted-then-web-uploader-deletes-the-chunks/250855)

**Ente (self-host)**
- Full server/client code open source (AGPL-3.0); official apps can point at a self-hosted server; running the Go server/infra "takes technical comfort" — [Contabo comparison](https://contabo.com/blog/immich-vs-photoprism-vs-ente/); [engineered.at](https://engineered.at/articles/trying-out-ente-for-media-backup)

**Synology Photos / NAS**
- QuickConnect provides remote access to the NAS when away; reliable but remote viewing speed capped by home upload bandwidth — [esp32.co.uk](https://esp32.co.uk/synology-photos-vs-immich-vs-photoprism-choosing-a-private-photo-library/); [MultCloud](https://www.multcloud.com/tutorials/synology-photos-vs-google-photos-1003.html)
- Synology markets remote upload of library copies to the NAS — [Synology Photos](https://www.synology.com/en-au/dsm/feature/photos)

**Home-server OSes (ZimaOS/CasaOS/Umbrel)**
- Immich is a one-click App Store install on ZimaOS (ZimaOS evolved from CasaOS) — [ZimaOS docs](https://www.zimaspace.com/docs/zimaos/sync-photos-with-immich); [ZimaOS](https://zimaspace.com/zimaos)
- UmbrelOS (Debian-based) offers one-click Immich, Nextcloud, Jellyfin etc. — [Elektor](https://www.elektormagazine.com/news/umbrelos-home-cloud); [CNX Software, Apr 2026](https://www.cnx-software.com/2026/04/12/umbrelos-a-debian-based-personal-home-cloud-os-with-a-slick-user-interface/)
- Umbrel's default remote access is reported to be via Tor (.onion) — [sumguy comparison](https://www.sumguy.com/cosmos-vs-casaos-vs-umbrel) (blog; unverified against Umbrel docs)

**Plex**
- Photos moved out of the main Plex app into a standalone Plex Photos app; users report missing search/timeline/map, no download of own photos, no slideshow; camera upload was discontinued earlier; auto-tagging dropped (Plex cited low usage) — [Plex forum](https://forums.plex.tv/t/has-the-plex-photos-app-been-discontinued/935228); [Plex forum](https://forums.plex.tv/t/unsure-if-someone-at-plex-thought-to-make-the-photos-app-good-before-removing-it-from-the-main-app/911710); [Plex forum](https://forums.plex.tv/t/plex-photo-app-missing-major-features/921604.md); [Plex forum: iOS regression](https://forums.plex.tv/t/plex-pass-lifetime-photos-libraries-unusable-on-ios-functional-regression/935314)

### Inferences
- Immich has won the self-hosted feature race (fast release cadence, Google-Photos-like UX), so a new product should not compete on photo-management features; it should compete on the parts Immich delegates to the user: install, remote access/networking, backup redundancy, iOS upload reliability, and non-user sharing.
- Plex de-emphasizing photos shows that a media-server incumbent views photos as low priority — a signal both of opportunity and of weak monetization.

### Gaps
- Could not fetch immich.app directly; v3.4.x details and whether Immich has since adopted the iOS 26.1 background upload extension are unverified.
- No current data on QNAP QuMagie, LibrePhotos activity level, or PhotoPrism's 2026 release status (not searched within call budget).
- Did not confirm whether Immich/FUTO offer a paid hosted relay or remote-access service in 2026.

## 2. Hybrid/consumer clouds: free tiers, prices, lock-in

### Takeaway
Free tiers are small (2–20 GB) except Amazon Photos' unlimited photos for Prime members; ~2 TB costs about $9.99/mo at Apple/Google. Ente is the main privacy-first hosted photo competitor with a 10 GB free tier and an open-source self-host path.

### Cited Findings
- Google: 15 GB free shared across Gmail/Drive/Photos — [TechRepublic 2026](https://www.techrepublic.com/article/news-best-free-cloud-storage-2026/)
- Google One: 100 GB at $1.99/mo; 2 TB tier ("Google AI Plus") $9.99/mo (third-party, Oct/Nov 2026) — [Activepieces](https://www.activepieces.com/blog/icloud-storage-price-2026-every-plan-from-50gb-to-12tb.md); [subtracker](https://subtracker.io/compare/google-one-vs-icloud)
- iCloud: 5 GB free; iCloud+ US: $0.99 (50 GB), $2.99 (200 GB), $9.99 (2 TB), $29.99 (6 TB), $59.99 (12 TB) as of Oct 2026 (third-party) — [Activepieces](https://www.activepieces.com/blog/icloud-storage-price-2026-every-plan-from-50gb-to-12tb.md); official plan page: [Apple support 108047](https://www.support.apple.com/en-us/108047)
- OneDrive 5 GB free; Dropbox 2 GB free; Proton Drive 5 GB free (E2EE), 200 GB at $47.88/yr; MEGA 20 GB free with transfer limits; pCloud free tier conflicting (10 GB cited), known for lifetime plans 500 GB–10 TB — [TechRepublic](https://www.techrepublic.com/article/news-best-free-cloud-storage-2026/); [Gizmodo](https://gizmodo.com/best-cloud-storage/free)
- Amazon Photos: Prime members get unlimited full-resolution photos + 5 GB video; non-Prime keep 5 GB; extra video storage $0.99 (50 GB) to $11.99 (2 TB); perk limited to US, CA, UK, DE, FR, IT, ES, JP; Prime $14.99/mo or $139/yr; app redesigned with AI search May 5, 2026 — [About Amazon](https://aboutamazon.com/news/amazon-prime/how-to-use-amazon-photos-storage); [PetaPixel](https://petapixel.com/2026/05/05/amazon-photos-redesign-adds-memory-feed-ai-search-and-alexa-controls/); [BGR](https://www.bgr.com/2308731/amazon-prime-free-cloud-storage-limitations/?zsource=aol)
- Ente: 10 GB free; 50 GB $2.49/mo, 200 GB $4.99, 1 TB $9.99, 2 TB $19.99 (third-party; one source conflicts) — [freetier.co](https://freetier.co/directory/products/ente-photos); [gappsy](https://gappsy.com/tools/ente-photos/); TechCrunch coverage of Ente vs Google Photos — [TechCrunch Apr 2025](https://techcrunch.com/2025/04/01/ente-wants-to-take-on-google-photos-with-its-privacy-first-photo-storage-service)

### Inferences
- Price anchor for "keep 1–2 TB of photos in the cloud" is ~$10/mo ($120/yr). A drive-at-home product saves that recurring cost — the core value prop for the target user (full iPhone/iCloud).
- Lock-in: iCloud/Google/Amazon use proprietary libraries; export is possible (e.g., Takeout) but painful at scale (not verified in this research).

### Gaps
- Degoo 2026 free tier: no results found.
- Official vendor pages not fetched for Google One, Ente, Proton, pCloud — verify prices.

## 3. "Your device is the server" products and past attempts (and why they failed)

### Takeaway
The consumer "personal cloud device" category has a graveyard: Lima (2019, couldn't raise money, devices lost remote access), Bitcasa (unlimited storage economics), Seagate mobile backup/Lyve, WD remote-access app sunsets, Plex camera upload removal. Sync tools (Syncthing/Möbius, Resilio) solve P2P transfer but are file-oriented, not photo-gallery, and are equally limited by iOS background rules.

### Cited Findings
- Lima (French personal cloud device, ~€99, ~80,000 users) shut down its network infrastructure Mar 1, 2019, "unable to raise money"; local access kept working but no remote access, no sharing, no new devices — [Medium: Lima "This time, it's Goodbye"](https://medium.com/@MeetLima/this-time-its-goodbye-5573a97be7d4); [separateconcerns blog (ex-Lima engineer)](https://blog.separateconcerns.com/2019-02-15-goodbye-lima.html); [StorageNewsletter](https://www.storagenewsletter.com/?p=198193)
- Bitcasa: unlimited storage cost more than users paid; killed unlimited plan 2014; ended consumer service May 2016; exited entirely Jan 2017 — [Data Center Knowledge](https://www.datacenterknowledge.com/archives/2014/11/26/unlimited-cloud-storage-nearly-drove-bitcasa-bankruptcy); [PCWorld](https://www.pcworld.com/article/414575/cloud-storage-pioneer-bitcasa-is-killing-its-cloud-storage.html); [SiliconANGLE](https://siliconangle.com/blog/2017/01/08/bitcasa-bites-dust-shuts-services/); [The Register](https://www.theregister.com/2017/01/06/bitcasa_crashes_out/)
- Western Digital: My Cloud OS 3 support ended Apr 15, 2022; WD Discovery desktop app for My Cloud Home unsupported since June 2023 (remote access via that app gone); My Cloud Home lifecycle planned through Dec 2027 — [WD OS3 EOS](https://www.westerndigital.com/support/software/my-cloud-os/os3/os3-eos); [WD lifecycle policy](https://www.westerndigital.com/support/software/product-life-cycle-policy)
- Seagate Mobile Backup discontinued May 1, 2018; Seagate Dashboard removed Mobile Backup, Social, Cloud Backup features — [Seagate KB](https://www.seagate.com/support/kb/seagate-mobile-backup-discontinued-007837en/); [Seagate Dashboard FAQ](https://wwwaem.seagate.com/support/kb/seagate-dashboard-feature-removal-faq-007807en)
- Lyve: an older Lyve service was reported discontinued Dec 31, 2016 (secondhand); a blog updated Apr 2026 claims a Lyve shutdown email — low-confidence — [inretrospect](https://inretrospect.synaps.media/the-demise-of-lyve)
- Möbius Sync (Syncthing for iOS): free up to 20 MB, one-time purchase to unlock; cannot connect while closed, only briefly in background; photo collection sync added from 1.27.9 — [Möbius FAQ](https://mobiussync.com/faq); [App Store](https://apps.apple.com/app/id1539203216)
- Resilio Sync iOS: "cannot transfer data in the background. It needs to be open" — [App Store](https://apps.apple.com/us/app/id1126282325)
- Synology QuickConnect is an example of vendor relay that works behind NAT — [esp32.co.uk](https://esp32.co.uk/synology-photos-vs-immich-vs-photoprism-choosing-a-private-photo-library/)

### Inferences
- Failure pattern: (a) companies whose remote access depended on their own relay servers died, bricking remote features (Lima, WD apps) — so a new product should have a graceful degradation path (open protocol, self-hostable relay, local export); (b) "unlimited" cloud storage economics kill startups (Bitcasa) — a product where the user supplies storage avoids this; (c) hardware margins plus support costs are hard (Lima, WD).
- A software-only app on an existing PC avoids hardware risk but inherits the "PC must be always on" problem.

### Gaps
- No verified data found on Lyve Minds' original shutdown reasons, Tonido/FileCloud personal, Space Monkey, or Amazon Drive's 2023 shutdown (not searched within budget).

## 4. Common user pain points (Reddit, GitHub, HN, forums)

### Takeaway
Recurring pains: iOS background upload unreliability, CGNAT blocking inbound access, Cloudflare Tunnel's 100 MB body limit breaking video uploads, need for an off-site copy, setup complexity (Docker, reverse proxy, TLS), resource needs, and home upload bandwidth capping remote viewing.

### Cited Findings
- Cloudflare free plan caps request body at 100 MB through tunnels (HTTP 413); Immich chunked transfer partially helps (~200 MB worked for one user, fails for others); workarounds expose home IP (DNS-only) — [Immich discussion #13573](https://github.com/immich-app/immich/discussions/13573); [Immich discussion #1674 (chunked upload)](https://www.Github.com/immich-app/immich/discussions/1674); [r/immich thread](https://lr.eu.psf.lt/r/immich/comments/1dnjjwb/best_practice_to_remotely_upload_large_files_on); [blog: Immich 100 MB limit](https://abishek-devendran.pages.dev/blog/5-immich-100-mb-limit)
- Tailscale avoids the cap and CGNAT (no public IP needed); one user reports >1 GB uploads fine, another ~1 MB/s per upload over relayed paths — [Tailscale CGNAT doc](https://tailscale.com/docs/reference/cgnat-interoperability); [r/immich](https://lr.eu.psf.lt/r/immich/comments/1dnjjwb/best_practice_to_remotely_upload_large_files_on/la626gf/?context=3); [ZimaSpace on CGNAT](https://shop.zimaspace.com/blogs/tech-ai-hub/does-immich-work-reliably-behind-cgnat-or-double-nat)
- Video seeking through Cloudflare Tunnel taking ~60 s; large uploads ECONNRESET — [AnswerOverflow](https://www.answeroverflow.com/m/1311223367516295210); [AnswerOverflow](https://www.answeroverflow.com/m/1447460121444876429)
- iOS background backup issues (see section 1), and same OS limits for Syncthing/Resilio clients (section 3).
- Backup/drive-failure risk and need for off-site copies (section 1, TechRepublic).
- Remote viewing limited by home upload bandwidth (section 1, esp32.co.uk).

### Inferences
- Tailscale-style requirement means every remote device (and every family member) must install a VPN client — a blocker for sharing with non-users.

### Gaps
- Direct Reddit threads (r/selfhosted, r/DataHoarder) were not surfaced by the search engine; evidence is mostly GitHub/forums/mirrors.

## 5. Unaddressed gaps and market size

### Takeaway
No product combines: zero-config install on an existing PC + built-in NAT/CGNAT traversal with no size limits + reliable iOS upload + automatic second copy + link sharing to non-users + a free plan. Market reports put "personal cloud" at ~$33–47B in 2025, but definitions vary wildly and these are low-quality paid-research estimates.

### Cited Findings (market)
- Mordor Intelligence: $33.3B (2025) → $82.06B (2031), 16.23% CAGR — [Mordor](https://www.mordorintelligence.com/industry-reports/personal-cloud-market)
- The Business Research Company: personal cloud storage $46.69B (2025) → $89.95B (2030), 13.9% CAGR — [TBRC](https://www.thebusinessresearchcompany.com/report/personal-cloud-storage-market-report)
- Global Industry Analysts: $53.9B (2024) → $152.7B (2030), 19% CAGR — [MarketResearch.com](https://www.marketresearch.com/Global-Industry-Analysts-v1039/Personal-Cloud-39744557)
- SNS Insider: $46.10B (2025) → $216.91B (2035) — [SNS Insider](https://www.snsinsider.com/press-release/global-personal-cloud-storage-market)
- TechSci: $36.01B (2025) → $115.73B (2031) — [TechSci](https://www.techsciresearch.com/report/personal-cloud-market/26622.html)
- Also GMI: [gminsights](https://www.gminsights.com/industry-analysis/personal-cloud-market)
- Lima reached ~80,000 users before failing (a data point on niche device demand) — [Wilders/Lima](https://www.wilderssecurity.com/threads/lima-closes-its-doors-personal-cloud-devices-will-soon-stop-working.413372/)

### Inferences (concrete gap list)
1. **One-click install on Windows/macOS PC without Docker** — Immich/PhotoPrism/Nextcloud/Ente-server all assume Docker/Linux; ZimaOS/Umbrel require a dedicated box.
2. **Built-in remote access that works behind CGNAT, needs no domain/VPN on the viewer, and has no upload size cap** — Cloudflare free tunnels cap 100 MB; Tailscale needs a client on every device; port forwarding fails under CGNAT; Synology QuickConnect is tied to Synology hardware.
3. **Reliable iOS upload** — use iOS 26.1 background upload extension (Immich hasn't adopted it per contributor comment), plus plug-in/charging-time catch-up and "open app to finish" nudges. Treat as differentiator but cannot fully beat iOS limits.
4. **"PC off" tolerance** — a small encrypted cloud staging buffer (phone uploads to relay/cache while PC offline, PC drains it when on) and cached thumbnails for remote browsing while PC is asleep; or Wake-on-LAN.
5. **Single-drive risk** — built-in second copy (second local drive, friend's PC, or cheap E2EE cloud tier like B2/S3) with health/SMART alerts; Immich explicitly leaves backup to user.
6. **Sharing with non-users** — public link sharing via relay without exposing home IP and without requiring app install/VPN.
7. **Home upload bandwidth** — serve thumbnails/previews (and transcoded video) from a relay cache; originals only on demand.
8. **iCloud migration/free-up-space flow** — bulk import from iCloud (not just camera roll), verify, then delete from iPhone/iCloud safely. (Immich added mobile "free up space" in v2.5.0.)
9. **Continuity guarantee** — open-source client/relay or export path so users aren't bricked if the company dies (Lima/WD lesson).

### Gaps
- No credible bottom-up market sizing for "self-hosted photo" users specifically; GitHub stars (Immich >90k as of Jan 2026 per v2.5.0 blog title) are a rough proxy only — [Immich v2.5.0](https://immich.app/blog/v2.5.0-release).
- Market research figures are paywalled summaries with inconsistent definitions (some include NAS hardware); treat as directional only.
