# HackNexus'27 playbook (KPR Institute of Engineering and Technology, Coimbatore)

Written 15 Dec 2026. Sources are `ps_verified.json`, `tn_events_b.md`, `council_decisions.md`, `verification.md` and `winning_trends_judging.md`, plus web searches run today (Internshala listing). Unstop and the official pages could not be opened from this sandbox. Anything marked **(unverified)** needs checking before you rely on it.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/hacknexus27-kpr-institution-of-engineering-and-technology-1825823)). Where this block and the sections below disagree, this block wins.

- Unstop: registration closes **27 Jan 2027, 00:00 IST** (i.e. end of 26 Jan). Fee **₹599 per person**, charged at registration on Unstop. Teams up to 4 (2–4).
- Prize ₹10,000 / ₹7,500 / ₹5,000 + an internship offer for the best work. Themes as below. No screening round shown on Unstop.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Host | KPRIET Department of AI & Data Science with its ACM Student Chapter, Coimbatore |
| Format | National-level, **24 hours**, offline |
| Registration | **23 Nov 2026 to 26 Jan 2027**. Time not published; aim for 24 Jan. |
| Round 1 | No abstract or PPT round is confirmed for the '27 edition. A different "HackNexus'26" by another organiser had a PPT plus abstract round, which does not necessarily apply. Prepare a one-page abstract anyway **(unverified)**. |
| Hackathon | **5 Feb 2027, 10:00 AM** start (Internshala), ending 6 Feb (about 10:00 AM if a straight 24 hours) |
| Team size | 2–4. The trio fits. |
| Fee | **₹599 per person** (Unstop), so ₹1,797 for three. It is unclear whether this is paid at registration or only by finalists. |
| Prize | 1st ₹10,000, 2nd ₹7,500, 3rd ₹5,000 (Internshala; matches the "₹20K+" elsewhere) plus an **internship offer** for the best work (company unknown) |
| Themes | AI & ML, Cybersecurity, Industry 4.0 & 5.0, MedTech, Robotics & Automation, Open Innovation |
| Judging | No criteria published. First edition under this name, so there are no past winners. |
| Past KPR events | Horizon '25 AI hackathon was won by an "AI-based mental health prediction" project. That suggests this panel rewards clean AI/ML execution. |

**Go/no-go**
- **Clash:** same dates as **Hacksprint 3.0** (KAHE, 36 hours, better prize and better fit for our strongest topic). The council says: **HackNexus is the fallback only.**
- **Decision rule:** Hacksprint shortlists on **4 Jan**. If you are shortlisted, skip HackNexus. If not, register here by 24 Jan. The deadline falls after Hacksprint results, so you lose nothing by waiting.
- **Value check:** ₹1,797 in fees against a ₹10,000 first prize. Worth it mainly for the internship and the practice.
- **Topic rule:** Aanai-Mesh and Vish-Path belong to Hacksprint and cannot be reused here, because the dates are the same.
- **Verdict: CONDITIONAL GO** if you are not shortlisted at Hacksprint.

---

## 2. What wins here

**How judging works (inferred)**
- No rubric is published. An AI & DS department with an ACM chapter will likely weigh: a working demo, a real ML component with sound evaluation, innovation, feasibility and presentation.
- **Judges:** probably KPRIET AI & DS faculty plus industry guests, possibly from the internship company **(unverified)**.
- **Rounds in 24 hours:** expect one or two mentor reviews and a final judging round **(unverified)**.

**What the format rewards**
- **24 hours, not 36.** Hardware scope must be small. One physical moment is enough.
- **Show the ML properly:** dataset, baseline, metric and a confusion matrix. An AI & DS panel will ask about evaluation.
- **Industry 4.0 framing:** Coimbatore is an MSME manufacturing hub (pumps, motors, textiles), so shop-floor problems land well.
- **Repo and slides:** a clean README and a 6–8 slide deck. Video not confirmed; record one anyway.
- **Pitch:** plan a 3-minute pitch, 2-minute demo and 3 minutes of Q&A.

