# Hackcelerate '27 and Hacksprint 3.0: verified rules, problem statements, and council picks (as of 17 Dec 2026)

Method: the Devfolio public API (JSON) was pulled for both 2027 events and both 2026 editions. The official sites were read through WebFetch (plain curl gets a Vercel Security Checkpoint 403). Web searches covered fresh 2025-2026 Tamil Nadu evidence, and the GitHub search API was used for crowding counts (repos created on or after 1 Jan 2026, loose keyword match, so counts are upper bounds). The council uses the six judges from `context.md`, each scoring 1-10, for a total out of 60. Everything is software only.

---

## Q1. Hackcelerate '27: what are the verified rules, timings, judging, prizes, sponsors and problem-statement format?

### Takeaway
Registration is open on Devfolio until the end of 27 Jan 2027, with no screening. The build runs 24 hours, **10:00 AM IST 29 Jan to 10:00 AM IST 30 Jan**, for teams of 2-4, and is free. **Problem statements "drop" at kickoff**, and teams then work on "their selected problem statements under the approved competition tracks". The published judging criteria are Innovation & Originality, Technical Implementation, Impact & Usefulness, Feasibility & Scalability, and Presentation & Demonstration. There is no AI-tool rule. Earlier work is allowed if disclosed. No 2027 sponsors or prize split have been published yet.

