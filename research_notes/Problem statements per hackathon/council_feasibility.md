# Council scorecard: Build Lead / Feasibility judge

Judge persona: **can this exact team (3 people: strong ML/software, one hardware builder with ESP32/RPi-class kit, based in South India) ship a convincing, working demo inside the event's time limit?** The scores weigh build hours, data and API lead times (Bhashini keys, government portals with no API, parts that must be ordered), cost, travel, and the risk of the demo failing on stage. The scores do **not** weigh novelty or prize value; other council members cover those.

Scored only from the five notes files and `tailscale-mesh.md`. No new research was done. Date of scoring: 14 Dec 2026.

**Scale:** 9–10 means a near-certain working demo. 7–8 means buildable with one manageable risk. 5–6 means buildable, but the demo or the data is shaky. 3–4 means a major blocker. 1–2 means do not attempt.

**Team-size flags (read first):**
- **BeachHack S8:** exactly 4 members, so the team must add one person.
- **Inceptrix 3.0:** 4–5 members with at least one woman, so the team must add one or two people, including a woman if none of the three is one.
- **She Builds Tech:** women-only teams of 2–4. The base trio is ineligible unless all three are women. Version 3.0 has already happened, so this sheet scores a likely 4.0 in about Oct 2027.
- **KAIROS:** 3–5 members (one source says 3–6). The trio is eligible. **HackTitan:** up to 8.
- **All other events:** the trio fits as-is.

**Calendar clashes that limit which picks are possible:**
- **KAIROS, DevQuest and Quasar:** 22–24 Jan. Choose one.
- **Agri-Tech KJSCE and Hackcelerate:** 28–30 Jan. Choose one.
- **Hacksprint, HackNexus and BeachHack:** 5–7 Feb. Choose one.
- **HACK 2027 and Inceptrix:** 18–20 Feb. Choose one.
- **HackTitan (2–4 Feb):** runs inside the DeveloperWeek build window (25 Jan–11 Feb).

**Long-lead items to start this week:**
- **Bhashini keys:** approval is manual. Use Sarvam, AI4Bharat open models or Polly as fallbacks.
- **Parts to order:** u-blox M8T raw-GNSS module, MLX90640 thermal array, MCP2515 CAN modules (plus spares), SX1276/SX1278 LoRa modules and HX711 load cells.
- **Voice-call account:** a Twilio trial only calls verified numbers, and Exotel requires business KYC.
- **Datasets to pre-download:** CDSCO NSQ PDFs, HCRL Car-Hacking, CWRU bearing data and MegaDetector weights.

---

## 1. Ingenium PRAGYAN'27 (NIT Trichy): hardware, abstract due 31 Dec, prototype shown 17 Jan

The build window is about 2.5 weeks, which is generous, but the partner problem statements (Constelli/VyomIC, or the Navy) were not readable. Every score assumes a domain match.

| Candidate | Score | Reason |
|---|---|---|
| P1 SpoofSentinel (GNSS spoof/jam detector) | 7 | Log replay makes the demo safe and legal, but the raw-measurement receiver (₹4–15k) must be ordered now and both NavIC-module availability and TEXBAT access are unverified. |
| P2 Ellai IMBL fisher beacon | 8 | It uses only commodity parts (ESP32 + GPS + LoRa + DFPlayer) and a geofence with a simulated feed is a deterministic demo; the risk is fit, because it only lands if the Navy remains a PS partner. |
| P3 TimeGuard (spoof-aware time server) | 5 | OCXO/TCXO sourcing and PPS disciplining take real work, and the demo is just a drift graph, which is visually weak on a hardware floor. |
| P4 Acoustic drone tripwire | 4 | TDOA needs a shared clock across nodes, fest-hall noise wrecks audio classification, and flying a quadcopter indoors may be refused. |
| P5 JalAudit | 2 | No matching track exists (Defence and Space only), so it fails at the abstract gate however easy it is to build. |
| P6 Current-signature motor monitor | 3 | It is buildable, but no Industrial Automation track is confirmed for 2027 and no evidence was gathered. |
| **PROPOSED P1-Lite: SpoofSentinel on the shared beacon board** | **8** | It drops the NavIC dependency: a single u-blox M8T plus a BNO085 IMU sits on the same ESP32/Pi + LoRa board as Ellai, rule checks plus an isolation forest run on replayed UBX logs, and the application layer is swapped (Space = PNT integrity, Defence/Navy = Ellai geofence), so one board covers whichever PS is released. |