**What to avoid at this event**
- A network IDS on NSL-KDD. That is the textbook answer.
- A manhole gas buzzer with a single threshold. Common and seen.
- Claiming evidence you don't have. Both picks have open evidence gaps (an Indian ICS incident; sewer-death figures). Find a source before the pitch or say plainly it is missing.
- Unsafe gases at the venue. Never produce H2S; use CO2 and simulated values.

---

## 3. Problem statements

### PS 1: Modbus-Guard, shop-floor PLC intrusion detection (Cybersecurity × Industry 4.0)

#### a) Pitch (two sentences)
Small factories connect PLCs to office networks with no monitoring, so one rogue Modbus write can change a motor setpoint and nobody notices until something breaks. Modbus-Guard is a Raspberry Pi that learns normal Modbus traffic on the shop floor, blocks unauthorised setpoint writes inline, and names the rogue device.

#### b) Round-1 abstract and slide plan

**Abstract (150–200 words):** the problem (plain-text Modbus, MSME floors bridged to office Wi-Fi), the approach (a passive tap learning per-device function-code and register behaviour, an inline block mode, an anomaly model checked against the CIC Modbus 2023 dataset), the demo (a conveyor keeps its speed under attack), and the theme (Cybersecurity × Industry 4.0).

| # | Slide | Content |
|---|---|---|
| 1 | Title | "Modbus-Guard: a ₹6,000 bodyguard for a factory's PLCs" |
| 2 | Problem | Modbus has no authentication. Coimbatore's MSME floors run motors and pumps on it. **Fill the evidence gap first:** find an Indian ICS incident or advisory (for example a CERT-In ICS advisory or reported grid-intrusion cases) and cite it; otherwise cite global ICS attacks and say so. |
| 3 | Why existing tools miss it | Office firewalls don't parse Modbus; commercial OT IDS tools are priced for large plants. |
| 4 | Solution | Pi tap, learned whitelist plus value-range and timing model, inline block, alert naming the source IP. |
| 5 | ML | Features: function code, register, value delta, inter-arrival, source. Isolation Forest plus a learned whitelist; evaluated on CIC Modbus 2023 and our own traffic. |
| 6 | Demo bench | Conveyor (DC motor), ESP32 "PLC", HMI laptop, attacker laptop, Pi in the middle. |
| 7 | Impact and cost | Bill of materials, deployment in 30 minutes, no PLC changes. |
| 8 | Team and plan | |

#### c) Agent build plan

**Bench:** a small switch or travel router as the "shop-floor network". The ESP32 acts as a Modbus TCP server driving the motor through an L298N, with holding register 40001 as the speed setpoint. The HMI laptop polls and writes normally. The attacker laptop writes speed = max. The Pi runs in two modes:
- **Passive:** a port-mirroring switch, or the Pi as a Wi-Fi access point that sees all traffic.
- **Inline:** the Pi is a Modbus TCP proxy; the HMI and attacker reach the PLC only through it.

| Module | Owner | Contract |
|---|---|---|
| M0 Traffic spec, attack scripts, tests | Agent A | `contracts/modbus.yaml`: devices, allowed function codes per source, register map, safe ranges. Attack scripts (pymodbus): rogue write, out-of-range write, flood, recon scan of function codes. |
| M1 ESP32 Modbus server | Agent B | Modbus TCP server (an ESP32 Modbus library). Register 40001 maps to motor PWM; 30001 reports speed from an encoder or a PWM echo. |
| M2 Traffic generator | Agent B | pymodbus HMI simulator with realistic polling (every 500 ms) and occasional legitimate setpoint changes |
| M3 Pi tap and feature extractor | Agent C | scapy/pyshark parses Modbus TCP into `event {t, src, dst, fc, reg, value, len}` over a local queue |
| M4 Anomaly model | Agent C | A learned whitelist (src × fc × reg), value range, and an Isolation Forest on timing and value deltas. Trained during a 10-minute "learning" window. Also evaluated offline on CIC Modbus 2023. |
| M5 Inline block | Agent C / A | Modbus-aware proxy: forwards allowed requests and drops the rest with a Modbus exception response (illegal function or value) |
| M6 Dashboard and alerts | Agent A | Live event stream, alerts naming the source IP, a learned-baseline view, motor speed chart |

