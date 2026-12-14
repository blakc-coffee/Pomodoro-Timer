# Mumbai hackathons Jan–Feb 2027: official problem statements and candidate problem statements

Researched 14 Dec 2026. **Method caveat:** direct fetches of unstop.com, ecesa-agritech2027.vercel.app, quasar-vppcoe.vercel.app, impact-hack.com, hackathonhub.eu and netzerocompare.com all failed. The sandbox could not resolve those hosts, so they need allowing in the session's network settings. Official-page facts below come from (a) search-engine summaries of those pages, (b) public GitHub repos of teams entering the events, which quote organiser material, and (c) the sponsor prospectus text, which a GitHub repo mirrored. Every such item is marked with how it was obtained. Candidate problem statements (PS) are my proposals and sit under "Inferences". Tags: **[BANK #n]** = from `topic-bank-2027.md`, **[EVAL]** = from the iteration-1 agritech eval output, **[NEW]** = new here.

Team assumed throughout: 3 people (strong ML/software, one hardware builder, ESP32/RPi-class kit).

---

## Event 1: Agri-Tech Hackathon 2027 ("24 Hours to Hack the Harvest"), KJSCE Vidyavihar, 28–29 Jan 2027

### Takeaway
The 2027 edition has **five themes, not a fixed PS list yet**. Official problem statements are released late: **hardware PS on 13 Jan 2027 and software PS on 26 Jan 2027**. Round 1 (abstract + video by 27 Dec) is therefore pitched against a theme, not a statement. Sugarcane is not named anywhere in the 2027 material I could reach. The sugarcane framing is an inference from the KIAAR partnership in the last edition, so pitch a sugarcane idea under a named theme and keep it adaptable to the 13 Jan hardware PS drop.

