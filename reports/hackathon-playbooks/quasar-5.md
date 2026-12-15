# Playbook: Quasar 5.0, VPPCOE & VA, Sion, Mumbai

Written 15 Dec 2026. Sources: `ps_verified.json`, `verification.md`, `council_decisions.md`, `mumbai_events.md`, `offline_india_events.md`, `winning_trends_judging.md`, `tailscale-mesh.md`. Rules and deadlines come mostly from one competing team's public repo (compostiq `HACKATHON-PLAN.md`) and a forwarded organiser message, because the official site and Unstop could not be fetched. **[unverified]** marks items to check by hand today.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([quasar-vppcoe.vercel.app](https://quasar-vppcoe.vercel.app/api/problems/pdf), [unstop.com](https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406)). Where this block and the sections below disagree, this block wins.

- **The Vibration statement (PS04) is "Vibration-Powered Supply for Low-Energy Truck Electronics":** harvest truck-like vibration (piezo or electromagnetic), condition and store it in a supercapacitor or battery, and deliver a regulated 3.3 V to a load under 20 mA. Required tests: variable vibration, repeatability, and ride-through after vibration stops, plus a BOM and an energy budget. **Dhoka-Dhwani (building health) does not answer it and is flagged.** Re-scope it to an energy-harvesting build or drop it before the 25 Dec deck.
- **PS02 Waste Management is a specific "CompostIQ" build:** a smart dustbin and composting unit for a housing society, with separate wet and dry bins, a unique batch ID, HX711 load-cell weighing, moisture and temperature sensing, automated stirring and output prediction. Thud-Check must be pitched as one module inside that system.
- Live counts on quasar-vppcoe.vercel.app, 15 Dec: PS01 FinTech 100/100 (full), PS02 27/100, PS03 EdTech 100/100 (full), PS04 21/100. The PS05 Design & Branding count was not shown.
- Unstop: register by **21 Dec 2026, 11:59 PM**; PPT round to **25 Dec, 11:59 PM**; online PPT presentation 21–30 Dec; final 23–24 Jan. Teams 2–4, free. Prize ₹30,000 per PS (cheque).
- Terms (20 Oct 2026): open to students and working professionals; judged on innovation, problem understanding, technical feasibility, implementation, impact and presentation quality. The "AI-written content banned" rule was not found on the official pages read today: check the PPT template.


**Replacement picks (written 15 Dec, after the PS PDF was read).** These supersede Dhoka-Dhwani and the stand-alone Thud-Check in every section below.
- **Kampan-Power (PS04):** a magnet-and-coil cantilever whose tip mass a servo moves to re-tune resonance to the truck's dominant frequency (truck spectra are wideband and low-frequency; patents cite about 5–40 Hz). Then a BQ25570-class harvester IC, a supercap and a 3.3 V LDO feed a duty-cycled logger under 20 mA. The demo is a fixed-versus-tuned sweep plus a ride-through timer. The hook is AIS-140 trackers, mandatory on new commercial vehicles ([Wikipedia](https://en.wikipedia.org/wiki/Automotive_Industry_Standard_140), [Fleetx](https://blog.fleetx.io/blog-ais140-guide/)).
- **CompostIQ with Thud-Check intake (PS02):** build every PS02 essential first (bins, HX711 batch IDs, probes, stirrer, dashboard), then add the drop-sound and density check that rejects contaminated bags before weighing.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Organiser | Vasantdada Patil Pratishthan's College of Engineering & Visual Arts (VPPCOE & VA), Sion, Mumbai. Contact quasar@pvppcoe.ac.in |
| Format | 36-hour offline final on campus, **23–24 Jan 2027** (present, get feedback, improve, final evaluation) |
| Problem statements | Five fixed PS at **₹30,000 each**: PS01 FinTech collections (**full**), **PS02 Waste Management (CompostIQ smart dustbin + composting unit)**, PS03 EdTech placement (**full**), **PS04 Vibration energy harvesting for truck electronics (3.3 V, <20 mA)**, PS05 Design & Branding. |
| Registration | **Closes 21 Dec 2026, 11:59 PM IST** (Unstop, confirmed 15 Dec). |
| PPT submission | **1–25 Dec 2026, 11:59 pm IST.** First 100 PPTs per PS, first come first served. On 11 Dec, PS02 had about 14–18 |
| Round 1 | Online **5-minute PPT presentation, 20–30 Dec**; results **1–2 Jan** |
| Team size | **2–4** (trio fits) |
| Fee | Free |
| Deck rules | **Slide 0 + exactly 5 slides.** 1–2 minute pitch video link on slide 5 (Unstop says optional). File name `teamname_PSnumber_projectname`. **AI-generated PPT content prohibited; references required** |
| Judging criteria (no weights) | Innovation; Problem understanding; Technical feasibility; Implementation; Potential impact; Presentation quality. Round 1 asks for relevance, impact, engineering approach, technical feasibility and technologies involved |

