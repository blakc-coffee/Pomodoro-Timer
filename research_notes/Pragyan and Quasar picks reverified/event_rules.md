# Event rules re-verification: Ingenium Pragyan'27 (NIT Trichy) and Quasar 5.0 (VPPCOE & VA, Mumbai), as of 15 Dec 2026

Method: fetched the Unstop public API v1 (`/api/public/competition/{id}`) and v2 (`/api/v2/public/competition/{id}?round_lang=1`, which includes round data), rendered both Unstop listing pages and the Quasar site with Playwright, downloaded the Quasar PPT template (.pptx from the site) and exported the Google Slides template linked on Unstop as text, re-downloaded the Quasar PS PDF (text identical to `sources/quasar_ps.txt`), and checked the Ingenium PS Google Drive folder. Unstop shows times in "CUT" (UTC); IST = UTC + 5:30. The v2 API gives the IST times directly.

Source shorthand:
- P-API = https://unstop.com/api/public/competition/1847928 and https://unstop.com/api/v2/public/competition/1847928?round_lang=1
- P-UNSTOP = https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928
- P-RULES = Rule book.pdf attached on Unstop: https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf (text in `sources/1847928_Rule_book.txt`)
- P-PS = PS PDFs attached on Unstop (Defence https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf, Industrial https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf, Space Tech https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/bbfef005-b211-4917-b844-68f06b4f6f1b.pdf), plus the Drive folder https://drive.google.com/drive/folders/1M99-DS7VGlB4p-AJSeVqj7aovJIqWlHx
- Q-API = https://unstop.com/api/public/competition/1772406 and https://unstop.com/api/v2/public/competition/1772406?round_lang=1
- Q-UNSTOP = https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406
- Q-SITE = https://quasar-vppcoe.vercel.app/ (sections #about, #tracks, #timeline, #contact, #terms; track pages /tracks/t-1 … t-5)
- Q-TPL-SITE = https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx
- Q-TPL-GS = https://docs.google.com/presentation/d/1X3Z5uzfAHhiQfyw-xAf06AQpkuWxlw48rU8ZQblrRJ4/edit (PS01–04 template linked in the Unstop Round 0 text)

## Pragyan (Ingenium'27): deadlines, team, eligibility, fees, prizes, judging, format, prototype, prior work, multiple PS

### Takeaway
The context dates are correct, with two corrections. (1) Round 2's Unstop window is 18 Jan 00:00 IST to 24 Jan 00:00 IST, so the last usable day is 23 Jan, not 24 Jan. (2) The final window is 19–21 Feb, with the event itself on 20 Feb (Pragyan Day 2). Teams are 2–5 and entry is free. There is a real conflict on inter-college teams: the rule book requires one institution, while Unstop allows mixed teams. A team from a single college is safe under both. Each team may take only ONE problem statement, so Margin-Lens (PS-01) and Thedal (PS-03) cannot both be entered by the same team. A participant also cannot be on two teams.