**My top 2:** PROPOSED P1-Lite (8), then P2 Ellai (8). The abstract must quote the released partner PS.

---

## 2. KAIROS 2027 (Sathyabama, Chennai): 48h, AWS optional, Round 0 by 28 Dec

| Candidate | Score | Reason |
|---|---|---|
| K1 Kavach (digital-arrest guardian) | 6 | Android notification and accessibility permissions are fiddly, Bedrock access and credits are unconfirmed, and the scam-detector space is crowded, so "defence" Q&A will probe how it differs. |
| K2 Vellam Watch (Tamil flood voice reports) | 6 | Tamil ASR on place names is the weak link (Transcribe Tamil support is unverified), though the pin-drop fallback keeps the demo alive. |
| K3 Marunthu-Check (CDSCO NSQ batch checker) | 8 | The data is public and can be pre-parsed before the event, and 48h is ample; the only real risk is batch-number OCR on foil, which manual entry covers. |
| K4 Agent ATC | 5 | It is technically buildable, but the planted-conflict demo is fragile and abstract to a college panel. |
| K5 Paisa-Wapas | 4 | Its scope is thin for 48h, and synthetic SMS reduces the demo to a form-filler. |
| K6 Ghost-Fix Auditor | 4 | Viewpoint drift between before/after photos breaks the CV comparison, and 20–30 geotagged Chennai pairs must be collected beforehand. |

No proposed variant: K3 already is the buildable version.

**My top 2:** K3 Marunthu-Check, then K1 Kavach. Note that KAIROS clashes with DevQuest and Quasar.

---

## 3. Hackverse'27 (SRM Ramapuram): 24h, 31 Jan–1 Feb; only 2 of its 7 tracks are confirmed

| Candidate | Score | Reason |
|---|---|---|
| H1 Patta-Watch (EC change alarm) | 6 | TNREGINET has a CAPTCHA and no API, and Tamil OCR on EC PDFs is untested, so the demo must run on pre-downloaded EC snapshots. |
| H2 Ghost-Fix Auditor | 5 | The same photo-drift and pre-collection burden applies, in a 24h window. |
| H3 Kavach | 6 | It is only feasible in 24h if it was already built at KAIROS; from scratch, the Android permission work eats the day. |
| H4 Marunthu-Check | 7 | The pre-parsed CDSCO table makes 24h realistic, but the same faculty may judge Hackcelerate two days earlier, so it must not appear there too. |
| H5 Vellam Watch | 6 | Tamil place-name ASR again; it holds up only with the pin fallback. |
| H6 Deposit Shield (Web3 track) | 7 | Hash-anchoring on a testnet plus a clause scanner is small, safe 24h scope; the risk is the "why blockchain" grilling, not the build. |

**My top 2:** H4 Marunthu-Check (if Hackcelerate gets a hardware entry), then H6 Deposit Shield.

---

## 4. Hackcelerate '27 (SRM Ramapuram): 24h, 29–30 Jan

| Candidate | Score | Reason |
|---|---|---|
| C1 JalAudit | 7 | The parts are cheap, but the JSN-SR04T has a roughly 20 cm blind zone that makes a bucket "sump" inaccurate, so mount it high or measure with the YF-S201 flow sensor. |
| C2 Ellai beacon (reuse from Pragyan) | 8 | It arrives already built and debugged from 17 Jan, so the 24h goes into polish and a data dashboard; the risk is LoRa behaviour in a crowded hall (use a short range on the table). |
| C3 Marunthu-Check + NSQ analytics dashboard | 7 | It suits the Big Data department, but the same campus hosts Hackverse two days later, so pick one of the two events for it. |
| C4 Paisa-Wapas + AutoPay | 5 | It is buildable, but runs on synthetic SMS only, which makes for a thin live demo. |
| C5 Vellam Watch | 5 | The ASR risk remains, and the gauge variant duplicates other events in Chennai. |
| C6 Mismatch Pre-flight | 4 | It needs synthetic EPF/AIS/Form 16 documents and has fuzzy rule conflicts, so the demo is dry. |

**My top 2:** C2 Ellai (reuse), then C1 JalAudit. Note that Hackcelerate clashes with Agri-Tech KJSCE.

