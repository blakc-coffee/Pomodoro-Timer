# Selection council: final decisions (2 problem statements per event)

Chair's ruling, 14 Dec 2026. This ruling uses only the five research notes (`tn_events_a.md`, `tn_events_b.md`, `mumbai_events.md`, `blr_kerala_events.md`, `online_events.md`) and the five judges' scorecards (`council_event_judge.md`, `council_sponsor.md`, `council_feasibility.md`, `council_originality.md`, `council_user_evidence.md`). No new research was done. The machine-readable version is `ps.json`, which has the same 20 events and 40 problem statements.

The team is three people: strong ML/software, plus one hardware builder with ESP32/Raspberry Pi kit. They are based in South India and have an optional three-machine Tailscale mesh. HackZ'26 is excluded.

## How the chair decided

1. **Mean score.** Each candidate's mean is the plain average of the five judges' 1–10 scores. In the column order used in every table, the judges are Event judge, Sponsor, Feasibility, Originality and User evidence.
   - A **PROPOSED** variant was scored only by the judge who proposed it. Its mean uses that judge alone and is labelled "(1 judge)".
   - Where the chair adopted a variant, the pick keeps the parent candidate's five-judge mean as its headline figure and cites the variant score next to it.
   - A spread of 4 or more between the highest and lowest judge is shown in **bold** and discussed under "Dissent".
