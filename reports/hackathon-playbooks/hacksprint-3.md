# Hacksprint 3.0 playbook (KAHE, Coimbatore)

Written 15 Dec 2026. Sources are `ps_verified.json`, `tn_events_b.md`, `council_decisions.md`, `verification.md` and `winning_trends_judging.md`, plus web searches run today. The official sites (hacksprint.tech, Devfolio) could not be opened from this sandbox. Anything marked **(unverified)** needs checking on the official page before you rely on it.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/hacksprint-30-karpagam-academy-of-higher-education-1778597), [www.hacksprint.tech](https://www.hacksprint.tech/), [hacksprint-3.devfolio.co](https://hacksprint-3.devfolio.co/)). Where this block and the sections below disagree, this block wins.

- Apply on **Devfolio (hacksprint-3.devfolio.co)**: idea PPT due **28 Dec 2026, 11:59 PM IST**. Shortlist on hacksprint.tech, **5 Jan 2027, 5:00 PM**. Final: 36 hours, 5–6 Feb at KAHE.
- PPT covers problem, solution, innovation, feasibility, impact **and team portfolio** (past projects count in screening).
- Teams **2–5**, free. Prize "₹1 lakh worth", split TBA.
- **New track: Cyberwave Physical AI Challenge** (robots that sense, decide and act; simulation accepted).

---

## 1. At a glance

| Item | What we know |
|---|---|
| Host | Karpagam Academy of Higher Education (KAHE), Dept of CSE, Coimbatore |
| Format | Online idea round (PPT), then a **36-hour offline final** for shortlisted teams |
| Round 1 deadline | **28 Dec 2026, 11:59 PM IST** (Devfolio and Unstop, confirmed 15 Dec). |
| Shortlist announced | **5 Jan 2027, 5:00 PM** (hacksprint.tech). |
| Final | **5–6 Feb 2027**, 36 hours, on campus. Start time unknown. |
| Tracks | AgroTech, EduTech, MedTech, **WildVision Tech**, Open Innovation |
| Team size | **2–5** (Devfolio, Unstop). |
| Fee | Free. |
| Prize | 3.0 is "to be announced". Hacksprint 2.0 advertised a pool of up to ₹1 lakh. |
| Competition | 2.0 had 4,000+ first-round registrations and 50 to 80+ finalists (sources conflict). Expect a cut of roughly 1 in 50 at the PPT stage. |
| Listing | Appears on both Devfolio and hackindia.org. Sponsor bounties may appear late **(unverified)**. |

**Go/no-go**
- **Clash:** HackNexus'27 (KPRIET, also 5–6 Feb) and BeachHack Season 8 fall in the same window. The council's call: go to BeachHack if you find a fourth member, otherwise **Hacksprint**. HackNexus is the fallback only if Hacksprint does not shortlist you on 4 Jan. HackNexus registration stays open until 26 Jan, so you can decide after the shortlist comes out.
- **Next event:** HackIndia Overdrive starts on 11 Feb, five days after this one, in Rasipuram about 150 km away. Plan on reusing ESP32s and the Pi there.
- **Eligibility:** standard student event, and none of the listings show restrictions.
- **Verdict: GO.** Submit the PPT before 28 Dec.

---

## 2. What wins here

**How judging works**
- **Final criteria** (single listing, no weights): innovation, technical implementation, **functionality**, feasibility, problem-solving and overall impact. "Functionality" means a broken demo is penalised directly.
- **Idea-round PPT must cover** (single listing): problem statement, proposed solution, innovation, feasibility, expected impact and team portfolio. Use exactly these headings so the screener can tick boxes.
- **Judges:** probably KAHE faculty plus invited industry people. No names are published. Expect a mix of technical and non-technical judges, so pitch to both.
- **Rounds at the final:** usually one or two mentor check-ins during the 36 hours, then a final judging walk-round or stage pitch **(unverified)**. Ask at registration.

**What the format rewards**
- **PPT:** keep it to 8–10 slides, one idea per slide, with real numbers and sources. Hackathon screeners reject decks that "read like a textbook".
- **Video:** not asked for in round 1 as far as we know. Record a 60–90 s prototype clip anyway, in case the form has a link field.
- **Repo and deployed link:** not confirmed as required. Keep a public GitHub repo and a Funnel or hosted dashboard link ready.
- **Live demo:** essential, given the "functionality" criterion. Two polished features beat five half-working ones.
- **Pitch and Q&A:** plan a 3-minute pitch, a 2-minute demo and 3 minutes of Q&A until the organisers confirm slot length.

**What to avoid at this event**
- A plain "camera sees elephant, SMS goes out" build. That is the obvious Coimbatore answer and other WildVision teams will bring it. Lead with the geophone and the targeted calls.
- Village-wide sirens or broadcast alerts. Rangers say these backfire, and that is the whole point of the targeting.
- Over-claiming accuracy on real elephants. You have no real elephant seismic data, so say so plainly.
- Running MegaDetector on the Pi and calling it real time. It is slow there, so run it on a laptop.

---

## 3. Problem statements

### PS 1: Aanai-Mesh, seismic footfall plus household-targeted elephant alerts (WildVision Tech)

#### a) Pitch (two sentences)
Buried geophones hear elephant footfall at night and in rain, when cameras fail, and a camera only confirms it. Instead of a village-wide siren, only the households in the elephant's predicted path get a Tamil phone call naming the danger.

#### b) Round-1 PPT plan (due 28 Dec)

| # | Slide | Content |
|---|---|---|
| 1 | Title | "Aanai-Mesh: the elephant alert that calls only the houses in its path". Track: WildVision Tech. Team name. |
| 2 | Problem statement | 9,028 elephant intrusions in Coimbatore division in 2021–23; 185 people killed in 2011–24 (DT Next/PTI). A ranger says SMS and loudspeaker alerts "often backfired". |
| 3 | Why current fixes fall short | The ₹7.24 cr Madukkarai AI towers protect about 7 km of railway, not villages. Cameras are blind in rain and fog. Broadcast alerts cause crowding. |
| 4 | Proposed solution | Pipeline diagram: geophone, then footfall classifier, then camera confirm (MegaDetector), then OSM lane prediction, then a 4G modem calling the 3–5 households in the path. |
| 5 | Innovation | Three firsts for this context: seismic-first detection, path prediction on village lanes, and household-level calls instead of broadcasts. One line contrasting with "camera + SMS". |
| 6 | Feasibility | Parts list with costs (about ₹15–20k), an off-grid power note, and a working geophone trace if you have one by 27 Dec (a photo of the bench setup is enough). Name the data: footfall proxies plus published elephant seismic studies. |
| 7 | Expected impact | Fewer panic crowds, faster warnings to the right houses, and a log for forest-department compensation claims. Pilot idea: one fringe village near Thadagam or Madukkarai **(suggestion)**. |
| 8 | Architecture and agent build plan | Module diagram from section c. Shows you can finish in 36 hours. |
| 9 | Team portfolio | Three members: ML/software, ML/software, hardware (ESP32/Pi). Past projects, GitHub links. |
| 10 | References | DT Next/PTI, ETV Bharat (Walayar), WII report, MegaDetector. |

Keep the text tight and use a photo of an elephant-raided field (credited) on slide 2.

#### c) Agent build plan

**Modules and contracts**

| Module | Owner | Input → output (contract) |
|---|---|---|
| M1 Geophone capture | Agent B (firmware), human wires | ADS1115 at 250–860 SPS → `frames/geo` JSON: `{node_id, t_start, fs, samples[]}` every 2 s over MQTT |
| M2 Footfall classifier | Agent B | `frames/geo` → `events/footfall`: `{node_id, t, p_elephant, cadence_hz, energy, label}`. Features are band-power in 5–40 Hz, step cadence and impulse decay. Uses a small 1D-CNN or gradient boosting. |
| M3 Camera confirm | Agent C | Trigger on `events/footfall` with p > 0.6. Pi NoIR grabs 3 frames and sends them to a laptop running MegaDetector, which publishes `events/confirm`: `{t, animal_conf, bbox, img_url}` |
| M4 Lane predictor and risk map | Agent A | Node positions plus event sequence → bearing estimate. OSM footpaths and roads near the node give `alerts/plan`: `{lane_id, eta_min, households:[{id, phone, name_ta}]}` |
| M5 Call service | Agent C | `alerts/plan` → A7670 modem AT commands: dial, play a Tamil clip naming the house or lane, then fall back to Unicode SMS. Publishes `alerts/log` |
| M6 Dashboard | Agent A | Map (Leaflet), live geophone trace, event log, call log |
| Simulators | Agent A first | `sim_geo.py` replays recorded and synthetic footfall. `sim_modem.py` fakes AT responses. `households.csv` holds fake households (teammates' numbers). |

The message bus is Mosquitto MQTT on agent A's laptop, reachable over the tailnet by MagicDNS name. All payloads are JSON and validated against `contracts/*.schema.json`.

**Order of work**
1. A writes `contracts/` (JSON schemas plus MQTT topics) and both simulators. Everyone codes against the simulators from hour 2.
2. B builds M1 and M2 against `sim_geo.py`. C builds M3 and M5 against fake frames and `sim_modem.py`. A builds M4 and M6.
3. The humans swap in real hardware as each module passes its mock tests.

**Test strategy**
- Unit tests per module with pytest. Every contract is validated with `jsonschema`.
- M2 is tested on a labelled proxy set: sandbag drops at an elephant-like cadence (about 0.5–1 Hz with heavy impulses), people walking, a scooter, rain (water poured on the soil). Report a confusion matrix, which also becomes a slide.
- M5 is tested against `sim_modem.py`, then once on the real modem calling one teammate.
- An end-to-end test (`make e2e`) runs replay, then classifier, then confirm (with a canned image), then plan, then the fake call, and asserts that the right household got called.

**Integration checkpoints (36 h clock, H0 = kickoff)**

| Time | Checkpoint |
|---|---|
| H0–H2 | Repo created at kickoff. Contracts, simulators, Makefile, CI script. Tailscale up on all 3 machines; `tailscale netcheck` run. |
| H2–H10 | Modules built against mocks. Humans bury the geophone in a soil tub or campus ground and start recording proxies. |
| **H10** | **Checkpoint 1:** the simulated pipeline runs end to end on agent A's machine. |
| H10–H18 | Real geophone data feeds M2. Classifier retrained on the venue recordings. Camera on the Pi. Modem placing a real call. |
| **H18** | **Checkpoint 2:** a real sandbag drop leads to a real phone ringing. Freeze features here. |
| H18–H26 | Lane map polish, dashboard, false-positive tests (cattle proxy: a walking person with a heavy stick), log export. Sleep in shifts. |
| **H26** | **Checkpoint 3:** feature freeze. Record the backup demo video. |
| H26–H34 | Bug fixes only. Slides updated with real confusion-matrix numbers. Rehearse the pitch three times. |
| H34–H36 | Charge everything, final commit, submit the links. |

**What humans do by hand**
- Bury or couple the geophone (a stake into soil, or a tub of packed soil). Make the sandbag rig and record about 200 labelled proxy events.
- Mount the Pi camera with IR, and stage the toy elephant.
- Insert the SIM and check its voice balance, and record the Tamil voice clips (a native speaker reads them; this beats TTS).
- Pitch, demo and Q&A.

#### d) Hardware and parts (rough INR)

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| SM-24 geophone (or a cheaper 10 Hz geophone) | 2 | 4,000–6,000 each (SM-24); 1,500–2,500 (generic 10 Hz) | Robu.in / SparkFun via importers; AliExpress for generic (3–4 weeks) |
| ADS1115 16-bit ADC | 2 | 300–400 | Robu.in, Robocraze, Amazon.in |
| ESP32 DevKit | 2 | 400–500 | Robu.in, local shops |
| Raspberry Pi 4/5 (team already has) | 1 | — | — |
| Pi NoIR camera v2/v3 + 850 nm IR illuminator | 1 | 2,500–3,500 + 500–800 | Robu.in, Robocraze |
| SIMCom A7670C (or SIM7600) 4G module with antenna | 1 | 2,000–3,000 | Robu.in, Amazon.in |
| Prepaid SIM with voice and SMS (Jio/Airtel; BSNL works with 4G modules in rural areas **(unverified)**) | 1 | 200–300 | Local |
| 18650 power bank / 5V 3A supply, buck converter (the modem draws up to 2 A peaks) | 1 | 800–1,200 | Local |
| Instrumentation amp or LM358 board (optional preamp) | 2 | 100–200 | Robu.in |
| Sandbags, soil tub, toy elephant, cables, jumper wires | — | 500 | Local |
| **Total** |  | **about ₹15,000–22,000** (₹10–12k with generic geophones) | |

**Order before the event (now):** geophones (longest lead time), the A7670 module, the NoIR camera and IR lamp. Bench-test the modem's in-call audio playback before January, because firmware support for playing audio into a call varies by module **(verify on your unit)**.

#### e) The demo

**Timed script (5 minutes)**

| Time | Action |
|---|---|
| 0:00–0:30 | Hook: "Last year a ranger told reporters that village-wide alerts backfire. We built an alert that only calls the houses in the elephant's path." Show the map of three fake households. |
| 0:30–1:15 | Show the live geophone trace. A teammate walks past: the classifier says "person". |
| 1:15–2:15 | Drop the sandbag in an elephant-like rhythm. The classifier flags "elephant footfall, p = 0.87". The camera fires on the toy elephant and MegaDetector boxes it. |
| 2:15–3:00 | **Memorable moment:** the lane predictor lights up one lane on the map, and a judge-side teammate's phone rings, playing in Tamil: "Elephant moving toward Murugan's house on the north lane. Stay inside." |
| 3:00–3:45 | Show that the other two households were *not* called, and why. Show the log for a compensation claim. |
| 3:45–5:00 | Impact, cost per node, limits (proxy data), next step (pilot with the forest department). |

**The single memorable moment:** a judge holds the phone that rings and hears its house named in Tamil.

**Fallbacks**
- Geophone noisy at the venue: replay a recorded proxy trace through `sim_geo.py`. The dashboard marks it "REPLAY".
- No mobile signal for the modem: switch to SMS, or to `sim_modem.py` with an on-screen phone mock. Play the recorded call audio from the laptop.
- Venue Wi-Fi down: all services run on agent A's laptop over a phone hotspot. MQTT and the dashboard are local.
- Everything fails: play the 90-second backup video recorded at H26.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| You have no real elephant data, so how do you know it works? | We don't claim field accuracy. We trained on proxies and published elephant seismic studies, and we show the confusion matrix on the proxies. The camera confirm step stops false calls. Field data is step one of a pilot. |
| Why not just cameras? | Cameras fail in rain, fog and dense lantana. Geophones sense through the ground in all weather and cost less per metre covered. |
| Cattle walk too. | Cattle cadence and impact energy differ. Any uncertain event needs camera confirmation before a call goes out. |
| How do you know which houses? | Elephants follow repeat corridors: footpaths, streams, field edges. We pull those from OSM and the node bearings, and the forest staff can edit them. |
| What does this cost? | About ₹8–12k per node with a generic geophone, plus the cost of a call. That is far below camera towers. |
| Privacy of phone numbers? | Households opt in through the village panchayat or forest staff, and numbers are stored only on the gateway. |
| Why phone calls, not an app? | Many fringe households have feature phones, and calls wake people at night. Calls go through the SIM directly, with no Exotel KYC delay. |

#### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Geophones arrive late | Order now. Fallback: piezo disc plus preamp, or the MPU6050 as a crude seismic sensor, with honest disclosure. |
| Proxy classifier overfits to sandbags | Vary drop weights, soils and people; report held-out results only. |
| Modem cannot play audio into the call | Fall back to a ring pattern plus Tamil Unicode SMS, or a Twilio or Exotel trial for the demo. |
| MegaDetector too slow | Run it on a laptop GPU or CPU over the tailnet. The Pi only captures. |
| Judges see it as "another elephant camera" | Open with the geophone and targeted calls. Show the camera last, as a confirmation. |

---

### PS 2: Vish-Path, antivenom stock compliance and routing (MedTech)

#### a) Pitch (two sentences)
Snakebite victims lose the golden hour when the nearest primary health centre (PHC) has no antivenom and refers them onward. Vish-Path gives the Block Medical Officer (BMO) a live stock-compliance map and routes each bite caller to the nearest PHC that actually has stock.

#### b) Round-1 PPT plan

| # | Slide | Content |
|---|---|---|
| 1 | Title | "Vish-Path: route every snakebite to antivenom, not to an empty shelf". Track: MedTech. |
| 2 | Problem statement | Tamil Nadu recorded 15,837 snakebite cases and 26 deaths in 2025 (DT Next, minister in the Assembly). PHCs found without stock refer patients on (DT Next, Tiruvallur/Kancheepuram). |
| 3 | User | Block Medical Officer: today they cannot see stock at every PHC. Also the caller and the 108 driver. |
| 4 | Solution | PHC stock-ping app (one tap per day plus each vial used), a staleness model, a BMO compliance dashboard against the 10-vial DPH directive **(verify the directive text)**, and a caller router. |
| 5 | Innovation | Routing ranks PHCs by *confirmed stock × freshness × drive time*, not by distance alone. A stale record counts as unknown. |
| 6 | Feasibility | Open data: TN PHC list and OSM/OSRM. Everything is software and runs on a laptop; there is an optional ESP32 cold-chain logger. |
| 7 | Impact | Minutes saved per bite, a BMO accountability report, and an audit trail. |
| 8 | Architecture | Module diagram. |
| 9 | Team | Portfolio. |
| 10 | References | DT Next, WHO snakebite first-aid guidance. |

#### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Data model and seed | Agent A | Postgres or SQLite tables `phc(id, name, block, lat, lon, phone)`, `stock_ping(phc_id, t, vials, source)`, `bite_call(id, t, lat, lon, lang)` |
| M2 Stock-ping app | Agent B | PWA: `POST /ping {phc_id, vials, staff_pin}`. One big button plus a vial counter. Works offline and syncs later. |
| M3 Staleness model | Agent B | `GET /phc/{id}/belief` returns `{p_has_stock, last_ping_h, est_vials}`. A Bayesian decay on time since the last ping plus consumption history. |
| M4 Router | Agent C | `POST /route {lat, lon}` returns a ranked list `[{phc_id, drive_min, p_has_stock, score}]`. Self-hosted OSRM on the OSM Southern Zone extract (Geofabrik). |
| M5 Tamil voice intake | Agent C | Caller speaks a village name (Bhashini or Sarvam ASR), which is geocoded and routed. Replies with Tamil TTS plus the WHO first-aid lines only. |
| M6 BMO dashboard | Agent A | Map: green, amber (stale) and red (below 10 vials) PHCs; compliance table; export. |
| M7 Pre-alert | Agent C | When the route is chosen, an SMS goes to the receiving PHC through a gateway or the A7670 modem ("bite patient ETA 14 min"). |
| Simulator | Agent A | `sim_pings.py`: 40 PHCs with realistic ping gaps and stock-outs. `sim_calls.py`: random bite calls. |

**Order:** A writes the schema, seed data and simulators by H3. B (M2, M3) and C (M4, M5, M7) work in parallel against them. A builds M6, then integrates.

**Tests:** pytest for the router ranking (a stale PHC must lose to a fresher one 6 km further), the staleness decay, and the API contracts (OpenAPI with schemathesis). Plus an end-to-end run where a simulated call yields a route and a pre-alert SMS in the mock outbox.

**Timeline (36 h):** H0–3 contracts and seed data; **H10** simulated end to end; **H18** real OSRM routes, the Tamil voice path working and the real SMS sent; **H26** freeze and backup video; then polish and rehearsal.

**Humans:** compile the PHC list for one district (Coimbatore) with coordinates; verify the 10-vial directive; record Tamil prompts; play the "PHC nurse" on a phone during the demo.

#### d) Hardware and parts
Mostly software. Optional extras:
- ESP32 + DS18B20 fridge-temperature logger (₹600) to show cold-chain compliance.
- Reuse the A7670 modem from PS 1 for SMS (₹0 extra).
- A spare Android phone acts as the "PHC" device.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "A farmer near Thondamuthur is bitten. The nearest PHC is 4 km away. It has no antivenom." |
| 0:30–1:30 | A teammate calls in and speaks the village name in Tamil. The system answers with first-aid steps. |
| 1:30–2:30 | **Memorable moment:** the route skips the nearest PHC (zero stock, last ping 30 h ago) for one 6 km further, and that PHC's phone on the table buzzes with the pre-alert. |
| 2:30–3:30 | BMO view: three red PHCs and the compliance table; the BMO taps "call PHC". |
| 3:30–4:30 | Impact, data sources, limits (no live government feed), next step (a block-level pilot). |

**Fallbacks:** OSRM down, so use precomputed drive-time tables; ASR fails, so the teammate types the village name; no signal, so show the SMS in the mock outbox; a backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Where does stock data come from? | PHC staff ping once a day and on each use. The staleness model treats silence as uncertainty, and the BMO sees who isn't pinging. |
| Is the government already doing this? | Drug-stock software exists for procurement (TNMSC) **(verify)**. Nobody routes callers on stock, or flags stale stock to the BMO. |
| Medical liability? | We give only WHO first-aid lines and the route, never treatment advice. |
| Why will staff ping? | It is one tap, and the BMO dashboard makes non-compliance visible, which is the accountability lever. |

#### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| No live stock feed | A simulator, clearly labelled. A pilot ask in the pitch. |
| Tamil ASR keys delayed | Apply for Bhashini or Sarvam now. Fallback: typed input. |
| Looks like a generic "hospital finder" | Lead with stock-aware routing and the BMO compliance map. |

---

## 4. Checklists

### Pre-event (now to 4 Feb)
- [ ] **By 27 Dec:** submit the Aanai-Mesh PPT (ask whether a second idea is allowed; if so, add Vish-Path).
- [ ] Confirm on the official page: team size, fee, start time, pitch length, and the **pre-built code rule**.
- [ ] Order geophones, the A7670 modem, the NoIR camera and the IR lamp **this week**.
- [ ] Accounts: GitHub org, Tailscale (free Personal plan, 3 users), Bhashini or Sarvam API key, Twilio or Exotel trial (fallback), Mapbox or plain OSM tiles.
- [ ] Data: download MegaDetector weights, the Geofabrik Southern Zone OSM extract (and build OSRM in advance; it takes time), published elephant seismic papers, and the PHC list.
- [ ] Tailscale: all three machines joined and tagged (`tag:orch`, `tag:builder`); MagicDNS on; ACLs tested; HTTPS and Funnel enabled in the admin console; `tailscale ssh` working. Test over a phone hotspot.
- [ ] **Offline fallback:** a travel router or a phone hotspot as a local LAN; a git bare repo on agent A's laptop (`git clone ssh://agent-a/srv/repo.git`); Mosquitto and the dashboard run locally; two SIMs with data on different networks (Jio plus Airtel).
- [ ] **Pre-built code:** not published. Unless the rules say otherwise, assume code must be written at the event. Before the event, do only what is allowed everywhere: design docs, contracts written in prose, hardware assembled and tested with vendor example sketches, datasets downloaded, models downloaded (not trained on your project data), and keys. If the rules allow scaffolding, agents can pre-generate the repo skeleton, schemas and simulators. Even then, start a fresh repo at kickoff and commit every 30–60 minutes so the history shows the work.
- [ ] Rehearse the agent workflow once at home: A writes the contracts, B and C build against the mocks, A merges.
- [ ] Record Tamil voice clips (calls, first aid).

### Day of
- [ ] Arrive early. Run `tailscale netcheck`, and test the venue Wi-Fi and the hotspot.
- [ ] Create the repo at kickoff. A pushes `contracts/` and the simulators within 2 hours.
- [ ] Phone signal check at your table for the modem; move closer to a window if needed.
- [ ] Hit the checkpoints at H10, H18 and H26. Record the backup video at H26.
- [ ] Sleep in shifts: humans alternate 3-hour naps. The agents keep running tests.
- [ ] Before judging: all batteries charged, the dashboard open, phones unmuted, the backup video on the desktop.

---

## 5. Which PS to lead with

**Lead with Aanai-Mesh.** It has the best evidence in the whole set (council mean 8.0), a dedicated WildVision track, and judges who live with the problem. The geophone-plus-targeted-call version is two steps beyond the obvious camera alert. It also gives the most memorable demo: a ringing phone that names a house.

Keep **Vish-Path** as the backup if the organisers allow a second idea, or if geophones don't arrive by mid-January. It is mostly software, so it is lower risk, but it is less distinctive on stage.
