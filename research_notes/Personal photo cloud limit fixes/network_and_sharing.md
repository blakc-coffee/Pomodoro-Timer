# Network speed and free sharing for a home Immich server (Tailscale free plan, India: Jio/Airtel/Vi)

Research method note: done on 2026-12-14. Direct page fetches to tailscale.com, docs.oracle.com, infoq.com and blogspot.com were blocked in this research environment, so most findings come from search-result extracts of those pages (URLs cited are the original pages). Anything not verified is flagged.

## (A1) Why Tailscale falls back to DERP, and how to check it

### Takeaway
Tailscale relays (DERP) when NAT traversal fails, usually because one or both ends are behind "hard" NAT such as Indian ISP CGNAT. Diagnose with `tailscale netcheck` (look at UDP, IPv6, MappingVariesByDestIP, PortMapping) and `tailscale ping <device>` ("via DERP(xxx)" means relayed). Once IPv6 works on both ends, Tailscale treats the path as "easy NAT", so you almost always get a direct connection.

### Cited Findings
- Tailscale relays if both devices have hard NAT, or if one has hard NAT and the other has easy NAT — [Tailscale: Device connectivity](https://tailscale.com/docs/reference/device-connectivity)
- In `tailscale netcheck`, `MappingVariesByDestIP` shows whether the device's public IP:port changes depending on which DERP server it talks to. Tailscale calls it "the most important field to determine why a device isn't using direct connections" (true means hard NAT) — [Tailscale: Device connectivity](https://tailscale.com/kb/1411/device-connectivity); [pkg.go.dev netcheck](https://pkg.go.dev/tailscale.com@v1.96.1/net/netcheck)
- If netcheck reports `UDP: false`, UDP is blocked and a direct connection is impossible. If `PortMapping` is empty or false, the router offers no UPnP/NAT-PMP/PCP, which makes a hard-NAT outcome more likely — [Tailscale: Device connectivity](https://tailscale.com/docs/reference/device-connectivity)
- "Devices using IPv6 addresses are considered easy NAT because they create direct connections in almost every situation" — [Tailscale: Device connectivity](https://tailscale.com/docs/reference/device-connectivity)
- A relayed `tailscale ping` prints something like `pong from device ... via DERP(blr)`, and the verbose output adds "direct connection not established". A direct path shows `via <ip>:<port>` — [Tailscale: Connection types](https://tailscale.com/docs/reference/connection-types)
- Tailscale checks for peer relays in the tailnet before it falls back to DERP — [Tailscale Peer Relays docs](https://tailscale.com/docs/features/peer-relay)
- Tailscale's "Winter Update Week 2026" featured NAT-traversal improvements. I did not read the details — [Tailscale blog: NAT traversal improvements pt 1](https://tailscale.com/blog/nat-traversal-improvements-pt-1)

### Inferences
- Steps (laptop and iPhone):
  1. Run `tailscale netcheck` on the laptop and note UDP, IPv4, IPv6, MappingVariesByDestIP, PortMapping, and the nearest DERP region (likely "blr").
  2. With the iPhone on mobile data, run `tailscale ping <iphone-name>` from the laptop. "via DERP" means relayed. The iOS app also shows each peer's connection type in its device details.
  3. Turn on UPnP/NAT-PMP on the home router if it offers them. These only help if the router itself has a public IPv4 address. Behind ISP CGNAT, the carrier's NAT is the hard one.
  4. Turn on IPv6 (ideally native/SLAAC) on the router and check that the laptop gets a global `2405:`/`2409:`-type address. Jio prefixes usually start 2405:201 and Airtel 2401:4900, but that is from memory and not verified. Re-run netcheck: `IPv6: yes` on both laptop and phone is the best free fix.
- If the router's IPv6 firewall blocks unsolicited inbound traffic, both sides sending outbound (UDP hole punching) usually still works over IPv6. Some ISP CPE firewalls may still block it, so the result needs testing.

### Gaps
- Could not fetch Tailscale's own troubleshooting page in full. No measured speed for DERP Bangalore (Tailscale does not publish DERP throughput caps; reports describe relayed traffic as "barely usable" internationally).

## (A2) IPv6 and CGNAT on Indian ISPs (Jio Fiber/AirFiber, Airtel Xstream, mobile data)

### Takeaway
Jio Fiber and Airtel Xstream home broadband generally put IPv4 behind CGNAT, so port forwarding fails. Both hand out public IPv6, but the CPE/ISP firewall may block inbound traffic. Jio is reported to be more IPv6-friendly. Jio and Airtel mobile data are heavily IPv6, and Jio 5G is IPv6-only transport using 464XLAT. Because of this, IPv6 on both ends is the most promising zero-cost route to direct connections. Individual results vary and need testing.

### Cited Findings
- Jio Fiber uses CGNAT, so router port forwarding fails. Forum users recommend Tailscale instead — [TechEnclave: port forwarding from Jio fibre](https://techenclave.com/t/help-required-port-forwarding-from-jio-fibre/264272); [DEV: Exposing services behind CGNAT with Jio Fiber](https://dev.to/jagadeesh0074/exposing-services-behing-cgnat-my-home-lab-experience-with-jio-fiber-2ed2)
- Jio gives a private IPv4 plus a publicly routable IPv6, but one user reports the IPv6 is "blocked by the firewall". Another says Jio IPv6 was reachable from outside and that customer care can open ports — [DesiDime: Port forwarding in Jio](https://desidime.com/discussions/port-forwarding-in-jio); [TechEnclave](https://techenclave.com/goto/post?id=2466927)
- Airtel Xstream Fiber: IPv4 is behind CGNAT. One Pune user had a public IPv6 that was still unreachable from outside. A reply suggests emailing Airtel's network team (net@airtel.com) to get IPv6 enabled or opened — [TechEnclave: Airtel Fiber port forwarding over IPv6](https://techenclave.com/t/airtel-fiber-port-forwarding-over-ipv6/274228); [post](https://techenclave.com/goto/post?id=2600701)
- Reports say new Airtel connections get a public IPv4 for a few weeks before being moved to CGNAT — [TechEnclave: Airtel IPv6 on basic plan](https://techenclave.com/t/does-airtel-provide-ipv6-in-basic-plan-of-40mbps-for-fibernet/387223)
- Jio 5G is IPv6-only on transport (464XLAT for IPv4), which made some WireGuard tunnels misbehave — [Anurag Bhatia: Jio 5G IPv6 only](https://anuragbhatia.com/post/2023/02/jio-5g-ipv6-only); Jio says most of its traffic runs over IPv6 — [APNIC 50 slides](https://conference.apnic.net/50/assets/files/APCS790/Harnessing-the-power-of-IPv6.pdf)
- A self-hosted mesh VPN over IPv6 behind CGNAT has been done successfully in India — [Anurag Bhatia: selfhosted mesh VPN with IPv6 behind CGNAT](https://anuragbhatia.com/post/2023/03/selfhosted-mesh-vpn-with-ipv6-behind-cgnat/)
- India-wide IPv6 adoption stats — [ipv6-test.com: India](https://ipv6-test.com/stats/country/IN)
- A user on Jio reports Tailscale working (RDP from a Jio hotspot to Jio Fiber). Another (GL.iNet) confirms `tailscale status` showing direct rather than DERP — [TechEnclave](https://techenclave.com/goto/post?id=2466927); [GL.iNet forum](https://forum.gl-inet.com/t/configuring-port-forwarding-with-cgnat/67995/23)

### Inferences
- Practical order: (1) in the Jio/Airtel router admin page, set IPv6 to enabled/"IPv4+IPv6" (dual stack), and lower or disable the IPv6 firewall "block inbound" setting only if testing shows it's needed. (2) Confirm the phone has IPv6 on mobile data, e.g. test-ipv6.com in Safari. Jio and Airtel mobile normally do. (3) Re-run `tailscale ping`. (4) If IPv4 is still relayed and IPv6 doesn't work, ask the ISP to turn on IPv6 or, for Airtel, to take you off CGNAT. Some users report Airtel restoring a public IPv4 on request (anecdotal, not confirmed by a source).
- Vi (Vodafone Idea) mobile: I found no sources on its IPv6 or NAT behaviour.

### Gaps
- No source covering Jio AirFiber or Airtel AirFiber (5G FWA) IPv6 behaviour specifically, and no official ISP statements. All evidence is community anecdote, some of it from 2023.

## (A3) Tailscale Peer Relays, DERP in India, and free VPS relays

### Takeaway
Peer Relays went GA on 18 Feb 2026 and are included on the free Personal plan. A device that can receive traffic on one UDP port (e.g. a free Oracle Cloud VM in Mumbai or Hyderabad, or a home device with IPv6 or a public IP) can relay traffic between your iPhone and laptop much faster than shared DERP. Tailscale already runs a DERP region in Bengaluru ("blr"), but it is shared capacity. Peer relays are simpler than running a custom DERP.

### Cited Findings
- Peer Relays went GA on Feb 18, 2026, and are "available on all Tailscale plans, including our free Personal plan" — [Tailscale blog: Peer Relays GA](https://tailscale.com/blog/peer-relays-ga)
- The beta announcement (Oct 29, 2025) said "all customers can use two peer relays, for free, forever". I did not find confirmation of that cap after GA — [Tailscale blog: Peer Relays beta](https://tailscale.com/blog/peer-relays-beta)
- To enable a relay, run `tailscale set --relay-server-port=40000` on the relay device (any UDP port; an empty value disables it). `--relay-server-static-endpoints` can advertise a public IP:port when the relay sits behind NAT. A grant in the tailnet policy file is also needed to let devices use the relay — [Tailscale Peer Relays docs](https://tailscale.com/docs/features/peer-relay); [catcat.blog setup guide (Mar 2026)](https://catcat.blog/en/2026/03/tailscale-peer-relay-setup)
- On cloud hosts, open the chosen UDP port in the security list/firewall — [catcat.blog](https://catcat.blog/en/2026/03/tailscale-peer-relay-setup)
- Tailscale advises running relays on stable infrastructure, not laptops or phones that change networks — [Tailscale Peer Relays docs](https://tailscale.com/docs/features/peer-relay); also noted in [SitePoint: Peer relays and NAT traversal](https://www.sitepoint.com/tailscale-peer-relays-nat-traversal-derp/)
- Tailscale's Jan 26, 2026 blog describes a user in Delhi whose relayed DERP connection was "barely usable" because of Indian residential CGNAT. Switching to a self-run peer relay gave a reported 12.5x iperf3 throughput improvement (single-user test) — [Tailscale blog: peer relays & international networks](https://tailscale.com/blog/peer-relays-international-networks)
- Tailscale has a DERP region in Bengaluru, India (e.g. derp6-blr.tailscale.com on DigitalOcean BLR1) — [Tailscale: DERP servers](https://tailscale.com/docs/reference/derp-servers); [Netify IP record](https://www.netify.ai/resources/ips/68.183.90.120). Indian users report pings going "via DERP(blr)" — [Tailscale forum](https://forum.tailscale.com/t/not-relaying-to-the-closest-location/721)
- Custom DERP servers use region IDs 900–999, and default regions can be disabled with `null` in the derpMap — [Tailscale: Custom DERP servers](https://tailscale.com/docs/reference/derp-servers/custom-derp-servers)
- Oracle Always Free: outbound data transfer up to 10 TB/month — [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/); [developer.oracle.com/free](https://developer.oracle.com/free.html)
- Oracle's documented A1 Always Free allowance is 3,000 OCPU-hours and 18,000 GB-hours per month (= 4 OCPU / 24 GB) — [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm). However, InfoQ (July 2026) reports Oracle "quietly halved" the A1 limit to 2 OCPU / 12 GB, and forum users report instances being disabled — [InfoQ, Jul 2026](https://infoq.com/news/2026/07/oracle-cloud-free-tier-limits/); [Oracle community: cannot change A1 allocation](https://community.oracle.com/customerconnect/discussion/972539/cannot-change-ampere-a1-compute-resource-allocation). These sources conflict, and I could not fetch either page to verify.
- Oracle says that if a tenancy holds more A1 instances than Always Free allows, they are disabled and deleted after 30 days unless you upgrade. Users regularly report "Out of capacity" for A1 in popular regions — [developer.oracle.com/free](https://developer.oracle.com/free.html); [Oracle community](https://community.oracle.com/customerconnect/discussion/671931/unable-to-create-ampere-a1-instance-on-any-availability-domain-in-us-ashburn)

### Inferences
- Recommended zero-cost fix if IPv6 alone doesn't give a direct path: create an Oracle Always Free account with home region Mumbai or Hyderabad (Always Free resources are tied to the home region per Oracle docs as I remember them; not verified here). Then:
  1. Create a small VM (A1 with 1 OCPU/6 GB, or an AMD E2.1.Micro if A1 capacity is unavailable).
  2. Install Tailscale and run `tailscale set --relay-server-port=41641` (or any port).
  3. Allow that UDP port in both the VCN security list and the OS firewall (iptables/ufw).
  4. Add the peer-relay grant to the tailnet policy.
  5. Verify with `tailscale ping`; it should show a peer-relay path rather than DERP.
- A relay VM only forwards traffic, so 1 OCPU is plenty. 10 TB/month of egress far exceeds personal photo traffic. Traffic stays end-to-end WireGuard-encrypted, so the VM cannot see the photos.
- Expected speed: no published India-specific figures. With a Mumbai/Hyderabad relay, throughput should be bounded by the home upload speed (often 20–100+ Mbps on Jio/Airtel plans) rather than DERP limits. This is an inference from the Delhi case study, not a measurement.
- Oracle risks: idle-instance reclamation (from memory, not verified here), possible limit changes, and sign-up needs a credit/debit card for verification. Treat the VM as disposable.
- Running a custom DERP on the VM is possible (needs TCP 443 + UDP 3478 and a domain/TLS), but peer relays are the simpler, officially recommended approach in 2026.
- Alternatives (NetBird and ZeroTier with self-hosted relays) exist, but I found no 2026 India-specific evidence on them. Switching away from Tailscale is unnecessary once peer relays are free.

### Gaps
- Couldn't confirm the current post-GA peer-relay count limit on the free plan, the current Oracle A1 limits, whether Mumbai/Hyderabad have A1 capacity, or Oracle's idle-reclamation rules. Couldn't find measured DERP-blr throughput numbers or NetBird/ZeroTier India relay info.

## (B) Sharing photos/albums with people who have no app, free and safely

### Takeaway
The safest free pattern is to keep Immich private on the tailnet and expose only Immich Public Proxy (IPP), a read-only, stateless proxy that serves only explicitly shared links. Make IPP public with Tailscale Funnel (free, no domain needed, but relayed through Tailscale with unpublished bandwidth limits) or a Cloudflare Tunnel. Use Immich's per-link password and expiry. For occasional one-off sharing, exporting to Google Drive or an Ente free account (10 GB) avoids exposing anything.

### Cited Findings
- Immich shared links support an expiration date, password protection, "allow download" and "show metadata" toggles — [Immich docs: Sharing](https://docs.immich.app/features/sharing/); [Immich archived docs: Shared albums](https://v1.121.0.archive.immich.app/docs/features/shared-albums)
- IPP "provides a barrier of security between the public and Immich, and only allows through requests which you have publicly shared". It is stateless, read-only, needs no API key, and returns 404 for anything not intentionally shared. Optional visitor uploads run in a separate container — [GitHub: alangrainger/immich-public-proxy](https://github.com/alangrainger/immich-public-proxy); [Docker Hub](https://hub.docker.com/r/alangrainger/immich-public-proxy)
- IPP setup: docker-compose with `IMMICH_URL` (local, private Immich address) and `PUBLIC_BASE_URL` (public IPP URL). Check `/share/healthcheck`. In Immich Admin > Server Settings, set "External domain" to the IPP URL so generated share links point at the proxy. Port 3000 by default. Cloudflare users must set `/share/video/*` to Bypass Cache or videos may not play — [GitHub README](https://github.com/alangrainger/immich-public-proxy); [IPP configuration docs](https://raw.githubusercontent.com/alangrainger/immich-public-proxy/HEAD/docs/configuration.md)
- IPP `allowDownload` / `showMetadata` follow the Immich share's own settings, and Immich strips metadata when "Show metadata" is off — [IPP configuration docs](https://raw.githubusercontent.com/alangrainger/immich-public-proxy/HEAD/docs/configuration.md)
- The IPP author argues any existing or future Immich vulnerability could compromise your instance if `/api` and `/auth/login` are public, so keep Immich itself private — [scribe.disroot.org post on IPP](https://scribe.disroot.org/post/1283362)
- Tailscale Funnel is available on all plans including free (still labelled beta). It can listen only on ports 443, 8443 and 10000, works only with the tailnet's `*.ts.net` DNS name over TLS, and "traffic sent over a Funnel is subject to non-configurable bandwidth limits" (no figure published) — [Tailscale Funnel docs](https://tailscale.com/docs/features/tailscale-funnel); [funnel CLI](https://tailscale.com/docs/reference/tailscale-cli/funnel); [SSD Nodes: Funnel limits](https://www.ssdnodes.com/learn/tailscale-funnel-limits-and-ports)
- Worked example of exposing Immich via Funnel with a Caddy filter in front, with a warning that anyone with a share link can see the media, so use passwords — [immich-rpi-nix guide: Expose Immich](https://hicklin.github.io/immich-rpi-nix/optional-extras/2-expose-immich.html)
- Cloudflare Quick Tunnels (trycloudflare.com, no account): a random URL, 200 in-flight request cap (429 beyond), no SSE, no SLA, "for testing and development". Quick tunnels can optionally be protected with email authentication (Oct 2026 changelog) — [Cloudflare: Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/); [Changelog 2026-10-02](https://developers.cloudflare.com/changelog/post/2026-10-02-protected-quick-tunnels/)
- Immich GitHub discussion about setting the external domain only for shared links — [immich discussion #9231](https://github.com/immich-app/immich/discussions/9231)
- Ente Photos free plan: 10 GB "free, forever". Public links that work without an account or app are listed as a free-plan feature after a Dec 2025 change, though an older Ente FAQ still says free users can't create public links (conflicting) — [Ente: Storage and plans](https://help.ente.io/photos/faq/storage-and-plans); [Ente: Account](https://ente.com/help/photos/features/account/); [Privacy Guides: Ente free users can now share album links](https://discuss.privacyguides.net/t/ente-photos-free-users-can-now-share-album-links/34611); [Ente: Public links](https://ente.com/help/photos/features/sharing-and-collaboration/public-links)

### Inferences
- Recommended zero-cost recipe (minimal setup, no domain):
  1. Keep Immich reachable only on the tailnet (`tailscale serve` or just its 100.x IP).
  2. Run IPP in Docker next to Immich, with `IMMICH_URL=http://immich-server:2283`.
  3. Run `tailscale funnel --bg --https=8443 3000` (or 443 if serve isn't using it). This exposes only IPP at `https://<laptop>.<tailnet>.ts.net:8443`.
  4. Set `PUBLIC_BASE_URL` to that URL and set Immich "External domain" to it.
  5. Make every share link password-protected with an expiry, with download off unless it's needed and "show metadata" off (hides GPS location).
  6. Never enable public upload unless it's needed.

  I could not verify the serve-on-one-port / funnel-on-another layout against a single source, but it follows from Funnel being per-port.
- Funnel traffic passes through Tailscale's relays, so speed is limited (unpublished cap) and the laptop must be awake. It is fine for viewing albums, but slow for bulk original downloads.
- Cloudflare named tunnel (free account plus a domain) is more robust than a quick tunnel. Free DuckDNS subdomains can't be added to Cloudflare as zones, so Cloudflare needs a real domain (often cheap, not free). Cloudflare's CDN terms have historically discouraged serving large amounts of non-HTML media/video on the free plan; I could not verify the current terms. Set Bypass Cache for video as IPP notes.
- Oracle VM option: run Caddy plus a free DuckDNS name on the Oracle VM, reverse-proxying over Tailscale to IPP on the laptop. This avoids Funnel's bandwidth limits and uses Oracle's 10 TB egress, but needs more setup plus OS patching. Only expose IPP, never Immich `/api`.
- Lowest-risk option for occasional shares: export the album from Immich and upload it to Google Drive (free 15 GB shared Google quota — not verified here) or Ente free (10 GB, E2E encrypted), then share a link. Nothing at home is exposed.

### Gaps
- No published numbers for Funnel bandwidth limits. Couldn't verify current Cloudflare terms on media, the Google Drive or WeTransfer free limits in late 2026, or DuckDNS's current status. Unclear whether IPP itself enforces Immich's share password (the README doesn't say). Immich share passwords are presumably enforced through the Immich API, but this is unverified.