2. **Two meaningfully different picks per event.** Where the event's tracks allow it, the two picks target a different track or user. At least one pick must fit the event's published tracks or statements closely.
3. **Overuse rules (the originality judge's warnings, enforced).**
   - A topic sits at one "home" event. It may appear at a second (or at most third) event **only if that event publishes no specific tracks or criteria**. The chair counts these as open: Inceptrix 3.0, ImpactHack 2027 and Hack-Nation, whose challenges are still unannounced.
   - A topic never appears twice in the same city or campus.
   - A topic never appears at events with overlapping dates.
   - **Chennai** has six events (KAIROS, Hackverse, Hackcelerate, DeFy, HACK 2027, MICROHACK), so each Chennai topic is used once there.
   - **Overlapping windows:** KAIROS/DevQuest/Quasar; Agri-Tech/Hackcelerate; Hacksprint/HackNexus/BeachHack; HACK 2027/Inceptrix; and the online window of DeveloperWeek, HackTitan and Hack-Nation.
4. **Topic families count as one topic.** Ellai, zk-Ellai and Ellai-Trust are one topic. Ghost-Fix and Fix-Escrow are one topic. Vellam Watch and the Mumbai Waterlog Nowcaster are one topic. Kata-Sentinel and Kabadi-Kata (the tamper-proof scale) are one topic.
   - **Hardware platforms are not topics.** The "Ellai board" (ESP32, GNSS, IMU, LoRa) may power different problems at different events.
5. **Sharper variants are adopted when they win.** That happens when they fix a judge's named weakness without losing the parent's strengths.

A consequence worth knowing: because Chennai's best topics (Marunthu-Check, Ellai, Patta-Watch, Kavach) each get one Chennai slot, **Hackcelerate '27 ends up with the weakest slate**, two picks at 4.8. The chair recommends attending Agri-Tech KJSCE in that window instead (see the cross-event section).

---

## 1. Agri-Tech Hackathon (KJSCE, Mumbai)

**Event facts that matter**
- 24h offline sprint, 28–29 Jan, run by e-CESA, the Electronics department association.
- Five themes: Next-Gen Agri-Tech, Agri-Market Access, Farmer Empowerment, Green Growth, Open Innovation.
- Round 1 abstract plus video is due 27 Dec. Hardware problem statements drop on 13 Jan and software ones on 26 Jan.
- "Only paid teams can claim a problem statement", which conflicts with the listing's "free".
- Past partner: KIAAR, next to Godavari Biorefineries' sugar complex. The previous edition gave a "Best Hardware" award.
- Clashes with Hackcelerate (28–30 Jan).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED A1+A2 Cane Fairness Slip** (pick) | – | – | – | – | 8 | 8.0 (1 judge) | n/a |
| **A1 Kata-Sentinel** (pick) | 8 | 6 | 8 | 8 | 7 | 7.4 | 2 |
| A2 Ganna-Queue + FRP clock | 7 | 6 | 5 | 7 | 8 | 6.6 | 3 |
| A4 Koyta Khata | 5 | 5 | 5 | 9 | 7 | 6.2 | **4** |
| **A6 Pani-Paavti** (pick) | 6 | 9 | 6 | 5 | 5 | 6.2 | **4** |
| A3 Raat-Pahara | 6 | 4 | 6 | 5 | 5 | 5.2 | 2 |
| A5 Ratoon Gap-Map | 4 | 8 | 3 | 6 | 3 | 4.8 | **5** |

**Picks**
1. **Kata-Sentinel: Cane Fairness Slip**
2. **Pani-Paavti: litres-per-tonne water receipt**

**Chair's reasoning**
- **Kata-Sentinel** has the clear top mean (7.4). An electronics-run panel with a hardware award will reward the hidden-remote tamper demo.
- The chair adopts the user-evidence judge's **Cane Fairness Slip** framing (8.0, 1 judge): the signed slip also starts the 14-day FRP payment clock. That folds Ganna-Queue's best evidence (₹4,601 cr in mid-season dues, 15% interest) into the same build.
- **Pani-Paavti** wins the 6.2 tie with Koyta Khata. It targets a different theme (Green Growth vs Farmer Empowerment) and was the sponsor judge's top-scored candidate (9). Its water receipt suits KIAAR/Godavari, which balances Kata-Sentinel's mill-critical stance.

**Why not the runner-up**
- **Ganna-Queue (6.6)** has the higher raw mean, but once the FRP clock moves into Kata's slip it serves the same user against the same counterparty. Picking it would make the two picks duplicates, and both would antagonise a mill-linked host.
- **Koyta Khata (6.2)** is the freshest idea in the whole set (originality 9). It is held as a reserve in case the 26 Jan software problem statements include labour or harvest logistics.

**Dissent**
- Originality scores Pani-Paavti 5 ("most overdone agri hardware"), and the sponsor judge scores it 9 (spread **4**). The receipt must lead and the advisory part must stay thin.
- The sponsor judge warns that Kata-Sentinel accuses mills (sponsor score 6). The chair accepts the risk and asks that it be framed as a cooperative-mill feature.
- A5 Ratoon Gap-Map has the largest spread (**5**: sponsor 8, feasibility 3). It was rejected on evidence and feasibility grounds.

---

## 2. Inceptrix 3.0 (JAIN University, Bengaluru)

**Event facts that matter**
- Open innovation with **no tracks**: "Intelligence Unbound – Beyond Every Boundary".
- Judged on originality, problem relevance, feasibility, implementation and real-world impact, with no weights published.
- Teams must have **4–5 members with at least one woman**.
- Round 1 is free and due **24 Dec**, judged double-blind 1–9 Jan.
- Finalists pay a ₹1,000 fee. The final is 24h on 19–20 Feb. The prize pool is ₹2.5L.
- Clashes with HACK 2027 (18–19 Feb).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **I-1 Kere-Sentinel** (pick) | 8 | 7 | 5 | 7 | 8 | 7.0 | 3 |
| I-2 JalAudit | 7 | 6 | 7 | 6 | 7 | 6.6 | 1 |
| **PROPOSED Kere-Sentinel Sat-first** (pick) | – | – | 6 | – | – | 6.0 (1 judge) | n/a |
| **I-4 Deposit Shield** (pick) | 5 | 4 | 6 | 6 | 7 | 5.6 | 3 |
| I-6 OTP-Access | 5 | 5 | 5 | 7 | 6 | 5.6 | 2 |
| I-5 Kavach | 5 | 5 | 5 | 3 | 7 | 5.0 | **4** |
| I-3 Ghost-Fix Auditor | 5 | 4 | 4 | 4 | 7 | 4.8 | 3 |

**Picks**
1. **Kere-Sentinel: lake fish-kill early warning**
2. **Deposit Shield: tamper-evident tenancy evidence**

**Chair's reasoning**
- **Kere-Sentinel** has the top mean (7.0) and is fresh, local and physical AI. The chair adopts the feasibility judge's **Sat-first** framing: lead with the Sentinel-2 backtest on dated fish kills and keep the float as a prop. That removes the false dissolved-oxygen claim the feasibility judge flagged.
- **Deposit Shield** ties OTP-Access at 5.6. The chair chose it because its evidence is Bengaluru-native (Deccan Herald, Asianet), which the user-evidence judge scored 7. OTP-Access already has two outings, at HackIndia and Hack-Nation.
- Reuse is permitted because Inceptrix has no tracks. Deposit Shield's home is Hackverse; the Inceptrix version must be visibly different, with no chain (RFC 3161/OpenTimestamps).

**Why not the runner-up**
- **JalAudit (6.6)** is barred. Its home is DevQuest, the other Bengaluru event, and the originality judge said "keep Inceptrix for Kere-Sentinel".

**Dissent**
- The feasibility judge scores Kere-Sentinel 5, because the live demo is weak without a real DO probe. The chair accepts a satellite-backtest demo.
- Kavach (spread **4**) is excluded. It is capped at HACK 2027, and HACK 2027 overlaps Inceptrix's dates in any case.

---

## 3. DevQuest 2027 (CMR University × MastryHub, Bengaluru)

**Event facts that matter**
- 30h build on 22–23 Jan.
- Tracks: AI & Open Innovation, Web3 & Blockchain, Hardware Innovation.
- Ideas are due **10 Jan**. Teams are 2–5 per a single source, so the trio fits. Shortlisted teams pay a ₹250 confirmation fee.
- Clashes with KAIROS and Quasar.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| D-2 Kere-Sentinel (Hardware) | 8 | 6 | 5 | 7 | 8 | 6.8 | 3 |
| **D-1 JalAudit (Hardware)** (pick) | 7 | 6 | 7 | 6 | 7 | 6.6 | 1 |
| **D-4 Fix-Escrow (Web3)** (pick) | 7 | 7 | 5 | 8 | 4 | 6.2 | **4** |
| D-3 Deposit Shield (Web3) | 5 | 6 | 6 | 5 | 7 | 5.8 | 2 |
| D-5 Paisa-Wapas | 4 | 4 | 4 | 5 | 5 | 4.4 | 1 |
| D-6 Agent ATC | 3 | 5 | 4 | 5 | 4 | 4.2 | 2 |

**Picks**
1. **JalAudit: tanker litres delivered vs billed**
2. **Fix-Escrow: pay only when the fix is verified**

**Chair's reasoning**
- **JalAudit** (6.6, spread 1, the most consensual hardware entry) is placed at its home, as the originality judge designated. Its Bengaluru evidence matches a Bengaluru panel.
- **Fix-Escrow** (6.2) covers the Web3 track with a chain that does a real job (conditional release with a computer-vision oracle). It is the only Ghost-Fix version that escapes the "civic app" genre.

**Why not the runner-up**
- **Kere-Sentinel (6.8)** has the higher mean, but it goes to Inceptrix so that the two Bengaluru panels see different decks.
- **Deposit Shield (5.8)** already appears at Hackverse and Inceptrix.

**Dissent**
- On Fix-Escrow the originality judge gives 8 and the user-evidence judge 4 (spread **4**). The claim that resident welfare associations pay contractors is anecdotal, so verify it before the 10 Jan idea deadline. The feasibility judge's warning about photo drift also stands.

---

## 4. Quasar 5.0 (VPPCOE & VA, Sion, Mumbai)

**Event facts that matter**
- Five fixed problem statements at ₹30k each: PS01 FinTech collections (full), PS02 waste management for a housing society, PS03 EdTech placement (full), a Vibration PS whose text is unread, and a Design PS.
- **Register by 21 Dec, PPT by 25 Dec.** Each PS is capped at 100 PPTs.
- The deck is slide 0 plus 5 slides, with **AI-written content banned** and references required.
- 36h final, 23–24 Jan. Clashes with KAIROS and DevQuest.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| PROPOSED Society Waste Ledger (Q1+Q2) | – | – | 7 | – | – | 7.0 (1 judge) | n/a |
| **Q1 Segregation Scorecard (PS02)** (pick) | 8 | 7 | 6 | 6 | 5 | 6.4 | 3 |
| **Q5 Dhoka-Dhwani (Vibration)** (pick) | 5 | 5 | 5 | 8 | 4 | 5.4 | **4** |
| Q2 Kabadi-Kata (PS02) | 5 | 5 | 6 | 7 | 3 | 5.2 | **4** |
| Q4 Kampan-Kavach (Vibration) | 6 | 6 | 6 | 4 | 4 | 5.2 | 2 |
| Q3 Pit-Pulse (PS02) | 4 | 5 | 4 | 5 | 3 | 4.2 | 2 |
| Q6 Collections Conduct Guard (PS01) | 2 | 4 | 2 | 7 | 5 | 4.0 | **5** |

**Picks**
1. **Segregation Scorecard**
2. **Dhoka-Dhwani: dangerous-building tilt monitor**

**Chair's reasoning**
- **Segregation Scorecard** (6.4) matches PS02's "install in a housing society" wording literally. PS02 is the least crowded open PS (14–18 entries on 11 Dec), and the idea sits upstream of rival CompostIQ.
- The feasibility judge's PROPOSED Society Waste Ledger (7.0, 1 judge) is **not** adopted, because its Kabadi-Kata tamper-scale module is the same topic as Kata-Sentinel at KJSCE, also in Mumbai.
- **Dhoka-Dhwani** (5.4) targets the second open PS (Vibration) with a memorable Mumbai reading. It scored 8 from the originality judge.

**Why not the runner-up**
- **Kampan-Kavach (5.2)** is generic predictive maintenance, which the originality judge's overuse list confines to official statements that ask for it.
- **Kabadi-Kata (5.2)** duplicates the scale topic in Mumbai.

**Dissent**
- On Dhoka-Dhwani, originality gives 8 against user evidence 4 (spread **4**), and the Vibration PS text is unknown. **Read the PS PDF before committing.** If the Vibration PS turns out to be machinery-focused, Kampan-Kavach becomes the fallback.
- Q6 has a spread of **5**, but PS01 is full, so it is moot.

---

## 5. Ingenium Pragyan'27 (NIT Trichy)

**Event facts that matter**
- Hardware hackathon driven by partner problem statements: Constelli Signals (Defence) and VyomIC (Space Tech/PNT). The official page still names the Navy.
- The statements were due out by 10 Dec but have **not been read**.
- The abstract is due **31 Dec** and must quote the PS. The prototype is shown on 17 Jan. Prizes are worth ₹1.5L.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED P1-Lite (shared beacon board)** (pick) | – | – | 8 | – | – | 8.0 (1 judge) | n/a |
| PROPOSED Jammer-Hunter | – | – | – | 8 | – | 8.0 (1 judge) | n/a |
| PROPOSED Ellai-Trust | – | – | – | – | 8 | 8.0 (1 judge) | n/a |
| **P1 SpoofSentinel** (pick) | 9 | 9 | 7 | 8 | 6 | 7.8 | 3 |
| P2 Ellai IMBL beacon | 6 | 6 | 8 | 4 | 8 | 6.4 | **4** |
| P3 TimeGuard | 6 | 8 | 5 | 7 | 4 | 6.0 | **4** |
| **P4 Acoustic drone tripwire** (pick) | 7 | 7 | 4 | 5 | 4 | 5.4 | 3 |
| P6 Current-signature motor monitor | 2 | 3 | 3 | 3 | 3 | 2.8 | 1 |
| P5 JalAudit | 2 | 2 | 2 | 2 | 3 | 2.2 | 1 |

**Picks**
1. **SpoofSentinel: GNSS spoofing and jamming detector**
2. **Drone Tripwire: acoustic small-drone detection**

**Chair's reasoning**
- **SpoofSentinel** has the top full-panel mean (7.8) and is VyomIC's own pitch in hardware form.
  - The chair adopts the feasibility judge's **P1-Lite** build (8.0, 1 judge): a single u-blox M8T plus IMU on the shared Ellai board, with no NavIC dependency.
  - The originality judge's **Jammer-Hunter** (8.0, 1 judge) is kept as a stretch layer, not as a separate pick, because it is the same technology.
- **Drone Tripwire** (5.4) gives the Defence partner (Constelli) its own entry, so the two picks cover both partner tracks. It borrows GNSS-PPS timing from the SpoofSentinel board to fix its TDOA sync problem.

**Why not the runner-up**
- **Ellai (6.4)** and Ellai-Trust (8.0, 1 judge) belong to the Ellai topic. The originality judge homes that topic at DeFy as zk-Ellai, and the plain beacon is "a classic TN final-year project" (originality 4). It is also off-partner unless the Navy returns.
- **TimeGuard (6.0)** sits on the same VyomIC PNT track as pick 1 and fails the "meaningfully different" test.

**Dissent**
- Feasibility scores Drone Tripwire 4 because of hall noise, indoor flight and node sync. The chair accepts this, with a speaker-played recording as the primary demo.
- Ellai and TimeGuard both have spreads of **4**. User evidence (8) and feasibility (8) liked Ellai, and originality (4) did not.
- **If the released PS turns out to be Navy/maritime**, SpoofSentinel still maps to it (GNSS integrity for vessels), and Drone Tripwire stays as the Defence entry. The Ellai family stays with DeFy. Moving Ellai to Pragyan would need a fresh council ruling, because DeFy's alternatives are all barred in Chennai.

---

## 6. BeachHack Season 8 (CCE Irinjalakuda, Chavakkad beach)

**Event facts that matter**
- 36h build on 5–7 Feb.
- Six tracks: Agents in Production, The Toolchain, The Trust Layer, The Rails (UPI/ONDC/DigiLocker/ABDM/Bhashini), The Edge, Earth Systems (fisheries, floods, erosion, early warning).
- **Exactly 4 members.** Screening is on the deck alone, due **25 Dec**. The final is a 7-minute pitch and demo plus 3 minutes of Q&A.
- Prizes: ₹1L Open plus credits. The only named perk is n8n.
- Clashes with Hacksprint and HackNexus.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **B-1 Kadal-Kavalan** (pick) | 9 | 9 | 7 | 9 | 9 | 8.6 | 2 |
| **PROPOSED Kadal-Kavalan on the Ellai board** (pick) | – | – | 8 | – | – | 8.0 (1 judge) | n/a |
| **B-3 Ottakku** (pick) | 8 | 8 | 6 | 6 | 7 | 7.0 | 2 |
| B-2 Theeram Watch | 7 | 7 | 4 | 7 | 7 | 6.4 | 3 |
| B-4 Kavach | 6 | 6 | 5 | 4 | 7 | 5.6 | 3 |
| B-5 Paisa-Wapas | 4 | 5 | 4 | 6 | 4 | 4.6 | 2 |
| B-6 Agent ATC | 4 | 3 | 4 | 6 | 4 | 4.2 | 3 |

**Picks**
1. **Kadal-Kavalan: harbour-mouth go/no-go and capsize SOS**
2. **Ottakku: permissioned check-in agent for elders living alone**

**Chair's reasoning**
- **Kadal-Kavalan** has the highest mean of any candidate at any event (8.6), and all five judges score it 7 or higher. The chair adopts the feasibility judge's build on the Ellai board (8.0, 1 judge), with a sea-water tub for the tip test and the real sea as a bonus.
- **Ottakku** (7.0) matches the Agents in Production text (permissions, evals, audit trail) and serves a different user on a different track.

**Why not the runner-up**
- **Theeram Watch (6.4)** is the originality judge's second choice, but it shares Earth Systems and the coastal-hazard theme with pick 1. Feasibility also scores it 4 (shoreline extraction at 10 m).

**Dissent**
- The originality judge prefers Theeram over Ottakku ("elder monitoring is a known genre"). The chair overrules on mean and track diversity.
- The team must recruit a fourth member, ideally a Malayalam speaker.

---

## 7. KAIROS 2027 (AWS Student Builder Group, Sathyabama, Chennai)

**Event facts that matter**
- 48h build, 22–24 Jan.
- The official /tracks page shows a **single Open Innovation track**; other sources list five tracks.
- AWS is optional but "adds technical depth".
- Judging is a 200-point, Z-score-normalised scheme with a confidential fairness review and a "defence" Q&A.
- Teams are 3–5. Round 0 is due **28 Dec**.
- Clashes with DevQuest and Quasar.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **K3 Marunthu-Check** (pick) | 9 | 9 | 8 | 8 | 7 | 8.2 | 2 |
| **PROPOSED K3-P Marunthu-Counter (pharmacist)** (pick) | – | – | – | – | 8 | 8.0 (1 judge) | n/a |
| K1 Kavach | 7 | 8 | 6 | 5 | 8 | 6.8 | 3 |
| **K2 Vellam Watch** (pick) | 7 | 7 | 6 | 5 | 7 | 6.4 | 2 |
| K4 Agent ATC | 5 | 6 | 5 | 7 | 5 | 5.6 | 2 |
| K5 Paisa-Wapas | 4 | 5 | 4 | 6 | 5 | 4.8 | 2 |
| K6 Ghost-Fix Auditor | 5 | 5 | 4 | 5 | 5 | 4.8 | 1 |

**Picks**
1. **Marunthu-Check: CDSCO batch alert at the pharmacy counter**
2. **Vellam Watch: Tamil voice flood reports**

**Chair's reasoning**
- **Marunthu-Check** has the top mean (8.2) with a tight spread. It is fresh, and every AWS layer does real work.
  - The chair adopts the user-evidence judge's **pharmacist-counter** user (8.0, 1 judge), which fixes the "patients don't photograph foil strips" adoption gap.
  - KAIROS is this topic's only Chennai slot. The originality judge names KAIROS as its home.
- **Vellam Watch** (6.4) gives the hardware member a role through the IoT Core gauge and widens the AWS depth (Transcribe, Location Service). It is KAIROS's only flood pitch in Chennai.

**Why not the runner-up**
- **Kavach (6.8)** has the higher mean, but the originality judge's overuse rule homes Kavach at HACK 2027 (Cybersecurity track), and a topic gets one Chennai slot.

**Dissent**
- None of the KAIROS spreads reaches 4. The user-evidence judge ranked Kavach first here, and the chair records that dissent.

---

## 8. Hackverse'27 (SRM Ramapuram CSE, Chennai)

**Event facts that matter**
- 24h build on 31 Jan–1 Feb.
- The site advertises 7 tracks, but only **AI & Generative Apps** and **Web3 & Blockchain** are confirmed. A sibling page suggests Health, Cyber & Digital Trust, Sustainability and Smart Cities.
- Teams of 2–4, free entry, ₹1L+ prizes. Registration closes 25 Jan (15 Jan on another listing).
- It is on the same campus as Hackcelerate, two days later.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED H1-N Patta-Watch for absentee families** (pick) | – | – | – | – | 8 | 8.0 (1 judge) | n/a |
| **H1 Patta-Watch** (pick) | 8 | 7 | 6 | 9 | 7 | 7.4 | 3 |
| H4 Marunthu-Check | 5 | 6 | 7 | 6 | 7 | 6.2 | 2 |
| H3 Kavach | 6 | 6 | 6 | 4 | 7 | 5.8 | 3 |
| H5 Vellam Watch | 7 | 5 | 6 | 4 | 6 | 5.6 | 3 |
| **H6 Deposit Shield (Web3)** (pick) | 5 | 6 | 7 | 5 | 4 | 5.4 | 3 |
| H2 Ghost-Fix Auditor | 4 | 4 | 5 | 4 | 5 | 4.4 | 1 |

**Picks**
1. **Patta-Watch: someone is selling your land**
2. **Deposit Shield: on-chain tenancy evidence**

**Chair's reasoning**
- **Patta-Watch** has the top mean (7.4) and an originality score of 9. The chair adopts the user-evidence judge's **absentee-family** framing (8.0, 1 judge), in which the NRI or adult child subscribes on the parent's behalf.
- **Deposit Shield** (5.4) fills the confirmed Web3 track. It is the only candidate left that does not break the one-Chennai-slot rule.

**Why not the runner-up**
- Marunthu-Check (6.2) is at KAIROS, Kavach (5.8) at HACK 2027 and Vellam Watch (5.6) at KAIROS, all of them Chennai events.
- Ghost-Fix (4.4) is homed at DevQuest as Fix-Escrow.

**Dissent**
- The user-evidence judge scores Deposit Shield 4, because no Chennai deposit evidence was gathered. Collect local cases before pitching.

---

## 9. DeveloperWeek Hackathon (Devpost, online 25 Jan–11 Feb)

**Event facts that matter**
- Sponsors: Crusoe, Databricks, Spotify, Red Hat and MESCIUS. Their briefs say "Coming in January".
- Round 1 picks an Overall winner. In Round 2 **each sponsor judges its own challenge** for about $1K.
- Teams may enter several challenges.
- Prizes need a **W-8BEN**.
- The window overlaps HackTitan (2–4 Feb).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED ATC + Sandbox (DW-1 core, DW-5 module)** (pick) | – | – | 8 | – | – | 8.0 (1 judge) | n/a |
| **DW-2 Agent Flight Recorder (Databricks)** (pick) | 8 | 9 | 7 | 5 | 7 | 7.2 | **4** |
| **DW-1 Agent ATC** (pick) | 7 | 7 | 7 | 6 | 8 | 7.0 | 2 |
| DW-5 Sandboxed Podman runners | 8 | 8 | 7 | 5 | 7 | 7.0 | 3 |
| DW-4 MCP Token Tax Gateway | 6 | 6 | 6 | 6 | 6 | 6.0 | 0 |
| DW-3 Backstage Agent Ownership | 5 | 6 | 4 | 8 | 3 | 5.2 | **5** |
| DW-6 OTP-Access | 3 | 4 | 4 | 6 | 4 | 4.2 | 3 |

**Picks**
1. **Agent Flight Recorder on Databricks**
2. **Agent ATC: air-traffic control for parallel coding agents**

**Chair's reasoning**
- **Agent Flight Recorder** has the top mean (7.2). The sponsor judge gave it 9 because Databricks does the core work.
- **Agent ATC** (7.0) is the originality judge's home for this topic. The chair adopts the feasibility judge's **ATC + Sandbox** merge (8.0, 1 judge): Podman per agent for Red Hat, and one agent on Crusoe inference.
- The DW-5 **SQL/DB kill switch is removed from the ATC sandbox** and left to HackTitan's Migration Guard. The two events overlap in time, and the rules forbid the same topic in overlapping windows.

**Why not the runner-up**
- **DW-5 as a standalone pick (7.0)** would put the "agent destroys the database" story at two overlapping online events.
- **Backstage (5.2)** depends entirely on an unknown Spotify brief.

**Dissent**
- On Flight Recorder, the originality judge gives 5 ("observability is saturated") against the sponsor judge's 9 (spread **4**).
- Backstage has a spread of **5**. If the Spotify brief turns out to be Backstage, the chair allows the Backstage plugin to replace Flight Recorder.

---

## 10. Hacksprint 3.0 (KAHE, Coimbatore)

**Event facts that matter**
- 36h final, 5–6 Feb.
- Tracks: AgroTech, EduTech, MedTech, WildVision Tech, Open Innovation.
- The judging criteria include "functionality".
- The idea PPT is due **28 Dec**.
- Clashes with HackNexus and BeachHack.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **H1 Aanai-Mesh** (pick) | 9 | 8 | 7 | 7 | 9 | 8.0 | 2 |
| **PROPOSED Aanai-Mesh-GSM** (pick) | – | – | 8 | – | – | 8.0 (1 judge) | n/a |
| PROPOSED Aanai-Mesh Geophone | – | – | – | 8 | – | 8.0 (1 judge) | n/a |
| **PROPOSED Vish-Path for the Block Medical Officer** (pick) | – | – | – | – | 8 | 8.0 (1 judge) | n/a |
| H2 Boar-Proof Claim | 7 | 6 | 7 | 6 | 7 | 6.6 | 1 |
| **H3 Vish-Path** (pick) | 6 | 6 | 6 | 8 | 7 | 6.6 | 2 |
| H5 Vaasippu Meter | 5 | 5 | 5 | 7 | 3 | 5.0 | **4** |
| H4 Mandi Net-Realisation | 3 | 4 | 4 | 4 | 4 | 3.8 | 1 |
| H6 Ghost-Fix (Coimbatore) | 2 | 3 | 3 | 3 | 3 | 2.8 | 1 |

**Picks**
1. **Aanai-Mesh: household-level elephant alerts**
2. **Vish-Path: antivenom stock compliance and routing**

**Chair's reasoning**
- **Aanai-Mesh** (8.0) is the best-evidenced problem statement in the whole set, and it has a dedicated WildVision track.
  - The chair adopts the feasibility judge's **GSM delivery** (8.0, 1 judge): a 4G modem calls households directly, which avoids Exotel KYC and Twilio's verified-number limits.
  - The originality judge's **geophone** sensing (8.0, 1 judge) is noted as a stretch.
- **Vish-Path** ties Boar-Proof at 6.6 and wins on track and user difference (MedTech vs another wildlife camera). The chair adopts the user-evidence judge's **Block Medical Officer** variant (8.0, 1 judge), which removes the dependence on pharmacist goodwill.

**Why not the runner-up**
- **Boar-Proof Claim (6.6)** is a second camera-plus-animal node in the same wildlife genre as pick 1.

**Dissent**
- Vaasippu Meter has a spread of **4** (originality 7, user evidence 3) and was rejected for missing evidence.
- Hacksprint and HackNexus share dates, so Aanai-Mesh and Vish-Path cannot appear at HackNexus.

---

## 11. MICROHACK'27 (Microchip Centre for Edge & Embedded Intelligence, Chennai)

**Event facts that matter**
- 36h build from 25 Feb.
- Published Automotive Embedded statements: an EV battery management system (BMS) and a secure ECU with an in-vehicle IDS. A motor-acquisition statement is unconfirmed.
- **Treat 23 Jan as the registration deadline.**
- The host college, team size and judging criteria are unverified.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED CAN-Guard Voltage Fingerprint** (pick) | – | – | – | 8 | – | 8.0 (1 judge) | n/a |
| **M1 CAN-Guard** (pick) | 9 | 9 | 8 | 6 | 6 | 7.6 | 3 |
| **M2 Cell-Sentinel** (pick) | 8 | 8 | 5 | 5 | 7 | 6.6 | 3 |
| M4 OTA-Seal | 6 | 7 | 5 | 7 | 4 | 5.8 | 3 |
| M3 Motor-Pulse | 5 | 5 | 6 | 3 | 4 | 4.6 | 3 |
| M5 Vellam Watch gauge | 2 | 3 | 3 | 3 | 5 | 3.2 | 3 |
| M6 JalAudit | 2 | 2 | 3 | 4 | 3 | 2.8 | 2 |

**Picks**
1. **CAN-Guard: in-vehicle IDS with sender fingerprinting**
2. **Cell-Sentinel: BMS with early thermal-runaway warning**

**Chair's reasoning**
- Both picks mirror the two official statements, which is the fidelity this organiser rewards. They target different users: vehicle security for OEMs, and battery safety for riders.
- On **CAN-Guard** (7.6) the chair adopts the originality judge's **voltage-fingerprint** twist (8.0, 1 judge), which separates the team from about 20 identical timing-based IDS entries. The sponsor judge's ATECC608 message-authentication layer adds Microchip silicon.
- **Cell-Sentinel** (6.6) covers the BMS statement.

**Why not the runner-up**
- **OTA-Seal (5.8)** is not a published statement. Organisers that reward fidelity to the PS rank it lower.

**Dissent**
- Feasibility scores Cell-Sentinel 5 because of Li-ion safety at the venue. Stress tests use a simulated pack.
- The user-evidence judge ranked Cell-Sentinel above CAN-Guard.

---

## 12. HackIndia Overdrive (Muthayammal Engineering College, Namakkal)

**Event facts that matter**
- 11–12 Feb; duration unknown.
- Tracks: AI & AI Agents, Blockchain & Web3, DeepTech, Hardware/IoT/Embedded, Open Innovation.
- Free, 1,000 spots, shortlisted entry. Registration closes **10 Feb**.
- No event sponsors were found. The network pattern is Sharp Economy plus AI-tool tracks judged on "effective use of X".
- Expected Spark-style rubric: Tech 30, Demo 25, Fit 25, Innovation 20.
- The venue is about 350 km from Chennai.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED N3+ Mutta-Kaval on sponsor agent platform** (pick) | – | 7 | – | – | – | 7.0 (1 judge) | n/a |
| **N3 Mutta-Kaval** (pick) | 8 | 6 | 7 | 8 | 5 | 6.8 | 3 |
| N1 Kavach | 7 | 7 | 6 | 4 | 8 | 6.4 | **4** |
| **N4 OTP-Access** (pick) | 5 | 6 | 5 | 7 | 6 | 5.8 | 2 |
| N5 Aanai-Mesh | 6 | 5 | 7 | 4 | 7 | 5.8 | 3 |
| N2 Deposit Shield | 4 | 5 | 5 | 5 | 4 | 4.6 | 1 |
| N6 Paisa-Wapas | 4 | 5 | 4 | 5 | 5 | 4.6 | 1 |

**Picks**
1. **Mutta-Kaval: heat-stress agent for layer sheds**
2. **OTP-Access: blind-user banking-app auditor agent**

**Chair's reasoning**
- **Mutta-Kaval** (6.8) is a local problem the Namakkal judges live with. The chair adopts the sponsor judge's **N3+** variant (7.0, 1 judge): run the agent on whatever AI-tool sponsor appears, which scores on that sponsor's "effective use" rubric.
- **OTP-Access** (5.8) is a clean fit for the AI Agents track and serves a different user. This is its first outing; the Hack-Nation version is a separate web-first build.

**Why not the runner-up**
- **Kavach (6.4)** is capped at HACK 2027. HackIndia has specific tracks, so reuse is not allowed here.
- **Aanai-Mesh (5.8)** belongs to Hacksprint, and Namakkal is not elephant country.

**Dissent**
- On Kavach the originality judge gives 4 and the user-evidence judge 8 (spread **4**). The user-evidence judge wanted Kavach here.
- Mutta-Kaval's evidence is still unsourced (user evidence 5).

---

## 13. Hack-Nation Global AI (MIT Sloan AI Club, online, 27–28 Feb)

**Event facts that matter**
- 24h build.
- **Every team must build for one official sponsor challenge, and the challenges are not yet announced.**
- Selective entry: about 2,000 of 5,500 were accepted in 2026.
- Virtual finals on 6 Mar, with a Venture Track for the top ~15 teams.
- Prizes probably need a W-8BEN (unverified).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **HN-6 OTP-Access auditor** (pick) | 7 | 6 | 6 | 7 | 7 | 6.6 | 1 |
| HN-2 Kavach voice guardian | 7 | 7 | 5 | 5 | 7 | 6.2 | 2 |
| **HN-4 Bait-Listing Detector** (pick) | 6 | 8 | 5 | 7 | 5 | 6.2 | 3 |
| HN-1 Agent ATC Lite | 6 | 6 | 6 | 5 | 7 | 6.0 | 2 |
| HN-3 Vellam Watch flood triage | 6 | 7 | 5 | 5 | 6 | 5.8 | 2 |
| HN-5 Consent-Mesh diligence | 3 | 4 | 3 | 6 | 2 | 3.6 | **4** |

**Picks**
1. **OTP-Access: computer-use accessibility auditor**
2. **Bait-Listing Detector**

**Chair's reasoning**
- **OTP-Access** (6.6) has the top mean and the tightest agreement (spread 1), and Hack-Nation is its originality home.
- **Bait-Listing Detector** (6.2) is a sponsor-engine use of Bright Data with a different user.
- Both picks are templates to re-map once the challenge list drops.
- Reusing OTP-Access is allowed because Hack-Nation has no published challenges, but **the code must be new work**.

**Why not the runner-up**
- **Kavach voice guardian (6.2)** ties Bait-Listing but is capped at HACK 2027.
- **Agent ATC Lite (6.0)** is barred because DeveloperWeek runs Agent ATC in the same online window cluster.

**Dissent**
- Consent-Mesh has a spread of **4**; it was rejected for having no evidence.
- **If an ElevenLabs or World Bank challenge appears** and Bright Data does not return, the chair allows a swap of Bait-Listing for the Vellam flood-triage template. That would be Vellam's third and final outing.

---

## 14. HackTitan (online, 2–4 Feb)

**Event facts that matter**
- 48h build. Teams of up to 8.
- Tags: Beginner Friendly, Databases, DevOps.
- **Aggregator-only listing.** The organiser "IWU" is unidentified and no Devpost page was found. The prize is stated as $10K or ₹9–9.3L.
- Runs inside DeveloperWeek's window, so the two projects must be separate pieces of work.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **HT-1 Migration Guard** (pick) | 9 | 9 | 8 | 7 | 8 | 8.2 | 2 |
| HT-3 JalAudit time-series | 6 | 6 | 6 | 6 | 5 | 5.8 | 1 |
| **HT-5 Flaky-Test Court** (pick) | 7 | 6 | 6 | 6 | 4 | 5.8 | 3 |
| HT-4 Mismatch Pre-flight | 5 | 5 | 5 | 6 | 6 | 5.4 | 1 |
| HT-2 Agent ATC (DevOps cut) | 5 | 4 | 4 | 4 | 6 | 4.6 | 2 |

**Picks**
1. **Migration Guard: stop agents wrecking your database**
2. **Flaky-Test Court: CI flakiness root-causer**

**Chair's reasoning**
- **Migration Guard** has the top mean (8.2) and hits both tags with a famous incident. It owns the SQL-guard idea, which keeps DeveloperWeek's ATC different.
- **Flaky-Test Court** (5.8) ties JalAudit's time-series ledger. The chair picked it so that JalAudit stays at one outing and the entry stays on the DevOps tag.

**Why not the runner-up**
- **JalAudit time-series (5.8)** would be a reuse of a bank topic that already has a home. It is a fair fallback if the team wants the hardware member involved.

**Dissent**
- The user-evidence judge scores Flaky-Test Court 4, because no flakiness source was gathered.
- **Do not invest effort until the event's legitimacy is confirmed.**

---

## 15. HACK 2027 (SIMATS Saveetha, Chennai)

**Event facts that matter**
- Official tracks: **App Development** and **Cybersecurity**.
- Official problem statements arrive about **1 Jan**. The online round runs 1–20 Jan and the 24h finale is 18–19 Feb.
- Judging covers innovation, technical implementation, problem relevance, feasibility and presentation; weights are to be confirmed.
- Teams of 2–4 (or 3–4).
- Clashes with Inceptrix.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **S2 APK-Sentry** (pick) | 8 | 7 | 8 | 7 | 6 | 7.2 | 2 |
| **S1 Kavach** (pick) | 7 | 6 | 6 | 5 | 8 | 6.4 | 3 |
| S4 Vellam Watch | 5 | 5 | 5 | 4 | 7 | 5.2 | 3 |
| S6 Vish-Path | 4 | 4 | 5 | 7 | 6 | 5.2 | 3 |
| S3 Ghost-Fix Auditor | 5 | 5 | 4 | 5 | 5 | 4.8 | 1 |
| S5 Paisa-Wapas | 3 | 4 | 4 | 5 | 5 | 4.2 | 2 |

**Picks**
1. **APK-Sentry: WhatsApp APK triage bot**
2. **Kavach: digital-arrest scam guardian**

**Chair's reasoning**
- **APK-Sentry** (7.2) is the top pick and the Cybersecurity entry.
- **Kavach** (6.4) is placed here because the originality judge names HACK 2027 as Kavach's **only** permitted home. It is framed as an Android guardian app under App Development, so the two picks span both official tracks.
- Re-map both picks to the official wording when it is released.

**Why not the runner-up**
- Vellam Watch (5.2) is at KAIROS, a Chennai event.
- Vish-Path (5.2) is at Hacksprint, an event with specific tracks.

**Dissent**
- None of the HACK 2027 spreads reaches 4. The user-evidence judge ranked Kavach above APK-Sentry, because APK-Sentry's evidence from the TN Cyber Crime Wing is unsourced.

---

## 16. HackNexus'27 (KPRIET, Coimbatore)

**Event facts that matter**
- 24h build on 5–6 Feb.
- Themes: AI/ML, Cyber, Industry 4.0/5.0, MedTech, Robotics & Automation, Open.
- Fee of ₹599 per person. Prize of ₹20K+ plus an internship.
- Registration closes 26 Jan.
- **Clashes with Hacksprint, so treat it as a fallback.**

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **K3 Modbus-Guard** (pick) | 8 | 7 | 7 | 7 | 3 | 6.4 | **5** |
| K1 Vish-Path | 6 | 5 | 6 | 7 | 7 | 6.2 | 2 |
| K2 Motor-Pulse | 7 | 8 | 7 | 4 | 4 | 6.0 | **4** |
| **K5 Vayu-Probe** (pick) | 6 | 6 | 4 | 8 | 6 | 6.0 | **4** |
| K6 Aanai-Mesh | 6 | 4 | 6 | 5 | 8 | 5.8 | **4** |
| K4 Kavach | 5 | 4 | 5 | 3 | 7 | 4.8 | **4** |

**Picks**
1. **Modbus-Guard: shop-floor PLC intrusion detection**
2. **Vayu-Probe: sewer pre-entry gas permit**

**Chair's reasoning**
- **Modbus-Guard** (6.4) is the top mean. It sits on the Cyber × Industry 4.0 intersection and has a physical demo.
- **Vayu-Probe** (6.0) ties Motor-Pulse and wins for a different user (sanitation workers rather than factory owners). The originality judge's overuse list also caps predictive maintenance.

**Why not the runner-up**
- **Vish-Path (6.2)** and **Aanai-Mesh (5.8)** are at Hacksprint, which runs on the same dates.
- **Motor-Pulse (6.0)** is overused predictive maintenance.

**Dissent**
- Modbus-Guard has a spread of **5**: user evidence 3, because there is no incident or named user. Find an ICS incident before pitching.
- Feasibility scores Vayu-Probe 4 because of gas-sensor burn-in and venue safety. Motor-Pulse is the safe-build alternative if that risk is unacceptable.

---

## 17. Hackcelerate '27 (SRM Ramapuram, Big Data & Cloud dept, Chennai)

**Event facts that matter**
- 24h build on 29–30 Jan.
- Tracks: Web3, Healthcare, Hardware & IoT, Environment & Sustainability, Fintech, Open Innovation.
- Teams of 2–4.
- The panel probably rewards a visible data pipeline.
- Same campus as Hackverse two days later. Clashes with Agri-Tech KJSCE.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| C3 Marunthu-Check + NSQ dashboard | 8 | 7 | 7 | 6 | 7 | 7.0 | 2 |
| C2 Ellai IMBL beacon | 8 | 6 | 8 | 4 | 8 | 6.8 | **4** |
| C1 JalAudit | 6 | 6 | 7 | 6 | 4 | 5.8 | 3 |
| C5 Vellam Watch | 6 | 6 | 5 | 4 | 6 | 5.4 | 2 |
| **C4 Paisa-Wapas + AutoPay** (pick) | 4 | 5 | 5 | 5 | 5 | 4.8 | 1 |
| **C6 Mismatch Pre-flight** (pick) | 3 | 4 | 4 | 7 | 6 | 4.8 | **4** |

**Picks**
1. **Mismatch Pre-flight: catch EPF/ITR rejections early**
2. **Paisa-Wapas + AutoPay auditor**

**Chair's reasoning**
- Every higher-scoring candidate is barred by the city and reuse rules:
  - Marunthu-Check (7.0) is at KAIROS, in Chennai.
  - Ellai (6.8) is at DeFy as zk-Ellai, in Chennai.
  - JalAudit (5.8) is homed at DevQuest, and Hackcelerate has specific tracks.
  - Vellam Watch (5.4) is at KAIROS.
- **Mismatch Pre-flight** is the originality judge's designated home for that topic, framed as a data pipeline for a Big Data panel.
- **Paisa-Wapas** with the AutoPay auditor serves a different user under Fintech.

**Why not the runner-up**
- There is none that the rules allow.

**Dissent**
- Mismatch Pre-flight has a spread of **4** (event judge 3, originality 7).
- **Chair's recommendation: skip Hackcelerate and attend Agri-Tech KJSCE (mean 7.4 and 6.2) in the same window.** If the team stays in Chennai, Hackcelerate remains eligible with these picks.

---

## 18. ImpactHack 2027 (Bristol × Mumbai hub)

**Event facts that matter**
- 24h build on 13–14 Feb. AI and data science.
- **No tracks published.** Sponsors set challenge tracks on the day, and sponsor judges sit on the panel.
- Eligibility of non-Bristol students at the Mumbai hub is **unconfirmed**.
- No criteria or deadline found.

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **PROPOSED Dust-Proof Lite** (pick) | – | – | 7 | – | – | 7.0 (1 judge) | n/a |
| **I3 Monsoon Waterlog Nowcaster** (pick) | 7 | 7 | 5 | 6 | 6 | 6.2 | 2 |
| **I5 Dust-Proof** (pick) | 8 | 6 | 5 | 8 | 4 | 6.2 | **4** |
| I2 Remit-Real | 6 | 7 | 6 | 5 | 4 | 5.6 | 3 |
| I1 Kavach | 5 | 5 | 5 | 4 | 7 | 5.2 | 3 |
| I6 Mismatch / Paisa-Wapas | 4 | 4 | 4 | 5 | 5 | 4.4 | 1 |
| I4 Ghost-Fix (Mumbai) | 4 | 4 | 3 | 4 | 4 | 3.8 | 1 |

**Picks**
1. **Dust-Proof Lite: construction-dust attribution**
2. **Mumbai Waterlog Nowcaster**

**Chair's reasoning**
- The two picks tie on mean (6.2) and suit a panel that rewards measured evaluation.
  - On **Dust-Proof** the chair adopts the feasibility judge's **Lite** version (7.0, 1 judge): no satellite change detection, honest backtests.
  - **Waterlog Nowcaster** is the data-science version of Vellam, and the originality judge's home for that topic. Reuse is allowed because ImpactHack publishes no tracks.
- Prepare both as cores and bend them to the sponsor's data on the day.

**Why not the runner-up**
- **Remit-Real (5.6)** is kept as the fintech-sponsor fallback.

**Dissent**
- Dust-Proof has a spread of **4** (user evidence 4: Mumbai AQI claims unsourced). The user-evidence judge ranked Kavach first here, and Kavach is capped.

---

## 19. She Builds Tech 3.0 (Kerala Startup Mission)

**Event facts that matter**
- **3.0's 20h hackathon already ran on 16–17 Oct 2026.** Jan–Mar 2027 is the winners' pre-incubation phase.
- **These picks are framed for the next edition** (a likely 4.0 around Oct 2027, which is speculation).
- Tracks: AI in Education, AI in Health & Wellness, AI in Social Impact, Open Innovation.
- Women-only teams of 2–4, so the base trio is ineligible unless all three are women.
- The judging lens is pre-incubation (startup viability).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| S-1 Ottakku for NRI families | 8 | 8 | 6 | 6 | 7 | 7.0 | 2 |
| **S-3 Vaayana-Meter** (pick) | 7 | 7 | 5 | 8 | 3 | 6.0 | **5** |
| **S-4 Saathi-Clinic** (pick) | 6 | 6 | 4 | 8 | 4 | 5.6 | **4** |
| S-2 Kavach for families | 5 | 5 | 5 | 3 | 6 | 4.8 | 3 |
| S-5 Theeram Watch SaaS | 4 | 4 | 3 | 6 | 5 | 4.4 | 3 |

**Picks**
1. **Vaayana-Meter: Malayalam reading fluency check**
2. **Saathi-Clinic: migrant-worker triage bridge**

**Chair's reasoning**
- **Ottakku (7.0)** is committed to BeachHack. Both events have specific tracks, so it cannot repeat.
- The next two candidates are both fresh (originality 8) and sit on different tracks and users:
  - **Vaayana-Meter** (6.0) for AI in Education.
  - **Saathi-Clinic** (5.6) for Health or Social Impact.

**Why not the runner-up**
- **Ottakku** is barred, as above.
- **Kavach (4.8)** is capped.

**Dissent**
- Vaayana-Meter has a spread of **5** and Saathi-Clinic **4**: user evidence scores them 3 and 4 because neither has gathered evidence. Source ASER/NIPUN figures and migrant-health figures before applying.
- **Swap option:** if the team skips BeachHack, Ottakku (NRI-family framing) replaces Saathi-Clinic here.

---

## 20. DeFy'27 (The DAO Community + BIC, VIT Chennai)

**Event facts that matter**
- Web3-only. Tracks: DeFi, Public Goods, Open Innovation. Teams define their own problem.
- Round 1 is judged on innovation, technical depth, feasibility, impact, scalability and effective use of Web3.
- **Round 1 deadline extended to 24 Dec** on Unstop, but other listings still say 14–15 Dec.
- 30 finalists go to a 24h final on 9–10 Jan.
- Past sponsors were ThinkRoot Ventures and Inco (confidential computation).

| Candidate | Event judge | Sponsor | Feasibility | Originality | User evidence | Mean | Spread |
|---|---|---|---|---|---|---|---|
| **D3 zk-Ellai** (pick) | 9 | 9 | 5 | 9 | 5 | 7.4 | **4** |
| **PROPOSED zk-Ellai-Lite (half-plane proof)** (pick) | – | – | 7 | – | – | 7.0 (1 judge) | n/a |
| **D6 Gig-Proof Credit** (pick) | 8 | 8 | 4 | 7 | 6 | 6.6 | **4** |
| D2 Patta-Chain | 7 | 7 | 5 | 5 | 7 | 6.2 | 2 |
| D1 Deposit Shield + Escrow | 6 | 6 | 7 | 6 | 5 | 6.0 | 2 |
| D4 Marunthu-Chain | 5 | 6 | 6 | 5 | 5 | 5.4 | 1 |
| D5 Ghost-Fix attestations | 4 | 4 | 4 | 4 | 4 | 4.0 | 0 |

**Picks**
1. **zk-Ellai: prove the boat stayed in Indian waters**
2. **Gig-Proof Credit: verifiable earnings credentials**

**Chair's reasoning**
- **zk-Ellai** has the top mean (7.4) and is the only Ellai version the originality judge allows. The chair adopts the feasibility judge's **Lite** circuit (7.0, 1 judge): a half-plane test against one IMBL segment, with a simulated feed, so the hardware member stays free for Pragyan.
- **Gig-Proof Credit** (6.6) takes the DeFi track with an investor-readable model.

**Why not the runner-up**
- **Patta-Chain (6.2)** is the Patta topic, used at Hackverse in the same city.
- **Deposit Shield (6.0)** is used at Hackverse, also in Chennai.

**Dissent**
- zk-Ellai has a spread of **4**: feasibility 5 and user evidence 5 ("fishers won't generate zk proofs"). Pitch it as evidence support for legal-aid groups.
- Gig-Proof Credit has a spread of **4** (feasibility 4 on zkTLS). Prepare the TLSNotary proof before the event.

---

# Cross-event section

## Final topic map

| Event | Pick 1 | Pick 2 |
|---|---|---|
| Agri-Tech Hackathon | Kata-Sentinel: Cane Fairness Slip | Pani-Paavti water receipt |
| Inceptrix 3.0 | Kere-Sentinel (Sat-first) | Deposit Shield (chain-free) |
| DevQuest 2027 | JalAudit | Fix-Escrow |
| Quasar 5.0 | Segregation Scorecard (PS02) | Dhoka-Dhwani (Vibration PS) |
| Ingenium Pragyan'27 | SpoofSentinel (P1-Lite) | Drone Tripwire |
| BeachHack Season 8 | Kadal-Kavalan | Ottakku |
| KAIROS 2027 | Marunthu-Check (pharmacist counter) | Vellam Watch |
| Hackverse'27 | Patta-Watch (absentee families) | Deposit Shield (Web3) |
| DeveloperWeek Hackathon | Agent Flight Recorder (Databricks) | Agent ATC + Podman sandbox |
| Hacksprint 3.0 | Aanai-Mesh (GSM) | Vish-Path (BMO dashboard) |
| MICROHACK'27 | CAN-Guard (voltage fingerprint) | Cell-Sentinel |
| HackIndia Overdrive | Mutta-Kaval (sponsor agent) | OTP-Access (Android) |
| Hack-Nation Global AI | OTP-Access (web, computer use) | Bait-Listing Detector |
| HackTitan | Migration Guard | Flaky-Test Court |
| HACK 2027 | APK-Sentry | Kavach |
| HackNexus'27 | Modbus-Guard | Vayu-Probe |
| Hackcelerate '27 | Mismatch Pre-flight | Paisa-Wapas + AutoPay |
| ImpactHack 2027 | Dust-Proof Lite | Mumbai Waterlog Nowcaster |
| She Builds Tech 3.0 (next edition) | Vaayana-Meter | Saathi-Clinic |
| DeFy'27 | zk-Ellai (Lite) | Gig-Proof Credit |

## Reuse plan (topics)

Only three topics appear twice. Each second appearance is at an event with no published tracks, in a different city, with no date overlap, and as a visibly different version. No topic appears three times.

| Topic | Home (specific tracks) | Second outing (no tracks) | Version difference |
|---|---|---|---|
| Vellam (flood) | KAIROS, Chennai (Tamil voice + IoT gauge) | ImpactHack, Mumbai | Tide-coupled data-science nowcaster, no hardware |
| Deposit Shield | Hackverse, Chennai (Web3 anchor) | Inceptrix, Bengaluru | Chain-free RFC 3161 evidence + clause scanner |
| OTP-Access | HackIndia, Namakkal (Android agent) | Hack-Nation, online | New web-first computer-use build for a sponsor challenge |

**Overuse caps enforced:**
- **Kavach** appears once, at HACK 2027, its candidate count cut from 10 to 1.
- **Ghost-Fix** appears once, as Fix-Escrow at DevQuest, cut from 8 to 1.
- **JalAudit** appears once, at DevQuest, cut from 6 to 1.
- **Agent ATC** appears once, at DeveloperWeek.
- **Paisa-Wapas** and **Mismatch** appear once each, at Hackcelerate.
- **Marunthu-Check** appears once, at KAIROS.
- **Ellai** appears once, as zk-Ellai at DeFy.
- **Predictive maintenance** is not used at all.
- **Aanai-Mesh** and **Vish-Path** each appear once, at Hacksprint.

## Reuse plan (hardware platforms; allowed, because the topics differ)

- **Ellai board** (ESP32/Pi + u-blox M8T + IMU + LoRa, IP67 box). Build two units by 10 Jan.
  - Pragyan, 17 Jan: SpoofSentinel. Its GNSS-PPS clock also syncs the Drone Tripwire nodes.
  - BeachHack, 5–7 Feb: Kadal-Kavalan.
  - DeFy borrows only the signed-fix firmware idea, as a simulated feed.
- **HX711 scale:** KJSCE Kata-Sentinel. Quasar's Segregation Scorecard reuses the load-cell wiring but **not** the tamper-check logic, so the scale topic is not repeated in Mumbai.
- **Clip-on ESP32 sensor node:** Mutta-Kaval (SHT31 + relay), Modbus-Guard's slave, Dhoka-Dhwani (IMU + crack slider), and Vayu-Probe (gas sensors).
- **CAN bench:** MICROHACK only.
- **Software cores:**
  - The Marunthu CDSCO parser is used only at KAIROS. Its pre-parsed table could support a later non-Chennai health event.
  - The Patta EC diff engine is used at Hackverse.
  - The perceptual-hash evidence code is shared by Deposit Shield, Fix-Escrow and Bait-Listing (different topics).

## Tailscale: where it genuinely helps

- **DeveloperWeek, Agent ATC:** essential. It is the three-city agent fleet, with ACL-scoped leases and a Funnel radar.
- **DeveloperWeek, Flight Recorder:** the three tailnet agents stream traces.
- **HackTitan, Migration Guard:** agents reach the database only through the proxy's MagicDNS name.
- **DevQuest, JalAudit:** optional, a remote real-apartment sensor as a bonus.
- **Everywhere else:** keep on-stage hardware demos local, on a phone hotspot, with a recorded backup video.

## Calendar clashes (one event per window)

| Window | Events | Chair's preference (by pick means) |
|---|---|---|
| 22–24 Jan | KAIROS / DevQuest / Quasar | **KAIROS** (8.2 + 6.4); Quasar if the PPT is already in |
| 28–30 Jan | Agri-Tech KJSCE / Hackcelerate | **Agri-Tech** (7.4 + 6.2); Hackcelerate is the weakest slate |
| 5–7 Feb | Hacksprint / HackNexus / BeachHack | **BeachHack** (8.6 + 7.0) if a fourth member is found; otherwise **Hacksprint** (8.0 + 6.6) |
| 18–20 Feb | HACK 2027 / Inceptrix | **HACK 2027** (trio fits) unless the team has 4–5 members including a woman |
| 25 Jan–11 Feb online | DeveloperWeek with HackTitan inside it | Both possible: the topics are deliberately separate; HackTitan only if legitimacy is confirmed |

## Urgent actions and deadlines (from 14 Dec 2026)

| Date | Action |
|---|---|
| **Today** | **DeFy:** confirm the Round 1 deadline (24 Dec on Unstop vs 14–15 Dec elsewhere); if it is today, submit zk-Ellai now. **Quasar:** check the PS02/Vibration caps on Unstop. **Pragyan:** download the partner PS (Constelli/VyomIC). Order the u-blox M8T, LoRa SX1276, MCP2515 (with spares), INA226, HX711 and an A7670/SIM7600 modem. Apply for Bhashini/Sarvam keys. |
| 21 Dec | Quasar registration closes |
| 24 Dec | Inceptrix Round 1 (5 PM; 4–5 members including a woman); DeFy Round 1 (if extended) |
| 25 Dec | Quasar PPT (hand-written, 5 slides, references, no AI content); BeachHack deck (exactly 4 members) |
| 27 Dec | Agri-Tech KJSCE abstract + video |
| 28 Dec | KAIROS Round 0; Hacksprint idea PPT |
| 31 Dec | Pragyan abstract (must quote the released partner PS) |
| ~1 Jan | HACK 2027 official PS released: re-map APK-Sentry and Kavach |
| 9–10 Jan | DeFy final |
| 10 Jan | DevQuest idea deadline; two Ellai boards built |
| 13 Jan | KJSCE hardware PS drop: re-map Kata-Sentinel and Pani-Paavti |
| 17 Jan | Pragyan prototype |
| 23 Jan | MICROHACK registration (treat as binding) |
| 25 Jan | DeveloperWeek launch (read the sponsor briefs; W-8BEN); Hackverse registration (15 Jan on one listing) |
| 26 Jan | HackNexus registration; KJSCE software PS drop |
| Late Jan | Confirm ImpactHack Mumbai-hub eligibility and tracks; confirm HackTitan's organiser and Devpost page |
| 10 Feb | HackIndia registration closes |
| Before 27 Feb | Hack-Nation application (selective) and challenge list |

**Evidence to collect before each deck** (from the user-evidence judge's verify list):
- One official figure for fisher arrests.
- Whether a government transponder scheme already exists (affects Kadal-Kavalan and zk-Ellai).
- TN Cyber Crime Wing APK advisories (APK-Sentry).
- Namakkal heat-mortality news (Mutta-Kaval).
- Sewer-death figures (Vayu-Probe).
- The BMC bulk-generator threshold (Segregation Scorecard).
- Mumbai building-collapse counts (Dhoka-Dhwani).
- E-scooter fire probe sources (Cell-Sentinel).
- Any ICS incident in an Indian MSME (Modbus-Guard).
- ASER/NIPUN Malayalam reading figures (Vaayana-Meter).
- Migrant-health access figures (Saathi-Clinic).
- A flakiness-rate source (Flaky-Test Court).
