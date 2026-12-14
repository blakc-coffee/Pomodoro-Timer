# Council scoring: ORIGINALITY CRITIC

Judge persona: has sat on hundreds of Indian college panels and is tired of chatbots, crop-disease detectors, attendance systems, mental-health apps, "blockchain for supply chain / land registry", generic women-safety apps, fake-news detectors and smart bins. Scores measure **how fresh and memorable each candidate will be to judges at that specific event**, whether it has a sharp twist, and whether it is "not what you'd get by asking an LLM for hackathon ideas". Candidates that the team is pitching at many events lose points, because judges talk and repetition looks lazy.

Scale: 9–10 = judges will still be talking about it at dinner; 7–8 = clearly fresh, with a twist; 5–6 = competent but they have seen the genre; 3–4 = generic, or repeated so often it hurts; 1–2 = overdone list.

Reference overdone lists: `.claude/skills/hackathon-scout/references/topic-method.md` §3 (resume analysers, chat-with-PDF/RAG, wellness chatbots, to-do apps, "AI for X" wrappers) plus the persona's own list. Several "classic TN final-year projects" are also penalised: the GPS border alert for fishermen, elephant-intrusion camera alerts, soil-moisture drip IoT, and vibration-based predictive maintenance.

---

## 1. Ingenium Pragyan'27 (NIT Trichy, hardware: Defence / Space-Tech PNT)

| Candidate | Score | Reason |
|---|---|---|
| P1 SpoofSentinel (GNSS spoofing/jamming detector, NavIC cross-check) | 8 | GPS-vs-NavIC disagreement plus IMU residuals is a genuinely partner-specific idea (VyomIC sells PNT resilience), and the "teleporting position" demo is memorable. |
| P2 Ellai (IMBL beacon for fishermen) | 4 | A GPS border alert for TN fishermen is one of the most-repeated ECE final-year projects in the state; the signed-log twist is not enough to escape the pattern-match. |
| P3 TimeGuard (spoof-aware GNSS time server) | 7 | Timing spoofing for substations is rarer and smarter than position spoofing, but it reads as P1's sibling and lacks a visible demo. |
| P4 Acoustic drone tripwire | 5 | Acoustic drone detection appears at most defence hackathons; TDOA bearing helps, but the hall noise will flatten the demo. |
| P5 JalAudit | 2 | Off-track at a Defence/Space PS event, and it is already pitched at five other events. |
| P6 Current-signature motor monitor | 3 | Predictive maintenance is the most crowded industrial-IoT genre, and it only fits a track that may not exist. |
| **PROPOSED: Jammer-Hunter** (3 SpoofSentinel nodes compare C/N0 drop timing and strength to *localise* the interference source on a map, rather than just flag it) | 8 | Moving from "am I being spoofed?" to "where is the jammer?" is the question the Navy and DGCA actually ask, and no student team will bring it. |