---

## 5. DeFy'27 (VIT Chennai): Web3 only, 24h final 9–10 Jan, Round 1 by about 24 Dec

| Candidate | Score | Reason |
|---|---|---|
| D1 Deposit Shield + Escrow Vault | 7 | The escrow contract and attestations are well-trodden Solidity, so the build is safe; the risk is the legal framing of on-chain rupee escrow. |
| D2 Patta-Chain | 5 | It depends on the same EC data access as H1 and needs a mock registry, so the demo is mostly staged. |
| D3 zk-Ellai | 5 | Nobody on the team has listed zk experience, and a fixed-point point-in-polygon circuit in Noir or Circom is a big 24h bet. |
| D4 Marunthu-Chain | 6 | It is easy to build because it reuses the CDSCO parser, but it is vulnerable to "why not a database?" with judges who reward Web3 depth. |
| D5 Ghost-Fix attestations | 4 | It inherits the photo-drift CV problem, and the chain adds little. |
| D6 Gig-Proof Credit | 4 | zkTLS/TLSNotary tooling is immature for 24h, and the signed-upload fallback guts the idea. |
| **PROPOSED zk-Ellai-Lite** | **7** | It keeps the privacy story but proves only a half-plane test against one straight IMBL segment, which is a single linear inequality per fix and trivial in Noir. The ECDSA-signed fixes come from a simulated feed (no hardware needed in Jan), and the batch Merkle root plus verifier go on Base Sepolia. |

**My top 2:** D1 Deposit Shield + Escrow, then PROPOSED zk-Ellai-Lite. The final (9–10 Jan) lands a week before the Pragyan prototype, so keep the hardware member off DeFy.

---

## 6. Hacksprint 3.0 (KAHE Coimbatore): 36h, 5–6 Feb, PPT by 28 Dec

| Candidate | Score | Reason |
|---|---|---|
| H1 Aanai-Mesh (elephant household alerts) | 7 | MegaDetector on a Pi is proven, but the MLX90640 (₹4–6k) must be ordered and Indian voice calls via Exotel (KYC) or a Twilio trial (verified numbers only) are an onboarding trap. |
| H2 Boar-Proof Claim | 7 | ESP32-CAM + PIR + relay strobe is cheap and robust; the weakness is classifying a boar video played at a camera, which can look staged. |
| H3 Vish-Path (snakebite ASV router) | 6 | It is all software, so it is feasible, but there is no live stock feed and the "pharmacist ping" ledger is simulated end to end. |
| H4 Mandi Net-Realisation | 4 | It enters a crowded category, and stale Agmarknet data makes the live numbers unconvincing. |
| H5 Vaasippu Meter (Tamil reading fluency) | 5 | Child-speech ASR accuracy is unknown, and forced alignment for Tamil with IndicConformer is untested by the team. |
| H6 Ghost-Fix (Coimbatore) | 3 | It is off the strongest track and carries the photo-drift risk. |
| **PROPOSED Aanai-Mesh-GSM** | **8** | It replaces the cloud voice-call API with a 4G modem (A7670/SIM7600 class) on the node that places the Tamil pre-recorded call or SMS directly, falling back to a Telegram bot. Thermal stays optional (PIR + NoIR + MegaDetector), so there is no KYC and no ₹6k sensor dependency. |

**My top 2:** PROPOSED Aanai-Mesh-GSM, then H2 Boar-Proof Claim. Hacksprint clashes with HackNexus and BeachHack.

---

## 7. MICROHACK'27 ("MICROCHIP" centre, Chennai): 36h, 25 Feb; treat 23 Jan as the registration deadline

| Candidate | Score | Reason |
|---|---|---|
| M1 CAN-Guard (TinyML CAN IDS) | 8 | MCP2515 modules are cheap, the HCRL/ORNL datasets exist, and the speedometer-needle demo is dramatic. The risk is 3.3 V/5 V transceiver quirks and crystal-frequency config, so bring spare modules and wire the bus a week early. |
| M2 Cell-Sentinel (BMS runaway prediction) | 5 | Heating Li-ion cells at a venue is a safety and organiser problem, and a supercap or resistor stand-in weakens the claim. |
| M3 Motor-Pulse | 6 | The coin-on-fan demo is reliable, but the motor PS itself is unconfirmed and predictive maintenance is crowded. |
| M4 OTA-Seal (secure boot + ATECC608) | 5 | ESP32 secure-boot eFuses are irreversible, so one mistake bricks a board mid-hack; app-level signature checks are safer but less impressive. |
| M5 Vellam gauge | 3 | It is off the official problem statements at an event that publishes its own. |
| M6 JalAudit | 3 | It is off the official problem statements as well. |

