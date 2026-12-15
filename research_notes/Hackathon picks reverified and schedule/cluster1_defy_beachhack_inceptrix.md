# Cluster 1 re-verification (as of 15 Dec 2026): DeFy'27, BeachHack Season 8, Inceptrix 3.0, and their picks

Method: I pulled the Unstop public APIs (`/api/v2/public/competition/{id}?round_lang=1`) for DeFy (1806122), BeachHack (1759192) and Inceptrix (1794479). The Devpost pages, defy.daocommunity.in, beachhack.in and inceptrix.in were rendered in Playwright. I also read the PDFs attached on Unstop: the BeachHack track brief and the Inceptrix brochure. Evidence news was checked through web search and fetches.

Pages I could not open or that were not useful:
- The defy-27.devpost.com overview timed out. Its /rules page did load.
- The inceptrix.in FAQ tabs ("Judging & IP", "Crucible scope") did not expand in headless Chromium.
- inceptrix.in/faq returns a 404.
- The beachhack.in main site is a placeholder ("Main website launches 19 December").
- The Deccan Herald Doddagubbi article returned a 403.
- I ran no direct reddit.com or x.com searches. Reddit appears only through news articles that quote Reddit posts.

## Q1. Deadlines, rounds and team size: can a team of 3 enter, and what is the smallest change that lets it?

### Takeaway
None of the three events lets a team of 3 enter. **Adding one woman student as a fourth member meets all three rules at once:** DeFy needs 4–6, BeachHack needs exactly 4, and Inceptrix needs 4–5 with at least one woman. The API flags show none of the three requires all members to come from the same college. The fourth member must be able to attend all three finals: 9–10 Jan (Chennai), 5–7 Feb (Chavakkad) and 19–20 Feb (Bengaluru). The deadlines are DeFy 24 Dec 11:59 PM IST, Inceptrix 24 Dec (submit by **5:00 PM IST** to be safe) and BeachHack 25 Dec 11:59 PM IST.

