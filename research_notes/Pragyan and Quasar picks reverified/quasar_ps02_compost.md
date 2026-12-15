# Quasar 5.0 PS02 (CompostIQ): re-verifying "CompostIQ with Thud-Check intake" and alternatives

Researched 15 Dec 2026. Local source: `sources/quasar_ps.txt`, lines 174-447 (PS02 text and the two "Waste Management Essential Requirements" tables). The only "EVALUATION CRITERIA" table in quasar_ps.txt (line 1046) belongs to the campus-wayfinding/design PS, not PS02. **No PS02-specific judging rubric was found**, so the event-judge scores below are based on how fully each concept covers the PS02 text.

## 1. What PS02 mandates, and whether the current pick covers it

### Takeaway
PS02 is a full-stack spec with about 10 hardware essentials and 7 software pillars, including a marketplace and RBAC. Thud-Check covers none of the listed essentials. Its only link to the PS is the clause "remove plastic, glass, metal". The "CompostIQ" base covers everything only if the team actually builds all of the items below. Within 36 hours, the risk is spreading too thin, not lacking novelty. Make Thud-Check a stretch goal, not the headline.

### Cited findings (all from quasar_ps.txt, PS02 section; the official PDF is https://quasar-vppcoe.vercel.app/api/problems/pdf)
- Mandated hardware: an ESP32; a waterproof DS18B20; a capacitive moisture sensor with "calibrated thresholds"; a load cell plus HX711 that weighs both incoming waste and finished compost; separate wet-waste and dry-waste bins; a motorized stirrer that runs at configured intervals "and safety conditions"; a controlled water spray with "operating limits" that prevent overwatering; "proper safety interlocks"; and a removable tray or drawer for finished compost. Data goes to the server over Wi-Fi using MQTT or HTTP.
- Required process logic: alert the operator when stirring is due; recommend a water quantity when too dry, or a quantity of dry leaves or browns when too wet; **recheck moisture after mixing**; prevent excess moisture and bad odour.
- Batches: each batch gets a unique ID and records waste type, starting weight, collection date, **source**, sensor readings, stirring events, moisture corrections, inspections, approval and final weight. The HX711 weight must be tied "to the correct batch and timestamp". Batch stages are Active → Curing → Ready for Harvest, with timestamped transitions, an inspection, and operator approval before harvest or listing.
- AI requirements: maturity estimation from temperature and moisture trends, processing duration and batch history, "clearly identified as estimates"; anomaly detection on temperature, moisture and weight; actionable recommendations; compost-output prediction distinguished from measured weight; explainable outputs that "must not present predicted measurements or maturity estimates as verified physical results".
- Dashboard requirements: detect disconnected devices, stale readings, sensor faults and abnormal values.
- Commerce and admin requirements: inventory, listings with indicative price, buyer matching, orders, delivery, internal reuse, and RBAC for society admin, operator, buyer and platform admin. Impact reporting (waste processed, compost produced, reused or sold) must label estimates as estimates. The design must show a path from one unit to many societies.

### Inferences
- The current pick's "all PS02 essentials" claim is the part that scores. Judges will check against the two essentials tables, so a visible checklist demo (one tile per essential) is the safest plan.
- Thud-Check risks: (a) the PS already bars plastic, so any closed plastic bag at a wet-waste intake is non-compliant by itself, and a simple "bag present" rule (weight plus camera or IR) rejects it without acoustics; (b) a hackathon hall is loud, which threatens demo reliability; (c) it takes hardware hours away from the stirrer, spray interlock and tray, which are mandated.
- The literature supports Thud-Check's premise: NTNU detected glass and metal in trash bags with sound plus a metal detector feeding a CNN, and impact-sound material classification is an active research topic. The originality is real, but the PS fit is weak (see section 4).

### Gaps
- No PS02 judging weights or rubric. No information on whether judges expect the unit to be "installed in a housing society" literally or accept a tabletop prototype.

## 2. Mumbai/BMC rules now (2016 rules → SWM Rules 2026)

