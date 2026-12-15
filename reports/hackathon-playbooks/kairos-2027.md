# KAIROS 2027 (AWS Student Builder Group, Sathyabama, Chennai): playbook

Prepared 15 Dec 2026. Facts come from the fetched GitHub repo `aws-sbg-sist/Kairos-2027` and search summaries of kairos2027.in, Unstop and Internshala. Items marked **(unverified)** conflict between sources or were not seen on the live page.

Team: 3 students (ML/software x2, hardware builder x1) plus three AI coding agents on a Tailscale mesh (A = orchestrator, integrator and repo owner; B and C = module builders).

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/kairos-2027-kairos-2027-sathyabama-institute-of-science-and-technology-chennai-tamil-nadu-1832179)). Where this block and the sections below disagree, this block wins.

- Round 0 (application screening) closes **28 Dec 2026, 11:00 PM IST** on Unstop (not 11:59 PM).
- Teams **3–6**; inter-college and inter-specialisation teams are "subject to organiser confirmation". A valid physical college ID is required. Every member must RSVP on the AWS Meetup page (dual registration).
- Free for Round 0 and Round 1. Up to 75 finalist teams. Cash prize **to be announced**; AI and cloud credits.
- Rules on pre-built projects, APIs and code reuse "will be communicated on the official event website". Not yet published.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Organiser | AWS Student Builder Group (Cloud Club), Sathyabama Institute, Chennai 600119. |
| Round 0 | Registration / Round 0 due **28 Dec 2026, 11:00 PM IST** (Unstop, confirmed 15 Dec). |
| Online round | Internshala lists an **online round submission due 4 Jan 2027, 6:00 pm IST** (unverified). The repo talks of "Merit Admission" on a **working POC, architecture and defence**, so expect a POC + architecture submission, not just an idea. |
| Finale | **48 h on site: 11:30 am Fri 22 Jan to 11:30 am Sun 24 Jan 2027.** Indoor Stadium/Auditorium, Sathyabama. |
| Finalists | "75 elite teams" vs "100 teams" in the same repo. |
| Tracks | Official /tracks page: **one Open Innovation (software and hardware) track**. Other listings show five tracks (Agentic AI, Cloud-Native, IoT/Edge, FinTech/Trust, Open). |
| AWS | Optional, but Bedrock, Lambda, ECS, DynamoDB, S3, IoT Core "add technical depth". |
| Team size | **3–5** (repo, Internshala); Unstop says 3–6. A trio is eligible. |
| Fee | Free for early rounds (Unstop, Internshala). Finale fee not stated. |
| Prize | Unstop: cash pool **to be announced**, plus AI and cloud credits. ₹1L on older listings. |
| IP | "100% IP charter": sponsors get no rights to your code. |
| Contact | sistawscc@gmail.com (from Unstop). |

**Go/no-go**
- **Go.** Our strongest software topic (Marunthu-Check, council 8.2) lives here.
- **Clash:** DevQuest and Quasar finals overlap 22–24 Jan. The council picks KAIROS.
- Hackcelerate (29–30 Jan) and Hackverse (31 Jan) follow within a week; budget sleep.
- First edition, so expect rule changes. Re-read /rules after Round 0.

---

## 2. What wins here

**Judging (as published, weights partly unknown)**
- **200 points.** 100 from **six published demonstration criteria** (names not captured; another README lists architecture, originality, prototype and UX, pitch defence). 100 from a **confidential anti-collusion and fairness review**.
- Scores are **Z-score normalised across panels and checkpoints**. That means consistency across several judging check-ins matters; a weak mid-event checkpoint drags you down.
- **"Defence"**: a technical Q&A in which you justify architecture choices. Expect AWS-literate student and industry judges.

**What the format rewards**
- A **working POC early** (online round), then visible progress at each on-site checkpoint.
- An architecture diagram where **every AWS service does real work**. Judges punish "we used Lambda because AWS".
- A live demo with real documents/sensors, plus cost and scaling numbers.
- A clean repo with a README, an IaC template (CDK/SAM) and tests.