### Cited Findings
**DeFy'27 (VIT Chennai)**
- Unstop gives min_team_size 4 and max 6. Registration ends 2026-12-24T23:59 IST. The details text was updated 14 Dec 2026, 19:46. — [Unstop API](https://unstop.com/api/v2/public/competition/1806122?round_lang=1) / [Unstop page](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)
- **Round 1 (online idea submission, Unstop form):** open 11 Nov until **24 Dec 2026, 11:59 PM IST** (extended). Teams answer five questions: problem (who has it, how they cope, why that falls short), solution, track fit, "How does Web3 contribute? what goes on-chain and what would be lost without it", and business value and impact. "You don't need a working prototype." — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)
- **Round 2 (final):** the top 10 per track (30 teams) RSVP and build "the project they proposed in Round 1 over 24 hours on campus" on **9–10 Jan 2027**. Judges pick a top 10, who pitch on 10 Jan for a winner and runner-up in each track. "Can we change our idea after Round 1? No." — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [defy.daocommunity.in](https://defy.daocommunity.in/)
- Free entry. Open to UG and PG students of any discipline. Prize pool "₹20 Lakh+" is the "combined value of all prizes… Not all cash" (cash for each track's winner and runner-up, plus Crouton $2,000/$1,000/$300 for the top 3 per track, plus ElevenLabs, Adaption and CodeCrafters prizes). — [Unstop API prizes field](https://unstop.com/api/v2/public/competition/1806122?round_lang=1)
- **Required sign-ups (the sources disagree):** Unstop says every member must sign up on checkin.daocommunity.in. defy.daocommunity.in instead lists as "Required" a BharatLiquid sign-up through the DeFy link, a Heap Heap Hurray newsletter subscription and an Adaption sign-up. Unstop's round text also has a "Step 6: Subscribe to Heap Heap Hurray". — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [defy.daocommunity.in](https://defy.daocommunity.in/)
- **The Devpost rules page is out of date.** It still says "Submit by 15 December 2026, 11:59 PM IST" and names the venue as M.G. Auditorium. Unstop gives Kasturba Auditorium and the extended date. — [Devpost rules](https://defy-27.devpost.com/rules)
- DeFy'26 drew "1,500+ team submissions", against 30 shortlisted places. — [defy.daocommunity.in](https://defy.daocommunity.in/)

**BeachHack Season 8 (CODe, CCE Irinjalakuda; venue Chavakkad)**
- Unstop gives min and max team size 4, so exactly 4. Registration runs 1 Dec to **25 Dec 2026, 23:59 IST**. Gender is "A" (any). same_organisation is 0. Eligibility covers students (B.Tech, MBA, B.Sc CS/IT, "others: all"). — [Unstop API](https://unstop.com/api/v2/public/competition/1759192?round_lang=1)
- **Round 1, "Submission through Unstop":** 1 Dec 00:00 to **25 Dec 23:59 IST**. Submit an idea and abstract in one of six tracks using the official template at https://tinyurl.com/pitch-deck-bh08. — [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- **"Screening round (Online)":** 2 Jan to 6 Jan 2027, 23:59. Results are on 6 Jan and team confirmation runs 7–12 Jan. — [Unstop API rounds](https://unstop.com/api/v2/public/competition/1759192?round_lang=1); [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- **Offline round:** from **5 Feb 2027, 14:00 IST to 7 Feb, 13:00 IST** (36 h), with 25 teams. "Fresh problem statements are given at the hackathon… The idea you submit is only for shortlisting." — [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192)
- Free entry; "Food, stay and the beach are on us." Prize pool is ₹9L: BeachHack Open ₹1,00,000, HackForChrist (CCE students only) ₹50,000, and ₹7.5L in sponsor credits. Every participant gets one month of the n8n $50 plan. "Last season 210 teams applied and 21 got in." This is an MLH official 2027 season event. — [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192); [beachhack.in](https://www.beachhack.in/)

**Inceptrix 3.0 (Tech Council, FET, JAIN, Bengaluru)**
- Unstop gives min 4 and max 5. Registration runs 1 Nov to 24 Dec 2026, 23:59 IST. same_organisation is 0. — [Unstop API](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- Rule: "Each team must consist of 4–5 members. At least one female participant is mandatory in every team." — [Devpost rules](https://inceptrix-hackathon.devpost.com/rules); [Unstop](https://unstop.com/hackathons/inceptrix-30-faculty-of-engineering-and-technology-jain-deemed-to-be-university-1794479)
- **The Round 1 deadline time differs by source.** Devpost says "Dec 24, 2026 @ 11:30am UTC", which is **5:00 PM IST**. Unstop says 23:59 IST and inceptrix.in says "CUTOFF DEC 24, 23:59 IST". The brochure says to submit "through the INCEPTRIX website". — [Devpost](https://inceptrix-hackathon.devpost.com/); [inceptrix.in](https://inceptrix.in/); [brochure PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- Devpost calls the event a "Hybrid Mode" hackathon that takes submissions "from different portals". It listed 177 participants on 15 Dec. — [Devpost](https://inceptrix-hackathon.devpost.com/)

### Inferences
- One woman recruited as the fourth member, who can attend all three finals, unlocks all three events. Without a woman, only DeFy and BeachHack are open.
- Submit Inceptrix on Devpost by 5 PM IST on 24 Dec, and mirror the entry on Unstop and the inceptrix.in portal if allowed. Submit DeFy the same night and BeachHack on 25 Dec. The timing is tight but workable.
- Do all of DeFy's sign-ups for every member: Unstop, checkin.daocommunity.in, BharatLiquid, Heap Heap Hurray and Adaption. Doing all of them costs little and removes the risk from the conflicting lists.

### Gaps
- No official page says whether the fourth member can be added on Unstop after the team is formed, or whether a member can be swapped between shortlist and final. Inceptrix bars "unauthorised last-minute changes" to team composition ([brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)).

## Q2. AI policy per round (deck/abstract, coding tools in the build, pre-built code, internet at the venue)

### Takeaway
**DeFy** explicitly allows generative AI (ChatGPT, Claude, Copilot) and does not ban AI-written Round 1 answers. **Inceptrix** allows AI "responsibly" but says "unmodified AI-generated content is not acceptable", so the deck must be visibly human-edited, with external resources acknowledged. **BeachHack** publishes no AI rule anywhere I could read. None of the three states a rule on pre-built code or venue internet. Ask the organisers in writing.

### Cited Findings
- **DeFy, both rounds:** "You may use generative AI and LLM tools, such as ChatGPT, Claude or GitHub Copilot, to build your project." It follows the MLH Code of Conduct. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [Devpost rules](https://defy-27.devpost.com/rules); [defy.daocommunity.in](https://defy.daocommunity.in/)
- DeFy: "Your Round 2 project must match your Round 1 submission and track." Teams build "over 24 hours on campus". No clause bans code written before the event. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)
- **Inceptrix:** "AI tools may be used responsibly, but unmodified AI-generated content is not acceptable. Participants must acknowledge relevant external resources." Also: "Plagiarised work… and reused solutions without meaningful modification are prohibited." — [Devpost rules](https://inceptrix-hackathon.devpost.com/rules)
- Inceptrix brochure, Round 1 don'ts: "Do Not Depend Entirely on AI-Generated Content: AI tools should not replace independent thinking or technical understanding… Ensure that your submission reflects original contributions, critical evaluation, and meaningful customisation." The general guidelines add that "unmodified AI-generated content may result in disqualification." — [brochure PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- **Inceptrix Round 1 requires a prototype:** "Prototype: Include your prototype or supporting demonstration material", plus team roles. — [Devpost](https://inceptrix-hackathon.devpost.com/)
- **BeachHack:** the Unstop page, the track PDF and beachhack.in say nothing about AI tools, pre-built code or internet. The page cites the MLH Code of Conduct, Privacy Policy and Contest Terms. Its "Buildable in a weekend… four people, working version by Sunday morning" wording and "Nobody gets a head start" (problem statements are released on site) suggest the build starts fresh. — [Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192); [track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf)

### Inferences
- The three-agent workflow is explicitly allowed at DeFy. It is probably fine at Inceptrix as long as the team can explain and defend the code ("must be prepared to explain and defend"). At BeachHack it is unconfirmed.
- For the Inceptrix deck, write in the team's own words, keep drafts, and add an "AI assistance" acknowledgement line.
- At BeachHack the problem statement is new on site, so pre-built hardware modules (the "Ellai board") may be questioned. Ask before building them.

### Gaps
- Venue internet or Wi-Fi is not stated for any of the three. Carry hotspots on two different networks.
- No official text addresses pre-built code or boards for any of the three. Email chennai.daocommunity@vit.ac.in (DeFy), techcouncil.fet@jainuniversity.ac.in (Inceptrix) and the BeachHack organisers (via Unstop or Instagram @beach.hack).
- beachhack.in launches 19 Dec and may publish rules then. Re-check it on 19–20 Dec.

## Q3. DeFy: is it Web3-only, and do zk-Ellai and Thanga-Seettu Proof hold up?

### Takeaway
**Yes, DeFy is Web3-only:** "All projects must be Web3-based", with case-by-case exceptions only for "exceptionally strong" projects. **The core evidence for zk-Ellai holds:** Sri Lanka arrested 11 Pamban fishers between Dhanushkodi and Mannar on 11 Dec 2026, "the third in a week". The "~425 arrested since June 2024" figure was not re-verified, so replace it with a dated recent incident. **Thanga-Seettu's anchor case is real but dated:** the ED raids on Pranav Jewellers took place in Nov 2023. The 2026 follow-ups (ED/EOW probe, a High Court hearing on 23 Jul 2026) come only from a secondary site. Both picks fit the tracks.

### Cited Findings
- Web3-only rule and the three tracks. **DeFi** ("lending, liquidity, derivatives, payments and new ways for value to move on-chain", sponsor BharatLiquid). **Public Goods** ("infrastructure, identity, governance and access that others can build on"). **Open Innovation** (sponsor Unity). Bounties from Unity and Adaption are open to every track. "Full briefs drop to registered teams first, along with sponsor problem statements." — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122); [defy.daocommunity.in](https://defy.daocommunity.in/)
- Judging (no weights published): innovation and originality, technical complexity, feasibility, real-world impact, scalability and sustainability. — [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)
- On 11 Dec 2026, 11 Tamil Nadu fishers from Pamban (Rameswaram) were arrested "in the midsea between Dhanushkodi and Mannar after allegedly crossing the IMBL". The trawler was seized, and this was "the third in a week". — [UNI, 11 Dec 2026](https://www.uniindia.com/south-india/external-tn-fishermen-arrested-11ms16/273709)
- Further 2026 arrests: 22 fishers near Katchatheevu and 12 from Rameswaram in May. — [Telangana Today](https://telanganatoday.com/sri-lankan-navy-arrests-22-tn-fishermen-near-katchatheevu); [Telangana Today, May 2026](https://telanganatoday.com/12-rameswaram-fishermen-held-by-sri-lankan-navy-amid-palk-strait-tensions). Nine fishers and two boats were taken near Kodiakkarai on 3 Jan 2026. — [News On AIR](https://www.newsonair.gov.in/sri-lankan-navy-seizes-two-boats-and-arrests-nine-indian-fishermen-near-kodiakkarai)
- Sri Lankan outlets describe the same events as "poaching"/"infiltrating Sri Lankan waters". — [Ada Derana](https://www.adaderana.lk/news/121238/four-tamil-nadu-fishermen-arrested-for-poaching-in-sri-lankan-waters-)
- Year-to-date totals conflict. A search summary attributes "119 TN fishermen apprehended and 17 boats confiscated in 2026" and other conflicting custody figures to OrissaPOST items ([1](https://www.orissapost.com/?p=910847), [2](https://www.orissapost.com/?p=889786)). I did not open these, so treat the figures as unverified.
- Pranav Jewellers: ED searches under PMLA in an alleged ~₹100 crore gold-investment Ponzi case from a Trichy EOW FIR. ₹23.70 lakh cash and 11.60 kg of bullion and jewellery were seized. The searches were in Nov 2023. — [Taxscan](https://www.taxscan.in/ed-raids-jewellers-in-alleged-rs-100-crore-ponzi-scheme-scam/345780); [PSU Watch (ED release)](https://psuwatch.com/press-releases/ed-tn-searches-ponzi)
- A secondary site reports an Aug 2026 ED/EOW probe into Pranav's "Rathna"/"Navarathana" gold-savings schemes and a High Court hearing on mortgaged properties on 23 Jul 2026, with no charge proven. — [Oquilia](https://www.oquilia.com/news/pranav-jewellers-gold-savings-scheme-ed-eow-probe). I did not fetch this page, so it is unverified.

### Inferences
- **zk-Ellai, track and judge fit:** Public Goods fits better than Open Innovation, because a public verifier for maritime evidence is infrastructure others build on. It answers "what would be lost without Web3": a publicly verifiable proof that does not reveal the fishing grounds.
- **zk-Ellai's main weak point is trust in the beacon.** The fisher controls the GPS, so a proof over self-reported fixes proves little. Sharpen the pitch by signing fixes on a tamper-evident board (ESP32 plus an ATECC608 secure element, or a government AIS/NavIC transponder feed) and saying so on the Round 1 form.
- **zk-Ellai, framing:** Sri Lankan media frame many of these arrests as real poaching. Pitch the proof as protection for compliant boats, not as a claim that every arrest is wrongful.
- **Thanga-Seettu:** lead with the Pranav case as "2023 collapse, probe still running in 2026", and add a 2025–26 Tamil Nadu jeweller-scheme case if one can be found. Proof of liabilities is a known exchange pattern, so originality comes from the passbook-QR saver flow and the solvency warning.
- An optional sharper variant is **"zk-Ellai + attested beacon"**. It puts the hardware builder to work, but DeFy's final runs 9–10 Jan.

### Gaps
- The figure of 425 arrested and 58 boats seized since June 2024 (The News Minute / Siasat) was not re-opened.
- No official 2026 total was found from the MEA or Parliament.
- I did not check for an existing "zk geofence / proof of location" project gallery (ETHGlobal, Devpost) to judge how crowded the idea is.
- No source confirmed whether a 2025–26 Tamil Nadu jeweller-scheme collapse more recent than Pranav exists.

## Q4. BeachHack: what do the track briefs actually say, and do Kadal-Kavalan and Joli-Kenni fit?

### Takeaway
The track PDF lists six domains. Each has an in-scope list, a "NOT THIS TRACK" line and four shortlisting questions. **Kadal-Kavalan fits Earth Systems and The Edge strongly.** Muthalapozhi had another fatal capsize on 31 Jul 2026, and one fisher was still missing 10 days later. **Joli-Kenni fits The Trust Layer** under "fraud and scam defence". The idea only decides shortlisting, because a fresh problem statement is set on site.

### Cited Findings (all from the [track PDF](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/7e2d4b56-fff5-4164-babc-958f17658046.pdf) unless noted)
- **The Toolchain:** in scope are developer experience, build and deploy, observability, debugging, dependency safety, model gateways and cost, and self-hosted infrastructure. "NOT THIS TRACK: a project management app for developers." The "why now" points include "Nobody can tell you which lines a model wrote" and "Every AI feature added a gateway and nobody owns the bill". To be shortlisted: what exists and where it fails, why this is a build and not a config file, who the developer is, and why they would switch.
- **The Trust Layer:** in scope are threat detection, prompt injection, deepfakes and provenance, fraud and scam defence, identity, supply chain integrity, and applied cryptography. "NOT THIS TRACK: a password manager with a new interface." The "why now" points include "The instruction and the data arrive through the same pipe" and "The expensive error is the false positive". To be shortlisted: the attacker, the engineering and "why a confidence score on a model does not settle it", the cost of being wrong both ways, and where it sits and who pays.
- **The Edge:** in scope are on-device models, robotics and drones, vision at the edge, sensor networks, industrial and agricultural monitoring, assistive devices, low-power hardware, and Indic speech. "NOT THIS TRACK: a sensor that posts readings to a dashboard." To be shortlisted: the physical place ("the machine, the field, the boat"), what runs on the device versus the server within its power, memory and cost budget, "the decision it drives… a reading nobody acts on is a dashboard", and who buys, mounts and maintains it.
- **Earth Systems:** in scope are fisheries and the sea, floods and landslides, rivers and groundwater, coastal erosion, soil and food supply, waste and energy, and early warning. "NOT THIS TRACK: a dashboard of climate statistics." The "why now" points include "The warning existed. The delivery did not." and "The best dataset in a fishing village is in people's heads." To be shortlisted: the person and the decision, the engineering, **"What already exists: something official already measures this. Say what it is and why it has not solved the problem"**, and who it reaches in time.
- **"The Bar"**, applied to every track: a person not a category; evidence not assumption ("a conversation you had, a number you found"); real technical depth ("A CRUD app with a chat box on it is not a hard part"); knowing what exists; a reason it gets used, including "the one number that would tell you it worked"; and buildable in a weekend.
- **Muthalapozhi, 31 Jul 2026:** a fibre boat with four aboard capsized about 100 m from the estuary at around 8:30 PM. Two men (Shijin, 32, and Freemon, 28, from Anchuthengu) went missing. Freemon's body was found about 20 km away. — [Onmanorama, 2 Aug 2026](https://www.onmanorama.com/news/kerala/2026/08/02/fisherman-body-recovered-muthalapozhi.html). Shijin was still untraced after 10 days, and INS Kalpeni joined the search. — [Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/ins-kalpeni-arrives-as-missing-fisherman-remains-untraced-for-10-days-1790044)
- A separate capsize near Vizhinjam harbour happened the same night. — [Kerala Kaumudi](https://keralakaumudi.com/kerala/general/boat-capsizes-in-muthalapozhi-and-sinks-in-vizhinjam-search-underway-for-four-people-at-sea-1786666). Two missing fishers were found dead in separate Kerala boat accidents, reported around 6 Dec 2026. — [Telangana Today](https://telanganatoday.com/two-missing-fishermen-found-dead-in-separate-kerala-boat-mishaps)
- **Joli-Kenni evidence:** 8 Keralites were among 283 rescued from Myanmar trafficking and scam rackets (March 2025). — [Asianet Newsable](https://newsable.asianetnews.com/kerala-news/8-keralites-among-283-rescued-from-human-trafficking-racket-in-myanmar-victims-share-ordeal-of-job-scams-anr-ssye72). In Jan 2026, three more Malayalis trapped in the Golden Triangle returned home, bringing those repatriated through NORKA Roots to 11. — [Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/we-had-to-do-cybercrimes-in-golden-triangle-region-three-more-malayalis-who-were-victims-of-job-fraud-brought-back-1497193)

### Inferences
- **Kadal-Kavalan:** pick Earth Systems as the single track and use the Edge language: a device on the boat that decides on capsize offline. The application must answer "what already exists" by naming the official ocean-state forecasts (INCOIS) and any government transponder or distress-alert scheme, and saying why they missed the Muthalapozhi bar crossing. A dated 31 Jul 2026 incident is better evidence than the 11-year aggregate.
- **Joli-Kenni:** this answers The Trust Layer's "cost of being wrong both ways". Its "the LLM never decides the verdict" design answers the prompt-injection point. Use a Jan 2026 case as the lead evidence.
- Neither pick is a dashboard, so both clear the "NOT THIS TRACK" lines.

### Gaps
- The figure of 469 dead and 160 missing in 11 years (Daily Pioneer) was not re-opened.
- I did not confirm whether a government transponder or NavIC distress-alert scheme already covers Kerala's small boats.
- MEA eMigrate list access was not tested.
- It is unclear whether one team may submit two ideas.

## Q5. Inceptrix: judging criteria, the anonymous-deck rule, Round 2 dates and fee, and whether Kere-Sentinel and Deposit Shield hold up

### Takeaway
Inceptrix is open innovation with "No fixed tracks". It is judged on originality, innovation, problem relevance, feasibility, implementation, effectiveness, impact, presentation clarity and technical justification, with no weights. inceptrix.in labels the 1–9 Jan evaluation a **"DOUBLE-BLIND REVIEW"**, but **I found no explicit "remove names and logos from the deck" rule.** The no-names deck is an inference: low-cost, and safe to follow. Round 2: finalists are announced 10 Jan (Unstop shows 11 Jan), the **₹1,000 fee is paid 11–20 Jan** by the **top 120 teams**, and the 24 h final runs **19 Feb 08:00 to 20 Feb 20:00 IST** at JAIN FET. **Kere-Sentinel's lead evidence is wrong:** the Doddagubbi fish kill was in early **Oct 2026**, not Nov 2025. Its preliminary cause was **low oxygen after rain mixed with pollution from a dumping yard (leachate)**, not sewage or an algal bloom.

### Cited Findings
- Judging: "originality, innovation, problem relevance, technical feasibility, implementation approach, solution effectiveness, and real-world impact, along with clarity of presentation and technical justification." Round 1 screening covers "originality, innovation, problem identification, technical feasibility, and the proposed implementation approach". — [Devpost](https://inceptrix-hackathon.devpost.com/); [Devpost rules](https://inceptrix-hackathon.devpost.com/rules); [Unstop round text](https://unstop.com/api/v2/public/competition/1794479?round_lang=1)
- inceptrix.in timeline: "EVALUATION PERIOD, JANUARY 1–9, 2027, Jury assessment, technical screening, and feasibility scoring. JURY ASSESSMENT · DOUBLE-BLIND REVIEW". "OPEN INNOVATION: No fixed tracks." — [inceptrix.in](https://inceptrix.in/)
- Round 1 content: problem statement, proposed solution, tech stack, feasibility, implementation approach, team roles, and prototype or demonstration material. — [Devpost](https://inceptrix-hackathon.devpost.com/)
- FAQ: "For the top 120 shortlisted teams… ₹1,000 per team applies (payable between January 11 and January 20, 2027)." — [inceptrix.in](https://inceptrix.in/)
- Unstop rounds: Evaluation 1–10 Jan; Finalist Announcement 11 Jan; Final Round Registration 12–20 Jan ("₹1,000 per team… exclusively to teams qualifying for Round 2"); On-Ground Final from 2027-02-19T08:00 to 2027-02-20T20:00 IST. — [Unstop API](https://unstop.com/api/v2/public/competition/1794479?round_lang=1). Devpost and the brochure give the finalist announcement as 10 Jan and registration as 11–20 Jan. — [Devpost](https://inceptrix-hackathon.devpost.com/); [brochure](https://d8it4huxumps7.cloudfront.net/uploads/attachements/files/676113fe-1c18-46f4-8f87-fb483cd0292e.pdf)
- Prizes are ₹1,25,000, ₹75,000 and ₹50,000 (₹2.5L in total). Inceptrix 2.0 had 700+ team registrations and 100 teams shortlisted. — [inceptrix.in](https://inceptrix.in/); [Devpost](https://inceptrix-hackathon.devpost.com/)
- **Doddagubbi:** the Better India article (16 Oct 2026) says the die-off happened "nearly a week" earlier, with the earliest report on 5 Oct 2026. The 125-acre lake is in Mahadevapura. The Fisheries Department said "Prima facie, the fishes died due to asphyxiation", from rainwater mixing with pollution from a dumping yard and "causing a shortage of oxygen". KSPCB is issuing notices to BSWML because "leachate from a nearby dumping yard is suspected". — [The Better India](https://thebetterindia.com/conservation/nature/doddagubbi-lake-fish-kill-bengaluru-polluted-runoff-12678101). Birds died at the lake in mid-October. — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/after-fish-kill-birds-drop-dead-at-bengalurus-doddagubbi-lake-3810326) (search snippet only; the page returned 403)
- **Deposit Shield evidence, which is current:** a Bengaluru tenant got back ₹19,604 of a ₹1 lakh deposit (14 Jul 2026), with Reddit users reporting similar cases. — [Business Today](https://www.businesstoday.in/latest/trends/story/rs1-lakh-deposit-rs19604-returned-bengaluru-tenant-alleges-massive-deduction-by-landlord-542774-2026-07-14). An owner cut ₹51,000 for repainting, a case that started as a Reddit post. — [Free Press Journal](https://www.freepressjournal.in/viral/bengaluru-tenant-alleges-owner-cut-51000-security-deposit-to-repaint-flat-reddit-post-sparks-debate). In another case a landlord vanished without returning the deposit. — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-security-deposit-scam-landlord-vanishes-without-returning-deposit-to-tenant-3775530)

### Inferences
- **Kere-Sentinel needs fixing before 24 Dec.** The demo ("Replay Doddagubbi, Nov 2025") has the wrong date. The mechanism is also wrong for this case: it was a rain-runoff and leachate pulse, not a bloom plus a calm-night crash, so a chlorophyll-only model would likely miss it. **Sharper alternative, "Kere-Sentinel v2: rain-pulse fish-kill warning":** combine a forecast rain trigger, the lake's catchment polluters (dumping yards, STP outfalls from OpenCity or OSM) and Sentinel-2 turbidity and chlorophyll into an oxygen-crash risk score. Backtest it on the dated Doddagubbi event of about 5 Oct 2026, and file the complaint pack to KSPCB. This matches the official preliminary cause.
- Use a no-names, no-logos deck. The cost is low and it respects "double-blind".
- **Deposit Shield is weaker:** a rental-evidence app on open innovation, with no sponsor angle. Keep it as the backup.

### Gaps
- I could not open the inceptrix.in FAQ sections "Judging & IP" and "Crucible scope", which may cover IP, hardware allocation and internet.
- No explicit anonymous-deck instruction was found.
- The Gangashetty "₹4 crore revival" claim and the KSPCB NGT affidavit (OA 207/2024) were not re-opened.

## Q6. Council scores (1–10 per criterion; total out of 60)

### Takeaway
The strongest picks are **Kadal-Kavalan (44)** and **zk-Ellai (44)**, then **Joli-Kenni (42)**, **Thanga-Seettu (42)** and **Kere-Sentinel v2 (42, replacing the original at 38)**. **Deposit Shield (37)** is the weakest. Each score below comes with one line of reasoning based on the cited findings above.

### Cited Findings
Each score's line of reasoning rests on the sources cited in Q1–Q5:
- **zk-Ellai (DeFy, Public Goods)**, total **44/60**
  - Judge 7: Web3 is essential, and the zk work adds technical complexity, but judges will probe beacon trust.
  - Sponsor 5: no zk or maritime sponsor. BharatLiquid backs DeFi and Unity backs Open Innovation.
  - Feasibility 7: a Noir half-plane check needs no hardware; the proving time is the risk.
  - Originality 8: a privacy-preserving proof that a boat stayed in Indian waters is rare.
  - User evidence 8: arrests on 11 Dec 2026, "third in a week" ([UNI](https://www.uniindia.com/south-india/external-tn-fishermen-arrested-11ms16/273709)).
  - AI-workflow fit 9: AI is explicitly allowed, and the circuit, contract and UI are clean modules.
- **zk-Ellai + attested beacon (alternative)**, total **43**
  - Judge 8: closes the "who signs the GPS" hole.
  - Sponsor 5.
  - Feasibility 6: secure-element parts and a 24 h build.
  - Originality 8.
  - User evidence 8.
  - AI-workflow fit 8: hardware is mocked first.
  - Use it as an upgrade line in Round 1, not a replacement.
- **Thanga-Seettu Proof (DeFy, DeFi)**, total **42**
  - Judge 7: the reason for using a chain (a public liabilities commitment) is clear.
  - Sponsor 6: DeFi track sponsor BharatLiquid.
  - Feasibility 8: a Merkle-sum tree and contracts are simple.
  - Originality 6: proof of liabilities is a known exchange pattern.
  - User evidence 6: the Pranav case dates from 2023, with 2026 updates only from a secondary site.
  - AI-workflow fit 9.
- **Kadal-Kavalan (BeachHack, Earth Systems/Edge)**, total **44**
  - Judge 9: matches "fisheries and the sea… early warning" and "the boat" word for word.
  - Sponsor 6: n8n credits fit the escalation flow.
  - Feasibility 7: ESP32, IMU, GPS and LoRa parts are cheap; sea testing is the risk.
  - Originality 7: a harbour-bar go/no-go plus capsize SOS is narrower than a generic fisher app.
  - User evidence 9: the Jul 2026 Muthalapozhi deaths ([Onmanorama](https://www.onmanorama.com/news/kerala/2026/08/02/fisherman-body-recovered-muthalapozhi.html)).
  - AI-workflow fit 6: no AI rule is published, the problem statement changes on site, and pre-built boards may not be allowed.
- **Joli-Kenni (BeachHack, Trust Layer)**, total **42**
  - Judge 8: fraud and scam defence, plus a "cost of being wrong" answer.
  - Sponsor 5.
  - Feasibility 8: no hardware.
  - Originality 7: checks agent licence, visa type and route.
  - User evidence 7: the Jan 2026 NORKA Roots repatriations ([Kerala Kaumudi](https://keralakaumudi.com/en/kerala/general/we-had-to-do-cybercrimes-in-golden-triangle-region-three-more-malayalis-who-were-victims-of-job-fraud-brought-back-1497193)).
  - AI-workflow fit 7: the AI rule is unknown.
- **Kere-Sentinel as written (Inceptrix)**, total **38**
  - Judge 7: strong problem relevance.
  - Sponsor 4: no sponsors are named.
  - Feasibility 7: Earth Engine plus a float prop.
  - Originality 8.
  - User evidence 5: the date and mechanism of the lead case are wrong ([Better India](https://thebetterindia.com/conservation/nature/doddagubbi-lake-fish-kill-bengaluru-polluted-runoff-12678101)).
  - AI-workflow fit 7: AI is allowed, but the deck must be human-edited.
- **Kere-Sentinel v2, rain-pulse runoff and leachate warning (alternative)**, total **42**
  - Judge 8: the mechanism matches the official preliminary cause, and a backtest is possible.
  - Sponsor 4.
  - Feasibility 7.
  - Originality 8.
  - User evidence 8: the Oct 2026 kill, with a Fisheries Department quote and KSPCB notices.
  - AI-workflow fit 7.
- **Deposit Shield (Inceptrix)**, total **37**
  - Judge 6: fits open innovation, but it is a familiar rental app.
  - Sponsor 3.
  - Feasibility 8.
  - Originality 5.
  - User evidence 7: Business Today (Jul 2026) and Reddit cases reported by the Free Press Journal.
  - AI-workflow fit 8: software only.

### Inferences
- Plan priorities: (1) recruit a fourth member, a woman, before about 20 Dec; (2) Inceptrix with Kere-Sentinel v2 by 5 PM on 24 Dec; (3) DeFy with zk-Ellai on 24 Dec; (4) BeachHack with Kadal-Kavalan on 25 Dec.
- Thanga-Seettu and Joli-Kenni are reserves. Submit them only if an event allows a second entry.

### Gaps
- The user-evidence scores rest on news, not on direct Reddit or X searches, which were not run.
- I did not check how crowded these ideas are on GitHub or in Devpost galleries in this pass.
