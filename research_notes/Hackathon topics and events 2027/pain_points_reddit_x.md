# Under-served user pain points (Reddit / X / HN / niche forums, 2025-2026) as niche 24-48h hackathon projects

Method note (read first): reddit.com could not be searched or fetched from this environment. The search API rejected `allowed_domains: reddit.com` with "domains not accessible to our user agent", and news.ycombinator.com could not be fetched directly either (DNS blocked). Reddit and X evidence below therefore comes **second-hand**, from news outlets that wrote up viral Reddit/X posts (Asianet Newsable, Deccan Herald, Tribune) and from X posts that turned up in search results. Hacker News evidence comes from search-result excerpts of HN threads. Upvote and reply counts were almost never visible, so engagement is marked "not visible" unless a source states it. No quotes were invented. Short quoted fragments come from search-result excerpts; everything else is paraphrase.

---

## Q1. Which pain points recur across multiple threads (strong signal)? Full catalogue grouped by domain

### Takeaway
The strongest signals in India are **(a) rental security-deposit disputes and bait listings in Bengaluru** (several viral Reddit posts covered by the press), **(b) civic complaints closed without a fix ("ghost fixes") on BBMP Sahaaya**, and **(c) "data mismatch between two government systems" rejections**: EPFO vs Aadhaar/bank, ITR vs AIS/26AS, GSTR-2B vs purchase books. Pattern (c) repeats across three separate domains, so a "pre-flight mismatch checker" is a reusable, demo-friendly idea. Globally, the strongest recurring signal is **multi-agent AI coding coordination** (at least 10 HN threads in 2025-26) and **MCP token/cost bloat**.

### Cited Findings: catalogue (33 pain points)

Each entry gives: evidence, who suffers, current workaround and why it fails, a 24-48h MVP, and why it is not generic. MVPs and "why not generic" are the researcher's design inferences. The evidence lines are cited.

#### A. India: housing, rentals, civic life

**1. Security deposit withheld or landlord disappears (Bengaluru)** (STRONG, recurring)
- Evidence: A tenant's Reddit post about a ₹40,000 deposit went viral. The landlord allegedly threatened him and wanted to keep ₹14,000, citing a one-month-deduction clause. — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/landlord-threatened-me-bengaluru-tenant-deposit-dispute-post-goes-viral-internet-reacts-articleshow-mbkkhqa)
- Evidence: A BTM Layout tenant posted on Reddit that his landlord vanished and stopped answering calls after he vacated. He offered his agreement, chats and bank records as proof and asked Karnataka Police to act. — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-security-deposit-scam-landlord-vanishes-without-returning-deposit-to-tenant-3775530)
- Evidence: Karnataka has no legal cap on security deposits, many agreements are unregistered, and the suggested recourse is legal notice, then civil court or consumer forum. A Whitefield tenant's ₹3.5 lakh deposit was met with silence. — [NoBroker news](https://www.nobroker.in/news/karnataka/bangalore/bengaluru-rental-woes-security-deposit-refund-guide/)
- Evidence: A separate case went viral on X/Tribune: a Mumbai comedian's ex-landlord withheld a deposit and the police intervened. — [Tribune](https://www.tribuneindia.com/news/trending/mumbai-comedians-plea-for-help-goes-viral-as-ex-landlord-withholds-deposit-police-come-to-rescue-587642)
- Who suffers: migrant tech workers and students renting in Bengaluru, Pune and Mumbai, with deposits of 3-10 months' rent.
- Workarounds and why they fail: WhatsApp photos and chats are scattered, there is no timestamped move-in inventory, and a legal notice costs a lawyer's fee. Consumer-forum filing (E-Jagriti, which absorbed e-Daakhil in Jan 2025, per [Wikipedia](https://en.wikipedia.org/wiki/E-Jagriti)) is intimidating.
- MVP: a "Deposit Shield" PWA with (1) a guided move-in/move-out room-by-room photo checklist, hashed and timestamped (a hash anchored to email or a public log), (2) an agreement clause scanner flagging deduction clauses, (3) a one-click generator for a legal-notice draft plus an E-Jagriti complaint pack, in Kannada/Hindi/English.
- Why not generic: it is about evidence integrity plus a jurisdiction-specific escalation workflow, not a chatbot.

