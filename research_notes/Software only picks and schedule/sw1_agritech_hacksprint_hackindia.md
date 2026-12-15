# Software-only picks: Agri-Tech Hackathon 2027 (KJSSE), Hacksprint 3.0 (KAHE), HackIndia Overdrive (Rasipuram), as of 15 Dec 2026

Method: I rendered the Agri-Tech site (/round-2 and /problem-statements) with headless Playwright on 15 Dec 2026, and expanded the 2026 archive cards to read their full statement text. I ran web searches and opened pages with WebFetch, and counted GitHub crowding with `gh api search/repositories` on 15 Dec 2026. Earlier verified facts are carried over from `research_notes/Hackathon picks reverified and schedule/cluster2_agritech_kairos_hacksprint.md` and `cluster6_impacthack_hackindia_shebuilds.md`, and are marked "(carried)".

Could not open or verify:
- **Reddit:** a `site:reddit.com` search returned only news sites, so I found no Reddit or X user evidence. X was not tried.
- **Agri-Tech abstract rubric:** the line items of the /50 Round 1 rubric are only in the attached Unstop template, which I did not open.
- **Hacksprint and HackIndia pages:** not re-rendered this pass; their rules are carried.

Hard constraint applied: software only. Phone camera, mic and GPS inside an app are allowed. No boards, sensors or rigs.

Council scores (each 1–10): J = event judge (fit to the problem statement and judging), S = sponsor appeal, F = feasibility (software only, in the time), O = originality, E = user evidence, A = AI-workflow fit. Total /60.

---

## Q1. Agri-Tech Hackathon 2027 (KJSSE e-CESA, Mumbai): can a software-only team enter, and what is the best software pick?

### Takeaway
**Yes, enter.** The event runs a separate software track:
- Software problem statements drop on **26 Jan 2027 at 6:00 PM IST**, in six tech buckets.
- **32 of the 52 statements in the 2026 archive are labelled "Software"**, including three cane-logistics and transparency statements that match our software ideas.
- The rules say "Hardware teams bring their own components", which implies that non-hardware teams exist.

The one ambiguity is wording. The deliverables list a "HARDWARE: Working prototype at your desk" item, and the 03:00 checkpoint reads "Hardware + software integrated". The team should get written confirmation that this applies only to teams on hardware statements.

**Best software pick: Tod-Kram**, a cane harvest-sequence and cutting tracker (45/60). It maps to the 2026 statement AGT36001 "Harvest Coordination & Tracking System". It also carries a receipt-OCR weighment and FRP module, which replaces Kata-Tally's physical scale. **Alternate: Kata-Slip**, a standalone weighment-slip and FRP reconciliation app (44/60).

