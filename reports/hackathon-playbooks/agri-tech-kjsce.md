# Playbook: Agri-Tech Hackathon 2027 ("24 Hours to Hack the Harvest"), KJSCE Mumbai

Written 15 Dec 2026. Sources: `ps_verified.json`, `verification.md`, `council_decisions.md`, `mumbai_events.md`, `offline_india_events.md`, `winning_trends_judging.md`, `tailscale-mesh.md`. The official site and Unstop page could not be fetched, so event facts come from search summaries. **[unverified]** marks anything that needs a check by hand on the official page.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152), [ecesa-agritech2027.vercel.app](https://ecesa-agritech2027.vercel.app/), [ecesa-agritech2027.vercel.app](https://ecesa-agritech2027.vercel.app/problem-statements)). Where this block and the sections below disagree, this block wins.

- Round 1: a **5–6 page abstract (PDF, maximum) + an unlisted YouTube video of 5–7 minutes**, pitched as if to a farmer. Due **27 Dec 2026, 11:59 PM IST**. Shortlist 7 Jan, 8:30 PM.
- **Fee confirmed:** registration is free, but **₹500 per team** is paid in the Round 2 portal (7–18 Jan). **Only paid teams can claim a problem statement.** Hardware PS drop 13 Jan, 6 PM (first come, first served, live slot counts); software PS drop 26 Jan, 6 PM.
- Sprint: 28 Jan 9:00 AM to 29 Jan 9:00 AM at KJSSE Vidyavihar; final pitches 29 Jan 1 PM.
- Team **3–4**; cross-college allowed; students only (UG/PG, any stream). Members cannot change after finalising.
- Prize ₹3,50,000: ₹1,50,000 / ₹1,20,000 / ₹80,000. **Pre-existing projects are not allowed.** Each team submits one abstract.
- The 2026 archive has 52 statements (e.g. crop-health sensor, farm rover, spray drone, smart storage, quality grading); 2027 statements are still "in the vault".

---

## 1. At a glance

| Item | Detail |
|---|---|
| Organiser | e-CESA (Electronics dept. student association), K. J. Somaiya School of Engineering, Vidyavihar, Mumbai |
| Format | National-level, 24-hour offline sprint |
| Final | **28–29 Jan 2027** (start and end times not found) |
| Round 1 | **Abstract + unlisted YouTube video, 5–7 minutes, by 27 Dec 2026, 11:59 pm IST** (window opened 6 Nov) |
| Problem statements | **Hardware PS go live 13 Jan 2027; software PS go live 26 Jan 2027.** Or bring your own under Open Innovation |
| Themes (Round 1) | Next-Gen Agri-Tech, Agri-Market Access, **Farmer Empowerment**, Green Growth, Open Innovation |
| Team size | **3–4** (our trio fits) |
| Fee | Free to register; **₹500 per team after shortlisting** (confirmed on the official site). Only paid teams can claim a PS. |
| Prize | **₹3,50,000: ₹1,50,000 / ₹1,20,000 / ₹80,000** (Unstop, confirmed). |
| Jury | Last edition (Mar 2025) used **three jury rounds**; 2025–26 edition gave a **"Best Hardware Implementation"** award |
| Past partner | KIAAR (K J Somaiya Institute of Applied Agricultural Research), next to Godavari Biorefineries' sugar complex. 2027 partner unconfirmed |

**Go / no-go: GO.**
- Clash: Hackcelerate '27 (Chennai, 29–30 Jan). The council chose Agri-Tech for this window (pick means 7.4 and 6.2 vs Hackcelerate's 4.8).
- Travel: South India to Mumbai. Book trains/flights now for 27 Jan arrival. Carry LiPo/18650 cells in hand luggage, not checked bags.
- Note: Quasar 5.0 is in Mumbai on 23–24 Jan. If the team does Quasar instead of KAIROS, both events fit one Mumbai trip (23 Jan to 29 Jan).
- Check by hand before 27 Dec: whether a fee is payable and when, whether a team can submit more than one abstract, and the pitch length at the final.

---

## 2. What wins here

