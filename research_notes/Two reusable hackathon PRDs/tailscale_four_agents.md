# Four AI coding agents on a Tailscale tailnet: setup and operating model for a 3-student hackathon team (as of 16 Dec 2026)

Method: on 16 Dec 2026 I fetched official docs with WebFetch (tailscale.com/kb and pricing, code.claude.com, learn.chatgpt.com (Codex docs), geminicli.com, antigravity.google, docs.grok.com (the old cursor.com/docs URL now redirects there), agents.md, docs.github.com, guide.mlh.com, anthropic.com/engineering, docs.litellm.ai). I used WebSearch to find pages and for news on the Cursor and Gemini CLI changes. Hackathon rule quotes for KAIROS, Hackverse, Hacksprint, Hackcelerate, HackIndia and Inceptrix come from our 15 Dec notes (`research_notes/Hackathon picks reverified and schedule/cluster*.md`), which cite the official pages. I did not re-fetch those pages today. I re-fetched the MLH guide today.

**Two changes since mid-2025 that any PRD must reflect:** (1) **Cursor is now "Grok Build"** (renamed 30 Nov 2026 after SpaceX bought Cursor; OpenAI models are no longer on its list). (2) **Gemini CLI stopped serving Google AI Pro/Ultra and free Code Assist users on 18 Jun 2026.** Antigravity CLI (`agy`) replaced it. Sources are under Q2.

---

## Q1. Tailscale today: plan limits, tags, ACLs vs grants, MagicDNS, Serve/Funnel, SSH, Taildrop, DERP, netcheck, AI features; exact commands and a sample policy file

### Takeaway
The free Personal plan easily fits 3 users, 3 laptops, 4 agent nodes and 1 services node. Watch three limits: **5 hosts for Tailscale SSH**, **3 ACL groups**, and **1,000 ephemeral-node minutes a month**, so do not make long-running agent containers ephemeral. Write the policy as **grants**: Tailscale recommends them over legacy `acls`, and the two can coexist. Funnel works on all plans but is beta, works only on ports 443/8443/10000 over TLS, gives the public **no authentication**, and needs MagicDNS, HTTPS certs and a `funnel` node attribute. Tailscale's one AI-specific product is **Aperture**, an AI gateway in alpha/beta with unpublished pricing.

### Cited Findings

