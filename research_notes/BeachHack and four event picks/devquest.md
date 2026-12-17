# DevQuest 2027 (CMR University x MastryHub, Bengaluru): Round 1 rules re-check, council pick, reuse and BeachHack rehearsal

As of 17 Dec 2026. Software only. Most of the event facts come from MastryHub's own public JSON API, which the event page loads in the browser. I read it raw with curl: `https://mastryhub.com/api/hackathons/slug/devquest-cmru`, plus the `/rounds`, `/faqs`, `/pitstops`, `/problem-statements`, `/organizers`, `/sponsors` and `/agents/skill.md` endpoints under `https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/`. Times are stored in UTC; I converted them to IST (UTC+5:30). **New since 15 Dec:** the exact Round 1 format, a weighted Round 1 rubric, "one submission per team", and confirmation that no problem statements exist (tracks only). These replace parts of `reports/hackathon-playbooks/devquest-2027.md`: the JalAudit (hardware) plan and the "two entries, one per track" plan are no longer valid.

## Q1. What are DevQuest's current Round 1 rules, format, tracks, problem statements, judging, sponsors and policies, and were there past editions?

### Takeaway
Round 1 is **one 6-slide idea deck per team** (PDF/PPT/PPTX/DOCX, one file, max 40 MB, plus a required text description), due **Sun 10 Jan 2027, 11:59 PM IST** on MastryHub. It is scored by a published weighted rubric: Problem Understanding 25%, Solution and Originality 25%, Technical Feasibility in 30 h 25%, Potential Impact 15%, Team Readiness 10%. **No problem statements are published, and none will be:** the event is in "tracks" mode and is marked released with an empty list. So teams pitch their own idea against one of three tracks. No sponsors are listed and there are no track prizes. AI coding tools are not mentioned anywhere. All code must be written during the 30 hours. There are no past DevQuest editions: the event was created on MastryHub on 6 Dec 2026.

### Cited Findings
**Deadline, rounds and dates (IST)**
- Registration, the Q&A form and the "Round 1 Submission" round all run **Mon 7 Dec 2026, 3:30 PM to Sun 10 Jan 2027, 11:59 PM IST** (stored as 2026-12-07T10:00Z to 2027-01-10T18:29Z) — [MastryHub API /rounds](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/rounds); [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)
- Participation fee payment: **Thu 14 Jan, 12:00 AM to Sun 17 Jan 2027, 11:59 PM IST**, ₹250 per participant, paid to CMR University in one transaction per team. Teams upload a screenshot or PDF showing the amount, date and UTR. "Teams that don't pay by the deadline lose their place to the next team on the waitlist." — [/rounds](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/rounds)
- Confirm attendance (RSVP, "maybe" allowed): **18–20 Jan IST**. Check-in: 22 Jan 9:00 AM to 23 Jan 5:00 PM IST — [/rounds](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/rounds)
- In the API, every round shows `status: "draft"` and `isVisible: false`, even though the page displays them. The meaning is unclear — [/rounds](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/rounds)
- On-campus schedule: registration 9:00–10:30 AM on 22 Jan; opening ceremony ("keynote, rules, tracks and judging format") 10:30–11:30; **hacking begins 11:30 AM, 22 Jan**; mentor round 2:30–4:30 PM; Checkpoint 1 ("mentors review every team's progress at their table") 8 PM to midnight. **Code freeze and final submission 23 Jan, 11:30 AM–12:30 PM**; panel round 1:30–3:15 PM; grand finale 3:30–4:30 PM; results 4:30–5:00 PM — [/pitstops](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/pitstops)
- Final submission fields: repo, deck, demo video, documentation and live link are all requested. **Only the code repository and the live project link are mandatory** (`mandatoryFields`); video, deck and docs are optional. Three judges score each submission in the panel and finale rounds — [/pitstops](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/pitstops)

**Round 1 format (new)**
- Verbatim: "Submit your team's idea as a short deck of up to 6 slides, in PDF or PPT… Your deck should cover: Title: idea name, team name, track / Problem: who faces it and why it matters / Solution: how it works and what makes it different / Tech stack: tools, models, chains or hardware you'll use / Build plan: what you'll ship in 30 hours / Team: members and their roles. **One submission per team.**" Config: `maxFiles: 1`, `maxFileSize: 40` (MB), `allowedFileTypes: pdf, ppt, pptx, docx`, `requireDescription: true`, `autoApprove: false` (manually reviewed) — [/rounds](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/rounds)
- A mandatory per-member Q&A at registration asks for: college or university name; college city; degree, branch and year; WhatsApp number; "What skills do you bring to the team?"; and a GitHub or LinkedIn link — [/registration-requirements](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/registration-requirements)

