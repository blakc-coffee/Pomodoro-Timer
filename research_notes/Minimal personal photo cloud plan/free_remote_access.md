# Free, low-setup remote access from an iPhone to a home photo server (late 2026)

Method note: the session's network blocked direct page fetches from tailscale.com, zerotier.com, immich.app and docs.immich.app. Everything below comes from web-search result snippets and summaries, not full-page reads. Official URLs are cited where search surfaced them, but figures should be re-checked on the live pages. Several third-party pages carry 2026 dates and could not be cross-checked.

## 1. Tailscale free Personal plan: limits, iOS behavior, HTTPS, Funnel, relay speed

### Takeaway
As of the April 2026 "pricing v4" change, Tailscale's free Personal plan covers 6 users with unlimited user devices for non-commercial use. That makes it the strongest $0 option for a single owner and also works behind CGNAT. The weak points are the iOS one-VPN-at-a-time rule, some battery complaints, slow shared DERP relays when a direct connection fails (relevant to Indian CGNAT), and Funnel's unpublished bandwidth caps.

### Cited Findings
- April 8, 2026 announcement: Personal Plus is retired (again) and the free Personal plan "is getting better and staying free" — [Tailscale blog: pricing v4](https://tailscale.com/blog/pricing-v4)
- The Personal plan allows 6 free users in one tailnet (docs last validated April 8, 2026). User devices are unlimited, and the plan is for non-commercial use only — [Tailscale free plans & discounts](https://tailscale.com/docs/account/manage-plans/free-plans-discounts.md); [Tailscale pricing](https://tailscale.com/pricing?plan=personal); [PBX Science, Aug 2026](https://pbxscience.com/tailscale-overhauls-pricing-free-plan-now-supports-six-users-with-unlimited-devices/)
- Third-party sources also list about 50 tagged resources, 3 ACL groups, and a pool of 1,000 ephemeral-node minutes a month on the free plan. None of these were confirmed on an official page — [SSD Nodes](https://www.ssdnodes.com/learn/is-tailscale-free-plan-limits); [PBX Science](https://pbxscience.com/?p=20161)
- iOS rules: only one VPN app can have On Demand enabled at a time. Connecting another VPN while Tailscale On Demand is on makes iOS disable On Demand for Tailscale until it is reconnected by hand. Tailscale sets up a broad On Demand policy automatically while enabled — [Tailscale: VPN On Demand for iOS/macOS](https://tailscale.com/kb/1291/ios-vpn-on-demand)
- Bug report (iOS 26.2): On Demand could not be turned off reliably, and Tailscale kept coming back on — [tailscale/tailscale#18292](https://github.com/tailscale/tailscale/issues/18292)
- Battery drain is a recurring complaint in forum posts and App Store reviews. One release note says battery use was improved by handing DNS resolution to iOS more often — [Tailscale forum: iOS battery draining](https://forum.tailscale.com/t/ios-iphone-battery-draining-issue/1021); [App Store listing](https://apps.apple.com/us/app/tailscale/id1470499037)
- Funnel (public internet access): it listens only on ports 443, 8443 and 10000, and the local service can be on any port. It is TLS-only, and the CLI provisions valid HTTPS certificates automatically. Funnel traffic is "subject to non-configurable bandwidth limits", with no published numbers. All traffic passes through Tailscale's relay servers — [Tailscale Funnel docs](https://tailscale.com/kb/1223/tailscale-funnel); [SSD Nodes: Funnel limits](https://www.ssdnodes.com/learn/tailscale-funnel-limits-and-ports)
- A Funnel hostname is free, but you cannot choose the domain. You only get the node's hostname under your tailnet's ts.net name. One Immich user runs Tailscale Serve for private tailnet access plus a separate Funnel for external shares — [Vincent Schmalbach guide](https://www.vincentschmalbach.com/how-to-give-family-members-remote-access-to-self-hosted-immich-reverse-proxy-vs-tailscale-vs-cloudflare-tunnel/)
- DERP relay speed: a Tailscale blog post (Jan 2026) says Indian ISPs, including Jio and Airtel, put most home users behind CGNAT, which blocks hole punching. The author's traffic fell back to shared DERP relays, and a Tailscale Peer Relay improved throughput about 12.5x. A summary reports the DERP baseline at roughly 2 Mbps — [Tailscale blog: peer relays / international networks](https://tailscale.com/blog/peer-relays-international-networks); [summary](https://cluster-site.onrender.com/posts/how-tailscale-peer-relays-saved-my-holiday-a-12.5x-performance-boost-from-india/)
- Immich's guide says Tailscale must be installed and running on both server and client. Users report that it avoids Cloudflare's 100 MB upload cap — [Immich remote access guide](https://docs.immich.app/guides/remote-access/); [Immich discussion #13573](https://github.com/immich-app/immich/discussions/13573)

### Inferences
- For a single owner with an iPhone and a laptop, the free plan has effectively no limits that matter.
- If the iPhone is on mobile data (Jio/Airtel) and the home line is behind CGNAT, both ends may be behind NAT and the connection may drop to DERP. Background uploads would still work, but large video backups could be slow (single-digit Mbps in the one report). A Peer Relay needs a node with a forwarded UDP port or a VPS, so it is not a $0, zero-setup fix behind double CGNAT.
- A user who already runs a commercial VPN on the iPhone will get conflicts: only one VPN tunnel can be active at a time on iOS.

### Gaps
- Official Funnel bandwidth numbers are not published.
- Whether MagicDNS + `tailscale cert` HTTPS stays free on Personal after v4 was not confirmed on the live page (it was free historically; snippets did not contradict it).
- No measured DERP speeds for India-to-India paths. The only data point was India to North America.

## 2. ZeroTier, NetBird, Headscale: free tiers and ease of setup

### Takeaway
ZeroTier's free plan is now tight: 10 devices and 1 network for new accounts, with older accounts keeping 25. That is still enough for a single user. NetBird Cloud's free tier (5 users / 100 machines) is generous. Headscale is free but self-hosted and not suited to non-technical users. None of them is easier than Tailscale.

### Cited Findings
- ZeroTier official pricing: the free "Personal" plan includes 10 devices, no extra devices, 1 network and 1 admin. Essential is listed at $18/month for 10 devices plus $2 per extra device — [ZeroTier pricing](https://www.zerotier.com/pricing)
- ZeroTier's announcement described the new free "Basic" tier as 10 devices and 3 networks. This conflicts with the current page's "1 network" — [ZeroTier Essential announcement](https://www.zerotier.com/?p=3556)
- ZeroTier staff say accounts created before the change keep 25 free devices — [ZeroTier forum](https://discuss.zerotier.com/t/can-i-increase-device-from-10-to-25-as-like-previously/23892)
- NetBird Cloud Free: up to 5 users and 100 machines. Team plan is $5/user/month per the official docs, while aggregators list $6 — [NetBird plans & billing](https://docs.netbird.io/manage/settings/plans-and-billing); [CostBench](https://costbench.com/software/business-vpn/netbird/free-plan/)
- NetBird self-hosting is reportedly free, with a separate commercial self-hosting license reported at 2,000 EUR/year. This does not affect personal use — [WZ-IT](https://wz-it.com/en/blog/netbird-self-hosting-license-commercial-starter/)

### Inferences
- All three are mesh VPNs like Tailscale, with the same iOS one-VPN limit and a client app required on every device.
- Headscale needs a publicly reachable server (VPS or port-forward), which CGNAT rules out without extra cost. It is not a fit for a non-technical, $0 setup.

### Gaps
- Headscale iOS setup steps and playit.gg did not surface in searches. I found no reliable current info on them.
- ZeroTier relay ("root" server) speed behind CGNAT in India was not found.

## 3. Cloudflare Tunnel and other public tunnels (Pinggy, ngrok, localtonet, playit.gg)

### Takeaway
Cloudflare Tunnel is free and works behind CGNAT. A stable URL, though, requires a domain on Cloudflare DNS, which is the only real cost (roughly the price of a cheap domain a year). It also caps request bodies at 100 MB on the Free plan, so large phone videos fail, and Cloudflare's terms restrict heavy video and media serving. The free "dev tunnels" (ngrok, Pinggy, localtonet) have bandwidth, time or interstitial limits that make them unsuitable for always-on photo backup.

### Cited Findings
- Cloudflare's Free plan has a 100 MB maximum request body, and larger requests get a 413 error — [Cloudflare limits](https://developers.cloudflare.com/workers/platform/limits/)
- Immich users report uploads over about 100–150 MB failing through Cloudflare Tunnel — [r/immich thread (mirror)](https://lr.eu.psf.lt/r/immich/comments/1dnjjwb/best_practice_to_remotely_upload_large_files_on); [Immich discussion #13573](https://github.com/immich-app/immich/discussions/13573)
- Chunked uploads are a long-standing feature request. One commenter could upload about 200 MB after a 2023 change, but whether mobile backup chunks today is unclear — [Immich discussion #1674](https://www.Github.com/immich-app/immich/discussions/1674)
- Quick Tunnels (trycloudflare.com) need no domain but give a random subdomain that changes on every restart, have no SLA, and are meant for testing — [Cloudflare TryCloudflare docs](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/)
- Named tunnels need a domain with Cloudflare DNS. The tunnel itself is free — [flaviocopes guide](https://flaviocopes.com/cloudflare-tunnel/); [recca0120, Apr 2026](https://recca0120.github.io/en/2026/04/14/cloudflare-tunnel-2026/)
- Cloudflare's service-specific terms restrict video and unusually heavy large-file traffic over proxied hostnames on Free, Pro and Business plans, and Cloudflare may limit access. This is a secondary source; I could not read the terms text directly — [selfhostedworld guide](https://selfhostedworld.com/guides/cloudflare-tunnel)
- Cloudflare Access can put a login wall in front of the hostname and has a free tier. Immich notes that access controls in front of the web UI shield against zero-day bugs. Access also breaks the mobile app unless you configure service tokens or SSO — [Immich remote access guide](https://docs.immich.app/guides/remote-access/); [Immich discussion #8299](https://github.com/immich-app/immich/discussions/8299)
- ngrok Free: 1 GB/month outbound traffic, and an interstitial warning page in front of all HTML browser traffic — [ngrok free plan limits](https://ngrok.com/docs/pricing-limits/free-plan-limits)
- Pinggy Free: tunnels end after 60 minutes and get a new random URL on reconnect. Bandwidth is unclear, with reports of both "unlimited" and 1 GB — [agentdeals](https://agentdeals.dev/vendor/pinggy); [Pinggy blog](https://pinggy.io/blog/best_ngrok_alternatives)
- localtonet Free: 1 tunnel, 30-minute sessions, and a one-time warning page for HTTP visitors. A third-party listing adds 1 GB/month — [localtonet plans](https://localtonet.com/documents/plans-and-balance); [freetier.co](https://freetier.co/directory/products/localtonet)

### Inferences
- Of the public-URL options, only Cloudflare named tunnels are practical for always-on use, and they need a domain. That conflicts with a strict $0 budget unless a free domain is found, which I did not research.
- The 100 MB cap makes Cloudflare a poor fit for iPhone video backup (4K clips easily exceed 100 MB). It works better for browsing and sharing.
- ngrok, Pinggy and localtonet are only good for temporarily showing something to someone. The time limits and interstitial pages also break the Immich mobile app.

### Gaps
- playit.gg free-tier HTTP limits: no results found.
- Whether a free domain service works with Cloudflare Tunnel in 2026 was not researched.
- One 2026 article claims a July 2026 change to Cloudflare tunnel pricing; this is unverified.

## 4. Port forwarding + DDNS: when it works, CGNAT, IPv6, security

### Takeaway
Port forwarding with free DDNS only works if the home line has a public IPv4 address. Many Jio/Airtel home connections are behind CGNAT, where it cannot work. IPv6 may be an option on Jio Fiber, but the iPhone's network must also have IPv6. Directly exposing Immich also carries security risk and needs a reverse proxy with TLS.

### Cited Findings
- A Tailscale engineer says Indian ISPs, including Jio and Airtel, put most residential subscribers behind CGNAT — [Tailscale blog](https://tailscale.com/blog/peer-relays-international-networks)
- Jio Fiber: some users report a private IPv4 address but a publicly reachable IPv6 address that the router firewall blocks. One user exposed services over IPv6 without port forwarding. Jio support sometimes opens ports on request — [DEV Community: Jio Fiber homelab](https://dev.to/jagadeesh0074/exposing-services-behing-cgnat-my-home-lab-experience-with-jio-fiber-2ed2); [TechEnclave](https://techenclave.com/t/help-required-port-forwarding-from-jio-fibre/264272); [DesiDime](https://desidime.com/discussions/port-forwarding-in-jio)
- Airtel reports conflict: one Delhi XFibre user has a public IP, while an NCR user is behind CGNAT. Static IP is a paid add-on, with an old figure of about ₹99/month + GST — [GL.iNet forum](https://forum.gl-inet.com/t/configuring-port-forwarding-with-cgnat/67995/23); [TechEnclave](https://techenclave.com/goto/post?id=2586638)
- Dynamic DNS does not help behind CGNAT — [same GL.iNet thread](https://forum.gl-inet.com/t/configuring-port-forwarding-with-cgnat/67995?page=2)
- On r/immich, the top suggestion for extended family was to forward 80/443 to a reverse proxy, keep it updated and enforce strong passwords. Immich lists "complex configuration" as a con, and reverse proxies usually impose their own upload size limits — [r/immich thread](https://lr.eu.psf.lt/r/immich/comments/1dnjjwb/best_practice_to_remotely_upload_large_files_on); [Immich remote access guide](https://docs.immich.app/guides/remote-access/)

### Inferences
- A non-technical user should first check whether their router's WAN IP matches the address a "what is my IP" site shows. If they differ, they are behind CGNAT and port forwarding is out.
- Exposing a photo server holding a personal library to the internet is the highest-risk option and needs the most upkeep. It is not recommended for a non-technical user.

### Gaps
- Indian mobile carrier IPv6 coverage on iPhones (needed for an IPv6-only approach) was not researched.

## 5. Immich iOS app: switching between LAN and remote URLs, and background backup

### Takeaway
The Immich app has an "automatic URL switching" setting: it uses the local URL on named Wi-Fi networks and otherwise tries external URLs in order. Reports call it hit-or-miss, and on iOS it needs location permission to read the Wi-Fi name. iOS decides when background backup runs, so pairing it with an always-on VPN (Tailscale On Demand) usually works but is not guaranteed. The simplest reliable setup is a single Tailscale address (MagicDNS name or 100.x IP) used everywhere, with no switching.

### Cited Findings
- Settings → Networking lets you set local Wi-Fi SSIDs with a local URL plus a list of external URLs. Away from home, the app falls back to external URLs in order. If the external URL is unreachable, the app fails without telling the user and backups stall — [SSD Nodes (JA): access Immich from outside](https://www.ssdnodes.com/learn/lang/ja/access-immich-from-outside-your-home); [Vincent Schmalbach guide](https://www.vincentschmalbach.com/how-to-give-family-members-remote-access-to-self-hosted-immich-reverse-proxy-vs-tailscale-vs-cloudflare-tunnel/)
- Reports that switching often fails or is hit-or-miss, plus a report of syncing being attempted on non-listed Wi-Fi — [Immich issue #15220](https://github.com/immich-app/immich/issues/15220); [Immich discussion #19696](https://github.com/immich-app/immich/discussions/19696); [AnswerOverflow](https://www.answeroverflow.com/m/1401646925018566790)
- Official docs: iOS manages background tasks, and the app cannot control when background upload runs. Opening the app more often makes background runs more frequent — [Immich automatic backup docs](https://docs.immich.app/features/automatic-backup)
- Bug: the app said Background App Refresh was disabled when it was enabled. Toggling it off and on in iOS Settings fixed it — [Immich issue #8611](https://github.com/immich-app/immich/issues/8611)
- Requests to adopt iOS 26.1's new PHBackgroundResourceUploadExtension for more reliable background photo sync. Their status was not confirmed — [Immich discussion #23358](https://github.com/immich-app/immich/discussions/23358); [#23583](https://github.com/immich-app/immich/discussions/23583)
- Background uploads reportedly stop when a VPN or proxy connection drops, and slow connections time out until the app is reopened (secondhand) — [hometechops](https://hometechops.com/self-hosting/immich-photos-not-backing-up)
- Community best practice: a hybrid setup, with Tailscale for the owner and admin plus a reverse proxy or tunnel for family-facing access — [Vincent Schmalbach](https://www.vincentschmalbach.com/how-to-give-family-members-remote-access-to-self-hosted-immich-reverse-proxy-vs-tailscale-vs-cloudflare-tunnel/); [lowendtalk](https://lowendtalk.com/discussion/comment/4772973)

### Inferences
- With Tailscale On Demand active, the Tailscale IP also works at home (traffic goes direct over the LAN, peer-to-peer). URL switching is then optional, which removes a common failure point.
- The suggested low-setup combo for the user is: Tailscale on the laptop and iPhone (free), Immich server URL set to the Tailscale MagicDNS name, Background App Refresh on, and the app opened occasionally to trigger backups.

### Gaps
- Whether Immich has shipped the iOS 26.1 background upload extension by Dec 2026 is unknown.
- No source tested Immich background backup and Tailscale On Demand together on iOS.

## 6. Sharing one album with a friend who installs nothing, for free

### Takeaway
Immich supports public share links, but the friend's browser has to reach the server over the public internet. Mesh VPNs (Tailscale, ZeroTier, NetBird) cannot do that by themselves. The $0 options are Tailscale Funnel (free ts.net URL, unpublished bandwidth caps) or a Cloudflare Quick Tunnel (temporary random URL). A Cloudflare named tunnel gives a stable URL but needs a paid domain.

### Cited Findings
- Tailscale Funnel exposes a tailnet service to the public internet with automatic HTTPS, on ports 443/8443/10000, with bandwidth limits — [Tailscale Funnel docs](https://tailscale.com/kb/1223/tailscale-funnel)
- An Immich user uses Tailscale Serve internally and a separate Funnel for external shares. You cannot pick the domain — [Vincent Schmalbach guide](https://www.vincentschmalbach.com/how-to-give-family-members-remote-access-to-self-hosted-immich-reverse-proxy-vs-tailscale-vs-cloudflare-tunnel/)
- Cloudflare Quick Tunnels give a free trycloudflare.com URL with no domain, but it changes on every restart and has no SLA — [Cloudflare TryCloudflare](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/)
- Routing only the share-link path through a tunnel (seen with Nextcloud) broke page assets, suggesting the whole app has to be exposed — [Nextcloud forum](https://help.nextcloud.com/t/allowing-public-share-links-for-private-instance/234817/3.md)
- ngrok's free interstitial page and 1 GB/month cap, and Pinggy's and localtonet's 60- and 30-minute sessions, make them workable only for a one-off share during a call — [ngrok limits](https://ngrok.com/docs/pricing-limits/free-plan-limits); [localtonet plans](https://localtonet.com/documents/plans-and-balance)

### Inferences
- Funnel exposes the whole Immich instance, including its login page, to the internet. That is safer than port forwarding because the home IP stays hidden and no router ports open, but Immich's own login and updates become the security boundary.
- A lower-exposure alternative is to turn Funnel on only while sharing and off afterwards.
- If a friend joins the tailnet instead (free plan, 6 users), they would have to install Tailscale, which fails the "installs nothing" requirement.

### Gaps
- No source confirmed how well Immich's public share pages work through Tailscale Funnel or how fast they load.
- Funnel's exact bandwidth caps are unknown.
