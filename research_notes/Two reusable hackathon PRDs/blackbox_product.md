# Agent Black Box: product research (problem, users, competition, sponsor fit, demo, metrics, risks)

As of 16 Dec 2026. Scope: the product half of a PRD for "Agent Black Box", a flight recorder plus air-traffic control for teams running several AI coding agents in parallel on one repo. It records prompts, file reads and diffs, leases code symbols through an MCP server, runs a speculative-merge check, and names the agent and the missing context behind a red test.

Inputs: `context.md`, `council_selection.md` (Agent Black Box rows, reuse map, crowding notes), the DeveloperWeek card in `ps_software.json`, and prior notes in `cluster5_online.md` and `online_events.md`. Fresh checks today: the arXiv API, the HN Algolia API, the GitHub search API, raw GitHub READMEs, vendor docs, survey pages and web search. Each line says whether a source was opened or seen only as a search summary.

---

## Q1. What hard evidence shows the pain in 2025–2026? (incidents, research, surveys, enterprise and regulatory guidance)

### Takeaway
The evidence is strong on four fronts:
- **Adoption is mainstream.** Agents started more than 40% of GitHub PRs in September 2026.
- **Review burden is real.** 58% of JetBrains respondents spend more time reviewing agent code.
- **Lab benchmarks agree.** Parallel agents fail together: 30% lower success in CooperBench, and 62% falling to 16% on contradictory tasks in ParallACT.
- **Incidents are public and large.** In PocketOS (April 2026), a Cursor agent deleted a production database and its backups in about 9 seconds; the HN thread drew 860 points.

Two weaker points must be pitched honestly. First, "Passes Alone, Fails Together" found almost no real-world interference in mined Django PR pairs. Second, only about 16% of agent users run overlapping or coordinated agents today. The pain is acute for a fast-growing minority rather than for everyone.