**My top 2:** M1 CAN-Guard, then M3 Motor-Pulse (only if the motor PS is confirmed).

---

## 8. HackIndia Overdrive (Rasipuram, Namakkal): 11–12 Feb, duration unknown, about 350 km travel

| Candidate | Score | Reason |
|---|---|---|
| N1 Kavach | 6 | It is feasible as a third iteration, but HackIndia rewards a working demo (25%) and the Android permission flow is the most likely live failure. |
| N2 Deposit Shield | 5 | The sponsor chain or SDK is unknown, so the choice of chain is a guess until bounties drop. |
| N3 Mutta-Kaval (poultry heat-stress sentinel) | 7 | DHT22/SHT31 sensors, a relay fan and the Open-Meteo forecast are trivial, and the heat-gun demo is deterministic; the MQ-137 NH₃ calibration is decorative, and the egg-belt evidence is unsourced. |
| N4 OTP-Access | 5 | It is buildable on the web, but abstract for this panel. |
| N5 Aanai-Mesh (reuse) | 7 | It would be ready-built from Hacksprint, but transporting the node and setting it up after 350 km of travel adds fragility. |
| N6 Paisa-Wapas | 4 | Its scope is thin. |

No proposed variant.

**My top 2:** N3 Mutta-Kaval, then N5 Aanai-Mesh.

---

## 9. HACK 2027 (SIMATS Saveetha): 24h finale 18–19 Feb; official problem statements arrive about 1 Jan, and the tracks are App Dev + Cyber

| Candidate | Score | Reason |
|---|---|---|
| S1 Kavach | 6 | It fits Cyber and has been iterated before, but the Android build remains the stage risk, and it may not match the released problem statements. |
| S2 APK-Sentry (WhatsApp APK triage bot) | 8 | androguard static features, a Drebin/CIC-AndMal classifier and a Telegram bot are all mature and fully buildable in 24h; the only risk is handling live malware, so use known samples in a VM. |
| S3 Ghost-Fix (GCC) | 4 | The photo-drift risk and pre-collection burden apply. |
| S4 Vellam Watch | 5 | The ASR risk applies, and the same idea is already circulating at other Chennai events. |
| S5 Paisa-Wapas | 4 | Its scope is thin. |
| S6 Vish-Path | 5 | It only fits if a HealthTech problem statement exists, and the data is all simulated. |

**My top 2:** S2 APK-Sentry, then S1 Kavach. Both must be re-mapped to the released problem statements, and HACK 2027 clashes with Inceptrix.

---

## 10. HackNexus'27 (KPRIET Coimbatore): 24h, 5–6 Feb, ₹599/person

| Candidate | Score | Reason |
|---|---|---|
| K1 Vish-Path | 6 | It is software-only, which suits 24h, but every input is simulated. |
| K2 Motor-Pulse | 7 | The parts cost about ₹600, the CWRU data exists and the coin-on-fan demo works first time; the risk is that it reads as generic. |
| K3 Modbus-Guard | 7 | pymodbus traffic, an ESP32 Modbus slave and a motor give a deterministic attack/block demo; self-generated traffic sidesteps the slow SWaT request. |
| K4 Kavach | 5 | It is reused yet again, with the same Android risk. |
| K5 Vayu-Probe (sewer gas probe) | 4 | MQ sensors need a long burn-in, electrochemical H₂S sensors are expensive, and creating a gas source at the venue is a safety issue. |
| K6 Aanai-Mesh | 6 | 24h is tight for the camera, the model and the calling path together. |

**My top 2:** K3 Modbus-Guard, then K2 Motor-Pulse. HackNexus is a fallback event only, given the fee and the clash.

---

## 11. Agri-Tech Hackathon (KJSCE Mumbai): 24h, 28–29 Jan; hardware PS on 13 Jan, software PS on 26 Jan; "only paid teams claim PS"