### Cited Findings
**Software track and rules (official, rendered 15 Dec 2026)**
- The problem-statements page reads: "2027 statements drop in two waves and are claimed first-come, first-served with live slot counts. Only verified, paid teams can claim."
  - Hardware statements drop 13 Jan 2027, 6:00 pm IST.
  - **Software statements drop 26 Jan 2027, 6:00 pm IST**, "grouped by tech bucket across all five themes".
  - The buckets are AI/ML, IoT & Embedded, Robotics & Drones, Blockchain, Data & Analytics, and Web & Mobile.
  - [Agri-Tech problem statements](https://ecesa-agritech2027.vercel.app/problem-statements)
- The 2026 archive filter shows 52 statements: **32 labelled "Software" and 20 "Hardware"** (my count of the rendered list). — [Agri-Tech problem statements](https://ecesa-agritech2027.vercel.app/problem-statements)
- Archive statement text (expanded cards):
  - **AGT36001 "Harvest Coordination & Tracking System"** (Software; Agri-Market Access; Web & Mobile): "Create a coordination or tracking system that reduces delays between harvesting, transport, and crushing to minimize sugar loss." Tags: logistics, tracking, supply chain.
  - **AGT66001 "Transparent Cane Quality Feedback System"** (Software; Open Innovation; Data & Analytics): "Design a digital system that shares clear, timely, and understandable sugarcane quality data from factories to farmers to support fair pricing and better crop planning."
  - **AGT66008 "Sugarcane Maturity & Harvest Planning System"** (Software; Open Innovation; Web & Mobile): "Create a satellite or drone-based monitoring system that identifies sugarcane fields with optimal maturity and sugar content for harvest planning."
  - **AGT36003 "Data-Driven Risk Assessment for Credit"** (Software; Data & Analytics): "using weather, soil, and crop data to support fair crop insurance and credit decisions."
  - [Agri-Tech problem statements](https://ecesa-agritech2027.vercel.app/problem-statements)
- Other software statements in the archive: AGT26003 Sugarcane Fertilizer DSS, AGT26004 Lodging Prediction, AGT26005 Early-Season Yield Estimation, AGT26007 Ratoon Crop Diagnostic Tool, AGT45004 Multilingual Farmer Advisory & Chat Assistant, and AGT46002 Hyperlocal Weather Advisory System. Oddly, AGT26001 "Early Warning System for Sugarcane Diseases" is labelled Software but bucketed IoT & Embedded. — [Agri-Tech problem statements](https://ecesa-agritech2027.vercel.app/problem-statements)
- Round 2 rules and logistics:
  - "All code must be written during the sprint. Pre-built libraries, APIs and frameworks are fine; pre-built projects are not."
  - **"Hardware teams bring their own components. Organisers provide basic tools only."**
  - The packing list includes "Your own hardware components & dev boards".
  - The organisers provide "Wi-Fi and power at every desk" and "Mentors across hardware + software".
  - [Round 2 page](https://ecesa-agritech2027.vercel.app/round-2)
- Round 2 submission items (marked TBC):
  - a public GitHub repo with a README;
  - a deck of at most 10 slides, as a PDF;
  - a 2–3 minute unlisted YouTube demo;
  - **"HARDWARE: Working prototype at your desk for the jury walk-through."**
  - The 03:00 checkpoint reads "Hardware + software integrated. Demo path rehearsed."
  - [Round 2 page](https://ecesa-agritech2027.vercel.app/round-2)
- Judging weights (TBC): **farmer impact 30%**, technical depth 25% ("Quality of the build, not the buzzwords"), feasibility 20% ("Cost, scale, and could it survive a monsoon?"), innovation 15% ("Something we haven't seen ten times before"), pitch 10%. — [Round 2 page](https://ecesa-agritech2027.vercel.app/round-2)
- Round 1 (carried):
  - The abstract is at most 6 pages, scored /50, with rolling evaluation from 10 Dec. It is "a proposed idea, not a binding build spec, the actual build follows the official problem statement."
  - AI tools are allowed ("AI slop is not"), and a plagiarism check applies.
  - The template has a "hardware specification" section.
  - The shortlist is out 7 Jan, 8:30 PM. A ₹500 per-team fee is due by 18 Jan.
  - [Unstop](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152)
- The 2026 edition gave a "Best Hardware Implementation" special award (carried). — [Official site](https://ecesa-agritech2027.vercel.app/)

**Evidence for the software cane ideas**
- **Harvest delay:** a Nanded farmer set fire to his standing cane after repeatedly asking the cooperative factory and cutting gangs to harvest it. Farmers complain that delayed cutting costs them a fair price (Feb 2026, per search snippet). — [Free Press Journal](https://www.freepressjournal.in/pune/nanded-distressed-farmer-sets-fire-to-standing-sugarcane-crop-after-harvesting-delay)
- **Harvest sequence and "khushali" money:** in Oct 2026 farmer leader Vaibhav Kamble demanded that mills "follow the prescribed cane harvesting sequence while allocating cane cutting". He said this would curb alleged demands for money from farmers by cutting workers "in the name of 'khushali'" (per search snippet). — [ChiniMandi](https://www.chinimandi.com/?p=388208)
- **2026-27 season start:** only 19 of 55 Maharashtra mills had begun crushing amid farmer protests. — [Deccan Herald](https://www.deccanherald.com/india/only-19-of-55-maharashtra-sugar-mills-begin-crushing-amid-farmer-protests-karnataka-yet-to-start-4184116)
- **Self-harvest option (16 Nov 2026):** the Sugar Commissionerate (Commissioner Dr Sanjay Kolte) introduced the option for farmers to harvest and transport cane to mills themselves, because the mills' harvesting and transport costs are deducted from FRP. It also published each mill's actual 2025-26 harvesting and transport cost so farmers can compare. Farmer groups say mills overcharge. — [ChiniMandi](https://www.chinimandi.com/maharashtra-allows-farmers-to-harvest-and-transport-sugarcane-to-mills-themselves/)
- **FRP arrears:** 2026-27 arrears stood at ₹2,632 cr on 30 Nov 2026, with 72.71% of FRP paid (carried). — [ChiniMandi](https://www.chinimandi.com/maharashtra-mills-pay-72-71-of-frp-arrears-stand-at-rs-2632-crore/)
- **Interest on late FRP:** the Sugar Commissioner warned that mills will pay 15% interest on delayed FRP. — [ChiniMandi](https://www.chinimandi.com/sugar-mills-to-pay-15-interest-on-delayed-frp-payments-warns-sugar-commissioner/)
- **Weighment rules and complaints:**
  - Mills must accept cane weighed on private weighbridges, and a weight difference is treated as an unfair practice. — [ChiniMandi](https://www.chinimandi.com/sugar-mills-must-accept-cane-weighed-on-private-weighbridges-maharashtra-sugar-commissioner/)
  - The Commissioner called for digital weighbridges linked to a central server "amid farmer complaints". — [ChiniMandi](https://www.chinimandi.com/sugar-commissioner-calls-for-digital-weighbridges-at-mills-amid-farmer-complaints/)
  - Flying squads are to run surprise checks on mill scales. — [ChiniMandi](https://www.chinimandi.com/?p=385645)
  - A panel was set up to probe weighing complaints. — [ChiniMandi](https://www.chinimandi.com/?p=364825)
  - Raju Shetti urged online state-run weighbridges at mills. — [ChiniMandi](https://www.chinimandi.com/?p=363548)
- **Existing government apps:**
  - The Commissionerate's Maha-US Nondani app registers cane. A planned farmer app to show FRP, cane crushed, payments and arrears was reported "in last phase of testing", and I found no confirmation that it launched. — [ChiniMandi](https://www.chinimandi.com/?p=192096); [ChiniMandi](https://www.chinimandi.com/?p=18170)
- **Cane-cutter advances (Koyta Khata):**
  - March 2025: 116 cutters were rescued from debt bondage. A Satara contractor had paid ₹51 lakh in advances to 110 couples. — [Newslaundry](https://www.newslaundry.com/2025/03/13/in-maharashtra-tribal-women-raped-held-captive-fir-filed-only-after-114-others-rescued)
  - Advance-led debt bondage is documented. — [Context/Thomson Reuters](https://www.context.news/climate-risks/indian-sugarcane-workers-face-debt-bondage-as-climate-change-bites); [Scroll](https://scroll.in/article/1043358/in-maharashtra-sugarcane-workers-suffer-debt-bondage-as-climate-change-ruins-crops)
  - **I found no 2026 news item** on cutter advances.

**Crowding (gh api, 15 Dec 2026)**
- "sugarcane harvest scheduling": 1 repository; "cane weighment": 2; "sugarcane cutter": 3.

### Candidates and council scores
**Kata-Tally (current pick): needs hardware.** It is a load-cell cane scale, so it is dropped under the new constraint.

1. **Tod-Kram: fair harvest-sequence and cutting tracker (recommended).**
   - **What it does:**
     - The mill's registered-cane list and plantation dates produce the prescribed cutting order.
     - Each farmer sees their queue position and the expected cutting week. A Sentinel-2 NDVI maturity proxy (AGT66008 angle) flags overdue plots.
     - Cutting-gang assignments are logged with photo and GPS from the phone, and any jump in the queue is shown publicly. This is the "khushali" problem.
     - A truck-to-crush timer estimates sugar loss (the AGT36001 wording).
     - A **slip-OCR module** reads the mill's weighment receipt and the private-weighbridge receipt, then computes the FRP due date, the 15% interest and the harvesting/transport deduction against the Commissionerate's published per-mill cost.
     - Marathi voice summaries are included.
   - **Data:** the Commissionerate's mill-wise cost list (published), Sentinel-2 via Copernicus or GEE, and simulated registration and queue data (state this openly).
   - **Scores:** J 9 (word-for-word fit to AGT36001; farmer impact 30%) · S 6 (compliance framing is safe with sugar-industry partners) · F 8 · O 7 · E 8 (Nanded Feb 2026, Kamble Oct 2026, Nov 2026 self-harvest order, ₹2,632 cr arrears) · A 8 (OCR, queue engine, NDVI and UI split cleanly across three agents) → **46**. With a −1 penalty for the risk that the 2027 set has no harvest-logistics statement: **45**.
2. **Kata-Slip: weighment and FRP reconciliation from photos (alternate).**
   - **What it does:** photograph the mill slip and a private-weighbridge slip. OCR reconciles the two, flags differences beyond the legal-metrology tolerance, and drafts the "unfair practice" complaint plus a 15% interest claim on late FRP.
   - **Scores:** J 8 (maps to AGT66001 transparency) · S 5 (mills-cheat framing is sensitive for the host) · F 9 · O 6 (receipt OCR is a common pattern) · E 8 · A 8 → **44**.
3. **Koyta Khata: cutter advance ledger (reserve).**
   - **Scores:** J 6 (labour side; "farmer impact" is a stretch) · S 4 · F 7 (Marathi ASR) · O 9 · E 6 (2025 rescue, no 2026 item) · A 7 → **39**.

### Inferences
- **Entering:** the event is fair for a software team. Two-thirds of the archive is software and the software drop is separate. The "HARDWARE" deliverable line looks generic, but an email to eesa.engg@somaiya.edu or aryan.lomte@somaiya.edu should confirm before 27 Dec that software-statement teams need no physical prototype. (The contacts are listed on the site footer.)
- **Abstract:** in the template's "hardware specification" section, write "None: Android phone camera/GPS + cloud". The Round 1 idea is not binding, so the abstract should pitch Tod-Kram in AGT36001 language to be ready to claim.
- **Schedule change:**
  - The software claim window opens **26 Jan 18:00**, only about 39 hours before the 28 Jan 09:00 start. In the base schedule, 26 Jan is a travel day to Mumbai.
  - Someone must be online with the paid, verified account at 18:00 on 26 Jan to claim first-come.
  - The 13 Jan hardware drop and any parts ordering are no longer needed.
  - The fee must still be paid between 7 and 18 Jan.
- **Abstract scoring:** the /50 Round 1 rubric is separate from the final's weights, and its line items sit in the template, which I did not open. Farmer impact at 30% is the sprint weighting. It is still a reason to make the abstract and video farmer-first.

### Gaps
- Whether software-statement teams must show a "hardware prototype". The page wording is ambiguous; email the organisers.
- The 2027 software statements are unknown until 26 Jan.
- The Round 1 rubric line items (/50).
- No 2026 source on cutter advances, and no Reddit or X evidence.
- The Nanded and Kamble items are cited from search snippets; the full articles were not opened.

---

## Q2. Hacksprint 3.0 (KAHE, Coimbatore, 5–6 Feb 2027): best software picks for WildVision and MedTech

### Takeaway
**Yes, enter.** The event fits a software team well:
- All five tracks can be built in software.
- The guidelines explicitly allow AI tools if the team can explain its implementation.
- The idea PPT is due 28 Dec.

**Aanai-Mesh (current pick): needs hardware.** It uses geophones and a 4G modem, so it is dropped.

The best software WildVision pick is **Aanai-Sanket**, a report-driven elephant alert system modelled on Chhattisgarh's Gajsanket, which runs without sensors. Its sightings come from anti-depredation squads and villagers' phones, and alerts go to registered households inside a geofenced buffer. **Vish-Path** (MedTech) ties on score, and its evidence is fresher after an Oct 2026 death in which a hospital allegedly failed to give anti-snake venom (ASV). Choose **Aanai-Sanket** for the dedicated track and the "Wow-Factor" judging factor, with **Vish-Path as the alternate**. If the team prefers lower crowding, swap them.

### Cited Findings
**Rules (carried, verified 15 Dec)**
- "AI-powered tools and platforms may be used to assist project development. However, participants must understand and be able to explain their implementation… Any pre-existing components must be disclosed." — [Guidelines](https://www.hacksprint.tech/guidelines)
- The WildVisionTech track covers "AI- and ML-powered solutions for wildlife conservation, anti-poaching intelligence, environmental monitoring, and biodiversity protection." — [Unstop](https://unstop.com/hackathons/hacksprint-30-karpagam-academy-of-higher-education-1778597)
- MedTech covers "diagnostics, remote healthcare, medical accessibility, patient monitoring, and improved healthcare delivery." — [Devfolio](https://hacksprint-3.devfolio.co/)
- Devfolio judging factors are "Technicality, Originality, Practicality, Aesthetics, Wow-Factor". Registration closes 28 Dec, 11:59 PM IST, and the build runs 5 Feb 08:00 to 6 Feb 20:00. — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3)
- No rule found requires hardware. Open Innovation lists "AI agents & agentic apps … Web3, FinTech". — [hacksprint.tech](https://www.hacksprint.tech/)

**Software elephant-alert precedent: Gajsanket (Chhattisgarh)**
- How it works:
  - Foot-patrol teams ("Hathi Mitra Dal") log herd GPS location, size, behaviour and damage in the open-source **ODK** app, offline with later sync.
  - It uses **no radio collars**.
  - A cloud server draws a **5–10 km buffer** and finds registered villages inside it.
  - Registered villagers get **automated voice calls, SMS and WhatsApp** alerts in Hindi.
- Reported outcomes (the project's own figures, not independently verified):
  - In Udanti-Sitanadi, conflict incidents fell from 445 (2022–23) to 107 (2024–25), with no human or elephant casualties for 21 months.
  - In Katghora, cases fell from 682 to 149.
  - About 60 lakh alerts had been sent by Sep 2025.
  - The project lead credits the app with only 20–30% of a 60–70% drop.
  - Cost: about ₹3 lakh to build, plus about ₹2 lakh per district per year.
- The page was updated 16 Jul 2026.
- [NITI Frontier Tech](https://frontiertech.niti.gov.in/story/gajsanket-how-ai-alerts-and-foot-patrols-ended-a-deadly-elephant-conflict-in-chhattisgarh/)

**Tamil Nadu evidence**
- In the Coimbatore division, elephants left the forest nearly 5,000 times in 10 months, with 690 crop raids and 10 deaths. A ranger said SMS and loudspeaker alerts "often backfired" (carried). — [DT Next/PTI](https://www.dtnext.in/news/tamilnadu/coimbatore-forest-officials-turn-to-ai-to-curb-rising-elephant-raids-851248)
- On 7 Dec 2026 a tusker killed a 56-year-old man riding home in Valparai. — [Nature World News](https://www.natureworldnews.com/articles/74311/20261208/tusker-kills-56-year-old-man-riding-home-his-motorcycle-valparai-near-kerala-border.htm)
- TN's AI deployment (2 Jan 2026) is camera-based (AI, ML and thermal) along the Madukkarai rail stretches, and is being extended to the Nilgiris. Alerts go to "local communities, train drivers, and forest teams". The article gives no outcome data. — [ThePrint/PTI](https://theprint.in/india/tamil-nadu-has-successfully-deployed-ai-tools-to-prevent-human-animal-conflicts-says-official/2816932)
- An NCF-run SMS alert service in Valparai has operated since 2011, reaching about 4,800 families according to the search summary of the National Geographic article. I did not open it. — [National Geographic](https://www.nationalgeographic.com/animals/article/151229-elephant-early-warning-text-system-india-tamil-nadu-conservation)
- TN recorded 43 human-wildlife conflict deaths in 2025 (carried). — [Lokmat Times](https://www.lokmattimes.com/national/human-wildlife-conflict-in-tn-leave-43-dead-in-2025-forest-land-encroachment-cited-as-main-cause/amp)
- The WII report "Human Elephant Conflict Tamil Nadu 2010–2025" names Coimbatore, Sathyamangalam, Gudalur, Hosur, Anamalai and Mudumalai as hotspots. — [WII PDF](https://wii.gov.in/uploads/media/pdf/documents/Human_Elephant_Conflict_Tamilnadu_2010_2025.pdf)

**Vish-Path evidence (updated)**
- **Oct 2026:** a 66-year-old died after a snakebite at a Tamil Nadu hospital and an inquiry was ordered. Relatives said no doctor was present and nurses did not give ASV when asked. — [Medical Dialogues](https://medicaldialogues.in/news/health/hospital-diagnostics/66-year-old-dies-after-snakebite-at-tamil-nadu-hospital-inquiry-ordered-181318)
- A DPH inspection found insufficient stock at certain PHCs and ordered 10 ASV vials per PHC. — [DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/ensure-adequacy-of-anti-rabies-anti-snake-venom-in-phcs-dph)
- Snakebite has been notifiable under the TN Public Health Act since Nov 2024. — [Business Standard](https://www.business-standard.com/health/tamil-nadu-govt-declares-snake-bite-as-notifiable-disease-in-the-state-124110801720_1.html)
- "Over 7,300 cases, only 13 deaths" (the year is unclear, probably 2024 or 2025). — [DT Next](https://www.dtnext.in/news/tamilnadu/snake-bites-over-7300-cases-only-13-deaths-in-tamil-nadu-795221)
- A minister says snakebite deaths have decreased, without figures in the snippet. — [DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/snakebite-deaths-have-decreased-says-minister-k-g-arunraj)

**Crowding (gh api, 15 Dec 2026)**
- "elephant alert": 119 repositories; "elephant conflict alert": 31; "antivenom stock": 4; "snakebite antivenom": 21.

### Candidates and council scores
1. **Aanai-Sanket: report-driven household elephant alerts for Coimbatore and Valparai (recommended).**
   - **What it does:**
     - Sightings come from an ODK-style form used by anti-depredation squads and from villager reports (Tamil voice note + GPS + photo). A classifier filters false or duplicate photos (for example, MegaDetector on the uploaded image).
     - Herd tracks feed a next-few-hours movement prediction trained on report history.
     - Alerts are geofenced: only households inside a dynamic buffer get a Tamil voice call or WhatsApp message. This answers the ranger's point that blanket SMS alerts backfired.
     - A dashboard for the range officer is included.
   - **Data:** simulated squad feed plus public DT Next incident points. The SMS and voice gateway runs in trial mode in the demo.
   - **Scores:** J 8 (WildVision; ML is real but lighter than seismic DSP) · S 5 · F 8 (software only) · O 6 (Gajsanket and NCF exist; 119 GitHub repos) · E 9 (7 Dec 2026 death, PTI counts, Gajsanket outcomes) · A 8 → **44**.
2. **Vish-Path: antivenom stock verification and patient routing for the Block Medical Officer (alternate).**
   - **What it does:** PHC staff ping ASV stock. Each notifiable bite report checks whether the receiving PHC had ASV and a doctor. Patients are routed to the nearest facility with both, and a compliance view shows stock against the 10-vial directive.
   - **Scores:** J 7 (MedTech access) · S 5 · F 9 · O 8 (4 GitHub repos) · E 8 (raised from 6 for the Oct 2026 death) · A 8 → **45**. A −1 penalty applies because the stock feed is simulated end to end, and the event judge earlier flagged the light ML ("the live-stock data is invented by the team"). That gives **44**.
3. Camera-trap triage, uploading images for species and poacher detection: a well-worn pattern, not scored in detail. Estimated at about 37, reserve only.

### Inferences
- The two picks tie at 44. Aanai-Sanket keeps the dedicated WildVision track and the council's earlier elephant evidence lead. Vish-Path is less crowded and needs no gateway.
- Write one PPT (due 28 Dec) for the primary pick. Hacksprint asks for a single idea.
- Frame Aanai-Sanket as "Gajsanket for Tamil Nadu", combining squad reports, villager reports and geofenced alerts. Credit the precedent openly, because originality judges will find it anyway.
- Removing the geophones also removes the 4–5 Jan parts order and the hardware builder's load in early February.

### Gaps
- Whether TN Forest Department squads already use an ODK-like reporting app. No source found.
- The 2026 TN snakebite totals.
- KAHE venue Wi-Fi.
- No Reddit or X user evidence (the search filter was not honoured).

---

## Q3. HackIndia Overdrive (Muthayammal EC, Rasipuram, 11–12 Feb 2027): software picks for AI Agents, Web3 and Open

### Takeaway
**Yes, a software team can enter, but it remains a backup.** Only one of the five tracks is hardware, and the problem statement is open.

- **Mutta-Kaval (current pick): needs hardware.** It is a shed-sensor build, so it is dropped.
- **OTP-Access** is already software, and its evidence is now stronger because of the Supreme Court and RBI accessibility-audit mandates. It becomes the **pick (44)**.
- **Mutta-Kaval-Soft** (weather API, a heat-plan model and a Tamil voice advisory) is the **alternate (40)**.

In the existing clash group, ImpactHack still holds the slot and HackIndia stays the fallback.

### Cited Findings
**Event rules (carried, verified 15 Dec)**
- Tracks:
  - Artificial Intelligence and AI Agents
  - Blockchain and Web3
  - DeepTech Innovation (including agriculture)
  - **Hardware, IoT and Embedded Systems**
  - Open Innovation
- The problem statement is "OPEN… Judges look for a working demo, a clear problem, and a team that can explain its choices."
- Judging covers innovation, technical implementation, real-world impact, UX, scalability and presentation.
- Registration requires a GitHub profile, a Sharp wallet address and a team repo. The event lists no sponsors and no prize pool.
- [hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)
- The FAQ says "all code must be written during the hackathon" and promises venue Wi-Fi. It says nothing on AI tools. — [hackindia.org/faq](https://hackindia.org/faq)

**OTP-Access evidence**
- Supreme Court, *Amar Jain v. Union of India* (April 2025): digital access is part of Article 21. Regulated entities must undergo **periodic accessibility audits by certified professionals** and involve persons with blindness in user acceptance testing (per search summary). — [Business Standard](https://www.business-standard.com/india-news/digital-access-is-a-right-sc-directs-kyc-changes-for-disabled-persons-125043001529_1.html)
- RBI followed with a 14 Aug 2025 circular and folded the requirement into its 28 Nov 2025 Responsible Business Conduct Directions (per search summary; I did not open the RBI primary text). — [Scroll](https://scroll.in/article/1082099/supreme-courts-e-kyc-ruling-is-legal-precedent-on-disability-access-meaningless)
- The Delhi HC sought responses from RBI, IIT Delhi and the Centre on a plea for digital-banking access guidelines for visually impaired users. — [Bar and Bench](https://www.barandbench.com/news/delhi-high-court-seeks-response-rbi-iit-delhi-central-government-plea-ensure-digital-banking-access-visually-impaired)
- A ThePrint feature covers the plea arguing that banking apps exclude disabled users (dated Feb 2026 per search summary). — [ThePrint](https://theprint.in/judiciary/for-the-disabled-indian-banking-services-are-riddled-with-exclusion-plea-in-delhi-hc-is-giving-them-a-voice/2679869)
- An IDR article (2026) asks "do banks account for persons with disabilities". — [IDR](https://idronline.org/article/diversity-inclusion/do-banks-account-for-persons-with-disabilities/)
- Crowding: "talkback audit" returns 13 GitHub repositories and "screen reader accessibility agent" returns 58 (gh api, 15 Dec 2026). Earlier, "talkback accessibility audit agent" returned 2 (carried).

**Poultry heat evidence (for a software heat plan)**
- In Namakkal, an estimated 90 lakh birds died from heat stress and egg output fell from 5 crore to 3.5 crore a day. This report is dated May 2024 (carried). — [DT Next](https://www.dtnext.in/news/tamilnadu/heavy-summer-showers-revive-egg-production-affected-due-to-intense-heat-787050)
- In May 2026, nearly 20 lakh poultry birds died from a heatwave in Andhra Pradesh's Godavari districts. — [Deccan Chronicle](https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/heatwave-kills-20-lakh-poultry-birds-in-godavari-districts-1958878)
- Crowding: "poultry heat stress" returns 3 GitHub repositories, none of which does day-ahead planning (gh api, 15 Dec 2026).

### Candidates and council scores
1. **OTP-Access: blind-user banking-app accessibility auditor agent (recommended).**
   - **What it does:** an agent drives an Android emulator through a banking app's login, OTP and CAPTCHA flow using TalkBack semantics, flags unlabeled controls, timeouts and inaccessible CAPTCHAs, and outputs an audit report mapped to the SC/RBI audit requirement.
   - **Scores:** J 7 (AI Agents track) · S 4 (no sponsors) · F 8 · O 8 · E 8 (raised from 6: SC ruling and RBI circular) · A 9 → **44**.
2. **Mutta-Kaval-Soft: day-ahead heat plan for layer sheds (alternate).**
   - **What it does:** pulls an Open-Meteo or IMD forecast, computes the shed temperature-humidity index and a mortality-risk score per farm, and produces an hourly plan (fan and fogger timing, feed shift to cooler hours, water additives). The plan is delivered as a Tamil voice call or WhatsApp message. Farmers can also log observations by voice.
   - **Scores:** J 7 (DeepTech agriculture; a local Namakkal hook, but no live sensor) · S 4 · F 8 · O 6 · E 7 (2024 Namakkal and May 2026 AP figures, nothing for 2026 in TN) · A 8 → **40**.
3. **Web3 track:** I found no software Web3 idea with evidence comparable to these two. An on-chain anchor for audit reports could be added to OTP-Access as an optional extra; it was not scored.

### Inferences
- **Event status:** the event is fair for software (four of five tracks). It still loses the 11–14 Feb slot to ImpactHack, so it remains a fallback.
- **OTP-Access reuse:** OTP-Access is also planned for Hack-Nation (27–28 Feb). If HackIndia is actually entered, the Hack-Nation build must be new code, as the earlier council note states.
- **Pitch framing:** pitch OTP-Access as an "SC/RBI-mandated accessibility audit, automated". This turns a "niche" topic into a compliance product.

### Gaps
- Primary text of the RBI 14 Aug 2025 circular (not opened).
- No 2026 Namakkal heat-loss figure.
- HackIndia's AI rule, prizes and sponsors are still unpublished.
- No Reddit or X evidence.

---

## Summary table

| Event | Old pick (hardware?) | Software pick | Score | Alternate | Score | Still enter? |
|---|---|---|---|---|---|---|
| Agri-Tech (KJSSE) | Kata-Tally (yes, scale) | **Tod-Kram** (harvest sequence + slip-OCR FRP) | 45 | Kata-Slip | 44 | **Yes.** Software statements 26 Jan 18:00. Confirm by email that no hardware prototype is needed |
| Hacksprint 3.0 | Aanai-Mesh (yes, geophones) | **Aanai-Sanket** (report-driven geofenced alerts) | 44 | Vish-Path | 44 | **Yes.** AI allowed, all tracks software-capable |
| HackIndia Overdrive | Mutta-Kaval (yes, shed sensors) | **OTP-Access** | 44 | Mutta-Kaval-Soft | 40 | Yes, as a fallback behind ImpactHack |
