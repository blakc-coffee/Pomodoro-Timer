# Selection council: Sponsor / Track Owner scores

Judge persona: **Sponsor / Track Owner.** I ask four questions of each candidate:
1. Does it use the sponsor's tools, data or agenda in a meaningful way, or is the sponsor just a logo?
2. Could it win a sponsor prize or bounty?
3. Would a partner want to hire or incubate the team afterwards?
4. Does it stay on the right side of the sponsor's commercial interests?

All event facts come from the five notes files (dated 14 Dec 2026). No new research was done. Where the notes name no sponsor, I judge against the *likely* sponsor type and say so. Scores run from 1 to 10.

---

## 1. Ingenium PRAGYAN'27 (NIT Trichy). Partners: Constelli Signals (Defence) and VyomIC (Space Tech / PNT), possibly the Indian Navy

| Candidate | Score | Reason |
|---|---|---|
| P1 SpoofSentinel (GNSS spoof/jam detector + NavIC fallback) | 9 | This is VyomIC's pitch in hardware form ("PNT when losing signal isn't an option"), and the defence angle also fits Constelli, so a funded startup could plausibly recruit the team. |
| P2 Ellai (IMBL fisher beacon) | 6 | Strong fit if the Navy is still a partner, but neither named 2027 partner (Constelli or VyomIC) owns fisheries, and a government transponder scheme may already exist. |
| P3 TimeGuard (spoof-aware timing server) | 8 | Timing is the "T" in VyomIC's PNT, so it fits their agenda closely, but it overlaps with P1 and the demo is less visual. |
| P4 Acoustic drone tripwire | 7 | A plausible defence-sensing match for Constelli Signals, though it uses no partner data or PNT stack and still needs evidence that the problem is real. |
| P5 JalAudit | 2 | No 2027 partner owns water metering, so this misses the brief. |
| P6 Current-signature motor monitor | 3 | It only fits if the Industrial Automation track comes back, and no 2027 partner wants it. |

**My top 2:** P1 SpoofSentinel, P3 TimeGuard (or merge P3 into P1 as its timing module).

---

## 2. KAIROS 2027 (AWS Student Builder Group, Sathyabama). Sponsor: AWS, where services "add technical depth"

| Candidate | Score | Reason |
|---|---|---|
| K1 Kavach (digital-arrest guardian) | 8 | Makes real use of Bedrock AgentCore tool-calling, Lambda/DynamoDB threat intel and Polly. That is credible AWS depth, but the scam-detector field is crowded. |
| K2 Vellam Watch (Tamil flood reports → rerouting) | 7 | Covers the widest range of AWS services (Transcribe, Location Service routing, IoT Core gauge) and gives the hardware member a role, but Tamil support in Transcribe is unverified. |
| K3 Marunthu-Check (CDSCO alert batch checker) | 9 | Every layer is AWS doing real work: Textract parses the alert PDFs, DynamoDB holds the batch table, a Bedrock agent drafts the complaints and SNS sends the alerts. It is also a fresh topic that an AWS SA judge can grill on architecture. |
| K4 Agent ATC on AgentCore | 6 | AWS judges would appreciate the AgentCore use, but it is abstract, and student panels may not credit the cloud depth. |
| K5 Paisa-Wapas | 5 | Step Functions timers are a neat AWS use, but the scope is thin. |
| K6 Ghost-Fix Auditor | 5 | Rekognition does genuine work here, but this is a familiar civic idea with limited AWS architecture to show. |

**My top 2:** K3 Marunthu-Check, K1 Kavach.

---

## 3. Hackverse'27 (SRM Ramapuram). No sponsors found; tracks T01 AI and T02 Web3 confirmed. Likely sponsor type: Devfolio-style AI-tool and chain bounties

| Candidate | Score | Reason |
|---|---|---|
| H1 Patta-Watch (EC change alarm + optional on-chain anchor) | 7 | Can claim both AI and Web3 bounties, because the on-chain anchor is a genuine witness layer and not a gimmick. |
| H2 Ghost-Fix Auditor | 4 | Offers no hook for a likely sponsor, and the idea is generic. |
| H3 Kavach | 6 | Would fit an AI-tool bounty if one appears, but has no Web3 or sponsor-specific angle. |
| H4 Marunthu-Check | 6 | A good fit for the Healthcare track, but no sponsor tool is central to it. |
| H5 Vellam Watch | 5 | Strong local story, but likely sponsors have no stake in it. |
| H6 Deposit Shield (Polygon/Base anchor) | 6 | Directly targets T02 chain bounties, but "why blockchain?" is weaker here than in H1. |