| Candidate | Score | Reason |
|---|---|---|
| A1 Kata-Sentinel (tamper-proof cane scale) | 8 | HX711 + load cells + servo reference weight + HMAC'd QR slip come to about ₹1.5k, and the "hidden trader remote" demo is deterministic; the risks are load-cell drift and redesign if the 13 Jan hardware PS points elsewhere. |
| A2 Ganna-Queue + FRP clock | 5 | Per-plot Sentinel-2 maturity plus OR-Tools is a lot for 24h, and the FRP 14-day rule and interest basis are unverified. |
| A3 Raat-Pahara (boar deterrent + claim) | 6 | The hardware is easy (shared with Hacksprint H2), but boar damage to cane is not evidenced and low-light classification is weak. |
| A4 Koyta Khata (cutter ledger) | 5 | It needs Marathi voice UX built by a South Indian team with no Marathi speaker, plus Bhashini lead time, so the demo can't be validated by ear. |
| A5 Ratoon Gap-Map | 3 | There is no ratoon footage, about 200 frames would need hand annotation, and 10 m Sentinel pixels can't see the gaps. |
| A6 Pani-Paavti (water receipt) | 6 | A soil sensor, a flow sensor and a solenoid are cheap and reliable, but it is crowded and compared directly with Baramati/Microsoft. |

Travel to Mumbai plus a possible fee adds cost risk.

**My top 2:** A1 Kata-Sentinel, then A6 Pani-Paavti.

---

## 12. Quasar 5.0 (VPPCOE Sion, Mumbai): 36h, 23–24 Jan; register by 21 Dec, PPT by 25 Dec; 100-PPT cap per PS; AI-written PPT banned

| Candidate | Score | Reason |
|---|---|---|
| Q1 Segregation Scorecard (PS02) | 6 | The load cell is easy, but contamination detection on mixed wet waste is a hard vision problem; it needs a top-down tray shot and self-shot training images. |
| Q2 Kabadi-Kata (PS02) | 6 | The hardware is trivially shared with A1, but alone it reads as "a scale", not waste management. |
| Q3 Pit-Pulse compost monitor (PS02) | 4 | Composting takes days and won't change in 36h, the gas sensors are qualitative, and it overlaps head-on with CompostIQ. |
| Q4 Kampan-Kavach (Vibration PS) | 6 | It is technically easy, but the PS text is unknown, so the team could build the wrong thing. |
| Q5 Dhoka-Dhwani (building tilt) | 5 | The tilt and crack-slider demo is simple, but the PS text is unknown and the liability framing is awkward. |
| Q6 Collections Conduct Guard (PS01) | 2 | PS01 was full at 100/100 on 11 Dec, so it is not enterable. |
| **PROPOSED Society Waste Ledger (Q1 + Q2 merged)** | **7** | One HX711 station weighs wet bins (plus a single tray photo graded by a simple contamination classifier) and dry-sale lots (signed tamper-check receipt). It is one board, shared with Kata-Sentinel, and keeps the PS02 "install in a society" brief literal. |

**My top 2:** PROPOSED Society Waste Ledger, then Q4 (only after reading the Vibration PS PDF). The registration deadline is days away, and Quasar clashes with KAIROS and DevQuest.

---

## 13. ImpactHack 2027 (Bristol Mumbai campus): 24h, 13–14 Feb; no tracks published; Mumbai eligibility unconfirmed

| Candidate | Score | Reason |
|---|---|---|
| I1 Kavach | 5 | It is buildable, but a UK-style data-science panel will want measured evaluation, which synthetic sessions can't give. |
| I2 Remit-Real (UK→India remittance cost) | 6 | World Bank RPW data is public and the build is small, so it is easy; the risk is thin ML depth for an "AI and data science" event. |
| I3 Monsoon waterlog nowcaster | 5 | Mumbai ground truth is scarce and IMD access is uncertain, so an honest evaluation may be empty. |
| I4 Ghost-Fix (Mumbai) | 3 | It needs photo pairs collected in a city the team doesn't live in. |
| I5 Dust-Proof | 5 | Sentinel-2 change detection of construction sites in 24h is ambitious, and OpenAQ station coverage may be sparse. |
| I6 Mismatch / Paisa-Wapas | 4 | They are rule engines on synthetic data, with little data-science depth. |
| **PROPOSED Dust-Proof Lite** | **7** | It drops satellite change detection and uses OpenAQ PM10 plus Open-Meteo wind to draw upwind cones against OSM-tagged construction sites. It shows an honest backtest on 3–5 pre-selected spike days, and the whole pipeline can be pre-built and bent to a sponsor track on the day. |

