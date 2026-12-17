# BeachHack Season 8: verified rules, published briefs, past-season problem statements, and per-track predictions (as of 17 Dec 2026)

How this was checked: Unstop's public JSON API was opened directly (both endpoints returned HTTP 200; listing last edited 7 Dec 2026, 22:07 IST). beachhack.in, h4c.beachhack.in and s07.beachhack.in sit behind a Vercel bot checkpoint, so they were read through a page-fetch tool, not raw HTML. Past-season galleries came from Devfolio's public API, and Season 7 problem statements came from participants' GitHub READMEs (raw files). Facts taken **only from search-engine snippets** are marked **[snippet only]**.

---

## 1. Current rules, logistics and application requirements (fact sheet for the 25 Dec deadline)

### Takeaway
Apply on Unstop by **25 Dec 2026, 23:59 IST**. Each team sends one application in one track: two text fields (Abstract, Solution) and a PDF built on the official 10-slide template. Teams must have **exactly 4 students**, with no gender rule and no same-college rule. On site, code written before the event leads to disqualification, AI use must be disclosed under MLH norms, and **no travel support** was found. The "2 tracks / 6 winners" in the prize text means the two competitions (Open and HackForChrist), not the six domain tracks: **no per-domain-track prizes are announced.**

### Cited Findings

