# Optional: a multi-agent setup over Tailscale

Use this only when the team asks for it, and keep it secondary. Judges score the problem and the demo, not the network.

## Facts to rely on (verify at tailscale.com/pricing and the docs)

- **Free Personal plan:** up to 6 users and unlimited personal devices, non-commercial use only. This is enough for 3 people on 3 machines.
- **`tailscale serve <port>`** shares a service inside the tailnet only.
- **`tailscale funnel <port>`** gives a public `https://<machine>.<tailnet>.ts.net` link that judges can open without installing Tailscale. It is in beta and has **no authentication**, so add your own login. Turn on HTTPS and Funnel in the admin console beforehand.
- **Venue Wi-Fi that blocks UDP:** Tailscale falls back to DERP relays over TCP 443. It still works but adds latency. Bring a phone hotspot, and run `tailscale netcheck` on arrival.
- **MCP over a tailnet:** local agents (Claude Code, Cursor, Codex) can reach a teammate's MCP server by its MagicDNS name. Cloud assistants need Funnel to reach it.
- **llama.cpp RPC** can pool teammates' laptops for one model. The RPC has no authentication or encryption, so keep it inside the tailnet. Expect slow throughput over Wi-Fi.
- **Prizes:** Tailscale has sponsored at least one "Best Use of Tailscale" prize (DeltaHacks 12). It required linking two or more devices and restricting a service with an ACL.

## When a 3-agent mesh is a real advantage (pitch it this way)

1. **Privacy and consent:** data stays on its own node. For example, a "clinic" agent with records, a "patient phone" agent that grants consent, and an orchestrator. ACLs show least-privilege access in the demo.
2. **Edge or offline field work:** a sensor, drone or Raspberry Pi node, a laptop running the model, and a coordinator, each on different networks (4G and venue Wi-Fi). This suits flood, agriculture and disaster problem statements.
3. **On-prem or sovereign AI:** pool laptops to run an open Indic model locally for a government or legal use case where data can't leave.
4. **Team dev setup (not part of the pitch):** shared MCP servers, one GPU box, and a Funnel URL for judges.

## When it's a gimmick

- When a single cloud app would do the same thing.
- When the demo depends on venue Wi-Fi with no fallback.
- When the event has no infrastructure or privacy angle in its tracks. Then the mesh earns no points, so leave it out of the pitch.

## Demo checklist

- [ ] All 3 nodes are logged in and tagged; ACLs are written and tested.
- [ ] The hotspot fallback has been tested.
- [ ] The Funnel URL is behind the app's own login.
- [ ] A recorded backup video exists in case the mesh fails live.
- [ ] One slide shows the mesh diagram, with each agent's role and what data never leaves its node.
