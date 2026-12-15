# MICROHACK'27 playbook (Microchip Centre for Edge and Embedded Intelligence, Chennai)

Written 15 Dec 2026. Sources are `ps_verified.json`, `tn_events_b.md`, `council_decisions.md`, `verification.md` and `winning_trends_judging.md`, plus web searches run today. The official site (microhack27.github.io) could not be opened from this sandbox. Anything marked **(unverified)** needs checking before you rely on it.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([internshala.com](https://internshala.com/competitions/microhack-27-national-hackathon/)). Where this block and the sections below disagree, this block wins.

- **No official page found** (not on Unstop, Devfolio or Devpost; no SRM Easwari page found). The Internshala listing is the only source: SRM Easwari Engineering College, Geetham Auditorium; registration closes 23 Jan 2027; hackathon 25 Feb; winners 27 Feb; teams 2–4; free; Microchip dev kits as prizes.
- Domains on Internshala: Industry 5.0 & smart manufacturing, automotive embedded systems, medical imaging & intelligent healthcare. Facts stay **unverified** until an official page appears.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Organiser | "MICROCHIP – Centre for Edge and Embedded Intelligence" (centre inaugurated 5 Sep 2026) |
| Host and venue | An Internshala listing says **SRM Easwari Engineering College, Geetham Auditorium, Chennai** **(unverified; earlier searches did not confirm it)** |
| Format | National-level, **36 hours**, offline. A working prototype is expected. |
| Registration | Opened 10 Nov 2026. Closes **23 Jan 2027**. The official FAQ gives 23 Jan and another section gives 25 Feb, so treat **23 Jan** as binding. Time not published; aim for 22 Jan. |
| Round 1 | No separate abstract round is confirmed. Expect PS selection at registration, possibly a short abstract **(unverified)**. Prepare the abstract below anyway. |
| Hackathon | Starts **25 Feb 2027**. Winners announced **27 Feb 2027** (Internshala). |
| Team size | 2–4 (Internshala). The trio fits. |
| Fee | Free (Internshala and the earlier listing). |
| Prize | Microchip development kits and other prizes. No cash amount found. |
| Tracks | AI & ML, IoT & Embedded Systems, Cybersecurity |
| Published problem statements | Under Automotive Embedded Systems: an **intelligent BMS for EVs** and a **secure automotive ECU with an in-vehicle IDS**. The Internshala listing also names **Industry 5.0 / smart manufacturing** and **medical imaging / healthcare** domains, and a motor sensor data-acquisition statement appeared in one summary. |
| Judging | No criteria published. |

**Go/no-go**
- **Clashes:** none in our calendar. It comes after HACK 2027 (18–19 Feb), leaving 5 days to reset hardware.
- **Eligibility:** students, teams of 2–4, free.
- **Verdict: GO.** Register by 22 Jan and choose an official PS. Re-read the full PS text as soon as you can open the site, because the domain list has grown.

---

## 2. What wins here

**How judging works (inferred)**
- No rubric is published. A Microchip-branded centre will almost certainly reward:
  1. **Fidelity to the official problem statement.** Mirror its wording in the abstract and slides.
  2. **A working embedded prototype.** The listing says it is required.
  3. **Real edge intelligence:** a model running on the MCU, not only in the cloud.
  4. **Sensible use of Microchip silicon:** MCP2515 CAN controller, ATECC608 secure element, and PIC, AVR or SAM MCUs if available.
- **Likely judges:** Microchip engineers and centre faculty. Expect hard questions on timing, signal integrity, security keys and power. They will look at your wiring and your oscilloscope traces.
- **Rounds:** probably mentor check-ins during the build and a final demo at your table or on stage **(unverified)**.

**What the format rewards**
- **Abstract or registration form:** state the PS ID and title, a one-paragraph approach, the block diagram, and the parts list. Name the Microchip parts explicitly.
- **Live demo:** a physical bench (wires, a needle, LEDs) beats screen-only demos at an embedded event.
- **Repo:** include firmware with a README, pinout and build instructions. Embedded judges may open it.
- **Video:** not confirmed. Record a 60–90 s backup anyway.
- **Pitch:** plan 3 minutes of pitch, 3 minutes of demo and 4 minutes of Q&A until confirmed.

**What to avoid at this event**
- A timing-only CAN IDS trained on the HCRL dataset. About 20 teams will bring exactly that. Use HCRL only as a baseline.
- SoC estimation on the NASA dataset as the main BMS feature. That is the naive answer.
- **Li-ion cells on the bench.** This is a venue safety risk. Use a simulated pack.
- Cloud-only ML. Show at least one model or rule running on the MCU.
- Claiming "secure" without saying where the keys live. Answer: in the ATECC608.

---

## 3. Problem statements

### PS 1: CAN-Guard, an in-vehicle IDS with sender fingerprinting (official PS: secure automotive ECU with in-vehicle IDS)

#### a) Pitch (two sentences)
CAN frames carry no sender authentication, so any compromised node can spoof "vehicle speed", and timing-based detectors miss a well-timed spoof. CAN-Guard fingerprints *which physical ECU* sent each frame from the analogue shape of its voltage edges, quarantines impostors, and adds ATECC608 message authentication on safety-critical IDs.

#### b) Round-1 abstract and slide plan

**Abstract (about 200 words):** the PS title verbatim, then the problem (unauthenticated CAN, spoofed critical IDs), approach (three ESP32 + MCP2515 nodes, a timing and entropy IDS on the MCU, a voltage-edge fingerprint per sender, an ATECC608 MAC on critical IDs), the demo (spoofed speed held off), and a parts list.

**Slides**

| # | Slide | Content |
|---|---|---|
| 1 | Title | "CAN-Guard: catch the ECU that's lying". The official PS ID and title. |
| 2 | Problem | No authentication on CAN, so a single compromised telematics or OBD dongle can spoof any ID. Cite HCRL Car-Hacking research. Be honest: no India-specific incident is sourced. |
| 3 | Why timing IDS isn't enough | Graph: a spoof injected at the legitimate period slips past timing-only detection. |
| 4 | Our approach | Three layers: (1) timing and payload entropy model, TFLite Micro on an ESP32; (2) voltage fingerprint of the sender; (3) ATECC608 MAC on critical IDs. |
| 5 | Voltage fingerprint | A scope trace of dominant-bit edges from two different nodes, with features: dominant level, rise time, overshoot. |
| 6 | Bench architecture | Engine node, dashboard node (servo speedometer), attacker node, and an IDS tap node. Bus speed lowered to make edges measurable. |
| 7 | Microchip silicon | MCP2515 CAN controller, ATECC608 secure element; optionally a PIC or SAM node if kits are available. |
| 8 | Evaluation plan | Detection rate and false-positive rate on spoof, fuzzy and DoS attacks; HCRL as a baseline comparison. |
| 9 | Team and timeline | Roles; 36-hour plan. |

#### c) Agent build plan

**Bench design:** a 3-node CAN bus at **50–125 kbps**. Lower is easier for edge capture; start at 125 kbps and drop to 50 kbps if the ADC cannot resolve edges.
- Node E (engine) sends speed `0x0C0` every 20 ms and RPM `0x0C1`.
- Node D (dashboard) drives the servo needle from `0x0C0`.
- Node X (attacker) can inject speed = 140 at the correct period, fuzz, or flood.
- Node G (guard/IDS) listens through its MCP2515 and samples the CAN_H–CAN_L differential through an op-amp into a fast ADC.

**Modules and contracts**

| Module | Owner | Contract |
|---|---|---|
| M0 Frame spec and attack scripts | Agent A | `contracts/can_ids.yaml`: IDs, periods, payload layout, MAC truncation (4 bytes in the last data bytes, or a follow-up frame), plus attack scenarios as YAML |
| M1 Node firmware (E, D, X) | Agent B | Arduino/ESP-IDF + MCP2515 library. Serial command interface on the attacker: `ATTACK spoof 0x0C0 140 period=20` |
| M2 Edge capture | Agent B | Node G: ADC DMA capture triggered on SOF. Outputs `edge_features {id, t, v_dom, t_rise, overshoot, ringing}` over serial or UDP |
| M3 Timing and entropy IDS | Agent C | Per-ID inter-arrival and payload-entropy model trained in Python, exported to TFLite Micro or a plain C lookup table. Output: `alert {id, type, score}` |
| M4 Fingerprint classifier | Agent C | Enrol each legitimate sender (200 frames). Classify with nearest-centroid or SVM on edge features, then check "is the sender of ID 0x0C0 the enrolled engine node?" |
| M5 ATECC608 MAC | Agent A | HMAC-SHA256 truncated, with a key slot per node and a counter for replay protection. The dashboard rejects frames with a bad MAC. |
| M6 Quarantine and dashboard | Agent A | Node G sends an error frame or a "quarantine" broadcast. The laptop dashboard shows a live bus log, alerts and the fingerprint scatter plot. |
| Simulators | Agent A first | `python-can` with a `virtual` bus and `vcan0` on Linux: replay HCRL traces and synthetic attacks. A synthetic edge-feature generator per node, used until the hardware is ready. |

**Order**
1. A delivers M0 plus vcan simulators (H0–H3).
2. B flashes E, D and X (D's needle moving by about H6), then builds the edge-capture node.
3. C trains M3 on vcan traffic and HCRL, and builds M4 against synthetic features, then retrains on real captures.
4. A builds M5 (ATECC608 provisioning is fiddly, so start early) and the M6 dashboard.

**Test strategy**
- vcan replay tests: each attack scenario must raise the expected alert within 100 ms, and normal traffic must raise zero alerts over 10 minutes.
- Hardware-in-loop: a scripted run of 20 attacks per type, reporting a confusion matrix.
- Fingerprint test: enrol on run 1, test on run 2 after unplugging and replugging (robustness).
- MAC test: valid frames are accepted; replayed, modified and wrong-key frames are rejected.

**Integration checkpoints (36 h, H0 = kickoff 25 Feb)**

| Time | Checkpoint |
|---|---|
| H0–H3 | Repo, contracts, vcan simulators, Tailscale check |
| H3–H10 | Bus wired (humans); nodes flashed; needle follows speed; IDS on vcan |
| **H10** | **Checkpoint 1:** the attacker spoofs on the real bus and the needle jumps (the "problem" demo works) |
| H10–H20 | Edge capture working; fingerprint enrolment; timing IDS ported to the MCU |
| **H20** | **Checkpoint 2:** the IDS catches the spoof live and names the sender |
| H20–H28 | ATECC608 MAC on 0x0C0; quarantine; dashboard; robustness tests |
| **H28** | **Checkpoint 3:** feature freeze; backup video |
| H28–H36 | Results slide, rehearsal, spares check |

**What humans do by hand:** wire the bus (twisted pair, 120 Ω at both ends), tune the transceivers, build the op-amp front end, probe with the scope or logic analyser, mount the servo dial, rehearse the pitch.

#### d) Hardware and parts (rough INR)

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| ESP32 DevKit | 5 (4 + spare) | 400–500 each | Robu.in, Robocraze |
| MCP2515 + TJA1050 CAN module (8 MHz crystal; note 3.3/5 V quirks) | 6 (4 + 2 spare) | 200–350 each | Robu.in, Amazon.in |
| ATECC608A/B breakout (Adafruit or SparkFun clone) | 3 | 800–1,500 each | Robu.in, element14/Mouser India |
| Raspberry Pi Pico (500 ksps ADC, for edge capture if the ESP32 ADC is too slow) | 2 | 350–450 | Robu.in |
| Op-amp differential front end (e.g. MCP6002 or INA-type board) | 2 | 100–300 | Robu.in |
| SG90/MG90 servo + printed dial | 1 | 150–250 | Local |
| 120 Ω resistors, twisted pair, breadboards, 5 V supply | — | 400 | Local / Ritchie Street (Chennai) |
| USB logic analyser 24 MHz 8-ch | 1 | 600–900 | Robu.in |
| DSO138 or a USB scope (optional, helps a lot) | 1 | 1,500–5,000 | Robu.in |
| **Total** |  | **about ₹8,000–14,000** | |

**Order now:** the ATECC608 breakouts (stock is patchy), spare MCP2515 modules, and the Pico. Test the ESP32-to-MCP2515 SPI link at home, because some modules need 5 V for the TJA1050 and a level-safe SPI connection.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "This needle is a car's speedometer, fed by the engine ECU over CAN. Watch what one hacked dongle can do." |
| 0:30–1:15 | IDS off. The attacker spoofs speed = 140 at the correct period, and the needle jumps to 140 while the "car" sits still. |
| 1:15–2:30 | **Memorable moment:** IDS on, the same attack runs. The needle holds steady, and the dashboard says: "0x0C0 sent by unknown ECU (fingerprint mismatch: not ENGINE). Quarantined." A timing-only baseline on the side panel misses it. |
| 2:30–3:15 | Show the fingerprint scatter plot: three tight clusters, one per node. |
| 3:15–4:00 | MAC layer: a replayed or modified frame is rejected by the dashboard node through the ATECC608 check. |
| 4:00–5:00 | Results (detection and false-positive rates), cost, limits, next step. |

**The single memorable moment:** the needle that jumped to 140 a minute ago stays steady under the same attack, and the screen names the impostor.

**Fallbacks**
- The fingerprint misbehaves on the venue power supply: run on a battery bank (cleaner ground), or show the recorded captures and keep the timing IDS plus MAC live.
- A transceiver dies: swap in a spare module (bring two).
- The laptop dashboard fails: Node G's OLED or LED plus serial log still shows the alert.
- Everything fails: the backup video from H28.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Does voltage fingerprinting work across temperature and ageing? | Published work (e.g. Viden and Scission-style research) shows drift. We re-enrol periodically and combine the fingerprint with the timing model, so either layer can flag. |
| Your nodes use different modules, so isn't that cheating? | Real ECUs differ in transceivers and harness length too. We show the clusters on the *same* module type and are honest about the margin. |
| Why not just CAN-FD with SecOC? | SecOC needs key distribution across every ECU and costs bandwidth. Our MAC protects critical IDs only, and the fingerprint covers legacy ECUs that can't be updated. |
| What bus speed? Real cars run 500 kbps. | Our ADC limits us to 125 kbps on the bench. Production would use a faster ADC or a transceiver-side comparator. The method carries over. |
| Where are the keys? | In ATECC608 slots, never exposed to firmware, with counter-based replay protection. |
| False positives on a real car? | Zero over 10 minutes of normal traffic on our bench. Real validation needs ORNL ROAD-style captures. |

#### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| ESP32 ADC too slow or noisy for edges | Pico ADC, a lower bus speed, averaging over many edges per frame |
| MCP2515 crystal mismatch (8 vs 16 MHz) | Set the crystal in the library config; bring spares |
| ATECC608 provisioning locks a chip wrongly | Practise on one chip at home; keep spares; prepare a software HMAC fallback, clearly labelled |
| The judge sees "another HCRL IDS" | Lead with the fingerprint and the needle demo; HCRL appears only as a baseline line |

---

### PS 2: Swap-Ledger BMS, an abuse log and intake test for swapped packs (official PS: intelligent BMS for EVs)

#### a) Pitch (two sentences)
Swapped EV batteries pass through many riders, and a pack that was dropped, overheated or deep-discharged looks identical at the station, which recharges it anyway. Swap-Ledger's BMS keeps an ATECC608-signed log of every abuse event, and the station runs a pulse-resistance intake test that refuses suspect packs before charging.

#### b) Round-1 abstract and slide plan

| # | Slide | Content |
|---|---|---|
| 1 | Title | "Swap-Ledger BMS". The official BMS PS title. |
| 2 | Problem | Battery Smart runs 1,500+ stations and had recurring station fires (Inc42, YourStory). DRDO tied the 2022 scooter fires to cell and pack defects (Business Standard). |
| 3 | Gap | Station staff cannot see a pack's history; SoC alone says nothing about abuse. |
| 4 | Solution | 4S monitor: per-cell voltage, current (INA226), NTCs, MPU6050 shock sensor, MOSFET cut-off. Signed abuse log. Station intake test with an anomaly model. |
| 5 | Signed log | Event record format and ATECC608 signature, so riders can't wipe it. |
| 6 | Intake test | Pulse load, then internal resistance per cell, then an anomaly score against the healthy-pack distribution. |
| 7 | Safety | Simulated pack (supercaps or a resistor ladder) at the venue; no Li-ion. |
| 8 | Evaluation | Detected drops and heat events; intake-test separation on good versus abused simulated packs. |
| 9 | Team and plan | |

#### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M0 Log format and protocol | Agent A | `abuse_event {seq, t, type: SHOCK/OVERTEMP/DEEP_DIS/OVERCURRENT, value, cell, prev_hash}`, signed with ATECC608 ECDSA P-256. Station reads it over BLE or UART. |
| M1 BMS firmware | Agent B | ESP32 reads 4 cell dividers, INA226 and 4 NTCs at 10 Hz, and MPU6050 shock above 4 g. Cut-off MOSFET on limits. Appends signed events to flash. |
| M2 Cell simulator | Agent B | Python equivalent-circuit model (or PyBaMM) generating cell traces for good and abused packs; also a HIL mode feeding fake ADC values to the firmware |
| M3 Station intake service | Agent C | Applies a pulse load, measures ΔV/ΔI per cell, verifies the log signature and hash chain, then decides `ACCEPT / INSPECT / REFUSE` with reasons |
| M4 Anomaly model | Agent C | Isolation Forest or a z-score model on resistance and log features. Priors from NASA and CALCE ageing data. |
| M5 Rider and operator app | Agent C / A | Pack history timeline; station decision screen |

**Order:** A writes M0 and provisions ATECC608 keys by H4. B builds the firmware against the simulator, then on hardware. C builds M3 and M4 on simulated data. A integrates and builds the operator UI.

**Tests:** the hash chain and signature verify, and tampered logs fail; simulated abused packs are refused and good packs accepted; a firmware unit test for each threshold; hardware drop and heat tests (each logged within 1 s).

**Timeline:** H10 simulated end to end; H20 real sensors logging signed events; H28 freeze and backup video.

**Humans:** build the pack box (4 supercaps or a resistor ladder plus a bench supply), mount the sensors, run the drop test (onto foam from 30 cm) and the heat test (a hair dryer or a resistor heater on one NTC).

#### d) Hardware and parts

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| ESP32 | 2 | 900 | Robu.in |
| INA226 module | 2 | 250–400 each | Robu.in |
| 10k NTC thermistors | 6 | 100 | Local |
| MPU6050 | 1 | 150–250 | Robu.in |
| ATECC608 breakout | 2 | 1,600–3,000 | Robu.in, element14 |
| 2.7 V supercaps (10–25 F) ×4 or a resistor ladder | 4 | 400–1,000 | Robu.in |
| Logic-level MOSFET (IRLZ44N), power resistor for pulse load | — | 200 | Local |
| Enclosure box, foam, connectors | — | 400 | Local |
| **Total** |  | **about ₹5,000–8,000** (shares the ATECC608 with PS 1 if you build only one) | |

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "This box is a swapped battery pack. Two riders ago, someone dropped it." |
| 0:30–1:30 | Drop the box onto foam: a SHOCK event appears, signed. Warm one cell with the hair dryer: OVERTEMP on cell 3. |
| 1:30–2:30 | **Memorable moment:** dock it at the "station". The intake test runs a pulse, and the screen says "REFUSE: shock 6.2 g at 14:02, cell 3 overtemp, resistance +38%". |
| 2:30–3:15 | Tamper attempt: edit a log entry on the laptop, and the signature check fails. |
| 3:15–4:30 | Impact, swap-network fit, limits (supercap pulse test is indicative), next step. |

**Fallbacks:** the simulator drives the firmware (HIL mode) if sensors fail; a backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Can't a rider just reset the BMS? | Events are hash-chained and signed by a key inside the ATECC608. A reset or wipe shows up as a broken chain, which means REFUSE. |
| Is a supercap test realistic? | It demonstrates the pipeline. Real packs need calibrated pulse tests, and the method (ΔV/ΔI per cell) is standard. |
| Why not just SoC/SoH ML? | SoH misses sudden abuse like a drop. The log captures events that an SoH model never sees. |

#### g) Risks and mitigations
- Li-ion safety: none at the venue; simulated pack only.
- Pulse-test noise: average several pulses and use the INA226 at its highest resolution.
- It looks like "BMS restated": lead with the swap-station story and the signed log.

---

## 4. Checklists

### Pre-event
- [ ] **Register by 22 Jan** (the deadline is 23 Jan). Select the secure-ECU PS (CAN-Guard), and the BMS PS as second choice if the form allows.
- [ ] Open microhack27.github.io from a normal network: read the full PS text, deliverables, judging, the **pre-built code rule**, and whether Microchip boards are provided or mandatory.
- [ ] Order ATECC608 breakouts, MCP2515 spares and the Pico now.
- [ ] Bench-test at home with vendor examples only: MCP2515 loopback, ATECC608 info read, Pico ADC capture. Hardware familiarisation is not project code.
- [ ] Download HCRL Car-Hacking, ORNL ROAD, NASA and CALCE battery data.
- [ ] Tailscale: three machines tagged; ACLs; `tailscale ssh`; Funnel enabled for the dashboard. Hotspot tested.
- [ ] Offline fallback: everything (vcan, dashboard, model training) runs locally on agent A's laptop. A travel router is the LAN. A git bare repo on agent A.
- [ ] **Pre-built code:** unknown. Default to writing project code at the event, starting a fresh repo at kickoff and committing often. If the rules allow it, agents may pre-write simulators and contracts.

### Day of
- [ ] Check your bench power and ground; bring a power strip and an extension cord.
- [ ] Contracts and vcan sim by H3; checkpoints at H10, H20 and H28.
- [ ] Label every wire; photograph the bench for the README.
- [ ] Record the backup video at H28.
- [ ] Before judging: the needle zeroed, the attacker armed, the dashboard showing, spares on the table.

---

## 5. Which PS to lead with

**Lead with CAN-Guard.** It mirrors an official PS directly, uses Microchip silicon naturally (MCP2515, ATECC608), scored 7.6 at the council (top at this event), and has an unmistakable physical demo in the needle. The voltage-fingerprint twist separates it from the stack of timing-only IDS entries.

**Swap-Ledger BMS** is the second choice. It also mirrors an official PS and has stronger India evidence, but keeping Li-ion cells off the venue bench (our own safety rule; no venue rule is published) means a simulated pack, which makes for a weaker live moment.