**How judging works (what we know)**
- No published criteria or weights for any edition. Three jury rounds last time, so expect judges to walk past your table repeatedly and see progress.
- An Electronics-department host and a "Best Hardware" award mean **working hardware on the table is valued**. Last year's extra awards went to "application-oriented hardware solutions".
- The Round 1 jury sees only your abstract and video. The video is your demo before the event.

**What the format rewards**
- **Abstract:** problem, sourced evidence, solution, what is new, feasibility, and how you will adapt to the 13 Jan hardware PS. Write it to a named theme (Farmer Empowerment).
- **5–7 minute video (unlisted YouTube):** show a real prototype, even a rough breadboard, not just slides. Stay inside 5–7 minutes; a 4:50 or 7:20 video risks rejection.
- **Final:** a working build after 24 hours, visible repeatedly to rotating judges. Pitch length unknown, so prepare a 3-minute and a 6-minute version.
- **Fit to the released PS matters most.** Indian college juries reward "did it solve the stated problem", not code quality (SIH winner accounts in `winning_trends_judging.md`). On 13 Jan, rewrite the pitch using the PS's exact words.

**What to avoid at this event**
- Smart irrigation, soil-moisture IoT, crop-disease leaf classifiers, generic farmer marketplaces: these are the defaults every team brings.
- Attacking sugar mills head-on. The past partner sits next to a sugar refinery, so frame fairness tools as **cooperative-mill features** that protect honest mills too.
- Claiming yield or income numbers you cannot source.
- A demo that depends on venue Wi-Fi.

---

## 3. Problem statement 1: Kata-Sentinel, Cane Fairness Slip

Theme: Farmer Empowerment (re-map to the 13 Jan hardware PS). Council mean 7.4/10, the top pick at this event.

### a) Pitch in two sentences
Cane weighbridges can be rigged by remote, and farmers hold no proof of the weight or of when the 14-day payment clock started. Kata-Sentinel is a scale that tests itself with a dropped 1 kg reference weight and prints a signed QR slip that proves the weight and starts the FRP payment clock.

### b) Round 1 plan: abstract and 5–7 minute video

**Abstract outline (about 300–500 words, plain English)**
1. Problem: rigged scales (Washim remote-control gang, Devdiscourse; state inquiry panel and flying squads, ChiniMandi) and late FRP payment (₹4,252–4,601 cr mid-season dues in 2025–26; 15% interest warning; ChiniMandi).
2. User: small Maharashtra cane growers and cooperative mills.
3. Solution: self-checking load-cell scale, signed slip, web verifier, FRP clock.
4. What is new: the scale proves its own honesty at every weighing. No other entry will do this.
5. Feasibility: parts about ₹1.5k (₹4–5k with printer); prototype already weighing.
6. Adaptation: how the same platform maps onto any weighing, sorting or payment-related hardware PS released on 13 Jan.

**Video shot list (target 6:00, never below 5:00 or above 7:00)**

| Time | Shot | Who |
|---|---|---|
| 0:00–0:40 | Hook: news headlines on the Washim rigged scale and FRP dues on screen, voice-over by a teammate | Human, screen recording |
| 0:40–1:30 | The farmer's problem: no proof of weight, no proof of delivery date, 14-day clock | Human on camera, simple diagram |
| 1:30–2:30 | Our idea: one diagram of scale, ESP32, servo reference weight, signed slip, verifier | Human; diagram drawn by hand or in a drawing tool |
| 2:30–4:15 | **Prototype demo:** weigh a bag, slip appears, scan QR, verifier says VALID. Then press the hidden "trader remote": self-check fails, slip says TAMPER SUSPECTED | Hardware builder runs it, one continuous take |
| 4:15–5:00 | FRP clock: slip date to day 14, then interest owed on a late payment | Screen recording of the verifier |
| 5:00–5:40 | Why it is feasible: parts list and cost, what we finish in 24 h | Human |
| 5:40–6:00 | Close: "Every slip proves itself." Team names, theme | Human |

Record at 1080p, upload unlisted, open the link in a private window to check it plays before submitting.

### c) Agent build plan

