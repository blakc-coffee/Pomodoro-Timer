# Ingenium Pragyan'27 (NIT Trichy): playbook

Prepared 15 Dec 2026. Event facts come from search-engine summaries of Unstop and pragyan.org, because direct fetches are blocked in this sandbox. Anything marked **(unverified)** must be checked on the live Unstop page before acting.

Team: 3 students (ML/software x2, hardware builder x1) plus three AI coding agents on a Tailscale mesh (A = orchestrator, integrator and repo owner; B and C = module builders).

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)). Where this block and the sections below disagree, this block wins.

- **Both of our picks fail the rules.** Ingenium requires each team to pick exactly one published problem statement. The three published statements (Unstop attachments) are:
  - **Defence PS-01 (Constelli): blind Eb/N0 and SNR estimator** for BPSK, QPSK and PCM/FM telemetry, per 1,024-bit block, 2–20 dB, with an SDR loopback demo (ADALM-Pluto plus a 30 dB attenuator). Scored by weighted RMS error, with low-SNR blocks counted double.
  - **Space PS-03 (VyomIC / AeroDome): LEO satellite-based maritime search-and-rescue beacon**, with a ground SDR "payload replica", position with uncertainty, and an ocean-drift EKF. Weights: hardware 30, RF link 20, location 20, drift 10, cost/power 10, LEO-PNT innovation 10.
  - **Industrial Automation PS-02 (INTECH Additive): early failure detection in laser powder-bed fusion** on a desktop fault-injection testbed.
  - SpoofSentinel (GNSS spoofing) and Drone Tripwire match none of them. Both are **flagged** in `ps_verified.json`. Re-map before 31 Dec: PS-03 suits our sea-safety work (Kadal-Kavalan, zk-Ellai), and PS-01 suits the ML/DSP members.
- **Dates changed.** Round 1 PPT (no template) is due **31 Dec 2026, 11:59 PM**. Round 2 is an **online demo of a prototype at least 50% complete, 18–24 Jan 2027**. The **final is offline at NIT Trichy on 20 Feb 2027** (Pragyan day 2), not 17 Jan.
- **Team 2–5.** Unstop says inter-college teams are allowed, but the rule book says all members must be from the same institution (conflict: ask the organisers). NIT Trichy students cannot enter. Free.
- Prize: ₹30,000 winner + ₹20,000 runner-up **per domain** (₹1.5L). Teams buy their own components; finalist accommodation is paid. Previously built projects must be disclosed. The 15-minute final presentation needs all members present.