**2. Bait listings: price jumps when you call, stale listings, unresponsive brokers (Bengaluru)**
- Evidence: An r/bangalorerentals user said listings were outdated and brokers unresponsive, and a ₹32K flat was quoted at ₹38-40K on contact. Other commenters said they could relate (reply count not visible). — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/bengaluru-man-house-hunt-turns-frustrating-as-rs-32k-flat-jumps-to-rs-40k-articleshow-ruo4pgp)
- Evidence: Owners list different rents on different proptech platforms and demand higher-than-listed rent. — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fhome-owner-in-bengaluru-raises-rent-by-rs-10k-revises-amount-after-facing-flak-online-2675847)
- Evidence: Reddit post "Bangalore's rental market is getting ridiculous": ₹70K/month for a 2BHK with a ₹3-4 lakh deposit. — [Asianet Newsable](https://newsable.asianetnews.com/karnataka-news/bengaluru-rental-shock-rs-70000-monthly-rent-and-rs-4-lakh-deposit-for-2bhk-goes-viral-articleshow-niz7ii1)
- MVP: a crowdsourced "listed vs quoted" rent ledger. A browser extension captures a listing (ID, platform, price), and after the call the user logs the quoted price. The tool then shows cross-platform duplicate detection (same flat photos, perceptual hash) and a listing-freshness score.
- Why not generic: perceptual-hash duplicate detection across platforms plus quote-drift data is a novel dataset.

**3. Water tanker price gouging for apartments (Bengaluru)**
- Evidence: Private tankers charge up to ₹3,000. The Sanchari Cauvery scheme (May 2025) caps 12,000 L at ₹1,290 and has an app with OTP delivery verification. — [The Week](https://www.theweek.in/news/india/2025/05/10/sanchari-cauvery-launched-to-curb-private-water-tanker-mafia-in-bengaluru.html)
- Evidence: An earlier price cap "had little effect" and enforcement was "almost nil", and suppliers demanded 6-month contracts. — [The Hindu via PressReader](https://www.pressreader.com/india/the-hindu-international-9BN2/20240314/281676849885283); [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-scarcity-worsens-tanker-prices-surge-up-to-rs-2850-2913143)
- Caution: a student GitHub project ("jalsetu") already does sump forecasting plus a fair-price check. — [GitHub](https://github.com/payaswini126/jalsetu-tanker-scheduler). Any team must differentiate, for example with an RWA-level purchase audit or a multi-society pooled booking.
- MVP: an RWA water dashboard with a sump-level sensor (or manual entry), a consumption forecast, a price-vs-cap audit of every tanker bill, and pooled bookings across neighbouring societies.

**4. "Ghost fixes": pothole and civic complaints closed without repair (BBMP Sahaaya)** (STRONG, recurring across years)
- Evidence: Commuters said Sahaaya complaints were marked resolved with no action on the ground, and officials marked them "long-term" and closed them (2025). — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/commuters-exasperated-by-bbmps-apathy-over-potholes-3686539)
- Evidence: An older report says complaints were closed in a hurry, and one was closed again after being reopened. — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fbbmps-online-redress-forum-closing-2151152)
- Evidence (X, Oct 2025): a post said BBMP's "Fix Pothole" app was rated 1.7 on the Play Store, rejected complaints through glitches and had no iOS version, and claimed 70% of reports go unresolved (the 70% figure is unverified). — [X @muruga_abi](https://x.com/muruga_abi/status/1976089320860811776)
- MVP: a "Ghost-Fix Auditor". Citizens re-photograph closed complaints at the same geotag, and image comparison (before/after) flags fake closures. A public ward-level "closure honesty" leaderboard plus an auto-filed appeal follow.
- Why not generic: it is an accountability layer over an existing government system, built on computer vision plus geodata.

**5. RWA/society maintenance fund opacity**
- Evidence: Resident-vs-RWA court cases mostly concern financial transparency, hidden maintenance hikes and misuse of sinking funds (Noida/Gurugram). — [ThePrint](https://theprint.in/ground-reports/residents-in-noida-gurugram-are-taking-rwas-to-courts-a-case-for-every-dispute/2931980/)
- Evidence: A Gurugram township protested a 90% maintenance hike and demanded audited accounts and vendor details. — [Business Standard](https://www.business-standard.com/amp/finance/personal-finance/maintenance-fee-rises-90-in-gurugram-township-what-to-check-before-buying-126100500295_1.html)
- Workarounds and why they fail: MyGate/NoBrokerHood handle payments and gate entry, but residents still cannot see per-vendor spend or compare quotes. Vendor apps are run by the committee.
- MVP: a resident-side "open books" tool. It ingests the bank statement CSV or UPI collection export, categorises vendors, flags anomalies (duplicate vendors, a sudden jump versus the 12-month median), and generates the RTI-style or Registrar of Societies request letter.

**6. Monsoon flood road status (Chennai, also Bengaluru and Mumbai)**
- Evidence: A Hugging Face dataset compiles 168 crowdsourced Chennai flood reports from Nov-Dec 2025. — [HF dataset](https://huggingface.co/datasets/CashlessConsumer/chennai-flood-history)
- Evidence: The OSM India crowdsourced flood map showed 832 inundated roads reported (date not shown). — [OSM India](https://www.openstreetmap.in/flood-map/chennai.html); code: [GitHub osm-in/flood-map](https://github.com/osm-in/flood-map)
- MVP: Tamil voice/WhatsApp flood reporting (Bhashini ASR), which writes to an OSM-based layer and gives "avoid these roads" routing for two-wheelers and ambulances. A replay demo can use the 2025 dataset.
- Why not generic: it combines vernacular voice, crisis mapping and routing, with a real 2025 dataset ready for the demo.

#### B. India: money, tax, government portals

**7. UPI "debited but not credited": users do not know they are owed ₹100/day**
- Evidence: RBI turnaround-time rules: P2P failed transfers must auto-reverse by T+1, with ₹100/day compensation for delay; merchant failures have T+5. You need the RRN to complain. — [Digit Kerala](https://digitkerala.com/upi-failed-transaction-refund-rbi-rules/); [Insights Precise](https://insightsprecise.com/blog/upi-wrong-transaction-complaint-refund-india/)
- Evidence: Forum examples of debited-but-failed payments with no refund (Spotify community, Careers360 Q&A). — [Spotify community](https://community.spotify.com/t5/Subscriptions/India-Failed-Payment-Error-although-Amount-debited-from-Bank/td-p/5022155); [Careers360](https://www.careers360.com/question-i-made-the-payment-through-upi-money-got-debited-frm-accountbut-goaps-did-not-reflect-anythingsoi-initiated-fresh-payment-and-it-was-successfulwhen-will-the-extra-amount-be-refunded-the-successful-payment-was-on-sept-27th-but-till-now-the-money-is-not-refunded)
- MVP: an on-device (Android) SMS parser. It detects debits without a matching success status, starts the T+1/T+5 clock, computes the compensation owed, and generates a bank complaint, then an RBI CMS complaint, with the RRN pre-filled.
- Why not generic: it encodes a specific regulatory turnaround-time rule. It is a rule engine, not an LLM.

**8. GSTR-2B vs purchase-register reconciliation for micro-businesses**
- Evidence: Mismatch categories are "in 2B not in books", "in books not in 2B" and value mismatch. The usual cause is that the supplier has not filed GSTR-1. Since Oct 2025, Bill-of-Entry records route through IMS accept/reject, and "deemed acceptance" can add incorrect credit. — [ERP Group 2026 guide](https://www.erpgroup.in/blog/gst-reconciliation-errors-and-solutions-india); [Treelife](https://treelife.in/finance/gstr-2b-reconciliation-services-in-india/)
- Evidence: Small businesses with limited accounts staff struggle, and manual reconciliation stops working above some invoice volume (vendor claims). — [ComplyLocal](https://complylocal.com/blog/how-to-do-gst-reconciliation/)
- Caution: free 2B-matching tools already exist (Finexo, CalcGuru). — [Finexo](https://finexo.in/tools/gstr-2b-reconciliation). A team should differentiate on the **supplier-nudge loop**: an automatic WhatsApp to each supplier who has not filed GSTR-1, with the ITR at risk shown in ₹ terms, plus IMS accept/reject recommendations.
- No first-hand Reddit evidence was retrievable (see Gaps).

**9. EPFO PF withdrawal rejections from data mismatches** (recurring across many guides)
- Evidence: Common causes are an Aadhaar name/DOB/gender mismatch, bank IFSC not verified, no exit date, the wrong form (31/19/10C), and unmerged old member IDs needing Form 13. — [Finright](https://finright.in/blogs/most-common-reasons-for-epf-claim-rejections-and-tips-to-avoid-them); [EpfProcess](https://epfprocess.com/pf-withdrawal-claim-rejected-how-to-fix/)
- Evidence: Rejections come with vague remarks such as "Verification pending. Contact employer", which often trace back to the employer. — [RTI Wiki](https://righttoinformation.wiki/pf-withdrawal-claim-rejected-without-reason-epfo-india)
- Conflict: sources disagree on waiting periods (2 months vs 12 months) — [EpfProcess](https://epfprocess.com/pf-withdrawal-claim-rejected-how-to-fix/) vs [LayoffNext](https://www.layoffnext.com/india/pf-withdrawal-complaint)
- MVP: a "PF Pre-flight". The user enters data from their passbook, UAN profile and Aadhaar (or uploads screenshots for OCR). A rule engine flags every mismatch, picks the correct form, and translates rejection remarks into fix steps plus an EPFiGMS grievance draft.

**10. ITR refund stuck because of AIS/26AS/Form 16 mismatch**
- Evidence: Salaried taxpayers expecting TDS refunds were "among the worst affected" by 2025 delays caused by backend slowdowns and compliance mismatches. — [Business Standard Sep 2025](https://www.business-standard.com/finance/personal-finance/no-updates-no-refunds-experts-explain-what-s-causing-itr-delays-125092401013_1.html)
- Evidence: ITRs processed after 31 Dec 2025 with errors could no longer be revised. — [Business Standard Dec 2025](https://www.business-standard.com/finance/personal-finance/itr-refund-stuck-experts-warn-december-31-delays-could-block-revisions-125122200655_1.html)
- MVP: a local-only AIS JSON plus Form 16 PDF differ. It flags line items (interest, dividends, a second employer's TDS) before filing and drafts the AIS feedback responses.
- Cross-domain pattern with entries 8 and 9: "two government datasets disagree and the citizen pays". A single "Mismatch Pre-flight" platform with plugins (EPF, AIS, GST) would make a strong pitch.

**11. Health insurance claim rejection and cashless denial at the billing desk**
- Evidence: 53,102 complaints were filed with Insurance Ombudsman offices in FY2024-25. Show-cause notices were issued for improper rejections. — [Prokerala/PTI, FM in Parliament](https://www.prokerala.com/news/articles/a1702974.html)
- Evidence: Health claim rejections rose 19.10% in FY24 (IRDAI). — [Business Standard](https://www.business-standard.com/amp/finance/personal-finance/health-insurance-claims-rejection-up-19-10-in-fy24-irdai-report-124122700754_1.html)
- Unverified secondary claims: 71% of Ombudsman cases went in the policyholder's favour, and only 29% of Gujarat claims were settled cashless. — [Daily Financial](https://dailyfinancial.in/cashless-claim-denied-at-the-hospital-billing-desk-the-4-step-escalation-most-patients-never-use/)
- MVP: a "Claim Fighter" that maps the rejection-letter reason code to the policy wording clause and IRDAI master-circular rule. It runs an escalation timer (insurer GRO, then Bima Bharosa, then the Ombudsman) and produces a ready Ombudsman complaint form.
- Why not generic: it is a rules engine plus an escalation state machine. An LLM is used only for clause extraction, not as a chatbot.

**12. "Digital arrest" scams targeting elderly parents** (STRONG, national scale)
- Evidence: Losses reported to the Supreme Court were about ₹3,000 crore. The SC took suo motu cognisance in Oct 2025 and ordered a CBI-led probe in Dec 2025. I4C blocked 3,962+ Skype IDs and 83,668 WhatsApp accounts (as of the March 2025 Rajya Sabha reply, secondary source). — [Wikipedia](https://en.wikipedia.org/wiki/Digital_arrest_scam); [Digit.in](https://www.digit.in/news/general/elderly-couple-loses-rs-2-4-cr-in-digital-arrest-scam-heres-what-happened-and-how-to-stay-safe.html)
- Evidence: A retired Kerala couple lost about ₹2.4 crore over 11 days to fake TRAI/CBI officials holding a "virtual court". — [Digit.in](https://www.digit.in/news/general/elderly-couple-loses-rs-2-4-cr-in-digital-arrest-scam-heres-what-happened-and-how-to-stay-safe.html)
- NITI Aayog explainer: [NITI PDF](https://www.niti.gov.in/sites/default/files/2025-04/Digital_Arrest_The_Modern_Day_Cyber_Scam.pdf)
- MVP: an Android "family guardian" that combines several signals: a long video call from an unknown number, keywords like CBI/ED/TRAI/"arrest" detected on-device, and then a banking-app open or a large UPI transfer. Together these trigger a family alert and a full-screen interstitial in the user's language: "No arrest happens over video call — call 1930."
- Why not generic: it fuses behavioural signals on-device and is anchored to India's specific scam script and 1930 helpline.

**13. Generic medicine price discovery (Jan Aushadhi vs branded)**
- Evidence (X, describing Reddit threads): Reddit users compared Jan Aushadhi prices with branded ones, e.g. adapalene gel about ₹27 vs a ₹500 branded tube, and nicknamed it "PM Baddie Banao Yojana" (engagement not visible). — [X @Malay4Product](https://x.com/Malay4Product/status/2078762575878332715)
- Evidence: 1,965 drugs and 235 devices are sold at a 52-80% discount (government claim). — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fpatients-saved-rs-28000-crore-after-buying-medicines-from-jan-aushadhi-kendras-says-j-p-nadda-3134081)
- Counter-evidence: for some drugs (e.g. cefuroxime 500 mg) the cheapest branded version is about 3x cheaper than the Jan Aushadhi price, and patients don't know about price differences. — [Cost analysis (DOAJ record)](https://oalib-perpustakaan.upi.edu/Record/doaj_eb2e45aab5c24e47b63b0518eb4385f2/Description?print=1)
- MVP: prescription photo, then salt plus strength extraction, then a ranked list of Jan Aushadhi equivalent, cheapest branded generic and the prescribed brand, with the nearest Kendra on a map.
- Why not generic: the counter-evidence means a *two-sided* comparison is the insight. Most existing apps assume generic is always cheaper.

**14. Mandi price information gap for farmers**
- Evidence: Many Assam markets submitted no price data on Agmarknet for a single day in June-July 2025. — [Sentinel Assam](https://www.sentinelassam.com/topheadlines/assam-marketing-board-pulled-up-for-not-updating-data-on-agmarknet-portal)
- Evidence: Data latency runs from hours to days, the portal is not built for low-literacy users, and it is mostly English/Hindi. — [Agriculture.Institute](https://agriculture.institute/institutional-support/agmarknet-market-information-indian-farmers/); [GitHub MandiMitra](https://github.com/Tanushree-RD/MandiMitra)
- Caution: "MandiMitra" price apps are an over-built student project (at least 3 GitHub repos with that name). Differentiate with a **net realisation calculator**: modal price minus transport (distance x local tempo rate) minus commission minus spoilage risk, answering "which mandi gives me the most in hand", by voice/IVR via Bhashini.

**15. ABHA records empty / fragmented in practice**
- Evidence: Many private metro hospitals have not integrated ABDM, so ABHA accounts may hold nothing. — [Loop Health](https://www.loophealth.com/post/why-indias-health-records-are-still-stuck-in-1995)
- Evidence: An AIIMS Kalyani study found barriers including no network signal, no smartphone and patient refusal. — [Cureus](https://www.cureus.com/articles/454510-ayushman-bharat-health-account-abha-integration-in-action-identifying-operational-barriers-at-a-tertiary-care-center-in-eastern-india)
- Evidence: ASHA workers face upload-deadline pressure and low digital literacy. — [New Lines](https://newlinesmag.com/reportage/indias-digital-health-push-is-overworking-its-front-line-women/)
- MVP: an offline-first "shoebox digitiser". It photographs paper prescriptions and lab reports, structures them into FHIR resources, queues them to sync, and shows a QR "health summary" at the clinic. An ASHA-mode variant offers bulk capture with deadline tracking.

**16. Gig delivery workers: unpaid waiting, opaque deductions, heat**
- Evidence: 69% of Delhi respondents wait 5+ minutes per delivery, sometimes 20+, and automatic deductions follow false non-delivery claims. — [CDEDSE/KRF Delhi heat study, Dec 2025](http://cdedse.org/wp-content/uploads/2025/12/KRF-Report-group-9.pdf)
- Evidence: Average deductions from driver earnings exceed 31% (based on app screenshots). — [TGPWU report](https://tgpwu.org/wp-content/uploads/2024/03/Report-Final-Print-1.pdf)
- Evidence: waiting is roughly 25-30% of active platform time (Hyderabad). — [arXiv 2504.17697](https://arxiv.org/pdf/2504.17697)
- Evidence: 96.6% of workers in extreme weather said heat affected their work (survey of 1,000 workers across 10 cities). — [Business Standard](https://www.business-standard.com/industry/news/for-gig-and-platform-workers-welfare-promises-remain-a-distant-reality-126112301450_1.html)
- MVP: a worker-side "earnings auditor". It OCRs payout screenshots, logs per-order waiting time from GPS dwell, itemises deductions, and exports evidence for unions or a state gig-worker welfare board. A heat-index alert points to the nearest shaded rest point.
- Why not generic: it is a worker-side counter-dataset to platform algorithms.

**17. JoSAA / counselling choice-list anxiety** (WEAK evidence, mostly vendor claims)
- Evidence: Vendors claim students on forums are confused about preference ordering and branch vs college trade-offs, and advise 50-80+ choices. — [OGcollege](https://ogcollege.io/blog/josaa-2026-counselling-guide-how-to-build-the-perfect-choice-list-without-confusion); [CollegeSimplified](https://counselling.collegesimplified.in/josaa-preference-builder)
- Caution: the space is crowded with predictors. A hackathon angle would be a **round-by-round seat-allocation simulator** (deferred acceptance on public opening/closing ranks) that shows "if you order A before B, you lose B in round 3". It uses mechanism-design visualisation, not prediction.

**18. Indian apps inaccessible to blind users (CAPTCHA, OTP, TalkBack blocking)** (STRONG: litigation plus research)
- Evidence: In April 2025 the Delhi HC issued notice to Swiggy, Zepto and MeitY on a Mission Accessibility petition under the RPwD Act 2016. — [webindia123](https://news.webindia123.com/news/Articles/India/20250424/4310206.html)
- Evidence: A 2026 scoping review found authentication is the top barrier, with visual CAPTCHA in 14 studies and OTP app-switching in 13. — [PMC / JMIR](https://pmc.ncbi.nlm.nih.gov/articles/PMC13290165/)
- Evidence (forum, Jul 2025): the IndusInd Indie app reportedly blocked use while TalkBack was active, and a similar issue was reported on Axis (user report). — [TechnoFino](https://technofino.in/community/threads/indusind-indie-app-update-locks-out-blind-users-a-serious-accessibility-crisis.40899/)
- Evidence: a 2025 audit of Indian banking apps found CAPTCHAs with no accessible alternative. — [Canvs](https://canvs.in/blog/accessibility-problems)
- MVP: an "RPwD compliance crawler" for Android APKs and webviews. It drives the login and OTP flow with an accessibility-service automation, then reports unlabeled OTP fields, missing live-region announcements, CAPTCHA without alternative, and screen-reader detection blocks, mapped to GIGW/RPwD clauses.
- Why not generic: it is accessibility auditing tied to Indian law, and the targets are payment/OTP flows, not general web pages.

#### C. Global: agentic AI and developer tooling (secondary category)

**19. Parallel coding agents collide (merge conflicts, overwrites, race conditions)** (STRONG, many HN threads in 2025-26)
- Evidence: HN threads "Is anyone else drowning in terminal tabs running AI coding agents?", "Multi-Agentic Software Development Is a Distributed Systems Problem", "Ask HN: How do you run parallel agent sessions?", and "Show HN: Clash" (which detects conflicts between worktrees before merge). Commenters describe agents overwriting each other in a shared tree, hidden race conditions, and fewer conflicts with fewer agents. — [HN 47268777](https://news.ycombinator.com/item?id=47268777); [HN 47761625](https://news.ycombinator.com/item?id=47761625); [HN 46682551](https://news.ycombinator.com/item?id=46682551); [HN 46887382](https://news.ycombinator.com/item?id=46887382); [HN 45489884](https://news.ycombinator.com/item?id=45489884)
- Evidence: Anthropic's agent-team C-compiler write-up used lock files in a shared directory so that two agents could not claim the same task (as quoted by an HN commenter). — [HN 46902368](https://news.ycombinator.com/item?id=46902368)
- MVP: an "agent air-traffic control" daemon. Agents claim files or symbols through an MCP tool. It shows a live overlap heatmap across worktrees, predicts semantic conflicts (touching the same function or call graph, not just the same lines), and proposes a merge order.

**20. No provenance: you can't tell which agent made which decision, or why**
- Evidence: An HN developer running several agents said the problem was traceability, not capability, and another said human review is the bottleneck. — [HN 47270020](https://news.ycombinator.com/item?id=47270020); [HN 47139978 governance layer](https://news.ycombinator.com/item?id=47139978)
- MVP: an "agent flight recorder". It writes a git-notes or trailer per hunk linking the agent ID, prompt excerpt and tool-call trace, and a `git blame`-style UI answers "why does this line exist?"

**21. MCP tool-schema token bloat and runaway cost**
- Evidence: About 3,600 tokens/turn for 30 tools whether used or not (Show HN author's claim). The Atlassian CLI showed about half the token burn of its MCP server. One job cost $17 after an agent drifted. A commenter said "MCP has no concept or controls for costs". — [HN 47203058](https://news.ycombinator.com/item?id=47203058); [HN 47157398](https://news.ycombinator.com/item?id=47157398); [HN 47380270](https://news.ycombinator.com/item?id=47380270)
- Counterpoint: prompt caching amortises much of the cost, and bloat comes from bad implementations. — same threads
- Evidence: users exhausted Max-plan limits within an hour with parallel agents. — [HN 46682551](https://news.ycombinator.com/item?id=46682551)
- MVP: an MCP proxy that meters per-server schema overhead and per-session spend, lazy-loads tool schemas on demand, enforces a budget kill-switch, and produces a "cost per merged PR" report.

**22. Local LLMs: "which model/quant fits my GPU at my context length, and how much quality do I lose?"**
- Evidence: People still choose by rules of thumb (Q4_K_M default, file 1-2 GB below VRAM), and the KV cache at long context is often forgotten. Measured perplexity deltas exist only piecemeal (Llama 3 8B: +0.1754 at Q4_K_M vs +0.0569 at Q5_K_M). — [BitByteCore](https://bitbytecore.com/article/understand-and-choose-llm-quantization); [CraftRigs calculator](https://craftrigs.com/tools/vram-calculator/)
- MVP: a "will-it-run" CLI. It probes the GPU, computes weights plus KV cache for the target context, downloads only the GGUF metadata, runs a 60-second tok/s plus perplexity micro-benchmark on the user's own task samples, and outputs a Pareto chart.
- Evidence strength: medium. Reddit r/LocalLLaMA threads were not retrievable.

**23. On-call alert noise and stale runbooks**
- Evidence (~mid-2025 Ask HN): monitoring so noisy people ignore it, and postmortems note alerts that fired but were ignored until customers complained. — [HN 44508877](https://news.ycombinator.com/item?id=44508877)
- Evidence: runbooks go stale and engineers search Slack first. — [HN 30875614](https://news.ycombinator.com/item?id=30875614)
- MVP: an "alert honesty report". It reads Alertmanager/PagerDuty history plus ack/resolve data, scores each alert rule as actionable vs ignored, and auto-drafts runbook stubs from the Slack incident channel for the top-N alerts. The demo can use a synthetic incident log.

#### D. Global: home-lab / private networking (secondary category)

**24. Tailscale/Headscale gaps: sharing approval flow, mDNS, DNS records, feature parity**
- Evidence: one user wants a request-and-approve flow and says machine sharing is "really inconvenient". Missing mDNS broke a networked HDHomeRun tuner. Headscale lacks Funnel/Serve/app connectors/autogroup:self, its API is not fully implemented (so no K8s operator), and it supports only A/AAAA custom DNS records. — [HN 46170668](https://news.ycombinator.com/item?id=46170668); [HN 43563396](https://news.ycombinator.com/item?id=43563396); [HN 43564293](https://news.ycombinator.com/item?id=43564293); [HN 35561714](https://news.ycombinator.com/item?id=35561714)
- MVP options: (a) a "tailnet doorbell", where a guest requests access to a specific service and the owner approves on their phone, issuing a time-boxed ACL grant through the Tailscale API (works on Headscale via its API); (b) an mDNS/SSDP reflector that bridges selected LAN devices into the tailnet with an allowlist; (c) a Headscale add-on for SRV/TXT records.
- See also sibling note `sponsor_tracks_tailscale.md` in this folder.

**25. Home-lab backups are never restore-tested**
- Evidence: HN commenters call restore "the most important, and neglected, part". A 2025 Show HN (Homebutler) added a "backup drill" that restores into an isolated container and health-checks it. — [HN 41645278](https://news.ycombinator.com/item?id=41645278); [HN 47739203](https://news.ycombinator.com/item?id=47739203)
- Caution: Homebutler already does a drill. Differentiate with *application-level* assertions (the restored Immich/Nextcloud/Paperless actually serves a known file, and the DB row count is within tolerance) plus a monthly "restore score" badge.

#### E. Global: SMB, trades, care work, education

**26. Small landlords: maintenance requests vanish into text threads ("black hole")**
- Evidence: a BiggerPockets thread names back-and-forth texts with vendors and tenants as a top pain. A GripeFind summary calls maintenance a "black hole": the tenant texts, the contractor goes silent. Fake pay stubs in screening are another pain. — [BiggerPockets](https://www.biggerpockets.com/forums/899/topics/1247908-small-landlords-what-are-your-top-3-pain-points-managing-properties); [GripeFind](https://gripefind.com/issues/property-managers-and-landlords)
- Evidence: the UK Renters' Rights Act 2025 pushes landlords to keep detailed maintenance records. — [Test Valley BC leaflet](https://testvalley.gov.uk/assets/attach/24778/DASH_RRA25_A5Leaflet8pp_TVBC.pdf)
- MVP: SMS/WhatsApp-first tickets with no app for tenants. The contractor checks in by geostamped link, and the result is an exportable compliance timeline. India twist: the same flow for PG/hostel owners.

**27. Restaurant food-cost variance with spreadsheets (ingredient price churn)**
- Evidence: Kitchens start with "fragile spreadsheets". A vendor-published chef testimonial says constantly changing ingredient prices made Excel unsustainable. The theoretical-vs-actual variance reveals waste, theft or portioning issues. — [Guideflow](https://www.guideflow.com/blog/menu-costing-software); [reciProfity](https://reciprofity.com/); [Restaurant Profits System](https://www.restaurantsprofitsystems.com/guides/food-cost/food-cost-calculator-excel-for-restaurants.html)
- MVP: a supplier invoice photo updates ingredient prices, which recomputes recipe plate costs and flags menu items whose margin dropped below target. An Indian cloud-kitchen variant could pull Swiggy/Zomato sales CSVs.
- Evidence strength: medium. r/KitchenConfidential was not reachable.

**28. Nurse shift handoff: the personal "brain sheet" coexists with the EHR**
- Evidence: in a 2025 JMIR Nursing phenomenological study (15 nurses), nurses still write on paper sheets "what really matters" despite EHR-based handover. — [JMIR Nursing 2025](https://nursing.jmir.org/2025/1/e81703)
- Evidence: a 2025 rapid evidence assessment found structured electronic handoff tools improved perceived handoff quality. — [J Nursing Mgmt 2025](https://onlinelibrary.wiley.com/doi/10.1155/jonm/5585723)
- MVP: a "delta handoff" that, from synthetic FHIR data (Synthea), shows only what changed since the nurse's last shift (new orders, abnormal vitals, pending tasks) on a printable brain-sheet layout.

**29. Special-ed teachers: IEP system migrations and accommodation-tracking burden**
- Evidence: Indiana's July 2025 move to PowerSchool Special Programs was called a "hot mess". IEPs did not transfer and had to be re-typed. — [Indiana Public Radio, Nov 2025](https://indianapublicradio.org/news/2025/11/indiana-teachers-face-challenges-with-states-new-iep-tracking-system/)
- Evidence: special-ed teachers work about 10 hrs/week outside school hours on paperwork. 57% of teachers used AI for an IEP/504 in 2024-25 (CDT, cited secondarily), and advocates have privacy concerns. — [EdWeek Oct 2025](https://www.edweek.org/teaching-learning/teachers-are-using-ai-to-help-write-ieps-advocates-have-concerns/2025/10); [arXiv](https://arxiv.org/pdf/2606.09603)
- MVP: a tap-to-log "accommodation delivered" tracker per lesson (extended time, seating, read-aloud) that builds compliance evidence. It runs on-device with no student PII going to an LLM, which addresses the advocates' privacy concern. India analog: tracking RPwD/NEP inclusive-education accommodations.

**30. Truckers' unpaid detention time** (CROWDED, flagged as low novelty)
- Evidence: the typical free time is 2 hours (ATRI 2024: 67% of carriers that charge detention start at 2 hours), brokers dispute timestamps, and payment takes 60-90 days (vendor claims). At least 6 detention apps exist. — [DockClaim](https://dockclaim.com/); [jobsdonelabs blog](https://www.jobsdonelabs.ai/blog/trucking-detention-pay-tracking-system/)
- Inference: not recommended unless re-framed for India, e.g. truck turnaround at ICDs, warehouses or FCI depots. No India evidence was found (see Gaps).

**31. ADHD: body doubling works, apps don't deliver it well** (WEAK on "complaints")
- Evidence: a 2024 survey of 220 people (recruited from Twitter/Reddit/TikTok) said body doubling helps with starting and finishing tasks, but there are no peer-reviewed controlled trials in adults. — [mhstats](https://mhstats.org/blog/body-doubling-adhd/); [arXiv MR body doubling](https://arxiv.org/pdf/2605.07851)
- Inference: this sits close to "generic productivity app". Use it only with a sharp twist, e.g. a body double that is ambient (silent co-presence in a shared doc or IDE) rather than a video room.

**32. HN "What do you wish existed? (Oct 2025)" items**
- Evidence: requests include a browser extension that filters AI-generated content from Reddit, a TurboTax-style filer for American expats in Europe, a wiki-style cyclist-maintained city map, and a garden weeding robot. — [HN 45500937](https://news.ycombinator.com/item?id=45500937)
- India adaptation (inference): a crowd-maintained **footpath/walkability and cycle-lane map** (encroachments, missing ramps) layered on OSM, which also serves the disability use case in entry 18.

**33. "Digital life concierge": subscription and account auditing**
- Evidence: an Ask HN on tools people would pay for includes a concierge that audits subscriptions and accounts. — [HN 43772295](https://news.ycombinator.com/item?id=43772295)
- India adaptation (inference, not directly evidenced): a **UPI AutoPay / e-mandate auditor** that parses bank SMS and statements to list every active mandate (OTT, SIP, loan EMI, "free trial" traps) with revoke links. The Account Aggregator sandbox could supply statement data.

### Inferences
- **Strongest multi-thread signals:** rental deposits and bait pricing (4+ independent viral posts), civic "ghost fixes" (repeated DH coverage across years plus an X post), agent coordination (10+ HN threads), MCP cost (3+ HN threads), and government data-mismatch rejections (EPF, ITR, GST guides all describe the same failure mode).
- **Areas to avoid as "already crowded":** generic mandi-price apps, JoSAA predictors, trucker detention apps, GSTR-2B matchers and basic tanker booking. Each has existing products or several student repos. Use the differentiators named above.
- **Best "non-generic" patterns:** (1) evidence integrity (hash-stamped photos, geotagged re-verification), (2) regulatory rule engines (RBI turnaround-time rules, IRDAI escalation, EPFO forms), (3) worker-side counter-datasets (gig workers, tenants), (4) infrastructure for agents (locks, provenance, cost proxies).

### Gaps
- No first-hand Reddit thread text, upvote counts or comment counts could be retrieved: reddit.com was blocked for search and fetch. Subreddits like r/IndianStreetBets, r/JEENEETards, r/Kerala, r/LegalAdviceIndia, r/selfhosted, r/Blind, r/electricians, r/smallfarm, r/kitchenconfidential and r/Teachers are covered only indirectly or not at all.
- No 2025-26 X "someone please build" / "I'd pay for" threads surfaced in search.
- Electricians, small farms (global) and r/Truckers India-equivalents yielded no usable evidence.

---

## Q2. Which are hyper-local Indian problems that Indian hackathon judges would immediately recognise?

### Takeaway
Judges will instantly recognise: Bengaluru rental deposits and broker games (#1, #2), tanker water (#3), BBMP pothole ghost fixes (#4), UPI debited-not-credited (#7), EPFO rejections (#9), ITR refund delays (#10), digital arrest scams (#12), Jan Aushadhi generics (#13) and Chennai floods (#6). These have national news coverage, Supreme Court or High Court involvement (#12, #18), or parliamentary data (#11, #14).

### Cited Findings
- Digital arrest: SC suo motu (Oct 2025), CBI probe (Dec 2025), about ₹3,000 crore in losses. — [Wikipedia](https://en.wikipedia.org/wiki/Digital_arrest_scam)
- Swiggy/Zepto accessibility: Delhi HC notice (Apr 2025). — [webindia123](https://news.webindia123.com/news/Articles/India/20250424/4310206.html)
- Insurance: 53,102 Ombudsman complaints in FY24-25 (stated in Parliament). — [Prokerala/PTI](https://www.prokerala.com/news/articles/a1702974.html)
- Agmarknet: 4,367 mandis linked, and Agmarknet 2.0 launched in late 2025 (per secondary summary of a Dec 2025 parliamentary reply). — [Sentinel Assam](https://www.sentinelassam.com/topheadlines/assam-marketing-board-pulled-up-for-not-updating-data-on-agmarknet-portal)
- Bengaluru tanker capped tariffs under Sanchari Cauvery (₹660/₹740/₹1,290). — [The Week](https://www.theweek.in/news/india/2025/05/10/sanchari-cauvery-launched-to-curb-private-water-tanker-mafia-in-bengaluru.html)
- Jan Aushadhi Reddit "PM Baddie Banao Yojana" meme. — [X @Malay4Product](https://x.com/Malay4Product/status/2078762575878332715)
- Sahaaya ghost closures. — [Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/commuters-exasperated-by-bbmps-apathy-over-potholes-3686539)

### Inferences
- Top 5 picks for an Indian judging panel, balancing recognisability, novelty and demo-ability: **(1) Digital-arrest family guardian, (2) Mismatch Pre-flight (EPF + AIS + GST), (3) Deposit Shield, (4) Ghost-Fix Auditor, (5) RPwD accessibility crawler for fintech OTP flows.** Runners-up: UPI compensation claimer and the two-sided Jan Aushadhi price comparator.
- City-specific framing (Bengaluru/Chennai) helps at local hackathons. National framing (UPI, EPFO, digital arrest) works everywhere.

### Gaps
- No Kerala-, Mumbai- or Chennai-specific Reddit evidence beyond the floods (the Chennai item rests on dataset/OSM evidence, not forum posts).
- r/JEENEETards and r/Indian_Academia pain points (e.g. PhD stipend delays, NTA exam glitches) were not retrievable.

---

## Q3. Which need data/APIs realistically accessible in a hackathon?

### Takeaway
Accessible in practice: data.gov.in mandi price dataset, OSM plus the Chennai 2025 flood dataset (Hugging Face), Account Aggregator sandboxes (via Sahamati), the ONDC SDK (GitHub), Synthea/FHIR synthetic data, and Tailscale/Headscale APIs. Bhashini needs an approval wait, so register days before the event. Most Indian government-portal ideas (EPF, AIS, GST) should use **user-uploaded exports or screenshots**, not portal scraping.

### Cited Findings
- data.gov.in hosts "Current Daily Price of Various Commodities from Various Markets (Mandi)" with min/max/modal prices daily. — [data.gov.in](https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi). One secondary source says the resource showed "API does not exist / Request API" in Oct 2026, while an open-source MCP wrapper uses a data.gov.in API key. API availability is therefore **uncertain; verify**. — [Farmonaut](https://farmonaut.com/api-development/agmarknet-api-access-crop-prices-market-data-india); [Glama Agmarknet MCP](https://glama.ai/mcp/servers/Krishna-Baldwa/agmarket-mcp/schema). The Ashoka CEDA Agmarknet mirror is an alternative. — [CEDA](https://agmarknet.ceda.ashoka.edu.in/README.html)
- Account Aggregator sandboxes (FinVu, NADL, INK, OneMoney, Saafe, Setu) are listed by Sahamati for FIU/FIP testing, and hackathon API keys come through the developer portal. — [Sahamati join page](https://sahamati.org.in/how-to-join-the-account-aggregator-network-to-share-and-access-financial-data/); [Sahamati hackathon FAQ](https://sahamati.org.in/account-aggregator-hackathon-tech-faq/)
- Bhashini: registration is reviewed by the DIBD team before credentials appear, so budget for the wait. — [ProductGrowth guide](https://productgrowth.in/insights/ai-ml/bhashini-api-integration-guide-indian-languages/)
- ONDC: an official SDK exists on GitHub, and registration is required for some services. No official public sandbox/hackathon page was found. — [GitHub ONDC-Official/ondc-sdk](https://github.com/ONDC-Official/ondc-sdk)
- Chennai floods: a 2025 crowdsourced dataset (168 reports) and the OSM flood-map code. — [HF dataset](https://huggingface.co/datasets/CashlessConsumer/chennai-flood-history); [GitHub osm-in/flood-map](https://github.com/osm-in/flood-map)
- UPI compensation rules (T+1 / ₹100/day; T+5 merchant) are public RBI turnaround-time rules, so they can be encoded with no API. — [Digit Kerala](https://digitkerala.com/upi-failed-transaction-refund-rbi-rules/)

### Inferences (feasibility map)
| Idea | Data in 24-48h |
|---|---|
| Deposit Shield (#1) | No external data; device camera plus hashing. Easy. |
| Bait-listing ledger (#2) | Self-collected; scraping proptech sites may breach ToS, so use user-submitted captures. |
| Ghost-Fix Auditor (#4) | Sahaaya has no public API (not verified). Demo with self-collected geotagged photos. |
| UPI claimer (#7), Mismatch Pre-flight (#8-10) | User-uploaded SMS/CSV/JSON/PDF; AA sandbox for statements. Easy. |
| Digital-arrest guardian (#12) | Android on-device signals; synthetic scenario for demo. Medium. |
| Jan Aushadhi comparator (#13) | Needs the PMBI product list (public availability not verified, see Gaps). |
| Mandi net-realisation (#14) | data.gov.in / CEDA plus Bhashini voice. Medium (API uncertainty). |
| Flood routing (#6) | HF 2025 dataset plus OSM/OSRM. Easy-medium. |
| Accessibility crawler (#18) | Public APKs plus Android accessibility automation. Medium-hard. |
| Agent ATC / provenance / MCP proxy (#19-21) | Pure software, git plus MCP. Easy to demo live. |
| Tailnet doorbell (#24) | Tailscale API / Headscale. Easy. |
| Nurse delta handoff (#28) | Synthea synthetic FHIR. Easy. |

### Gaps
- I did not verify whether the ABDM sandbox (for #15) is currently open to hackathon teams, or whether the PMBI/Jan Aushadhi product master list is downloadable as a machine-readable file.
- I did not check whether BBMP Sahaaya or GCC (Chennai) grievance data is published on data.gov.in or as open data.
- Network note: news.ycombinator.com and reddit.com would need to be allowed in session network settings to pull thread text and engagement counts.