**Modules and contracts** (Agent A writes `contracts/` in the first hour; B and C build only against it)

| Module | Owner | Contract (interface) | Test strategy |
|---|---|---|---|
| M0 Contracts and simulator | **A** | `contracts/slip.schema.json` (device_id, seq, ts, gross_g, tare_g, net_g, selfcheck {ref_expected_g, ref_measured_g, zero_drift_g, pass}, farmer_id, vehicle_no, sig); `contracts/serial.md` (one JSON line per reading over USB serial, 115200 baud; same JSON as HTTP `POST /slips`); shared HMAC test vectors `contracts/vectors.json` | Python load-cell simulator emitting raw HX711 counts with noise, drift and two tamper modes (scale-factor shift, offset shift) |
| M1 Firmware | **B** | Reads HX711 at 10–80 Hz, tare, servo lowers reference weight, compares measured delta to 1000 g ± tolerance, checks empty-platform zero drift, signs canonical JSON with HMAC-SHA256, prints/QRs the slip | PlatformIO native unit tests for self-check and signing on the laptop, using `vectors.json`; then hardware-in-loop |
| M2 Verifier + FRP clock | **C** | Web app (FastAPI + plain HTML or React): scan or paste QR, verify signature, show weight and self-check status; FRP clock from slip date, 14-day due date, interest at 15% p.a. on delay **[verify rule wording]** | Tests with fixture slips: valid, tampered sig, failed self-check, late payment |
| M3 Integration | **A** | Device registry, SQLite slip store, dashboard listing slips per farmer, end-to-end test from simulator to verifier | Contract tests on every merge; nightly end-to-end run on simulator |

Why HMAC first: the ESP32 does it in a few lines. Stretch goal: Ed25519 signatures so anyone can verify without holding the secret key (judges may ask).

**The tamper rig (humans build, B writes detection):** a hidden 433 MHz remote toggles a relay that puts a resistor across one load-cell arm. Readings shift by a scale factor; the 1 kg reference drop then reads, say, 870 g, and the self-check fails. Zero-drift check catches offset-type tampering.

**Order and integration checkpoints (24-hour sprint)**

| Hour | Agents | Humans |
|---|---|---|
| H0–H1 | A pushes contracts, vectors, simulator; B and C pull | Unpack pre-built platform, power up, run calibration |
| H1–H6 | B: firmware against simulator and tests; C: verifier and FRP clock against fixtures; A: store, dashboard, end-to-end test | Calibrate with known weights (1, 2, 5 kg); mount servo and reference weight |
| **H6 checkpoint 1** | All modules pass tests against mocks; A merges to `main` | Platform reads within ±20 g |
| H6–H12 | B flashes real ESP32; A wires serial bridge to store; C polishes verifier UI | Build and hide tamper rig; test self-check 20 times, log pass rate |
| **H12 checkpoint 2** | First real end-to-end: bag on scale to verified slip | Note drift and tolerance; tell B the numbers |
| H12–H18 | Fix tolerance, printer or OLED output, Marathi labels on the slip, judge-facing dashboard | Rehearse demo; one person sleeps 3 h |
| **H18 feature freeze** | Only bug fixes after this | Record backup demo video |
| H18–H24 | A tags release; README, architecture diagram, run instructions | Pitch rehearsal x3; prepare 3-min and 6-min versions |

The PS released on 13 Jan may change scope. Agent A re-plans the module list on 13 Jan and the team re-records nothing; only the pitch changes.

**What humans do by hand:** plywood platform and load-cell mounting, calibration, servo bracket, tamper rig, filming, pitching, talking to judges.

### d) Hardware and parts (rough INR, Dec 2026)