**Plan limits (Personal, $0)**
- Personal plan: up to **6 users**, **unlimited user devices**, **50 tagged resources** included (then $1/month each), **1,000 ephemeral-resource minutes per month**, **3 ACL groups**, **basic Tailscale SSH on up to 5 hosts**. Non-default SSH check periods need Premium/Enterprise. — [Tailscale pricing](https://tailscale.com/pricing)
- "Only suitable for non-commercial use of Tailscale." Tailnets on public domains (Gmail, Apple, personal GitHub) are put on Personal automatically. Custom domains start a 14-day Enterprise trial. Standard is $8/user/month and Premium $18/user/month. — [Tailscale pricing](https://tailscale.com/pricing)
- Funnel "is available for all plans" (beta). — [Funnel KB](https://tailscale.com/kb/1223/funnel)

**Tags**
- Tags are defined only through `tagOwners`; "There's no 'tag' section of the tailnet policy file." Example: `"tagOwners": {"tag:server": ["dave@example.com"]}`. — [Tags KB](https://tailscale.com/kb/1068/tags)
- Apply with `sudo tailscale login --advertise-tags=tag:server`, or with an auth key: `sudo tailscale up --auth-key=<key-1> --advertise-tags=tag:prod-2`. Use commas for several tags. — [Tags KB](https://tailscale.com/kb/1068/tags)
- "Applying a tag to a device removes any user-based authentication." "Devices can have tags or a user account, not both." Key expiry is disabled by default on first tagging. Tag-identified devices can SSH only to other tagged devices. — [Tags KB](https://tailscale.com/kb/1068/tags)
- Tag names start with a letter and use only ASCII letters, digits and dashes. `"tag:monitoring": []` is shorthand for `autogroup:admin`. — [Policy syntax](https://tailscale.com/kb/1337/policy-syntax)

**ACLs vs grants**
- A grant has `src` and `dst`, plus at least one of `ip` (network layer, e.g. `"ip": ["tcp:443", "udp:53"]`) or `app` (application capabilities). Optional `srcPosture` and `via`. — [Grants KB](https://tailscale.com/kb/1324/grants)
- "Grants and legacy ACLs can coexist in the same tailnet policy file." "The recommended best practice is to favor grants for most use cases." "Grants can do everything ACLs can." The page calls ACLs "legacy" but gives no removal date. — [Grants KB](https://tailscale.com/kb/1324/grants)
- The policy file is HuJSON, so comments and trailing commas are allowed. Sections include `groups` (members are emails; no nested groups), `tagOwners`, `ssh` (`action` is `accept` or `check`; `checkPeriod` defaults to 12h), `nodeAttrs` (the Funnel example targets `autogroup:member` with `attr: ["funnel"]`), `tests` (`src`, `proto`, `accept`/`deny` as `host:port`; tags are allowed as hosts, e.g. `tag:production:0`) and `sshTests`. `autogroup:self` works only as a `dst` and not for tags. — [Policy syntax](https://tailscale.com/kb/1337/policy-syntax)

**MagicDNS**
- Every device gets an FQDN `<machine>.<tailnet>.ts.net` (example `monitoring.yak-bebop.ts.net`), and the short name works through search domains. It is on by default for tailnets created on or after 20 Oct 2022. Renaming a machine updates its DNS entry. `tailscale set --accept-dns=false` stops MagicDNS on that device. — [MagicDNS KB](https://tailscale.com/kb/1081/magicdns)

**Serve (tailnet-only)**
- `tailscale serve [flags] <target>`. Flags: `--bg` (runs in the background and survives reboot and down/up), `--https=<port>` (the default), `--http=<port>`, `--tcp=<port>`, `--tls-terminated-tcp=<port>`, `--set-path=<path>`, `--yes`, `--service=<svc:name>`. Subcommands `status [--json]`, `reset`, `off`, `get-config`, `set-config`. Verbatim examples: `tailscale serve localhost:3000`, `tailscale serve --http=80 localhost:3000`, `tailscale serve --tcp=<port> tcp://localhost:<local-port> [off]`, `tailscale serve status --json`, `tailscale serve reset`. — [Serve CLI reference](https://tailscale.com/kb/1242/tailscale-serve)
- Serve adds `Tailscale-User-Login`, `Tailscale-User-Name` and `Tailscale-User-Profile-Pic` headers and strips spoofed copies. These headers **are not filled in for tagged devices or for Funnel traffic**. The backend should listen only on localhost. Access-control rules apply to Serve. A port cannot run Serve and Funnel at the same time; the most recent command wins. — [Serve KB](https://tailscale.com/kb/1312/serve)
- Since v1.92, `--accept-app-caps` forwards matching grant app capabilities as JSON in a `Tailscale-App-Capabilities` header. — [Serve KB](https://tailscale.com/kb/1312/serve)

**Funnel (public internet)**
- `tailscale funnel 3000` shares local port 3000 publicly at your `ts.net` name. Public ports are limited to **443, 8443 and 10000**. Requirements: Tailscale ≥ v1.38.3, MagicDNS on, HTTPS certificates on, and a `funnel` node attribute (the CLI adds it; by default for `autogroup:member`). Traffic goes over TLS through Funnel relays, which cannot decrypt it. Bandwidth limits apply and cannot be configured. — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- "Tailscale Funnel is currently in beta." Public DNS for a new Funnel URL can take **up to 10 minutes**. Requesting new certificates repeatedly can hit Let's Encrypt limits and **block retries for up to 34 hours**. — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- **On macOS, Funnel needs an open source variant of the Tailscale app. App Store or standalone system-extension installs cannot share ports.** — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- The Funnel page does not describe any authentication for public visitors. — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- `tailscale funnel <target>` plus `status` and `reset` subcommands; serving files or sockets needs root, forwarding a port does not. — [CLI reference](https://tailscale.com/kb/1080/cli)

**Tailscale SSH**
- Enable it on a host with `tailscale set --ssh`. Warning: this makes existing SSH connections to the host's Tailscale IP hang. The server side runs only on Linux and on macOS with the open source CLI; you can connect from any platform. Check mode is optional and off by default. — [Tailscale SSH KB](https://tailscale.com/kb/1193/tailscale-ssh)
- Connect with `tailscale ssh user@host`, using a MagicDNS name or Tailscale IP. — [CLI reference](https://tailscale.com/kb/1080/cli)

**Taildrop, status, ping, netcheck**
- Taildrop: `tailscale file cp <files...> <target>:` and `tailscale file get <target-directory>` (flags `--conflict=skip|overwrite|rename`, `--wait`, `--loop`). — [CLI reference](https://tailscale.com/kb/1080/cli)
- `tailscale status` marks each peer `active` with `direct`, `relay` or `peer-relay`. `tailscale ping <host>` has `--until-direct` on by default. — [CLI reference](https://tailscale.com/kb/1080/cli)
- `tailscale netcheck` reports **UDP** ("If false, point-to-point connections are unlikely and Tailscale relies on DERP"), DERP latency per region and the nearest DERP. Flags include `--every`, `--format`, `--verbose`. — [CLI reference](https://tailscale.com/kb/1080/cli)

**DERP on venue Wi-Fi**
- Tailscale needs outbound UDP 41641 (direct WireGuard), UDP 3478 (STUN) and TCP 443 (coordination plus DERP). With UDP blocked, Tailscale falls back to DERP over HTTPS on TCP 443: "You'll still be able to send and receive traffic", but more slowly. `tailscale status` then shows "relay". Blocking TCP 80 can delay connections and breaks captive-portal detection. — [Firewall ports KB](https://tailscale.com/kb/1082/firewall-ports)
- DERP is a last resort. Tailscale tries **peer relays** (devices in your own tailnet, which you must set up) before DERP; they have lower latency. The only India region the DERP page lists is **Mumbai**. — [DERP KB](https://tailscale.com/kb/1232/derp-servers)

**Auth keys and containers**
- Auth keys are one-off or reusable, optionally ephemeral (removed when the device goes offline), pre-approved and tagged. They last 1–90 days (default 90). Usage: `sudo tailscale up --auth-key=tskey-...`. A device that logs in with a tagged key "assumes the identity of the auth key's tags". — [Auth keys KB](https://tailscale.com/kb/1085/auth-keys)
- Docker image variables: `TS_AUTHKEY`, `TS_HOSTNAME`, `TS_STATE_DIR` ("must persist… or your container will appear as a new node each time"), `TS_SERVE_CONFIG` (a JSON file that configures Serve/Funnel), `TS_EXTRA_ARGS` (extra `tailscale up` flags), `TS_USERSPACE` (on by default), `TS_ACCEPT_DNS` (off by default). OAuth client secrets register **ephemeral** nodes by default; append `?ephemeral=false` to avoid that. — [Docker parameters](https://tailscale.com/docs/features/containers/docker/docker-params)

**AI or agent features (checked, not assumed)**
- **Aperture by Tailscale** is an AI gateway. It logs each AI request against the caller's tailnet identity and tracks tokens and cost. It supports Claude Code, Codex, Gemini CLI, Roo Code, Cline and any agent with a configurable base URL. It needs one API key per provider, not one per user. It can extract MCP and local tool calls, and can block tool calls before they run. It is in **alpha/beta** with self-serve signup open, **pricing is unpublished** ("contact sales"), and it can run without Tailscale. — [Aperture](https://tailscale.com/aperture); [pricing page](https://tailscale.com/pricing)
- The pricing page also lists "Secure Access to AI" and "Secure AI Agent Connectivity" as solution pages. No other AI gateway product is named. — [Tailscale pricing](https://tailscale.com/pricing)

### Inferences

#### Recommended topology (two options)
- **Option A, simplest for a 24h event:** agents run on the three human laptops, which stay user-owned and untagged. One extra node `svc` (tag:svc), either a Linux cloud VM or the best-battery Linux laptop, runs Postgres, Redis, object storage, the team MCP server, the LLM gateway and the Funnel demo. H1's laptop runs two agents (A and D) in separate worktrees. Policy enforcement is coarse here, because agent traffic carries the human's identity.
- **Option B, least privilege and better for a "Best use of Tailscale" pitch:** each agent runs in its own dev container with a Tailscale sidecar, giving four nodes `agent-api`, `agent-web`, `agent-ml` and `agent-qa` (tag:agent) plus `svc` (tag:svc). The admin console then shows exactly "4 agent nodes + 1 shared services node". That uses 5 tagged resources out of 50.
- **Ephemeral trap:** 4 ephemeral containers × 24h = 5,760 node-minutes, far over the 1,000 ephemeral minutes per month on Personal ([pricing](https://tailscale.com/pricing)). Use **reusable, tagged, non-ephemeral** keys for agent containers (append `?ephemeral=false` when using an OAuth secret) and delete the nodes after the event.
- **SSH host limit:** basic Tailscale SSH covers 5 hosts ([pricing](https://tailscale.com/pricing)), and Option B already uses exactly 5 (4 agents + svc). Do not also run `tailscale set --ssh` on the laptops.
- **Mac caveat:** the Funnel host should be the Linux `svc` node, because the App Store macOS app cannot Funnel ports ([Funnel KB](https://tailscale.com/kb/1223/funnel)). Linux is also the safe choice for the SSH server side ([SSH KB](https://tailscale.com/kb/1193/tailscale-ssh)).
- **Keep services off the venue LAN:** bind Postgres and the others to `127.0.0.1` and publish them to the tailnet with `tailscale serve --tcp`. Venue Wi-Fi neighbours then cannot reach them, and grants limit which tailnet nodes can. This follows Serve's own "listen on localhost" advice ([Serve KB](https://tailscale.com/kb/1312/serve)).
- **Avoid the Serve/Funnel port clash:** a port is either Serve or Funnel ([Serve KB](https://tailscale.com/kb/1312/serve)). Put the public demo on Funnel port 443. Put internal HTTPS services on non-Funnel ports (e.g. MCP on 9443, gateway on 4443), so that an accidental `funnel` can never make them public. (I assume `--https` accepts arbitrary ports; the reference shows `--https=<port>` without a list.)

#### Paste-ready commands (each form appears in the Tailscale docs cited above)
```bash
# --- once per tailnet (admin console): enable MagicDNS (default on), enable HTTPS certificates,
#     paste the policy file below, create a REUSABLE + PRE-APPROVED + TAGGED auth key (tag:agent / tag:svc)

# --- every node, on arrival at the venue
tailscale netcheck                 # UDP: true/false, nearest DERP (expect Mumbai for India)
tailscale status                   # each peer: direct / relay / peer-relay
tailscale ping svc                 # keeps trying until a direct path (--until-direct defaults to true)

# --- svc node (Linux)
sudo tailscale up --auth-key=tskey-XXXX --advertise-tags=tag:svc
sudo tailscale set --hostname=svc
sudo tailscale set --ssh           # warning: hangs existing SSH sessions to the Tailscale IP
# services bound to 127.0.0.1, published to the tailnet only:
tailscale serve --bg --tcp=5432 tcp://localhost:5432      # Postgres
tailscale serve --bg --tcp=6379 tcp://localhost:6379      # Redis
tailscale serve --bg --tcp=9000 tcp://localhost:9000      # MinIO / S3 API
tailscale serve --bg --https=9443 http://localhost:8080   # team MCP server (streamable HTTP at /mcp)
tailscale serve --bg --https=4443 http://localhost:4000   # LLM gateway (LiteLLM default port 4000)
tailscale serve status
# public demo for judges (beta; app must have its own login; set up in hour 1 because DNS can take 10 min):
tailscale funnel 3000              # run in tmux; check `tailscale funnel --help` for --bg on your version
tailscale funnel status
tailscale funnel reset             # turn the public URL off after judging

# --- agent nodes (Option B containers) or laptops (Option A: skip --advertise-tags and --ssh)
sudo tailscale up --auth-key=tskey-YYYY --advertise-tags=tag:agent
sudo tailscale set --hostname=agent-api   # agent-web, agent-ml, agent-qa
sudo tailscale set --ssh                  # Option B only (counts toward the 5-host SSH limit)

# --- humans
tailscale ssh ubuntu@svc
tailscale file cp ./data/sample.parquet svc:     # Taildrop; on svc: tailscale file get ~/inbox
```
- Docker sidecar for Option B or for svc: set `TS_AUTHKEY`, `TS_HOSTNAME=agent-api`, `TS_STATE_DIR=/var/lib/tailscale` on a persistent volume, and `TS_EXTRA_ARGS=--advertise-tags=tag:agent`. Optionally set `TS_SERVE_CONFIG=/config/serve.json`. Variables are from the [Docker parameters](https://tailscale.com/docs/features/containers/docker/docker-params) page. I did not open the full compose example; the search summary describes the usual `network_mode: service:tailscale` sidecar pattern ([search result: Tailscale compose KB](https://tailscale.com/kb/1453/services)).

#### Paste-ready policy file (HuJSON, grants syntax; 3 humans, 4 agent nodes, 1 services node)
```hujson
{
  // 1 of the 3 ACL groups allowed on Personal
  "groups": {
    "group:team": ["student1@gmail.com", "student2@gmail.com", "student3@gmail.com"],
  },
  "tagOwners": {
    "tag:agent": ["group:team"],   // agent-api, agent-web, agent-ml, agent-qa
    "tag:svc":   ["group:team"],   // svc: Postgres, Redis, MinIO, MCP, LLM gateway, demo
  },
  "grants": [
    // humans reach everything in the tailnet (their laptops, agents, svc)
    {"src": ["group:team"], "dst": ["*"], "ip": ["*"]},
    // agents reach only the shared services, only on these ports
    {"src": ["tag:agent"], "dst": ["tag:svc"],
     "ip": ["tcp:5432", "tcp:6379", "tcp:9000", "tcp:9443", "tcp:4443", "tcp:443"]},
    // agents reach each other's dev servers only (QA agent hits API 8000 and web 3000/5173)
    {"src": ["tag:agent"], "dst": ["tag:agent"], "ip": ["tcp:3000", "tcp:5173", "tcp:8000"]},
    // nothing is granted from svc to agents or humans
  ],
  "ssh": [
    {"action": "accept", "src": ["group:team"], "dst": ["tag:agent", "tag:svc"],
     "users": ["autogroup:nonroot", "root"]},
  ],
  "nodeAttrs": [
    // Funnel only on svc; the CLI default would grant it to autogroup:member (all humans)
    {"target": ["tag:svc"], "attr": ["funnel"]},
  ],
  "tests": [
    {"src": "tag:agent", "proto": "tcp",
     "accept": ["tag:svc:5432", "tag:svc:9443", "tag:agent:8000"],
     "deny":   ["tag:svc:9001", "tag:svc:22"]},   // 9001 = MinIO console stays human-only
    {"src": "student1@gmail.com", "proto": "tcp", "accept": ["tag:svc:9001", "tag:agent:3000"]},
  ],
  "sshTests": [
    {"src": "student1@gmail.com", "dst": ["tag:svc"], "accept": ["ubuntu"]},
  ],
}
```
- Caveats: (1) a `nodeAttrs` funnel target of `tag:svc` is my adaptation; the docs only show `autogroup:member`. If the admin console rejects it, use `autogroup:member` and simply run Funnel only on svc. (2) The `tests` entry that denies `tag:svc:22` assumes Tailscale SSH access is governed by the `ssh` block, not by a port-22 grant. Delete that entry if the editor's test runner disagrees. (3) My understanding is that anything not granted is denied; the `tests` block exists to prove that in the editor before kickoff.
- In Option A (agents on laptops), drop the `tag:agent` rows. The laptops are `group:team` user devices, so the human→`*` grant covers them.

#### AI-related Tailscale features: what to use
- Aperture would neatly give per-agent logs and cost tracking, but it is alpha/beta with no public price, so do not plan on it. Treat it as a "nice if approved" item and use LiteLLM on svc as the default gateway (see Q3).

### Gaps
- I did not open the **Taildrop KB**. I could not confirm whether Taildrop works between *different users'* devices or to tagged nodes. Historically it was limited to the sender's own devices, so test it before relying on it; fall back to `scp` over Tailscale SSH or MinIO.
- I did not open the full **grants syntax reference**. The `"ip": ["tcp:443"]` format comes from a fragment on the grants overview.
- I did not open the full flag list for **`tailscale funnel`** (`--bg`, `--https=8443`). Only `tailscale funnel 3000`, `status` and `reset` are verified.
- **Tailscale Services (`svc:`)** on the Personal plan: not checked.
- **Peer relay** setup steps: not opened.
- The Linux install command (`curl -fsSL https://tailscale.com/install.sh | sh`) is from memory; I did not open tailscale.com/download this pass.
- The invite flow for adding the other two students to one Personal tailnet was not opened. The 6-user limit implies multi-user tailnets are supported.
- Whether a student hackathon with cash prizes counts as "non-commercial use" is a judgement call. The pricing page gives no hackathon-specific guidance.
- The "Best Use of Tailscale" prize at DeltaHacks 12 comes from the team's skill reference file and was not re-verified today.

---

## Q2. Agent orchestration: running Claude Code, Codex CLI, Cursor (now Grok Build) and Gemini CLI (now Antigravity CLI) in parallel

### Takeaway
Give each agent **its own git worktree on its own branch**, commit **one AGENTS.md** as the shared rulebook (Codex, Cursor/Grok Build, Gemini/Antigravity and Claude Code all read it now), commit **interface contracts before any agent starts**, and use a **file-claim task list** (lock files or Issues). Merge on a fixed cadence behind a fast CI gate. Anthropic's 16-agent compiler experiment found the test harness is the real coordinator, and that parallelism only pays off when tasks are truly separable. The tool landscape changed in 2026: plan for Claude Code, Codex CLI, Grok Build (ex-Cursor; no OpenAI models) and Antigravity CLI (Gemini CLI's consumer access ended 18 Jun 2026).

### Cited Findings

**Tool landscape changes (Dec 2026)**
- Cursor was renamed **Grok Build** (post dated 30 Nov 2026). SpaceX completed its $60bn acquisition of Cursor on 14 Aug 2026. "The core app experience is unchanged: the IDE, your agent sessions, and third-party models all work as they did before." The Agents Window was rewritten to run "dozens or hundreds of agents". @Cursor mentions in Slack, GitHub, Linear and Jira became @Build from 7 Dec. **"OpenAI's models are not on SpaceXSI's list."** The terminal tool imports Claude Code and Codex settings (`/import-claude`, `/resume-codex`). — [The Next Web, 1 Dec 2026](https://thenextweb.com/news/grok-build-cursor-rename-spacexsi-agents-window)
- `cursor.com/docs/configuration/worktrees` now 308-redirects to `docs.grok.com/build/agents-window/configuration/worktrees`, which still uses `.cursor/worktrees.json` and `cursor.worktreeMaxCount`. Details: a default cap of **25 worktrees per machine**; `/worktree`, `/best-of-n`, `/apply-worktree` and `/delete-worktree` commands; setup keys `setup-worktree-unix`, `setup-worktree-windows` and `setup-worktree`. **"Cleanup does not read git status,"** so uncommitted or unpushed work can be deleted once a worktree falls outside the cap. — [Grok Build worktrees docs](https://docs.grok.com/build/agents-window/configuration/worktrees)
- Google announced Antigravity CLI as Gemini CLI's successor on 19 May 2026. "On June 18, 2026, Gemini CLI and Gemini Code Assist IDE extensions will stop serving requests for Google AI Pro and Ultra," and also for free Code Assist users. "Gemini CLI will remain accessible via paid Gemini and Gemini Enterprise Agent Platform API keys." Agent Skills, Hooks, Subagents and Extensions carry over (Extensions become "Antigravity plugins"). — [Google Developers Blog](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/); shutdown scope also in [Virtualization Review](https://virtualizationreview.com/articles/2026/05/19/google-moves-gemini-cli-into-antigravity-cli-as-agent-platform-expands.aspx)
- The geminicli.com MCP page itself says Gemini CLI "was replaced by Antigravity CLI on June 18th, 2026." — [Gemini CLI MCP docs](https://geminicli.com/docs/tools/mcp-server/)

**Worktrees and parallel sessions**
- Claude Code: `claude --worktree feature-auth` (or `-w`) creates `.claude/worktrees/<name>/` on a new branch `worktree-<name>`. Running it again with another name gives a second isolated session. Add `.claude/worktrees/` to `.gitignore`. A `.worktreeinclude` file (gitignore syntax) copies gitignored files such as `.env` into each new worktree. On exit, **gitignored files like `.env` don't count as work, "so you can lose them at exit."** New worktrees branch from the remote default branch (`worktree.baseRef: "fresh"`) unless set to `"head"`. Manual alternative: `git worktree add ../project-feature-a -b feature-a`. — [Claude Code worktrees](https://code.claude.com/docs/en/worktrees)
- Claude Code isolation blocks edits and commands that target the main checkout from a worktree session. Worktrees share the repo's `.git` directory. — [Claude Code worktrees](https://code.claude.com/docs/en/worktrees)
- Claude Code's parallel modes: subagents; **agent view** (`claude agents`, research preview); **agent teams** ("Experimental and disabled by default"; lead plus shared task list; "Agent teams don't isolate teammates in worktrees, so partition the work so each teammate owns a different set of files"); dynamic workflows; and Projects. **Cross-session messaging** lets sessions on this machine, another machine or the cloud pass findings. "Running several sessions or subagents at once multiplies token usage." — [Run agents in parallel](https://code.claude.com/docs/en/agents)
- Agent teams are enabled with `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` and use "approximately 7x more tokens than standard sessions when teammates run in plan mode." — [Claude Code costs](https://code.claude.com/docs/en/costs)

**Shared instruction files**
- AGENTS.md is "a README for agents", now "stewarded by the Agentic AI Foundation under the Linux Foundation". Listed adopters include Codex, Jules, Cursor, Gemini CLI, GitHub Copilot's coding agent, Devin, Windsurf, Zed, Warp, Aider and others. Recommended sections: project overview, build and test commands, code style, testing instructions, security considerations, plus PR/commit guidelines. In monorepos, "Agents automatically read the nearest file in the directory tree, so the closest one takes precedence." — [agents.md](https://agents.md/)
- Claude Code (v2.1.277+) reads `AGENTS.md` **only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` exists** in the working directory or above. If a CLAUDE.md exists, it reads only that, unless the CLAUDE.md imports `@AGENTS.md` or the "Project instructions" setting is `claude-md-and-agents-md`. **A personal `CLAUDE.local.md` silently stops Claude from reading AGENTS.md.** `AGENTS.local.md`, `AGENTS.override.md` and `.agents/` are not read. — [Claude Code memory docs](https://code.claude.com/docs/en/memory)
- Codex discovery order in each directory: `AGENTS.override.md`, then `AGENTS.md`, then fallbacks listed in `project_doc_fallback_filenames`, at most one file per directory, walking from the git root down to the current directory. The combined size is capped by `project_doc_max_bytes` (32 KiB default). — [Codex AGENTS.md guide (search result)](https://developers.openai.com/codex/guides/agents-md)
- Gemini CLI can load AGENTS.md through `"context": {"fileName": "AGENTS.md"}` (or a list) in `.gemini/settings.json`. Older versions used a top-level `contextFileName`. — [Gemini CLI GEMINI.md docs (search summary)](https://geminicli.com/docs/cli/gemini-md/)
- For Antigravity CLI, a search summary of Flutter's docs says it still reads legacy GEMINI.md but recommends renaming it to AGENTS.md. I did not open this page. — [Flutter: Antigravity CLI (search result)](https://docs.flutter.dev/ai/antigravity-cli)

**Engineering write-up: 16 parallel Claudes (Anthropic, 5 Feb 2026)**
- Setup: each agent ran in its own Docker container with a shared bare repo mounted at `/upstream`; agents cloned, worked and pushed back. Tasks were claimed by writing a lock file in `current_tasks/`. "If two agents try to claim the same task, git's synchronization forces the second agent to pick a different one." "Merge conflicts are frequent, but Claude is smart enough to figure that out." There was no central orchestrator. Agents kept READMEs, progress files and a log of failed approaches. Specialised agents handled dedup, performance, code quality and docs. — [Carlini, "Building a C compiler with a team of parallel Claudes"](https://www.anthropic.com/engineering/building-c-compiler)
- Lessons: "the task verifier is nearly perfect, otherwise Claude will solve the wrong problem". CI was added to stop regressions. Test output should be brief and greppable, with details in log files. A `--fast` mode samples 1–10% of tests to counter "time blindness". "Having 16 agents running didn't help because each was stuck solving the same task." Scale: about 2,000 sessions, about $20,000 in API cost, two weeks. — [Anthropic engineering](https://www.anthropic.com/engineering/building-c-compiler)

**Commit attribution defaults**
- Claude Code adds `Co-Authored-By: <model name> <noreply@anthropic.com>` to commits by default. `attribution.commit` and `attribution.pr` set custom text, or `""` to remove it. `includeCoAuthoredBy` is deprecated. — [Claude Code settings reference via docs search](https://code.claude.com/docs/en/settings-reference#attribution-commit); [Agent SDK: turn off context](https://code.claude.com/docs/en/agent-sdk/modifying-system-prompts#turn-off-the-context-your-agent-replaces)

### Inferences

#### Which tool plays which agent (Dec 2026)
- **Agent A (backend/API): Claude Code.** **Agent B (frontend): Grok Build (ex-Cursor)**, or Claude Code if no one has a Grok Build plan. **Agent C (data/ML): Codex CLI.** **Agent D (QA/integration/docs): Antigravity CLI** or a second Claude Code session. Spreading agents across four vendors' subscription plans means one vendor's usage window does not stall the whole team. Grok Build no longer serves OpenAI models, so Codex is the way to reach them.
- Do **not** plan on the old free Gemini CLI tier. It stopped serving AI Pro/Ultra and free Code Assist users on 18 Jun 2026 and now works only with paid API keys.

#### Repo and branch workflow
- Create a fresh repo at kickoff (see Q5). `main` is protected: PR only, CI must pass, one human approval. Branches `agent/a-api`, `agent/b-web`, `agent/c-ml` and `agent/d-qa`, each in its own worktree (`claude -w a-api`; `git worktree add ../app-c -b agent/c-ml` for Codex and Antigravity; `/worktree` in Grok Build).
- Folder ownership is the main conflict control: A owns `api/` and `db/migrations/`; B owns `web/`; C owns `ml/` and `data/`; D owns `tests/e2e/`, `.github/workflows/`, `README.md` and `docs/`. **Shared contracts in `contracts/` change only through a human-approved PR.**
- **One AGENTS.md** at the root, plus a short `AGENTS.md` in each owned folder ("you own this folder; do not edit outside it; run `make test-api` before committing"). Do **not** create CLAUDE.md or CLAUDE.local.md, so Claude Code reads AGENTS.md. Alternatively, a one-line CLAUDE.md containing `@AGENTS.md`. In `.gemini/settings.json`, set `"context": {"fileName": "AGENTS.md"}` if anyone still uses Gemini CLI with an API key.
- **Task board:** GitHub Issues with labels `agent:A`…`agent:D` and `blocked`, plus a `TASKS.md` mirror agents can read. Copy the compiler post's trick of claiming a task by committing `current_tasks/<task>.lock`, so two agents cannot take the same task ([Anthropic](https://www.anthropic.com/engineering/building-c-compiler)).
- **Contracts first (hour 0–1):** `contracts/openapi.yaml`, `contracts/schema.sql`, `contracts/events.schema.json`, and `fixtures/` with 20 realistic sample records. Every agent codes against fixtures until integration. D writes a contract test that fails CI if the API drifts from `openapi.yaml`.
- **CI gate (D owns it):** lint, unit tests and the contract test on every PR, with a `--fast` sample mode so the run takes under 3 minutes (the compiler post's time-blindness lesson). Terse output; full logs as artifacts.
- **Merge cadence:** a human-run integration merge every 2h at a 24h event and every 3h at a 48h event, in order **contracts → A → C → B → D**. After each merge, every agent rebases (`git pull --rebase origin main`, or `/apply-worktree` in Grok Build) before taking its next task.
- **Grok Build data-loss risk:** its worktree cleanup ignores git status ([docs](https://docs.grok.com/build/agents-window/configuration/worktrees)), so B must commit and push at least every 30 minutes. In Claude Code, list `.env` in `.worktreeinclude` and copy it out before exiting a worktree ([docs](https://code.claude.com/docs/en/worktrees)).
- Skip Claude's agent teams at a hackathon: they are experimental, use about 7x tokens in plan mode, and don't isolate files. Four human-supervised worktree sessions are more predictable.

#### AGENTS.md skeleton (prose; write it at the event, keep the draft outside the repo before kickoff)
```markdown
# AGENTS.md
## Project
<one paragraph: problem, user, demo path>
## Ownership (do not edit outside your folder)
A api/ db/ · B web/ · C ml/ data/ · D tests/e2e/ .github/ docs/ README.md · contracts/ = humans only
## Commands
make dev | make test-fast | make test | make lint | make contract-test
## Rules
- Code against contracts/ and fixtures/; never change contracts/ yourself, open an issue labelled contract-change.
- Claim a task: create current_tasks/<id>.lock, commit, push; delete it when merged.
- Small commits; run `make test-fast` before every commit; never commit .env or keys.
- Shared services: Postgres svc:5432, Redis svc:6379, S3 http://svc:9000, MCP https://svc.<tailnet>.ts.net:9443/mcp
- Log failed approaches in docs/agent-notes/<agent>.md.
```

### Gaps
- Codex's own parallel and worktree features (the Codex app, `codex exec`, cloud tasks) were not researched. I also could not open Codex AGENTS.md behaviour directly; the findings above come from search snippets of developers.openai.com.
- Grok Build: I did not check pricing, whether it reads AGENTS.md, or the CLI/TUI command name. The worktree page does not mention AGENTS.md.
- Antigravity CLI: AGENTS.md support comes only from a search summary of Flutter docs. Free-tier quotas are unknown.
- Claude Code "agent view" and "cross-session messaging" across machines were not tested over Tailscale.

---

## Q3. Shared services over the tailnet: Postgres/Redis/object store, an MCP server by MagicDNS name, a shared LLM gateway, mock data, secrets

### Takeaway
Run all shared state on the single `svc` node. Bind everything to localhost and publish it to the tailnet with `tailscale serve`. Each agent CLI then adds the team MCP server by its MagicDNS HTTPS URL: Claude Code `claude mcp add --transport http`, Codex `[mcp_servers.x] url=`, Antigravity `agy mcp add --type http`, Gemini CLI `httpUrl`. Cloud-hosted assistants cannot reach the tailnet unless you use Funnel, and Funnel is public with no auth, so a bearer token is mandatory there. Use LiteLLM or Aperture as the gateway for the *product's own* LLM calls. Pointing the coding agents at a gateway with an API key **replaces their subscription limits with per-token billing**.

### Cited Findings

**MCP client configuration (remote streamable HTTP)**
- Claude Code: `claude mcp add --transport http <name> <url>`, plus `--header "Authorization: Bearer your-token"`. Scopes: local (default, `~/.claude.json`), project (`.mcp.json` committed, shared with the team) and user. `.mcp.json` supports `${VAR}` and `${VAR:-default}` in `url` and `headers`. Credential variables such as `ANTHROPIC_API_KEY`, `HTTPS_PROXY` and `NPM_TOKEN` expand to empty in remote URLs and headers, "so a project's `.mcp.json` can't send your credentials". Use your own variable name. Project-scoped servers need per-user approval. SSE is deprecated. — [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)
- Codex: `~/.codex/config.toml` or `.codex/config.toml` with `[mcp_servers.<name>]`, `url = "..."` (required), `bearer_token_env_var = "..."`, `http_headers = {...}` and `env_http_headers`. CLI example: `codex mcp add example --url https://mcp.example.com --oauth-client-id my-client`. "If no credential source resolves, Codex can connect without authentication." — [Codex MCP docs](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) (redirected from developers.openai.com/codex/mcp)
- Antigravity CLI: remote servers "must use the Streamable HTTP transport". The endpoint goes in `serverUrl` (`url` is an alias); `httpUrl`/`sseUrl` are not supported. Global config is `~/.gemini/config/mcp_config.json`; workspace config is `<workspace>/.agents/mcp_config.json`. CLI: `agy mcp add --type http -H "Authorization: Bearer YOUR_API_TOKEN" my-remote-server https://api.example.com/mcp/`, plus `agy mcp list`. — [Antigravity MCP docs](https://antigravity.google/docs/ide-mcp)
- Gemini CLI (paid API key only now): `mcpServers.<name>.httpUrl` for streamable HTTP, `headers`, `trust`. CLI: `gemini mcp add --transport http --header "Authorization: Bearer abc123" secure-http https://api.example.com/mcp/`. — [Gemini CLI MCP docs](https://geminicli.com/docs/tools/mcp-server/)
- Claude Code security note: "Servers that fetch external content can expose you to prompt injection"; use least-privilege credentials, such as a read-only Postgres user. — [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)

**LLM gateway**
- With a gateway credential or `apiKeyHelper` active, "the subscription's usage limits don't apply" and traffic "is billed per token to whoever owns the credential". `ANTHROPIC_BASE_URL` alone, with a claude.ai login still active, keeps subscription billing. Anthropic "doesn't support routing Claude Code to non-Claude models through any gateway." — [Claude Code: other LLM gateways](https://code.claude.com/docs/en/llm-gateway)
- LiteLLM is "one OpenAI-compatible endpoint for 100+ LLM providers". The admin UI is at `http://localhost:4000/ui` (default port 4000). Each user, team or project gets "a virtual key" with its own models, budgets and rate limits, and spend is tracked per key, team, user and tag. — [LiteLLM proxy docs](https://docs.litellm.ai/docs/simple_proxy)
- Anthropic notes LiteLLM "is unaffiliated with Anthropic and has not been audited for security". — [Claude Code costs](https://code.claude.com/docs/en/costs)
- Aperture routes agents through a base URL with tailnet identity and needs one key per provider (alpha/beta, unpublished price). — [Aperture](https://tailscale.com/aperture)

**Secrets**
- Claude Code's team settings example denies `Read(./.env)`, `Read(./.env.*)` and `Read(./secrets/**)`, and asks before `git push`. — [Claude Code settings example via docs search](https://code.claude.com/docs/en/settings-example#a-teams-shared-settings)
- `.worktreeinclude` copies `.env` into worktrees. — [Claude Code worktrees](https://code.claude.com/docs/en/worktrees)
- MLH's default rules require the code link with API keys removed (our 15 Dec notes); the public-repo requirement was re-verified today. — [MLH guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon)
- Tailscale auth keys expire in at most 90 days and can be tagged and pre-approved. — [Auth keys KB](https://tailscale.com/kb/1085/auth-keys)

### Inferences

#### svc node service map (all on 127.0.0.1, published with `tailscale serve`; see the Q1 commands)
| Service | Local port | Tailnet address | Who may reach it (grants) |
|---|---|---|---|
| Postgres 16 (one DB per agent schema plus `app`) | 5432 | `svc:5432` | tag:agent, group:team |
| Redis (queues, cache) | 6379 | `svc:6379` | tag:agent, group:team |
| MinIO S3 API / console | 9000 / 9001 | `http://svc:9000` | API: agents; console: humans only |
| Team MCP server (DB introspection, fixtures, task board) | 8080 | `https://svc.<tailnet>.ts.net:9443/mcp` | tag:agent, group:team |
| LiteLLM gateway (the product's runtime LLM calls) | 4000 | `https://svc.<tailnet>.ts.net:4443` | tag:agent, group:team |
| Mock data service (serves fixtures/ and simulated feeds) | 8090 | via MCP or `svc:8090` | add a port to the grant if needed |
| Public demo (Funnel) | 3000 | `https://svc.<tailnet>.ts.net` | the internet, behind the app's own login |

#### Adding the team MCP server to each agent (same URL; token in an env var named `TEAM_MCP_TOKEN`)
```bash
# Claude Code (project scope -> committed .mcp.json; each teammate approves it once)
claude mcp add --transport http team https://svc.<tailnet>.ts.net:9443/mcp --scope project \
  --header 'Authorization: Bearer ${TEAM_MCP_TOKEN}'
# Codex (~/.codex/config.toml)
#   [mcp_servers.team]
#   url = "https://svc.<tailnet>.ts.net:9443/mcp"
#   bearer_token_env_var = "TEAM_MCP_TOKEN"
# Antigravity CLI
agy mcp add --type http -H "Authorization: Bearer $TEAM_MCP_TOKEN" team https://svc.<tailnet>.ts.net:9443/mcp
# Grok Build (ex-Cursor): add it in its MCP settings (config format not verified in this pass)
```
- Agents running locally reach the server by MagicDNS through the tailnet, with no Funnel needed. Cloud agents (Codex cloud tasks, Claude Code on the web) are not on the tailnet. Either keep them off shared state, or Funnel the MCP server on a Funnel port with a strong bearer token. Funnel has no visitor auth and Serve identity headers are absent for Funnel traffic ([Serve KB](https://tailscale.com/kb/1312/serve)).
- Name the token variable `TEAM_MCP_TOKEN`, not `ANTHROPIC_API_KEY`: Claude Code blanks known credential variables in remote MCP URLs and headers ([docs](https://code.claude.com/docs/en/mcp)).
- **Gateway policy:** keep the coding agents on their own subscriptions, so plan limits apply and nothing is billed per token. Use LiteLLM on svc only for (a) the product's runtime LLM calls, via one virtual key per agent branch with a small budget, and (b) sponsor-provided API credits, such as AWS Bedrock at KAIROS. Routing Claude Code through the gateway with an API key would switch it to per-token billing ([docs](https://code.claude.com/docs/en/llm-gateway)).
- **Secrets:** keep one `.env.example` in the repo and the real `.env` on each laptop only (Taildrop it, or `scp` it over Tailscale SSH). Copy it into worktrees with `.worktreeinclude`. Commit a Claude deny-read rule for `.env`. Give the agents a read-write `agent` Postgres role and give the MCP server a **read-only** role. Revoke the Tailscale auth keys and the LiteLLM master key after the event.
- **Mock data service:** Agent C writes it in hour 1 from the contracts (it counts as code, so it is written at the event). It replays fixtures and simulated feeds, so B and D never wait on real data pipelines.

### Gaps
- I did not open LiteLLM's Docker quickstart, `config.yaml` format or Anthropic-compatible endpoint. The exact `docker run` and `model_list` syntax must come from [the quickstart](https://docs.litellm.ai/docs/proxy/docker_quick_start).
- Grok Build's MCP config file format was not checked.
- I did not check which MCP server implementation to use, such as a Postgres MCP server or a custom FastMCP server.

---

## Q4. A four-agent role split for a web + ML + data project, and how 3 humans supervise

### Takeaway
Use four agents with disjoint folders and one human accountable for each module. H1 is tech lead and merger and supervises A (API) and D (QA/integration/docs). H2 supervises B (frontend). H3 supervises C (data/ML). Humans review every PR diff, run the integration merge on a fixed cadence, and must be able to defend their module at the judging table. KAIROS scores "table-side defense consistency" and "independent problem solving".

### Cited Findings
- Parallel agents need separable work. When all agents hit the same problem, "Having 16 agents running didn't help." Role-specialised agents (code quality, docs, performance) worked well. — [Anthropic engineering](https://www.anthropic.com/engineering/building-c-compiler)
- Agent teams don't isolate files, so "partition the work so each teammate owns a different set of files." — [Claude Code: run agents in parallel](https://code.claude.com/docs/en/agents)
- KAIROS's hidden 100 integrity points cover "commit authenticity, code originality, independent problem solving, architectural rigor, and table-side defense consistency." — our 15 Dec notes citing [KAIROS rules](https://www.kairos2027.in/rules)
- Hacksprint: "participants must understand and be able to explain their implementation." — our 15 Dec notes citing the Hacksprint rules (cluster2 file)
- Claude Code recommends plan mode for complex tasks, course-correcting early, and giving verification targets such as tests or expected output. — [Claude Code costs](https://code.claude.com/docs/en/costs)

### Inferences

| Agent | Tool (suggested) | Owns | First 3 tasks | Done when | Human |
|---|---|---|---|---|---|
| **A: Backend/API** | Claude Code | `api/`, `db/` | 1) scaffold the API from `openapi.yaml`; 2) migrations from `schema.sql`; 3) auth and a seed loader | contract test green; endpoints return fixture-shaped data | **H1** |
| **B: Frontend/mobile** | Grok Build (or Claude Code) | `web/` | 1) app shell and routing; 2) screens for the demo path against mock JSON; 3) switch to the live API | demo path clickable on phone via Funnel | **H2** |
| **C: Data/ML pipeline** | Codex CLI | `ml/`, `data/` | 1) mock data service plus ingestion of the public dataset; 2) baseline model or rules with an eval script; 3) inference endpoint or batch job writing to Postgres | `make eval` prints a metric; the API reads its predictions | **H3** |
| **D: QA/integration/demo/docs** | Antigravity CLI (or second Claude Code) | `tests/e2e/`, `.github/`, `docs/`, `README.md` | 1) CI with lint, unit, contract and `--fast`; 2) Playwright e2e of the demo path; 3) README with the AI-disclosure section, architecture diagram and demo script | CI under 3 min; the e2e passes on `main` after each merge | **H1** (reviews) + all |

- **Supervision loop (every 30–45 minutes for each human):** read the agent's last diff, run `make test-fast`, re-prompt or redirect, and close or claim the next issue. Keep plan mode for anything touching `contracts/`.
- **Merge ritual (H1, every 2h at 24h events and 3h at 48h events):** freeze new tasks for 15 minutes, merge in the order contracts → A → C → B → D, have D's e2e run on `main`, then all agents rebase. A red `main` blocks further merges until fixed.
- **Defensibility:** each human writes a 5-line "how my module works" note in `docs/` (in their own words, not agent text) and rehearses explaining it. This answers KAIROS table-side defense and the Hacksprint and Inceptrix rules.
- **Sleep rotation (48h):** at least one human is always awake to supervise; agents can keep working, but only on low-risk tasks (tests, docs, refactors) while their owner sleeps.

### Gaps
- No source gives an evidence-based ideal ratio of agents to humans for 24–48h events. The 2h/3h cadence is my judgement.

---

## Q5. Hackathon compliance: fresh repo, commit authorship and signatures, AI disclosure, what may be prepared before kickoff

### Takeaway
Create the repo **empty at kickoff**. Make sure every commit is **authored, committed and signed by a human team member** (SSH signing shows GitHub's "Verified"). Disclose AI tools in the README and in the Devpost text, which MLH requires. Before kickoff, prepare only prose (specs, prompts, AGENTS.md draft, demo script), public datasets and infrastructure (the tailnet and policy). Write any project code, mocks or simulators included, after kickoff. Claude Code's default `Co-Authored-By: Claude` trailer is honest but visible. Decide on it deliberately, and ask KAIROS in writing.

### Cited Findings
- **MLH default rules:** "You may use LLM/ChatGPT/AI, but must state how you did so in your Devpost submission." "You must credit any tools used and be clear on what you made and what was generated by having a detailed readme." "If you do not credit your AI usage, you will be disqualified and reported to cheating@mlh.io." "You may not work on your project before the event… you should not be reusing code from previous projects." Frameworks must be listed in the README. Teams are 1–4 people, with a public code link. These are recommended rules that events adapt. — [MLH Organizer Guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon) (re-fetched 16 Dec)
- **KAIROS:** "All finalist repositories are connected to KAIROS GitHub commit tracking. Commit diffs, frequency, and author signatures are checked." It prohibits "pre-written proprietary business logic authored before the event". The online round needs "a working GitHub repository with clear commit history". — our 15 Dec notes citing [KAIROS rules/FAQ](https://www.kairos2027.in/rules)
- **Hackverse:** "You can plan your idea, but all code must be written during the 24 hours. We check commit history." — our 15 Dec notes (cluster3)
- **HackIndia:** "Pre-existing projects or significant pre-written code are not allowed… all code must be written during the hackathon." — our 15 Dec notes citing [hackindia.org/faq](https://hackindia.org/faq)
- **Hackcelerate:** "Participants may research and plan beforehand, but pre-built projects or reused code must be disclosed." **Hacksprint:** AI tools allowed; "Any pre-existing components must be disclosed." **Inceptrix:** "unmodified AI-generated content is not acceptable." **DeveloperWeek:** "Teams should build apps from scratch." — our 15 Dec notes (cluster1–3, cluster5)
- **GitHub signature verification:** commits signed with GPG, SSH or S/MIME show "Verified" when the signature checks out. Unsigned commits show no status. Vigilant mode can mark unsigned commits "Unverified". **"Rebase and Merge" adds commits "without commit signature verification."** Verified status persists even if a key is later revoked. — [GitHub docs](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)
- **Claude Code trailer:** by default it adds `Co-Authored-By: <model> <noreply@anthropic.com>`. Set `"attribution": {"commit": "<text>"}` to customise it, or `""` to hide it. — [Claude Code settings reference (docs search)](https://code.claude.com/docs/en/settings-reference#attribution-commit)

### Inferences

#### Kickoff checklist (minute 0–20)
```bash
# one human (H1) creates the EMPTY repo at kickoff, then:
gh repo create <team>/<event>-<idea> --public --clone   # timestamp of first commit = after kickoff
# each human, on their own laptop (standard git SSH-signing config; GitHub's setup page not opened this pass):
git config --global user.name  "Real Name"
git config --global user.email "verified-github-email@example.com"
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
# add the same public key on GitHub as a *Signing key* (Settings > SSH and GPG keys)
```
- **Who commits:** in Option A, agents run on the human's laptop and inherit that human's git identity and signing key, so every commit is human-authored and signed. In Option B (containers), **agents edit but do not commit**. The supervising human reviews the diff and commits from the host with their own signed identity. Never put a human's signing key inside an agent container.
- **Merging:** use "Create a merge commit" or squash merges, not **"Rebase and merge"**, which strips signature verification ([GitHub](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)). Avoid force-pushing over history: Hackverse and KAIROS inspect it.
- **Co-Authored-By trailer:** two honest options. (1) Keep the default trailer: it is maximally transparent and fits MLH's disclosure rule, but KAIROS's "independent problem solving" points may treat it as negative. (2) Set `attribution.commit` to a neutral line such as `"AI-assisted: see README#ai-disclosure"` and disclose fully in the README. **Do not silently strip AI attribution and claim purely human work.** That would break MLH's rule and risks disqualification wherever disclosure is required. Email KAIROS (sistawscc@gmail.com, from our 15 Dec notes) to ask whether AI coding assistants are allowed and how they want them attributed.
- **README "AI disclosure" section (paste-ready):**
  > **AI tools used.** This project was built during <event> (<start>–<end>) by <names>, using AI coding agents: Claude Code (Anthropic), Codex CLI (OpenAI), Grok Build (SpaceXAI, formerly Cursor), and Antigravity CLI (Google). Humans wrote the problem framing, the interface contracts (`contracts/`) and the architecture, reviewed and merged every pull request, and wrote the pitch deck. Agents generated most implementation code under human review. Each module's owner can explain it: API (H1), frontend (H2), data/ML (H3). Open-source frameworks and datasets are listed below. No code was written before the event start.
- **What may be prepared before kickoff (and kept *outside* the event repo):** the problem research; a prose PRD; interface contracts as prose or tables, not committed code; prompt playbooks for each agent; the AGENTS.md draft text; public datasets already downloaded (credit them); the demo storyboard and deck outline (rewrite the deck for each event, per the plagiarism and "unmodified AI text" rules); and the tailnet, policy file, auth keys and svc VM with stock Postgres/Redis/MinIO images (infrastructure, not project code).
- **What must wait until after kickoff:** any source code, including the API scaffold, mocks, simulators, parsers, data-cleaning scripts, Dockerfiles specific to the app and test code. For the strictest events (Hackverse, HackIndia, DevQuest, HACK 2027, DeveloperWeek, MLH events), even generic compose files should be rewritten live in the first 30 minutes; it takes an agent minutes. For disclosure-based events (Hackcelerate, Hacksprint), list any reused tooling in the README.
- **KAIROS POC conflict (from 15 Dec notes):** the 4 Jan online-round POC repo must not become the finale repo. Rebuild the core in a new repo during the 48h finale.

### Gaps
- I did not re-fetch the KAIROS, Hackverse, HackIndia, Hackcelerate, Hacksprint, Inceptrix and DeveloperWeek rules today; the quotes come from our 15 Dec notes.
- I did not check Devpost's own AI-disclosure field or "Built with" requirements.
- I did not open GitHub's "Tell Git about your signing key" page. The `gpg.format ssh` config lines are standard git, from memory.
- How KAIROS's "author signatures" check works (GPG/SSH verified badge, or just author names) is unknown.

---

## Q6. Failure modes and mitigations

### Takeaway
The biggest risks, in order: (1) the **demo depending on venue Wi-Fi** or on a Funnel URL set up too late; (2) **AI plan limits hitting mid-sprint** when four agents run at once; (3) **lost work** from tool worktree cleanup or a gitignored `.env`; (4) **Funnel exposing an unauthenticated app**. Each has a cheap mitigation, and all of them should be tested the day before.

### Cited Findings
- UDP blocked → DERP over TCP 443: still works but slower. `tailscale status` shows "relay". Blocking TCP 80 delays connections and breaks captive-portal detection. — [Firewall ports KB](https://tailscale.com/kb/1082/firewall-ports)
- The nearest India DERP region is Mumbai. Peer relays beat DERP on latency but must be set up. — [DERP KB](https://tailscale.com/kb/1232/derp-servers)
- `tailscale netcheck` shows whether UDP works and the nearest DERP. — [CLI reference](https://tailscale.com/kb/1080/cli)
- Funnel: no public-visitor auth described; DNS can take up to 10 minutes; Let's Encrypt lockout of up to 34h after repeated cert requests; the macOS App Store app cannot Funnel ports; beta; bandwidth limited. — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- Serve identity headers are not set for Funnel traffic or tagged devices. — [Serve KB](https://tailscale.com/kb/1312/serve)
- Claude plans: "You've hit your session limit" or "weekly limit" messages are seat-based windows "shared across all models", so switching models doesn't help. Hitting a model-specific Opus/Sonnet limit can be worked around with `/model`. Usage credits (`/usage-credits`) let you continue past limits. v2.1.234+ can wait and auto-continue after the reset. — [Claude Code costs](https://code.claude.com/docs/en/costs)
- Claude Code cost benchmark: "around $13 per developer per active day", with "below $30 per active day for 90% of users" across enterprise deployments. Parallel sessions multiply token usage. — [Claude Code costs](https://code.claude.com/docs/en/costs); [Run agents in parallel](https://code.claude.com/docs/en/agents)
- Codex: OpenAI restored a 5-hour usage window for ChatGPT Plus Codex users on 25 Aug 2026, alongside a weekly allowance. Forum users report windows draining fast, for example "3 cloud tasks drained the entire 5-hour window". These reports are anecdotal. — [TechRepublic](https://www.techrepublic.com/article/news-openai-five-hour-codex-limit-chatgpt-plus/); [9to5Mac](https://9to5mac.com/2026/08/25/openai-restores-5-hour-codex-and-work-limits-for-chatgpt-plus-users/); [OpenAI community thread](https://community.openai.com/t/codex-rate-limit-discussion-thread/1409401?page=22)
- Grok Build worktree cleanup "does not read git status". — [Grok Build docs](https://docs.grok.com/build/agents-window/configuration/worktrees)
- Claude Code worktree exit: gitignored `.env` files "don't count, so you can lose them at exit." — [Claude Code worktrees](https://code.claude.com/docs/en/worktrees)
- `tailscale set --ssh` hangs existing SSH sessions to the Tailscale IP. — [SSH KB](https://tailscale.com/kb/1193/tailscale-ssh)
- Gemini CLI stopped serving consumer plans on 18 Jun 2026. — [Google Developers Blog](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)

### Inferences

| Failure | Early signal | Mitigation (decide in advance) |
|---|---|---|
| Venue Wi-Fi blocks UDP or has a captive portal | `tailscale netcheck` says `UDP: false`; `tailscale status` shows `relay` | Accept DERP (Mumbai); it works, just slower. Move the svc node to a cloud VM so agent↔svc traffic is laptop→internet. Carry **two phone hotspots on different carriers**. |
| Venue Wi-Fi drops entirely | agents error out; `tailscale status` shows peers offline | Hotspot. The agents need the internet for their models regardless, so the tailnet adds no new single point of failure. Keep a local Postgres in Docker on one laptop as a cold standby. |
| AI plan limit hit mid-sprint | Claude `/usage` bars; Codex `/status` | Spread agents over four vendors. Stagger heavy tasks, with no two agents doing huge refactors at once. Keep Sonnet-class models for routine tasks. Pre-decide a usage-credit budget (e.g., ₹2,000 per person). Know which teammate's plan is the spare. |
| Cost overrun via gateway or API keys | LiteLLM spend per key | Virtual keys with hard budgets for each branch. Keep coding agents on subscriptions, not API keys ([gateway docs](https://code.claude.com/docs/en/llm-gateway)). |
| Merge hell | conflicts at the integration merge | Folder ownership, contracts-only-by-humans, a 2–3h cadence, rebase after each merge, lock files for tasks. |
| Lost work (Grok Build cleanup, Claude worktree exit) | missing files after cleanup | Commit and push every 30 min. Use `.worktreeinclude` for `.env`. Keep `.env` in a password manager. |
| Funnel URL fails at the demo | DNS not resolving, cert errors | Start Funnel in **hour 1** and test from a phone on cellular. Never re-issue certs repeatedly (34h lockout). Have a recorded backup video. Keep a localhost demo on the presenting laptop. |
| Funnel exposes an unauthenticated app or data | anyone can open the URL | App-level login (a demo account for judges), read-only demo data, no admin routes, `tailscale funnel reset` after judging. Never Funnel Postgres, Redis, MinIO, the MCP server or the gateway. |
| Presenter uses the macOS App Store Tailscale | `funnel` fails on the Mac | Funnel only from the Linux svc node. |
| SSH change kills a session | terminal hangs after `tailscale set --ssh` | Enable SSH on svc and agent nodes the day before, never during the event. |
| Agent drifts off-task | huge diffs, edits outside its folder | Ownership rules in AGENTS.md, a PR check that fails on edits outside the owned path (D writes it), and plan mode for big changes. |
| Recorded demo backup | needed if anything fails live | Record a 2–3 min screen capture at the 75% mark (H18 at 24h, H36 at 48h) and re-record after the final merge. Upload unlisted and download locally too. |

### Gaps
- Exact Claude Pro/Max/Ultra and ChatGPT Plus/Pro message quotas were not found in the sources opened; check `/usage` (Claude Code) and `/status` (Codex) before the event.
- I found no measured DERP latency from Indian venues.

---

## Q7. Hour-by-hour timelines (24h and 48h)

### Takeaway
Front-load the risky parts: contracts and a working Funnel URL in hour 1, an end-to-end vertical slice by about 50% of the time, and feature freeze with a recorded backup demo by about 75%. Integration merges run on a fixed clock: every 2h at 24h events, every 3h at 48h events.

### Cited Findings
- Funnel DNS takes up to 10 minutes, so set it up early. — [Funnel KB](https://tailscale.com/kb/1223/funnel)
- Fast CI sampling and a near-perfect verifier keep parallel agents productive. — [Anthropic engineering](https://www.anthropic.com/engineering/building-c-compiler)
- Example event windows from our 15 Dec notes, not re-fetched today: Hackverse runs 31 Jan 9:00 to 1 Feb 9:00 IST (24h; cluster3 notes); KAIROS finale 22–24 Jan (48h; [KAIROS rules](https://www.kairos2027.in/rules)); DevQuest a 30h build (cluster3 notes); Hack-Nation about 21h ([hack-nation.ai FAQ](https://hack-nation.ai/faq), via cluster5 notes).

### Inferences

#### T-1 day (both formats): infrastructure only, no project code
- Tailnet: MagicDNS and HTTPS on, policy pasted, `tests` passing, auth keys created (reusable, tagged, pre-approved, non-ephemeral). svc VM up with stock Postgres/Redis/MinIO/LiteLLM; `tailscale serve` rules set; a **Funnel "hello" page tested from a phone on cellular**, then `tailscale funnel reset`.
- Every laptop: Tailscale logged in; `tailscale netcheck` run at home; all four agent tools logged in, with plan usage checked (`/usage`, `/status`); git signing configured and tested on a scratch repo; hotspots charged; prose specs, prompt playbooks and the AGENTS.md draft ready in a private doc, **not in a repo**.

#### 24-hour template (H = hours since kickoff)
| Time | Humans | Agents |
|---|---|---|
| H0:00–0:20 | Problem-statement reading; H1 creates the **empty repo**, branch protection and collaborators | idle |
| H0:20–1:15 | Write `contracts/` (openapi, schema, events), `fixtures/`, AGENTS.md, issues | One agent (A) drafts the contracts from the humans' prose; humans edit and approve |
| H1:15–1:30 | Contracts merged; `tailscale netcheck` at the venue; Funnel the svc hello page | D sets up CI; C starts the mock data service |
| H1:30–3:30 | Supervise in 30–45 min loops | Sprint 1: scaffolds (A API, B shell, C ingest + baseline, D CI + e2e skeleton) |
| **H3:30** | **Merge 1** (contracts → A → C → B → D) | rebase |
| H3:30–5:30 | Supervise; H2 checks the UI on a phone via Funnel | Sprint 2: real endpoints, screens on mock data, first model eval |
| **H5:30, H7:30, H9:30** | **Merges 2–4** | rebase after each |
| H10–12 | **Vertical slice end-to-end on `main`** (demo path works on live data) | D: e2e green; README v1 with AI disclosure |
| H12–16 | Sleep rotation: one human always awake (4h shifts) | low-risk tasks only: tests, docs, refactors, model tuning |
| **H11:30, H13:30, H15:30** | Merges by the human on watch | |
| H16–18 | Feature completion; **H18 feature freeze**; **record backup demo video** | bug bash; D runs the full e2e |
| H18–21 | Humans write the deck and Devpost text themselves; rehearse module explanations | polish UI, error states, seed demo data |
| H21–22:30 | Final merge; tag `v1.0`; verify the Funnel URL on cellular; re-record the demo | docs only |
| H22:30–24 | Submission (repo link, video, disclosure); buffer; **code freeze** by the event rule | stopped |

#### 48-hour template (e.g., KAIROS finale)
| Time | Focus |
|---|---|
| H0–1.5 | Empty repo, contracts, AGENTS.md, issues, Funnel hello, netcheck (as at 24h, with more care on architecture, since KAIROS scores "architectural rigor") |
| H1.5–12 | Sprint 1; **merges every 3h** (H4.5, H7.5, H10.5); vertical slice by H12 |
| H12–18 | Night 1: two humans sleep in shifts; agents on tests, docs and data quality; merges at H13.5 and H16.5 |
| H18–30 | Sprint 2: full features, ML improvement, sponsor-service integration (e.g., AWS); merges at H19.5, H22.5, H25.5, H28.5 |
| H30–36 | Hardening: security pass, auth on the Funnel demo, load or edge cases; **H36 feature freeze + backup video** |
| H36–42 | Night 2 / polish: UI, docs, architecture diagram; humans write the deck; module-defense rehearsal |
| H42–46 | Final merge, tag, Funnel check on cellular, final video |
| H46–48 | Submission and buffer; code freeze by the event rule; `tailscale funnel reset` after judging |

### Gaps
- These timelines are my synthesis, not taken from a cited template. Adjust them to each event's real start, judging and freeze times.

---

## Sources I could not open or that did not contain what was needed
- `https://developers.openai.com/codex/mcp` → 308 redirect to learn.chatgpt.com (opened the redirect target).
- `https://cursor.com/docs/configuration/worktrees` → 308 redirect to docs.grok.com (opened the redirect target).
- `https://tailscale.com/kb/1282/docker`: an overview without the variables (used the docker-params page instead). `https://tailscale.com/kb/1278/tailscaled-env` was a different page (the tailscaled daemon).
- `https://docs.litellm.ai/docs/simple_proxy`: no Docker or config details; the quickstart was not opened.
- Not opened: the Taildrop KB, the full grants syntax reference, the funnel CLI flag reference, the peer relays KB, the GitHub "Tell Git about your signing key" page, the Codex AGENTS.md page (search snippets only), the Flutter Antigravity CLI page (search snippet only), Devpost rules on AI disclosure, and today's copies of the event rule pages (KAIROS, Hackverse and others; relied on 15 Dec notes).
