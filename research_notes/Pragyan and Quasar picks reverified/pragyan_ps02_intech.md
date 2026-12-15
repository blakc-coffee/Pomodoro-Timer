# Pragyan'27 Industrial PS-02 (INTECH Additive): early failure detection in LPBF — three concepts, scored

Researched 15 Dec 2026. Primary source: the PS text at `sources/1847928_Industrial_Automation.txt` (cited below as **[PS]**; it is the local copy of the Unstop 1847928 PS PDF). Web pages that could not be opened are listed under Gaps.

## 1. What exactly does the PS require, and how does a team without an LPBF machine demonstrate it?

### Takeaway
The PS does **not** ask for ML on LPBF data. It asks for a **self-built desktop powder-bed testbed** that mimics the LPBF layer cycle, with a camera plus two or more non-camera sensors, at least three fault modes injected on command, and a layer-by-layer detector that pauses the machine. Hardware carries 30% of the marks and detection performance 25%. No team has an LPBF machine, so every team demonstrates the same way: on the testbed, with salt standing in for metal powder. All three concepts below must therefore build the same core rig. They differ in how they sense, inject faults and detect.

### Cited findings (all from [PS] unless noted)
- Type is "Hardware + Software (hardware is the main deliverable)". The rig must not melt metal or anything else, and no real LPBF machine may be used. — [PS §1 table, §4]
- **Layer cycle:** a blade or roller spreads powder over a bed of about 80 × 80 mm or larger. At least 20 consecutive layers run automatically. Layer time is declared by the team and must be 20 s or less. — [PS §5.1]
- **Imaging:** a fixed camera with controlled lighting (raking light recommended). At least one image per layer after recoating, tagged with the layer number, at about 640 × 480 or better. — [PS §5.1]
- **Sensing:** at least two non-camera channels per layer that reveal the implemented faults (vibration, zone temperatures, fan speed, pressure, motor current). — [PS §5.1]
- **Fault injection:** each fault is commanded by mode, severity, start layer and ramp, and builds up over at least 3 layers. At least two modes are injected automatically by servo, relay or PWM. At most one may be manual, and it must be logged on the scheduler console. — [PS §5.1]
- **Failure modes:** at least three. One must be visible to the camera (collision or spreading). One must be visible to a non-camera sensor (overheating, lack of fusion, or gas flow). — [PS §5.1]
- **Controller:** an MCU (Arduino or ESP32) drives the hardware, and a laptop or Raspberry Pi runs the detector over USB or Wi-Fi. Required commands: start layer, pause, resume, e-stop, inject fault, read sensors. — [PS §5.1]
- **Closed loop:** a CRITICAL alert makes the rig pause itself and light an LED, tower light or buzzer. Resume is manual. — [PS §5.1]
- **Safety:** no melting or burning. Heated surfaces stay at 80 °C or below, enforced in firmware and backed by a hardware thermal cutoff. PTC heaters rated above 80 °C are banned. Powder must be fine salt or baking soda only. Supply must be 12 or 24 V with a physical e-stop. Any laser must be Class 2 (1 mW or less). — [PS §5.1]
- **Budget cap: ₹15,000**, excluding laptop and tools, at true prices. A reference build costs about ₹12,000, and reusing old 3D-printer or CNC parts is encouraged. Teams must build the rig themselves; a pre-assembled testbed is not allowed. — [PS §5.1, §8]. This cap is **tighter than the team's ₹25k per-event comfort level** in context.md.
- **Detector:** runs layer by layer and may use only data up to the current layer (looking ahead disqualifies). It must fuse at least one image channel with at least one sensor channel. It may be ML, statistical or rule-based, but must be trained or calibrated on the team's own runs. — [PS §5.2]
- **Output per layer:** layer, risk_score (0–1), alert_level (OK, WARNING or CRITICAL), failure_type, and location (a grid of at least 4 × 4, or a mm box; a heater-zone grid of at least 2 × 2 is acceptable for heat modes). Must run in under 10 s per layer and faster than the layer cycle. — [PS §5.2]
- **One command:** `python run.py --seed N`. The seed sets mode, onset and severity, and is written to a ground-truth log the detector cannot read. — [PS §5.2]
- **Scoring rules:** a CRITICAL alert before onset is a false alarm. Lead time = failure layer − alert layer. No CRITICAL by the failure layer is a miss. — [PS §5.2]
- **Data:** the team records at least 4 healthy runs and 2 runs per fault, each of 20 or more layers. Train and test are split by run, and test runs are locked before tuning. A detector trained on healthy runs only is acceptable. Public or simulated data may be added if cited with its licence. — [PS §6]
- **Deliverables:** live testbed; code with README; a 1-page hardware data sheet (block diagram, wiring, BOM with prices, what each part represents); a 2-page write-up; a 2-minute backup video. — [PS §7]
- **Demo:** a 5-minute demo plus 5 minutes of questions. A judge picks the seed and the team runs a **12-layer** build, with onset between layers 3 and 6 ramping over at least 3 layers. — [PS §7]
- **Evaluation weights:**

  | Criterion | Weight |
  |---|---|
  | Hardware and live demo | 30 |
  | Early detection (lead time, catch rate, false alarms per 100 healthy layers, per mode) | 25 |
  | Validation honesty | 15 |
  | Cost and documentation | 10 |
  | Software and operator view | 10 |
  | Innovation | 5 |
  | Presentation and relevance (cost-saving story, transfer to real LPBF) | 5 |

  Tie-breaks go to the lower false-alarm rate, then the earlier average detection. — [PS §9]