| Part | Qty | Rough cost | Where |
|---|---|---|---|
| ESP32 DevKit V1 | 2 (one spare) | ₹450 each | Robu.in, Robocraze, Amazon.in |
| HX711 module | 2 | ₹80 each | Robu.in |
| 50 kg half-bridge load cells + combinator board | 1 set of 4 | ₹350–450 | Robu.in, Robocraze |
| MG996R metal-gear servo | 1 + spare | ₹350 each | Robu.in |
| 1 kg calibration weight (steel) | 1 | ₹400–700 | Amazon.in, lab-supply shops |
| 58 mm TTL thermal printer + paper | 1 (optional) | ₹1,800–2,500 | Robu.in, Amazon.in |
| 0.96" OLED (I2C) | 1 | ₹200 | Robu.in |
| 433 MHz remote + relay module (tamper rig) | 1 | ₹300 | Robu.in, Amazon.in |
| Plywood (2 × 45 cm squares), screws, spacers | – | ₹400 | Local hardware shop |
| 5 V 3 A supply, buck converter, jumpers | – | ₹500 | Robu.in |
| **Total** | | **≈ ₹4,500–6,000** (₹1.5k without printer and spares) | |

Order by 18 Dec so the Round 1 video shows real hardware. Spares and wires can be bought at Lamington Road, Mumbai, on 27 Jan.

### e) The demo

**Timed script (3 minutes; stretch to 6 with the FRP section and Q&A-style detail)**

| Time | Action | Line |
|---|---|---|
| 0:00–0:20 | Hold up a printed headline | "A gang in Washim rigged cane scales with a remote. Farmers had no proof." |
| 0:20–0:50 | Judge places a bag on the scale; servo drops the reference weight; slip prints | "The scale tests itself on every weighing. This slip is signed." |
| 0:50–1:10 | Judge scans QR with their own phone; verifier shows VALID | "Anyone can check it." |
| **1:10–1:40** | **We press the hidden remote in a pocket; weigh again; slip prints TAMPER SUSPECTED** | "That was the trader's remote. The reference weight caught it." |
| 1:40–2:20 | Verifier: delivery date, FRP due date, a late payment shows interest owed | "The slip also starts the 14-day payment clock." |
| 2:20–3:00 | Cost and roll-out: cooperative mills, ₹1.5k retrofit | "It protects honest mills too." |

**The memorable moment:** the judge weighs their own bag, then sees the same scale shout TAMPER after a remote press.

**Fallbacks**
- Load cells drift: re-tare on stage, widen tolerance to ±30 g (pre-tested setting).
- Printer fails: slip and QR show on the OLED and the laptop.
- Venue Wi-Fi fails: the whole demo runs over USB serial to a laptop with a local verifier; no network needed.
- Hardware dies: backup video recorded at H18, plus the spare ESP32 pre-flashed.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Can't the trader tamper with the reference weight too? | The reference is sealed and its expected reading is signed into every slip; we also check zero drift on an empty platform. A tampered reference shows as a failing pattern across many slips. |
| HMAC needs a shared secret. Who verifies? | For the MVP the cooperative or the Sugar Commissionerate holds the key. Next step is Ed25519, so anyone can verify with a public key. |
| Why would a mill install this? | Cooperative mills face inquiry panels and flying squads; a self-testing scale is cheap proof of honesty. It retrofits existing weighbridges via the load-cell signal. |
| Does it scale to a 40-tonne weighbridge? | The logic is the same; a weighbridge needs a heavier reference (a known test mass or calibrated hydraulic load) instead of a servo. We show the method at bag scale. |
| Is 15% interest real? | The Sugar Commissioner warned mills of 15% interest on delayed FRP in 2025–26 (ChiniMandi). We show the rule as configurable. |
| Accuracy? | Show the logged numbers from H12: error in grams, self-check pass rate over 20+ trials. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| 13 Jan hardware PS does not fit | Re-map: the platform is a "trustworthy measurement" device; Agent A rewrites the module list on 13 Jan. Koyta Khata waits for the 26 Jan software PS |
| Load-cell drift and creep | Warm-up 10 min, tare before each weighing, tolerance tested in advance |
| Host sensitivity (sugar industry) | Frame as cooperative-mill transparency, not "mills cheat" |
| Fee to claim a PS | Budget for it; confirm amount after shortlisting |
| FRP rule details | Verify 14-day and 15% wording against the Sugarcane (Control) Order before the abstract |

---

## 3. Problem statement 2: Koyta Khata, advance-and-tonnage ledger for cane-cutter pairs

