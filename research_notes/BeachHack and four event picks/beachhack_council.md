# BeachHack Season 8: six-track council for a software-only team (17 Dec 2026)

Inputs: the track PDF (all 14 pages read; [Unstop copy](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf), local copy `sources/beachhack_s8_tracks.pdf`), `context.md`, the BeachHack playbook, `council_selection.md`, the Agent Black Box notes from 16 Dec, and fresh checks run today: GitHub search API (repos created after 1 Jan 2026), the Devpost search JSON, Devfolio web search, Kerala news searches and direct fetches.

**Verdict in one line.** Apply in **The Toolchain with Agent Black Box**, reframed as *context-gap attribution* and backed by a clash log the team records itself between 18 and 22 Dec. **Backup: The Trust Layer with Joli-Kenni.** **Earth Systems with Azhimukham** scores highest on jury appeal, but a Tamil Nadu team with no fisher contacts will struggle to supply first-hand evidence by 25 Dec, and it is the track where an unknown on-site problem suits the team least.

Council judges, each 1-10: J1 track fit (that track's four shortlisting questions plus "The Bar"); J2 jury and sponsor appeal; J3 feasibility (4 people plus 4 agents, software only, 36 h, data access); J4 originality and crowding; J5 user evidence (fresh, named person, numbers); J6 AI-workflow fit (clean module split, offline demo). **Reuse** counts strong track fits among the five chosen events (BeachHack, DevQuest, Hackcelerate, Hacksprint, Inceptrix).

---

## Q1. For each track, which candidates fit, which new ideas fit better, and which wins?

### Takeaway
Every track has at least one viable software idea, but they are not equally good:
- **Five ideas score 45-47 out of 60:**
  - Joli-Kenni (Trust Layer) 47.
  - Peru-Ottu, a new Aadhaar name-mismatch fixer (Rails), 47.
  - Azhimukham Go/No-Go (Earth Systems) 47.
  - Theeram, a new ward-level swell-surge alert for the venue's own coast (Earth Systems), 46.
  - Agent Black Box (Toolchain) 45, rising to about 48 once the team has its own clash log.
- **Agents in Production** is best served by a new back-office agent, Pension-Desk (44). It shares a problem with Peru-Ottu, so pick only one of the two.
- **The Edge is weak for a software-only team.** Its winner, a phone-only Azhimukham, scores 40.

**Winners per track:**

| Track | Winner (score /60) | Runner-up |
|---|---|---|
| 1 Agents in Production | Pension-Desk Agent (44) | Agent Black Box as audit trail (43) |
| 2 The Toolchain | **Agent Black Box (45; about 48 with own logs)** | Slop-Gate (38) |
| 3 The Trust Layer | **Joli-Kenni (47)** | Thadam / Kavach-APK, Kerala variant (39) |
| 4 The Rails | **Peru-Ottu (47)** | Fish-vendor daily credit (41) = OTP-Access (41) |
| 5 The Edge (phone or laptop only) | Azhimukham-Phone (40) | Kadal-Mozhi (38) |
| 6 Earth Systems | **Azhimukham Go/No-Go (47; about 49 with a fisher conversation)** | Theeram (46) |

### Cited Findings

**What each track asks (from the PDF)** — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

| Track | Not this track | Shortlisting questions | Why-now lines that matter most for us |
|---|---|---|---|
| 1 Agents in Production | "A chat window wrapped around an API" | The job (task, role, how many times a day, time taken now); the engineering (tool use, state, cost per task, or verifying output: "say which one is your hard part"); the line you drew (alone, prepare, always waits for a person); why it gets used | "Permissions were designed for humans… 'may refund up to 500 rupees without asking'"; "Failure is silent" |
| 2 The Toolchain | "A project management app for developers" | What exists ("the exact point where it fails"); the engineering ("why this is a build and not a config file"); who the developer is ("A student on a laptop, a two-person team, a college running its own hardware. Not 'developers'"); why they switch (saving per week, cost to run) | 01 "Nobody can tell you which lines a model wrote"; 02 the dependency graph; 03 observability cost; 04 "nobody owns the bill" |
| 3 The Trust Layer | "A password manager with a new interface" | The attacker ("Not 'hackers'"); the engineering ("why a confidence score on a model does not settle it"); the cost of being wrong both ways; where it sits | "The instruction and the data arrive through the same pipe"; "The expensive error is the false positive" |
| 4 The Rails | "Another UPI payment app" | One named person ("A fish vendor in Chavakkad who sells on credit and settles on Sundays"); the engineering (which rail, what it returns, the work left over); the step that changes; who carries it (bank, cooperative, panchayat, agent) | 03 "The last mile is a person, not an app"; 04 "Bhashini will give you Malayalam text. It will not give you a form that somebody who has never filled a form can complete" |
| 5 The Edge | "A sensor that posts readings to a dashboard" | The physical place; the engineering (on device vs server, power, memory, cost); the decision it drives; who runs it ("who buys the board, who mounts it") | 04 "The gap is labelled data… Indic speech… fail[s] on the long tail" |
| 6 Earth Systems | "A dashboard of climate statistics" | The person and the decision; the engineering (data source, what is missing, the sensing or modelling problem); what already exists ("Something official already measures this"); who it reaches | "Kerala is an unusually good place to work on it"; 01 "The warning existed. The delivery did not"; 02 resolution; 04 "The best dataset in a fishing village is in people's heads" |

**The Bar (page 14), applied to every idea below:** a person, not a category; evidence, not assumption ("A conversation you had, a number you found, something you watched happen"); real technical depth ("A CRUD app with a chat box on it is not a hard part"); you know what exists ("'Nothing like this exists' almost always means nobody checked"); a reason it gets used ("the one number that would tell you it worked"); buildable in a weekend ("four people… by Sunday morning… not data nobody will give you") — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

#### Track 1: Agents in Production

**A1. Pension-Desk Agent (new)**
- **Job.** The Fisheries Welfare Fund Board suspended 16,632 pensions over name mismatches between Aadhaar and its service portal. Its Thiruvananthapuram regional office alone has about 7,000 of these files. A clerk must match each record, ask for corrections and resume payment — [Onmanorama, 16 Nov 2026](https://www.onmanorama.com/news/kerala/2026/11/16/aadhaar-corrections-done-but-keralam-s-fishermen-still-await-welfare-pension-dues.html). The number of files per clerk per day is unknown and must be asked.
- **Engineering.** The hard part is verifying output: a matcher that knows Malayalam-English transliteration and every match it proposes is checked against the documents.
- **Line drawn:**
  - The agent alone: classifies each mismatch (spelling, initials, word order, a genuinely different person).
  - The agent prepares: a correction letter and an SMS to the beneficiary.
  - Always waits for an officer: resuming payment and any change of name.
- **Why it gets used:** the Board clears a two-month backlog; before trusting it, the officer needs an audit log of each decision.

**A2. Agent Black Box in this track.** In scope ("audit and traceability, multi-agent orchestration"). The fit is weaker because the four questions centre on a non-developer job.

**A3. OTP-Access as an audit agent.** It walks banking OTP and CAPTCHA flows as a TalkBack user would. RBI asks payment-system participants to review their systems for accessibility — [RBI notification 12741](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12741). A JMIR 2026 review found CAPTCHA barriers in 14 studies and OTP barriers in 13 — [JMIR](https://www.jmir.org/2026/1/e82315) (earlier notes). There is no Kerala person.

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| Pension-Desk Agent | 8 | 7 | 7 | 7 | 7 | 8 | **44** | 2 (BeachHack, Hackcelerate Fintech) |
| Agent Black Box (audit framing) | 7 | 7 | 8 | 5 | 6 | 10 | 43 | 2 |
| OTP-Access (audit agent) | 7 | 6 | 6 | 8 | 6 | 8 | 41 | 3 (BeachHack, DevQuest AI, Hackcelerate Fintech) |

**Judge notes:**
- **Pension-Desk.** J1: back-office automation with an approval line, but the per-day count is unknown. J4: "agent permissions approval" returns 435 repos, but nothing in this domain. J5: a fresh number, no named person.
- **Black Box.** J1 7: the track's questions assume a non-developer job.
- **OTP-Access.** J2: no Kerala hook. J3: Android accessibility-tree automation is fiddly.

#### Track 2: The Toolchain

**T1. Agent Black Box** (full test in Q4).
- **What exists:**
  - git-ai: line-level authorship in git notes, plus `git ai blame` — [git-ai](https://github.com/git-ai-project/git-ai).
  - Entire: session checkpoints linked to commits.
  - Agent Trace: an attribution spec.
  - Foremerge: declared-intent conflict checks.
  - librarian and symgraft: symbol leases.
  - Clearance (Devpost): holds an edit using an import graph.
- **Where they fail:** none of them explains a red test after a clean merge by pointing at what the breaking agent had *not read*.
- **Engineering:** capture read-sets across four different agent CLIs on four machines, align clocks, map a failing test to symbols, then compute stale reads.
- **Developer:** the team's own four-agent, four-laptop workflow.
- **Why they switch:** they keep git-ai and add this. It is free and local, and it saves the measured minutes per clash.

**T2. Slop-Gate (new).** An agent hook that blocks installing hallucinated or squatted packages. It fits why-now 01 and 02, but is very crowded:
- "slopsquatting" returns 255 repos created in 2026, including sahenjp/mekiki (4 Dec 2026, 145★) and agivanttechnologies/SlopSquatShield (22 Nov 2026, 96★) — [GitHub search](https://github.com/search?q=slopsquatting&type=repositories).
- Devpost "slopsquatting" returns 15 projects (Slopstop, SlopGuard AI, Banshee) — [Devpost search](https://devpost.com/software/search?query=slopsquatting).

**T3. Campus model gateway (new).** Per-student and per-feature token attribution for "a college running its own hardware" (why-now 04). Also very crowded: "llm gateway budget" returns 665 repos, including mozilla-ai/otari (1,124★) — [GitHub search](https://github.com/search?q=llm+gateway+budget&type=repositories).

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| **Agent Black Box** | 9 | 7 | 8 | 5 | 6 (9 with own logs) | 10 | **45 (48)** | 2 strong (BeachHack, DevQuest AI) plus 3 open lanes |
| Slop-Gate | 8 | 6 | 8 | 2 | 6 | 8 | 38 | 2 |
| Campus model gateway | 8 | 6 | 8 | 3 | 4 | 8 | 37 | 1 |

**Judge notes:**
- **Black Box.**
  - J1 9: why-now 01 is nearly its exact problem.
  - J4 5: about 8 close tools exist; the novelty is narrow.
  - J5 6 today, because the evidence is only public benchmarks (CooperBench reports agents about 30% worse working together — [arXiv 2601.13295](https://arxiv.org/html/2601.13295v1)). It rises to 9 with a first-hand log.
- **Slop-Gate.** J4 2: about 255 repos.
- **Gateway.** J5 4: no evidence gathered.

#### Track 3: The Trust Layer

**Tr1. Joli-Kenni** (full test in Q5).
- **Attacker:** recruitment agents who send job seekers on visit visas into scam compounds and collect fees and ransom. In 2026, a Tamil Nadu agent recruited 24-year-old Muhammed Shinas of Kambalakkad, Wayanad, for a "catering job" in Thailand. Gangs demanded 60,000 Thai baht, then $4,400 — [Onmanorama, 2 Sep 2026](https://www.onmanorama.com/news/kerala/2026/09/02/kerala-youngster-trapped-by-cybercrime-gang-in-thailand-ends-up-in-myanmar-police-custody.html).
- **Engineering:** checks the agent's licence, visa type and route. A model only extracts fields; deterministic rules decide, which is the answer to the track's prompt-injection point.
- **Cost of being wrong:**
  - Miss a trap and someone is trafficked.
  - Flag a licensed Gulf recruiter wrongly and a real job is lost.
- **Where it sits:** NORKA Roots' Operation Shubhayatra complaint channel, or panchayat help desks — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1497193).

**Tr2. Thadam (Kavach-APK, Kerala variant).** Static triage of a scam APK, then lockdown, then a 1930 complaint pack, in Malayalam. The originality problem is in Q3 and Q5.

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| **Joli-Kenni** | 9 | 8 | 7 | 7 | 8 | 8 | **47** | 1 strong (BeachHack) plus open lanes |
| Thadam / Kavach-APK (Kerala) | 8 | 7 | 6 | 3 | 7 | 8 | 39 | 2 (BeachHack, Hackcelerate Fintech) |

**Judge notes:**
- **Joli-Kenni.** J3 7: the eMigrate site answers, but the agent list may need a manual export (see Gaps). J4 7: five 2026 job-offer verifier repos, none checking eMigrate licences. J5 8: one named 2026 Kerala victim.
- **Thadam.** J4 3: many APK analysers and "golden hour" responders already exist. J5 7: Kerala totals exist, but none for APK fraud specifically.

#### Track 4: The Rails

**R1. Peru-Ottu (new; "name matched"; the Malayalam speaker should check the name)**
- **Named person.** Still to be found: one fisher or fisher widow among the 16,632 suspended (about 7,000 at the Thiruvananthapuram office, about 6,000 at Alappuzha) — [Onmanorama, 16 Nov 2026](https://www.onmanorama.com/news/kerala/2026/11/16/aadhaar-corrections-done-but-keralam-s-fishermen-still-await-welfare-pension-dues.html).
- **Rail.** Aadhaar plus DBT. Kerala moved welfare pensions to direct transfer into Aadhaar-linked accounts in Aug 2026 — [The South First](https://thesouthfirst.com/keralam/udf-government-ends-keralas-decade-old-doorstep-pension-delivery/).
- **Work left over.** A Yes/No match does not say which part of the name differs. Malayalam-English transliteration variants, initials and house names have to be reconciled, and an affidavit or correction request pre-filled.
- **Step that changes.** Today the beneficiary goes to a Fisheries office, then elsewhere to fix Aadhaar, then waits about two months unpaid. With Peru-Ottu it becomes one visit to the counter.
- **Who carries it.** The Fisheries office or an Akshaya operator.

**R2. Fish-vendor daily credit (new).** This is the track's own example persona. UPI receipts become a cash-flow record that a cooperative's daily loan can lean on:
- Kerala's Cooperative Department planned RECOOP daily loans of ₹1,000-50,000, repaid the same day at about ₹1 per ₹1,000 per day, compared with private lenders' ₹100 — [Kerala Kaumudi](https://keralakaumudi.com/en/news/kerala/crime/daily-loan-scheme-for-market-vendors-1663448).
- Launch status is unverified.

**R3. OTP-Access** (language and accessibility). It has no Kerala person and no named rail beyond bank apps.

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| **Peru-Ottu** | 9 | 8 | 7 | 8 | 7 | 8 | **47** | 2 (BeachHack, Hackcelerate Fintech/inclusion) |
| Fish-vendor daily credit | 9 | 7 | 6 | 5 | 6 | 8 | 41 | 2 |
| OTP-Access | 7 | 6 | 6 | 8 | 6 | 8 | 41 | 3 |

**Judge notes:**
- **Peru-Ottu.**
  - J1 9: hits why-now 03 and 04 directly.
  - J3 7: no real Aadhaar API access without an AUA licence, so the demo runs on synthetic records.
  - J4 8: "aadhaar name mismatch" returns 2 repos; kiranshivaraju/indic-namematch (Sep 2026) is adjacent.
  - J5 7: a fresh aggregate, no named person yet.
- **Daily credit.** J2 7: copying the organisers' own example persona risks reading as unoriginal. J4 5: Devpost "account aggregator consent" returns 42.
- **OTP-Access.** Strong on originality, weak on Kerala evidence.

#### Track 5: The Edge (software only: phone or laptop, on-device models, Indic speech)

**E1. Azhimukham-Phone.**
- **Place:** the vallam (boat) at the harbour mouth.
- **On device:** a cached go/no-go and Malayalam voice prompts; the phone's accelerometer flags a capsize.
- **Decision:** cross the bar now or wait.
- **Who runs it:** the crew's own phone.
- **Weaknesses:** a phone in the sea, no signal at sea, and on-device Malayalam speech unverified. Sarvam Edge covers the "10 most popular Indic languages" but does not name them, and does not say whether weights are open — [Sarvam, 14 Feb 2026](https://www.sarvam.ai/blogs/sarvam-edge/).

**E2. Kadal-Mozhi (new).** Offline Malayalam voice logging of what crews observe at sea, turned into structured records and synced at the harbour. It speaks to Edge why-now 04 and Earth why-now 04:
- IndicConformer int8 per-language ONNX packs are about 131 MB each — [Hugging Face](https://huggingface.co/nmukthap/vertexvoice-indic) (search summary).
- SraVaani lists Malayalam but is about 900 MB — [Hugging Face](https://huggingface.co/ARTPARK-IISc/SraVaani) (search summary).

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| Azhimukham-Phone | 6 | 7 | 6 | 7 | 8 | 6 | 40 | 1 |
| Kadal-Mozhi | 7 | 6 | 6 | 7 | 5 | 7 | 38 | 1 |

**Judge notes:** the J1 scores are low because the track's questions ("who buys the board, who mounts it") assume hardware. Kadal-Mozhi's J5 rests on a 2023 Mongabay quote.

#### Track 6: Earth Systems

**Es1. Azhimukham Go/No-Go, reframed.**
- **Person and decision:** a vallam crew at Muthalapozhi deciding at dawn whether to cross the bar.
- **Data:** forecasts plus tide, combined with crews' own crossing reports, so the thresholds come from fishers ("the best dataset… is in people's heads").
- **What exists:** INCOIS High Wave and swell-surge alerts — [INCOIS HWA](https://incois.gov.in/site/services/hwa.jsp) — and the GEMINI deep-sea device and app — [Down to Earth](https://www.downtoearth.org.in/news/satellite-based-advisory-service-launched-for-deep-sea-fishermen-67163). Neither speaks to a single bar mouth.
- **Who it reaches:** Malayalam voice notes plus the panchayat or church loudspeakers fishers already rely on — [Mongabay 2023](https://india.mongabay.com/2023/07/artisanal-fishers-deploy-communication-technologies-to-stay-safe-during-the-monsoon/).

**Es2. Theeram (new).**
- **The coast:** the venue's own coast, Chavakkad-Kadappuram, Thrissur (10.52 N, 75.92 E), is one of 19 erosion and inundation hotspots in a 2026 INCOIS-led study. The study finds significant upward wave trends, especially in May and August — [Ocean Dynamics 76:30 (2026), INCOIS PDF](https://incois.gov.in/documents/Reports/ResearchPublications/RP_2026_20260317123542.pdf) (opened).
- **The warning that exists:** INCOIS issued a Kallakkadal (swell surge) warning for Kerala for 26-28 Sep 2026 — [INCOIS news PDF](https://www.incois.gov.in/documents/Reports/News/news_25092026_20260926072348.pdf) (search summary).
- **The seawall:** at Chettuva in Kadappuram panchayat, the seawall stretch has reportedly been "reduced to smooth rounded stones" — [Research Square preprint](https://www.researchsquare.com/article/rs-7281739/v1) (search summary).
- **The idea:** a ward-level "move tonight or not" call for families behind failed seawalls, built from coast-scale alerts plus mapped seawall condition.

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | /60 | Reuse |
|---|---|---|---|---|---|---|---|---|
| **Azhimukham Go/No-Go** | 9 (10 with the crew-report framing) | 9 | 7 | 7 | 8 | 7 | **47 (49 with a recorded fisher conversation)** | 2 (BeachHack, Hackcelerate Environment) |
| Theeram | 9 | 8 | 7 | 9 | 6 | 7 | 46 | 2 |

**Judge notes:**
- **Azhimukham.**
  - J2 9: Kerala fisheries at a beach venue.
  - J3 7: no machine-readable INCOIS feed for a single site was verified.
  - J4 7: three 2026 Kerala fisher-safety repos exist, and many Kerala applicants will likely pitch fisheries.
- **Theeram.**
  - J4 9: "kallakkadal" returns 0 repos on GitHub and Devpost.
  - J5 6: no named person and no confirmed 2026 house damage in Thrissur.

### Inferences
- Seven ideas cluster at 44-47. This means the track choice should turn on (a) which Bar items the team can actually evidence by 25 Dec and (b) which track's unknown on-site problem it can win (Q6), not on 1-2 points of score.
- **Pension-Desk (Agents) and Peru-Ottu (Rails) are one problem in two framings.** Rails fits better, because its questions ask for a named person and "who carries it", and the Board and Fisheries office answer that directly.
- **The Edge's questions presume hardware.** A phone-only answer is in scope ("on-device models", "Indic speech") but reads thin next to teams with boards.

### Gaps
- Per-day file counts at the Fisheries Welfare Fund Board, and whether the Board uses UIDAI demographic authentication or manual checks: not found.
- **eMigrate:** `emigrate.gov.in/ext/raList.action` returned HTTP 200 but only 1,457 bytes, probably a JavaScript shell, so the recruiting-agent list was not verified as downloadable.
- **INCOIS:** the INCOIS OSF page returned 404, and `samudra.incois.gov.in` returned a 172-byte shell. No machine-readable feed for a single site was verified.
- RECOOP's launch status is unconfirmed; the Kerala Kaumudi items date from Dec 2025.

---

## Q2. What Kerala-specific evidence (2025-2026) exists, with named people and numbers?

### Takeaway
- **Strongest fresh Kerala evidence:**
  1. Cyber fraud: 27,455 complaints and ₹212.3 crore lost, Jun-Nov 2026.
  2. Fisher pensions: 16,632 suspended over Aadhaar name mismatches (Nov 2026).
  3. A named 2026 trafficking victim: Muhammed Shinas, Wayanad, Sep 2026.
  4. Named 2026 Muthalapozhi capsize victims.
  5. The venue's own coast listed as an INCOIS 2026 erosion hotspot.
- **Weak spots:** no APK-specific Kerala count for 2026, no 2026 Kerala total for trafficking victims, and no 2026 report of house damage on the Thrissur coast.

### Cited Findings
**Cyber fraud and APKs (Trust Layer)**
- Kerala recorded 27,455 cyber financial-fraud complaints with ₹212.3 crore lost between 1 Jun and Nov 2026; ₹56.5 crore was put on hold.
  - Losses were about ₹814 crore in 2025 and about ₹500 crore in 2026 up to October.
  - There were 40,665 complaints up to 31 Oct 2026.
  - Operation Cy-Hunt in November: 983 raids, 50 arrests, 367 cases.
  - Home Minister Ramesh Chennithala gave these figures to the Assembly on 3 Dec 2026.
  - Fraud types named include fake jobs, fake loan apps, deepfakes, and messages about Aadhaar, PAN, licence renewal or utility bills.
  - APK fraud is not broken out.
  - [Outlook Money, 3 Dec 2026](https://www.outlookmoney.com/news/cyber-fraud-keralam-records-27455-complaints-rs-212-crore-losses-in-six-months) (opened)
- **Kerala Police APK warnings in 2026** (search summaries, not opened):
  - Malicious APKs sent by fake e-challan SMS — [ThePrint](https://theprint.in/india/keralam-police-warn-of-malicious-apk-scam-via-fake-e-challan-sms/3053993/)
  - Fake hospital-appointment apps — [ThePrint](https://theprint.in/india/keralam-police-warn-of-fake-hospital-appointment-apps-used-in-financial-fraud/3048216/)
  - Fake loan apps — [ThePrint](https://theprint.in/india/kerala-police-warns-public-against-fake-loan-apps/2998290/)
  - Fake "online job" apps — [ThePrint](https://theprint.in/india/kerala-police-advises-caution-against-promises-of-high-income-online-jobs-through-fake-app/3014274/)
  - Bogus FIFA TV-streaming APKs — [The South First](https://thesouthfirst.com/news/cyber-fraudsters-exploit-fifa-craze-through-bogus-tv-apps-kerala-police-warns/)
- **Malayalam APK lure.** Kerala MVD warned of Malayalam WhatsApp messages titled "Traffic violation notice" carrying a fake mParivahan APK — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1531845&u=don%E2%80%99t-fall-for-fake-messages-mvd-warns-of-whatsapp-scam-targeting-vehicle-owners). About 570 Parivahan-scam cases were registered in Kerala, and an Ernakulam resident lost ₹85,000 — [Onmanorama, Jul 2025](https://www.onmanorama.com/news/kerala/2025/07/20/kochi-cyber-police-arrests-parivahan-app-scam-varanasi-16-year-old-uttar-pradesh.amp.html) (search summary).
- **National.** 26,268 APK-related complaints in 2026 and about ₹133 crore lost; 49 arrests in raids on 1-3 Dec 2026 — [Beebom, 10 Dec 2026](https://gadgets.beebom.com/news/india-busts-apk-fraud-network-49-arrested) (from 16 Dec notes)

**Overseas job traps (Trust Layer)**
- **Muhammed Shinas**, 24, son of Shoukath, of Kambalakkad, Wayanad (Onmanorama, 2 Sep 2026, opened):
  - A Tamil Nadu agent recruited him through an online agency for a catering job in Thailand.
  - On 31 Jul 2026 he told his family he was held by an armed gang. The gang demanded 60,000 baht after the youths refused to run cyber fraud against Indians; a second group then demanded $4,400 (about ₹4 lakh).
  - The family approached the police, Minister T Siddique's office, NORKA and the Union government. The state wrote to the Indian Embassy in Myanmar on 19 Aug.
  - [Onmanorama](https://www.onmanorama.com/news/kerala/2026/09/02/kerala-youngster-trapped-by-cybercrime-gang-in-thailand-ends-up-in-myanmar-police-custody.html)
- **Earlier cases:**
  - 8 Keralites were among 283 rescued from Myanmar — [Asianet Newsable](https://newsable.asianetnews.com/amp/kerala-news/8-keralites-among-283-rescued-from-human-trafficking-racket-in-myanmar-victims-share-ordeal-of-job-scams-anr-ssye72) (Mar 2025)
  - Embassy action freed 549 Indians; complaints go to NORKA's Operation Shubhayatra — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1497193) (undated, about 2025)
- **Official warnings:**
  - NORKA: "visitor-visa job" promises are fraud — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1396147&u=norka-warns-against-job-scams-on-visitor-visas-legal-risks-for-overseas-job-seekers-1396147)
  - Indian Embassy Laos: visa on arrival does not permit employment — [Advisory PDF](https://www.indianembassylaos.gov.in/content/1692952802Advisory%20Hindi-Eng.pdf)
  - Tamil Nadu issued an advisory after 83 Tamil youths were rescued from Cambodia, Thailand and Myanmar — [The South First](https://thesouthfirst.com/south-shots/tn-advisory-for-youth-seeking-overseas-jobs-amid-rising-scams/)
  - Rajasthan Police, Dec 2026: verify agencies on the MEA site and travel only on employment visas — [Nation Press](https://www.nationpress.com/national/rajasthan-police-flags-cyber-slavery-job-traps) (search summary)

**Fisheries and harbour bars (Earth Systems)**
- **Muthalapozhi, 31 Jul 2026.** A fibre boat with four aboard capsized about 100 m from the estuary. Shijin (32) and Freemon (28) of Anchuthengu went missing; Freemon's body was found about 20 km away — [Onmanorama, 2 Aug 2026](https://www.onmanorama.com/news/kerala/2026/08/02/fisherman-body-recovered-muthalapozhi.html). Shijin was still untraced after 10 days — [Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/ins-kalpeni-arrives-as-missing-fisherman-remains-untraced-for-10-days-1790044). Both are from 16 Dec notes and were not re-opened today.
- **Cause and dispute.** The harbour mouth became a trap after sand removal stopped — [Onmanorama, 16 Aug 2025](https://www.onmanorama.com/news/kerala/2025/08/16/muthalapozhi-estuary-fishermen-danger.html). The Minorities Commission cited 73 deaths and about 700 capsizes in ten years — [TNM](https://www.thenewsminute.com/kerala/muthalapozhi-fisher-deaths-minorities-commission-criticises-kerala-govt-over-laxity) (undated). There is a dredging dispute between Adani and the Harbour Engineering Department, and residents have marched on the Assembly — [Deccan Herald](https://www.deccanherald.com/india/kerala/residents-hold-protest-march-towards-kerala-assembly-over-fishermen-deaths-at-muthalapozhi-3073679) (search summaries).
- **Alerts don't reach fishers.** One fisher said he could not read alerts in Malayalam or English; fishers rely on panchayat and church or mosque loudspeakers — [Mongabay, 2023](https://india.mongabay.com/2023/07/artisanal-fishers-deploy-communication-technologies-to-stay-safe-during-the-monsoon/)
- **No Chettuva or Chavakkad capsize in 2026 was found.**

**Coast at the venue (Earth Systems)**
- Chavakkad-Kadappuram, Thrissur, is one of 19 INCOIS-studied erosion and inundation hotspots (2007-2021 WAVEWATCH III data). Wave heights show significant upward trends, especially in May and August — [Ocean Dynamics 2026, INCOIS PDF](https://incois.gov.in/documents/Reports/ResearchPublications/RP_2026_20260317123542.pdf) (downloaded and grepped)
- INCOIS swell-surge warning for Kerala, 26-28 Sep 2026 — [INCOIS](https://www.incois.gov.in/documents/Reports/News/news_25092026_20260926072348.pdf). A red alert flagged a Thrissur stretch — [Deccan Chronicle](https://www.deccanchronicle.com/southern-states/kerala/keralam-coast-on-high-alert-for-dangerous-swell-waves-kallakkadal-1990712) (search summaries).
- Kerala has a roughly ₹4,000-crore coastal protection project covering about 90 km — [The South First](https://thesouthfirst.com/kerala/a-coast-that-wont-stay-still-and-keralas-rs-4000-crore-attempt-to-hold-it/) (search summary)

**Public rails, Malayalam forms and informal work (Rails, Agents)**
- 16,632 Fisheries Welfare Fund Board pensions were suspended over name discrepancies between Aadhaar and the portal, widows among them. About two months were unpaid as of 16 Nov 2026, with no date for resumption — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/11/16/aadhaar-corrections-done-but-keralam-s-fishermen-still-await-welfare-pension-dues.html) (opened)
- Welfare-pension mustering: 6,21,145 people had not completed biometric mustering; the deadline was extended to 30 Nov 2026 — [Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/pension-mustering-deadline-tomorrow-1820502) (search summary)
- K-SMART, the local-body platform: only 10 of 21 modules complete (Oct 2026) — [Elets](https://egov.eletsonline.com/2026/10/kerala-k-smart-glitches-10-of-21-modules-lsgd-minister/). The High Court sought an action report on unhandled complaints — [LiveLaw, May 2025](https://www.livelaw.in/amp/high-court/kerala-high-court/kerala-high-court-boards-trivandrum-ksmart-complaints-lsgi-secretary-293770) (search summaries)
- Fish vendors' credit: the RECOOP daily-loan plan — [Kerala Kaumudi](https://keralakaumudi.com/en/news/WORLD/OTHERS/daily-loans-at-0.1-per-cent-interest-rate-kerala-govts-new-scheme-for-street-vendors-1662901). An older FAO case: a vendor borrows ₹90 each morning and repays ₹100 each evening — [FAO](https://www.fao.org/4/y5046e/y5046e06.htm)
- Kudumbashree: GitHub has 16 Kudumbashree repos created in 2026, all management CRUD apps — [GitHub search](https://github.com/search?q=kudumbashree&type=repositories). No 2026 Kudumbashree pain evidence was gathered.

### Inferences
- **The Trust Layer has the best Kerala aggregate numbers.** The Rails has the freshest single, specific failure: 16,632 people cut off by a data mismatch. That is exactly "the last mile is a person" and "language treated as translation".
- **The Shinas case links Kerala and Tamil Nadu.** A Tamil Nadu agent recruited a Wayanad youth, so a Tamil Nadu team pitching Joli-Kenni has a natural reason to care.
- **Earth Systems evidence is plentiful but all second-hand.** BeachHack's Bar asks for "a conversation you had". Only a Malayalam-speaking fourth member can close that gap before 25 Dec.

### Gaps
- No 2026 Kerala count of APK fraud cases; no 2026 Kerala total for trafficking victims; no 2026 house-damage report for the Thrissur coast; no 2026 Kudumbashree or Malayalam-forms evidence.
- **Could not open:**
  - thehindu.com and newindianexpress.com: the search tool reported both as "not accessible".
  - Mathrubhumi English: no results returned.
  - ThePrint Kerala Police items, Kerala Kaumudi mustering, Elets, LiveLaw and the INCOIS news PDF: search summaries only.
  - The INCOIS paper exceeded WebFetch's limit, so it was downloaded with curl and read with pdftotext.

---

## Q3. How crowded is each candidate in 2026 (GitHub, Devpost, Devfolio)?

### Takeaway
- **Least crowded:**
  - Theeram: "kallakkadal" returns 0 on GitHub and 0 on Devpost.
  - Peru-Ottu: 2 GitHub repos.
  - Azhimukham: 0 bar-specific repos, but 3 Kerala fisher-safety repos.
  - Joli-Kenni: 5 generic job-offer verifiers.
- **Most crowded:**
  - Slop-Gate: 255 repos.
  - Model gateways: 665 repos.
  - Thadam / Kavach-APK: at least 6 fake-APK detectors plus 7 golden-hour responders, and Devpost "malicious apk" returns 38.
  - Agent Black Box: a whole family of close tools, plus a Devpost twin called "Clearance".
- **Devfolio could not be measured reliably.**

### Cited Findings
GitHub counts are for repos created after 1 Jan 2026 (run on 17 Dec 2026, loose keyword matching). Devpost counts come from the search JSON (loose matching, all years).

| Candidate | GitHub 2026 | Devpost |
|---|---|---|
| Agent Black Box | "ai code attribution" 191 (mesa-dot-dev/agentblame, Jan 2026, 102★; codeprakhar25/agentdiff, 49★; opsworks-co/origin-cli) — [search](https://github.com/search?q=ai+code+attribution&type=repositories). "ai authorship git" 26 (mattersec-labs/ai-authorship; comarch/git-byline). "which lines ai wrote" 7 (wkoverfield/quilt; mauriciopolvora/taint-blame). "multi agent coding conflict" 65 (tarunms7/forge-orchestrator, 44★; wan-huiyan/agent-traffic-control). Siddhant-K-code/agent-trace, 140★ | "parallel coding agents merge" 186; **Clearance**: "Two AI agents edit different files, git merges cleanly, the build breaks. Clearance walks a Relate graph of imports and git history to hold the edit first, and says why" — [Devpost](https://devpost.com/software/clearance-muakj1). "agent blame" 228 (Traceline) |
| Slop-Gate | "slopsquatting" 255; "hallucinated package" 186 (Unclecheng-li/DeepSec, 529★) | 15 |
| Campus gateway | "llm gateway budget" 665 | — |
| Joli-Kenni | "overseas job scam" 5 (Samir-Khadka/job-offer-verifier, Oct 2026; offer-guard, Nov 2026; Aabyyss/ScamShield-AI); "emigrate recruiting agent" 0; "myanmar scam compound" 0 — [search](https://github.com/search?q=overseas+job+scam&type=repositories) | "overseas job scam" 8 (vigillens, ScamSparring) |
| Thadam / Kavach-APK | "fake apk detector" 6 (FAKE-BANKING-APK-DETECTOR, cybershield-apk-detector, apk-threat-analyzer); "malicious apk india" 1 (aarav12e/DigiRakshak); "apk scam malayalam" 0. The 16 Dec notes add kirtanbhatt10/gadbad (static analyser for Indian scam APKs, Oct 2026) and 7 golden-hour responders | "malicious apk" 38 (incl. KavachUPI) |
| Peru-Ottu | "aadhaar name mismatch" 2 (DocuMatch, matchfix); "name transliteration matching" 24 (kiranshivaraju/indic-namematch, Sep 2026; heykvr/name-matching-kyc) | "aadhaar name mismatch" 6 (loose: PF Ready, CASA onboarding agent); "pension aadhaar" 17 |
| Fish-vendor credit | "upi credit score informal" 4; "account aggregator consent" 20 | "account aggregator consent" 42; "fish vendor credit" 1 |
| OTP-Access | "talkback banking" 0; "otp accessibility" 67 (mostly OTP input widgets) | "otp accessibility blind" 11 (formsathi) |
| Azhimukham | "muthalapozhi" 0; "harbour bar fishermen" 0; "fishermen kerala" 3 (arjun34t/costal-adviser, Apr 2026; pranavlal18/fisherman-safety-agent, Jul 2026; lUCIFER94008/iotkeralafisherman, Feb 2026) — [search](https://github.com/search?q=fishermen+kerala&type=repositories) | "harbour fishermen" 1 (SeaSense) |
| Theeram | "kallakkadal" 0; "shoreline change kerala" 0; "coastal erosion kerala" 1 | "kallakkadal" 0; "coastal erosion" 31 (CoastSense AI, TideSync) |
| Edge speech | "malayalam asr" 17; "malayalam speech offline" 10; "indic asr on-device" 2 | "malayalam" 237 (Swarasahayi) |
| General agent tooling | "agent audit trail" 2,836; "agent permissions approval" 435; "prompt injection detector" 532 | — |

**Devfolio:** `site:devfolio.co` searches found no fisher-safety, job-trap or Aadhaar-mismatch projects. For agent provenance, the closest match was Pal (an agent workspace with a git landing gate), not attribution — [Pal](https://devfolio.co/projects/pal-4e7f).

### Inferences
- **The least crowded ideas are the most Kerala-specific** (kallakkadal, harbour bars, Aadhaar name mismatches). Generic AI and security tooling is saturated. This matches the 16 Dec finding that AI-assisted brainstorming converges on the same ideas.
- **Agent Black Box can't claim novelty on recording or attribution.** Clearance (Devpost) and librarian already cover prevention. The only open claim is post-hoc "what the breaking agent had not read".

### Gaps
- Devfolio's project search is not reliably indexed by web search, and the earlier notes found that direct search redirects (HTTP 307). Devfolio crowding is effectively unmeasured.
- Repo READMEs were not opened this session (the per-repo API was blocked earlier), so matches are judged by name and description only.
- Unstop has no searchable project gallery.

---

## Q4. Does Agent Black Box pass The Toolchain's bar, and how should it be framed and evidenced?

### Takeaway
- **It passes only if it stops claiming attribution.** git-ai already answers "which lines a model wrote" (why-now 01).
- **Claim the next question instead:** *why* a clean merge of two agents' individually passing work broke, named as the specific context the breaking agent never saw.
- **The developer is the team itself.** "A two-person team" and "a student on a laptop" are the PDF's own examples, so four students running four agents on four laptops qualifies.
- **The evidence must be a clash log the team records this week**, presented as a small, self-collected sample with stated biases.

### Cited Findings
**What exists and where each tool stops** (READMEs opened 16 Dec unless noted)

| Tool | What it does | Where it stops for our developer |
|---|---|---|
| git-ai (Apache-2.0, about 3k★) | "every line of AI code is linked to the agent, model, and prompts"; Git Notes; `git ai blame`; survives rebase and squash; "Git AI standard v3.0.0" — [README](https://raw.githubusercontent.com/git-ai-project/git-ai/main/README.md); [repo](https://github.com/git-ai-project/git-ai) | Records only code written after it is installed — [repowise](https://repowise.dev/blog/engineering/ai-code-provenance-which-code-agents-wrote) (search summary). Says who wrote a line, not what that agent had read |
| Entire (about 5.4k★) | Session checkpoints linked to commits; the reasoning behind a commit or line; "Trails" evals — [README](https://raw.githubusercontent.com/entireio/cli/main/README.md) | Per-session memory; no join across agents from a red test to a stale read (inference) |
| Agent Trace v0.1.0 (Cursor-hosted RFC, Jan 2026; Cognition and git-ai among partners) | A vendor-neutral attribution record — [agent-trace.dev](https://agent-trace.dev/) | A data spec for authorship; no reads, no test outcomes |
| Foremerge (Rust, 411★) | Declared-intent conflict detection; reports "68 of 72 merges" broken without it versus "2 of 72" with it (self-run) | "compares only what agents declare, so it can miss a conflict"; cross-machine use needs paid Foremerge Cloud — [README](https://raw.githubusercontent.com/naw103/foremerge/main/README.md) |
| librarian (created 9 Dec 2026) | MCP server; Claude Code PreToolUse hook refuses clashing edits; pre-commit gate; affected-test map; test outcomes in git notes; notifies agents whose reads changed — [README](https://raw.githubusercontent.com/orchestra-dev/librarian/main/README.md) | **Closest competitor.** Only the first part of the README was read on 16 Dec, so it may already attribute failures. Must re-read before 25 Dec |
| symgraft | AST symbol leases on one working tree — [README](https://raw.githubusercontent.com/seedfunded/symgraft/main/README.md) | Single tree, single machine |
| Clearance (Devpost) | Holds an edit using imports plus git history, "and says why" — [Devpost](https://devpost.com/software/clearance-muakj1) | Prevention before the edit, not explanation after a red test |
| agentblame, agentdiff, origin-cli (2026) | Line attribution — [agentblame](https://github.com/mesa-dot-dev/agentblame); [agentdiff](https://github.com/codeprakhar25/agentdiff) | The same "who wrote it" layer |

**Public evidence that the problem is real** (all secondary):
- CooperBench: agents do about 30% worse working together — [arXiv 2601.13295](https://arxiv.org/html/2601.13295v1)
- Foremerge's author: "one agent replaces a class while another one is in the process of extending it. Git only notices if the resulting patches happen to touch the same lines" — [HN, Sep 2026](https://news.ycombinator.com/item?id=49789356)
- None of this involves a named, non-team user.

**What the PDF accepts as a developer:** "A student on a laptop, a two-person team, a college running its own hardware. Not 'developers'." The Bar also accepts "something you watched happen" as evidence — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

### Inferences
**Framing for the application** (wording to adapt):
- **One-liner.** "git-ai tells you which agent wrote the line. When two agents' green branches merge into a red build, we tell you what the breaking agent had not read: the version of the function another agent changed after it last looked."
- **Answers to the four Toolchain questions:**
  1. **What exists.** Name git-ai, Entire, Agent Trace, Foremerge, librarian and Clearance in one table, with the exact stop point for each. Say "we write Agent Trace records and read git-ai notes rather than replace them". This turns crowding into proof of "you know what exists".
  2. **Engineering.** Why this is a build and not a config file:
     - Read-sets come from four agent CLIs with different hooks (Claude Code has PreToolUse and PostToolUse; the others need a filesystem or MCP shim).
     - Events must be time-aligned across four machines on Tailscale.
     - A failing test must be mapped through coverage to the symbols it exercises.
     - A *stale read* is computed per symbol: the agent's last read of symbol S came before another agent's commit that changed S.
     - Honest hard part: capturing reads from CLIs without hooks, and false "stale" flags.
  3. **Who the developer is.** Our four-person student team, running Claude Code, Codex CLI, Grok Build and Antigravity on four laptops over Tailscale at hackathons. Name the teammate who integrates merges.
  4. **Why they switch.** They don't. They keep git-ai, add this, pay nothing (all local), and save the measured minutes per clash. Contrast Foremerge Cloud's paid cross-machine mode.
- **The one number:** median minutes from a red test to a named cause, before and after.
- **Placement and naming:**
  - Keep it in The Toolchain, not Agents in Production. Avoid "observability" and any "project management" feel (the Toolchain's "not this track").
  - Do not say "nothing like this exists".
  - Consider renaming it to something that says the job, such as "Stale-Read".

**Evidence the team can gather between 18 and 22 Dec (before the 25 Dec deadline):**
1. **Run 3-4 real build sessions** with all four agents in parallel worktrees on a repo the team actually needs (for example, DevQuest prep tooling). Install git-ai for authorship, and log Claude Code Read and Edit events through hooks with file hashes and timestamps. For the other CLIs, log at least prompts and touched files.
2. **For every merge to main, log:**
   - the agents involved and files touched;
   - textual conflict (yes or no);
   - tests passing on each branch alone, and tests after the merge;
   - minutes to find the cause;
   - whether `git ai blame` alone pointed at the cause;
   - whether the breaking agent's last read of the changed symbol came before the other agent's commit (checked by hand).
3. **Target at least 30 merges.** Report raw counts: n merges; k clean-but-red; m of those with a stale read; median minutes to diagnose.
4. **Optional:** a three-question form to 5-10 other student hackathon teams. How many agents do you run in parallel? Has a clean merge ever broken your build? How long did it take to find the cause?
5. **Present it honestly:**
   - "n = 30-odd merges, one week, our own classification, and we are both builder and user."
   - Put the raw table in the abstract, plus one concrete clash story with real file and function names and the minutes lost.
   - Cite CooperBench and Foremerge only as outside context, not as our result.
   - If k turns out near zero, say so and switch to the backup (Q7). Do not inflate it.

**Score effect:** J5 rises from 6 to about 9, and the total from 45 to about 48.

### Gaps
- librarian's full README was not re-read today. If it already reports "which agent's stale read caused this failure", the novelty claim collapses and the team must pivot the framing.
- Whether Codex CLI, Grok Build and Antigravity expose pre- and post-tool hooks was not checked this session.
- No named non-team user or 2026 incident was found.
- BeachHack's policy on AI coding tools is not published (from earlier notes).

---

## Q5. How do Kavach-APK/Thadam, Joli-Kenni, Azhimukham and OTP-Access hold up for a Kerala jury?

### Takeaway
- **Joli-Kenni is the strongest Trust Layer entry.** It has a named 2026 Kerala victim recruited by a Tamil Nadu agent, low crowding, and a clean answer to "why a confidence score doesn't settle it": rules and a licence list decide, not a model.
- **Thadam has Kerala relevance but is the most cloned idea in the pool.**
- **Azhimukham has the most jury appeal** but needs a fisher's voice in the abstract.
- **OTP-Access fits The Rails' "language and accessibility" but lacks a Kerala person.** It is a better fit for Hackcelerate than for BeachHack.

### Cited Findings
- **Thadam / Kavach-APK, Kerala variant:**
  - Kerala: 27,455 complaints and ₹212.3 crore lost, Jun-Nov 2026 — [Outlook Money](https://www.outlookmoney.com/news/cyber-fraud-keralam-records-27455-complaints-rs-212-crore-losses-in-six-months)
  - Repeated Kerala Police APK warnings in 2026 — [ThePrint](https://theprint.in/india/keralam-police-warn-of-malicious-apk-scam-via-fake-e-challan-sms/3053993/); [The South First](https://thesouthfirst.com/news/cyber-fraudsters-exploit-fifa-craze-through-bogus-tv-apps-kerala-police-warns/)
  - A Malayalam mParivahan APK lure — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1531845&u=don%E2%80%99t-fall-for-fake-messages-mvd-warns-of-whatsapp-scam-targeting-vehicle-owners)
  - Crowding: 6 fake-APK detector repos in 2026 — [GitHub search](https://github.com/search?q=fake+apk+detector&type=repositories); Devpost "malicious apk" returns 38 — [Devpost](https://devpost.com/software/search?query=malicious%20apk)
  - Answers to the Trust questions:
    - Attacker: APK gangs; 49 arrested in Dec 2026 raids — [Beebom](https://gadgets.beebom.com/news/india-busts-apk-fraud-network-49-arrested)
    - Engineering: static code evidence (permissions, SMS-forwarding code, C2 endpoints) rather than a model score
    - Cost of being wrong: telling someone their real bank app is malware, versus missing a stealer
    - Where it sits: the 1930 or cyber-cell intake desk
- **Joli-Kenni:**
  - Shinas case — [Onmanorama, 2 Sep 2026](https://www.onmanorama.com/news/kerala/2026/09/02/kerala-youngster-trapped-by-cybercrime-gang-in-thailand-ends-up-in-myanmar-police-custody.html)
  - Visa-on-arrival rule — [Embassy of India, Laos](https://www.indianembassylaos.gov.in/content/1692952802Advisory%20Hindi-Eng.pdf)
  - NORKA visitor-visa warning — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1396147&u=norka-warns-against-job-scams-on-visitor-visas-legal-risks-for-overseas-job-seekers-1396147)
  - Operation Shubhayatra — [Kerala Kaumudi](https://keralakaumudi.com/en/news/news.php?id=1497193)
  - "Fake jobs" is named among Kerala's 2026 fraud types — [Outlook Money](https://www.outlookmoney.com/news/cyber-fraud-keralam-records-27455-complaints-rs-212-crore-losses-in-six-months)
  - Crowding: 5 generic verifiers — [GitHub search](https://github.com/search?q=overseas+job+scam&type=repositories)
  - The playbook already describes the design ("the LLM never decides the verdict") and a prompt-injection demo — `reports/hackathon-playbooks/beachhack-s8.md`
- **Azhimukham:**
  - 2026 Muthalapozhi deaths — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/08/02/fisherman-body-recovered-muthalapozhi.html)
  - Siltation trap — [Onmanorama 2025](https://www.onmanorama.com/news/kerala/2025/08/16/muthalapozhi-estuary-fishermen-danger.html)
  - Alerts not readable by fishers — [Mongabay](https://india.mongabay.com/2023/07/artisanal-fishers-deploy-communication-technologies-to-stay-safe-during-the-monsoon/)
  - The Earth track's own text: "a generation of fishermen and farmers who read all of it better than any model does and have never once been asked" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- **OTP-Access:**
  - RBI accessibility review — [RBI 12741](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12741); JMIR barriers — [JMIR](https://www.jmir.org/2026/1/e82315)
  - "talkback banking" returns 0 repos in 2026 — [GitHub search](https://github.com/search?q=talkback+banking&type=repositories)
  - No Kerala-specific accessibility case was found.

### Inferences
- **Joli-Kenni for a Kerala jury.**
  - Lead with Shinas: a named person, real money, and a Tamil Nadu agent.
  - Show the eMigrate licence check, a visa-type rule and the route pattern, plus the "never says safe" wording.
  - Cost of being wrong both ways: a missed trap means trafficking; a wrong flag can cost a family a legitimate Gulf job. That is why the output is "licence not found" or "visa does not permit work", never "scam".
- **Thadam for a Kerala jury.** Use a Malayalam UI and a Malayalam name, and lead with the mParivahan "Traffic violation notice" lure. It still loses on crowding, so keep it for Hackcelerate Fintech, where the Kerala angle is not needed.
- **Azhimukham must not read as a model overruling fishers.** Pitch it as collecting crews' crossing reports to set bar-specific thresholds, with forecasts as one input. That is the opposite of what the Earth text warns against.
- **OTP-Access.** At BeachHack it would need a Kerala TalkBack user, for example through a Kerala blind federation, contacted this week. Otherwise use it elsewhere.

### Gaps
- No Kerala Police cyber-cell APK case count for 2026, and no Kerala 2026 APK victim named.
- Operation Shubhayatra's current complaint channel was not verified this session.
- The eMigrate list's downloadability was not verified (see Q1 Gaps).
- No Kerala accessibility case for OTP-Access.

---

## Q6. Since problem statements come on site, how well could the team handle an unknown problem in each track?

### Takeaway
Readiness for a problem statement released on the beach (team: ML, agents and software; no hardware; Malayalam only through a fourth member):
- Toolchain 9
- Agents in Production 9
- Trust Layer 8
- Rails 7
- Earth Systems 6
- Edge 3

### Cited Findings
- Problem statements are released at the event; "The problem statements come later, on the beach" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf); [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192) (from the 15 Dec browser check)
- **What each track's scope implies for an on-site problem:**
  - Toolchain: developer experience, build and deploy, observability, debugging, dependency safety, model gateways, self-hosted infrastructure.
  - Agents: tool use, permissions, evaluation, memory, audit, multi-agent, back office.
  - Trust: threat detection, prompt injection, deepfakes and provenance, fraud, identity, supply chain, cryptography.
  - Rails: credit, health records, learning, civic, commerce, language, informal work.
  - Edge: on-device models, robotics and drones, vision at the edge, sensor networks, agri monitoring, assistive devices, low-power hardware, Indic speech.
  - Earth: fisheries, floods, rivers, erosion, soil, waste and energy, early warning.
  - [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- **Venue connectivity:** the playbook warns a beach homestay may have weak Wi-Fi and advises two SIMs — `reports/hackathon-playbooks/beachhack-s8.md`

### Inferences
- **Toolchain (9) and Agents (9).** Every in-scope item is pure software, and the team's four-agent workflow is itself practice for it.
- **Trust (8).** Fraud, prompt injection and supply chain suit their ML and security skills. Deepfake-detection problems are harder in 36 h without prepared datasets.
- **Rails (7).** India Stack sandboxes and Malayalam UX need prep: Bhashini or Sarvam keys and Account Aggregator sandbox access. A Malayalam-speaking fourth member is close to essential.
- **Earth (6).** ML helps with downscaling and forecasting. But on-site problems may need local data that is hard to fetch on beach Wi-Fi, or sensing. Kerala teams with field knowledge have an edge.
- **Edge (3).** A software-only team cannot answer a robotics, drone or board problem; only on-device model or Indic speech problems would be workable.
- **Unknown:** whether the 25 places are split per track. If they are, a less popular track such as The Toolchain could have better odds than Earth Systems or The Trust Layer, which Kerala teams are likely to crowd. This is an inference; worth asking the organisers.

### Gaps
- No past BeachHack problem statements were checked, so how organisers write on-site problems (dataset-heavy or open) is unknown.
- How slots are allocated per track is not published.
- The AI-tool policy is not published.

---

## Q7. Overall: which single track and idea should the team apply with, and what is the backup?

### Takeaway
- **Apply in The Toolchain with Agent Black Box,** framed as context-gap attribution, with the team as the named developer and a self-recorded clash log as evidence. Score about 48 with the log; on-site readiness 9; it can hit all six Bar items without outside help.
- **Backup: The Trust Layer with Joli-Kenni** (47; readiness 8). Use it if the log is not done by 22 Dec, shows no clean-but-red merges, or if librarian turns out to already do the attribution.
- **Switch to Earth Systems with Azhimukham (49 with a fisher conversation) only if** the fourth member is a coastal Malayali who can record a real crew or harbour-society conversation before 25 Dec.
- **Dark horse: Peru-Ottu in The Rails (47),** if one affected fisher or widow can be named.

### Cited Findings
- **Deadline and odds.** Apply by 25 Dec 2026, 11:59 PM IST; 210 applied and 21 got in last season; exactly 4 per team; one track per idea ("Pick one and send us an idea") — `context.md`; [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192); [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- **Score and readiness summary** (from Q1 and Q6):

| Rank | Track and idea | /60 (with planned evidence) | On-site readiness /10 | Bar items the team can evidence alone by 25 Dec | Reuse (strong fits / 5) |
|---|---|---|---|---|---|
| 1 | Toolchain, Agent Black Box | 45 (48) | 9 | 6 of 6, if the log is done | 2 (BeachHack, DevQuest AI) |
| 2 | Trust Layer, Joli-Kenni | 47 | 8 | 5 of 6: no conversation, but a named news case | 1 |
| 3 | Earth Systems, Azhimukham | 47 (49) | 6 | 4 of 6 unless a fisher is reached | 2 (BeachHack, Hackcelerate Environment) |
| 4 | Rails, Peru-Ottu | 47 | 7 | 4 of 6 until a named beneficiary is found | 2 (BeachHack, Hackcelerate Fintech) |
| 5 | Earth Systems, Theeram | 46 | 6 | 4 of 6 | 2 |
| 6 | Agents, Pension-Desk Agent | 44 | 9 | 4 of 6 | 2 |
| 7 | Edge, Azhimukham-Phone | 40 | 3 | 3 of 6 | 1 |

- The Bar's evidence test explicitly values "something you watched happen" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- **Reuse rules:** the code must be new at each build event, and the same idea should not go to two Bengaluru events (DevQuest and Inceptrix) — `context.md`

### Inferences
- **Why the Toolchain wins despite a lower raw score:**
  - The idea is only a shortlist ticket. The team then builds whatever Toolchain problem is set, and Q6 rates that track 9 for them.
  - It is the only top idea where every Bar item can be evidenced by the team itself before 25 Dec: a person (themselves), evidence (their log), depth (cross-CLI read capture), what exists (a mapped competitor field), a reason used (minutes per clash), buildable (a hooks-based MVP).
- **Why Joli-Kenni is the backup:** it needs no field contact, the design and demo are already drafted in the playbook, and the Trust Layer suits the team's ML and security skills.
- **Why Azhimukham is conditional, not the default:** it has the highest jury appeal at a Kerala beach venue. But its Bar items "a conversation you had" and "who it reaches" depend on a Malayalam-speaking member with coastal contacts, and its track is the weakest for an unknown on-site problem.
- **Reuse:** Agent Black Box can be built for real at DevQuest (AI & Open Innovation, 22-23 Jan). Pitching it at BeachHack for shortlisting does not clash, because BeachHack's build is a fresh on-site problem. Do not also take it to Inceptrix, since that would be a second Bengaluru event.
- **Decision rule for 22 Dec:**
  - At least 30 merges logged and k ≥ 3 clean-but-red merges with stale reads: submit Black Box (Toolchain).
  - Otherwise submit Joli-Kenni (Trust Layer).
  - If a coastal Malayali fourth member has already recorded a fisher conversation: consider Azhimukham (Earth Systems).
  - Apply the abstract template: tinyurl.com/pitch-deck-bh08 (`context.md`).

### Gaps
- Per-track slot allocation and the number of applicants per track are unknown.
- The fourth member is not yet confirmed, and their language and contacts decide whether Azhimukham or Peru-Ottu can become primary.
- beachhack.in was not checked; its main site launches 19 Dec per `context.md`.
- **Could not open or verify this session:**
  - thehindu.com and newindianexpress.com (blocked for the search tool);
  - the eMigrate agent list (JavaScript shell);
  - INCOIS OSF (404) and samudra.incois.gov.in (shell);
  - Devfolio project search;
  - the full librarian README;
  - hook support in Codex CLI, Grok Build and Antigravity;
  - ThePrint, Elets, LiveLaw and the INCOIS news PDF (search summaries only).
