# Council scorecard: USER ADVOCATE / EVIDENCE judge

Scored 14 Dec 2026 from the five notes files in this folder and `../Hackathon topics and events 2027/pain_points_reddit_x.md`. I did no new web research.

**My lens:** Is the pain real and severe? Is it evidenced with numbers or news, government or court records, or forum posts that the notes cite? Are the users specific (who, where, which phone, which language)? Would those users actually adopt the solution, given trust, cost, connectivity and who pays?

**Scoring rules:**
- Evidence marked *(unsourced)*, "from memory" or "gap" in the notes loses 2–3 points.
- Ideas whose evidence comes from another city (for example, Bengaluru tanker data pitched in Chennai) lose 1–2 points.
- Ideas whose real user is an institution that will never buy a student box score lower than ideas whose user feels the pain directly.

**Labels:** "PROPOSED" marks my one optional variant per event.

---

## 1. Ingenium Pragyan'27 (NIT Trichy, hardware; Defence/Space PS from partners)

| Candidate | Score | Reason |
|---|---|---|
| P1 SpoofSentinel (GNSS spoof detector) | 6 | The GPS-spoofing evidence is strong (Minister's statement in the Rajya Sabha, DGCA SOP, 465 incidents near the border). However, the people it protects are airlines and the military, who will not adopt a ₹5k student box, so the user is institutional and abstract. |
| P2 Ellai (IMBL Tamil-voice beacon + signed track) | 8 | The users are concrete and suffer badly: Rameswaram and Nagapattinam fishers, with arrests and boat seizures reported by News On AIR, TNM and Siasat. Tamil voice and a buzzer suit people who use basic phones at sea. It loses points because the arrest figures conflict (425 vs 235 vs 119) and an existing government transponder scheme has not been checked. |
| P3 TimeGuard (spoof-aware time server) | 4 | The notes themselves say the grid and telecom dependence on GPS time is unsourced, and the user is a utility engineer whose need is unevidenced. |
| P4 Acoustic drone tripwire | 4 | No incursion data was gathered, and the user (border forces) is institutional and vague. |
| P5 JalAudit | 3 | It doesn't fit the Defence/Space PS, and the evidence is from Bengaluru, not Trichy. |
| P6 Current-signature motor monitor | 3 | The notes say "Evidence: none gathered", and the predictive-maintenance space is crowded. |
| **PROPOSED P2+ "Ellai-Trust": IMBL beacon with an on-board spoof/consistency check (GNSS vs IMU)** | 8 | The signed track only helps a fisher in court if the GPS fix itself can't be faked, so P1's sourced spoofing evidence strengthens P2's sourced user pain. It also maps to both the Defence and the Space (VyomIC PNT) PS. |

My top 2: **P2 Ellai** (or the PROPOSED Ellai-Trust), then **P1 SpoofSentinel**.

---

## 2. KAIROS 2027 (Sathyabama, Chennai, 48h, AWS optional)

| Candidate | Score | Reason |
|---|---|---|
| K1 Kavach (digital-arrest guardian) | 8 | The best-evidenced pain in the whole set: a NITI Aayog brief, about ₹3,000 cr in losses, a Supreme Court suo motu case, and the ₹2.4 cr Kerala couple. Elderly users get a passive guardian plus a family alert, so they don't need to learn anything. It loses points because the space is crowded and Android blocks call audio. |
| K2 Vellam Watch (Tamil voice flood reports → rerouting) | 7 | A real 2025 dataset (168 reports on HF; 832 inundated roads on OSM), and Tamil voice notes over WhatsApp match how Chennai residents already report. However, "ambulance rerouting" assumes 108 dispatch would use it, and nothing evidences that. |
| K3 Marunthu-Check (CDSCO NSQ/spurious batch checker) | 7 | The data is hard: CDSCO publishes 94–211 NSQ batches a month. But patients don't photograph foil strips, and the June figure conflicts (55 vs 185), so who actually scans is the weak link. |
| K4 Agent ATC | 5 | The developer pain is real (10+ HN threads), but the users are not the people a Chennai student panel pictures, and there's no local evidence. |
| K5 Paisa-Wapas (UPI ₹100/day compensation) | 5 | The RBI rule is real, but the only evidence of scale is two forum anecdotes. |
| K6 Ghost-Fix Auditor | 5 | All the evidence is from BBMP in Bengaluru, and none from Greater Chennai Corporation. |
| **PROPOSED K3-P "Marunthu-Counter": batch check at the pharmacist's billing scanner, not the patient's camera** | 8 | The CDSCO alert evidence is the same, but the user becomes the pharmacist, who scans every strip anyway and carries legal exposure. That fixes K3's adoption gap. |

My top 2: **K1 Kavach**, then **K3 Marunthu, as the PROPOSED pharmacist-counter variant**.

---

## 3. Hackverse'27 (SRM Ramapuram, 7 tracks, 24h)

| Candidate | Score | Reason |
|---|---|---|
| H1 Patta-Watch (EC change alarm for land owners) | 7 | Many specific TN cases are cited (the 88-year-old in Thiruvallur, ₹100 cr Palani, ED searches, Arappor) and the harm is catastrophic. But several dates are unclear, TNREGINET access is unverified, and elderly owners won't set it up themselves. |
| H2 Ghost-Fix Auditor | 5 | The evidence is from Bengaluru only, and there's no Chennai complaint data. |
| H3 Kavach | 7 | Same strong national evidence as K1, but don't bring the same deck the same panel saw at KAIROS. |
| H4 Marunthu-Check | 7 | The CDSCO data is solid, and a healthcare track fits it. The user-adoption gap is the same as K3's. |
| H5 Vellam Watch | 6 | Local and well-evidenced, but it's probably the most-pitched idea in Chennai this season. |
| H6 Deposit Shield (Web3) | 4 | The notes admit that no Chennai deposit evidence was gathered, and the users are only Bengaluru renters. |
| **PROPOSED H1-N "Patta-Watch for absentee families": the NRI child or adult child subscribes on the parent's behalf** | 8 | The Thiruvallur impersonation case shows victims are elderly and absentee owners. Making the tech-capable relative the subscriber solves who installs it. |

My top 2: **H1 Patta-Watch (PROPOSED absentee-family framing)**, then **H4 Marunthu-Check**.

---

## 4. Hackcelerate '27 (SRM Ramapuram, 6 tracks incl. Hardware & IoT)

| Candidate | Score | Reason |
|---|---|---|
| C1 JalAudit | 4 | All the tanker evidence is from Bengaluru, and the notes say Chennai evidence was not gathered. |
| C2 Ellai IMBL beacon | 8 | The same strongly evidenced fisher harm as P2, and it reuses the hardware. |
| C3 Marunthu-Check + NSQ data dashboard | 7 | Real monthly CDSCO data suits a Big Data department, but the end user is still unresolved. |
| C4 Paisa-Wapas + AutoPay auditor | 5 | The rule is clear, but the evidence of scale is anecdotal. |
| C5 Vellam Watch | 6 | Good data, but saturated in Chennai. |
| C6 Mismatch Pre-flight (EPF/ITR) | 6 | Several guides plus Business Standard describe the same failure mode, and salaried users are concrete. But no counts of rejections are cited. |

My top 2: **C2 Ellai**, then **C3 Marunthu-Check**.

---

## 5. DeFy'27 (VIT Chennai, Web3-only: DeFi / Public Goods / Open)

| Candidate | Score | Reason |
|---|---|---|
| D1 Deposit Shield + Escrow Vault | 5 | Renter pain is the strongest recurring forum signal, but landlords will never lock a deposit in a testnet stablecoin. The escrow part has no adoption path. |
| D2 Patta-Chain (attested EC snapshots) | 7 | Arappor's complaint that sub-registrar insiders swapped parent documents is cited, so it answers "why blockchain?" with evidence. It's the best user and evidence fit for Web3 here. |
| D3 zk-Ellai (zk proof the boat stayed in Indian waters) | 5 | The arrest evidence is strong, but fishers won't generate zk proofs, and the notes call admissibility speculative. The real user would be a legal-aid NGO, and none is named. |
| D4 Marunthu-Chain (pharmacist attestations) | 5 | The CDSCO data is real, but no evidence suggests pharmacists would sign on-chain attestations. |
| D5 Ghost-Fix attestations | 4 | The evidence is from Bengaluru, and residents have no incentive to attest on-chain. |
| D6 Gig-Proof Credit (verifiable earnings credentials) | 6 | The TGPWU report (31%+ deductions) and Business Standard welfare gaps are sourced, and the users are concrete. But NBFC uptake and zkTLS maturity are unproven. |

My top 2: **D2 Patta-Chain**, then **D6 Gig-Proof Credit**.

---

## 6. Hacksprint 3.0 (KAHE Coimbatore, 36h, AgroTech/EduTech/MedTech/WildVision/Open)

| Candidate | Score | Reason |
|---|---|---|
| H1 Aanai-Mesh (household-level elephant alerts) | 9 | The best user-grounded PS in the whole set. It has hard numbers (9,028 intrusions; 185 deaths), a WII report, and a ranger's own statement that broadcast SMS and loudspeaker alerts backfire, which is exactly what this design fixes. The Tamil voice call works on any phone. |
| H2 Boar-Proof Claim | 7 | Coimbatore farmers are quoted saying the ₹500 claims aren't worth the hassle, and vigilante squads are sourced. But the ₹25K/acre compensation figure has no citation. |
| H3 Vish-Path (snakebite router to a PHC with antivenom stock) | 7 | 15,837 bites, documented ASV stock-outs and a DPH directive are all cited. But it depends on PHC pharmacists pinging stock daily, which is an unproven behaviour. |
| H4 Mandi Net-Realisation | 4 | Agmarknet gaps are sourced, but the notes flag this as an over-built student category with at least 3 "MandiMitra" repos. |
| H5 Vaasippu Meter (Tamil reading fluency) | 3 | The notes mark the Ennum Ezhuthum programme and ASER figures as unsourced, and ASR on child speech is unproven. |
| H6 Ghost-Fix (Coimbatore) | 3 | There's no Coimbatore evidence at all, and it's off the event's themes. |
| **PROPOSED H3-D "Vish-Path for the Block Medical Officer": an ASV stock-compliance dashboard against the DPH 10-vial order, with patient routing as a by-product** | 8 | The DPH directive is cited, which gives a named official user who is mandated to track stock. That removes the pharmacist-goodwill dependency. |

My top 2: **H1 Aanai-Mesh**, then **H3 Vish-Path (PROPOSED BMO variant)**.

---

## 7. MICROHACK'27 (Chennai, official Automotive Embedded PS)

| Candidate | Score | Reason |
|---|---|---|
| M1 CAN-Guard (in-vehicle IDS) | 6 | It mirrors the official PS and uses public datasets (HCRL, ROAD). But the notes give no India incident and no named user beyond "OEMs", so the evidence is general knowledge. |
| M2 Cell-Sentinel (BMS with early thermal-runaway warning) | 7 | It mirrors the official PS, and the users (e-scooter riders and their families) are concrete. The 2022 e-scooter fire probe is marked unsourced, so it must be cited before the PPT. |
| M3 Motor-Pulse | 4 | The motor PS is unconfirmed, the Coimbatore pump angle is unsourced, and the space is crowded. |
| M4 OTA-Seal | 4 | No user-pain evidence; it's a technique looking for a user. |
| M5 Vellam Watch gauge | 5 | Real Chennai data, but no official PS fits it. |
| M6 JalAudit | 3 | Bengaluru evidence and an off-PS fit. |

My top 2: **M2 Cell-Sentinel**, then **M1 CAN-Guard**.

---

## 8. HackIndia Chennai Overdrive (Namakkal; AI Agents / Web3 / DeepTech / HW / Open)

| Candidate | Score | Reason |
|---|---|---|
| N1 Kavach | 8 | Strong national evidence, and the AI-agent framing suits the Spark rubric. |
| N2 Deposit Shield | 4 | It's an urban renter problem with Bengaluru evidence, pitched to a Namakkal panel. |
| N3 Mutta-Kaval (poultry heat-stress sentinel) | 5 | A very plausible local user (layer farms), but the notes say "evidence is unsourced so far", so there's no heatwave bird-death figure yet. |
| N4 OTP-Access | 6 | Strong evidence (Delhi HC notice to Swiggy/Zepto, a JMIR review, TechnoFino reports), but blind users are under-represented in a Namakkal panel's picture of the problem. |
| N5 Aanai-Mesh | 7 | Same strong evidence, but the venue isn't in elephant country, so the local hook is weaker than at Coimbatore. |
| N6 Paisa-Wapas | 5 | Anecdotal evidence of scale. |

My top 2: **N1 Kavach**, then **N5 Aanai-Mesh** (N3 rises to 7 if a heat-mortality news source is found).

---

## 9. HACK 2027 (SIMATS Saveetha; App Dev + Cybersecurity; official PS due ~1 Jan)

| Candidate | Score | Reason |
|---|---|---|
| S1 Kavach | 8 | It fits the Cybersecurity track cleanly, with the strongest evidence. |
| S2 APK-Sentry (WhatsApp malicious-APK triage) | 6 | A very real pattern (fake "RTO challan" APKs), and the WhatsApp-native user interface is right. But the notes mark the TN Cyber Crime Wing evidence unsourced. |
| S3 Ghost-Fix (GCC) | 5 | No Chennai complaint evidence. |
| S4 Vellam Watch | 7 | A real Chennai dataset, and the users (residents, two-wheeler riders) are local. |
| S5 Paisa-Wapas | 5 | Anecdotal evidence. |
| S6 Vish-Path | 6 | The stock-out cases are in neighbouring Tiruvallur and Kancheepuram, but HealthTech is not a confirmed track. |

My top 2: **S1 Kavach**, then **S4 Vellam Watch** (S2 rises to 7 once advisories are cited).

---

## 10. HackNexus'27 (KPRIET Coimbatore, 24h, ₹599/person)

| Candidate | Score | Reason |
|---|---|---|
| K1 Vish-Path | 7 | The cited snakebite and ASV evidence fits MedTech. |
| K2 Motor-Pulse | 4 | Coimbatore MSME claims are unsourced, and the space is crowded. |
| K3 Modbus-Guard | 3 | No incident evidence and no named small-factory user. |
| K4 Kavach | 7 | Strong evidence, but a reused deck. |
| K5 Vayu-Probe (sewer/septic pre-entry gas probe) | 6 | The severity is unquestionable, and the user (sanitation workers and contractors) is concrete. But the notes cite no figure, so it needs Parliament or Safai Karmachari Andolan data before the pitch. |
| K6 Aanai-Mesh | 8 | Coimbatore is the evidence's home ground, so it has the same strong grounding as Hacksprint. |

My top 2: **K6 Aanai-Mesh** (if not used at Hacksprint), then **K1 Vish-Path**.

---

## 11. Agri-Tech Hackathon 2027 (KJSCE; themes; PS drop 13 Jan HW / 26 Jan SW)

| Candidate | Score | Reason |
|---|---|---|
| A1 Kata-Sentinel (tamper-evident cane scale) | 7 | The inquiry panel, flying squads and the Washim remote-rig case are cited, though not re-verified this session. A real weighbridge is 40–60 t, so the user path runs through mills or regulators, not individual farmers. |
| A2 Ganna-Queue + FRP clock | 8 | The densest sourcing in the Mumbai notes (₹119 cr → ₹4,601 cr → ₹256 cr arrears; 15% interest warning; 81 mill notices). An SMS/IVR interest calculator works for small growers on basic phones. |
| A3 Raat-Pahara (boar deterrent + claim) | 5 | Statewide crop-damage figures are sourced, but boar damage to cane is explicitly not evidenced. |
| A4 Koyta Khata (cane-cutter advance ledger) | 7 | 12–12.5 lakh cutters and debt bondage are sourced, and the Marathi voice-first design is right. But the cutter, not the mukadam, must keep it, and phone ownership and literacy among cutter pairs are unverified. |
| A5 Ratoon Gap-Map | 3 | The notes call it the "weakest evidence of the six", with no ratoon-decline figure. |
| A6 Pani-Paavti (water receipt per tonne) | 5 | The 60–70% water-use claim comes from a drip-irrigation vendor (Netafim), and Baramati/Microsoft already serve this user. |
| **PROPOSED A1+A2 "Cane Fairness Slip": a signed weighbridge slip that starts the FRP clock automatically** | 8 | It ties the two farmer harms with the best evidence (short weighing and late payment) to one document the farmer already receives, so nothing new needs to be adopted. |

My top 2: **A2 Ganna-Queue + FRP clock** (or the PROPOSED merged version), then **A4 Koyta Khata**.

---

## 12. Quasar 5.0 (VPPCOE Sion; fixed PS; PS01/PS03 full)

| Candidate | Score | Reason |
|---|---|---|
| Q1 Segregation Scorecard → PS02 | 5 | It answers PS02's "install in a housing society" directly, but the BMC bulk-generator threshold is "from memory", and there's no evidence that society committees want wing-level policing. |
| Q2 Kabadi-Kata → PS02 | 3 | The notes mark underweighing by scrap buyers as unsourced. |
| Q3 Pit-Pulse → PS02 | 3 | The composter odour and failure pain is unsourced, and it overlaps with CompostIQ. |
| Q4 Kampan-Kavach → Vibration PS | 4 | The PS text is unknown, and no Mumbai pump-failure evidence is cited. |
| Q5 Dhoka-Dhwani (dangerous-building monitor) → Vibration PS | 4 | The pain (monsoon collapses, BMC's dangerous-buildings list) is real, but it is unsourced in the notes and the PS text is unknown. |
| Q6 Collections Conduct Guard → PS01 | 5 | Borrower harassment is a real user pain, but the RBI 8 am–7 pm rule is "from memory" and PS01 is full. |

My top 2: **Q1 Segregation Scorecard**, then **Q6 Collections Conduct Guard** (only if a PS01 slot opens). This is the weakest-evidenced event in the set.

---

## 13. ImpactHack 2027 (Bristol × Mumbai; sponsor-set tracks; AI/data science)

| Candidate | Score | Reason |
|---|---|---|
| I1 Kavach | 7 | The evidence is strong, but a UK-heavy panel needs the "grandparent scam" global framing. |
| I2 Remit-Real (UK→India remittance cost) | 4 | The notes source no cost pain, and comparators already exist. |
| I3 Monsoon waterlog nowcaster (Mumbai) | 6 | The method is sound and data-science-heavy, but the Mumbai ground truth is admitted to be scarce and the evidence is borrowed from Chennai. |
| I4 Ghost-Fix (Mumbai) | 4 | No Mumbai evidence, and naming BMC is sensitive. |
| I5 Dust-Proof (construction-dust attribution) | 4 | Mumbai AQI and the BMC guidelines are marked unsourced. |
| I6 Mismatch Pre-flight / Paisa-Wapas | 5 | A real but India-only pain for a cross-hub panel. |

My top 2: **I1 Kavach**, then **I3 Monsoon Nowcaster**.

---

## 14. Inceptrix 3.0 (JAIN Bengaluru, open innovation, 24h)

| Candidate | Score | Reason |
|---|---|---|
| I-1 Kere-Sentinel (lake fish-kill early warning) | 8 | Multiple independent sources (DH on Doddagubbi, KSPCB's own NGT affidavit, The Hindu's "61 fishkills", the ₹4 cr Gangashetty revival). Volunteer lake groups are real, organised users. It loses points because the period of the 61 figure is ambiguous and a DO-proxy sensor weakens the claim. |
| I-2 JalAudit | 7 | Bengaluru evidence (The Week, The Hindu, DH) matches the city. But the jalsetu repo exists, and RWAs may not instrument their sumps. |
| I-3 Ghost-Fix Auditor | 7 | A recurring multi-year DH signal plus an X post. The 70% figure is unverified, and the portal is now the GBA's. |
| I-4 Deposit Shield | 7 | The strongest recurring forum signal (4+ viral posts), and the users are concrete migrant renters. Enforcement still needs a court or the consumer forum. |
| I-5 Kavach | 7 | Strong evidence, but many 2026 scam detectors exist. |
| I-6 OTP-Access | 6 | Well-sourced, but a general panel may find it niche. |

My top 2: **I-1 Kere-Sentinel**, then **I-4 Deposit Shield**.

---

## 15. DevQuest 2027 (CMR Univ Bengaluru; AI / Web3 / Hardware)

| Candidate | Score | Reason |
|---|---|---|
| D-1 JalAudit (Hardware) | 7 | Local Bengaluru evidence, and the live remote sump is a true user deployment. |
| D-2 Kere-Sentinel (Hardware) | 8 | Same strong evidence as I-1, but keep it for only one Bengaluru event. |
| D-3 Deposit Shield (Web3) | 7 | Strong renter evidence, but on-chain anchoring adds little that the user values. |
| D-4 Fix-Escrow | 4 | The notes admit that RWAs paying contractors is anecdotal and unverified. |
| D-5 Paisa-Wapas | 5 | Anecdotal evidence. |
| D-6 Agent ATC | 4 | A college panel will see an abstract user. |

My top 2: **D-2 Kere-Sentinel** (if Inceptrix gets JalAudit) or **D-1 JalAudit**, then **D-3 Deposit Shield**.

---

## 16. BeachHack Season 8 (Chavakkad; tracks incl. Earth Systems / Agents / Trust / Rails)

| Candidate | Score | Reason |
|---|---|---|
| B-1 Kadal-Kavalan (harbour-mouth crossing risk + capsize SOS) | 9 | A government figure (469 dead and 160 missing in 11 years), 55 dead in 2025–26, and repeated deaths at Muthalapozhi. Users are specific (vallam crews), Malayalam voice and offline LoRa fit sea connectivity, and the track text names fisheries. It must check the existing transponder programme. |
| B-2 Theeram Watch (sea-incursion warning + evidence ledger) | 7 | Chellanam damage and the High Court query are sourced, but its users (coastal households and the panchayat) are reached through slow government channels. |
| B-3 Ottakku (elder living-alone check-in agent) | 7 | Kerala being the most aged state, 22.8% over 60 and care homes up 67% are sourced. But the "fall unnoticed for days" case is anecdotal, and elders may resist sensors. |
| B-4 Kavach | 7 | The Kerala ₹2.4 cr case gives a local hook, and the Trust Layer track fits. |
| B-5 Paisa-Wapas | 4 | Thin scope and anecdotal evidence. |
| B-6 Agent ATC | 4 | The Toolchain track text is unknown, and no local user. |

My top 2: **B-1 Kadal-Kavalan**, then **B-3 Ottakku**.

---

## 17. She Builds Tech (scored for a likely 4.0; women-only, pre-incubation lens)

| Candidate | Score | Reason |
|---|---|---|
| S-1 Ottakku for NRI families | 7 | A sourced ageing crisis, and the paying user (the child abroad) is plausible, but the ₹299–499 price is untested. |
| S-2 Kavach for families | 6 | Strong evidence, but banks' own fraud features compete for the same user. |
| S-3 Vaayana-Meter (Malayalam reading fluency) | 3 | The notes say evidence was not gathered, and child ASR is unproven. |
| S-4 Saathi-Clinic (migrant-worker triage bridge) | 4 | A very plausible pain, but the notes say "evidence not gathered". |
| S-5 Theeram Watch SaaS | 5 | Sourced harm, but long government sales cycles undercut the pre-incubation lens. |

My top 2: **S-1 Ottakku**, then **S-2 Kavach**.

---

## 18. DeveloperWeek 2027 (Devpost, sponsor challenges)

| Candidate | Score | Reason |
|---|---|---|
| DW-1 Agent ATC | 8 | The strongest global developer signal: 10+ HN threads, a "Show HN: Clash" competitor, and Anthropic's own lock-file pattern. The users are the judges' own peers. |
| DW-2 Agent Flight Recorder (Databricks) | 7 | The Replit/SaaStr incident (Register, Fortune) and HN "traceability not capability" comments are sourced. LangSmith-type tools already serve part of the need. |
| DW-3 Backstage Agent Ownership | 3 | The notes found no Backstage-specific complaint, and it depends on an unknown brief. |
| DW-4 MCP Token Tax Gateway | 6 | Well-measured (38.9K tokens; a 38.8K-token Playwright snapshot), but the notes say lazy loading is now a client feature. |
| DW-5 Sandboxed agent runners + kill switch | 7 | The Replit incident is exactly this user's nightmare. It overlaps with built-in permission systems. |
| DW-6 OTP-Access | 4 | Well-sourced, but its users are Indian, which doesn't match a US devtools panel. |

My top 2: **DW-1 Agent ATC**, then **DW-2 Flight Recorder** (DW-5 as an ATC module).

---

## 19. Hack-Nation Global AI Hackathon 8 (24h, must use sponsor challenge)

| Candidate | Score | Reason |
|---|---|---|
| HN-1 Agent ATC Lite | 7 | Same strong HN evidence, but it's ineligible if no devtools challenge appears. |
| HN-2 Kavach voice guardian | 7 | Strong evidence and needs a global reframing; an ElevenLabs voice is a natural fit. |
| HN-3 Vellam Watch flood triage | 6 | A real dataset, but it depends on a climate or World Bank challenge. |
| HN-4 Bait-Listing Detector | 5 | Asianet covers the r/bangalorerentals posts, but the notes call the fresh evidence unverified, and scraping ToS hurts adoption. |
| HN-5 Consent-Mesh due diligence | 2 | The notes say "no direct pain evidence", and the user is speculative. |
| HN-6 OTP-Access auditor | 7 | Litigation plus a 2026 scoping review (CAPTCHA in 14 studies, OTP in 13) gives globally legible, evidenced harm to blind users. |

My top 2: **HN-6 OTP-Access**, then **HN-1 Agent ATC Lite** (HN-2 if an ElevenLabs challenge drops).

---

## 20. HackTitan (online; Databases/DevOps tags; aggregator-only)

| Candidate | Score | Reason |
|---|---|---|
| HT-1 Migration Guard | 8 | It is aimed squarely at a famous, multiply-sourced incident (1,206 SaaStr records deleted), and every developer running agents against Postgres is a concrete user. |
| HT-2 Agent ATC (DevOps cut) | 6 | Good evidence, but there's a self-plagiarism risk with DeveloperWeek. |
| HT-3 JalAudit time-series | 5 | The pain is real but local, which doesn't fit a global DevOps audience. |
| HT-4 Mismatch Pre-flight | 6 | A recurring failure mode in Indian guides, and a database-centric fuzzy-join that beginner judges can follow. |
| HT-5 Flaky-Test Court | 4 | The notes have no fresh source, and Trunk and BuildPulse exist. |

My top 2: **HT-1 Migration Guard**, then **HT-4 Mismatch Pre-flight**. The event itself has legitimacy risk: no Devpost page and an unidentified organiser.

---

## Overall user-evidence ranking (best-grounded PS anywhere)

1. **Aanai-Mesh** (9): numbers plus the users' own statement that today's alerts fail.
2. **Kadal-Kavalan** (9)
3. **Ellai / Ellai-Trust** (8)
4. **Kavach** (8)
5. **Ganna-Queue + FRP clock** (8)
6. **Kere-Sentinel** (8)
7. **Migration Guard** (8)
8. **Agent ATC** (8)

---

## Verify before pitching

**Fishers and the maritime boundary (Ellai, zk-Ellai, Kadal-Kavalan)**
- Reconcile the TN fisher arrest counts: 425 arrests and 58 boats since Jun 2024 vs the CM's 235 boats vs 119 fishermen and 16 boats in 2025. Use one official figure (MEA or Parliament answer).
- Check whether a government transponder or NavIC-messaging device has already been distributed to TN fishers (ISRO/NSIL, TN Fisheries). The same check applies to Kerala fishers for Kadal-Kavalan.
- IMBL coordinates from the 1974/1976 agreements, before using them as a geofence.
- Kerala's "469 dead, 160 missing in 11 years" and "55 dead in 2025–26" figures: get the Fisheries Department primary source, not news reports.

**GNSS spoofing and timing (SpoofSentinel, TimeGuard)**
- That Indian grid PMUs and telecom towers depend on GPS time.
- The "465 incidents" figure is from The420.in, a secondary source. Confirm it with a DGCA or Parliament reply.
- Whether the TEXBAT spoofing dataset is still available, and whether NavIC-capable modules (Quectel L89) are available to buy.

**Drones (acoustic tripwire)**
- Punjab-border drone-drop statistics.

**Medicines (Marunthu-Check / Marunthu-Chain)**
- The June 2025 CDSCO NSQ count: 55 vs 185.
- That the Mar 2025 spurious Telma batch is listed in the CDSCO PDF exactly as the demo will show.

**Land fraud (Patta-Watch / Patta-Chain)**
- The dates of the Thiruvallur, Avadi, Palani and Dindigul land-fraud cases.
- The status of the Madras HC challenge to the registrars' cancellation power.
- TNREGINET EC search terms of use and CAPTCHA.

**Elephants and wild boar (Aanai-Mesh, Boar-Proof Claim)**
- 9,028 intrusions (2021–23) and 185 deaths (2011–24): cross-check with the WII PDF.
- The "₹25K/acre" boar compensation figure, which has no citation.

**Snakebite (Vish-Path)**
- 15,837 bites and 26 deaths in 2025 come from a minister's Assembly statement. Get the TN Health Department source.
- The TNMSC drug-distribution data-access claim.

**Literacy (Vaasippu Meter, Vaayana-Meter)**
- The Ennum Ezhuthum programme and ASER or NIPUN reading-gap figures for Tamil Nadu and Kerala.

**EV batteries (Cell-Sentinel)**
- The 2022 e-scooter fire incidents and the government (DRDO) probe findings on cells and BMS.

**Vehicle security (CAN-Guard)**
- Any India-specific vehicle or telematics CAN attack, or a CERT-In advisory. Without one, frame it on global research only.

**Industry (Motor-Pulse, Modbus-Guard)**
- Coimbatore pump/motor MSME cluster size.
- Any Modbus/ICS incident in Indian MSMEs.

**Poultry (Mutta-Kaval)**
- That Namakkal is the egg belt, and news of heatwave layer-bird mortality there.

**Malicious APKs (APK-Sentry)**
- TN Cyber Crime Wing advisories on WhatsApp-spread APKs (RTO challan, wedding invite, KYC).

**Sewer deaths (Vayu-Probe)**
- Sewer and septic death figures from a Parliament answer or Safai Karmachari Andolan data.

**Sugarcane (Kata-Sentinel, Ganna-Queue, Koyta Khata, Pani-Paavti, Raat-Pahara)**
- The exact FRP 14-day payment rule and the 15% interest basis.
- Re-verify the weighing-scale inquiry panel, flying squads and Washim rigged-scale case. They come from the earlier eval and were not re-verified.
- Cane-cutter phone ownership and literacy, which Koyta Khata's viability depends on.
- The 60–70% irrigation-water figure. It comes from a Netafim vendor blog, so replace it with a CWC or state source.
- The current enforcement status of the 2017 drip mandate.
- Boar damage specifically in sugarcane.

**Mumbai (Quasar and ImpactHack candidates)**
- The BMC bulk-waste-generator threshold (100 kg/day or 20,000 m²) and the SWM Rules 2016 clause.
- Scrap-dealer underweighing.
- Society composter failure and odour complaints.
- Mumbai dangerous-building collapse counts and the BMC list.
- The RBI recovery-agent calling hours (8 am–7 pm), with the circular cited.
- UK→India remittance cost from the World Bank RPW.
- Mumbai construction-dust and AQI guidelines.

**Bengaluru**
- The Hindu's "61 fishkill incidents": is that this year or six years?
- The KSPCB affidavit figures (the scan is poor).
- That civic administration is now under the GBA, and the current grievance portal's name.
- The "70% of pothole reports unresolved" X claim.
- That RWAs pay contractors for micro-fixes (Fix-Escrow).

**Kerala**
- A cited case of an elderly person living alone whose fall went unnoticed (Ottakku).
- Migrant-worker language barriers in Kerala PHCs (Saathi-Clinic).

**Bank-topic evidence that is only secondary**
- Digital arrest: the ~₹3,000 cr figure (via Wikipedia) and the I4C blocking counts. Cite the Supreme Court order and MHA directly.
- Health-claim figures: the 71% Ombudsman win rate is unverified.
- Gig workers: the TGPWU "31%" figure is from screenshots, so say "self-reported".
- Rental bait listings: the evidence is second-hand (Asianet coverage of Reddit). Get the original thread links.

**Developer topics**
- The 38.9K-token MCP audit, and whether lazy tool loading is now default in major clients.
- The SaaStr "1,206 records" figure.
- Flaky-test prevalence (Google or GitHub engineering blogs).
- That a Backstage-specific complaint about agent ownership exists at all.