Theme: Farmer Empowerment (labour side) or Open Innovation. Council mean 6.2, originality 9 (freshest idea in the whole set). Best kept as the answer if the 26 Jan software PS touches harvest labour or logistics.

### a) Pitch in two sentences
Migrant cane-cutter pairs take advances from contractors and repay them in tonnes cut, but only the contractor keeps the account, so debts get inflated. Koyta Khata gives each pair an offline, voice-first ledger backed by mill-slip photos, so they can prove what they owe.

### b) Round 1 plan: abstract and 5–7 minute video

**Abstract outline**
1. Problem: 12–12.5 lakh cane-harvest labourers in Maharashtra, mostly migrants from Beed, Hingoli and Nanded (ChiniMandi); debt bondage through advances (Eco-Business).
2. Tie to agriculture: labour shortage delays harvest and crushing; fair accounts keep cutters coming back.
3. Solution: offline PWA, Marathi voice entry, mill-slip OCR, hash-chained ledger, dispute pack.
4. What is new: the worker holds the account, not the contractor.
5. Feasibility: phones only; open Marathi speech models as fallback.

**Video shot list (target 6:00)**

| Time | Shot |
|---|---|
| 0:00–0:45 | Hook: "₹18,000 still owed, says the mukadam. Is it?" Explain advances and tonnage repayment with a simple drawing |
| 0:45–1:45 | Who: cutter pairs, numbers, why records matter, sources on screen |
| 1:45–2:30 | Solution diagram: phone app, slip photo, voice entry, ledger, dispute pack |
| 2:30–4:30 | **Prototype:** photograph a sample mill slip, tonnes appear; speak a Marathi line ("aaj don ton tod") and an entry appears; show the hash chain breaking if someone edits an old entry |
| 4:30–5:20 | Reconciliation: contractor's claim vs ledger, dispute PDF generated |
| 5:20–6:00 | Roll-out: NGOs and cooperative mills, offline-first, close |

Mark sample slips as synthetic on screen.

### c) Agent build plan

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Ledger core | **A** | `Entry {id, prev_hash, hash, type: advance|tonnage|repayment|correction, amount_inr, tonnes, rate_inr_per_t, evidence_sha256, source: voice|ocr|manual, ts, signer}`; balance = advances − tonnes × rate − repayments; corrections never delete | Property tests: any edit to an old entry breaks the chain; balance matches hand-worked synthetic seasons |
| M1 Slip OCR + voice | **B** | `POST /extract/slip` (image to {slip_no, date, vehicle_no, net_t}); `POST /extract/voice` (audio to {intent, tonnes or amount}) using Bhashini ASR, fallback AI4Bharat IndicConformer, plus a small number parser for Marathi numerals | 30 self-made slip photos and 50 recorded Marathi phrases with labels; report field accuracy |
| M2 PWA + dispute pack | **C** | Offline-first PWA (IndexedDB, service worker), entry screens with big buttons and icons, reconciliation view, dispute PDF with slip thumbnails and hash list | Playwright tests offline; fixture ledgers |
| M3 Integration | **A** | Sync endpoint, contractor view, end-to-end tests | Simulated season of 120 entries |

**Timeline (24 h):** H0–H1 contracts and fixtures; H1–H7 modules against fixtures; **H7 checkpoint** (each module green); H7–H13 wire OCR and voice into the PWA, real phone tests; **H13 checkpoint** (full flow on a phone in airplane mode); H13–H18 dispute pack, Marathi UI review, polish; **H18 freeze**, backup video; H18–H24 rehearse.

**Humans by hand:** design and print 30 realistic sample slips; record Marathi phrases (find Marathi-speaking friends before the event; ask KJSCE volunteers at the venue to check wording); phone testing; pitch.

### d) Hardware and parts
- No hardware needed. Two Android phones the team owns; printed sample slips (₹200 printing).
- Optional stretch: ESP32 + RC522 RFID reader (₹450 + ₹150) as a cart tag. Skip unless the PS asks for hardware.
- Order early: **apply for Bhashini (ULCA) API access now**; lead time is uncertain. Download IndicConformer Marathi weights in advance.

