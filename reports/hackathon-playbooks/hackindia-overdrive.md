# HackIndia Chennai Overdrive 2027 playbook (Muthayammal Engineering College, Rasipuram)

Written 15 Dec 2026. Sources are `ps_verified.json`, `tn_events_b.md`, `council_decisions.md`, `verification.md` and `winning_trends_judging.md`, plus web searches run today. hackindia.org could not be opened from this sandbox. Anything marked **(unverified)** needs checking before you rely on it.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)). Where this block and the sections below disagree, this block wins.

- hackindia.org: registration closes **10 Feb 2027, 03:30 UTC = 9:00 AM IST**; hacking 11 Feb 9:00 AM to 12 Feb 9:00 AM IST. Free; 1,000 spots; only shortlisted teams are emailed.
- Teams **2–4**; every member registers individually on HackIndia. **Problem statement is open** (bring your own).
- Judging criteria (no weights): innovation and originality, technical implementation, real-world impact, UX and usability, scalability and practicality, presentation and demo. Judges include Mahesh Chand (C# Corner) and Avneesh Aryan (HackIndia).

---

## 1. At a glance

| Item | What we know |
|---|---|
| Organiser | HackIndia network, hosted at Muthayammal Engineering College, Kakkaveri, Rasipuram, Namakkal district |
| Format | In person. Shortlisting, then mentoring, building, and a final pitching round. |
| Registration closes | **10 Feb 2027, 9:00 AM IST** (Internshala). Only shortlisted teams are invited, so register **early**: aim for the first week of January. |
| Hackathon | **11 Feb 2027, 9:00 AM to 12 Feb 2027, 9:00 AM IST**, which is about **24 hours** (derived from the listed times; the duration isn't stated). |
| Team size | 2–4 (Internshala). The trio fits. |
| Fee | Free. 1,000 spots. |
| Prize | TBA. HackIndia often pays partly in SHARP tokens (Sharp Economy) plus sponsor tracks. Spark 9 Chennai's first prize was reported as ₹25,000 (one summary). |
| Tracks | AI & AI Agents; Blockchain & Web3; DeepTech Innovation; **Hardware, IoT & Embedded**; Open Innovation |
| Sponsors | None published for this event. The network pattern is Sharp Economy plus AI-tool sponsors (Adaption, Mutagent, IdeaBoxAI) judged on "effective use of X". |
| Distance | About 150 km from Coimbatore and 350 km from Chennai. |

**Go/no-go**
- **Clashes:** none. It starts five days after Hacksprint (5–6 Feb) and a week before HACK 2027 (18–19 Feb).
- **Energy risk:** three hackathons in three weeks. Reuse hardware from Hacksprint (ESP32s, Pi, relays).
- **Eligibility:** students, free, shortlisted entry.
- **Verdict: GO.** Register early with a sharp one-paragraph idea, because shortlisting is the gate.

---

## 2. What wins here

**How judging works**
- **Expected rubric:** HackIndia's best published one, from Spark 9 Chennai:

| Criterion | Weight |
|---|---|
| Technical depth and architecture | **30** |
| Demo quality and working product | **25** |
| Problem–solution fit | **25** |
| Innovation and creativity | **20** |

  Other HackIndia events used Innovation 25 / Technical 25 / Impact and fit 20 / Presentation 15 / mini-challenge 15. Either way, **technical depth plus a working demo is half the score**.
- **Sponsor tracks:** where an AI-tool sponsor appears, its prize is judged on "effective use" of the tool. Build the agent's reasoning layer so the sponsor tool can be swapped in within an hour.
- **Judges:** HackIndia mentors and sponsor engineers, plus college faculty. Expect a mix of technical and business judges.
- **Rounds:** shortlisting from the registration form, mentor rounds during the build, then the final pitch.

**What the format rewards**
- **Registration or shortlisting form:** a crisp problem, user, solution and track. Name the local hook (Namakkal poultry). A Devfolio-style project page may be asked for at the end **(unverified)**.
- **Repo plus demo video plus deployed link:** HackIndia uses Devfolio-style submissions, so expect to submit a repo, a 2–3 minute video and screenshots **(unverified)**. Prepare all three.
- **Architecture diagram:** worth 30 points. Show the model, the optimiser and the data flow, not only the UI.
- **Pitch:** plan a 3-minute pitch, 2-minute demo and 2–3 minutes of Q&A.

**What to avoid at this event**
- Threshold alarms ("temperature high, buzzer on") for poultry. That is the naive Namakkal answer, and judges from the area will have seen it.
- Chatbots without actions. HackIndia AI-agent tracks reward agents that *do things*.
- Web3 for its own sake. Use the Web3 track only if a bounty specifically rewards your idea.
- A demo that depends on a sponsor API key you get on the day. Keep a local fallback.

---

## 3. Problem statements

### PS 1: Mutta-Kaval, a day-ahead heat plan for layer sheds (Hardware, IoT & Embedded; agent on the sponsor's platform if offered)

#### a) Pitch (two sentences)
Heatwaves killed about 90 lakh layer hens around Namakkal and cut egg output by over 20%, and today's threshold alarms fire only when the birds are already panting. Mutta-Kaval learns each shed's thermal response and plans fogging, fans, feed withdrawal and genset hours a **day ahead** of the heat peak, explained to the farmer in Tamil.

#### b) Round-1 (registration and shortlist) plan
The form is short, so write five tight lines:
1. **Problem:** about 90 lakh birds died of heat stress and egg output fell over 20% before the rains (DT Next); 2 lakh died in Thalaivasal farms alone.
2. **User:** Namakkal–Salem layer farm owners and supervisors.
3. **Solution:** sensor nodes, a fitted shed thermal model, a forecast-driven optimiser and a Tamil voice plan. Control, not monitoring.
4. **Track:** Hardware, IoT & Embedded (the agent layer fits AI Agents too).
5. **Demo:** the agent pre-cools the model shed before a simulated peak and keeps THI safe, while a threshold controller fails.

If a deck is requested, use 6 slides: Problem (local numbers), Why alarms fail (graph: the alarm fires after THI crosses the danger line), Solution architecture, Optimiser logic, Demo plan, Team.

#### c) Agent build plan

**Modules and contracts**

| Module | Owner | Contract |
|---|---|---|
| M0 Control spec and simulator harness | Agent A | `contracts/`: `reading {node, t, temp_c, rh, co2_ppm}`, `action {t, fogger, fan, heat_test, feed_withdraw, genset}`, `plan {date, hourly:[action], predicted_thi[], rationale}`. `sim_shed.py`: a grey-box RC shed model with a known ground truth. |
| M1 Sensor firmware | Agent B | ESP32 + SHT31 (+ SCD40 CO2) publishing `reading` over MQTT every 10 s. Relay board subscribing to `action`. |
| M2 Thermal model fitting | Agent C | Fit `dT_in/dt = (T_out − T_in)/RC + a·solar + b·birds − c·fogger·(1 − RH) − d·fan·(T_in − T_out)` with SciPy least squares on logs. Output `model.json` with parameters and fit error. |
| M3 Forecast and optimiser | Agent C | Open-Meteo hourly forecast (no key needed), then a 24-hour schedule chosen by dynamic programming or a small MILP (PuLP), minimising hours with THI over the danger line plus energy and water cost, subject to power-cut windows and genset fuel. |
| M4 Agent and explanation layer | Agent A | An LLM (the sponsor tool if offered, otherwise Claude or a local model) turns the plan into Tamil: "Tomorrow peak 39 °C at 2 PM. Start foggers at 11, withdraw feed 10 AM to 4 PM, genset from 1 to 3 during the cut." Sarvam or Bhashini TTS for voice. |
| M5 Dashboard | Agent A | Live THI chart, planned versus threshold controller, today's plan card |
| Baseline | Agent C | Threshold controller (fan on above 32 °C) for comparison |

**THI formula:** a common poultry form is THI = 0.85·T_db + 0.15·T_wb (°C) **(verify against a poultry reference before the pitch)**. Compute the wet-bulb temperature from temperature and RH with the Stull approximation.

**Order**
1. A writes the contracts plus `sim_shed.py` (H0–H2).
2. B: firmware and relays on real hardware (H2–H8).
3. C: model fitting on simulator data, then on real box logs; optimiser against the simulator (H2–H12).
4. A: agent layer, dashboard, integration.

**Test strategy**
- Simulator test: the optimiser beats the threshold controller on "hours above danger THI" across 20 synthetic heatwave days. This becomes a results chart for the 30-point technical criterion.
- Model-fit test: parameters recovered within 15% on simulated data with noise.
- Hardware loop test: a relay command produces a fan or fogger response within 2 s, logged.
- Plan contract test: every plan validates against the schema and respects power-cut windows.

**Integration checkpoints (24 h, H0 = 9:00 AM 11 Feb)**

| Time | Checkpoint |
|---|---|
| H0–H2 | Repo, contracts, simulator. Tailscale check (venue Wi-Fi unknown, so the hotspot is ready). |
| H2–H7 | Humans build the box shed: thermocol box, heat lamp as "sun and birds", fan, mist maker. Firmware logging. |
| **H7 (4 PM)** | **Checkpoint 1:** the box logs real data and the simulator plan runs end to end. |
| H7–H13 | Heat runs on the box (3–4 runs of 20 minutes); model fitted to the box; optimiser scheduling the real relays; time compressed (1 sim hour = 2 real minutes) |
| **H13 (10 PM)** | **Checkpoint 2:** a compressed "tomorrow" runs on the real box, and the plan keeps THI below the line while the baseline crosses it |
| H13–H18 | Tamil plan and voice, dashboard, results chart. Sleep shifts. |
| **H18 (3 AM)** | **Checkpoint 3:** freeze; record the backup video and the Devfolio-style video |
| H18–H24 | Slides with real numbers, rehearsal, submission by 8 AM |

**What humans do by hand:** build the box shed and wire the relays (mains bulb wiring, or better a 12 V heater for safety), run heat logs, record Tamil voice lines (a native speaker), phone a Namakkal farmer before the event for one real quote (strong for the problem–solution fit criterion), and pitch.

#### d) Hardware and parts (rough INR)

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| ESP32 (reuse from Hacksprint) | 2 | 0–900 | — |
| SHT31 temp/RH sensor | 2 | 300–450 each | Robu.in |
| SCD40 CO2 (or MH-Z19B, cheaper) | 1 | 2,500–3,500 (MH-Z19B 1,500–2,000) | Robu.in, Robocraze |
| 4-channel relay module (opto-isolated) | 1 | 200–300 | Local |
| 12 V fan ×2, ultrasonic mist maker (fogger) | — | 300 + 400 | Local, Amazon.in |
| Heat source: 12 V ceramic or resistor heater, or a 60–100 W bulb in a holder (mains, careful) | 1 | 200–400 | Local |
| Thermocol box (shed model), 12 V 5 A adapter | — | 200 + 400 | Local |
| Optional: Open-Meteo needs no hardware; INA219 to show genset or energy draw | 1 | 200 | Robu.in |
| **Total** |  | **about ₹4,000–7,000** (less with reuse) | |

**Order before the event:** SHT31s, the CO2 sensor and the mist maker, by mid-January.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "In 2024's heat, 90 lakh hens died around here. Farmers had alarms. The alarms rang when the birds were already dying." |
| 0:30–1:15 | Show the fitted model of *this* box shed and its error. Load tomorrow's forecast (a real Open-Meteo pull for Namakkal, or a stored 39 °C heatwave day). |
| 1:15–2:30 | Run a compressed "tomorrow" side by side. The threshold controller turns the fan on only when THI is already high. The agent starts fogging 3 hours early and withdraws feed. |
| 2:30–3:00 | **Memorable moment:** the chart shows the baseline crossing the red danger line while Mutta-Kaval stays under it, and the Tamil voice plan plays aloud. |
| 3:00–4:00 | Power-cut case: a planned cut at 2 PM, so the agent schedules the genset exactly then. Then impact, cost per shed and the next step. |

**Fallbacks**
- Box hardware fails: run the same comparison on `sim_shed.py` with parameters fitted earlier (shown as "SIM").
- No internet for Open-Meteo or the LLM: use a cached forecast plus pre-generated Tamil audio for the demo day; the optimiser runs offline.
- Mist maker leaks: keep it in a tray, or drop fogging and show fan plus feed withdrawal.
- A backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| A box isn't a shed. | Right, and the method is the point: we fit a grey-box model from a few days of logs in any shed. Real sheds have bigger time constants, which makes planning ahead *more* valuable. |
| Why not just put the fans on early always? | Energy, water and genset fuel cost money, and over-fogging raises humidity and makes THI worse. The optimiser trades these off. |
| Where's the AI? | Model identification from data, forecast-driven optimisation, and an agent that explains and adapts the plan in Tamil. It is closed-loop control, not a dashboard. |
| How accurate is the forecast? | Open-Meteo day-ahead temperatures are usually within a couple of degrees. We re-plan every 3 hours as forecasts update. |
| Cost to a farmer? | Under ₹5,000 per shed for sensors and relays, using the foggers and fans they already own. |
| Why feed withdrawal? | Digestion adds metabolic heat. Withdrawing feed over the peak hours is standard heat-stress practice **(cite a poultry extension source in slides)**. |

#### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| 24 hours is tight for hardware plus a model plus an optimiser | The simulator first; the box is a bonus layer; scope cuts are CO2 then voice |
| Sponsor tool unknown | Keep the LLM call behind one `explain(plan)` interface and swap to the sponsor tool within an hour |
| THI formula challenged | Cite the source on the slide; show sensitivity |
| Mains wiring at the venue | Use 12 V heaters; if mains is unavoidable, a covered holder and a human always present |

---

### PS 2: OTP-Access, a blind-user banking-app auditor agent (Artificial Intelligence & AI Agents)

#### a) Pitch (two sentences)
Blind TalkBack users get locked out of banking when OTP fields have no labels, timers expire too fast, or CAPTCHAs have no audio. OTP-Access is an agent that walks those flows exactly as a screen-reader user would and files evidence-backed accessibility failures.

#### b) Round-1 plan
- **Problem:** a 2026 scoping review found CAPTCHA a barrier in 14 studies and OTP in 13 (JMIR). The Delhi High Court issued notice to Swiggy and Zepto over accessibility.
- **User:** blind and low-vision TalkBack users; bank QA and compliance teams.
- **Solution:** an agent driving the Android accessibility tree in TalkBack's linear order, timing each step, detecting WCAG failures, and producing a screenshot evidence report.
- **Track:** AI & AI Agents.

#### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M0 Violation taxonomy and test flows | Agent A | `violations.yaml`: unlabeled input (WCAG 1.3.1 / 4.1.2), timer under 2 minutes with no extension (2.2.1), CAPTCHA with no non-visual alternative (1.1.1), focus order (2.4.3), touch target under 24 px (2.5.8). `flows/*.yaml`: login, then OTP, then transfer. |
| M1 Demo bank app (deliberately inaccessible) | Agent B | Android (Kotlin/Compose): an OTP field with no `contentDescription`, a 30-second timer, an image CAPTCHA, and a toggle to fix each issue |
| M2 Accessibility-tree driver | Agent C | Python + uiautomator2 / `adb shell uiautomator dump`: walks nodes in accessibility traversal order, emits `step {screen, node, spoken_text, t}` |
| M3 Violation classifier | Agent C | Rules for the deterministic checks, plus an LLM judge for "is this label meaningful?". Output `finding {rule, severity, node, screenshot, narration}` |
| M4 Narrator and report | Agent A | First-person narration ("I am blind; the field is announced as 'edit box', unlabeled; the OTP expires in 30 s"); an HTML or PDF report with screenshots |
| Sponsor hook | Agent A | `reason(step)` interface, so a sponsor's AI tool can be the reasoning layer |

**Tests:** every planted violation in M1 must be found (recall 100% on the demo app); zero findings with all fixes toggled on (precision); ground truth from human TalkBack walkthroughs.

**Timeline (24 h):** H2 contracts and app skeleton; **H8** driver walks the login flow; **H14** all five violation types detected; **H18** freeze and video; then the report polish.

**Humans:** run TalkBack walkthroughs to label ground truth, try the agent on one or two public apps *without* automating bank logins (respect terms of service), and pitch.

#### d) Hardware and parts
No hardware needed. An Android phone (Android 10+) with USB debugging, or an emulator. ₹0.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | Turn on TalkBack and let the room hear it read the demo bank login. |
| 0:30–1:45 | **Memorable moment:** the agent narrates "I am blind; the OTP field has no label and expires in 30 seconds", and fails exactly where a TalkBack user would. |
| 1:45–2:45 | The report: five findings with screenshots, the WCAG rule and a fix suggestion. |
| 2:45–3:30 | Toggle the fixes on and re-run: zero findings, flow completed. |
| 3:30–4:00 | Impact, who pays (bank QA, compliance), next step. |

**Fallbacks:** an emulator if the phone has trouble; a recorded run; a backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Google's Accessibility Scanner already exists. | It lints one static screen. We walk an end-to-end *task*, including time limits and OTP arrival, the way a blind user experiences it. |
| Do you test real banking apps? | Not automated, since that breaks terms of service. Banks would run it in their own QA builds. |
| Where's the AI? | The agent plans navigation, and an LLM judges whether labels are meaningful; the deterministic checks keep it reliable. |

#### g) Risks and mitigations
- Abstract for a regional panel: open with TalkBack audio so judges *hear* the problem.
- Android automation flakiness: the emulator fallback, plus retries.
- It overlaps the separate Hack-Nation build: keep this one Android-native; that one is web-first new work.

---

## 4. Checklists

### Pre-event
- [ ] **Register early in January** (closes 10 Feb, 9:00 AM; shortlisted entry).
- [ ] Watch hackindia.org for sponsor tracks. If an AI-tool sponsor appears, read its docs and get a key before 11 Feb.
- [ ] Check the **pre-built code rule** on the event page. Default: code is written during the 24 hours. Pre-event work is limited to design, contracts in prose, hardware tested with vendor examples, datasets and keys. If scaffolding is allowed, agents can pre-write the simulator and contracts.
- [ ] Accounts: GitHub, Tailscale, Sarvam or Bhashini key, Open-Meteo (no key), an LLM API key, Devfolio profile.
- [ ] Order SHT31s, the CO2 sensor and the mist maker by mid-January. Bring the ESP32s and relays from Hacksprint.
- [ ] One phone call to a Namakkal layer farmer, for a quote and to check feed-withdrawal practice.
- [ ] Tailscale: three machines, tags, ACLs, Funnel enabled. Hotspot tested. Rasipuram venue Wi-Fi is unknown, so bring two SIMs on different networks.
- [ ] Offline fallback: cached forecast JSON, pre-generated Tamil audio, local MQTT, a git bare repo on agent A.
- [ ] Travel: book to Rasipuram (bus or train via Salem), arriving by 8 AM on 11 Feb.

### Day of
- [ ] Arrive by 8:00 AM; check power at your table.
- [ ] Contracts and simulator by 11 AM; checkpoints at 4 PM, 10 PM and 3 AM.
- [ ] Record the backup video at 3 AM. Submit the repo, video and project page by 8 AM.
- [ ] Before judging: the box at its starting temperature, the dashboard open, Tamil audio ready.

---

## 5. Which PS to lead with

**Lead with Mutta-Kaval.** Namakkal is India's egg capital, so the panel lives with this problem. It scores on the two heaviest criteria: technical depth (model identification plus optimisation) and a working demo (box shed versus baseline). It sharpens the obvious poultry alarm into day-ahead control, and it reuses Hacksprint hardware.

Switch to **OTP-Access** only if an AI-tool sponsor track with a large prize appears that suits a pure-software agent better, or if hardware time is lost after Hacksprint.