**What to avoid**
- AWS name-dropping. Remove any service you cannot defend in one sentence.
- Chennai flood maps and generic Bedrock chatbots (the obvious KAIROS baselines).
- Saying medicines are "fake": say "listed in a CDSCO alert".
- Leaving AWS keys in the repo; leaving a public endpoint open without auth.

---

## 3A. Problem statement 1: Marunthu-Check (CDSCO batch alert at the pharmacy counter)

Track: Open Innovation (healthcare), with AWS depth.

### a) Pitch
Every month CDSCO lists 100–200 medicine batches that failed quality tests, in PDFs nobody checks at the counter. Marunthu-Check plugs into the pharmacist's billing scan and turns the screen red the moment a listed batch is sold, citing the exact CDSCO alert line.

### b) Round 0 / online round submission plan (deck 8–10 slides + 2-minute POC video + repo link)

| Slide | Content |
|---|---|
| 1 | Name, one-line pitch, team. |
| 2 | Problem: CDSCO flagged 205 not-of-standard-quality samples in Nov 2025 (IBTimes); monthly counts ~94–211; a spurious Telma 40 batch in Mar 2025 (Business Standard). Alerts are PDFs. |
| 3 | User: the pharmacist at billing (not the patient). Day-in-the-life. |
| 4 | Solution flow: scan → batch lookup → red/green → return note to distributor → alert nearby pharmacies. |
| 5 | Architecture: S3 (PDF drop) → Textract + Bedrock LLM extractor (Step Functions) → DynamoDB batch table → API Gateway + Lambda match API → counter web app; Bedrock agent drafts return note; SNS alerts. |
| 6 | Data: 12–24 months of alerts pre-parsed; precision/recall of the parser on a hand-labelled sample. |
| 7 | POC screenshots: the red screen with the alert citation. |
| 8 | Why AWS (one line per service) and cost per pharmacy per month. |
| 9 | Plan for the 48 h: what is added on site. |
| 10 | Risks and honesty: foil OCR, PDF variance, wording. |

POC video shot list (2 min): 0:00 a strip on the counter; 0:10 scanner beep; 0:15 red screen with "CDSCO alert, Mar 2025, batch X, spurious"; 0:40 parser running over a new PDF and rows appearing in DynamoDB; 1:20 return note generated; 1:45 architecture slide.

### c) Agent build plan

**Contracts (A, before the online round)**

| Module | Interface | Owner |
|---|---|---|
| M1 Batch table schema | DynamoDB `alerts`: PK `norm_batch`, SK `alert_id`; fields `brand, generic, manufacturer, batch_raw, mfg, exp, reason, category (NSQ/spurious), month, pdf_s3, page, line_text` | A |
| M2 PDF parser | `parse(pdf) -> [AlertRow]` (JSON Schema); Textract tables first, Bedrock LLM to normalise messy rows; confidence per row | B |
| M3 Match API | `POST /check {batch, brand?, manufacturer?, image?}` → `{status: RED/AMBER/GREEN, matches:[{alert_id, score, line_text}]}`; fuzzy rules: exact normalised batch + brand similarity; AMBER on partial | A |
| M4 Counter UI | web app; scanner as keyboard input; QR/DataMatrix decode (many top brands carry mandated QR with batch); manual entry fallback; Tamil voice warning | C |
| M5 Return-note agent | Bedrock agent tool: given matches, draft a return/quarantine note for the distributor + log | C |
| M6 Alerts | SNS topic per area; subscribe pharmacies by SMS/email | C |
| M7 IaC + CI | CDK or SAM stack; GitHub Actions tests; seed script | A |

**Order:** A freezes schemas and a seed of 50 hand-checked rows → B parses months in bulk → C builds UI against a mock `/check` (JSON fixtures) → A swaps in the real API.

**Test strategy:** golden set of ~200 hand-labelled rows from 6 PDFs (field-level accuracy target ≥95% on batch numbers); matcher unit tests with tricky batches (O vs 0, spaces, prefixes); UI tests on the mock API; load test 1,000 checks/min with a script.