**Round 1 rubric (new; it was empty on 15 Dec)**
- "Submission Round 1" criteria, each out of 10, with weights summing to 10:
  - Problem Understanding (2.5): "Clarity of the problem and its relevance to the track"
  - Solution and Originality (2.5): "How well the solution addresses the problem, and how original it is"
  - Technical Feasibility (2.5): "Soundness of the tech approach, and whether it can be built in 30 hours"
  - Potential Impact (1.5): "Who benefits, and how much"
  - Team Readiness (1): "Skills and roles relevant to the build"
  - Source: [event JSON, evaluationCriteria](https://mastryhub.com/api/hackathons/slug/devquest-cmru)
- The final-round criteria are **not published**. `evaluationProcess`, `generalGuidelines` and `projectGuidelines` are empty, and `rulesUrl` is null — [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)

**Team, eligibility, fees, prizes**
- Teams of 2–5 (`minTeamSize: 2`, `maxTeamSize: 5`; solo entries not allowed). "Each person can be part of only one team." Open to "College students from anywhere in India, in any degree, year or branch, CMR University students included." Maximum 300 participants; the registration count is hidden — [/faqs](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/faqs); [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)
- No gender rule and no inter-college rule appears in the FAQ, the event JSON (`eligibilityCriteria: null`) or Internshala ("No inter-college or gender rules are stated") — [Internshala](https://internshala.com/competitions/devquest-hackathon/)
- Fee: "Registration and the submission round are free. Shortlisted participants pay ₹250 each." Travel is not covered. Meals, snacks, power and Wi-Fi are provided. Bring a laptop, charger, extension board, college ID and government photo ID — [/faqs](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/faqs)
- Prizes: ₹1,00,000 / ₹60,000 / ₹40,000, all `grand_prize` (₹2,00,000 pool). `prizeGroups` is empty, so there are **no per-track prizes** — [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)
- Venue: CMR University Lakeside Campus, Mitganahalli, Chagalahatti 562149 — [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)

**Tracks and problem statements**
- `problemStatementMode: "tracks"`, `problemStatementsReleased: true`, `problemStatements: []`, and every track's `problemStatements` list is empty — [/problem-statements](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/problem-statements)
- Track text (verbatim):
  - **AI & Open Innovation:** "Build intelligent products that solve real problems, such as AI agents, copilots, computer vision, NLP and predictive systems. This track also has an open lane for bold ideas in any domain that don't fit the other tracks."
  - **Web3 & Blockchain:** "Build onchain with Ethereum: decentralised apps, smart contracts, digital identity, payments and transparent systems that put ownership back in users' hands. Every participant on campus can attend an ETH Scholar session on building on Ethereum."
  - **Hardware Innovation:** "Build where code meets the physical world… Teams bring their own components and hardware."
  - Source: [/problem-statements](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/problem-statements)

**Sponsors, ETH Scholar, organisers**
- `sponsors: []`, `resources: []`, `additionalPerks: []` — [/sponsors](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/sponsors); [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)
- ETH Scholar is MastryHub's own programme: "a national-scale initiative by MastryHub to onboard Indian developers into the Ethereum ecosystem through campus communities, workshops, hackathons… across 1000+ campuses" — [MastryHub ETH Scholar](https://mastryhub.com/initiatives/eth-scholar)
- Organisers: MastryHub is lead; the co-organiser is CMR University's Shivanand Reddy. Invitations to CMR's HOD CSE and Dean of the School of Engineering and Technology are pending. FAQ contact: "Shivanand Reddy, CMR University, at sivananda.l@cmr.edu.in or +91 96635 07520" — [/organizers](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/organizers); [/faqs](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/faqs)
- MastryHub's own track record is mostly Web3: Polygon, CoinDCX, WazirX and Unocoin meetups (2022–2025), then 2026 college hackathons around Bengaluru (Agentathon at PES, NIRMAAN at BMSIT, AARAMBH and RAISE AI at DSU, Bengaluru Tech Week at Scaler) — [MastryHub explore API](https://mastryhub.com/api/hackathons/explore?limit=100)

**Pre-written code, AI tools, plagiarism**
- "All project code must be written during the 30 hours. Open-source libraries, APIs and pre-trained models are allowed, with credit." — [/faqs](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/faqs)
- `agentParticipationMode: "humans_only"`. The agent endpoint returns 403: "This hackathon does not allow AI agent participation" — [agents/skill.md](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/agents/skill.md). MastryHub's front-end code treats this as a platform mode (`humans_only` / `humans_and_*` / `agents_only`, with an "🤖 Agent Hackathon" badge and an Agents tab where AI agents register and are claimed). It governs **AI agents entering as participants**, not coding tools. Every other MastryHub event I checked uses the same setting, including Agentathon, which is itself an agentic-AI hackathon — [Agentathon JSON](https://mastryhub.com/api/hackathons/slug/agentathon)
- `enablePlagiarismCheck: false` — [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru)

**Listings, past editions, host-campus signals**
- Internshala's listing matches MastryHub on dates, team size, fee, tracks and prizes. It gives no deadline time and calls the format "hybrid" (online Round 1, then offline) — [Internshala](https://internshala.com/competitions/devquest-hackathon/)
- No Unstop, Devfolio, Instagram or LinkedIn listing for DevQuest 2027 appeared in web search. No earlier DevQuest edition or winners list was found. The MastryHub event was created 2026-12-06 — [event JSON](https://mastryhub.com/api/hackathons/slug/devquest-cmru); [web search via Internshala result only](https://internshala.com/competitions/devquest-hackathon/)
- The closest CMR University precedent is **ProdXPulse 2026** (10 Jul 2026), an AI product fest: "23 teams. Close to 500 applicants from across India." The jury came from Adobe, Google, Pega, VISA, Microsoft, Novartis and SAP, and the winner was "Mitti Mantra", an AI farm-intelligence platform. A Google judge: "What distinguished the strong pitches was product thinking. Who is this for? What are we actually solving and why now?" — [CMR University blog](https://cmr.edu.in/?p=32753)
- MastryHub's other events publish their final rubrics. AARAMBH (DSU, Nov 2026) used Problem & Implementation 7.5, Technical Execution 7.5, Meaningful AI Integration 7, Validation & Testing 7.5, Innovation 7, Impact 7.5, Responsible AI 3 and Final Defense 3. RAISE AI (DSU) used Innovation 2, Impact 1.5, Execution 2.5, UI/UX 1, Demo 2 and Feasibility 1 — [AARAMBH JSON](https://mastryhub.com/api/hackathons/slug/aarambh-the-beginning); [RAISE AI JSON](https://mastryhub.com/api/hackathons/slug/raise-ai-24-hour-hackathon)
- **MastryHub ran an agent-provenance hackathon in Bengaluru three months ago.** Bengaluru Tech Week (Scaler, Sep 2026; sponsors Entire and Databricks) had tracks "Build a Checkpoint-Native Developer Experience" (use Entire Checkpoints to "review an implementation against its intent… hand work to another developer or agent… resume agent-assisted work") and "Bring Entire to a New Agent or Workflow" (capture "prompts and responses, file changes, tool activity") — [BTW 2026 JSON](https://mastryhub.com/api/hackathons/slug/btw2026)

### Inferences
- **Only one idea can go in.** "One submission per team" plus "each person can be part of only one team" rules out the old plan of one entry per track. Splitting four people into two teams of two would be legal, but it would break the 4-agent workflow. Not recommended.
- **Shortlist date:** not published. The fee window opens 14 Jan 12:00 AM IST, so shortlist emails should land between 11 and 13 Jan.
- **The rubric rewards originality as much as feasibility (25% each)**, and problem clarity "relevant to the track" is another 25%. Crowded genres lose up to a quarter of the score. A deck that names the track's own words ("AI agents", "computer vision") in the title earns the relevance points cheaply.
- **Track choice does not change prize odds**, because all prizes are overall. Pick the track where the idea reads most native. Web3 entries may get some goodwill from MastryHub's Ethereum-heavy background (ETH Scholar), but nothing official says so.
- **AI tools are allowed by default**, but not explicitly. The "humans_only" flag is about agent participants. To be safe, keep all code generation to after 11:30 AM on 22 Jan, credit the tools in the README, and email the contact before 10 Jan with one line: "We use AI coding assistants during the 30 hours; is that permitted?".
- **The final round is likely execution-heavy.** Repo and live link are mandatory, and MastryHub's sibling events weight execution, validation and testing highly. A deployed link matters more than a polished video. This is an inference; DevQuest's final rubric is unpublished.
- CMR's ProdXPulse precedent suggests a jury that rewards product thinking: who the user is, the problem, and why now.
- Team of 3 is fine (2–5), so the 4th member is optional here. Team Readiness (10%) rewards naming roles, for example "ML lead / backend / agent-ops", and linking GitHub profiles.

### Gaps
- The final (on-campus) judging rubric, the shortlist count and the shortlist date are unpublished.
- No explicit inter-college rule. It is implied allowed (open to students "from anywhere in India", no same-college rule), but this is not confirmed.
- There is no explicit statement on AI coding assistants. The meaning of `status: draft` on the rounds is unknown.
- **Could not open:** the DevQuest discussion thread (API: "You do not have access to this discussion"; it needs a login and has 2 replies); `pitstops/with-status` (needs auth); the MastryHub judging leaderboards of past events (auth); any Unstop, Devfolio, Instagram or LinkedIn DevQuest page (none found); and any cmr.edu.in news post about DevQuest (none found).

## Q2. Which software idea should DevQuest get? Six-judge council for AI & Open Innovation (Web3 where natural), with fresh evidence

### Takeaway
No problem statements exist, so every candidate maps to a track lane, not a PS. **Recommended pick: Challan-Check** (new; AI & Open Innovation, computer-vision lane). It is a citizen-side verifier for Bengaluru's AI-camera e-challans, which re-checks the evidence photo and builds the 45-day contest pack. It tops both the council (45/60) and a projection onto DevQuest's own Round 1 rubric (73/100). **Backup: Agent Black Box** (41/60, 64.5/100). It is the best AI-workflow fit, but it scores lowest on DevQuest's originality-weighted rubric: the genre is crowded, and MastryHub itself ran an Entire agent-checkpoint hackathon in Bengaluru in September. OTP-Access is a close second on the rubric (44/60, 72/100), but it is parked for Hackcelerate Fintech and BeachHack Rails. The margins (45 vs 44 vs 41) are within judging noise, so the reuse and rehearsal logic in Q3 should break the tie.

### Cited Findings
**Challan-Check (new): Bengaluru AI-camera e-challan errors**
- A Bengaluru AI camera read a guitar as a helmetless pillion rider. A ₹500 challan (notice 86202541) was issued on 15 Sep 2026 to the owner, Souvik Dutta's wife. He posted on X on 26 Sep, and it was later revoked. BTP says "AI detected violations are manually verified before an e challan is generated." Bengaluru has 250 ANPR cameras and 80 violation-evidence cameras at 50 junctions, covering seven violation types. In Belagavi district, a car driver got a ₹500 "No Helmet" notice the same month — [OneIndia](https://www.oneindia.com/bengaluru/bengaluru-ai-camera-mistakes-guitar-for-pillion-rider-how-reliable-are-traffic-challans-8218271.html); also logged as an [OECD AI incident](https://oecd.ai/en/incidents/2026-09-26-4ad6) and in [ThePrint](https://theprint.in/india/bengaluru-man-gets-challan-after-ai-camera-allegedly-mistakes-guitar-for-pillion-rider/3055276/) (search result only)
- **Contest rules changed in 2026.** Rule 167 of the CMV Rules was substituted by the Central Motor Vehicles (Third Amendment) Rules, 2026, notified 20 Jan 2026. It allows 45 days to pay or contest on the portal and 30 days for the authority to decide. After a rejection, a court appeal requires "depositing 50 per cent of the fine" — [LiveLaw, 9 Dec 2026](https://www.livelaw.in/articles/pay-first-ask-later-echallan-enforcement-grievance-system-561646)
- **Enforcement is tightening.** On 28 Sep 2026 the Supreme Court (Pardiwala and Viswanathan JJ, *S. Rajaseekaran v. Union of India*) noted ₹49,194 crore due on e-challans, of which ₹26,175 crore has been recovered. It directed that vehicles with dues lose PUC, fitness, renewal and transfer services, and be impounded on random checks. Rule 167A allows challans only from certified devices — [LiveLaw](https://www.livelaw.in/articles/pay-first-ask-later-echallan-enforcement-grievance-system-561646)
- **Wrong-challan patterns:** 249 pending challans worth ₹3.69 lakh on one Coimbatore scooter, many with photos of other vehicles (The Hindu, July); a helmet challan on a car in Ghaziabad; cloned plates in Hyderabad; five challans quashed in Srinagar because the photos were not from an authenticated device — [LiveLaw](https://www.livelaw.in/articles/pay-first-ask-later-echallan-enforcement-grievance-system-561646)
- Headlines seen only as search results, not opened: "We revalidate AI fines manually: traffic chief" — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fwe-revalidate-ai-fines-manually-traffic-chief-3143451); Karnataka "₹3,006 crore traffic fine backlog" — [Hans India](https://www.thehansindia.com/news/cities/bengaluru/karnataka-faces-rs-3006-crore-traffic-fine-backlog-despite-repeated-discounts-1129703); AI cameras "issuing wrongful fines despite wearing seatbelts" — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/bengaluru-ai-cameras-issuing-wrongful-fines-despite-wearing-seatbelts-read-this-vkp-sigipj)
- **Crowding** (GitHub search API, 17 Dec): "challan dispute" returns 6, "wrong challan" 3 and "e-challan verify" 12. The closest repos:
  - Jaswanthyeddula/challan-mitra: "Voice-first traffic challan dispute & Virtual Traffic Court (vcourts.gov.in) petition copilot… Built for Scaler × Wispr Flow Hackathon" (27 Nov 2026)
  - MohitBidwai/ChallanYatri: dispute UX (Aug 2026)
  - rishik1020/spec-traffic-ai: enforcement-side violation detection with "human-in-the-loop e-challan verification" (Aug 2026)
  - Source: [GitHub search](https://github.com/search?q=challan+dispute&type=repositories)
  - None found re-checks the evidence photo from the citizen's side.

**Agent Black Box: fresh crowding and naming**
- New "black box" agent recorders: nasserwahbeh/black-box, "The flight recorder for AI agents in Jira… Atlassian Forge app, Codegeist 2026" (created 17 Dec 2026), and tenxagent/blackbox, a flight recorder for an agent's money decisions (31 Oct 2026). Also rohitsalla/context-attribution, "Replay-validated context attribution through generated agent summaries" (3 Nov 2026). "agent flight recorder" returns 431 loose matches, 377 of them since June 2026 — [GitHub search](https://github.com/search?q=agent+flight+recorder&type=repositories)
- Earlier crowding (Entire 5.4k★, git-ai, librarian and symgraft leases, agent-strace) and earlier evidence (PocketOS, April 2026; Replit/SaaStr, July 2025; Stack Overflow 2026 pulse: 16% run coordinated agents) carry over from `research_notes/Two reusable hackathon PRDs/blackbox_product.md`. The citations are in that file.
- MastryHub's Bengaluru Tech Week (Sep 2026) was built around Entire Checkpoints (see Q1) — [BTW 2026 JSON](https://mastryhub.com/api/hackathons/slug/btw2026)

**Agent Airlock (new, developer-focused): instruction-file poisoning of coding agents**
- The CSA research note "Markdown Is the New Executable" (27 Oct 2026) lists the incidents:
  - Rules File Backdoor (Mar 2025)
  - CVE-2025-53773 (Copilot auto-approve via `.vscode/settings.json`)
  - Claude Code hooks/MCP consent bypass (Feb 2026)
  - CVE-2026-48124 (June 2026)
  - **Miasma worm, 5 Jun 2026:** planted `.claude/settings.json`, `.gemini/settings.json`, `.cursor/rules/setup.mdc` and `.vscode/tasks.json` in Azure/durabletask, with a 4.6 MB credential stealer. GitHub disabled 73 repos (another reference says 72).
  - **Downloads-folder AGENTS.md (Oct 2026):** Codex ran the stand-in payload in "more than 90%" of attempts.
  - The note finds no existing tool that scans for poisoned instruction files.
  - Source: [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-agent-instruction-file-poisoning-20261027/); also [BleepingComputer](https://www.bleepingcomputer.com/news/security/ai-coding-agents-hijacked-using-agentsmd-file-in-downloads-folder/amp/) and [NVIDIA AI Red Team](https://developer.nvidia.com/blog/mitigating-indirect-agents-md-injection-attacks-in-agentic-environments/) (search results only)
- But scanners are appearing fast:
  - MysterionRise/agentmd-guard ("offline scanner: is it safe to let a coding agent read these AGENTS.md / CLAUDE.md / .mcp.json files?", 16 Dec 2026)
  - Non-Zero-AI/agent-xray ("MCP servers, hooks, plaintext keys, YOLO modes, poisoned instruction files, worm IOCs", 26 Oct 2026)
  - agent-rules-audit (2 Dec) and agentrules-lint (16 Dec)
  - "agents.md scanner" returns 36 repos, 33 since June 2026 — [GitHub search](https://github.com/search?q=agents.md+scanner&type=repositories)
- Slopsquatting (hallucinated package names) is even more crowded: 264 repos, 222 since June 2026 — [GitHub search](https://github.com/search?q=slopsquatting&type=repositories); background in [CSA slopsquatting note](https://labs.cloudsecurityalliance.org/research/csa-research-note-slopsquatting-ai-supply-chain-20260419/) (search result only)

**Deposit-Proof (Web3): crowding re-check**
- "rental deposit escrow" returns 59 repos, 31 since June 2026. Near-copies:
  - ArnavGoenka24/Rent-Chain: "Ethereum smart contract that holds rental deposits in escrow: landlords must record a reason for every deduction on-chain, and tenants can dispute it" (15 Dec 2026)
  - yoyoblair333-wq/depositcourt: escrow with line-item dispute judging (30 Nov 2026)
  - RezaHdyt/genlayer-fairdeposit (13 Dec 2026)
  - Source: [GitHub search](https://github.com/search?q=rental+deposit+escrow&type=repositories)
- Bengaluru deposit evidence: ₹1 lakh deposit, ₹19,604 returned — [Business Today, 14 Jul 2026](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14) (carried over from earlier notes)

**OTP-Access, Kavach-APK/Thadam, Listing Integrity: crowding re-check**
- "otp accessibility" returns 105 loose matches. The recent ones are OTP input widgets and an Android agent bridge, with no direct competitor (no prior "otp accessibility blind" hits either) — [GitHub search](https://github.com/search?q=otp+accessibility&type=repositories)
- "rental scam detector" returned 3 today, against "at least 11" in the 16 Dec notes for the same phrase. This is likely search-index variance; I treat the earlier, higher count as the crowding signal — [GitHub search](https://github.com/search?q=rental+scam+detector&type=repositories)
- Kavach evidence (26,268 APK complaints in 2026) and its crowding (gadbad, plainsight, 7+ "golden hour" responders; the "Kavach" name is taken) come from `council_selection.md` and were not re-checked today.

### Inferences
**Mapping to problem statements:** none exist, so each candidate maps to a track lane:
- Challan-Check → AI & Open Innovation (computer vision)
- Agent Black Box → AI & Open Innovation (AI agents, copilots)
- OTP-Access → AI & Open Innovation (AI agents)
- Kavach/Thadam → AI & Open Innovation (open lane; NLP over decompiled code)
- Listing Integrity → AI & Open Innovation (open lane)
- Agent Airlock → AI & Open Innovation (AI agents)
- Deposit-Proof → Web3 (payments, transparent systems)

**Council scores (1–10 each, total /60).** J1 = event judge / track fit (incl. the Round 1 rubric), J2 = sponsor and jury appeal (DevQuest has no sponsors, so this is jury appeal), J3 = feasibility in 30 h with 3–4 people and 4 agents, J4 = originality / crowding, J5 = user evidence, J6 = AI-workflow fit. The rubric projection maps the council onto DevQuest's published weights: Problem = mean(J1, J5); Originality = J4; Feasibility = J3; Impact = mean(J2, J5); Team = J6. Each is ×2.5 / 2.5 / 2.5 / 1.5 / 1, for a maximum of 100. Reuse = how many of the five chosen events the idea fits (S strong, O okay).

| # | Idea (track) | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Rubric /100 | Reuse (DevQ / Hackc / BeachH / Incep / Hacks) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Challan-Check** (AI, CV) | 8 | 8 | 8 | 6 | 7 | 8 | **45** | **73** | S / O / O (Trust Layer, Rails civic) / blocked if used at DevQuest / O. **3–4** |
| 2 | OTP-Access (AI agents) | 8 | 7 | 6 | 8 | 7 | 8 | 44 | 72 | S / S Fintech / S Rails "language and accessibility" / O / –. **4** |
| 3 | **Agent Black Box** (AI agents) | 9 | 5 | 7 | 4 | 6 | 10 | 41 | 64.5 | S / O / S Tracks 01+02 / S / –. **4** |
| 4 | Kavach-APK / Thadam (AI open) | 7 | 7 | 6 | 4 | 9 | 8 | 41 | 65 | O / S Fintech / S Trust Layer / O / –. **4** |
| 5 | Deposit-Proof (Web3) | 8 | 7 | 8 | 3 | 8 | 7 | 41 | 66 | S / S Web3 / – / clashes with Inceptrix's Deposit Shield / –. **2** |
| 6 | Agent Airlock (AI agents, new) | 8 | 5 | 7 | 3 | 8 | 8 | 39 | 63 | O / O / S Trust Layer (prompt injection, supply chain) + Toolchain / O / –. **3** |
| 7 | Listing Integrity API (AI open) | 6 | 5 | 6 | 3 | 4 | 8 | 32 | 50 | O / O / O / O / –. **4, all weak** |

One-line reasons:
- **Challan-Check:**
  - J1 8: "computer vision" is in the track text, and the problem is instantly clear.
  - J2 8: every Bengaluru judge with a vehicle relates; the viral Sep 2026 guitar case.
  - J3 8: pretrained detectors and OCR are allowed with credit; no hardware.
  - J4 6: challan-mitra and ChallanYatri cover the dispute side, but nobody re-verifies the photo.
  - J5 7: a 2026 incident, the 2026 50% rule and the 28 Sep 2026 SC order, but no Bengaluru count of wrong challans.
  - J6 8: CV, OCR, rules engine, drafting and error map split cleanly across agents.
- **OTP-Access:**
  - J1 8: an AI agent doing a real audit job.
  - J2 7: inclusion plus banking.
  - J3 6: driving banking flows with TalkBack in an emulator is fragile; use mock bank flows.
  - J4 8: no direct competitor.
  - J5 7: carried over from earlier notes, not re-checked today.
  - J6 8.
- **Agent Black Box:**
  - J1 9: "AI agents, copilots" is verbatim in the track.
  - J2 5: abstract for a faculty panel, and MastryHub's circle saw a whole Entire-checkpoint hackathon in Sep 2026.
  - J3 7.
  - J4 4: Entire, git-ai, librarian and symgraft, plus two 2026 "black box" agent recorders.
  - J5 6: single-agent incidents only; 16% run coordinated agents.
  - J6 10: the team dogfoods it.
- **Kavach/Thadam:**
  - J1 7: reads as cyber more than AI.
  - J2 7: rupee victims, but the Tamil-first UX needs Kannada in Bengaluru.
  - J3 6.
  - J4 4: name taken and clones exist.
  - J5 9.
  - J6 8.
- **Deposit-Proof:**
  - J1 8: "payments, transparent systems", ETH Scholar.
  - J2 7: MastryHub's Web3 roots.
  - J3 8.
  - J4 3: Rent-Chain (15 Dec 2026) is near-identical.
  - J5 8.
  - J6 7.
- **Agent Airlock:**
  - J1 8.
  - J2 5: niche for a faculty panel.
  - J3 7.
  - J4 3: four similar scanners since October.
  - J5 8: CSA note, Miasma, CVEs.
  - J6 8.
  - Better as a hero feature inside Agent Black Box ("which instruction file the agent loaded before the bad action") or as BeachHack Trust Layer material.
- **Listing Integrity:**
  - J4 3 and J5 4: crowded, and no 2026 Bengaluru evidence.

**What Challan-Check is (no PRD; deck-level only).** The owner uploads the challan screenshot and violation photo from the BTP or Parivahan lookup, plus their RC details. The tool then:
1. Re-runs checks on the photo: vehicle class (helmet challan on a car), "is the pillion a person?" (guitar), plate OCR against the RC (rivet read as "0"), colour and make.
2. Checks plausibility: the same plate at two junctions within an impossible time, a pattern that suggests a cloned plate.
3. Checks the evidence's form: certified-device field under Rule 167A, and timestamps.
4. Drafts the portal contest inside the 45-day window, with an evidence sheet. It warns that a court appeal needs a 50% deposit.
5. Aggregates anonymised mismatches into a per-junction camera-error map, which ties to the SC's device-calibration direction.
- The human files the contest; the tool only prepares it.
- Honest limits: no BTP or Parivahan API (captcha), so the user uploads the screenshot. It is not legal advice. Training and demo images come from news photos plus staged photos of the team's own vehicles.

**Deck mapping to DevQuest's 6 required slides:**

| Slide | Content |
|---|---|
| Title | "Challan-Check: computer vision that audits AI traffic cameras" (AI & Open Innovation) |
| Problem | Guitar challan, 50% deposit rule, SC crackdown |
| Solution | The 5 checks above |
| Tech stack | YOLO-class detector and plate OCR (credited), rules engine, LLM drafter |
| Build plan | 30 h: CV checks by hour 12, contest pack by 20, error map by 24 (freeze 11:30 AM 23 Jan) |
| Team | ML lead, backend, agent-ops roles |

**Why not the front-runner outright?** Agent Black Box loses about 8 rubric points to Challan-Check almost entirely on originality (J4) and jury appeal (J2). Those two are worth 25% and 15% of DevQuest's Round 1 score. Its strengths (J1 track fit, J6 workflow fit) are already near the ceiling.

### Gaps
- Challan-Check has no count of wrong challans in Bengaluru and no verified BTP contest-portal workflow. Whether Karnataka has implemented the amended Rule 167 timelines on its own portal is unconfirmed. The Deccan Herald, Hans India and Asianet pages were seen only as search results.
- No real challan violation-photo dataset was found. The team must collect sample challans (their own, friends', or news images) before 10 Jan, so the deck can show one real mismatch.
- OTP-Access and Kavach evidence was not re-checked today (it carries over from 16 Dec notes). Devpost and Devfolio were not re-searched for Challan-Check or Agent Airlock clones. Only GitHub was checked.
- GitHub's per-repo API was blocked in this session. Competitor descriptions came from the search API.

## Q3. Reuse: how should DevQuest and Inceptrix split ideas, and which DevQuest idea is the best rehearsal for BeachHack (5–7 Feb, 36 h, on-site problem statements)?

### Takeaway
DevQuest (22–23 Jan) and Inceptrix (19–20 Feb) are both in Bengaluru, so they get different ideas. **Default split: DevQuest = Challan-Check, Inceptrix = Agent Black Box.** BeachHack keeps its own pick, chosen by the 25 Dec application. As a rehearsal, every DevQuest build trains the process: 4-agent Tailscale workflow, contracts in hour one, checkpoints, a frozen backup demo, and a short pitch with Q&A. For BeachHack's *content*, the best match depends on the track the team applies to:
- **Agent Black Box** maps almost word-for-word onto BeachHack Track 01 "Agents in Production" and Track 02 "The Toolchain".
- **Challan-Check** maps onto Track 03 "The Trust Layer" (verification, the cost of being wrong both ways) and Track 04 "Rails" (civic services).

**Flip rule:** if the BeachHack application goes to Track 01 or 02 and the team values the rehearsal over DevQuest shortlist odds, swap them: DevQuest = Agent Black Box, Inceptrix = Challan-Check. That costs about 8 points on DevQuest's Round 1 rubric.

### Cited Findings
- Earlier rule: ideas may be re-pitched, but code is new at each event; avoid the same idea at two events in the same city or on overlapping dates — `research_notes/BeachHack and four event picks/context.md`
- The Inceptrix playbook's second statement is **Deposit Shield** (tamper-evident tenancy evidence for Bengaluru renters), a cousin of Deposit-Proof — `reports/hackathon-playbooks/inceptrix-3.md`
- BeachHack S8 track text (official PDF, `sources/beachhack_s8_tracks.pdf`):
  - **Track 01 Agents in Production.** In scope: "tool use, permissions and approvals, evaluation, memory and state, audit and traceability, multi-agent orchestration". Shortlisting asks for "the line you drew: what the agent does alone, what it only prepares, and what always waits for a person".
  - **Track 02 The Toolchain.** "Nobody can tell you which lines a model wrote… nothing records which share". In scope: developer experience, observability, dependency safety. Shortlisting: "Name the tool people use today and the exact point where it fails".
  - **Track 03 The Trust Layer.** In scope: "prompt injection… fraud and scam defence… supply chain integrity". Shortlisting asks for "the cost of being wrong, both ways" and "why a confidence score on a model does not settle it".
  - **Track 04 Rails.** In scope: "civic services… language and accessibility". Shortlisting asks for "one named person".
- DevQuest gives 30 h from 11:30 AM on 22 Jan, with code freeze and submission 11:30 AM–12:30 PM on 23 Jan (24 h in). A mentor round runs at hours 3–5 and a table checkpoint at hours 8.5–12.5 — [/pitstops](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/pitstops). BeachHack gives 36 h, problem statements released on site, and a 7-minute pitch plus demo with 3 minutes of Q&A — `context.md`
- Open-source libraries and APIs are allowed with credit at DevQuest — [/faqs](https://mastryhub.com/api/hackathons/220ba146-7d77-4b6c-866f-2715aa5f558e/faqs)

### Inferences
- **Inceptrix gets the idea DevQuest did not use.**
  - DevQuest = Challan-Check → Inceptrix = Agent Black Box. It fits Inceptrix's open-innovation "Intelligence Unbound" theme, and it can also be BeachHack's pick: Kerala and Bengaluru are different cities with no overlap. That would be two builds in a row with fresh code and a different hero feature, which the 16 Dec reuse note allows.
  - If DevQuest takes Agent Black Box instead, Challan-Check moves to Inceptrix. Its Bengaluru evidence carries over unchanged.
  - **Deposit-Proof and Deposit Shield must not both run in Bengaluru.** If either is used, it is one of DevQuest (Web3) or Inceptrix, not both.
- **Keep Kavach/Thadam out of DevQuest.** Its strongest slots are Hackcelerate Fintech (29–30 Jan) and BeachHack Trust Layer (5–7 Feb). Adding DevQuest would make three builds in about three weeks, against the "two in a row at most" rule from 16 Dec.
- **Keep OTP-Access for Hackcelerate Fintech or BeachHack Rails** ("language and accessibility" is named in Track 04 scope). It is DevQuest's strongest rubric alternative if Challan-Check evidence collection fails by about 5 Jan.
- **Rehearsal value, by what transfers to the beach:**
  - *Process* (any DevQuest idea):
    - Treat the 11:30 AM kickoff as a mock problem-statement release: write the module contracts from the 6-slide deck in the first 60 minutes, not before.
    - Use the 2:30 PM mentor round as a scope check.
    - Freeze a backup demo before the 8 PM checkpoint, and do the real freeze by 10 AM on 23 Jan.
    - Rehearse a 7-minute pitch plus 3 minutes of Q&A, even though DevQuest's panel format is unpublished.
  - *Content*:
    - Agent Black Box builds MCP servers, agent hooks, trace schemas and attribution logic. These transfer directly to any Track 01 or 02 problem statement. As an open-source tool with credit, it could also record the team's own agents at later events, but check each event's prior-code rule first.
    - Challan-Check builds a CV evidence verifier with an explicit human-in-the-loop line and false-positive costs. These transfer to Track 03 (and Track 01's "what waits for a person") and to Track 04 civic services.
- **Which one?** BeachHack shortlisting depends on the 25 Dec idea, not on DevQuest. And the beach problem statement will not equal any pre-chosen idea. So DevQuest's main value for BeachHack is process practice plus the domain familiarity of one track. That domain benefit is real but moderate. It does not clearly outweigh about 8 rubric points of DevQuest shortlist odds and a ₹1 lakh first prize. Hence the default stays Challan-Check at DevQuest, with the flip rule above if BeachHack goes to Track 01 or 02.

### Gaps
- The team's BeachHack track and idea (due 25 Dec) are not yet decided in these notes. The final DevQuest and Inceptrix split should be confirmed once it is.
- Inceptrix's own rules on pre-existing ideas or earlier submissions were not re-checked in this pass. Whether BeachHack allows using a team's own earlier open-source tool as a dev tool is unknown.
- No source tells how DevQuest's on-campus panel runs (pitch length, demo format), so the rehearsal timings above are assumptions.
