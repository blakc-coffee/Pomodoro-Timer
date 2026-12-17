# Inceptrix 3.0 (JAIN University FET, Bengaluru): rules, problem statements and council pick (checked 17 Dec 2026)

How this was checked: the Unstop competition JSON (v1 and v2), the official participant brochure PDF linked from Unstop, and the inceptrix.in homepage HTML plus its page JavaScript (the FAQ and judging-criteria text only exist in the JS bundle) were downloaded and read in full. Devpost returned HTTP 403 to both curl and WebFetch. Only Devpost's public search JSON could be read. Bengaluru evidence comes from news pages (opened where noted) and search summaries (marked).

## Q1. What exactly do the rules and Round 1 ask for today?

### Takeaway
Round 1 is one uploaded file: a structured idea and prototype presentation (PDF, PPTX, DOCX, DOC or ZIP, up to 50 MB on Unstop). It covers problem, solution, tech stack, feasibility, implementation approach and **team roles**. There is no official template and no video requirement on any page I could open. The team must already have 4-5 members, at least one of them a woman, at submission time. Inter-college teams are allowed and only students can enter. The deadline is **24 Dec 2026, 23:59 IST on Unstop and inceptrix.in**. Devpost's time (5:00 PM IST in the 15 Dec browser check) could not be re-opened today, so the safe target is still **5:00 PM IST on 24 Dec**. At the final, all code must be written inside the 24 hours, and AI coding tools are allowed.

