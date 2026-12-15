# HackTitan playbook (online, 2–4 Feb 2027)

Written 15 Dec 2026. Sources: `ps_verified.json`, `council_decisions.md`, `verification.md`, `online_events.md`, `tailscale-mesh.md`, plus WebSearch (Dec 2026). **No official page or Devpost URL was found.** Every fact comes from aggregators (startupgrantsindia, startupfunds.in, BlockchainHQ) and they conflict. Treat all of it as **unverified**.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([hacktitan.devpost.com](https://hacktitan.devpost.com/), [hacktitan.devpost.com](https://hacktitan.devpost.com/rules)). Where this block and the sections below disagree, this block wins.

- **Devpost page exists: hacktitan.devpost.com**, hosted by "IWU" ("IWU Hackathon"). Online. Submissions run **2 Feb 5:00 PM CST to 4 Feb 1:00 PM CST (5 Feb, 12:30 AM IST)**. Students only, legal age of majority. 311 participants.
- **The page is mostly placeholder:** the description reads "challenge", the judges are listed as "idk", the criteria say "good presentation = more points", and the rules page has empty headings. The prize reads "$10,000", with a "state farm" $5,000 prize for 2 winners.
- Verdict: a real listing but **not a trustworthy organiser or rulebook yet**. Do not plan around it; re-check in January.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Organiser | "IWU" (not identified) |
| Format | Online, **48 hours, 2–4 Feb 2027**. Start and end times not found |
| Platform | Devpost: hacktitan.devpost.com (found 15 Dec; mostly placeholder text). |
| Themes | Tags: **Beginner Friendly, Databases, DevOps**. No tracks or sponsor challenges published |
| Team size | Solo allowed, **up to 8** |
| Fee | None found |
| Prize | $10,000 or ₹9–9.3 lakh (probably the same pool at different exchange rates). No split published |
| Judging | Unknown. Assume Devpost defaults: technological implementation, design, potential impact, quality of the idea, equal weight |
| Eligibility | Conflicting: "developers worldwide" vs "startups registered in India" vs "individuals, not companies" |
| Payout to India | Unknown. If paid in USD from a US entity, a W-8BEN applies; if INR, none |

### Go / no-go
- **Legitimacy first.** Do not invest effort until a real organiser and a Devpost (or equivalent) page with rules exist. Check in late January. If nothing by 30 Jan: **NO-GO**.
- **Overlap with DeveloperWeek (25 Jan–11 Feb):** HackTitan sits inside it. Rules for both: separate repos, no shared code, separate topics (DeveloperWeek has no SQL guard; HackTitan has no agent leasing). Pause DeveloperWeek work for these 48 hours.
- **Pre-existing code:** unknown. Devpost events usually require new work in the window. Write all code inside 2–4 Feb; disclose any open-source libraries.
- **Verdict:** **conditional GO**, only if legitimacy is confirmed by 30 Jan.

---

## 2. What wins here (assumed Devpost format)

- **"Beginner Friendly"** means many novice entries. A polished, working, well-documented project with a real incident behind it stands out.
- **Submission (assumed):** Devpost page, public repo, demo video (**under 3 minutes**, public YouTube), and ideally a live link. The video and the page do most of the judging.
- **Theme fit:** say "Databases" and "DevOps" in the title or tagline and show both in the video.
- **Avoid:** text-to-SQL chatbots, backup tools and CI dashboards (baseline ideas); a video full of slides; a repo with no README; anything that looks copied from your DeveloperWeek project.

### Devpost page outline
Inspiration (incident with source) → What it does (3 bullets) → How we built it (diagram; Postgres, pglast or GitHub Actions named) → Challenges → What's next → Try it (repo, docker compose up, demo credentials) → Disclosure ("Built 2–4 Feb 2027 by three humans directing three AI coding agents").

---

## 3. Problem statement 1: Migration Guard (stop agents wrecking your database)

### a) Pitch
AI agents and ORMs can run DROP or an unscoped DELETE against production; a Replit agent wiped 1,206 SaaStr executive records during a code freeze. Migration Guard is a pre-execution SQL firewall that gives every agent its own database branch, previews how many rows a destructive statement would hit, and blocks it before production.

### b) Devpost video shot list (2:45)
| Time | Shot |
|---|---|
| 0:00–0:15 | Headline: "Replit agent deleted 1,206 records during a code freeze" (The Register, Fortune) |
| 0:15–0:40 | Setup: Postgres with an `executives` table of 1,206 rows; three agents on three machines connect only via `guard.<tailnet>.ts.net` |
| 0:40–1:25 | **The moment:** the agent sends `DELETE FROM executives;` during a declared freeze. The proxy blocks it: "Unscoped DELETE, would delete 1,206 rows. Blocked: freeze active." |
| 1:25–1:55 | The same agent's own branch database is unaffected; a safe `UPDATE ... WHERE id = 7` passes through |
| 1:55–2:20 | Approval UI: a human approves a migration after seeing the row-count diff; audit log entry |
| 2:20–2:45 | Architecture (pgwire proxy, pglast classifier, template-database branches, ACL) and close |

### c) Agent build plan (48 hours)

| Module | Owner | Contract |
|---|---|---|
| M1 SQL risk taxonomy + replay tests | Agent A | `classify(sql) -> {class: safe / destructive / lock_heavy / irreversible, rule_id, reason}`; rules: DROP, TRUNCATE, ALTER ... TYPE on big tables, DELETE/UPDATE without WHERE; `replay/*.sql` fixtures with expected classes |
| M2 pgwire proxy | Agent B | Listens on :6543, speaks the **simple query protocol only**, forwards to Postgres, calls M1 per statement; on block returns a Postgres error with the reason |
| M3 pglast classifier | Agent B | Implements M1 using pglast's AST (not regex) |
| M4 Branch manager | Agent C | `branch_for(agent_id)` → `CREATE DATABASE agent_x TEMPLATE prod_snapshot`; routes each agent's connection to its branch; `reset(agent_id)` |
| M5 Row-count preview | Agent C | For destructive DML: run inside `BEGIN … ROLLBACK` on the agent's branch and return the affected row count |
| M6 Approval UI + audit log | Agent C | Pending-statements queue, approve/deny, audit table `{ts, agent, sql_hash, class, rows, decision, approver}` |
| M7 Freeze switch | Agent A | `freeze on/off` flag; during freeze, any non-safe class to prod is blocked |

**Order:** hour 0–2 A writes M1 taxonomy and replay fixtures, docker-compose with Postgres and a seeded `executives` table → B builds M2+M3 against the fixtures → C builds M4/M5/M6 directly against Postgres → hour 16 proxy routes to branches → hour 24 full flow.

**Test strategy:** replay suite of 50+ statements with expected classes (unit); integration test with `psql` through the proxy; a scripted "agent" (Python with psycopg) replays the Replit incident; a test that the agent's branch and prod row counts differ correctly after a blocked statement. A mock Postgres is not needed: compose spins up a real one.

**Checkpoints (48h)**

| Hour | Checkpoint |
|---|---|
| 0–2 | Contracts, compose, seed data, CI |
| 12 | **Checkpoint 1:** proxy blocks the Replit statement via psql |
| 24 | Branches per agent; row-count preview |
| 32 | **Checkpoint 2:** approval UI, audit log, three tailnet machines connected through the proxy |
| 38 | Feature freeze; record video |
| 38–46 | Devpost page, README, polish; submit by hour 46 |

**Humans by hand:** script the Replit replay (dates, freeze message, row count), write and test Tailscale ACLs, record and narrate the video, write the Devpost page.

**How to demo the Tailscale mesh (small but real)**
- Postgres listens only on localhost of Agent A's machine; the proxy is the only thing exposed, at `guard.<tailnet>.ts.net:6543`.
- ACL: `tag:agent` may reach `tag:guard:6543` and nothing else. In the video, show an agent on another machine trying to reach port 5432 directly and being refused, then succeeding via the proxy.
- One frame of `tailscale status` with the three nodes.

### d) Costs
Postgres, pglast, Docker: free. Tailscale Personal: free. LLM usage for agents: about $15–25. **Total about $15–25.**

### e) Demo
- **Timed script:** the video. If a live demo slot exists: 0:00 incident (20 s), 0:20 blocked DELETE live (60 s), 1:20 branch and safe query (40 s), 2:00 approval (40 s), 2:40 close.
- **Memorable moment:** "would delete 1,206 rows. Blocked."
- **Fallback:** everything runs on one laptop with docker compose if the mesh fails; recorded video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Why not just database permissions? | Permissions are all-or-nothing per role. We judge each statement, preview its impact and let safe work through during a freeze. |
| Extended protocol / prepared statements? | Not supported yet; we say so. Most agent tools can be set to simple query mode. |
| Does branching scale to big databases? | Template copies suit dev-size databases; on Neon or similar, branching is copy-on-write. |
| Isn't this just regex on SQL? | No: pglast parses the real Postgres grammar, so `DELETE ... WHERE true` and CTE tricks are caught. |

### g) Risks
| Risk | Mitigation |
|---|---|
| pgwire edge cases | Simple query protocol only, stated up front |
| Event not legitimate | Confirm by 30 Jan or skip |
| Looks like DeveloperWeek work | Different repo, topic and code; disclosure on both pages |

---

## 3. Problem statement 2: Flaky-Test Court (CI flakiness root-causer)

### a) Pitch
Flaky tests waste CI time and erode trust, and teams can't tell an order-dependent flake from a real regression. Flaky-Test Court stores CI history in Postgres and proves each flaky test by reproducing the polluter-victim test order before it opens a quarantine PR.

### b) Devpost video shot list (2:40)
| Time | Shot |
|---|---|
| 0:00–0:15 | A red CI run that goes green on re-run. Caption: a sourced flakiness figure (find a Google or GitHub engineering blog before the event) |
| 0:15–0:45 | GitHub Actions history ingested into Postgres; failure clusters by stack signature |
| 0:45–1:35 | **The moment:** "`test_checkout` fails only after `test_cache_warm`." The court re-runs both orders and reproduces it 10 of 10 times |
| 1:35–2:10 | The agent opens a quarantine PR carrying the reproduction command and evidence |
| 2:10–2:40 | Architecture and close |

### c) Agent build plan (48 hours)

| Module | Owner | Contract |
|---|---|---|
| M1 Schema + runner spec | Agent A | Tables `runs, jobs, test_results(run_id, test_id, outcome, order_idx, duration)`, `clusters`; runner spec `run_order(tests[]) -> outcomes` |
| M2 Log ingest | Agent B | GitHub Actions API (runs, jobs, JUnit artifacts) → M1 tables |
| M3 Clustering + stats | Agent B | Stack-signature clustering; flip rate per test; order-dependence score (fails more often after test X) |
| M4 Delta-debugging reproducer | Agent C | Given a victim and its preceding tests, bisect the prefix to find the minimal polluter; re-run N times to confirm |
| M5 PR agent | Agent C | Opens a PR adding a quarantine marker plus the repro command and stats |
| M6 Seeded flaky repo | Agent A | A small pytest repo with a planted shared-cache polluter, for tests and the demo |

**Order:** A builds M1 and M6 first (hour 0–3) → B ingests a real repo's history plus M6's runs → C builds M4 against M6 → M5 → full run on a real flaky open-source repo if time allows.

**Tests:** M6 is the fixture: M4 must find the planted polluter; M3 stats tested on synthetic outcomes; ingest tested on recorded API responses (no rate-limit dependence).

**Checkpoints:** hour 12 ingest + stats; hour 24 polluter found on M6; hour 32 PR opened; hour 38 freeze and video; submit by hour 46.

**Humans by hand:** pick a genuinely flaky open-source repo, find the flakiness-rate source, review the PRs, record the video.

### d) Costs
GitHub API (free, token needed), Postgres free, Actions minutes free for public repos. LLM usage about $10–20. **Total about $10–20.**

### e) Demo
- **Script:** the video; live version: red-then-green CI (20 s), clusters (30 s), reproduction 10/10 (60 s), PR (30 s), close (20 s).
- **Memorable moment:** "fails only after `test_cache_warm`: reproduced 10 of 10."
- **Fallback:** cached CI history and recorded reproduction logs; video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Trunk and BuildPulse already do this. | They detect flakiness statistically. We prove the cause by reproducing the polluter order before quarantining. |
| What about timing-based flakes? | Order-dependent flakes are the class we prove; others are labelled "unproven" and not auto-quarantined. |
| Why Postgres? | CI history is relational (runs, jobs, tests, orders); SQL answers "fails after X" directly. |

### g) Risks
| Risk | Mitigation |
|---|---|
| No pain source yet | Find one before submitting |
| No genuinely flaky repo found | Seeded repo for the demo; say so |
| Crowded space | Lead with proof by reproduction |

---

## 4. Checklists

**Pre-event**
- [ ] By 30 Jan: confirm organiser identity and the official page; read rules on team size, pre-existing code, video length, judging.
- [ ] Devpost accounts and team; W-8BEN only if prizes are USD.
- [ ] Docker, Postgres image, pglast installed on all three machines (tools, not project code).
- [ ] GitHub token for the Actions API; candidate flaky repo list; flakiness source.
- [ ] Tailscale: three machines tagged, MagicDNS on, ACL for `tag:guard` drafted, `tailscale netcheck` run. **Fallback:** single-laptop docker compose and GitHub sync.
- [ ] Pause plan for DeveloperWeek during 2–4 Feb.

**Day of**
- [ ] Hour 0: contracts, compose, seed data committed by Agent A.
- [ ] Hour 12 and hour 32 checkpoints held.
- [ ] Hour 38: record the video before polishing.
- [ ] Submit at least 2 hours early; video public; repo public with README.

---

## 5. Which to lead with

**Lead with Migration Guard.** It is the strongest pick in the whole online cluster (council mean 8.2), hits both theme tags, rests on a famous and well-sourced incident, has a one-line demo moment, and fits 48 hours. Flaky-Test Court (5.8) is the backup if the rules or a sponsor point to CI/DevOps tooling, but its pain evidence is still missing.