**My top 2:** PROPOSED Dust-Proof Lite, then I2 Remit-Real. Confirm that non-Bristol students may enter the Mumbai hub before booking travel.

---

## 14. Inceptrix 3.0 (JAIN Bengaluru): 24h final 19–20 Feb; Round 1 by 24 Dec; **4–5 members including a woman**

| Candidate | Score | Reason |
|---|---|---|
| I-1 Kere-Sentinel (lake fish-kill warning) | 5 | A real DO probe costs ₹10k+, the proxy sensors can't see the yeast-bucket oxygen drop they claim to demo, and the only labels are dates of fish kills reported in the news. |
| I-2 JalAudit | 7 | The cheap, proven hardware and bucket demo carry it; the risks are the sensor's blind zone and feeling generic. |
| I-3 Ghost-Fix | 4 | It has the photo-drift risk and needs Bengaluru photo pairs. |
| I-4 Deposit Shield | 6 | It is a light build that judges can relate to, but without a Web3 track the chain part looks bolted on. |
| I-5 Kavach | 5 | Its fourth outing; it is crowded and carries the Android risk. |
| I-6 OTP-Access | 5 | It is buildable on the web, but niche for a general panel. |
| **PROPOSED Kere-Sentinel Sat-first** | **6** | It leads with a Sentinel-2 NDCI plus night-calm/cloud backtest on 3–4 dated kills, and keeps only a temperature/pH float as a live prop. That removes the false DO claim, but the live demo is still weak. |

**My top 2:** I-2 JalAudit, then I-4 Deposit Shield. Inceptrix clashes with HACK 2027 and needs a fourth member who is a woman (if none of the three is), so HACK 2027 is the easier choice.

---

## 15. DevQuest 2027 (CMR University × MastryHub, Bengaluru): 30h, 22–23 Jan, ideas by 10 Jan

| Candidate | Score | Reason |
|---|---|---|
| D-1 JalAudit (Hardware) | 7 | 30h is ample, but the "live sump over Tailscale from a real apartment" depends on home power, 4G and venue Wi-Fi, so keep a local bucket rig as the primary demo. |
| D-2 Kere-Sentinel | 5 | It has the same DO-sensor problem as I-1. |
| D-3 Deposit Shield (Web3) | 6 | It is a safe build, but the "just use a timestamp server" objection is likely. |
| D-4 Fix-Escrow | 5 | The CV oracle inherits the photo-drift problem, and escrow plus oracle plus vendor reputation is a lot to build in 30h. |
| D-5 Paisa-Wapas | 4 | Its scope is thin. |
| D-6 Agent ATC | 4 | It reads abstract to this panel, and the demo is fragile. |

**My top 2:** D-1 JalAudit, then D-3 Deposit Shield. DevQuest clashes with KAIROS and Quasar.

---

## 16. BeachHack Season 8 (CCE, at Chavakkad beach): 36h, 5–7 Feb; **exactly 4 members**; deck by 25 Dec

| Candidate | Score | Reason |
|---|---|---|
| B-1 Kadal-Kavalan (harbour-bar risk + capsize SOS) | 7 | MPU6050 capsize detection and a LoRa beacon are easy, but INCOIS API access is unverified (Open-Meteo Marine is the fallback) and tipping electronics into real surf risks the only unit. |
| B-2 Theeram Watch (sea-incursion warning) | 4 | Shoreline extraction at 10 m and a run-up sensor on a live beach are both unreliable in 36h. |
| B-3 Ottakku (elder check-in agent) | 6 | Sensor plus agent is buildable, but it needs Malayalam ASR/TTS (Bhashini lead time) and a Malayalam speaker to check the voice UX. |
| B-4 Kavach | 5 | It works with a Malayalam voice, but the Android risk and its crowding remain. |
| B-5 Paisa-Wapas | 4 | Its scope is thin. |
| B-6 Agent ATC | 4 | It depends on an unknown Toolchain brief. |
| **PROPOSED Kadal-Kavalan on the Ellai board** | **8** | It reuses the ESP32 + GPS + LoRa + IMU board from Pragyan/Hackcelerate in an IP67 box, adds capsize logic and an n8n escalation flow, and uses rule-based bar risk from Open-Meteo Marine. A spare unit goes in a sea-water tub for the tip test, and the real-sea dip is a bonus only. |