**Go / no-go: CONDITIONAL.**
- Clash: KAIROS (Chennai) and DevQuest (Bengaluru) in the same window. The council prefers KAIROS (8.2 + 6.4) and says "Quasar if the PPT is already in".
- Argument for Quasar: Agri-Tech KJSCE is in Mumbai on 28–29 Jan, so Quasar + Agri-Tech is **one Mumbai trip** (arrive 22 Jan, leave 30 Jan) with shared load-cell hardware.
- Decide by **20 Dec**. If GO: register by 21 Dec, submit the PPT well before 25 Dec (the cap is first come first served).
- Today: check the PS02 and Vibration PS counts on Unstop, and download the "All statements" PDF to read the Vibration PS text.
- Unresolved: whether pre-built hardware may be brought to the final. Email the organisers.

---

## 2. What wins here

**How judging works**
- Six named criteria, no weights. Two of them (Problem understanding, Presentation quality) are won on slides and talk, not code.
- Round 1 is a 5-minute online talk over your 5 slides. The final is iterative: present early, take feedback, show you acted on it.

**What the format rewards**
- **A tight 5-slide argument** with references on every claim. Five slides force one idea per slide.
- **Human-written slides.** AI-generated PPT content is banned. **Agents must not write slide text, speaker notes or slide images.** Humans write and design every slide. Agents may build the prototype; real measurements and photos from that prototype are fair to show. If in doubt, ask the organisers in writing.
- **Evidence that the build is feasible:** a photo of a working breadboard and a first measurement beat a polished render.
- **At the final:** a live unit that responds to a judge's action, plus a visible improvement after the feedback round.

**What to avoid at this event**
- Camera-based "smart bin" classifiers and fill-level bins (the default PS02 answer; CompostIQ is already in PS02 with a compost unit and "Batch Passport").
- A generic "MPU6050 + threshold = building alarm" for the Vibration PS.
- Any slide that looks AI-written: generic phrasing, stock AI images, no references.
- Missing the file-name format or using 6 slides.

---

## 3. Problem statement 1: Thud-Check (PS02 Waste Management)

Wing-level wet-waste contamination by drop sound and density. Sharpened from Segregation Scorecard (council 6.4), which failed the single-prompt test as a camera classifier.

### a) Pitch in two sentences
Housing societies must compost wet waste on site, but plastic and glass inside closed bags ruin the compost, and no one can tell which wing is responsible. Thud-Check is a chute station that listens to and weighs each closed bag as it drops, scores contamination without a camera, and sends each wing a weekly scorecard.

### b) Round 1 plan: slide 0 + 5 slides (written by humans), 5-minute talk

| Slide | Content | Talk time |
|---|---|---|
| 0 | Title, team name, college, PS02, file name `teamname_PS02_ThudCheck` | 0:00–0:15 |
| 1 Problem and user | Societies must segregate and compost on site (cite SWM Rules 2016 and BMC bulk-generator rule **[verify threshold before submitting]**); closed bags hide plastic and glass; committees cannot see which wing | 0:15–1:10 |
| 2 Solution | One photo or hand-drawn sketch of the chute station; "no camera, no opening bags"; per-wing score | 1:10–2:00 |
| 3 Engineering approach | Block diagram: piezo + load cell (impact pulse and weight), I2S microphone (sound), time-of-flight sensor (bag height for density), ESP32, classifier, scorecard, nudge. Technologies listed | 2:00–3:00 |
| 4 Feasibility | Photo of our breadboard, a real impact waveform of a clean bag vs one with a glass jar, parts cost (≈ ₹4k), 36-hour build plan | 3:00–4:00 |
| 5 Impact and references | Who installs it (society committee, composter vendors), what it changes (cleaner compost, fair per-wing feedback), roadmap; **references list**; link to 1–2 minute video | 4:00–5:00 |

Rules for the deck: plain fonts, our own photos and diagrams, a reference under every number, no AI-written text. Rehearse to 4:45.

**1–2 minute video:** one take of the prototype dropping a clean bag and a contaminated bag, with the waveforms side by side on the laptop. Spoken by a teammate.

### c) Agent build plan

