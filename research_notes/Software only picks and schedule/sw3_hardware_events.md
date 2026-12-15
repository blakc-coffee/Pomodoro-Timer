# Hardware-leaning events under the software-only rule: Pragyan, Quasar, MICROHACK, BeachHack, Inceptrix, DeFy (as of 15 Dec 2026)

Method: I re-read the official PS texts saved in `research_notes/Pragyan and Quasar picks reverified/sources/` (Pragyan rule book and its three PS PDFs; the Quasar PS PDF) and the cluster notes from the last round. I then re-opened the live official pages on 15 Dec 2026: the Pragyan Unstop API, the Quasar site and Unstop API, and microhack27.github.io. I also ran searches on evidence and data for the software replacements.

Pages I could not open: Kerala Kaumudi's Cambodia detention article (HTTP 403). No Pragyan 2027 page on pragyan.org came up in search. I ran no Reddit or X searches this pass, so user evidence rests on news and government data. The BeachHack, Inceptrix and DeFy official pages were not re-opened this pass; their rules are taken from the 15 Dec cluster-1 notes, which cite them (`research_notes/Hackathon picks reverified and schedule/cluster1_defy_beachhack_inceptrix.md`).

Council: six judges score 1–10 each, for a total out of 60. They are event judge (fit to PS and judging), sponsor appeal, feasibility (software only, in the time), originality, user evidence, and AI-workflow fit.

## Pragyan (Ingenium Pragyan'27, NIT Trichy): is hardware mandatory, and can PS-01 be done in simulation only?

### Takeaway
**DROP.** The event is officially titled "Ingenium PRAGYAN'27 - Hardware Hackathon". The rule book requires teams to bring "completed and functional hardware prototypes" to the final. All three PS are typed "Hardware + Software", and PS-01 and PS-02 add "(hardware is the main deliverable)". PS-01 (Constelli Eb/N0) can be done in simulation for its file-based Phases 1 and 2. However, it explicitly says "Challenge B needs a transmit-capable SDR", and its finale is a "Live hardware link-margin monitor demo". A software-only team cannot reach or win the final.