### Cited Findings
- **Dates and times.** `starts_at` is 2027-01-29T04:30Z and `ends_at` is 2027-01-30T04:30Z, which is 10:00 AM to 10:00 AM IST. Registration runs from 2026-11-30T18:30Z to 2027-01-27T18:30Z, i.e. from 1 Dec 2026 00:00 IST until midnight at the end of 27 Jan. The venue is SRM IST, Bharathi Salai, Ramapuram — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
- **Format.** "24-Hour Offline Hackathon". The listing says "There will be **no online idea submission or screening round**" and "All registered participants are required to report directly to the event venue". Teams are 2-4 people, entry is free, the prize pool is "₹1,00,000+", and there are 6 tracks — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27) (the same text appears on [hackcelerate27.devfolio.co](https://hackcelerate27.devfolio.co/))
- **Eligibility is wider than in 2026.** It is open to "Undergraduate students, graduates, postgraduate students, PhD candidates, and working professionals" from any institution. The 2026 edition was for current UG students only — [Devfolio 2027](https://api.devfolio.co/api/hackathons/hackcelerate27); [Devfolio 2026](https://api.devfolio.co/api/hackathons/hackcelerate)
- **Registration count.** As of 17 Dec, `participants_count` = 90 against `approx_participant` = 200. The 2026 edition shows 3,705 — [Devfolio API 2027](https://api.devfolio.co/api/hackathons/hackcelerate27); [2026](https://api.devfolio.co/api/hackathons/hackcelerate)
- **Problem statements.**
  - The Devfolio text says "Teams will work on their selected problem statements under the approved competition tracks." — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
  - The official site's roadmap says, under Kickoff & Launch on 29 Jan 2027: "Problem statements drop, teams settle in, and the countdown begins", and lists "Problem statements revealed" as a kickoff item — [hackcelerate.org](https://www.hackcelerate.org/); same text on [hackcelerate.vercel.app](https://hackcelerate.vercel.app/)
  - No problem statements are published anywhere yet (both sites checked).
- **The official site is out of date in places.** It still shows "Registrations: Opening soon" and "Idea Screening (TBA): Teams share a short idea or abstract… picks the squads who will make it to the venue". The Devfolio listing (registration open since 1 Dec, no screening) is newer — [hackcelerate.org](https://www.hackcelerate.org/) vs [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
- **Judging criteria (2027).**
  - Innovation and Originality; Technical Implementation ("quality of development, functionality"); Impact and Usefulness; Feasibility and Scalability; Presentation and Demonstration ("working prototype").
  - The panel is "judges, domain experts, and industry representatives". "The decision of the jury will be final." — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
  - The site says each team gives a live demo of about 5 minutes plus judge Q&A, with "Scoring across all tracks" — [hackcelerate.org](https://www.hackcelerate.org/)
- **Earlier work and AI.**
  - "Core development and implementation must take place within the 24-hour hackathon window." "Participants may research and plan beforehand, but pre-built projects or reused code must be disclosed according to the official rules." — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
  - Neither page mentions AI tools. The site says "Any programming language, framework, or tool may be used" — [hackcelerate.org](https://www.hackcelerate.org/)
- **On site.** "Mentorship and progress reviews"; "Internet connectivity and food will be provided"; bring laptops and chargers — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27). There is also a mid-point check-in — [hackcelerate.org](https://www.hackcelerate.org/)
- **Prizes.** The total is "₹1,00,000+". The Devfolio `/prizes` endpoint returns an empty list, and no split is published — [Devfolio prizes API](https://api.devfolio.co/api/hackathons/hackcelerate27/prizes); [hackcelerate.org](https://www.hackcelerate.org/)
- **Sponsors (2027).** None are listed. The site names only DSC SRM Ramapuram, the Dept of Cloud Computing & Big Data Analytics, and Devfolio as hosting partner — [hackcelerate.org](https://www.hackcelerate.org/)
- **Sponsors (2026), from a search summary of the 2026 version of the site.** Chargezone (title); Devfolio and CodeCrafters (gold); ETHIndia, MK Educational, XYZ and Finlatics (silver); Learnsquare, ESC and BWBS (bronze) — [search result for hackcelerate.vercel.app](https://hackcelerate.vercel.app/) (the page now shows 2027 content, so this could not be re-opened)
- **How 2026 ran.**
  - There was a PPT round on a fixed template, due 15 Jan 2026. "Participants may select any problem statement under approved domains on our website."
  - Shortlisted teams had to RSVP within 48 hours.
  - The judges were "external judges, domain experts, and sponsor representatives".
  - Source: [Devfolio API 2026](https://api.devfolio.co/api/hackathons/hackcelerate); [2026 PPT template](https://docs.google.com/presentation/d/1_M0sUzz2M1ZkbeE3S3iKeJKvisG6fMGS5QLlGTZ3_qA/edit) (its text export holds only placeholder slides: Team name, Idea title, Problem domain)
- **2026 scale.** "3700+ participants, 150+ projects shipped" — [hackcelerate.org](https://www.hackcelerate.org/)
- **Contacts.** dsc.srmramapuram@gmail.com and Discord discord.gg/MWjfAFBzD — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)

### Inferences
- **Problem statements are revealed at the venue.** A team cannot be sure its pre-planned idea will map onto a released statement. The 2026 wording ("select any problem statement under approved domains") suggests a list per track, with Open Innovation probably accepting your own problem. Bring **two ideas in two different tracks** (see Q3) and ask the organisers on Discord or by email now whether Open Innovation accepts a self-defined problem.
- **Track choice barely affects prize odds.** Scoring is "across all tracks" and 2026 had one overall podium (₹50k / 30k / 20k per the earlier playbook). The track matters only for matching a statement.
- **The host is the Big Data and Cloud department.** A visible data pipeline with numbers on screen, plus a cloud deployment, still fits the judging items "Technical Implementation" and "Feasibility & Scalability".
- **"No screening" plus a cap of about 200 may mean first come, first served.** Register the team early, well before 27 Jan.
- **What may be prepared beforehand.** Planning documents, data recipes and contracts are fine. Any code written before 29 Jan 10 AM must be disclosed, so start a fresh repo at kickoff.

### Gaps
- No 2027 prize split, sponsors or published statement list. It is also unclear whether teams may pick their own problem in Open Innovation.
- The 2026 winners were not verifiable. The earlier playbook names AuroraWave (SRM KTR), OverClocked and NEXARA (SMVEC) with unknown projects. Web search found no winners post, and the Devfolio project search returned 0 projects for the 2026 slug.
- Exact demo length (the site says about 5 min) and the judging rounds are not in the Devfolio rules.

---

## Q2. Hackcelerate: how should Kavach-APK / Thadam be framed to avoid the Fintech clichés, and should it go in Open Innovation?

### Takeaway
Pitch it as **fraud response in the first hour after a scam, not fraud detection**. The hero is a code-evidence verdict on the APK, plus a UTR timeline and a freeze-request pack that the bank and 1930 can act on, in Tamil. Enter Fintech if a kickoff statement mentions fraud or payments safety. Otherwise use Open Innovation as "citizen cyber-incident response". The track matters less than the framing, because scoring is across all tracks.

### Cited Findings
- **The Fintech track text itself lists the cliché.** "digital payment systems, banking applications, investment platforms, fraud detection, and financial inclusion solutions" — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
- **Recovery, not detection, is the unmet need.**
  - Coimbatore lost ₹87.16 crore to cyber fraud in 2025 (9,960 complaints, 7,779 financial-fraud cases) and recovered only ₹7.65 crore, under 10%.
  - A senior cyber officer: "Timely sharing of information by banks is vital. Any delay slows down investigations and significantly reduces the chances of freezing or recovering stolen money."
  - A fake traffic-fine WhatsApp message linked to an app resembling a transport-department app, and one victim lost ₹1 lakh within minutes.
  - Source: [The News Minute, 6 Jan 2026](https://www.thenewsminute.com/tamil-nadu/cyber-fraud-losses-in-tns-coimbatore-cross-rs-87-crore-in-2025-recovery-below-10-pc)
- **Statewide scale.** Tamil Nadu recorded over 1.09 lakh cyber-fraud complaints in 2025 and losses near ₹1,100 crore — [The South First](https://thesouthfirst.com/tamilnadu/cyber-fraud-complaints-in-tamil-nadu-cross-one-lakh-losses-near-rs-1100-crore/) (search summary)
- **Mule networks.** Tamil Nadu police arrested 837 people in a 48-hour drive against mule accounts, linked to 9,804 NCRP complaints worth ₹545.27 crore — [ThePrint, Aug 2026](https://theprint.in/india/tamil-nadu-police-arrest-837-in-48-hour-crackdown-on-cybercrime-networks/3009963/) (search summary)
- **Crowding: both halves of Kavach have 2026 clones.**
  - "scam apk" returns 74 repos created in 2026, e.g. scamlight-web (Nov 2026) and Android-adb-Trojan-Scanner (Dec 2026) — [GitHub search](https://github.com/search?q=scam+apk+created%3A%3E%3D2026-01-01&type=repositories)
  - "apk analyzer scam" returns 3, including **NeerajMv-Sec/Kavach-Engine (Oct 2026)** and apk-scam-analyzer (Nov 2026) — [GitHub search](https://github.com/search?q=apk+analyzer+scam&type=repositories)
  - "golden hour cyber fraud" returns 13, all from 2026: golden-hour (10 Dec), GoldenHour (9 Dec), Golden-Hour-Voice (30 Nov), RAKSHIO (27 Nov) — [GitHub search](https://github.com/search?q=golden+hour+cyber+fraud&type=repositories)
  - "Kavach" is already used on Devpost (KavachUPI and others), per earlier notes — [Devpost KavachUPI](https://devpost.com/software/kavachupi-real-time-upi-qr-link-scam-call-shield)

### Inferences
- **One-line frame:** "Every Fintech team builds a fraud detector. We built what you need in the 60 minutes after the fraud already happened."
- **Three heroes, each narrower than the clones:**
  1. **APK verdict backed by code evidence.** Show the stealer's SMS-read permission, accessibility abuse and command-and-control (C2) URL, not just a model score. This is the BeachHack Trust Layer's "proof" logic as well.
  2. **UTR timeline from bank SMS**, which produces a pre-filled 1930/NCRP complaint and a bank freeze request (Tamil and English).
  3. **Lockdown checklist** (revoke accessibility, SIM and UPI steps). An optional "don't become a mule" panel ties to the 837-arrest crackdown.
- **Words to avoid on slides:** "real-time UPI fraud detection", "fraud score", "credit", "expense".
- **Name.** Use "Thadam" (தடம், a trace or track). "Kavach" collides with Kavach-Engine and KavachUPI.
- **Track decision at kickoff.**
  - If a Fintech statement mentions fraud, digital-payment safety or customer protection, take Fintech; judges can then measure "Impact & Usefulness" against a named statement.
  - If the Fintech statements are about Web3 payments, credit or investing, file under Open Innovation, since scoring is across all tracks anyway.
  - Do not choose Open Innovation by default. A fraud product in Open Innovation still gets judged against fraud clichés, and it loses the statement match.
- **Reuse constraint.** Thadam is also the natural idea for the BeachHack Trust Layer (applications close 25 Dec) and Inceptrix (19-20 Feb). Building it at Hackcelerate (29-30 Jan), BeachHack (5-7 Feb) and Inceptrix would mean three builds in three weeks, breaking the earlier "two builds in a row at most" rule. That is why Q3 does not make it the Hackcelerate pick.

### Gaps
- No APK-specific Tamil Nadu figure for 2026 was found. The traffic-fine app case is from the 2025 Coimbatore data.
- The South First and ThePrint figures come from search summaries; the articles were not opened.

---

## Q3. Hackcelerate: which software idea wins the six-judge council (pick and backup)?

### Takeaway
**Pick: Nidhi-Kaval** (new; Fintech), 45/60. It is a reconciliation tripwire for public-fund bank accounts, built on the ₹22.3 crore siphoned from a Tamil Nadu Rural Development directorate account in Chennai in October 2026.

**Backup: Vish-Path** (Healthcare), 42/60. It sits in a different track, which hedges against the statements revealed at kickoff.

Thadam (41) and Mismatch Pre-flight (41) are close alternates. Agent Black Box (35) comes last, and goes only if DevQuest has not used it.

### Cited Findings
**New Chennai idea 1: Nidhi-Kaval (public-fund outflow tripwire)**
- **The incident.**
  - Between 12 and 30 Oct 2026, unidentified people gained unauthorised access to the Director's account at an HDFC Bank branch in CIT Nagar, Nandanam (Chennai) and moved **₹22.30 crore** electronically "without the department's approval".
  - A Block Development Officer filed the complaint with the Chennai Police Commissioner.
  - Source: [The South First, 10 Nov 2026](https://thesouthfirst.com/tamilnadu/cyber-fraudsters-siphon-off-rs-22-30-crore-from-tamil-nadu-rural-development-department/) (search summary)
- **Source of the money.** Fifteenth Finance Commission Health Sector Grants — [The News Minute](https://www.thenewsminute.com/tamil-nadu/cybercriminals-siphon-rs-223-cr-from-tamil-nadu-rural-healthcare-funds) (search summary)
- **Where the largest amount went.** ₹14 crore was diverted from the account linked to the Mandapam panchayat union (Ramanathapuram). Some outlets say ₹22.1 crore — [ThePrint](https://theprint.in/india/over-rs-22-cr-siphoned-from-tn-panchayat-bank-accounts-cyber-fraud-syndicate-suspected/3095447/) (search summary)
- **Arrests.** Seven mules and agents were arrested — [DT Next](https://www.dtnext.in/news/tamilnadu/7-mules-agents-arrested-for-aiding-theft-of-rs-22-crore-from-tn-rural-development-department-bank-account). Arrests later reached nine, with the alleged mastermind at large — [The420](https://the420.in/tamil-nadu-fund-fraud-arrests/) (both search summaries)
- **Crowding.**
  - "fund diversion detection" returns 0 repos — [GitHub](https://github.com/search?q=fund+diversion+detection&type=repositories)
  - "treasury fraud" returns 21 in 2026, mostly unrelated (e.g. a dual-control expense desk) — [GitHub](https://github.com/search?q=treasury+fraud+created%3A%3E%3D2026-01-01&type=repositories)
  - Mule-graph detectors are crowded: "mule account" returns 450 in 2026, and "money mule" 337 (e.g. money-mule-ring-detector, 17 Dec 2026) — [GitHub](https://github.com/search?q=mule+account+created%3A%3E%3D2026-01-01&type=repositories)

**New Chennai idea 2: Closure-Check (verifying Greater Chennai Corporation 1913 rain complaints)**
- GCC logged **1,212 complaints in 24 hours** by 5 AM on 21 Oct 2026, mostly waterlogging, and said most were cleared. Complaints come in through the 1913 helpline and social media — [News Today, 22 Oct 2026](https://newstodaynet.com/2026/10/22/chennai-logs-1212-rain-complaints/) (search summary)

**Evidence carried from earlier notes (not re-opened today)**
- **Vish-Path.**
  - A 66-year-old died after a snakebite at a Tamil Nadu hospital in October 2026 — [Medical Dialogues](https://medicaldialogues.in/news/health/hospital-diagnostics/66-year-old-dies-after-snakebite-at-tamil-nadu-hospital-inquiry-ordered-181318)
  - Tamil Nadu recorded 15,837 snakebites and 26 deaths in 2025 (DT Next, per `hacksprint-3.md`)
  - "antivenom" returns 53 repos in 2026, e.g. snakebite-intelligence (15 Dec 2026) and sarpa-raksha (5 Dec 2026) — [GitHub](https://github.com/search?q=antivenom+created%3A%3E%3D2026-01-01&type=repositories)
- **Mismatch Pre-flight.**
  - One in five EPF claims is still rejected — [Business Today, 7 Jul 2026](https://www.businesstoday.in/personal-finance/news/story/epfos-instant-pf-withdrawal-promise-has-a-catch-one-in-five-claims-still-gets-rejected-541466-2026-07-07)
  - "EPF claim" returns 33 repos in 2026, including EPFO-Claim-Rejection-Copilot (Aug 2026) — [GitHub](https://github.com/search?q=EPF+claim+created%3A%3E%3D2026-01-01&type=repositories)
- **Compensation Auditor.**
  - "UPI compensation" returns 4 repos, including **sunilsk17/paisa-wapas (Nov 2026)** and refundradar (Jul 2026); "failed upi reversal" returns 0 — [GitHub](https://github.com/search?q=UPI+compensation&type=repositories)
  - No complaint counts were found (earlier notes).
- **Agent Black Box.**
  - Clones from Dec 2026: orchestra-dev/librarian, seedfunded/symgraft and agent-trace. "git worktree agents orchestrator" returns 489 repos — [GitHub](https://github.com/search?q=git+worktree+agents+orchestrator&type=repositories) (from `council_selection.md`)
  - The evidence is arXiv-only.

### Inferences
**Council scores (1-10 per judge; total /60). Reuse = number of the five chosen events the idea fits (BeachHack track noted).**

| # | Idea (track) | J1 Fit | J2 Jury | J3 Feasible | J4 Original | J5 Evidence | J6 AI fit | **Total** | Reuse |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Nidhi-Kaval** (Fintech) | 8 | 7 | 7 | 7 | 8 | 8 | **45** | 4 (BeachHack Rails or Agents in Production, DevQuest, Inceptrix, Hackcelerate) |
| 2 | **Vish-Path** (Healthcare) | 7 | 6 | 7 | 7 | 7 | 8 | **42** | 4 (Hackcelerate, Hacksprint, DevQuest, Inceptrix) |
| 3 | Thadam / Kavach-APK (Fintech, "fraud response") | 7 | 6 | 7 | 5 | 8 | 8 | **41** | 5 (BeachHack Trust Layer, DevQuest, Inceptrix, Hackcelerate, Hacksprint Open, weak) |
| 4 | Mismatch Pre-flight (Fintech / Open) | 7 | 5 | 7 | 7 | 7 | 8 | **41** | 4 (BeachHack Agents in Production, DevQuest, Inceptrix, Hackcelerate) |
| 5 | Compensation Auditor (Fintech) | 7 | 5 | 8 | 6 | 4 | 7 | **37** | 4 (BeachHack Rails, DevQuest, Inceptrix, Hackcelerate) |
| 6 | Closure-Check (Environment) | 6 | 5 | 8 | 4 | 6 | 8 | **37** | 4 (BeachHack Earth Systems, DevQuest, Inceptrix, Hackcelerate) |
| 7 | Agent Black Box (Open Innovation) | 5 | 5 | 6 | 5 | 5 | 9 | **35** | 4 (BeachHack Agents or Toolchain, DevQuest, Inceptrix, Hackcelerate) |

**One-line reasons per judge**
- **Nidhi-Kaval.**
  - J1: Fintech names fraud detection, and the Big Data host rewards a ledger pipeline.
  - J2: a Chennai jury will know the October case; bank and industry judges like maker-checker controls.
  - J3: the hard part is synthetic ledgers plus sanction orders; the rules, the payee-novelty check, a 2-hop mule check and the alert UI are all 24 h work.
  - J4: no repo matches "fund diversion"; avoid leading with the crowded mule graph.
  - J5: rupee figure, dates, a Chennai bank branch and arrests, but how access was gained is not public, and the sources are search summaries.
  - J6: generator, rules, graph and UI split cleanly across four agents, and the demo runs offline.
- **Vish-Path.**
  - J1: fits Healthcare's "medical accessibility".
  - J2: health is easy for a mixed jury.
  - J3: the OSRM extract must be prepared before the event (disclose it).
  - J4: loose 2026 clones exist, but none route callers by stock.
  - J5: Oct 2026 death and 2025 state figures, but the stock data is simulated.
  - J6: clean module split.
- **Thadam.**
  - J1: Fintech fraud, but invites the cliché.
  - J2: consumer appeal, no sponsor tie.
  - J3: feasible if kept to three heroes.
  - J4: 74 + 13 clones in 2026, and the name is taken.
  - J5: strong Tamil Nadu and Coimbatore numbers.
  - J6: clean split.
- **Mismatch.**
  - J1: pipeline fit.
  - J2: dry on stage.
  - J3: synthetic PDFs are the bottleneck.
  - J4: few reconciliation clones.
  - J5: 1 in 5 EPF claims rejected.
  - J6: clean split.
- **Compensation Auditor.**
  - J1: payments.
  - J2: thin.
  - J3: easy.
  - J4: paisa-wapas already exists (Nov 2026).
  - J5: no complaint data.
  - J6: fine.
- **Closure-Check.**
  - J1: civic more than environmental.
  - J2: low.
  - J3: easy.
  - J4: flood apps are everywhere.
  - J5: a single-outlet count.
  - J6: fine.
- **Agent Black Box.**
  - J1: no matching domain.
  - J2: niche.
  - J3: 24 h is tight.
  - J4: crowded.
  - J5: arXiv only.
  - J6: best possible agent dogfooding.

**What the winning version of Nidhi-Kaval looks like (no PRD, just the shape)**
- **Claim.** Every debit from a scheme account should match an approved sanction or payment order. Nidhi-Kaval reconciles bank debits against sanctions continuously, not at month end. It flags any debit that has no sanction, goes to a first-seen payee, comes in a velocity burst, happens out of hours, or lands within two hops of a known mule. Within minutes it drafts the bank freeze request and the 1930/NCRP report.
- **Hook.** "₹22.3 crore left one Chennai account in transfers between 12 and 30 Oct 2026 without the department's approval. We show the first unmatched debit going red in minutes."
- **Do not claim it would have stopped that case.** The access method is not public.
- **Data and demo.** Synthetic ledgers for a few hundred block accounts plus sanction files, and a payroll-scale batch run with throughput numbers (for the Big Data judges). Precision and recall against injected anomalies go on screen.
- **Module split.**
  - Agent A: schema and generator.
  - Agent B: the reconciliation rules engine (DuckDB).
  - Agent C: the payee-novelty and mule-hop graph.
  - Agent D: alerting, the freeze-request drafter and the dashboard.
- **Name.** Nidhi (fund) + Kaval (காவல், guard). No GitHub repo by that name was checked; check before using.

**Recommendation**
- **Pick Nidhi-Kaval** for Fintech. It is fresh, local to Chennai, non-cliché and pipeline-heavy, and it keeps Thadam unbuilt for BeachHack and Inceptrix.
- **Backup Vish-Path** for Healthcare. If the kickoff statements leave no room in Fintech, switch tracks rather than force a fit.
- **Switch the backup to Thadam** only if the team decides Thadam will *not* be built at BeachHack or Inceptrix within two weeks of 30 Jan.
- **Agent Black Box only if DevQuest (22-23 Jan) did not use it.** Two builds of it in eight days would break the reuse rule.

### Gaps
- The Nidhi-Kaval incident sources were seen in search summaries only, with figures that differ (₹22.30 crore vs ₹22.1 crore). Re-open The South First and The News Minute before putting numbers on slides.
- No user interview or official statement on how sanction and bank reconciliation is done today (PFMS or IFHRMS) was found. The "continuous vs month-end" contrast is the team's hypothesis to verify.
- Closure-Check relies on one outlet's count for one spell. There is no season total.

---

## Q4. Hacksprint 3.0: what are the verified rules, PPT requirements, shortlist and confirmation process, problem statements, judging and AI rules?

### Takeaway
- **Round 1.** Upload the idea PPT on Devfolio by **28 Dec 2026, 11:59 PM IST**. It must cover six named sections: Problem Statement, Proposed Solution, Innovation, Feasibility, Expected Impact and Team Portfolio. No 3.0 template is published.
- **Shortlist.** The site now says finalised teams are announced on **4 Jan 2027**; the earlier brief said 5 Jan, 5 PM.
- **Final.** 8:00 AM 5 Feb to 8:00 PM 6 Feb at KAHE.
- **Fee (new).** Shortlisted teams pay **₹500 per person**, through the Razorpay link in the dashboard only.
- **Problem statements.** None are published per track. The Cyberwave track is sponsor-defined and accepts simulation.
- **AI.** AI tools are allowed if the team can explain its implementation. Earlier components must be disclosed.

### Cited Findings
- **Dates and times.**
  - Registration runs from 2026-11-08T02:15Z to **2026-12-28T18:29Z** (28 Dec, 11:59 PM IST).
  - `starts_at` is 2027-02-05T02:30Z (8:00 AM IST 5 Feb) and `ends_at` is 2027-02-06T14:30Z (8:00 PM IST 6 Feb).
  - Teams are 2-5 people. `review` = true (screened).
  - 1,279 registered as of 17 Dec, against `approx_participant` of 5000+.
  - Source: [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
  - The Devfolio prose still says "Final-Round Dates: To be announced" — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
- **Site timeline.**
  - Registration opens Nov 8, 2026.
  - "Project Idea Submission Deadline (DEC 28, 2026)".
  - "**Finalized Teams Announced (JAN 4, 2027)**: The roster is sealed. Every confirmed posse receives their official dispatch".
  - "HackSprint 3.0 Begins (FEB 5–6, 2027)".
  - "Winner Announcement (FEB 6, 2027 · 8:00 PM)".
  - Source: [hacksprint.tech](https://www.hacksprint.tech/)
  - This conflicts with the coordinator brief and playbook ("shortlist 5 Jan 5 PM") — [hacksprint-3.md](../../reports/hackathon-playbooks/hacksprint-3.md)
- **PPT content.**
  - "Problem Statement… Proposed Solution… Innovation… Feasibility… Expected Impact… **Team Portfolio**: Relevant projects, technical skills, and previous work, where available."
  - Screening criteria: "innovation, problem relevance, feasibility, technical approach, potential impact, and relevant portfolio experience".
  - Source: [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
- **Template.** No 3.0 PPT template is linked on Devfolio, the site or the guidelines page — [hacksprint.tech](https://www.hacksprint.tech/); [guidelines](https://www.hacksprint.tech/guidelines). The 2.0 template link now returns HTTP 410 (deleted) — [2.0 template](https://docs.google.com/presentation/d/1hWmofLq_oe_ZI_n_gTTszlc0AqkJIQyhz1n0iyBXEO8/); linked from [Devfolio API 2.0](https://api.devfolio.co/api/hackathons/hacksprint2)
- **Final judging.** Three slightly different lists are published:
  - "innovation, technical implementation, functionality, feasibility, problem-solving, and overall impact" — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
  - "innovation, real-world impact, technical execution, usability" plus presentation and demo; "Build a working solution that clearly addresses the chosen track or problem" — [site FAQ](https://www.hacksprint.tech/)
  - "innovation, creativity, technical implementation, feasibility, scalability, real-world impact, and presentation". The jury's decisions are binding, and participants must not approach jurors to challenge scores — [guidelines](https://www.hacksprint.tech/guidelines)
- **AI and originality.**
  - "AI-powered tools and platforms may be used to assist project development. However, participants must understand and be able to explain their implementation."
  - "Previously developed projects must not be presented as entirely new projects". Pre-existing components must be disclosed.
  - "Projects must be developed within the official 36-hour hackathon period."
  - Source: [guidelines](https://www.hacksprint.tech/guidelines)
- **Tracks.**
  - AgroTech; MedTech; EduTech.
  - WildVisionTech: "AI- and ML-powered solutions for wildlife conservation, anti-poaching intelligence, environmental monitoring, and biodiversity protection".
  - Open Innovation.
  - **Cyberwave Physical AI Challenge:** "Build a Physical AI project using Cyberwave that enables robots to sense, decide, and act. Simulation is accepted." Eligibility: "HackSprint 3.0 registration, free Cyberwave accounts for all team members, and project submission under the Cyberwave Track."
  - Source: [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
- **No per-track problem statements** appear on Devfolio, the site, the guidelines page or the brochure. The brochure is a one-page Canva poster listing tracks and phone numbers — [brochure PDF](https://www.hacksprint.tech/pdf/HS3_Brochure.pdf)
- **Precedent for sponsor-set statements.** Hacksprint 2.0 had a sponsor "Special Track: Rentr Mission" with a fixed statement: "Design a 'Contractor Job & Work Order Management Module'" — [Devfolio API 2.0](https://api.devfolio.co/api/hackathons/hacksprint2)
- **Fees and logistics.**
  - "Registering and submitting your idea is completely free… Only teams shortlisted for the final round pay: ₹500 per person". This covers 6 meals plus tea and coffee.
  - Accommodation is offered only for the nights of 4 and 6 Feb, on request, at extra cost.
  - Payment goes only through "our college's official Razorpay link, shown after login in the participant dashboard… Don't pay through any other link, QR code, UPI ID or number, even from a WhatsApp group."
  - Source: [hacksprint.tech](https://www.hacksprint.tech/); [guidelines](https://www.hacksprint.tech/guidelines)
- **Team changes.** "Any changes to team members must be approved by the Organizing Committee." No withdrawal or refund policy is published — [guidelines](https://www.hacksprint.tech/guidelines)
- **Prizes.**
  - "₹1,00,000 WORTH OF PRIZES & REWARDS". The 1st to 3rd place amounts are "to be announced soon".
  - Special awards: Best Innovation (track-specific), Best Beginner Team, Best Social Impact, Devfolio Special Prize. No sponsor bounties are listed.
  - Source: [prizes](https://www.hacksprint.tech/prizes)
- **Sponsors.** Organising partner Vygron; Diamond **Cyberwave**; Platinum Vimani; Gold Devfolio, HackIndia and Unstop; co-sponsors Adaption Labs, **ElevenLabs** and Eventopia. Organised by the Dept of CSE, KAHE, and the Metaverse Students Association — [hacksprint.tech](https://www.hacksprint.tech/)
- **Contacts.** Bala Surya S (lead organiser) +91 95970 75831; alternate +91 73732 50006; hacksprint.official@gmail.com; WhatsApp group chat.whatsapp.com/C9gawXXKFtr76gk6YoUe3K ("All official announcements are shared only in our WhatsApp group") — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3); [hacksprint.tech](https://www.hacksprint.tech/)
- **Hacksprint 2.0 scale.**
  - The Devfolio `participants_count` is 4,190; the dates were 21-22 Jan 2026; teams of up to 6 — [Devfolio API 2.0](https://api.devfolio.co/api/hackathons/hacksprint2)
  - About 350 developers took part in the final, per a search summary of the 2.0 page — [hacksprint2.devfolio.co](https://hacksprint2.devfolio.co/)
- **Cyberwave platform.**
  - "One platform from the first simulation to robots in production". Simulation uses "the same runtime as the robot, with only the driver swapped" (example: MuJoCo for the Unitree Go2).
  - Catalog: UR5e arm; Go2, Spot and ANYmal quadrupeds; DJI Mavic 3 Enterprise and Skydio X2 drones; MiR250 base; IP cameras.
  - Python SDK, REST API, CLI, plus an agent skill — [cyberwave.com](https://cyberwave.com)
  - The free "Explore" plan gives 50 credits a month, unlimited catalog twins and 1 edge device. Cloud MuJoCo costs 0.01 credits per minute and GPU Isaac Sim 0.05 credits per minute — [pricing](https://cyberwave.com/pricing)
- **What other Cyberwave simulation projects look like** (Builders Program Cohort 3, Nov-Dec 2026): warehouse shelf audit with an SO-101 arm ([shelfcheck](https://github.com/pintu544/shelfcheck)), hospital medicine delivery with Spot ([medidog-cyberwave](https://github.com/akashakhade/medidog-cyberwave)), a robot dog that "reads the person before it moves" ([reads-first-moves-second](https://github.com/cozion1/reads-first-moves-second)), and a fail-closed policy gate for robot twins ([gatekeeper-for-robots](https://github.com/HasanAsgap/gatekeeper-for-robots))

### Inferences
- **PPT outline.** Use the six Devfolio headings exactly as slide titles (one slide each), plus title, architecture and references slides. 9-10 slides in total.
- **Team portfolio slide.** List the members' real GitHub projects and earlier hackathon entries. DevQuest and Hackcelerate happen after 28 Dec, so they cannot be cited.
- **Expect about 1 in 12 to reach the final.** About 350 finalists out of 4,190 registrants in 2.0; this is an inference from two differently scoped counts.
- **The fee changes the BeachHack hedge.** Confirming Hacksprint as insurance now costs ₹2,000 for four people, with no refund policy published.
- **The old playbook's Aanai-Mesh (geophones, Pi, 4G modem) is hardware and is now off the table.** Use the software-only Aanai-Sanket instead.

### Gaps
- No RSVP or payment deadline after the shortlist is published. There is no withdrawal or refund rule, no 3.0 template, and no pitch length.
- The shortlist date conflicts: 4 Jan (site, today) vs 5 Jan 5 PM (earlier brief). The Unstop page, which may hold the 5 Jan date, could not be read.
- It is unknown whether one team may submit two ideas, and whether the Cyberwave track has its own prize. The prizes page lists none.

---

## Q5. Hacksprint vs BeachHack: when and how to withdraw politely if both shortlist?

### Takeaway
Hacksprint shortlists on 4 Jan (possibly 5 Jan); BeachHack announces results on 6 Jan and confirms between 7 and 12 Jan. Hold the Hacksprint payment until the BeachHack result if no payment deadline forces it earlier. Then withdraw from Hacksprint on 6-7 Jan, by email and to the lead organiser, so a waitlisted team gets the slot.

### Cited Findings
- Hacksprint finalised teams are announced 4 Jan 2027, and confirmed teams get an "official dispatch" — [hacksprint.tech](https://www.hacksprint.tech/)
- Hacksprint finalists pay ₹500 per person through the dashboard's Razorpay link. No refund or withdrawal policy is published, and team changes need committee approval — [hacksprint.tech](https://www.hacksprint.tech/); [guidelines](https://www.hacksprint.tech/guidelines)
- BeachHack: screening 2-6 Jan, results 6 Jan, confirmation 7-12 Jan — [context.md](context.md) (coordinator brief; BeachHack not re-checked here)
- Contacts: hacksprint.official@gmail.com; Bala Surya S +91 95970 75831 — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)

### Inferences
**Plan**
1. **28 Dec:** submit the Hacksprint PPT (Aanai-Sanket). This is three days after the BeachHack application closes on 25 Dec.
2. **4 Jan (or 5 Jan):** if shortlisted, read the dispatch for a payment deadline.
   - If the deadline is after 6 Jan, wait.
   - If it is before 6 Jan, phone Bala Surya on 4 Jan and ask for a hold until the evening of 6 Jan, explaining that another result is due.
   - If refused, choose between paying ₹2,000 as insurance (likely non-refundable) and letting the slot go.
3. **6 Jan:**
   - **BeachHack accepts:** confirm BeachHack, then withdraw from Hacksprint the same day.
   - **BeachHack rejects:** pay the Hacksprint fee and confirm.
4. **Keep the same idea out of both applications.** BeachHack's idea comes from its six tracks (Trust Layer, Earth Systems and so on), Hacksprint's is Aanai-Sanket. This follows the rule against reusing an idea across events with overlapping dates.

**Withdrawal message** (email plus a WhatsApp copy to the lead organiser):
> Subject: Hacksprint 3.0 – Team <name> (<Devfolio project link>) withdrawing from the final
> Dear Hacksprint 3.0 team, thank you for shortlisting us. Our team has a prior commitment to another event on 5–6 Feb, so we are withdrawing from the final so that a waitlisted team can take our place. [If paid: we paid ₹<amount> on <date>, reference <Razorpay ID>; we would be grateful for a refund if your policy allows.] We hope to take part in a future edition. Regards, <name, phone>

### Gaps
- No published Hacksprint payment or RSVP deadline. If there is one, it will be in the 4 Jan dispatch or the WhatsApp group.

---

## Q6. Hacksprint: which idea wins the six-judge council (pick and backup)?

### Takeaway
**Pick: Aanai-Sanket** (WildVision), 46/60. It is report-driven and software only, alerting only the households in a herd's predicted path, in Tamil. Pitch it as the last-mile targeting layer on top of Tamil Nadu's cameras, drones and patrol squads.

**Backup: Vish-Path** (MedTech), 43/60.

A Cyberwave simulation spin-off, **Aanai-Drone** (42/60), is worth it only if a one-day Cyberwave spike before 28 Dec works, because it would be the Diamond sponsor's track.

### Cited Findings
- **Scale of the problem in Coimbatore division** (320 sq km, more than 300 elephants), over ten months: elephants left reserve forests **nearly 5,000 times** and **raided crops 690 times**, and **ten people were killed**.
- **Ranger on the old alerts:** "Whenever alerts were issued, people from nearby areas would gather out of excitement to watch the elephants". The previous methods were SMS and loudspeakers.
- **Current cameras cover only hotspots.** Thermal and optical cameras sit at Madukkarai, Maruthamalai and Thadagam. "Covering the entire 320 sq km area is not feasible". An early-warning system was due "within a couple of months", alerting farmers and staff, with budget limits.
- Source for the three points above: [DT Next/PTI, updated 29 Oct 2025](https://www.dtnext.in/amp/story/news/tamilnadu/coimbatore-forest-officials-turn-to-ai-to-curb-rising-elephant-raids-851248)
- **Recent incident.** A tusker killed a 56-year-old man riding home in Valparai on 7 Dec 2026 — [Nature World News, 8 Dec 2026](https://www.natureworldnews.com/articles/74311/20261208/tusker-kills-56-year-old-man-riding-home-his-motorcycle-valparai-near-kerala-border.htm)
- **Official study.** The WII report on human-elephant conflict in Tamil Nadu, 2010-2025, names Coimbatore, Sathyamangalam, Gudalur, Hosur, Anamalai and Mudumalai as concentration landscapes — [WII PDF](https://wii.gov.in/uploads/media/pdf/documents/Human_Elephant_Conflict_Tamilnadu_2010_2025.pdf) (search summary)
- **Drones already in use.** Gudalur division deployed thermal drones extensively at night and in the early morning during the 2026 monsoon — [NewKerala, 6 Jun 2026](https://www.newkerala.com/news/a/monsoon-vigil-intensified-gudalur-as-tn-forest-dept-831.htm) (search summary). The department had earlier planned thermal drones to detect elephants, with announcements made from vehicles — [Lokmat Times](https://www.lokmattimes.com/national/man-elephant-conflict-tn-forest-dept-to-introduce-thermal-drones-to-track-wild-jumbos/amp) (search summary)
- **Crowding for elephant alerts.** "elephant alert" returns 62 repos created in 2026, including elephant-alert-post (15 Dec) and gaja-alert-dambulla (13 Dec); "elephant conflict" returns 68, including GajaSentinel (12 Dec) and FORESTGUARD (8 Dec) — [GitHub](https://github.com/search?q=elephant+alert+created%3A%3E%3D2026-01-01&type=repositories); [GitHub](https://github.com/search?q=elephant+conflict+created%3A%3E%3D2026-01-01&type=repositories)
- **Crowding for crop-damage claims.** "crop damage compensation" returns 4 repos from 2026, e.g. shetkari-sahayak (Nov 2026) and an agriculture-disaster compensation portal (Jul 2026) — [GitHub](https://github.com/search?q=crop+damage+compensation&type=repositories)
- **Coimbatore cyber-fraud evidence for Kavach in Open Innovation.** ₹87.16 crore lost in 2025, under 10% recovered — [The News Minute](https://www.thenewsminute.com/tamil-nadu/cyber-fraud-losses-in-tns-coimbatore-cross-rs-87-crore-in-2025-recovery-below-10-pc)
- **Cyberwave.** Track rules, pricing and the cohort projects are in Q4 — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3); [pricing](https://cyberwave.com/pricing)

### Inferences
**Council scores (1-10; total /60)**

| # | Idea (track) | J1 Fit | J2 Jury | J3 Feasible | J4 Original | J5 Evidence | J6 AI fit | **Total** | Reuse |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Aanai-Sanket** (WildVision) | 9 | 7 | 8 | 5 | 9 | 8 | **46** | 5 (Hacksprint, BeachHack Earth Systems, Hackcelerate Environment, DevQuest, Inceptrix) |
| 2 | **Vish-Path** (MedTech) | 8 | 6 | 7 | 7 | 7 | 8 | **43** | 4 |
| 3 | Aanai-Drone twin (Cyberwave) | 8 | 9 | 5 | 7 | 6 | 7 | **42** | 1-2 (Hacksprint; maybe BeachHack Edge) |
| 4 | Payir-Eedu, crop-raid compensation claims (AgroTech, new) | 8 | 6 | 8 | 7 | 5 | 8 | **42** | 4 (Hacksprint, BeachHack Earth Systems, DevQuest, Inceptrix) |
| 5 | Thadam / Kavach (Open Innovation) | 5 | 5 | 7 | 5 | 8 | 8 | **38** | 5 |

**One-line reasons per judge**
- **Aanai-Sanket.**
  - J1: a dedicated track, and "problem relevance" is a screening criterion.
  - J2: a Coimbatore jury lives with this; ElevenLabs (co-sponsor) Tamil voice for the calls; Best Social Impact.
  - J3: no hardware: report intake, a MegaDetector photo filter, a path model, the geofence, and voice or WhatsApp in trial mode.
  - J4: 130 elephant repos in 2026, so the novelty must be the household targeting, not detection.
  - J5: the strongest local numbers, plus a ranger quote on why broadcasts fail.
  - J6: clean split.
- **Vish-Path.**
  - J1: MedTech's "medical accessibility".
  - J2: plain.
  - J3: needs OSRM prepared beforehand.
  - J4: few true clones.
  - J5: good, but the stock data is simulated.
  - J6: clean.
- **Aanai-Drone.**
  - J1: exactly the Cyberwave brief (sense, decide, act; simulation OK).
  - J2: the Diamond sponsor's own track.
  - J3: a new platform, and drone simulation is unconfirmed (only the MuJoCo Go2 example).
  - J4: cohort projects are warehouse and hospital; no wildlife projects seen.
  - J5: Tamil Nadu flies thermal drones at night, but the need for autonomy is not evidenced.
  - J6: the agent skill and MCP help, but simulation debugging is slow.
- **Payir-Eedu.**
  - J1: AgroTech.
  - J2: ElevenLabs Tamil voice intake.
  - J3: easy.
  - J4: 4 repos.
  - J5: 690 crop raids, but no fresh source on claim friction.
  - J6: clean.
- **Kavach.**
  - J1: Open lane, weak fit with KAHE's themes.
  - J2: low.
  - J3: fine.
  - J4: crowded.
  - J5: strong Coimbatore numbers.
  - J6: clean.

**How to frame Aanai-Sanket so it is not "another elephant camera"**
- **Inputs are anything that sees an elephant:** a squad report, a villager's Tamil voice note with a photo, or a camera or drone detection. The output is a call to only the 3-5 households in the predicted path, naming the lane, in Tamil.
- **Contrast slide:** village-wide SMS draws crowds (the ranger quote) vs targeted calls.
- **Credit the precedents:** Chhattisgarh's Gajsanket and the department's own cameras and drones. Position the product as the routing layer that the department's planned early-warning system needs.
- **Demo hero:** one teammate's phone rings with "யானை…" ("elephant…"); two neighbours' phones stay silent, with the reason shown on the map.
- **Pairs with Payir-Eedu.** The same incident log can pre-fill a crop-damage compensation claim, a strong "Expected Impact" line.

**Recommendation**
- **Pick Aanai-Sanket** for WildVision.
- **Backup Vish-Path** for MedTech, if a second idea is allowed or WildVision looks oversubscribed.
- **Aanai-Drone only if** someone spends one day before 28 Dec getting a Cyberwave twin to run a scripted patrol and a detection-triggered workflow. If that works, the Cyberwave track probably has fewer, more specialised entrants and direct sponsor attention. If it does not, drop it.

### Gaps
- No fresh 2026 source was found on how hard it is to claim crop-damage compensation. Search turned up a ₹25,000/acre cap and "₹500 claims are a hassle" quotes only from undated or 2016 DT Next and Deccan Chronicle results, so Payir-Eedu's J5 is provisional.
- Not verified: whether Cyberwave simulates drones (vs only quadrupeds and arms), and whether the Hacksprint Cyberwave track has its own prize.
- The WII report, NewKerala and Lokmat items were seen in search summaries only.
- Tamil Nadu's planned early-warning system status after Oct 2025 was not found.

---

## Q7. Reuse and crowding across the five chosen events

### Takeaway
- Thadam has the widest fit (5 of 5), so spend it where it is strongest: the BeachHack Trust Layer application and Inceptrix. Do not also build it at Hackcelerate.
- Aanai-Sanket also fits 5 of 5 but belongs at Hacksprint.
- The new Nidhi-Kaval gives Hackcelerate a fresh, Chennai-local Fintech entry. It can be re-pitched at Inceptrix or DevQuest if Thadam is used elsewhere.

### Cited Findings
- **2026 crowding counts (GitHub, repos created since 1 Jan 2026; loose match):**
  - scam apk 74; golden hour cyber fraud 13 (all Nov-Dec 2026); money mule 337; mule account 450.
  - elephant alert 62; elephant conflict 68; antivenom 53; snakebite 120.
  - EPF claim 33; UPI compensation 4; crop damage compensation 4; fund diversion detection 0.
  - cyberwave 108 (many unrelated name clashes, but at least 8 Cyberwave Builders cohort simulation projects).
  - Sources: [GitHub search API, queried 17 Dec 2026](https://github.com/search?q=scam+apk+created%3A%3E%3D2026-01-01&type=repositories) and the per-idea links in Q2, Q3 and Q6.
- **Devpost and Devfolio crowding (from earlier notes).** The name "Kavach" is used on Devpost (KavachUPI, sambhavv). Devpost "challan apk" returns 1 (Ruko) — [council_selection.md](../Two%20reusable%20hackathon%20PRDs/council_selection.md)
- **BeachHack S8 tracks** (for the reuse column): Agents in Production; The Toolchain; The Trust Layer; The Rails; The Edge; Earth Systems. "The problem statements come later, on the beach." — [local PDF](sources/beachhack_s8_tracks.pdf)
- **Rules on earlier work at these events:**
  - Hackcelerate: "pre-built projects or reused code must be disclosed" — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
  - Hacksprint: "Previously developed projects must not be presented as entirely new projects" — [guidelines](https://www.hacksprint.tech/guidelines)
  - Inceptrix rejects "reused solutions without meaningful modification" — [Devpost rules](https://inceptrix-hackathon.devpost.com/rules) (from earlier notes)

### Inferences
**Suggested idea per event** (the user's build order: DevQuest, Hackcelerate, BeachHack or Hacksprint, Inceptrix)

| Event | Idea | Why |
|---|---|---|
| DevQuest (Bengaluru, 22-23 Jan) | Agent Black Box or Mismatch Pre-flight (coordinator's call) | Keeps Thadam and Nidhi-Kaval out of Bengaluru until Inceptrix |
| Hackcelerate (Chennai, 29-30 Jan) | **Nidhi-Kaval** (backup Vish-Path) | Fresh Chennai evidence, non-cliché Fintech, pipeline-heavy for the Big Data host |
| BeachHack (5-7 Feb) | Thadam (Trust Layer) or Joli-Kenni, per the BeachHack note | The build follows the statements released on the beach |
| Hacksprint (5-6 Feb, only if BeachHack rejects) | **Aanai-Sanket** (backup Vish-Path) | Different idea from the BeachHack application, as the reuse rule requires |
| Inceptrix (Bengaluru, 19-20 Feb) | Thadam (rewritten deck, new repo, new hero), or Nidhi-Kaval if Thadam was built at BeachHack | Two builds in a row at most |

- **Code must be new at every event.** Carry over specs, synthetic-data recipes, test fixtures and demo scripts as documents only. Disclose earlier outings where a form asks.
- **Expect clones.** Thadam and Aanai-Sanket both face 2026 clones published in the last six weeks. Judges who search GitHub will find them, so every deck needs a "how we differ" line: code-evidence verdict plus recovery pack, and household targeting rather than detection.

### Gaps
- Devpost and Devfolio were not searched for Nidhi-Kaval, Payir-Eedu or the Cyberwave idea; only GitHub was checked today.
- The GitHub counts are loose keyword matches and overcount.

---

## Q8. What could not be opened or verified

### Takeaway
The core rules for both events were verified from Devfolio JSON and the official sites. The main unverified items are the 2026 winners, the 2027 sponsors and prize splits, the Hacksprint post-shortlist deadlines, Unstop content, and several news items seen only in search summaries.

### Cited Findings
- **Official sites through curl.** hackcelerate.org and hacksprint.tech return a "Vercel Security Checkpoint" (HTTP 403). WebFetch did render them — [hackcelerate.org](https://www.hackcelerate.org/); [hacksprint.tech](https://www.hacksprint.tech/)
- **Unstop.** The Hacksprint Unstop page returned only the site title through WebFetch, and the Unstop public API path returned 404 — [Unstop listing](https://unstop.com/hackathons/hacksprint-30-karpagam-academy-of-higher-education-1778597)
- **Devfolio sub-endpoints.** `/prizes` and `/tracks` return empty lists for both events; `/sponsors`, `/faqs` and `/schedule` return 404. The project search for the 2026 slugs (`hackcelerate`, `hacksprint2`) returned 0 projects, so winners could not be checked — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27/prizes)
- **Hacksprint brochure.** A one-page poster with no statements, rules or prizes — [brochure](https://www.hacksprint.tech/pdf/HS3_Brochure.pdf)
- **Hacksprint 2.0 template.** Deleted (HTTP 410) — [link](https://docs.google.com/presentation/d/1hWmofLq_oe_ZI_n_gTTszlc0AqkJIQyhz1n0iyBXEO8/)

### Inferences
- **Before the 28 Dec Hacksprint PPT:** join the Hacksprint WhatsApp group (the only official announcement channel) to watch for a template, sponsor statements or the shortlist date.
- **Before 29 Jan:** join the Hackcelerate Discord to ask whether Open Innovation accepts your own problem statement.

### Gaps
- Not opened at all:
  - Instagram (@dscsrmrmp, @hacksprint3.0), LinkedIn pages and both WhatsApp groups (login walls; not attempted).
  - Cyberwave docs beyond the home and pricing pages.
- Seen only as search summaries:
  - The South First, The News Minute, ThePrint, DT Next and The420 items on the ₹22.3 crore case.
  - The South First (Tamil Nadu ₹1,100 crore) and ThePrint (837 arrests).
  - News Today (1,212 complaints), NewKerala and Lokmat (drones), and the WII report.
  - The Hackcelerate 2026 sponsor list.
- Not re-verified today: the Hackcelerate 2026 winners (AuroraWave, OverClocked, NEXARA, from the earlier playbook), and the prize split (₹50k / 30k / 20k).