**Sensor note:** the HX711 samples at most 80 Hz, too slow for an impact pulse. Use a piezo disc on the landing plate (ESP32 ADC at 4–8 kHz) for the impact, the HX711 for settled weight, and the INMP441 at 16 kHz for sound.

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Spec, dataset format, evaluation | **A** | `contracts/drop.schema.json`: {drop_id, wing_id, ts, piezo[] (8 kHz, 400 ms), audio_wav_path, weight_g, height_mm, label?}; `contracts/score.schema.json`: {drop_id, p_contaminated, class: clean|plastic|glass, wing_id}; evaluation = grouped cross-validation by recording session, report precision/recall per class | Synthetic drop generator (damped sinusoids + noise; glass = sharper, higher-frequency peak) for pipelines before real data exists |
| M1 Firmware | **B** | ESP32 detects a drop (piezo threshold), captures windows from piezo, mic and ToF, reads settled weight, sends one JSON + WAV per drop over USB serial or HTTP to `agent-a`; wing chosen by a button or NFC card of the wing's collector | Host-side tests of the trigger and framing; replay of recorded drops |
| M2 Classifier, scorecard, nudge | **C** | Features (impact peak, decay time, spectral centroid, MFCCs, weight/height density proxy) to gradient-boosted trees; weekly per-wing scorecard page; nudge message via a Telegram bot (WhatsApp Business API needs Meta approval, so show WhatsApp as a mock unless approved) | Trains on synthetic data first, then the real labelled drops |
| M3 Integration | **A** | Ingest service, storage (SQLite), live dashboard showing each drop's waveform and score | End-to-end on replayed drops |

**Data collection (humans):** 150–300 labelled drops of closed bags with known contents (clean wet waste; with soft plastic; with a sealed glass jar wrapped in cloth). Record across two sessions so evaluation is honest. Ask organisers whether data recorded before the event may be used; if not, record 150 drops at the venue in hours 6–10.

**36-hour timeline**

| Hour | Agents | Humans |
|---|---|---|
| H0–H2 | A: contracts, synthetic generator, eval harness | Build chute (PVC pipe or plywood funnel over a landing plate with piezo and load cell) |
| H2–H8 | B: firmware vs replay; C: features and model on synthetic data; A: ingest and dashboard | Wire sensors; test triggers |
| **H8 checkpoint 1** | Modules pass contract tests; real drops arriving | First 20 real drops recorded |
| H8–H14 | C retrains on real data; A wires live scoring | Record 150+ labelled drops in two sessions |
| **H14 checkpoint 2** | End-to-end live: drop to score to dashboard; first precision numbers | **Present to judges in the feedback round** |
| H14–H24 | Act on feedback; scorecard and nudge; robustness (double drops, noise) | Sleep in shifts; more drops of hard cases |
| **H24 checkpoint 3** | Retrain with full data; freeze model | Record backup video |
| H24–H30 | Bug fixes only; README; honest accuracy table | Hand-write final slides if required; rehearse |
| H30–H36 | Release tag; dashboard in kiosk mode | Final evaluation |

**Humans by hand:** chute build, all labelled drops, final slides, the pitch.

### d) Hardware and parts

| Part | Qty | Rough cost | Where |
|---|---|---|---|
| ESP32 DevKit | 2 | ₹450 each | Robu.in, Robocraze |
| Piezo discs (27 mm) | 5 | ₹20 each | Robu.in |
| HX711 + 10 kg bar load cell | 1 + spare | ₹350 | Robu.in |
| INMP441 I2S microphone | 2 | ₹300 each | Robu.in, Robocraze |
| VL53L1X time-of-flight sensor | 1 | ₹700–900 | Robu.in, Robocraze |
| Chute: 4" PVC pipe 1 m, plywood plate, brackets | – | ₹600 | Local hardware shop; Lamington Road for spares |
| Push buttons or RC522 NFC reader + cards (wing ID) | 1 | ₹200 | Robu.in |
| Test bags, cloth-wrapped glass jar, plastic wrappers | – | ₹200 | Local |
| **Total** | | **≈ ₹4,000–5,000** | |

The load cell and ESP32 can be shared with the Agri-Tech build (different topic, same wiring). Order INMP441 and VL53L1X by 18 Dec.

### e) The demo

| Time | Action | Line |
|---|---|---|
| 0:00–0:20 | Show a closed black bag | "You can't see inside. Neither can a camera." |
| 0:20–0:50 | Drop a clean bag (Wing A selected); waveform and score: CLEAN | "It hears and weighs the bag." |
| **0:50–1:30** | **Judge picks a bag (secretly holding a wrapped glass jar and wrappers), presses Wing B, drops it: score falls, Wing B flagged, nudge arrives on a phone** | "Wing B gets a message, not a fine." |
| 1:30–2:15 | Weekly scorecard for all wings | "The committee sees trends, not blame." |
| 2:15–3:00 | Honest accuracy table (precision per class, by session) and cost | "We know where it fails: soft plastic." |

