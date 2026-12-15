# Software-only picks: DevQuest 2027, HackNexus'27, KAIROS 2027, HACK 2027 (as of 15 Dec 2026)

Method: started from the 15 Dec verified notes (`research_notes/Hackathon picks reverified and schedule/cluster2_*.md`, `cluster3_*.md`, `cluster4_*.md`, `final_plan.json`), then re-opened official pages and searched for software-only evidence on 15 Dec 2026. Council = six judges scored 1–10 each (event judge, sponsor, feasibility, originality, user evidence, AI-workflow fit), total /60.

Pages opened this pass: hack2027.in, kairos2027.in/tracks, CIC Modbus 2023 page (via search), VisionIAS summary of The Hindu sewer-death audit, GitHub search API (repo counts). **Could not open:** the MastryHub DevQuest page (WebFetch returned only the site shell; the page renders client-side, so DevQuest facts come from the 15 Dec Playwright render in cluster3), Deccan Herald articles (403), and any r/bangalore thread (`site:reddit.com` returned only news). x.com was not tried.

GitHub crowding counts (repository search, 15 Dec 2026, via `gh api search/repositories`): "rental deposit escrow" 72; "security deposit blockchain" 38; "water tanker price" 13; "modbus intrusion detection" 39; "manual scavenging" 6; "NSQ drug CDSCO" 7; "sewage contamination complaint" 0. — [GitHub search](https://github.com/search?type=repositories&q=rental+deposit+escrow)

## DevQuest 2027 (CMR University, Bengaluru, 22–23 Jan): strongest software pick for AI & Open Innovation or Web3

### Takeaway
A software-only team can enter on equal terms: two of the three tracks (AI & Open Innovation, Web3 & Blockchain) are pure software and the ₹2L prize is overall, not per track. **JalAudit needs a flow meter, so drop it. Recommend Deposit-Proof (Web3, 41/60), alternate Tanker-Rate, a crowd-sourced tanker price/receipt checker (AI & Open Innovation, 38/60).** Tanker-Rate can check price against the cap but cannot verify litres delivered without a meter, which removes JalAudit's core claim. DevQuest is still worth a free Round 1 entry, but remains third in the 22–24 Jan clash behind KAIROS.

### Cited Findings
**Rules and tracks (from the 15 Dec Playwright render; not re-openable today)**
- Tracks: **AI & Open Innovation** ("AI agents, copilots, computer vision, NLP and predictive systems", plus an open lane); **Web3 & Blockchain** ("Build onchain with Ethereum: decentralised apps, smart contracts, digital identity, payments and transparent systems", ETH Scholar session); **Hardware Innovation** ("IoT, robotics, embedded systems, sensors, wearables and connected devices"). — [MastryHub](https://mastryhub.com/event/devquest-cmru) (as recorded in cluster3 notes)
- Prize ₹1,00,000 / ₹60,000 / ₹40,000 overall Grand Prize; no per-track prizes; teams 2–5; Round 1 idea submission free, closes 10 Jan 2027 11:59 PM IST; ₹250/person fee 14–17 Jan; "All project code must be written during the 30 hours. Open-source libraries, APIs and pre-trained models are allowed, with credit"; Wi-Fi provided; "your own components for the Hardware track" only. Evaluation criteria section empty. — [MastryHub](https://mastryhub.com/event/devquest-cmru)

**Deposit-Proof (Web3) evidence**
- ₹1 lakh deposit, ₹19,604 returned (Jul 2026) — [Business Today](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14)
- ₹52,000 deducted from deposit after vacating — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-deposit-scam-tenant-says-landlord-deducted-rs-52000-from-security-deposit-after-vacating-3938479)
- ₹51,000 cut to repaint flat (Reddit post) — [FPJ](https://www.freepressjournal.in/viral/bengaluru-tenant-alleges-owner-cut-51000-security-deposit-to-repaint-flat-reddit-post-sparks-debate)
- 10-month deposit called "the biggest scam in Bengaluru" (Apr 2025) — [Business Today](https://www.businesstoday.in/personal-finance/real-estate/story/the-biggest-scam-in-bengaluru-investment-advisor-calls-out-citys-rental-deposit-trap-472022-2025-04-15)
- "Lack of standardised rules governing deductions" — [Goodreturns](https://www.goodreturns.in/news/bengaluru-tenant-gets-just-rs-19-604-back-from-rs-1-lakh-deposit-what-karnataka-law-says-about-re-1534645.html)
- Crowding: 72 GitHub repos for "rental deposit escrow", 38 for "security deposit blockchain" — [GitHub search](https://github.com/search?type=repositories&q=rental+deposit+escrow)

**Tanker-Rate (software replacement for JalAudit) evidence**
- 2024 district cap: 12,000 L ₹1,200, 8,000 L ₹850, 6,000 L ₹750 for trips under 10 km — [TNM](https://thenewsminute.com/amp/story/karnataka/bengaluru-district-administration-introduces-fixed-rates-for-water-tankers); [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-government-caps-water-tanker-prices-in-the-city-2926362). Another report gives ₹1,000 within 5 km and ₹1,200 for 5–10 km for 12,000 L — [OneIndia](https://www.oneindia.com/bengaluru/are-water-tankers-charging-in-bengaluru-above-fixed-rates-what-you-should-do-3780747.html) (search snippet)
- "Despite price cap, water continues to cost over ₹2,000 per tanker load"; residents say enforcement "almost nil" (Mar 2024) — [The Hindu via PressReader](https://www.pressreader.com/india/the-hindu-international-9BN2/20240314/281676849885283)
- Residents "fleeced despite price cap" — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-residents-fleeced-despite-price-cap-on-tankers-2928933) (headline/snippet; page 403). Prices up to ₹2,850 — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fbengaluru-water-crisis-scarcity-worsens-tanker-prices-surge-up-to-rs-2850-2913143)
- Whitefield, March 2025: ₹1,400–₹2,200 depending on source — [Asianet Newsable](https://newsable.asianetnews.com/amp/karnataka-news/karnataka-scorching-heat-and-soaring-water-prices-bengaluru-residents-grapple-with-tanker-dependency-anr-stb4xt)
- Tanker owners say they travel over 15 km one way, which makes the ≤10 km cap "redundant" — [inkl](https://inkl.com/news/tanker-owners-say-they-travel-over-15-km-one-way-to-fetch-water-making-price-limit-rules-redundant) (headline only)
- BWSSB's Sanchari Cauvery: ~₹660 for 4,000 L and ₹1,290 for 12,000 L within 2 km of a filling centre, plus per-km; private tankers ₹1,000–3,000 — [Deccan Herald "When Kaveri drives to your home"](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-when-kaveri-drives-to-your-home-3585377) (search-engine summary only; page returned 403, date not confirmed). This is the first source found for the ₹1,290/12 KL figure flagged as unverified on 15 Dec.
- Complaint channel: call BBMP/BWSSB helpline 1533 — [OneIndia](https://www.oneindia.com/bengaluru/are-water-tankers-charging-in-bengaluru-above-fixed-rates-what-you-should-do-3780747.html) (snippet)
- No 2026 price data or Reddit thread found; `site:reddit.com` returned news sites only.
- Crowding: 13 GitHub repos for "water tanker price"; earlier 5 for "tanker delivery verification" — [GitHub search](https://github.com/search?type=repositories&q=water+tanker+price)

### Council scores
| Candidate | Judge | Sponsor | Feasib. | Orig. | Evidence | AI-fit | Total |
|---|---|---|---|---|---|---|---|
| JalAudit (Hardware, flow meter) | dropped: needs hardware | | | | | | (40) |
| **Deposit-Proof** (Web3): testnet escrow; move-in/move-out photo reports from both parties' phones; same-viewpoint CV diff; deductions released only against itemised photo-backed claims | 7: matches "payments, transparent systems" | 6: ETH Scholar session | 8: contract + phone-photo diff, no device | 5: 72 deposit-escrow repos | 8: many 2025–26 Bengaluru cases | 7: contract, CV and UI split across agents; code must start 11:30 AM 22 Jan | **41** |
| **Tanker-Rate** (AI & Open Innovation; optional on-chain receipt hash for Web3): phone photo of receipt/UPI slip → OCR; GPS of delivery + declared filling point → distance; compare to cap / Sanchari rate; area price index; pre-filled 1533 complaint | 6: AI lane via OCR + outlier model, but light ML | 4: no sponsor | 8 | 6: 13 repos | 6: cap breaches well cited but 2024–25; no 2026 data; cannot verify litres | 8 | **38** |
| Society-Spend Ledger (Web3, from 15 Dec) | 6 | 6 | 6 | 7 | 5 | 7 | **37** |

### Inferences
- Deposit-Proof gains one feasibility point over the 15 Dec score (40→41) because the photo step uses only phones.
- Tanker-Rate is the honest software version of JalAudit, but it audits **price**, not **volume**. Without a meter, short delivery can only be crowd-reported, so the pitch must not claim litre verification.
- Check the reuse caveat recorded on 15 Dec ("Deposit Shield already has two outings") before switching; if that blocks it, Tanker-Rate becomes the pick.
- **Worth entering?** Yes for Round 1 (free, idea only). Software teams are not disadvantaged: hardware is one of three tracks and prizes are overall. But it still loses the 22–24 Jan clash to KAIROS (₹1L at home, software-only).

### Gaps
- The MastryHub page could not be re-rendered today; no rubric is published.
- No 2026 Bengaluru tanker price report and no primary BWSSB page for Sanchari Cauvery rates were opened.

## HackNexus'27 (KPRIET, Coimbatore, 5–6 Feb): software picks, and is ₹599/person worth it versus Hacksprint

### Takeaway
HackNexus has no hardware requirement: hardware applies only to teams who choose hardware. Both current picks need devices (gas sensors; PLC kit), so replace them. **Recommend Vayu-Permit, a sewer-entry permit-to-work and PPE compliance app (42/60). Alternate: Modbus-Sentinel, a Modbus/TCP IDS trained and demoed on public ICS PCAPs with a pymodbus-simulated PLC (37/60).** The fee is ₹1,797 for three for a ₹10k top prize, against Hacksprint the same weekend (free, AI explicitly allowed, ₹1L-worth prizes). Keep HackNexus only as a paid fallback if the Hacksprint shortlist fails.

### Cited Findings
**Event rules**
- Themes: AI & ML, Cybersecurity, Industry 4.0 & 5.0, MedTech, Robotics & Automation, Open Innovation. Fee "₹599 per person" (required at registration). Prizes ₹10,000 / ₹7,500 / ₹5,000 plus internship offer. Team 2–4. Unstop closes 27 Jan 00:00 IST. — [Unstop API](https://unstop.com/api/v2/public/competition/1825823?round_lang=1)
- "Teams working on hardware or IoT projects must bring their own components…" (hardware is conditional, not required); registration deadline 20 Jan 2027; team leader pays for all; one power socket. — [Internshala](https://internshala.com/competitions/hacknexus-27-hackathon/)
- No AI, pre-built-code or internet rule published. — same sources

**Hacksprint comparison (same 5–6 Feb weekend)**
- Hacksprint 3.0 is free; "AI-powered tools and platforms may be used to assist project development"; pre-existing components must be disclosed. — [Guidelines](https://www.hacksprint.tech/guidelines)
- Prizes "₹1,00,000 worth" (split TBA); idea PPT due 28 Dec; shortlist 4 or 5 Jan. — [Prizes](https://www.hacksprint.tech/prizes); [hacksprint.tech](https://www.hacksprint.tech/)

**Vayu-Permit evidence (sewer deaths)**
- PIB, 21 Jul 2026: "332 sanitation workers lost their lives in 18 States and Union Territories" in hazardous sewer/septic cleaning, 1 Jan 2021–30 Jun 2026; 193 FIRs in five years; "no separate evaluation" of mechanised cleaning. — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2287317)
- Government-commissioned social audit of 54 deaths (2022–23, 17 districts, 8 States/UTs): over 90% lacked safety gear, 49 cases used no safety equipment, mechanised equipment available in only 2 cases, no worker consent in 27 cases. — [VisionIAS summary of The Hindu, 23 Jul 2025](https://visionias.in/current-affairs/upsc-daily-news-summary/article/2025-07-23/the-hindu/society/in-over-90-of-sewer-deaths-workers-had-no-safety-gear-government-audit)
- NAMASTE: ~90,186 sewer and septic-tank workers validated by 22 Sep 2026 — [Organiser](https://organiser.org/2026/09/24/382320/bharat/over-90000-sewer-and-septic-tank-workers-validated-under-namaste-scheme-ministry/); 88,222 given PPE kits (ministry figure, search snippet) — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2286362)
- A commentary says the scheme mandates digital registration of sanitation workers in ULBs and names "consistent oversight via MIS and app-based tools" as a challenge — [search result summary of Drishti/Vajiram pages](https://vajiramandravi.com/current-affairs/namaste-scheme-expansion/) (secondary, not opened). No existing contractor PPE/permit compliance app was found.
- Crowding: 6 GitHub repos for "manual scavenging" — [GitHub search](https://github.com/search?type=repositories&q=manual+scavenging)

**Modbus-Sentinel data path (no hardware)**
- CIC Modbus 2023: pcap captures and attack logs from a simulated substation network, split into attack and benign sets; redistributable with citation. — [UNB CIC](https://unb.ca/cic/datasets/modbus-2023.html)
- A 2026 paper notes CIC Modbus 2023 has nine attack types across three scenarios but **no packet-level labels**. — [arXiv 2605.04250](https://arxiv.org/pdf/2605.04250)
- Coimbra "Cyber-security Modbus ICS dataset" (SCADA over Modbus/TCP; PCAPs incl. SYN flood, MITM) — [IEEE DataPort](https://ieee-dataport.org/node/1296); [GitHub ICS_PCAPS](https://github.com/tjcruz-dei/ICS_PCAPS/releases/tag/MODBUSTCP%231)
- 2026 campaign traffic seen on port 502 (Modbus TCP); "None of that traffic depends on a software bug" — [Trend Micro](https://www.trendmicro.com/en_us/research/26/g/plc-exploitation.html)
- No documented PLC/Modbus attack at an Indian factory (15 Dec finding). — see cluster4 notes, [ogma.in](https://ogma.in/blog/ot-ics-cyberattacks-indian-manufacturing-defence-guide)
- Crowding: 39 GitHub repos for "modbus intrusion detection" — [GitHub search](https://github.com/search?type=repositories&q=modbus+intrusion+detection)

### Council scores
| Candidate | Judge | Sponsor | Feasib. | Orig. | Evidence | AI-fit | Total |
|---|---|---|---|---|---|---|---|
| Vayu-Probe (gas sensors) | dropped: needs hardware | | | | | | (38) |
| Modbus-Guard (PLC kit) | dropped: needs hardware | | | | | | (36) |
| **Vayu-Permit**: contractor/ULB permit-to-work app; NAMASTE worker ID check; phone-camera PPE check with a vision model (harness, mask, tripod/winch, mechanised equipment present); recorded worker consent; supervisor sign-off; escalation if a job runs without a permit; ULB dashboard | 6: AI/ML (PPE vision) + Open Innovation; not a MedTech fit | 4: no sponsor evident | 8: web + phone app, public PPE image datasets | 7: 6 "manual scavenging" repos | 9: PIB 332 deaths; audit: >90% no gear, 27/54 no consent | 8: vision, workflow backend, dashboard split cleanly | **42** |
| **Modbus-Sentinel**: IDS on CIC Modbus 2023 + Coimbra PCAPs, live demo against a pymodbus-simulated PLC and replayed pcaps | 7: Cybersecurity × Industry 4.0 × AI/ML for an AI & DS panel | 5 | 8: all public data; label caveat | 5: 39 repos, common student project | 4: no Indian incident; global port-502 campaign | 8 | **37** |
| Setpoint-Witness (software, simulated PLC) | 7 | 5 | 8 | 6 | 3: setpoint-error losses not researched | 8 | **37** |

### Inferences
- Vayu-Permit must not claim gas detection (that needs a sensor). It enforces the procedure that the audit shows was skipped (gear, mechanised equipment, consent), so the evidence fits the software scope better than the sensor build did.
- **Worth ₹599/person?** For a software team the event is fair (no hardware needed), but it is the weaker option that weekend: ₹1,797 outlay for ₹10k/₹7.5k/₹5k, no AI rule, versus free Hacksprint with explicit AI permission. Decision rule stays: register for HackNexus by 20 Jan only if Hacksprint does not shortlist (shortlist 4–5 Jan).
- Note for the coordinator: Hacksprint's own pick Aanai-Mesh (geophone) is also hardware and needs a software replacement in another researcher's notes; HackNexus's case does not improve unless Hacksprint's software pick scores well below 42.

### Gaps
- No kpriet.ac.in page, judging rubric, internet policy or AI rule for HackNexus.
- No Tamil Nadu breakdown of sewer deaths; no Reddit/X evidence gathered. PPE image dataset licences not checked.

## KAIROS 2027 (Sathyabama, Chennai, 22–24 Jan): is Marunthu-Check pure software; software alternate; AWS angle

### Takeaway
**Marunthu-Check is pure software** (CDSCO NSQ PDFs/tables + a pharmacist web/phone app; a phone camera reading the strip's batch number is allowed). The official Tracks page says software-only projects are eligible. Kazhivu-Trace's sensor nodes make it hardware, so **replace the alternate with Kazhivu-Map** (software-only sewage-ingress localiser from citizen reports and a simulated network, 42/60). Marunthu-Check stays the pick at 46.

### Cited Findings
- Single Open Innovation track: teams can "Build pure Software, Physical Hardware, or Hybrid (Hardware + Software) systems"; hardware only needs to run on table power if used; AWS "Strongly encouraged, not mandatory"; themes include agentic AI, cloud-native, HealthTech, civic tech, FinTech and cyber defense; no mention of AI coding assistants. — [kairos2027.in/tracks](https://www.kairos2027.in/tracks)
- AWS users "earn stronger technical implementation consideration"; jury includes visiting AWS Solutions Architects; Checkpoint 1 is an "Architecture & Cloud Feasibility Gate"; Bedrock foundation models permitted; 100 hidden integrity points ("commit authenticity… author signatures"). — [Rules](https://www.kairos2027.in/rules)
- Online round closes 4 Jan 2027 6:00 PM IST with abstract, architecture diagram and working GitHub POC. — [Updates](https://www.kairos2027.in/updates)
- Oct 2026: 324 NSQ samples (37 central, 287 state) — [NewsOnAir](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/); CDSCO table carries batch no., mfg/expiry dates, manufacturer, many "Brand Name: NA" — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994)
- Crowding: 7 GitHub repos for "NSQ drug CDSCO" — [GitHub search](https://github.com/search?type=repositories&q=NSQ+drug+CDSCO)

**Kazhivu-Map evidence (Chennai sewage in drinking water)**
- Arumbakkam: sewer line damaged by storm-water-drain contractors; sewage backflowed into the drinking pipeline; four days of contaminated supply — [DT Next](https://www.dtnext.in/news/chennai/arumbakkam-residents-have-been-reeling-under-a-contaminated-water-supply-for-the-past-four-days-calling-for-immediate-action-from-cmwssb)
- Kodungaiyur (Ezhil Nagar): ~15 days of drainage-contaminated Metro Water; families fully dependent on CMWSSB supply — [DT Next](https://www.dtnext.in/news/chennai/metro-water-contaminated-by-drainage-leak-officials-dont-care-fume-kodungaiyur-residents-843650)
- "SWD works contaminate drinking water pipelines" — [DT Next](https://www.dtnext.in/amp/story/news/chennai/swd-works-contaminate-drinking-water-pipelines) (headline)
- Ashok Nagar residents had sewage in taps for years — [The News Minute](https://www.thenewsminute.com/tamil-nadu/chennai-s-ashok-nagar-residents-had-sewage-water-their-taps-many-years-176508); "Metrowater blames it on science" — [The News Minute](https://www.thenewsminute.com/article/sewage-leaks-water-chennai-residents-cry-foul-metrowater-blames-it-science-100520)
- Puzhal lake: Madras HC (hearing 5 Jan, year unconfirmed) asked CMWSSB to report on alleged sewage mixing; WRD flagged untreated sewage entering Puzhal in Oct 2025 — [DT Next](https://www.dtnext.in/amp/story/news/chennai/drinking-water-contamination-sewage-flows-unchecked-into-puzhal-lake) (search summary)
- Crowding: 0 GitHub repos for "sewage contamination complaint" — [GitHub search](https://github.com/search?type=repositories&q=sewage+contamination+complaint)

### Council scores
| Candidate | Judge | Sponsor | Feasib. | Orig. | Evidence | AI-fit | Total |
|---|---|---|---|---|---|---|---|
| **Marunthu-Check** (keep) | 8 | 8: Bedrock, Textract, DynamoDB, SNS | 8: pure software | 7 | 8 | 7: hidden commit-integrity points | **46** |
| Kazhivu-Trace (sensor nodes) | dropped: needs hardware | | | | | | (40) |
| **Kazhivu-Map**: Tamil/English WhatsApp-or-web reports (photo, smell, colour, street) + civic-works schedule; Bedrock classifies reports; clusters on a ward/street graph; WNTR simulation on an open or synthetic network ranks likely ingress segments; SNS alerts to households downstream | 7: civic tech, every AWS layer used | 8: Bedrock, Location Service, Lambda, SNS for the AWS SA jury | 7: inversion on a synthetic network is the hard part; no real CMWSSB pipe data | 8: 0 matching repos | 5: many reports, but most undated in snippets; no 2026 dataset | 7 | **42** |

### Inferences
- Marunthu-Check needs no change for the software-only rule; the only hardware-adjacent element (barcode/batch scan) uses the phone camera.
- AWS angle for both: Textract (NSQ PDFs) or Bedrock (Tamil report classification), DynamoDB, Lambda, SNS/Pinpoint; draw it on the architecture diagram due 4 Jan, since Checkpoint 1 is a cloud-feasibility gate.
- Kazhivu-Map's honest limit: without CMWSSB pipe-network data it shows a method on a synthetic network plus real complaint clustering; say so in the pitch.
- Using Kavach-APK Responder here (cyber defense is a listed theme) would collide with HACK 2027 and the "no pre-written business logic" rule; not recommended.

### Gaps
- AI coding assistant policy still unanswered (email sistawscc@gmail.com pending). No CMWSSB open pipe-network or complaint dataset found. Dates of several DT Next contamination articles not confirmed.

## HACK 2027 (SIMATS, Chennai, 18–19 Feb): PS release, domains, does Kavach-APK Responder need hardware, and does it take the slot

### Takeaway
Confirmed on 15 Dec: **problem statements release 1 Jan 2027** (none published yet), six all-software domains (Web, App, Cybersecurity, AI/ML, Blockchain, Open Innovation), no hardware domain, teams 3–4, ₹199/person only if shortlisted. **Kavach-APK Responder needs no hardware** (APK static/dynamic analysis on laptops with harmless self-built APKs and an Android emulator; SMS parsing and NCRP/1930 pre-fill are software). With Pragyan (20 Feb final) dropped, HACK 2027 becomes the 18–19 Feb build: upgrade from backup to **enter**, score 45 unchanged.

### Cited Findings
- Domains: Web Development, App Development, Cybersecurity, AI/ML, Blockchain Technology, Open Innovation; PS release 1 Jan 2027; Round 1 PPT 1–20 Jan; shortlist 25 Jan; offline 18–19 Feb at SIMATS; free Round 1, ₹199/person for shortlisted teams; teams 3–4; participants bring laptops, chargers, extension box and college ID; no hardware domain; no AI rule; "Project Development" rules "will be published here once confirmed"; no PS published yet. — [hack2027.in](https://hack2027.in/) (opened 15 Dec 2026)
- Build 18 Feb 10:00 to 19 Feb 10:00 IST; Devfolio registration closes 19 Jan 11:59 PM IST; "Teams will prototype from scratch". — [Devfolio API](https://api.devfolio.co/api/hackathons/hack2027)
- Pragyan final is 20 Feb at NIT Trichy (Unstop window 19–21 Feb); Pragyan's chosen pick Thedal v2 needs ESP32/LoRa/SDR hardware. — [Unstop API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1); `reports/Pragyan and Quasar picks reverified.md`
- Evidence for Kavach-APK Responder (from 15 Dec): Thanjavur ₹12.5 lakh fake RTO app (Feb 2026) — [DT Next](https://www.dtnext.in/news/tamilnadu/thanjavur-farmer-loses-rs-125-lakh-to-rto-challan-scam); Coimbatore ₹1.44 lakh challan APK (Nov 2026) — [The420](https://the420.in/?p=145280); ₹11,158 crore saved in 32.8 lakh complaints to 30 Jun 2026 — [Outlook Money](https://www.outlookmoney.com/retirement/cyber-fraud-rs-11158-crore-saved-across-328-million-complaints-how-to-report-financial-fraud-on-cybercrime-portal); Hyderabad golden-hour recoveries in APK cases — [NewsMeter](https://newsmeter.in/crime/golden-hour-reporting-helps-hyderabad-victims-get-back-623-l-in-apk-scam-cases-759699)

### Council scores
| Candidate | Judge | Sponsor | Feasib. | Orig. | Evidence | AI-fit | Total |
|---|---|---|---|---|---|---|---|
| **Kavach-APK Responder** (keep) | 8: Cybersecurity + App Dev | 6: TryHackMe for winners | 7: software only; cut to MVP | 8 | 8 | 8: no AI ban yet; from-scratch build | **45** |
| APK-Sentry (alternate) | 7 | 6 | 8 | 6 | 8 | 8 | **43** |

### Inferences
- With Pragyan dropped there is no clash on 18–20 Feb (Inceptrix needs 4 with a woman member), so HACK 2027 becomes the entered event. Budget ₹597 after shortlist.
- The team of 3 is exactly the official minimum; any dropout makes it ineligible.
- Re-map the pick to the actual PS text on 1 Jan; if no cyber PS fits, use Open Innovation.

### Gaps
- PS text, AI policy and venue Wi-Fi not yet published; prize conflict (₹20k vs ₹18k) unresolved; shortlist size 60 vs 75.

## Final recommendations

| Event | Software pick | Alternate | Hardware dropped | Still worth it for a software team? |
|---|---|---|---|---|
| DevQuest 2027 | Deposit-Proof (Web3), 41 | Tanker-Rate (AI & Open Innovation), 38 | JalAudit (flow meter) | Free Round 1 yes; loses 22–24 Jan clash to KAIROS |
| HackNexus'27 | Vayu-Permit, 42 | Modbus-Sentinel, 37 | Vayu-Probe, Modbus-Guard | Only as paid fallback if Hacksprint fails |
| KAIROS 2027 | Marunthu-Check, 46 (pure software, confirmed) | Kazhivu-Map, 42 | Kazhivu-Trace | Yes; stays the 22–24 Jan winner |
| HACK 2027 | Kavach-APK Responder, 45 (no hardware) | APK-Sentry, 43 | none | Yes; now the 18–19 Feb build since Pragyan is dropped |