- **Appendix A reference analogues** (optional):

  | Fault | Analogue and injection | Sensing |
  |---|---|---|
  | Collision | Servo pop-up pin, or a shim under the blade | Vibration, DC-motor current, stall detection, image streaks |
  | Spreading | Notched blade, or a hopper-gate servo for short feed | Camera |
  | Over-heat / lack of fusion | A 2 × 2 grid of 12 V heaters under an aluminium plate, MOSFET-switched; one zone driven above or below setpoint | Zone temperature probes |
  | Gas flow | Servo flap over the fan inlet | Fan tach, current, pressure |

  Sensing tips from the appendix: stepper current does not show load, so use a DC recoater with a current sensor, or a vibration sensor. Four temperature probes give 2 × 2 location, and an IR array (₹2–8k) gives 4 × 4. Keep baking soda away from heat. Fix the camera's focus and exposure. — [PS App. A]
- Event rounds: PPT due 31 Dec 2026; an online demo of a prototype at least 50% complete, 18–24 Jan 2027; the final at NIT Trichy, 20 Feb 2027, with the hardware present. The prototype must stay consistent with the Round 1 proposal. — [context.md; sources/1847928_Rule_book.txt lines 27–71]

### Inferences
- The coordinator's "FDM printer as a stand-in" idea does **not** comply as a demo: the PS requires powder spreading over at least 80 × 80 mm. An old FDM printer is still a good **parts donor** (Z lead screw, steppers, end-stops, 12/24 V PSU, frame), and the PS explicitly encourages this. An "acoustic sensor on a test rig" fits as one of the non-camera channels.
- Because the PS fixes the rig, every team builds broadly the same thing. Marks will separate on three things:
  - reliable 20-layer automation and the pause loop (30);
  - a **low false-alarm rate with lead time**, which is also the tie-breaker (25);
  - visible run-level validation discipline (15).

  Innovation is worth only 5. A strong-ML team should put its ML strength into calibrated thresholds and false-alarm control, not into model novelty.
- The ₹15k cap rules out an IR thermal array above about ₹2–3k if the budget is tight. MLX90640 modules sit at the top of the ₹2–8k range the PS quotes, so a 2 × 2 probe grid is the safe default.

### Gaps
- No official clarification or FAQ page for PS-02 was found beyond the PS PDF. It was not checked whether INTECH has issued Q&A on Unstop.

## 2. Who is INTECH Additive Solutions and what would they value?

### Takeaway
INTECH is a Bengaluru LPBF machine OEM (founded 2012) that calls itself the first Indian OEM to develop and supply LPBF printers. Its iFusion range runs from a 150 mm research machine to an eight-laser iFusion450, launched at IMTEX Forming 2026, aimed at aerospace, defence, automotive, energy and tooling. As the machine maker, INTECH is likely to value monitoring that could plausibly bolt onto its own machines: a recoater and camera layer cycle, cheap sensors, and low false alarms.

