# Inceptrix 3.0 playbook (JAIN University, Bengaluru)

Written 15 Dec 2026. Sources: `ps_verified.json`, `council_decisions.md`, `verification.md`, `blr_kerala_events.md`. Every event fact comes from search summaries of inceptrix.in, Devpost and Unstop, not from reading the pages. Anything marked **(unverified)** must be checked on the official page before you rely on it.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([unstop.com](https://unstop.com/hackathons/inceptrix-30-faculty-of-engineering-and-technology-jain-deemed-to-be-university-1794479), [inceptrix-hackathon.devpost.com](https://inceptrix-hackathon.devpost.com/), [inceptrix.in](https://inceptrix.in/)). Where this block and the sections below disagree, this block wins.

- **Deadline conflict:** Devpost closes **24 Dec 2026, 5:00 PM IST**; Unstop closes 24 Dec, 11:59 PM. Submit by 5 PM.
- Round 1 is free and covers problem, solution, tech stack, feasibility, implementation approach, **team roles and prototype material**. Evaluation 1–10 Jan; finalists 10–11 Jan; **top 120 teams** pay ₹1,000 between 11 and 20 Jan; on-ground final 19–20 Feb.
- Teams of **4–5 with at least one woman** (confirmed on Unstop, Devpost and inceptrix.in). College students only. Our trio needs at least one more member, including a woman.
- Prize ₹1,25,000 / ₹75,000 / ₹50,000. Venue: FET campus, JAIN, Kanakapura Road. Hybrid entry: submissions come via Devpost and Unstop.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Organiser | Tech Council, Faculty of Engineering and Technology, JAIN (Deemed-to-be University) |
| Theme | "Intelligence Unbound – Beyond Every Boundary". Open innovation, **no tracks** (one aggregator mentions a "green computing track", unverified) |
| Round 1 | Online idea and prototype presentation, **free**. Due **24 Dec 2026, 5:00 PM IST** on Devpost (Unstop says 11:59 PM; use the earlier time). |
| Round 1 review | Double-blind jury review, **1–9 Jan 2027** |
| Final | On campus in Bengaluru, **24 hours, 19–20 Feb 2027**. Every finalist must attend in person |
| Fee | Round 1 free; **₹1,000 per team** if shortlisted |
| Team size | **4–5 members, at least one woman (mandatory)** |
| Prize | ₹2,50,000: **₹1,25,000 / ₹75,000 / ₹50,000** (Unstop, inceptrix.in). |
| Field size | 2.0 had 500–600+ registered teams and 100 shortlisted |
| Payout | Indian organiser, INR bank transfer. No W-8BEN or forex issue |

### Go / no-go

- **Team rule is the blocker.** The trio must add 1–2 members, at least one a woman, **before 24 Dec**. Good roles for them: field data and lake-group outreach (Kere-Sentinel), or photo capture and legal research (Deposit Shield), plus pitch lead. If no woman joins by 22 Dec, do not submit.
- **Clash:** the final (19–20 Feb) overlaps HACK 2027 at SIMATS Chennai (18–19 Feb). The council's rule: go to HACK 2027 unless the team is 4–5 with a woman. Round 1 is free, so submit anyway and decide when the shortlist comes out (around 9 Jan).
- **Verdict: GO for Round 1** if the fourth member is confirmed. Decide on the final after 9 Jan.

---

## 2. What wins here

**How judging works**
- The criteria are listed with no weights: originality, innovation, problem relevance (problem identification), technical feasibility, implementation approach, solution effectiveness, real-world impact, plus clarity of presentation and technical justification.
- Round 1 is double-blind. **Put no names, college names or logos in the deck.** Reviewers see only the idea.
- The final is a 24h build, then judging rounds at the table and a pitch (format unverified; plan for 5–7 minutes plus Q&A).

**What the format rewards**
- **Round 1 deck:** one sharp, evidenced Bengaluru problem, a credible 24h build plan, and the reviewers' own words ("problem identification", "implementation approach", "real-world impact"). Indian shortlist reviewers cut decks that read like a textbook or that need hardware or government access the team can't get.
- **Final:** a live, working demo of two polished features beats five half-working ones. Have a recorded backup video. The theme invites AI that leaves the screen, and physical-world AI won most 2025–26 grand prizes.
- **Pitch and Q&A:** college panels mix technical and non-technical judges. Lead with the person who is hurt and the number, then the demo, then the tech.

**What to avoid here**
- Generic "lake water-quality IoT dashboard", rental listing apps, "AI legal assistant" chatbots. These are on the baseline list.
- Claiming a measurement you don't have (no dissolved-oxygen probe means no DO claim).
- Any identifying detail in the Round 1 file.
- Pitching the Tailscale mesh. Neither idea needs it; it is a build tool only.

---

## 3. Problem statement 1: Kere-Sentinel (lake fish-kill early warning)

### a) Pitch
Bengaluru lakes keep suffering sewage-driven fish kills, and complaints are filed only after the fish are dead. Kere-Sentinel combines Sentinel-2 satellite chlorophyll with night-time weather to warn lake groups 24–48 hours before an oxygen crash, backtested on real dated kills.

### b) Round 1 deck (8 slides, anonymous)
1. **Problem:** photo-free text: "Doddagubbi, Nov 2025: hundreds of fish, then birds, died." Gangashetty lake fish kill two years after a ₹4 crore revival (News Karnataka). KSPCB's NGT affidavit (OA 207/2024) names sewage as the main cause.
2. **Who is hurt:** volunteer lake groups and residents, and the revival budgets wasted. Today's alert is "dead fish on the shore".
3. **Insight:** fish die at night when an algal bloom, a warm night, cloud and calm air together drain oxygen before dawn. Each ingredient is observable from space and weather data.
4. **Solution:** a risk map plus a 24–48h warning plus a one-click evidence complaint pack.
5. **How it works:** Sentinel-2 NDCI chlorophyll index → hypoxia-risk model (night temperature, cloud cover, wind) → alert → complaint PDF. A small ESP32 float (temperature, pH) is a live field prop, not an oxygen sensor.
6. **Proof plan:** backtest on 3–4 news-dated kills; show the risk score rising before each date. State honestly that labels are few.
7. **24h build plan and team roles** (the agent plan below, in one diagram).
8. **Impact and next step:** lake groups get a warning they can act on (aeration, stop inflow, call KSPCB), and a dated evidence pack for complaints.

### c) Agent build plan

**Modules and contracts** (Agent A writes `CONTRACTS.md` and stub files in hour 0; everyone codes against them)

| Module | Owner | Input → output contract |
|---|---|---|
| M1 Satellite pipeline | Agent B | `get_ndci(lake_id, start, end) -> [{date, ndci_mean, ndci_p90, cloud_frac}]` from Earth Engine (fallback: pre-exported CSV) |
| M2 Weather pipeline | Agent B | `get_night_weather(lat, lon, date) -> {t_min, cloud_pct, wind_ms, rain_mm}` from Open-Meteo archive |
| M3 Risk model | Agent C | `risk(ndci_series, weather_series) -> {date, score 0–1, drivers[]}`. Rule-based score first, logistic fit second |
| M4 Backtest harness | Agent A | `backtest(events.csv) -> table of lead time and score per kill` plus a false-alarm count on quiet weeks |
| M5 Map UI + alert | Agent C | Leaflet map of lake polygons (OpenCity) coloured by score; date slider for replay |
| M6 Complaint pack | Agent C | `make_pack(lake_id, date) -> PDF` with the map, the series chart, timestamps and data sources |
| M7 Float firmware | Human (hardware) + Agent B for code | ESP32 posts `{device, t_water, ph, ts}` JSON over HTTP/MQTT every 10 s |

**Order:** contracts and stubs (A) → M1/M2 with cached fixtures (B) in parallel with M3 on synthetic series (C) → M4 joins them (A) → M5/M6 (C) → M7 hooked into the live panel last.

**Test strategy**
- Agent A commits `fixtures/`: one exported NDCI CSV and one Open-Meteo JSON for Doddagubbi, so B and C never wait on Earth Engine quotas.
- Unit tests per contract; a golden-file test that the Doddagubbi replay turns red at least 24h before the reported date.
- A float simulator (`sim_float.py`) emits fake readings so the UI works before the hardware is wired.

**Integration checkpoints (24h final)**

| Hour | Checkpoint |
|---|---|
| 0–1 | Repo, contracts, fixtures, CI green on stubs (A). Hardware member starts the float |
| 6 | M1+M2 return real data for 3 lakes; M3 scores fixtures |
| 10 | **Checkpoint 1:** backtest table for all dated kills; freeze model features |
| 14 | Map replay works end-to-end on Doddagubbi |
| 18 | **Checkpoint 2 (feature freeze):** PDF pack, live float on the panel. Record the backup video now |
| 18–24 | Polish, rehearse three times, sleep in shifts |

**Allowed pre-work (check the rules):** event code is normally written on-site. Before the final, do only non-code work: confirm kill dates from news, list lake boundaries, apply for Earth Engine access, buy and test parts, export the fixture data, write the contracts as text.

**Humans by hand:** verify 3–4 kill dates and locations from news; build and waterproof the float; calibrate pH with buffer powder; rehearse the pitch; talk to one lake group (a quote on a slide is strong evidence).

### d) Parts and credits (rough)

| Item | Cost |
|---|---|
| ESP32 dev board | ₹450 |
| DS18B20 waterproof temperature probe | ₹150 |
| Analog pH sensor kit plus buffer powders | ₹1,500 |
| PVC float, epoxy, power bank | ₹500 |
| Earth Engine (non-commercial), Open-Meteo, Copernicus | Free (register a Cloud project for Earth Engine early) |
| **Total** | **about ₹2,600** |

### e) Demo (5 minutes)

| Time | Beat |
|---|---|
| 0:00–0:40 | "Nov 2025, Doddagubbi lake: fish, then birds, dead. The complaint came after." |
| 0:40–1:30 | Map of Bengaluru lakes today; float on the table streaming water temperature and pH |
| 1:30–3:00 | **Replay:** drag the slider through Nov 2025. Chlorophyll climbs, a warm calm night arrives, the lake turns red **two days before** the reported kill |
| 3:00–3:45 | One click: evidence complaint PDF with timestamps and sources |
| 3:45–4:30 | Backtest table: lead time on each dated kill, false alarms on quiet weeks |
| 4:30–5:00 | Ask: pilot with one lake group |

- **Memorable moment:** the lake turning red two days before the fish died.
- **Fallback:** the replay runs fully offline from cached fixtures. If the float dies, show the simulator plus a photo of the float. A backup video sits on the laptop and a phone.

### f) Likely judge questions

| Question | Answer |
|---|---|
| You don't measure oxygen. How can you predict an oxygen crash? | We predict risk from its known drivers: bloom size from satellite chlorophyll plus warm, cloudy, calm nights. We never claim a DO reading. A DO probe is the next step. |
| Only 3–4 kills to train on? | That's why the core is a rule-based score with a backtest, not a deep model. We report lead time and false alarms honestly. |
| Sentinel-2 revisits every 5 days and clouds block it. | Chlorophyll changes over days; weather supplies the nightly trigger. Cloudy images are dropped and the last clear value is carried forward with a flag. |
| Small lakes vs 20 m pixels? | We limit it to lakes with enough clean water pixels after a shoreline buffer, and say which lakes qualify. |
| Who acts on the alert? | Lake groups can run aerators, request inflow diversion, alert KSPCB; the PDF makes the complaint dated and sourced. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Earth Engine access delayed | Apply now; fallback is Copernicus Browser export to CSV |
| Few labels, ambiguous "61 fishkills" figure | Don't cite the ambiguous number; cite dated incidents only |
| Venue Wi-Fi fails | Everything cached locally; phone hotspot |
| Float leaks | Spare probe; simulator |

---

## 3. Problem statement 2: Deposit Shield (tamper-evident tenancy evidence)

### a) Pitch
Bengaluru renters lose large deposits to invented damage claims, with no neutral proof of the flat's condition at move-in. Deposit Shield timestamps move-in photos, matches each move-out "damage" to its move-in photo, scans the agreement for unfair clauses and drafts the legal notice.

### b) Round 1 deck (8 slides, anonymous)
1. Problem: deposits of several months' rent withheld; a landlord vanishing without returning a deposit (Deccan Herald); viral tenant disputes (Asianet Newsable). No count is sourced, so don't invent one.
2. Who: migrant renters with no local network.
3. Insight: the dispute is about **when** damage happened. Timestamped, matched evidence settles that.
4. Solution: capture → timestamp → diff → clause scan → notice.
5. How it works: perceptual-hash damage diff with viewpoint alignment; RFC 3161 / OpenTimestamps stamps; LLM clause scanner for Karnataka rent agreements; E-Jagriti consumer complaint pack. **No blockchain needed.**
6. Proof plan: 10 rooms shot at move-in and "move-out" with planted stains; measure match accuracy.
7. 24h build plan and roles.
8. Impact: a renter walks into a dispute with dated proof and a ready notice.

### c) Agent build plan

| Module | Owner | Contract |
|---|---|---|
| M1 Evidence schema + pack builder | Agent A | `EvidenceItem {id, room, photo_sha256, phash, ts_token, gps?, captured_at}`; `build_pack(case_id) -> PDF+ZIP` |
| M2 Capture web app (mobile) | Agent C | Guided room checklist; uploads photo, returns `EvidenceItem` |
| M3 Timestamping | Agent C | `stamp(sha256) -> token`; `verify(sha256, token) -> bool` (OpenTimestamps; FreeTSA RFC 3161 as second source) |
| M4 Damage diff | Agent B | `match(moveout_photo, movein_set) -> {best_match_id, homography_ok, diff_regions[], verdict: pre_existing / new / unknown}` using ORB/SIFT alignment then pixel and pHash diff |
| M5 Clause scanner | Agent C | `scan(agreement_pdf) -> [{clause, risk, reason, section_ref}]` |
| M6 Notice generator | Agent A | `notice(case) -> DOCX/PDF` from a template plus M4/M5 results |

**Order:** schema (A) → M4 on a photo fixture set (B, longest module) in parallel with M2/M3/M5 (C) → M6 and pack (A) → end-to-end case.

**Tests:** a fixture set of 10 room pairs with labelled planted damage; target ≥8/10 correct verdicts. Timestamp verify round-trip test. Clause scanner tested on 3 sample agreements with known bad clauses (e.g. "full deposit forfeited for any damage", painting charges).

**Checkpoints:** hour 6 diff works on fixtures; hour 10 capture-to-stamp end-to-end; hour 14 notice generated; hour 18 freeze and record backup video.

**Humans by hand:** shoot move-in and move-out sets of a real room (plant a removable stain); collect 3 sample Karnataka rent agreements; check the notice wording with a law student if possible.

### d) Costs
No hardware. LLM API about ₹500–1,000 for the event. OpenTimestamps and FreeTSA are free. **Total under ₹1,000.**

### e) Demo (5 minutes)
| Time | Beat |
|---|---|
| 0:00–0:40 | "Your landlord says you stained the wall. Prove you didn't." |
| 0:40–1:40 | Show the move-in capture flow and the timestamp receipt from the day we "moved in" |
| 1:40–3:00 | **Upload the landlord's "damage" photo:** it aligns to the move-in photo of the same wall, the stain is already there, verdict "pre-existing", with the timestamp proof |
| 3:00–3:45 | Clause scan flags two unfair clauses |
| 3:45–4:30 | Legal notice and E-Jagriti pack generated |
| 4:30–5:00 | Close |

- **Memorable moment:** the side-by-side where the "new" stain lights up on the dated move-in photo.
- **Fallback:** pre-computed results for the same photos; backup video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Can't the tenant fake the timestamp? | The timestamp proves the photo existed at that time, signed by a third party. A photo can't be back-dated after the fact. |
| Why not blockchain? | A timestamp authority gives the same proof without wallets or fees. OpenTimestamps anchors to Bitcoin anyway. |
| Will courts accept it? | It's evidence, not a verdict. It supports a notice and a consumer complaint, and most disputes settle at the notice stage. |
| Different camera angle at move-out? | We align by feature matching and refuse to give a verdict when alignment fails, rather than guess. |

### g) Risks
| Risk | Mitigation |
|---|---|
| Reads as a rental-app trope | Open with the photo-diff verdict, not features |
| No sourced loss count | Use named incidents only |
| Legal advice liability | Label as a draft notice; cite the source law sections only after checking them |

---

## 4. Checklists

**Pre-event (now to 24 Dec)**
- [ ] Fourth (and fifth) member confirmed, at least one woman; all registered on the platform.
- [ ] Read the Round 1 format on Unstop/Devpost/inceptrix.in; submit both ideas only if multiple entries are allowed, otherwise Kere-Sentinel.
- [ ] Strip names and logos from the deck (double-blind).
- [ ] Earth Engine non-commercial registration; Open-Meteo test call; OpenCity lake boundary file downloaded.
- [ ] GitHub repo owned by Agent A's machine; B and C push branches; CI on.
- [ ] Tailscale: three machines on one tailnet, MagicDNS on, `tailscale ssh` tested so A can pull B/C's branches and run their tests. **Fallback:** GitHub as the sync bus and a phone hotspot; Tailscale relays over TCP 443 if Wi-Fi blocks UDP (`tailscale netcheck` on arrival).
- [ ] Parts bought by 31 Jan; float tested in a bucket.

**After shortlist (by 10 Jan)** pay ₹1,000; decide Inceptrix vs HACK 2027.

**Day of the final**
- [ ] College IDs, laptops, chargers, extension board, phone hotspot, float plus spares, buffer powder, towel.
- [ ] Fixtures and the backup video on two devices.
- [ ] Agents' API keys in `.env` on each machine (never in the repo).
- [ ] Hour-18 freeze respected; three rehearsals.

---

## 5. Which to lead with

**Lead with Kere-Sentinel.** It has the top council mean at this event (7.0), local evidence, a physical-world AI angle that fits "beyond every boundary", and a demo moment (red map two days early) judges remember. Deposit Shield (5.6) is the safer build but reads closer to a known app genre; submit it as a second entry only if the rules allow two.