### e) The demo

| Time | Action |
|---|---|
| 0:00–0:20 | "The mukadam says this pair still owes ₹18,000." |
| 0:20–1:00 | Phone in airplane mode: photograph a slip, tonnes added; speak in Marathi, entry added |
| **1:00–1:40** | **Reconciliation: ledger says ₹4,200, with every slip photo listed. Dispute pack PDF opens** |
| 1:40–2:10 | Edit an old entry on the server copy; the chain check turns red |
| 2:10–3:00 | Who rolls it out (NGOs, cooperative mills), cost (free app), next step |

**Memorable moment:** ₹18,000 claimed vs ₹4,200 proven, side by side.
**Fallbacks:** voice fails: typed entry with the same parser; OCR fails: pre-captured slip images; everything runs offline on the phone.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Is this agriculture? | Harvest depends on 12 lakh cutters; labour shortage delays crushing. Fair accounts keep the workforce. |
| Do cutters have smartphones? | Unverified; one phone per pair or per gang is the assumption. The design is icon-first and voice-first; NGO field staff can operate it. |
| What stops the pair faking entries? | Tonnage entries need a mill-slip photo; advances can be counter-signed by the contractor by QR. |
| Why not blockchain? | A hash chain gives tamper evidence without fees; sharing the latest hash by SMS anchors it. |
| Legal standing? | A dispute pack for labour officers and NGOs, not a court verdict. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Judges see labour as off-theme | Lead with harvest delays and labour shortage |
| No Marathi speaker in the team | Recruit reviewers now; typed fallback |
| Host sensitivity | Frame as fair-season tooling cooperative mills can adopt |
| Software PS (26 Jan) arrives two days before the sprint | Hold core ledger design ready; re-skin to the PS wording |

---

## 4. Checklists

**Pre-event (now to 27 Jan)**
- [ ] Register on Unstop; confirm fee rule, one or two abstracts, pitch length. Submit abstract + video by **27 Dec, 11:59 pm IST**.
- [ ] Order parts by 18 Dec; build and calibrate the platform before filming.
- [ ] Bhashini API application; Marathi model weights downloaded.
- [ ] 13 Jan: read the hardware PS; Agent A re-plans modules; send PS choice/fee if required. 26 Jan: read the software PS.
- [ ] Ask organisers whether pre-built hardware and starter code are allowed. If allowed, agents may prepare: repo template, CI, contracts, simulator. If unclear, bring only generic tooling and public libraries, and build product code at the event.
- [ ] **Tailscale:** all 3 laptops on one tailnet (free Personal plan), MagicDNS names `agent-a`, `agent-b`, `agent-c`; a bare git mirror on `agent-a` over SSH as a fallback to GitHub; `tailscale netcheck` tested on a phone hotspot.
- [ ] **Offline fallback:** AI coding agents need internet. Budget 10+ GB mobile data across two SIMs on different networks; if the tailnet fails, use the hotspot LAN by IP, or swap `git bundle` files on a USB stick.
- [ ] Each agent has a short brief file in the repo: its module, its contract, its tests, "do not edit outside your folder".
- [ ] Train/flight tickets, college ID, bonafide letters, power strip, extension cord.

**Day of**
- [ ] Arrive early; `tailscale netcheck`; test venue Wi-Fi and hotspots.
- [ ] Agent A pushes contracts in hour 1; checkpoints at H6, H12, freeze at H18.
- [ ] Log real accuracy numbers (grams, pass rate) for the pitch.
- [ ] Record the backup demo video at H18.
- [ ] Keep the on-stage demo on USB serial; never on venue Wi-Fi.
- [ ] Charge everything before each jury round; one person always at the table.

---

## 5. Which to lead with

**Lead with Kata-Sentinel.** It has the top council score (7.4), a physical "gotcha" demo that suits an Electronics-run panel with a Best Hardware award, and it maps onto the 13 Jan hardware PS drop. Keep **Koyta Khata** as the reserve: switch only if the 26 Jan software PS mentions harvest labour, logistics or farmer finance, or if a second abstract is allowed.
