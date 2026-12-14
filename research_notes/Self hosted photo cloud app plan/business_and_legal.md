# Business model, unit economics, and legal/privacy for a "home-PC-first" photo/file cloud app (late 2026)

Scope: photos live on the user's own PC/drive. The company runs only coordination (auth, device discovery, NAT traversal), relay (TURN/DERP-style fallback), and an optional cloud cache (thumbnails or optional backups). Research date 2026-12-14.

Method note: tailscale.com could not be fetched from this research environment (host blocked), so Tailscale claims come from search snippets of its blog/docs and third-party guides. Most prices are from vendor pages via search snippets or third-party comparison sites; verify against the live vendor pages before budgeting.

## 1. Cost drivers and per-free-user monthly cost

### Takeaway
If the company only coordinates and relays, and most connections go direct peer-to-peer, a free user costs fractions of a cent to a few cents a month. Relay egress is the one cost that can blow up, and only if video or full-resolution traffic goes through a metered relay (Cloudflare TURN at $0.05/GB, Fly at $0.02/GB). Hetzner/OVH-style included bandwidth is 20 to 50 times cheaper. Cloud storage (thumbnails) is cheap. Full backups are what belong behind the paywall.

### Cited Findings
**Relay / bandwidth**
- Cloudflare Realtime TURN: $0.05 per GB of egress (edge to client). The first 1,000 GB/month is free, shared with the SFU. TURN is free when used with the Realtime SFU. — [Cloudflare Realtime pricing](https://developers.cloudflare.com/realtime/pricing/); [TURN FAQ](https://developers.cloudflare.com/realtime/turn/faq/)
- Hetzner Cloud: 20 TB/month of egress included per server (EU), overage €0.001/GB (about €1/TB). This comes from a third-party calculator, not Hetzner's own page. — [fivenines bandwidth calculator](https://fivenines.io/tools/bandwidth-cost-calculator); see also [vpsbenchmarks bandwidth prices](https://vpsbenchmarks.com/hosters/bandwidth_prices)
- Fly.io: $0.02/GB outbound from North America and Europe, $0.04/GB almost everywhere else. The source is an older Fly blog post; current rate not re-verified. — [Fly.io blog: we cut bandwidth prices](https://fly.io/blog/we-cut-bandwidth-prices-go-nuts/)
- OVHcloud: public and private traffic is included in the instance price for its US Public Cloud regions. Unmetered bandwidth applies to selected VPS and bare-metal products, so it depends on product and region. — [OVHcloud: Rethinking data egress](https://us.ovhcloud.com/resources/blog/rethinking-data-egress/); [bestusavps OVH vs Hetzner](https://bestusavps.com/vs/ovh-vs-hetzner/)
- Tailscale's own reasoning for its free plan: its scaling costs are low compared with typical SaaS. It runs DERP relays close to users on lower-cost hosts that give better bandwidth deals, and it avoids touching packets, for privacy and to cut costs. DERP is used during NAT traversal and as a fallback when a direct connection fails. (2022 post, via search snippet.) — [Tailscale: How our free plan stays free](https://tailscale.com/blog/free-plan)
- Tailscale "peer relays" (beta in Oct 2025, reportedly GA Feb 2026, available on the free Personal plan) let user-owned nodes relay traffic in front of DERP. This moves relay cost onto users. — [Tailscale peer relays beta](https://tailscale.com/blog/peer-relays-beta); [SSD Nodes guide](https://www.ssdnodes.com/learn/tailscale-bandwidth-limits-where-they-apply)

**Object storage (thumbnail cache, optional backup)**
- Backblaze B2: about $6.95/TB-month (reportedly up from $6.00 in 2026). Free egress up to 3x average stored data, then $0.01/GB. — [hackceleration object storage pricing index 2026](https://hackceleration.com/labs/pricing-index/object-storage-pricing); [tech-insider R2 vs S3 vs B2 2026](https://tech-insider.org/cloudflare-r2-vs-s3-vs-backblaze-b2-2026)
- Wasabi: reportedly $7.99/TB from July 1, 2026 (some sources still show $6.99). 1 TB minimum charge, 90-day minimum storage duration, no API or egress fees under its fair-use policy. — [tech-insider B2 vs Wasabi 2026](https://tech-insider.org/backblaze-b2-vs-wasabi-vs-s3-2026/); [Wasabi vs Backblaze](https://wasabi.com/cloud-object-storage/compare/wasabi-vs-backblaze)
- Cloudflare R2: $0.015/GB-month (about $15/TB), zero egress, metered operations. One unconfirmed report says $0.0185/GB for new subscriptions from Jan 2027. — [upstash object storage comparison](https://upstash.com/kb/object-storage-pricing-comparison.md); [hackceleration](https://hackceleration.com/labs/pricing-index/object-storage-pricing)

**App store fees**
- Apple: 30% standard; 15% for Small Business Program members (under $1M/yr) and for auto-renew subscriptions after the first year. In the US, external purchase links are currently allowed without an entitlement and carry 0% commission. Apple has proposed a link-out fee (15% standard / 5% SBP) that needs district court approval, so it is not in effect as of the sources. — [RevenueCat: app store fees](https://www.revenuecat.com/blog/engineering/app-store-fees); [MacRumors Aug 2026](https://www.macrumors.com/2026/08/13/app-store-fees-apple-link-outs/)
- Apple EU: from Oct 1, 2026 the standard alternative-payment rate is 20%, or 10% for small-business-program developers. — [Apple Newsroom Aug 2026](https://apple.com/newsroom/2026/08/apple-announces-changes-for-apps-in-the-european-union); [TechCrunch](https://techcrunch.com/2026/08/18/apple-overhauls-its-eu-app-store-fees-loosens-rules-for-alternative-app-stores/)
- Google Play: auto-renewing subscriptions are 15% from day one. User Choice Billing and External Content Links take only about 5% off the fee. — [RevenueCat](https://www.revenuecat.com/blog/engineering/app-store-fees)

### Inferences (my own estimates, built from the prices above)
Assumptions: typical free user has 20k photos and browses remotely about 2 GB/month (thumbnails plus some full-size views). Assume 10 to 20% of sessions can't go direct and need relay. This is an assumption; I found no published direct-vs-relay ratio. Thumbnails are about 50 KB each, so 20k photos ≈ 1 GB.

| Design | Monthly cost per free user (approx.) |
|---|---|
| A. Coordination only (auth, signaling, STUN), no relay | < $0.005 (shared small VPS fleet; not sourced, depends on engineering) |
| B. A + relay on Hetzner/OVH included bandwidth, 0.3 GB relayed | ~ $0.001 to $0.01 incl. server amortization |
| B'. A + relay on Fly.io (0.3 GB) | ~ $0.006 to $0.012 |
| B''. A + relay on Cloudflare TURN (0.3 GB, beyond the 1 TB free pool) | ~ $0.015 |
| Heavy relay user (50 GB/mo of video over relay) | Cloudflare $2.50, Fly $1.00 to $2.00, Hetzner ~ €0.05 plus a share of a server |
| C. Thumbnail cache, 1 GB | R2 ~$0.015; B2 ~$0.007 |
| D. Optional cloud backup, 100 GB | R2 ~$1.50; B2 ~$0.70; Wasabi ~$0.80 (but 1 TB minimum per account, so pool it) |

- What this means for the free tier. Free can include unlimited devices, P2P access, and a capped relay (for example 5 to 10 GB/month, or rate-limited to around 2 to 5 Mbps). Self-hosted relays and LAN-only modes should be unlimited. Thumbnail cache could be free if small. Full-resolution cloud backup, unlimited or high-speed relay, and video transcoding relay should be paid.
- Fixed costs (support, legal and trust & safety, monitoring) will likely dominate variable infrastructure costs for a long time. Support should be community/forum-only on free.
- App store fees: subscriptions are 15% on both stores in most cases. US web checkout links currently avoid Apple's fee.

### Gaps
- Tailscale's April 2026 "Pricing v4" content could not be read (host blocked; search returned only the title). Current free-plan limits: docs snippet says 6 users on Personal — [Tailscale free plans doc](https://tailscale.com/docs/account/manage-plans/free-plans-discounts.md).
- No authoritative public data on what fraction of consumer P2P connections need relay.
- Hetzner and Fly current prices were not verified on their own pricing pages.
- No sourced per-user cost for support.

## 2. Freemium models of comparable products and conversion rates

### Takeaway
Comparable products charge for (a) remote access convenience (Plex), (b) storage quota and sharing (Ente), (c) team or business use (Tailscale, Nextcloud, Resilio), or (d) voluntary licenses (Immich). Consumer freemium conversion clusters around 2 to 5%. Dropbox's implied rate is about 2.6% of registered users. Plex's 2025 move to paywall remote streaming of a user's own media is the closest precedent to this product, and it caused a backlash.

### Cited Findings
- **Plex:** announced March 19, 2025, effective April 29, 2025. Plex Pass went to $6.99/mo or $69.99/yr, and lifetime from $119.99 to $249.99. Remote streaming of personal media now needs Plex Pass or a "Remote Watch Pass" ($1.99/mo, $19.99/yr intro). Local streaming stays free, and the mobile unlock fee was dropped. — [Plex blog: Important 2025 Plex updates](https://plex.tv/blog/important-2025-plex-updates/); [TechCrunch](https://techcrunch.com/2025/03/19/streamer-plex-raises-subscription-price-for-the-first-time-in-a-decade); [9to5Mac](https://9to5mac.com/2025/03/19/plex-price-increase-remote-streaming-changes/)
- Plex then extended remote-playback enforcement to more apps (Roku first, per Engadget; blog updated 4/29/26). A single report says the Remote Watch Pass price rises 50% from June 1, 2026. — [Engadget](https://www.engadget.com/entertainment/streaming/plex-starts-paywalling-remote-streaming-to-tvs-beginning-with-its-roku-app-160535590.html); [gHacks Nov 2025](https://www.ghacks.net/2025/11/26/plex-is-asking-for-money-now-when-you-want-to-stream-media-remotely/)
- **Immich (FUTO):** sells an optional one-time "product key": $24.99 individual (usable on any server) or $99.99 per server (all users). Unpaid use continues with no restriction. The code stays AGPL with no CLA. — [Immich blog: licensing](https://immich.app/blog/2024/immich-licensing); [Immich joins FUTO](https://immich.app/blog/immich-joins-futo); [Linuxiac](https://linuxiac.com/immich-introduces-licensing-in-the-latest-update/)
- **Ente:** 10 GB free forever, with E2EE, unlimited devices, ML features, and background sync. The free tier cannot share albums, create public links, or use family plans. Paid plans run 50 GB to multi-TB. Android Authority reported $2.99/mo for 50 GB up to $23.99/mo for 2 TB; TechCrunch cited 1 TB at $9.99/mo, so figures vary by date. Ente is open source. — [Ente help: storage and plans](https://help.ente.io/photos/faq/storage-and-plans); [Android Authority](https://www.androidauthority.com/ente-photos-hands-on-3542198/); [TechCrunch Apr 2025](https://techcrunch.com/2025/04/01/ente-wants-to-take-on-google-photos-with-its-privacy-first-photo-storage-service)
- **Tailscale:** the free Personal plan gives up to 6 users (it was 3 users in the 2023 pricing). The free plan is justified by low scaling costs and bottom-up adoption that leads to business plans. It also offers free plans for open-source projects. — [Tailscale docs: free plans](https://tailscale.com/docs/account/manage-plans/free-plans-discounts.md); [Pricing v3 (2023)](https://tailscale.com/blog/pricing-v3); [Free plan blog](https://tailscale.com/blog/free-plan); [OSS pricing](https://tailscale.com/blog/community-github-pricing)
- **Resilio Sync:** Home Free and Home Pro (one-time license) are for personal non-commercial use. No current Home Pro price could be confirmed (an expired deal listed $59.99 regular). — [Resilio forum](https://forum.resilio.com/topic/43580-new-business-license-costs-60x-more/); [SoftwareSuggest](https://www.softwaresuggest.com/resilio-sync/pricing)
- **Nextcloud:** free self-hosted Community edition; Enterprise is sold per user per year, starting at 100 users. Snapshots of the official page show inconsistent tiers: about €53 to €82 to €184, or €71 to €105 to €205 per user/yr. — [Nextcloud pricing](https://nextcloud.com/pricing/)
- **Proton:** E2EE with shareable links generated client-side, so Proton has no access to shared files. (Pricing was not researched here.) — [Proton Drive file sharing](https://proton.me/drive/file-sharing)
- **Conversion benchmarks:** freemium apps have a median of about 2.18% vs 12.11% for hard-paywall apps (Adapty, method unclear). ChartMogul treats 3 to 5% as good for self-serve freemium SaaS. First Page Sage gives a 3.7% average. — [Adapty](https://adapty.io/blog/freemium-app-monetization-strategies/); [ChartMogul conversion report](https://chartmogul.com/reports/saas-conversion-report/)
- **Dropbox:** 18.16M paying users at Mar 31, 2025, with "more than 700 million registered users". That implies about 2.6% (my calculation, different denominator). — [Dropbox 10-Q Q1 FY2025](https://www.sec.gov/Archives/edgar/data/1467623/000146762325000060/dbx-20250331.htm)

### Inferences
- At around 2.5% conversion and, say, $3/mo ARPU net of 15% store fees (≈ $2.55), revenue per free user is about $0.064/mo. That covers designs A to C comfortably. It does not cover unlimited free relay of video on metered providers, or free cloud backup above about 5 to 10 GB.
- Paywall candidates that fit the precedents: cloud backup/cache quota (Ente), sharing via public links (Ente gates this, which also reduces abuse), high-bandwidth or video relay (Plex), family/multi-user (Tailscale, Immich server key), and a one-time "supporter" key (Immich).
- The Plex backlash suggests that paywalling something users already had for free (remote access to their own files) is reputationally costly. Decide the free/paid line before launch.

### Gaps
- Ente's revenue and user counts were not found. Syncthing funding was not found (it is donation-supported per common knowledge, but unverified here). Proton's pricing and conversion figures were not researched.
- No conversion data specific to photo apps or self-hosted software.

## 3. Open-source vs proprietary strategy and licensing

### Takeaway
The strongest comparables (Immich, Ente, Nextcloud) are open source under AGPL and make money from hosted storage, optional licenses, or enterprise support. Tailscale keeps the client largely open but the coordination server proprietary.

### Cited Findings
- Immich stays AGPL without a CLA and funds development through voluntary product keys under FUTO. Because there is no CLA, the code can't later be relicensed proprietary without contributor consent. — [Immich licensing blog](https://immich.app/blog/2024/immich-licensing)
- Ente is open source and publishes third-party audits (Cure53, Oct 2025). — [Cure53 audit report](https://ente.io/reports/Cure53-Audit-Report-Oct-2025.pdf)
- Nextcloud: open-source community server, monetized through enterprise subscriptions. — [Nextcloud pricing](https://nextcloud.com/pricing/)
- Tailscale gives free plans to open-source projects, using community goodwill as a growth channel. — [Tailscale OSS pricing](https://tailscale.com/blog/community-github-pricing)

### Inferences
- A plausible split: open-source (AGPL) client and home-server agent, for trust and auditability of E2EE claims. Keep the hosted coordination/relay service as the paid convenience, or open-source it too and allow self-hosted relays, as Tailscale/Headscale does. Use a CLA only if you need dual-licensing; skipping a CLA builds goodwill (Immich).
- Donations/sponsorships (GitHub Sponsors, Open Collective) supplement revenue but are unlikely to cover infrastructure and staff on their own. No figures were found to quantify this.

### Gaps
- No sourced data on donation revenue for comparable projects.

## 4. Legal: privacy law, CSAM, DMCA/DSA, ToS, data-loss liability

### Takeaway
Even a relay-only, E2EE service is a data controller/fiduciary for account data (email, device IDs, IPs, logs) under GDPR, India's DPDP, and CCPA, so the full-law obligations apply to that data. Encrypted relay traffic it can't read sharply reduces exposure for content. Under the EU DSA, a pure relay is likely "mere conduit"; a thumbnail cache or backup is "hosting", which triggers notice-and-action. US law requires reporting CSAM the provider actually knows about to NCMEC, but does not require scanning. The EU's voluntary-scanning derogation was reinstated to April 2028. Public share links are the main legal risk surface.

### Cited Findings
**India DPDP**
- The DPDP Rules 2025 were notified on 13/14 Nov 2025 and phase in over about 18 months. Board and Tribunal provisions apply immediately. Consent Manager rules from about Nov 13, 2026. The core data fiduciary obligations (notice, consent, security safeguards, breach intimation, retention, rights, DPO/grievance; Rules 3, 5 to 16, 22, 23) apply from about May 13, 2027. One source says personal data may not be kept beyond one year of user inactivity unless legally required (this applies to specified classes of large platforms; verify scope). — [PIB backgrounder](https://pib.gov.in/PressReleasePage.aspx?PRID=2190655); [India Briefing](https://www.india-briefing.com/news/dpdp-rules-2025-india-data-protection-law-compliance-40769.html); [Mondaq](https://www.mondaq.com/india/data-protection/1708434/operationalising-indias-data-protection-regime-analysing-the-newly-notified-dpdp-rules-2025); [YourStory](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months)

**EU DSA intermediary classification**
- Services are classified as mere conduit (Art. 4), caching (Art. 5), or hosting (Art. 6) by technical function. Hosting providers must run notice-and-action mechanisms. Micro and small enterprises (fewer than 50 staff, turnover of €10M or less) are exempt from some obligations, such as transparency reporting, but not from the liability conditions. — [Taylor Wessing](https://www.taylorwessing.com/de/interface/2022/the-eus-digital-services-act/online-intermediaries-and-illegal-content-under-the-digital-services-act); [Freshfields](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/the-digital-services-act-new-liability-rules-102iiyf); [AKOS (Slovenian regulator)](https://www.akos-rs.si/en/digital-services/explore/for-service-providers)

**CSAM: US**
- 18 USC 2258A requires providers to report apparent CSAM they know about to NCMEC's CyberTipline. The REPORT Act (Pub. L. 118-59, May 7, 2024) extended preservation after a report from 90 days to 1 year, allowed voluntary longer preservation, set preservation-security requirements (with reference to the NIST Cybersecurity Framework), and raised penalties for failing to report. — [Pub. L. 118-59](https://www.congress.gov/118/plaws/publ59/PLAW-118publ59.htm); [WSGR summary](https://www.wsgr.com/en/insights/new-minor-safety-obligations-for-online-services-report-act-expands-child-sexual-exploitation-reporting-requirements.html); [18 USC 2258A (uscode.house.gov)](https://uscode.house.gov/us/usc/119-120/t18/s2258A/)
- 2258A(f) states that providers are not required to monitor or affirmatively search for content. (This is from my knowledge of the statute text; my search did not surface the snippet, so verify at [Cornell LII](https://www.law.cornell.edu/uscode/text/18/2258A).)

**CSAM: EU**
- The interim ePrivacy derogation that allows voluntary CSAM detection lapsed on April 3, 2026, after Parliament rejected the extension on March 26, 2026. It was reinstated as Regulation (EU) 2026/1881, in force July 31, 2026, applying until April 3, 2028. Parliament had insisted that any extension uphold E2EE. The permanent CSA Regulation ("chat control") was still unsettled in the sources found. — [eucrim](https://eucrim.eu/news/interim-rules-on-voluntary-csam-detection-reinstated-until-2028/); [EP press release Mar 2026](https://www.europarl.europa.eu/news/en/press-room/20260325IPR39207); [Help Net Security](https://www.helpnetsecurity.com/2026/03/13/eu-parliament-extends-csam-rules/); [Freshfields](https://www.freshfields.com/en/our-thinking/blogs/risk-and-compliance/an-uncertain-path-forward-the-eprivacy-derogation-and-child-safety-detection-102mopa)

**How E2EE providers handle it**
- Ente public links are E2EE, with the key in the URL fragment, which the server never sees. Controls include password, expiry, and device limit. Free users cannot create public links at all. — [Ente public link help](https://help.ente.io/photos/features/public-link); [Ente storage FAQ](https://help.ente.io/photos/faq/storage-and-plans)
- Proton generates links client-side and states that it cannot decrypt E2EE data, including when a third party reports abuse. It cites Swiss law on foreign data requests. — [Proton Drive privacy policy](https://proton.me/drive/privacy-policy); [Proton Drive threat model](https://proton.me/blog/proton-drive-threat-model)
- NCMEC and the IWF oppose E2EE deployment without detection measures. The IWF recommends client-side "upload prevention" of known CSAM. — [IWF E2EE paper](https://www.iwf.org.uk/policy-work/preventing-the-upload-of-child-sexual-abuse-material-in-end-to-end-encrypted-e2ee-environments/); [Global Child Exploitation Policy](https://www.globalchildexploitationpolicy.org/policy-advocacy/end-to-end-encryption)
- I did not find published Ente or Proton procedures for handling abuse reports against public links, or NCMEC reporting volumes.

### Inferences
- **GDPR/CCPA/DPDP:** you are controller/fiduciary for account and telemetry data in all cases. If you store thumbnails or backups unencrypted, you also control or process photo content, which can include biometric data if you run face recognition server-side. Keep ML on-device to avoid special-category and biometric issues (GDPR Art. 9; Illinois BIPA, not researched here). With E2EE content, the company can't access the content, but metadata (IPs, file counts, sizes, link access logs) is still personal data. Minimize and set retention limits. DPDP core duties apply from May 2027, so build consent notices and breach processes now. CCPA thresholds (revenue/data volume) were not researched here.
- **Relay-only of E2EE streams:** plausibly mere conduit (DSA Art. 4) or the US 512(a) transitory-communications safe harbor. That means little content liability and no ability to scan. Any cloud cache or public-link hosting moves you into "hosting" with notice-and-action and DMCA 512(c) (designated agent, repeat-infringer policy).
- **Public links:** the highest risk for piracy, malware, and CSAM distribution. Following Ente, consider: no public links on free; mandatory expiry; download caps; password option; served from a separate domain; a "report this link" button and a process to disable links without decrypting. Distributing a link backed by the user's home PC still goes through your relay and domain.
- **Data-loss liability:** since originals live on the user's own drive, the ToS should state clearly that the company is not a backup unless the paid backup tier is used. Include limitation-of-liability and as-is clauses. EU/UK consumer law limits how much liability can be excluded (not researched in detail).

### Gaps
- DMCA 512 specifics, CCPA applicability thresholds, and EU consumer-law limits on liability disclaimers were not researched with sources here.
- No sourced Ente or Proton abuse/NCMEC procedures.

## 5. Abuse vectors of free relay/sharing and mitigations

### Takeaway
Free relays and public links attract piracy distribution, malware hosting, phishing pages, and CSAM sharing, plus free-riders using the relay as a generic VPN or CDN. Comparable products respond by gating public links behind payment (Ente), using client-side links (Proton), and pushing relay load onto users (Tailscale peer relays).

### Cited Findings
- Ente free plan excludes public links and album sharing; links support expiry, passwords, and device limits. — [Ente storage FAQ](https://help.ente.io/photos/faq/storage-and-plans); [Ente public link help](https://help.ente.io/photos/features/public-link)
- Tailscale peer relays let users relay their own traffic in front of DERP, which reduces company-paid relay. — [Tailscale peer relays](https://tailscale.com/blog/peer-relays-beta)
- Wasabi's fair-use egress policy and minimums show how storage vendors constrain heavy "CDN-like" use. — [Wasabi vs Backblaze](https://wasabi.com/cloud-object-storage/compare/wasabi-vs-backblaze)
- The IWF recommends hash-based upload prevention on the client for E2EE services. — [IWF](https://www.iwf.org.uk/policy-work/preventing-the-upload-of-child-sexual-abuse-material-in-end-to-end-encrypted-e2ee-environments/)

### Inferences (design recommendations)
- Relay quotas per account and per device (monthly GB plus bandwidth throttle). Only allow relay between devices on the same account or an explicit share (no open proxy). Block arbitrary TCP forwarding.
- Public links: off by default on free, or limited to N active links with 7-day expiry, a cap on downloads/viewers, and a per-link bandwidth budget. Serve from a separate domain to protect the main domain's reputation. Add a report button and the ability to revoke links server-side.
- Account friction: verified email or phone for link-sharing, rate limits on new accounts, and detection of abuse patterns (high fan-out downloads, many link creations).
- Optional client-side known-hash CSAM matching before public sharing. This is controversial with privacy users, so weigh it against the EU and US policy direction.
- Publish an abuse/law-enforcement policy and a transparency report.

### Gaps
- No sourced statistics on abuse rates of free file-sharing links or relay services.