### Cited findings
- Founded 2012 in Bengaluru; describes itself as the first Indian OEM to develop and supply LPBF printers. — [3D Printing Industry, iFusion325 launch](https://3dprintingindustry.com/news/intech-additive-solutions-launches-new-ifusion325-metal-3d-printer-technical-specifications-and-pricing-218011/); [3Dnatives directory](https://www.3dnatives.com/en/3d-printing-directory/intech-additive-solutions)
- iFusion SF1 and iFusion LF were launched in 2020–21. The second-generation iFusion150 (formerly SF1) has a build volume of Ø150 × 180 mm. — [Metal AM, iFusion150](https://www.metal-am.com/intech-additive-solutions-reveals-second-generation-ifusion150-metal-3d-printer/); [3DPI, SF1 and LF](https://3dprintingindustry.com/news/intech-additive-solutions-launches-ifusion-sf1-and-ifusion-lfmulti-slm-metal-3d-printers-167788/)
- The iFusion LF has a 450 × 450 × 450 mm build volume and scales from a single 500 W laser to quad lasers. — [TCT Magazine](https://www.tctmagazine.com/additive-manufacturing-3d-printing-news/intech-additive-large-format-ifusion-lf-3d-printer/); [3DPrint.com](https://3dprint.com/278147/intech-launches-ifusion-lf-series-of-large-format-metal-3d-printers/)
- The iFusion325 (325 × 325 × 420 mm) was shown at Formnext 2022. — [Metal AM](https://www.metal-am.com/intech-additive-solutions-showcases-ifusion325-at-formnext/)
- The eight-laser iFusion450 (Infinity Series) was launched at IMTEX Forming 2026, Bengaluru, for aerospace and defence, automotive, energy and tooling. — [Metal AM](https://www.metal-am.com/intech-launches-eight-laser-ifusion450-metal-am-machine/); [3D Printing Industry](https://3dprintingindustry.com/news/new-eight-laser-metal-am-system-launched-by-intech-additive-solutions-248594/)
- Reported orders for iFusion LPBF printers worth $2M. — [VoxelMatters](https://www.voxelmatters.com/intech-additive-solutions-receives-orders-of-ifusion-metal-l-pbf-printers-for-2m.md) (headline only; the body was not opened)

### Inferences
- INTECH's own PS stresses low cost, honest real-versus-analogue statements, and "how it would carry over to a real LPBF machine" [PS §9]. They want a credible path to a retrofit product, not a lab curiosity. A pitch that maps each testbed sensor to a real machine signal will land well. Examples:
  - recoater motor current maps to the iFusion recoater drive;
  - the fan tach maps to the gas-flow loop;
  - zone temperatures map to plate heating or optical tomography.
- With eight lasers and large builds, failed builds on the iFusion450 are long and costly. This is an inference; no INTECH failure statistics were found.

### Gaps
- INTECH's own website (intechadditive.com) was not opened. It is not confirmed whether iFusion ships with built-in recoater or melt-pool monitoring.
- The iFusion450-8 laser power and build volume could not be confirmed from the 2026 coverage that was found.

## 3. Public datasets (NIST, ORNL Peregrine, melt-pool, recoater streaks): licences and sizes

### Takeaway
Usable public layerwise-image data exists, mainly the ORNL Peregrine family (EOS M290, AddUp, Concept Laser M2; pixel-wise anomaly labels) and NIST AMMT / AM Bench (melt-pool, thermography, layer images). Licences and sizes could not be confirmed because ORNL's DOI server was down. These datasets are optional: the PS demands the team's own recorded runs. They are useful for pretraining and for the "carry-over to real LPBF" slide.

### Cited findings
**ORNL Peregrine**
- **v2021-03:** layer-wise powder-bed images from L-PBF, E-PBF and binder jet, 20 layers per technology. Each layer has calibrated images and pixel-wise ground-truth labels made by printer technicians in the Peregrine software. Collected 2016–2020 and compiled March 2021. DOI page: doi.ccs.ornl.gov/dataset/e2decf63-…. — [Sandia RAIICE mirror](https://www.sandia.gov/raiice/2026/08/07/layer-wise-imaging-dataset-from-powder-bed-additive-manufacturing-processes-for-machine-learning-applications-peregrine-v2021-03/)
- **v2022-10 and v2022-10.1:** six multi-modal layer-wise datasets for CV and ML anomaly detection. L-PBF data comes from EOS M290 and AddUp FormUp 350 printers, and binder-jet data from an ExOne M-Flex. DOI 10.13139/ORNLNCCS/1923043 (published 2023-02-13). — [Sandia RAIICE v2022-10.1](https://www.sandia.gov/raiice/2026/08/07/layer-wise-imaging-dataset-from-powder-bed-additive-manufacturing-processes-for-machine-learning-applications-peregrine-v2022-10-1/); [v2022-10](https://www.sandia.gov/raiice/2026/08/07/layer-wise-imaging-dataset-from-powder-bed-additive-manufacturing-processes-for-machine-learning-applications-peregrine-v2022-10/)
- **2025 Peregrine ISM dataset:** four builds (Concept Laser M2 L-PBF and ExOne Innovent binder jet) in HDF5, with process anomalies annotated on 37 layers. OSTI record 2588140, last updated 17 Sep 2025. — [Sandia RAIICE](https://www.sandia.gov/raiice/2026/08/07/2025-peregrine-in-situ-monitoring-and-training-dataset-for-laser-powder-bed-fusion-and-binder-jet-printers/)
- The ORNL Constellation DOI server (doi.ccs.ornl.gov/ui/doi/417) returned an "unplanned downtime" notice on 15 Dec 2026, so licence and size could not be read. — [ORNL DOI page](https://doi.ccs.ornl.gov/ui/doi/417)

**NIST**
- NIST AMMT publishes process-monitoring datasets. Layer images exist for the "Three-Dimensional Scan Strategies" build, and in-situ monitoring data for the "Overhang Part X4" build; the list is at nist.gov/el/ammt/datasets. — [NIST AMMT datasets](https://www.nist.gov/el/ammt/datasets); [Overhang X4 paper, PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10871811/)
- AM Bench 2022: AMB2022-01 covers in-situ thermography of IN718 3D builds, with processing scripts. — [data.gov catalog](https://catalog-beta.data.gov/dataset/am-bench-2022-measurement-results-data-3d-builds-in-situ-thermography-and-data-processi-01)
- NIST also has a registered in-situ/ex-situ dataset (layerwise optical intensity, melt-pool features, laser power, XCT voxels). It contains numerical values, not raw images. — [JRES 2021](https://nvlpubs.nist.gov/nistpubs/jres/126/jres.126.005.pdf) (seen via a search snippet; the attribution to this specific JRES PDF is not certain)

**Recoater-streak benchmark**
- A University of Twente study compares anomaly detectors for recoater streaking (RCS), builds a new benchmark dataset, and reports that an improved "Line Profiles" model performs best. — [U. Twente record](https://research.utwente.nl/en/publications/a-comparison-of-anomaly-detection-algorithms-with-applications-on/) (returned HTTP 403; content known only from the search snippet)

### Inferences
- NIST data is generally US-government public domain and ORNL datasets usually carry an open licence. **Neither was verified.** The PS requires the licence to be cited [PS §6, §8], so the team must read the README once ORNL's server is back up.
- The most valuable use: the same streak or line-profile features run on Peregrine EOS M290 layers as a "transfer to real LPBF" demo slide (5 marks for relevance), never in the scored detector.

### Gaps
- Licence and size for every Peregrine release, and the Peregrine label classes (recoater hopping or streaking, debris, super-elevation, incomplete spreading), could not be confirmed.
- No public dataset of a salt-powder desktop testbed exists, as expected for a new PS.

## 4. State of the art and crowding (image, acoustic, photodiode; commercial systems; student repos)

### Takeaway
Industrial in-situ monitoring is established:
- EOS EOSTATE Exposure OT (optical tomography) and MeltPool (photodiode);
- Sigma's PrintRite3D, now owned by Divergent;
- newer entrants such as Additive Assurance and Phase3D.

Academic work covers layerwise CNN and YOLO detection of streaking, short feed and super-elevation, and acoustic emission for recoater crashes. For this PS, crowding comes from the format, not from repos: every team builds the same mandated rig. No public student repo for this exact salt-testbed spec was found, but generic layer-image anomaly code is plentiful.

### Cited findings
- **EOS EOSTATE Exposure OT:** camera-based optical tomography of every layer's exposure on the EOS M 290, co-developed with MTU Aero Engines. EOS pitches it as cutting downstream CT inspection cost. MeltPool Monitoring in the same suite is photodiode-based. — [Digital Engineering 247](https://www.digitalengineering247.com/article/eostate-exposure-ot-monitors-metal-based/additive-manufacturing); [TCT](https://www.tctmagazine.com/eos-expansion-eostate-exposure-ot-mtu-aero-engines/); [EOS swirler CT correlation](https://3d.eos.info/in-process-monitoring?hsLang=en) (the sources date from 2017–19)
- **Sigma Additive / PrintRite3D:** Sigma sold its AM quality-assurance IP to Divergent Technologies (closed January 2024) and pivoted to travel (NextTrip). — [3DPrint.com](https://3dprint.com/304161/divergent-acquires-3d-printing-qa-assets-from-sigma-additive/); [Metal AM](https://www.metal-am.com/sigma-sells-additive-manufacturing-quality-assurance-software-business/)
- **Additive Assurance and Phase3D** are named as newer QA vendors that mount equipment on accessible parts of the printer. — [3DPrint.com on Sigma's sale](https://3dprint.com/303197/sigma-additive-sells-3d-printing-ip-to-become-an-online-travel-company/) (search snippet; AMiRIS product details were not found)
- **Layerwise detection research:**
  - YOLO detectors benchmarked on LPBF powder-distribution defects — [Korzeniowski et al., Appl. Sci. 2024](https://mdpi.com/2076-3417/14/24/11718)
  - CAD-guided part/powder segmentation for super-elevation and streaking — [Springer IJAMT 2026](https://link.springer.com/article/10.1007/s00170-026-17884-2)
  - Patented dynamic-segmentation CNN for powder-bed anomalies — [USPTO 11458542](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11458542)
- **Acoustic emission:** four passive AE sensors in the build plate of an EOS M290 detected the onset of part failure, recoater crashes and warpage before failure. — [NSF PAR 10575384](https://par.nsf.gov/biblio/10575384) (search snippet only)
- **Patents** describe accelerometers or vibration sensors on the recoater arm for detecting powder non-uniformities and collisions. — [USPTO 10207489](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10207489); [recoater monitoring patent 11407179](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11407179)
- **Recoater crash detection research:** a recoater crash is defined as a super-elevated part hitting the rubber recoater lip. Crashes do not always produce rejects but imply likely porosity, and a damaged lip causes stripes that affect neighbouring parts too. — [Brenner et al., Prog. Addit. Manuf. 2023](https://link.springer.com/article/10.1007/s40964-023-00471-2); [UT Austin SFF 2024, recoater damage](https://utw10945.utweb.utexas.edu/sites/default/files/2024/103%20On%20the%20Nature%20of%20Recoater%20Damage%20Powder%20Spread.pdf)
- **Open-source powder-bed hardware for recoater mechanics:**
  - OpenSLS (PLOS ONE; Marlin/Arduino firmware) — [PMC4739701](https://pmc.ncbi.nlm.nih.gov/articles/PMC4739701); [GitHub eduncan911/OpenSLS](https://github.com/eduncan911/OpenSLS)
  - SLS4All kit — [Hackaday](https://hackaday.com/2024/06/13/long-awaited-sls4all-3d-printer-now-shipping)
  - Desktop SLS test bed — [ASEE 2023 paper](https://peer.asee.org/46346.pdf)
  - Pwdr powder printer — [GitHub 7heaven/Pwdr-Model-0.1](https://github.com/7heaven/Pwdr-Model-0.1)

### Inferences
- Most teams will copy Appendix A literally:
  - pop-up pin, notched blade, 2 × 2 heaters, fan flap;
  - per-layer image differencing;
  - fixed thresholds.

  Originality points come from (a) recoater-stroke vibration or current used as a **locating** sensor, (b) calibrated false-alarm control (conformal or CUSUM), and (c) an "unknown failure" open-set channel (the PS's Innovation line names "handling of unseen failure types").
- Appendix A says stepper current does not show load. A team that uses a DC-gearmotor recoater with an INA219 current sensor, or TMC2209 StallGuard, plus an accelerometer avoids a trap that others may fall into.

### Gaps
- GitHub was not searched directly for Pragyan'27 PS-02 repos. The PS is new (late 2026), and public student repos for it are unlikely before the PPT deadline. This is not verified.
- Additive Assurance AMiRIS specifications and pricing were not found.

## 5. Evidence of the pain (scrap cost, build failures, Indian aerospace and medical AM)

### Takeaway
Qualitative evidence is strong:
- failed builds waste machine time, powder and delivery dates;
- recoater crashes stop builds and damage neighbouring parts;
- machine time often exceeds half of per-part cost.

India's metal AM market is small but growing, around USD 290M in 2026 per one market report, and defence and aerospace adoption is visible. No reliable published **build-failure rate** or India-specific scrap cost was found.

### Cited findings
- Build failures "come at a high price in lost machine time, wasted material and delayed deliveries." A search snippet quotes the same overview as saying about 70% of metal AM failures come from physical distortion of the part interfering with the recoater. — [Metal AM, "Understanding build failures in LPBF"](https://www.metal-am.com/articles/understanding-build-failures-in-laser-powder-bed-fusion-an-overview/) (HTTP 403 on fetch; the 70% figure is **unverified**, from a snippet)
- Distorted parts breaking from supports and crashing into the recoater are a recurring failure. — [Additive Manufacturing Media, "AM: Why the Failure #4"](https://www.additivemanufacturing.media/articles/support-structures-and-build-layout-lead-to-series-of-fails-am-why-the-failure-4)
- Hard recoater collisions can jam or break the recoater, stopping the build; damaged lips cause stripes that affect adjacent parts. — [Brenner et al. 2023](https://link.springer.com/article/10.1007/s40964-023-00471-2)
- Machine time is costly, often over 50% of per-piece cost. — [War on the Rocks](https://warontherocks.com/?p=42345) (general, not LPBF-specific)
- India metal AM market: USD 253.45M in 2025 and USD 290.10M estimated for 2026; limited qualified domestic powder is a headwind. — [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/india-metal-additive-manufacturing-market) (a paid market report; treat as indicative)
- Indian Army at the National Additive Manufacturing Symposium 2026 — [News on AIR](https://www.newsonair.gov.in/indian-army-participates-in-national-additive-manufacturing-symposium-2026); [Metal AM](https://www.metal-am.com/indian-army-highlights-am-role-at-national-symposium/)
- Government preparing NSAM 2.0 — [IBEF](https://www.ibef.org/news/additive-manufacturing-gains-momentum-in-india-as-government-prepares-nsam-2-0)
- Agnikul additive facility for aerospace — [Business Standard](https://www.business-standard.com/companies/news/agnikul-cosmos-additive-manufacturing-facility-aerospace-125092201071_1.html)
- Indian aerospace startups and ISRO using printed engines and components — [Manufactur3D](https://manufactur3dmag.com/3d-printing-in-indian-aerospace-startups-lead/)
- EOS pitches in-situ OT as reducing downstream CT cost, which is the economic case for monitoring. — [Digital Engineering 247](https://www.digitalengineering247.com/article/eostate-exposure-ot-monitors-metal-based/additive-manufacturing)

### Inferences
- The PPT should say plainly that no public figure for the LPBF build-failure rate was found. It should quantify the pain in terms the team can defend instead, for example "hours of machine time × machine-hour rate + powder lost", using the PS's own framing [PS §1]. It should not quote an unverified percentage.

### Gaps
- No verifiable LPBF build-failure rate, recoater-crash frequency, or Indian per-build scrap cost was found.
- Reddit: a `site:reddit.com` search returned no Reddit pages (only FDM and resin forums and trade articles), so practitioner complaints on Reddit or X were **not reachable**.
- Medical AM in India was not researched.

## 6. Three solution concepts, a physical demo plan, and council scores

### Takeaway
All three concepts share the mandatory rig. The core rig follows below; the concepts differ in where they stake innovation and risk. **Recommended: Concept A ("Stroke-Sense")**, which uses the recoater stroke itself as a locating sensor and has calibrated false-alarm control. It scores highest on the PS's own weights and splits cleanly across three agents. Concept B is the low-risk fallback. Concept C is the most original but the riskiest on hardware.

### Shared core rig (needed by all concepts; inferred from [PS §5, App. A])
- **Frame and drives (FDM donor):**
  - Z build piston from a donor FDM printer's lead screw and stepper, with an 80 × 80 mm (or ~100 × 100 mm) plate;
  - a feed piston or a hopper with a servo gate;
  - blade recoater on a linear rail.
- **Electronics:** ESP32 with a 24 V PSU, a mushroom e-stop that cuts motor and heater power, and a buzzer/LED tower.
- **Camera and light:** a fixed USB webcam with locked exposure and focus, and an LED strip at a low raking angle.
- **Heat:** 2 × 2 power-resistor heater zones under 2–3 mm aluminium tiles with air gaps. Each zone has a DS18B20 or NTC sensor and a MOSFET, plus a 70–75 °C KSD301 thermostat cutoff in series. Keep baking soda away from heat; use salt.
- **Gas flow:** a 12 V 4-wire fan with tach feedback and a servo flap over the inlet.
- **Software:** `run.py --seed N` scheduler; ground-truth log in a separate file; detector on a laptop; dashboard.

### Concept A: "Stroke-Sense" (recommended)
**Recoater-as-sensor fusion with calibrated early warning.**
- **Recoater drive and sensing:** a DC-gearmotor (or belt) recoater with an INA219 current sensor, plus an ADXL345 or MPU6050 accelerometer on the blade carriage and a rotary or optical encoder. Every spreading stroke becomes a time series indexed by **blade X position**.
- **Locating collisions:** a pop-up pin or a growing bump produces a current or vibration spike at a known X. That gives the **X coordinate** of a collision from a non-camera sensor. A short image streak downstream of that X gives Y, which yields the PS's ≥4 × 4 grid cell from two independent channels.
- **Fault modes (four; three automatic):**
  - collision (servo pin rising 0.3 mm per layer);
  - short feed or spreading (hopper-gate servo closing progressively);
  - zone overheat or cold (one heater zone PWM ramp);
  - gas flow (servo flap closing).
- **Detector, built for the 25 + 15 marks:**
  - Train on healthy runs only.
  - Image channel: per-layer image difference against a running median of healthy layers, plus a pretrained-backbone patch-feature anomaly map (PaDiM or PatchCore-lite on a ResNet18 CPU model). Cite the open-source library.
  - Stroke channel: a per-stroke current and vibration profile, z-scored per X bin.
  - Thermal and fan channel: residuals against setpoint and against the other zones.
  - Fusion: a small logistic layer or a rule-based fusion that outputs failure_type.
  - **CUSUM over layers** for early, ramp-aware alerts.
  - **Split-conformal thresholds** set on held-out healthy runs to target false alarms per 100 healthy layers. This directly attacks the tie-breaker.
  - An "unknown" class fires when the anomaly is high but no known-mode signature matches.
- **Transfer slide:** run the image anomaly model on a few Peregrine EOS M290 layers to show the same code path works on real LPBF imagery. Present it as a cited, licensed extra, not a scored result.
- **Mesh value:** the ESP32 rig node, the detector node and the dashboard node run on separate laptops. `tailscale funnel` exposes the operator view for the Round-2 **online demo** (18–24 Jan), which is the one place the mesh is plainly useful. At the final, it is a convenience only.

### Concept B: "Appendix-Plus" (low-risk baseline)
- Build Appendix A almost literally:
  - pop-up pin;
  - notched-blade servo swap or hopper gate;
  - 2 × 2 heaters;
  - fan flap.
- Use an accelerometer and fan tach as the two non-camera channels.
- The detector is statistical: per-cell image-difference statistics on a 4 × 4 grid, and z-scores on zone temperatures and fan RPM.
- Thresholds are calibrated on healthy runs with a simple EWMA.
- All effort goes into reliability, 20+ layer automation, documentation, and a clean dashboard showing why each alert fired.
- The mesh is used the same way as in A.

### Concept C: "Thermal-Eye" (most original, riskiest)
- Add an MLX90640 32 × 24 IR array (₹2–8k per [PS App. A]; it strains the ₹15k cap) for **4 × 4 heat localisation**.
- Add a cheap contact (piezo) microphone on the blade carriage, giving acoustic emission as a recoater-crash analogue.
- The detector is multimodal: image, IR and audio spectrogram features into a small temporal model (1D-CNN or GRU over layers), with an open-set "unknown" head.
- A synthetic-fault augmentation pipeline (rendered streaks and hot spots) pads the few fault runs; it must be declared as simulated.
- The higher sensor fidelity makes for a better innovation story. The risks:
  - budget overrun;
  - IR array lead time and price in India;
  - over-fitting with few fault runs, which judges will probe under the 15-mark "validation honesty" criterion.

### Physical demo plan (applies to all)
- Run the 12-layer judge-seed build live with a layer time of about 15 s, so 12 layers take about 3 minutes and fit the 5-minute slot.
- The dashboard shows the bed image, sensor traces, risk and the alert. On CRITICAL, the ESP32 halts the motors and lights the tower and buzzer. A manual resume button follows.
- Keep a 2-minute backup video [PS §7].
- Keep **dried salt** sealed with silica gel; [PS App. A] warns that salt clumps. Venue humidity at NIT Trichy in February is a real risk to spreading consistency.

### Council scores (1–10)

| Criterion | A: Stroke-Sense | B: Appendix-Plus | C: Thermal-Eye |
|---|---|---|---|
| Event judge | **9** | 8 | 8 |
| Sponsor (INTECH) | **8** | 6 | 7 |
| Feasibility | 7 | **9** | 5 |
| Originality | 7 | 3 | **8** |
| User evidence | 6 | 6 | 6 |
| Build-system fit | **8** | 7 | 7 |
| **Total (of 60)** | **45** | **39** | **41** |

One line of reasoning per score:

**A: Stroke-Sense**
- **Event judge 9:** meets every §5 minimum; X-from-stroke plus Y-from-image gives a principled 4 × 4 location; conformal and CUSUM tuning targets the 25-mark detection score and the false-alarm tie-breaker.
- **Sponsor 8:** recoater drive current and vibration are signals a real iFusion already has, so the transfer story (5 marks, and INTECH's interest) is concrete. There is no direct INTECH evidence of this preference.
- **Feasibility 7:** the DC recoater with encoder and INA219 is more mechanical work than a stepper, but uses common parts. It stays within ₹15k by reusing a donor FDM printer. The hardware builder carries the most load.
- **Originality 7:** most teams will copy Appendix A. Sensor-located collisions and calibrated false-alarm control are uncommon, though recoater accelerometers appear in patents ([USPTO 10207489](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10207489)).
- **User evidence 6:** the recoater-crash pain is well documented ([Brenner 2023](https://link.springer.com/article/10.1007/s40964-023-00471-2)), but there are no failure-rate statistics or Indian scrap figures.
- **Build-system fit 8:** three clean modules map to three agents: firmware/scheduler, detector/ML, dashboard/data and evaluation. A software mock of the rig, built on the seed scheduler with synthetic images, lets the ML agent work before hardware exists. The mesh adds real value for the online Round-2 demo.

**B: Appendix-Plus**
- **Event judge 8:** fully compliant, but location and detection are cruder, so it is likely to lose lead time or false-alarm points.
- **Sponsor 6:** competent but generic, with nothing for INTECH to take away.
- **Feasibility 9:** the shortest bill of materials and the PS's own reference design, so demo reliability is highest.
- **Originality 3:** the obvious answer; the Innovation criterion is only 5 marks, but the build would look the same as many others.
- **User evidence 6:** the same evidence base as A.
- **Build-system fit 7:** the same module split, but the ML agent is under-used.

**C: Thermal-Eye**
- **Event judge 8:** strong sensing, but over-fitting risk with few fault runs threatens the 15-mark honesty score and the false-alarm counts.
- **Sponsor 7:** IR thermography echoes EOSTATE-style OT and photodiode monitoring, but differs from what a real LPBF heat signature looks like.
- **Feasibility 5:** the MLX90640 cost and lead time strain the ₹15k cap, the audio pipeline adds integration risk, and three sensors plus heat ramp-up add demo risk.
- **Originality 8:** the IR array, AE and open-set detection are rarely combined at student level.
- **User evidence 6:** the same evidence base, plus AE literature ([NSF PAR](https://par.nsf.gov/biblio/10575384)).
- **Build-system fit 7:** more modules to parallelise, but harder to mock (IR and audio simulators), and more integration time at the end.

### Inferences
- **Versus the other Pragyan picks:** PS-02 is **hardware-heavy, budget-capped at ₹15k, and must be physically carried to Trichy**. It also has a demanding data-collection load: at least 4 healthy runs, 2 runs per fault and locked test runs. That is roughly 14 or more recorded 20-layer runs before tuning, about 5 minutes each plus reset time.
- PS-01 (Margin-Lens) and PS-03 (Thedal) lean more on software and RF. PS-02 is the best fit for the hardware builder, but it is the riskiest for the 31 Dec PPT → mid-Jan 50% prototype timeline (about 3–4 weeks to get a moving powder rig). It also has the most precisely specified scoring, which rewards an ML team that does validation properly.

### Gaps
- Indian part prices and lead times (MLX90640, INA219, linear rails, KSD301 thermostats) were not checked on Robu.in or similar sites. The BOM estimate rests on the PS's own ₹12k reference figure.
- No direct INTECH statement on what they want beyond the PS text was found.