**Order:** A writes M0 and the vcan-style simulation (pymodbus server on a laptop) by H2. B builds M1 on hardware and M2. C builds M3 to M5 against the simulated server. A builds M6 and integrates. Swap in the real ESP32 by H8.

**Tests**
- Replay tests: the normal traffic recording raises zero alerts over 10 minutes; each attack script raises the right alert within 1 second.
- Inline test: the attacker write is blocked, and the PLC register is unchanged (asserted by reading it back).
- Offline evaluation: precision, recall and F1 on CIC Modbus 2023, shown on a slide.

**Integration checkpoints (24 h, H0 = 10:00 AM 5 Feb)**

| Time | Checkpoint |
|---|---|
| H0–H2 | Repo, contracts, simulated PLC, Tailscale check |
| **H6 (4 PM)** | **Checkpoint 1:** the ESP32 runs the motor from HMI writes; the attack visibly changes motor speed (the problem demo) |
| **H12 (10 PM)** | **Checkpoint 2:** the passive tap alerts on the attack and names the source IP |
| H12–H17 | Inline block, dashboard, offline evaluation numbers. Sleep shifts. |
| **H17 (3 AM)** | **Checkpoint 3:** freeze; backup video |
| H17–H24 | Slides, rehearsal, submission |

**What humans do by hand:** wire the motor, driver and ESP32; build a small conveyor (cardboard and a belt); configure the switch or Pi networking; search for an Indian ICS incident source; pitch.

#### d) Hardware and parts (rough INR)

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| Raspberry Pi 4 (team has) + USB-Ethernet adapter | 1 | 0 + 600–900 | Robu.in, Amazon.in |
| ESP32 | 1 (+1 spare) | 400–900 | Robu.in |
| L298N motor driver + 12 V DC geared motor | 1 | 150 + 300 | Local |
| Managed switch with port mirroring (e.g. TP-Link TL-SG105E) or a travel router | 1 | 1,500–2,500 | Amazon.in |
| Optional encoder or IR speed sensor | 1 | 100–200 | Robu.in |
| Cardboard conveyor, belt, 12 V adapter, cables | — | 500 | Local |
| **Total** |  | **about ₹3,500–6,000** | |

**Order before the event:** the managed switch (or confirm a travel router works) and the USB-Ethernet adapter.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "This conveyor is a Coimbatore pump-factory line, controlled over Modbus. Anyone on the network can talk to it." |
| 0:30–1:15 | Guard off: the attacker writes speed = max, and the conveyor races. |
| 1:15–2:15 | **Memorable moment:** guard on, the same attack. The conveyor keeps its normal speed, and the dashboard shows "Blocked write to 40001 from 192.168.1.66 – not a known HMI". |
| 2:15–3:00 | A legitimate HMI change still goes through, proving no false block. A recon scan is flagged. |
| 3:00–4:00 | Offline evaluation results, cost, the evidence slide, next step (a pilot on one MSME floor through the Coimbatore industry associations). |

**Fallbacks:** the motor fails, so use an LED brightness or on-screen gauge driven by the same register; the network misbehaves, so run everything on one laptop with the simulated PLC (labelled "SIM"); a backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Why not just segment the network? | Correct, and it's rarely done in MSMEs. We are a 30-minute install that also shows them what is talking to their PLCs. |
| What about Modbus RTU over RS-485? | The same model applies; a MAX485 tap on the serial line is the next step. |
| How do you avoid blocking legitimate changes? | A learned whitelist of which HMI may write which registers, plus safe ranges; changes outside these need operator approval. |
| What's novel compared with Snort/Zeek? | They need OT expertise to tune. We learn the baseline automatically and block inline on a ₹6k device. |
| Is there a real Indian incident? | Cite the source you found (see slide 2); if none was found, say so honestly and point to global ICS cases. |

#### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Weak user evidence (council user-evidence score 3) | Find a source before 5 Feb; interview one Coimbatore factory owner by phone |
| Network setup eats hours | The simulated PLC first; the hardware swap at H6 |
| Looks abstract to non-security judges | The racing conveyor makes it physical |

---

### PS 2: Vayu-Probe, a sewer pre-entry gas permit (Robotics & Automation / Open Innovation)

#### a) Pitch (two sentences)
Workers still die entering sewers and septic tanks because nobody checks the gas at every depth before entry, and nobody is held to account when they skip it. Vayu-Probe lowers a sensor probe layer by layer, builds a gas profile, and issues a GPS-timestamped go or no-go permit signed against the contractor's name.

#### b) Round-1 abstract and slide plan

| # | Slide | Content |
|---|---|---|
| 1 | Title | "Vayu-Probe: no permit, no entry" |
| 2 | Problem | Sewer and septic-tank deaths. **Evidence gap:** get an official figure (a Parliament answer from the Ministry of Social Justice, or Safai Karmachari Andolan data) before submitting. |
| 3 | Why gas alarms aren't enough | A buzzer at the surface misses heavier gases pooled at the bottom, and leaves no record. |
| 4 | Solution | Probe on a winch: H2S, CH4, O2 and CO sampled at several depths; rules for go or no-go; signed permit log; contractor dashboard. |
| 5 | Accountability | The permit ties the supervisor's ID, GPS and time to the reading; refusals are logged. |
| 6 | Demo plan | Sealed jar with CO2 pooled at the bottom. |
| 7 | Cost, impact, team | |

#### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M0 Permit rules and log schema | Agent A | Thresholds from occupational exposure limits (O2 below 19.5%, H2S, CO, and CH4 as %LEL limits; **cite the standard**). `profile {site_id, depth_cm[], o2[], h2s[], co[], ch4[]}`, `permit {site_id, gps, t, contractor_id, decision, reasons, sig}` |
| M1 Probe firmware | Agent B | ESP32 samples the sensors at each depth stop (encoder on the winch or marked rope), waits for settling, sends `profile` over BLE or Wi-Fi |
| M2 Gas-profile simulator | Agent B | Generates layered profiles (CO2 or H2S pooling at the bottom) for testing without hardware |
| M3 Permit app | Agent C | Phone or web app: contractor login, run profile, decision with reasons, signed record (Ed25519 over the canonical JSON) |
| M4 Contractor dashboard | Agent C / A | Map of sites, permits issued and refused, overrides flagged |

**Tests:** rule tests on simulated profiles (any layer unsafe means NO-GO); signature verification; firmware settling-time test; a jar test with real sensors.

**Timeline (24 h):** H2 schema and simulator; **H8** probe reports a real profile; **H14** permit and dashboard end to end; **H17** freeze and video.

**Humans:** burn in the MQ sensors for 24–48 hours **before the event** (powering sensors is not code); build the winch probe; set up the jar test with CO2 (baking soda plus vinegar, which pools at the bottom and drops O2); find the death figures; pitch.

#### d) Hardware and parts (rough INR)

| Part | Qty | Approx ₹ | Where |
|---|---|---|---|
| ESP32 | 1 | 400–500 | Robu.in |
| MQ-136 (H2S) | 1 | 600–900 | Robu.in |
| MQ-4 (CH4), MQ-7 (CO) | 1 each | 150–250 each | Robu.in |
| O2 sensor (electrochemical, e.g. ME2-O2 or Grove O2) | 1 | 1,500–2,500 | Robu.in, Robocraze |
| Small geared motor or manual reel + rotary encoder | 1 | 300–500 | Local |
| NEO-6M GPS | 1 | 350–500 | Robu.in |
| Glass jar with lid, baking soda, vinegar, tubing | — | 300 | Local |
| **Total** |  | **about ₹4,000–6,000** | |