**My top 2:** PROPOSED Kadal-Kavalan, then B-3 Ottakku. BeachHack clashes with Hacksprint; pick whichever event the team can staff (BeachHack needs a fourth member).

---

## 17. She Builds Tech (KSUM; scored for a likely 4.0, about Oct 2027, 20h, women-only teams of 2–4)

| Candidate | Score | Reason |
|---|---|---|
| S-1 Ottakku for NRI families | 6 | A 20h scope (voice check-in + dashboard + one sensor) is realistic, but the Malayalam voice stack needs Bhashini or Sarvam set up in advance. |
| S-2 Kavach for families | 5 | It is buildable, but it competes with banks' own fraud features and carries the Android risk. |
| S-3 Vaayana-Meter (Malayalam reading) | 5 | Child-speech ASR accuracy and the consent needed to record minors both block a credible validation. |
| S-4 Saathi-Clinic (migrant triage bridge) | 4 | Bhashini speech-to-speech across 4 languages, plus medical liability, is too much for 20h. |
| S-5 Theeram Watch SaaS | 3 | It has the weakest build (shoreline CV) and a slow government sales story at a startup-lens event. |

The team is ineligible unless it is all women. No proposed variant.

**My top 2:** S-1 Ottakku, then S-2 Kavach.

---

## 18. DeveloperWeek 2027 (Devpost, online 25 Jan–11 Feb): sponsor briefs due in January

| Candidate | Score | Reason |
|---|---|---|
| DW-1 Agent ATC | 7 | Three weeks is enough for leases, a radar and a planted-conflict demo, but "semantic conflict prediction" is a research problem, so scope it to a speculative merge plus tests. |
| DW-2 Agent Flight Recorder (Databricks) | 7 | OTel → Delta → bisect is a solid data-engineering build, but the Databricks brief may want something else and the free tier's limits are unknown. |
| DW-3 Backstage agent-ownership plugin | 4 | It is entirely contingent on the Spotify brief being about Backstage, and setting Backstage up is heavy. |
| DW-4 MCP Token Tax Gateway | 6 | It is buildable, but partly commoditised, and the measured gains may look small. |
| DW-5 Sandboxed Podman runners + kill switch | 7 | Rootless Podman plus a SQL/shell interceptor gives a deterministic "DROP TABLE frozen" demo; the overlap with agents' built-in permissions must be explained. |
| DW-6 OTP-Access | 4 | It depends on a MESCIUS documents brief, and the mesh isn't used. |
| **PROPOSED ATC + Sandbox (DW-1 core, DW-5 as a module)** | **8** | One codebase earns three sponsor shots: leases and a radar across a 3-node tailnet, each agent in a Podman sandbox (Red Hat), and one agent on Crusoe inference. The demo is a recorded conflict and the frozen DROP, so it doesn't depend on live wifi. |

Prizes require a W-8BEN.

**My top 2:** PROPOSED ATC + Sandbox, then DW-2 Flight Recorder (if the Databricks brief fits).

---

## 19. Hack-Nation Global AI 8 (online/hubs): 24h, 27–28 Feb; selective entry; a sponsor challenge is mandatory

