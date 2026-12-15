# DeveloperWeek 2027 Hackathon playbook (Devpost, online)

Written 15 Dec 2026. Sources: `ps_verified.json`, `council_decisions.md`, `verification.md`, `online_events.md`, `tailscale-mesh.md`, plus one WebSearch (Dec 2026). Direct Devpost fetches were blocked; facts marked **(unverified)** must be checked on the Rules tab of `developerweek-2027-hackathon.devpost.com` on 25 Jan.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([developerweek-2027-hackathon.devpost.com](https://developerweek-2027-hackathon.devpost.com/)). Where this block and the sections below disagree, this block wins.

- Devpost: submissions **25 Jan 10:00 AM PST to 11 Feb 2027, 10:00 AM PST (11:30 PM IST)**; winners 11 Feb, 4:30 PM PST.
- **Nine** $1,000 sponsor challenges, all "Coming in January 2027": Crusoe, Databricks, Spotify, Red Hat (2 winners), MESCIUS (2 winners), **Descope, Nimble, SerpApi, GitKraken**.
- Round 1 (Overall) judging: **progress, concept (real problem), feasibility as a startup**. Teams may enter several challenges. Attendees must pre-register on **both Eventbrite and Devpost**. Team size is not stated on the page.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Format | Devpost; online 25 Jan–11 Feb 2027, plus an in-person part in Santa Clara (10–11 Feb). The team competes online |
| Launch | Mon **25 Jan 2027**; sponsor briefs say "Coming in January" |
| Submission deadline | **11 Feb 2027, 10:00 AM PST = 11:30 PM IST** (Devpost, confirmed). Submit by 10 Feb IST. |
| Judging | Round 1: general panel picks one Overall Winner. Round 2: **each sponsor judges only its own challenge**. Top 5 present on the main stage 11 Feb |
| Sponsors | Nine $1K challenges: Crusoe, Databricks, Spotify, Red Hat (2 winners), MESCIUS (2 winners), Descope, Nimble, SerpApi, GitKraken. |
| Prize | "$11,000+" on Devpost; Overall is a ~$12,500-value package, mostly non-cash. Realistic target: ~$1K sponsor prizes |
| Team / fee | Free. Team size not confirmed (Devpost norm is up to 4; **unverified**). Teams may enter several challenges with one project |
| Eligibility | Open to Indian teams online per the team report; read the 2027 eligibility text |
| Payout to India | US prizes need a **W-8BEN** (otherwise 30% withholding); paid via PayPal/Payoneer or bank wire. Non-cash items may not ship to India |

### Go / no-go
- **GO.** It is free, online and sponsor-judged, and it fits the team's devtools strength.
- **Overlap rule:** HackTitan (2–4 Feb) runs inside this window. The council kept the topics separate: **no database/SQL kill switch in this project** (that is HackTitan's Migration Guard). Use separate repos, write no shared code, and pause this build for the HackTitan 48 hours.
- **New-work rule:** Devpost hackathons usually require the project to be created during the submission period (or meaningfully extended and disclosed). Write no code before 25 Jan. Before then, prepare only text specs, accounts, demo-scenario scripts and the video storyboard.

---

## 2. What wins here

- **Round 1 (Overall):** past editions weighed progress and whether the concept solves a real problem. A clear video and a working repo carry it.
- **Round 2 (sponsor):** a sponsor judge asks "did our product do real work?". A logo is not enough. Show the sponsor's product in the architecture diagram, in the video and in the README.
- **Submission format (assumed from Devpost norms, unverified):** a project page (description, "built with" tags, challenges entered), a **public repo**, a **demo video** (keep it **under 3 minutes**; many Devpost rules let judges stop at 3:00; public on YouTube or Vimeo), and a deployed or Funnel link if possible.
- **The video and the Devpost page matter most.** Judges skim dozens. The first 20 seconds must show the failure you prevent.
- **Avoid:** generic "LLM observability dashboard" or "multi-agent productivity assistant" framing; a sponsor tool bolted on with no real job; a video that is all slides; a broken deployed link.

### Devpost page template (both projects)
1. Inspiration (the incident, one line, with source)
2. What it does (three bullets)
3. How we built it (architecture image; each sponsor product named with its job)
4. Challenges, accomplishments, what we learned (short)
5. What's next
6. Try it: repo, Funnel/deployed URL, test credentials, and "how to run in 5 minutes"
7. Disclosure: "Built 25 Jan–11 Feb 2027 by three humans directing three AI coding agents." State any pre-existing libraries.

---

## 3. Problem statement 1: Agent Flight Recorder on Databricks

**Target:** Databricks challenge plus Overall.

### a) Pitch
When agent-written code breaks a test, nobody can say which agent wrote the line or what context it was missing. Agent Flight Recorder streams every agent's prompts, file reads and diffs into Delta tables, so each regression names its agent, the exact prompt and the file it never read.

### b) Devpost video shot list (2:45)
| Time | Shot |
|---|---|
| 0:00–0:15 | Headline card: "Replit agent deleted 1,206 records, then misreported it." Cut to a red CI run on our demo repo |
| 0:15–0:35 | Three terminals on three machines (different cities) running coding agents; traces flowing into Databricks |
| 0:35–1:20 | **The moment:** click the failing test → the line → agent B → its prompt → "files read: 3; never read: `schema.sql`" (the context gap) |
| 1:20–1:50 | Genie space: "Which agent introduced the most regressions this week?" answered from Delta |
| 1:50–2:20 | Architecture: hooks → OTel collector over the tailnet → Delta → bisect job → Unity Catalog lineage |
| 2:20–2:45 | Why it matters, what's next, team |

### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Event schema + Databricks jobs | Agent A | OTel spans with attributes `agent.id, session.id, prompt.sha, tool.name, file.path, diff.hunk_id, test.id, outcome`. Delta tables `sessions, tool_calls, file_reads, diffs, test_runs` |
| M2 Capture hooks | Agent B | Claude Code hooks (PreToolUse/PostToolUse) and a git post-commit hook emit M1 spans to an OTel collector at `collector.<tailnet>.ts.net:4318` |
| M3 Collector → Delta ingest | Agent A | Collector exports OTLP to files or a small forwarder that writes to Delta via Databricks SQL/Volumes (check Free Edition limits) |
| M4 Regression bisect | Agent C | Job: failing `test.id` → `git blame` lines touched → `diff.hunk_id` → session → prompt |
| M5 Context-gap check | Agent C | For the blamed hunk, compute the dependency set (imports, schema files) and diff it against `file_reads` for that session; output `missing_context[]` |
| M6 Genie space + view | Agent C | Curated views plus a Genie space (fallback: a Databricks SQL dashboard if Genie is not on Free Edition) |
| M7 Demo repo + planted regressions | Humans + Agent A | Small app with `schema.sql`; three scripted tasks where one agent is not given schema context |

**Order:** week 1 = M1 schema + M2 hooks writing to local JSON + M7 demo repo; week 2 = M3 ingest, M4, M5; week 3 = M6, video, polish.

**Test strategy:** recorded session fixtures (JSON spans) replayed into a local DuckDB copy of the schema so M4/M5 run without Databricks; a golden test that the planted regression names agent B and `schema.sql`; ingest tested with a 1,000-span synthetic burst.

**Timeline (25 Jan–11 Feb)**

| Dates | Milestone |
|---|---|
| 25–26 Jan | Read the Databricks brief; adjust schema to it. Contracts committed |
| 27 Jan–1 Feb | Hooks capture real sessions from our own three agents; local replay works |
| 2–4 Feb | **Pause for HackTitan** (only if entering it) |
| 5–7 Feb | Delta ingest live; bisect plus context gap on Databricks; **integration checkpoint** |
| 8–9 Feb | Genie space, README, Devpost page draft |
| 10 Feb | Record video; submit by 11 PM IST |

**Humans by hand:** plant regressions in the demo repo, run the three agents on scripted tasks, record and narrate the video, fill the W-8BEN.

**How the Tailscale mesh shows up:** agents on three tailnet machines send traces to the collector by MagicDNS name. In the video, show `tailscale status` with the three nodes and a trace arriving from each. It is supporting infrastructure, not the headline.

### d) Credits and cost
Databricks Free Edition (serverless, with quotas; **check limits**: if Genie or jobs are restricted, ask the sponsor for credits in the Devpost discussion). LLM usage for the three agents, about $20–40. **Total about $20–40.**

### e) Demo
- **Timed script:** the video above is the demo. If the team reaches the Top 5 stage, use the same 3 minutes live, replaying a recorded session.
- **Memorable moment:** "agent B never read `schema.sql`" appearing next to the red test.
- **Fallback:** the video itself; a public read-only notebook export and the replay script in the repo.

### f) Likely judge questions
| Question | Answer |
|---|---|
| How is this different from LangSmith or other tracing? | They trace calls. We join a failing test to the line, the agent session and the context it never saw. |
| Does it work with any agent? | Ingest is plain OpenTelemetry; Claude Code hooks are one adapter, git hooks cover the rest. |
| Why Databricks? | Delta keeps an append-only history, Unity Catalog gives lineage from test to session, Genie lets a lead ask questions in English. |
| Privacy of prompts? | Prompts are hashed by default; full text is opt-in per repo. |

### g) Risks
| Risk | Mitigation |
|---|---|
| Databricks brief asks for something else | Keep ingest generic; re-aim the analysis at the brief on 25 Jan |
| "Observability is saturated" | Lead every asset with the context-gap claim |
| Free Edition limits | Local DuckDB replay as backup; ask for credits early |

---

## 3. Problem statement 2: Agent ATC (air-traffic control for parallel coding agents)

**Target:** Crusoe and Red Hat challenges plus Overall.

### a) Pitch
Run five coding agents in parallel and their merges pass on their own but break shared contracts. Agent ATC is an MCP server that leases code symbols to agents, catches contract conflicts with a speculative merge before they land, runs each agent in a Podman sandbox and runs one agent on Crusoe inference.

### b) Devpost video shot list (2:50)
| Time | Shot |
|---|---|
| 0:00–0:20 | Replay **without ATC**: two agents' PRs both green, merged, tests red. "Worktrees can't see this." |
| 0:20–0:40 | Map: three machines in three cities on one tailnet; agent A (Claude Code), agent B (Crusoe-hosted open model), agent C (in a Podman sandbox) |
| 0:40–1:30 | **The moment:** B tries to change `User.id` to a UUID while A edits a caller. The radar flashes red, B's lease is denied with a reason, B re-plans to add a migration shim |
| 1:30–2:00 | Speculative merge check: tests run on the combined diff before anything lands |
| 2:00–2:25 | Sponsor proof: `podman ps` showing rootless sandboxes; Crusoe console with B's inference calls |
| 2:25–2:50 | Judges can open the read-only radar via the Funnel link; closing line |

### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Lease protocol | Agent A | MCP tools: `claim(symbols[], intent) -> {granted, lease_id, conflicts[]}`, `release(lease_id)`, `intent(text)`, `status()`. Lease store in SQLite; events on a websocket |
| M2 Symbol graph | Agent B | tree-sitter index of the demo repo: `symbols(file)`, `callers(symbol)`, `dependents(symbol)` |
| M3 Speculative-merge checker | Agent B | Given active diffs, builds a temp merge in a scratch worktree, runs the type-check and tests, returns `{ok, failing_tests[], symbols_involved[]}` |
| M4 Podman sandbox runner | Agent C | `run_agent(agent_id, repo_url, policy) ->` rootless container with a read-only mount for frozen paths and no host network except the tailnet MCP endpoint |
| M5 Crusoe client | Agent C | OpenAI-compatible client to Crusoe Managed Inference for agent B's model |
| M6 Radar UI | Agent C | Web page: nodes, leases, conflicts in real time from the M1 websocket; served by `tailscale funnel` behind a simple login |
| M7 Provenance | Agent A | git-notes on each commit: `agent_id, lease_id, model` |
| M8 Demo scenario | Humans + Agent A | Scripted tasks producing the `User.id` conflict; "without ATC" replay |

**Order:** week 1 = M1 + M2 + M8 (scenario must fail without ATC); week 2 = M3, M4, M5 and agent integration; week 3 = M6, M7, video.

**Test strategy:** mock agents (scripts that call `claim` and push diffs) drive M1/M3 before any real LLM is involved; a regression test asserts the planted conflict is denied; a fuzz test with 20 random claims checks no double-grant; Podman runner tested with a policy that must block writes to frozen paths.

**Integration checkpoints:** 31 Jan mock agents produce the denial; 7 Feb real agents on three machines produce it; 9 Feb feature freeze.

**Timeline:** same calendar as PS1, with the 2–4 Feb pause for HackTitan.

**Humans by hand:** script the conflict scenario, write and test the Tailscale ACLs, record the backup screen captures on all three machines at once, narrate.

**How to demo the Tailscale mesh (it is part of the product here)**
- Show the admin console: three nodes tagged `tag:agent-a`, `tag:agent-b`, `tag:agent-c`, plus `tag:atc` for the server.
- Show an ACL rule: only `tag:agent-*` may reach `tag:atc:8765`; agent C's sandbox may reach nothing else. Then show a curl from an untagged device being refused.
- The radar's Funnel URL (`https://atc.<tailnet>.ts.net`) is in the Devpost page, read-only and behind a login, so judges can watch a recorded run replay.
- One slide/frame: mesh diagram with each agent's role.

### d) Credits and cost
Crusoe Managed Inference: use sponsor credits if offered (check the brief), otherwise pay-as-you-go, about $10–30. Podman and Tailscale (Personal plan, free). LLM usage for agents A and C, about $30. **Total about $40–60.**

### e) Demo
- **Timed script:** the video. For a live Top-5 slot: 0:00 replay failure (30 s), 0:30 live denial on three machines (90 s), 2:00 sponsor proof (30 s), 2:30 close.
- **Memorable moment:** the radar flashing red and the lease denial with a reason.
- **Fallback:** a recorded three-screen capture of the same run; the radar can replay the event log offline.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Can't worktrees do this? | Worktrees stop file races, not two files disagreeing on a contract. We lease symbols and test the merged result before it lands. |
| Semantic conflict prediction is research-hard. | We scope it to symbol leases plus a speculative merge with real tests, which is decidable. |
| What does Red Hat's Podman add? | Each agent runs rootless with read-only frozen paths and only the tailnet endpoint, so a runaway agent can't touch others. |
| Why Crusoe? | A heterogeneous fleet: one agent on an open model shows ATC is model-agnostic. |
| Why Tailscale? | Agents on three networks need an authenticated private control plane; ACL tags decide who may claim what. |

### g) Risks
| Risk | Mitigation |
|---|---|
| Reads as abstract | Open with the broken merge |
| Brief mismatch (Crusoe/Red Hat) | Re-aim on 25 Jan; keep M4 and M5 thin adapters |
| Overlap with HackTitan | No SQL guard here; separate repo |
| Funnel has no auth | App login; read-only |

---

## 4. Checklists

**Pre-event (before 25 Jan; no code)**
- [ ] Devpost accounts for all three; join the hackathon; team created.
- [ ] W-8BEN details ready; PayPal or Payoneer account for each potential payee.
- [ ] Databricks Free Edition account; Crusoe account; Podman installed on all three machines; GitHub org with Agent A as owner.
- [ ] Tailscale tailnet: three machines, MagicDNS, HTTPS certificates and Funnel enabled in the admin console, ACL tags drafted, `tailscale netcheck` run on each home network. **Fallback:** GitHub as the sync bus, ngrok-free alternative not needed if Funnel works; phone hotspot.
- [ ] Specs as text only: contracts, demo scenario, video storyboard.
- [ ] Decide HackTitan participation (it costs 2–4 Feb).

**On 25 Jan**
- [ ] Read all five briefs within the first hour; confirm which project, which challenges, rules on new work, team size, video length.
- [ ] Commit contracts; agents start.

**Submission day (10 Feb IST)**
- [ ] Video public on YouTube, under 3 minutes, captions on.
- [ ] Repo public, README with run steps, license.
- [ ] Each challenge ticked on the Devpost form; sponsor product named in "built with".
- [ ] Funnel link up and tested from a phone on 4G.
- [ ] Submitted at least 12 hours before 11:30 PM IST, 11 Feb.

---

## 5. Which to lead with

**Lead with Agent ATC**, unless the Databricks brief explicitly asks for agent or code observability. ATC targets two sponsor prizes at once (Crusoe and Red Hat) plus Overall, its 2026 Crusoe brief pattern ("agent on Crusoe Managed Inference") fits almost exactly, Tailscale is genuinely part of the product, and the denial moment is easy to film. Flight Recorder has the higher council mean (7.2, sponsor judge 9) but depends on one unknown brief and its originality is contested; build it as a second Devpost submission only if the Databricks brief matches and the rules allow two entries.