**My top 2:** H1 Patta-Watch, H6 Deposit Shield.

---

## 4. Hackcelerate '27 (SRM Ramapuram, Big Data & Cloud dept). Sponsors unknown. Likely sponsor type: cloud and data-platform partners

| Candidate | Score | Reason |
|---|---|---|
| C1 JalAudit | 6 | Has a visible IoT → MQTT → cloud data pipeline for the Hardware & IoT track, but no sponsor tool is central. |
| C2 Ellai IMBL beacon | 6 | Reuses the Pragyan hardware, but a cloud/data host sees little data-platform depth in it. |
| C3 Marunthu-Check + 24-month NSQ analytics | 7 | Its data-pipeline and dashboard depth is exactly what a Big Data & Cloud host and its partners reward. |
| C4 Paisa-Wapas + AutoPay | 5 | Fits the Fintech track, but the scope is thin and there is no sponsor in view. |
| C5 Vellam Watch | 6 | Fits two tracks and has streaming data, but it is generic for an unknown sponsor. |
| C6 Mismatch Pre-flight | 4 | A local-first rule engine shows off no cloud or data platform. |

**My top 2:** C3 Marunthu-Check, C1 JalAudit.

---

## 5. DeFy'27 (The DAO Community + BIC, VIT Chennai). Past sponsors: ThinkRoot Ventures (investor) and Inco (confidential computation); "Where Web3 meets Business"

| Candidate | Score | Reason |
|---|---|---|
| D1 Deposit Shield + Escrow Vault | 6 | A real DeFi primitive with a business case, but rupee escrow on-chain has legal problems and the idea is familiar. |
| D2 Patta-Chain (EC hash registry) | 7 | Strong Public Goods fit and close to the past "Verichain" bounty winner, but the data access is shaky. |
| D3 zk-Ellai (zk proof of staying in Indian waters) | 9 | Its privacy-preserving proof is exactly what Inco-type confidential-compute sponsors want, and its human story suits ThinkRoot's investor lens. |
| D4 Marunthu-Chain | 6 | The answer to "why chain?" is reasonable (no party can delete an attestation), but it has no privacy or DeFi edge for sponsors. |
| D5 Ghost-Fix attestations | 4 | Thin Web3 use and no sponsor fit. |
| D6 Gig-Proof Credit (zkTLS earnings credentials) | 8 | Confidential income proofs suit Inco, and an NBFC credit-signal layer is investor-ready, but zkTLS is risky to build in 24h. |

**My top 2:** D3 zk-Ellai, D6 Gig-Proof Credit.

---

## 6. Hacksprint 3.0 (KAHE Coimbatore). No sponsors found; it may be in the HackIndia/Devfolio network. Likely partners: forest and conservation bodies plus AI-tool bounties

| Candidate | Score | Reason |
|---|---|---|
| H1 Aanai-Mesh (household-level elephant alerts) | 8 | Makes real use of MegaDetector and LILA BC, so it would interest a conservation partner, and it extends the state's ₹7.24 cr railway system into villages. |
| H2 Boar-Proof Claim | 6 | Fits AgroTech and WildVision, and the claim dossier is a useful twist, but there is no obvious partner who would adopt it. |
| H3 Vish-Path (snakebite ASV router) | 6 | A strong public-health story, but no sponsor tool or data owner is attached (no live TNMSC feed). |
| H4 Mandi Net-Realisation | 4 | A crowded idea with no sponsor pull. |
| H5 Vaasippu Meter (Tamil reading fluency) | 5 | Uses AI4Bharat models meaningfully, but the evidence is unsourced and no EduTech partner is known. |
| H6 Ghost-Fix Auditor | 3 | Open-track filler that would not interest a sponsor. |

**My top 2:** H1 Aanai-Mesh, H2 Boar-Proof Claim.

---

## 7. MICROHACK'27 (Microchip – Centre for Edge and Embedded Intelligence). Sponsor: Microchip; official statements cover an EV BMS and a secure ECU/IDS

