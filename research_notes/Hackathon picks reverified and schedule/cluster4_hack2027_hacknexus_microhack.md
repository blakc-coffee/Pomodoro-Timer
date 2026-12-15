# Cluster 4: HACK 2027, HackNexus'27 and MICROHACK'27, re-verified (as of 15 Dec 2026)

Pages opened on 15 Dec 2026: the hack2027.in official site, Devfolio API (`hack2027`), Unstop v2 API (1823379, 1825823), Internshala listings for HackNexus'27 and MICROHACK'27, **the MICROHACK'27 official site microhack27.github.io, which is new**, PIB, DT Next, The420, Outlook Money, Free Press Journal and Trend Micro.

Pages I could not open: the MICROHACK Google registration form (needs a Google sign-in), Business Standard and ThePrint sewer-death pages (403 or empty), the Times of India golden-hour article (its inkl mirror returned only a stub), and The Wire (no text extracted). No kpriet.ac.in page for HackNexus came up in search. Reddit came up empty: a `site:reddit.com` search returned only news sites. I did not try x.com directly.

**Headline changes from the 15 Dec browser check:**
1. **MICROHACK now has an official site with a 10-item PS list** (microhack27.github.io): Easwari and Microchip logos, contact on the college domain eec.srmrmp.edu.in. Both picks map to official statements: PS 06 (BMS) and PS 07 (secure ECU + IDS).
2. **HACK 2027's official site (hack2027.in) confirms a ₹199 per person fee for shortlisted teams.** It also gives **team size 3–4**, six domains, problem statements released 1 Jan, PPT submission 1–20 Jan and the shortlist on 25 Jan.
3. **The HackNexus Internshala listing gives a 20 Jan registration deadline**, while Unstop (the payment platform) says 27 Jan 00:00 IST. Register by 20 Jan to be safe.
4. **None of the three events publishes any AI-tool policy.**

---

## Q1. HACK 2027 (SIMATS, Chennai): rounds, deadlines, AI policy, PS list, fee

### Takeaway
Register on Devfolio by **19 Jan 2027, 11:59 PM IST**. Problem statements come out on 1 Jan, and the Round 1 PPT is due on Devfolio between 1 and 20 Jan. The shortlist is announced 25 Jan. The 24-hour offline finale runs **18 Feb, 10:00 AM to 19 Feb, 10:00 AM IST**. The official site confirms a **₹199 per person fee for shortlisted teams only**, and teams must have **3–4 members**, so the trio fits. No PS list is published yet (it releases 1 Jan), and there is no AI-use rule.