### Cited Findings
**Official structure (2027), via search summary of the official site and Unstop:**
- National-level, 24-hour offline sprint at K. J. Somaiya School of Engineering, organised by e-CESA (Electronics dept. student association). Round 1 = abstract under one of **five themes: Next-Gen Agri-Tech, Agri-Market Access, Farmer Empowerment, Green Growth, Open Innovation** — [official site via search](https://ecesa-agritech2027.vercel.app/); [Unstop](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152)
- "Official problem statements drop before the sprint, or bring your own under Open Innovation." **Hardware PS go live 13 Jan 2027, software PS 26 Jan 2027.** "Only paid teams can claim a problem statement" — [official site via search](https://ecesa-agritech2027.vercel.app/). **This conflicts with our listing's "free"**: it may mean a fee is charged after shortlisting. Verify.
- Dates conflict across sources: the sprint is 28–29 Jan, but one listing shows "Round 2: 7 Jan 00:00 – 29 Jan 23:59" — [search summary of Unstop/aggregators](https://www.hackathonradar.com/database/hackathon/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-2026)
- Hackathon Radar lists the prize as **$4,200** (≈₹3.5L) with a window of Nov 2, 2026 – Jan 29, 2027. That supports ₹3.5L over the ₹2L Unstop figure, but neither is confirmed on the official page — [Hackathon-Radar GitHub list](https://github.com/Hackathon-Radar/hackathons); [Hackathon Radar](https://www.hackathonradar.com/database/hackathon/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-2026)
- **No sugarcane-specific 2027 problem statements were found in any source** — search across official site, Unstop, aggregators (above).

**Judging criteria:** none published for 2027 or found for past editions — [search summary of KJSCE media coverage](https://kjsce.somaiya.edu/en/view-media-coverage/1684). The March 2025 edition used **three jury rounds** — [KJSCE](https://kjsce.somaiya.edu/en/view-media-coverage/1542) (via earlier eval).

**Past editions (sponsors and winners):**
- 2025–26 edition (final 5–6 Feb 2026): run by e-CESA with **K J Somaiya Institute of Applied Agricultural Research (KIAAR), Karnataka**. Phase 1 was at KIAAR, where teams met 300+ farmers and scientists, producing **26 problem statements** (soil conservation, irrigation efficiency, crop disease, nutrient optimisation, yield forecasting, sustainable cultivation). Phase 2 was 24h in Mumbai — [Agro Spectrum](https://agrospectrumindia.com/2026/02/17/somaiya-vidyavihar-universitys-agritech-hackathon-shows-how-technology-can-learn-directly-from-farmer.html); [Hans India](https://www.thehansindia.com/hans/education-careers/agritech-hackathon-202526-bridges-gap-between-farmers-and-engineers-1050017); [The Machine Maker](https://themachinemaker.com/news/somaiya-vidyavihar-university-hosts-agritech-hackathon-linking-farmers-and-engineers/)
- 2025–26 winners: **1st Snack Overflow (DJ Sanghvi)**; "Best Hardware Implementation" Team Black 2.0; two more teams recognised for "application-oriented hardware solutions". Project content not found — [Digital Terminal](https://digitalterminal.in/edutech/somaiya-vidyavihar-university-showcases-farmer-centric-innovation-at-agritech-hackathon)
- March 2025 edition themes: precision agriculture, supply-chain optimisation, farmers' empowerment, biofuel innovation, open innovation — [KJSCE](https://kjsce.somaiya.edu/en/view-media-coverage/1542)
- KIAAR sits beside Godavari Biorefineries' sugar and ethanol complex at Sameerwadi — [Godavari](https://godavaribiorefineries.com/page/70) (via earlier eval)

**Sugarcane pain evidence (gathered this session):**
- FRP arrears, Maharashtra 2025–26: ₹119 cr unpaid out of ~₹40,327 cr at season start — [ChiniMandi](https://www.chinimandi.com/maharashtra-mills-owe-sugarcane-farmers-rs-119-crore-in-frp-arrears-as-new-crushing-season-begins/). Mid-season pending dues of ₹4,252 cr – ₹4,601 cr — [ChiniMandi](https://www.chinimandi.com/sugar-season-2025-26-farmers-in-maharashtra-await-rs-4601-crore-dues/); [ChiniMandi](https://www.chinimandi.com/?p=360962). After the season, 39 mills owed ₹256 cr — [ChiniMandi](https://www.chinimandi.com/maharashtra-39-sugar-mills-yet-to-clear-rs-256-crore-frp-dues/). Notices went to 81 mills — [ChiniMandi](https://www.chinimandi.com/notices-issued-against-81-sugar-mills-over-pending-frp-dues-recovery-action-initiated-against-seven-maharashtra-cooperation-minister/)
- The Sugar Commissioner warned that mills must pay **15% interest on delayed FRP** for 2025–26 — [ChiniMandi](https://www.chinimandi.com/?p=362658). In Sept 2026 the state approved ~₹750 cr in soft loans to cooperative mills to clear dues and claimed ~99.5% FRP paid — [News On AIR](https://newsonair.gov.in/maharashtra-govt-decides-to-provide-soft-loans-to-sugar-mills-to-clear-pending-dues-of-farmers-for-2025-26-crushing-season/)
- Cane cutters: Maharashtra has ~12–12.5 lakh cane-harvesting labourers, mostly migrants from Beed, Hingoli and Nanded. Mechanised harvesting is >30% and rising. Labour shortages delay harvest and transport — [ChiniMandi](https://www.chinimandi.com/?p=382682); [ChiniMandi](https://www.chinimandi.com/addressing-decline-in-strength-of-sugarcane-harvesting-labourers-in-maharashtra/). Cutters face debt bondage through advances — [Eco-Business](https://www.eco-business.com/news/indias-sugarcane-workers-suffer-debt-bondage-as-climate-change-bites/)
- Water: sugarcane covers ~4% of Maharashtra's cultivated land but uses **60–70% of irrigation water**. Only ~4 of 14.1 lakh ha were under drip in 2023–24. This comes from a vendor-linked (Netafim) source — [Netafim India](https://www.netafimindia.com/blog/cost-per-acre-for-sugarcane-drip-irrigation-in-maharashtra/). A drip mandate was announced in 2017 — [Inshorts](https://inshorts.com/en/news/drip-irrigation-mandatory-for-sugarcane-crop-in-maharashtra-1500460445958). Its current enforcement status is unclear.
- Prior art warning: **ADT Baramati + Microsoft "Farm of the Future"** already does AI sugarcane advisory with sensors and satellites. It claims 20–40% yield gains and water and fertiliser cuts, but the figures are self-reported and inconsistent. Agronomists edited 10–20% of AI recommendations — [Microsoft Source](https://news.microsoft.com/source/asia/features/chasing-peak-sugar-indias-sugar-cane-farmers-use-ai-to-predict-weather-fight-pests-and-optimize-harvests/); [ChiniMandi](https://www.chinimandi.com/maharashtra-baramati-ai-project-doubles-sugarcane-yields-while-cutting-water-and-fertiliser-use/)
- **Red rot:** the Co 0238 breakdown was a **Uttar Pradesh** outbreak (pathotype CF13, >80% monoculture). Maharashtra and Karnataka are historically described as largely red-rot-free, although pathology surveillance there is thin — [Springer](https://link.springer.com/doi/10.1007/s12355-021-01070-7); [IISR AICRP report](https://iisr.icar.gov.in/iisr/aicrp/download/PIReport-PP-2020-21.pdf); [Down To Earth](https://www.downtoearth.org.in/agriculture/stem-the-rot)
- Weighing tampering (from earlier eval, not re-verified this session): Maharashtra set up an inquiry panel on sugar-mill weighing complaints — [ChiniMandi](https://www.chinimandi.com/?p=364825); flying squads ordered — [ChiniMandi](https://www.chinimandi.com/?p=385645); remote-controlled rigged scale in Washim — [Devdiscourse](https://www.devdiscourse.com/article/headlines/1890819-maha-gang-which-cheated-farmers-by-manipulating-weighing-scale-busted)
- Wildlife crop damage (from earlier eval): ₹10,000–40,000 cr/yr in Maharashtra; only 1–2% of claimants get near-full compensation — [Mongabay](https://india.mongabay.com/2026/03/fear-may-deter-wild-animals-from-damaging-crops-study-suggests/); [Down To Earth](https://www.downtoearth.org.in/wildlife-biodiversity/conflict-in-the-backyard)

### Inferences
**Project-shaping consequences:**
- Write the Round 1 abstract to a **theme** (Farmer Empowerment or Next-Gen Agri-Tech fit best) and design the build so it can be re-skinned onto a 13 Jan hardware PS. Expect last edition's KIAAR field-derived problems (irrigation, nutrient, yield, disease) to recur.
- Red rot classifiers are a poor bet for a Karnataka/Maharashtra institute (evidence above) and also sit on the "crop-disease classifier" overdone list.
- Mandi Net-Realisation **[BANK #7]** fits "Agri-Market Access" but not sugarcane, which is sold to mills at FRP rather than in mandis. Keep it only as an Agri-Market fallback.
- Generic satellite/AI irrigation advisory will be compared to Baramati/Microsoft. Differentiate on cost, evidence or fairness.

**Candidate PS (6):**

**A1. Kata-Sentinel: cane weighbridge that proves it wasn't rigged [EVAL #1]**
- **Pitch:** a load-cell scale that self-checks against a sealed reference weight, HMAC-signs every reading and prints a QR slip the farmer can verify.
- **Pain:** inquiry panel, flying squads and the Washim remote-rig case (above). It hurts cane growers paid per tonne.
- **Build (24h):** HX711 + 4 load cells on a plywood platform, servo-dropped 1 kg reference, ESP32 signing, web QR verifier and per-scale trust ledger.
- **Data:** none. Parts ~₹1–1.5k.
- **Fit:** Farmer Empowerment; hardware award.
- **Demo:** a judge weighs a bag, you press the hidden "trader remote", the self-check fails and the slip reads TAMPER SUSPECTED.
- **Risks:** load-cell drift (average readings, ±0.5% band). A real weighbridge is 40–60 t, so pitch the scale model plus the method, not a replacement.

**A2. Ganna-Queue + FRP clock: transparent cutting queue and payment-delay interest calculator [EVAL #7, sharpened]**
- **Pitch:** plots registered with planting date and variety get a maturity score, and the mill's cutting order becomes a public queue. After delivery a **14-day FRP clock** runs. When it overruns, the app computes the **15% interest owed** and drafts the Sugar Commissioner complaint.
- **Pain:** ₹119 cr → ₹4,601 cr → ₹256 cr arrears snapshots; 15% interest rule; 81 notices (above). It hurts small growers and cooperative members.
- **Build:** maturity model (variety × age × season rules, plus optional Sentinel-2 NDVI time series per plot via Copernicus Data Space/Google Earth Engine), queue optimiser (OR-Tools), SMS/IVR mock, interest calculator. Optional hardware: Brix refractometer input.
- **Data:** Sentinel-2 L2A; Sugar Commissionerate FRP reports (pre-download); IMD/Open-Meteo for rain delays.
- **Fit:** Farmer Empowerment / Agri-Market Access.
- **Demo:** someone jumps the queue with a blank reason field and it is flagged; a delayed payment shows "₹X interest owed, complaint ready".
- **Risks:** mills may resist a public queue, so frame it as a cooperative-mill feature. Verify the exact FRP 14-day rule and interest basis before pitching.

**A3. Raat-Pahara: wild boar deterrent that also builds the compensation claim [EVAL #2]**
- **Pitch:** a PIR sensor plus ESP32-CAM with an on-device boar/nilgai/human/cattle classifier. It fires randomised light and sound patterns so animals don't habituate, and logs geotagged clips into a forest-dept claim pack.
- **Pain:** ₹10k–40k cr losses; 1–2% fair compensation (above). Boar damage to cane is plausible but **not specifically evidenced** (gap).
- **Build:** ESP32-CAM, PIR, strobe and buzzer; YOLO-nano or Edge Impulse on a laptop; Marathi PDF claim.
- **Data:** iNaturalist/Open Images boar images.
- **Fit:** Farmer Empowerment / Green Growth; hardware.
- **Demo:** a toy boar triggers the strobe, then "Raid #3 logged, claim updated".
- **Risks:** low-light misclassification, so fuse PIR with the classifier.

**A4. Koyta Khata: advance-and-tonnage ledger for migrant cane-cutter pairs [NEW]**
- **Pitch:** a voice-first, offline ledger for each cutter pair (koyta) that records the advance taken, tonnes cut per day (read from the mill slip by OCR) and the rate. It shows live "advance remaining" so the contractor (mukadam) can't inflate the debt, and it exports a dispute pack.
- **Pain:** 12–12.5 lakh migrant cutters; debt bondage via advances (Eco-Business, ChiniMandi above).
- **Build:** Android/PWA, Marathi voice entry through **Bhashini** ASR/TTS (register now, because keys need manual review), slip OCR, append-only hash-chained ledger, mukadam/mill reconciliation view. No hardware, or optionally an ESP32 RFID tag per cart.
- **Fit:** Farmer Empowerment (labour side). Distinctive, because almost nobody builds for cutters.
- **Demo:** the mukadam's claimed balance vs the cutter's ledger shows a ₹ discrepancy highlighted with the slip evidence.
- **Risks:** judges may see labour as off-theme for "agri-tech", so tie it to harvest delays from labour shortage. Bhashini lead time applies, so keep a fallback (IndicWhisper/AI4Bharat open models).

**A5. Ratoon Gap-Map: decide gap-fill vs replant from a phone walk plus satellite [NEW]**
- **Pitch:** after harvest, ratoon stands have gaps. A phone video walk along rows, run through a clump detector, plus a Sentinel-2 NDVI comparison against the plant-crop season, estimates gap % per plot section. A rule engine then says "gap-fill with settlings in rows 12–30" or "replant: ratoon uneconomic", with a ₹ estimate.
- **Pain:** ratoon productivity decline is a known agronomic issue, but **I found no sourced figure this session** (gap). Ask KIAAR mentors; verify with ICAR-SBI/IISR literature.
- **Build:** YOLO clump counter on row video (annotate ~200 frames from YouTube field videos); GEE/Copernicus NDVI pull; economics rules.
- **Data:** Sentinel-2 L2A (10 m is coarse for gaps, so treat it as a section-level prior only).
- **Fit:** Next-Gen Agri-Tech; likely software PS.
- **Demo:** a video walk produces a gap heat-strip and the decision.
- **Risks:** weakest evidence of the six; no real ratoon footage at the venue.

**A6. Pani-Paavti: per-tonne water receipt for drip-irrigated cane [NEW, water]**
- **Pitch:** a ₹2k node (capacitive soil moisture at 2 depths + YF-S201 flow sensor on the drip lateral + ESP32) combined with ET0 from IMD/Open-Meteo. It tells the farmer when to run drip and **issues a "litres per tonne" water receipt** that a mill or ethanol buyer (Green Growth) can use for water-stewardship claims.
- **Pain:** cane uses 60–70% of Maharashtra irrigation water on ~4% of land; drip covers about 4 of 14.1 lakh ha (vendor source, above).
- **Fit:** Green Growth / Next-Gen; hardware.
- **Demo:** wet a pot and the valve (mini solenoid) stops; the receipt updates.
- **Risks:** overlaps with Baramati/Microsoft and commercial sensor firms. The **receipt/traceability angle** is the differentiator, so keep the advisory part thin.

**Recommended:** A1 + A2 as one "cane fairness" story (hardware + software, strongest evidence), with A4 as the novel second abstract. Reshape on 13 Jan when the hardware PS drop.

### Gaps
- The official 2027 site/Unstop page content (rules, fee, judging, exact prize) could not be fetched. The "only paid teams can claim a PS" line needs verifying.
- No published 2027 problem statements yet (due 13 Jan hardware / 26 Jan software).
- Whether KIAAR is the 2027 partner is unconfirmed. Sugarcane focus is inferred.
- No judging criteria or weights for any edition.
- Not searched this session: jaggery (gur) unit problems (fuel efficiency, bagasse moisture, adulteration with chemicals), boar damage specifically in cane, and sourced ratoon-decline figures.
- Maharashtra drip mandate's current status.

---

## Event 2: Quasar 5.0, VPPCOE & VA, Sion, 23–24 Jan 2027 (36h)

### Takeaway
The five PS are **PS01 FinTech (AI-powered debt collections for banks/NBFCs), PS02 Waste Management (a unit for housing societies), PS03 EdTech (Agentic Placement Intelligence Platform), a "Vibration" PS, and a Design PS (Unified Campus Brand Identity & Wayfinding for VPPCOE&VA)**. The prize is ₹30k per PS. **Critically, our listing's 31 Dec deadline looks wrong.** Team repos report registration closing **21 Dec** and PPT submission closing **25 Dec 2026**. Entries are capped at **100 PPTs per PS**, and **PS01 and PS03 were already full (100/100) on 11 Dec**. Realistically our team should target **PS02 Waste or the Vibration PS**, both hardware-friendly.

### Cited Findings
- Official site (via search summary) lists 05 statements, revealed 1 Nov 2026, ₹30,000 each (₹1.5L total). It names **"FINTECH: AI-Powered Debt Collections Platform for Banks and NBFCs"** and **"Unified Campus Brand Identity & Wayfinding System – Redesigning VPPCOE&VA"**, with an "All statements (PDF)" link — [quasar-vppcoe.vercel.app via search](https://quasar-vppcoe.vercel.app/)
- A team's plan lists the PS as **PS01 Fintech, PS02 Waste Management, PS03 EdTech, plus "Vibration" and "Design"** (numbering of the last two unknown). It notes the full text is in `quasar-5-problem-statements.pdf` — [compostiq HACKATHON-PLAN.md](https://raw.githubusercontent.com/Abhishek222983101/compostiq/main/docs/01-BUSINESS/HACKATHON-PLAN.md)
- The PS02 text reportedly asks for something to "install in a housing society" — [compostiq HACKATHON-PLAN.md](https://raw.githubusercontent.com/Abhishek222983101/compostiq/main/docs/01-BUSINESS/HACKATHON-PLAN.md)
- PS03 EdTech = "Agentic Placement Intelligence Platform", pages 13–18 of a 22-page PDF. Sub-areas per one repo: Evidence-Based Competency Profiling, Skill-Gap Bridging, Agentic Placement Intelligence, Governance & Trust. The PS is reportedly set by the VPPCOEVA T&P office — [pravega README](https://github.com/Siddhesh-ai-del/pravega); GitHub code search hits in `Siddhesh-ai-del/pravega/HACKATHON.md`, `amey-bauchkar/PRAMAAN`, `Omkarop0808/agentic`
- PS01 FinTech teams exist: Recover-IQ ("PS01 prototype for banks and NBFCs ... field, digital, management and borrower workflows ... policy enforcement, payment confirmation") and Rinmukti — GitHub code search: `atharvachaudhari1/Recover-IQ/AGENTS.md`, `Urjagajera/Rinmukti/README.md`
- **Judging criteria** (site Terms §04, as quoted by a team, **no weights**): Innovation; Problem understanding; Technical feasibility; Implementation; Potential impact; Presentation quality — [compostiq HACKATHON-PLAN.md](https://raw.githubusercontent.com/Abhishek222983101/compostiq/main/docs/01-BUSINESS/HACKATHON-PLAN.md). Round 1 submissions must show "relevance, impact, engineering approach, technical feasibility, and technologies involved" — [pravega round1-facts.md](https://raw.githubusercontent.com/Siddhesh-ai-del/pravega/main/docs/round1-facts.md) (a forwarded organiser message, unofficial)
- **Rules/timeline (team-reported):**
  - Teams of 2–4.
  - Registration closes **21 Dec 2026**; PPT submission 1–25 Dec (11:59 pm IST).
  - Round 1 is an online 5-min PPT presentation, 20–30 Dec, with results on 1–2 Jan. The final is 23–24 Jan, offline, 36h: present → feedback → improve → final evaluation.
  - **First 100 PPTs per PS, first come first served; PS01 & PS03 full on 11 Dec, PS02 had 14–18.**
  - Deck = slide 0 + exactly 5 slides, with a 1–2 min pitch video link on slide 5 (Unstop says optional). File name `teamname_PSnumber_projectname`.
  - **AI-generated PPT content prohibited**; references required.
  - No event-level hardware requirement stated, and whether pre-built hardware is allowed is unresolved.
  - Source: [compostiq HACKATHON-PLAN.md](https://raw.githubusercontent.com/Abhishek222983101/compostiq/main/docs/01-BUSINESS/HACKATHON-PLAN.md)
- Vybe Driven unlocks PS after squad registration (minimum 2 members) — [Vybe Driven via search](https://www.vybedriven.in/opportunities/quasar-5-international-hackathon-2027)
- Competitor already on PS02: **CompostIQ**, a smart society compost unit + platform issuing a signed "Batch Passport" per batch — [compostiq README via code search](https://github.com/Abhishek222983101/compostiq)
- No text for the Vibration PS was found anywhere — [search](https://quasar-vppcoe.vercel.app/), GitHub code search.
- Sponsors: none found. Past winners: none found (a Quasar 2.0 site repo exists: `pranav-yoo/Quasar_2.0`, no winner data).

### Inferences
- The deadline correction matters most: **register by 21 Dec, PPT by 25 Dec**, not 31 Dec. Check the PS cap status on Unstop immediately. If PS02 or Vibration fill up, we are out.
- **The Design PS** (campus brand identity and wayfinding) is aimed at the Visual Arts students and is a poor fit for an ML/hardware team.
- With PS01 and PS03 at 100/100, each has ~100 rivals for one ₹30k prize, while PS02 had ~15–20. **PS02 has by far the best odds**, and the Vibration PS is likely also less crowded (unverified).
- "No AI-generated PPT content" means the deck must be hand-written. References are required, so cite sources on the slides.
- Topic-bank fit is weak here: none of the 10 bank topics maps onto these five PS. Candidates below are mostly [NEW]; Kata-Sentinel's tamper-proof scale [EVAL #1] is reused in Q2.

**Candidate PS (6):**

**Q1. Segregation Scorecard: wing-level wet/dry segregation auditor for housing societies [NEW] → PS02**
- **Pitch:** a load cell plus camera at the society's collection point. Each wing's bin is weighed and photographed, a vision model scores contamination (plastic in wet waste), and each wing gets a weekly scorecard with a WhatsApp nudge. The committee gets a compliance log.
- **Pain:** Mumbai societies above a size threshold must process wet waste on-site under BMC bulk-generator rules. This is **from memory and unverified this session**: verify the BMC threshold (I recall 100 kg/day or 20,000 m²) and SWM Rules 2016 before citing.
- **Build:** ESP32 + HX711 + ESP32-CAM; fine-tuned YOLO/segmentation on TACO or TrashNet-style images plus self-shot photos; dashboard.
- **Demo:** drop a bag with plastic into the "wet" bin, then the score drops and Wing B gets flagged.
- **Fit:** PS02; criteria "potential impact, implementation".
- **Risks:** vision accuracy on mixed waste, so use a top-down shot on a tray. It is distinct from CompostIQ because it works upstream of the composter.

**Q2. Kabadi-Kata: tamper-evident dry-waste sale scale so societies get paid fairly for recyclables [EVAL #1 reused, NEW framing] → PS02**
- **Pitch:** a society sells segregated dry waste (paper, PET, metal) to a scrap dealer. A self-checking, signed scale plus a rate card pulled from the day's scrap rates creates a receipt, and the revenue funds the composter.
- **Pain:** underweighing by scrap buyers is plausible but **unsourced** (gap). The strength here is the closed-loop economics of segregation.
- **Build:** same hardware as A1 (shared build with the Agri-Tech entry), plus a material-tag selector.
- **Demo:** a hidden offset triggers a tamper flag.
- **Risks:** judges may see it as a scale, not waste management, so pair it with Q1 as one "Society Waste Ledger" story.

**Q3. Pit-Pulse: compost-health monitor with process control [NEW, differentiated vs CompostIQ] → PS02**
- **Pitch:** temperature probes at 3 depths, moisture, and NH₃/CH₄ (MQ-137/MQ-4) sensors. These detect anaerobic or odour-risk states and trigger an aerator fan or mixing reminder before neighbours complain. The output is a "days to mature" estimate.
- **Pain:** odour complaints and failed society composters are the common failure mode. Plausible, but **unsourced** (gap).
- **Demo:** cover a sealed jar of food waste, NH₃ rises, the fan kicks on and an alert fires.
- **Risks:** direct overlap with CompostIQ, and gas sensors are only qualitative. Rank below Q1.

**Q4. Kampan-Kavach: low-cost vibration condition monitor for society pumps and lifts [NEW] → Vibration PS (text unknown)**
- **Pitch:** an ADXL345/MPU6050 on a pump or motor housing feeds an ESP32 that computes an FFT. Features (RMS, bearing-fault bands, imbalance at 1×RPM) go to an anomaly model trained on healthy baselines and raise "bearing wearing, service in ~2 weeks" alerts.
- **Pain:** pump failure leaves a society without water. The general predictive-maintenance value is well known, but specific Mumbai evidence is not sourced (gap).
- **Data:** CWRU Bearing Dataset (public) for pre-training, plus a live baseline at the venue.
- **Demo:** a small DC motor with a taped-on eccentric mass shows the spectrum peak rising and the alert firing.
- **Risks:** the PS text may be about something else entirely (structural, wearable, haptics), so **read the PDF before committing**.

**Q5. Dhoka-Dhwani: vibration and tilt monitor for dilapidated buildings in monsoon [NEW] → Vibration PS (text unknown)**
- **Pitch:** a cheap node (accelerometer + inclinometer + crack-width sensor using a linear potentiometer) on load-bearing columns of BMC-listed dangerous buildings. It trends tilt and crack growth and escalates to residents and ward officers.
- **Pain:** Mumbai monsoon building collapses and BMC's annual dangerous-buildings list. **Not sourced this session** (gap; verify with news before submission).
- **Demo:** tilt the mounted board and the crack slider moves, producing an escalation SMS.
- **Risks:** liability ("you can't certify safety"), so pitch it as early warning, not certification.

**Q6. Collections Conduct Guard: RBI-compliant agent behaviour layer for debt collection [NEW] → PS01 (only if a slot is open)**
- **Pitch:** instead of another "AI collections platform", build the compliance layer. Call/visit time windows and contact-frequency limits are enforced, and call recordings are transcribed (Hindi/Marathi via Bhashini or open ASR) and flagged for abusive or threatening language. A borrower-side receipt confirms each payment. This mirrors the "policy enforcement, payment confirmation" requirements other PS01 teams cite.
- **Pain:** RBI's recovery-agent conduct rules. The specific provision I recall (calls only between 8 am and 7 pm) is **from memory, unverified**: cite the RBI circular before use.
- **Risks:** PS01 is reportedly full, and ~100 teams with similar platforms compete for it.

**Recommended:** Q1 (+ Q2 as a module) on PS02 now. Download the PDF to evaluate the Vibration PS for Q4.

### Gaps
- Full PS PDF text, including the Vibration PS wording and the PS numbering for Vibration/Design, not obtained (official site unfetchable; the PDF is reportedly image-only).
- The official deadline could not be confirmed on the official page. 21/25 Dec comes from one team's repo, and our listing (VybeDriven) said 31 Dec. Resolve this today.
- Judging weights, sponsors, mentors and past winners were not found.
- Whether pre-built hardware may be brought to the final is unresolved (team-noted open question).

---

## Event 3: ImpactHack 2027, University of Bristol Mumbai Enterprise Campus (with Bristol hub), 13–14 Feb 2027

### Takeaway
**No specific tracks or problem statements are published.** Public material describes a 24h student-led AI and data-science hackathon on "real-world problems in sustainability, health, finance, and beyond". The challenges are set by sponsor companies, and Gold/Platinum sponsors can set a **challenge track with a custom prize** (Mumbai challenge options are arranged with organisers by email). Judging is by a panel that includes sponsor judges, with **no published criteria or weights**. This looks like the **first edition** of this hybrid format, so there are no past winners. Prepare data-science-heavy, sponsor-adaptable ideas and re-check tracks in late January.

### Cited Findings
- 24h AI and data-science hackathon, 13–14 Feb 2027, with hubs in Bristol (Temple Quarter Enterprise Campus) and Mumbai (Mumbai Enterprise Campus). Organised by the Bristol Data Science & AI Society (BDSS) with University of Bristol Mumbai students — [sponsor prospectus text mirrored on GitHub](https://raw.githubusercontent.com/vickyvicky122/TBC/main/data/impact-hack-prospectus.txt); [impact-hack.com via search](https://impact-hack.com/)
- Scale conflicts: the prospectus says "over 300 student hackers", other sources say 350+, and the official site (via search) says 500 across both hubs — [prospectus](https://raw.githubusercontent.com/vickyvicky122/TBC/main/data/impact-hack-prospectus.txt); [impact-hack.com via search](https://impact-hack.com/); [Net Zero Compare via search](https://netzerocompare.com/events/impacthack-2027) ("around 500 students in a hybrid format")
- Challenge areas: "sustainability, health, finance, and beyond". Other listings mention tech, legal and healthcare business challenges set by real companies — [search summary of impact-hack.com / hackathonhub](https://hackathonhub.eu/events/impacthack-2027-bristol-2027)
- **Sponsor tiers:** Bronze £500+ (2 mentors, no judges), Silver £1,000+ (1 main-panel judge), Gold £2,000+ (2 judges, 30-min workshop), Platinum £5,000+ (3 judges, 1-hour workshop). Benefits include "setting a challenge track with a custom prize" and recruitment access; which tiers include these is unclear in the extracted text. "Challenge track options for Mumbai" go via sponsors@impact-hack.com. Non-monetary prizes such as guaranteed interviews and office visits are possible — [prospectus](https://raw.githubusercontent.com/vickyvicky122/TBC/main/data/impact-hack-prospectus.txt)
- Track record: organisers have run several ~100-person day hacks at Bristol and partnered with UK hackathon organisers for this edition. **No prior ImpactHack winners or stats** — [prospectus](https://raw.githubusercontent.com/vickyvicky122/TBC/main/data/impact-hack-prospectus.txt)
- Judging: projects are presented to a panel at the end, with sponsor prizes; no criteria were found — [search summary](https://impact-hack.com/)
- Participation: one listing says free, another says it is open to students including from London, the South West and Mumbai — [search summary](https://hackathonhub.eu/events/impacthack-2027-bristol-2027)
- Not to be confused with a Devpost "ImpactHack 2026" (Oct 2026 deadline, PDT), a different event — [ModelScope repo](https://raw.githubusercontent.com/luiscontrerasus-glitch/ModelScope/main/docs/submission-impacthack.md)
- No named sponsors found.

### Inferences
- Since sponsor judges sit on the main panel and sponsors set tracks, **the winning move is to pick a sponsor track on the day and use its data or API deeply** (topic-method §5). Before the event, prepare 2–3 data-heavy cores with pre-cleaned datasets that can bend toward sustainability, health or finance.
- "AI and data science" plus a UK-hosted rubric probably rewards **measured model performance and honest evaluation** (validation numbers, baselines) more than hardware. Hardware is optional here.
- **A cross-hub (UK↔India) angle** is a natural differentiator, since organisers market the two-city link.

**Candidate PS (6):**

**I1. Kavach: "digital arrest" scam-session detector [BANK #1] → finance/safety**
- **Pitch:** an on-device classifier over call metadata, notification text and on-screen keywords (CBI/ED vocabulary, a long video call from an unknown number, then a UPI app opened). It shows a red-screen interrupt with a family alert.
- **Pain:** ~₹3,000 cr lost; Supreme Court suo motu (Oct 2025), per the topic bank.
- **Data:** synthetic sessions plus public scam-script corpora; Bhashini TTS (lead time).
- **Demo:** a scripted "CBI officer" call goes red within 30s.
- **Risks:** Android blocks call audio, so use metadata only.

**I2. Remit-Real: true cost of UK→India remittances [NEW] → finance, cross-hub**
- **Pitch:** given an amount and a corridor, rank providers by **landed rupees** (FX markup vs mid-market + fees). It flags hidden markups and forecasts the best send day with an FX model.
- **Data:** World Bank Remittance Prices Worldwide (public, quarterly) and ECB/RBI reference rates. Data availability is not checked this session.
- **Pain:** the UK–India corridor is large, but **specific cost evidence is not sourced** (gap).
- **Demo:** £500 shows a ₹X difference between best and worst providers live.
- **Risks:** thin ML depth, so add an anomaly detector for markup changes.

**I3. Monsoon Waterlog Nowcaster for Mumbai [BANK #6 adapted from Chennai "Vellam Watch"] → sustainability/climate**
- **Pitch:** fuse IMD/rain-gauge data, tide tables (high tide + heavy rain = Mumbai flooding), a DEM (SRTM/Copernicus GLO-30) and crowd voice reports in Marathi/Hindi through ASR. The output is street-level waterlogging risk and rerouting for ambulances.
- **Data:** IMD (access uncertain), Open-Meteo, tide data, OSM, the 2025 Chennai HF flood-report dataset for a NLP pipeline template.
- **Demo:** replay a historical heavy-rain day, with predicted vs reported hotspots.
- **Risks:** ground-truth for Mumbai is scarce, so evaluate honestly on whatever labels exist.

**I4. Ghost-Fix Auditor (Mumbai edition) [BANK #5] → govtech/data**
- **Pitch:** re-photograph "resolved" civic complaints from the same geotag and bearing, compare before/after with computer vision, and score each ward on false closures.
- **Data:** self-collected geotagged pairs (20–30 before the event).
- **Risks:** naming BMC is sensitive; viewpoint drift.

**I5. Dust-Proof: construction-dust compliance from public sensors + satellite [NEW] → sustainability/health**
- **Pitch:** correlate CPCB/MPCB CAAQMS PM10 spikes with construction sites detected in Sentinel-2 change detection and wind direction, then rank likely violators for inspection.
- **Pain:** Mumbai winter AQI episodes and BMC construction-dust guidelines. **Not sourced this session** (gap; verify).
- **Data:** CPCB CAAQMS (via the OpenAQ API), Sentinel-2, Open-Meteo wind.
- **Demo:** a map attributes a PM10 spike upwind to a specific site.
- **Risks:** attribution is causal-sounding, so present it as an inspection-prioritisation tool.

**I6. Mismatch Pre-flight [BANK #3] or Paisa-Wapas [BANK #4] → finance, as a fallback**
- Use one of these if a fintech sponsor (bank/fintech) sets a track. Both are rule engines over user documents/SMS with local-first privacy.

**Recommended:** I3 or I5 as the primary (data-science depth, sustainability, Mumbai-specific), with I1 ready for a finance or safety sponsor track.

### Gaps
- No tracks, sponsors, prizes (beyond "a bouquet of roses" in the prospectus), judging criteria, team size, or registration deadline were found. impact-hack.com could not be fetched.
- Whether Mumbai-hub teams compete in a separate pool from Bristol, and whether Mumbai has its own sponsor tracks, is unknown.
- Eligibility for non-Bristol students at the Mumbai hub is not confirmed (one listing mentions Mumbai students generally).