### Cited Findings
**Dates (all confirmed from official sources)**
- Round 1 "Abstract Submission" window: 2026-12-11 00:00 IST to **2026-12-31 23:59 IST**. The Unstop page shows "10 Dec 26, 06:30 PM CUT → 31 Dec 26, 06:29 PM CUT". The round text says "Deadline is 31/12/26 11:59 pm". The registration deadline (`end_regn_dt`) is also 2026-12-31 23:59 IST, so registration and PPT share one deadline. — [P-API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1); [P-UNSTOP](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)
- Round 2 "Online Presentation" window: start 2027-01-18T00:00 IST, end **2027-01-24T00:00 IST** (page: "17 Jan 27, 06:30 PM CUT → 23 Jan 27, 06:30 PM CUT"). Description: "Shortlisted Participants are asked to present 50 % completed prototype." The details text says "Round 2 - Third week of January 2027". — [P-API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1); [P-UNSTOP](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)
- Round 3 "Final Round" Unstop window: 2027-02-19 00:00 IST to 2027-02-21 23:59 IST. The details text says "conducted at NIT Trichy during Pragyan on February 20, 2027" and "Round 3 - 20th February 2027 (Pragyan Day 2)". It is offline, and the rule book requires all registered members to attend in person. — [P-API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1); [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §5.2
- The listing was last updated 2026-12-10 20:19 IST. No date-change announcement appears on Unstop (no `current_messages`; FAQs null). — [P-API](https://unstop.com/api/public/competition/1847928)

**Team size and eligibility**
- Team size: 2–5 (`min_team_size` 2, `max_team_size` 5; rule book §1.3). — [P-API](https://unstop.com/api/public/competition/1847928); [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf)
- **CONFLICT on inter-college teams.** Rule book §1.4: "All members of a team must belong to the same institution. Cross-department teams are allowed." Unstop details: "Inter-college team members allowed." The Unstop registration config has `same_organisation: 0`, so the platform will not block mixed teams. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf); [P-API](https://unstop.com/api/public/competition/1847928)
- Eligibility: Unstop says "All people other than from NIT Trichy can participate." Rule book: Ingenium is open to colleges across India, and Sangam (a separate event) is only for NIT Trichy students. — [P-API](https://unstop.com/api/public/competition/1847928); [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §1.1–1.2
- "A participant cannot be part of more than one team." Team changes after Round 1 need organiser approval. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §1.6, §1.8

**One PS per team**
- Rule book §2.1: "Each team must select exactly one problem statement from the available domains." Unstop: "Each team can take up only one problem statement." — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf); [P-API](https://unstop.com/api/public/competition/1847928)

**Fees, costs, accommodation**
- The Unstop listing is free to register (`paid: 0`). — [P-API](https://unstop.com/api/public/competition/1847928)
- Teams pay for all components, prototype and travel. Accommodation for finalists is "available on a paid basis, subject to availability". — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §6.1–6.2, §9.5
- PS-02 (Industrial, INTECH) only: spend cap of **₹15,000** at true prices. — [P-PS Industrial](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf) §8

**Prizes**
- Total pool is ₹1,50,000, split per domain: Winner ₹30,000 and First Runner-Up ₹20,000 in each of Defence, Industrial Automation and Space Tech. — [P-API](https://unstop.com/api/public/competition/1847928) (prizes array and details)
- "Each domain consists one or more problem statements". The current Drive folder and attachments hold one PS per domain (PS-01 Defence, PS-02 Industrial, PS-03 Space Tech), so in practice the prize is per PS. — [P-API](https://unstop.com/api/public/competition/1847928); [Drive folder](https://drive.google.com/drive/folders/1M99-DS7VGlB4p-AJSeVqj7aovJIqWlHx) (3 PDFs, modified Dec 10)
- Physical certificates go only to finalists; everyone else gets e-certificates. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §9.3–9.4

**Judging criteria and weights**
- Round 1 shortlisting: "innovation, feasibility, relevance and quality of the proposed solution" (no weights given). — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §3.6
- Round 2 shortlisting: "technical progress, feasibility and implementation" (no weights given). — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §4.7
- Final: 15 minutes for presentation and demo. It must cover the problem, solution, technical implementation, prototype demo and results, and every member must be able to answer judges' questions. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §5.4–5.6
- The general rule book says the criteria "will be communicated … wherever applicable". The PS documents carry their own scoring:
  - **PS-03 Space Tech (VyomIC), out of 100:** working hardware prototype 30, RF Tx/Rx 20, location detection with accuracy and uncertainty 20, drift prediction 10, cost and power optimisation 10, innovation and LEO-PNT integration potential 10. "Satellite-based Doppler measurements processed by the simulated LEO payload" is explicitly an allowed localisation method. A real satellite is out of scope; a ground-based payload replica is required. — [P-PS Space Tech](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/bbfef005-b211-4917-b844-68f06b4f6f1b.pdf) §4, §5, §7
  - **PS-01 Defence (Constelli):** Phase 2 score E = weighted RMS error. Blocks at a true Eb/N0 of 6 dB or less count double. A 0.2 dB penalty applies to each modulation/2-dB band group whose mean bias falls outside ±1.0 dB, and a missing block counts as a 10 dB error. "uncertainty_db" (the error bar) is "reviewed in the report and viva but not scored automatically". The finale demo is judged on tracking speed and accuracy for live Eb/N0 steps and ramps, and on stability during TX gain steps. — [P-PS Defence](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf)
  - **PS-02 Industrial (INTECH), out of 100:** hardware and live demo 30, early detection 25, validation honesty 15, cost/feasibility/documentation 10, software/operator view 10, innovation 5, presentation 5. Tie-breakers are a lower false-alarm rate, then earlier average detection. — [P-PS Industrial](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf) §9

**Deck template and format**
- Rule book §3.2: "There is no compulsory PPT template." §3.3 says the PPT must cover: problem understanding; proposed solution and working principle; hardware components and technologies; implementation approach; expected outcomes and feasibility; **estimated cost**. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf)
- The Unstop Round 1 text accepts "a PPT / PDF / Video". The round has `allow_multiple_submissions: 1`, so a team can re-submit before the deadline. — [P-API](https://unstop.com/api/v2/public/competition/1847928?round_lang=1)
- No slide-count limit is stated anywhere in the official Pragyan material. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf)
- The PS-01 phases are submitted as one ZIP per phase, named `<TeamID>_<Phase>.zip`. — [P-PS Defence](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf)

**What "50% prototype" means**
- Rule book §4.2–4.5: "at least 50% of their proposed prototype" completed. The demo must show progress and explain the technical implementation and components. The prototype must stay consistent with the Round 1 proposal, and "major changes must be justified". A stable internet connection and a working demo setup are required. — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf)
- PS-01 says what this means concretely: "For Round 2 – Finish the Phase 1 Deliverables and try implementing the Phase 2 Deliverables too". Phase 1 = a signal source for all three modulations with exact Eb/N0 control, all 6 conformance cases passing (fidelity ≥0.95, Eb/N0 within ±0.2 dB), a design note and a video. The document also says "teams need not follow the exact phases". — [P-PS Defence](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf)
- PS-03 gives no phase-specific definition of 50%. — [P-PS Space Tech](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/bbfef005-b211-4917-b844-68f06b4f6f1b.pdf)

**Pre-built code, hardware, AI use**
- Rule book §7.1–7.3: projects must be original and non-infringing. External libraries, datasets and designs must be acknowledged. "Previously developed projects must be disclosed, and teams must clearly explain the new contributions made." Unstop adds: "No student may duplicate an idea from a previous year without conducting significant additional research." — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf); [P-API](https://unstop.com/api/public/competition/1847928)
- Plagiarism, false information and misconduct lead to disqualification. Hazardous materials and unsafe demos are prohibited, and missing the final "may result in disqualification". — [P-RULES](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/8192042e-46ed-401e-9406-5660dea05364.pdf) §2.4, §5.8, §6.4, §8.4
- PS-01: "AI use is unrestricted". — [P-PS Defence](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/52b59c63-09b6-44e1-a64a-ffda325c7298.pdf)
- PS-02: open-source libraries and pretrained models are allowed with credit. "A pre-assembled complete testbed is not allowed". Using later-layer data in the detector means disqualification. — [P-PS Industrial](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/c0c663fd-a78d-4c83-b71b-c6a6d40ec8d4.pdf) §8

### Inferences
- Using all three AI coding agents is allowed for Pragyan. Nothing bans AI-written code or decks, and PS-01 says AI use is unrestricted. Every member must still be able to explain the whole build in the final Q&A (§5.6).
- Margin-Lens and Thedal must be entered by separate teams with no overlapping members (§1.6 and §2.1). A 3-person team that wants both would need to split into two teams of at least 2, which needs at least 4 people. Otherwise pick one.
- Margin-Lens's selling point is its "calibrated error bars". Those are reviewed in the report and viva but **not scored automatically**, so they cannot carry the Phase 2 score, which is pure bias and RMS error with low-Eb/N0 blocks weighted double. Present the error bars as a viva differentiator, not as the scoring lever.
- Thedal's GNSS-free Doppler fix is explicitly allowed. Location (20) plus drift (10) is 30% of the PS-03 score, and the working beacon plus payload replica plus RF link is 50%. Hardware reliability matters more than the drift-model sophistication.
- Plan to finish the Round 2 demo by **23 Jan IST**, because the Unstop window closes at 24 Jan 00:00 IST.
- If the team reuses any earlier hobby code or hardware, disclose it in the PPT to stay inside §7.3.

### Gaps
- pragyan.org renders only a "Loading" shell to a headless browser, and /events returns 404, so no Ingenium page on the official fest site could be read. No organiser posts on Instagram or LinkedIn were reachable (Instagram needs a login). Web search found nothing about the 2027 edition.
- The inter-college conflict is not resolved in any official source. Contact the listed coordinators (Akshay K, Aditi S, Sai Kalyan P; phone numbers are in the Unstop details) if a mixed team is planned.
- No weights are published for Round 1 or Round 2 shortlisting. PS-01 has no weighted rubric for the finale beyond the error metric and the demo-tracking description.
- No official rule says whether a team can switch PS between Round 1 and Round 2.

## Quasar 5.0: dates, venue, team, fees, slots, template and slide rules, AI ban, judging

### Takeaway
Quasar 5.0 runs 23–24 Jan 2027 at the VPPCOE & VA campus in Sion (E), Mumbai. That corrects the "around 22–24 Jan" in the context: the Unstop final round starts 23 Jan 08:00 IST. Entry is free, teams are 2–4, and registration closes 21 Dec 23:59 IST. PPT submission closes 25 Dec 23:59 IST, and online 5-minute PPT presentations run 21–30 Dec. Slots on 15 Dec are unchanged at PS02 27/100 and PS04 21/100, with first-come-first-served caps. PS05 (Design & Branding, 31/100) is also open but was missing from the context. The official template **strictly prohibits AI-generated or automatically generated PPT content**. This is the biggest risk for an AI-agent workflow.

### Cited Findings
**Dates and venue**
- Event dates: "23–24 January 2027", offline, "Completely free". — [Q-API](https://unstop.com/api/public/competition/1772406); [Q-SITE #about](https://quasar-vppcoe.vercel.app/#about)
- Unstop rounds (v2 API, IST):
  - Round 0 PPT Submission: 2026-12-01 to **2026-12-25 23:59 IST**.
  - Round 1 Online PPT Presentation: 21 Dec 00:00 to 30 Dec 23:59 IST (page: "20 Dec 26, 06:30 PM CUT → 30 Dec 26, 06:29 PM CUT"). Each presentation gets 5 minutes, and invitations are sent by email.
  - Final Offline Round (36-hour hackathon): 23 Jan 2027 08:00 IST (page: "23 Jan 27, 02:30 AM CUT") to 24 Jan 23:59 IST.
  
  — [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1); [Q-UNSTOP](https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406)
- Site timeline: registrations open 23 Oct; PS reveal 1 Nov; PPT submissions start 1 Dec; **registrations end 21 Dec 2026**; PPT presentations start 21 Dec; PPT submissions end 25 Dec ("No late submissions"); Round 1 evaluation ends 30 Dec; results 2 Jan 2027; Day 1 on 23 Jan (check-in, opening brief, clock starts); Day 2 on 24 Jan (final submissions, live demos, judging, awards). — [Q-SITE #timeline](https://quasar-vppcoe.vercel.app/#timeline)
- Registration deadline (`end_regn_dt`): 2026-12-21 23:59 IST. On 15 Dec the API showed "6 days left", `isRegistrationFull: false`, and 2,705 registrations. — [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- Venue: "Vasantdada Patil Educational Complex, Eastern Express Highway, Near Everard Nagar, Chunabhatti, Sion (East), Mumbai, Maharashtra 400022". — [Q-SITE #contact](https://quasar-vppcoe.vercel.app/#contact); Unstop address matches: [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- The listing was last updated 2026-12-06. No date-change notices appear in the API, and FAQs are null. — [Q-API](https://unstop.com/api/public/competition/1772406)

**Team, eligibility, fee, prizes**
- Team size: 2–4 (Unstop `min_team_size` 2, `max_team_size` 4; T&C §01). — [Q-API](https://unstop.com/api/public/competition/1772406); [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)
- Eligibility: "Inter-college and inter-organization teams, subject to official rules" (Unstop). T&C: "open to eligible students and working professionals too". — [Q-API](https://unstop.com/api/public/competition/1772406); [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)
- Registration fee: "Completely free". — [Q-API](https://unstop.com/api/public/competition/1772406); [Q-SITE #timeline](https://quasar-vppcoe.vercel.app/#timeline)
- Prizes: ₹30,000 for the winner of each of PS1–PS5 (₹1,50,000 pool), "awarded to winning teams via cheque". No runner-up prizes are listed. — [Q-API](https://unstop.com/api/public/competition/1772406)

**Slot counts (first come, first served)**
- Site announcement: "Only the first 100 PPT submissions will be accepted for each Problem Statement (PS). Submissions will be considered on a First Come, First Served basis." — [Q-SITE](https://quasar-vppcoe.vercel.app/)
- Counts on 15 Dec 2026:
  - PS01 Fintech: 100/100 (full)
  - **PS02 Waste Management (CompostIQ): 27/100**
  - PS03 EdTech: 100/100 (full)
  - **PS04 Vibration Energy Harvesting: 21/100**
  - PS05 Design & Branding: 31/100 ("No PPT Slide Limit For This PS")
  
  — [Q-SITE #tracks](https://quasar-vppcoe.vercel.app/#tracks); [t-2](https://quasar-vppcoe.vercel.app/tracks/t-2); [t-4](https://quasar-vppcoe.vercel.app/tracks/t-4)
- PS contacts: PS02 Dheeraj Sarfare; PS04 Swayam Bibvekar (phone numbers are on the track pages). — [t-2](https://quasar-vppcoe.vercel.app/tracks/t-2); [t-4](https://quasar-vppcoe.vercel.app/tracks/t-4)
- The re-downloaded PS PDF (https://quasar-vppcoe.vercel.app/api/problems/pdf) is text-identical to `sources/quasar_ps.txt`, so the PS has not been revised. — [Q PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf)

**PPT template and slide rules**
- T&C §02: teams must "submit their Round 1 PowerPoint presentation using the official template before the announced deadline." — [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)
- The template (site .pptx) has Slide 0 for team info (Team Name, PS ID, PS Domain, Country, Project Title, Leader and 3 members), then 5 slides:
  1. Proposed Solution
  2. Technical Approach
  3. Feasibility & Viability
  4. Impact & Benefits
  5. Business Model & Market Analysis (business model, competitors, USPs, plus a 1–2 min pitch video link)
  
  — [Q-TPL-SITE](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx)
- Instruction slide in both template versions:
  - "Slide Limit: Follow the official 5-slide structure (excluding Slide 0 – Team Information). Do not add extra slides."
  - Use the template and keep its layout.
  - "Authenticity: Ensure all information and research findings are genuine. Provide references".
  - "**Originality: AI-generated or automatically generated PPT content is strictly prohibited.**"
  - File name format: `teamname_problemstatementnumber_projectname`.
  - "The submitted PPT will be used for Round 2 evaluation, with no modifications allowed after final submission."
  
  — [Q-TPL-SITE](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx); [Q-TPL-GS](https://docs.google.com/presentation/d/1X3Z5uzfAHhiQfyw-xAf06AQpkuWxlw48rU8ZQblrRJ4/edit)
- **CONFLICT on the pitch video.** The site .pptx says participants "must include a shareable pitch video link". The Unstop-linked Google Slides version says they "can include" one. The Unstop round text says "Optional: 1–2 min pitch video". — [Q-TPL-SITE](https://quasar-vppcoe.vercel.app/api/assets/quasar/templates/quasar-5-0-idea-submission-template-ab39fd11.pptx); [Q-TPL-GS](https://docs.google.com/presentation/d/1X3Z5uzfAHhiQfyw-xAf06AQpkuWxlw48rU8ZQblrRJ4/edit); [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- The Unstop Round 0 text also says to "Include: Problem, Solution, Impact, Team, Beneficiaries & Progress". Round 0 has `allow_multiple_submissions: 1`. — [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)

**Judging criteria**
- T&C §04: "innovation, problem understanding, technical feasibility, implementation, potential impact, and presentation quality". No weights are published, and the judging panel's decision is final. — [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)
- Round 1 (online PPT): relevance and impact, engineering approach, technical feasibility, technologies. In the 5-minute slot, teams must cover problem understanding, innovative approach, implementation strategy and expected outcomes. — [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- Final round: teams first present to judges and get feedback, then refine over the 36 hours. They are "evaluated on their ability to implement improvements, strengthen their solutions, and demonstrate innovation". — [Q-API v2](https://unstop.com/api/v2/public/competition/1772406?round_lang=1)
- PS-level rules:
  - PS04: must demonstrate a nominal 3.3 V output to a defined load drawing less than 20 mA, measured under load. Tests are under controlled vibration with variable-vibration comparison, and at least one test is repeated. "Demonstrations must use an approved test rig unless actual-vehicle testing is explicitly authorized."
  - PS02: names specific hardware (ESP32, waterproof DS18B20, capacitive moisture sensor, load cell with HX711) and requires "actual sensor data" and operator approval before harvest.
  
  — [Q PS PDF](https://quasar-vppcoe.vercel.app/api/problems/pdf) (text in `sources/quasar_ps.txt`)

**Other rules affecting picks**
- Originality and plagiarism lead to disqualification, and third-party resources must be acknowledged (T&C §03). Teams must get permission for third-party code, datasets and APIs (§06). Organisers may change the schedule (§08). — [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)
- The terms are dated "Last updated 20 October 2026". — [Q-SITE #terms](https://quasar-vppcoe.vercel.app/#terms)

### Inferences
- **Disqualification or penalty risk 1 (AI ban on PPT content):** the template's ban on "AI-generated or automatically generated PPT content" applies to the Round 0/1 deck. The deck text, structure and research should be written by the students themselves, with real references, rather than produced by the coding agents. The ban is stated for the PPT; no official Quasar rule bans AI coding tools during the 36-hour build.
- **Risk 2 (slot cap):** PS02 and PS04 are first-come-first-served up to 100. PS04 went from an unknown count to 21 and PS02 to 27, and other PS filled completely. Submit a valid deck early, ideally well before 25 Dec. Re-submission is allowed (`allow_multiple_submissions: 1`), but "no modifications allowed after final submission".
- **Risk 3 (registration closes before the PPT deadline):** register the team on Unstop by 21 Dec 23:59 IST, even though the PPT is due on 25 Dec.
- **Risk 4 (format):** adding a 6th slide breaks "Do not add extra slides". The Kampan-Power fixed-vs-tuned comparison and the CompostIQ Thud-Check must fit inside the 5 template slides. Include the pitch video link to be safe, because one official version says it is mandatory.
- Online presentations start 21 Dec, before the submission deadline, so early submitters may be called to present early. This is an inference from the overlapping windows.
- If the 36-hour clock starts at 08:00 on 23 Jan, building ends around 20:00 on 24 Jan. This is an inference; no official end time is published.
- Kampan-Power's demo must run on a lab vibration rig, which the PS accepts. Avoid any in-truck demo unless explicitly authorised. The PS04 essentials (3.3 V, <20 mA, repeatability, variable frequency) line up with a "fixed vs tuned" comparison.
- CompostIQ must use the named sensor set (ESP32, DS18B20, capacitive moisture, HX711). The Thud-Check is an addition, not a replacement.

### Gaps
- Instagram (@quasar_vppcoe) needs a login, and the WhatsApp group can't be read, so organiser social posts could not be checked. Web search found no Quasar 5.0 announcements beyond the official site and Unstop.
- No judging weights are published for Quasar. No rule covers pre-built code or hardware brought to the 36-hour build beyond originality and acknowledgement. No exact final-day end time is given.
- There is no official statement on whether a team may submit for more than one PS. The template asks for a single "PS ID", which suggests one PS per team, but that is not stated.
- The pitch-video requirement conflicts between the two official template versions and is unresolved.