| Candidate | Score | Reason |
|---|---|---|
| M1 CAN-Guard (TinyML in-vehicle IDS) | 9 | It answers an official statement word for word and is built on Microchip's MCP2515 CAN controller. Moving the IDS node to a Microchip SAM/PIC MCU would make it a recruiting showcase for Microchip. |
| M2 Cell-Sentinel (BMS with thermal-runaway prediction) | 8 | Also answers an official statement, and it suits Microchip's battery-management line, but there are safety risks at the venue and its own evidence is unsourced. |
| M3 Motor-Pulse | 5 | Only valid if the motor-acquisition statement is confirmed, and it is a well-trodden demo. |
| M4 OTA-Seal (secure boot with ATECC608) | 7 | Makes deep, non-token use of a Microchip secure element, but it is not one of the published statements. |
| M5 Vellam Watch gauge | 3 | Ignores the sponsor's statements. |
| M6 JalAudit | 2 | Ignores the sponsor's statements and has no Microchip angle. |

**My top 2:** M1 CAN-Guard (with an ATECC608 SecOC-style MAC borrowed from M4), M2 Cell-Sentinel.

---

## 8. HackIndia Overdrive (Muthayammal, Namakkal). No event sponsors found. Network pattern: Sharp Economy (SHARP tokens) plus AI-tool tracks (Adaption, Mutagent, IdeaBoxAI) judged on "effective use of X"

| Candidate | Score | Reason |
|---|---|---|
| N1 Kavach | 7 | Built so any AI-tool sponsor's API can become the risk-scoring layer, which scores on that sponsor's rubric twice. |
| N2 Deposit Shield | 5 | The chain is unknown, and Sharp Economy may offer no SDK to build on. |
| N3 Mutta-Kaval (poultry heat-stress agent) | 6 | A local hook in the spirit of the "MandiMind" farmer-tool winner, but no sponsor tool is in it and the evidence is unsourced. |
| N4 OTP-Access | 6 | An agentic design that could showcase Mutagent or Adaption, but it is abstract for this panel. |
| N5 Aanai-Mesh | 5 | Fits DeepTech, but no network sponsor would care. |
| N6 Paisa-Wapas | 5 | A backup agent idea with no sponsor pull. |
| **PROPOSED** N3+ Mutta-Kaval on the sponsor's agent platform: the Adaption/Mutagent agent runs the fogger and alert tools, and its "Adaptive Data" learns each shed's thermal profile | 7 | Combines a local problem the judges know with deep use of the sponsor's tool, which is the formula that won Spark 9. |

**My top 2:** N1 Kavach, PROPOSED N3+ Mutta-Kaval on the sponsor agent platform.

---

## 9. HACK 2027 (SIMATS/Saveetha). Official statements are due about 1 Jan. Possible sponsors (unverified): Adaption, Tin Computer, Beunwrapd, Interview Cake

| Candidate | Score | Reason |
|---|---|---|
| S1 Kavach | 6 | Fits the Cybersecurity track cleanly, but it will compete with many similar scam detectors and will be judged against official wording we have not seen. |
| S2 APK-Sentry (WhatsApp APK triage bot) | 7 | The most concrete cybersecurity product, and the kind a security or AI-tool sponsor would want to demo. |
| S3 Ghost-Fix Auditor | 5 | Fits App Development, but offers sponsors nothing. |
| S4 Vellam Watch | 5 | Overlaps with KAIROS/HackZ entries in the same city. |
| S5 Paisa-Wapas | 4 | Depends on a FinTech theme that the official site does not list. |
| S6 Vish-Path | 4 | Depends on a HealthTech theme that may not exist. |

**My top 2:** S2 APK-Sentry, S1 Kavach. Re-map both to the official statements when they are released.

---

## 10. HackNexus'27 (KPRIET AI&DS + ACM). The best team gets an internship offer from an unnamed company. Likely sponsor type: a Coimbatore industrial or IT firm

| Candidate | Score | Reason |
|---|---|---|
| K1 Vish-Path | 5 | Fits MedTech, but it is unlikely to interest an industrial internship sponsor. |
| K2 Motor-Pulse (+ Tamil operator voice) | 8 | Coimbatore's pump and motor makers are the natural internship providers, and the Industry 5.0 twist makes it hireable work. |
| K3 Modbus-Guard (PLC/Modbus IDS) | 7 | OT security is a skill industrial firms hire for, though some panels may find it abstract. |
| K4 Kavach | 4 | A reused topic with no local sponsor pull. |
| K5 Vayu-Probe (sewer gas permit probe) | 6 | Socially strong and fits Robotics & Automation, but there is no corporate owner for it. |
| K6 Aanai-Mesh | 4 | Better spent at Hacksprint, and no sponsor here wants it. |