**48-hour timeline (POC already exists from the online round)**

| Hours | Work |
|---|---|
| 0–2 | Setup at venue, hotspot, `tailscale netcheck`, deploy current stack to a clean account/region (ap-south-1). Checkpoint plan with judges. |
| 2–10 | B: extend parser to 24 months, fix failure cases. C: QR/DataMatrix scanning and Tamil voice. A: matcher scoring + AMBER rules, IaC hardening. |
| 10–12 | **Integration 1**: full scan → red flow on real strips. |
| 12–20 | C: return-note agent + SNS. B: parser accuracy report page. A: pharmacist dashboard (today's checks, alerts). Humans sleep in shifts. |
| 20–24 | **Integration 2 / judge checkpoint**. |
| 24–34 | Polish UI, monitoring (CloudWatch), cost calc, edge cases (expired, re-labelled strips). Humans: verify 30 random parsed rows by hand. |
| 34–40 | **Feature freeze.** Record backup video. |
| 40–46 | Rehearse defence Q&A, write README, architecture diagram. |
| 46–48 | Submit, final demo. |

**Humans by hand:** buy a few common strips (and print a label mock-up of a listed batch number for the demo, clearly marked as a demo prop); hand-verify parses; talk to 2–3 Chennai pharmacists before the event for a quote; pitch.

**Tailscale:** dev only (shared MCP/doc server, one machine runs the local LLM fallback). Not pitched.

### d) Hardware and parts

| Part | ₹ approx | Where |
|---|---|---|
| USB 1D/2D barcode scanner (reads QR/DataMatrix) | 1,500–3,000 | Amazon.in |
| 4–6 medicine strips (common brands) | 300–600 | local pharmacy |
| Small speaker | 500 | own |
| AWS credits | 0 (free tier / credits from organiser if offered) | AWS Educate / organiser |

No hardware for the builder beyond the scanner; give the hardware member the pharmacist interviews, prop and demo-driving role, or the Kazhivu nodes as a stretch.

### e) The demo (5 minutes + defence)

| Time | Beat |
|---|---|
| 0:00–0:30 | "This strip is on sale today. CDSCO already said it failed. Nobody at the counter knows." |
| 0:30–1:30 | Scan a normal strip → green. Scan the demo strip (batch matching a listed one) → red, voice warning in Tamil, alert line from the CDSCO PDF shown with page link. |
| 1:30–2:30 | Return note drafted by the agent; SNS alert lands on a teammate's phone. |
| 2:30–3:30 | Drop a fresh monthly PDF into S3; watch rows appear; parser accuracy number. |
| 3:30–4:30 | Architecture + cost per pharmacy; why each service. |
| 4:30–5:00 | Next step: distributor and pharmacy-association pilot. |

**Memorable moment:** a red screen quoting the exact CDSCO line for the strip in the judge's hand.

**Fallback:** if Wi-Fi or AWS fails, a local mode runs the matcher on a SQLite copy of the batch table (same API, `MODE=offline`), and the recorded video covers the cloud steps.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Why not just search the PDF? | 12–24 PDFs a year with inconsistent tables; a pharmacist bills hundreds of items a day. Matching must be automatic and in the scan path. |
| Parser accuracy? | Measured: X% on batch numbers over N labelled rows; low-confidence rows go to AMBER and human review. |
| What if the strip has no QR? | Scanner reads the 1D barcode for brand; batch by quick OCR or 4-key manual entry. |
| Liability for false RED? | We say "batch listed in CDSCO alert, verify"; RED blocks nothing, it prompts a check. |
| Why Bedrock and not regex? | Table layouts change monthly; the LLM normalises rows into the schema, and Textract gives the cell structure. Regex is the first pass. |
| Cost? | Per pharmacy roughly a few rupees a month in Lambda/DynamoDB at our check rate (show the calculation). |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| PDF formats vary | Pre-parse 24 months before the event; golden tests. |
| Foil OCR fails | Scanner + manual entry first; OCR is a bonus. |
| Bedrock model access not enabled | Request access in ap-south-1 or us-east-1 now; local LLM fallback. |
| Polly may have no Tamil voice (verify) | Use a Tamil TTS (Google, Sarvam, AI4Bharat) or a pre-recorded clip. |
| Legal wording | Never "fake"; cite the alert. |

---

## 3B. Problem statement 2: Kazhivu-Trace (locate sewage ingress in piped water)

Track: Open Innovation (health, civic), with AWS IoT depth.

### a) Pitch
When sewage seeps into a drinking-water main, residents complain one by one and nobody knows which pipe is at fault. Kazhivu-Trace puts cheap tap sensors in a few homes and works backwards over the pipe network to name the segment that is leaking sewage in.

### b) Round 0 / online round submission plan

| Slide | Content |
|---|---|
| 1 | Name, pitch, team. |
| 2 | Problem: Pallavaram, Dec 2024: deaths and 20+ hospitalised after suspected sewage contamination and ignored complaints (The News Minute); NGT took suo motu notice. |
| 3 | Insight: which homes turn bad, and in what order, points upstream to the source. |
| 4 | System: ESP32 tap nodes (turbidity, TDS, temperature) → AWS IoT Core → IoT Rule → Lambda → Timestream/DynamoDB → localisation Lambda → SNS alerts + map. |
| 5 | Method: WNTR (EPANET) water-quality simulation of candidate ingress points; Bayesian ranking of segments given detections and times. |
| 6 | POC: simulated network with 30 nodes; accuracy (top-3 hit rate) over 500 simulated events. |
| 7 | Hardware photo: one node on a jar. |
| 8 | Why AWS per service; cost per ward. |
| 9 | Limits: sensors flag anomalies, not pathogens; real pipe maps not public. |
| 10 | 48 h plan. |

### c) Agent build plan

**Contracts**

| Module | Interface | Owner |
|---|---|---|
| M1 Scenario generator | WNTR network (toy 30–60 node grid shaped on OSM streets) + random ingress `{node/segment, t0, mass}` → per-node concentration time series + `sensor_nodes` | A |
| M2 Node firmware + IoT | MQTT topic `kazhivu/{node}/reading`: `{t, turb_ntu, tds_ppm, temp_c, rssi}` every 10 s; X.509 per device | B (human wires) |
| M3 Anomaly detector | per node baseline + z-score / CUSUM → `{t, node, anomaly, onset_t}` | B |
| M4 Localiser | input: anomalies + onset times; precomputed travel-time/footprint matrix from M1 → ranked segments with probability | C |
| M5 Alerts + map | Lambda → SNS; web map of network, homes coloured, top segment highlighted | C |
| M6 Evaluation | run 500 scenarios; report top-1/top-3 accuracy vs sensor count | A |

**Order:** A builds scenarios first, so C's localiser and B's detector run on simulated streams; B then swaps in live MQTT from real nodes.

**Test strategy:** synthetic streams for all logic; an MQTT replayer publishes simulated readings to IoT Core as if from devices; one real node in a tap-water jar for 1 h baseline; muddy-water test.

**48-hour timeline**

| Hours | Work |
|---|---|
| 0–4 | Provision IoT things and certs; nodes online; map skeleton. |
| 4–12 | B: detector on live nodes; C: localiser on M1 matrix; A: 5-node demo network mapped to 5 jars. |
| 12 | **Integration 1**: muddy jar → anomaly → map colour. |
| 12–24 | Localiser end-to-end; SNS; evaluation report. |
| 24–36 | Polish UI, calibration, robustness (sensor drift, false alarms when stirring). |
| 36–40 | Freeze; backup video. |
| 40–48 | Rehearse, README, submit. |

**Humans:** wire 5 nodes (turbidity sensors need 5 V and a divider into the ESP32 ADC), mix test water (clay/tea, never real sewage), label jars, pitch.

### d) Hardware and parts

| Part | Qty | ₹ approx | Where |
|---|---|---|---|
| ESP32 DevKit | 5 | 450 each | Robu.in, Robocraze, Ritchie Street |
| Analog turbidity sensor (SEN0189-type) | 5 | 500–800 each | Robu.in |
| Analog TDS sensor (Gravity-type) | 5 | 400–700 each | Robu.in |
| DS18B20 waterproof | 5 | 150 each | Robu.in |
| Jars, tubing, power banks, breadboards | – | 1,500 | local |
| **Total** | | **~₹10,000–13,000** | |

Order by **5 Jan**; test sensor drift for a full day before the event.

### e) The demo

| Time | Beat |
|---|---|
| 0:00–0:30 | Pallavaram story. |
| 0:30–1:15 | Five jars = five homes on a little network on screen, all green. |
| 1:15–2:30 | Pour muddy water into jars 2 and 4; they turn red; the map ranks the shared upstream segment as top suspect; SNS alert to the "engineer" phone. |
| 2:30–3:30 | Simulation results: top-3 accuracy with N sensors per ward. |
| 3:30–4:30 | Architecture and cost. |
| 4:30–5:00 | Pilot ask: a ward engineer. |

**Memorable moment:** two jars go cloudy and the map lights up the one pipe they share.

**Fallback:** MQTT replayer publishes recorded readings; or the full simulation mode with a recorded clip of the jars.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Turbidity is not sewage. | Correct: it is an anomaly flag; TDS + turbidity together raise confidence; lab tests confirm. We never say "safe". |
| Where do you get pipe maps? | Not public; we simulate on OSM streets and would load the utility's EPANET file in a pilot. |
| How many sensors? | Our sweep shows top-3 accuracy vs sensors per ward (fill in). |
| Why IoT Core? | Device certs, MQTT at scale, rules engine routing to Lambda without servers. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Sensor noise and drift | Baseline per node; CUSUM; calibrate the day before. |
| Venue Wi-Fi blocks MQTT 8883 | Use MQTT over WebSockets on 443; phone hotspot. |
| Localiser looks fake | Show the evaluation numbers over 500 runs. |
| Liquids on a stage | Tray, lids, paper towels. |

---

## 4. Checklists

### Pre-event
- [ ] **By 28 Dec:** Round 0 registration on Unstop with all three members; read /rules and /tracks again.
- [ ] **By 4 Jan, 6 pm (unverified):** online round deck + POC video + repo link. Pre-built POC is clearly expected for this round. For the 48 h finale, confirm whether continuing the POC is allowed; if unclear, ask sistawscc@gmail.com in writing.
- [ ] AWS: one account owned by A, IAM users for B and C, budget alarm at ₹2,000, Bedrock model access requested, Textract tested in ap-south-1.
- [ ] Pre-parse 24 months of CDSCO alert PDFs into the batch table; keep the PDFs in S3.
- [ ] Repo scaffolding by agents: contracts, CDK stack, CI, mock API, UI shell (all before Round 0 is fine, since it is a POC round).
- [ ] Tailscale: three laptops on the tailnet; ACLs; `tailscale netcheck`; offline fallback = phone hotspot LAN + local git remote; two phones with ≥10 GB data because coding agents need internet.
- [ ] Interview 2–3 pharmacists; get one quotable line.
- [ ] Order Kazhivu parts by 5 Jan if keeping it as the reserve.

### Day of (22 Jan)
- [ ] Laptops, chargers, extension board, scanner, strips, (jars and nodes if used).
- [ ] Offline mode tested; backup video on two laptops + USB.
- [ ] Secrets in env vars only; repo scanned for keys.
- [ ] Plan for each judging checkpoint: what is new since last one.
- [ ] Sleep rota: two awake at all times, 3-hour shifts after hour 14.

---

## 5. Which PS to lead with

**Lead with Marunthu-Check.** Highest council score (8.2), fresh, fully testable with real public data, and every AWS service does a job you can defend in the Q&A. Kazhivu-Trace is the reserve if the team wants a hardware role or if a near-duplicate pharmacy idea appears at Round 0; it is weaker on real data (simulated pipes).