### Cited Findings
- Organiser: Department of Sustainable Engineering, SIMATS Engineering. The organising committee and contacts (Arshath Ali A, Viswajith K) match the Unstop contacts, so the site is official. — [hack2027.in](https://hack2027.in/); [Unstop API](https://unstop.com/api/v2/public/competition/1823379?round_lang=1)
- Timeline on the official site:
  - registration open now on Devfolio
  - **1 Jan 2027: problem statement release**
  - **1–20 Jan 2027: Round 1 online PPT submission on Devfolio**
  - **25 Jan 2027: shortlist announced**
  - 18 Feb: opening ceremony and start of the 24-hour build
  - 19 Feb: final submission, evaluation and winners

  — [hack2027.in](https://hack2027.in/)
- Devfolio registration runs `reg_starts_at` 2026-11-22T10:45Z to `reg_ends_at` 2027-01-19T18:30Z, i.e. closing at **11:59 PM IST on 19 Jan**. The hackathon runs `starts_at` 2027-02-18T04:30Z to `ends_at` 2027-02-19T04:30Z, i.e. **10:00 AM IST 18 Feb to 10:00 AM IST 19 Feb**. Team min 2, max 4. 819 registered. — [Devfolio API](https://api.devfolio.co/api/hackathons/hack2027)
- Unstop closes registration on **20 Jan 2027, 8:00 PM IST** with team 2–4, no payment service and `region: hybrid`. Its text says "Teams register on Devfolio", the shortlist is the **top 60**, and joining the WhatsApp community is a "mandatory registration step". — [Unstop API](https://unstop.com/api/v2/public/competition/1823379?round_lang=1)
- Devfolio's description says **top 75 teams**. The PPT must cover "problem statement, proposed architecture, innovation, and feasibility" and is judged on "originality, technical depth, and real-world impact". In the finale, "Teams will prototype **from scratch**". — [Devfolio API](https://api.devfolio.co/api/hackathons/hack2027)
- **Fee:** "Free for Round 1. **₹199 per person for shortlisted teams (Round 2)**", paid after the 25 Jan shortlist. Devfolio and Unstop show no fee. — [hack2027.in](https://hack2027.in/)
- **Team size:** the official site says "Each team must have **3 to 4 members**" and allows inter-college teams. Devfolio and Unstop allow 2–4. — [hack2027.in](https://hack2027.in/)
- **Domains (six):** Web Development, App Development, Cybersecurity, AI/ML, Blockchain Technology, Open Innovation. The playbook listed only App Development and Cybersecurity, which is now out of date. — [hack2027.in](https://hack2027.in/)
- **Prizes:** a "₹2,00,000 prize pool" that "includes ₹20,000 Cash Prize · Perks & Credits". The FAQ gives **₹10,000 / ₹5,000 / ₹3,000** (₹18,000 total), which conflicts with the ₹20,000 figure. Sponsors: Tin Computer ($299 credits per team), Adaption AI ($1,250 credits), BeUnwrapd, Interview Cake, and **TryHackMe Premium for winners**. — [hack2027.in](https://hack2027.in/)
- **Judging (finale):** Innovation & Uniqueness, Technical Execution & Working Prototype, Impact & Feasibility, and Final Presentation/Pitch. A second list (Innovation, Technical Implementation, Problem Relevance, Practical Feasibility, Presentation) has all weights "To be confirmed". Devfolio's `judging_factors` field reads "Technicality, Originality, Practicality, Aesthetics, Wow-Factor", which is likely the platform default. — [hack2027.in](https://hack2027.in/); [Devfolio API](https://api.devfolio.co/api/hackathons/hack2027)
- **AI, pre-built code and internet:** the "Project Development" and "Code of Conduct" rules read "Official details will be published here once confirmed". No AI rule appears on any page. Internet and Wi-Fi are not mentioned. Participants bring their own laptops, chargers, extension box and college ID, and overnight accommodation is provided. — [hack2027.in](https://hack2027.in/)
- **No PS list is published** on the site, Devfolio or Unstop. The site's page JS holds only the timeline entry "Problem Statement Release – January 1, 2027". — [hack2027.in](https://hack2027.in/)

### Inferences
- **AI policy per round:** none for either round. Round 1 is a PPT; no rule bans AI-written slides, but write the content by hand anyway, because rules may still be added. Round 2's "prototype from scratch" means **no pre-built code**, though AI agents writing code live should be fine. Recheck the "Project Development" rule after 1 Jan and email simatshack2027@gmail.com to ask about AI tools and venue Wi-Fi. Bring a phone hotspot as backup for the agents.
- The trio is exactly at the official minimum of 3. If anyone drops out, they are ineligible under the site's rule.
- Budget ₹597 for three after shortlisting.
- The six domains widen the fit. APK-Sentry fits Cybersecurity, and Kavach fits App Development or Cybersecurity.

### Gaps
- The official PS text (due 1 Jan), the Round 1 PPT template, the exact time on 20 Jan for PPT submission (Devfolio registration closes on the 19th, and the site says PPTs run to the 20th), and the shortlist size (60 or 75).
- The prize conflict (₹20,000 vs ₹18,000).

---

## Q2. HACK 2027 picks: evidence and fit

### Takeaway
The evidence for APK-Sentry is strong and recent:
- Thanjavur, Feb 2026: a farmer lost ₹12.5 lakh through a fake RTO challan app.
- Coimbatore, Nov 2026: an engineer lost ₹1.44 lakh to a challan APK.
- Wedding-invite APK advisories from police in Indore (Feb 2026), Rajasthan and Maharashtra.
- A 12 Aug 2026 Rajya Sabha reply on fake e-challans.

For Kavach, the 1930 savings total is now **₹11,158 crore in 32.8 lakh complaints to 30 Jun 2026**, so update the old ₹8,189 crore figure. The "70–80% recovered within 2 hours" figure is only an operator claim from the Times of India, and I could not open the article. Neither pick can be matched to a PS until 1 Jan.

### Cited Findings
- **Thanjavur:** a farmer was cheated of ₹12.50 lakh through a fake RTO mobile app after an unpaid helmet fine. The first debit was ₹2 lakh on 2 Feb. The article is dated **4 Feb 2026**. — [DT Next](https://www.dtnext.in/news/tamilnadu/thanjavur-farmer-loses-rs-125-lakh-to-rto-challan-scam)
- **Coimbatore:** a 30-year-old engineer near Karumathampatti lost ₹1,44,525 in four credit-card transactions after installing a fake red-signal challan APK from an SMS link. The complaint was reported 24 Nov 2026, and the article notes earlier similar Coimbatore cases. — [The420](https://the420.in/?p=145280)
- **Indore wedding invites:** the Indore Police Crime Branch advisory says digital invitation cards from unknown numbers "contain links or APK files, which, once clicked, can lead to hacking of mobile phones, theft of personal data, or financial fraud". Dated 7 Feb 2026. — [Free Press Journal](https://www.freepressjournal.in/indore/indore-news-police-issue-alert-on-wedding-invitation-scam-using-apk-files)
- Rajasthan police have also warned about wedding-invite APKs. — [ThePrint](https://theprint.in/india/rajasthan-police-warns-against-scams-through-wedding-invites-on-whatsapp/2914411/) (search snippet; not opened)
- Maharashtra Cyber has a similar warning. — [FPJ](https://www.freepressjournal.in/amp/mumbai/maharashtra-cyber-police-warn-citizens-of-wedding-invitation-scam-leading-to-malware-financial-losses-check-details) (snippet)
- **Parliament:** in a written Rajya Sabha reply on **12 Aug 2026** to Neeraj Dangi's question on fake e-challans, MoS Bandi Sanjay Kumar said NCRB keeps no separate e-challan fraud data. He said "more than Rs 11,158 crore has been saved in more than 3.28 million complaints till June 30, 2026" (CFCFRMS). — [Outlook Money](https://www.outlookmoney.com/retirement/cyber-fraud-rs-11158-crore-saved-across-328-million-complaints-how-to-report-financial-fraud-on-cybercrime-portal) (secondary report of the reply; the PIB or Rajya Sabha text was not opened)
- The earlier figure was ₹8,189 crore saved in 23.61 lakh complaints to 31 Dec 2025 (Rajya Sabha, Feb 2026). — [NewsDrum/PTI](https://www.newsdrum.in/national/rs-8189-crore-saved-from-cyber-criminals-between-2021-and-2025-govt-in-rajya-sabha-11076183) (snippet)
- **Golden hour:** the Times of India, via inkl, reports 1930 operators claiming a "70–80% success rate if reported within the first two hours" against 15–20% after. — [inkl/TOI](https://www.inkl.com/news/cyber-conned-don-t-miss-golden-hour) (search snippet only; the page could not be fully opened)
- West Bengal's IT CoE has issued a "Golden Hour" advisory PDF. — [cscoe.itewb.gov.in](https://cscoe.itewb.gov.in/upload/advisory-n/Advisory%20_Golden%20Hour_V1.pdf) (not opened)
- Hyderabad: golden-hour reporting recovered ₹6.23 lakh **in APK scam cases**, a direct link between the two picks. — [NewsMeter](https://newsmeter.in/crime/golden-hour-reporting-helps-hyderabad-victims-get-back-623-l-in-apk-scam-cases-759699) (snippet)

### Inferences
- **Change the evidence slides:** replace ₹8,189 crore with ₹11,158 crore (to 30 Jun 2026), add the Coimbatore Nov 2026 and Thanjavur Feb 2026 cases, and label 70–80% as an "operator claim (TOI)".
- **A sharper alternative: "Kavach-APK Responder", which merges both picks.** It is one product for the moment after a stealer APK has been installed. First, triage the APK: what it steals and its C2 (from APK-Sentry). Second, guide the lockdown: uninstall, revoke SMS and accessibility access, change the bank-linked number. Third, run the golden-hour freeze pack: parse bank SMS for UTRs and pre-fill NCRP and the 1930 call (from Kavach). The Hyderabad APK and golden-hour story shows the chain is real. It fits Cybersecurity and also App Development, so it survives whatever PS lands on 1 Jan.

### Council scores (1–10)
| Criterion | APK-Sentry | Kavach Golden-Hour | Alt: Kavach-APK Responder |
|---|---|---|---|
| Event judge | 7: Cybersecurity is an official domain; PS unknown until 1 Jan; "technical execution and working prototype" suits a pipeline demo | 7: App Development or Cybersecurity; strong impact story | 8: covers two domains and scores on impact plus technical depth |
| Sponsor | 6: TryHackMe (cyber) is a winner sponsor; Adaption credits | 5: no fintech sponsor | 6: as APK-Sentry |
| Feasibility | 8: pure software; harmless self-built APKs | 8: SMS parser and forms | 7: wider scope; must cut to an MVP |
| Originality | 6: APK scanners are common; the C2 and takedown angle lifts it | 7: few teams model the response window | 8: detection plus recovery in one flow is rare |
| User evidence | 8: TN cases Feb and Nov 2026, multi-state wedding-APK advisories, RS reply Aug 2026 | 7: ₹11,158 cr official; golden-hour % is an operator claim | 8: the Hyderabad APK and golden-hour recoveries link the two |
| AI-workflow fit | 8: clean modules (analyser, C2 extractor, bot, report); no AI ban; "from scratch" so no pre-built code | 8: parser, timeline, form and TTS modules | 8: two sub-teams map to agents |
| **Total /60** | **43** | **42** | **45** |

### Gaps
- Official PS text (1 Jan). No Reddit threads were found; `site:reddit.com` returned only news. x.com was not tried.
- The primary Rajya Sabha text for the 12 Aug 2026 reply was not opened.

---

## Q3. HackNexus'27 (KPRIET, Coimbatore): rounds, deadlines, AI policy, themes

### Takeaway
There is a single round, the 24-hour offline build from **5 Feb, 10:00 AM to 6 Feb, 10:00 AM IST**. Neither listing shows a screening round. The fee is **₹599 per person, required at Unstop registration** (₹1,797 for three, paid by the team leader in one payment). Deadlines conflict: Unstop says **27 Jan 00:00 IST** (end of 26 Jan), but Internshala says **20 Jan**, so finish by 20 Jan. There is no PS list (six themes only) and no AI rule. Hardware teams must bring all their own components, and each team gets one power socket.

### Cited Findings
- Unstop: registration 24 Nov 2026 to **27 Jan 2027 00:00 IST**. Team 2–4, students (engineering or any). `payment_services: [{"required":1,"amount":599}]`, and the text says "Registration Fee: ₹599 per person". Prizes ₹10,000 / ₹7,500 / ₹5,000 plus "The best work gets an internship offer". Dates 5–6 Feb 2027, offline at KPRIET. Organised by the Department of AI & DS with the ACM Student Chapter. No rounds listed (`rounds: []`). — [Unstop API](https://unstop.com/api/v2/public/competition/1825823?round_lang=1); [Unstop page](https://unstop.com/hackathons/hacknexus27-kpr-institution-of-engineering-and-technology-1825823)
- **Themes:** AI & ML, Cybersecurity, Industry 4.0 & 5.0, MedTech, Robotics & Automation, Open Innovation. — [Unstop API](https://unstop.com/api/v2/public/competition/1825823?round_lang=1)
- Internshala gives:
  - "Hackathon Begins: 5 February 2027, 10:00 AM IST; Ends: 6 February 2027, 10:00 AM IST"
  - "**Registration Deadline: 20 January 2027**" (schema `registrationDeadline` 2027-01-20)
  - "The team leader must pay the registration fee for all members in a single payment"
  - "Teams working on hardware or IoT projects **must bring their own components, microcontrollers, sensors**"
  - "one power socket"
  - meals provided: lunch and dinner on 5 Feb, breakfast on 6 Feb

  — [Internshala](https://internshala.com/competitions/hacknexus-27-hackathon/)
- Aggregators conflict: Internshala says 20 Jan, Eventory and HackathonRadar say 26 Jan, Techsnap says 27 Jan. — [web search summary of knowafest/eventory/techsnap](https://www.knowafest.com/event/hacknexus27) (aggregators; not authoritative)
- **AI policy, pre-built code and internet:** none stated on Unstop or Internshala. — same sources
- No judging criteria are published. — same sources

### Inferences
- Treat **20 Jan** as the binding deadline (the earliest official-looking listing). Unstop will likely accept payments until 26 Jan.
- The Hacksprint decision rule still works: Hacksprint's shortlist is **5 Jan, 5:00 PM** per the 15 Dec browser check (not 4 Jan), well before 20 Jan.
- Bring a power strip, all parts and a hotspot. No internet guarantee is stated.

### Gaps
- No kpriet.ac.in page was found. Whether internet is available, the judging rubric, and the internship company are all unknown.

---

## Q4. HackNexus picks: Modbus-Guard (Indian PLC incident gap) and Vayu-Probe (sewer deaths)

### Takeaway
- **Modbus-Guard: still no documented attack on PLCs or Modbus at an Indian factory.**
  - The Indian cases found are IT-side only: the Kudankulam admin network (2019) and Polycab ransomware (2023), both from an unsourced vendor blog.
  - A CERT-In PLC advisory exists, but it covers JTEKT PLC vulnerabilities and dates from July 2022.
  - The strongest current hook is the **2026 active PLC-targeting campaign**: Rockwell, then Siemens and Schneider; traffic observed on **port 502 (Modbus TCP)**; the advisory was updated in July 2026.
  - Reframe the pitch as "global campaigns now scan Modbus/502, and MSME floors have zero visibility", not "Indian factories are being hit".
- **Vayu-Probe's evidence is now official:** a PIB release on a written Lok Sabha reply (21 Jul 2026) reports **332 sanitation workers died in hazardous sewer and septic-tank cleaning in 18 States and UTs between 1 Jan 2021 and 30 Jun 2026**, with 193 FIRs in five years, and "no separate evaluation" of mechanised cleaning.

### Cited Findings
- **PIB, 21 Jul 2026** (written Lok Sabha reply by MoS Ramdas Athawale to Dr D Ravi Kumar, a Tamil Nadu MP): "as per information received from the National Commission for Safai Karamcharis (NCSK), **332 sanitation workers lost their lives in 18 States and Union Territories**, while undertaking hazardous cleaning of sewers and septic tanks during the period from 1 January 2021 to 30 June 2026". "193 First Information Reports (FIRs) have been registered during the last five years". "No separate evaluation has been undertaken regarding the implementation of mechanised sewer cleaning". — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2287317)
- A later reply reportedly gives **498 deaths from 1 Jan 2019 to 30 Jun 2026**, in answer to Rahul Gandhi. — [Business Standard](https://www.business-standard.com/india-news/sanitation-workers-sewer-septic-tank-deaths-since-2019-126080500881_1.html) (snippet only; returned 403)
- An earlier series gave 622 deaths since 2017. — [The Wire](https://m.thewire.in/article/caste/622-sanitation-workers-have-died-since-2017-govt-tells-lok-sabha-52-families-never-got-compensated) (snippet)
- Activists dispute the counts and cite 593 deaths since 2021. — [Outlook](https://www.outlookindia.com/national/indias-sewer-death-crisis-why-fatalities-dont-count-as-manual-scavenging) (snippet)
- **ICS, 2026:** traffic tied to an ongoing PLC-targeting campaign was seen on ports 22, 102, **502 (Modbus TCP)**, 2222 and 44818. "None of that traffic depends on a software bug". The original advisory scope was Rockwell CompactLogix and Micro850, widened in the July update to Schneider and Siemens. The campaign is contrasted with the 2023 CyberAv3ngers compromise of 75+ Unitronics PLCs. — [Trend Micro](https://www.trendmicro.com/en_us/research/26/g/plc-exploitation.html)
- Siemens updated its advisory on 28 Jul 2026 to name the S7-1200 as a target. — [Siemens ProductCERT](https://cert-portal.siemens.com/productcert/html/ssb-104599.html) (snippet)
- **CERT-In and PLCs:** an article on a CERT-In advisory about "High" flaws in 17 JTEKT PLC types is dated **6 Jul 2022**, so it is old and covers vulnerabilities, not an incident. — [The420](https://the420.in/?p=134267)
- A vendor blog lists "10 incidents" for Indian manufacturing. The only Indian ones are Kudankulam 2019 ("no OT systems were compromised") and Polycab 2023 (IT ransomware), and it gives **no per-incident sources**. — [ogma.in](https://ogma.in/blog/ot-ics-cyberattacks-indian-manufacturing-defence-guide)
- FrostyGoop (Jan 2024) sent Modbus TCP commands to heating controllers in Lviv. This is a real Modbus attack, but not in India. — [ogma.in](https://ogma.in/blog/ot-ics-cyberattacks-indian-manufacturing-defence-guide) (unsourced there; widely reported elsewhere)

### Inferences
- **Modbus-Guard reframe:** open with FrostyGoop (Modbus TCP was the weapon) and the 2026 campaign scanning port 502. Then say plainly: "India has no public OT incident reporting. CERT-In's PLC advisories exist, and Polycab shows Indian manufacturers are targeted on the IT side, one flat network away from the floor." That is honest and still persuasive.
- **A sharper alternative: "Setpoint-Witness".** It keeps the same hardware and modules, but the pitch becomes a tamper-evident audit and anomaly model for every PLC setpoint change, covering operator mistakes as well as attacks. Quality failures from wrong setpoints are a common pain, so the pitch does not depend on an attack story that cannot be sourced. It fits Industry 4.0 and AI/ML, which matter to an AI & DS panel. Evidence for setpoint-error losses was not researched, so it is still a gap.
- **Cross-event synergy:** MICROHACK's **PS 05 "Motor Sensor Data Acquisition and Monitoring Using Industrial Communication Protocols"** and **PS 04 "Secure Wireless Access Control for IoT Devices"** are close to Modbus-Guard. The bench from HackNexus (5–6 Feb) could become MICROHACK practice. Code must still be rewritten if either event requires from-scratch builds.
- Vayu-Probe: the MP who asked the question is from Tamil Nadu (Villupuram), which gives local relevance. A per-state figure for Tamil Nadu was not in the PIB release.

### Council scores (1–10)
| Criterion | Modbus-Guard | Vayu-Probe | Alt: Setpoint-Witness |
|---|---|---|---|
| Event judge | 7: Cybersecurity × Industry 4.0; the AI & DS panel gets an anomaly model | 6: Robotics & Automation or Open Innovation; ML is thin | 7: Industry 4.0 plus AI/ML |
| Sponsor | 5: internship company unknown | 4: none evident | 5 |
| Feasibility | 7: ESP32, Pi and motor; must bring all parts; one socket | 5: gas sensors need burn-in; probe mechanics | 7: same bench |
| Originality | 5: Modbus IDS on CIC datasets is a common student project | 8: rare | 6 |
| User evidence | 4: no Indian PLC incident; global 2026 campaign on port 502 | 9: official 332 deaths (PIB, Jul 2026) | 3: not researched |
| AI-workflow fit | 8: simulated PLC (pymodbus) before hardware; clean modules; no AI rule | 6: hardware-bound; mocks possible | 8 |
| **Total /60** | **36** | **38** | **36** |

On the numbers, Vayu-Probe now edges ahead because its evidence is official. Modbus-Guard stays the easier build. Pick on the team's feasibility confidence for the gas sensors.

### Gaps
- No Indian PLC or Modbus attack was found in any source. A Tamil Nadu breakdown of sewer deaths was not found, and the 498-death reply could not be opened. No Reddit or X evidence was gathered for either pick.

---

## Q5. MICROHACK'27 (Microchip CEEI, SRM Easwari): official page, dates, PS list, hardware

### Takeaway
**An official site now exists: microhack27.github.io.** It carries the Easwari and Microchip logos, contacts microchip.coe@eec.srmrmp.edu.in, and links to srmeaswari.ac.in. It confirms:
- registration opens 10 Nov 2026 and **closes 23 Jan 2027** (no time given)
- the **36-hour hackathon is on 25 Feb 2027**
- **winners are announced 27 Feb 2027**
- **ten published PS** in three tracks, including **PS 06 "Intelligent Battery Management System for Electric Vehicles"** and **PS 07 "Secure Automotive ECU and In-Vehicle Intrusion Detection System"**

The site banner still says "Registrations open soon" and the FAQ says "The official registration form will be connected by the organizers". Its script already points to a Google Form, which needs a sign-in. Fee is free (Internshala), teams are 2–4, and the venue is Geetham Auditorium. There is no AI rule, no round structure beyond the hackathon, and no cash prize (Microchip dev kits).

### Cited Findings
- Official site text:
  - "MICROHACK'27 NATIONAL LEVEL 36 HOURS HACKATHON by Centre for Edge and Embedded Intelligence"
  - the centre was "inaugurated on 5th September 2026"
  - dates: 10 Nov 2026 registration starts; **23 Jan 2027 registration closes**; **25 Feb 2027 36-hour hackathon**; **27 Feb 2027 winners announcement**
  - prizes: winner and runner-up "Recognition and exciting prizes"; "Prize details and eligibility will be announced"
  - contacts: 9840819389 / 9962366414, microchip.coe@eec.srmrmp.edu.in

  — [microhack27.github.io](https://microhack27.github.io/)
- **Official PS list:**
  - **Track 01, Industry 5.0 & Smart Manufacturing:** PS 01 Intelligent Predictive Maintenance for Industrial Assets; PS 02 Intelligent Autonomous Mobile Robot for Safe Human-Machine Collaboration; PS 03 Industrial IoT-Based Smart Home Appliance Automation and Access Control; PS 04 Secure Wireless Access Control for IoT Devices.
  - **Track 02, Automotive Embedded Systems:** PS 05 Motor Sensor Data Acquisition and Monitoring Using Industrial Communication Protocols; **PS 06 Intelligent Battery Management System for Electric Vehicles**; **PS 07 Secure Automotive ECU and In-Vehicle Intrusion Detection System**; PS 08 Smart Energy Meter, Power Quality and Environmental Monitoring System.
  - **Track 03, Medical Imaging & Intelligent Healthcare Systems:** PS 09 Isolated Fault Detection in Automated Medical Systems; PS 10 Wearable Health and Activity Monitoring System.
  - Only titles are given, with no detailed descriptions.

  — [microhack27.github.io](https://microhack27.github.io/)
- The FAQ still lists older tracks: "AI and Machine Learning, IoT and Embedded Systems, and Cybersecurity are currently featured". This is inconsistent with the PS tracks above. — [microhack27.github.io](https://microhack27.github.io/)
- The registration link in the site's script is a Google Form (`https://docs.google.com/forms/d/e/1FAIpQLSdKbUGo10ZdioGiEhTazxgl5JbF2qxyC5CixQR0mYnGfbqOoQ/viewform`). It redirected to a Google sign-in, so the fields could not be read. — [script.js](https://microhack27.github.io/script.js)
- Internshala (published 7 Dec 2026) says:
  - organiser "MICROCHIP – Centre for Edge and Embedded Intelligence, SRM Easwari Engineering College"; offline; **Geetham Auditorium**, Easwari Engineering College, Chennai
  - **2–4 members; Registration Fee: Free**
  - "Teams are required to develop and demonstrate a **working prototype**"
  - "Projects should focus on embedded systems, edge computing, AI/ML, sensors"
  - award: Microchip Development Kits
  - schema `endDate` 2027-02-26

  — [Internshala](https://internshala.com/competitions/microhack-27-national-hackathon/)
- **AI policy, pre-built code, internet and judging:** none stated on either page. — [microhack27.github.io](https://microhack27.github.io/); [Internshala](https://internshala.com/competitions/microhack-27-national-hackathon/)
- **Microchip hardware availability in India:**
  - EV97U97A dsPIC33C Touch-CAN-LIN Curiosity (CAN-FD; dsPIC33CK1024MP710): about ₹6,082 on Mouser India, 6 in stock
  - DM330030 dsPIC33CK Curiosity: about ₹4,941 on Mouser India, 56 in stock (DigiKey India shows a 12-week lead time)
  - EV88G73A dsPIC33CK Curiosity Nano: about ₹950
  - EV74H48A dsPIC33A/PIC32A Curiosity with a CAN-FD circuit: about ₹12,085 on Tanotis
  - PIC32MZEF Curiosity 2.0: 25 in stock on Mouser India, price not seen

  — [Mouser India](https://www.mouser.in/en/c/embedded-solutions/engineering-tools/embedded-processor-development-kits/development-boards-kits-pic-dspic/?pg=3); [DigiKey India](https://www.digikey.in/en/products/detail/microchip-technology/DM330030/10270366); [Tanotis](https://www.tanotis.com/products/microchip-ev74h48a-curiosity-platform-development-board-dspic33a-pic32a-32bit); [Microchip EV97U97A](https://microchip.com/en-us/development-tool/EV97U97A) (prices from search snippets; confirm before ordering)

### Inferences
- The microhack27.github.io site counts as official. It is run by the organising centre, uses the college email domain and matches the Internshala details. It is hosted on GitHub Pages rather than the college domain, so the report should call it "official event site (GitHub Pages, college contact)".
- The "registrations open soon" banner versus the form already wired in the script suggests the form is live or about to be. Register as soon as it opens, aim for 20 Jan, and call or email the centre if it is still closed by 5 Jan.
- Order Microchip boards in **December**. DigiKey's 12-week lead time on some parts means overseas back-orders would miss 25 Feb, so buy only what Mouser India shows in stock. Probably buy 2× EV97U97A, or Curiosity Nanos plus MCP2562FD transceivers.
- MICROHACK is 6 days after the HACK 2027 finale (19 Feb).

### Gaps
- No detailed PS text or judging criteria, no start time on 25 Feb, no fields from the registration form, and no AI or pre-built-code rule.
- The SRM Easwari college site (srmeaswari.ac.in) was not searched for a news post. No LinkedIn or Instagram post was found.

---

## Q6. MICROHACK picks: CAN-Guard (PS 07) and Swap-Ledger BMS (PS 06)

### Takeaway
Both picks now map **exactly** to official PS titles: CAN-Guard to PS 07 "Secure Automotive ECU and In-Vehicle IDS", and Swap-Ledger to PS 06 "Intelligent BMS for EVs". That is the biggest improvement in this cluster. Fit is no longer a risk. The remaining risks are hardware lead time and the evidence slides, since automotive CAN-attack and swap-abuse evidence was not re-researched this round.

### Cited Findings
- PS 06 and PS 07 titles are as listed. — [microhack27.github.io](https://microhack27.github.io/)
- "Working prototype" is required, with a focus on embedded, edge and AI/ML. — [Internshala](https://internshala.com/competitions/microhack-27-national-hackathon/)
- Microchip CAN-FD Curiosity boards are buyable in India (prices above). — [Mouser India](https://www.mouser.in/en/c/embedded-solutions/engineering-tools/embedded-processor-development-kits/development-boards-kits-pic-dspic/?pg=3)

### Inferences
- Build CAN-Guard on Microchip silicon, because sponsor appeal depends on it: a dsPIC33C (EV97U97A) as an ECU node, an MCP2562FD transceiver, and an ATECC608 for MAC keys. Run the voltage-fingerprint ADC on the dsPIC, which has a fast ADC, rather than on an ESP32.
- **Alternative: PS 05 "Motor-Bus Sentinel".** Do Modbus RTU/TCP motor data acquisition on a dsPIC, add edge anomaly detection, and reuse the Modbus-Guard know-how from HackNexus. It is more feasible and uses parts the team already has. Its originality and evidence are lower.

### Council scores (1–10)
| Criterion | CAN-Guard (PS 07) | Swap-Ledger BMS (PS 06) | Alt: Motor-Bus Sentinel (PS 05) |
|---|---|---|---|
| Event judge | 9: exact PS title match; working embedded prototype | 8: exact PS match; "intelligent" needs an on-MCU model | 7: exact match, but a less ambitious answer |
| Sponsor | 9: dsPIC33C, MCP2562FD, ATECC608 are all Microchip | 8: ATECC608 plus Microchip MCU | 7: dsPIC plus industrial comms |
| Feasibility | 6: analogue fingerprinting needs a good ADC and a scope; boards need ordering now | 6: simulated pack (no Li-ion on bench); pulse-resistance test is hard | 8: reuses the HackNexus bench |
| Originality | 7: fingerprinting is known in research but rare at student hackathons; a timing-only IDS is crowded | 8: the swap-abuse log is novel | 5 |
| User evidence | 5: not re-researched this round | 4: swap-abuse evidence not found | 4: not researched |
| AI-workflow fit | 7: a CAN simulator (python-can, vcan) allows parallel work before hardware; no AI rule | 7: a pack simulator allows mocks | 8 |
| **Total /60** | **43** | **41** | **39** |

### Gaps
- Real-world evidence for CAN spoofing in Indian vehicles and for abuse of swapped packs was not gathered this round. Reddit and X were not searched for these.