**Replacement picks (written 15 Dec, after the problem statements were read).** These supersede SpoofSentinel and Drone Tripwire in every section below; choose one for the 31 Dec deck.
- **Thedal (Space PS-03):** an ESP32 beacon with a GNSS-free mode. An RTL-SDR "payload replica" measures the Doppler shift, and an EKF fuses it with INCOIS currents and wind leeway to draw a drifting search box with an error ellipse. Evidence: Cyclone Murasu (Nov 2026), where seven of nine Kasimedu crew were found dead ([Deccan Chronicle](https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/nine-fishermen-from-chennai-missing-at-sea-amid-cyclone-murasu-2001601), [The Hans India](https://www.thehansindia.com/news/cities/chennai/out-of-nine-missing-fishermen-bodies-of-seven-recovered-coast-guard-1140282)). ISRO's DAT sends alerts but gives no drift forecast ([ISRO](https://www.isro.gov.in/Second_Generation_DistressAlertTransmitter.html)). Needs the hardware builder.
- **Margin-Lens (Defence PS-01):** a matched-filter estimator with timing recovery, in-band noise from the spectrum's shoulders, a learned bias corrector, conformal `uncertainty_db`, and an ADALM-Pluto loopback with a live link-margin plot. Best fit for the two ML/DSP members. Needs a Pluto (about ₹20k).
- Recommendation: **Margin-Lens** if the Pluto can be bought this week; otherwise **Thedal** (RTL-SDR only).

---

## 1. At a glance

| Item | What we know |
|---|---|
| Format | Partner-problem-statement **hardware** hackathon. Not open innovation. |
| Partners / tracks | Three fixed PS (Unstop attachments): Defence PS-01 Constelli Eb/N0 estimator; Industrial PS-02 INTECH LPBF failure detection; Space PS-03 VyomIC LEO maritime SAR beacon. |
| PS release | Published. **Read 15 Dec; neither of our picks matches** (see the browser check above). |
| Round 1 | PPT (own format), due **31 Dec 2026, 11:59 PM IST**. Covers problem understanding, working principle, hardware, implementation, feasibility and estimated cost. |
| Round 2 | **Online demo of a prototype at least 50% complete, 18–24 Jan 2027.** Final offline at NIT Trichy on **20 Feb 2027**. |
| Build window | About 16 days at home (1–16 Jan), not a timed on-site sprint. Pre-built code and hardware are expected. |
| Prize | "Worth ₹1,50,000" pool. 2026 gave a winner and first runner-up per track. |
| Team size / fee | **2–5**, free. Same-institution rule in the rule book vs "inter-college allowed" on Unstop (ask). |
| Selectivity | 2026: 33 of 115 outside registrations qualified (about 29%). |
| Venue | NIT Tiruchirappalli. About 5–6 h from Chennai by train/bus. |

**Go/no-go**
- **Go.** This is our best hardware event. Both picks map onto the two partner tracks.
- **Clashes:** none on 17 Jan itself. But the **DeFy final is 9–10 Jan** (in the middle of the build) and **KAIROS online round is due 4 Jan**. Plan the hardware builder's time around both.
- **Blocking risk:** if the released PS wording does not cover GNSS integrity or drone detection, re-map within 24 h (see section 5).
- Naming trap: "Sangam" is a different Pragyan hardware hackathon. Register for **Ingenium**.

---

## 2. What wins here

**How judging works (inferred, criteria not published)**
- Round 1 is read by the partner companies or Pragyan's team. Indian PS-driven gates cut teams for: weak fit to the PS, a "textbook" proposal, and plans needing hardware or access you cannot get.
- Round 2 is a prototype showcase. Expect stall-style judging by partner engineers and faculty, with 5–10 minutes per team and hands-on Q&A (unverified).
- Partner engineers (RF/defence and satellite PNT people) will probe the physics: what you measure, detection latency, false-alarm rate, and legality.

**What the format rewards**
- An abstract that **quotes the PS line by line** and answers each requirement in a table.
- A real device on the table, powered, with a live readout. A slide deck alone will lose.
- Measured numbers: "detects a 200 m position jump in 1.4 s, 0 false alarms in 3 h of clean logs".
- Honesty about limits (log replay instead of live RF, indoor accuracy).

**What to avoid here**
- **Never transmit GNSS signals** (spoofing or jamming is illegal under the Wireless Telegraphy / WPC rules). Say "log replay only" on slide 1 of the method.
- Do not fly a drone indoors unless the organisers approve in writing. Use a speaker.
- Do not pitch an open-innovation idea that the PS does not ask for.
- Do not over-promise NavIC: the council build drops NavIC to remove a supply risk.

---

## 3A. Problem statement 1: SpoofSentinel (GNSS spoofing and jamming detector)

Track: VyomIC Space Tech (PNT resilience); Defence secondary.

### a) Pitch
A ₹5,000 box that tells a drone, boat or vehicle within seconds that its GPS position or time is being faked. It then keeps navigating on its own inertial sensor until the signal is trustworthy again.

### b) Round 1 submission plan (PPT/PDF, 8–10 slides; or a 3-minute video with the same flow)

| Slide | Content |
|---|---|
| 1 | Title, team, track, and **the exact PS text quoted** with its ID. |
| 2 | Problem: 465 GPS interference/spoofing incidents in the border region Nov 2023–Feb 2025 (The420.in); minister confirmed Delhi IGI spoofing Nov 2025 (News On AIR); DGCA 10-minute reporting SOP. |
| 3 | Who it hurts: drones, small vessels, fleet vehicles with no anti-spoof receiver. |
| 4 | Requirement-to-feature table: each PS line → what our box does → how we will measure it. |
| 5 | Hardware block diagram: u-blox M8T (raw measurements) + BNO085 IMU + ESP32/Pi + display/buzzer. |
| 6 | Detection method: rule layer (C/N0 flattening across satellites, clock-bias jump, position/velocity vs IMU residual, sudden satellite-count change, AGC/jamming indicator) + isolation forest on features. Fallback: IMU dead reckoning. |
| 7 | Test plan: recorded clean drives around Trichy/Chennai; synthetic spoof traces generated by editing logs (position drag, time push); TEXBAT if obtainable. Metrics: detection latency, false alarms/hour, drift after 60 s of DR. |
| 8 | Legal and safety: no RF transmission, log replay only. |
| 9 | Prototype plan and timeline to 17 Jan; bill of materials (~₹10–14k). |
| 10 | Stretch: Jammer-Hunter (bearing to a jammer from C/N0 drop across two boxes); NavIC cross-check later. |

If a video is allowed, use it: 0:00–0:20 problem headline, 0:20–1:00 PS quote and requirement table, 1:00–2:00 a bench rig with live u-center sky plot and the alert UI on a replayed spoof log (agents can build this before 31 Dec), 2:00–2:40 metrics plan, 2:40–3:00 team.

### c) Agent build plan (1–16 Jan, plus a pre-abstract spike 20–30 Dec)

**Module contracts (A writes these on day 1 in `contracts/`)**

| Module | Input | Output | Owner |
|---|---|---|---|
| M1 Log schema + replay harness | UBX binary (`NAV-PVT`, `NAV-SAT`, `NAV-CLOCK`, `RXM-RAWX`, `MON-HW`) + IMU CSV | `epoch.jsonl`: `{t, lat, lon, alt, vel_ned, clk_bias, clk_drift, sats:[{id, cno, el, az, pr_res}], agc, jam_ind, imu:{acc, gyro, quat}}` at 1–5 Hz; replay at 1x/10x over a TCP or serial port | A |
| M2 Synthetic spoof generator | clean `epoch.jsonl` | spoofed `epoch.jsonl` with labels: position drag (m/s), time push (µs/s), meaconing delay, jamming (C/N0 drop) | A |
| M3 Detector | `epoch` stream | `alert.jsonl`: `{t, state: OK/SUSPECT/SPOOF/JAM, score, reasons[]}` within 1 epoch | B |
| M4 Dead-reckoning fallback | IMU + last trusted fix | `{t, lat, lon, sigma_m}` | C |
| M5 Map/alert UI | `epoch`, `alert`, DR track | browser map (Leaflet, offline tiles) with true vs reported track, red/amber/green banner | C |
| M6 Firmware | sensors | UBX config script; ESP32 or Pi logger that writes M1 format and drives buzzer/LED | Human + B |

**Order and ownership**
1. A: contracts, repo, CI (pytest + schema validation), replay harness, synthetic generator. B and C develop only against replayed files, never live hardware.
2. B: rule layer first (testable with hand-made cases), then isolation forest trained on clean logs; tune thresholds on synthetic spoof set.
3. C: DR filter (simple strapdown + zero-velocity updates; an EKF only if time allows), then UI.
4. Human (hardware): wire M8T + BNO085 to Pi/ESP32, enable raw messages in u-center, record 5–10 drives (car, bike, walking) and a 3 h static log for false-alarm testing.

**Test strategy**
- Unit tests per rule with tiny fixtures. Golden-file tests: replay a labelled spoof file, assert alert within N epochs.
- Metrics script (A): latency, false alarms/hour on clean logs, DR error after 30/60 s.
- Hardware-in-loop test: live receiver on a window sill feeding M3 for 1 h with no alerts.

**Integration checkpoints**

| When | Checkpoint |
|---|---|
| 22 Dec | Spike: replay a public or edited u-blox log through a toy detector and UI, for the abstract screenshot/video. |
| 2 Jan | Contracts frozen; replay harness + synthetic generator merged. |
| 5 Jan | First real logs recorded; rule detector passes golden tests. |
| 8 Jan | DR + UI integrated end-to-end on replay. (DeFy final 9–10 Jan: freeze work.) |
| 12 Jan | Live box running on Pi; ML layer tuned; metrics table filled. |
| 14 Jan | Enclosure, battery, demo script, backup video recorded. |
| 16 Jan | Travel; full rehearsal at night. |

**Humans by hand:** order parts now; wiring and enclosure; outdoor log recording; checking the PS wording; filming the backup clip; pitching.

**Tailscale use:** dev only. Pi on the tailnet so agents can push builds and pull live logs from the window-sill rig. Not part of the pitch.

### d) Hardware and parts (rough Dec 2026 prices, unverified)

| Part | Qty | ₹ approx | Where |
|---|---|---|---|
| u-blox NEO-M8T breakout (raw RXM-RAWX) | 1 (+1 if Jammer-Hunter) | 5,000–8,000 each | Robu.in, Evelta, Amazon.in, CSG Shop; import from ArduSimple/SparkFun if stock out |
| Active GNSS antenna (SMA) + u.FL pigtail | 1 | 600–1,000 | Robu.in, Robocraze |
| BNO085 IMU breakout | 1 | 2,000–3,000 | Robu.in, Robocraze (fallback MPU-9250, ~₹400) |
| Raspberry Pi 4/5 (have) or ESP32 DevKit | 1 | 0–550 | own kit |
| 3.5" display or small HDMI screen, buzzer, RGB LED | 1 set | 1,200–2,500 | Robu.in / Ritchie Street, Chennai |
| Power bank + project box | 1 | 1,000–1,500 | Amazon.in |
| **Total** | | **~₹10,000–16,000** | |

**Order before the event (this week):** the M8T and antenna (longest lead time). Fallback if the M8T is late: NEO-M8N (~₹1,500) still gives `NAV-SAT` C/N0 and `NAV-CLOCK`, enough for the rule layer.

### e) The demo (5 minutes at the stall)

| Time | Beat |
|---|---|
| 0:00–0:30 | Problem: "Planes over Delhi and Amritsar were told they were somewhere else. Drones and boats cannot tell." |
| 0:30–1:15 | Show the box live: real satellites, real C/N0 bars, green banner. |
| 1:15–2:45 | Switch the input to a recorded spoof drive (replay). The reported position slides away across the map. Within ~2 s the box goes red, beeps, and lists reasons ("all satellites same strength", "clock jump 3 µs"). The IMU track (blue) keeps following the true road. |
| 2:45–3:30 | Metrics slide: latency, false alarms/hour on 3 h clean log, DR drift at 60 s. |
| 3:30–4:30 | Why it is cheap and fits VyomIC's PNT story; how a fleet or drone maker integrates it (serial alert line). |
| 4:30–5:00 | Ask: field trial with partner. |

**Memorable moment:** the map pin "teleports" while the blue IMU line calmly stays on the real road and the box screams red.

**Fallback:** if there is no sky view indoors (likely), run the whole demo on replay mode from the Pi with the live box shown separately on a pre-recorded clip of an outdoor run. Keep the backup video on two laptops and a phone. No network needed (offline map tiles).

### f) Likely judge questions

| Question | Answer |
|---|---|
| Did you transmit spoofed signals? | No. That is illegal. We replay real logs and edit them to the published spoof signatures; TEXBAT-style traces validate the method. |
| What stops a smarter spoofer that matches C/N0? | The IMU residual: a spoofer can fake satellites but not our accelerometer. Position drift without matching acceleration triggers. |
| False alarms? | Measured on N hours of clean logs: X per hour (fill in). Rules need two independent reasons before SPOOF. |
| Why not just use NavIC? | NavIC modules are scarce and its authentication is not yet deployed for civilians; our method works on any receiver and adds NavIC as a cross-check later. |
| How long can DR hold? | With a consumer IMU, about 30–60 s within tens of metres; enough to alert and slow down or hold. We state the measured number. |
| Cost at scale? | Under ₹5k BOM with an M8T-class chip and a cheap IMU, no Pi. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| PS wording does not match | Re-map in 24 h; SpoofSentinel also fits a Navy/maritime PS (GNSS integrity for vessels). |
| M8T delivery late | Order today; M8N fallback; borrow from college lab. |
| No sky indoors at the venue | Replay mode is the main demo; live receiver near a window or outside the hall. |
| ML looks like a gimmick | Lead with the rules; ML only flags subtle drift. |
| Hardware builder overloaded (DeFy 9–10 Jan) | Finish wiring and log recording by 8 Jan. |

---

## 3B. Problem statement 2: Drone Tripwire (hover-and-drop detection for narco-drones)

Track: Defence (Constelli Signals).

### a) Pitch
Cheap microphone posts, all on the same GPS clock, hear a small drone, track it, and drop a pin where it hovered. That hover point is where heroin and pistols are dropped across the Punjab border.

### b) Round 1 submission plan (8–10 slides)

| Slide | Content |
|---|---|
| 1 | Title, track, exact PS quote. |
| 2 | Problem: BSF seized 272 drones and 367+ kg heroin on the Punjab border Jan–Nov 2025 (News On AIR). Patrols find drop sites late. |
| 3 | Insight: the hover is the signal. A drone pauses to drop; propeller load changes when the payload releases. |
| 4 | System: 4 ESP32 + INMP441 nodes, each with a GNSS PPS module for µs time stamps; Pi hub with map. |
| 5 | Pipeline: harmonic detector (FFT, 100–500 Hz blade-pass harmonics) → GCC-PHAT time differences → TDOA multilateration → track → hover detector (low velocity + harmonic shift). |
| 6 | Requirement table vs PS. |
| 7 | Test plan: TDOA simulator; speaker on a pole playing drone audio along a measured path; error in metres reported honestly. |
| 8 | Cost: ~₹2k per node; a 1 km fence segment estimate. |
| 9 | Timeline and BOM. |
| 10 | Limits: wind and traffic noise; complements radar, not replaces it. |

### c) Agent build plan

**Module contracts**

| Module | Input | Output | Owner |
|---|---|---|---|
| M1 TDOA simulator | node positions, source path, speed of sound, noise/reverb level | per-node WAV + PPS timestamps; ground truth path | A |
| M2 Node firmware | I2S mic at 16–48 kHz, PPS interrupt | UDP packets: `{node_id, pps_epoch, sample_index_at_pps, frame[1024] int16}` or on-node features `{t, band_energy[], f0}` | B (human flashes and tests) |
| M3 Detector | audio frames | `{t, node, drone_prob, f0, harmonics[]}` | B |
| M4 Localiser | synced frames from ≥3 nodes | `{t, x, y, sigma}` via GCC-PHAT + least squares | C |
| M5 Hover detector + track | positions, harmonic features | `{t, state: TRANSIT/HOVER/DROP_SUSPECT, pin:{x,y}}` | C |
| M6 Hub UI | all streams | Pi web map: node icons, track line, hover pin, alert sound | C |

**Order:** A builds the simulator first so B and C test without hardware. B does firmware against a recorded WAV, then on one real node. C builds the localiser on simulated data, then real.

**Test strategy:** simulated sources with known paths (assert error < 1 m at 0 noise, report error vs noise); recorded hall noise mixed in; 4-node bench test in a corridor; unit tests on GCC-PHAT with synthetic delays.

**Checkpoints**

| When | Checkpoint |
|---|---|
| 28 Dec | Simulator + localiser screenshot for the abstract. |
| 4 Jan | One node streams PPS-stamped audio to the Pi. |
| 8 Jan | 4 nodes synced; detector working on speaker playback. |
| 12 Jan | Localisation on a 10 m outdoor square; hover detector tuned. |
| 15 Jan | Poles/tripods, cables, backup video. |

**Humans:** solder 4 nodes, survey node positions with a tape, record venue-like noise, carry the speaker on the path in tests.

### d) Hardware and parts

| Part | Qty | ₹ approx | Where |
|---|---|---|---|
| ESP32 DevKit | 5 (1 spare) | 450 each | Robu.in, Robocraze, Ritchie Street |
| INMP441 I2S mic | 6 | 200 each | Robu.in |
| NEO-6M/M8N GNSS with PPS pin | 4 | 400–1,500 each | Robu.in (check PPS pad is broken out) |
| Bluetooth speaker (loud) | 1 | 1,000–2,000 | Amazon.in |
| Tripods or PVC poles, 18650 power banks | 4 | 400 each | local |
| Pi 4 hub (have) | 1 | 0 | own |
| **Total** | | **~₹9,000–14,000** | |

Public drone audio: DroneAudioDataset (GitHub) and others; **check licences** before use in the deck.

### e) The demo (5 minutes)

| Time | Beat |
|---|---|
| 0:00–0:30 | "272 drones caught last year. The ones not caught drop their load where they hover." |
| 0:30–1:00 | Four posts around the stall; map on the screen. |
| 1:00–2:30 | A teammate walks the speaker along a path playing drone audio; the map draws the track live. |
| 2:30–3:15 | He stops and holds still; the audio pitch changes (payload release clip); a red pin drops: "Possible drop site". |
| 3:15–4:15 | Error numbers from the outdoor test; cost per km. |
| 4:15–5:00 | How BSF patrols use the pin at dawn. |

**Memorable moment:** the red pin dropping exactly where the speaker paused.

**Fallback:** hall too loud or sync fails → replay the recorded outdoor test (raw node audio) through the same pipeline, and show the 30-second video. Simulator mode as a third layer.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Range? | Small quads are audible at roughly 100–300 m in quiet rural night conditions (cite literature or say "to be measured"); posts every 200–300 m. |
| Why not radar or RF detection? | Radar is costly and RF detection misses pre-programmed autonomous drones that do not transmit. Acoustic is cheap and passive; it complements both. |
| How is time sync accurate? | GPS PPS interrupts stamp a sample index every second; error well below 1 sample at 16 kHz (2 cm of sound). |
| Wind, tractors, birds? | Harmonic-structure classifier; we report false positives on recorded field noise. |
| Hover inference proven? | No, it is a hypothesis with a measurable signature; we show it on playback and say so. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Hall noise and echoes | Outdoor test video; short node spacing; replay mode. |
| PPS modules without PPS pin | Check listings; buy one first to test. |
| Weaker score (council 5.4) | Lead with SpoofSentinel; use this only if Defence PS fits better. |
| 4-node wiring load on one person | Simulator lets software finish without hardware; nodes are identical (flash once, copy). |

---

## 4. Checklists

### Pre-event (now to 16 Jan)
- [ ] **Today:** download the Constelli/VyomIC PS files; copy the exact text into `docs/ps.md`; map each requirement.
- [ ] Confirm team size, fee, whether more than one abstract per team is allowed, and the abstract format limits on Unstop.
- [ ] Order the M8T, antenna, BNO085, INMP441s, PPS modules (this week).
- [ ] Accounts: GitHub org repo (A owns), Unstop team, AI coding agent subscriptions/API keys on all three machines.
- [ ] Tailscale: all three laptops + Pi on one tailnet (free Personal plan), MagicDNS on, `tailscale netcheck` tested; ACL lets B/C reach the Pi logger. Offline fallback: plain LAN over a phone hotspot (git bare repo on A's laptop; `ssh` by local IP). Note the coding agents need internet for their model APIs, so keep two phones with data.
- [ ] Pre-built code: allowed (the prototype is built before 17 Jan). Keep the repo public or shareable to show work.
- [ ] Offline map tiles for Trichy/demo area cached on the Pi.
- [ ] Datasets: own logs; TEXBAT request; drone audio set licences.
- [ ] Abstract submitted by **30 Dec** (one day of slack before 31 Dec 11:59 pm).
- [ ] Backup video recorded by 14 Jan.

### Day of (17 Jan)
- [ ] Spare ESP32, spare GNSS, USB cables, soldering iron, hot glue, multimeter, extension board.
- [ ] Laptop and Pi charged; power banks; demo runs fully offline.
- [ ] Replay files and backup videos on two laptops and a USB stick.
- [ ] Printed one-page spec sheet with metrics and the PS quote.
- [ ] Test outdoor sky view near the stall early; decide live vs replay before judges arrive.
- [ ] Rehearse the 5-minute script twice; assign who talks and who drives.

---

## 5. Which PS to lead with

**Lead with SpoofSentinel.** It has the best council score (7.8 vs 5.4), it is VyomIC's own PNT brief in hardware form, it needs one module and one wiring job, and its demo works fully offline by replay. Submit Drone Tripwire as a second abstract to the Defence track only if the rules allow two entries and the Constelli PS asks for counter-drone or perimeter sensing. If the released PS turns out to be Navy/maritime, keep SpoofSentinel (GNSS integrity for vessels).