**My top 2:** K2 Motor-Pulse, K3 Modbus-Guard.

---

## 11. Agri-Tech Hackathon 2027 (KJSCE). Past partner: KIAAR (Somaiya's sugarcane institute, next to Godavari Biorefineries' sugar and ethanol complex)

| Candidate | Score | Reason |
|---|---|---|
| A1 Kata-Sentinel (tamper-proof cane scale) | 6 | Has the best hardware demo, but the problem it solves is mills rigging weighbridges, so a mill-linked partner hosting the event would not want to promote it. |
| A2 Ganna-Queue + FRP clock | 6 | The maturity-queue optimiser helps mill logistics, but the FRP-arrears complaint generator targets the partner's own industry. Pitch it as a cooperative-mill feature. |
| A3 Raat-Pahara (boar deterrent) | 4 | Not specific to sugarcane, and KIAAR has no stake in it. |
| A4 Koyta Khata (cane-cutter ledger) | 5 | Novel and humane, but labour-debt exposure is a reputational risk for the sugar-industry host. |
| A5 Ratoon Gap-Map | 8 | This is KIAAR scientists' own agronomy problem. They can supply field data and validation, which makes it a natural route into incubation, even though our evidence is thin. |
| A6 Pani-Paavti (litres-per-tonne water receipt) | 9 | Gives Godavari's ethanol and sugar business a water-stewardship claim it can sell, and gives KIAAR a drip-adoption tool. The interests of sponsor, farmer and buyer all line up. |

**My top 2:** A6 Pani-Paavti, A5 Ratoon Gap-Map.

---

## 12. Quasar 5.0 (VPPCOE&VA). The statement owners act as sponsors: PS01 banks/NBFCs, PS02 housing-society waste, PS03 the T&P office, and Vibration/Design (Vibration text unknown)

| Candidate | Score | Reason |
|---|---|---|
| Q1 Segregation Scorecard (PS02) | 7 | Gives a housing society what the PS02 owner asked for, an installable unit with a compliance log, and it sits upstream of rival CompostIQ. |
| Q2 Kabadi-Kata (PS02) | 5 | Reads as a scale rather than waste management unless it is merged into Q1. |
| Q3 Pit-Pulse (PS02) | 5 | Overlaps directly with CompostIQ, and gas sensors only give qualitative readings. |
| Q4 Kampan-Kavach (Vibration PS) | 6 | A sensible guess at the Vibration statement, but the owner's actual text is unknown. |
| Q5 Dhoka-Dhwani (building tilt/vibration) | 5 | Carries liability risk, and the evidence is unsourced. |
| Q6 Collections Conduct Guard (PS01) | 4 | A bank sponsor would value a compliance layer, but PS01 is full at 100/100. |

**My top 2:** Q1 Segregation Scorecard (with Q2 as a module), Q4 Kampan-Kavach.

---

## 13. ImpactHack 2027 (Bristol × Mumbai). Sponsors set the challenge tracks on the day; Gold/Platinum sponsors put judges on the main panel and recruit from it

| Candidate | Score | Reason |
|---|---|---|
| I1 Kavach | 5 | Only works if a finance or safety sponsor appears, and the UK panel will not know the India-only scam pattern. |
| I2 Remit-Real (UK→India remittance true cost) | 7 | Uses the two-hub link that the organisers market and suits any fintech or bank sponsor's data, though it is light on ML depth. |
| I3 Mumbai Waterlog Nowcaster | 7 | A data-science-heavy idea that can bend to a sustainability sponsor's dataset with honest evaluation. |
| I4 Ghost-Fix Auditor | 4 | Self-collected data and no sponsor angle. |
| I5 Dust-Proof (PM10 × construction detection) | 6 | Good use of public data for a sustainability or health sponsor, but the attribution risk is high. |
| I6 Mismatch Pre-flight / Paisa-Wapas | 4 | India-specific rule engines that a UK sponsor would not value. |

**My top 2:** I3 Waterlog Nowcaster, I2 Remit-Real. Adopt the sponsor's own dataset on the day.

---

## 14. Inceptrix 3.0 (JAIN, Bengaluru). No sponsors or bounties found. Likely sponsor type: none, faculty-judged with a possible "green computing" track

