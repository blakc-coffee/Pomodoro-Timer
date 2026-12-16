# Council selection: the two software ideas to reuse across Jan–Feb 2027 hackathons

As of 16 Dec 2026. Inputs were `context.md`, the `ps_software.json` cards, the 15 Dec cluster notes, and fresh checks run today: GitHub search API, the Devpost search JSON, web searches, and direct data fetches.

**Verdict.** The council picks **Kavach-APK Responder** (cyber, fintech and trust tracks) and **Agent Black Box** (AI-agent and developer-tool tracks).
- **Alternate: OTP-Access.** It scored level on the raw total, but it shares the banking and fintech family with Kavach, so the two would compete for the same tracks.
- **Marunthu-Check falls from 1st to 4th.** At least 15 near-identical "scan a strip, check the batch against CDSCO" repos appeared between June and December 2026, and cdsco.gov.in was down during today's data test.
- **No new candidate was clearly better across events**, so none was added. The agri-input variant of Marunthu-Check was checked and kept only as a re-angle.

---

## Q1. For each candidate, how many planned events does it fit with a real track or domain and no date clash?

### Takeaway
Four candidates fit at least 12 of the 15 planned events: Kavach-APK Responder, Marunthu-Check, Agent Black Box and Listing Integrity API. OTP-Access fits 12. The rest fit between 5 (Tod-Kram) and 11.
- **Clashes cap every idea at about 7 builds in one calendar.** Overlapping dates, the Chennai pair rule and the shared SRM campus each allow only one event per group.
- **DeveloperWeek is a special case.** Its 17-day online window covers seven in-person events, so whatever idea goes to DeveloperWeek cannot also be built in person between 25 Jan and 11 Feb.
- **Neither winner fits Agri-Tech or DeFy.**

### Cited Findings
**Event calendar and official tracks (enter, backup, need-a-4th member)**