### Cited Findings
**Deadline and timeline**
- Unstop Round 1 "Idea Submission" runs from 2026-11-01 00:00 to **2026-12-24 23:59 +05:30**. Registration also closes at 2026-12-24 23:59. The round shows `grace_period: 15` (units not stated) and "7 days left" — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1); [Unstop page](https://unstop.com/hackathons/inceptrix-30-faculty-of-engineering-and-technology-jain-deemed-to-be-university-1794479)
- inceptrix.in timeline: "ROUND 1: IDEA SUBMISSION … Online idea synopsis, system architecture, and prototype submission. **CUTOFF DEC 24, 23:59 IST**" — [inceptrix.in](https://inceptrix.in/)
- Devpost's public JSON shows Inceptrix 3.0 (id 32017) as "open", "submission_period_dates": "Nov 05 - Dec 24, 2026", "7 days left", **190 registrations**, location "Online", organiser "Tech Council - Jain Univeristy", no cash prize listed on Devpost (cash 0, other 1), and theme tags Beginner Friendly / Education / Web — [Devpost API](https://devpost.com/api/hackathons?search=inceptrix)
- The 15 Dec browser check recorded the Devpost close as **24 Dec 2026, 5:00 PM IST**. It could not be re-checked today (403) — [Devpost](https://inceptrix-hackathon.devpost.com/), via `reports/hackathon-playbooks/inceptrix-3.md`
- The search summary of a Devpost listing aggregator said "Unstop lists the Round 1 window as ending 10 January 2027". This is **wrong**: the Unstop JSON ends Round 1 on 24 Dec, and the 1-10 Jan window is the "Evaluation Period" — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- Later stages, from Unstop: evaluation 1-10 Jan 2027; finalist announcement 11 Jan (the brochure and website say 10 Jan); final-round registration 12-20 Jan (website: 11-20 Jan); on-ground final **19 Feb 08:00 to 20 Feb 20:00** — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1). The website's JSON-LD gives the 24-hour build as 19 Feb 11:00 to 20 Feb 11:00 IST — [inceptrix.in](https://inceptrix.in/)

**What Round 1 asks for**
- Unstop upload field "Submit your Idea": type file, mandatory, accepted `doc, docx, pdf, pptx, zip`, max 50 MB, `allow_multiple_submissions: 1` (resubmission allowed). No video or link field is defined, and the resume field is disabled — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- Brochure, "Structured Idea Presentation": "must clearly communicate the problem statement, proposed solution, technology stack, feasibility, implementation approach, and defined team roles". Do's: "specify the responsibilities of each team member". Don'ts: no incomplete presentations, "inconsistent formatting" — [Participant brochure PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- The brochure tells teams to submit "through the INCEPTRIX website" (inceptrix.in has a SIGN IN portal), while Unstop and Devpost also take submissions — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf); [inceptrix.in](https://inceptrix.in/)
- The organiser's own dev.to post lists the Round 1 deck contents as problem statement, solution and its uniqueness, tech stack, technical feasibility and implementation approach, and real-world impact. It specifies no template, video or prototype format — [dev.to, Tech Council, 5 Nov 2026](https://dev.to/fet_techcouncil/your-next-big-idea-could-win-250000-inceptrix-30-is-calling-innovators-44i0)
- Devpost's listing reportedly says "Prototype or supporting demonstration material should be included" and "college students only". This comes from a **search summary only**, not the page — [Devpost](https://inceptrix-hackathon.devpost.com/)

**Team, eligibility, fees**
- "Team size: 4–5 members. At least one female participant is mandatory in every team." Unstop enforces `min_team_size 4`, `max_team_size 5` — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- inceptrix.in FAQ: "**Inter-college and multidisciplinary teams are permitted and encouraged.**" — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- Unstop eligibility is `sector: students`, filters Undergraduate, Postgraduate, Engineering, Management, Arts/Commerce/Sciences, Law, Medical; `same_organisation: 0` (members need not share a college); no country restriction — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- Brochure Don'ts: "Do not alter team composition or critical registration details without following the organisers' prescribed procedures" — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- Round 1 is free. "For the **top 120 shortlisted teams** … a nominal confirmed seat registration fee of ₹1,000 per team applies (payable between January 11 and January 20, 2027)" — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- Finale facilities: "all meals, midnight energy snacks, beverages, high-speed Wi-Fi, hardware charging bays, 24-hour security, mentor access, and monitored resting zones". Travel and stay are not mentioned — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)

**Judging criteria (no weights published anywhere)**
- Unstop "Evaluation Period": "innovation, originality, problem identification, technical feasibility, proposed solution, implementation approach, and potential real-world impact". The Unstop evaluator form is one "Overall Comments" field scored out of 10 at 100% weight, with buttons shortlist / reject / hold. Reviewers give a single overall score, not per-criterion scores — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- inceptrix.in "What we value": 1 Innovation & Originality; 2 Problem Relevance ("why the problem matters and who benefits"); 3 Technical Execution ("a working prototype, or a credible technical approach"); 4 Impact & Scalability; 5 Presentation & Clarity. Tagline: "Don't build just to impress. Build to make a difference." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- Website timeline: evaluation = "Jury assessment, technical screening, and feasibility scoring … **DOUBLE-BLIND REVIEW**" — [inceptrix.in](https://inceptrix.in/)
- Brochure: "Teams must be prepared to explain, justify, and defend their proposed solution, technical decisions, and development approach" — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)

**AI tools and pre-existing code**
- Brochure: "Plagiarised work, reused solutions without meaningful modification, or unmodified AI-generated content may result in disqualification". "AI tools should not replace independent thinking … Ensure that your submission reflects original contributions, critical evaluation, and meaningful customisation." "Acknowledge relevant external resources" — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- FAQ: "Can teams use pre-built projects or templates? **No.** All core application logic, system code, and prototype implementation must be built during the 24-hour hackathon window. Pre-built applications, copied repositories, or pre-existing codebases are strictly prohibited and will lead to immediate disqualification." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- FAQ: "Are Generative AI and third-party APIs permitted? Yes, you may use publicly available APIs, SDKs, open-source libraries, and AI developer tools (such as GitHub Copilot or LLM APIs) for coding assistance. However, your team must have an in-depth understanding of your system architecture and be able to defend all algorithms and logic before the jury." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- FAQ: participants keep 100% of the IP. Neither JAIN nor sponsors claim ownership — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)

**Prizes and sponsors**
- Cash: ₹1,25,000 (Grand Champions) / ₹75,000 / ₹50,000, total ₹2,50,000 — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1); [inceptrix.in](https://inceptrix.in/)
- The FAQ also says the pool is split among "Grand Winners, Runners-up, Second Runners-up, **Track Champions, and Special Category Awards**, alongside trophies, medals, sponsor bounties". This contradicts the three cash prizes that already add up to ₹2.5 lakh — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- Partners listed on inceptrix.in: **HP** (Technology), **IBM** (Technology), **Continental** (Mobility), **PwC** (Advisory), **Edulateral Foundation** (Social Impact), Board Infinity (Community), AlgoTutor (Learning), Eventopia (Media), LearnSquare. The brochure's sponsor page holds logos only — [inceptrix.in](https://inceptrix.in/)
- Contacts: Aryan Kapoor (PR & Outreach, +91 8999209338), Swastik Poddar (Operations, +91 9661140100), Siddhanth Shah (General Secretary, +91 9521120396), techcouncil.fet@jainuniversity.ac.in — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)

**Field size so far**
- Unstop round counter `players_count: 220`. A top-level `players_count: 47` also appears, and it is unclear which counts teams. Devpost shows 190 registrations — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1); [Devpost API](https://devpost.com/api/hackathons?search=inceptrix)

### Inferences
- **Submit by 5:00 PM IST on 24 Dec** on every platform the team registered on, using the same file. Email or phone the Tech Council before 22 Dec to ask which platform is the official record (the brochure says "the INCEPTRIX website") and whether submitting on two platforms is fine.
- "Prototype material" plus the website's "system architecture" means the deck should carry an architecture diagram and a **clickable mock-up or screen flow** (Figma, or slides showing screens). A coded app is not needed. Because the final bans pre-existing codebases, do **not** show a GitHub repo or a working coded prototype in Round 1. Show mock-ups, data evidence (charts or screenshots made with public tools such as Copernicus Browser) and the build plan. Rewrite everything from zero on 19 Feb.
- Double-blind review means no names, college or logos anywhere in the file. Team roles can be "Member A (ML lead)" and so on, unless the platform form asks for names separately.
- Reviewers give one score out of 10. A tight, fully complete deck with all seven named sections, in the organisers' own words, is the best play.
- The team must be complete, woman included, **before** submitting, because the composition is effectively frozen afterwards. This is the same 4th member BeachHack needs (exactly 4). Recruit once for both.
- The final gives no travel or stay support. Budget the Tamil Nadu to Kanakapura Road trip yourselves.

### Gaps
- **Could not open:** inceptrix-hackathon.devpost.com overview, /rules, /resources and /project-gallery (HTTP 403 to curl and WebFetch). A reader-proxy fetch was blocked by this session's permission policy. So the Devpost deadline time, its submission form fields (video link? repo link? file upload?), its judging text and any resources or template are **not re-verified today**.
- [Deccan Herald investment-fraud page](https://www.deccanherald.com/india/karnataka/bengaluru/investment-frauds-surge-in-bengaluru-4096890), [Business Standard gig-act explainer](https://www.business-standard.com/india-news/karnataka-gig-workers-act-explained-benefits-high-court-platforms-126070800776_1.html): 403, search summary only.
- No page says whether a team may submit more than one idea, whether the finals build must match the Round 1 idea, or how the Unstop and Devpost entries are merged.
- No template, page limit or slide count found. No minimum age found.
- What "grace_period: 15" on Unstop means (minutes?) is not documented.

## Q2. Are there problem statements, tracks or a "green computing track"?

### Takeaway
There are **no problem statements and no fixed tracks**: it is open innovation. The official FAQ names seven "technological frontiers": AI, FinTech, Cyber Security, Web3, Smart Infrastructure, Healthcare and Sustainable Systems. The official pages carry two theme lines, "Intelligence unbound — beyond every boundary" (site hero, Devpost title) and "Innovations begin for better nation" (FAQ, brochure, Unstop). No official source mentions a "green computing track"; it looks like an aggregator error.

### Cited Findings
- inceptrix.in card: "OPEN INNOVATION — **No fixed tracks. No boundaries.** Bring your idea and build a solution that pushes beyond limits." Modal: "you are not limited to a predetermined track or a single theme. You choose the problem worth solving." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- FAQ "What is the theme and problem statements for Inceptrix 3.0?": "The overarching theme for Inceptrix 3.0 is 'Innovations begin for better nation'. Inceptrix follows an open innovation format across advanced technological frontiers — including **Artificial Intelligence, FinTech, Cyber Security, Web3, Smart Infrastructure, Healthcare, and Sustainable Systems**." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- Site hero: "Intelligence unbound — beyond every boundary"; "Reality has boundaries. Innovation doesn't." The Devpost page title is "Inceptrix 3.0: Intelligence Unbound - Beyond Every Boundary" — [inceptrix.in](https://inceptrix.in/); [Devpost search result title](https://inceptrix-hackathon.devpost.com/)
- Unstop title block: "INCEPTRIX 3.0 – Innovations Begin for a Better Nation" — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- Last year's format (Inceptrix 2025, "1.0") was the same: "Theme: Shaping tomorrow's world through intelligent innovation. Problem Statement: Participants can select any problem statement aligned with the theme." — [Unstop API, Inceptrix 2025](https://unstop.com/api/public/competition/1463456)
- A search for "Inceptrix 3.0 green computing" returned no Inceptrix pages at all. The term appears in none of the official texts read today — [Unstop API v2](https://unstop.com/api/v2/public/competition/1794479?round_lang=1); [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf); [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js) (web search of 17 Dec 2026 returned only generic green-computing pages)

### Inferences
- Pitch the chosen idea under one named frontier (for example "Sustainable Systems + AI" or "Smart Infrastructure + Cyber Security") and say plainly why it helps "a better nation". Echo "beyond every boundary" once, for example "from orbit to the lake shore" or "across departments that don't talk to each other".
- The FAQ's mention of "Track Champions / Special Category Awards / sponsor bounties" suggests sponsor-themed side awards may appear at the final. The listed partners (IBM, HP, PwC, Continental, Edulateral) lean toward enterprise AI, advisory and forensics, mobility, and social impact.

### Gaps
- Whether sponsor bounties or special categories will be announced, and when, is unknown.

## Q3. What did past editions look like, and who won?

### Takeaway
Inceptrix 1.0 (8-9 May 2025) and 2.0 (27-28 Feb 2026) were 24-hour offline finals with about 100 finalist teams each, picked from 500-700+ registrations. A **Tamil Nadu team (Team Envision, Sri Sai Ram Institute of Technology) won 2.0**. No official source names the winning projects. Self-reported finalist projects were an AI hiring platform (1.0) and an ESP32 offline storage system (2.0).

### Cited Findings
- Brochure "Evolved Legacy": 1.0 held 8-9 May 2025, "over 500 applicants representing 27 states", 100 selected, prize pool ₹1,75,000. 2.0 held 27-28 Feb 2026, "24-hour offline hackathon received over 700 team registrations, with 100 teams shortlisted" — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- 2.0 winners: Team Envision, Sri Sai Ram Institute of Technology, Tamil Nadu (₹1,00,000); 1st runner-up Team Error404, JAIN Kanakapura (₹50,000); 2nd runner-up Team Windows12Devs, Ramaiah Institute of Technology (₹25,000). The JAIN page counts 500+ initial registrations and 100 finalist teams. Hans India says 600+ teams from 28 states. Neither names the projects; JAIN says judging covered "innovation, technical excellence, feasibility, and presentation" — [JAIN FET news](https://set.jainuniversity.ac.in/news/inceptrix-hackathon-2-news); [The Hans India](https://www.thehansindia.com/hans/education-careers/24-hour-coding-marathon-for-students-inceptrix-20-1057104)
- 1.0 (Unstop listing): teams of 4-5 "with at least one girl". Criteria: Innovation, Problem Relevance, Feasibility, Future Scope, Clarity of Concept. Prizes ₹1,00,000 / 50,000 / 25,000. Rules: "Repackaging or minor modifications of existing open-source projects will be disqualified" and "Use of AI-generated content without significant innovation or customization is strictly prohibited" — [Unstop API, Inceptrix 2025](https://unstop.com/api/public/competition/1463456)
- Self-reported (search summaries only, not opened): a 1.0 participant claims second place "among more than 580 teams" with **NextHire**, an AI-driven dual-portal hiring platform — [LinkedIn, Nidhi Bhat](https://in.linkedin.com/in/nidhibhat15). A GitHub profile claims second place at the 2026 edition (600+ teams) with **SYNCHIVE**, an ESP32-based offline-first network storage system — [GitHub Yash5108](https://github.com/Yash5108/Yash5108). Both claims conflict with or are unconfirmed by the official runner-up lists above.

### Inferences
- 3.0 shortlists 120 teams (up from 100). If registrations again reach 600-700, roughly 1 in 5 or 6 gets through.
- A Tamil Nadu team won last time, and JAIN's own students placed in both years. Home teams do well, but outsiders can win.
- Past placings (hiring AI, offline storage hardware) show broad open-innovation taste. No sign of a preference for any one domain.

### Gaps
- No official list of 1.0 winners and no project titles for any edition. No judge names. Devpost galleries for past editions were not found or opened.

## Q4. Which idea should go in, according to the six-judge council (with fresh evidence and crowding)?

### Takeaway
**Recommended pick: Kere-Sentinel v2, software only** (Sentinel-2 plus rain and night-weather fish-kill risk for Bengaluru lakes, with a dated complaint pack). The Doddagubbi kill of October 2026 gives fresh local proof. It fits the "Sustainable Systems + AI" frontier and is not planned for any other event. **Backup: Khata-Kavalu**, a new idea: a red-flag checker for e-Khata and property-registration fraud aimed at Bengaluru buyers, prompted by the November 2026 FIR against 31 people including an Assistant Commissioner. It has almost no GitHub clones. Thadam (Kavach-APK) has the strongest pain evidence. It is the wrong pick for Inceptrix because it is crowded and, if it is built at DevQuest or Hackcelerate first, rebuilding it in Bengaluru risks the "pre-existing codebase" disqualification.

### Cited Findings
**Kere-Sentinel v2 evidence (fresh)**
- Doddagubbi Lake (125 acres, Mahadevapura): thousands of fish died in early October 2026 (Hindustan Times reported it 5 Oct). The Fisheries Department deputy director B Chikkanna said "Prima facie, the fishes died due to asphyxiation", which he linked to heavy rain washing polluted water from the GBA's Mittaganahalli dumping yard into the lake. KSPCB said it would issue notices to BSWML. Villagers say neither GBA nor Minor Irrigation took responsibility, and carcasses stayed for about a week — [The Better India, 16 Oct 2026](https://thebetterindia.com/conservation/nature/doddagubbi-lake-fish-kill-bengaluru-polluted-runoff-12678101) (opened)
- Birds were also reported dead at Doddagubbi after a fish kill. The article date was not confirmed and may be the November 2025 event cited in the old playbook — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/after-fish-kill-birds-drop-dead-at-bengalurus-doddagubbi-lake-3810326) (search listing only)
- SANDRP counted at least 41 mass fish-death incidents in Indian urban waterbodies from 1 Jan to 28 Nov 2026, linked to sewage, effluent and poor upkeep — [Karmactive on SANDRP](https://www.karmactive.com/mass-fish-deaths-urban-waterbodies-india-2026/) (search summary only)
- Pre-monsoon showers are a known trigger of Bengaluru fish kills — [Citizen Matters](https://citizenmatters.in/pre-monsoon-showers-lead-to-fish-kill-events-in-bengaluru-lakes-84298) (title only, not opened)
- Crowding: 11 GitHub repos created in 2026 match "fish kill". The closest are **ThanushAnchan/algal-bloom-early-warning** ("Satellite-powered early warning system for predicting algal blooms and mass fish-kill events") and **Aelyi/TaalBantay** ("AI 48-hour fish kill early warning for Taal Lake", AIdeathon 2026). There are 0 matches for "lake water quality bengaluru" — [GitHub search](https://github.com/search?q=fish+kill+created%3A%3E%3D2026-01-01&type=repositories). The ThanushAnchan repo could not be opened (session GitHub access is limited to listed repos).

**Khata-Kavalu (new) evidence**
- GBA Special Commissioner (Revenue) Munish Moudgil filed a complaint, and Halasuru Gate police booked **31 people including Assistant Commissioner Basavaraj N. Magi**. A SARFAESI-only bank facility was allegedly misused to issue e-Khatas for **98 properties in Horamavu and KR Puram** through his login between **29 Jan and 19 Jun 2026**, with ordinary sale deeds and JDAs uploaded in place of SARFAESI orders — [News Karnataka, 14 Nov 2026](https://newskarnataka.com/bengaluru/assistant-commissioner-among-31-booked-in-e-khata-case/14112026/) (opened); [Siasat](https://www.siasat.com/bengaluru-e-khata-irregularities-fir-against-31-including-basavaraj-3577083/)
- Police reportedly suspect more than 5,000 fake e-Khatas around Bengaluru, about 1,600 of them linked to Kumbalgodu and Tavarekere, and the fakes "look very similar to the original" — [Constrofacilitator](https://constrofacilitator.com/property-buyers-in-bengaluru-beware-fake-e-khatas-scam-in-town/) (search summary only; date uncertain)
- Five Sarjapur sub-registrars were suspended over a ₹250 crore illegal registration of Infosys land (about 1,332 fraudulent Kaveri 2.0 registrations, per search summary) — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/bengaluru-sarjapur-sub-registrars-suspended-250-crore-infosys-illegal-land-fraud-articleshow-apg4mnc) (search summary only)
- In Feb 2026, four Greater Bengaluru West officials were show-caused over a fake PID used to issue an A-Khata in Mallasandra — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/bengaluru-four-municipal-officials-face-action-fake-pid-a-khata-irregularities-articleshow-ubbyxx5); GBA revenue officers faced suspension over e-Aasthi software misuse — [Siasat](https://www.siasat.com/e-aasthi-software-misuse-2-gba-revenue-officers-face-suspension-3570589/) (search summaries only)
- Crowding: GitHub "e-khata fraud" returns 0 repos; "land record fraud detection" created in 2026 returns 1 — [GitHub search](https://github.com/search?q=e-khata+fraud&type=repositories)

**Thadam / Kavach-APK evidence (fresh Bengaluru angle)**
- A Bengaluru business owner lost about ₹5 lakh after opening a fake WhatsApp wedding-invite APK (May 2026) — [LatestLY](https://www.latestly.com/india/news/wedding-invitation-scam-bengaluru-businesswoman-duped-of-inr-5-lakh-after-downloading-fake-invite-apk-file-on-whatsapp-7425520.html). A Bengaluru deputy forest officer lost about ₹10 lakh the same way (July 2026) — [News Karnataka](https://newskarnataka.com/bengaluru/bengaluru-officer-loses-%E2%82%B910-lakh-after-opening-fake-wedding-invite/22072026/) (both search summary only)
- Bengaluru police data: 59,951 cybercrimes with ₹5,059 crore lost from 2022 to 30 Jun 2026; ₹1,810 crore placed under lien, ₹414 crore returned — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/investment-frauds-surge-in-bengaluru-4096890) (search summary only; page 403)
- Nationally: 26,268 APK-related NCRP complaints in 2026, about ₹133 crore lost — [Beebom, 10 Dec 2026](https://gadgets.beebom.com/news/india-busts-apk-fraud-network-49-arrested) (from earlier notes)
- Crowding: at least 7 "golden hour" fraud responders (Nov-Dec 2026), APK analysers gadbad and plainsight (Oct 2026), and "Kavach" names already taken on Devpost — `research_notes/Two reusable hackathon PRDs/council_selection.md`; today 33 repos created in 2026 match "malicious apk" and 110 match "apk analyzer" — [GitHub search](https://github.com/search?q=malicious+apk+created%3A%3E%3D2026-01-01&type=repositories)

**Other candidates**
- Agent Black Box: 59 repos created in 2026 match "agent black box", including thinkinginbinary-cmd/AgentBlackBox (11 Dec 2026, "AI agent reliability, deterministic replay") and DIKWP-AgentTrace-OS ("AI-agent black-box recorder") — [GitHub search](https://github.com/search?q=agent+black+box+created%3A%3E%3D2026-01-01&type=repositories). Evidence is arXiv coordination benchmarks (CooperBench: about 30% worse together) — [arXiv 2601.13295](https://arxiv.org/html/2601.13295v1)
- OTP-Access: RBI asks payment participants for accessibility reviews and action plans — [RBI notification 12741](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12741). 0-3 GitHub matches (earlier notes)
- Deposit Shield: a Bengaluru tenant got back ₹19,604 of a ₹1 lakh deposit — [Business Today, 14 Jul 2026](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14). Near-identical 2026 repos: **shamas92/leaselens** (26 Oct 2026, "lease review and rental-deposit evidence toolkit — clause checks, SAM 3.1 damage…") and ZhenyuanPAN822/deposit-defender-desk (Apr 2026). 89 repos match "rental deposit" — [GitHub search](https://github.com/search?q=rental+deposit+created%3A%3E%3D2026-01-01&type=repositories)

**New idea: Bheed-Rakshak (crowd-crush risk for Bengaluru mass events)**
- The 4 Jun 2025 Chinnaswamy stampede at the RCB victory event killed 11. The Justice John Michael D'Cunha commission found the stadium unsuitable for mass gatherings, and of 515 police deputed only 79 were outside the gates — [Deccan Herald](https://www.deccanherald.com/india/karnataka/stampede-panel-says-no-to-big-events-at-chinnaswamy-stadium-3643027); [ESPN](https://africa.espn.com/cricket/story/_/id/45821694/probe-panel-deems-chinnaswamy-unsafe-large-scale-events)
- The Karnataka Crowd Control Bill (2025) was introduced in August 2025 and sent to a select committee — [PRS](https://prsindia.org/bills/states/the-karnataka-crowd-control-management-of-crowds-at-events-and-places-of-assembly-bill-2025). The High Court closed its suo-motu PIL on 27 Feb 2026 after hearing that the bill was under consultation — [LiveLaw](https://www.livelaw.in/high-court/karnataka-high-court/karnataka-high-court-crowd-control-bill-chinnaswamy-stadium-stampede-524922)
- Crowding: CROWDGUARD (Nov 2026), CrowdSafe-AI (Jun 2026), ts11-stampede-predictor (Apr 2026), and over 200 repos created in 2026 match "crowd management" — [GitHub search](https://github.com/search?q=crowd+crush+prediction+created%3A%3E%3D2026-01-01&type=repositories)

**New idea: Gig-Nyaya (Karnataka gig-worker welfare and deactivation companion)**
- Karnataka's Platform Based Gig Workers (Social Security and Welfare) Act, 2025 was notified in September 2025 — [Act PDF, PRS](https://prsindia.org/files/bills_acts/acts_states/karnataka/2025/Act72of2025KA.pdf). A Feb 2026 order set a 1% per-transaction welfare fee on aggregators — [SCC Online, 18 Feb 2026](https://www.scconline.com/blog/post/2026/02/18/karnataka-government-notifies-gig-workers-welfare-fee-mandatory/). On 3 Jul 2026 the High Court refused to stay the Act and told Swiggy, Zepto and others to deposit the fee with the court — [LiveLaw](https://www.livelaw.in/high-court/karnataka-high-court/karnataka-high-court-refuses-to-stay-state-gig-workers-act-asks-platforms-to-deposit-welfare-fund-with-court-539865) (search summaries). The Act covers disclosure of deactivation procedures — [Legal500](https://www.legal500.com/developments/thought-leadership/the-road-ahead-for-gig-worker-protection-in-karnataka/)
- Crowding: over 200 repos created in 2026 match "gig worker" (income insurance, ID verification, FairGig). None found specific to the Karnataka Act — [GitHub search](https://github.com/search?q=gig+worker+created%3A%3E%3D2026-01-01&type=repositories)

### Inferences
**Council scores for Inceptrix (1-10 each; J1 event fit, J2 sponsor and jury, J3 feasibility in 24h, software only, 4 people + 4 agents, J4 originality and crowding, J5 user evidence, J6 AI-workflow fit and offline demo). Reuse = how many of the 5 events it fits.**

| Idea | J1 | J2 | J3 | J4 | J5 | J6 | Total /60 | Reuse | One-line verdict |
|---|---|---|---|---|---|---|---|---|---|
| **Kere-Sentinel v2 (software only)** | 8 | 7 | 7 | 6 | 9 | 8 | **45** | 3 (Inceptrix, Hackcelerate Env, DevQuest AI&OI) | "Sustainable Systems + AI"; orbit-to-lake fits "beyond every boundary"; Doddagubbi Oct 2026 is fresh; IBM and Edulateral appeal; ThanushAnchan clone dents originality |
| **Khata-Kavalu (new)** | 8 | 7 | 6 | 7 | 9 | 8 | **45** | 3 (Inceptrix, DevQuest, Hackcelerate if adapted to TN patta) | Every Bengaluru juror knows the e-Khata mess; Nov 2026 FIR; 0 clones; PwC and IBM document-AI appeal. But the demo needs synthetic documents, and insider-issued "genuine" e-Khatas can't be caught by forensics alone, only by pattern rules |
| Thadam (Kavach-APK) | 8 | 7 | 7 | 3 | 9 | 8 | 42 | 5 (4 strong) | Strongest pain evidence (Bengaluru wedding-invite APKs, ₹5,059 crore city losses), but crowded, and a rebuild after DevQuest or Hackcelerate risks "pre-existing codebase" disqualification |
| OTP-Access | 7 | 6 | 6 | 8 | 7 | 8 | 42 | 4-5 | Original, but the emulator plus TalkBack automation is fragile in 24h; no Bengaluru hook; academic juries may find it niche |
| Gig-Nyaya (new) | 7 | 6 | 7 | 6 | 7 | 8 | 41 | 3 | Fresh Karnataka law, but the welfare fee is paid by platforms, not workers, so the worker-side value is thin; no named worker or count verified |
| Bheed-Rakshak (new) | 8 | 7 | 7 | 3 | 7 | 7 | 39 | 4 | Very relatable in Bengaluru, but evidence is from 2025 and it is one of the most cloned 2025-26 hackathon ideas |
| Agent Black Box | 5 | 6 | 7 | 4 | 6 | 10 | 38 | 5 (2 strong) | Best agent split, but a developer tool reads off-theme for "better nation" juries; 59 lookalike repos in 2026 |
| Deposit Shield | 6 | 5 | 8 | 3 | 7 | 8 | 37 | 3 | Safe build, but leaselens (Oct 2026) is almost the same product; reads as a rental-app trope |

- **Primary pick: Kere-Sentinel v2.** Changes from the 15 Dec playbook:
  - Drop the ESP32 float, since the team is software only.
  - Add a heavy-rain "first flush" trigger, because the Oct 2026 Doddagubbi kill was rain plus dump-yard leachate leading to low oxygen, not only a warm calm night.
  - Before 24 Dec, check by hand in Copernicus Browser whether Sentinel-2 chlorophyll or turbidity rose at Doddagubbi before 5 Oct 2026. Put that screenshot and a rainfall chart in the deck as "prototype material". This is research, not code, so it stays within the no-pre-existing-code rule.
  - Do not claim dissolved-oxygen readings.
  - Name ThanushAnchan/algal-bloom-early-warning as prior art if asked, and differentiate on Bengaluru lake polygons, rain-trigger backtest on dated kills, and the KSPCB/GBA complaint pack.
- **Backup: Khata-Kavalu.** Upload an e-Khata, sale deed or EC. It extracts fields (OCR in Kannada and English), checks consistency (PID vs ward vs survey number vs owner across documents), runs pattern rules from real 2026 cases (SARFAESI-route e-Khata on an ordinary sale deed; A-Khata jump from a fresh PID; flagged ward and date windows) and PDF forensics. It outputs a plain-language risk report plus a "verify at sub-registrar or e-Aasthi" checklist. Use synthetic documents only. Present it as "red flags to check", never "this document is fake".
- Thadam stays the team's cyber and fintech idea for DevQuest or Hackcelerate (see Q5), not for Inceptrix.

### Gaps
- GitHub repo search covers names, descriptions and topics only, so counts understate crowding. Devpost and Devfolio galleries were not searched this round.
- Whether the e-Aasthi portal offers public QR or PID verification that Khata-Kavalu could link to was not checked.
- Whether Sentinel-2 actually shows a pre-kill signal at Doddagubbi in Sept-Oct 2026 is unverified. It is the key risk for the primary pick.
- No named Bengaluru lake-group volunteer, property buyer or gig worker quote was found. Get one before the deck if possible.

## Q5. Reuse: can Kavach or other ideas from other events be pitched here, and what should not overlap?

### Takeaway
Re-using an **idea** is not banned. Re-using **code** is: anything built at DevQuest (22-23 Jan, Bengaluru) or Hackcelerate (29-30 Jan, Chennai) would be a "pre-existing codebase" by the 19 Feb final, and "reused solutions without meaningful modification" can be disqualified even in Round 1. So give Inceptrix an idea no other event builds. Kere-Sentinel v2 (or Khata-Kavalu) for Inceptrix, with Kavach/Thadam or Agent Black Box at DevQuest and Hackcelerate, keeps the two Bengaluru events apart.

### Cited Findings
- "Pre-built applications, copied repositories, or pre-existing codebases are strictly prohibited and will lead to immediate disqualification." — [inceptrix.in page JS](https://inceptrix.in/_next/static/chunks/app/page-26bc680328e3a66a.js)
- "Plagiarised work, reused solutions without meaningful modification … may result in disqualification." "Avoid … reused solutions that fail to demonstrate meaningful originality." — [Brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- 1.0 rule: "Repackaging or minor modifications of existing open-source projects will be disqualified" — [Unstop API, Inceptrix 2025](https://unstop.com/api/public/competition/1463456)
- Hackcelerate allows earlier work only if disclosed. DevQuest tracks are AI & Open Innovation, Web3 & Blockchain and Hardware. The team's reuse rule is: same idea fine, fresh repo at every kickoff, never the same idea at two events in one city — `research_notes/BeachHack and four event picks/context.md`

### Inferences
- **Re-pitching Kavach/Thadam at Inceptrix is technically allowed for Round 1** (24 Dec comes before any January build). It is **not sensible**:
  - (a) By 19 Feb a public Devfolio repo of the same project would exist from Hackcelerate, and perhaps DevQuest, inviting a pre-existing-code challenge.
  - (b) DevQuest and Inceptrix are both in Bengaluru, so jurors, mentors or student volunteers may overlap.
  - (c) Kavach is the most crowded idea in the pool.
- Suggested allocation (no duplicate idea at the two Bengaluru events):

| Event | Idea |
|---|---|
| DevQuest (Bengaluru, AI & OI) | Agent Black Box or Thadam |
| Hackcelerate (Chennai, Fintech) | Thadam, with prior work disclosed |
| BeachHack | Whatever the beach problem statement demands |
| Inceptrix (Bengaluru, Sustainable Systems) | Kere-Sentinel v2; backup Khata-Kavalu |

- Do not send Kere-Sentinel to Hackcelerate's Environment track if it is the Inceptrix pick, because building it in Chennai first creates the same pre-existing-code problem. If Hackcelerate needs an environment idea, use a different one.
- If the team decides on Thadam for Inceptrix anyway: write its deck fresh, note in the Round 1 file that the concept was also entered elsewhere, and start a brand-new repo at 11:00 on 19 Feb. The council still rates this as the higher-risk option.

### Gaps
- The organisers have not said whether entering the same idea at another hackathon must be disclosed. Ask the Tech Council contacts if it matters.
- Which idea DevQuest and Hackcelerate will actually get has not been decided yet (see the sibling notes for those events).
