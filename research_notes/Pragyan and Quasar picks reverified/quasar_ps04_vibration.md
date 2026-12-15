# Quasar 5.0 PS04: Vibration-Powered Supply for Low-Energy Truck Electronics (re-verification of Kampan-Power and alternatives)

Researched 15 Dec 2026. PS text is from the local copy `sources/quasar_ps.txt` (lines 719 to 880), taken from https://quasar-vppcoe.vercel.app/api/problems/pdf. PS04 has no separate judging rubric. The only "EVALUATION CRITERIA" table in the PDF belongs to the Design PS (problem understanding, user-centred design, innovation, scalability, presentation). For PS04, the "ESSENTIAL REQUIREMENTS" table works as the de facto checklist.

## Q1. What does PS04 require exactly, and does Kampan-Power meet every mandatory item?

### Takeaway
PS04 is a measurement-heavy power-supply brief. It asks for a nominal 3.3 V output to a defined load drawing **less than 20 mA**, storage in a supercap or protected rechargeable battery, and a long list of logged measurements (harvester V/I, charging, output stability, load current, runtime, ride-through, one repeated test). It also asks for a BOM, an energy budget and a path to truck validation. Kampan-Power fits the spirit well: "fixed vs tuned" directly satisfies "Variable Vibration Testing", and the ride-through timer satisfies "Ride Through". It only meets every item if the team adds an explicit energy budget, a protected storage stage, a declared load duty cycle, a repeat test, a mounting/enclosure proposal and a BOM with trade-offs. The PS also explicitly allows reporting "the highest verified load and explain any gap", so a duty-cycled load is legitimate.

### Cited Findings
- PS definition: the system "captures and conditions this energy, stores it, and provides a regulated 3.3 V supply to low-power electronic devices". The prototype "must demonstrate a nominal 3.3 V supply to a defined electronic load drawing less than 20 mA". — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf) (local text, lines 721–738)
- Core features: harvesting (piezoelectric, electromagnetic or other); conditioning plus storage (supercapacitor or rechargeable battery); regulated 3.3 V output "accounting for conversion losses"; performance monitoring of "generated voltage and current, storage charging, output stability, load current, and runtime. Test the system when vibration changes or stops." — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)
- Business requirements: the prototype must be "safe, repeatable, and supported by documented results". "An actual truck installation is not mandatory ... if an approved laboratory vibration rig is used." — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)
- Essential requirements A to E:
  - (A) a controlled vibration source representative of truck vibration, with documented conditions; measurable energy conversion; comparison across "different vibration frequencies, amplitudes, or test settings".
  - (B) conditioning; storage "with appropriate protection"; regulated 3.3 V with stability under load; a load of less than 20 mA at 3.3 V, or the maximum verified load with an explanation.
  - (C) recording of V, I, charging, output, load current and runtime; at least one repeat test; ride-through after vibration stops or decreases; optional monitoring interface.
  - (D) secure mounting and a compact enclosure proposal; safety; "Cost Analysis: Provide a bill of materials and explain the trade offs between cost, size, efficiency, and complexity".
  - (E) block diagram, circuit overview, component list, test procedure, results, limitations and operating limits.
  
  — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)
- Expected outcome: "The submission must include test results, an energy budget, a component list, and a proposed path toward validation on an actual truck". The Essential Requirements table adds: "State the load current profile and duty cycle" and "disclose if a bench rig is used instead of an actual truck". — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)

### Inferences
- Compliance map for Kampan-Power as described (self-tuning harvester across 12–35 Hz, fixed vs tuned side by side, ride-through timer):
  - Met by concept: A (variable vibration testing, via fixed vs tuned across frequency) and C (ride-through).
  - Must be added explicitly:
    - an energy budget table (harvested mJ versus tuning-actuator mJ versus load mJ);
    - storage protection (an overvoltage clamp or charger-IC OV threshold on the supercap; balancing if two cells are in series);
    - a declared load and its duty cycle;
    - per-channel V/I logging (for example INA219 or INA3221 on the harvester, storage and load rails);
    - a documented repeat run;
    - an enclosure and mounting proposal (bolt-on bracket for a chassis rail);
    - a BOM with cost and efficiency trade-offs;
    - a truck-validation plan.
- Hidden risk specific to self-tuning: the tuning actuator (servo, stepper or linear actuator) consumes energy. If the team does not show *net* energy gain after the actuator cost, an informed judge will mark it down. The energy budget should show tuning energy as a line item, and tuning should be infrequent (intermittent tuning, see Q3).
- "Approved laboratory vibration rig" implies the organisers may supply or approve a rig. The team should ask the organisers early what shaker, frequency range and g-level will be available at the venue. The whole fixed-vs-tuned demo depends on a rig that can sweep 12–35 Hz.