| Candidate | Score | Reason |
|---|---|---|
| HN-1 Agent ATC Lite | 6 | It must be new work (it can't reuse the DeveloperWeek code), and it is ineligible if no devtools/agents challenge appears. |
| HN-2 Kavach voice guardian | 5 | An ElevenLabs voice is easy to add, but the Android pipeline in 24h is risky, and an MIT panel needs a global framing. |
| HN-3 Vellam Watch | 5 | It only fits a climate/World Bank challenge, and the Tamil ASR risk remains. |
| HN-4 Bait-Listing Detector | 5 | Bright Data plus pHash/CLIP is buildable, but scraping terms of service and the need for a matching challenge both cap it. |
| HN-5 Consent-Mesh diligence agents | 3 | It has no pain evidence, needs a niche challenge, and reads as a mesh gimmick. |
| HN-6 OTP-Access (web) | 6 | Playwright plus an accessibility-tree agent against its own demo site is deterministic in 24h; it needs an OpenAI computer-use or Mozilla-type challenge. |

The first gate is getting accepted (about 2,000 of 5,500 were accepted in 2026). The 24h runs overnight IST, which is fine online. No proposed variant: the challenge list decides.

**My top 2:** HN-6 OTP-Access, then HN-1 ATC Lite.

---

## 20. HackTitan (online, 2–4 Feb, 48h; Databases/DevOps tags; organiser unverified)

| Candidate | Score | Reason |
|---|---|---|
| HT-1 Migration Guard (agent SQL firewall) | 8 | A pglast AST classifier, template-DB branches and a replay of the Replit DELETE are well-scoped for 48h; the limit is pgwire edge cases, so state "simple query protocol only". |
| HT-2 Agent ATC (DevOps cut) | 4 | Submitting it here and at DeveloperWeek in the same window is self-plagiarism. |
| HT-3 JalAudit + TimescaleDB | 6 | The hardware is already in hand by February and the time-series angle is real, but a remote sensor demo online depends on home 4G. |
| HT-4 Mismatch Pre-flight | 5 | DuckDB fuzzy joins are easy, but synthetic documents make it a toy. |
| HT-5 Flaky-Test Court | 6 | It is buildable from GitHub Actions logs, but it needs a real flaky repo to make the clustering convincing. |

Legitimacy risk: there is no Devpost page and the organiser is unidentified. Spend effort only once both are confirmed.

**My top 2:** HT-1 Migration Guard, then HT-3 JalAudit.

---

## Reuse plan

**Platform A, the "Ellai board"** (ESP32 or Pi + u-blox M8T + IMU + SX1276 LoRa + DFPlayer, in an IP67 box). Build two units by 10 Jan:
- **Pragyan, 17 Jan:** SpoofSentinel-Lite or Ellai, depending on the released PS.
- **Hackcelerate, 29–30 Jan:** Ellai, polished.
- **BeachHack, 5–7 Feb:** Kadal-Kavalan, adding capsize detection and n8n.
- **DeFy, 9–10 Jan:** zk-Ellai-Lite borrows only its signed-fix firmware as a simulated feed.

This is the strongest reuse in the calendar. Each event gets a different user and failure mode (spoofing, border crossing, capsize), so it reads as a platform, not a recycled project.

**Platform B, the "HX711 scale"** (load cells + servo reference weight + HMAC/QR):
- **Agri-Tech KJSCE:** Kata-Sentinel.
- **Quasar:** Society Waste Ledger.

The two events are both in Mumbai, a week apart, with different PS themes (cane vs society waste). That is acceptable reuse as long as each deck leads with its own domain. Quasar's PPT deadline (25 Dec) forces this board's design early.

**Platform C, the "clip-on sensor node"** (ESP32 + accelerometer + CT clamp + relay):
- **MICROHACK:** Motor-Pulse.
- **HackNexus:** Motor-Pulse or Modbus-Guard's slave.
- **Quasar:** Kampan-Kavach.
- **HackIndia:** Mutta-Kaval (swap the sensors for SHT31 + a fan).

These are cheap, so build them as needed.

**Software cores that travel:**
- **Marunthu-Check:** KAIROS, then either Hackverse or Hackcelerate (not both, because the same campus and probably the same faculty judge them two days apart).
- **Kavach:** at most two events.
- **Agent ATC + Sandbox:** DeveloperWeek only.
- **Migration Guard:** HackTitan only.
- **OTP-Access:** Hack-Nation.

**Reuse that would look lazy, or break rules:**
- Kavach at 5–6 events. It is the single most over-assigned idea in the notes, so cap it at two, and never two in Chennai, where KAIROS, Hackverse and HACK 2027 judges overlap.
- JalAudit at Hackcelerate, DevQuest, Inceptrix and HackTitan. Pick one Bengaluru outing.
- Agent ATC at DeveloperWeek, HackTitan and Hack-Nation, all within one month. Devpost and Hack-Nation require new work, and the overlap is visible on GitHub.
- The same CDSCO deck on the SRM Ramapuram campus twice in one week.
- Aanai-Mesh at both Hacksprint and HackIndia only if no new layer is added, for example the GSM path or a lane-prediction model.

**Tailscale:** it is genuinely useful only for DeveloperWeek (a 3-node agent fleet) and, optionally, HackTitan HT-3 (a remote sensor). For on-stage hardware demos, keep everything local and on a phone hotspot, with a recorded backup video.