| Candidate | Score | Reason |
|---|---|---|
| I-1 Kere-Sentinel (lake fish-kill early warning) | 7 | The most fundable story for a likely green or civic partner, combining Sentinel-2 data with a physical probe. |
| I-2 JalAudit | 6 | Clear Bengaluru pain and a credible measurement product, but no sponsor to align with. |
| I-3 Ghost-Fix Auditor | 4 | Generic, and naming the authority is sensitive. |
| I-4 Deposit Shield | 4 | A Web3-flavoured idea at an event with no Web3 sponsor. |
| I-5 Kavach | 5 | High impact, but a crowded category with no sponsor hook. |
| I-6 OTP-Access | 5 | Strong accessibility agent, but it reads as niche to a general panel. |

**My top 2:** I-1 Kere-Sentinel, I-2 JalAudit.

---

## 15. DevQuest 2027 (CMR University × MastryHub). No sponsors found. Likely sponsor type: a chain bounty on the Web3 track plus skilling-platform partners

| Candidate | Score | Reason |
|---|---|---|
| D-1 JalAudit (live remote sump sensor) | 6 | A solid Hardware Innovation entry, but it does nothing for a likely sponsor. |
| D-2 Kere-Sentinel | 6 | Same position as D-1. Keep it for Inceptrix. |
| D-3 Deposit Shield (Polygon Amoy/Base Sepolia) | 6 | A direct candidate for a chain bounty, with a familiar "why chain?" answer. |
| D-4 Fix-Escrow (CV oracle releases pooled funds) | 7 | Uses the chain meaningfully, with escrow plus an AI oracle, which is what a Web3 bounty sponsor wants to see. |
| D-5 Paisa-Wapas | 4 | Thin, and no sponsor would care. |
| D-6 Agent ATC | 5 | Strong engineering, but no devtools sponsor is visible. |

**My top 2:** D-4 Fix-Escrow, D-1 JalAudit.

---

## 16. BeachHack Season 8 (CCE, Kerala). Track owners: Agents in Production, Trust Layer, Rails (UPI/ONDC/DigiLocker/ABDM/Bhashini), Edge, Earth Systems. Named perk: n8n; credit sponsors unnamed (S6 had ETHIndia, TCS, UST)

| Candidate | Score | Reason |
|---|---|---|
| B-1 Kadal-Kavalan (harbour-bar risk + capsize SOS) | 9 | Covers the Earth Systems brief almost word for word (fisheries, early warning), plus Edge, with n8n doing real escalation work. The live sea demo would be memorable for the track owners. |
| B-2 Theeram Watch (sea-incursion warning + evidence ledger) | 7 | Fits both Earth Systems and Trust Layer provenance, though it is not validated on the venue's own coast. |
| B-3 Ottakku (permissioned elder check-in agent) | 8 | Meets the Agents in Production brief (permissions, evals, audit trail) and uses Bhashini from The Rails meaningfully. |
| B-4 Kavach | 6 | Fits the Trust Layer, but it is a crowded idea. |
| B-5 Paisa-Wapas | 5 | Uses UPI from The Rails, but the scope is thin. |
| B-6 Agent ATC | 3 | The Toolchain brief is unknown, so this is a gamble. |

**My top 2:** B-1 Kadal-Kavalan, B-3 Ottakku.

---

## 17. She Builds Tech (KSUM). 3.0 is over, so these are scored for a likely 4.0. The sponsor is KSUM, offering micro-funding and pre-incubation, so the lens is startup viability

| Candidate | Score | Reason |
|---|---|---|
| S-1 Ottakku (elder check-in for NRI families) | 8 | Has a paying diaspora customer and panchayat channels, the clearest route to incubation that KSUM wants. |
| S-2 Kavach for families | 5 | Bank channels are plausible, but it competes with banks' own fraud tools. |
| S-3 Vaayana-Meter (Malayalam reading fluency) | 7 | A credible route to government buyers via KITE and Samagra Shiksha, though the evidence is not yet sourced. |
| S-4 Saathi-Clinic (migrant triage bridge) | 6 | Meaningful use of Bhashini and IndicTrans2, but liability is unclear and the evidence is missing. |
| S-5 Theeram Watch SaaS | 4 | Long government sales cycles weaken a 2-month pre-incubation pitch. |

**My top 2:** S-1 Ottakku, S-3 Vaayana-Meter.

---

## 18. DeveloperWeek 2027. Sponsors: Crusoe, Databricks, Spotify, Red Hat, MESCIUS. Round 2 is judged by each sponsor, about $1K per challenge