### Gaps
- No PS04-specific scoring weights exist in the PDF, and the PS author or partner company is not named in the text. I could not determine who the "sponsor" is.
- Whether the organisers provide a shaker is not stated.

## Q2. Real truck vibration: frequency and acceleration, whether 12–35 Hz is right, and what power is realistic

### Takeaway
Truck vibration is broadband, low-frequency and low-g. Body and sprung-mass modes sit at roughly 1–5 Hz, and most vertical deck energy lies at about 3–25 Hz. Engine and structural content sits from roughly 10–25 Hz upward. Typical intensities are around 0.3–0.9 m/s² RMS at the cab and about 0.5 Grms in transport-test profiles. Small inertial harvesters on vehicles realistically yield **tens of µW to about 1 mW**, not the **66 mW** (3.3 V × 20 mA) that a continuous 20 mA load needs. **Continuous 20 mA from harvested truck vibration is not achievable at hackathon size. The load must be duty-cycled and the storage must buffer.** On a lab shaker at resonance and 0.5–1 g, a few mW is plausible. 12–35 Hz is a defensible band for chassis and engine-mounted content, but it misses the dominant 1–5 Hz body modes, which a small harvester cannot exploit anyway.

### Cited Findings
- A patent citing Japanese research: vertical vibration of a large truck's deck "is mostly distributed over a frequency range of from 3 to 25 Hz", and it is "a wideband spectrum distributed over the low-frequency range". — [US 10,298,150 (USPTO PDF)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10298150) (seen via search snippet; full PDF not opened)
- A vehicle-electronics harvesting patent recommends a resonant device with "a resonance peak in the frequency range of 5-30 Hz" (preferred 14–16 Hz) to match engine or wheel vibration. — [US 9,973,113 (USPTO PDF)](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9973113) (snippet only)
- A measured passenger-vehicle spectrum shows "two wide peaks ... around 15 Hz and 115 Hz", plus a weaker peak at 1.5 Hz. — [arXiv 1410.4734, Limits to inertial vibration power harvesting](https://arxiv.org/pdf/1410.4734) (snippet only)
- A heavy off-road wheeled vehicle chassis-mounted structure has a "dominant frequency of all responses ... 1.4 Hz". — [Deulgaonkar et al., IJVSS 2016 (SlideShare)](https://www.slideshare.net/VikasDeulgaonkar/vibration-measurement-and-spectral-analysis-of-chassis-frame-mounted-structure-for-off-road-wheeled-heavy-vehicles-ijvss-2016) (snippet only)
- Indian tractor-semitrailer cab (whole-body): grand-average about 0.33 (x), 0.26 (y) and 0.83 (z) m/s² RMS. This was described as "serious vibration magnitudes" for Indian semitrailer drivers. — [Scribd copy, original DOI 10.1111/j.1747-1567.2011.00786.x](https://www.scribd.com/document/401258517/Whole-Body-Vibration-pdf) (Scribd copy only, so the original was not verified)
- The truck cab pitch natural frequency is about 5 Hz in an Indian cabin-suspension study. — [SIAT 2007 tractor-trailer cabin suspension (SlideShare)](https://de.slideshare.net/write2paras/design-and-analysis-of-a-tractortrailer-cabin-suspension) (snippet only)
- Transport test profiles: the ASTM D4169 truck Assurance Level II intensity is 0.52 Grms, and the ISTA steel-spring truck profile is 0.54 Grms. ASTM has since split the truck profile into Low, Medium and High intensity levels. — [Lansmont / ASTM D4169 truck profile rationale (2016)](https://www.lansmont.com/wp-content/uploads/2016/06/ASTM-D4169-Truck-Profile-Update-Rationale-Rev.-3-9-22-16.pdf); [Lansmont update note](https://www.lansmont.com/astm-d10-updates-d4169-truck-random-vibration-profile)
- Chalmers PhD thesis (Bjurström, 2024), "Vibrational energy harvesting for sensors in vehicles" (full PDF opened and text extracted):
  - A tunable electromagnetic harvester (seat-belt buckle) shows "potential to achieve 52 µW under normal road conditions driving at 70 km/h".
  - Inertial harvesters "used on engine, chassis and passenger compartment, also produce the overall lowest power".
  - Engine-mounted piezo: 0.248 mW in the lab at 1.2 g, but "the corresponding field measurement shows only 0.038 mW".
  - An electromagnetic harvester on the rear of a vehicle powering temperature and humidity sensors gave 552 µW at 0.5 g in the lab.
  - Resonance tuning is "an attractive property in automotive applications, where the vibrations spectrum will depend on vehicle speed".
  
  — [Chalmers research portal 543956](https://research.chalmers.se/en/publication/543956); [full text PDF](https://research.chalmers.se/publication/543956/file/543956_Fulltext.pdf)
- A Chalmers master's thesis on a vibration-powered wireless machine sensor reports usable power of about 0.1–6 mW, "depending greatly on the vibration source". — [Chalmers ODR](https://odr.chalmers.se/items/51a1df23-5c49-4ebf-bb4f-f7231d75e507/full) (search snippet only)
- Commercial reference: Perpetuum (now Hitachi Rail) rail-bogie electromagnetic harvesters produce "tens of milliwatts" (10–50 mW), tuned for the 30–60 Hz typical of rail. These are much larger devices on higher-g bogies. — [Southampton ICOVP 2013 paper](https://eprints.soton.ac.uk/358025/1/_soton.ac.uk_ude_PersonalFiles_Users_mgt1y09_mydocuments_Conferences2013_MGTpaper_ICOVP2013.pdf); [IMechE news](https://www.imeche.org/news/news-article/southeastern-railways-buys-self-powered-wireless-sensors); [sensortips](https://www.sensortips.com/featured/vibration-energy-harvester-powers-train-sensors/) (snippets; spec sheet not found)
- Commercial reference: 8power sold vibration-powered LPWAN GPS trackers (Track 100 family: NB-IoT, LTE-M, LoRaWAN) for "trucks, trains, or other vehicles", with an optional solar panel. No harvested-power figure was published. — [CNX Software, 2017](https://www.cnx-software.com/2017/05/23/8power-vibration-energy-harvesting-technology-powers-batteryless-lpwan-gps-trackers-mems-sensors/)

### Inferences
- Power arithmetic: 3.3 V × 20 mA = 66 mW continuous. The best realistic chassis-mounted, palm-sized harvester delivers about 0.05–1 mW on the road (Chalmers figures). That is a gap of about 60–1000×. So the load **must** be duty-cycled. For example, an ESP32-C3 or nRF52 BLE beacon at about 15–20 mA for 50–100 ms every N seconds, with deep sleep in between, gives an average in the tens of µA. The PS explicitly asks to "State the load current profile and duty cycle", so this is in scope.
- Ride-through arithmetic (illustrative, not measured): usable energy in a 1 F supercap between 5.0 V and 3.5 V is ½·C·(V1² − V2²) = 0.5 × (25 − 12.25) ≈ 6.4 J. At a continuous 66 mW load that lasts about 97 s. At a 1 % duty cycle (average about 0.66 mW) it lasts about 2.7 h. This makes a good on-stage ride-through demo.
- Engine firing frequency (physics, not sourced): firing frequency = rpm/60 × cylinders/2. A 6-cylinder diesel at 600–800 rpm idle gives about 30–40 Hz, and a 4-cylinder at the same speeds about 20–27 Hz. Engine-mount content therefore lands at or above the top of 12–35 Hz. A **chassis-rail** harvester sees mostly 3–25 Hz. So "12–35 Hz" is a defensible pitch band, but the team should justify it with the citations above rather than present it as a measured Indian-truck spectrum.
- A cheap way to show "truck-representative" input is to replay a band-limited random profile (for example a 3–25 Hz shaped PSD at about 0.5 Grms) on the rig, as well as sine sweeps. Truck motion is broadband, so a sine-only demo flatters a tuned harvester.

### Gaps
- I found no open, recent dataset of chassis-rail acceleration PSDs on Indian highways (NH or state roads) for Tata or Ashok Leyland trucks. The BIS ride-comfort draft (June 2024) covers measurement method only: https://services.bis.gov.in/tmp/WCTED7725916_21062024_1.pdf (not opened).
- The SAE papers (2016-36-0067 trailer chassis PSD; 2016-28-0203 truck seat) are paywalled and were not opened.
- The team could log its own data: a phone accelerometer (phyphox app) bolted in a truck cab or chassis for 20 minutes would give a real Indian spectrum for the PPT. That would be genuinely novel evidence.

## Q3. Is self-tuning feasible in 36 h with Indian off-the-shelf parts? Prices and lead times

### Takeaway
Feasible only if the tuning range is narrowed or the mechanism is kept crude. The best-known magnetic-tuning method shifts resonance by about ±20 % (for example 22→32 Hz). Covering 12–35 Hz (about 2.9× in frequency, about 8.5× in stiffness, or about 8.5× in effective mass) with one beam is unrealistic in 36 h. A **sliding tip mass on a cantilever driven by a micro-servo or lead-screw** can cover roughly 1.5–2× and is buildable. Energy ICs and piezo discs are available in India: piezo discs cost about ₹20, a BQ25570 module about ₹2,300 and an LTC3588 module about ₹1,500 (DNA Tech India, 2–8 days). The weak link is the **vibration rig**: Indian electrodynamic shakers cost ₹70k to ₹4.5 lakh, so a speaker- or eccentric-motor DIY shaker (or an organiser-approved rig) is needed.

### Cited Findings
- Magnetic tuning: Challa et al. tuned a 26 Hz piezo cantilever from 22 Hz to 32 Hz with attractive and repulsive magnets. The tuning range was about 20 % of the untuned frequency, and "damping in the system was found to increase with the increase in magnetic force". — [Stevens research portal (Challa et al. 2008, SMS)](https://researchwith.stevens.edu/en/publications/a-vibration-energy-harvesting-device-with-bidirectional-resonance/); [related wide-range paper](https://researchwith.stevens.edu/en/publications/a-wide-frequency-range-tunable-vibration-energy-harvesting-device-2/) (snippets)
- Tuning taxonomy: tuning is "intermittent (power is spent periodically)" or "continuous (the mechanism is always powered)". — [Zhu, Tudor and Beeby, Meas. Sci. Technol. 2010 review](https://eprints.soton.ac.uk/268354/1/mst10_2_022001.pdf) (snippet)
- Moving-mass tuning examples:
  - a rotating arm with tuning masses on an electromagnetic harvester, [Ibrahim et al., Sensors 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8402506);
  - a passive self-tuning sliding mass on a clamped-clamped beam, [Aboulfotoh et al. 2016](https://www.degruyterbrill.com/document/doi/10.1515/ehs-2016-0027/pdf);
  - a patent on a "position-adjustable mobile mass", [US 11,837,977](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11837977).
  
  (snippets)
- Chalmers' tunable electromagnetic harvester achieves 420 Hz/mm of air-gap tuning in simulation. That shows magnetic-gap tuning is very sensitive, which helps range but makes precise positioning hard. — [Chalmers thesis](https://research.chalmers.se/publication/543956/file/543956_Fulltext.pdf)
- BQ25570 (TI):
  - cold start at VIN ≥ 600 mV, then harvests down to 100 mV;
  - 488 nA quiescent current;
  - programmable MPPT;
  - integrated buck, 110 mA peak output, up to 93 % efficiency;
  - VIN max 5.1 V.
  
  — [TI product page](https://www.ti.com/product/BQ25570)
- LTC3588 (via the SparkFun breakout): 2.7–20 V input; integrated low-loss full-wave bridge for piezo; about 950 nA quiescent in regulation and 450 nA in UVLO; selectable 1.8, 2.5, 3.3 or 3.6 V outputs; 100 mA output. The breakout costs $41.50. — [SparkFun BOB-09946](https://www.sparkfun.com/sparkfun-energy-harvester-breakout-ltc3588.html). The analog.com page returned HTTP 503 and was not opened.
- Indian prices:
  - LTC3588 module ₹1,285 + GST (≈₹1,516), 2–8 days, [DNA Tech India](https://www.dnatechindia.com/modules/energy-harvester-module-ltc-3588-buy-india.html);
  - LTC3588 module ₹1,619 at Flyrobo, out of stock, [Flyrobo](https://www.flyrobo.in/ltc3588-energy-harvester-breakout-module);
  - BQ25570 module about ₹1,950 + GST (≈₹2,301), 2–8 days, [DNA Tech India](https://www.dnatechindia.com/bq-25570-energy-harvester-module-buy-india.html);
  - BQ25570 bare IC about ₹736–895 at qty 1, [DigiKey India](https://www.digikey.in/en/products/detail/texas-instruments/BQ25570RGRR/4384228);
  - TI EVM bq25570EVM-206 about ₹13,013 at Mouser India (search snippet).
  
  (prices from search snippets; confirm before ordering)
- Piezo discs:
  - 35 mm piezo buzzer disc about ₹20 at Robu, [Robu (staging mirror)](https://stgaws.robu.in/?p=1555079);
  - a pack of 3 with cable ₹81, [Robu](https://aws.robu.in/?p=1165441);
  - PE35T disc ₹26 at Hubtronics, [Hubtronics](https://hubtronics.in/35mm-piezo-disc-pe35t-2-6e).
  
  Note that buzzer discs are brass/PZT unimorphs meant for kHz. As cantilever harvesters they give µW-level power.
- Shakers in India: platform shaker ₹71,099; electrodynamic shakers ₹2 lakh (Jai Lab), ₹4.5 lakh (MEV-005, 5 kgf), and many "get latest price" listings. — [IndiaMART electrodynamic shaker category](https://m.indiamart.com/impcat/electrodynamic-shaker.html); [TradeIndia listings](https://www.tradeindia.com/manufacturers/dynamic-vibration-shaker.html)

### Inferences
- Recommended mechanical design for 36 h:
  - **Electromagnetic** rather than buzzer-piezo, because it gives more power at low frequency and low impedance and can be made from neodymium magnets plus a hand-wound coil or a reused vibration-motor coil.
  - A spring-steel or hacksaw-blade cantilever with a **lead-screw-driven sliding tip mass** (micro-servo or 28BYJ-48 stepper). This yields a tuning range of roughly 15–30 Hz.
  - A **second fixed-tuned copy** alongside for the "fixed vs tuned" comparison, as already planned.
  - Tuning control: an MCU (ESP32-C3) samples an accelerometer (ADXL345 or MPU6050) or simply the coil voltage, runs an FFT to find the dominant frequency, and moves the mass only when the peak shifts by more than X Hz (intermittent tuning). The actuator energy is logged against the extra harvested energy.
- Fallback: if active tuning slips, show a **passive two-beam frequency array** (for example 15 Hz and 25 Hz beams on one rectifier bus). This still beats a single fixed beam across the sweep and still satisfies "variable vibration testing".
- Rig: a 6–8 inch subwoofer driven by a class-D amplifier with a signal generator (PC audio, or ESP32 DAC to amp) can reach about 0.5–1 g at 10–35 Hz with a light payload. An eccentric DC motor on springs is a cruder alternative. Both cost under ₹3k. Measuring actual g with an accelerometer on the rig gives the documented test conditions the PS asks for. (Not sourced; standard practice. Verify the g-level achieved.)
- Storage: 2 × 2.7 V 10 F supercaps in series with balancing resistors, or a single 5.5 V 1 F coin-cell-style supercap. The BQ25570's programmable VBAT_OV provides the "appropriate protection" the PS asks for.
- Indicative BOM (excluding the rig and assuming lab multimeters): about ₹5–8k. That is well within the ₹25k budget.

### Gaps
- I could not confirm Robu or Evelta stock or prices for the BQ25570, BQ25504 or LTC3588 modules, or for 5.5 V 1 F supercaps. Searches returned DNA Tech, Flyrobo and DigiKey only. Mouser India lead time for the bare ICs was not checked.
- There is no off-the-shelf tunable harvester module in India (for example Mide Volture). I did not find one.
- Commercial electromagnetic harvester modules (e.g. ReVibe) were not price-checked for India.

## Q4. Who needs it: trackers, cold-chain, trailers, tyres, and Indian fleet pain about tracker power, theft and tampering

### Takeaway
Evidence of need exists but is mostly from vendors. AIS-140 mandates tamper detection and internal battery backup. Indian fleet-tech blogs report that drivers unplug trackers (claiming battery drain), swap SIMs or jam them, and that units are stolen at dhabas. 2025 news reports describe pilferage after GPS was disabled. Unpowered trailers and containers are the clearest "no wiring" use case, and solar trailer trackers exist precisely for this. A tracker or tag with **no wire to cut** is the sharpest user story for a vibration-powered supply. I found no Reddit or X threads.

### Cited Findings
- AIS-140 (ARAI, notified by MoRTH): tamper detection is mandatory, and certified devices must report tampering in real time. Vendors list "cable cut, ignition tamper, panel-open" events and "internal battery" reporting during power-cut tampering. — [ARAI AIS-140 PDF](https://hmr.araiindia.com/Control/AIS/14201910518PMAIS-140.pdf); [Fleetx AIS-140 guide (May 2026)](https://blog.fleetx.io/blog-ais140-guide/) (snippets; standard not re-read in full)
- Roado (Indian fleet-tech blog, updated 4 Aug 2026):
  - drivers "often unplug the devices, claiming they drain the battery or mess with the truck's electronics";
  - "some even swap out the SIM cards";
  - driver tampering is "a huge issue" in India;
  - units parked at dhabas and yards are "an easy target for theft";
  - "constant vibrations, dust, and extreme heat can kill a device";
  - units cost ₹3,000–8,000, plus ₹150–300 per month for the SIM.
  
  — [Roado](https://www.roado.tech/blog/why-small-trucking-companies-are-abandoning-gps-devices/) (vendor; marketing interest)
- News:
  - truck drivers allegedly disabled GPS to pilfer ₹16 lakh of export chilli and rice (Nov 2024 to Jan 2025), [Devdiscourse](https://www.devdiscourse.com/article/law-order/3484911-truck-drivers-allegedly-nabbed-in-a-rs-16-lakh-export-pilferage);
  - an Amazon logistics driver allegedly evaded GPS while stealing about 1,500 phones, [India Herald](https://www.indiaherald.com/Crime/Read/994895865/Amazon-Truck-Phone-Theft-1500-Mobiles-Stolen-3-Arrested);
  - GPS trackers were damaged in 83 of Lucknow Municipal Corporation's 170 garbage trucks, [Hindustan Times via PressReader, 1 Dec 2022](https://www.pressreader.com/india/hindustan-times-lucknow/20221201/281784223112729).
  
  (snippets; articles not opened in full)
- Counter-view: correctly installed trackers are "not significant contributors to battery drain". — [GPS Insight (vendor)](https://www.gpsinsight.com/blog/what-drains-a-car-battery/). Poorly installed ones can siphon power. — [Azuga (vendor)](https://azuga.com/blog/common-problems-with-gps-vehicle-tracking)
- Fuel-theft scale estimate: ₹15,000–25,000 per truck per month (industry estimate, unverified). — [Nagpur Today, 3 Feb 2026](https://www.nagpurtoday.in/gps-tracking-adoption-in-indian-logistics-hit-record-numbers/)
- Unpowered trailers:
  - solar trailer trackers are marketed for 8–10 years with no maintenance, [TT News / SkyBitz](https://ttnews.com/articles/skybitz-sees-solar-power-future-trailer-tracking);
  - a battery-only trailer tracker is claimed to last 7 years, [FleetOwner](https://www.fleetowner.com/news/article/21675804/trailer-tracker-battery-lasts-7-years);
  - for solar, "at least half of any given day, there will be no sunlight", [Digital Matter](https://www.digitalmatter.com/solar-vs-battery-powered-gps-trackers/);
  - Indian vendor Fleetx sells wireless (no-hardwire) trackers for hired fleets, [Fleetx](https://blog.fleetx.io/how-wireless-gps-trackers-work-for-hired-rented-fleets-no-hardwiring-needed/).
- Energy harvesting is pitched for "zero-maintenance asset tracking", and even partial harvesting "can be used to significantly extend battery life". — [EE Times Asia](https://www.eetasia.com/embeddedblog-energy-harvesting-enabling-zero-maintenance-asset-tracking/)
- Tyre sensors (as a harvester application): in-tyre electromagnetic harvester 5.8 mW at 60 km/h in the lab; strain piezo 0.12 mW at 40 km/h. — [Chalmers thesis, Table 1](https://research.chalmers.se/publication/543956/file/543956_Fulltext.pdf)

### Inferences
- Best user story for the PPT: "a sensor that has **no wire to cut and no battery to swap**". It powers a tamper or door log and a BLE beacon on a trailer or container that has no electrical feed, so driver unplugging (Roado) and post-disable pilferage (Devdiscourse) leave a harvested-power trace.
- Be honest: a harvested supply cannot run a full 4G AIS-140 unit (GSM bursts are about 1–2 A). It can run BLE or LoRa beacons, door, temperature or tilt sensors, and an "alive-while-moving" heartbeat. The PPT should position it as a **companion or backup supply**, not a replacement for AIS-140.

### Gaps
- Reddit: a site:reddit.com search returned no Reddit pages. X was not searched successfully. There is no first-person driver or fleet-owner complaint from social media.
- I found no official statistics on tracker tampering rates in India. All tampering evidence is vendor or news anecdote.
- Indian cold-chain logger power pain was not separately evidenced (not searched in depth).

## Q5. Alternative concepts and council scoring (all candidates)

### Takeaway
Kampan-Power remains a strong, original pick for judges because "fixed vs tuned" is a built-in experiment. Its main risks are the tuning range (12–35 Hz is too wide for one mechanism) and the rig. The strongest overall option is **Kampan-Power with a "Watt-Budget" energy-aware firmware load and a trailer tamper-log as the defined load** (a hybrid of A and C below). It keeps the originality and adds the energy budget, the declared duty cycle and a user story the PS implicitly wants.

### Cited Findings (supporting originality and precedent)
- Public student repos on GitHub for "vibration energy harvesting" (gh search, 15 Dec 2026) are almost all 0-star simple piezo-bridge-Arduino builds. Examples:
  - [SiddheshHoval/piezoelectric-energy-harvester-iot](https://github.com/SiddheshHoval/piezoelectric-energy-harvester-iot);
  - [sreenu934794/VibeCharge](https://github.com/sreenu934794/VibeCharge) (ESP8266 + MPU6050 + piezo);
  - [HamzaAg4/Hybrid-Energy-Harvesting-Public](https://github.com/HamzaAg4/Hybrid-Energy-Harvesting-Public);
  - [nitheshstech-dev/thermal-vibrational-energy-harvesting](https://github.com/nitheshstech-dev/thermal-vibrational-energy-harvesting);
  - one directly related title, [Decon123/...Vibration-Energy-Harvesting-System-for-a-Stealth-Vehicle-Tracking-Unit](https://github.com/Decon123/Design-Development-of-a-Vibration-Energy-Harvesting-System-for-a-Stealth-Vehicle-Tracking-Unit) (no README).
  
  A search for "tunable energy harvester" returned no repos.
- Commercial precedent for a vibration-powered tracker (8power) and for solar trailer trackers (SkyBitz, Spireon) is cited in Q2 and Q4.

### Candidates
- **K. Kampan-Power (current pick).** An electromagnetic or piezo cantilever with a motorised sliding mass that tunes resonance to the measured dominant frequency (from an FFT of the accelerometer or coil signal), shown beside an identical fixed-tuned harvester on the same rig. It includes a BQ25570 or LTC3588 conditioning stage, supercap storage, a 3.3 V load, a live dashboard and a ride-through timer.
- **A. Watt-Budget Tracker (energy-aware firmware plus a single robust harvester).**
  - A fixed electromagnetic harvester (or a passive two-beam array) feeds a BQ25570 and a supercap.
  - The load is an ESP32-C3 or nRF52 "tracker-lite" that reads supercap voltage and adapts its reporting interval: 1 s at full charge, 60 s when low, and a "last-gasp" packet before brown-out.
  - Deliverable: a plot of reporting rate against harvested power, and proof that the system never browns out across the vibration sweep.
- **B. Dual-source trailer tag (vibration plus small solar).** The same storage and power-management stage is fed from both sources through diode-OR or two BQ inputs. It addresses the solar "no-sun half the day" limit and the vibration "parked trailer" limit.
- **C. Kavach-Tag: harvested-only trailer and container tamper logger.**
  - The load is a reed or hall door sensor plus a tilt or shock sensor and FRAM event log, powered only by harvested energy.
  - It broadcasts BLE adverts to a cab or dock gateway.
  - It has no wire to cut and no battery to swap.
  - Demo: open the "door" on the rig, an event is logged with timestamp and stored energy, and the log survives ride-through after vibration stops.
- **D. Passive frequency-array harvester (de-risked Kampan).** Three fixed cantilevers at about 12, 20 and 30 Hz on one rectified bus, compared against a single beam. There is no actuator, and the full sweep is covered passively.

### Council scores (1–10)

| Candidate | Judge | Sponsor | Feasibility | Originality | User evidence | Build-system fit | Total /60 |
|---|---|---|---|---|---|---|---|
| K. Kampan-Power | 8 | 7 | 5 | 9 | 5 | 6 | 40 |
| A. Watt-Budget Tracker | 9 | 8 | 8 | 6 | 6 | 8 | 45 |
| B. Dual-source trailer tag | 6 | 6 | 7 | 5 | 6 | 7 | 37 |
| C. Kavach-Tag tamper logger | 7 | 7 | 7 | 8 | 7 | 7 | 43 |
| D. Passive frequency array | 8 | 7 | 8 | 5 | 5 | 5 | 38 |
| **Recommended hybrid: K-lite (sliding-mass tuning about 15–30 Hz with array fallback) + A firmware + C as the defined load** | 9 | 8 | 6 | 9 | 7 | 8 | 47 |

One line of reasoning per score:

**K. Kampan-Power**
- Judge 8: "fixed vs tuned" maps directly onto "Variable Vibration Testing", and ride-through is built in. It loses a point until the energy budget, duty cycle and storage protection are explicit (Q1).
- Sponsor 7: the PS author is unnamed, so this is inferred. A tunable harvester answers the "vibrations change" concern raised by Chalmers' automotive work.
- Feasibility 5: tuning across 12–35 Hz needs about 8.5× stiffness or mass change versus about 20 % for magnetic tuning (Challa). The rig must sweep reliably at about 0.5–1 g, and Indian shakers cost ₹70k or more, so a DIY rig is a single point of failure.
- Originality 9: no tunable-harvester student repos were found, and most teams will build piezo, bridge and LED.
- User evidence 5: harvester-for-tracker need is supported mainly by vendor blogs. Tuning itself has no user-pain evidence; it is an engineering argument.
- Build-system fit 6: there are clean modules (tuning control and FFT, logging and dashboard, power analysis and model), but much of the critical path is mechanical and on the bench, where agents help less. The mesh is mainly for the live dashboard.

**A. Watt-Budget Tracker**
- Judge 9: it directly produces the energy budget, the load current profile and duty cycle, ride-through and "operating limits" as first-class outputs.
- Sponsor 8: it shows a path to a real tracker product. It is a credible "path toward validation on an actual truck".
- Feasibility 8: off-the-shelf BQ25570 plus ESP32 firmware. The harvester can be a single fixed electromagnetic beam.
- Originality 6: adaptive duty cycling is known in industry (8power, solar trackers), but rare in student repos.
- User evidence 6: tracker power and tampering pain (Roado, AIS-140 backup requirement) is moderate and vendor-sourced.
- Build-system fit 8: an energy simulator lets firmware be developed before hardware, alongside a firmware agent and a dashboard agent. The mesh streams live telemetry to judges.

**B. Dual-source trailer tag**
- Judge 6: the PS is explicitly vibration-powered, and solar may read as dodging the brief.
- Sponsor 6: useful commercially, but it dilutes the topic.
- Feasibility 7: it only adds a small panel.
- Originality 5: solar trailer trackers are common commercially.
- User evidence 6: solar-tracker limits are documented (Digital Matter).
- Build-system fit 7: similar to A.

**C. Kavach-Tag tamper logger**
- Judge 7: it meets all items if the tag's load is shown below 20 mA with its duty cycle stated. Judges may see the tamper features as scope beyond a "power supply" PS.
- Sponsor 7: it gives a clear Indian logistics use case.
- Feasibility 7: reed switch, FRAM and BLE are simple, and the harvester can be fixed.
- Originality 8: a no-wire-to-cut, harvested-only tamper log is uncommon.
- User evidence 7: pilferage-after-GPS-disabled news and Roado's tampering claims.
- Build-system fit 7: separate firmware, gateway and dashboard modules. The BLE gateway can relay over the mesh to a judge URL.

**D. Passive frequency array**
- Judge 8: strong on variable-frequency testing, with a simple and repeatable story.
- Sponsor 7: practical for production.
- Feasibility 8: no actuator is needed.
- Originality 5: multi-beam arrays are a textbook broadband method.
- User evidence 5: same evidence as K.
- Build-system fit 5: mostly mechanical, with little for three agents to split.

**Recommended hybrid**
- Judge 9: it covers every essential item and has a built-in experiment.
- Sponsor 8: it is a product-like story.
- Feasibility 6: the narrowed tuning range plus a passive fallback lowers the risk versus K.
- Originality 9.
- User evidence 7: borrows the tamper and pilferage evidence.
- Build-system fit 8: four clean modules, described in the next section.

### Inferences
- Suggested agent split for the hybrid. Agent 1: energy model and simulator (harvester power vs frequency curve, supercap, BQ25570 efficiency, load profile) plus report and plot generation. Agent 2: device firmware (tuning loop with FFT, adaptive duty-cycle scheduler, tamper log, INA3221 logging). Agent 3: dashboard plus gateway (BLE or serial to a web UI over `tailscale funnel` for judges, showing live V/I/E, the fixed-vs-tuned overlay and the ride-through countdown). The hardware builder owns the rig and cantilevers. Mocks (simulated INA3221 and accelerometer streams) let agents 2 and 3 work before parts arrive.
- Key messages for the pitch:
  - "We measured X µW to Y mW; 20 mA continuous needs 66 mW, so here is our duty cycle and energy budget". This turns an honest limitation into a scored "operating limits" item.
  - Tuning energy is a line item in that budget.
  - The 12–35 Hz band is justified with cited truck spectra (3–25 Hz deck, 5–30 Hz patent band, and engine firing frequencies).
  - Ask the organisers now what rig is "approved".

### Gaps
- No PS04 judging weights or sponsor identity, so the judge and sponsor scores rest on the essential-requirements table alone.
- Indian-road truck PSD data and first-person driver or fleet complaints (Reddit or X) were not found.
- The Chalmers thesis figures are for cars and components, not Indian heavy trucks. Truck chassis g-levels on Indian roads remain unverified.