### Cited Findings
- Unstop title: "Ingenium PRAGYAN'27 - Hardware Hackathon".
  - The final requires "a fully developed, functional hardware prototype corresponding to their chosen problem statement".
  - The online Round 2 requires "At least 50% working prototype".
  - Registration and PPT are due 31 Dec 2026, 23:59. Round 2 is online, 18–24 Jan 2027. The final is at NIT Trichy on 19–21 Feb 2027.
  - Teams have 2–5 members and take one PS each. The domains are Defence (CONSTELLI), Industrial Automation (INTECH Additive) and Space Tech (VyomIC).
  - The page has no software-only or simulation-only option.
  - Source: [Unstop API 1847928](https://unstop.com/api/v2/public/competition/1847928?round_lang=1); [Unstop page](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)
- Rule book (local copy `sources/1847928_Rule_book.txt` of the Unstop attachment):
  - Round 1 PPT must cover "Hardware components and technologies involved" and "Estimated cost".
  - Round 2: "Teams must have completed at least 50% of their proposed prototype".
  - Round 3: "Teams must bring their completed and functional hardware prototypes".
  - Section 6 is titled "Hardware and financial responsibilities", and teams must procure "components and materials".
  - Source: [Rule book PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf)
- **PS-01 (Defence, CONSTELLI), "Challenge B: Eb/N0 and SNR Estimator":**
  - Type: "Hardware + Software (hardware is the main deliverable)".
  - The "Hardware prototype requirements" section says: "Challenge B needs a transmit-capable SDR". It requires "A TX-capable SDR such as ADALM-Pluto in coaxial loopback through a fixed attenuator… Two SDRs… also work", continuous IQ capture at 0.8–2.4 MSa/s, and "Hardware AGC disabled and RX gain fixed".
  - Deliverables: Phase 1 is a signal source with conformance outputs (file-based). Phase 2 is the estimator run on a hidden file set, plus a report (file-based). **"Finale: Live hardware link-margin monitor demo"**.
  - Scoring: "Finale hardware demos are evaluated on how quickly and accurately the display follows live Eb/N0 steps…".
  - Even the software layer is specified with `--source file vs. --source sdr` and "USB RX SDRs… (Challenge A), or TX-capable SDRs in coaxial loopback (Challenges B and C)".
  - Source: local `sources/1847928_Defence.txt` (Unstop PS attachment, linked from [Unstop](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928))
- **PS-02 (INTECH Additive, LPBF):**
  - Type: "Hardware + Software (hardware is the main deliverable)". The title is "A low-cost hardware testbed with AI early-warning".
  - The top criterion is "Hardware prototype and live…" (30 points). One command, `python run.py --seed N`, "runs a build on the hardware".
  - Simulated or public data may only be "added for training".
  - Source: local `sources/1847928_Industrial_Automation.txt` (Unstop attachment)
- **PS-03 (VyomIC, LEO maritime SAR):**
  - Type: "Hardware + Software". The required items are a "Portable, battery-powered beacon using a microcontroller" and a payload replica "using a software-defined radio (SDR) or equivalent RF receiver".
  - Deliverable: "Working hardware prototype of the distress beacon and ground-based satellite payload replica".
  - Criteria: "Working hardware prototype" (30) and "RF transmission and reception" (20).
  - Source: local `sources/1847928_Space_Tech.txt` (Unstop attachment)

### Inferences
- PS-01 in pure simulation could produce Phase 1 and Phase 2 outputs and might even pass Round 1, which is a PPT. It cannot satisfy Round 2's "50% of proposed prototype" if the proposal must list hardware, or the finale's live SDR demo. At least 50% of PS-03's score (working hardware 30 + RF 20) and 30% of PS-02's sit on hardware, and PS-01's finale is entirely hardware.
- Reference score for "PS-01 simulation-only" (not a recommendation): Judge 2, Sponsor 3, Feasibility 3 (simulation is easy, but the finale is unreachable), Originality 5, Evidence 5, AI-fit 6, for **24/60**. Pragyan is dropped from the software-only plan. This frees the 18–24 Jan Round 2 slot and the 19–21 Feb final slot that the earlier plan gave to Pragyan.

### Gaps
- I did not ask the organisers whether an SDR-free "file-mode" entry is accepted. The texts above suggest it is not.

## Quasar 5.0 (VPPCOE&VA, Mumbai): open slots, the PS05 text, and whether any open PS is software-only

### Takeaway
**Only PS05 (Design & Branding) is both open and hardware-free.** PS02 and PS04 mandate physical hardware, and PS01 and PS03 are full. PS05 is a **graphic and environmental design** brief: brand identity, signage, collaterals and a campus map. Digital wayfinding (interactive map, QR navigation, mobile interface) is one allowed component, and the "strongest solutions" combine it with branding and physical signage. It needs on-campus research in Sion, Mumbai. Verdict: **enterable but a poor fit; drop unless a designer joins.** If the team does enter, the best software angle is a QR + interactive digital campus map built inside a brand system, which scores **28/60**.

### Cited Findings
- **Counters on 15 Dec:**
  - PS01 Fintech 100/100; PS02 Waste Management 27/100; PS03 EdTech 100/100; PS04 Vibration Energy Harvesting 21/100; PS05 Design & Branding 31/100. The total is 279/500.
  - The site says the counters show "submissions per problem statement". PS05 note: "No PPT Slide Limit For This PS".
  - Source: [quasar-vppcoe.vercel.app](https://quasar-vppcoe.vercel.app/#tracks)
- Unstop's submission dropdown now lists only three options: Waste Management, Vibration Energy Harvesting, and "DESIGN & BRANDING – Unified Campus Brand Identity & Wayfinding System – Redesigning VPPCOE&VA". This means PS01 and PS03 can no longer be chosen.
  - Each of PS1–PS5 carries a ₹30,000 prize. Registration closes 21 Dec 2026 23:59 IST. `isRegistrationFull: false`, with 2,744 registrations.
  - PS05 has its own template. The deck must "adhere to the format of the sample presentation". The campus blueprint is available by email to quasar@pvppcoe.ac.in.
  - Source: [Unstop API 1772406](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- **PS02 needs hardware:** "The solution must demonstrate a functional physical prototype with actual sensor data, safe hardware operation…"; "One housing society. One physical smart dustbin." — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf) (local `sources/quasar_ps.txt`, lines 192–252)
- **PS04 needs hardware:** "The solution must integrate energy harvesting, power conditioning, storage…"; "A functional prototype that harvests energy from controlled, truck representative vibrations". — [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)
- **PS05 text (Design domain), "Unified Campus Brand Identity & Wayfinding System – Redesigning VPPCOE&VA":**
  - Three pillars: Brand Identity Architecture, Physical Wayfinding, Digital Wayfinding ("Interactive campus maps; QR-based navigation; mobile wayfinding interfaces; Digital campus directories; web-based navigation").
  - "Teams may explore one or more components". But "The strongest solutions combine branding + physical wayfinding + digital navigation".
  - The final solution "MUST DEMONSTRATE": brand architecture (logo, sub-logo symbols, colour, typography, iconography, signage family); brand collaterals (stationery, visiting cards, posters, merchandising); "Campus Map: 3D, interactive and digital interface"; directional, building and room systems; material recommendations.
  - Research method: "campus walks, observation, interviews, surveys, photography". The essential requirements include "Prototype & User Testing: Physical/digital prototype shown across multiple locations, with user testing evidence".
  - Evaluation: problem understanding, user-centred design, navigation and usability, visual identity, system thinking, innovation, accessibility, scalability, presentation.
  - Source: [Quasar PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf) (local `sources/quasar_ps.txt`, lines ~880–1150)
- The official Quasar idea template "strictly prohibits AI-generated or automatically generated PPT content". — [Quasar template](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx) (from `research_notes/Pragyan and Quasar picks reverified/event_rules.md`). The site's terms contain no AI rule. — [quasar-vppcoe.vercel.app](https://quasar-vppcoe.vercel.app/)

### Inferences
- **Candidate: "VPP-Wayfind", a brand-led QR and interactive campus map.**
  - What it is: the blueprint (by email) is turned into a web 3D/2D map with QR anchors at gates, blocks and floors, plus accessible-route routing and a department colour and icon system applied to the signs and the app.
  - Council score:
    - Judge 6: it covers the digital pillar and the map, but logo, collaterals and signage design are also mandatory.
    - Sponsor 4: the sponsor is the college itself, with ₹30k for the PS.
    - Feasibility 5: no designer on the team, and the research has to be done on a Mumbai campus from Tamil Nadu.
    - Originality 5: QR campus maps are common.
    - Evidence 5: the PS itself states the pain, but there is no independent evidence until the team surveys the campus.
    - AI-fit 3: the AI deck ban, and AI-made logos would be risky.
    - **Total 28/60.**
- **Alternate: "Accessible-route digital twin"** (wheelchair and lift routing, with signage audit from photos). Judge 5, Sponsor 4, Feasibility 5, Originality 6, Evidence 4, AI-fit 3, for **27/60**.
- Both fall far below the 40+ picks elsewhere. Quasar is effectively **dropped** for a software-only team of ML engineers. This also removes the Quasar/KAIROS clash.

### Gaps
- Whether a design-only or digital-only PS05 entry (no logo or collaterals) is acceptable. The PS05 contact was not called.
- Whether the PS05 counter is a hard cap of 100, as stated for PS02 and PS04 last round.

## MICROHACK'27 (Microchip CEEI, SRM Easwari, Chennai): the 10 PS, and which can be done without boards

### Takeaway
The site lists **ten titles with no descriptions**. Internshala requires a "working prototype" focused on "embedded systems, edge computing, AI/ML, sensors", and the prizes are Microchip development kits. No PS is labelled software-only. The ones that can be done credibly **without boards**, using virtual buses and public datasets, are **PS 07 (in-vehicle IDS)** and **PS 01 (predictive maintenance)**. PS 05, PS 06 and PS 09 are partly possible through simulation. Verdict: **enter only conditionally.** Before registering (deadline 23 Jan 2027), email microchip.coe@eec.srmrmp.edu.in to ask whether a software or simulated prototype is accepted. If the answer is no, drop the event. Best software pick: **CAN-Guard SW (PS 07), 36/60.**

### Cited Findings
- **The ten PS:**
  - Track 01, Industry 5.0 & Smart Manufacturing: PS 01 Intelligent Predictive Maintenance for Industrial Assets; PS 02 Intelligent Autonomous Mobile Robot for Safe Human-Machine Collaboration; PS 03 Industrial IoT-Based Smart Home Appliance Automation and Access Control; PS 04 Secure Wireless Access Control for IoT Devices.
  - Track 02, Automotive Embedded Systems: PS 05 Motor Sensor Data Acquisition and Monitoring Using Industrial Communication Protocols; PS 06 Intelligent Battery Management System for Electric Vehicles; PS 07 Secure Automotive ECU and In-Vehicle Intrusion Detection System; PS 08 Smart Energy Meter, Power Quality and Environmental Monitoring System.
  - Track 03, Medical Imaging & Intelligent Healthcare Systems: PS 09 Isolated Fault Detection in Automated Medical Systems; PS 10 Wearable Health and Activity Monitoring System.
  - "The page gives no further descriptions". The page also says nothing on hardware requirements, software-only entries or AI tools.
  - Dates: registration 10 Nov 2026 to **23 Jan 2027**; 36-hour hackathon on **25 Feb 2027**; winners on 27 Feb.
  - The FAQ still says "AI and Machine Learning, IoT and Embedded Systems, and Cybersecurity are currently featured", which is inconsistent with the tracks above.
  - Source: [microhack27.github.io](https://microhack27.github.io/) (re-opened 15 Dec 2026)
- Internshala: "Teams are required to develop and demonstrate a working prototype"; "Projects should focus on embedded systems, edge computing, AI/ML, sensors"; award "Microchip Development Kits"; 2–4 members; free entry. — [Internshala](https://internshala.com/competitions/microhack-27-national-hackathon/) (via cluster-4 notes, 15 Dec)
- Data for a board-free PS 07:
  - The HCRL Car-Hacking dataset (Korea University, 2018) holds real Hyundai Sonata OBD-II logs with DoS, fuzzy, RPM-spoof and gear-spoof injections. It contains about 988,872 attack-free and about 16.6 M total samples, and is "the most widely used dataset" for CAN IDS. The ROAD paper argues HCRL is a poor test set, because its ambient data differs from its attack data. — [ROAD dataset paper, arXiv 2012.14600](https://arxiv.org/pdf/2012.14600)
  - A curated alternative also exists. — [can-train-and-test, arXiv 2308.04972](https://arxiv.org/pdf/2308.04972)
  - A CAN-FD intrusion dataset from production vehicles is available. — [IEEE DataPort](https://ieee-dataport.org/documents/can-fd-intrusion-dataset)
- CAN IDS is crowded in research: 2025–26 papers include KD-GAT, VGAE+GAT and CANMentor. — [arXiv 2507.19686](https://arxiv.org/pdf/2507.19686); [arXiv 2508.04845](https://arxiv.org/pdf/2508.04845); [arXiv 2611.07853](https://arxiv.org/pdf/2611.07853)

### Inferences
- **Board-free feasibility of each PS (judgement from the titles only):**

| PS | Without boards? | How |
|---|---|---|
| 01 Predictive maintenance | **Yes** | Public run-to-failure or vibration datasets plus a streaming "edge" model. Datasets not re-verified this pass |
| 02 Autonomous mobile robot | No (simulation only, e.g. Gazebo, would be off-brief) | |
| 03 Smart home appliance automation | No (appliance control is the point) | |
| 04 Secure wireless access control | Partial | Protocol and crypto simulated, but "wireless" and "IoT devices" imply radios |
| 05 Motor data acquisition over industrial protocols | Partial | A simulated Modbus or CAN motor server; "acquisition" implies sensors |
| 06 EV BMS | Partial | SoC/SoH estimation on public battery data, with no cell control |
| 07 Secure ECU + in-vehicle IDS | **Yes** | Linux SocketCAN virtual bus (`vcan`) replaying ROAD/HCRL traffic, software ECUs with message authentication, plus an ML IDS |
| 08 Smart energy meter | No (metering hardware) | |
| 09 Isolated fault detection in automated medical systems | Partial | Simulated device telemetry |
| 10 Wearable health monitoring | Partial | A phone's own sensors would count as software under our rule, but "wearable" implies a device |

- **CAN-Guard SW (PS 07):**
  - Judge 6: an exact title match, but judges from a Microchip embedded-intelligence centre awarding dev kits will expect silicon.
  - Sponsor 4: Microchip wants its boards used.
  - Feasibility 9.
  - Originality 5: crowded research area.
  - Evidence 5: datasets and papers only, with no Indian vehicle incident found.
  - AI-fit 7: no rule published.
  - **Total 36/60.** The previous hardware version scored 43.
- **Alternate: PS 01 predictive maintenance on public data.**
  - Judge 5, Sponsor 4, Feasibility 8, Originality 4 (very common), Evidence 5, AI-fit 7.
  - **Total 33/60.**
- If the organisers say hardware is required, drop MICROHACK. This changes nothing else in the plan, because it was already only a fallback behind Hack-Nation.

### Gaps
- No detailed PS text, judging criteria or AI rule is available. The registration form fields could not be read (Google sign-in required, per cluster-4 notes).
- I did not verify public predictive-maintenance datasets (for example NASA C-MAPSS) this pass.
- I did not check GitHub or Devpost galleries to count how many CAN-IDS hackathon projects exist.

## BeachHack Season 8: best software pick (needs exactly 4 members)

### Takeaway
BeachHack is fine for a software team. Two of its six tracks are software by nature (The Toolchain and The Trust Layer), and Earth Systems accepts software that is not a dashboard. **Kadal-Kavalan as planned is a boat device** (ESP32, IMU, GPS, LoRa), so it must be replaced. **Recommended: Joli-Kenni (The Trust Layer, overseas job-scam and recruiter check), 43/60.** **Alternate: "Azhimukham Go/No-Go", a software harbour-bar crossing advisory (Earth Systems), 40/60.** The idea only decides shortlisting, because a fresh PS is given on site.

### Cited Findings
- Team size is exactly 4 (Unstop min = max = 4). Round 1 closes **25 Dec 2026 23:59 IST** and must use the official template. The offline round runs 5 Feb 14:00 to 7 Feb 13:00 IST, with 25 teams.
  - "Fresh problem statements are given at the hackathon… The idea you submit is only for shortlisting."
  - The Open prize is ₹1,00,000. "Last season 210 teams applied and 21 got in."
  - Sources: [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192); [Unstop API](https://unstop.com/api/v2/public/competition/1759192?round_lang=1) (via cluster-1 notes)
- Track text, from the track PDF:
  - **The Trust Layer** covers "threat detection, prompt injection, deepfakes and provenance, fraud and scam defence, identity…". "NOT THIS TRACK: a password manager with a new interface." To be shortlisted, explain the attacker and "the cost of being wrong both ways".
  - **Earth Systems:** "NOT THIS TRACK: a dashboard of climate statistics". "What already exists: something official already measures this. Say what it is and why it has not solved the problem."
  - **The Edge:** "the machine, the field, the boat". "NOT THIS TRACK: a sensor that posts readings to a dashboard."
  - Source: [track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)
- No AI rule is published on Unstop, the track PDF or beachhack.in. — [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- **Joli-Kenni evidence:**
  - A Lok Sabha reply of 13 Feb 2026, cited by Deccan Chronicle, says that in 2025, **1,300 Indians were rescued from Cambodia, 1,501 from Laos and 1,594 from Myanmar**.
  - I4C urges people to "verify the credentials of foreign employers, recruitment agencies and job offers before applying or travelling abroad".
  - The article cites an NIA case from Feb 2026 on trafficking to Myawaddy. It is dated 26 Nov 2026 (update timestamp).
  - Source: [Deccan Chronicle](https://www.deccanchronicle.com/amp/world/i4c-warns-of-social-media-job-scams-luring-indians-into-myanmar-cyber-slavery-2008239)
- Three more Malayalis forced into cybercrime in the Golden Triangle were brought back, bringing the number repatriated via NORKA Roots to 11. — [Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/we-had-to-do-cybercrimes-in-golden-triangle-region-three-more-malayalis-who-were-victims-of-job-fraud-brought-back-1497193)
- A search snippet reports 20 people (19 from Kerala, 1 from Tamil Nadu) imprisoned in Cambodia after a fraudulent agency lured them. The snippet is page-dated Aug 2026, but the page returned 403, so this is unverified. — [Kerala Kaumudi](https://keralakaumudi.com/en/world/others/job-scam-20-indians-detained-cambodia-1781125)
- Kerala Police arrested three agents for trafficking graduates to Cambodia (date not confirmed). — [The News Minute](https://www.thenewsminute.com/amp/story/kerala/kerala-police-arrest-three-agents-involved-in-trafficking-graduates-to-cambodia)
- **Bar go/no-go evidence:**
  - On 31 Jul 2026 a fibre boat with four aboard capsized about 100 m from the Muthalapozhi estuary, and two men went missing. — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/08/02/fisherman-body-recovered-muthalapozhi.html)
  - "What already exists": INCOIS issues 3-hourly ocean-state forecasts for 5–10 days, including location-specific forecasts near harbours and fish landing centres, and High Wave and Swell Surge alerts. — [INCOIS OSF](https://incois.gov.in/site/services/osf.jsp); [INCOIS HWA](https://incois.gov.in/portal/osf/hwa.jsp)
  - INCOIS's Samudra app gives a five-day forecast and tides. — [Vikaspedia: Samudra](https://vikaspedia.in/agriculture/fisheries/advisories-for-fisheries-sector/samudra-mobile-app)

### Inferences
- **Joli-Kenni (Trust Layer), a recruiter, offer and route checker for job seekers going overseas.**
  - How it works: it checks the agent against the MEA eMigrate licensed-agent list, the visa type against the stated job, and the route against known Myawaddy, Cambodia and Laos funnels, and the verdict is rule-based (not decided by the LLM).
  - Council score:
    - Judge 8: "fraud and scam defence", plus a cost-of-error answer.
    - Sponsor 5.
    - Feasibility 8: no hardware, but eMigrate list access is untested.
    - Originality 7.
    - Evidence 8: the 2025 rescue totals from a Feb 2026 Lok Sabha reply, plus the Kerala cases.
    - AI-fit 7: silent on AI, and three clean modules.
    - **Total 43/60**, up from 42 because of the stronger 2025–26 evidence.
- **Azhimukham Go/No-Go (Earth Systems), a software replacement for Kadal-Kavalan.**
  - What it is: a phone or WhatsApp advisory for bar-mouth crossings. It fuses INCOIS forecasts, tide times and local incident reports into a per-estuary go/no-go. A phone-only capsize-SOS add-on uses the phone's own accelerometer and GPS.
  - It answers "warning existed, delivery did not" by turning regional forecasts into a decision at the bar.
  - Council score:
    - Judge 7: weaker on The Edge, and it must explain why Samudra and INCOIS alerts fell short.
    - Sponsor 5: n8n credits fit the alert flow.
    - Feasibility 7: no public INCOIS API was verified, and there is no mobile signal at sea for SOS.
    - Originality 6.
    - Evidence 9.
    - AI-fit 6.
    - **Total 40/60.**
- Kadal-Kavalan in its hardware form (44) is dropped under the no-hardware rule.

### Gaps
- Whether the MEA eMigrate agent list is downloadable or scrapable. It was not tested.
- Whether INCOIS publishes machine-readable location forecasts for Muthalapozhi.
- Reddit and X evidence was not searched this pass.

## Inceptrix 3.0: can Kere-Sentinel v2 be pure software on public rain and lake data? (needs 4–5 members, including a woman)

### Takeaway
**Yes. Enter with Kere-Sentinel v2 as pure software, 42/60.** Inceptrix is open innovation with "No fixed tracks", so software is fully in scope. The earlier version's only hardware was a float prop, which can simply be removed. The data path is public: monthly KSPCB lake water-quality PDFs on OpenCity (DO, BOD and coliform per lake), per-lake 2023 DO tables in NGT affidavits, rain forecasts, and satellite turbidity and chlorophyll. The weakness is labels: there is one well-documented kill (Doddagubbi, about 5 Oct 2026), and the KSPCB data is monthly, in PDF, and the latest file found is Oct 2024. **Alternate: Deposit Shield (software), 37/60.**

### Cited Findings
- "OPEN INNOVATION: No fixed tracks". The evaluation on 1–9 Jan 2027 is a "DOUBLE-BLIND REVIEW". — [inceptrix.in](https://inceptrix.in/)
- Rules:
  - "Each team must consist of 4–5 members. At least one female participant is mandatory."
  - Unmodified AI-generated content is not accepted.
  - Round 1 is due 24 Dec. Devpost gives 11:30 UTC, which is 5:00 PM IST; Unstop gives 23:59.
  - Sources: [Devpost rules](https://inceptrix-hackathon.devpost.com/rules); [Devpost](https://inceptrix-hackathon.devpost.com/) (via cluster-1 notes)
- Doddagubbi lake (Mahadevapura, 125 acres): fish died around 5 Oct 2026. The Fisheries Department said "Prima facie, the fishes died due to asphyxiation", from rainwater mixing with dumping-yard pollution, and KSPCB suspects leachate. — [The Better India](https://thebetterindia.com/conservation/nature/doddagubbi-lake-fish-kill-bengaluru-polluted-runoff-12678101)
- OpenCity hosts KSPCB monthly Bengaluru lake water-quality PDFs, with temperature, DO (mg/L), pH, conductivity, BOD, nitrate, nitrite and coliforms. Files include Oct 2024 and Mar 2024. — [OpenCity Oct 2024](https://data.opencity.in/dataset/dd06e85b-3232-4dda-b293-a23d2c97fb60/resource/02cb6a87-ac5e-4bd7-bba8-bf3398e991bb/download/water-quality-data-of-bengaluru-lakes-for-the-month-of-october-2024.pdf); [OpenCity Mar 2024](https://data.opencity.in/dataset/dd06e85b-3232-4dda-b293-a23d2c97fb60/resource/4ce34d28-3057-4737-9295-9a18a2e33ed7/download/water-qauality-data-of-bengaluru-lakes-march-24.pdf)
- KSPCB filings in NGT cases give per-lake 2023 NWMP values. For example, Byrasandra Upper Lake had DO 3.0 mg/L, marked non-complying. — [NGT OA 207/2024 KSPCB affidavit](https://www.greentribunal.gov.in/sites/default/files/news_updates/OA%20207%20of%202024%20Affidavit%20%20filed%20by%20KSPCB.pdf); [NGT OA 298/2024](https://www.greentribunal.gov.in/sites/default/files/news_updates/OA%20298%20of%202024%20Reply%20Affidavit%20by%20R2.pdf)
- KSPCB says sewage is the main cause of low oxygen in city lakes, and the NGT noted that over 10% of the lakes are anoxic. — [Deccan Herald](https://www.deccanherald.com/india/karnataka/karnataka-sewage-main-cause-for-low-oxygen-in-lakes-says-kspcb-3684930) (from a search summary; the page was not opened)
- Deposit Shield evidence: a tenant got back ₹19,604 of a ₹1 lakh deposit (14 Jul 2026). — [Business Today](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14)

### Inferences
- **Kere-Sentinel v2 (software).**
  - Inputs: a rain-forecast trigger, catchment polluters (dumping yards and STP outfalls from OSM and OpenCity), satellite turbidity and chlorophyll, and a KSPCB DO baseline per lake parsed from the PDFs.
  - Outputs: a 48 h "oxygen-crash risk" per lake, a backtest on Doddagubbi in Oct 2026, and a complaint pack to KSPCB and BSWML.
  - Council score:
    - Judge 8.
    - Sponsor 4: no sponsors.
    - Feasibility 7: PDF parsing, sparse labels and a satellite pipeline, all software.
    - Originality 8.
    - Evidence 8.
    - AI-fit 7: AI is allowed, but content must be human-modified.
    - **Total 42/60**, unchanged; dropping the float prop does not lose points.
- **Deposit Shield** stays at **37/60**: Judge 6, Sponsor 3, Feasibility 8, Originality 5, Evidence 7, AI-fit 8.

### Gaps
- Whether KSPCB data newer than Oct 2024 is published.
- The satellite data path (Sentinel-2 via Copernicus or Earth Engine) was not re-verified this pass, and Earth Engine non-commercial approval time is unknown.
- No GitHub or Devpost crowding check was done.

## DeFy'27: can zk-Ellai run on phone GPS with no custom board? (needs 4–6 members)

### Takeaway
**Yes. Enter with zk-Ellai (phone), 43/60.** It runs on phone GPS with no board. The fix stream is signed with a key held in the phone's hardware-backed keystore (Android key attestation). A zk proof then shows the track stayed on the Indian side of the IMBL polygon without revealing the fishing grounds. This is software under our rule. The trust gap remains, because key attestation proves where the key lives, not that the GPS fix is real. Prior art (zkLocus polygon proofs) lowers originality slightly. **Alternate: Thanga-Seettu Proof (DeFi), pure software, 42/60.** DeFy is Web3-only and explicitly allows generative AI.

### Cited Findings
- DeFy rules:
  - "All projects must be Web3-based".
  - The tracks are DeFi (BharatLiquid), Public Goods, and Open Innovation (Unity).
  - Round 1 is due **24 Dec 2026 23:59 IST**, and "You don't need a working prototype". The final is a 24 h on-campus build on 9–10 Jan 2027, and the idea cannot change after Round 1.
  - Teams have 4–6 members, and "You may use generative AI and LLM tools".
  - Sources: [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [defy.daocommunity.in](https://defy.daocommunity.in/) (via cluster-1 notes and the final report)
- On 11 Dec 2026, 11 Pamban fishers were arrested between Dhanushkodi and Mannar after allegedly crossing the IMBL, "the third in a week". — [UNI](https://www.uniindia.com/south-india/external-tn-fishermen-arrested-11ms16/273709)
- Android key attestation gives "more confidence that the keys you use in your app are stored in a device's hardware-backed keystore". Google advises that validation should not be done on the same device. — [Android developers](https://developer.android.com/privacy-and-security/security-key-attestation)
- The mock-location flag is easy to bypass. Pokémon GO's SafetyNet attestation was bypassed in research. — [Guardsquare](https://www.guardsquare.com/blog/securing-location-trust-to-prevent-geo-spoofing); [ESORICS'23 MARA slides](https://zhouziyi1.github.io/papers/ESORICS23-MARA-Slides.pdf)
- **Prior art:** zkLocus is a recursive-zkSNARK geolocation protocol on Mina (o1js). It can prove a point is inside or outside polygons, but does not address spoofing. — [GitHub zkLocus](https://github.com/iluxonchik/zkLocus). A 2024 paper covers blockchain-based ZK proof of location in IoT. — [arXiv 2406.18389](https://arxiv.org/pdf/2406.18389)
- **What already exists:**
  - Tamil Nadu began fitting ISRO-developed transponders on mechanised boats in Dec 2022, covering 4,997 boats for ₹18.01 crore under the Blue Revolution scheme. — [Business Standard](https://www.business-standard.com/article/current-affairs/tn-launches-isro-developed-transponders-on-4-000-boats-to-help-fisherman-122123000898_1.html)
  - ISRO lists "International Maritime Boundary Alerts" as a feature, with about 2,000 terminals in Tamil Nadu. — [UNOOSA/ICG-17 ISRO slides](https://www.unoosa.org/documents/pdf/icg/2023/ICG-17/icg17_wgb_15.pdf)
  - The national plan is transponders on 1 lakh vessels through NSIL. — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2069157)
  - A Parliament table shows 0 for Tamil Nadu, which conflicts with the figures above. — [Lok Sabha AU3960](https://eparlib.sansad.in/bitstream/123456789/3016614/1/AU3960_6WesJW.pdf)

### Inferences
- **zk-Ellai (phone).**
  - How it works: an Android app signs GPS fixes with an attested keystore key, adds a Play Integrity verdict and cross-checks with sensors. A Noir or Circom circuit proves "all fixes on our side of the IMBL polygon", and an on-chain verifier publishes the proof hash.
  - Pitch: a compliant-boat record. It is not a claim that every arrest is wrongful, and it complements the ISRO transponders, which alert but do not give the fisher a portable, privacy-preserving proof.
  - Council score:
    - Judge 7: the Web3 role is clear, and spoofing questions are expected.
    - Sponsor 5.
    - Feasibility 8: no board; proving time is the risk.
    - Originality 6: zkLocus prior art.
    - Evidence 8.
    - AI-fit 9: AI is explicitly allowed.
    - **Total 43/60.** The board-based "attested beacon" variant (43) is dropped.
- **Thanga-Seettu Proof (DeFi)** stays at **42/60**: Judge 7, Sponsor 6, Feasibility 8, Originality 6, Evidence 6 (the Pranav case is from 2023), AI-fit 9.

### Gaps
- No source shows a complete scheme that binds a GPS fix to a hardware-attested key.
- The ISRO transponder count for Tamil Nadu in 2026 is inconsistent across sources.
- The DeFy pages were not re-opened this pass, so the 24 Dec deadline is from 15 Dec notes.
- I did not search ETHGlobal or Devfolio galleries for other zk-geofence projects.