**Memorable moment:** a judge drops a mystery closed bag and the station calls out what is hidden inside.
**Fallbacks:** classifier unsure: show raw waveforms (glass spike is visible to the eye); network down: everything runs on one laptop over USB; Telegram down: nudge shown on the dashboard; hardware fails: backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Accuracy on soft plastic? | Show the real number honestly; soft plastic is the hardest case. Glass and hard plastic are reliable. Next step: more training drops per society. |
| How do you know which wing? | Each wing's housekeeping collector taps their NFC card (or presses the wing button) before tipping that wing's bags. |
| Why not a camera? | Bags are closed; opening them is unhygienic and a privacy issue. |
| Cost per society? | ≈ ₹4–5k parts; one station per compost unit. |
| Isn't this just a smart bin? | Smart bins measure fill level. We judge contamination inside closed bags, which no bin does. |
| What does the committee do with it? | Weekly wing scorecard and a friendly nudge; repeated issues trigger a housekeeping talk. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| PS02 cap fills | Submit by 20 Dec |
| AI-content rule breached by accident | Humans write all slides; agents never touch the deck |
| Soft-plastic accuracy low | Report it; demo with glass and hard plastic; say what more data would fix |
| Pre-built hardware not allowed | Bring parts, not an assembled chute; rehearse a 2-hour assembly |
| BMC threshold unverified | Cite SWM Rules 2016 and the BMC order directly before the deck |

---

## 3. Problem statement 2: Dhoka-Dhwani (Vibration PS)

Tenant-owned building-health evidence for C1 disputes. Sharpened from a tilt monitor (council 5.4). **Read the Vibration PS text in the PDF first; only submit this if it fits.**

### a) Pitch in two sentences
In Mumbai, tenants and landlords file conflicting structural audits over "C1 dangerous" tags, and nobody has continuous data on whether a building is actually degrading. Dhoka-Dhwani is a column-mounted node that tracks the building's natural frequency, tilt and crack growth, and gives tenants signed daily evidence for BMC's Technical Advisory Committee.

### b) Round 1 plan: slide 0 + 5 slides (written by humans)

| Slide | Content |
|---|---|
| 0 | Title, team, Vibration PS number, file name `teamname_PSxx_DhokaDhwani` |
| 1 Problem and user | Conflicting C1 audits, tenants contesting tags in court (Free Press Journal, two cases); quote the PS wording |
| 2 Solution | Node on a column; three signals: natural-frequency drift, tilt, crack width; signed records; evidence report |
| 3 Engineering approach | Accelerometer sampling and FFT on ESP32, peak tracking, temperature compensation, drift detection, HMAC signing; technologies |
| 4 Feasibility | Photo of our model frame and node; a real spectrum showing the frequency drop when a brace is removed; cost |
| 5 Impact and references | Tenants, housing societies, TAC; "evidence, not certification"; roadmap; references; video link |

### c) Agent build plan

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Signal spec + synthetic generator | **A** | `contracts/record.schema.json`: {node_id, day, f1_hz, f1_conf, tilt_mrad_x/y, crack_mm, temp_c, seq, sig}; generator of building-mode signals (ambient noise exciting a 2–8 Hz mode, slow stiffness loss, temperature effect) | Known injected drift must be detected |
| M1 Firmware | **B** | Sample accelerometer at 100–200 Hz, 4096-point FFT windows, peak pick with averaging, tilt from gravity vector, slide-pot crack gauge, DS18B20 temperature, signed record every N minutes (every minute in demo mode) | Host tests on synthetic signals; hardware on model frame |
| M2 Drift detector, dashboard, report | **C** | CUSUM on temperature-corrected f1, thresholds for tilt and crack; dashboard; PDF evidence report with signature verification and plots | Synthetic series with and without drift; false-alarm rate reported |
| M3 Integration | **A** | Ingest, storage, verification service, end-to-end | Replay of a recorded week compressed to minutes |

**The model building (humans):** a 3-storey shear frame of acrylic floors on threaded rods (about 40 cm tall) with removable diagonal braces. Removing a brace lowers stiffness, so the natural frequency drops (aim for about 5–10%).

**36-hour timeline:** H0–H2 contracts and generator; H2–H8 modules on synthetic data; **H8 checkpoint** (node streams real spectra from the frame); H8–H14 drift detection live; **H14** feedback round with judges; H14–H24 act on feedback, report generator; **H24 freeze**, backup video; H24–H36 polish, rehearse.

