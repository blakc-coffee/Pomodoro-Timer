# Re-scope every pick and enter one each

Re-checked against the official rule books and problem-statement (PS) texts on 15 Dec 2026, **none of our four current picks survives unchanged, and one rule changes the plan: at Pragyan a three-person team can enter only one problem statement.** For **Ingenium Pragyan'27**, our recommendation is **Thedal v2 on Space Tech PS-03 (VyomIC)**, with a capsize auto-trigger, a downlink acknowledgement and a rescue-centre hand-off. Thedal v2 scores 46/60. Our fallback is **Margin-Lens v2 "Step-Split" on Defence PS-01 (Constelli)**, which scores 47/60. Margin-Lens v2 is one point ahead on the council, but it needs an ADALM-Pluto costing **₹32,568 in stock, or ₹21,725 at DigiKey with a 10-week standard lead time**. Thedal's parts cost about ₹6–9k. Thedal also gives the hardware builder the central job and faces less likely crowding. The best Industrial PS-02 idea (INTECH; "Stroke-Sense", 45/60) is the riskiest of the three to bring to a 50% prototype before the Round 2 window closes at **24 Jan 00:00 IST**, so the last usable day is 23 Jan. For **Quasar 5.0**, our recommendation is **PS02 "CompostIQ: Compost Doctor"**. Its headline is closed-loop moisture correction with verification, plus a BMC compliance pack (about 49/60). Thud-Check drops to an optional stretch module, because alone it scores only 38. Kampan-Power survives only as a narrowed "Kampan-Lite + Watt-Budget" hybrid (47/60), to be submitted to PS04 only if the organisers confirm one team may enter two PS. No official rule says either way. Three facts shape the rest of the plan. Quasar's official template **strictly prohibits AI-generated PPT content**, so the deck must be written by people. Quasar's 36-hour build starts in Mumbai at **08:00 IST on 23 Jan**, on the last day of Pragyan's online-demo window. And nine earlier "facts" were wrong, from AIS-140 used as marine evidence to a vibration supply that cannot physically deliver 66 mW.

| Event | Current pick (15 Dec) | Final pick | Fallback | What changed |
|---|---|---|---|---|
| Pragyan'27 (enter ONE PS) | Margin-Lens (PS-01) and Thedal (PS-03); nothing for PS-02 | **Thedal v2** (PS-03), 46/60 | **Margin-Lens v2 Step-Split** (PS-01), 47/60, if a lab Pluto can be borrowed by 20 Dec | One PS per team forces a choice. Thedal is re-scoped: emulated Doppler, rescue interface, power budget, SARAT/DAT-SG positioning, AIS-140 dropped |
| Quasar 5.0 (one deck unless organisers allow two) | Kampan-Power (PS04) and CompostIQ + Thud-Check (PS02) | **CompostIQ: Compost Doctor + compliance pack** (PS02), about 49/60 | **Kampan-Lite + Watt-Budget + Kavach-Tag load** (PS04), 47/60 | Thud-Check demoted to a stretch module. Kampan's 12–35 Hz tuning narrowed to about 15–30 Hz with a duty-cycled load. Deck must be human-written |

## Two rule books, two hard constraints

**Pragyan's rule book allows exactly one PS per team and one team per person.** Section 2.1 says "each team must select exactly one problem statement", Unstop repeats it, and §1.6 says "a participant cannot be part of more than one team" ([Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf); [Unstop API](https://unstop.com/api/public/competition/1847928)). With three people, Margin-Lens and Thedal cannot both be entered: teams need at least two members, and a 2 + 1 split leaves one person teamless. Both can only be entered if a fourth member joins and the group splits into two teams of two. Teams are 2–5 and entry is free. The rule book says every member must be from the same institution, while Unstop says "inter-college team members allowed", and the two have not been reconciled. A single-college team is safe under both ([Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §1.4; [Unstop API](https://unstop.com/api/public/competition/1847928)).