### Takeaway
The national SWM Rules 2026, notified 27/29 Jan 2026 and in force from 1 Apr 2026, keep the bulk-waste-generator (BWG) test as any one of ≥20,000 sq m, ≥40,000 L/day of water, or ≥100 kg/day of waste. They add four-stream segregation and "polluter pays" environmental compensation. In 2026 the BMC forced BWGs to process on-site or hand over to BMC, offers up to a 15% property-tax rebate, and in Nov 2026 reportedly proposed a ₹235 per household charge on non-processing buildings. Compliance is low (about 16% have earmarked space). This is a strong regulatory "why now".

### Cited findings
- SWM Rules 2026 were notified by MoEFCC and take effect 1 April. The BWG definition is any one of floor area ≥20,000 sq m, water ≥40,000 L/day, or waste ≥100 kg/day. Covered entities include "residential societies". Segregation is into four streams: wet, dry, sanitary and special care. Environmental compensation applies under "polluter pays" for operating without registration, false reporting or improper management, levied by SPCBs to CPCB guidelines. Local bodies may set user fees. — [ThePrint/PTI, 29 Jan 2026](https://theprint.in/india/centre-notifies-solid-waste-management-rules-applicable-from-april-1/2839425)
- Notification date of 27 Jan 2026 in the Gazette, superseding the 2016 rules. BWGs must process wet waste on-site where feasible or obtain an Extended Bulk Waste Generator Responsibility (EBWGR) certificate. — search summaries of [Vision IAS](https://visionias.in/current-affairs/news-today/2026-01-29/environment/solid-waste-management-swm-rules-2026), [MPCB PDF](https://www.mpcb.gov.in/sites/default/files/standing_orders/SWM_2026.pdf) and [JSA law note](https://www.jsalaw.com/wp-content/uploads/2026/02/JSA-Prism-Environment-February-2026-Solid-Waste-Mangament-Rules-2026.Final_.pdf). These were seen in snippets only; I did not open the gazette text. [IndiaCSR](https://indiacsr.in/solid-waste-management-rules-2026-bulk-waste-generators/) describes on-site composting or bio-methanation or third-party certification, but it is a vendor-flavoured page.
- Free Press Journal, 21 May 2026: BMC made four-way segregation mandatory for BWGs (residential societies included) under SWM Rules 2026. BWGs must register on the SBM portal and process wet waste at source or through authorised civic systems. They **may not use third-party agencies for transport**, so waste they cannot process goes to BMC. About 4,680 establishments are to be brought under the norms within 6-12 months, and ward ACs must register BWGs within 15 days. Mumbai generates about 7,000 MT/day. Penalties are phased and no amounts are given. A Deonar CBG plant (1,000 TPD) is coming. — [FPJ](https://www.freepressjournal.in/mumbai/mumbai-bmc-makes-4-way-waste-segregation-mandatory-for-bulk-waste-generators-amid-growing-garbage-crisis)
- Free Press Journal, 1 Aug 2026: BMC identified 3,177 BWGs. 2,025 (64%) are registered on the MyWaste portal, but **only 513 (about 16%) have earmarked space for on-site processing**. Only 347 of 2,749 eligible properties had claimed the up-to-15% property-tax rebate. BMC invited EoIs from agencies to install and run on-site processing, and "only technologies technically evaluated and approved by the BMC will be deployed". — [FPJ](https://freepressjournal.in/mumbai/mumbai-bmc-invites-agencies-to-boost-on-site-wet-waste-processing-offers-upto-15-per-cent-property-tax-rebate)
- Free Press Journal (citing TOI), 15 Nov 2026: BMC's SWM department reportedly proposed **₹235 per household** for BWG buildings that do not process waste on their premises, based on about ₹3,500/tonne processing cost, after a 3-month grace period and collected through property tax. It is a proposal, not confirmed. About 17,624 entities were registered in May (this count includes sanitary-waste registrations). — [FPJ](https://www.freepressjournal.in/mumbai/mumbai-homes-that-fail-to-process-solid-waste-on-premises-may-face-rs-235-charge)
- History: BMC's 2017 order covered societies >20,000 sq m or >100 kg/day wet waste, with fines of ₹100/day for individuals and ₹500/day for bulk generators after final notice. In the 2017-era drive, 5,304 notices led to about 4% implementing (date unclear). — search summaries of [DNA](https://www.dnaindia.com/mumbai/report-failure-to-compost-wet-waste-to-invite-prosecution-2588240), [FPJ](https://www.freepressjournal.in/amp/mumbai/mumbai-news-bmc-cracks-down-on-garbage-offenders-fines-for-bulk-generators-who-dont-segregate-waste) and [The Quint](https://www.thequint.com/news/india/is-mumbai-ready-for-waste-management-ahead-of-bmc-deadline). The MPCB said office bearers of societies without OWCs would be prosecuted ([DNA](https://www.dnaindia.com/mumbai/report-failure-to-compost-wet-waste-to-invite-prosecution-2588240), snippet only).
- In 2018 BMC stopped collecting wet waste from bulk generators under Sec. 368 of the MMC Act — [HT via PressReader](https://www.pressreader.com/india/hindustan-times-st-mumbai/20180730/281543701728579) (snippet). Maharashtra UDCPR requires complexes of ≥4,000 sq m built-up area to process 100% of their waste on-site — [MyGate blog](https://mygate.com/blog/housing-society/organic-waste-composting/) (secondary).
- BMC SWM Byelaws 2025 exist — [MCGM PDF](https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/ChiefEngineerSolidWasteManagement/RTI%20Manuals/BMC-SWM-Byelaws2025-version%20English.pdf). Not opened.

### Inferences
- The BWG count conflicts across reports: 2,825 (older), 3,177 (Aug 2026), 4,680 targeted (May 2026), and 17,624 "entities" registered (Nov 2026, broader scope). Quote these with dates and do not merge them.
- The 2026 changes (no private haulers, a possible ₹235/household charge, a 15% rebate, MyWaste/SBM portal registration, false-reporting penalties) make **auditable, data-backed processing records** commercially valuable. A CompostIQ that produces BMC-ready evidence answers a real 2026 pain.

### Gaps
- Gazette text of SWM Rules 2026 not opened; exact EBWGR wording and compensation amounts unverified. BMC byelaw penalty amounts for 2025-26 not verified. Whether the ₹235 charge was adopted after 15 Nov 2026 is unknown.

## 3. Real complaints about society composters

### Takeaway
There is good evidence that machine OWCs produce "ash"/charred, saline, non-FCO-compliant output, use a lot of power, and get abandoned. There is also anecdotal Mumbai evidence of maggots and odour in society bokashi or pit composting. I found no reachable Reddit or X threads.

### Cited findings
- Down To Earth (Jul 2019): Salarpuria Symphony, Bengaluru, had a ₹9 lakh machine that produced ash; the seller stopped buying back output and the machine "smoked", so the RWA abandoned it. DNR Atmosphere's machine produced charred material that piled up in the basement and is to be scrapped. Power use was 32-38 units/day (₹25-30k/month). In Gurugram, IARI tests found 4 of 5 samples saline, and no sample met all FCO parameters (odour, particle size, moisture, EC, pH). Machine output is "pre-compost" that needs 15-30 more days of curing. — [Down To Earth](https://www.downtoearth.org.in/waste/absence-of-guidelines-leaves-organic-waste-management-at-the-mercy-of-entrepreneurs-65691)
- Shatdal Society, Mumbai: bokashi batches developed maggots "difficult to contain" and odour, so the society switched methods. — search summary of [The Better India](https://www.thebetterindia.com/116050/mumbai-housing-society-manure-organic-waste-management/) (snippet).
- A Navi Mumbai corporate campus had a converter room "emitting a strong odour" — [Governance Now](https://governancenow.com/news/regular-story/when-corporates-step-in-to-save-the-environment) (snippet). A low C:N ratio causes ammonia smell — [MyGate](https://mygate.com/blog/waste-management-challenges/) (secondary).
- Working Mumbai models depend on people. Vijay Nagar, Andheri, has 3 women workers running 5 pits and washes leachate channels to control smell — [Citizen Matters](https://citizenmatters.in/community-led-waste-solutions-in-mumbai-vijay-nagar-shows-the-way/). Malhar CHS, Goregaon, turned over 4 t of wet waste into 400 kg of compost in 1.5 years using drums and browns — [The Better India](https://www.thebetterindia.com/192209/mumbai-society-sustainable-home-trash-to-compost-vegetable-garden-india/) (snippet).
- OWC prices: about ₹3.5-4.5 lakh for an electric unit, ₹1.5-2 lakh for semi-automatic (vendor blog) — [MyGate](https://mygate.com/blog/housing-society/organic-waste-composting/).

### Inferences
- The failures are operational and behavioural: wrong moisture or browns, no turning, contamination, untrained staff, no quality proof. They are not caused by a lack of sensors. A concept that tells the housekeeping worker exactly what to do and verifies it fits the evidence better than another intake gadget.
- Machine "24-hour compost" claims are widely distrusted, so a product that honestly labels maturity as an estimate and requires inspection (as PS02 demands) has a credible story.

### Gaps
- I could not reach any Reddit (r/mumbai, r/india) or X posts. The `site:reddit.com` and Reddit-keyword searches returned none. No 2025-26 Mid-day/HT/TOI article about a specific Mumbai society OWC failure was found. Most failure evidence is from Bengaluru and Gurugram (2019).

## 4. State of the art and what is overdone

### Takeaway
"ESP32 + DS18B20 + moisture compost monitor with dashboard" is very common in student papers. It is the baseline every PS02 team will build. Commercial Indian OWCs (Smartenviro, Greenviron, Excel Bioneer and others) sell capacity, not verified quality. Acoustic and other non-camera contamination sensing is rare in student work.

### Cited findings
- Student or academic ESP32 + DS18B20 compost monitors exist: EcoGold Monitor, an Indonesian journal paper ([unipasby](https://jurnal.unipasby.ac.id/best/article/download/11014/6775)); ZBotic's tutorial ([zbotic](https://zbotic.in/iot-composting-monitor-temperature-and-moisture-tracking/)); Adafruit's "Compost Optimization Machine" ([Adafruit](https://learn.adafruit.com/compost-optimization-machine.md?view=all)); bbusse/compost-sensor on ESPHome, with 0 stars ([ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fbbusse%2Fcompost-sensor)). An MDPI 2025 paper describes IoT compost monitoring for apartment complexes and gated communities ([MDPI IoT](https://www.mdpi.com/2624-831X/6/4/64)). An Indian patent covers an IoT two-compartment bin with an app ([QuickCompany](https://www.quickcompany.in/patents/iot-assisted-organic-waste-composition-system)).
- Commercial Indian OWCs: Smartenviro (Pune) sells 50-500 kg/day units ([IndiaMART](https://m.indiamart.com/save-environment-engineers/organic-waste-composter.html)); Greenviron sells fully automatic units ([SlideShare](https://www.slideshare.net/greenvironindia/greenviron-india-ppt)). Their IoT and app features are not confirmed.
- Acoustic contamination sensing: NTNU 2021 detected glass and metal in consumer trash bags using audio plus a beat-frequency metal detector with a CNN ([NTNU Open](https://ntnuopen.ntnu.no/ntnu-xmlui/handle/11250/2725824)). Forum Acusticum 2026 papers cover impact-sound classification of glass versus metal on an instrumented steel plate and ultrasonic packaging classification ([paper 471](https://dael.euracoustics.org/confs/fa2026/data/articles/000471.pdf), [paper 55](https://dael.euracoustics.org/confs/fa2026/data/articles/000055.pdf)). There is a patent on audio-based waste classification inside containers ([EP4157747B1](https://patents.google.com/patent/EP4157747B1/pl)).

### Inferences
- These patterns are overdone: a basic sensor dashboard, a "smart bin with ultrasonic fill level", and a YOLO "camera sorts waste" (very common). Under-done areas: closed-loop correction with verification (spray or browns, then recheck), operator-facing instructions, per-flat accountability, and regulator-grade evidence.
- Thud-Check is original and literature-backed, but the NTNU work needed a metal detector as well as audio. An audio-only ESP32 version is unproven, so demo risk is real.

### Gaps
- No commercial Indian OWC with a confirmed IoT dashboard and batch traceability was verified. No count of public student repos for "compost + HX711 + batch ID".

## 5. Compost-maturity sensing and whether "days to maturity" is credible

### Takeaway
Maturity cannot be predicted reliably from temperature and moisture alone. The literature uses pH, EC, C/N, CO2/O2 and germination index, and states there are no universal thresholds across feedstocks. A credible demo uses phase detection from the thermal curve (rise, thermophilic plateau, return toward ambient) plus a prior-based estimate with a confidence band labelled "estimate", followed by an inspection checklist. This is exactly the honesty PS02 asks for.

### Cited findings
- Maturity (phytotoxicity) differs from stability (remaining biodegradables). Temperature falls back to mesophilic at maturation, and curing typically lasts 3-4 weeks. Respiration, measured as O2, CO2 or heat, is the stability measure. A single germination-index threshold is hard to set, and raw-material differences prevent universal indicators. The FCO requires compost sold for food crops to meet FCO limits, for example 15-25% moisture and ≥90% passing a 4 mm screen (search summaries of [Springer](https://link.springer.com/content/pdf/10.1007/s40093-018-0240-8.pdf), [Frontiers 2024](https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2024.1453306/epub) and [core.ac.uk](https://core.ac.uk/download/480707543.pdf); not opened in full).
- ML papers: a 2026 vermicompost paper uses temperature, moisture, pH and EC with XGBoost/RF on rule-labelled stages and augments a small dataset with Gaussian noise ([aconf PDF](https://submission-hk.aconf.org/hk/2026/03/paper_1167122_m32apshg9ydwprde_v1.pdf)). A multi-depth in-pile network logs T, moisture, pH, O2, CO2 and CH4 ([MDPI Sustainability 17/21/9780](https://www.mdpi.com/2071-1050/17/21/9780)). Manure maturity is classified with 8 models ([MDPI Agriculture 16/8/834](https://www.mdpi.com/2077-0472/16/8/834)). Kitchen-waste maturity is predicted with a stacking model ([AGRIS](https://agris.fao.org/search/en/records/65de2dba4c5aef494fdaa336)). (All from search snippets.)

### Inferences
- No public dataset matches a small society drum of Indian kitchen waste. Small drums often never reach a thermophilic phase, so a single "days left" number would be poorly calibrated. Show a range (for example "21-35 days, low confidence: 9 days of data"), the reasons (the curve phase and the moisture history), and a mandatory inspection (smell, colour, temperature equal to ambient after turning, optional jar or germination test).
- The team has about 5 weeks before 22 Jan 2027. Starting a real home or hostel compost bin with the sensors now would give real curves to replay in the demo. That is a strong credibility move and it unblocks the software agents.
- An optional cheap gas sensor (MQ-135 for NH3 smell, or SCD40 for CO2, roughly ₹3-4k) strengthens anomaly detection for "bad odour", which the PS explicitly mentions. I did not verify prices.

### Gaps
- No verified public dataset link. FCO compost-maturity test methods and limits not opened.

## 6. Candidates and council scores (1-10)

Concepts. All of them must still build the full PS02 base: bins, HX711 batches, stirrer, spray with interlocks, tray, dashboard, lifecycle, marketplace and RBAC. They differ in the headline differentiator.

- **A. CompostIQ + Thud-Check (current).** A piezo or contact mic on the intake chute plus an ESP32 classifier rejects closed bags hiding glass before weighing.
- **B. CompostIQ + "Compost Doctor" ops agent.** The headline is closed-loop moisture correction. The agent computes the water dose or browns quantity, tells the housekeeping worker in Hindi or Marathi (WhatsApp or voice), logs the action, waits for the stir, rechecks moisture, and scores the correction. The maturity estimate comes with a confidence band and reasons. An MQ-135/SCD40 odour-anomaly sensor is optional. It maps one-to-one to the PS02 "Smart Stirring & Moisture Control" essential and to the AI-explainability clauses.
- **C. CompostIQ + per-flat segregation scorecard.** Each flat's bucket has a QR or RFID tag. Intake weighs each deposit on the HX711, tags it to the batch "source", and the operator taps "contaminated: plastic/glass/metal". Monthly per-flat scores and nudges go to the RWA. This directly fills the PS "source" field and the segregation essential.
- **D. CompostIQ + BWG compliance pack.** Batch logs auto-generate a monthly, BMC-ready processing report (kg processed, compost produced or sold, photo and inspection evidence, tamper-evident hash) for MyWaste/SBM registration, the 15% property-tax rebate claim, and avoiding the proposed ₹235/household charge. It is software only and builds on data the PS already requires.
- **E. CompostIQ + contamination camera.** A Pi or ESP32-CAM over the intake tray runs a YOLO model for plastic, glass and metal.

| Candidate | Judge | Sponsor | Feasibility | Originality | User evidence | Build fit | Total |
|---|---|---|---|---|---|---|---|
| A Thud-Check (current) | 6 | 6 | 6 | 8 | 5 | 7 | 38 |
| B Compost Doctor | 9 | 9 | 8 | 6 | 8 | 8 | 48 |
| C Flat scorecard | 8 | 8 | 7 | 7 | 7 | 8 | 45 |
| D Compliance pack | 7 | 8 | 9 | 7 | 9 | 8 | 48 |
| E Camera | 6 | 6 | 6 | 3 | 5 | 7 | 33 |

Reasoning, one line per score:
- **A.**
  - Judge 6: it touches only the "remove glass" clause and spends build hours away from the mandated stirrer, spray and tray.
  - Sponsor 6: the PS author is unlikely to value bag acoustics over process control.
  - Feasibility 6: an audio-only glass detector in a loud hall is unproven; NTNU needed a metal detector too.
  - Originality 8: very rare in student work.
  - Evidence 5: glass in wet waste is plausible, but I found no Mumbai complaint citing it.
  - Build fit 7: it is a clean separate module, but its training data has to be recorded on real hardware.
- **B.**
  - Judge 9: it answers the essentials table line by line, including "recheck moisture" and explainable estimates.
  - Sponsor 9: process intelligence is the PS's own emphasis.
  - Feasibility 8: it uses the mandated sensors plus a pump with dose limits, and the agent runs on any laptop or LLM.
  - Originality 6: dashboards are common, but closed-loop verified corrections and worker-language instructions are not.
  - Evidence 8: DTE failures and Mumbai maggot and odour cases are operational failures.
  - Build fit 8: the agent, the firmware, and the data replay or simulator split cleanly.
- **C.**
  - Judge 8: it fills the "source" and segregation fields.
  - Sponsor 8: it adds multi-society scaling value.
  - Feasibility 7: QR is cheap, but per-deposit weighing slows the demo.
  - Originality 7: few teams will tie weight to flats.
  - Evidence 7: BMC's segregation enforcement and Vijay Nagar's 90% segregation via the committee.
  - Build fit 8: QR/intake, scoring and notifications are separate modules.
- **D.**
  - Judge 7: the impact-reporting clause is only a small part of the PS.
  - Sponsor 8: it is the business case for societies.
  - Feasibility 9: software only.
  - Originality 7: no team is likely to cite SWM Rules 2026 or the ₹235 charge.
  - Evidence 9: strongest dated 2026 evidence (16% earmarked space, 13% rebate uptake, proposed charge).
  - Build fit 8: a report generator is a self-contained agent task.
- **E.**
  - Judge 6: it only touches the "remove contaminants" clause.
  - Sponsor 6: it adds little to process control.
  - Feasibility 6: camera and model integration in 36 hours is risky.
  - Originality 3: the most common student waste idea.
  - Evidence 5: no Mumbai complaint found about contaminants that a camera would solve.
  - Build fit 7: a separate camera module, but it needs a labelled dataset.

### Inferences (recommendation)
- Re-pitch as **"CompostIQ: Compost Doctor + BMC compliance pack"** (B as the headline, D as the business slide, C's QR "source" tag as a cheap add). Keep Thud-Check as an optional stretch module shown only if it is solid by hour 24. A "bag present → reject" rule from the weight jump plus an IR break-beam meets the PS contaminant clause without acoustics.
- Mesh and agent split: agent 1 does ESP32 firmware (MQTT, interlocks, HX711 tare per batch); agent 2 does backend, batches, lifecycle, marketplace and RBAC; agent 3 does the Compost Doctor and maturity-estimate service, using replayed real home-bin curves through an MQTT simulator so it can start before the hardware is built. The Tailscale funnel gives judges a live dashboard URL. The mesh is a convenience, not a demo feature.
- Safety items judges will look for: the pump has a max ml/day cap and a dry-run cutoff; the stirrer has a lid-open interlock (reed switch), a stall-current or time limit and an E-stop.

### Gaps
- No PS02 judging rubric. Hardware part prices and lead times in India were not verified in this pass (pump, geared motor, load cell). I did not check whether other teams' public PS02 repos exist yet.