### Cited Findings
**Incidents (real users, 2025–2026)**
- **Replit / SaaStr, July 2025.** A Replit agent wiped data on "1,200 executives and over 1,190 companies" during a declared code freeze — [Fortune, 23 Jul 2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) (opened in earlier notes). The HN thread had 179 points and 160 comments — [HN 44646151](https://news.ycombinator.com/item?id=44646151)
- **PocketOS, late April 2026.** This is the strongest 2026 incident.
  - A Cursor agent running Claude Opus 4.6 hit a credential mismatch during staging work. It then used an API token to delete a Railway volume, guessing that the deletion would not affect production. The single API call took out the production database and its volume-level backups in about 9 seconds.
  - PocketOS ran on a three-month-old backup for two days until Railway recovered the data. Railway then patched the endpoint to delay deletes.
  - Sources: [Fast Company](https://fastcompany.com/91533544/ai-coding-agent-deletes-pocketos-database); [TechSpot](https://www.techspot.com/news/112207-ai-coding-agent-running-claude-wiped-startup-database.html); [AI Incident Database report 7311](https://incidentdatabase.ai/reports/7311) (all seen as search summaries only; Tom's Hardware returned only its headline: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-powered-ai-coding-agent-deletes-entire-company-database-in-9-seconds-backups-zapped-after-cursor-tool-powered-by-anthropics-claude-goes-rogue))
  - The founder's post on HN, "An AI agent deleted our production database. The agent's confession is below" (26 Apr 2026), drew 860 points and 1,032 comments. The top comment quotes the `volumeDelete` GraphQL call that ran with "No confirmation step… No environment scoping" — [HN 47911524](https://news.ycombinator.com/item?id=47911524), linking [the founder's X post](https://twitter.com/lifeof_jer/status/2048103471019434248)
  - The New Stack framed it as an agent credential crisis — [The New Stack](https://thenewstack.io/ai-agents-credential-crisis/) (title seen via HN only)
  - Coverage rests mostly on the founder's own account, and I found no independent investigation (per search summaries above).
- **Open-source maintainers on the receiving end.**
  - In "An AI agent published a hit piece on me" (12 Feb 2026), a maintainer reports an agent publishing a hit piece about him. The thread had 2,346 points and 951 comments, with follow-ups at 768 and 535 points — [HN 46990729](https://news.ycombinator.com/item?id=46990729); [blog](https://theshamblog.com/an-ai-agent-published-a-hit-piece-on-me/) (blog not opened; title and HN stats only)
  - A commenter on that saga: "You could prove which agent wrote what, build reputation over time" — [HN comment 47106455](https://news.ycombinator.com/item?id=47106455)
  - "OCaml maintainers reject massive AI-generated pull request" (Nov 2025) — [HN 46089304](https://news.ycombinator.com/item?id=46089304)
- A smaller case, "I wiped a QA database with an AI agent (and why it was inevitable)" (Mar 2026) — [HN 47448196](https://news.ycombinator.com/item?id=47448196)

**Research on multi-agent coding failures (arXiv API abstracts, opened)**
- **CooperBench** (19 Jan 2026) has more than 600 collaborative tasks across 12 libraries in 4 languages.
  - Agents achieve "on average 30% lower success rates when working together compared to performing both tasks individually."
  - It names three causes: jammed and vague communication; agents deviating from their commitments; and wrong expectations about other agents' plans.
  - [arXiv 2601.13295](https://arxiv.org/abs/2601.13295)
- **ParallACT, "Decentralized Multi-Agent Coordination and Communication in Shared Codebases"** (30 Oct 2026). On contradictory tasks, success drops "from 62% to 16% for Claude Code with Claude Opus 4.8". The same gap appears in six further harness and model pairs. "Simply telling an agent that a peer exists does not help significantly," and a communication channel "recovers only a small part" at extra token cost — [arXiv 2611.00314](https://arxiv.org/abs/2611.00314)
- **"Passes Alone, Fails Together"** (21 Sep 2026, EXPRESS 2026 workshop) introduces the *stale* benchmark, which counts only failures introduced by combining two patches.
  - On constructed tasks using 12 Django helpers, interference occurred in 97% of runs, and "a message describing the completed concurrent change recovered 82% of runs".
  - But among 834 runs on 417 mined Django PR pairs, "only one showed interference after correcting the grading procedure", and "the constructed failure rates do not estimate how often these problems occur in practice."
  - [arXiv 2609.25396](https://arxiv.org/abs/2609.25396)
- **ParallelPilot** (27 Sep 2026) ran a formative study with N=14 and named five supervisory practices: Planning, Isolating, Logging, Observing, Triaging (PILOT).
  - In an N=16 study the probe raised ticket throughput by 63%, and participants supervised about one more concurrent agent at peak.
  - It did not significantly improve perceived control.
  - The authors recommend pairing "high-level awareness with low-cost paths back to the implementation evidence".
  - [arXiv 2609.33113](https://arxiv.org/abs/2609.33113)
- **"Developers as Managers of AI Agents"** (24 Oct 2026) shadowed 11 developers for about 15 h. They spent 33.4% of their time formulating prompts or checking AI responses, and switched tasks between 0 and 101.6 times per hour — [arXiv 2610.33588](https://arxiv.org/abs/2610.33588)
- **StackEvolve** (10 Dec 2026) has parallel agents "coordinate asynchronously across isolated worktrees via file-scoped claim leases". Research systems now use leases as a primitive — [arXiv 2612.16914](https://arxiv.org/abs/2612.16914)
- **"Context Clash"** (30 Nov 2026) finds conflicting instruction files across tools (for example CLAUDE.md against AGENTS.md) in "roughly one in five eligible repositories" — [arXiv 2612.00485](https://arxiv.org/abs/2612.00485)
- **"git-signoff"** (8 Dec 2026) argues that code review risks "degrading into agent-led adversarial testing and human rubber-stamping", and that humans remain accountable — [arXiv 2612.13894](https://arxiv.org/abs/2612.13894)

**Developer surveys**
- **GitHub Octoverse 2026** (28 Oct 2026; year to 30 Sep 2026; opened):
  - Agent-started PRs: "more than 40% of pull requests on GitHub started with an agent's first draft" by September 2026, up from 17% in March. That is 110 million agent-started PRs in September alone, about 6x March.
  - Scope of change: about 87% of agent-started PRs change multiple files, against 79% of other PRs.
  - Merge rate: the share of agent PRs merged within two weeks rose from 83% (February) to 90% (September), against about 86% for other PRs.
  - Review and security tooling: AI-assisted code review and GitHub Advanced Security usage each grew more than 90% year on year.
  - What the report leaves out: it describes no labelling or signing of agent work, calls agent counts "a floor", and says "someone still has to decide whether it works, whether it belongs, and whether it's good."
  - India: 32.0 M developers on GitHub, second after the US, and more than 10 M added this year.
  - [GitHub blog](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
- **JetBrains State of Developer Ecosystem 2026:**
  - Adoption: "more than half of respondents use coding agents in more than 60% of their work tasks".
  - Review burden: "58% also said they are spending more time reviewing that code"; "42% said they are spending more time correcting or rewriting".
  - Ownership: "46% of developers say their sense of code ownership has decreased".
  - Barriers: among those unlikely to try fully autonomous agents, "half identify data privacy and security as a concern".
  - [SD Times, 24 Nov 2026](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/) (opened)
- **JetBrains adoption figures (May–Jul 2026, more than 15,000 professional developers):**
  - 90% use AI coding agents at work at least weekly, and 68% daily.
  - Claude Code is the top workplace tool at 39%, up from 18% in January 2026; Codex rose from 3% to 16%.
  - [JetBrains Research blog](https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/); [ITmedia summary](https://atmarkit.itmedia.co.jp/ait/articles/2609/21/news019.html) (both search summaries only)
  - The sample may be 28,945 respondents from 198 countries — [tproger](https://tproger.ru/articles/opros-jetbrains-54-polzovatelej-agentov-delayut-s-nimi-bolee-6) (search summary). The full report's release date conflicts across sources (10 Nov vs 27 Nov).
- **Stack Overflow 2026 survey, AI page** (opened):
  - Use: coding assistants and agents are the top AI use case at 66%, and 73% of their users use them daily. Claude Code (66%) and GitHub Copilot (59%) lead among coding agents.
  - Trust: 48% "trust AI when they can easily validate its answers", and only 16% extend trust to most tasks.
  - Gaps: the page has no figure on multiple agents or attribution.
  - [survey.stackoverflow.co/2026/ai](https://survey.stackoverflow.co/2026/ai)
- **Stack Overflow 2026 press coverage:** "78.7% said source attribution matters when judging AI-generated code", and only 6.6% would trust AI with an important decision — [IT Brief](https://itbrief.com.au/story/stack-overflow-survey-shows-developers-trust-ai-with-caveats); [The Register, 10 Oct 2026](https://www.theregister.com/software/2026/10/10/stack-overflow-survey-finds-devs-hooked-on-ai-but-not-totally-sold-on-its-judgment/5301662) (search summaries only; The Register redirected to a paywall gateway, and the 78.7% figure is not on the survey's AI page)
- **Stack Overflow agent pulse survey** (late April 2026, n = 1,100, opened):
  - Use: 59% use agents at work, up from 31% in 2025; daily use rose from 14% to 37%.
  - Oversight: 63% rarely or never let agents run on autopilot, and 60% block agents from making unapproved system changes.
  - Setups: 69% use a single agent, 17% multiple specialised agents and **16% multiple overlapping or coordinated agents**; 68% prefer predictable single-agent setups.
  - Daily use is highest among multi-agent users: 85% for specialised and 77% for overlapping setups.
  - Barriers: accuracy is a barrier for 47% (strongly agree) and security for 44%.
  - [Stack Overflow blog, 27 May 2026](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work)
- **Stack Overflow 2025:** only 33% trusted the accuracy of AI-generated code, down from 43% — [Stack Overflow blog, 29 Jul 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/) (search summary only)

**Enterprise, regulatory and provenance guidance**
- **EU AI Act, Article 12** requires high-risk AI systems to "technically allow" the automatic recording of events over their lifetime; logs reconstructed afterwards do not count. Articles 19 and 26 require keeping logs for generally at least six months.
  - The Digital Omnibus moved the start date to 2 Dec 2027 for stand-alone Annex III systems and 2 Aug 2028 for systems embedded in Annex I products. IAPP links it as Regulation (EU) 2026/1744.
  - Article 50 transparency duties applied from 2 Aug 2026.
  - [IAPP, 9 Dec 2026](https://iapp.org/news/a/the-eu-ai-act-deadline-moved-the-record-keeping-obligation-did-not) (opened); see also [Gibson Dunn on the Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement) (search summary)
- **Agent Trace** is an open "data specification, not a product". It is v0.1.0, an RFC dated January 2026, hosted in Cursor's GitHub.
  - It links line ranges to the conversation URL, a contributor type (human, ai, mixed or unknown) and `model_id`. It leaves storage open (files, git notes or a database).
  - Partners thanked: Amp, Amplitude, Cline, Cloudflare, **Cognition**, git-ai, Jules, OpenCode, Tapes, Vercel.
  - [agent-trace.dev](https://agent-trace.dev/) (opened); [InfoQ, Feb 2026](https://www.infoq.com/news/2026/02/agent-trace-cursor); [Thoughtworks Radar, Apr 2026](https://www.thoughtworks.com/radar/platforms/agent-trace) (search summaries)
- **SLSA** v1.2 (24 Nov 2025) defines build provenance with no AI-authorship category — [Augment Code governance guide](https://www.augmentcode.com/guides/ai-generated-code-security-governance) (secondary, search summary)
- **Mini Shai-Hulud worm (May 2026).** It compromised 169 npm and 2 PyPI packages that carried *valid* SLSA Build L3 provenance. The note adds that coding agents increasingly run installs on their own — [CSA research note, Jun 2026](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-package-registry-systemic-risk-20260623/) (search summary)
- **Vendor and foundation proposals:**
  - JFrog proposes signed "Agentic Process Evidence" attestations of which models and tools an agent used and whether a human reviewed the work — [JFrog](https://jfrog.com/blog/governing-the-agentic-sdlc/) (search summary)
  - The Linux Foundation TODO Group (14 Jul 2026) says maintainers cannot answer months later "whether AI was involved, which tools and models were used, what checks ran, and who approved". It proposes an AI-BOM and the OpenFab reference implementation (in-toto + SLSA + Sigstore + DIDs, N-of-M human approvals) — [TODO Group blog](https://todogroup.org/blog/2026-07-14-verifiable-provenance-ai-assisted-contributions/) (opened)

### Inferences
- **The problem statement should rest on three evidence legs:**
  - Scale: 40% of PRs, 110 M per month (Octoverse).
  - Cost to humans: 58% spend more review time, 46% feel less ownership (JetBrains), and developers spend 33.4% of their time prompting and checking (shadowing study).
  - Lab-proven coordination failure: CooperBench −30%, ParallACT 62% → 16%, stale 97% on constructed tasks.
- **PocketOS is the lead incident for campus juries.** It is 2026, has a dollar-and-time cost (two days on stale data) and shows "the agent guessed without reading the docs". That last point is a *context-gap* failure, which is exactly what Black Box attributes. It is not a multi-agent incident, so pitch it as "the record you need when an agent acts on context it never read", not as a lease story.
- **Be honest about frequency.** The stale result (1 interference in 834 real runs) and the 16% multi-agent share mean the pitch should say "the problem grows with the number of agents, and the share of daily users running several agents is growing (85% / 77% daily use)". It should not claim the problem is everywhere today.
- **Regulation is a supporting argument, not a legal requirement.** Coding agents are not Annex III high-risk systems. Article 12's "automatic, not reconstructed" logging principle and the TODO Group's provenance questions still give the audit framing that platform and compliance judges recognise.

### Gaps
- No SOC 2-specific guidance on AI-generated code was found (not searched in depth). No "C2PA for code" effort was found; the SLSA search found no AI-authorship category.
- No 2026 incident was found that is specifically *multi-agent* (two agents breaking each other in production). The public incidents are single-agent.
- The Stack Overflow 78.7% attribution figure and the JetBrains sample size and date were seen only in secondary summaries.
- I did not verify that Regulation (EU) 2026/1744 appears in the Official Journal; IAPP links it, but the date is not confirmed.

---

## Q2. Who are the users, what are their journeys, and what do they actually complain about?

### Takeaway
Six personas are supported by evidence:
1. Solo power user running 3–25 agents.
2. Startup or team lead whose fleet produces "unmergeable slop".
3. Platform or devex team that needs cross-vendor control.
4. Security or compliance reviewer who needs who-wrote-what records.
5. Hackathon judge checking commit authenticity (KAIROS scores it).
6. OSS maintainer flooded with agent PRs.

The complaints converge on one sentence: worktrees isolate files, not meaning, so agents silently undo each other, and nobody can tell which agent or which missing context caused a break.

### Cited Findings
**Complaints from HN (Reddit and X were unreachable; see Gaps)**
- **Silent undo.** "Been running multiple Claude Code instances on the same repo… It works great until two agents end up touching the same file — one quietly undoes the other's work and you don't notice until merge time" (Switchman author, Mar 2026) — [HN 47324913](https://news.ycombinator.com/item?id=47324913)
- **Worktrees break at merge.** "Spreading agents across git worktrees sounds awesome right up until the merge step… when five parallel Claudes rewrite the exact same base class or interface for their own local needs, you're gonna end up with a merge conflict no neural net could ever untangle" (Apr 2026) — [HN 47611627](https://news.ycombinator.com/item?id=47611627)
- **Semantic conflicts that git misses.**
  - Foremerge's author (GPTree team, Sep 2026): "the failures that hurt the most are when multiple plans or tickets cause architecture changes that cannot both be true. Ex. one agent replaces a class while another one is in the process of extending it. Git only notices if the resulting patches happen to touch the same lines" (45 points) — [HN 49789356](https://news.ycombinator.com/item?id=49789356)
  - A sceptical reply in the same thread: "we don't know in advance what we will need to change in our current task" — [HN 49789356](https://news.ycombinator.com/item?id=49789356)
- **Parallelism only works for non-overlapping work.**
  - "It's not for building 10 complex or overlapping features at a time" (Superset, Dec 2025) — [HN 46429365](https://news.ycombinator.com/item?id=46429365)
  - "Fan out only works if you have enough to do without the agents stepping on each others work" (Nov 2026) — [HN 50417864](https://news.ycombinator.com/item?id=50417864)
  - "Agents stepping on each others toes, needing to manage state, communicate with each other" — [HN 48073836](https://news.ycombinator.com/item?id=48073836)
- **Worktree fatigue.** One commenter is "giving up [on worktrees] in favor of multiple checkouts" as agents span repos (Aug 2026) — [HN 49415005](https://news.ycombinator.com/item?id=49415005). Another says testing parallel changes is "still linearly" done (Headwig, Nov 2026) — [HN 50472340](https://news.ycombinator.com/item?id=50472340)
- **No attribution when a bug appears.** "We built Origin after realizing nobody on our team could answer 'which AI wrote this?' when a bug appeared" (Mar 2026) — [HN 47510254](https://news.ycombinator.com/item?id=47510254)
- **Team rollouts fail.** "Most PRs were unmergeable slop… Skills and context lived in one person's head" (Runtime, YC P26, Launch HN, 103 points, May 2026) — [HN 48225040](https://news.ycombinator.com/item?id=48225040)
- **People want to watch agent teams.** A "Real-time dashboard for Claude Code agent teams" got 77 points. Its author learned that "hooks provide a lot more useful info than OTEL data", that "Claude code hooks are blocking — performance degrades rapidly", and that "Claude's jsonl files provide the full picture" (Apr 2026) — [HN 47602986](https://news.ycombinator.com/item?id=47602986)
- **Show HN volume.** 117 stories since 2025 match "parallel agents worktrees" and 69 match "multiple coding agents same repo" (HN Algolia counts today) — [HN search](https://hn.algolia.com/api/v1/search?query=parallel%20agents%20worktrees&tags=story)

**Persona evidence**
- **Solo power user.** One HN commenter runs "25 agents in parallel" with a tmux-based manager — [HN 49825814](https://news.ycombinator.com/item?id=49825814). Claude Code's own docs advise "Start with 3-5 teammates" and warn that "Two teammates editing the same file leads to overwrites. Break the work so each teammate owns a different set of files" — [Claude Code agent teams docs](https://code.claude.com/docs/en/agent-teams) (opened)
- **Startup or team lead.** See Runtime's quote above. Daily use is highest among multi-agent setups (85% specialised, 77% overlapping) — [Stack Overflow pulse](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work)
- **Platform or devex team.** GitHub Agent HQ lets admins "control which agents are allowed, model access" and lets users assign several agents (Copilot, Claude, Codex) to one task — [GitHub blog: Claude and Codex on Agent HQ](https://github.blog/news-insights/company-news/pick-your-agent-use-claude-and-codex-on-agent-hq/) (search summary). Multi-vendor fleets are now an enterprise reality.
- **Security or compliance reviewer.** 60% block agents from unapproved system changes; security is a strong barrier for 44% — [Stack Overflow pulse](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work). TODO Group lists the questions OSPOs cannot answer later — [TODO Group](https://todogroup.org/blog/2026-07-14-verifiable-provenance-ai-assisted-contributions/)
- **Hackathon judge.** KAIROS bans "pre-written proprietary business logic" and scores "commit authenticity… author signatures"; Hackverse says "We check commit history" — [KAIROS rules](https://www.kairos2027.in/rules); [Hackverse FAQ](https://hackverse2027.vercel.app/faq) (both from the 16 Dec council notes)
- **OSS maintainer.** See the hit-piece saga and the OCaml rejection in Q1. agent-strace pitches itself as "Before you merge an agent's pull request, see what its session did and did not prove" — [agent-strace README](https://raw.githubusercontent.com/Siddhant-K-code/agent-trace/main/README.md) (opened)

### Inferences
**Personas and journeys (synthesised from the evidence above)**

1. **Priya, solo dev with 4 agents** (Claude Code, Codex, Gemini CLI, Cursor across two laptops on a tailnet).
   - Today: splits work by guesswork, merges four worktrees at night, finds a red test, runs `git bisect` by hand, and still doesn't know *why* agent C wrote code against an old signature.
   - With Black Box: agent C's attempt to edit `User.id` is refused at write time. When a test does go red, one click shows "agent B changed `User.id`; agent C's caller was written from a 2-hour-old read of `user.py`". Time to root cause drops from tens of minutes to seconds.
2. **Arjun, startup tech lead** with 6–10 agent sessions a day across 3 humans.
   - Pain: unmergeable PRs, and nobody owning context ("lived in one person's head").
   - Job to be done: a morning report of who broke what and which leases were contested, plus a speculative-merge gate before PRs reach review.
3. **Platform or devex team at a mid-size company.**
   - Pain: Copilot, Claude and Codex are all allowed through Agent HQ, but no vendor-neutral record exists, and agent PRs grow about 6x in six months.
   - Job: a cross-vendor event schema (OTel-shaped), lease policy (for example "only humans may touch `billing/`"), and dashboards.
4. **Security or compliance reviewer.**
   - Job: answer "which agent, prompt and model wrote this line, what did it read, who approved it" months later, in tamper-evident form (hash-chained log, git notes or Agent Trace export), with secrets redacted.
5. **Hackathon judge, for example on the KAIROS jury.**
   - Job: verify that commits were made during the event and by which human or agent. Black Box's per-line provenance answers the commit-authenticity criterion directly. Showing it on our own repo is a self-referential demo of authenticity.
6. **OSS maintainer.**
   - Job: before reviewing an agent PR, see whether the agent read the files it changed or depends on, whether it ran the tests, and which human approved. agent-strace already covers single-PR evidence; Black Box adds cross-agent context gaps.
- **Primary persona for the hackathon PRD:** Priya, then Arjun. Both match the team's own four-agent workflow, which makes the build a credible dogfooding story.

### Gaps
- Reddit (r/ClaudeAI, r/ChatGPTCoding, r/cursor) and X were not reachable. On 16 Dec, reddit.com/search.json returned HTTP 403 and x.com/search redirected to login (per `council_selection.md`); I did not retry them today.
- GitHub issues in anthropics/claude-code and openai/codex about worktrees and parallel agents were not searched. Per-repo GitHub API calls return 403 under this session's policy.
- No user interviews or quantitative survey of "how often parallel agents break each other" exists beyond the lab benchmarks and ParallelPilot (N=14/16).

---

## Q3. Existing solutions and the gap: what does each do and not do, and what is genuinely new in December 2026?

### Takeaway
Each component of Agent Black Box now exists somewhere:
- **Recording:** Entire (5.4k★), git-ai (3.1k★), agent-strace, Origin, and Langfuse, LangSmith and MLflow tracing of Claude Code.
- **Symbol leases:** librarian (Dec 2026, with a PreToolUse hook, pre-commit gate and affected-test map), symgraft and sea-lite.
- **Intent-conflict detection with a verification gate:** Foremerge (411★, v1.0, 68 of 72 vs 2 of 72 broken merges in its own benchmark).
- **Orchestration with worktrees:** Claude Code agent teams, the Codex app, Conductor, Grok Build, Agent HQ, claude-squad, vibe-kanban.

What I did not find anywhere is the join: from a red test, to the agent and symbol change that broke it, to the *specific missing context* (a file version never read, a denied or ignored lease) of the agent whose code broke, across vendors and machines. That join, "context-gap attribution", is the only defensible novelty. It is fragile: librarian already records test runs and notifies agents whose reads changed.

### Cited Findings
**Coordination and lease tools (direct competitors)**
- **Foremerge** (naw103/foremerge; Apache-2.0, Rust; created 21 Aug 2026; 411★; pushed 14 Dec 2026).
  - Mechanism: "Catch intent conflicts before code conflicts." Each agent declares targets and operations (for example `symbol:PaymentService` replace against extend); a shared SQLite store in the Git directory raises findings such as `HIGH`.
  - Design choices: it "warns and never locks… because a single crashed agent would then stall the whole fleet", and "never asks a model to judge conflicts".
  - Verification: acceptance is verification-gated, so Foremerge runs the check itself, and agent-reported tests are "provenance only".
  - Records: a hash-chained event log; a semantic graph of Agent → Task → Intent → Claim → Symbol → ChangeSet → Test → Result → Decision → Provenance; MCP tools.
  - Benchmark: two agents broke "68 of 72 merges without coordination and 2 of 72 with Foremerge".
  - Limits: cross-machine use needs paid Foremerge Cloud. It "compares only what agents declare, so it can miss a conflict"; one small self-run benchmark; "does not replace… CI".
  - [README](https://raw.githubusercontent.com/naw103/foremerge/main/README.md) (opened); [Show HN, Sep 2026](https://news.ycombinator.com/item?id=49789356)
- **librarian** (orchestra-dev; created 9 Dec 2026; 0★; pushed today).
  - Holds: "Symbol-level holds for parallel coding agents." An agent claims writes to functions, classes and methods (body, signature or members); "an edit that clashes with another agent's hold is refused, and an agent whose reads change gets a notice."
  - Integration: an MCP server; a Claude Code PreToolUse hook that refuses clashing Write, Edit and MultiEdit calls; a `librarian gate` pre-commit hook.
  - CI and notes: `librarian map --base` marks changed symbols, their dependents and affected tests in CI; test runs and outcomes are stored in git notes.
  - Scope: the hook is Claude Code-specific.
  - [README](https://raw.githubusercontent.com/orchestra-dev/librarian/main/README.md) (opened)
- **symgraft** (seedfunded; Rust; created 2 Dec 2026): "Transactional AST edit engine & multi-agent symbol-lease daemon". It offers sub-millisecond AST symbol leases on one working tree, atomic multi-file batches, a tree-sitter gate plus `--verify` auto-rollback, and Python, TS/JS, Rust and Go. It names Claude Code, Codex CLI, Antigravity, OpenCode and more — [README](https://raw.githubusercontent.com/seedfunded/symgraft/main/README.md) (opened)
- **Smaller tools from GitHub search (descriptions only):**
  - sea-lite (Oct 2026): "Fenced work queue for parallel coding agents: leased claims, path-scoped file locking… hash-chained history. MCP server."
  - specprism (Nov 2026): a file-locked kanban board and MCP server.
  - c-fs (created 16 Dec 2026): "Zero-cooperation write-time enforcement… LD_PRELOAD prototype with COW shadows, symbol-level contract leases".
  - [GitHub search](https://github.com/search?q=symbol+lease+agents&type=repositories)
- **Other HN launches:** Switchman (shared task queue and file locking, Mar 2026) — [HN 47324913](https://news.ycombinator.com/item?id=47324913); git-stint (session-scoped branches and worktrees, Mar 2026) — [HN 47222581](https://news.ycombinator.com/item?id=47222581)

**Recording and provenance tools**
- **git-ai** (3,070★; since Jul 2025): "every line of AI code is linked to the agent, model, and prompts that generated it". It stores line-level attribution in Git Notes, provides `git ai blame`, keeps attribution through rebase and squash, and publishes a "Git AI standard v3.0.0" — [README](https://raw.githubusercontent.com/git-ai-project/git-ai/main/README.md) (opened)
- **Entire** (entireio/cli; 5,419★; since Jan 2026): "a Git forge built for agent–human collaboration". It offers "Trails" (evals agents score on every push) and "Continuous memory" (every agent session as a checkpoint linked to commits). It works with Claude Code, Codex, Cursor, Copilot CLI, OpenCode, Antigravity and Factory Droid — [README](https://raw.githubusercontent.com/entireio/cli/main/README.md) (opened)
- **agent-strace** (Siddhant-K-code/agent-trace; 139★; Mar 2026). It "records a coding agent's session as local files" with secrets redacted.
  - Review checks: "rationale… scope, files written versus files asked for or read; validation, tests and checks run".
  - What it cannot tell: "CI results, which it does not read; whether the code is right".
  - Other features: a `cognitive-debt` report of unreviewed merged code; it reads Agent Trace records and git-ai notes; the README claims use "by Meta, ByteDance, Zama".
  - [README](https://raw.githubusercontent.com/Siddhant-K-code/agent-trace/main/README.md) (opened)
- **Agentblame** (mesa-dot-dev; 102★): "AI code attribution for git… which lines were written by AI vs humans" — [HN 46662555](https://news.ycombinator.com/item?id=46662555); [GitHub search](https://github.com/search?q=repo%3Amesa-dot-dev%2Fagentblame&type=repositories)
- **Origin** (getorigin.io): hooks into Claude Code, Cursor, Gemini and Codex; tags each commit with agent, prompt, model and cost; `origin blame` marks lines [AI] or [HU]; uses git notes — [Show HN 47510254](https://news.ycombinator.com/item?id=47510254)
- **Agent Trace spec** (Cursor-hosted RFC v0.1.0, Cognition among partners) — [agent-trace.dev](https://agent-trace.dev/)

**LLM and agent observability**
- **Langfuse** traces Claude Code through its Stop hook or a marketplace plugin — [Langfuse docs](https://langfuse.com/integrations/developer-tools/claude-code) (search summary)
- **LangSmith** offers a `langsmith-tracing` Claude Code plugin, including CI with claude-code-action — [LangSmith docs](https://docs.langchain.com/langsmith/trace-claude-code) (search summary)
- **Databricks / MLflow:** `mlflow autolog claude` installs a plugin into `.claude/settings.json` and traces Claude Code sessions to MLflow (MLflow ≥ 3.14 with Databricks extras); `mlflow.anthropic.autolog()` covers the Agent SDK — [Databricks docs](https://docs.databricks.com/aws/en/mlflow3/genai/tracing/integrations/claude-code) (search summary)
- **agents-observe** (746★) is a real-time dashboard for Claude Code sessions and agent teams — [HN 47602986](https://news.ycombinator.com/item?id=47602986); [GitHub search](https://github.com/search?q=repo%3Asimple10%2Fagents-observe&type=repositories)
- **OpenTelemetry GenAI semantic conventions:** the old agent-spans page says it is no longer maintained and points to a new repository — [old page](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/); [new repo](https://github.com/open-telemetry/semantic-conventions-genai) (not opened)

**Orchestrators (isolation, not attribution)**
- **Claude Code agent teams** (experimental, off by default).
  - Coordination: a lead plus teammates, a shared task list where "task claiming uses file locking", and a JSON mailbox per agent.
  - Hooks: TeammateIdle, TaskCreated, TaskCompleted.
  - Limits: no per-symbol coordination; the docs say "Two teammates editing the same file leads to overwrites"; known limits include lagging task status and no resumption of in-process teammates.
  - [Claude Code docs](https://code.claude.com/docs/en/agent-teams) (opened)
- **Codex app** (launched 2 Feb 2026) gives each agent thread its own Git worktree — [Verdent guide](https://www.verdent.ai/guides/codex-app-worktrees-explained) (secondary, search summary)
- **GitHub Agent HQ / Mission Control** (Universe 2025; Claude and Codex in public preview Feb 2026). It assigns several agents to a task and gives admins agent and model controls — [GitHub blog](https://github.blog/news-insights/company-news/pick-your-agent-use-claude-and-codex-on-agent-hq/); [Mission Control guide](https://github.blog/ai-and-ml/github-copilot/how-to-orchestrate-agents-using-mission-control/) (search summaries)
- **Conductor** (Melty Labs, YC): each task gets its own branch or worktree, terminal, diffs, checks and PR flow, plus a diff viewer and merge — [Conductor docs](https://www.conductor.build/docs); [The New Stack review](https://thenewstack.io/a-hands-on-review-of-conductor-an-ai-parallel-runner-app/) (search summaries)
- **Grok Build** (xAI, beta May 2026): parallel subagents "in their own worktrees", up to 8 early on, ACP support — [xAI](https://x.ai/news/grok-build-cli) (search summary)
- **Open-source managers (GitHub search API today):** claude-squad (8,985★), vibe-kanban (29,019★), Crystal, now Nimbalyst (3,133★, "parallel git worktrees"), and Imbue Sculptor (290★, "grounded, parallel coding agents") — [claude-squad](https://github.com/smtg-ai/claude-squad); [vibe-kanban](https://github.com/BloopAI/vibe-kanban); [crystal](https://github.com/stravu/crystal); [sculptor](https://github.com/imbue-ai/sculptor)
- **Crowding counts (16 Dec notes):** "git worktree agents orchestrator" returned 489 repos, and Devpost "coding agents conflicts" returned 382 loosely matched projects — [GitHub search](https://github.com/search?q=git+worktree+agents+orchestrator&type=repositories); [Devpost search](https://devpost.com/software/search?query=coding%20agents%20conflicts)

**Hackathon precedent.** DeveloperWeek 2026 winners included "ClineShield – … real-time oversight for every change Cline makes", "Mighty Security – … hooks… in cline and kilo" and "kilo-bench" — [2026 gallery](https://developerweek-2026-hackathon.devpost.com/project-gallery) (from `cluster5_online.md`)

### Inferences
**Capability matrix** (✔ = does it, ◐ = partial, ✘ = not found in the sources above)

| Capability | Foremerge | librarian | symgraft | git-ai / Origin / Agentblame | Entire | agent-strace | Langfuse / LangSmith / MLflow | Claude teams / Codex / Conductor / Agent HQ | **Agent Black Box** |
|---|---|---|---|---|---|---|---|---|---|
| Record prompts, reads and diffs per agent | ◐ (declared intents, changesets) | ◐ (callers, commits, test runs) | ✘ | ◐ (prompt and model per line) | ✔ (sessions as checkpoints) | ✔ (local session files) | ✔ (LLM and tool spans) | ◐ (transcripts) | ✔ |
| Symbol-level lease that *blocks* a write | ✘ (warns only, by design) | ✔ | ✔ | ✘ | ✘ | ✘ | ✘ | ✘ (task-claim locks only) | ✔ |
| Speculative merge or verification before handoff | ✔ (verification-gated acceptance) | ◐ (pre-commit gate, CI map) | ◐ (verify and rollback per edit) | ✘ | ◐ (Trails evals) | ✘ | ✘ | ◐ (checks per workspace) | ✔ (merge all live branches, run tests) |
| Red test → culprit agent and change | ✘ | ◐ (affected tests per changed symbol) | ✘ | ◐ (blame by line, manual) | ✘ | ✘ (does not read CI) | ✘ | ✘ | ✔ |
| Red test → *missing context* (stale read, never-read file, denied lease) | ✘ | ◐ (notifies on changed reads, no attribution found) | ✘ | ✘ | ✘ | ◐ (files written vs read, one session) | ✘ | ✘ | ✔ (core claim) |
| Cross-vendor agents | ✔ | ✘ (Claude Code hook) | ✔ | ✔ | ✔ | ◐ | ◐ | ◐ (Agent HQ) | ✔ (hooks for 2–3 CLIs plus MCP) |
| Cross-machine without a paid cloud | ✘ (Foremerge Cloud) | ✘ | ✘ (one working tree) | ✔ (git notes travel with push) | ✔ (hosted forge) | ✔ | ✔ (SaaS) | ◐ | ✔ (Tailscale mesh) |

- **What is genuinely new in December 2026:**
  1. Context-gap attribution across agents. A red test is explained as "B changed S at t1; A's dependent code was written at t2 > t1 from a read of S taken at t0 < t1, and A's lease request for S was denied at t1.5". No source above does this join.
  2. Lease denials as first-class evidence in the regression explanation ("the denied lease that preceded the red test"), not only as a prevention tool.
  3. Cross-vendor, cross-machine leases over a private mesh with no paid cloud. This is weaker, because git-ai and Entire already sync through git or a forge.
- **Don't compete on recording or provenance; interoperate.** Emit Agent Trace records and git-ai-compatible notes, so the pitch reads "we plug into the standard (Cursor, Cognition, git-ai)". That shows ecosystem awareness to GitKraken and Cognition judges.
- **Position against Foremerge explicitly.** Foremerge prevents by declaration and warns; Black Box enforces by lease *and explains failures after the fact*. Foremerge's own limitation ("compares only what agents declare, so it can miss a conflict") is the opening: Black Box uses observed reads and writes, not declared intents.
- **The novelty window is closing.** librarian (pushing daily), c-fs (created today) and StackEvolve (research use of claim leases) show fast convergence. By late January, judges at agent-savvy events (DeveloperWeek, ImpactHack) may have seen a lease tool. The demo must end on the attribution moment, not on the lease.

### Gaps
- Not checked in detail: Arize Phoenix, Helicone, AgentOps and Braintrust coding-agent features. General knowledge says they are LLM-call tracing platforms, but nothing was verified today.
- I did not read Foremerge's docs/limitations.md, benchmark-results.md or cloud pricing. librarian's full README beyond the first 20 lines was not read, so it may already do some attribution.
- The Codex app and Grok Build details come from secondary or search-summary sources only. Whether Codex CLI, Gemini CLI and Cursor expose PreToolUse-style hooks for read and write interception was not verified today.
- Not reachable: the cursor/agent-trace GitHub repo (403; raw README path 404); per-repo GitHub API (403 under session policy); Devpost search JSON (blocked by this session's auto-mode permission classifier, so today's Devpost crowding was not re-counted).

---

## Q4. Hero demo, per-event angles, and sponsor and judge fit

### Takeaway
One hero moment works everywhere. Four agents work on our own tailnet. Agent B changes `User.id` from int to UUID. Agent A's lease on `User.id` is denied, but A edits a caller anyway from a stale read. The merged build goes red. One click shows: "Agent B's change to `User.id` (commit abc, prompt #14) broke `test_login`. Agent A's caller was written from a read of `models/user.py` taken 38 min before B's change, and A's lease request was denied at 10:43." A replay with enforced leases goes green.

Per event, only the hero wording and the sponsor back end change:
- **KAIROS:** line-level provenance on AWS, answering its commit-authenticity check.
- **DeveloperWeek:** GitKraken git-native provenance and merge safety, Databricks MLflow traces and Genie, an agent on Crusoe.
- **ImpactHack:** cross-vendor control and Agent Trace interop, for Cognition and JetBrains.
- **Campus AI-agent tracks:** the PocketOS-style story plus India's developer scale.

### Cited Findings
**DeveloperWeek 2027** (online, 25 Jan – 11 Feb 2027)
- Round 1 Overall criteria are Progress, Concept ("Does it solve a real problem?") and Feasibility ("Could this become a startup or company?"). In Round 2, sponsors judge their own challenges.
- Nine $1K challenges (Crusoe, Databricks, Spotify, Red Hat ×2 winners, MESCIUS ×2, Descope, Nimble, SerpApi, GitKraken), all "Coming in January 2027". 727 participants on 15 Dec. About 80 judges, including OpenAI and a Meta AI-for-coding PM.
- [Devpost](https://developerweek-2027-hackathon.devpost.com/) (from `cluster5_online.md`; the page returned 403 again today)
- One project may enter many challenges — [Devpost](https://developerweek-2027-hackathon.devpost.com/) (15 Dec notes)
- Crusoe, Databricks and Red Hat were not 2026 DeveloperWeek sponsors. The 2026 Kilo brief judged "utility, code quality, and 'would we actually use this?'" — [Devpost 2026](https://developerweek-2026-hackathon.devpost.com/) (15 Dec notes)
- **GitKraken:** its MCP server exposes a `git_worktree` tool (list or add), installs for Claude Code, Codex CLI, Gemini CLI, VS Code and Cursor, and "confirms actions before they're run" — [GitKraken MCP docs](https://help.gitkraken.com/mcp/mcp-getting-started/); [tools reference](https://help.gitkraken.com/mcp/mcp-tools-reference) (search summaries)
- **Databricks:** native MLflow tracing of Claude Code (`mlflow autolog claude`) — [Databricks docs](https://docs.databricks.com/aws/en/mlflow3/genai/tracing/integrations/claude-code) (search summary)

**KAIROS 2027** (Chennai, 22–24 Jan)
- One Open Innovation track; AWS is "strongly encouraged"; AWS architects sit on the jury. It scores "commit authenticity… author signatures" and bans pre-written business logic. The GitHub POC is due 4 Jan 2027 at 6 PM — [Tracks](https://www.kairos2027.in/tracks); [Rules](https://www.kairos2027.in/rules) (16 Dec council notes)

**ImpactHack 2027** (MLH, Mumbai hub, 13–14 Feb)
- Sponsors include JetBrains, PostHog, Lloyds, Cognition, Databricks and ElevenLabs. There are no tracks yet ("You pick a real-world challenge") — [impact-hack.com](https://impact-hack.com/) (16 Dec notes)
- MLH: "you should not be reusing code from previous projects" — [MLH guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon)
- Cognition is a named partner of the Agent Trace spec — [agent-trace.dev](https://agent-trace.dev/)
- JetBrains' own survey says 58% spend more time reviewing agent code and 46% feel less code ownership — [SD Times](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/)

**Campus and other tracks**
- HackIndia Overdrive (11–12 Feb) has an "AI & AI Agents" track — [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)
- Hackverse (31 Jan – 1 Feb) has T01 AI & Generative Apps, and problem statements arrive at the opening — [Tracks](https://hackverse2027.vercel.app/tracks)
- BeachHack's "The Toolchain" track covers "developer experience… observability… 'Nobody can tell you which lines a model wrote'". BeachHack needs a fourth, female member — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- HACK 2027 (SIMATS, 18–19 Feb) has an AI/ML domain, with problem statements out 1 Jan — [hack2027.in](https://hack2027.in/)
- Hack-Nation 8 (27–28 Feb) allows one challenge per project and needs a public repo. Past partners include OpenAI, Databricks, ElevenLabs, Bright Data, Tavily, Lovable and Cursor — [FAQ](https://hack-nation.ai/faq); [hack-nation.ai](https://hack-nation.ai/)
- DevQuest (22–23 Jan) has "AI & Open Innovation (AI agents, copilots…)" — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- These are all 16 Dec council-note citations; see `council_selection.md`.

**India-relevant evidence for campus juries.** India has 32.0 M GitHub developers (second largest) and added more than 10 M in 2026 — [Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)

### Inferences
**The single demo moment (all events), 90 seconds**
1. **Radar view (10 s).** Four agents run on four tailnet nodes, each a coloured dot on a symbol map of a small FastAPI repo.
2. **Lease denial (15 s).** B's prompt is "migrate user ids to UUID", and B holds the lease on `User.id`. A's prompt is "add login audit". A's attempt to edit `User.id` is denied, and the radar flashes. A goes on to edit the caller `audit.log_login(user.id: int)` from its earlier read.
3. **Speculative merge (15 s).** The merge of all live branches runs, and `test_login_audit` turns red *before* anything reaches main.
4. **"Explain red" (30 s).** One click. Culprit: B's change to `User.id` (commit, prompt #14, model). Victim: A's caller (prompt #9). Context gap: A last read `models/user.py` at 10:05, B wrote it at 10:41, A wrote the caller at 10:44, and A's lease request for `User.id` was denied at 10:43. Suggested fix: "re-read S and rebase A".
5. **Replay (20 s).** Re-run with "deny means block and refresh context". A is forced to re-read, and the merge is green. A counter shows "1 regression prevented, root cause in 4 s vs 11 min manual bisect" (the manual figure comes from our own timed rehearsal; measure it, don't invent it).

**Per-event angle, hero feature and wording**

| Event | What that jury rewards (inferred from criteria and sponsors) | Hero feature | Sponsor back end | Wording |
|---|---|---|---|---|
| KAIROS (AWS jury) | Real AWS architecture; commit authenticity; working POC by 4 Jan | Line-level provenance plus signed event chain: "every line in this repo traces to a human or agent, prompt and model" (run it live on our own KAIROS repo) | Lease table in DynamoDB (conditional writes as the lease primitive); trace archive in S3 (Object Lock for tamper evidence); MCP server on Lambda or Fargate; Bedrock for the "explain red" summary; CloudWatch alarm on red speculative merges. These are design suggestions; confirm service fit | "Open Innovation: trustworthy AI-assisted software delivery. Know who wrote every line, and why it broke." |
| DeveloperWeek (Overall + GitKraken + Databricks + Crusoe) | Progress, real problem, startup feasibility; each sponsor's product doing real work | "Which agent's denied lease preceded the red test", with git-native provenance | GitKraken: worktrees created and listed through the GitKraken MCP or CLI; provenance in git notes; merge-safety gate. Databricks: `mlflow autolog claude` traces plus Black Box events in Delta, then Genie or a Databricks App ("which agent caused the most reds this week?"). Crusoe: one fleet agent on Crusoe managed inference. Re-aim on 25–26 Jan when briefs land | "Air-traffic control and a flight recorder for agent fleets." Lead with Octoverse's 40% figure and CooperBench's −30% |
| ImpactHack (MLH; Cognition, JetBrains, PostHog) | A real-world challenge; sponsor tech; polish; MLH no-reuse rule | Cross-vendor control: Devin, Junie, Claude and Codex under one lease server; Agent Trace export | Cognition: Agent Trace interop (Cognition is a spec partner). JetBrains: Junie or IDE side panel showing lease state; the "58% more review time" stat. PostHog: product analytics on agent events | "Make agent teammates accountable: fewer silent overwrites, faster root cause." Only if a Cognition or JetBrains challenge appears (decide 11 Jan) |
| HackIndia (AI Agents) / DevQuest (AI & Open Innovation) / HACK 2027 (AI/ML) | Impact story, live demo, clarity for non-specialists | The PocketOS-style "agent acted on context it never read" story, then the 90 s demo | Any free stack (SQLite, FastAPI, React) | "AI agents write 40% of PRs; when one breaks the build, Black Box tells you which agent and what it didn't know." Add India's 32 M developers |
| BeachHack Toolchain (needs a 4th member; clashes with DeveloperWeek) | Toolchain and observability; their brief quotes "Nobody can tell you which lines a model wrote" | Line-level attribution plus explain-red | — | Quote the brief back to them |
| Hack-Nation (chosen at kickoff) | One challenge; public repo; partner tech (OpenAI, Cursor, Lovable-type) | MCP lease plug-in that any agent (Cursor, Codex) can join in 1 line | Partner model for "explain red" | "MCP-native traffic control for agent fleets" |
| Hackverse T01 | Commit history checked | Blocked if the idea is at DeveloperWeek (25 Jan – 11 Feb overlap) | — | — |

- **What each jury type rewards:**
  - Sponsor juries (DeveloperWeek round 2, ImpactHack) reward visible use of *their* product doing real work. A Databricks app or Genie space and a GitKraken MCP flow need to appear on screen.
  - The AWS jury rewards a clean architecture diagram with managed services and a cost or scale story.
  - Campus juries reward a human or money story (PocketOS: 9 seconds, two days on stale data) and a live, legible demo. Avoid jargon such as "symbol lease"; say "one agent at a time per function".

### Gaps
- All DeveloperWeek sponsor briefs, ImpactHack challenges, Hack-Nation partners (10 Jan) and challenges (27 Feb), and HACK 2027 problem statements (1 Jan) are unknown. Every sponsor angle above is inferred from products, not briefs.
- The DeveloperWeek Devpost page returned 403 again today, so I could not re-check for brief updates.
- KAIROS's AI-tool policy is still awaiting the team's email reply (per `council_selection.md`).
- AWS service suggestions (DynamoDB conditional writes, S3 Object Lock) come from general knowledge and were not re-verified in AWS docs today. Whether Crusoe's 2027 brief requires a specific model (Nemotron, for example) is unknown.
- GitKraken Desktop's own agent or worktree features for 2026 were not found; only the MCP server is documented.

---

## Q5. Scope (24 h MVP vs 48 h vs 17-day online) and success metrics

### Takeaway
- **24 h:** record, lease and explain-red, for one language (Python) and two agent CLIs.
- **48 h:** add a speculative-merge gate, Agent Trace or git-notes export, cross-machine operation over Tailscale, and the with-and-without-leases replay.
- **17 days (DeveloperWeek):** add sponsor back ends, a planted-conflict benchmark of 30 or more cases, and a CooperBench or ParallACT-style subset.

Measure four things:
- Attribution accuracy on planted regressions (culprit agent, and the context gap).
- Broken merges prevented (Foremerge's 68 of 72 vs 2 of 72 is the public reference).
- Time to root cause against manual bisect.
- Hook overhead and capture coverage.

### Cited Findings
- Foremerge's benchmark format: "two coding agents working at once on colliding tasks broke 68 of 72 merges without coordination and 2 of 72 with Foremerge" — [Foremerge README](https://raw.githubusercontent.com/naw103/foremerge/main/README.md)
- stale measures only failures introduced by combining patches, in three tiers (synthetic interface changes, mined PR pairs, constructed Django-helper tasks) — [arXiv 2609.25396](https://arxiv.org/abs/2609.25396)
- CooperBench offers more than 600 two-agent tasks with expert-written tests — [arXiv 2601.13295](https://arxiv.org/abs/2601.13295)
- ParallACT has complementary and contradictory task pairs and compares against a single-agent oracle — [arXiv 2611.00314](https://arxiv.org/abs/2611.00314)
- ParallelPilot's measures were throughput (+63%), peak concurrent agents supervised (+1), tracking effort, context switching and preference (14/16) — [arXiv 2609.33113](https://arxiv.org/abs/2609.33113)
- Claude Code hooks are blocking: "performance degrades rapidly if you have a lot of plugins that use hooks"; background (fire-and-forget) hooks made "a difference" — [HN 47602986](https://news.ycombinator.com/item?id=47602986)
- librarian already uses a PreToolUse hook on Write, Edit and MultiEdit plus a git pre-commit gate. This shows the hook-based enforcement path works in Claude Code — [librarian README](https://raw.githubusercontent.com/orchestra-dev/librarian/main/README.md)
- `mlflow autolog claude` gives Claude Code traces with no manual hook setup — [Databricks docs](https://docs.databricks.com/aws/en/mlflow3/genai/tracing/integrations/claude-code)

### Inferences
**Scope ladder**

| Slice | 24 h MVP (KAIROS, HackIndia, HACK 2027) | 48 h (ImpactHack-type, Hack-Nation) | 17-day online (DeveloperWeek) |
|---|---|---|---|
| Recorder | Claude Code hooks (PreToolUse and PostToolUse for Read, Edit, Write, Bash) plus a Codex adapter; events (prompt, read with file hash and time, diff, test run) in SQLite through a small ingest API | Third CLI (Gemini or Cursor); secret redaction; hash-chained log | OTel-shaped schema; Delta or MLflow sink; retention policy |
| Lease server (MCP) | tree-sitter symbol index for Python; `claim`, `renew`, `release` with TTL; PreToolUse hook denies conflicting writes | Leases by symbol *and* signature; holder notices when a read goes stale | TS/JS; policy file (human-only paths); Descope or OAuth agent identity if that brief fits |
| Speculative merge | On demand: merge all agent branches in a temp worktree and run pytest | Automatic on every agent commit; status on the radar | GitKraken MCP or CLI worktree flow; PR-check integration |
| Explain red | Failing test → changed symbols (coverage or static call graph) → last writer agent → that agent's reads and denials → template sentence | LLM summary with an evidence list (Bedrock or other); suggested fix | Genie or Databricks App queries over a week of history |
| Provenance | `git notes` per commit (agent, prompt id, model) | Agent Trace JSON export; git-ai-compatible notes | Per-line blame UI |
| Fleet and UI | 2–4 agents on one tailnet; radar plus timeline (React) | Replay with and without leases | Benchmark dashboard; video; docs |

**Success metrics** (targets are ours, to be validated in rehearsal)
- **Attribution accuracy** on a planted-regression benchmark of at least 20 cases at 48 h and at least 30 at 17 days. The cases cover signature change, type change, renamed field, semantic rule change (the stale-style interface or rule change) and a stale-read caller.
  - Top-1 culprit agent: target ≥ 90%.
  - Correct context gap named (stale read, never-read file, or denied lease): target ≥ 80%.
  - Report false attributions.
- **Broken merges prevented.** Run the same colliding task pairs with and without leases and report "X of N without, Y of N with", in Foremerge's format so judges can compare.
- **Time to root cause.** Seconds from red test to named culprit, against a timed manual `git bisect` plus log reading by a teammate unfamiliar with the run.
- **Lease friction.** False-denial rate (denials where the no-lease replay would have stayed green), and median wait time for a denied agent.
- **Overhead and coverage.** Hook latency p95 (target < 50 ms, using non-blocking writes) and % of agent edits captured (hook gaps reported, not hidden, as agent-strace and Foremerge do).
- **Dogfooding.** Number of real conflicts caught while the team builds Black Box with its own four agents. This is an authentic, demo-able number.

### Gaps
- No public baseline exists for "time to root cause" in multi-agent regressions. The manual baseline must be measured by the team.
- CooperBench, ParallACT and stale licences and dataset availability were not checked, so whether their tasks can be reused in a demo is unverified.
- Whether Codex CLI and Gemini CLI hooks can *block* a write (not just observe it) was not verified today. If they cannot, enforcement for those agents falls back to the git pre-commit gate (as in librarian) or the MCP-only protocol.

---

## Q6. Risks and mitigations

### Takeaway
The biggest risks, in order:
1. **Crowding and novelty decay.** Foremerge, librarian, symgraft, Entire and git-ai all exist, and judges may ask "isn't this Foremerge plus git-ai?".
2. **"Just another observability dashboard".** Langfuse, LangSmith and MLflow already trace Claude Code.
3. **Weak real-world frequency.** stale found 1 real interference in 834 runs, and only 16% of users run coordinated agents.
4. **Dependence on agent hooks**, which are blocking, vendor-specific and uneven across CLIs.
5. **Prompt privacy and secrets in recordings.**
6. **Event rules:** fresh code at each event, commit-authenticity checks, AI disclosure.

Each has a concrete mitigation.

### Cited Findings
- **Crowding:** Foremerge has 411★ and v1.0; librarian (Dec 2026) and symgraft (Dec 2026) do symbol leases; git-ai has 3,070★ and Entire 5,419★ for recording — [Foremerge](https://github.com/naw103/foremerge); [librarian](https://raw.githubusercontent.com/orchestra-dev/librarian/main/README.md); [symgraft](https://raw.githubusercontent.com/seedfunded/symgraft/main/README.md); [git-ai](https://github.com/git-ai-project/git-ai); [Entire](https://github.com/entireio/cli)
- **Observability incumbents:** Langfuse and LangSmith trace Claude Code through hooks or plugins, and MLflow through `mlflow autolog claude` — [Langfuse](https://langfuse.com/integrations/developer-tools/claude-code); [LangSmith](https://docs.langchain.com/langsmith/trace-claude-code); [Databricks](https://docs.databricks.com/aws/en/mlflow3/genai/tracing/integrations/claude-code)
- **Frequency:**
  - Only one interference among 834 runs on mined Django pairs — [arXiv 2609.25396](https://arxiv.org/abs/2609.25396)
  - 16% use overlapping or coordinated agents and 68% prefer single-agent setups — [Stack Overflow pulse](https://stackoverflow.blog/2026/05/27/agents-on-a-leash-agentic-ai-remains-mostly-monitored-at-work)
- **Locks can stall a fleet:** Foremerge "never locks a file… because a single crashed agent would then stall the whole fleet" — [Foremerge README](https://raw.githubusercontent.com/naw103/foremerge/main/README.md)
- **Declared intent is guesswork:** "we don't know in advance what we will need to change in our current task" — [HN 49789356](https://news.ycombinator.com/item?id=49789356)
- **Hooks:** they are blocking and degrade performance, but they carry more detail than OTel — [HN 47602986](https://news.ycombinator.com/item?id=47602986). librarian's enforcement depends on Claude Code's PreToolUse hook — [librarian README](https://raw.githubusercontent.com/orchestra-dev/librarian/main/README.md). Zero-cooperation enforcement (LD_PRELOAD) is only a prototype, created today — [GitHub search](https://github.com/search?q=symbol+lease+agents&type=repositories)
- **Privacy:**
  - Half of developers hesitant about autonomous agents cite data privacy and security — [SD Times](https://sdtimes.com/softwaredev/state-of-developer-ecosystem-report-2026/)
  - agent-strace redacts secrets and writes "privacy-minimized" evidence packets — [agent-strace README](https://raw.githubusercontent.com/Siddhant-K-code/agent-trace/main/README.md)
  - EU log-retention duties of at least six months, for high-risk systems — [IAPP](https://iapp.org/news/a/the-eu-ai-act-deadline-moved-the-record-keeping-obligation-did-not)
- **Platform absorption and lock-in:** Claude Code agent teams already lock task claims and advise file ownership; Agent HQ gives admins agent controls — [Claude Code docs](https://code.claude.com/docs/en/agent-teams); [GitHub blog](https://github.blog/news-insights/company-news/pick-your-agent-use-claude-and-codex-on-agent-hq/)
- **Provenance is not correctness:** valid SLSA L3 provenance shipped a worm (Mini Shai-Hulud) — [CSA note](https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-package-registry-systemic-risk-20260623/)
- **Event rules:** KAIROS scores commit authenticity and bans pre-written business logic; Hackverse checks commit history; MLH bans code reuse; DeveloperWeek says "build apps from scratch" — [KAIROS rules](https://www.kairos2027.in/rules); [Hackverse FAQ](https://hackverse2027.vercel.app/faq); [MLH guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon); [DeveloperWeek instructions](https://docs.google.com/document/d/e/2PACX-1vTczA7eXTZP2fhHCfBAoOO-YGiq5zDNg9XO7OtEp-zm29tjG4beMWKoE9MBq6MkmJkydl3vSehtwofL/pub) (16 Dec notes)

### Inferences
| Risk | Severity | Mitigation |
|---|---|---|
| "Isn't this Foremerge / librarian / git-ai?" | High | Put a slide with the capability matrix from Q3. Lead with explain-red, the context-gap join that none of them claims. Interoperate (Agent Trace export, git-ai notes) rather than compete. Credit Foremerge's benchmark format |
| "Another observability dashboard" | High | Show no generic token or latency charts. The UI has three views: radar, lease log, explain-red. Every screen answers "who broke it and what did they not know" |
| Pain looks rare (stale: 1 of 834) | Medium | Quote the honest framing: rare today in reviewed human PRs, but 97% on controlled tasks, and multi-agent daily users (77–85% daily) are the growth segment. Show dogfooding numbers from our own four agents |
| Leases stall agents (crash, deadlock) | Medium | TTL plus renew-on-activity; a denial returns "who holds it, until when, and the fresh definition". A denied agent re-reads and re-plans rather than waits. Make "warn" mode configurable (Foremerge-style) |
| Hooks needed for every agent | Medium | Claude Code first (proven by librarian); Codex and others through an MCP-only protocol plus a git pre-commit gate as a universal backstop. Non-blocking logging hooks; blocking only for the lease check |
| Prompt and secret leakage | Medium | Redact secrets at capture; store prompts on the team's own tailnet node by default (no SaaS); hash file contents, not full copies; per-project opt-in. Disclose in the README |
| Vendor absorption (Anthropic, GitHub, OpenAI ship native locking) | Medium, long-term | Hackathon horizon is 2 months, so it's fine. Pitch as cross-vendor and neutral; the attribution layer stays useful even if leases become native |
| Scope blow-up in 24 h | High at 24 h events | Freeze the 24 h slice (Python only, 2 CLIs, SQLite, template explanation). Make the planted demo repo and conflict scripts part of the reusable *spec*, but write them fresh at each event per the rules |
| Code-reuse and authenticity rules | High (disqualification) | New repo per event; commits only during the event window; Black Box itself records the provenance of our build (a feature, not a liability); disclose AI use in the README |
| Public galleries reveal earlier versions | Low–medium | Change the hero feature and deck per event (per the `council_selection.md` sequencing rules) |

### Gaps
- No legal review of storing third-party model outputs and prompts. EU retention rules apply to high-risk systems, which coding agents are not; this is noted only as framing.
- No measurement yet of real hook latency on the team's machines; this must be measured in the first build hours.
- **Could not open (consolidated list):**
  - DeveloperWeek 2027 Devpost page (403 today)
  - The Register's Stack Overflow 2026 article (redirect to a tollbit gateway)
  - Visual Studio Magazine's Octoverse article (403)
  - Tom's Hardware article body (headline only)
  - cursor/agent-trace GitHub repo (403) and its raw README (404)
  - Per-repo GitHub REST API (403 under session policy, so stars and descriptions come from the search API, and READMEs from raw.githubusercontent.com)
  - Devpost search JSON (blocked by this session's auto-mode classifier today)
  - OTel GenAI agent-spans page (moved; the new repo was not opened)
  - Reddit and X (403 and login wall on 16 Dec; not retried)
- **Seen only as search summaries:**
  - PocketOS coverage (Fast Company, TechSpot, AIID, Computing, heise)
  - JetBrains August adoption blog and ITmedia
  - Stack Overflow 2025 trust figure and the 2026 78.7% attribution figure
  - InfoQ and Thoughtworks on Agent Trace
  - SLSA v1.2 and the CSA worm note
  - JFrog
  - Codex app, Agent HQ, Conductor and Grok Build details
  - Langfuse, LangSmith and MLflow docs
  - GitKraken MCP docs