| Candidate | Score | Reason |
|---|---|---|
| DW-1 Agent ATC (Crusoe + Podman) | 7 | A strong core product, but each sponsor gets only a thin slice of real usage, and sponsors judge only their own slice. |
| DW-2 Agent Flight Recorder on Databricks | 9 | Delta, Unity Catalog lineage, Mosaic AI and Genie all do the core work, so the Databricks judges see their whole platform used. |
| DW-3 Backstage Agent Ownership plugin | 6 | Would be a 9 if Spotify's brief turns out to be Backstage. Until the brief is published it is a gamble. |
| DW-4 MCP Token Tax Gateway | 6 | Crusoe inference does real work, but SpreadJS is a cosmetic MESCIUS add-on, and the schema-deferral part is already commoditised. |
| DW-5 Sandboxed agent runners (Podman/OpenShift/Ansible) | 8 | Uses Red Hat's stack natively for the security story, which is exactly what Red Hat wants to show. |
| DW-6 OTP-Access + MESCIUS reports | 4 | Only fits if the MESCIUS brief is about documents, and the sponsor tool would be a reporting add-on. |

**My top 2:** DW-2 Agent Flight Recorder (Databricks), DW-5 Sandboxed runners (Red Hat). They can be built as one product.

---

## 19. Hack-Nation Global AI 8 (MIT Sloan AI Club). Sponsor challenges are mandatory and TBA. Past sponsors: OpenAI, Databricks, ElevenLabs, World Bank, Bright Data, Mozilla, DSV

| Candidate | Score | Reason |
|---|---|---|
| HN-1 Agent ATC Lite | 6 | Only eligible if a devtools or agents challenge appears, and the 24h cut leaves little depth. |
| HN-2 Kavach voice guardian (ElevenLabs) | 7 | A multilingual voice agent that talks a victim down is a showcase ElevenLabs would want. |
| HN-3 Vellam Watch flood triage (World Bank) | 7 | Fits the World Bank's resilience agenda, but needs a climate challenge to appear. |
| HN-4 Bait-Listing Detector (Bright Data) | 8 | Bright Data's scraping is the engine of the product, not decoration. |
| HN-5 Consent-Mesh due-diligence agents | 4 | Speculative, no evidence, and no matching sponsor is known. |
| HN-6 OTP-Access (OpenAI computer use / Mozilla) | 6 | A good fit for computer-use or open-web accessibility sponsors, but it depends on a matching challenge. |

**My top 2:** HN-4 Bait-Listing Detector, HN-2 Kavach voice guardian.

---

## 20. HackTitan (online, aggregator-only, organiser "IWU"). No sponsors published. Theme tags: Databases, DevOps. Likely sponsor type: a database or cloud vendor (Google Cloud credits mentioned)

| Candidate | Score | Reason |
|---|---|---|
| HT-1 Migration Guard (SQL firewall + per-agent DB branches) | 9 | Exactly the showcase a Postgres or branching database vendor wants, built around a famous incident. |
| HT-2 Agent ATC DevOps cut | 4 | Risks counting as self-plagiarism against DeveloperWeek, and has no database angle. |
| HT-3 JalAudit time-series ledger | 6 | Real use of a time-series database (TimescaleDB/InfluxDB), but it is a side angle for DevOps sponsors. |
| HT-4 Mismatch Pre-flight (DuckDB reconciler) | 5 | Entity resolution over DuckDB is legitimate database work, but the theme is India-specific. |
| HT-5 Flaky-Test Court | 6 | A DevOps-native idea a CI vendor would like, but the space is crowded and the evidence is unsourced. |

**My top 2:** HT-1 Migration Guard, HT-5 Flaky-Test Court.

---

### Cross-event sponsor view
- **The strongest sponsor fits:** P1 SpoofSentinel (VyomIC), M1 CAN-Guard (Microchip), K3 Marunthu-Check (AWS), D3 zk-Ellai (Inco/ThinkRoot), A6 Pani-Paavti (KIAAR/Godavari), B-1 Kadal-Kavalan (BeachHack Earth Systems + n8n), DW-2 Flight Recorder (Databricks) and HT-1 Migration Guard. Each makes the sponsor's product or agenda the core of the build.
- **Sponsor-conflict warning:** at KJSCE, A1 and A2 accuse the sugar mills of rigging scales and delaying payments, and the event's partner network includes a mill.