**My top 2:** P1 SpoofSentinel; PROPOSED Jammer-Hunter (as P1's stretch layer).

## 2. KAIROS 2027 (AWS SBG, Sathyabama, Chennai; open innovation, 48h)

| Candidate | Score | Reason |
|---|---|---|
| K1 Kavach (digital-arrest guardian) | 5 | A strong problem, but "scam detector app" is the 2026 successor to the fake-news detector, and this team is pitching it at ten events. |
| K2 Vellam Watch (Tamil voice flood reports) | 5 | Chennai has seen a flood crowd-map after every monsoon since 2015; Tamil voice is the only twist, and the team also pitches it at six other events. |
| K3 Marunthu-Check (CDSCO NSQ batch checker) | 8 | Turning monthly CDSCO PDFs into a point-of-sale batch check is unseen, concrete and demoable with a real Telma strip. |
| K4 Agent ATC | 7 | Fresh for an Indian college stage and the right audience (AWS builders), but abstract to non-dev judges. |
| K5 Paisa-Wapas (RBI ₹100/day UPI compensation) | 6 | The rule hook is sharp and little known, but the scope is thin and it is repeated across seven events. |
| K6 Ghost-Fix Auditor | 5 | Civic-complaint apps are overdone; before/after verification is a good twist, but the team pitches it at eight events. |

**My top 2:** K3 Marunthu-Check; K4 Agent ATC.

## 3. Hackverse'27 (SRM Ramapuram CSE, 24h, multi-track)

| Candidate | Score | Reason |
|---|---|---|
| H1 Patta-Watch (EC diff "someone is selling your land" alarm) | 9 | A TN-specific, news-backed fear (fake sale deeds against elderly owners); the EC-diff mechanism is non-obvious, and no other team will have it. |
| H2 Ghost-Fix Auditor | 4 | Same-campus faculty may also judge Hackcelerate two days earlier, and this is its eighth outing. |
| H3 Kavach | 4 | It is already pitched at KAIROS one week earlier in the same city; Chennai judges overlap. |
| H4 Marunthu-Check | 6 | A fresh idea, but if it is also used at Hackcelerate on the same campus it becomes a rerun. |
| H5 Vellam Watch | 4 | A Chennai flood map in Chennai, pitched for the third time in ten days. |
| H6 Deposit Shield (Web3) | 5 | "Rental agreement on blockchain" is a known Web3 trope; hash-stamped photos help a little. |

**My top 2:** H1 Patta-Watch; H4 Marunthu-Check (only if C3 is not used at Hackcelerate).

## 4. Hackcelerate '27 (SRM Ramapuram, 24h; Web3/Health/HW-IoT/Env/Fintech/Open)

| Candidate | Score | Reason |
|---|---|---|
| C1 JalAudit | 6 | Water-level IoT is classic, but auditing litres against the bill is a real twist; the evidence is from Bengaluru, not Chennai. |
| C2 Ellai IMBL beacon | 4 | The classic TN fishermen-border project again; Chennai faculty will have supervised it. |
| C3 Marunthu-Check | 6 | Fresh, but collides with Hackverse on the same campus; pick one campus for it. |
| C4 Paisa-Wapas + AutoPay | 5 | A sharp rule, but a thin build, and the panel is a Big-Data department that wants a visible pipeline. |
| C5 Vellam Watch | 4 | Overexposed in Chennai this season. |
| C6 Mismatch Pre-flight (EPF/ITR) | 7 | Almost nobody builds for EPF claim rejections; it is a reconciliation pipeline a data-department panel will respect. |

**My top 2:** C6 Mismatch Pre-flight; C1 JalAudit.

## 5. DeFy'27 (VIT Chennai, Web3: DeFi / Public Goods / Open)

| Candidate | Score | Reason |
|---|---|---|
| D1 Deposit Shield + Escrow Vault | 6 | Rental escrow is a familiar Web3 demo; the CV-attributed deduction is a decent twist. |
| D2 Patta-Chain | 5 | Web3 judges have seen "land registry on blockchain" a hundred times; the EC-snapshot framing is better than most, but it triggers the reflex. |
| D3 zk-Ellai (zk proof the boat stayed in Indian waters, fishing grounds hidden) | 9 | A real "why zk" answer with a Tamil Nadu story and an Inco-style privacy fit; unforgettable. |
| D4 Marunthu-Chain | 5 | Pattern-matches "drug supply chain on blockchain", one of the most overdone Web3 pitches. |
| D5 Ghost-Fix attestations | 4 | Civic attestations plus a leaderboard is generic public-goods filler, and the core idea is repeated everywhere. |
| D6 Gig-Proof Credit (zkTLS earnings credentials) | 7 | Gig-worker credit is known, but zkTLS payout proofs make it technically fresh and privacy-aligned. |

**My top 2:** D3 zk-Ellai; D6 Gig-Proof Credit.

## 6. Hacksprint 3.0 (Karpagam, Coimbatore, 36h; AgroTech/EduTech/MedTech/WildVision/Open)

| Candidate | Score | Reason |
|---|---|---|
| H1 Aanai-Mesh (household-targeted elephant alerts) | 7 | Camera-based elephant detection is a common Coimbatore project; lane prediction plus voice calls to specific households is the saving twist. |
| H2 Boar-Proof Claim | 6 | Boar deterrents are common in agri hackathons; auto-building the compensation dossier is the clever part. |
| H3 Vish-Path (route to a PHC that actually has antivenom) | 8 | Stock-aware snakebite routing is a non-obvious, evidence-backed MedTech idea that judges will not have seen. |
| H4 Mandi Net-Realisation | 4 | Mandi price apps are the default AgroTech submission. |
| H5 Vaasippu Meter (Tamil oral-reading fluency) | 7 | Indic reading-fluency scoring is rare in EduTech, which is otherwise all quiz and LMS clones. |
| H6 Ghost-Fix (Coimbatore) | 3 | Off-theme for this event and repeated across the season. |
| **PROPOSED: Aanai-Mesh Geophone** (buried geophones detect elephant footfall seismics and approach direction at night and in rain where cameras fail; the camera only confirms) | 8 | Seismic footfall sensing turns a familiar camera project into a physical-AI result that judges will remember. |

**My top 2:** H3 Vish-Path; PROPOSED Aanai-Mesh Geophone.

## 7. MICROHACK'27 (Microchip CEEI, Chennai, 36h; official BMS and ECU/IDS PS)

| Candidate | Score | Reason |
|---|---|---|
| M1 CAN-Guard (TinyML CAN IDS on a mini bus) | 6 | It follows the official PS, so many teams will train the same Car-Hacking-dataset IDS; a physical 3-node bus with quarantine helps. |
| M2 Cell-Sentinel BMS | 5 | SoC/SoH plus thermal alerts is the obvious answer to the BMS PS. |
| M3 Motor-Pulse | 3 | Predictive maintenance yet again, and its PS is unconfirmed. |
| M4 OTA-Seal (ATECC608 secure boot plus signed OTA) | 7 | Microchip-silicon-native and rarely attempted by students; rollback-attack demo is crisp. |
| M5 Vellam Watch gauge | 3 | Off-PS and overexposed in Chennai. |
| M6 JalAudit | 4 | Off-PS and repeated. |
| **PROPOSED: CAN-Guard Voltage Fingerprint** (the IDS samples each frame's analog voltage and edge shape to fingerprint which physical ECU sent it, catching a spoofed ID that payload or timing ML misses) | 8 | Sender fingerprinting from physical signals is the twist that separates this team from 20 identical timing-based IDSs on the same PS. |

**My top 2:** PROPOSED CAN-Guard Voltage Fingerprint; M4 OTA-Seal.

## 8. HackIndia Chennai Overdrive (Muthayammal, Namakkal)

| Candidate | Score | Reason |
|---|---|---|
| N1 Kavach | 4 | HackIndia panels see scam-detector apps at every stop, and this is its fourth Tamil Nadu outing. |
| N2 Deposit Shield | 5 | A familiar Web3 rental pitch with no sponsor chain known. |
| N3 Mutta-Kaval (heat-stress sentinel for layer sheds) | 8 | Namakkal is the egg belt, so the judges will recognise the problem at once, and nobody else will build for poultry sheds. |
| N4 OTP-Access | 7 | An agent that audits banking apps as a blind user is a fresh accessibility angle with an agent that acts. |
| N5 Aanai-Mesh | 4 | No elephants in Namakkal, and it reruns Hacksprint from the week before. |
| N6 Paisa-Wapas | 5 | A sharp rule, but a backup-grade idea repeated across seven events. |

**My top 2:** N3 Mutta-Kaval; N4 OTP-Access.

## 9. HACK 2027 (SIMATS Saveetha, Chennai; App Dev / Cybersecurity)

| Candidate | Score | Reason |
|---|---|---|
| S1 Kavach | 5 | It fits Cybersecurity cleanly, but it is the third Chennai outing. |
| S2 APK-Sentry (WhatsApp APK triage bot, Tamil verdict) | 7 | Every Tamil family group has received a fake "RTO challan" APK; a forward-to-bot verdict is concrete and less hackneyed than generic scam detection. |
| S3 Ghost-Fix (GCC) | 5 | The verification twist is good, but civic apps are App-Dev filler, and this is a Chennai rerun. |
| S4 Vellam Watch | 4 | Fourth Chennai flood pitch of the season. |
| S5 Paisa-Wapas | 5 | Thin, and repeated. |
| S6 Vish-Path | 7 | Fresh in Chennai (Tiruvallur ASV evidence), but it depends on a health theme existing. |

**My top 2:** S2 APK-Sentry; S6 Vish-Path.

## 10. HackNexus'27 (KPRIET, Coimbatore, 24h)

| Candidate | Score | Reason |
|---|---|---|
| K1 Vish-Path | 7 | Still fresh, but Coimbatore judges at the clashing Hacksprint may see the same deck. |
| K2 Motor-Pulse | 4 | Predictive maintenance; the Tamil voice for operators is a minor twist. |
| K3 Modbus-Guard (small-factory PLC IDS) | 7 | ICS security for MSME shop floors is rarely seen at college events and suits Industry 4.0. |
| K4 Kavach | 3 | The most overexposed candidate in the whole set. |
| K5 Vayu-Probe (pre-entry sewer gas probe plus permit log) | 8 | Manual-scavenging deaths with a cheap go/no-go plus an accountability log is memorable and avoids the Bandicoot comparison. |
| K6 Aanai-Mesh | 5 | Belongs at Hacksprint's WildVision track, not here. |

**My top 2:** K5 Vayu-Probe; K3 Modbus-Guard.

## 11. Agri-Tech Hackathon 2027 (KJSCE, Mumbai)

| Candidate | Score | Reason |
|---|---|---|
| A1 Kata-Sentinel (self-checking signed weighbridge) | 8 | Rigged cane scales are a real Maharashtra scandal; a tamper-proof scale is an agri idea that is not a crop-disease classifier. |
| A2 Ganna-Queue + FRP clock | 7 | The 15% interest calculator is a specific, little-known hook, though queue apps feel softer. |
| A3 Raat-Pahara (boar/nilgai deterrent) | 5 | Animal deterrents are standard agri-hack fare; the claim pack helps. |
| A4 Koyta Khata (ledger for migrant cane-cutter pairs) | 9 | Nobody builds for cane cutters; debt-bondage advances are a striking, humane story. |
| A5 Ratoon Gap-Map | 6 | Agronomically clever, but it reads as yet another drone/satellite field analytics tool. |
| A6 Pani-Paavti (litres-per-tonne water receipt) | 5 | Soil-moisture drip IoT is the most overdone agri hardware; the receipt twist saves it from a 3. |

**My top 2:** A4 Koyta Khata; A1 Kata-Sentinel.

## 12. Quasar 5.0 (VPPCOE, Sion; fixed PS)

| Candidate | Score | Reason |
|---|---|---|
| Q1 Segregation Scorecard | 6 | Smart bins are overdone; wing-level accountability with weekly nudges is a socially sharp twist. |
| Q2 Kabadi-Kata (fair dry-waste sale scale) | 7 | Making segregation pay by stopping scrap-dealer underweighing is an angle no other PS02 team will take. |
| Q3 Pit-Pulse (compost monitor) | 5 | Compost sensors are a known genre (prior art CompostIQ). |
| Q4 Kampan-Kavach (society pump vibration) | 4 | It is generic predictive maintenance on the Vibration PS. |
| Q5 Dhoka-Dhwani (tilt and crack monitor for dangerous buildings) | 8 | Mumbai monsoon collapses make this instantly local and memorable, and it is an unusual reading of a "Vibration" PS. |
| Q6 Collections Conduct Guard | 7 | Flipping "AI debt collection" into a compliance layer is smart, but PS01 is full. |

**My top 2:** Q5 Dhoka-Dhwani; Q2 Kabadi-Kata.

## 13. ImpactHack 2027 (Bristol Mumbai, AI and data science, sponsor tracks)

| Candidate | Score | Reason |
|---|---|---|
| I1 Kavach | 4 | Overexposed, and on-device heuristics will not impress a data-science panel. |
| I2 Remit-Real (UK→India landed-rupee ranking) | 5 | Comparators like Wise and Monito already do this; the FX-day forecast is a weak twist. |
| I3 Mumbai Waterlog Nowcaster (rain plus tide plus DEM) | 6 | Tide-coupled nowcasting is the best version of the team's flood idea, but it is still a flood map. |
| I4 Ghost-Fix (Mumbai) | 4 | Repeated, and light on data science. |
| I5 Dust-Proof (CAAQMS spikes × Sentinel-2 construction change × wind) | 8 | Multi-source attribution of pollution to specific construction sites is fresh, analytical and exactly what a UK data-science panel rewards. |
| I6 Mismatch / Paisa-Wapas fallback | 5 | A rule engine that does no real data science. |

**My top 2:** I5 Dust-Proof; I3 Waterlog Nowcaster.

## 14. Inceptrix 3.0 (JAIN, Bengaluru; open innovation)

| Candidate | Score | Reason |
|---|---|---|
| I-1 Kere-Sentinel (predict lake fish kills 24–48h ahead) | 7 | Water-quality IoT is common, but predicting the oxygen crash and auto-filing evidence is a sharp Bengaluru twist. |
| I-2 JalAudit | 6 | Real Bengaluru pain, but it is likely also pitched at DevQuest in the same city. |
| I-3 Ghost-Fix | 4 | Overexposed civic genre. |
| I-4 Deposit Shield | 6 | Bengaluru renters feel it, but rental-agreement apps are common. |
| I-5 Kavach | 3 | Its seventh-plus outing. |
| I-6 OTP-Access | 7 | An accessibility agent that acts fits "Intelligence Unbound", and almost nobody does it. |

**My top 2:** I-1 Kere-Sentinel; I-6 OTP-Access.

## 15. DevQuest 2027 (CMR University, Bengaluru; AI / Web3 / Hardware)

| Candidate | Score | Reason |
|---|---|---|
| D-1 JalAudit | 6 | A solid hardware entry, but a familiar water-level genre. |
| D-2 Kere-Sentinel | 7 | Fresh, but save it for Inceptrix so the two Bengaluru panels do not see the same deck. |
| D-3 Deposit Shield | 5 | A familiar Web3 rental trope. |
| D-4 Fix-Escrow (residents' pooled fund released when CV verifies the fix) | 8 | A CV-as-oracle escrow for micro civic fixes answers "why blockchain" honestly, and it is the sharpest version of the Ghost-Fix idea. |
| D-5 Paisa-Wapas | 5 | Thin, and repeated. |
| D-6 Agent ATC | 5 | Too abstract for this panel. |

**My top 2:** D-4 Fix-Escrow; D-1 JalAudit.

## 16. BeachHack Season 8 (Kerala; Agents / Toolchain / Trust / Rails / Edge / Earth Systems)

| Candidate | Score | Reason |
|---|---|---|
| B-1 Kadal-Kavalan (harbour-mouth crossing go/no-go plus capsize SOS) | 9 | Muthalapozhi deaths, a beach venue and the Earth Systems track make this unique to this event and unforgettable. |
| B-2 Theeram Watch (sea-incursion warning plus damage ledger) | 7 | Chellanam is a strong local story; the evidence ledger lifts it above a generic flood alert. |
| B-3 Ottakku (permissioned elder check-in agent) | 6 | Elder monitoring is a known genre; the permission ladder plus audit trail matches the track wording. |
| B-4 Kavach | 4 | The Trust Layer fits it, but it is the most-repeated idea in the set. |
| B-5 Paisa-Wapas | 6 | The Rails names UPI, so this is its most deserved home. |
| B-6 Agent ATC | 6 | It fits The Toolchain if that track is about developer tooling; it is fresh for a Kerala panel. |

**My top 2:** B-1 Kadal-Kavalan; B-2 Theeram Watch.

## 17. She Builds Tech (scored for a likely 4.0; women-only, pre-incubation lens)

| Candidate | Score | Reason |
|---|---|---|
| S-1 Ottakku (NRI-family elder check-in) | 6 | A viable business model, but elder-care monitoring is a common women-led-team submission. |
| S-2 Kavach | 3 | Overexposed and weak as a startup. |
| S-3 Vaayana-Meter (Malayalam reading fluency) | 8 | Rare in AI-in-Education, with a clear B2G route through KITE and Samagra Shiksha. |
| S-4 Saathi-Clinic (migrant-worker ↔ Malayalam triage bridge) | 8 | Kerala-specific and humane, and it sidesteps the "wellness chatbot" trap entirely. |
| S-5 Theeram Watch SaaS | 6 | Good, but recycled from BeachHack. |

**My top 2:** S-4 Saathi-Clinic; S-3 Vaayana-Meter.

## 18. DeveloperWeek 2027 (Devpost, sponsor challenges)

| Candidate | Score | Reason |
|---|---|---|
| DW-1 Agent ATC | 6 | Multi-agent coordination is a crowded 2026–27 US devtool theme; the lease-plus-provenance angle keeps it above average. |
| DW-2 Agent Flight Recorder | 5 | Agent tracing and observability is saturated (LangSmith-style tools); only the Databricks fit helps. |
| DW-3 Backstage "Agent Ownership" plugin | 8 | Treating agents as catalog owners is a niche no one else will think of, but it depends on the Spotify brief. |
| DW-4 MCP Token Tax Gateway | 6 | MCP gateways and proxies are multiplying; per-agent budgets are a modest twist. |
| DW-5 Sandboxed agent runners with kill switch | 5 | Agent sandboxing is crowded, and every team cites the Replit incident. |
| DW-6 OTP-Access | 6 | Distinctive at a devtools event, but the Indian banking framing is less legible to US sponsor judges. |

**My top 2:** DW-3 Backstage Agent Ownership; DW-1 Agent ATC.

## 19. Hack-Nation Global AI Hackathon 8 (sponsor challenge mandatory)

| Candidate | Score | Reason |
|---|---|---|
| HN-1 Agent ATC Lite | 5 | Globally crowded, and its sixth outing for this team. |
| HN-2 Kavach voice guardian | 5 | Voice anti-scam agents (O2's "Daisy" and its copies) are now a familiar ElevenLabs demo. |
| HN-3 Vellam Watch | 5 | A World Bank fit, but generic to a global panel. |
| HN-4 Bait-Listing Detector | 7 | Photo-reuse clustering to catch bait rentals and fake jobs is concrete and fits Bright Data well. |
| HN-5 Consent-Mesh Due Diligence | 6 | An interesting agent-to-agent privacy pattern, but it has no pain evidence. |
| HN-6 OTP-Access | 7 | A computer-use accessibility auditor is distinctive and a natural fit for a Mozilla or OpenAI challenge. |

**My top 2:** HN-4 Bait-Listing Detector; HN-6 OTP-Access.

## 20. HackTitan (online; Databases / DevOps tags)

| Candidate | Score | Reason |
|---|---|---|
| HT-1 Migration Guard (pre-execution SQL firewall plus branch per agent) | 7 | It targets both tags and is fresh against a beginner field, though the Replit story will be familiar. |
| HT-2 Agent ATC | 4 | Its sixth outing, and a weak database fit. |
| HT-3 JalAudit (time-series ledger) | 6 | An unexpected hardware-fed time-series project at a DevOps event, but it is a recycled core. |
| HT-4 Mismatch Pre-flight | 6 | Fuzzy-join reconciliation is a genuine database showcase, and the domain is rarely seen. |
| HT-5 Flaky-Test Court | 6 | The CI-flakiness genre is known; the "court" evidence-PR framing helps. |

**My top 2:** HT-1 Migration Guard; HT-4 Mismatch Pre-flight.

---

## Overuse warnings

Topics appearing as candidates at 3+ events, with the one event where each is most deserved. Pitch each at that event only, or at most at two non-overlapping panels with a visibly different version.

| Topic | Events where it is a candidate | Count | Most deserved at | Why there |
|---|---|---|---|---|
| **Kavach** (digital-arrest guardian) | KAIROS, Hackverse, HackIndia, HACK 2027, HackNexus, ImpactHack, Inceptrix, BeachHack, She Builds Tech, Hack-Nation | **10** | **HACK 2027 (Cybersecurity track)** | A clean track fit with a Chennai audience; everywhere else it reads as "the team's scam app again". This is the single biggest reputational risk in the plan. |
| **Ghost-Fix Auditor** (incl. Fix-Escrow, attestations) | KAIROS, Hackverse, DeFy, Hacksprint, HACK 2027, ImpactHack, Inceptrix, DevQuest | **8** | **DevQuest (as D-4 Fix-Escrow)** | The escrow-plus-CV-oracle version is the only one with a twist sharp enough to escape the civic-app genre. |
| **Vellam Watch** (flood voice reports) | KAIROS, Hackverse, Hackcelerate, MICROHACK, HACK 2027, ImpactHack (Mumbai), Hack-Nation | **7** | **ImpactHack (as I3, tide-coupled nowcast)** | The data-science version is the most defensible; four Chennai pitches in one season would be judged lazy. |
| **Paisa-Wapas** (UPI compensation agent) | KAIROS, Hackcelerate, HackIndia, HACK 2027, ImpactHack, DevQuest, BeachHack | **7** | **BeachHack (The Rails)** | The track names UPI explicitly; elsewhere the scope is too thin to stand alone. |
| **JalAudit** (tanker sump audit) | Pragyan, Hackcelerate, MICROHACK, Inceptrix, DevQuest, HackTitan | **6** | **DevQuest (Hardware)** | Bengaluru evidence plus a Bengaluru panel; keep Inceptrix for Kere-Sentinel. |
| **Agent ATC** | KAIROS, DevQuest, BeachHack, DeveloperWeek, Hack-Nation, HackTitan | **6** | **DeveloperWeek** | A devtool-literate audience with sponsor hooks; Indian college panels find it abstract. |
| **Deposit Shield** | Hackverse, DeFy, HackIndia, Inceptrix, DevQuest | **5** | **DeFy (D1 escrow)** | A Web3-only panel is where "why chain?" has an answer; elsewhere it is a rental-app trope. |
| **Marunthu-Check / Chain** (CDSCO alerts) | KAIROS, Hackverse, Hackcelerate, DeFy | **4** | **KAIROS** | 48h and AWS depth let it be built properly; avoid using it at both SRM Ramapuram events (same campus, two days apart). |
| **OTP-Access** | HackIndia, Inceptrix, DeveloperWeek, Hack-Nation | **4** | **Hack-Nation (Mozilla/OpenAI computer-use)** | The sponsor challenge type matches it exactly. |
| **Predictive maintenance on motors/pumps** (P6, Motor-Pulse, Kampan-Kavach) | Pragyan, MICROHACK, HackNexus, Quasar | **4** | **MICROHACK, only if the motor PS is confirmed** | It is an overdone genre; pitch it only where an official PS asks for it. |
| **Aanai-Mesh** (elephant alerts) | Hacksprint, HackIndia, HackNexus | **3** | **Hacksprint (WildVision)** | Coimbatore elephant country and a dedicated wildlife track; pitch the geophone variant there. |
| **Vish-Path** (snakebite ASV router) | Hacksprint, HACK 2027, HackNexus | **3** | **Hacksprint (MedTech) or HackNexus, whichever the team attends** | Hacksprint and HackNexus clash on 5–6 Feb, so only one Coimbatore panel will see it. |
| **Mismatch Pre-flight** (EPF/ITR) | Hackcelerate, ImpactHack, HackTitan | **3** | **Hackcelerate (Fintech)** | A data-department panel; HackTitan is the online backup. |
| **Ellai** (IMBL fishermen beacon, incl. zk-Ellai) | Pragyan, Hackcelerate, DeFy | **3** | **DeFy (as D3 zk-Ellai)** | The plain beacon is a classic TN final-year project; only the zk version is original. |

Near-misses (2 events each, fine if the versions differ): boar deterrent plus claim (Hacksprint, KJSCE), tamper-proof scale (KJSCE, Quasar), Patta-Watch/Chain (Hackverse, DeFy), Kere-Sentinel (Inceptrix, DevQuest), Ottakku and Theeram Watch (BeachHack, She Builds Tech), Indic reading fluency (Hacksprint Tamil, She Builds Tech Malayalam), agent DB/sandbox guard (DeveloperWeek DW-5, HackTitan HT-1).

**Bottom line from this judge:** the freshest ideas in the whole set are Koyta Khata, Kadal-Kavalan, zk-Ellai, Patta-Watch, Dhoka-Dhwani, Dust-Proof, Vayu-Probe and Mutta-Kaval. Bank topics #1 (Kavach), #5 (Ghost-Fix), #6 (Vellam) and #4 (Paisa-Wapas) are spread so thin that they are now a liability. Give each one home event and retire it elsewhere.