**Dates, rounds, times**
- Registration window: 1 Dec 2026 00:00 IST to **25 Dec 2026 23:59 IST** (`end_regn_dt: 2026-12-25T23:59:00+05:30`); status LIVE; "8 days left" when fetched on 17 Dec — [Unstop API](https://unstop.com/api/public/competition/1759192), [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Round 1 "Submission through Unstop": 1 Dec to 25 Dec 23:59 IST, `allow_multiple_submissions: 1`, `grace_period: 15` (unit not stated) — [Unstop API](https://unstop.com/api/public/competition/1759192)
- Round 2 "Screening round for participants (Online)": 2 Jan to 6 Jan 2027 23:59 IST. Its only form field is "Team name" — [Unstop API v2](https://unstop.com/api/v2/public/competition/1759192?round_lang=1)
- Round 3 "Offline Round": **5 Feb 2027 14:00 IST to 7 Feb 2027 13:00 IST** — [Unstop API](https://unstop.com/api/public/competition/1759192)
- Published timeline: applications open 1 Dec, close 25 Dec, results 6 Jan, team confirmation 7–12 Jan, on the beach 5–7 Feb 2027 — [Unstop listing text](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- One aggregator lists Season 8 as starting 2 Jan 2027, which conflicts with the official February dates **[snippet only]** — [techsnap.in](https://techsnap.in/hackathons/beachhack-season-8-ffabce9c)

**Team and eligibility**
- `min_team_size: 4`, `max_team_size: 4` — [Unstop API](https://unstop.com/api/public/competition/1759192). Format: "Teams of 4" — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Gender: `gender: ["A"]` (all genders) and `gender_diversity: null`, so **no gender requirement** — [Unstop API](https://unstop.com/api/public/competition/1759192)
- Inter-college teams: `same_organisation: 0`, `same_course: 0`, `same_graduation_year: 0` — [Unstop API](https://unstop.com/api/public/competition/1759192)
- Eligible sector: "students". Allowed: B.Tech (all programmes, all years); MBA; B.Sc Computer Science or IT; "others: all". Filters: Undergraduate, Postgraduate, Engineering, Management, Arts/Commerce/Sciences — [Unstop API](https://unstop.com/api/public/competition/1759192)
- BeachHack Open is "Open to every college in India". HackForChrist is for "Christ College of Engineering students only" — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Mandatory registration fields: name, email, mobile, gender, organisation, user type, country. Email and mobile must be verified. Resume upload is **not** enabled — [Unstop API](https://unstop.com/api/public/competition/1759192)
- HackForChrist rule: "One person, one team" — [h4c.beachhack.in](https://h4c.beachhack.in/)

**What the application asks for**
- Round 1 fields, all mandatory: (1) **Abstract** (textarea), (2) **Solution** (textarea), (3) **Upload abstract**: PDF, max 50 MB, "Use the template provided: https://docs.google.com/presentation/d/1lA1RC2HQXZM67eUUNkw2ob-pUYuuxRDMenewQlCobts/…". There is no referral-code field this season (Season 7 had one) — [Unstop API](https://unstop.com/api/public/competition/1759192), [Season 7 Unstop API](https://unstop.com/api/public/competition/1606667)
- tinyurl.com/pitch-deck-bh08 redirects (HTTP 301) to that same Google Slides deck — [template](https://docs.google.com/presentation/d/1lA1RC2HQXZM67eUUNkw2ob-pUYuuxRDMenewQlCobts/edit?usp=sharing). Unstop also hosts a copy, `beachhack_pitchdeck.pptx` (6.98 MB, 10 slides) — [Unstop download](https://unstop.com/api/submissions_case/download/6b0ed6e060aca_beachhack_pitchdeck.pptx)
- The template's 10 slides, as read from its text export — [Google Slides export](https://docs.google.com/presentation/d/1lA1RC2HQXZM67eUUNkw2ob-pUYuuxRDMenewQlCobts/edit?usp=sharing):
  - 1: idea name, one line on what it does and for whom, team name, the track you picked, team lead and members 2–4 ("The six tracks: Agents in Production, The Toolchain, The Trust Layer, The Rails, The Edge, Earth Systems")
  - 2: no text (image only)
  - 3: "Who faces the pain point, and what is its quantifiable impact (one real number)? Why do current approaches fail?"
  - 4: "What is the core function of the product? How does it solve the problem in a way users can see and use?"
  - 5: "Step-by-step user journey. Major technical components and data flow (diagram)."
  - 6: "Who are the primary users or customers (the first segment you will target, SOM), and how big is the wider market (TAM)? How does your project generate revenue: primary revenue stream, pricing and key costs."
  - 7: "What is the key differentiator you will build at the hackathon? Who are the top 2 or 3 competitors, and what are their weaknesses? What benefit does the customer get that they can't get elsewhere?"
  - 8: "Core technologies you will use. High-level steps to reach the MVP, and what gets built at the hackathon versus later."
  - 9: four names with "Key role" each, plus three "A milestone others could check" boxes ("Core members and their key roles. Immediate 3-month milestones.")
  - 10: "Closing slide. Thank the judges; add a contact line if you want one."
- "You apply with an idea in one track. The idea you submit is only for shortlisting. Fresh problem statements are given at the hackathon, so you will build against those. Nobody gets a head start." — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192). Track PDF: "Pick one and send us an idea. The problem statements come later, on the beach." — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

**Screening and final judging criteria**
- Shortlisting criteria on Unstop: "A person, not a category"; "Real technical depth"; "You know what already exists"; "Buildable in a weekend" — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- The Track PDF's "The Bar" adds two more, for six in all: "Evidence, not assumption" and "A reason it gets used" ("the one number that would tell you it worked"). It also says "four people could have a working version by Sunday morning". Each track page carries its own four "What gets an idea shortlisted" items — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- Unstop evaluator form for rounds 1 and 2: one "Overall Comments" box, score out of 5, buttons shortlist / reject / hold / noshow. So scoring is holistic, with no weighted rubric — [Unstop API](https://unstop.com/api/public/competition/1759192)
- HackForChrist page, same event: screening uses "the application and deck only, with no demo". Final: "7 minutes to pitch and demo, then 3 minutes of questions". Industry judges assess the whole project "not at a fixed checklist" — [h4c.beachhack.in](https://h4c.beachhack.in/)
- "Two independent judging panels, two leaderboards. Six winning teams, not three." "Four checkpoints across the 36 hours" with mentors — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Devfolio judging factors used in Seasons 4, 6 and 7: "Technicality, Originality, Practicality, Aesthetics, Wow-Factor". This may be Devfolio's default list — [Devfolio API S7](https://api.devfolio.co/api/hackathons/beachhack-season-7), [S6](https://api.devfolio.co/api/hackathons/beachhack-season-6)

**Selectivity**
- "Eight editions. 25 teams… Last season 210 teams applied and 21 got in." "Roughly one in ten applications makes it." "Close to 100 colleges, 8+ states" — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- HackForChrist: applications closed 3 Dec 2026, and the "top 10 teams are announced on 23 December and build on the beach" — [h4c.beachhack.in](https://h4c.beachhack.in/)
- Unstop counters on 17 Dec: `registerCount` 898, Round 1 `players_count` 355, views 22,593. Season 7 finished with `registerCount` 831 and Round 1 `players_count` 634 — [Unstop API S8](https://unstop.com/api/public/competition/1759192), [Unstop API S7](https://unstop.com/api/public/competition/1606667)

**Prizes, sponsors, perks**
- Unstop prize entries: "Main Track - Beachhack" ₹1,00,000 cash; "HackForChrist (Exclusively for Christ College of Engineering students)" ₹50,000 cash; "Sponsor Credits" ₹7,50,000 in kind. Headline: "Grab your share of 9 lakhs prize pool". "One month of the n8n $50 plan for all participants." — [Unstop API](https://unstop.com/api/public/competition/1759192)
- HackForChrist split: ₹25K / ₹15K / ₹10K — [h4c.beachhack.in](https://h4c.beachhack.in/). The Open split for Season 8 is not published. Season 7's Open split was ₹50K / ₹30K / ₹20K — [s07.beachhack.in](https://s07.beachhack.in/)
- No credit sponsor is named anywhere other than n8n (the perk) — [Unstop API](https://unstop.com/api/public/competition/1759192), [HackathonRadar](https://www.hackathonradar.com/database/hackathon/beachhack-season-8-2026). HackathonRadar says ₹7,00,000 in credits, which conflicts with Unstop's ₹7,50,000. Unstop is the primary source.
- Season 7 sponsors, for reference: Levantate Labs (platinum); Devfolio and ETHIndia (platform partners) — [s07.beachhack.in](https://s07.beachhack.in/). Season 7 special prizes on Unstop: "Best Project Pitch" ₹55,000 (the site calls it a PS5 Slim), "Best Content Creator" ₹15,000, "Creative Use" ₹9,000 — [Unstop API S7](https://unstop.com/api/public/competition/1606667)

**MLH status and rules**
- beachhack.in says Season 8 is an official MLH 2027 Season event — [beachhack.in](https://www.beachhack.in/). The HackForChrist page calls it a "Major League Hacking (MLH) member event" and says registration details are shared with MLH — [h4c.beachhack.in](https://h4c.beachhack.in/)
- Unstop rules: "Follow the MLH Code of Conduct before you register." It also links the MLH Privacy Policy and MLH Contest Terms — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Event code rule: "Build the product at the event. Code written beforehand leads to disqualification. Open-source libraries, public APIs and frameworks are allowed." — [h4c.beachhack.in](https://h4c.beachhack.in/)
- MLH's recommended rules for organisers:
  - "You may not work on your project before the event… you should not be reusing code from previous projects."
  - "You may use LLM/ChatGPT/AI, but must state how you did so…"
  - "You must credit any tools used and be clear on what you made and what was generated by having a detailed readme."
  - "Your project should not be a reskin of an existing AI tool."
  - "If you do not credit your AI usage, you will be disqualified and reported to cheating@mlh.io."
  - Source: [MLH Organizer Guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon). These are MLH's recommended rules; I found no BeachHack page that confirms it adopted the AI clause word for word.
- Season 7 enforcement, a likely precedent: every team had to fork the official template repo at kickoff. "Use of personal or pre-existing repositories is not allowed." "Commit history and repository metadata will be actively reviewed." — [beachhack-cce/beachhack-template README](https://github.com/beachhack-cce/beachhack-template)

**Venue, Wi-Fi, power, food, travel**
- Venue: Nidhi Cottage Homestay, Blangad, Chavakkad, Thrissur, Kerala — [Unstop API](https://unstop.com/api/public/competition/1759192). This is the same venue as Season 7 — [Devfolio S7](https://api.devfolio.co/api/hackathons/beachhack-season-7)
- "No registration fee… Food, stay and the beach are on us." — [Unstop listing](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192). "Food, overnight stay, power and internet at the venue are covered." Bring "laptops, chargers, any project hardware, and a change of clothes" — [h4c.beachhack.in](https://h4c.beachhack.in/)
- Season 7 FAQ: "We provide high-speed internet and power." — [s07.beachhack.in](https://s07.beachhack.in/). An aggregator advises bringing an extension board because "shared outlets may be limited" — [eventopia.in](https://eventopia.in/event/beachhack7)
- **Travel support: none found.** HackathonRadar's current page "does not mention travel support or reimbursement", only food and stay — [HackathonRadar](https://www.hackathonradar.com/database/hackathon/beachhack-season-8-2026). This contradicts the earlier playbook's "[unverified] travel support" note.

**Contacts and channels**
- Contacts: code@cce.edu.in (CODe), plus two student coordinators with phone numbers on Unstop — [Unstop API](https://unstop.com/api/public/competition/1759192). Also beachhack@cce.edu.in, Instagram @beach.hack, LinkedIn /company/beach-hacks, X @beachhackathon, YouTube @beachhack825 — [beachhack.in](https://www.beachhack.in/)
- "Registrations are open, and the main website launches on 19 December." — [beachhack.in](https://www.beachhack.in/)

### Inferences
- **One application, one track per team.** Evidence: "apply with an idea in one track", the template's single "The track you picked" box, and "One person, one team" on the HackForChrist page. Applying in a second track would need a second team of four different people. The playbook's plan for a second entry (Joli-Kenni "if two entries are allowed") should be dropped.
- Inter-college teams look allowed (`same_organisation: 0`), so three Tamil Nadu students plus a fourth from any college should qualify. Every member must be a student who passes Unstop email and mobile verification.
- **The Open competition likely has about 15 seats.** 25 teams are on site, and HackForChrist announces its top 10 separately. With about 898 individuals (about 220 teams of 4) already registered eight days before close, the Open acceptance rate is probably 5–8%. This is an estimate: Unstop's counter semantics are not documented. Season 7 shows `registerCount` 831 against "210 teams applied", about 4 people per team.
- Round 2 (2–6 Jan, "online", Team name field only) may be an online call or interview, or just an internal screening step. Season 7's FAQ said shortlisting looked at "team profiles and potential, with a focus on diverse skills" ([s07.beachhack.in](https://s07.beachhack.in/)). Slide 9 (roles and checkable milestones) probably counts.
- The template asks for TAM/SOM and revenue (slide 6), which the PDF's "Bar" does not stress. Fill it in briefly with real numbers, and keep the weight on person, evidence and the hard part.
- No per-domain-track prizes exist, so track choice affects only (a) screening competitiveness and (b) possibly which on-site problem statements a team may pick. See section 3: in Season 7 teams were free to choose any released problem statement.
- `allow_multiple_submissions: 1` probably lets a team re-upload before the deadline. Unconfirmed.

### Gaps
- I did not see the Unstop form page itself, so character limits for Abstract and Solution are unknown (the API lists `validations: null`).
- Season 8 Open prize split; credit-sponsor names; whether Season 8 repeats Season 7 extras (Best Pitch, Content Creator).
- Whether BeachHack appears on MLH's 2027 season list. MLH's server-rendered events page ([mlh.com/seasons/2027/events](https://www.mlh.com/seasons/2027/events)) stopped at events starting 30 Jan 2027, so it neither confirmed nor ruled this out. MLH Code of Conduct page (mlh.io/code-of-conduct, which redirects to [GitHub MLH policies](https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md)) was blocked (HTTP 403 through the proxy) and not read.
- Whether AI coding agents need disclosure beyond MLH's README rule. Whether a starter template or fork-at-kickoff rule applies in Season 8.
- What Round 2 "Screening round (Online)" involves.
- Exact Unstop rule on a user joining two teams for the same opportunity (not in the API fields).

---

## 2. Problem statements, sponsor challenges or track briefs published beyond the PDF

### Takeaway
**None published as of 17 Dec 2026.** The 14-page track PDF is the only brief. Unstop's single attachment is that PDF, the listing has not changed since 7 Dec, and searches of beachhack.in, the HackForChrist site, aggregators, Instagram, LinkedIn and X found no problem statements or sponsor challenges. The main site launches 19 Dec and should be re-checked then.

### Cited Findings
- The only Unstop attachment is "BeachHack-S08-Tracks-1.pdf" (624,866 bytes) — [Unstop API](https://unstop.com/api/public/competition/1759192), [file](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf). Listing `updated_at` is 2026-12-07T22:07 IST.
- beachhack.in carries no tracks, problem statements, sponsors or FAQ yet, and says the main website launches 19 December — [beachhack.in](https://www.beachhack.in/)
- The HackForChrist page lists the six tracks' focus areas "rather than problem statements" and links the same 14-page track deck — [h4c.beachhack.in](https://h4c.beachhack.in/)
- Web search for BeachHack problem statements returned only listings saying they are handed out on site **[snippet only]** — [HackathonRadar](https://www.hackathonradar.com/database/hackathon/beachhack-season-8-2026), [techsnap.in](https://techsnap.in/hackathons/beachhack-season-8-ffabce9c)
- No formal n8n sponsor announcement for BeachHack Season 8 was found; n8n appears only as the participant perk **[snippet only]** — [arinjo.in](https://arinjo.in/events/beachhack-season-8)
- Track PDF contents (read in full, all 14 pages): a cover; two pages per track (scope, "In scope" tags, "Not this track", four "Why now" problems, four "What gets an idea shortlisted" items); and "The Bar" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf). The 24 "Why now" items, four per track:
  - **Agents in Production**: evaluation is the bottleneck, not capability; permissions were designed for humans ("OAuth scopes cannot express 'may refund up to 500 rupees without asking'"); failure is silent; the economics push the human review step out.
  - **The Toolchain**: nobody can tell which lines a model wrote; the dependency graph outgrew audit ("one stolen token away from your build"); observability costs more than compute, so tracing gets turned off; every AI feature adds a gateway "and nobody owns the bill".
  - **The Trust Layer**: detection loses by design; instruction and data arrive through the same pipe (prompt injection); provenance only works if the whole chain adopts it ("survives until the first screenshot"); the expensive error is the false positive.
  - **The Rails**: consent is built, trust is not (Account Aggregator); UPI history exists but nobody underwrites on it; the last mile is a person (agent, shopkeeper, cooperative); "Bhashini will give you Malayalam text. It will not give you a form that somebody who has never filled a form can complete."
  - **The Edge**: the model fits and the board still does not (activation memory, thermals); nobody designs for day two hundred (drift, full card); robots handle only the expected case; the gap is labelled data for Indic speech and regional vision.
  - **Earth Systems**: the warning existed and the delivery did not; resolution, not prediction, is the hard part (hillside or ward scale); nobody is paid to maintain a sensor; "The best dataset in a fishing village is in people's heads."
- Not-this-track lines:
  - Agents in Production: "A chat window wrapped around an API"
  - The Toolchain: "A project management app for developers"
  - The Trust Layer: "A password manager with a new interface"
  - The Rails: "Another UPI payment app"
  - The Edge: "A sensor that posts readings to a dashboard"
  - Earth Systems: "A dashboard of climate statistics"
  - Source: [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

### Inferences
- The four "Why now" items per track read like the seeds of the on-site problem statements. Season 7's statements were short, industry-style briefs (section 3), and these items have the same shape.
- The PDF's own example users are Kerala-local ("Paddy farmers in Kuttanad who lease their land"; "A fish vendor in Chavakkad who sells on credit and settles on Sundays"). That signals the panel rewards local specificity in applications.

### Gaps
- Instagram (@beach.hack, @code_cce), LinkedIn (/company/beach-hacks) and X (@beachhackathon) posts could not be opened directly. Only search results were seen, and they showed nothing new for Season 8.
- beachhack.in after its 19 Dec launch (FAQ, sponsors, schedule) has not been seen yet.

---

## 3. Past seasons: what problem statements were handed out, how tracks mapped to problems, winners, patterns

### Takeaway
BeachHack has moved from **single social themes** (Season 4: accessibility; Season 5: coastal and fisheries) to **open themes** (Season 6), then to **industry-style technical problem statements grouped by domain** (Season 7). In Season 7, problem statements were **shared shortly before the event "only for ideation and planning"**, several teams built against the same statement, and **teams could pick any released statement regardless of the track they applied in**. Season 7 statements were enterprise-flavoured (silent failure or pre-incident detection, explainable predictive maintenance, cross-channel customer intelligence, fintech provider integration, CI/CD with agentic observability), and they repeatedly asked for explainability, human-in-the-loop design and audit trails. The Season 8 "Why now" items continue that line.

### Cited Findings

**Season 7 (30 Jan – 1 Feb 2026, Nidhi Cottage Homestay, Chavakkad; 36 h; exactly 4 per team)**
- Eight technical domains: AI Pipelines & MLOps Orchestration; Web3 Infrastructure & On-Chain Forensics; Cloud-Native & DevOps Intelligence; Cybersecurity & Threat Intelligence; Algorithmic FinTech & RegTech; Defense Tech & Situational Awareness; Industrial IoT & Predictive Maintenance; Health Data Systems & Bio-Informatics. Open Innovation was HackForChrist-only. "Selection: Abstract-based shortlisting. Problem Statements will be released after the first phase." — [Devfolio API S7](https://api.devfolio.co/api/hackathons/beachhack-season-7), [Unstop API S7](https://unstop.com/api/public/competition/1606667)
- Sources conflict on when Season 7 statements were released:
  - The official FAQ says "The problem statements will be revealed at the commencement of the hackathon" and requires "entirely from scratch within the 36-hour window" — [s07.beachhack.in](https://s07.beachhack.in/)
  - An aggregator says they were announced 5 days before, and that teams "must pick a problem only from the domain they initially selected" — [eventopia.in](https://eventopia.in/event/beachhack7)
  - The **official starter repo (created 30 Jan 2026)** settles both points: "The problem statements were shared in advance **only for ideation and planning**", and "You are **not restricted to the track or domain** you submitted your initial idea under. Teams are free to choose **any of the released problem statements**." — [beachhack-cce/beachhack-template](https://github.com/beachhack-cce/beachhack-template)
- The required README listed "Selected problem statement, Project overview, Technical approach, Setup instructions, Demo links, Screenshots"; the fork was the final submission — [template README](https://github.com/beachhack-cce/beachhack-template)
- Season 7 problem statements recovered from 18 public forks of the official template:
  - **"Pre-Incident Detection AI"** (track label "AI/ML & DevOps"). ATOM: "AI-Powered Pre-Incident Detection & Predictive Reliability Platform", built with CrewAI agents, ARIMA forecasts and a Flutter dashboard — [Jaga0001/atom](https://github.com/Jaga0001/atom). Same statement, team SicadaS: "Modern AI/ML systems and production applications often fail silently… Existing monitoring tools rely on ground-truth labels or manual thresholds" (Isolation Forest, multi-metric) — [tm-SicadaS/beachhack-template](https://github.com/tm-SicadaS/beachhack-template)
  - **Cross-channel customer intelligence / agent assist.** ConversaIQ by team **SkyHigh (HackForChrist winner)**: "Context-Aware Customer Intelligence & Agent Assist Platform… maintains customer context across interactions (email, chat, phone)… categorizes customer potential", with principles "AI/ML assists agents but never replaces them", "Explainable Intelligence", "Human-in-the-Loop" — [J0o00/skyhigh](https://github.com/J0o00/skyhigh). Same theme, Monarch: "Unified Customer Intelligence… separate LLM-based extraction from state-machine-driven persistence… Every profile update is traceable" — [Abhinav-kp-dev/beachhack-MONARCH](https://github.com/Abhinav-kp-dev/beachhack-MONARCH)
  - **Explainable / trustworthy predictive maintenance.** AeroGuard: "Bridging the Trust Gap in Aviation AI – … explainable, probabilistic predictions for aircraft engine health… Advisory-only system requiring human sign-off" — [KailasVS666/AeroGuard](https://github.com/KailasVS666/AeroGuard). IOT-Trace: "Explainable Predictive Maintenance… records the exact reasoning path of every alert… inspectable, replayable, and auditable" (simulated sensors, rules plus RAG; used the Requestly desktop app to mock an API) — [Sneha-a10/Sensor-failure-tracer](https://github.com/Sneha-a10/Sensor-failure-tracer)
  - **FinTech integration mesh** (payments, BNPL, KYC/AML providers with different APIs and failure modes; build a middleware with normalisation, routing, fault tolerance and "compliance-grade observability") — [zyndor1548/pulseberry](https://github.com/zyndor1548/pulseberry)
  - **Intelligent developer platform** (visual CI/CD generation plus "agentic observability" over Prometheus and logs; "n8n-style" workflows; Health, Investigator and Reliability agents) — [alysajad/Team-Rygtus-Beach-Hack](https://github.com/alysajad/Team-Rygtus-Beach-Hack)
- Season 7 winners (official college page, **[snippet only]**; the page itself was not opened): BeachHack track: Winner **Jet2Holiday**, Runner-up **Cipher Squad**, Second runner-up **Horizon Hack**. HackForChrist: Winner **SkyHigh**, Runner-up **KORE**, Second runner-up **Swadesh Labs** — [cce.edu.in](https://www.cce.edu.in/). SkyHigh's project is ConversaIQ, above (repo named "skyhigh"). KORE's fork (nidhinrajm55-sudo/TEAM-KORE-HFC) has no README on main or master. No repos or write-ups were found for the three Open winners.
- Season 7 Devfolio project search returned 0 projects; submissions were GitHub forks — [Devfolio API](https://api.devfolio.co/api/hackathons/beachhack-season-7)

**Season 6 (7–8 Mar 2025, Coastal Events Convention Centre, Cherai Beach; teams of 2–4; 19 Devfolio projects)**
- The Devfolio description gives no tracks ("For theme and other info visit beachhack.in") — [Devfolio API S6](https://api.devfolio.co/api/hackathons/beachhack-season-6)
- Winners (Devfolio prize tags) — [Devfolio S6 projects](https://beachhack-season-6.devfolio.co/projects):
  - Grand Prize ₹50,000: **"AI for Industrial Document Review & Compliance"** (RAG, FastAPI, Streamlit)
  - First Runner-Up ₹30,000: **REFILLIA** (map of water-refill stations to cut plastic)
  - Second Runner-Up ₹20,000: **Connect** (artisan marketplace with an AI chatbot)
  - Hack For Christ: Title Winner ₹10,000 **MedChainX** (blockchain medical records); First Runner-Up ₹5,000 **NFC-based campus management** (ESP32 + NFC)
- Non-winners included ResQ AI (agentic 112 dispatch triage), EcoSaathi (waste-worker marketplace), TapTalk (assistive communication), CarbonX, FoodShare, KaamHai and ROZGAR (informal work), Phishing Detection API — [Devfolio S6 projects](https://beachhack-season-6.devfolio.co/projects)

**Season 5 (29–31 Dec 2022, Abideeps Paradise, Vadanappally beach; 24 h; teams of 2–5; 12 Devfolio projects)**
- Every project was coastal, fisheries or beach themed:
  - **Grand Prize: Tidal Tracker** ("All-in-one app for fishermen community to navigate safely, rent equipment…")
  - **Runners Up: AquaHarvest** (fish-farm cultivation and risk)
  - Others: BeCLean and Kuni (beach cleaning), GO FISHIN (online fish auction), AQUESSE (coastal tourism), SDos (oil-spill detection), Clean Coast (report oil spills), Rent-A-Hook, FishnSea, Eco pointer, ACE bin
  - Source: [Devfolio API: beach-hack](https://api.devfolio.co/api/hackathons/beach-hack), [beach-hack.devfolio.co](https://beach-hack.devfolio.co/)
- A LinkedIn self-report of "second place at BeachHack-5 for a fish-farming platform" **[snippet only]** matches AquaHarvest.

**Season 4 (20–21 May 2022, Kaipamangalam / Azhikode beach; 24 h; teams of 2–5; 9 projects)**
- Every project addressed accessibility for people with disabilities:
  - Top Prizes ("Shortlisted 3 teams"): **Blind Guru** (voice-driven Twitter for blind users), **Handy**, **Deaf Alert System**
  - Runners-up: STEREO, Hear-It, AIeSSA, Homy World, HandiTalk
  - A Celo sponsor track existed
  - Source: [Devfolio API: beachhack](https://api.devfolio.co/api/hackathons/beachhack)
- No BeachHack edition was found between Dec 2022 (Season 5) and Mar 2025 (Season 6). Season 6 says the event has run "since 2018" — [Devfolio API S6](https://api.devfolio.co/api/hackathons/beachhack-season-6).

### Inferences
- **Problem-statement style is now industry or sponsor briefs, not Kerala-social themes.** Season 7's recovered statements are enterprise problems with no Kerala angle, and two of them (pre-incident detection, customer intelligence) drew at least two teams each. The Season 8 PDF reintroduces Kerala examples in The Rails and Earth Systems, so Season 8 will probably mix generic industry briefs (tracks 1–3, 5) with some Kerala-local briefs (tracks 4 and 6).
- **Recurring judging taste:** explainability, human sign-off and audit trails appear in at least four of the six recovered Season 7 projects, including the HackForChrist winner. Season 8's Agents in Production page ("what it may do alone… how anyone proves afterwards what it did") makes this explicit.
- **Track choice may not lock the on-site problem.** In Season 7 teams could take any released statement. If Season 8 repeats this, which is not confirmed, the application track mainly decides screening odds, and on site the team should pick whichever statement best fits a software-only ML/agent build.
- **Statements may arrive a few days early.** Season 7 statements were "shared in advance only for ideation". Season 8 copy says "Nobody gets a head start", which suggests a stricter reveal on site this time. Plan for an on-site reveal with no pre-written code. A short early release is possible.
- Season 6's grand-prize winner (AI compliance document review with RAG) and Season 7's statements together suggest software and AI builds win here. Hardware won only in HackForChrist runner-up places (Season 6 NFC campus).

### Gaps
- The full Season 7 problem-statement list (likely a PDF or Notion page shared about 25 Jan 2026) was not found. The list above is reconstructed from repos.
- Projects of the Season 7 Open winners (Jet2Holiday, Cipher Squad, Horizon Hack) were not found on GitHub, Devfolio or LinkedIn. The CCE winners page was seen only as a search snippet.
- Season 6 problem statements, if any, were not found. Season 6 winners look like open-theme ideas.
- Whether any past problem statement was sponsor-authored. Possible hints only: Requestly used for mocking in Season 7; Celo in Season 4.

---

## 4. Prediction of on-site problem statements per track, and fit for a software-only ML/agent team

### Takeaway
For a 4-person software-only ML/agent team, the best tracks are **Agents in Production** and **The Toolchain**: statements will almost certainly be pure software and match Season 7's winning style. **The Trust Layer** comes next. **Earth Systems** is the best Kerala-local track and is doable in software with public forecast data, but expect at least some statements that want sensors. **The Rails** is doable but leans on sandbox or mock APIs. **The Edge** is doable without custom hardware only through phone-based on-device models (Indic speech or vision); offline Malayalam speech recognition exists for Android but accuracy is weak, and on-site Edge statements will likely assume boards or robots.

### Cited Findings
- On-device Indic speech on a phone is feasible. Uktam.ai (GPL-3.0 Android app) "runs speech recognition fully offline, using Sherpa-ONNX with the AI4Bharat IndicConformer model, and it covers Malayalam", and needs Android 14 with 6 GB RAM recommended **[snippet only]** — [github.com/ashb155/uktam](https://github.com/ashb155/uktam)
- An INT8 sherpa-onnx Malayalam pack based on a fine-tuned small Whisper is about 358 MB **[snippet only]** — [huggingface.co/ippocode/indic-asr-onnx](https://huggingface.co/ippocode/indic-asr-onnx)
- Whisper-small Malayalam fine-tunes report WER around 60% in their model cards **[snippet only]** — [huggingface.co/vishal98m/whisper-small-malayalam](https://huggingface.co/vishal98m/whisper-small-malayalam)
- The Edge's scope explicitly includes "On-device models", "Vision at the edge" and "Indic speech". Its shortlisting asks for "The physical place", "What runs on the device and what needs a server, inside what power, memory and cost budget", "The decision it drives", and "Who buys the board, who mounts it, and who notices on the day it stops working" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- Bringing hardware is allowed ("any project hardware"), but pre-written code is not — [h4c.beachhack.in](https://h4c.beachhack.in/)
- The context brief says the team is "Software only: no hardware of any kind" — [context.md](./context.md)

### Inferences (predictions; not confirmed facts)

**Agents in Production**
- Likely on-site statements: build an agent that does a real back-office job (claims filing, invoice reconciliation, ticket triage, deploys) with tiered permissions (e.g. "refund up to ₹500 without asking"), an approval queue, an audit log, and an evaluation harness that proves v2 beats v1. Another likely brief is silent-failure or drift detection for a running agent.
- Evidence: the four "Why now" items, plus Season 7's "Pre-Incident Detection AI" and customer-intelligence statements (the latter won HackForChrist).
- Software-only fit: **excellent.**
- Screening crowding: **likely highest.** It is the most hyped theme, so the application needs a sharp named job and a stated hard part.

**The Toolchain**
- Likely statements: attribute AI-written lines in a repo or PR; audit a lockfile for supply-chain risk (maintainer or token compromise); cheap sampling or tracing so small teams keep observability on; an LLM gateway that charges cost to a team, feature or user and enforces budgets; self-hosted infrastructure for a college.
- Evidence: "Why now" items; Season 7's DevOps statements (AutoFlow, ATOM).
- Software-only fit: **excellent.** This track matches the existing Agent Black Box idea and the team's coding-agent workflow.

**The Trust Layer**
- Likely statements: a prompt-injection firewall for an agent that reads email or documents; voice or video deepfake checks for a bank call or an elderly user; provenance that survives screenshots; scam or fraud defence designed around false positives ("lock a real person out of their own money"); machine identity.
- Software-only fit: **good.** Kerala-local framings (overseas job scams, UPI fraud) are natural.
- Risk: deepfake detection needs datasets or models that are heavy to run in 36 h. Prompt injection and scam triage are lighter.

**The Rails**
- Likely statements: make Account Aggregator consent legible to the person granting it; turn UPI receipt history into an auditable credit signal for a named informal worker (the PDF's Chavakkad fish vendor); an assisted flow run by a shopkeeper, agent or cooperative on someone's behalf; Malayalam form completion "beyond translation" with Bhashini; ABDM or DigiLocker last-mile tasks.
- Software-only fit: **good.** The risk is API access: AA, ABDM and ONDC sandboxes need registration, and Bhashini needs keys. Expect mocks.

**The Edge**
- Likely statements: run a model within a cheap board's activation memory or thermal budget; a device that stays useful on "day 200" (drift, full storage); a robot handling unexpected cases (spill, a person, a dropped item); Indic speech or regional vision for long-tail data.
- Software-only fit: **partial.** The only clean software-only route is the **phone as the edge device**: offline Malayalam speech or vision on Android (sherpa-onnx / IndicConformer), with the "physical place" being, say, a fishing boat or harbour where there is no signal.
- Risks: roughly three of the four "Why now" seeds imply boards or robots, so an on-site Edge statement may be unbuildable without hardware. Malayalam ASR accuracy is weak (about 60% WER for whisper-small fine-tunes, from search snippets). If on-site statements are freely selectable, as in Season 7, the team can apply in The Edge with a phone-based idea and still pick a software statement on the beach. That is unconfirmed for Season 8.

**Earth Systems**
- Likely statements: deliver an existing IMD, INCOIS or KSDMA warning to a specific fisher or farmer in time and in Malayalam (the "delivery, not forecast" gap); downscale flood or landslide risk to ward or hillside level; ownership of sensor calibration; capture fishers' tacit knowledge in a form a model can use.
- Evidence: Kerala precedent from Season 5, where the fisheries apps (Tidal Tracker, AquaHarvest) won.
- Software-only fit: **good** for warning delivery and knowledge-capture statements using public data (Open-Meteo Marine, INCOIS, IMD). **Weaker** for sensor-network statements.
- Strong local sympathy from the organisers: "Kerala is an unusually good place to work on it."

**Overall ranking for a software-only ML/agent team:** (1) Agents in Production, (2) The Toolchain, (3) The Trust Layer, (4) Earth Systems (software framing such as the Azhimukham go/no-go advisory), (5) The Rails, (6) The Edge (phone-only).

**Corrections to the existing playbook ([beachhack-s8.md](../../reports/hackathon-playbooks/beachhack-s8.md)):**
- The lead idea Kadal-Kavalan depends on ESP32/LoRa hardware, which conflicts with the "software only" constraint in context.md. Its software half (Azhimukham go/no-go) is the viable Earth Systems entry.
- The plan to submit a second entry, Joli-Kenni, should be dropped: there is one application per team.
- "Pre-built Ellai boards" may be brought as hardware, but any firmware or code written beforehand risks disqualification.
- Travel support was not found.
- Start time is 5 Feb 2027, 14:00 IST.

### Gaps
- Season 8 has not said whether on-site statements are tied to the application track. Ask the organisers (beachhack@cce.edu.in): "Can a team choose a problem statement outside the track it applied in, as in Season 7?"
- No first-hand benchmark of on-device Malayalam ASR accuracy or latency on a mid-range phone was found; all ASR facts are from search snippets.
- Whether Season 8 statements will be sponsor-authored (credit partners unnamed) is unknown.

---

### Sources that could not be opened
- beachhack.in, h4c.beachhack.in and s07.beachhack.in returned "Vercel Security Checkpoint" (HTTP 403) to raw curl; their content was read through a page-fetch tool only. beachhack-season-7.devfolio.co and its /projects page were behind a Cloudflare challenge (403); Devfolio's public API was used instead.
- GitHub REST API calls for repos not attached to this session (the forks list, beachhack-cce) were refused (403). The forks were found through GitHub search and read through raw.githubusercontent.com.
- mlh.io/code-of-conduct (403); MLH 2027 events page (server-rendered list ends 30 Jan 2027).
- The CCE winners page (cce.edu.in) and LinkedIn, Instagram and X posts were seen only as search snippets.
