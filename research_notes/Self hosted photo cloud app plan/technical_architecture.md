# Technical Architecture Options for a Home-PC-Primary Photo/File Cloud (late 2026)

Method note: this session's network blocked direct page fetches of tailscale.com, developers.cloudflare.com, backblaze.com and iroh.computer (DNS resolution refused by the sandbox). Findings below come from web-search result extracts of those official pages plus secondary sources; where only secondary sources exist this is flagged. Anything not sourced is placed under Inferences or Gaps.

## 1. Connectivity: NAT traversal, CGNAT, P2P stacks and relays

### Takeaway
Direct P2P works for most but not all connections (roughly 70-90% depending on stack and measurement); a relay fallback is mandatory, and relay bandwidth is the main ongoing cost and performance bottleneck. The best-fit building blocks in 2026 are iroh 1.0 (Rust, QUIC, dial-by-public-key, self-hostable relays) or embedded Tailscale (tsnet, Go) with self-hosted DERP/peer relays; WebRTC data channels are the only option usable from a plain browser but have known throughput problems on high-latency paths.

### Cited Findings
**NAT traversal success rates**
- First large-scale production measurement of libp2p DCUtR hole punching in IPFS (Trautwein et al., IMC '26): conditional success rate 70% ± 7.1%, given relay reservation and public address discovery already succeeded; TCP and QUIC success statistically indistinguishable (~70% each) — [arXiv 2604.12484](https://arxiv.org/abs/2604.12484); [ProbeLab IMC'26 page](https://probelab.io/publications/large-scale-measurement-of-nat-traversal-for-the-decentralized-web-a-case-study-of-dcutr-in-ipfs/)
- ProbeLab follow-up: per-NAT-class rates aggregate to the same ~70%; for the dominant Port-Restricted Cone class, 82.9% success among DCUtR-eligible peers — [ProbeLab blog "Can libp2p punch through NATs?"](https://probelab.io/blog/can-libp2p-punch-through-nats/)
- Earlier libp2p "punchr" campaign: ~72% success across ~13,300 attempts to ~2,500 peers (IPFS þing 2022); ~80% for Go clients, lower for Rust and VPN-routed clients — [ProbeLab talk](https://probelab.io/talks/libp2p-nat-hole-punching-success-rate/); [IPFS Camp talk](https://probelab.io/talks/decentralized-nat-hole-punching/); [arXiv 2510.27500](https://arxiv.org/html/2510.27500v1)
- Older literature: Guha et al. reported 88% average success for TCP connection establishment through NATs in the wild (cited in the same measurement literature) — [arXiv 2510.27500](https://arxiv.org/pdf/2510.27500)
- Tailscale direct-connection rate "well north of 90%" is only from a third-party summary, not confirmed in a Tailscale primary source — [SitePoint](https://www.sitepoint.com/tailscale-peer-relays-nat-traversal-derp/); iroh "~90% hole punching success in production" likewise only from a third-party blog, not confirmed by n0 — [Pinggy](https://pinggy.io/blog/iroh_1_0_dial_keys_not_ips/)

**CGNAT / hard NAT impact**
- Tailscale docs: mobile networks and large ISPs often use CGNAT where thousands of subscribers share a pool of public IPs, preventing a stable "hole"; Tailscale falls back to a relay when one side is Easy NAT and the other Hard NAT, or both Hard NAT — [Tailscale device connectivity](https://tailscale.com/docs/reference/device-connectivity); [Tailscale connection types](https://tailscale.com/docs/reference/connection-types)
- IPv6 (which sidesteps NAT, though firewalls still need hole punching): native IPv6 access to Google crossed 50% for the first time (50.10% on 28 March 2026); APNIC measures 42% worldwide capability; huge country variance (France 73%, India 72%, Italy 17%, Spain 10%) — [Internet Society Pulse](https://pulse.internetsociety.org/en/blog/18-years-later-ipv6-reaches-majority/); [APNIC blog](https://blog.apnic.net/2026/04/28/google-hits-50-ipv6); [Google IPv6 stats](https://www.google.com/ipv6/statistics.html)

**Tailscale (DERP, peer relays, tsnet)**
- All Tailscale connections start relayed via DERP and are upgraded to direct; if direct fails, peer relays are tried before DERP — [Tailscale connection types](https://tailscale.com/kb/1257/connection-types)
- Peer relays (beta Oct 2025): customer-deployed relays, less throughput-constrained than Tailscale-managed DERP — [Tailscale blog: peer relays beta](https://tailscale.com/blog/peer-relays-beta); example: Delhi→Minneapolis improved from 2.2 Mbit/s over DERP to 27.5 Mbit/s via peer relay (reported in Tailscale's Jan 2026 post, via secondary summary) — [Tailscale blog: peer relays international](https://tailscale.com/blog/peer-relays-international-networks); [SitePoint](https://www.sitepoint.com/tailscale-peer-relays-nat-traversal-derp/)
- Tailscale's NAT-traversal improvement series acknowledges "there will always be cases where a relay is needed; some networks are just too locked down" — [Tailscale NAT traversal improvements pt 3](https://tailscale.com/blog/nat-traversal-improvements-pt3-looking-ahead)
- tsnet embeds Tailscale in a Go program with a userspace TCP/IP stack; exposes standard net.Listener/net.Conn so existing Go HTTP code works unmodified (`go get tailscale.com/tsnet`) — [Tailscale tsnet docs](https://tailscale.com/docs/features/tsnet); [pkg.go.dev tsnet v1.106.x](https://pkg.go.dev/tailscale.com/tsnet@v1.106.4)
- A third-party Dart/Flutter package wraps tsnet and claims compatibility with Tailscale and self-hosted Headscale — [pub.dev tailscale](https://pub.dev/packages/tailscale/versions/0.5.0)

**iroh (n0)**
- iroh 1.0 released (docs.rs shows 1.0.3 as latest); tagline "dial keys, not IPs" — [docs.rs iroh](https://docs.rs/crate/iroh/latest); [iroh blog v1](https://iroh.computer/blog/v1)
- Tries a direct hole-punched QUIC connection first; falls back to relay servers; each endpoint connects to a "home relay" which also assists hole punching. Team chose reliable holepunching "even at the expense of compromising p2p purity" — [iroh "road to 1.0"](https://iroh.computer/blog/the-road-to-iroh-1-0); [GitHub n0-computer/iroh](https://github.com/n0-computer/iroh)
- n0 bumps public relays within ~24h of each release; wire-breaking relay changes get new URLs; iroh-relay is a separate publishable crate for self-hosting — [iroh-relay 1.0.0](https://docs.rs/crate/iroh-relay/1.0.0); [iroh blog v1](https://iroh.computer/blog/v1)
- QUIC multipath in 1.0 (Wi-Fi + cellular, auto migration) — per third-party Pinggy summary — [Pinggy](https://pinggy.io/blog/iroh_1_0_dial_keys_not_ips/)

**WebRTC data channels / TURN**
- Data-channel throughput historically collapses as RTT grows because implementations don't tune the SCTP window; LAN >500 Mbit/s but "long fat networks are miserable" — [discuss-webrtc thread](https://groups.google.com/g/discuss-webrtc/c/0synE_0zeCQ); [Mozilla bug 1051685](https://bugzilla.mozilla.org/show_bug.cgi?id=1051685)
- Without RFC 8260 message interleaving, large messages cause head-of-line blocking; MDN advises small messages — [MDN Using data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels)
- Rust webrtc-rs flow-control example reports ~118-234 Mbit/s (library demo, unspecified hardware) — [docs.rs webrtc example](https://docs.rs/crate/webrtc/latest/source/examples/data-channels-flow-control/README.md)
- Cloudflare TURN: first 1,000 GB/month free (shared with SFU), then $0.05/GB billed on edge→client egress; free when used with Cloudflare SFU — [Cloudflare Realtime pricing](https://developers.cloudflare.com/realtime/pricing/); [Cloudflare TURN FAQ](https://developers.cloudflare.com/realtime/turn/faq/)

**How others handle relays**
- Syncthing: relays are volunteer-run, unvetted, "last resort... no guarantees around their performance"; selection random biased to low latency; operators can rate-limit (user reported a 150 kB/s relay); users can pin private relays — [Syncthing relaying docs](https://docs.syncthing.net/users/relaying); [Syncthing forum](https://forum.syncthing.net/t/slow-relay-servers/11379)
- Plex Relay: fallback when direct remote access fails; capped at 1 Mbps (free) / 2 Mbps (Plex Pass), shows as "Indirect" — per Plex forum staff/user replies (official support article not retrieved) — [Plex forum](https://forums.plex.tv/t/need-help-understanding-plex-relay/587558); [Plex forum 2](https://forums.plex.tv/t/bandwidth-capped-at-1mbps-no-relay/927313)
- Tailscale: DERP (managed, throughput-constrained) + customer peer relays (above).

### Inferences
- Plan for 10-30% of sessions needing a relay (higher on mobile CGNAT, symmetric NAT, corporate Wi-Fi). Relay economics: at Cloudflare TURN rates ($0.05/GB after 1 TB free) a user browsing thumbnails is cheap, but full-res video download via relay is the expensive case; vendors universally cap relay throughput (Plex 1-2 Mbps, DERP low) for this reason.
- Recommended layering: (1) IPv6 direct, (2) hole-punched QUIC (iroh or tsnet), (3) vendor-run relay with throttling, (4) "cloud buffer" path (object storage, Section 2) for uploads and cached previews so the relay is not on the critical path.
- iroh fits a Rust core (shared by Tauri desktop + mobile via FFI); tsnet fits a Go core. Neither runs in a browser; browser/share-link recipients need an HTTPS path (tunnel or object storage).
- Cloudflare Tunnel is attractive for zero-config HTTPS ingress but hits the 100 MB body cap (Section 4) and routes all bytes through Cloudflare's ToS; libp2p is heavier and its measured success (~70%) is lower than vendors' claims.

### Gaps
- No primary-source direct-connection percentages from Tailscale or n0 were retrievable (fetch blocked). Resilio Sync relay/tracker behavior: no results found. No reliable ISP-level CGNAT prevalence statistics found. Tailscale DERP throughput caps not quantified in retrieved sources. Wake-on-LAN over internet not researched successfully.

## 2. Hybrid cloud cache / store-and-forward: object storage prices and egress

### Takeaway
Cloudflare R2 (zero egress, $0.015/GB-mo) is the natural choice for a thumbnail/preview cache and upload buffer read by phones and share-link recipients; Backblaze B2 ($6.95/TB-mo, egress free up to 3x stored) and Hetzner are cheapest for bulk encrypted backup; Wasabi now costs $7.99/TB-mo with 1 TB minimum and 90-day minimum duration, making it poor for a small per-user buffer.

### Cited Findings
- R2 Standard: $0.015/GB-month; Infrequent Access $0.01/GB-month with $0.01/GB retrieval and 30-day minimum; egress free for all classes; IA ops: Class A $9.00/M, Class B $0.90/M; free tier 10 GB-month, 1M Class A, 10M Class B per month (Standard only) — [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- Backblaze B2: $6.95/TB/month (raised from $6, effective May 1), first 10 GB free, free egress up to 3x average monthly storage then $0.01/GB; B2 Overdrive $15/TB with unlimited egress but multi-PB commitment. Some third-party listings still show stale $6 — [Backblaze pricing](https://www.backblaze.com/cloud-storage/pricing); [Backblaze pricing update blog](https://backblaze.com/blog/backblaze-pricing-and-product-updates/)
- Wasabi Pay-as-you-go: $7.99/TB/month effective July 1, 2026 (up from $6.99); 1 TB minimum; 90-day minimum storage duration (Timed Deleted Storage charged on early delete); egress free only while monthly egress ≤ active storage; no API request fees — [Wasabi May 2026 pricing FAQ](https://docs.wasabi.com/docs/may-2026-wasabi-pricing-faqs); [Wasabi pricing](https://wasabi.com/pricing)
- Hetzner Object Storage: from €6.49/month excl. VAT including 1 TB storage + 1 TB egress (secondary source, July 2026); degraded service reported in several locations on July 2, 2026 — [Contabo comparison](https://contabo.com/blog/object-storage-feature-and-price-comparison/); [hackceleration](https://hackceleration.com/labs/cheap/object-storage)

### Inferences
- Cost sketch: 50k photos × (~30 KB thumb + ~300 KB preview) ≈ 16.5 GB → ~$0.25/month on R2 (above free 10 GB), zero egress for browsing. An encrypted 30-day rolling upload buffer of ~20 GB adds ~$0.30/month. Full-library cloud backup (1 TB) ≈ $6.95 (B2) or $15 (R2 Standard)/$10 (R2 IA, but retrieval fees on restore).
- Store-and-forward design: phone uploads (client-encrypted) chunks directly to R2 via presigned multipart URLs issued by a tiny control plane; home PC, when online, pulls, verifies, writes to disk, generates thumbs, then deletes buffer objects (or ages them to IA). Avoid Wasabi for this (90-day minimum makes short-lived buffer objects cost 3x).
- Thumbnails cached in cloud should be encrypted client-side too if the product promises E2EE; then thumbnails must be decrypted in-app (no CDN image transforms).

### Gaps
- Could not verify Hetzner pricing from Hetzner's own page. Cloudflare R2 Class A/B costs for Standard class ($4.50/M and $0.36/M from prior knowledge) not confirmed in retrieved extract — verify. iDrive e2, Storj not researched.

## 3. End-to-end encryption and ML

### Takeaway
Ente's model is the reference design: per-user masterKey (never leaves device unencrypted) → per-collection keys → per-file keys, libsodium primitives with Argon2 KDF; public share links put the album key in the URL fragment so the server never sees it, enabling no-app/no-account viewing in a browser. ML (faces, CLIP search) must then run client-side; in a home-PC design the home PC is a trusted client and can run ML on plaintext.

### Cited Findings
- Ente: client generates masterKey at signup, never leaves device unencrypted; each collection has a collectionKey; each file has a fileKey (envelope encryption) — [Ente architecture](https://ente.com/architecture/)
- Built on libsodium with Argon2 password hashing; Ente team cites XChaCha20 / XSalsa20 for encryption; crypto audited by Cure53 — [Cure53 audit report](https://cure53.de/audit-report_ente-crypto.pdf); [HN thread](https://news.ycombinator.com/item?id=28347439)
- Share link format `https://albums.ente.io/{accessToken}#{albumKey}`; the fragment is client-side only and never relayed to servers; anyone with the link can decrypt; password protection adds server-side access control but files stay encrypted with the same key — [Ente blog: building shareable links](https://ente.io/blog/building-shareable-links); [Ente public links help](https://help.ente.io/photos/features/sharing-and-collaboration/public-links)
- Ente ML (faces + "magic search") runs entirely on device; not available on web; app must download originals locally to index — [Ente ML help](https://help.ente.io/photos/features/search-and-discovery/machine-learning); [Ente ML page](https://ente.com/ml/)
- Immich runs ML in a separate container (faces, CLIP smart search, OCR), CPU by default, with accelerated image variants: armnn, cuda, rocm, openvino, rknn; enabling acceleration doesn't require re-running jobs — [Immich ML hardware acceleration](https://docs.immich.app/features/ml-hardware-acceleration); [Immich ML guide](https://docs.immich.app/guides/machine-learning)
- Third-party: initial ML indexing of 10,000 photos on Intel NAS hardware takes 8-15 hours — [needtoknowit Immich AI guide](https://needtoknowit.com.au/blog/immich-ai-features-guide/)

### Inferences
- For this product: home PC holds plaintext (it's the user's own machine) and runs ML via ONNX Runtime (CLIP/SigLIP + face detect/embed), exporting the embedding index encrypted to the phone so search works when the PC is off. Cloud only ever sees ciphertext (thumbnails, buffer, backup).
- Sharing to non-app users: upload a share-specific encrypted copy (resized) to R2, serve a static web viewer that decrypts with a key in `#fragment` — works when PC is off and avoids exposing the home PC.
- Key recovery (recovery phrase/BIP39-like) is the UX burden of E2EE; Ente's approach should be studied.

### Gaps
- Model names/sizes used by Ente and Immich not retrieved. Ente server cannot see thumbnails—confirm whether Ente encrypts thumbnails separately (believed yes, not verified here).

## 4. Resumable/chunked uploads to dodge size limits

### Takeaway
Cloudflare's proxy (and thus Tunnel) rejects request bodies over 100 MB on Free/Pro (200 MB Business, 500 MB Enterprise) with 413; chunked/resumable uploads with chunks well under 100 MB (e.g., 8-64 MB) solve it. Use tus 1.0 for uploads to the home PC and S3 multipart (presigned) for uploads to object storage.

### Cited Findings
- Cloudflare max request body: 100 MB Free and Pro, 200 MB Business, 413 on exceed; limit is tied to account plan — [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits); 500 MB Enterprise default — [fast.io](https://fast.io/resources/cloudflare-upload-limit/)
- Tunnel users report >100 MB uploads failing; Nextcloud users succeeded with ~99 MB chunks; a tool recommends chunk "less than 100MB to account for form metadata" — [Nextcloud help](https://help.nextcloud.com/t/if-youre-seeing-connection-closed-errors-uploading-large-files-100mb-while-using-cloudflare-we-have-a-fix/137510); [cfupload](https://github.com/tuxiu21/cfupload); [Localtonet](https://localtonet.com/vs/cloudflare-tunnel)
- tus 1.0.0: core protocol resumes interrupted uploads (HEAD for offset, PATCH to append); Creation extension (POST with Upload-Length → Location); Termination (DELETE → 204); feature discovery via OPTIONS / Tus-Extension, Tus-Max-Size — [tus protocol](https://tus.io/protocols/resumable-upload)
- tus-node-server @tus/s3-store supports Creation, Creation-With-Upload, Expiration, Termination (not Checksum/Concatenation) — [tus-node-server](https://github.com/tus/tus-node-server)
- IETF "Resumable Uploads for HTTP" draft (originated from tus, different headers) at draft-14 as of Oct 2026 — [IETF draft-14](https://datatracker.ietf.org/doc/html/draft-ietf-httpbis-resumable-upload-14)

### Inferences
- S3 multipart limits (min 5 MiB per part except last, max 10,000 parts, max 5 TiB object) are standard AWS rules (not verified this session); R2 follows similar rules. 64 MB parts → max ~640 GB file, fine for video.
- Chunking also helps on flaky mobile networks and lets the client hash/encrypt per chunk (content-addressed chunks → dedup + integrity).
- Cloudflare's ToS historically discouraged serving large non-HTML media via the CDN proxy; Tunnel for video streaming is a policy risk as well as a size risk (not verified this session).

### Gaps
- tusd (Go) S3 store details not retrieved. R2 multipart part limits not confirmed.

## 5. Backup/redundancy and drive health

### Takeaway
Single-drive risk should be mitigated automatically: encrypted, deduplicated incremental backup to object storage (restic/kopia-style content-defined chunking) plus optional peer backup to a friend's device over the same P2P transport; monitor SMART.

### Cited Findings
- Both restic and Kopia encrypt and deduplicate by default with content-defined chunking; Kopia defaults to ~4 MB target chunks, configurable per policy; cipher details differ by source (restic AES-256-CTR+Poly1305 vs Kopia AES-256-GCM/ChaCha20) — [selfhosting.sh comparison](https://selfhosting.sh/compare/kopia-vs-restic/); [dev.to comparison](https://dev.to/selfhostingsh/kopia-vs-restic-which-backup-tool-to-self-host-2082)
- Both support B2 and S3-compatible backends; restic regarded as having most mature B2 integration — [dev.to](https://dev.to/selfhostingsh/restic-vs-kopia-vs-borgbackup-2lmn); [Backblaze blog restic](https://www.backblaze.com/blog/?p=78043)
- 2022 benchmark (restic 0.14 vs Kopia 0.12): Kopia faster on first and repeat backups — [deajan/backup-bench](https://github.com/deajan/backup-bench)

### Inferences
- Rather than shelling out to restic, embed a library: Kopia is Go (embeddable in a Go server); rustic is a Rust reimplementation of the restic repo format (not verified this session). Photos are already compressed, so dedup gains come from duplicate files, not compression.
- Upload bandwidth is the binding constraint: 1 TB at 20 Mbit/s upload ≈ 4.6 days of continuous upload; must throttle/schedule and prioritise newest photos.
- Friend-device backup: reuse the iroh/tsnet transport, store encrypted chunks on the friend's disk with quota; adds no cloud cost.
- SMART: smartmontools (`smartctl --json`) is the cross-platform standard; bundle it or read via OS APIs; alert on reallocated/pending sectors (not sourced this session).

### Gaps
- No sourced data on drive failure rates (Backblaze Drive Stats would be the source) or SMART tooling packaging. R2 support in restic/kopia not explicitly confirmed (should work via S3 API).

## 6. Packaging for non-technical users

### Takeaway
Ship a single native binary (Go or Rust) wrapped in a lightweight desktop shell (Tauri, using OS webview) with tray icon, auto-start, and OS sleep-inhibit APIs; offer Docker only as a secondary path for NAS/Linux power users.

### Cited Findings
- Tauri vs Electron: July 2026 test 57 MB vs 323 MB bundle; other benchmarks 8.6 MB vs 244 MB; idle memory ~30-50 MB (Tauri) vs ~120-400 MB (Electron); Tauri uses OS webview, Electron bundles Chromium; Tauri initial builds slower — [Better Stack comparison](https://betterstack.com/community/guides/scaling-nodejs/tauri-vs-electron-vs-deno-vs-electrobun/); [DEV gethopp](https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4)
- Windows SetThreadExecutionState with ES_SYSTEM_REQUIRED prevents idle sleep (ES_DISPLAY_REQUIRED for display) but cannot prevent user-initiated sleep (lid/power button) — [Microsoft Learn](https://learn.microsoft.com/windows/win32/api/winbase/nf-winbase-setthreadexecutionstate)
- Rust crate `keepawake` wraps cross-platform sleep inhibition — [docs.rs keepawake](https://docs.rs/crate/keepawake/latest/source/src/sys/windows.rs)

### Inferences
- macOS equivalent is IOPMAssertionCreateWithName (kIOPMAssertionTypePreventUserIdleSystemSleep) / `caffeinate`; Linux uses systemd-logind inhibitors (not sourced this session).
- "Always-on" cannot be guaranteed on laptops; the hybrid cloud cache (Section 2) is the real fix — the app should degrade gracefully (browse cached previews, queue uploads in R2) rather than demand 24/7 uptime. Offer "run only on AC power" and scheduled sync windows.
- Targets: Go cross-compiles trivially to Windows/macOS/Linux/ARM (Raspberry Pi, Synology/QNAP); Rust also, but C deps (libvips, libheif, ffmpeg) complicate static builds in either language.

### Gaps
- Tauri sidecar binary bundling, code-signing/notarization costs, and NAS package formats (Synology SPK) not researched.

## 7. Tech stack and media handling

### Takeaway
libvips (+libheif) for fast thumbnails including HEIC, ffmpeg for video/Live Photo motion transcoding, Immich's pipeline as a reference; known pitfalls: libheif plugin packaging, 10-bit HEIC, very large images.

### Cited Findings
- libvips `thumbnail` handles HEIC and can thumbnail quickly; HEIC loader can fetch embedded thumbnail instead of full image — [libvips 8.8 notes](https://www.libvips.org/2019/04/22/What's-new-in-8.8.html); [heifload.c](https://sources.debian.org/src/vips/8.18.0-3/libvips/foreign/heifload.c)
- HEIC decode speed depends on libheif; libheif 1.16 moved to modular plugins, which broke vipsthumbnail for some Debian users (black/empty output) — [KDE bug 463486](https://bugs.kde.org/show_bug.cgi?id=463486); [Debian bug thread](https://groups.google.com/g/linux.debian.bugs.dist/c/yekMG8C_Gz0)
- Immich: Live Photos stored as linked still + motion assets (motion hidden from timeline); motion clips go through the same video transcode queue governed by a transcode policy; known bugs with Live Photo thumbnails and 10-bit HEIC on Android; server cannot decode images >16384×16384 — [Immich asset lifecycle](https://www.greptile.com/grepository/immich-app/immich/docs/asset-lifecycle-and-media-processing); [Immich supported formats](https://docs.immich.app/features/supported-formats); [Immich issue 15402](https://github.com/immich-app/immich/issues/15402)
- Extracting iOS Live Photos with ffmpeg — [brandur.org](https://brandur.org/fragments/ios-live-photos-and-ffmpeg)

### Inferences
- Server/core: Go (tsnet, Kopia-embeddable, easy cross-compile) or Rust (iroh, shared core with mobile via UniFFI). Metadata in SQLite (single file, no Postgres/Docker needed — key simplification vs Immich).
- Mobile: background upload and photo-library access are the hard part; Flutter (Ente and Immich both use Flutter for mobile) or native. Thumbnails should be generated on-phone at upload time so the cloud cache is populated even if the PC is off.
- Web: static SPA (for share links) decrypting from R2 with WebCrypto/libsodium.js.
- Prefer server-side H.264/HEVC → device-compatible previews generated on the home PC (hardware encode via ffmpeg VAAPI/NVENC/VideoToolbox/QSV), cached encrypted in R2 at low bitrate for remote playback.

### Gaps
- Exact ffmpeg settings used by Immich for motion clips not found; Flutter usage by Ente/Immich is from prior knowledge, not verified this session.