**Order now:** the O2 sensor and the MQ-136 (longer lead times); start burn-in a week before the event.

#### e) The demo

| Time | Action |
|---|---|
| 0:00–0:30 | "A buzzer at the manhole says the air is fine. Two metres down, it isn't." |
| 0:30–1:30 | Lower the probe into the sealed jar in three stops; the profile chart builds layer by layer. |
| 1:30–2:15 | **Memorable moment:** the top layer is safe, but O2 drops at the bottom layer, and the permit flips to **NO-GO**. The log records which contractor was refused entry. |
| 2:15–3:00 | The dashboard: permits and refusals by contractor; an attempted override is flagged. |
| 3:00–4:00 | Evidence, cost, next step (municipal contractor pilot). |

**Fallbacks:** sensors drift, so use the simulator replay of a recorded jar run (labelled "REPLAY"); a backup video.

#### f) Likely judge questions

| Question | Answer |
|---|---|
| Doesn't Bandicoot (the sewer robot) solve this? | Bandicoot removes the need for entry where it's deployed. Many tanks and small towns still use manual entry, and we make that safer and accountable. |
| MQ sensors are inaccurate. | They are for the prototype; the O2 cell is electrochemical. A product would use calibrated electrochemical sensors, and the profile-and-permit logic stays the same. |
| Who enforces the permit? | The municipality requires a permit ID on the work order, and the signed log makes skipping it visible. |

#### g) Risks and mitigations
- Gas safety at the venue: CO2 only, never H2S; H2S values come from the simulator.
- Sensor burn-in: do it before the event; keep the simulator as a fallback.
- Borderline originality: lead with the depth profile and the contractor accountability log, not the alarm.

---

## 4. Checklists

### Pre-event
- [ ] **4 Jan:** check the Hacksprint shortlist. Only if not shortlisted, **register here by 24 Jan** (closes 26 Jan) and pay ₹599 × 3 if charged at registration.
- [ ] Confirm the rules on Unstop/Internshala: abstract round, judging, the **pre-built code rule**, start time. Default: code is written during the 24 hours; pre-event work is design, datasets, keys, hardware tested with vendor examples, and sensor burn-in.
- [ ] Download CIC Modbus 2023; install pymodbus and scapy on all machines.
- [ ] Close the evidence gaps: an Indian ICS incident source; official sewer-death figures.
- [ ] Order the managed switch, USB-Ethernet adapter, O2 sensor and MQ-136.
- [ ] Tailscale: three machines, tags, ACLs; hotspot tested. The demo network (switch or router) runs offline and does not depend on venue Wi-Fi.
- [ ] Offline fallback: everything runs on agent A's laptop plus the local switch; a git bare repo on agent A.

### Day of
- [ ] Arrive before 10:00 AM on 5 Feb; check power and space for the conveyor.
- [ ] Simulated PLC by H2; checkpoints at H6, H12 and H17.
- [ ] Record the backup video at H17.
- [ ] Before judging: the conveyor running at normal speed, the attacker script ready, the dashboard open.

---

## 5. Which PS to lead with

**Lead with Modbus-Guard.** It is the council's top pick here (6.4), sits squarely on the Cybersecurity × Industry 4.0 themes in an MSME city, has a physical "racing conveyor" demo that suits 24 hours, and gives an AI & DS panel a real anomaly model to probe. Close its evidence gap before the event.

Use **Vayu-Probe** only if the team prefers a social-impact story and can burn in the sensors beforehand. It is more original (originality 8), but riskier to build in 24 hours (feasibility 4).