| Event (role) | Dates, city | Official tracks or domains | Source |
|---|---|---|---|
| KAIROS 2027 (enter) | 22–24 Jan, Chennai (Sathyabama) | One Open Innovation track (software or hardware); AWS "strongly encouraged"; AWS architects on the jury | [Tracks](https://www.kairos2027.in/tracks); [Rules](https://www.kairos2027.in/rules) |
| DeveloperWeek 2027 (enter) | 25 Jan 23:30 – 11 Feb 23:30 IST, online | Overall prize plus nine $1K challenges: Crusoe, Databricks, Spotify, Red Hat, MESCIUS, Descope, Nimble, SerpApi, GitKraken. Every brief read "Coming in January 2027" on 15 Dec | [Devpost](https://developerweek-2027-hackathon.devpost.com/) (403 when re-fetched today; status from the 15 Dec notes) |
| Agri-Tech KJSCE (enter) | 28–29 Jan, Mumbai | Agriculture problem statements only; software statements drop 26 Jan | [PS page](https://ecesa-agritech2027.vercel.app/problem-statements); [Round 2](https://ecesa-agritech2027.vercel.app/round-2) |
| Hacksprint 3.0 (enter) | 5–6 Feb, Coimbatore (KAHE) | Agrotech, MedTech, EduTech, WildVisionTech, Open Innovation ("AI agents & agentic apps… Web3, FinTech & smart campus") | [hacksprint.tech](https://www.hacksprint.tech/); [Devfolio](https://hacksprint-3.devfolio.co/) |
| ImpactHack 2027, MLH (enter) | 13–14 Feb, Mumbai hub | No tracks yet ("You pick a real-world challenge"). Sponsors: JetBrains, PostHog, Lloyds Banking Group, Cognition, Databricks, ElevenLabs, TPP and others (re-checked today) | [impact-hack.com](https://impact-hack.com/) |
| HACK 2027 (enter) | 18–19 Feb, Chennai (SIMATS) | Web Development, App Development, Cybersecurity, AI/ML, Blockchain, Open Innovation; problem statements out 1 Jan | [hack2027.in](https://hack2027.in/) |
| Hack-Nation 8 (enter) | 27–28 Feb, online | "One challenge per project"; challenges revealed at kickoff; partners named 10 Jan; past partners include Bright Data, Tavily, RealPage, OpenAI, World Bank, ElevenLabs, Databricks | [FAQ](https://hack-nation.ai/faq); [hack-nation.ai](https://hack-nation.ai/) |
| DevQuest (backup) | 22–23 Jan, Bengaluru (CMR) | AI & Open Innovation ("AI agents, copilots, computer vision, NLP…"), Web3 & Blockchain, Hardware | [MastryHub](https://mastryhub.com/event/devquest-cmru) |
| Hackcelerate '27 (backup) | 29–30 Jan, Chennai (SRM IST Ramapuram) | Web3, Healthcare, Hardware/IoT, Environment & Sustainability, Fintech ("…fraud detection, and financial inclusion"), Open Innovation | [Devfolio](https://hackcelerate27.devfolio.co/); [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27) |
| Hackverse'27 (backup) | 31 Jan – 1 Feb, Chennai (CSE Dept, SRM IST Ramapuram) | T01 AI & Generative Apps, T02 Web3, T03 HealthTech, T04 Smart Cities & Sustainability, T05 FinTech & Cybersecurity, T06 EdTech, T07 Open; problem statements released at the opening | [Tracks](https://hackverse2027.vercel.app/tracks); [Devfolio API](https://api.devfolio.co/api/hackathons/texus27) |
| HackNexus'27 (paid backup) | 5–6 Feb, Coimbatore (KPRIET) | AI & ML, Cybersecurity, Industry 4.0 & 5.0, MedTech, Robotics, Open Innovation | [Unstop API](https://unstop.com/api/v2/public/competition/1825823?round_lang=1) |
| HackIndia Overdrive (backup) | 11–12 Feb, Rasipuram | AI & AI Agents, Blockchain & Web3, DeepTech (healthcare, finance, cybersecurity, sustainability, agriculture, infrastructure), Hardware, Open | [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027) |
| DeFy'27 (needs a 4th member) | 9–10 Jan, Chennai (VIT) | Web3 only: DeFi, Public Goods, Open Innovation | [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122) |
| BeachHack S8 (needs a 4th member) | 5–7 Feb, Kerala | Six domains, including The Toolchain, The Trust Layer ("fraud and scam defence… supply chain integrity"), The Edge and Earth Systems; fresh problem statement on site | [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf) |
| Inceptrix 3.0 (needs a 4th member) | 19–20 Feb, Bengaluru | Open innovation, "No fixed tracks" | [inceptrix.in](https://inceptrix.in/); [Devpost rules](https://inceptrix-hackathon.devpost.com/rules) |

**Fit matrix.** S = a named track fits; O = fits only the open, overall or unannounced-challenge lane; – = no fit. Track texts are from the sources above.

| Candidate | KAI | DW | AgT | HSp | IH | H27 | HN | DQ | HVe | HCe | HNx | HIn | DeFy | BH | Inc | Fits (S) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Kavach-APK Responder | O | O (weak) | – | O (FinTech) | S (Lloyds) | S Cyber | O | O | S T05 | S Fintech | S Cyber | S DeepTech-cyber / AI Agents | – | S Trust Layer | O | 13 (7) |
| Agent Black Box | O | S GitKraken / Databricks / Crusoe | – | O (AI agents) | S (Cognition, JetBrains) | S AI/ML | O (Cursor / Lovable / OpenAI past partners) | S AI agents | S T01 | O | S AI & ML | S AI Agents | – | S Toolchain | O | 13 (8) |
| Marunthu-Check | O | O (Databricks) | O (only as an agri-input re-skin) | S MedTech | O (TPP) | O | ? | S AI | S T03 | S Healthcare | S MedTech | S DeepTech-health | – | S Trust Layer (supply chain) | O | 13 (7) |
| Listing Integrity API | O | S Nimble / SerpApi | – | O | O | S Web/AI | S Bright Data / Tavily / RealPage | S AI | S T05 | O | S AI/Cyber | S AI Agents | – | S Trust Layer | O | 13 (8) |
| OTP-Access | O | O | – | O | S (Lloyds) | S App/AI | O | S AI agents | S T05/T01 | S Fintech (inclusion) | S AI&ML | S AI Agents | – | – | O | 12 (7) |
| Monitor-Truth | O | S Databricks | – | O (environmental monitoring) | S (Mumbai) | O | ? | O | S T04 | S Environment | – | S DeepTech-sustainability | – | – (warns against "dashboard") | O | 11 (5) |
| Vish-Path | O | – | – | S MedTech | O (TPP) | O | – | O | S T03 | S Healthcare | S MedTech | S DeepTech-health | – | – | O | 11 (5) |
| Mismatch Pre-flight | O | O (Databricks) | – | O (FinTech) | S (Lloyds) | O | ? | O | S T05 | S Fintech | – | S DeepTech-finance | – | – | O | 11 (4) |
| Deposit-Proof | O | – | – | O (Web3) | – | S Blockchain | – | S Web3 | S T02 | S Web3 | – | S Web3 | S DeFi | – | O | 10 (6) |
| Vayu-Permit | O | – | – | O | O | S AI/ML (vision) | – | S AI (CV) | S T04 | O | S AI & ML | S DeepTech-infrastructure | – | – | O | 11 (5) |
| Aanai-Sanket | O | – | – | S WildVision | – | O | – | O | S T04 | S Environment | – | S DeepTech-sustainability | – | S Earth Systems | O | 10 (5) |
| Tod-Kram | O | – | S | S Agrotech | – | – | – | – | – | – | – | S DeepTech-agriculture | – | – | – | 4 (3) |

**Clash groups.** An idea can be built at only one event per group.
- KAIROS or DevQuest (22–24 Jan and 22–23 Jan overlap) — [Rules](https://www.kairos2027.in/rules); [MastryHub](https://mastryhub.com/event/devquest-cmru)
- Agri-Tech or Hackcelerate (28–29 Jan and 29–30 Jan) — [Round 2](https://ecesa-agritech2027.vercel.app/round-2); [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
- Hacksprint, HackNexus or BeachHack (5–7 Feb) — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3); [Unstop API](https://unstop.com/api/v2/public/competition/1825823?round_lang=1)
- HACK 2027 or Inceptrix (18–19 Feb in Chennai, then 19–20 Feb in Bengaluru) — [hack2027.in](https://hack2027.in/); [inceptrix.in](https://inceptrix.in/)
- HackIndia starts 11 Feb 09:00, the day DeveloperWeek closes at 23:30 IST — [Devpost dates](https://developerweek-2027-hackathon.devpost.com/details/dates); [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)

### Inferences
- **Maximum separate builds per idea in one calendar, without DeveloperWeek:**
  - Kavach: about 7 (KAIROS or DevQuest; Hackcelerate or Hackverse; HackNexus or BeachHack; HackIndia; ImpactHack; HACK 2027 or Inceptrix; Hack-Nation if a security challenge appears).
  - Agent Black Box: about 7 (KAIROS or DevQuest; Hackverse T01; HackNexus or BeachHack Toolchain; HackIndia; ImpactHack; HACK 2027 or Inceptrix; Hack-Nation).
  - Marunthu-Check: about 7–8, counting Agri-Tech only through an agri-input re-skin.
  - Agent Black Box with DeveloperWeek: 5 (KAIROS or DevQuest, DeveloperWeek, ImpactHack, HACK 2027 or Inceptrix, Hack-Nation), because DeveloperWeek blocks every in-person build from 25 Jan to 11 Feb.
- **The real differentiator is which "enter" events each idea fits strongly.** Kavach fits HACK 2027 Cyber and ImpactHack (Lloyds) strongly. Agent Black Box fits DeveloperWeek and ImpactHack (Cognition, JetBrains) strongly. Marunthu-Check fits only Hacksprint MedTech strongly.
- **Agri-Tech stays with Tod-Kram whichever pair wins.** Neither winner fits it.

### Gaps
- DeveloperWeek briefs (January), Hack-Nation partners (10 Jan) and challenges (kickoff), HACK 2027 problem statements (1 Jan), and ImpactHack tracks (none on 16 Dec, per [impact-hack.com](https://impact-hack.com/)) are all unknown. Hackverse and BeachHack release their problem statements only on the day, so every "S" there is a track fit, not a fit to a problem statement.
- BeachHack has six domains, but only four track texts were in the earlier notes.

---

## Q2. Six-judge council (1–10 per judge) and fresh evidence

### Takeaway
**Raw totals out of 60:** Agent Black Box 44, OTP-Access 44, Kavach-APK Responder 43, Vish-Path 40, Marunthu-Check 39, Monitor-Truth 39, Vayu-Permit 39, Mismatch Pre-flight 38, Aanai-Sanket 37, Tod-Kram 37, Deposit-Proof 36, Listing Integrity API 34.

**Weighted totals:** reuse is the objective, so the cross-event judge counts double (maximum 70). Kavach 52, Agent Black Box 52, OTP-Access 51, Marunthu-Check 48, Vish-Path 47.
- **Kavach takes the top slot.** It has the strongest fresh pain evidence: 26,268 APK complaints in 2026. It also has the broadest fit to Indian campus tracks.
- **Agent Black Box takes the second slot over OTP-Access.** Its track family does not overlap with Kavach's (see Q3).
- **Crowding is the big change since 15 Dec.** Every idea that AI-assisted brainstorming produces from Indian news (NSQ batch checks, "golden hour" fraud responders, rental-scam detectors, agent orchestrators) gained several new GitHub repos between October and December 2026.

### Cited Findings
**Re-verified 2026 pain evidence**
- **Kavach-APK.**
  - The National Cyber Crime Reporting Portal recorded "26,268 APK-related complaints in 2026 alone", with about ₹133 crore lost. I4C and state police raided 38 locations on 1–3 Dec 2026 and arrested 49 people — [Beebom, 10 Dec 2026](https://gadgets.beebom.com/news/india-busts-apk-fraud-network-49-arrested) (from the 15 Dec notes)
  - A Coimbatore engineer lost ₹1.44 lakh after installing a fake traffic-challan app (SMS 21 Nov, reported 24 Nov 2026). This is a single outlet, seen via search summary only — [The420](https://the420.in/?p=145280)
  - CERT-In warned on 17 Mar 2026 about "RTO Challan.apk / MParivahan.apk"-style malware — [MalwareTips](https://malwaretips.com/blogs/?p=448178); [Inshorts](https://inshorts.com/en/news/govt-warns-android-users-against-e-challan-app-malware-campaign-1774543763678)
  - PIB Fact Check warned in July 2026 that such links compromise OTPs — [Business Standard](https://www.business-standard.com/india-news/fake-traffic-challan-scam-pib-warning-whatsapp-sms-links-126071000400_1.html)
  - Kerala police issued an APK e-challan warning — [ThePrint](https://theprint.in/india/keralam-police-warn-of-malicious-apk-scam-via-fake-e-challan-sms/3053993/)
  - In Hyderabad, two people lost about ₹6 lakh to fake RTO challans in May 2026 — [Telangana Today](https://telanganatoday.com/hyderabad-cyber-fraud-two-lose-rs-6-lakh-to-fake-rto-challans)
  - CFCFRMS has "saved" more than ₹11,158 crore in more than 32.80 lakh complaints up to 30 Jun 2026 — [PIB PRID 2287674](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287674&reg=1&lang=1)
- **Marunthu-Check.**
  - The October 2026 CDSCO alert lists 37 batches. Every row reads "(Brand Name : NA)" and gives batch, manufacture and expiry dates, manufacturer and failure reason, for example Oxytocin Injection IP, batch TP2OX-20, Bio Medica Laboratories (Unit 2), sterility failure — [Medical Dialogues, 25 Nov 2026](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994) (opened)
  - Central and state labs flagged 324 samples as not of standard quality — [NewsOnAir, 25 Nov 2026](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/) (search snippet only)
- **Agent Black Box.**
  - A September 2026 benchmark is titled "Passes Alone, Fails Together", on semantic coordination between parallel LLM agents — [arXiv 2609.25396](https://arxiv.org/pdf/2609.25396)
  - CooperBench reports that agents do about 30% worse working together than doing both tasks alone — [arXiv 2601.13295](https://arxiv.org/html/2601.13295v1)
  - ParallelPilot studied 14 developers who run parallel AI coding sessions — [arXiv 2609.33113](https://arxiv.org/pdf/2609.33113)
  - The three arXiv items above were seen via search summary only.
  - The best-known incident, Replit wiping SaaStr's data, is from July 2025, not 2026 — [Fortune](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)
- **OTP-Access.**
  - RBI asks payment-system participants to review their systems for accessibility and send an action plan — [RBI notification 12741](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12741)
  - An NHB letter of 30 Jan 2026 records RBI's August 2025 accessible digital-KYC circulars, which followed the Supreme Court's April 2025 order — [NHB PDF](https://www.nhb.org.in/wp-content/uploads/2026/05/18.-अभिगम्यता-संबंधित-निर्देशों-का-कार्यान्वयन.pdf)
  - A JMIR 2026 review found CAPTCHA barriers in 14 studies and OTP barriers in 13 — [JMIR](https://www.jmir.org/2026/1/e82315) (from earlier notes)
- **Monitor-Truth.** BMC is to issue stop-work notices to 400 sites over monitor lapses — [FPJ, 10 Dec 2026](https://freepressjournal.in/mumbai/mumbai-air-pollution-bmc-to-issue-stop-work-notices-to-400-construction-sites-over-monitor-lapses) (from earlier notes; not re-opened)
- **Vish-Path.** A 66-year-old died after a snakebite at a Tamil Nadu hospital in October 2026 — [Medical Dialogues](https://medicaldialogues.in/news/health/hospital-diagnostics/66-year-old-dies-after-snakebite-at-tamil-nadu-hospital-inquiry-ordered-181318)
- **Aanai-Sanket.** A tusker killed a man in Valparai on 7 Dec 2026 — [Nature World News](https://www.natureworldnews.com/articles/74311/20261208/tusker-kills-56-year-old-man-riding-home-his-motorcycle-valparai-near-kerala-border.htm)
- **Tod-Kram.** FRP arrears stood at ₹2,632 cr on 30 Nov 2026 — [ChiniMandi](https://www.chinimandi.com/maharashtra-mills-pay-72-71-of-frp-arrears-stand-at-rs-2632-crore/)
- **Mismatch Pre-flight.** One in five EPF claims is still rejected — [Business Today, 7 Jul 2026](https://www.businesstoday.in/personal-finance/news/story/epfos-instant-pf-withdrawal-promise-has-a-catch-one-in-five-claims-still-gets-rejected-541466-2026-07-07)
- **Deposit-Proof.** A Bengaluru tenant got back ₹19,604 of a ₹1 lakh deposit — [Business Today, 14 Jul 2026](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14)
- **Listing Integrity.** A Bengaluru ₹10K token scam via 99acres (undated; no 2026 re-check) — [Asianet](https://newsable.asianetnews.com/karnataka-news/bengaluru-house-hunt-gone-wrong-rs-10k-99acres-scam-everyone-should-know-articleshow-gdfvxhe)
- **Vayu-Permit.** 332 sewer deaths between 2021 and June 2026 — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2287317) (from earlier notes; not re-opened)

**Reddit and X: both unreachable**
- `site:reddit.com challan apk…` returned zero reddit.com results. A direct `reddit.com/search.json` request returned HTTP 403 — [reddit search](https://www.reddit.com/search.json?q=challan%20apk)
- `site:x.com challan apk scam 2026` returned no x.com posts, only news about PIB's warning on X. A direct `x.com/search` request redirected to login (HTTP 307) — [x.com search](https://x.com/search?q=challan%20apk&f=live)

**Crowding.** Counts come from the GitHub search API on 16 Dec 2026, matched loosely, so broad phrases overcount.

| Candidate | GitHub evidence (search link) | Devpost / Devfolio |
|---|---|---|
| Marunthu-Check | "CDSCO batch" and "NSQ drug" return near-clones created Jun–Dec 2026: Nazar, batchguard-india, stripsafe, dawa-check, MedCheck, aslidawa, Carely, Batchwatch, recallops-india, drugwatch-india, nsq-india, dawashield, MedPro (charvi52/newpro), medcheck, MedicScanner — [search](https://github.com/search?q=CDSCO+batch&type=repositories); [search](https://github.com/search?q=NSQ+drug&type=repositories) | Devpost "CDSCO" returns 42 projects, including TrueMed — [Devpost search](https://devpost.com/software/search?query=CDSCO); Devfolio has MEDTAG ("links each sale to a batch… easier recalls") and MediCheck — [MEDTAG](https://devfolio.co/projects/medtag-048e), [MediCheck](https://devfolio.co/projects/medicheck-caba); an AWS Builder Center post on the same idea (title seen in search only) — [AWS Builder](https://builder.aws.com/content/3JawuZpHjeya1puyW2oKmx7D6jV/the-medicine-in-your-cabinet-might-already-be-on-a-government-recall-list-youd-never-know) |
| Kavach-APK | APK side: kirtanbhatt10/gadbad ("static analyser for Indian scam APKs (fake RTO e-challan…)", Oct 2026), risaryan9/plainsight (androguard pipeline, Oct 2026), "challan apk" returns 6 — [search](https://github.com/search?q=challan+apk&type=repositories). Recovery side: at least 7 "golden hour" responders from Nov–Dec 2026 (golden-hour, GoldenHour, Golden-Hour-Voice, RAKSHIO, kavach-cyber-panic, fraud-saathi, goldenhour) — [search](https://github.com/search?q=golden+hour+cyber+fraud&type=repositories). "upi fraud complaint ncrp" returns 0 | Devpost "challan apk" returns 1 (Ruko). The name "Kavach" is taken by several projects: [Devpost Kavach](https://devpost.com/software/sambhavv), [KavachUPI](https://devpost.com/software/kavachupi-real-time-upi-qr-link-scam-call-shield), plus GitHub ursuperwomen/Kavach and kavach-cyber-panic |
| Agent Black Box | Symbol leases for parallel agents appeared in Dec 2026 (orchestra-dev/librarian, seedfunded/symgraft) — [search](https://github.com/search?q=agent+lease+symbol&type=repositories); git-notes agent provenance (Siddhant-K-code/agent-trace, Mar 2026) — [search](https://github.com/search?q=coding+agent+provenance+git+notes&type=repositories); "git worktree agents orchestrator" returns 489 — [search](https://github.com/search?q=git+worktree+agents+orchestrator&type=repositories) | Devpost "coding agents conflicts" returns 382 loosely matched projects (e.g. Tenet, Crackup Studio) — [Devpost search](https://devpost.com/software/search?query=coding%20agents%20conflicts) |
| OTP-Access | "screen reader banking accessibility" returns 3; "otp accessibility blind" returns 0 — [search](https://github.com/search?q=screen+reader+banking+accessibility&type=repositories) | — |
| Listing Integrity | At least 11 rental-scam detectors in 2026, including apilayer/rental-scam-detector, which "reverse image searches every photograph" (Oct 2026) — [search](https://github.com/search?q=rental+scam+detector&type=repositories) | Devpost "rental scam" returns 67 — [Devpost search](https://devpost.com/software/search?query=rental%20scam) |
| Monitor-Truth | "construction dust monitor" returns 10 (Entech-site-watch, Nov 2026); "CAAQMS" returns 29, including caaqms-no2-audit (Dec 2026); "BMC air quality construction" returns 0 — [search](https://github.com/search?q=construction+dust+monitor&type=repositories) | — |
| Vish-Path | "antivenom stock" returns 4 (VenomGuard, Nov 2026; snakebite-intelligence, Dec 2026); "snakebite antivenom phc" returns 0 — [search](https://github.com/search?q=antivenom+stock&type=repositories) | — |
| Mismatch Pre-flight | "EPF claim rejection" returns 8 (EPFO-Claim-Rejection-Copilot, Aug 2026); "form 16 AIS reconciliation" returns 1 — [search](https://github.com/search?q=EPF+claim+rejection&type=repositories) | — |
| Others | "elephant alert" 120; "elephant conflict alert tamil" 1 (GajaMitra, Nov 2026); "sewer worker safety permit" 1 (zeroasphyx); "FRP sugarcane" 0; "sugarcane harvest" 47; "fake pesticide" 4 (AgriGuard, AgriTrust, KrishiKavach, SmartPesticide) — [search](https://github.com/search?q=fake+pesticide&type=repositories) | — |

**Data fetch tests run today**
- `cdsco.gov.in` Latest-Alerts: curl timed out (60 s) and WebFetch returned HTTP 503. The rows above are mirrored by Medical Dialogues — [CDSCO](https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts)
- MalwareBazaar API returned `{"error": "Unauthorized"}` without an Auth-Key (a free account key is needed) — [mb-api](https://mb-api.abuse.ch/api/v1/)
- OpenAQ v3 returned 401: "A valid API key must be provided in the X-API-Key header" — [OpenAQ](https://api.openaq.org/v3/locations)
- The Devpost search JSON works without a key — [Devpost JSON](https://devpost.com/software/search.json?query=CDSCO)
- The Devfolio project search redirected (HTTP 307), so a `site:devfolio.co` web search was used instead.

**Agri-input re-skin of Marunthu-Check**
- In 2023-24, 2,222 pesticide samples (2.7%) and 8,988 fertiliser samples (4.7%) were substandard. This is from parliamentary replies seen via search summary only — [Toxics Link](https://toxicslink.org/?p=9023)
- The data is state-level and scattered, for example 33 of 436 samples in Karnal (undated) — [Tribune](https://www.tribuneindia.com/news/haryana/33-samples-of-seeds-fertilisers-pesticides-fail-quality-test-582606)
- At least 4 fake-input detector repos already exist (see the table).

**Council scores**

J1 = cross-event fit, J2 = judge appeal and pain evidence, J3 = feasibility in 24–48 h, J4 = originality and crowding, J5 = data with no approval wait, J6 = fit for four agents building in parallel.

| # | Candidate | J1 | J2 | J3 | J4 | J5 | J6 | Raw /60 | Weighted /70 (J1×2) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Kavach-APK Responder | 9 | 9 | 6 | 4 | 7 | 8 | 43 | **52** |
| 2 | Agent Black Box | 8 | 6 | 7 | 4 | 9 | 10 | 44 | **52** |
| 3 | OTP-Access | 7 | 7 | 6 | 8 | 8 | 8 | 44 | 51 |
| 4 | Marunthu-Check | 9 | 8 | 7 | 2 | 5 | 8 | 39 | 48 |
| 5 | Vish-Path | 7 | 7 | 7 | 7 | 4 | 8 | 40 | 47 |
| 6 | Monitor-Truth | 6 | 7 | 7 | 6 | 5 | 8 | 39 | 45 |
| 7 | Vayu-Permit | 5 | 7 | 7 | 7 | 5 | 8 | 39 | 44 |
| 8 | Mismatch Pre-flight | 6 | 6 | 7 | 6 | 5 | 8 | 38 | 44 |
| 9 | Aanai-Sanket | 5 | 8 | 7 | 4 | 5 | 8 | 37 | 42 |
| 10 | Listing Integrity API | 8 | 5 | 6 | 3 | 4 | 8 | 34 | 42 |
| 11 | Deposit-Proof | 6 | 6 | 6 | 3 | 7 | 8 | 36 | 42 |
| 12 | Tod-Kram | 3 | 8 | 7 | 7 | 5 | 7 | 37 | 40 |

**One-line judge reasons**
- **Kavach-APK Responder**
  - J1 9: 13 of 15 events, with named tracks at HACK 2027 Cyber, HackNexus Cyber, Hackverse T05, Hackcelerate Fintech, HackIndia DeepTech, BeachHack Trust Layer and ImpactHack (Lloyds).
  - J2 9: there is a national 2026 count (26,268 complaints, ₹133 cr), arrests on 1–3 Dec 2026, a Coimbatore case in Nov 2026, and CERT-In and PIB warnings.
  - J3 6: static triage plus the UTR and NCRP pack is wide for 24 h; malware runs only in a VM; it must be cut to an MVP.
  - J4 4: APK analysers and golden-hour responders now each exist separately; the joined flow (APK, then lockdown, then UTR pack) and C2 extraction are still rare; the name needs changing.
  - J5 7: self-built harmless APKs, an emulator and synthetic SMS need no approval; MalwareBazaar needs a free key; NCRP has no API, so the pack is a pre-filled form only.
  - J6 8: four clean modules (sandbox and samples, static analyser, SMS/UTR and NCRP pack, Tamil UI or bot) sharing one verdict JSON contract.
- **Agent Black Box**
  - J1 8: 13 of 15 events; DeveloperWeek (GitKraken, Databricks, Crusoe), ImpactHack (Cognition, JetBrains) and BeachHack Toolchain are near-exact fits; campus juries that put impact first are a weaker match.
  - J2 6: 2026 benchmarks and interview studies confirm the pain, but no 2026 incident with real users was found, and Indian juries may not feel it.
  - J3 7: lease denial plus attribution fits 48 h; bisect and Genie are stretch goals; DeveloperWeek gives 17 days.
  - J4 4: symbol-lease daemons (librarian, symgraft) appeared in Dec 2026 and ParallelPilot is prior research; the hook must be "the denied lease that preceded the red test".
  - J5 9: the data is the team's own agent traces, with no outside approval.
  - J6 10: the product is the team's own four-agent Tailscale workflow, so the agents dogfood it.
- **OTP-Access**
  - J1 7: AI-agent and fintech-inclusion tracks at 12 events; overlaps Kavach's banking family.
  - J2 7: Supreme Court and RBI accessibility directions plus JMIR 2026; no 2026 user story.
  - J3 6: Android accessibility-tree automation is fiddly.
  - J4 8: 0–3 matching repos.
  - J5 8: own demo app.
  - J6 8: clean split (taxonomy, demo app, agent, report).
- **Marunthu-Check**
  - J1 9: health tracks at 7 events plus 5 open lanes.
  - J2 8: monthly official rows, Oct 2026 alert verified.
  - J3 7: parsing is fine; foil OCR is weak.
  - J4 2: at least 15 near-identical repos plus Devpost, Devfolio and AWS Builder versions; KAIROS's AWS jury may already have seen it.
  - J5 5: public and needs no approval, but CDSCO was down today and state lists are scattered.
  - J6 8: parser, batch table and match API, counter UI, alerts.
- **Vish-Path**
  - J1 7: MedTech and health tracks at 5 events plus open lanes.
  - J2 7: one fresh death; the minister disputes stock-outs.
  - J3 7: buildable.
  - J4 7: only 4 repos.
  - J5 4: stock data is invented end to end.
  - J6 8: clean modules.
- **Monitor-Truth**
  - J1 6: Mumbai-specific; sustainability tracks only.
  - J2 7: fresh FPJ story, 10 Dec 2026.
  - J3 7: buildable.
  - J4 6: adjacent repos emerging.
  - J5 5: OpenAQ needs a key; BMC site feeds must be simulated.
  - J6 8: clean modules.
- **Vayu-Permit**
  - J1 5: AI/ML and smart-city tracks only.
  - J2 7: PIB and audit figures, not re-verified.
  - J3 7: buildable.
  - J4 7: 1 repo.
  - J5 5: PPE dataset licences unchecked.
  - J6 8: clean modules.
- **Mismatch Pre-flight**
  - J1 6: fintech tracks.
  - J2 6: strong statistic but a dry demo.
  - J3 7: buildable.
  - J4 6: 8 EPF repos.
  - J5 5: synthetic documents.
  - J6 8: clean modules.
- **Aanai-Sanket**
  - J1 5: environment tracks; Tamil Nadu-specific.
  - J2 8: Valparai death on 7 Dec 2026.
  - J3 7: buildable.
  - J4 4: 120 elephant-alert repos; Gajsanket exists.
  - J5 5: simulated squad feed.
  - J6 8: clean modules.
- **Listing Integrity API**
  - J1 8: web-data sponsors at DeveloperWeek and Hack-Nation.
  - J2 5: no 2026 re-check; pain is Bengaluru-only.
  - J3 6: scraping blocked by anti-bot measures.
  - J4 3: apilayer already does the photo mechanism.
  - J5 4: listing sites block bots; paid web-data APIs were not tested.
  - J6 8: clean modules.
- **Deposit-Proof**
  - J1 6: Web3 family at 6 events plus open lanes.
  - J2 6: Jul 2026 case.
  - J3 6: contract plus photo diff.
  - J4 3: 72 escrow repos.
  - J5 7: own photos and a testnet.
  - J6 8: clean modules.
- **Tod-Kram**
  - J1 3: agriculture only.
  - J2 8: arrears on 30 Nov 2026.
  - J3 7: buildable.
  - J4 7: FRP returns 0 repos.
  - J5 5: simulated queue.
  - J6 7: clean modules.

### Inferences
- **The 15 Dec council over-scored Marunthu-Check on originality.** The NSQ space filled up mostly between October and December 2026. Many of those repos read like AI-agent hackathon builds, which suggests AI-assisted brainstorming converges on the same Indian-news ideas, so duplicates are likely at January–February judging tables.
- **Tie-break between Kavach and Agent Black Box.** Kavach takes #1 because its evidence is victims and rupees, which campus juries reward, and HACK 2027 has a Cyber domain it fits directly.
- **Tie-break between Agent Black Box and OTP-Access.** Agent Black Box takes #2 because it fills slots Kavach cannot (DeveloperWeek, ImpactHack's agent sponsors, BeachHack Toolchain, an agent challenge at Hack-Nation). OTP-Access would compete with Kavach for the same fintech slots (Lloyds, Hackcelerate Fintech, Hackverse T05).
- **Required re-angles:**
  - Kavach: lead with "what *this* APK did to *you*" (the static evidence), then a lockdown checklist tailored to the permissions it abused, then UTRs and the NCRP pack. Never pitch a generic scam-message checker. Rename it (for example "APK-Aftercare" or "Challan-Trap Responder") because "Kavach" is taken several times over.
  - Agent Black Box: lead with lease denial and context-gap attribution, not "observability".
- **If the team weights campus impact juries over sponsor and online events,** swap Agent Black Box for Marunthu-Check. That gives health plus cyber, but the team must re-angle Marunthu away from consumer strip scanning, toward a pharmacist or distributor recall hold that merges central and state lists and matches on manufacturer plus batch. It should also expect clones.

### Gaps
- Could not open: cdsco.gov.in (timeout, 503); reddit.com (403) and x.com (login wall); the GitHub API for individual repos (403 under this session's policy, so READMEs were not read and only search descriptions were used); the MalwareBazaar and OpenAQ APIs (keys needed); Devfolio project search (redirect); the DeveloperWeek Devpost page (403 today).
- Seen via search snippet only: NewsOnAir (324 samples), The420 Coimbatore case, the three arXiv papers, the AWS Builder post, Toxics Link.
- Not tested: Databricks Free Edition, Tavily or Bright Data keys, axe-core runs on real bank login pages.
- No 2026 user-level incident was found for Agent Black Box, and no 2026 re-check was done for Listing Integrity, Vayu-Permit or Mismatch Pre-flight.
- NCRB keeps no separate national figure for fake e-challan cases. This was reported in search summaries; no primary URL was found.

---

## Q3. Do the two winners cover different track families, so they can go to adjacent events without repeating?

### Takeaway
Yes. Kavach belongs to the **cyber, fintech and trust** family. Agent Black Box belongs to the **AI agents, developer tools and toolchain** family.
- **No event's named track is the best home for both.**
- **Each can take an event the other cannot:** Kavach takes HACK 2027 Cyber, Hackcelerate Fintech and BeachHack Trust Layer; Agent Black Box takes DeveloperWeek, ImpactHack's Cognition and JetBrains angle, BeachHack Toolchain and HackIndia AI Agents.
- **The family left uncovered is health.** That costs the Hacksprint MedTech slot, which is fine because Hacksprint keeps Aanai-Sanket in WildVision.

### Cited Findings
- BeachHack separates The Toolchain ("developer experience… observability… 'Nobody can tell you which lines a model wrote'") from The Trust Layer ("fraud and scam defence… supply chain integrity… 'why a confidence score on a model does not settle it'") — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- HackIndia lists "AI & AI Agents" separately from "DeepTech (… finance, cybersecurity …)" — [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)
- HACK 2027 lists Cybersecurity and AI/ML as separate domains — [hack2027.in](https://hack2027.in/)
- Hackverse lists T01 AI & Generative Apps separately from T05 FinTech & Cybersecurity, whose idea starters include a "UPI scam detector" — [Tracks](https://hackverse2027.vercel.app/tracks)
- ImpactHack's sponsors include both agent-tooling firms (Cognition, JetBrains) and a bank (Lloyds Banking Group) — [impact-hack.com](https://impact-hack.com/)
- DeveloperWeek's sponsors are developer-platform firms (GitKraken, Databricks, Crusoe, Red Hat, Descope and others), and one project may enter many challenges — [Devpost](https://developerweek-2027-hackathon.devpost.com/) (15 Dec notes)

### Inferences
- **Alternating works on back-to-back weeks:**
  - KAIROS (Agent Black Box), then DeveloperWeek (Agent Black Box, online, after a fresh start). Same idea, but no date overlap.
  - HackIndia (Kavach, if used as a fallback), then ImpactHack (either), then HACK 2027 (Kavach).
- **ImpactHack is the one event where both fit strongly.** Choose when its challenges post (tickets open 11 Jan): Lloyds or a fraud challenge goes to Kavach; Cognition, JetBrains or a developer challenge goes to Agent Black Box.
- **The alternative pair (Marunthu-Check plus Kavach) is also disjoint** (health against cyber) and would take Hacksprint MedTech. It loses DeveloperWeek and Hack-Nation fit and carries the worst crowding.

### Gaps
- ImpactHack, DeveloperWeek and Hack-Nation challenge texts are unknown, so the family split there rests on sponsor products, not briefs.

---

## Q4. Which events must never get the same idea twice, and how should each winner be re-angled per event?

### Takeaway
**Never give one idea to:**
- (a) date-overlapping events: KAIROS and DevQuest; Agri-Tech and Hackcelerate; Hacksprint, HackNexus and BeachHack; HACK 2027 and Inceptrix; DeveloperWeek and any in-person build from 25 Jan to 11 Feb, including HackIndia on 11 Feb.
- (b) the same campus: Hackcelerate and Hackverse are both at SRM IST Ramapuram, on 29–30 Jan and 31 Jan – 1 Feb.
- (c) the same city's flagship pair: KAIROS and HACK 2027 in Chennai.

**Recommended map for the "enter" events:**
- KAIROS: Agent Black Box (AWS angle), or Kavach if KAIROS's AI-tool answer is negative.
- DeveloperWeek: Agent Black Box.
- ImpactHack: decided by its challenges.
- HACK 2027: Kavach.
- Hack-Nation: decided by its challenges.
- Agri-Tech and Hacksprint keep event-specific ideas (Tod-Kram and Aanai-Sanket).

Kavach is the default for every backup slot, because Agent Black Box is locked into DeveloperWeek for 25 Jan – 11 Feb.

### Cited Findings
- **Overlapping dates:**
  - KAIROS runs 22 Jan 12:15 to 24 Jan 12:15 — [Rules](https://www.kairos2027.in/rules)
  - DevQuest runs 22 Jan 11:30 to 23 Jan 17:00 — [MastryHub](https://mastryhub.com/event/devquest-cmru)
  - Hackcelerate runs 29 Jan 10:00 to 30 Jan 10:00 at SRM IST Ramapuram — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
  - Hackverse (CSE Dept, SRM IST Ramapuram) starts 31 Jan — [Devfolio API](https://api.devfolio.co/api/hackathons/texus27)
  - HackIndia runs 11 Feb 09:00 to 12 Feb 09:00 — [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)
  - DeveloperWeek closes 11 Feb 23:30 IST — [Devpost dates](https://developerweek-2027-hackathon.devpost.com/details/dates)
- **Code must be new at each event:**
  - KAIROS bans "pre-written proprietary business logic" and scores "commit authenticity… author signatures" — [Rules](https://www.kairos2027.in/rules)
  - Hackverse says "We check commit history" — [FAQ](https://hackverse2027.vercel.app/faq)
  - MLH says "you should not be reusing code from previous projects" — [MLH guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon)
  - DeveloperWeek says teams "should build apps from scratch" — [Instructions](https://docs.google.com/document/d/e/2PACX-1vTczA7eXTZP2fhHCfBAoOO-YGiq5zDNg9XO7OtEp-zm29tjG4beMWKoE9MBq6MkmJkydl3vSehtwofL/pub)
  - HackIndia bans "significant pre-written code" — [FAQ](https://hackindia.org/faq)
  - Hacksprint requires disclosure of pre-existing components — [Guidelines](https://www.hacksprint.tech/guidelines)
- **Reuse of decks and solutions:**
  - Inceptrix rejects "reused solutions without meaningful modification" and "unmodified AI-generated content" — [Devpost rules](https://inceptrix-hackathon.devpost.com/rules)
  - Agri-Tech runs a plagiarism check on Round 1 — [Unstop](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152)
- **Hack-Nation** requires a public repo and allows one challenge per project — [FAQ](https://hack-nation.ai/faq)
- **The BeachHack Trust Layer** asks for "the cost of being wrong both ways" — [Track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

### Inferences
**Reuse map for the winners.** "Default" is the recommendation; "if" rows are conditional. The hero feature and sponsor angle change at every event, while specs, test fixtures, prompts and the demo script carry over and code is always new.

| Event (dates) | Idea | Hero feature for this event | Sponsor or API angle | Track wording to use |
|---|---|---|---|---|
| KAIROS (22–24 Jan) | **Agent Black Box** (default) | Line-level provenance: which agent and prompt wrote each line, plus lease denials. This mirrors KAIROS's own commit-authenticity checks | AWS: traces to S3 and DynamoDB, a Lambda recorder, Bedrock for summaries, CloudWatch dashboards (confirm service names) | "Open Innovation: trustworthy AI-assisted software delivery". *If KAIROS bans AI assistants or frowns on agent workflows, swap to Kavach (AWS: Fargate or Lambda sandbox for androguard, Bedrock explanation, SNS to family)* |
| DevQuest (22–23 Jan, backup if KAIROS fails) | Kavach (whichever idea KAIROS did not take) | An agentic APK analyst: an LLM explains the decompiled stealer logic | — | "AI & Open Innovation: AI agents" |
| DeveloperWeek (25 Jan – 11 Feb) | **Agent Black Box** | Symbol-lease server plus "which agent's denied lease preceded the red test" | GitKraken (git-notes provenance, merge safety), Databricks (Delta trace tables plus Genie questions), Crusoe (one agent on Crusoe inference). Re-aim on 25–26 Jan when briefs land | Overall: "Progress / Concept / Feasibility" |
| Agri-Tech (28–29 Jan) | Neither (Tod-Kram) | — | — | — |
| Hackcelerate (29–30 Jan, backup) | Kavach | Recovery: UTR timeline from bank SMS, freeze-request pack, lockdown | — | "Fintech: fraud detection" |
| Hackverse (31 Jan – 1 Feb, backup) | **Not Kavach if Hackcelerate had it** (same campus); Agent Black Box is blocked by DeveloperWeek, so use a third idea | — | — | — |
| Hacksprint (5–6 Feb) | Neither by default (Aanai-Sanket, WildVision) | Kavach could enter the Open lane (FinTech), but it is a weak fit | — | — |
| HackNexus (5–6 Feb, paid backup) | Kavach | Static triage plus a family WhatsApp-group hash blocklist | — | "Cybersecurity" |
| BeachHack (5–7 Feb, needs a 4th member) | Kavach (Agent Black Box is blocked by DeveloperWeek) | A verdict backed by code evidence rather than a model score; both error costs spelled out | — | "The Trust Layer: fraud and scam defence" |
| HackIndia (11–12 Feb, backup) | Kavach | Agentic triage | — | "DeepTech: cybersecurity / finance", or "AI Agents" |
| ImpactHack (13–14 Feb) | **Kavach or Agent Black Box, chosen on 11 Jan** | Kavach: a bank-side fraud-ops intake (device-compromise evidence plus UTR timeline handed to the bank in the golden hour). Agent Black Box: cross-vendor agent control (Devin, Junie, Claude, Codex) | Kavach: Lloyds, ElevenLabs Tamil or Hindi voice. Agent Black Box: Cognition, JetBrains, PostHog | MLH "real-world challenge"; credit AI tools in the README |
| HACK 2027 (18–19 Feb) | **Kavach** | Static triage plus C2 and exfiltration-endpoint extraction plus a CERT-In or 1930 takedown draft | — | "Cybersecurity", mapped to a 1 Jan problem statement |
| Inceptrix (19–20 Feb, needs a 4th member; replaces HACK 2027) | Kavach, or Agent Black Box if Kavach went to KAIROS | A no-names, rewritten deck | — | Open innovation |
| Hack-Nation (27–28 Feb) | **Chosen at kickoff** | Agent challenge (Cursor, Lovable, OpenAI-type): Agent Black Box's MCP lease plug-in. Security or trust challenge: Kavach's APK verdict API | — | One challenge per project |
| DeFy (9–10 Jan) | Neither (Web3 only; zk-Ellai) | — | — | — |

**Sequencing rules**
- **Agent Black Box's runs are KAIROS, DeveloperWeek and Hack-Nation.** Its POC for the KAIROS online round on 4 Jan must sit in a separate repo, and the DeveloperWeek repo must start fresh after kickoff on 25 Jan.
- **ImpactHack is optional for Agent Black Box.** Choose it only if Cognition or JetBrains post a challenge, and then the ImpactHack and DeveloperWeek Devpost entries must differ visibly (different hero feature).
- **Kavach's main run is HACK 2027.** Its other slots are ImpactHack or backups.
- **Keep Kavach to two builds in a row at most** (for example ImpactHack on 13–14 Feb, then HACK 2027 on 18–19 Feb), and change the hero feature between them.
- **Public galleries carry over.** DeveloperWeek and ImpactHack entries are public on Devpost, and Hack-Nation requires a public repo, so later judges can find earlier versions. Rewrite each deck, change the hero demo, and disclose earlier outings where a form asks. This is our judgement; no event bans parallel idea submissions.

### Gaps
- No official rule covers the "same city" and "back-to-back" avoidance; it is a judgement call, as in the 15 Dec report.
- KAIROS's AI-tool policy is still awaiting the team's email reply, and it decides whether Agent Black Box or Kavach goes there.
- HACK 2027's problem statements (1 Jan) may not include a cyber statement that Kavach fits. The fallback is HACK 2027 Open Innovation, or App Development with the victim-side app.
- Whether Hack-Nation 8 will have an agent or security challenge is unknown until kickoff on 27 Feb (partners on 10 Jan).
