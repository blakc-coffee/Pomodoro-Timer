# Tamil Nadu hackathons, set A (Jan–Feb 2027): tracks, rules, past winners and candidate problem statements

Researched 14 Dec 2026. **Method caveat:** direct fetches of every official event site failed in this sandbox. These hosts would not resolve: kairos2027.in, hackverse2027.vercel.app, defy27.vercel.app, hackcelerate.org, unstop.com and srmrmp.edu.in. Only github.com could be fetched. Everything else comes from search-engine summaries of those pages, so every event fact below is **unverified against the live page** unless it is marked as fetched. Candidate problem statements are the author's drafts. They are therefore filed under "Inferences", with the evidence for each one cited inline.

Team profile assumed throughout: three people, strong on ML and software, with one hardware builder and ESP32/Raspberry Pi-class kit.

Legend: **[BANK #n]** = from topic-bank-2027.md; **[NEW]** = new in this note.

---

## Q1. Ingenium PRAGYAN'27 hardware hackathon (NIT Trichy): rules, tracks, past editions, candidate PS

### Takeaway
This is a **problem-statement-driven hardware hackathon, not open innovation**. The 2027 problem statements come from named partners: **Constelli Signals (Defence)** and **VyomIC (Space Tech)**, per Unstop. Pragyan's own site instead names the **Indian Navy (defence/maritime) and SAEINDIA**. The partners' statements were due out by 10 Dec 2026, but this research could not retrieve them. Candidates below therefore target the likely domains, **GNSS/PNT resilience and maritime/defence sensing**. They must be re-mapped to the exact statement wording before the 31 Dec abstract.

### Cited Findings
- Unstop listing for PRAGYAN'27: Defence statements come from Constelli Signals and Space-Tech statements from VyomIC, with "problem statements will be released by 10.12.2026". Round 1 is an abstract (PPT, PDF or video) due 31/12/26, 11:59 pm. Shortlisted teams show the prototype at the fest on 17 Jan 2027, and prizes are "worth ₹1,50,000". — [Unstop (via search summary)](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)
- **Conflict:** the official Pragyan Ingenium page cites "The Indian Navy, contributing real-world defence and maritime problem statements" and SAEINDIA, and does not mention Constelli Signals or VyomIC. EdTimes also says the hackathons use Navy-issued problem statements. These may be the 2026 partners still showing on the page. — [pragyan.org/ingenium/about](https://pragyan.org/ingenium/about); [EdTimes](https://edtimes.in/nit-trichys-pragyan-celebrates-its-22nd-edition-with-anachronia-as-central-theme/)
- **Previous edition (PRAGYAN'26):** three tracks (Space Technology, Industrial Automation, Defence) and a ₹1,50,000 pool, with a winner and a first runner-up per track. Statements were posted as downloads and a Google Drive folder. — [Unstop PRAGYAN'26](https://unstop.com/hackathons/ingenium-pragyan26-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1608418)
- **Scale of the previous edition:** one report says Ingenium drew 115 registrations from other colleges, of which 33 teams qualified. Pragyan 2026 ran 19–22 Feb 2026. — [Youth Inc](https://youthincmag.com/pragyan-26-at-nit-tiruchirappalli-a-celebration-of-technology-ideas-and-innovation); [The Federal](https://thefederal.com/category/education/nit-trichy-to-host-22nd-edition-of-pragyan-2026-from-feb-19-22-228768)
- **Naming trap:** "Sangam" is described as Pragyan's flagship hardware hackathon, which is separate from Ingenium. — [Pragyan Ingenium page](https://pragyan.org/ingenium/about)
- **About VyomIC:** a Chennai startup planning India's first private satellite constellation for high-precision positioning, navigation and timing (PNT) "when losing signal isn't an option". It raised US$1.6M pre-seed. No satellite or service was operating at the time of reporting. — [YourStory, Aug 2026](https://yourstory.com/2026/08/vyomic-satellite-constellation); [Raksha Anirveda](https://raksha-anirveda.com/start-up-vyomic-plans-to-build-indias-first-private-global-satellite-constellation-raises-us-1-6-million-in-pre-seed-funding/)
- **GNSS interference evidence (fits both VyomIC and Defence):**
  - The Civil Aviation Minister confirmed GPS spoofing on approaches to Delhi IGI in Nov 2025. Reports also came from Kolkata, Amritsar, Mumbai, Hyderabad, Bengaluru and Chennai. — [News On AIR](https://www.newsonair.gov.in/civil-aviation-minister-informs-rajya-sabha-of-gps-spoofing-near-igi-airport-dgca-issues-sop); [Deccan Herald](https://www.deccanherald.com/india/aviation-ministry-confirms-gps-spoofing-incidents-at-airports-asks-wireless-monitoring-organisation-to-identify-source-3815897)
  - DGCA ordered spoofing reports within 10 minutes. There were 465 GPS interference/spoofing incidents in the border region, mostly Amritsar and Jammu, between Nov 2023 and Feb 2025. — [Tribune](https://www.tribuneindia.com/news/india/report-gps-spoofing-within-10-minutes-of-occurrences-dgca-asks-pilots-air-traffic-controllers-s-of-occurrences); [The420.in](https://the420.in/gps-spoofing-gnss-interference-delhi-major-airports-dgca-aai-alert-2025/)
  - Commentary argues that NavIC's regional authentication features could counter spoofing. This is an opinion piece, not a DGCA mandate. — [CyberPeace](https://cyberpeace.org/resources/blogs/the-gps-spoofing-concern-raised-at-indian-airports---what-it-means-for-aviation-security)
- **Maritime evidence (Navy/maritime fit):** Sri Lanka apprehended 119 Indian fishermen and seized 16 boats in 2025 up to the time of that report. Several outlets cite 425 Tamil fishermen arrested and 58 boats seized since 16 Jun 2024. The CM's July figure of "235 boats" conflicts with this. Individual incidents involved 4–35 fishermen, including 30 from Rameswaram in Oct 2025. — [News On AIR](https://www.newsonair.gov.in/sri-lankan-navy-arrests-30-fishermen-from-rameswaram-for-alleged-trespass-into-international-waters); [The News Minute](https://www.thenewsminute.com/tamil-nadu/sri-lanka-arrests-25-tamil-nadu-fishermen-for-allegedly-crossing-marine-boundary); [Siasat](https://www.siasat.com/sri-lankan-navy-arrests-23-tamil-fishers-for-crossing-imbl-3128849/)

### Inferences

**Constraints that shape the project:**
- It must be **hardware-only**: a physical prototype has to exist by 17 Jan, only about 2.5 weeks after the abstract.
- The abstract **must quote the partner's problem statement**. Open-innovation pitches probably fail at the gate.
- The 33-of-115 qualification rate in 2026 (about 29%) suggests a moderately selective gate.
- Recommendation: build **one core GNSS/PNT sensing rig** that can be pitched to both Space Tech (VyomIC) and Defence (Constelli or Navy), then swap the application layer.

**Candidate PS**

**P1. SpoofSentinel [NEW]: a low-cost GNSS spoofing and jamming detector for vehicles, drones and boats**
- **Pitch:** a ₹5k box that tells you, within seconds, that your GPS position or time is being faked, and falls back to inertial plus NavIC dead-reckoning.
- **Problem / who it hurts:** aircraft on Indian approaches (465 border incidents; Delhi spoofing in Nov 2025, cited above), border drones and vessels, and also fleets and agri-drones near the borders.
- **What 3 people build by 17 Jan:**
  - ESP32 or Raspberry Pi with a multi-constellation receiver that outputs raw measurements: a u-blox M8T/F9P-class module, plus a NavIC-capable module (Quectel L89-class; **verify NavIC support before ordering**). Add an MPU-9250/BNO085 IMU.
  - The software person builds a detector that combines rule checks (C/N0 uniformity across satellites, sudden clock-bias jumps, GPS-vs-NavIC position disagreement, IMU-vs-GNSS velocity residuals) with a small anomaly model (isolation forest or LSTM) trained on recorded logs.
  - The ML person adds an alert UI and an IMU dead-reckoning fallback.
- **Data/tools:** RTKLIB and u-center logs; public spoofing datasets such as TEXBAT (University of Texas; **confirm current availability**); self-recorded clean logs from around Trichy.
- **Track fit:** VyomIC Space Tech (PNT resilience) is primary; Defence is secondary.
- **Demo moment:** replay a recorded spoof trace into the pipeline. The map shows a "teleporting" position while the box goes red and the IMU track keeps the true path.
- **Risks:**
  - **Transmitting spoofed RF is illegal**. Use log replay or a cabled, shielded simulator only, and state this in the abstract.
  - Raw-measurement receivers cost ₹4–15k, so order now.
  - NavIC module availability is uncertain.

**P2. Ellai (Tamil for "border") [NEW]: a beacon that warns fishermen before they cross the IMBL and keeps a tamper-evident track log**
- **Pitch:** a waterproof GNSS beacon that warns in Tamil voice at 5 km, 2 km and 500 m from the India–Sri Lanka maritime line, and logs a signed track that can later prove the boat stayed in Indian waters.
- **Problem / who it hurts:** Rameswaram and Nagapattinam fishermen. There were 425 arrests and 58 boats seized since Jun 2024 (cited above), and boat seizures destroy livelihoods.
- **Build:**
  - ESP32 + NavIC/GPS module + LoRa (SX1276) to a shore relay + buzzer and DFPlayer for Tamil audio + an IP67 box.
  - Geofence against the IMBL polyline. Coordinates are in the 1974/1976 India–Sri Lanka boundary agreements, which are public treaty text; **verify before use**.
  - Track log signed with an ECDSA key on the ESP32. A shore dashboard shows the fleet.
- **Track fit:** Navy/Defence maritime track, if the Navy is still a partner.
- **Demo:** a toy boat on a printed sea map, or a simulated GNSS feed, crosses the line and the beacon speaks a Tamil warning while the shore map flashes.
- **Risks:**
  - **Government transponder or NavIC-messaging schemes for fishermen may already exist.** This was not verified in this session. The differentiator must be the graded early warning plus signed, evidence-grade logs.
  - LoRa range at sea; IMBL coordinate accuracy.

**P3. TimeGuard [NEW]: a spoof-aware GNSS-disciplined time server for substations and telecom towers**
- **Pitch:** critical-infrastructure clocks (grid PMUs, telecom) trust GPS time. TimeGuard detects time spoofing and holds over on a disciplined local oscillator.
- **Problem:** the same GNSS-interference evidence as P1. That grid and telecom equipment in India depends on GPS time is plausible but **unsourced here** (see Gaps).
- **Build:**
  - Raspberry Pi + GNSS module with PPS output + a TCXO/OCXO; chrony/PTP output.
  - A detector for PPS phase jumps and cross-checks against NTP pools and against NavIC.
- **Track fit:** VyomIC (timing is the "T" in PNT).
- **Demo:** inject a time offset into the replayed feed. TimeGuard refuses it and shows holdover drift on a live graph.
- **Risk:** it can look like P1. Pick only one of P1 or P3 for the abstract unless both tracks are entered.

**P4. Acoustic drone tripwire [NEW]: a perimeter of ₹1.5k microphone nodes that detects and bearings small drones**
- **Pitch:** a mesh of ESP32 microphone nodes (INMP441). On-device ML classifies propeller harmonics, and time-difference-of-arrival across nodes gives a bearing.
- **Problem:** small-drone incursions at borders and sensitive sites. **No source was gathered this session**, so cite Punjab-border drone-drop news before submitting.
- **Build:** 3–4 ESP32 + INMP441 nodes; TinyML (Edge Impulse) keyword-style classifier on public drone-audio datasets (e.g. the "DroneAudioDataset" on GitHub; **verify licence**); a Raspberry Pi fusion hub with a map.
- **Track fit:** Defence.
- **Demo:** fly a cheap toy quadcopter in the hall. The nodes light up and the map draws a bearing line.
- **Risks:** hall noise at the fest, so record backgrounds; TDOA sync needs a shared clock (GNSS PPS, which ties back to P1).

**P5. JalAudit [BANK #8]: a sump sensor that catches short-delivered and overpriced water tankers**
- **Pitch:** an ESP32 ultrasonic sensor measures the litres actually delivered and audits the bill against the 12 KL price cap.
- **Fit:** it fits **only if** PRAGYAN'27 has an industrial-automation or open category. The listing shows only Defence and Space. If no such category exists, keep JalAudit for Hackcelerate's Hardware & IoT track (Q4) and DevQuest instead.
- **Risks:** see the topic bank (calibration drift).

**P6. Retrofit current-signature motor monitor [NEW]: predictive maintenance for MSME pump and textile motors**
- **Pitch:** a clip-on CT sensor reads the motor's current spectrum to flag bearing and rotor faults and wasted energy. No vibration-sensor installation is needed.
- **Fit:** use it only if an Industrial Automation track returns, as it did in 2026.
- **Evidence:** none gathered this session.
- **Risks:** generic "predictive maintenance" is crowded. The twist has to be non-invasive current sensing plus ₹-per-month energy loss shown to the MSME owner.

### Gaps
- The actual PRAGYAN'27 problem statements (released "by 10.12.2026") could not be read, because unstop.com and the Drive links were unreachable. **This is the single most important gap.** Download them before writing the abstract.
- Team size, fee and judging criteria for Ingenium were not found.
- Past Ingenium winners and their projects (2024–2026) were not found.
- Whether the Navy or SAEINDIA remain partners in 2027 is unclear.
- Existing fishermen-transponder schemes (ISRO/NSIL, TN Fisheries) were not checked.
- Dependence of Indian grid and telecom on GPS timing was not sourced.
- Drone-incursion statistics were not gathered.

---

## Q2. KAIROS 2027 (AWS Student Builder Group, Sathyabama, Chennai): rules, tracks, judging, candidate PS

### Takeaway
Sources disagree on whether KAIROS has **five themed tracks or a single Open Innovation track**. The official /tracks page, as summarised, describes one Open Innovation track (software and hardware). **AWS use is optional but "adds technical depth"**, and judging is an unusual **200-point, Z-score-normalised scheme** that includes a confidential fairness review. Teams are 3–5 (Unstop says 3–6), so a trio is eligible. Admission language mentions a **"working POC, architecture & defense"**, so Round 0 may expect more than an idea deck.

### Cited Findings
- **Event basics:** 48 h, from 11:30 am IST Fri 22 Jan to 11:30 am Sun 24 Jan 2027. Venue: Indoor Auditorium/Stadium, Sathyabama Institute, Chennai 600119. — [GitHub aws-sbg-sist/Kairos-2027 (fetched)](https://github.com/aws-sbg-sist/Kairos-2027); [kairos2027.in (via search)](https://www.kairos2027.in/)
- **Team size:** "3–5 builders per team" (GitHub, fetched; also Internshala). Unstop says 3–6. — [GitHub](https://github.com/aws-sbg-sist/Kairos-2027); [Internshala](https://internshala.com/competitions/kairos-2027-hackathon/)
- **Finalists:** "75 Elite Teams" (tagline), but the executive summary in the same repo says "100 teams". The repo also gives "300–500" on-campus finalists. — [GitHub (fetched)](https://github.com/aws-sbg-sist/Kairos-2027)
- **Tracks: three conflicting versions**
  - **Internshala:** five tracks — Agentic AI & Generative AI; Cloud-Native Computing; Edge IoT & Clean Energy; FinTech & Cryptography; Open Innovation. — [Internshala](https://internshala.com/competitions/kairos-2027-hackathon/)
  - **GitHub org repo (fetched):** five tracks — Agentic AI & Autonomous Systems; Cloud-Native Distributed Systems; Web3, Cryptography & Decentralized Security; FinTech & Digital Trust; Open Enterprise Applications & Sustainable Smart Cities. — [GitHub](https://github.com/aws-sbg-sist/Kairos-2027)
  - **Another GitHub repo:** five "Enterprise Grand Innovation Tracks" — GenAI/Bedrock, Serverless, IoT/Smart Cities, FinTech/Trust, Open Innovation. — [GitHub MasterZ1311/Kairos](https://github.com/MasterZ1311/Kairos)
  - **Official /tracks page and EventNews:** a **single "Open Innovation (Software & Hardware)" track**. In-bounds areas named: "AI agents, distributed cloud systems, embedded hardware, robotics, cybersecurity, FinTech, healthcare, climate, or civic tools". — [kairos2027.in/tracks (via search)](https://www.kairos2027.in/tracks); [EventNews](https://eventnews.in/events/kairos-2027)
- **AWS rule:** AWS integration is optional. Using Bedrock, Lambda, ECS, DynamoDB, S3 or IoT Core "adds technical depth", and non-AWS stacks are "fully welcome". — [kairos2027.in/tracks (via search)](https://www.kairos2027.in/tracks)
- **Judging, rules page version:** a 200-point evaluation. 100 points come from **six published demonstration criteria**, whose names and weights did not appear in the snippets, and 100 from a **confidential anti-collusion and fairness review**. Scores are normalised with Gaussian Z-scores across panels. — [kairos2027.in/rules (via search)](https://www.kairos2027.in/rules)
- **Judging, other versions:** the GitHub org repo says "200-Point Mathematical Evaluation Scale… Z-Score Normalized across checkpoints and confidential technical rubric", with "Merit Admission" based on "working POC, architecture & defense". Another README gives a 100-point rubric over architecture, originality, prototype & UX, and pitch defence. — [GitHub org (fetched)](https://github.com/aws-sbg-sist/Kairos-2027); [search summary](https://github.com/MasterZ1311/Kairos)
- **IP:** a "Rules & 100% IP Charter". No sponsor gets equity, licence or IP rights over code built at the event. — [kairos2027.in/rules (via search)](https://www.kairos2027.in/rules)
- **Prize and sponsors:**
  - Official site: ₹1L pool. The GitHub repo marks ₹1,75,000 as a "proposed" draft, and its public notice says "Prize details will be announced soon". Unstop says TBA.
  - All sponsor tiers (Title ₹2L, Co ₹1L, Gold ₹50k, Track ₹25k) are "Proposed / Subject to Written Agreement".
  - Round 0 deadline: 28 Dec 2026 (Unstop).
  - Sources: [GitHub (fetched)](https://github.com/aws-sbg-sist/Kairos-2027); [Unstop college-fest page](https://unstop.com/college-fests/kairos-2027-sathyabama-institute-of-science-and-technology-chennai-tamil-nadu-568378)
- **Evidence for a new candidate (CDSCO drug-quality alerts):**
  - CDSCO publishes monthly "Not of Standard Quality" (NSQ) and spurious drug alerts as PDFs. Counts: 131 NSQ in Mar 2025 (with a spurious Telma 40 batch); 94 NSQ + 3 spurious in Aug; 112 in Sep; 211 in Oct; 205 in Nov; 167 in Dec 2025.
  - June 2025 figures conflict between outlets: 55 vs 185 NSQ.
  - Sources: [CDSCO Latest Alerts](https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts); [Business Standard](https://business-standard.com/industry/news/cdsco-flags-spurious-batch-of-telma-131-other-drugs-fail-quality-tests-125041800919_1.html); [Outlook](https://www.outlookindia.com/healthcare-spotlight/112-drug-samples-declared-not-of-standard-quality-in-september-cdsco); [IBTimes Nov](https://www.ibtimes.co.in/cdsco-labs-flag-205-drug-samples-not-standard-quality-november-894458); [Deccan Herald Dec](https://www.deccanherald.com/india/167-drug-samples-flagged-as-not-of-standard-quality-in-december-2025-health-ministry-3870598); [Medical Dialogues (June: 55)](https://medicaldialogues.in/amp/news/industry/pharma/cdsco/cdsco-flags-55-substandard-4-spurious-drugs-in-june-batch-alert-full-list-inside-152088)

### Inferences

**Strategy:**
- Treat KAIROS as **open innovation with an AWS depth bonus**. Whichever track list is real, an agentic, cloud-native build on Bedrock AgentCore/Lambda/DynamoDB scores on "architecture" and "technical depth".
- The **"defense"** wording, together with a pitch-defence criterion, suggests a technical Q&A grilling. Be ready to justify each AWS component.
- The confidential fairness review means you cannot game the rubric. Polish and originality matter.
- 48 h allows a heavier build than the 24h events.
- No past KAIROS edition was found, so this is probably the first.

**Candidate PS**

**K1. Kavach [BANK #1]: an on-device guardian against "digital arrest" scams, with a cloud threat-intel backend**
- **Pitch:** an Android guardian detects the digital-arrest pattern, then shows a red screen, speaks a warning in the victim's language and alerts family.
- **Evidence:** about ₹3,000 cr lost; NITI Aayog brief ([NITI PDF](https://www.niti.gov.in/sites/default/files/2025-04/Digital_Arrest_The_Modern_Day_Cyber_Scam.pdf)); Kerala couple lost ₹2.4 cr ([Digit.in](https://www.digit.in/news/general/elderly-couple-loses-rs-2-4-cr-in-digital-arrest-scam-heres-what-happened-and-how-to-stay-safe.html)).
- **48h build:**
  - A: Android app (notification listener + accessibility on-screen text + call metadata).
  - B: Bedrock agent (AgentCore) that scores the scam script and calls a "notify family" tool.
  - C: Lambda/DynamoDB shared scam-number intel, plus Amazon Polly/Bhashini Tamil TTS.
- **Track:** Agentic AI / FinTech & Digital Trust / Cybersecurity.
- **Demo:** a teammate plays "CBI officer" on a video call. Grandma's phone goes red and speaks in Tamil, and the family WhatsApp gets an alert.
- **Risks:** Android blocks call audio, so use metadata, notifications and on-screen text. Bhashini key approval takes time; use Polly as the fallback.

**K2. Vellam Watch [BANK #6]: Tamil voice flood reports that reroute ambulances on a live Chennai flood layer**
- **Pitch:** Tamil voice notes about flooding are turned into text, geocoded, drawn on a flood layer, and used to reroute ambulances.
- **Evidence:** HF dataset of 168 Chennai flood reports ([HF](https://huggingface.co/datasets/CashlessConsumer/chennai-flood-history)); OSM inundated-roads map ([OSM India](https://www.openstreetmap.in/flood-map/chennai.html)).
- **Build:** WhatsApp/Telegram voice note → Bhashini or Amazon Transcribe (**check Tamil support**) → place-name NER + geocoding → Amazon Location Service routing that avoids flooded segments. Optional ESP32 ultrasonic water gauge over AWS IoT Core.
- **Track:** Edge IoT / Smart Cities / Open Innovation. It is local to Chennai judges.
- **Demo:** speak "Velachery 100 feet road, knee-deep water" in Tamil. The map turns red and the ambulance route bends around it.
- **Risk:** speech-to-text errors on Tamil place names, so keep a pin-drop fallback.

**K3. Marunthu-Check [NEW]: an agent that catches recalled and spurious medicine batches at the pharmacy counter and in the home medicine box**
- **Pitch:** photograph a medicine strip. OCR reads the brand, batch and manufacturer, and an agent cross-checks it against every CDSCO monthly NSQ/spurious alert PDF. Matches trigger a Tamil voice warning, a "return to chemist" letter, and a pharmacist-wide alert.
- **Problem / who it hurts:** patients and small pharmacies. CDSCO flags about 100–210 NSQ batches a month (cited above), but the alerts are PDFs that nobody checks at the point of sale.
- **Build:**
  - A: scraper + Textract/LLM parser that turns the CDSCO alert PDFs into a DynamoDB batch table.
  - B: mobile camera → Textract or on-device OCR → fuzzy batch match.
  - C: Bedrock agent that drafts the complaint or return note and pushes SNS alerts to subscribed pharmacies.
- **Data:** [CDSCO Latest Alerts](https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts) monthly state and central NSQ PDFs.
- **Track:** Agentic AI / Open Innovation (healthcare, civic).
- **Demo:** scan a real Telma 40 strip whose printed batch is edited to match the spurious batch in the Mar 2025 alert. The app turns red and cites the CDSCO alert line.
- **Risks:**
  - PDF tables vary month to month, so pre-parse 12 months before the event.
  - Batch-number OCR on foil is hard; keep manual entry as a fallback.
  - Do not claim the drug is fake: say it is "listed in a CDSCO alert".

**K4. Agent ATC [BANK #10]: air-traffic control for parallel coding agents, run on Bedrock AgentCore**
- **Pitch:** an MCP server leases files or symbols to parallel coding agents, predicts semantic conflicts, records provenance and enforces token budgets.
- **Track:** Cloud-Native Distributed Systems / Agentic AI. AWS-run groups value it more than typical Indian college panels.
- **Demo:** three agents edit one repo at once. ATC blocks a colliding edit and shows the provenance graph.
- **Risk:** reads as abstract to a general panel, so lead with "₹ wasted per collision".

**K5. Paisa-Wapas [BANK #4]: an agent that enforces RBI's ₹100/day compensation for failed UPI debits**
- **Pitch:** the agent spots failed UPI debits in SMS, runs the RBI T+1 clock and files bank then RBI CMS complaints.
- **Evidence:** RBI turnaround-time rules; forum threads ([Careers360](https://www.careers360.com/question-i-made-the-payment-through-upi-money-got-debited-frm-accountbut-goaps-did-not-reflect-anythingsoi-initiated-fresh-payment-and-it-was-successfulwhen-will-the-extra-amount-be-refunded-the-successful-payment-was-on-sept-27th-but-till-now-the-money-is-not-refunded); [Digit Kerala](https://digitkerala.com/upi-failed-transaction-refund-rbi-rules/)).
- **Build:** SMS parser → Step Functions timer per RRN → Bedrock-drafted complaints. Bundle an AutoPay/e-mandate auditor.
- **Track:** FinTech & Digital Trust.
- **Risk:** thin scope alone.

**K6. Ghost-Fix Auditor [BANK #5]: verify that "resolved" Chennai civic complaints were actually fixed**
- **Pitch:** re-photograph a resolved complaint from the same geotag and bearing. Rekognition/CV compares before and after, flags fake closures and drafts an appeal.
- **Track:** Sustainable Smart Cities / Open Innovation.
- **Risk:** viewpoint drift. Collect 20–30 geotagged Chennai photos in advance.

**Pick:**
- **K1 or K3** for a 48h AWS-depth build.
- **K2** if the hardware member wants a role.

### Gaps
- The names and weights of the six published judging criteria were not visible.
- The authoritative track list is unknown (one vs five tracks; two different five-track lists).
- Whether Round 0 requires a working POC or only an idea deck is unclear.
- Fee: unknown.
- Whether AWS credits or Bedrock access are provided: unknown.
- No past editions or winners were found.
- Amazon Transcribe Tamil support was not verified this session.

---

## Q3. Hackverse'27 (CSE Dept, SRM IST Ramapuram, Chennai, 31 Jan–1 Feb 2027): rules, tracks, candidate PS

### Takeaway
Hackverse'27 advertises **seven tracks**, but only **T01 AI & Generative Apps** and **T02 Web3 & Blockchain** could be confirmed. A Devfolio page for "Texus 2027", probably the same or a sibling event from the same department, lists **Healthcare & Biomedical Innovation, Cybersecurity & Digital Trust, Sustainability & Environmental Solutions, and Smart Cities & IoT**. **No judging criteria, sponsors or past winners were found.** The event is free, 24 h, teams of 2–4, ₹1L+, with registration closing 25 Jan.

### Cited Findings
- **Basics:** 24-hour hackathon, CSE Dept, SRM IST Ramapuram, 31 Jan–1 Feb 2027. Teams of 2–4, entry free, prize pool ₹1L+, "All 7 tracks". — [hackverse2027.vercel.app (via search)](https://hackverse2027.vercel.app/)
- **Confirmed tracks:** "T01 • TRACK AI & Generative Apps" (LLM, vision-model and agent products) and "T02 • TRACK Web3 & Blockchain" (dApps, smart contracts). The other five track names were not shown in snippets. — [hackverse2027.vercel.app (via search)](https://hackverse2027.vercel.app/)
- **Possible sibling page:** the texus27.devfolio.co page is titled "Hackverse'27" and lists Healthcare & Biomedical Innovation, Cybersecurity & Digital Trust, Sustainability & Environmental Solutions, and Smart Cities & IoT. One summary notes that its domain count (8) differs from the site's track count. — [Texus 2027 Devfolio](https://texus27.devfolio.co/overview)
- **Registration closes:** 25 Jan 2027 (earlier note); Texus is listed elsewhere as 15 Jan, and Techsnap gives 13 Feb as the date. — [earlier offline-events notes citing hackverse2027.vercel.app and Devfolio](https://texus27.devfolio.co/overview)
- **Past "Hack Verse" at SRM Ramapuram:** a Dec 2025 event of that name was a Scars Club cyber-security coding competition (21 teams, quiz + 3 problems). It was **not a tracked 24h hackathon** and is probably unrelated. — [fsh.srmrmp.edu.in](https://fsh.srmrmp.edu.in/2025/12/16/hack-verse-2025/)
- **Evidence for a new candidate (TN land-document fraud):**
  - Chennai police arrested five people for impersonating an 88-year-old woman to grab a ₹4 cr+ Thiruvallur plot with a fake sale deed.
  - Avadi police arrested a woman for a ₹1.4 cr forged land deal.
  - CB-CID arrested four in a ₹100 cr Palani mutt land fraud.
  - Dindigul: an alleged ₹60 cr municipal land transfer on forged documents.
  - The ED searched 15 locations in Chennai and nearby districts in Nov 2025 over forged deeds.
  - TN amended the law so district registrars can cancel fake registrations. The amendment was challenged in the Madras HC.
  - **Dates on several of these are unclear in the snippets.**
  - Sources: [DT Next (5 held)](https://www.dtnext.in/amp/story/news/chennai/gender-neutral-name-of-land-owner-helps-police-uncover-land-grabbers-fraud-5-held-750069); [DT Next (Avadi)](https://www.dtnext.in/amp/story/news/chennai/land-fraud-avadi-cops-arrest-woman-825718); [DT Next (Palani)](https://www.dtnext.in/amp/story/news/tamilnadu/cb-cid-arrests-four-in-rs-100-cr-palani-mutt-land-fraud-2); [The420.in](https://the420.in/?p=110433); [DT Next (HC)](https://www.dtnext.in/amp/story/news/tamilnadu/fake-land-docus-hc-moved-against-conferring-powers-to-registrars); [Construction World](https://constructionworld.in/latest-construction-news/real-estate-news/new-system-allows-to-scan-forged-property-registrations-in-tn/30151)

### Inferences
- **Track status:** treat this as a **broad multi-track event (AI, Web3, Health, Cyber, Sustainability, Smart City and probably Open)**. Its track list is not fully confirmed, so candidates deliberately **overlap with other events**.
- **Same-campus logistics:** it runs **two days after Hackcelerate '27 on the same campus** (Q4). A trio could attend both. Use **different topics** at the two events, because the same faculty may judge both.

**Candidate PS**

**H1. Patta-Watch [NEW]: a "someone is selling your land" alarm for TN property owners, especially elderly and NRI owners**
- **Pitch:** an agent periodically checks the public encumbrance-certificate (EC) record for your survey number. When a new transaction appears, it alerts you in Tamil within hours, before the 30-day objection window lapses, and drafts the complaint to the District Registrar under the new cancellation power.
- **Problem / who it hurts:** elderly owners impersonated in fake sale deeds (the 88-year-old in Thiruvallur, cited above), absentee and NRI owners, and temple or mutt land.
- **Build:**
  - A: EC fetch/scrape from TNREGINET (**the public EC search exists, but scraping terms and CAPTCHA are unverified**, so pre-download sample ECs as PDFs).
  - B: EC PDF parser with Tamil OCR (Tesseract tam, or Bhashini OCR if available) and diff engine.
  - C: alerting (SMS/WhatsApp), Tamil TTS, complaint drafting. Optional on-chain anchor of each EC snapshot hash for the Web3 track.
- **Track:** Cybersecurity & Digital Trust, or AI & Generative Apps; Web3 with the anchor.
- **Demo:** upload two EC snapshots a week apart. The diff highlights a new "sale deed" by an unknown party, and the phone rings with a Tamil alert and a ready-to-file complaint.
- **Risks:**
  - Portal CAPTCHA or blocking (fallback: user-uploaded EC).
  - Legal wording: say "unexpected transaction", not "fraud".

**H2. Ghost-Fix Auditor [BANK #5]: verify that "resolved" civic complaints were actually fixed**
- **Pitch:** re-photograph a resolved complaint from the same geotag and bearing; CV compares before and after, flags fake closures and drafts an appeal.
- **Evidence:** [Deccan Herald BBMP potholes](https://www.deccanherald.com/india/karnataka/bengaluru/commuters-exasperated-by-bbmps-apathy-over-potholes-3686539). For a Chennai audience, re-frame on Greater Chennai Corporation complaints.
- **Track:** Smart Cities & IoT / AI.
- **Demo:** before/after photo pairs. One closure is flagged "not fixed" with a confidence heatmap.

**H3. Kavach [BANK #1]: on-device guardian against "digital arrest" scams**
- **Pitch:** the Android guardian detects the scam pattern, shows a red screen, speaks a warning in the victim's language and alerts family.
- **Track:** Cybersecurity & Digital Trust.
- **Note:** if K1 is used at KAIROS, bring the improved version here. KAIROS (22–24 Jan) and Hackverse (31 Jan) are different windows.

**H4. Marunthu-Check [NEW, shared with K3]: CDSCO-alert batch checker**
- **Pitch:** OCR a medicine strip's batch and flag it if it appears in a CDSCO NSQ/spurious alert.
- **Track:** Healthcare & Biomedical. A 24h scope is fine if the PDFs are pre-parsed.

**H5. Vellam Watch [BANK #6]: Tamil voice flood reports that reroute ambulances**
- **Pitch:** Tamil voice notes about flooding are turned into a live flood layer that ambulance and two-wheeler routing avoids.
- **Track:** Sustainability & Environmental / Smart Cities.
- **Note:** Chennai judges will recognise it immediately.

**H6. Deposit Shield [BANK #2]: tamper-evident tenancy evidence plus escalation**
- **Pitch:** hash-stamped move-in/move-out photos plus a clause scanner and a one-click legal notice. Anchor the evidence hashes on Polygon/Base testnet.
- **Evidence:** [Deccan Herald deposit scam](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-security-deposit-scam-landlord-vanishes-without-returning-deposit-to-tenant-3775530). Chennai-specific deposit evidence was not gathered.
- **Track:** Web3 & Blockchain (T02).

### Gaps
- Five of the seven track names are unconfirmed.
- Judging criteria, sponsors and finalist count: not found.
- Whether Texus 2027 and Hackverse'27 are the same event is unresolved.
- Whether there is an idea-screening round or open entry was not found.
- No past-edition winners exist under this format.
- TNREGINET EC access terms were not verified.

---

## Q4. Hackcelerate '27 (SRM IST Ramapuram, Chennai, 29–30 Jan 2027): rules, tracks, past winners, candidate PS

### Takeaway
Hackcelerate is a **24h national hackathon** run by SRM Ramapuram's CSE (Big Data Analytics & Cloud Computing) department. Its **2027 tracks are Web3, Healthcare, Hardware & IoT, Environment & Sustainability, Fintech, and Open Innovation**. The 2026 edition had a ₹1L pool (₹50k/30k/20k) won by **AuroraWave (SRMIST Kattankulathur)**, **OverClocked** and **NEXARA**, but **their projects were not found**. Registration on Devfolio had not opened as of these searches.

### Cited Findings
- **2027 edition:** 29–30 Jan 2027; six tracks (Web3, Healthcare, Hardware & IoT, Environment & Sustainability, Fintech, Open Innovation); prize pool >₹1L; teams of 2–4. Registration "will open soon" on Devfolio. — [hackcelerate.org (via search)](https://www.hackcelerate.org/); [EventNews](https://eventnews.in/upcoming-hackathons-in-india-2026/)
- **2026 edition:**
  - National-level 24-hour innovation hackathon by the Dept of CSE (Big Data Analytics & Cloud Computing), 10:00 am Day 1 to 10:00 am Day 2. The inauguration was 30 Jan 2026, and it covered "six diverse tracks".
  - Winners: 1st Team AuroraWave (SRMIST Kattankulathur), ₹50,000; 2nd OverClocked (PSNACET, KCET, VCET), ₹30,000; 3rd Team NEXARA (Sri Manakula Vinayagar Engineering College), ₹20,000. Total ₹1,00,000.
  - Sources: [SRM Ramapuram event report (via search)](https://srmrmp.edu.in/hackcelerate-26-national-level-24-hour-innovation-hackathon/); [DSC SRM Ramapuram LinkedIn](https://www.linkedin.com/in/dsc-srm-ramapuram/)
- **Winning projects:** no description of AuroraWave's, OverClocked's or NEXARA's projects was found in search. A YouTube recap exists. — [YouTube Hackcelerate '26](https://www.youtube.com/watch?v=3iWcyHQEU0Y)
- **Calendar clash:** it collides with the HackZ'26 finale (29–30 Jan, CEG) and runs two days before Hackverse'27 on the same campus. — [earlier notes / hackz.cseaceg.org.in](https://hackz.cseaceg.org.in/)

### Inferences
- **Who judges:** the host is a **Big Data & Cloud Computing** department. Expect judges to reward a visible data pipeline and cloud deployment, not just a UI.
- **Hardware reuse:** the **Hardware & IoT track lets the team reuse a hardware prototype** built for Pragyan (17 Jan). This is the strongest synergy in this set.
- **Who won before:** past winners came from mid-tier TN colleges as well as SRM KTR, so an outside trio is competitive.

**Candidate PS**

**C1. JalAudit [BANK #8]: a sump sensor that catches short-delivered and overpriced tankers**
- **Pitch:** measures the litres each tanker actually delivered and audits the bill against the price cap.
- **Evidence:** tanker prices up to ₹2,850 ([Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-scarcity-worsens-tanker-prices-surge-up-to-rs-2850-2913143)). Re-frame for Chennai's private tanker market; Chennai-specific evidence was not gathered this session.
- **Track:** Hardware & IoT (also Environment).
- **Build:** ESP32 + JSN-SR04T ultrasonic sensor + flow sensor → MQTT → dashboard and bill audit. A pooled-booking stretch goal is optional.
- **Demo:** pour 10 L into a bucket "sump". The dashboard says "Delivered 9.2 L vs billed 10 L, short 8%".

**C2. Ellai IMBL beacon [NEW, shared with P2]**
- **Pitch:** a GNSS beacon warns fishermen in Tamil before they cross the India–Sri Lanka maritime line and logs a signed track.
- **Track:** Hardware & IoT. This is the reuse path if Pragyan does not shortlist it.

**C3. Marunthu-Check [NEW, shared with K3/H4]: CDSCO-alert batch checker**
- **Pitch:** OCR a medicine strip's batch and flag it if it appears in a CDSCO NSQ/spurious alert.
- **Track:** Healthcare.
- **Data angle:** for a Big Data department, add a dashboard of 12–24 months of NSQ alerts by manufacturer, state and drug class. That shows the data-pipeline depth these judges reward.

**C4. Paisa-Wapas [BANK #4] + AutoPay auditor**
- **Pitch:** detect failed UPI debits from SMS, enforce RBI's ₹100/day compensation and file complaints, bundled with an AutoPay/e-mandate auditor.
- **Track:** Fintech.

**C5. Vellam Watch [BANK #6]: Tamil voice flood reports that reroute ambulances**
- **Pitch:** Tamil voice notes about flooding become a live flood layer that ambulance and two-wheeler routing avoids.
- **Track:** Environment & Sustainability, or Hardware & IoT with the gauge.

**C6. Mismatch Pre-flight [BANK #3]: catch EPF and ITR rejections before you file**
- **Pitch:** a local-first checker catches name, DOB and IFSC mismatches across the EPF passbook, AIS and Form 16, then drafts the grievance.
- **Evidence:** [Finright](https://finright.in/blogs/most-common-reasons-for-epf-claim-rejections-and-tips-to-avoid-them); [Business Standard](https://www.business-standard.com/finance/personal-finance/itr-refund-stuck-experts-warn-december-31-delays-could-block-revisions-125122200655_1.html).
- **Track:** Fintech.

**Pick:** **C1 or C2** in Hardware & IoT, reusing the Pragyan kit, keeping a software topic in reserve.

### Gaps
- Judging criteria and weights: not found.
- Whether there is an idea-screening round, and the finalist count: not found.
- Devfolio registration deadline: not known.
- Sponsors: not found.
- The projects of the 2026 winners are unknown, and the 2026 track names were not found (only "six diverse tracks").
- Chennai-specific tanker-price evidence was not gathered.

---

## Q5. DeFy'27 (The DAO Community + BIC, VIT Chennai, 9–10 Jan 2027): rules, tracks, judging, past winners, candidate PS

### Takeaway
DeFy'27 is a **Web3-only** hackathon with **three tracks: DeFi, Public Goods and Open Innovation**. Teams pick one track and **define their own problem**; there is no fixed PS list. Round 1 is an online idea submission judged on **innovation, technical depth, feasibility, impact and scalability**, plus "effective use of Web3/blockchain". **10 teams per track (30 total)** go to a 24h final, and the top 6 pitch.

**Important update:** Unstop now shows the Round 1 deadline **extended to 24 Dec 2026, 11:59 pm IST**, though other listings still show 14/15 Dec. Past editions show sponsor bounties (ThinkRoot Ventures, Inco) and a "where Web3 meets Business" framing, so an investor-style pitch matters.

### Cited Findings
- **Tracks and judging:**
  - Organised by The DAO Community and BIC at VIT Chennai. Tracks: DeFi, Public Goods, Open Innovation. Teams choose one track and identify their own problem.
  - Round 1 judging: innovation, technical depth, feasibility, impact, scalability.
  - Judges shortlist 10 teams per track (30). Devpost says the top 30 attend the 9–10 Jan 2027 offline hackathon at VIT Chennai, and the top 6 present to a panel.
  - Devpost also lists "Technical Complexity" (technical depth, implementation approach, effective use of Web3 and blockchain).
  - **No weights were found.**
  - Sources: [defy27.vercel.app / defy.daocommunity.in (via search)](https://defy.daocommunity.in/); [Devpost](https://defy-27.devpost.com/)
- **Deadline conflict:** 24 Dec 2026 (extended) on Unstop vs 14 Dec on other listings. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [Jamao](https://jamao.in/e/defy-27)
- **Prize conflict:** ₹1,00,000 vs ₹2,24,000 vs "₹20,00,000" on Unstop (the last probably includes non-cash perks). The organisers' page describes cash prizes for winners and runners-up in each of the three tracks, plus infrastructure credits. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [Devpost](https://defy-27.devpost.com/); [nx-913](https://www.nx-913.com/external-hackathons/defy-27-1806122)
- **DeFy'24:** 22–24 Jan 2024, organised by the DAO Community VITCC and BIC VIT Chennai, with "700+ submissions and 33+ community partnerships". Its X handle is branded "DeFy - Where Web3 meets Business". — [X @defy_2026](https://x.com/defy_2026/status/1753470140031930649)
- **DeFy'26:**
  - Offline final 12–13 Jan 2026 at VIT Chennai (24 h). Top teams presented prototypes and "investor-ready pitch decks".
  - Listed prize pool **$3,250**, with sponsor prizes from **ThinkRoot Ventures and Inco**.
  - Team Inevitabl3 (product: **Verichain**) self-reports being among the top teams in the **Public Goods track**, 1st in the **Thinkroot Special Category Prize**, and a bounty winner. This comes from a LinkedIn post, not an official list.
  - Sources: [DeFy'26 Devfolio](https://defy-26.devfolio.co/); [defy26.vercel.app](https://defy26.vercel.app/); [LinkedIn (via search)](https://www.linkedin.com/in/ammog-warrier-2b846b318/)
- **Team size and fee:** still not found. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)
- **Evidence for DeFy candidates:**
  - TN land-document fraud (see Q3 citations).
  - Fishermen arrests (see Q1).
  - CDSCO NSQ alerts (see Q2).
  - Gig-worker deductions above 31% — [TGPWU report](https://tgpwu.org/wp-content/uploads/2024/03/Report-Final-Print-1.pdf)
  - Deposit disputes — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-security-deposit-scam-landlord-vanishes-without-returning-deposit-to-tenant-3775530); [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/landlord-threatened-me-bengaluru-tenant-deposit-dispute-post-goes-viral-internet-reacts-articleshow-mbkkhqa)

### Inferences
- **Rules that constrain the project:**
  - It must be Web3-native. Judges will ask "why blockchain?", so each candidate below states that answer.
  - Self-defined problems mean the idea doc is the whole gate.
  - Public Goods is where a past team ("Verichain", a verification product) did well.
  - The Inco sponsorship in 2026 suggests the organisers' network values **privacy/confidential computation**, which makes a zk/privacy angle a plus.
  - Keep tokens out of the core loop: no speculative token, deploy on testnets (Polygon Amoy, Base Sepolia, or a sponsor chain). That India's crypto tax regime discourages token-centric pitches is the author's view, not re-sourced here.
- **Timing:**
  - If the 24 Dec extension is real, there are **10 days to submit**.
  - The final is **9–10 Jan, before the Pragyan prototype date (17 Jan)**. Watch the hardware member's load.

**Candidate PS**

**D1. Deposit Shield + Escrow Vault [BANK #2, DeFi/Public Goods]**
- **Pitch:** move-in/move-out photo hashes are anchored on-chain. The deposit (as a test stablecoin, or as an on-chain mirror of a bank FD lien) sits in an escrow contract. Release follows a joint-signature or arbiter rule, with deductions itemised against the evidence.
- **Why blockchain:** neither landlord nor tenant controls the timestamp or the escrow.
- **Build:**
  - A: Solidity escrow + EAS-style attestations.
  - B: mobile capture + perceptual-hash damage diff (CV).
  - C: clause scanner + legal-notice generator.
- **Track:** DeFi, or Public Goods.
- **Demo:** the move-out photo shows a wall stain. The model attributes it to a pre-existing move-in photo, and the contract releases 100% to the tenant.
- **Risk:** real rupee escrow on-chain is not legal-tender practice. Frame the on-chain escrow as a commitment record plus an optional stablecoin pilot.

**D2. Patta-Chain [NEW, Public Goods]: a public registry of hashed encumbrance-certificate snapshots, with owner-alert subscriptions**
- **Pitch:** anyone can anchor a dated hash of the EC for a survey number. Owners subscribe, and a new registration not present in the prior attested snapshot fires an alert plus a pre-filled District Registrar cancellation request.
- **Why blockchain:** sub-registrar insiders have replaced parent documents ([DT Next, Arappor complaint](https://www.dtnext.in/amp/story/news/tamilnadu/arappor-files-complaint-against-grabbing-of-govt-land-worth-rs-250-cr-749850)), so neither the office nor the owner should control the historical record.
- **Build:** EC parser (from H1) + attestation contract + subscriber notifications (Push Protocol or plain SMS).
- **Demo:** a forged parent document is swapped into a mock "registry". The chain shows that the hash differs from the snapshot attested in 2024.
- **Risks:** data access (see H1); TN government land records are not on-chain, so position this as a citizen-side witness layer.

**D3. zk-Ellai [NEW, Open Innovation, privacy]: fishermen prove "my boat stayed in Indian waters" without revealing their fishing grounds**
- **Pitch:**
  - The beacon (P2) signs GNSS fixes.
  - A zk circuit (Noir or Circom) proves every fix lies on the Indian side of the IMBL polygon.
  - Only the proof goes on-chain, usable as evidence for the fisherman, the boat owner and diplomatic or legal aid. Secret fishing spots stay private.
- **Evidence:** 425 arrests and 58 boats seized since Jun 2024 (Q1 citations).
- **Why blockchain:** a tamper-evident public timestamp of a privacy-preserving proof.
- **Build:**
  - A: Noir point-in-polygon circuit over about 50 fixes.
  - B: verifier contract on a testnet.
  - C: simulated beacon feed (hardware optional at DeFy).
- **Demo:** two simulated tracks. One proof verifies green; the other fails at the fix that crossed the line, and the map stays blurred.
- **Risks:**
  - zk circuit time. Pre-build the polygon check, and simplify to a convex segment of the IMBL.
  - Admissibility of the proof is speculative. Pitch it as evidence support, not legal proof.

**D4. Marunthu-Chain [NEW, Public Goods]: an open, queryable on-chain mirror of CDSCO NSQ/spurious batch alerts, plus pharmacist attestations**
- **Pitch:** each monthly CDSCO alert line becomes a signed record. Pharmacies attest "batch X removed from shelf", and anyone can query a batch from a QR scan.
- **Why blockchain:** a permanent, multi-party recall log, where pharmacist attestations create accountability.
- **Evidence:** about 100–210 NSQ batches a month (Q2 citations).
- **Demo:** scan a strip. The app shows "flagged in CDSCO alert Mar 2025; 3 pharmacies in Tambaram attested removal; 1 has not".
- **Risk:** "why not a database?" Answer: no single party, whether CDSCO, a pharmacy chain or the app, can quietly delete a recall attestation.

**D5. Ghost-Fix attestations [BANK #5, Public Goods]**
- **Pitch:** citizens attest the before/after state of civic complaints on-chain, the CV verdict is stored as an attestation, and a ward honesty leaderboard reads from the chain.
- **Why blockchain:** neither the municipal body nor the app owner can edit history.
- **Risk:** naming a government body; use synthetic ward names in the demo.

**D6. Gig-Proof Credit [NEW, from reserve idea, DeFi]: portable, verifiable earnings credentials for delivery and ride-hail workers**
- **Pitch:** workers convert platform payout statements into verifiable credentials (zkTLS/TLSNotary-style proof of the payout page, or signed attestations). These unlock small under-collateralised loans from a lending pool, priced on verified income history rather than CIBIL.
- **Evidence:** deductions above 31% and income volatility ([TGPWU](https://tgpwu.org/wp-content/uploads/2024/03/Report-Final-Print-1.pdf)); gig welfare gaps ([Business Standard](https://www.business-standard.com/industry/news/for-gig-and-platform-workers-welfare-promises-remain-a-distant-reality-126112301450_1.html)).
- **Track:** DeFi.
- **Risks:**
  - zkTLS tooling maturity in 24 h, so fall back to signed uploads.
  - RBI rules on lending. Frame it as a credit-signal layer for NBFCs, not as the lender.

**Pick:**
- **D1** is the safest.
- **D3** is the most distinctive: it has a privacy/zk edge and a Tamil Nadu story.
- **D2** has the strongest Public Goods fit.

### Gaps
- Team size and fee: unknown.
- Weights for the five judging criteria: unknown.
- Whether specific chains or sponsors (and bounties) are named for 2027: not found.
- The official DeFy'26 winner list and project descriptions: not found (only one self-reported team).
- The deadline extension to 24 Dec must be confirmed on Unstop.
- Legality of stablecoin escrow pilots in India was not researched.

---

### Cross-event notes (for the report writer)
- **Hardware chain:** build one ESP32/GNSS platform once and reuse it.
  - Pragyan, 17 Jan: P1 SpoofSentinel or P2 Ellai.
  - DeFy, 9–10 Jan: D3 zk-Ellai, software only.
  - Hackcelerate, 29–30 Jan: C2 Ellai, or C1 JalAudit.
- **Software chain:** Marunthu-Check/Chain (K3/H4/C3/D4) and Patta-Watch/Chain (H1/D2) are new, evidence-backed Tamil Nadu topics that adapt across the AI, Health, Cyber and Web3 tracks.
- **Overdone ideas avoided:** generic chatbot, crop-disease detection, attendance, resume analyser. P6 (predictive maintenance) is the closest to crowded and is marked as such.
- **Blocked hosts this session:** kairos2027.in, hackverse2027.vercel.app, defy27.vercel.app, hackcelerate.org, unstop.com and srmrmp.edu.in. They must be allowed in network settings to verify these facts directly.