### d) Hardware and parts

| Part | Qty | Rough cost | Where |
|---|---|---|---|
| ESP32 DevKit | 2 | ₹450 each | Robu.in |
| ADXL355 module (low noise; order early, may need Mouser/element14 India) | 1 | ₹3,500–5,000 | Mouser India, element14, DigiKey India |
| MPU6050 / ADXL345 (fallback, fine for the model frame) | 2 | ₹150–250 each | Robu.in |
| 10 kΩ slide potentiometer (crack gauge) | 2 | ₹150 each | Robu.in |
| DS18B20 temperature sensor | 1 | ₹100 | Robu.in |
| Acrylic sheets, M6 threaded rods, nuts, brace strips | – | ₹800–1,000 | Lamington Road, local hardware shop |
| **Total** | | **≈ ₹2,500 (MPU6050) to ₹7,000 (ADXL355)** | |

Order the ADXL355 by 18 Dec; overseas stock can take 1–2 weeks.

### e) The demo

| Time | Action |
|---|---|
| 0:00–0:20 | "Two audits, two answers. Tenants have no data." |
| 0:20–0:50 | Model frame on the table; live spectrum, steady peak |
| **0:50–1:30** | **Judge removes a brace; peak drops about 6%; drift alarm fires; a signed evidence report is generated** |
| 1:30–2:10 | Crack gauge slider moved 0.5 mm; tilt shown; report verified by signature |
| 2:10–3:00 | "Evidence, not certification", who installs it, cost |

**Memorable moment:** the judge loosens one brace and the building's "voice" drops in pitch on screen.
**Fallbacks:** ambient excitation too weak on the table: tap the frame (impulse test); sensor fails: MPU6050 spare; all local over USB; backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Can a MEMS sensor see a real building's mode? | Low-noise sensors (ADXL355 class) are used for ambient modal tracking; cheap MEMS may not be enough. Our model proves the method; the real node uses the low-noise sensor. |
| Temperature changes frequency too. | We log temperature and correct for it before drift detection. |
| Is this a safety certificate? | No. It is continuous evidence for the TAC and engineers. |
| Who pays? | Tenant associations, housing societies, or a BMC pilot in buildings with disputed tags. |
| Why signed records? | So neither side can claim the data was edited. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Vibration PS text does not fit | Read the PDF today; if no fit, submit only Thud-Check |
| MEMS noise floor | ADXL355 ordered early; be honest in Q&A |
| Legal and safety claims | Never say "safe"; say "evidence" |
| Model too stiff to show drift | Tune brace design before the event |

---

## 4. Checklists

**Pre-event**
- [ ] **Today:** check PS02 and Vibration counts on Unstop; download and read the PS PDF.
- [ ] **By 20 Dec:** decide Quasar vs KAIROS; register (closes 21 Dec); submit PPT before the cap fills (deadline 25 Dec, 11:59 pm IST).
- [ ] Humans write all slides and references. Agents do not touch the deck.
- [ ] Book a 5-minute online presentation slot (20–30 Dec); test screen sharing.
- [ ] Order sensors by 18 Dec; record first waveforms for slide 4.
- [ ] Email organisers: pre-built hardware allowed? Data recorded before the event allowed? Starter code allowed?
- [ ] If allowed, agents prepare: repo template, CI, contracts, synthetic generators. If not, bring only generic tooling.
- [ ] **Tailscale:** three laptops on one tailnet, MagicDNS `agent-a/b/c`, bare git mirror on `agent-a`, MQTT or HTTP ingest reachable by name; `tailscale netcheck` on a phone hotspot.
- [ ] **Offline fallback:** coding agents need internet; carry two SIMs on different networks and 10+ GB data; USB stick for `git bundle` swaps; demo runs over USB serial on one laptop.
- [ ] Book Mumbai travel; if also doing Agri-Tech, plan one trip 22–30 Jan.

**Day of**
- [ ] `tailscale netcheck`; agree checkpoints H8, H14 (feedback round), H24 freeze.
- [ ] Record labelled data early; log accuracy honestly.
- [ ] Bring visible proof of acting on judge feedback to the final evaluation.
- [ ] Backup video at H24; spare ESP32 pre-flashed.

---

## 5. Which to lead with

**Lead with Thud-Check (PS02).** Its PS text is known and asks for a housing-society unit, PS02 had spare places, the build reuses load-cell skills, and the demo (a judge drops a mystery closed bag) is strong. **Dhoka-Dhwani** goes in only if the Vibration PS text fits and the team can submit a second PPT. If only one PPT per team is allowed, submit Thud-Check.
