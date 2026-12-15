# Cluster 3: DevQuest 2027, Hackverse'27, Hackcelerate '27 (rules, rounds, AI policy, picks, council scores)

Checked 15 Dec 2026. Official pages were rendered with Playwright, with the browser set to Asia/Kolkata (IST). The MastryHub page shows times in the viewer's timezone, so a UTC render gives different numbers. The Devfolio API was read raw. Only official pages count as confirmed: MastryHub event page, hackverse2027.vercel.app (and its mirror nextgen2027.vercel.app), hackcelerate.org, and the Devfolio API.

## Q1. DevQuest 2027 (CMR University x MastryHub, Bengaluru): rounds, deadlines, AI policy, rules

### Takeaway
Confirmed. There is one free online idea round on MastryHub (closes **10 Jan 2027, 11:59 PM IST**), then a 30-hour on-campus build. Hacking runs **22 Jan, 11:30 AM IST to 23 Jan, 5:00 PM IST**. AI tools are not mentioned anywhere, but **all project code must be written during the 30 hours**. Open-source libraries, APIs and pre-trained models are allowed with credit, and Wi-Fi is provided. Correction: in IST the fee window is **14–17 Jan**, not 13–17 Jan. "13 Jan" came from reading the page in UTC.

### Cited Findings
- Two rounds: "an online submission round, then a 30-hour offline hackathon at CMR University, Bengaluru, on 22–23 January 2027" — [MastryHub FAQ](https://mastryhub.com/event/devquest-cmru)
- **Round 1 (online):** "Form a team of 2 to 5, register on MastryHub and submit your idea against a track. Entry is free." Registration and the Round 1 Submission node both run **7 Dec 2026, 3:30 PM → 10 Jan 2027, 11:59 PM IST**. The exact form fields (PPT, abstract or video) sit behind sign-in and could not be read. — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Fee payment:** 14 Jan 12:00 AM to 17 Jan 11:59 PM IST, ₹250 per shortlisted participant. **Confirm attendance:** 18–20 Jan IST. **Check-in:** 22 Jan, 9:00 AM IST. (The same page rendered in UTC shows "Jan 13–17, 6:30 PM → 6:29 PM", which is where "13–17" came from.) — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Round 2 schedule (IST):** registration 9:00–10:30 AM; opening ceremony ("keynote, rules, tracks and judging format") 10:30–11:30 AM; **hacking begins 11:30 AM, 22 Jan**; mentor round 2:30–4:30 PM; checkpoint 1 8:00 PM to midnight. The event ends **23 Jan, 5:00 PM IST** (schema.org endDate 2027-01-23T11:30Z). — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Final submission checklist** ("Resources & Guidelines"): code repository (GitHub/GitLab), documentation (README), **demo video**, **pitch deck**, live project link. The "Evaluation Criteria" section is **empty**, so no rubric is published. — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Code rule:** "All project code must be written during the 30 hours. Open-source libraries, APIs and pre-trained models are allowed, with credit." — [MastryHub FAQ](https://mastryhub.com/event/devquest-cmru)
- **Internet:** "Every team gets power and Wi-Fi… Teams build on campus overnight." — [MastryHub FAQ](https://mastryhub.com/event/devquest-cmru)
- **Eligibility:** college students from anywhere in India, any degree, year or branch. Teams 2–5. "Each person can be part of only one team." Travel is not covered. Bring a college ID, a government photo ID and **your own components for the Hardware track**. Maximum capacity is 300 attendees (schema.org). — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Tracks (verbatim summary):**
  - **AI & Open Innovation:** "AI agents, copilots, computer vision, NLP and predictive systems", plus an open lane for any domain.
  - **Web3 & Blockchain:** "Build onchain with Ethereum: decentralised apps, smart contracts, digital identity, payments and transparent systems", with an ETH Scholar session.
  - **Hardware Innovation:** "IoT, robotics, embedded systems, sensors, wearables and connected devices."
  — [MastryHub](https://mastryhub.com/event/devquest-cmru)
- **Prize:** ₹2,00,000 pool split ₹1,00,000 / ₹60,000 / ₹40,000 (overall "Grand Prize", no per-track prizes). **Venue:** CMR University Lakeside Campus, Chagalahatti. **Contact:** Shivanand Reddy, sivananda.l@cmr.edu.in. — [MastryHub](https://mastryhub.com/event/devquest-cmru)

### Inferences
- **AI policy per round.** Round 1: no rule on AI-written idea text, and no disclosure rule. Round 2: AI coding agents are not banned. "Pre-trained models allowed, with credit" suggests the organisers are AI-tolerant. Agents must not generate project code before 11:30 AM on 22 Jan. Specs, interface contracts, the deck outline and purchased hardware can be prepared in advance. Mocks and simulators count as code and must be written on site. Add a short "AI tools used" line to the README to be safe.
- The final judging needs a demo video and a deck, so budget the last 2–3 hours of the 29.5-hour clock for them.

### Gaps
- The Round 1 form fields (deck, abstract length, video) and the shortlist date could not be read: they sit behind MastryHub sign-in.
- No judging rubric is published. No AI-specific rule exists on any official page.

## Q2. DevQuest picks: JalAudit and Fix-Escrow (evidence, fit, alternatives, scores)

### Takeaway
**JalAudit** fits the Hardware track. Tanker price-cap breaches are well documented, but short delivery itself has only anecdotal support, and at least one GitHub repo already does "tanker delivery verification". **Fix-Escrow still has no evidence** that residents pay contractors for small repairs. I found adjacent material only (RWA fund-misuse FIRs and court cases on reimbursing repairs). Replace it with **Deposit-Proof**: a rental-deposit escrow with photo-attested condition reports. Its Bengaluru pain is heavily reported in 2025–2026. If topic-reuse rules block that, use **Society-Spend Ledger**.

### Cited Findings
**JalAudit: evidence**
- The 2024 district cap set 12,000 L at ₹1,200, 8,000 L at ₹850 and 6,000 L at ₹750, for trips under 10 km — [TNM](https://thenewsminute.com/amp/story/karnataka/bengaluru-district-administration-introduces-fixed-rates-for-water-tankers); [DH](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-government-caps-water-tanker-prices-in-the-city-2926362)
- "Despite price cap, water continues to cost over ₹2,000 per tanker load" — [The Hindu via PressReader, 14 Mar 2024](https://www.pressreader.com/india/the-hindu-international-9BN2/20240314/281676849885283)
- Prices surged up to ₹2,850 — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fbengaluru-water-crisis-scarcity-worsens-tanker-prices-surge-up-to-rs-2850-2913143)
- In Whitefield, March 2025 prices ranged from ₹1,400 to ₹2,200 depending on source — [Asianet Newsable](https://newsable.asianetnews.com/amp/karnataka-news/karnataka-scorching-heat-and-soaring-water-prices-bengaluru-residents-grapple-with-tanker-dependency-anr-stb4xt)
- **Short delivery (the core claim):** a water consultant says some tankers "bring in less amounts of water but still charge for the entire tank", and suppliers divert loads to higher bidders (Bellandur) — [The News Minute](https://www.thenewsminute.com/karnataka/amid-water-crisis-residents-bengaluru-s-bellandur-struggle-against-tanker-mafia-98082). An advocacy wiki claims tankers arrive 1,000–1,500 L short with "no calibrated meter, no receipt". It is low-trust and unverified — [RTI wiki](https://righttoinformation.wiki/water-tanker-mafia-scam-refund-india)
- **Not verified:** the "₹1,290 per 12 KL Sanchari Cauvery cap" in ps_verified.json. I found no official BWSSB page for it in this pass.
- **Crowding:** a GitHub search for "tanker delivery verification" returns 5 repos, including *Neighborhood-Water-Tanker-Delivery-Verification-System* and *jalsetu-tanker-scheduler* — [GitHub search](https://github.com/search?q=tanker+delivery+verification&type=repositories). "Water tanker sensor" returns 6, mostly level indicators — [GitHub search](https://github.com/search?q=water+tanker+sensor&type=repositories)
- **Reddit:** a `site:reddit.com` search found no r/bangalore thread on short-filled tankers. The closest is a viral r/bangalore BWSSB bill dispute, which is not about tankers — [Business Today](https://www.businesstoday.in/latest/trends/story/rs-15800-water-bill-bengaluru-tenant-alleges-landlord-slams-with-exorbitant-bill-monthly-493881-2025-09-13)

**Fix-Escrow: evidence (still not found)**
- I found no report of RWAs or residents pooling money to pay contractors for micro-fixes. The closest leads:
  - A Bengaluru civil suit over ₹1.36 lakh of repairs paid by a resident, where the association's approval was contested — [Indian Kanoon](https://future.indiankanoon.org/doc/189694484/)
  - Jalahalli residents fixing potholes themselves (headline only, not opened) — [TNM](https://www.thenewsminute.com/article/armed-shovels-residents-bengaluru-s-jalahalli-fix-potholes-themselves-109790)
  - An FIR over alleged misappropriation of ₹1.73 crore by an apartment association (headline only; the page returned 403) — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/fir-registered-against-apartment-association-for-misappropriation-of-rs-173-crore-in-bengaluru-3939340)
  - An FIR against the Provident Sunworth RWA over ₹3.3 lakh in fines collected in 3 months — [Business Standard, Dec 2025](https://www.business-standard.com/india-news/bengaluru-police-rwa-illegal-laws-criminal-complaints-125121800317_1.html)
- I could not open Urban Company complaint data. No search was run on consumer-forum aggregators for it.

**Alternative A: Deposit-Proof (Web3 & Blockchain)**

The idea: a rental security deposit is held in a testnet escrow. Move-in and move-out condition reports are photo-attested by both parties, with same-viewpoint before/after CV matching. Deductions are released only against itemised, photo-backed claims; the rest goes back automatically.

Evidence:
- ₹1 lakh deposit, ₹19,604 returned — [Business Today, 14 Jul 2026](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14)
- ₹52,000 deducted — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-deposit-scam-tenant-says-landlord-deducted-rs-52000-from-security-deposit-after-vacating-3938479)
- ₹51,000 for repainting (a Reddit post) — [FPJ](https://www.freepressjournal.in/viral/bengaluru-tenant-alleges-owner-cut-51000-security-deposit-to-repaint-flat-reddit-post-sparks-debate)
- The 10-month-deposit "biggest scam" — [Business Today, Apr 2025](https://www.businesstoday.in/personal-finance/real-estate/story/the-biggest-scam-in-bengaluru-investment-advisor-calls-out-citys-rental-deposit-trap-472022-2025-04-15)
- "Lack of standardised rules governing deductions" — [Goodreturns](https://www.goodreturns.in/news/bengaluru-tenant-gets-just-rs-19-604-back-from-rs-1-lakh-deposit-what-karnataka-law-says-about-re-1534645.html)
- Caveat: ps_verified.json says "Deposit Shield already has two outings", so check the reuse rule before switching.

**Alternative B: Society-Spend Ledger (Web3 & Blockchain)**

This is Fix-Escrow rescoped to RWA vendor payments. Each society repair or vendor invoice is hashed on-chain, and payment is released only after k-of-n resident attestation plus a before/after photo check. Evidence is the RWA FIRs above, which are weaker and mostly headline-level.

### Council scores (1–10; one line each)

| Candidate | Judge | Sponsor | Feasibility | Originality | User evidence | AI-workflow fit | Total /60 |
|---|---|---|---|---|---|---|---|
| JalAudit (Hardware) | 7 | 5 | 8 | 6 | 6 | 8 | **40** |
| Fix-Escrow (Web3) | 6 | 6 | 5 | 7 | 3 | 6 | **33** |
| Alt A: Deposit-Proof (Web3) | 7 | 6 | 7 | 5 | 8 | 7 | **40** |
| Alt B: Society-Spend Ledger (Web3) | 6 | 6 | 6 | 7 | 5 | 7 | **37** |

**JalAudit**
- Judge 7: a measurable physical demo fits the Hardware track exactly.
- Sponsor 5: no sponsors are listed; the ETH session is irrelevant to it.
- Feasibility 8: ESP32 plus sensors cost under about ₹1.5k, and a simulator lets software start before the hardware.
- Originality 6: GitHub already has tanker-verification and scheduler repos.
- User evidence 6: cap breaches are well cited, but short delivery is anecdotal.
- AI-workflow fit 8: firmware, simulator and audit split cleanly; the rules allow agents but code must start at 11:30 AM.

**Fix-Escrow**
- Judge 6: Ethereum fit, but "why chain?" is only partly answered.
- Sponsor 6: matches the ETH Scholar theme.
- Feasibility 5: a contract plus a CV oracle in 30 h with no pre-built code is heavy.
- Originality 7.
- User evidence 3: the core payer behaviour is still unproven.
- AI-workflow fit 6: the CV verifier can no longer be pre-built under the "written during the 30 hours" rule.

**Deposit-Proof**
- Judge 7: clear "payments, transparent systems" fit.
- Sponsor 6.
- Feasibility 7: a simple contract plus a photo diff.
- Originality 5: deposit-escrow dApps are common.
- User evidence 8: many 2025–2026 Bengaluru reports.
- AI-workflow fit 7.

**Society-Spend Ledger**
- Judge 6, Sponsor 6, Feasibility 6, Originality 7.
- User evidence 5: FIRs exist, but specifics were not readable.
- AI-workflow fit 7.

### Inferences
- Keep JalAudit. Pitch it as "audit litres and price against the cap", and cite The Hindu and DH figures rather than the unverified ₹1,290 Sanchari Cauvery figure. Lead with a calibrated measurement: the existing repos only verify that a delivery happened.
- Drop Fix-Escrow. Use Deposit-Proof unless reuse rules forbid it, and Society-Spend Ledger otherwise.

### Gaps
- Not verified: the Sanchari Cauvery ₹1,290/12 KL figure, any Urban Company complaint data, and the full DH ₹1.73 cr FIR article (403).

## Q3. Hackverse'27 (SRM Ramapuram CSE, Texus 2027 on Devfolio): rounds, deadlines, AI policy, rules

### Takeaway
Registration closes **24 Jan 2027, 11:59 PM IST** on Devfolio. There is **no screening or idea round** on any official page. Problem statements are released at the opening ceremony (**31 Jan, 8:30 AM IST**). Hacking runs 31 Jan 9:00 AM to **1 Feb 9:00 AM IST** (code freeze, then submission on Devfolio with a public GitHub repo). "All code must be written during the 24 hours. **We check commit history.**" AI tools are not mentioned. Wi-Fi credentials are handed out at check-in. The official pages disagree with each other in places; see the findings.

### Cited Findings
- **Devfolio API (texus27):**
  - Name "Texus 2027". reg_starts_at 2026-11-24T18:30Z and **reg_ends_at 2027-01-24T18:30Z** (= 24 Jan 11:59 PM IST).
  - starts_at 2027-01-31T04:00Z (9:30 AM IST); **ends_at 2027-01-31T20:30Z (2:00 AM IST, 1 Feb)**. This conflicts with the site's 9 AM to 9 AM.
  - Team 2–4, offline, Chennai. 218 participants registered as of 15 Dec. Default judging factors "Technicality, Originality, Practicality, Aesthetics, Wow-Factor". Contact vm8470@srmist.edu.in. The site link points to nextgen2027.vercel.app.
  — [Devfolio API](https://api.devfolio.co/api/hackathons/texus27); [Devfolio page](https://texus27.devfolio.co/overview)
- The Devfolio description titles the event "Hackverse"27" (CSE Dept, SRM IST Ramapuram), with 100–150 expected participants. It lists **8 domains** that differ from the site: AI/ML; Web3, Blockchain and FinTech; Healthcare; Education; **Cybersecurity and Digital Trust**; Sustainability; Smart Cities and IoT; Open Innovation.
- The description also contains a **leftover AI-assistant note**: "The website doesn't match this text yet… the site has 6 tracks (it doesn't include Web3/Blockchain or a separate Cybersecurity track)… I can update the site." The current site lists 7 tracks including Web3, so that note is stale. It is a sign the pages are still being edited and organisers use AI to write them. — [Devfolio API](https://api.devfolio.co/api/hackathons/texus27)
- **Site tracks (7):** T01 AI & Generative Apps; T02 Web3 & Blockchain; T03 HealthTech; T04 Smart Cities & Sustainability; **T05 FinTech & Cybersecurity** ("Secure payments, fraud detection, privacy and digital trust"); T06 EdTech; T07 Open Innovation. "Choose one track when you register. **Detailed problem statements are released at the opening ceremony.**"
  - Idea starters include, for T02, a "tamper-proof certificate verifier"; for T05, a "UPI scam detector".
  - T07 says "anything you can demo by 6 PM", which conflicts with the 9 AM code freeze.
  — [Tracks](https://hackverse2027.vercel.app/tracks)
- **Schedule (IST):**
  - 31 Jan: check-in 08:00 ("Collect ID badges and **Wi-Fi credentials**"); opening ceremony plus **problem-statement release** 08:30; hacking begins 09:00; mentor rounds 11:30, 18:00 and 02:30.
  - 1 Feb: **code freeze and Devfolio submission 09:00**; final pitches 09:30 ("Shortlisted teams demo live… **5 minutes + 2 minutes Q&A**"); results 12:00.
  — [Schedule](https://hackverse2027.vercel.app/schedule)
- **Judging (site):** Innovation 25%, Technical depth 25%, Impact & usefulness 20%, Design & UX 15%, Presentation 15%. — [Prizes & rules](https://hackverse2027.vercel.app/prizes)
- **Prizes:** ₹50,000 / ₹30,000 / ₹20,000, plus Best Track Solution (one per track), Best First-Year Team and Best All-Women Team. Internship interviews for the winner. — [Prizes](https://hackverse2027.vercel.app/prizes)
- **Rules:** teams of 2–4 students, cross-college allowed; "All code must be written during the hackathon. Open-source libraries and APIs are allowed"; "Projects must be pushed to a public GitHub repository and submitted on Devfolio before code freeze." — [Prizes & rules](https://hackverse2027.vercel.app/prizes)
- **FAQ:**
  - Any UG or PG student in India can join; entry is free and food is provided.
  - "You can plan your idea, but all code must be written during the 24 hours. **We check commit history.**"
  - The venue is still to be announced.
  — [FAQ](https://hackverse2027.vercel.app/faq)
- The site says "Registrations close **Sunday, 25 January 2027**", but 25 Jan 2027 is a Monday. Devfolio's reg_ends is the end of 24 Jan IST. — [Home](https://hackverse2027.vercel.app/)

### Inferences
- **AI policy:** no ban and no disclosure rule. Agents are fine, but the commit-history check means the repo must start empty at 9:00 AM on 31 Jan. Do not push pre-generated code. Keep plans and specs in a separate doc.
- Our picks are registration-time ideas only. A team **registers into one track** and must answer a problem statement released at 8:30 AM, so the build may change on the day.
- Treat the 9:00 AM 1 Feb code freeze as binding, and email the organisers about the Devfolio end time (2:00 AM IST) and the 6 PM line on T07.

### Gaps
- The venue, the exact problem statements, and whether a screening step will be added are all unknown.

## Q4. Hackverse picks: Patta-Watch and Vinaa-Lock

### Takeaway
Both still fit their tracks: Patta-Watch goes in T05 FinTech & Cybersecurity, Vinaa-Lock in T02 Web3. Both can be overridden by the problem statements released at the ceremony. Vinaa-Lock's evidence got stronger: **NEET-UG 2026 was cancelled outright**, affecting about 22 lakh candidates. Patta-Watch's flagship case needs a date fix: the "88-year-old" story is from **Nov 2023**, and the 88-year-old was the complainant, not someone impersonated in person. Neither pick needs replacing.

### Cited Findings
**Patta-Watch**
- The DT Next case is dated **22 Nov 2023**. Five were arrested over a 3,544 sq ft plot in Konnur, Ambattur taluk (Thiruvallur district), worth over ₹4 crore. The complainant was Lysa Josephine, 88. Fake documents were made in the name of the original owner "Velankanni", treated as a woman's name, and then a fake sale deed was executed. Two revenue staff were to be investigated. — [DT Next](https://www.dtnext.in/amp/story/news/chennai/gender-neutral-name-of-land-owner-helps-police-uncover-land-grabbers-fraud-5-held-750069)
- More TN cases:
  - Trio held for impersonating a land owner to sell a ₹2 cr property — [DT Next](https://www.dtnext.in/amp/story/news/chennai/trio-held-for-impersonating-land-owner-selling-property-worth-rs-2-crore-848576)
  - Avadi man arrested for forging a senior citizen's land documents — [DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/avadi-police-arrest-35-yr-old-man-for-forging-land-documents-of-senior-citizen-718580)
  - NRI-owned land grabbed in Avadi — [DT Next](https://www.dtnext.in/amp/story/news/chennai/avadi-cops-arrest-man-for-grabbing-nri-owned-land-806574)
  - ₹8 cr fraud using fake patta, 4 arrested, Chennai (15 Jun 2026) — [News Today](https://newstodaynet.com/2026/06/15/%e2%82%b98-cr-land-fraud-using-fake-patta-four-arrested-in-chennai/)
  - Tampering with land records in Thiruvarur — [ThePrint](https://theprint.in/india/man-held-for-tampering-with-land-records-in-tns-thiruvarur/3092256/)
- **Legal remedy:** TN Registration Act **Section 77A** (TN Act 41 of 2022) lets a District Registrar cancel documents registered by fraud or impersonation. Madras HC rulings are split, and one bench told registrars not to act on 77A applications until a Larger Bench decides. These are unofficial case-law reprints, so the current status is unverified. — [Indian Kanoon](https://future.indiankanoon.org/doc/11321152/); [LiveLaw PDF](https://livelaw.in/pdf_upload/kathirvel-v-inpsector-general-of-registration-553604.pdf)
- **Crowding:** a GitHub search for "encumbrance certificate" returns 12 repos, mostly EC PDF parsers and processors. None is a watcher or alert tool by name. — [GitHub search](https://github.com/search?q=encumbrance+certificate&type=repositories)

**Vinaa-Lock**
- NTA cancelled **NEET-UG 2026** (held 3 May) on 12 May 2026 over a paper leak and ordered a CBI probe. More than 22 lakh candidates were affected. It is the first full cancellation of NEET-UG for malpractice; about 120 questions reportedly matched a WhatsApp "guess paper". — [NewsOnAir (govt)](https://newsonair.gov.in/neet-under-graduate-exam-cancelled-over-paper-leak-allegations-cbi-probe-ordered/); [ThePrint](https://theprint.in/india/neet-ug-2026-cancelled-over-paper-leak-allegations-centre-orders-fresh-exam-cbi-probe/2928688/); [Outlook](https://www.outlookindia.com/national/22-lakh-students-in-limbo-after-neet-ug-2026-cancellation); [The Wire](https://thewire.in/education/government-does-not-care-about-our-future-students-speak-out-as-nta-cancels-neet-2026)
- Business Today asks what happened to the reforms recommended after the 2024 leak — [Business Today](https://www.businesstoday.in/education/exams/story/neet-ug-2026-cancelled-what-happened-to-reforms-recommended-after-2024-paper-leak-531291-2026-05-13)
- **Crowding:** a GitHub search for "drand tlock exam" returns 1 repo (*TusharTechs/muhurat*), so the concept has been tried once. Its contents could not be opened because the gh API was refused for this session. — [GitHub search](https://github.com/search?q=drand+tlock+exam&type=repositories)

### Council scores

| Candidate | Judge | Sponsor | Feasibility | Originality | User evidence | AI-workflow fit | Total /60 |
|---|---|---|---|---|---|---|---|
| Patta-Watch (T05) | 7 | 4 | 7 | 7 | 7 | 8 | **40** |
| Vinaa-Lock (T02) | 7 | 4 | 7 | 6 | 9 | 8 | **41** |

**Patta-Watch**
- Judge 7: a "digital trust / fraud" fit with Tamil depth, at risk of mismatching the ceremony problem statements.
- Sponsor 4: no sponsors are listed.
- Feasibility 7: Tamil OCR on EC PDFs is the risk.
- Originality 7: EC parsers exist, but watchers do not.
- User evidence 7: many DT Next cases; the headline case is from 2023.
- AI-workflow fit 8: OCR, diff and alerts are clean modules, and the empty-repo-at-start rule is manageable.

**Vinaa-Lock**
- Judge 7: gives the chain a real job (time-lock, commitments), unlike the certificate-verifier starter idea.
- Sponsor 4.
- Feasibility 7: tlock-js plus a contract.
- Originality 6: one prior repo.
- User evidence 9: the 2026 full cancellation is government-confirmed.
- AI-workflow fit 8.

### Inferences
- Keep both. In the Patta-Watch deck, date the DT Next case (Nov 2023) and add the June 2026 fake-patta case. Say that the 77A cancellation route is legally contested, which strengthens the case for early detection over later cancellation.
- At the ceremony, if the T05 or T02 problem statements do not accommodate a pick, adapt the core module: the EC diff engine becomes a document-tamper detector, and the tlock and commitments engine fits any "trust" problem statement.

### Gaps
- Reddit and X were not read (no logged-in browser). TNREGINET's EC access terms and CAPTCHA were not re-checked.

## Q5. Hackcelerate '27 (SRM Ramapuram DSC): rounds, deadlines, AI policy, rules, clashes

### Takeaway
Devfolio confirms registration closes **27 Jan 2027, 11:59 PM IST**, and the build runs **29 Jan 10:00 AM to 30 Jan 10:00 AM IST**. Devfolio says there is **no online idea or screening round**. However, **hackcelerate.org's FAQ still says** there will be "an idea or abstract submission, organizer screening, and a shortlist announcement", with no dates. AI is not mentioned. Core development must happen in the 24 hours, and **pre-built or reused code must be disclosed** (not banned). Internet is provided.

### Cited Findings
- **Devfolio API (hackcelerate27):** reg_starts 2026-11-30T18:30Z; **reg_ends 2027-01-27T18:30Z** (= 27 Jan 11:59 PM IST); **starts 2027-01-29T04:30Z (10:00 AM IST), ends 2027-01-30T04:30Z (10:00 AM IST)**. Team 2–4, offline at SRM IST Ramapuram. 34 registered as of 15 Dec. Contact dsc.srmramapuram@gmail.com. — [Devfolio API](https://api.devfolio.co/api/hackathons/hackcelerate27)
- **Devfolio description:**
  - "There will be no online idea submission or screening round"; free entry; prize pool ₹1,00,000+.
  - Open to UG and PG students, PhD candidates, graduates and **working professionals** from any institution.
  - "Core development and implementation must take place within the 24-hour hackathon window"; "**Internet connectivity and food will be provided**"; "Participants may research and plan beforehand, but **pre-built projects or reused code must be disclosed**"; "Finalists will present and demonstrate".
  — [Devfolio](https://hackcelerate27.devfolio.co/)
- **Judging (Devfolio, no weights):** Innovation & Originality; Technical Implementation; Impact & Usefulness; Feasibility & Scalability; Presentation & Demonstration. — [Devfolio](https://hackcelerate27.devfolio.co/)
- **Tracks (6):** Web3 & Blockchain; Healthcare; Hardware/IoT; Environment & Sustainability; **Fintech** ("digital payment systems, banking applications, investment platforms, fraud detection, and financial inclusion"); **Open Innovation**. — [Devfolio](https://hackcelerate27.devfolio.co/)
- **Conflicts on hackcelerate.org:**
  - FAQ: "The current roadmap includes an idea or abstract submission, organizer screening, and a shortlist announcement by email. Screening dates have not been announced."
  - Timeline: Register → Shortlist → Kickoff → 24h Hack → Demos (30 Jan, "Five minutes to make your case… scoring across all tracks") → Results. It still says "Registrations… Opening soon".
  - Organiser listed as the Dept of Cloud Computing & Big Data Analytics with DSC. Several sections are "[Placeholder]" text.
  — [hackcelerate.org](https://www.hackcelerate.org/)

### Inferences
- Devfolio is newer and specific, so treat "no screening" as likely. Still, prepare a 1-page abstract in case an email asks for one, and ask the organisers (dsc.srmramapuram@gmail.com) to confirm.
- **AI policy:** no ban. The disclosure-based reuse rule is the most permissive of the three events. If anything is prepared before the event (for example a synthetic document generator), declare it.
- **Clashes:**
  - Hackverse is on the same campus from 31 Jan 9:00 AM, which is 47 hours after Hackcelerate ends.
  - Agri-Tech KJSCE overlaps 28–29/30 Jan. Its dates were not re-verified here (the context says 28–29 Jan; the playbook says 28–30 Jan).
  - Hackcelerate's 5-minute demo and shared podium across six tracks favour a crisp live demo.

### Gaps
- Final prize split is not published for 2027. The judging weights and the screening question are unresolved.

## Q6. Hackcelerate picks: Mismatch Pre-flight and Paisa-Wapas + AutoPay auditor

### Takeaway
**Mismatch Pre-flight's evidence is now strong.** According to Business Today's reading of EPFO's annual report, about **174 lakh of 796 lakh EPF claims (about 22%) were rejected in 2024-25**, mainly for name, DOB and bank mismatches, multiple UANs or a missing exit date. Separately, 63–75 lakh AY 2025-26 ITRs were held over data mismatches. It is also uncrowded on GitHub. **Paisa-Wapas is weaker.** RBI's TAT circular says compensation should be paid *suo moto* (without a claim), so "filing complaints" is the wrong frame, and AutoPay tools are crowded on GitHub. Sharpen it into a **Compensation Auditor**, which checks whether the owed ₹100/day was actually credited.

### Cited Findings
**Mismatch Pre-flight**
- 2024-25: about 796 lakh claims filed and about 174 lakh rejected (about 22%); 2021-22 about 29%; five-year average about 26%. Source: the EPFO annual report. Reasons: name spelt differently across Aadhaar, PAN and EPFO; DOB mismatch; bank account not verified; multiple UANs; previous employer not updating the exit date. — [Business Today, 7 Jul 2026](https://www.businesstoday.in/personal-finance/news/story/epfos-instant-pf-withdrawal-promise-has-a-catch-one-in-five-claims-still-gets-rejected-541466-2026-07-07)
- 21.59% of claims were returned or rejected as on 26 Nov 2024 (7.82% returned, 13.77% rejected), per an EPFO post — [Angel One](https://www.angelone.in/news/twenty-one-percent-epfo-claims-rejected-or-returned)
- On higher pensions, 11,01,582 of 15.24 lakh applications were rejected (Lok Sabha, July 2025) — [Business Today](https://www.businesstoday.in/personal-finance/news/story/epfo-higher-pension-applications-processed-high-rejection-rates-chennai-puducherry-486420-2025-07-25)
- **ITR side:**
  - About 75 lakh returns unprocessed — [Outlook Money](https://www.outlookmoney.com/tax/itr-refund-delay-2025-refund-delays-continue-as-nearly-75-lakh-returns-remain-unprocessed)
  - Over 63 lakh pending for AY 2025-26 — [Angel One](https://www.angelone.in/news/taxation/over-63-lakh-itrs-pending-in-ay-2025-26-why-refunds-are-delayed)
  - Form 16 errors pausing refunds — [FPJ](https://www.freepressjournal.in/business/waiting-for-itr-refund-tax-dept-flags-form-16-errors-pauses-payments)
  - An official CBDT nudge campaign on deduction claims — [Income Tax Dept press release, 23 Dec 2025](https://incometaxindia.gov.in/Lists/Press%20Releases/Attachments/1235/Initiative-to-encourage-taxpayers-to-voluntarily-review-deduction-exemption-claims-identified-PressRelease-23-12-25.pdf)
- **Crowding:** a GitHub search for "epf mismatch" returns **0** repos — [GitHub search](https://github.com/search?q=epf+mismatch&type=repositories)
- **Reddit:** a `site:reddit.com` search returned no threads; the operator did not filter in. — (search only, no URL)

**Paisa-Wapas + AutoPay**
- RBI's 2019 TAT harmonisation circular sets reversal deadlines: T+1 for UPI person-to-person transfers where the beneficiary is not credited, T+5 for merchant payments. ₹100/day compensation is due beyond those. — [RBI notification 11693](https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=11693); [RBI annex](https://website.rbi.org.in/documents/87730/39710850/Circular677ec931a7a65e4d99aa957d8e85bc0a2a.pdf)
- Secondary sources say the compensation is credited automatically without a claim — [the420](https://the420.in/?p=103904). The circular's own suo-moto wording was not re-read this pass.
- **AutoPay:** on 23 Feb 2026 (citing Mint), RBI asked NPCI to examine a rise in UPI AutoPay complaints: unauthorised recurring debits from late 2025 and difficulty cancelling mandates. NPCI met app providers and gateways in December. No complaint count was given. — [Angel One](https://www.angelone.in/news/market-updates/rbi-asks-npci-to-review-rise-in-upi-autopay-debit-complaints-report)
- RBI's "E-mandate Framework, 2026" applies limited-liability rules to recurring e-mandate debits (snippet only; not opened) — [RBI](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13374)
- **Crowding:** a GitHub search for "upi autopay mandate" returns **44** repos, including *mandate-mirror*, *mandateguard-razorpay* and *AutoPaise* — [GitHub search](https://github.com/search?q=upi+autopay+mandate&type=repositories). Hackverse's T05 idea starters also list a "UPI scam detector" — [Hackverse tracks](https://hackverse2027.vercel.app/tracks)

**Sharper alternative: Compensation Auditor (Fintech)**

The tool parses bank SMS and statements and matches each failed debit to its reversal. It computes the TAT breach and the ₹100/day owed, then **checks whether the suo-moto credit arrived**. Only then does it draft the bank complaint and, after that, an RBI CMS / Ombudsman escalation. The AutoPay part shrinks to one "mandates you forgot" panel.

### Council scores

| Candidate | Judge | Sponsor | Feasibility | Originality | User evidence | AI-workflow fit | Total /60 |
|---|---|---|---|---|---|---|---|
| Mismatch Pre-flight | 6 | 4 | 7 | 8 | 8 | 8 | **41** |
| Paisa-Wapas + AutoPay | 6 | 4 | 7 | 4 | 6 | 8 | **35** |
| Alt: Compensation Auditor | 6 | 4 | 8 | 6 | 6 | 8 | **38** |

**Mismatch Pre-flight**
- Judge 6: fits Fintech or Open Innovation and the department's data-pipeline focus, but the demo is dry.
- Sponsor 4: no sponsors named.
- Feasibility 7: synthetic PDFs plus DuckDB.
- Originality 8: no GitHub repos.
- User evidence 8: EPFO annual-report scale via Business Today.
- AI-workflow fit 8: parsers, join and UI split cleanly, and the rules allow agents.

**Paisa-Wapas + AutoPay**
- Judge 6.
- Sponsor 4.
- Feasibility 7.
- Originality 4: 44 AutoPay repos.
- User evidence 6: RBI to NPCI 2026 action, but no counts.
- AI-workflow fit 8.

**Compensation Auditor**
- Judge 6.
- Sponsor 4.
- Feasibility 8: narrower scope.
- Originality 6: auditing the suo-moto credit is unusual.
- User evidence 6.
- AI-workflow fit 8.

### Inferences
- The earlier council means (4.8 for both) undervalued Mismatch Pre-flight now that EPFO-scale data is sourced. Put it first at Hackcelerate.
- If Paisa-Wapas is kept, reframe it as the Compensation Auditor and correct the "users must file to get ₹100/day" claim.
- Hackcelerate's track list is generic, so both picks fit. The bigger question is whether to attend at all, given the Agri-Tech clash and Hackverse two days later.

### Gaps
- An RBI Ombudsman count of failed-transaction or AutoPay complaints was not found; the Lok Sabha table PDF was cut off ([eparlib](https://eparlib.nic.in/bitstream/123456789/1468802/1/AU1751.pdf)).
- The EPFO annual report itself was not opened; the figures come via Business Today.
- **Could not open:** Reddit and X (site: searches return no Reddit threads, and there was no logged-in browser); the DH ₹1.73 cr FIR article (403); MastryHub's Round 1 form (sign-in); the GitHub repo details for *muhurat*, *Neighborhood-Water-Tanker-Delivery-Verification-System* and *mandate-mirror* (gh API refused for this session; search counts came from the public search API).
