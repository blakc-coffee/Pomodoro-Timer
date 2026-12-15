# Verification of the 40 problem statements

Verifier pass, 15 Dec 2026. Inputs: `ps.json`, `council_decisions.md`, `baseline_single_prompt.md`, the five `council_*.md` scorecards, the five research-notes files and `.claude/skills/hackathon-scout/references/tailscale-mesh.md`. `ps.json` was not modified. The output is `ps_verified.json`: the same schema, plus `agents` and `fresh` on every problem statement.

## Tests applied

1. **Single-prompt test.** The pick is checked against that event's naive top-10 in `baseline_single_prompt.md`, the universal top-20 and the eight baseline-spotting rules in section C. A pick that is a baseline idea "with a new name or one extra feature" fails.
   - PASS: not on any list, and no rule is triggered.
   - BORDERLINE: next to a listed idea or rule, but it already has a real twist, or a twist can be added.
   - FAIL: matches a listed idea or rule.
2. **Cliché test.** The pick is checked against that event's track-cliché list.
3. **Agent-buildability, 1 to 5.**
   - 5: pure software, testable with mock or synthetic data.
   - 4: software plus simple wiring, or one external dependency.
   - 3: hardware tuning or hard-to-get data makes this the slowest module.
   - 2 or lower: blocked on approvals or manual UI work. No pick scored this low.
4. **Evidence.** Is the cited pain still sound, and was any gap closed?

Outcomes: **Kept** (no change, or wording only), **Sharpened** (same topic with a new, specific twist), **Promoted** (council runner-up), **New** (fresh idea, evidenced by web search).

## Results table (all 40)

