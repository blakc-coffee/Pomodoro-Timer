# Topic bank: Indian teams, Jan–Feb 2027 (researched 14 Dec 2026)

These topics come from research run on 14 Dec 2026 (full report: `reports/Hackathon topics and events 2027.md` in the repo this skill ships with). Evidence was second-hand: Reddit and X were blocked, so posts were read through news coverage and search snippets. Re-check anything time-sensitive, such as deadlines, API availability and the status of a law or case.

Design rule shared by all ten: **an evidence layer, a rule engine or an acting agent on top of a broken existing system — not a chatbot.**

| # | Topic | Pitch | Core evidence | Best tracks | Lead time / risk | Infra angle |
|---|---|---|---|---|---|---|
| 1 | **Kavach** | Android guardian that detects the "digital arrest" script (long video call from an unknown number + CBI/ED vocabulary + UPI app opened), then shows a red screen, speaks a warning in the victim's language and alerts family | About ₹3,000 cr lost; Supreme Court took it up on its own (Oct 2025); Kerala couple lost ₹2.4 cr | Cybersecurity, AI agents, fintech fraud (NPCI) | Android blocks call audio, so use metadata, notifications and on-screen text. Bhashini TTS needs review | Not needed |
| 2 | **Deposit Shield** | Hash-stamped move-in/move-out photo inventory + rent-agreement clause scanner + legal notice and E-Jagriti complaint pack in one click | Viral Bengaluru deposit disputes; Karnataka has no deposit cap; Mumbai case viral on X | Web3 (anchor on-chain), legal/proptech, open innovation | Judges ask "why blockchain?" Answer: neither party controls the timestamp | Not needed |
| 3 | **Mismatch Pre-flight** | Local-first checker that catches mismatches across EPF passbook, AIS and Form 16 before filing; picks the right EPF form; drafts the grievance | EPF rejections over name/DOB/IFSC; 2025 ITR refund delays; no revisions after 31 Dec | Fintech, govtech/DPI | Rules conflict between sources, so add disclaimers. Avoid leading with GSTR-2B (free tools exist) | Not needed (privacy = local only) |
| 4 | **Paisa-Wapas** | SMS agent that spots failed UPI debits, runs the RBI T+1 clock, computes the ₹100/day compensation and files bank then RBI CMS complaints with the RRN filled in | RBI turnaround-time rules; forum threads on unrefunded debits; DPI hackathons ask for exactly this | NPCI/UPI, fintech, DPI | Scope looks thin, so bundle it with an AutoPay/e-mandate auditor. Account Aggregator sandbox is a stretch | Not needed |
| 5 | **Ghost-Fix Auditor** | Re-photograph a "resolved" civic complaint from the same geotag and bearing; computer vision compares before/after, flags fake closures, auto-appeals, ward honesty leaderboard | BBMP Sahaaya "resolved but not fixed"; pothole app rated 1.7★; Kerala IEDC asks for complaint tracking with deadlines | Govtech, smart city, open innovation | Viewpoint drift between photos. Collect 20–30 geotagged photos beforehand. Naming a government body can be sensitive | Not needed |
| 6 | **Vellam Watch** | Tamil voice notes about flooding → speech-to-text + geocoding → OSM flood layer → ambulance and two-wheeler rerouting; optional ESP32 water gauge | HF dataset of 168 Chennai flood reports (2025); OSM 832 inundated roads; SIH disaster theme | Disaster, smart city, Indic voice, hardware | Speech-to-text errors on Tamil place names, so keep a pin-drop fallback. Apply for Bhashini now | Only for the gauge variant |
| 7 | **Mandi Net-Realisation** | Voice advisor ranking mandis by net cash in hand (price − transport − commission − spoilage), with stale-data flags | Agmarknet gaps and delays; Kerala SIH 2025 farmer-advisory problem | Agritech (KJSCE Agri-Tech), AgroTech tracks | data.gov.in API status uncertain, so pre-download the Ashoka CEDA mirror | Not needed |
| 8 | **JalAudit** | ESP32 ultrasonic sensor measures litres each water tanker actually delivered; audits bills against Bengaluru's Sanchari Cauvery cap (₹1,290 for 12 KL); pools bookings across societies | Private tankers charge up to ₹3,000; earlier price cap barely enforced | Hardware (Pragyan Ingenium), IoT, smart city | Order sensors now. Calibration drift; bring a spare | **Useful**: a real sump sensor streams over the tailnet to the venue |
| 9 | **OTP-Access** | Computer-use agent walks banking-app login, OTP and CAPTCHA flows through the Android accessibility tree as a TalkBack user would; reports violations of disability law (RPwD Act) and government web guidelines (GIGW) | Delhi HC notice to Swiggy/Zepto (Apr 2025); review finds CAPTCHA and OTP are the top barriers for blind users | AI agents / UI navigator, accessibility, online global | Apps detect emulators, so lead with your own inaccessible demo app | Not needed |
| 10 | **Agent ATC** | MCP server that leases files or symbols to parallel coding agents, predicts semantic conflicts, records which agent wrote what (git notes), and enforces token budgets | Many HN 2025–26 threads on agents colliding; MCP schema overhead of about 3,600 tokens per turn | Devtools, MCP, online/global (DeveloperWeek, Hack-Nation), AWS AgentCore | Reads as abstract to Indian college panels | **Essential**: 3 agents on 3 machines sharing MCP over MagicDNS |

**Reserve ideas:**
- Jan Aushadhi vs cheapest-branded medicine comparator. Blocked on whether the PMBI product list is machine-readable.
- Gig-worker earnings and waiting-time auditor: deductions above 31%, waiting at 25–30% of platform time.
- Hyperlocal flood or complaint tools for Kerala cities: under-researched, worth a fresh search.

**Crowded; avoid unless differentiated:**
- Mandi price listers (many "MandiMitra" repos)
- JoSAA predictors
- GSTR-2B matchers
- Tanker schedulers (the "jalsetu" repo exists)
- Trucker detention apps
- Home-lab backup drills (Homebutler)
- Crop-disease classifiers
- Resume analyzers
- Generic wellness chatbots

**API lead times seen:**
- **Bhashini:** registration plus a manual review before keys are issued.
- **Account Aggregator sandboxes:** via Sahamati members (Setu, FinVu, OneMoney).
- **ABDM sandbox:** unverified; use Synthea synthetic FHIR as a fallback.
- **ONDC:** public sandbox unclear.
- **data.gov.in mandi API:** status uncertain.
