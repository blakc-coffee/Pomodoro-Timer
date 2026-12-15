# DevQuest 2027 playbook (CMR University x MastryHub, Bengaluru)

Written 15 Dec 2026. Sources: `ps_verified.json`, `council_decisions.md`, `verification.md`, `blr_kerala_events.md`. No official CMR University page was readable; most facts come from one aggregator (GeeksArray) and listings on Reskilll and MastryHub. Facts marked **(unverified)** must be checked on MastryHub after registering.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([mastryhub.com](https://mastryhub.com/event/devquest-cmru)). Where this block and the sections below disagree, this block wins.

- Official page found: **mastryhub.com/event/devquest-cmru.** Registration and Round 1 run 7 Dec to **10 Jan 2027, 11:59 PM IST**. Fee payment 13–17 Jan (₹250 per shortlisted participant); attendance confirmation 17–20 Jan; check-in 22 Jan, 9:00 AM IST.
- Teams **2–5**, in person at CMR University, Bengaluru, 30 hours. Three tracks confirmed. Hardware teams bring their own components. Prize ₹1,00,000 / ₹60,000 / ₹40,000. An ETH Scholar session is offered on campus.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Format | Online idea round, then a **30-hour on-campus build at CMR University, Bengaluru, 22–23 Jan 2027**. Internshala calls it "hybrid" (unclear) |
| Tracks | AI & Open Innovation; Web3 & Blockchain; Hardware Innovation. No set problem statements found (they may appear on MastryHub after registration) |
| Idea deadline | **10 Jan 2027, 11:59 PM IST** (MastryHub, confirmed). |
| Team size | **2–5** (MastryHub, confirmed). |
| Fee | Round 1 free; **₹250 per shortlisted participant**, paid 13–17 Jan (MastryHub). |
| Prize | ₹2,00,000 listed; one listing splits it ₹1,00,000 / ₹60,000 / ₹40,000 |
| Judging | No rubric published. Assume the usual: innovation, feasibility, impact, presentation, track fit |
| Payout | Indian organiser, INR. No forex issue |

### Go / no-go
- **Clash:** 22–24 Jan also has KAIROS (Chennai) and Quasar 5.0 (Mumbai). The council prefers KAIROS on pick strength. The idea round is free, so **submit by 10 Jan and decide when the shortlists land**.
- DeveloperWeek opens online on 25 Jan, two days after DevQuest ends. Agents can prepare DeveloperWeek accounts in parallel, but no DeveloperWeek code before 25 Jan.
- **Verdict: GO for the idea round.** Attend the final if shortlisted and KAIROS is not the better shortlist.

---

## 2. What wins here

- **Judging (assumed):** a track-fit check, then innovation, feasibility, impact and presentation. Track judges will ask "why this track?". For Web3 the question is always "why does this need a chain?".
- **Idea round:** a short PPT or form. Mirror the track name in the title, give one Bengaluru number, one diagram and a 30h plan. Rejected ideas are usually vague, textbook-like or infeasible.
- **Final:** a live demo at the table. Hardware that visibly measures something real is memorable. Two polished features beat five broken ones; record a backup video by hour 22.
- **Avoid:** tank-level monitors and tanker booking apps (baseline ideas), civic-complaint apps, charity dApps where the chain only stores data, and pitching Tailscale (it is not part of either product).

---

## 3. Problem statement 1: JalAudit (tanker litres delivered vs billed), Hardware Innovation

### a) Pitch
Bengaluru apartments pay private tankers per load but cannot check how many litres actually arrived. JalAudit is a sump sensor that measures each delivery and audits the bill against the ₹1,290 per 12 KL Sanchari Cauvery cap.

### b) Idea-round deck (6 slides)
1. **Problem:** tanker prices up to ₹2,850 a load (Deccan Herald) against the ₹1,290 per 12 KL BWSSB Sanchari Cauvery cap; nobody can verify the litres.
2. **Who:** RWAs and households buying tanker water.
3. **Solution:** ultrasonic level sensor plus inlet flow sensor → litres per delivery → bill audit → vendor leaderboard across a society.
4. **How it works:** ESP32 + JSN-SR04T (mounted high, above the blind zone) + YF-S201 → MQTT → dashboard; tariff rules engine.
5. **30h plan:** the agent plan below, as a diagram.
6. **Impact:** "Delivered 10.2 KL, billed 12 KL, short 15%, overcharged ₹X" on every load; evidence for RWA vendor talks.

### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Delivery-event spec + MQTT contract | Agent A | Topic `jalaudit/<sump_id>/reading` with `{ts, level_cm, flow_lpm, flow_total_l}`; topic `.../delivery` with `{start, end, litres_level, litres_flow, litres_final, confidence}` |
| M2 Firmware | Agent B (human flashes and mounts) | Reads ultrasonic at 2 Hz with median filter and flow pulses by interrupt; publishes M1 readings |
| M3 Sump simulator | Agent B | `sim_sump.py` publishes realistic readings (fill curve, noise, blind-zone dropouts) so the back end works with no hardware |
| M4 Delivery detector + fusion | Agent B | Detects rising-level events; litres from level × sump area, cross-checked with flow total; flags disagreement > 10% |
| M5 Bill audit + tariff rules | Agent C | `audit(delivery, bill{vendor, litres_billed, amount}) -> {short_pct, overcharge_inr, cap_breach}` using the Sanchari Cauvery cap |
| M6 Dashboard + leaderboard | Agent C | Live level chart, delivery cards, vendor short-delivery ranking across sumps |

**Order:** A writes M1 and fixtures (hour 0–1) → B builds M3 first, then M2/M4 → C builds M5/M6 against the simulator → swap the simulator for the real sensor at hour 12.

**Tests:** unit tests for the delivery detector on recorded and simulated traces (fill, partial fill, sensor dropout); audit rules tested against hand-worked bills; a calibration test: pour a measured 10 L three times, error must be under 5% after calibration.

**Checkpoints (30h)**

| Hour | Checkpoint |
|---|---|
| 0–2 | Repo, contracts, simulator publishing; hardware member wires the sensors on a bucket rig |
| 8 | Dashboard shows simulated deliveries; firmware publishes real readings |
| 12 | **Checkpoint 1:** real bucket fill detected as a delivery |
| 18 | Calibration done (bucket area measured, flow pulses per litre fitted) |
| 22 | **Checkpoint 2 (freeze):** audit plus leaderboard on real and seeded data; record backup video |
| 22–30 | Polish, rehearse, sleep in shifts |

**Allowed pre-work (check rules):** buy parts, test that each sensor reads, measure the bucket, collect the tariff and news sources, write contracts as text. Write event code on-site.

**Humans by hand:** build the bucket "sump" rig (sensor mounted ≥25 cm above max level), calibrate, log real readings, rehearse pouring water, ask one RWA for a real tanker bill (anonymised) for the slide.

### d) Parts (rough)
| Item | Cost |
|---|---|
| ESP32 | ₹450 |
| JSN-SR04T waterproof ultrasonic | ₹700 |
| YF-S201 flow sensor + hose fittings | ₹350 |
| 20 L bucket, measuring jug, mounting bracket | ₹400 |
| Spare sensor, jumper wires, power bank | ₹900 |
| **Total** | **about ₹2,800** |
MQTT broker runs locally (Mosquitto) on Agent A's laptop. No cloud credits needed.

### e) Demo (5 minutes)
| Time | Beat |
|---|---|
| 0:00–0:40 | "₹2,850 a load. Do you know how many litres you got?" |
| 0:40–1:20 | The rig: bucket sump, sensor, dashboard |
| 1:20–2:30 | **Pour 10 L "tanker load".** The live chart rises; the delivery card says delivered 9.2 L vs billed 10 L, short 8% |
| 2:30–3:30 | Bill audit against the cap: overcharge in ₹; vendor flagged |
| 3:30–4:30 | Society leaderboard across 12 seeded sumps: one vendor short on 70% of loads |
| 4:30–5:00 | Ask: pilot in one apartment |

- **Memorable moment:** pouring water live and seeing the short-delivery number appear.
- **Fallback:** a recorded trace replays through the same pipeline; backup video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Ultrasonic is inaccurate. | It's mounted above the 20–25 cm blind zone, median-filtered, and cross-checked with a flow meter; we show calibration error. |
| Water is also being drawn while filling. | Delivery detection uses the inlet flow total; level is the cross-check. |
| Won't vendors tamper with it? | It's in the RWA's sump, not the vendor's truck; tamper alerts on power or sensor loss. |
| Isn't this a tank monitor? | Tank monitors show level. We audit each load in litres against the bill and the government cap. |

### g) Risks
| Risk | Mitigation |
|---|---|
| Blind zone and drift | Mount high; calibrate on site; spare sensor |
| Familiar water-IoT genre | Lead with the audit number, not the dashboard |
| Bucket scale vs real sump | Show the sump-area parameter scaling to a real 10 KL sump |

---

## 3. Problem statement 2: Fix-Escrow (pay only when the fix is verified), Web3 & Blockchain

### a) Pitch
Civic complaints get marked "resolved" without the fix, and residents who pay contractors for small repairs have no proof of work. Fix-Escrow pools residents' money in a smart contract that pays the contractor only when a computer-vision oracle verifies the before/after photos.

### b) Idea-round deck (6 slides)
1. Problem: BBMP potholes closed as resolved but left unfixed (Deccan Herald). RWAs paying contractors for micro-fixes is **anecdotal: confirm with 2 RWAs before 10 Jan**.
2. Why a chain: money is locked by rules nobody can override; release needs both a verifier pass and resident attestations.
3. Flow: pledge → work → after-photo → CV oracle → multi-resident attestation → payout (or refund on deadline).
4. Architecture: testnet escrow (Polygon Amoy or Base Sepolia), stablecoin abstraction (mock ERC-20), oracle service, vendor reputation.
5. 30h plan.
6. Impact: contractors get paid faster when the work is real; fake "after" photos are rejected.

### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Interfaces + oracle spec | Agent A | Solidity interface `IFixEscrow { createJob(id, vendor, deadline, minAttest); pledge(id, amt); submitProof(id, hash); oracleVerdict(id, pass, sig); attest(id); release(id); refund(id) }`; oracle JSON `{job_id, after_sha256, pass, score, reasons[]}` |
| M2 Escrow contract | Agent B | Foundry project; mock USDC; events for each state change |
| M3 Contract tests | Agent B | Foundry tests: release only with pass and ≥ minAttest; refund after deadline; non-oracle cannot post a verdict |
| M4 Photo verifier | Agent C | `verify(before, after, meta) -> {pass, score, reasons}`: same-bearing check (feature alignment + GPS/compass within tolerance), change detected in the repair region, freshness (EXIF time after job start) |
| M5 Reuse/fake detector | Agent C | pHash lookup against all prior photos and the before set; rejects reused or web images |
| M6 Web app | Agent A | Wallet connect (testnet), job page, upload, live state |
| M7 Reputation | Agent A | Score from released vs refunded jobs, read from contract events |

**Order:** A writes interfaces and the oracle JSON (hour 0–1) → B: contract plus tests on a local Anvil chain; C: verifier on the photo fixtures (pre-collected) → A wires the oracle signer and UI → deploy to testnet at hour 16.

**Tests:** Foundry unit and fuzz tests; verifier accuracy on 20–30 photo pairs (target ≥ 85% correct, 100% of reused photos rejected); an end-to-end script that runs a full job on Anvil.

**Checkpoints:** hour 8 contract tests green and verifier on fixtures; hour 14 oracle posts verdicts on Anvil; hour 18 testnet deploy; hour 22 freeze and backup video.

**Humans by hand:** shoot 20–30 geotagged before/after pairs of small fixes (or staged ones: clear debris, patch with chalk); talk to 2 RWAs; fund testnet wallets from faucets.

### d) Costs
Testnet gas is free from faucets. Optional Alchemy/Infura free tier. **Total about ₹0–500.**

### e) Demo (5 minutes)
| Time | Beat |
|---|---|
| 0:00–0:40 | "Marked resolved. Still a pothole." |
| 0:40–1:30 | Three residents pledge test-USDC to fix a broken footpath slab |
| 1:30–2:30 | **Contractor uploads a reused fake photo:** rejected, funds stay locked, reason shown |
| 2:30–3:30 | Real after-photo: verifier passes, two residents attest, contract releases on-chain (explorer link) |
| 3:30–4:30 | Vendor reputation updates; refund path if the deadline passes |
| 4:30–5:00 | Close |

- **Memorable moment:** the fake photo bouncing while the money stays locked.
- **Fallback:** the same flow on a local Anvil chain if testnet RPC is slow; backup video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Who trusts the oracle? | The oracle can only say pass; release also needs resident attestations. The oracle key is one of several gates. |
| Why not UPI escrow? | That works too; the contract shows rules nobody can override. We describe it as a stablecoin or UPI-escrow abstraction and stay on testnet. |
| Crypto is legally grey in India. | Testnet only; the design maps onto a regulated escrow. |
| Different camera angle? | Same-bearing check plus feature alignment; low-confidence photos go to residents, not auto-pay. |

### g) Risks
| Risk | Mitigation |
|---|---|
| Weak RWA-payment evidence | Two RWA quotes before 10 Jan, or reframe as RWA-commissioned repairs |
| Photo viewpoint drift | Capture app shows a ghost overlay of the before photo |
| Heavy for 30h | Contract plus tests are small; build the verifier first |

---

## 4. Checklists

**Pre-event (by 10 Jan)**
- [ ] Register on MastryHub; read the rules for multiple idea submissions (one per track if allowed: JalAudit in Hardware, Fix-Escrow in Web3).
- [ ] Idea decks submitted by 9 Jan.
- [ ] Parts bought; each sensor tested on the bench.
- [ ] Two RWA conversations (Fix-Escrow evidence); one real anonymised tanker bill (JalAudit).
- [ ] Photo pairs shot for Fix-Escrow.
- [ ] Faucet-funded wallets; Foundry installed on Agent B's machine.
- [ ] Tailscale: three machines on one tailnet, MagicDNS, `tailscale ssh`; A pulls and tests branches. **Fallback:** GitHub sync plus phone hotspot.

**Day of (22 Jan)**
- [ ] IDs, ₹250 paid, laptops, chargers, extension board, hotspot.
- [ ] Rig kit in a box: bucket, jug, sensors, spares, tape, towel.
- [ ] Mosquitto running on Agent A's laptop; simulator ready.
- [ ] Freeze at hour 22, rehearse three times.

---

## 5. Which to lead with

**Lead with JalAudit.** It has the council's most consistent score (6.6, judges spread only 1), the lowest build risk, uses the hardware builder, and its live pour demo is hard to forget. Fix-Escrow (6.2) is the fresher idea but its user evidence is weak; submit it in the Web3 track as a second entry if allowed.