| # | Event | Original pick | Single-prompt | Cliché | Build (1-5), main blocker | Evidence | Outcome → final |
|---|---|---|---|---|---|---|---|
| 1 | Agri-Tech KJSCE | Kata-Sentinel | PASS. A tamper-checking scale is on no list; the FRP clock is only secondary | Clear. The "FRP tracker" cliché is a side module | 4: load-cell drift, servo self-check calibration | Sound (ChiniMandi, Devdiscourse) | Kept |
| 2 | Agri-Tech KJSCE | Pani-Paavti | **FAIL**. Universal #4 smart irrigation plus one feature; rule 7 starter-kit hardware | Soil-moisture irrigation controller | 4 | Vendor-only water figure | **Promoted → Koyta Khata** |
| 3 | Inceptrix | Kere-Sentinel | PASS. Satellite NDCI with a backtest on dated kills is a testable claim, not a bare label (rule 8) | Clear | 4: Earth Engine access, few kill labels | Sound (News Karnataka, KSPCB affidavit) | Kept |
| 4 | Inceptrix | Deposit Shield (chain-free) | BORDERLINE. Rental-app trope, but the photo-diff refutation is on no list | Near "AI legal document assistant" | 5 | Thin; no count | Kept, with wording updated; now its only outing |
| 5 | DevQuest | JalAudit | BORDERLINE. Water-level IoT is a starter build (rule 7), but the per-load bill audit against the Sanchari Cauvery cap is a real twist | Near the Bengaluru water dashboards | 4: ultrasonic blind zone | Sound (Deccan Herald, BWSSB cap) | Kept; Tailscale line cleared (not part of the product) |
| 6 | DevQuest | Fix-Escrow | PASS. A CV oracle releasing escrow answers rule 5 | Near "charity/crowdfunding dApp" | 4: oracle photo drift | Weak (paying RWAs is anecdotal) | Kept; verify before 10 Jan |
| 7 | Quasar | Segregation Scorecard | **FAIL**. Matches naive Quasar #2 (fill bins, segregation tracking, resident dashboard) | Image segregation classifier, smart bin | 4 | BMC threshold unverified | **Sharpened → Thud-Check** |
| 8 | Quasar | Dhoka-Dhwani | BORDERLINE. Naive Quasar #8 "alert system for buildings"; rule 7 MPU6050 plus threshold | ESP32 + MPU6050 + alert | 3: MEMS noise floor | Collapse counts unsourced | **Sharpened** (frequency drift, C1/TAC dispute evidence; FPJ sourced) |
| 9 | Pragyan | SpoofSentinel | PASS | Clear | 4: receiver delivery, log replay only | Sound (The420, News On AIR) | Kept |
| 10 | Pragyan | Drone Tripwire | BORDERLINE. Acoustic drone detection is a stock defence answer | Near "surveillance drone / border intrusion" | 3: hall noise, TDOA sync | Gap | **Sharpened** (hover/drop-site pinning; BSF 272 drones sourced) |
| 11 | BeachHack | Kadal-Kavalan | PASS. Narrower than naive #2: a harbour-bar go/no-go plus auto-capsize | Near "sea-safety alerts" | 4: LoRa range, tub test | Sound (government figure via Daily Pioneer) | Kept |
| 12 | BeachHack | Ottakku | **FAIL**. Elder-care companion (She Builds naive #8); generic "agent that automates X" | Agents cliché | 3: Malayalam voice lead time | Sound | **New → Joli-Kenni** |
| 13 | KAIROS | Marunthu-Check | PASS | Clear | 5: PDF format variance only | Sound (IBTimes) | Kept |
| 14 | KAIROS | Vellam Watch | **FAIL**. Naive KAIROS #5 and rule 2 (Chennai floods) | "Chennai flood map" | 4 | Sound but cliché | **New → Kazhivu-Trace** |
| 15 | Hackverse | Patta-Watch | PASS | Clear once the optional chain anchor is dropped | 4: Tamil OCR | Sound (DT Next) | Kept; optional chain anchor removed (rule 5) |
| 16 | Hackverse | Deposit Shield (on-chain) | **FAIL**. Rule 5: the chain only adds immutability ("use a timestamp server") | Web3 trope | 5 | No Chennai evidence | **New → Vinaa-Lock** |
| 17 | DeveloperWeek | Agent Flight Recorder | BORDERLINE. Agent observability is saturated | Near "Databricks analytics dashboard" | 5 | Sound (The Register, Fortune) | **Sharpened** (leads with context-gap attribution) |
| 18 | DeveloperWeek | Agent ATC | PASS | Clear | 4: semantic-conflict prediction scoped to speculative merge | Sound | Kept |
| 19 | Hacksprint | Aanai-Mesh | **FAIL** (strict). Naive Hacksprint #2 plus targeted calls; rule 2 elephants in Coimbatore | Elephant intrusion alert | 3: no elephant seismic data, proxy only | Strong (DT Next/PTI) | **Sharpened** (geophone-first, council variant at 8) |
| 20 | Hacksprint | Vish-Path | PASS | Clear | 4: no live stock feed, simulated pings | Sound (DT Next) | Kept |
| 21 | MICROHACK | CAN-Guard | BORDERLINE. HCRL timing IDS is the cliché (rule 3), but the adopted voltage fingerprint is the real core | CAN IDS on HCRL | 3: ADC edge capture, transceiver quirks | India gap | Kept (HCRL demoted to a baseline in `agents`) |
| 22 | MICROHACK | Cell-Sentinel | **FAIL**. Naive MICROHACK #1 and #3; rule 4 restated PS; rule 3 NASA dataset | BMS with SoC estimation | 4 | Fires unsourced | **Sharpened → Swap-Ledger BMS** (Inc42, YourStory, DRDO sourced) |
| 23 | HackIndia | Mutta-Kaval | **FAIL**. Naive HackIndia #3; rule 2 poultry in Namakkal | Local poultry monitoring | 4 | Was unsourced; now DT Next (90 lakh birds) | **Sharpened** (day-ahead model-predictive heat plan) |
| 24 | HackIndia | OTP-Access (Android) | PASS | Clear | 4: Android automation | Sound (JMIR review) | Kept |
| 25 | Hack-Nation | OTP-Access (web) | PASS | Clear | 5 | Sound | Kept |
| 26 | Hack-Nation | Bait-Listing Detector | PASS. A photo-reuse clustering mechanism, not a generic fake-news detector | Near "misinformation detector" | 4: scraping terms of service | Second-hand | Kept |
| 27 | HackTitan | Migration Guard | PASS | Clear | 5 | Sound | Kept |
| 28 | HackTitan | Flaky-Test Court | BORDERLINE. Near naive #2 CI dashboard and the LLM log summarizer | CI dashboard | 5 | Unsourced | **Sharpened** (delta-debugging proof of the polluter test) |
| 29 | HACK 2027 | APK-Sentry | **FAIL**. Naive HACK #8 APK analyzer; rule 3 CIC-AndMal/Drebin core | Malware/APK analyzer | 4: safe malware handling | Was unsourced; now DT Next, PIB | **Sharpened** (C2 extraction plus takedown pack) |
| 30 | HACK 2027 | Kavach | **FAIL**. Naive HACK #5 scam detector; the 2026 default answer | Scam call/SMS detector | 4 | Sound | **Sharpened → Kavach Golden-Hour** (post-fraud freeze kit; Rajya Sabha figure) |
| 31 | HackNexus | Modbus-Guard | PASS | Near "network IDS", but ICS-specific | 4: Pi tap wiring | ICS incident gap | Kept |
| 32 | HackNexus | Vayu-Probe | BORDERLINE. Manhole gas detectors are common (gas-leak cliché) | Gas-leak detection | 3: gas-sensor burn-in, venue safety | Sewer-death figures unsourced | Sharpened (depth profile plus contractor-signed permit) |
| 33 | Hackcelerate | Mismatch Pre-flight | PASS | Clear | 5 | Thin | Kept |
| 34 | Hackcelerate | Paisa-Wapas + AutoPay | PASS. The RBI TAT compensation rule is little known | Near "UPI fraud/expense tracker" | 5 | Forum-level | Kept |
| 35 | ImpactHack | Dust-Proof Lite | PASS | Near AQI prediction, but attribution differs | 5 | Mumbai AQI unsourced | Kept |
| 36 | ImpactHack | Mumbai Waterlog Nowcaster | **FAIL**. Naive ImpactHack #4; rule 2 Mumbai floods | Flood maps | 4 | Thin ground truth | **New → NSQ-Radar** (reuses the Marunthu data) |
| 37 | She Builds | Vaayana-Meter | PASS | Clear | 4: child-speech ASR | ASER/NIPUN gap remains | Kept |
| 38 | She Builds | Saathi-Clinic | BORDERLINE. Near universal #2 regional-language health chatbot | Near the chatbot cliché | 4: four-language speech | Was a gap; now JSWEP 2024 (64.8%) | **Sharpened** (follow-up check-ins for treatment adherence) |
| 39 | DeFy | zk-Ellai | PASS | Clear (the zk proof answers rule 5) | 4: Noir build time | Counts conflict | Kept |
| 40 | DeFy | Gig-Proof Credit | **FAIL**. Naive DeFy #5 on-chain credit score; zkTLS gig-income proof is a stock protocol demo | Credit scoring for the unbanked | 3: zkTLS maturity | Self-reported | **New → Thanga-Seettu Proof** |

**Tally of the original 40:** 19 PASS, 9 BORDERLINE, 12 FAIL.

**Final outcome:**
- Kept: 22.
  - 19 are unchanged in substance.
  - 3 have small wording edits: Deposit Shield, JalAudit and Patta-Watch.
- Sharpened: 12.
- Promoted: 1.
- New: 5.

Every pick gained the `agents` and `fresh` fields.

## Every change and why

### Promoted runner-up
- **Agri-Tech: Pani-Paavti → Koyta Khata.**
  - Why Pani-Paavti failed: it is smart irrigation plus a receipt (universal #4, rule 7), and the originality judge scored it 5.
  - Why Koyta Khata: it is the council's freshest idea (originality 9, mean 6.2). It serves a different user (cutters, not growers) and has sourced evidence (12-12.5 lakh cutters).
  - Main risk: building Marathi voice with no Marathi speaker. Agents can build the ledger and OCR against recorded samples.

### Sharpened (same topic, specific twist)

Each entry says why a single prompt would not produce the new version.

- **Quasar: Segregation Scorecard → Thud-Check.** A prompt gives camera classifiers. Sensing closed bags by their impact sound and weight-over-volume density, with no camera, removes the "can't see inside the bag" failure and the privacy objection.
- **Quasar: Dhoka-Dhwani.** The new core is drift in the building's natural frequency, plus a tenant-owned signed record for BMC Technical Advisory Committee disputes. Tenants and landlords file conflicting C1 audits ([FPJ](https://www.freepressjournal.in/mumbai/mumbaitenants-fighting-highly-dangerous-category-status), [FPJ Santacruz](https://www.freepressjournal.in/mumbai/mumbai-tenants-of-santacruz-bldg-challenge-bmcs-dangerous-tag)). A prompt stops at "vibration alarm".
- **Pragyan: Drone Tripwire.** The tripwire now pins the hover point where payloads drop. BSF seized 272 drones and 367+ kg of heroin from January to November 2025 ([News On AIR](https://www.newsonair.gov.in/bsf-seizes-272-drones-over-367-kg-heroin-along-punjab-border-in-2025)).
- **DeveloperWeek: Flight Recorder.** It leads with context-gap attribution: which file the agent never read. Generic agent tracing is saturated.
- **Hacksprint: Aanai-Mesh.** Geophone footfall is now the primary sensor and the camera only confirms; household-targeted calls are kept. This is the council's PROPOSED Geophone variant (originality 8).
- **MICROHACK: Cell-Sentinel → Swap-Ledger BMS.** A signed abuse log (shock, heat, deep discharge) is read by a swap-station intake test before recharging. Evidence:
  - Battery Smart has 1,500+ stations and recurring station fires ([Inc42](https://inc42.com/features/inside-battery-smarts-playbook-for-building-battery-swapping-network-across-50-cities/), [YourStory](https://yourstory.com/hindi/battery-smart-swapping-station-fire-delhi-electric-vehicles-safety-quality)).
  - DRDO tied the 2022 fires to cell and pack defects ([Business Standard](https://business-standard.com/article/current-affairs/battery-defects-insufficient-testing-caused-ev-fires-drdo-report-122052200709_1.html)).
- **HackIndia: Mutta-Kaval.** The pick moves from threshold alarms to a fitted shed thermal model plus a day-ahead optimiser for fogging, feed withdrawal and genset use. The evidence gap is closed: about 90 lakh birds died and egg output fell more than 20% ([DT Next](https://www.dtnext.in/news/tamilnadu/heavy-summer-showers-revive-egg-production-affected-due-to-intense-heat-787050)).
- **HackTitan: Flaky-Test Court.** Delta-debugging re-runs prove the polluter-victim test pair before quarantine, instead of statistics alone.
- **HACK 2027: APK-Sentry.** The bot extracts hard-coded exfiltration endpoints (C2 URLs, Telegram bots) and drafts a takedown report; Drebin/CIC are only a baseline. Evidence:
  - A Thanjavur farmer lost Rs 12.5 lakh ([DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/thanjavur-farmer-loses-rs-125-lakh-to-rto-challan-scam)).
  - Chennai traffic police logo APKs ([DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/now-scammers-send-apk-files-on-whatsapp-with-gctp-logo-835977)).
  - PIB warning ([Business Standard](https://www.business-standard.com/india-news/fake-traffic-challan-scam-pib-warning-whatsapp-sms-links-126071000400_1.html)).
- **HACK 2027: Kavach → Kavach Golden-Hour.** Detection is the cliché. The recovery step is a kit that assembles UTRs for 1930 and NCRP within the freeze window. Evidence:
  - Rs 8,189 crore saved from 2021 to 2025 ([Asianet/Rajya Sabha](https://newsable.asianetnews.com/amp/gallery/india/cyber-crime-controls-prevent-rs-8189-crore-loss-since-2021-govt-in-rajya-sabha-rncuib2)).
  - Operators cite 70-80% success within two hours ([inkl/TOI](https://www.inkl.com/news/cyber-conned-don-t-miss-golden-hour)).
  - This remains Kavach's only outing.
- **HackNexus: Vayu-Probe.** The pitch now leads with the depth profile and the contractor-signed permit. It stays BORDERLINE because manhole gas alarms are common. Fallback: Motor-Pulse (predictive maintenance, which is itself a cliché).
- **She Builds: Saathi-Clinic.** Translation plus follow-up dose check-ins. The evidence gap is closed: 64.8% of 353 surveyed migrants named language as their top barrier ([JSWEP 2024 via DOAJ](https://doaj.org/article/5ecdc8d035f14dcdbbff888418c480bc), [Policy Circle](https://www.policycircle.org/opinion/kerala-story-migrant-workers-struggle-for-equitable-healthcare-access/)).

### New ideas (web-evidenced)

- **BeachHack: Ottakku → Joli-Kenni (overseas job-trap checker, Trust Layer).**
  - Evidence:
    - 8 Malayalis were among 283 rescued from Myanmar in March 2025 ([Asianet](https://newsable.asianetnews.com/kerala-news/8-keralites-among-283-rescued-from-human-trafficking-racket-in-myanmar-victims-share-ordeal-of-job-scams-anr-ssye72)).
    - A Sept 2026 case ([Onmanorama](https://www.onmanorama.com/news/kerala/2026/09/02/kerala-youngster-trapped-by-cybercrime-gang-in-thailand-ends-up-in-myanmar-police-custody.html)).
    - NORKA's visa-on-arrival warning and the eMigrate licence check ([South First](https://thesouthfirst.com/keralam/lured-and-trapped-keralites-warned-against-trafficking-syndicates-in-southeast-asia/)).
  - Why it is not single-prompt: prompts give generic fake-job or phishing detectors, not an eMigrate licence check against the visa-type and route pattern.
- **KAIROS: Vellam Watch → Kazhivu-Trace (locate sewage ingress in piped water).**
  - Evidence:
    - Pallavaram, Dec 2024: deaths and hospitalisations after ignored complaints ([The News Minute](https://www.thenewsminute.com/tamil-nadu/suspected-water-contamination-causes-3-deaths-in-chennais-pallavaram), [Citizen Matters](https://citizenmatters.in/?p=79751)).
    - The NGT took up the case suo motu.
  - Why it is not single-prompt: a prompt gives a water-quality monitor. Inverting which homes turned bad over a WNTR/EPANET-simulated network to name the leaking segment is the twist.
  - It keeps the hardware role and the AWS IoT depth.
- **Hackverse: Deposit Shield (on-chain) → Vinaa-Lock (time-locked question papers, Web3).**
  - Evidence:
    - NEET-UG 2024 and the UP constable exam with 48 lakh candidates ([Tribune/PTI](https://www.tribuneindia.com/news/india/tough-year-for-aspirants-amid-series-of-paper-leaks-cancelled-exams), [Scroll](https://scroll.in/latest/1064246/scroll_in)).
    - The NEET-UG 2026 cancellation ([The Wire](https://m.thewire.in/article/education/government-does-not-care-about-our-future-students-speak-out-as-nta-cancels-neet-2026)).
  - Why the chain is needed: tlock encryption to a public drand round means no person holds the key before release time. That is a job only a public beacon plus commitments can do, unlike "immutability".
  - Risk: insider leaks by paper setters remain, so pitch it as removing transit leaks only.
- **ImpactHack: Waterlog Nowcaster → NSQ-Radar (predict which drug makers fail CDSCO tests).**
  - This is the second outing of the Marunthu CDSCO data. It is allowed because ImpactHack has no tracks, is in another city (Mumbai, not Chennai), does not overlap KAIROS's dates and is a different product (a sampling-prioritisation model, not a counter check).
  - Evidence as for Marunthu (IBTimes: 205 NSQ samples in Nov 2025).
- **DeFy: Gig-Proof Credit → Thanga-Seettu Proof (proof of liabilities for jewellers' gold savings schemes).**
  - Evidence:
    - Trichy's Pranav Jewellers shut after collecting about Rs 100 crore ([DT Next](https://www.dtnext.in/news/tamilnadu/jewellery-chain-shuts-after-collecting-rs-100-cr-742598)).
    - Complaints at Chromepet, Chennai ([DT Next](https://www.dtnext.in/amp/story/news/chennai/after-tiruchy-jewellery-shuts-in-chromepet-plaints-pour-in-742803)).
    - ED raids ([Taxscan](https://www.taxscan.in/ed-raids-jewellers-in-alleged-rs-100-crore-ponzi-scheme-scam/345780)).
  - Why it is not single-prompt: prompts give tokenized gold. Exchange-style Merkle-sum proof of liabilities for small jewellers is a new pairing.

### Small edits to kept picks
- **Patta-Watch:** the optional on-chain hash was removed, so the pick does not trip rule 5.
- **JalAudit:** the Tailscale field was cleared, because a remote sensor is a bonus, not part of the product.
- **Deposit Shield (Inceptrix):** the `why` and `risks` fields were updated. It is now the topic's only outing.

## Cross-event rules check

- **Topics at most 3 events, and reused only at no-track events.**
  - OTP-Access: HackIndia (home) plus Hack-Nation (no published challenges). 2 events.
  - Marunthu data: KAIROS (home) plus ImpactHack (no tracks). 2 events.
  - Every other topic appears once.
  - Vellam, Ottakku, Pani-Paavti and Gig-Proof are retired.
  - Deposit Shield now appears only at Inceptrix.
- **Same campus.** Hackverse (Patta-Watch, Vinaa-Lock) and Hackcelerate (Mismatch, Paisa-Wapas) share no topic.
- **Same window.**
  - KAIROS/DevQuest/Quasar: Kazhivu-Trace and JalAudit are both water, but they are different topics (pipe-network contamination localisation versus tanker delivery audit) with different sensors. JalAudit was deliberately not given water-quality sensing.
  - Agri-Tech/Hackcelerate: no overlap.
  - Hacksprint/HackNexus/BeachHack: no overlap.
  - HACK 2027/Inceptrix: no overlap.
  - Online cluster: unchanged from the council.
- **Chennai, one slot per topic.**
  - KAIROS: Marunthu, Kazhivu-Trace.
  - Hackverse: Patta-Watch, Vinaa-Lock.
  - Hackcelerate: Mismatch, Paisa-Wapas.
  - DeFy: zk-Ellai, Thanga-Seettu.
  - HACK 2027: APK-Sentry, Kavach Golden-Hour.
  - MICROHACK: CAN-Guard, Swap-Ledger.
  - All twelve are distinct.
- **Note.** Paisa-Wapas (Hackcelerate) and Kavach Golden-Hour (HACK 2027) can share SMS-parsing code. They are different topics (bank compensation versus fraud freeze) at different campuses and windows.

## Final topic map

| Event | Pick 1 | Pick 2 |
|---|---|---|
| Agri-Tech KJSCE | Kata-Sentinel (kept) | **Koyta Khata** (promoted) |
| Inceptrix 3.0 | Kere-Sentinel (kept) | Deposit Shield, chain-free (kept) |
| DevQuest 2027 | JalAudit (kept) | Fix-Escrow (kept) |
| Quasar 5.0 | **CompostIQ with Thud-Check intake** (re-scoped 15 Dec) | **Kampan-Power** (replaced 15 Dec; see browser_verification.md) |
| Ingenium Pragyan'27 | **Thedal** (replaced 15 Dec) | **Margin-Lens** (replaced 15 Dec) |
| BeachHack S8 | Kadal-Kavalan (kept) | **Joli-Kenni** (new) |
| KAIROS 2027 | Marunthu-Check (kept) | **Kazhivu-Trace** (new) |
| Hackverse'27 | Patta-Watch (kept) | **Vinaa-Lock** (new) |
| DeveloperWeek | **Flight Recorder, context-gap** (sharpened) | Agent ATC (kept) |
| Hacksprint 3.0 | **Aanai-Mesh, geophone** (sharpened) | Vish-Path (kept) |
| MICROHACK'27 | CAN-Guard (kept) | **Swap-Ledger BMS** (sharpened) |
| HackIndia Overdrive | **Mutta-Kaval, day-ahead plan** (sharpened) | OTP-Access Android (kept) |
| Hack-Nation | OTP-Access web (kept) | Bait-Listing Detector (kept) |
| HackTitan | Migration Guard (kept) | **Flaky-Test Court, proof by reproduction** (sharpened) |
| HACK 2027 | **APK-Sentry, C2 takedown** (sharpened) | **Kavach Golden-Hour** (sharpened) |
| HackNexus'27 | Modbus-Guard (kept) | **Vayu-Probe, depth permit** (sharpened) |
| Hackcelerate '27 | Mismatch Pre-flight (kept) | Paisa-Wapas + AutoPay (kept) |
| ImpactHack 2027 | Dust-Proof Lite (kept) | **NSQ-Radar** (new) |
| She Builds Tech | Vaayana-Meter (kept) | **Saathi-Clinic, follow-through** (sharpened) |
| DeFy'27 | zk-Ellai (kept) | **Thanga-Seettu Proof** (new) |

## Tailscale

The mesh is part of the product only for Agent Flight Recorder, Agent ATC and Migration Guard, so only those three have a `tailscale` value. Everywhere else the mesh is a team build tool, described in `agents`, and is not pitched.

## Open evidence gaps (still to collect)

- BMC bulk-generator threshold (Thud-Check).
- Sewer-death figures (Vayu-Probe).
- An Indian ICS incident (Modbus-Guard).
- ASER/NIPUN Malayalam reading figures (Vaayana-Meter).
- A flakiness-rate source (Flaky-Test Court).
- RWA micro-fix payments (Fix-Escrow).
- Mumbai AQI episodes (Dust-Proof).
- Read the Quasar Vibration PS and the Pragyan partner PS text.
- Check eMigrate list access (Joli-Kenni).