**Registration and the PPT share one deadline: 31 Dec 2026, 23:59 IST.** Round 2, the online presentation of a "50% completed prototype", runs **18 Jan 00:00 to 24 Jan 00:00 IST**. The final is at NIT Trichy on **20 Feb** (Unstop window 19–21 Feb), with every registered member present ([Unstop v2 API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1)). There is no compulsory template and no slide limit. The deck must cover problem understanding, solution and working principle, hardware, implementation, expected outcomes and feasibility, and **estimated cost**. PPT, PDF or video are all accepted, and teams may re-submit before the deadline. Prizes are ₹30,000 and ₹20,000 per domain, and each domain currently holds one PS ([Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §3.2–3.3; [Unstop API](https://unstop.com/api/public/competition/1847928)). Nothing at Pragyan bans AI tools, and PS-01 says "AI use is unrestricted". Every member must still be able to answer judges in the 15-minute final, and any reused earlier work must be disclosed ([Defence PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf); [Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §5.6, §7.3).

**Quasar's official template bans AI-written deck content and fixes the deck at Slide 0 plus exactly five slides.** The template's instruction slide reads: "Originality: AI-generated or automatically generated PPT content is strictly prohibited." It also says "Follow the official 5-slide structure (excluding Slide 0 – Team Information). Do not add extra slides." It requires genuine references and a file name of `teamname_problemstatementnumber_projectname`, and states that "no modifications [are] allowed after final submission". The five slides are Proposed Solution, Technical Approach, Feasibility & Viability, Impact & Benefits, and Business Model & Market Analysis ([site template](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx); [Unstop-linked Google Slides](https://docs.google.com/presentation/d/1X3Z5uzfAHhiQfyw-xAf06AQpkuWxlw48rU8ZQblrRJ4/edit)). The two template versions disagree on the pitch video. The site .pptx says teams "must include" a link, the Google Slides version says "can include", and the Unstop round text calls a 1–2 minute video "Optional" ([Unstop v2 API](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)). Include one.

**For the AI-agent workflow, the ban splits the work cleanly.** The coding agents build the prototype, simulators and data pipelines. The three humans write every word of the deck, choose its structure, check every reference by hand, and record the pitch video themselves. The safest reading of "automatically generated" covers code-rendered charts as well. Until the organisers answer, humans should redraw any figure inside the template from the team's own measured numbers. They should keep the Google Slides version history as proof of human authorship. Nothing official bans AI coding tools during the 36-hour build ([Quasar T&C](https://quasar-vppcoe.vercel.app/#terms)).

**No official Quasar rule says whether one team can submit to both PS02 and PS04.** We looked in the Unstop listing, the site T&C and both templates. The template asks for a single "PS ID" on Slide 0, which hints at one PS per team without stating it ([site template](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx)). Teams are 2–4, entry is free, registration closes **21 Dec 23:59 IST**, the PPT is due **25 Dec 23:59 IST**, online five-minute presentations run **21–30 Dec**, results come on 2 Jan, and the final runs **23 Jan 08:00 to 24 Jan IST** at VPPCOE & VA, Sion ([Unstop v2 API](https://unstop.com/api/v2/public/competition/1772406?round_lang=1); [Quasar timeline](https://quasar-vppcoe.vercel.app/#timeline)). Each PS takes only "the first 100 PPT submissions", first come, first served. **Counts on 15 Dec:**

| PS | Slots taken |
|---|---|
| PS01 Fintech | 100/100, full |
| PS02 Waste | 27/100 |
| PS03 EdTech | 100/100, full |
| PS04 Vibration | 21/100 |
| PS05 Design & Branding | 31/100 |

([Quasar tracks](https://quasar-vppcoe.vercel.app/#tracks)). Each PS winner gets ₹30,000 and no runner-up prizes are listed ([Unstop API](https://unstop.com/api/public/competition/1772406)). Even if two PS were allowed, three people cannot build two hardware projects in 36 hours. A second deck is only worth sending as insurance against a rejection, and only with written permission.

## Pragyan: Thedal v2 wins on constraints, not on points

Every candidate below was scored 1–10 by the six-judge council. The judges are event fit, sponsor, feasibility, originality, user evidence, and build-system fit for three agents on a Tailscale mesh. Each PS was scored by a different researcher against its own official text, so a one- or two-point gap across PS is within noise. The row for Thedal as it stood on 15 Dec is our synthesis from that researcher's findings: no rescue interface, no power budget, physically impossible hand-swung Doppler, and wrong AIS-140 and Murasu evidence.

| PS | Candidate | Judge | Sponsor | Feasibility | Originality | Evidence | Build fit | Total /60 |
|---|---|---|---|---|---|---|---|---|
| PS-01 Constelli | **Margin-Lens v2 "Step-Split"** (per-modulation front ends, in-band noise floor, CUSUM gain-step split, learned bias map) | 9 | 9 | 7 | 7 | 6 | 9 | **47** |
| PS-03 VyomIC | **Thedal v2** (emulated LEO Doppler fix, drift assimilation, rescue hand-off, ack, power budget, capsize trigger) | 9 | 8 | 7 | 7 | 7 | 8 | **46** |
| PS-02 INTECH | **Stroke-Sense** (recoater current/vibration locates collisions; conformal + CUSUM alerts) | 9 | 8 | 7 | 7 | 6 | 8 | **45** |
| PS-03 VyomIC | Kavizh (float-free capsize auto-trigger beacon) | 8 | 7 | 7 | 7 | 8 | 8 | 45 |
| PS-01 Constelli | Jam-Aware Margin (SJNR with "untrustworthy" flag) | 7 | 8 | 6 | 8 | 6 | 8 | 43 |
| PS-01 Constelli | Moment-Core (moment accumulators in FPGA) | 8 | 9 | 5 | 8 | 6 | 6 | 42 |
| PS-02 INTECH | Thermal-Eye (MLX90640 IR array + contact mic) | 8 | 7 | 5 | 8 | 6 | 7 | 41 |
| PS-03 VyomIC | Thedal as of 15 Dec (synthesis score) | 7 | 8 | 6 | 6 | 5 | 8 | 40 |
| PS-02 INTECH | Appendix-Plus (reference design, built literally) | 8 | 6 | 9 | 3 | 6 | 7 | 39 |
| PS-03 VyomIC | Sagara-Relay (store-and-forward relay with ack) | 7 | 5 | 8 | 5 | 6 | 8 | 39 |
| PS-01 Constelli | Margin-Lens as of 15 Dec | 6 | 7 | 8 | 4 | 6 | 7 | 38 |
| PS-03 VyomIC | Swayam-Sthana (beacon self-locates from real LEO signals) | 6 | 9 | 3 | 9 | 5 | 5 | 37 |
| PS-03 VyomIC | Kaval-Board (beacon-health dashboard only) | 3 | 4 | 9 | 4 | 7 | 7 | 34 |
| PS-01 Constelli | Blind-Mod Margin (modulation classification) | 4 | 5 | 6 | 5 | 4 | 7 | 31 |

**Margin-Lens as described scores only 38 because its headline is not on the scoresheet.** PS-01 scores a weighted RMS error. Blocks at a true Eb/N0 of 6 dB or less count double. There is a 0.2 dB penalty for each modulation and 2 dB band whose mean bias exceeds ±1 dB, and a missing block counts as a 10 dB error. The `uncertainty_db` column, our "calibrated error bars", is "reviewed in the report and viva but not scored automatically" ([Defence PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf)). The PS also names the hard parts every team must solve:

- the BPSK, QPSK and **PCM/FM** paths;
- M2M4 bias on root-raised-cosine (RRC) filtered PSK, which the PS calls "the main technical work";
- noise shaped by an IF filter, so whole-band noise estimates overstate Eb/N0;
- gain steps inside a block;
- Eb/N0 vs Es/N0 scaling, "the most common Phase 1 failure".

The 15 Dec one-liner covered none of these. **Step-Split** answers each one: matched filter plus Gardner timing before M2M4 for PSK, an FM discriminator for PCM/FM, an in-band PSD noise floor, CUSUM change-points with per-segment estimates, and a bias map fitted on the team's own Phase 1 simulator. GNU Radio's stock estimators cover the simple, skew, M2M4 and SVR methods but none of these extras, so "M2M4 in Python plus a Pluto" is what most teams will submit ([GNU Radio wiki](https://wiki.gnuradio.org/index.php/MPSK_SNR_Estimator_Probe)). The sponsor fits well: Constelli is a Hyderabad radar, EW and telemetry-receiver firm with a November 2026 iDEX Spark grant ([Entrepreneur India](https://india.entrepreneur.com/entrepreneurs/defence-tech-startup-constelli-aims-to-build-a-global-tech/498029); [Indian Defence News](https://www.indiandefensenews.in/2026/11/constelli-india-seals-spark-grant-deal.html)).

**Thedal v2 fixes three under-specified scored items and one physics error.** PS-03 awards:

| PS-03 item | Points |
|---|---|
| Working hardware | 30 |
| RF transmit/receive | 20 |
| Location with accuracy and uncertainty | 20 |
| Drift | 10 |
| Cost and power | 10 |
| Innovation and LEO-PNT potential | 10 |

The PS explicitly allows "satellite-based Doppler measurements processed by the simulated LEO payload", and it also requires "an architecture to transmit the distress signal and facilitate rescue" plus circuit diagrams and a BOM ([Space Tech PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/bbfef005-b211-4917-b844-68f06b4f6f1b.pdf)). The old demo was to swing a "satellite" rig past the beacon, which cannot work. Doppler shift is v/c × f, so at 433.92 MHz a rig moved by hand at 2 m/s shifts the carrier by about 3 Hz. A 1 ppm RTL-SDR's own oscillator error at that frequency is about 430 Hz, while a real LEO pass at 7.5 km/s gives up to about ±10.8 kHz. Thedal v2 therefore uses **hardware-in-the-loop Doppler emulation**. Software computes a real TLE pass, and the beacon's SX127x radio retunes along that curve in synthesiser steps of about 61 Hz. The payload estimates position, velocity and an unknown frequency bias, and a second pass resolves the A/B mirror ambiguity. This is the Argos/Kinéis principle, honestly emulated. The 10 points on LEO-PNT potential point at VyomIC's business: VyomIC (AeroDome Technologies, Chennai) is building India's first private LEO PNT constellation and raised about $1.6M pre-seed ([IDRW](https://idrw.org/chennai-based-vyomic-charts-course-for-indias-first-private-gps-constellation-revolutionizing-high-precision-pnt-services/); [Evertiq](https://evertiq.com/news/2025-09-25-vyomic-raises-16m-in-pre-seed-funding-led-by-speciale-invest)).

Thedal v2 also needs four changes to its framing. It must position itself as a complement to **ISRO's DAT-SG**, which already relays alerts with an acknowledgement to INMCC Bengaluru and has been operational 24x7 since 15 Jan 2024 ([ISRO](https://www.isro.gov.in/ISRO_EN/Second_Generation_DistressAlertTransmitter.html)). It must likewise complement **INCOIS SARAT**, which since 2016 has produced leeway-based search areas for the Coast Guard; V2, released in Feb 2025, adds particle tracks and exports ([Science Reporter](https://sciencereporter.niscpr.res.in/home/article/1427); [India Science & Technology](https://indiascienceandtechnology.gov.in/technologies/search-and-rescue-aid-tool-sarat)). It must stay out of the 406.0–406.1 MHz Cospas-Sarsat distress band. And its capsize auto-trigger, borrowed from Kavizh, carries the evidence: Paradip fishermen activated their DATs and still waited, and officials cited untrained crews and units damaged in accidents ([seasafetysouthasia / New Indian Express](https://groups.google.com/g/seasafetysouthasia/c/OTVWnfkMhUo)).

**PS-02 has the most precise rubric but the heaviest build.** INTECH's weights:

| PS-02 item | Points |
|---|---|
| Hardware and live demo | 30 |
| Early detection | 25 |
| Validation honesty | 15 |
| Cost and documentation | 10 |
| Software and operator view | 10 |
| Innovation | 5 |
| Presentation | 5 |

Ties go to the lower false-alarm rate. The rig requirements are strict:

- a self-built powder-bed testbed of at least 80 × 80 mm, using salt;
- at least 20 automatic layers, each in 20 s or less;
- a camera plus at least two non-camera channels;
- at least three fault modes, at least two injected automatically;
- a pause on CRITICAL;
- heated surfaces at 80 °C or below, with a hardware cutoff;
- a **₹15,000 spend cap** at true prices;
- no pre-assembled testbed.

Teams must also record at least 4 healthy runs and 2 runs per fault before tuning ([Industrial PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf) §5–§9). An FDM printer used as a stand-in does not comply, though it is a good parts donor. Stroke-Sense is the right idea for INTECH, the Bengaluru LPBF maker behind the eight-laser iFusion450 ([Metal AM](https://www.metal-am.com/intech-launches-eight-laser-ifusion450-metal-am-machine/)). It reads the recoater stroke's current and vibration against blade position, so a collision is located on X by a non-camera sensor. Recoater crashes are a documented build-stopper ([Brenner et al. 2023](https://link.springer.com/article/10.1007/s40964-023-00471-2)). But the whole mechanical rig falls on one person, the 14+ recorded runs must happen before mid-January, and the rig must be carried to Trichy, where humidity clumps salt.

**The tie-breaks across the top three favour Thedal v2.** Scores alone cannot separate 47, 46 and 45, so the following constraints decide:

| Constraint | Margin-Lens v2 (PS-01) | Thedal v2 (PS-03) | Stroke-Sense (PS-02) |
|---|---|---|---|
| Key hardware cost | ADALM-Pluto **₹32,568** incl. GST in stock at DNA Technologies, or **₹21,725** at DigiKey India (GST unclear), plus a ≥30 dB attenuator and cables ([DNA](https://www.dnatechindia.com/analog-devices-adalm-pluto-buy-in-india.html); [DigiKey](https://www.digikey.in/en/products/detail/analog-devices-inc/ADALM-PLUTO/6624230)) | About **₹6–9k**: ESP32, SX1276/SX1262, GNSS module, RTL-SDR, IMU, cell (estimate; prices not verified) | Up to the **₹15,000** cap; reference build about ₹12k ([Industrial PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf)) |
| Lead time | DNA: 2–8 days (in stock, 10 units). DigiKey: 28 in stock, 10-week standard lead time once stock runs out | Common hobby parts, days | Mostly salvaged; linear rail, INA219 and thermostats not checked |
| Hardware builder's load | Light: one SDR in coax loopback. Leaves him free for Quasar | Medium: beacon, enclosure, payload Pi, current measurements | Heavy: a full powder rig, 20-layer automation, safety cutoff, transport |
| Round 2 "50%" by 23 Jan | Lowest risk: PS-01 defines Round 2 as the Phase 1 deliverables, which are software (source plus six conformance cases) | Medium: beacon to payload RF link, decode and emulated-Doppler fix | Highest: a moving rig plus recorded runs in about 3 weeks |
| Likely crowding | Highest: "easy to moderate", open from the 3rd semester, obvious M2M4 path (inference) | Lower (inference) | Same mandated rig for everyone, so it separates on false-alarm discipline |
| Budget fit (about ₹25k per event) | Over budget unless a lab Pluto is borrowed | Well inside | Inside, but capped |

**Recommend entering PS-03 with Thedal v2.** It costs roughly a quarter of a Pluto build. It has the strongest cited user evidence of the three and a sponsor whose core business is the exact thing the demo shows. It keeps the hardware builder busy without overloading him in the same weeks as a possible Quasar build. **Keep Margin-Lens v2 as the fallback, and switch to it before 20 Dec if either of two things happens.** The first is that the college ECE lab can lend a Pluto: ADI's university programme makes them common, but this is unverified for our college. With the cost gone, PS-01's software-defined Round 2 makes it the safer bet. The second is that the 865–867 MHz licence-exempt check fails, leaving Thedal without a legal band. The Round 1 PPT must match what Round 2 shows, because "major changes must be justified" and no rule says a team may switch PS after Round 1 ([Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §4.4). Decide once, before 31 Dec. Stroke-Sense is the better choice only for a team with a second hardware builder.

## Quasar: process control beats the clever intake sensor

The Quasar candidates span both open PS in one table. No PS02 or PS04 rubric exists: the PDF's only evaluation table belongs to the Design PS. The event-judge column therefore scores coverage of each PS's "Essential Requirements" table against the general T&C criteria: innovation, problem understanding, feasibility, implementation, impact and presentation ([Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf); [Quasar T&C](https://quasar-vppcoe.vercel.app/#terms)). The PS02 combination row is our synthesis of B, D and C's QR tag.

| PS | Candidate | Judge | Sponsor | Feasibility | Originality | Evidence | Build fit | Total /60 |
|---|---|---|---|---|---|---|---|---|
| PS02 | **CompostIQ: Compost Doctor + compliance pack + QR source tag** (synthesis) | 9 | 9 | 7 | 7 | 9 | 8 | **49** |
| PS02 | B. Compost Doctor (verified closed-loop moisture correction, worker-language instructions) | 9 | 9 | 8 | 6 | 8 | 8 | 48 |
| PS02 | D. BMC compliance pack (auto-generated, tamper-evident processing report) | 7 | 8 | 9 | 7 | 9 | 8 | 48 |
| PS04 | **Kampan-Lite hybrid** (sliding-mass tuning about 15–30 Hz with passive-array fallback, Watt-Budget firmware, Kavach-Tag tamper log as the defined load) | 9 | 8 | 6 | 9 | 7 | 8 | **47** |
| PS02 | C. Per-flat segregation scorecard (QR/RFID bucket, weight per flat) | 8 | 8 | 7 | 7 | 7 | 8 | 45 |
| PS04 | A. Watt-Budget tracker (adaptive reporting from supercap voltage) | 9 | 8 | 8 | 6 | 6 | 8 | 45 |
| PS04 | C. Kavach-Tag harvested-only tamper logger | 7 | 7 | 7 | 8 | 7 | 7 | 43 |
| PS04 | K. Kampan-Power as of 15 Dec (12–35 Hz self-tuning) | 8 | 7 | 5 | 9 | 5 | 6 | 40 |
| PS02 | A. CompostIQ + Thud-Check as of 15 Dec | 6 | 6 | 6 | 8 | 5 | 7 | 38 |
| PS04 | D. Passive three-beam frequency array | 8 | 7 | 8 | 5 | 5 | 5 | 38 |
| PS04 | B. Dual-source (vibration + solar) trailer tag | 6 | 6 | 7 | 5 | 6 | 7 | 37 |
| PS02 | E. Contamination camera (YOLO on intake) | 6 | 6 | 6 | 3 | 5 | 7 | 33 |

**Thud-Check is original but off-brief.** PS02 mandates a full stack. On the hardware side: an ESP32, a waterproof DS18B20, a calibrated capacitive moisture sensor, and an HX711 load cell that weighs both incoming waste and finished compost against batch IDs, with timestamps. Separate wet and dry bins, a motorised stirrer and a limited water spray, both behind safety interlocks, and a removable tray. On the software side:

- moisture recommendations that are **re-checked after mixing**;
- an Active → Curing → Ready lifecycle with inspection and operator approval;
- AI estimates explicitly labelled as estimates;
- device-health detection;
- inventory, listings, orders, delivery and RBAC for four roles;
- a path to many societies.

([Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)). Thud-Check touches only the "remove plastic, glass, metal" clause. The published precedent, NTNU's trash-bag study, needed a metal detector alongside audio ([NTNU Open](https://ntnuopen.ntnu.no/ntnu-xmlui/handle/11250/2725824)), and a hackathon hall is loud. **Compost Doctor targets the failures that actually kill society composters.** Bengaluru machines produced "ash" and charred output and were abandoned. In Gurugram, IARI tests found no machine sample meeting all FCO parameters ([Down To Earth](https://www.downtoearth.org.in/waste/absence-of-guidelines-leaves-organic-waste-management-at-the-mercy-of-entrepreneurs-65691)). These are operational failures (wrong moisture, no turning, no proof), not a shortage of sensors. The compliance pack gives the business case dated 2026 evidence:

- SWM Rules 2026 have been in force since 1 Apr, keep the 100 kg/day bulk-generator test and add "polluter pays" compensation ([ThePrint](https://theprint.in/india/centre-notifies-solid-waste-management-rules-applicable-from-april-1/2839425)).
- Of 3,177 Mumbai bulk generators, only 513 had earmarked processing space, and only 347 of 2,749 eligible properties had claimed the up-to-15% tax rebate ([FPJ, Aug 2026](https://freepressjournal.in/mumbai/mumbai-bmc-invites-agencies-to-boost-on-site-wet-waste-processing-offers-upto-15-per-cent-property-tax-rebate)).
- In November, BMC's waste department reportedly proposed a **₹235 per household** charge on buildings that do not process on site. This is a proposal, not an adopted rule ([FPJ, Nov 2026](https://www.freepressjournal.in/mumbai/mumbai-homes-that-fail-to-process-solid-waste-on-premises-may-face-rs-235-charge)).

Maturity cannot be honestly predicted from temperature and moisture alone. The Doctor should therefore show a thermal-curve phase and a range ("21–35 days, low confidence"), followed by an inspection step, which is exactly the honesty PS02 asks for.

**Kampan-Power ran into the physics.** PS04 demands a nominal 3.3 V to a defined load drawing under 20 mA, plus several documented items:

- protected storage;
- logged harvester, storage and load voltages and currents;
- one repeated test;
- ride-through when vibration stops;
- tests across different frequencies;
- a BOM with trade-offs;
- an energy budget;
- the declared load current profile and duty cycle;
- a path to truck validation.

It accepts an "approved laboratory vibration rig" instead of a truck, and it allows "the highest verified load" with the gap explained ([Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)). A continuous 20 mA at 3.3 V is **66 mW**. Small inertial harvesters on vehicles deliver tens of µW to about 1 mW. Chalmers measured an engine-mounted piezo at 0.248 mW in the lab but **0.038 mW in the field**, and 52 µW from a tunable harvester at 70 km/h ([Chalmers thesis](https://research.chalmers.se/publication/543956/file/543956_Fulltext.pdf)). The gap is roughly 60–1000×, so the load must be duty-cycled and buffered. The ride-through arithmetic still makes good theatre. A 1 F supercap discharging from 5.0 V to 3.5 V holds about 6.4 J. That lasts about 97 s at 66 mW and about 2.7 h at a 1% duty cycle.

Tuning across 12–35 Hz is also unrealistic for one mechanism. The band is a 2.9× frequency range, which needs an 8.5× change in stiffness or mass, while magnetic tuning moved a beam only about 20% (22 to 32 Hz) ([Challa et al.](https://researchwith.stevens.edu/en/publications/a-vibration-energy-harvesting-device-with-bidirectional-resonance/)). A lead-screw sliding mass covering about 15–30 Hz is buildable. It fits truck deck content, mostly 3–25 Hz, and transport test profiles of about 0.5 Grms ([Lansmont/ASTM D4169](https://www.lansmont.com/wp-content/uploads/2016/06/ASTM-D4169-Truck-Profile-Update-Rationale-Rev.-3-9-22-16.pdf)). The rig is the single point of failure: Indian electrodynamic shakers cost ₹70k to ₹4.5 lakh ([IndiaMART](https://m.indiamart.com/impcat/electrodynamic-shaker.html)), so a subwoofer shaker or an organiser rig must be confirmed. The user story is strongest as a **"no wire to cut"** tamper log. Roado reports Indian drivers unplugging trackers and swapping SIMs, and a ₹16 lakh pilferage case followed disabled GPS ([Roado](https://www.roado.tech/blog/why-small-trucking-companies-are-abandoning-gps-devices/); [Devdiscourse](https://www.devdiscourse.com/article/law-order/3484911-truck-drivers-allegedly-nabbed-in-a-rs-16-lakh-export-pilferage)). The tag should be pitched as a companion supply for a tracker, not a power source for a 4G unit.

**Recommend PS02, with one human-written deck submitted early.** It scores higher. It is software-heavy, which suits two ML/software members and three agents. Its hardware is simple and off the shelf. And it does not depend on an unnamed "approved rig". Write the PS04 hybrid deck only if the organisers confirm in writing that a team may hold two PS entries. Submit early in both cases, because slots are first come, first served. One caution from the season plan still holds: Quasar's weekend also hosts KAIROS in Chennai. Quasar costs nothing to enter, so submit the deck, and decide on travel after the 2 Jan results.

## Building the picks: three agents, a Pi and an honest mesh

**Thedal v2 runs on four nodes, and the mesh earns its place in the online round.** Each agent works against a message schema frozen on day one (burst ID, timestamp, measured frequency, SNR, decoded payload) and against mocks: synthetic Doppler streams and recorded RTL-SDR IQ files. That way nobody waits for parts.

| Node | Agent / owner | Builds | Mock until hardware arrives |
|---|---|---|---|
| Laptop 1 (hardware builder), USB to the beacon | Agent 1 "Sky" | TLE pass simulator and Doppler curve; ESP32 + SX1262 firmware that retunes per burst; GNSS and no-GNSS modes; capsize trigger (IMU tilt above about 120° for more than 10 s, or water contact); ack LED and buzzer; per-state current logging for the 10-point power item | Simulated burst schedule |
| Raspberry Pi with RTL-SDR (tailnet node) | Agent 2 writes, deploys over SSH | Payload replica: burst detection, frequency estimation, decode | Recorded IQ files |
| Laptop 2 | Agent 2 "Ground" | Least-squares/EKF over position, velocity and frequency bias; A/B ambiguity; Monte-Carlo CEP50/95 over many emulated passes | Synthetic measurement stream |
| Laptop 3 | Agent 3 "MRCC" | Leeway drift on INCOIS or fallback currents and wind; search area updated from each new fix; benchmark against one SARAT V2 run; rescue dashboard with alert queue, GeoJSON/KML export and ack trigger; BOM and power-budget report | Synthetic fixes |

The Pi stays headless and reachable over Tailscale, which helps development. Round 2 is online, so `tailscale funnel` gives judges a live dashboard URL that shows a real payload node feeding a real ground solver. That is genuine demo value. At the 20 Feb final everything sits on one table and a single laptop could run it. There, the satellite → ground station → rescue-centre topology is a story about the architecture, not a technical need. Keep a local-only mode in case venue Wi-Fi forces DERP relays.

**CompostIQ: Compost Doctor splits into firmware, platform and intelligence; the mesh is a convenience.**

| Agent / laptop | Builds | Simulator |
|---|---|---|
| Agent 1, hardware builder's laptop | ESP32 firmware: DS18B20; moisture with calibrated thresholds; HX711 tare per batch; stirrer with lid reed-switch interlock, stall/time limit and E-stop; pump with an ml/day cap and dry-run cutoff; MQTT publishing | MQTT simulator that replays curves from a real home compost bin, started this week |
| Agent 2, laptop 2 (runs the broker and backend) | Batch lifecycle and approvals; inventory, listings, orders and delivery; RBAC for four roles; stale or disconnected device detection; the BMC compliance-pack report | Same MQTT replay |
| Agent 3, laptop 3 | Compost Doctor: water or browns dose, Hindi/Marathi instructions, recheck-after-stir verification; maturity phase with a confidence band; anomaly detection; predicted vs measured output; dashboard | Same MQTT replay |

The ESP32 talks to the broker over the hall Wi-Fi or a phone hotspot, and Tailscale links only the laptops. Judges get one `funnel` URL. Calling the mesh a feature of the product would be a gimmick, so do not. The organisers have not said whether code or hardware built before 23 Jan is allowed. Disclose it and ask.

**The Kampan-Lite hybrid (PS04, only if two entries are allowed)** follows the same three-agent pattern:

- **Agent 1:** energy model and simulator (harvester power vs frequency, BQ25570 efficiency, supercap, load profile) plus the report generator.
- **Agent 2:** firmware (FFT dominant-frequency detection, intermittent tuning with logged actuator energy, adaptive duty cycle, tamper log, INA3221 logging).
- **Agent 3:** gateway and dashboard (live V/I/E, fixed-vs-tuned overlay, ride-through countdown).
- **Hardware builder:** cantilevers and the subwoofer shaker.

Energy-harvester modules are available in India: BQ25570 at about ₹2,301 and LTC3588 at about ₹1,516, both 2–8 days from DNA Tech ([DNA BQ25570](https://www.dnatechindia.com/bq-25570-energy-harvester-module-buy-india.html)).

**The Margin-Lens v2 fallback has the cleanest split.** Agent 1 builds the Phase 1 source and conformance pack, which doubles as the training-data generator. Agent 2 builds the estimators and bias map against simulated files. Agent 3 builds the Pluto ring buffer, drop counter, data-aided truth trace and live plot. One mesh warning applies: raw IQ at 2.4 MSa/s with 16-bit I and Q is about 9.6 MB/s (about 77 Mbit/s), too much for a DERP relay on venue Wi-Fi. Run the estimator on the Pluto laptop and send only per-block results across the mesh.

## Nineteen corrections to what we believed

| # | Old belief | Corrected fact | Source |
|---|---|---|---|
| 1 | Pragyan online demo runs 18–24 Jan | Window is 18 Jan 00:00 to **24 Jan 00:00 IST**; the last usable day is **23 Jan** | [Unstop v2 API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1) |
| 2 | Quasar runs "around 22–24 Jan" | **23 Jan 08:00 IST to 24 Jan**, Sion (E); clashes with Pragyan's last demo day | [Unstop v2 API](https://unstop.com/api/v2/public/competition/1772406?round_lang=1); [Quasar site](https://quasar-vppcoe.vercel.app/#about) |
| 3 | Quasar online PPT round 20–30 Dec | **21–30 Dec IST** (Unstop displays UTC) | [Unstop v2 API](https://unstop.com/api/v2/public/competition/1772406?round_lang=1) |
| 4 | Pragyan: two picks (Margin-Lens and Thedal) | **One PS per team, one team per person**; same-institution rule conflicts with Unstop | [Rule book](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §1.4, §1.6, §2.1 |
| 5 | AIS-140 as evidence for Thedal | AIS-140 is a **road-vehicle** tracking standard; drop it from Thedal (it stays valid for truck trackers in PS04). The marine gap is boats under 20 m without AIS transponders | [ARAI AIS-140](https://hmr.araiindia.com/Control/AIS/14201910518PMAIS-140.pdf); [Tribune](https://www.tribuneindia.com/news/nation/2l-fishing-boats-without-tracking-device-455135) |
| 6 | Cyclone Murasu: "searches start from a last-known point hours old"; families said the search was late | Nine Kasimedu crew left Nizampatnam for Ramayapatnam without informing authorities; the engine failed, water came in, the last contact was a phone call, and the boat **capsized before help arrived** off Kothapatnam; seven dead and two missing on 6 Nov. It argues for an auto-trigger and person-in-water drift, not for a GNSS gap | [Siasat/PTI](https://www.siasat.com/cyclone-murasu-7-of-9-missing-tn-fishermen-dead-says-cm-naidu-3570704/); [DT Next](https://www.dtnext.in/news/tamilnadu/they-feared-for-their-lives-kin-in-chennai-recall-final-call-with-fishers-killed-by-cyclone-murasu) |
| 7 | DAT "gives no drift forecast", so Thedal's drift box is new | **INCOIS SARAT** (2016; V2 Feb 2025) already produces leeway search areas for the Coast Guard, and DAT-SG already sends acknowledgements. Thedal's new part is updating the search area from repeated fixes | [Science Reporter](https://sciencereporter.niscpr.res.in/home/article/1427); [ISRO](https://www.isro.gov.in/ISRO_EN/Second_Generation_DistressAlertTransmitter.html) |
| 8 | Thedal demo: swing the "satellite" rig past the beacon | About 3 Hz of shift vs about 430 Hz of oscillator error; must use **TLE-driven Doppler emulation** | Arithmetic (v/c × f) |
| 9 | Margin-Lens wins on calibrated error bars | `uncertainty_db` is **not scored automatically**; the score is weighted RMS error and bias, with low-Eb/N0 blocks counted double | [Defence PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf) |
| 10 | ADALM-Pluto about ₹20k | **₹32,568** in stock (DNA), or ₹21,725 at DigiKey with a 10-week standard lead time | [DNA](https://www.dnatechindia.com/analog-devices-adalm-pluto-buy-in-india.html); [DigiKey](https://www.digikey.in/en/products/detail/analog-devices-inc/ADALM-PLUTO/6624230) |
| 11 | PS04 demo keeps a logger alive at 3.3 V under 20 mA | 20 mA continuous is 66 mW vs **tens of µW to about 1 mW** harvested on the road; duty-cycle and declare it. 12–35 Hz is too wide for one tuning mechanism | [Chalmers thesis](https://research.chalmers.se/publication/543956/file/543956_Fulltext.pdf); [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf) |
| 12 | Only PS02 and PS04 are open at Quasar | **PS05 Design & Branding is also open (31/100)**, though it does not suit this team | [Quasar tracks](https://quasar-vppcoe.vercel.app/#tracks) |
| 13 | Quasar pitch video: unclear | Site template says **"must include"**; Unstop-linked template says "can"; round text says "Optional". Include one | [site template](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx); [Google Slides](https://docs.google.com/presentation/d/1X3Z5uzfAHhiQfyw-xAf06AQpkuWxlw48rU8ZQblrRJ4/edit) |
| 14 | No AI ban found on Quasar's official pages | The template **strictly prohibits AI-generated PPT content**; Slide 0 plus exactly 5 slides | [site template](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx) |
| 15 | Quasar deadlines came from a competing team's repo | Confirmed: register by **21 Dec**, PPT by **25 Dec**, both 23:59 IST; re-submission allowed until final | [Unstop v2 API](https://unstop.com/api/v2/public/competition/1772406?round_lang=1) |
| 16 | Thud-Check cites the SWM Rules 2016 bulk-generator threshold | **SWM Rules 2026** in force since 1 Apr 2026 (same thresholds, four-stream segregation, polluter pays); 2026 BMC enforcement data | [ThePrint](https://theprint.in/india/centre-notifies-solid-waste-management-rules-applicable-from-april-1/2839425); [FPJ](https://www.freepressjournal.in/mumbai/mumbai-bmc-makes-4-way-waste-segregation-mandatory-for-bulk-waste-generators-amid-growing-garbage-crisis) |
| 17 | Pragyan PS-02 has no pick; an FDM printer could stand in | Needs a self-built powder-bed rig, salt only, **₹15,000 cap**; an FDM printer is a parts donor only | [Industrial PS](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf) |
| 18 | Pragyan final 20 Feb | Confirmed 20 Feb (Pragyan Day 2), Unstop window 19–21 Feb, all members in person | [Unstop v2 API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1) |
| 19 | Thedal parts about ₹3–6k | About ₹6–9k including RTL-SDR, IMU, cell and fuel gauge (estimate, prices unverified) | Researcher's BOM estimate |

## Dated actions from 15 December

| Date (IST) | Action |
|---|---|
| **15 Dec** | Ask the college ECE lab whether a Pluto can be borrowed: this decides the PS-03 vs PS-01 fallback. Start a real compost bin at home or in the hostel with a DS18B20 and a moisture probe, logging every 10 minutes; its curves feed the PS02 simulator and the deck. Order Thedal parts: ESP32, SX1262/SX1276 module, GNSS module (NavIC-capable if available), RTL-SDR v4, IMU, float switch, Li-ion cell, fuel gauge and INA219, plus spares. |
| **16 Dec** | Email or call the Quasar contacts (PS02 Dheeraj Sarfare, PS04 Swayam Bibvekar; numbers on the track pages): (1) may one team submit to both PS02 and PS04? (2) is the pitch video mandatory? (3) do charts plotted by the team's own code from its own measurements count as "automatically generated PPT content"? (4) may hardware and code be prepared before 23 Jan? (5) for PS04, what "approved rig" will be at the venue (frequency range, g-level)? Call the Pragyan coordinators (Akshay K, Aditi S, Sai Kalyan P): (1) confirm a same-college team is fine; (2) can the Round 2 slot be on 18–21 Jan, given Quasar starts on 23 Jan? (3) can a team change PS after Round 1? (4) what is the PS-01 finale "live twist"? (5) where are the Challenge A thresholds? |
| **17 Dec** | Read the Indian licence-exempt band notification for 865–867 MHz (and 433 MHz) before any beacon transmits. Order PS02 parts: load cell + HX711, waterproof DS18B20, capacitive moisture sensor, 12 V peristaltic pump, geared motor, reed switch, E-stop. |
| **18–20 Dec** | Humans draft the Quasar PS02 deck in the official template: Slide 0 plus 5 slides, every reference read by a person. **20 Dec gate:** confirm Thedal v2 or switch to Margin-Lens v2 (only if a lab Pluto is confirmed or the band check failed). If switching and no lab unit exists, order the Pluto the same day. |
| **21 Dec, by 23:59** | Register the team on Unstop for Quasar. Be ready to present from 21 Dec, because early submitters may be called early. |
| **22 Dec** | Submit the Quasar PS02 deck early (`teamname_PS02_CompostIQ`) with a human-recorded 1–2 minute pitch-video link. Submit a PS04 deck only with written organiser permission. |
| **25 Dec, 23:59** | Final Quasar PPT deadline; no changes after the final submission. |
| **21–30 Dec** | Quasar five-minute online presentation when invited by email. |
| **26–30 Dec** | Thedal: beacon bring-up, RTL-SDR burst capture on the Pi, EKF converging on simulated passes. Humans write the Pragyan PPT covering the six required items, including estimated cost, the SARAT/DAT-SG positioning, power budget method and disclosure of any reused code. |
| **31 Dec, 23:59** | Pragyan registration and PPT (one PS). Upload early: re-submission is allowed before the deadline. |
| **2 Jan** | Quasar results; decide on travel to Quasar vs KAIROS. |
| **3–17 Jan** | Thedal hardware-in-the-loop Doppler fix, drift assimilation, dashboard, current measurements; record the backup video. |
| **18–21 Jan** | Present the Pragyan Round 2 "50%" demo through a `tailscale funnel` URL, no later than 21 Jan because of the trip to Mumbai. **23 Jan is the hard cut-off.** |
| **23–24 Jan** | Quasar 36-hour final, if shortlisted and chosen. |
| **20 Feb** | Pragyan final at NIT Trichy, all members in person. |

## What we could not open or verify

**Reddit and X were unreachable in every strand.** Searches with `site:reddit.com` returned no pages for any of the five topics, and X could not be searched, so no first-person complaints from fishermen, fleet owners, society managers, LPBF operators or SDR users back any score. Several sources were blocked:

- YourStory (Constelli and VyomIC profiles) returned HTTP 403.
- Metal AM's build-failure overview returned 403, so its "70% of failures" figure stays unverified and must not be quoted.
- The University of Twente recoater-streak study returned 403.
- ORNL's DOI server was down, so the Peregrine dataset licences are unknown.
- Robu.in returned 403.
- analog.com returned 503.
- pragyan.org rendered only a loading shell.
- Instagram and the WhatsApp groups need logins.

Several documents were seen only through search snippets: the SWM Rules 2026 gazette, the BMC byelaws, the NSIL DAT-SG sheet, the Cospas-Sarsat G.007 document, the Scribd copy of the Indian truck-cab vibration study, and the paywalled SAE truck-PSD papers.

**These prices and lead times are unverified:**

- RTL-SDR v4 in India;
- the 30 dB SMA attenuator;
- whether DigiKey's Pluto price includes GST;
- MLX90640, INA219, linear rails and KSD301 thermostats;
- pumps, geared motors and 5.5 V supercaps.

The Thedal ₹6–9k and Kampan ₹5–8k BOMs are estimates. There is no PS02 or PS04 rubric, the PS04 sponsor is unnamed, and Pragyan publishes no Round 1 or Round 2 weights. Whether the ₹235 BMC charge was adopted after 15 Nov is unknown, and so is whether INCOIS current and wind fields can be downloaded programmatically. The Chalmers power figures are for cars and components, not Indian heavy trucks. Cross-PS score comparisons mix different researchers' scales, and the crowding judgements are inferences, not registration counts.

## Conclusion

The re-check changed the question. On the morning of 15 Dec it was "which idea is cleverest?"; now it is "which idea answers the scoresheet that actually exists?". Three of our four picks led with a feature the official text does not reward: error bars that are not auto-scored, a drift box that INCOIS already runs, and an acoustic intake that no essential requires. The fourth promised power that physics will not deliver. The fixes all point the same way. Lead with what is scored (bias at low Eb/N0, the rescue interface and power budget, verified moisture correction, a declared duty cycle), and keep each idea's originality as the second slide, not the first.

The tighter constraint now is calendar and people, not ideas. With one PS per team at Pragyan, a human-only deck at Quasar and a one-day overlap on 23 Jan, the cheapest win is organisational: get the five organiser answers this week, borrow a Pluto or rule it out by 20 Dec, and have humans write both decks early. If a fourth member joins, the rule book lets the group split into two teams of two and enter both Thedal v2 and Margin-Lens v2. That is the only route to entering both Pragyan picks.
