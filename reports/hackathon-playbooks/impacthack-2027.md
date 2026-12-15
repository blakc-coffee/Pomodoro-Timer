# Playbook: ImpactHack 2027, Bristol x Mumbai (Mumbai hub)

Written 15 Dec 2026. Sources: `ps_verified.json`, `verification.md`, `council_decisions.md`, `mumbai_events.md`, `offline_india_events.md`, `winning_trends_judging.md`, `tailscale-mesh.md`. impact-hack.com could not be fetched; facts come from the sponsor prospectus mirrored on GitHub and search summaries. A web search on 15 Dec found nothing new. **[unverified]** marks items to confirm.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([impact-hack.com](https://impact-hack.com/)). Where this block and the sections below disagree, this block wins.

- **Eligibility confirmed:** "run by students, for students, including recent graduates, **from any country**". You must be 18+. So the Mumbai hub (Mumbai Enterprise Campus) is open to non-Bristol students.
- Free (meals included). MLH official event. Tickets go live **11 Jan 2027**; pre-register on impact-hack.com now. Solo sign-up allowed, with teams formed before the start. Venue open 24 hours from Saturday morning to Sunday afternoon. 500 students across the two hubs.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Organiser | Bristol Data Science & AI Society (BDSS) with University of Bristol Mumbai students; listed under The Hack Collective |
| Format | 24-hour AI and data-science hackathon, hybrid across two hubs (Bristol Temple Quarter; **University of Bristol Mumbai Enterprise Campus**) |
| Dates | **13–14 Feb 2027** (start times not found) |
| Scale | 300–500 students across both hubs (sources conflict) |
| Challenge areas | "Sustainability, health, finance, and beyond". **No tracks published.** Sponsors set challenge tracks with custom prizes; sponsor judges sit on the main panel |
| Rounds and deadlines | No screening round. **Tickets go live 11 Jan 2027**; pre-register now. |
| Team size | Not found **[unverified]** |
| Fee | **Free** (official FAQ). |
| Prize | Not published; non-cash prizes (interviews, office visits) possible |
| Eligibility | **Confirmed: students and recent graduates from any country, 18+.** |

**Go / no-go: CONDITIONAL on eligibility.**
- Email the organisers (contact via impact-hack.com) by early January: may students from other Indian colleges join the Mumbai hub; team size; registration deadline.
- No direct clash. Nearby: HackIndia Overdrive (Namakkal, 11–12 Feb) and HACK 2027 (Chennai, 18–19 Feb). Doing HackIndia then flying to Mumbai on 12 Feb is tiring; choose one.
- Re-check tracks and sponsors in late January.

---

## 2. What wins here

**How judging works (inferred)**
- A panel at the end, including sponsor judges (Silver sponsors get one judge, Gold two, Platinum three). No criteria found.
- Sponsor tracks are announced around the event. **Winning move: pick a sponsor track on the day and use its data or API deeply**, while keeping one of our two prepared cores.
- A UK-run data-science society will likely reward **measured performance and honest evaluation**: a baseline, a held-out test, error bars, and what the model cannot do.

**What the submission format probably rewards [unverified format]**
- A public repo with a clear README and a reproducible notebook or script.
- A short demo video (2–3 minutes) and a few slides.
- A live demo or deployed link (a Streamlit or similar app reachable by URL).
- A short pitch (prepare a 3-minute version) and Q&A on method.

**What to avoid at this event**
- AQI forecasting, flood maps, disease-outbreak or bed-demand forecasts: the default "AI for good" entries.
- Causal claims you cannot back. Say "prioritisation", not "proof".
- A chatbot front end on a dataset.
- Ignoring the sponsor's own challenge text.

---

## 3. Problem statement 1: Dust-Proof Lite (construction-dust attribution)

Sustainability or health, bend to a sponsor track on the day. Council mean 6.2 (Lite variant 7.0 from the feasibility judge).

### a) Pitch in two sentences
Mumbai's winter PM10 spikes are blamed on construction, but inspectors have no data-driven way to decide which sites to visit first. Dust-Proof Lite traces each spike upwind using station data and wind, ranks the construction sites inside that wind cone, and proves with an honest backtest that it beats a baseline.

### b) Submission plan

**Registration blurb (if a written idea is requested):** problem (one line with a sourced Mumbai PM10 or BMC dust-guideline reference **[source before applying]**), data (OpenAQ/CPCB stations, Open-Meteo wind, OpenStreetMap construction), method (upwind cone), evaluation (placebo downwind test, spike-day backtest), user (BMC ward inspectors).

**Final submission (at H24)**

| Item | Content |
|---|---|
| Repo | README with one-command run, data sources and licences, method diagram, evaluation table |
| App link | Map app: choose a spike day, see wind cone and ranked sites, with backtest numbers beside it |
| Video (2–3 min) | Problem 20 s, method 40 s, live map 60 s, evaluation 30 s, limits and next steps 20 s |
| Slides (4–6) | Problem, data, method, evaluation, user and roll-out, limits |

### c) Agent build plan

**Method in plain words:** for a PM10 spike at station S at hour t, look upwind using the wind direction over the previous 1–3 hours; draw a cone (±30°, length = wind speed × lag, capped at about 3 km); score each construction site inside by area and distance. **Honest test:** compare upwind exposure against a placebo downwind cone. If construction drives spikes, upwind exposure should predict PM10 excess better than downwind exposure.

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Backtest design + metrics | **A** | `contracts/spike.parquet` {station_id, ts, pm10, baseline_pm10, excess}; `contracts/site.geojson` {site_id, geometry, area_m2, source, first_seen}; `contracts/ranking.json` {spike_id, ranked sites with score}; metrics: placebo-test effect size, rank of known-actioned sites, hit rate on 3–5 spike days | Synthetic city: fake sites and a fake plume, the method must recover the planted source |
| M1 Ingestion | **B** | OpenAQ v3 (needs API key) for Mumbai CAAQMS PM10; Open-Meteo historical hourly wind; OSM `landuse=construction` and `building=construction`; optional list of known actioned sites from news (BMC stop-work notices) **[verify sources]** | Schema validation, gap reports per station |
| M2 Attribution, ranking, map | **C** | Cone geometry (shapely/geopandas), scoring, map app (Streamlit + pydeck or Leaflet) | Unit tests on cone geometry at known wind angles; planted-source test |
| M3 Integration and evaluation report | **A** | Runs the full backtest, writes the evaluation table and plots | Re-run on every merge |

**Bending to a sponsor track:** health sponsor: add exposure (population inside high-ranked plumes); finance or insurance sponsor: site-risk score for lenders; sustainability sponsor: monthly emissions-proxy dashboard.

**24-hour timeline**

| Hour | Agents | Humans |
|---|---|---|
| H0–H1 | Read sponsor tracks; A adapts contracts to the chosen track | Choose track; talk to sponsor mentors |
| H1–H6 | B ingests; C builds cone and ranking on synthetic city; A builds backtest | Pick 3–5 spike days; find BMC guidelines and any actioned-site news |
| **H6 checkpoint 1** | Real data in contract format; planted-source test passes | Confirm sponsor judge's interest |
| H6–H12 | First real ranking; placebo test | Spot-check sites on satellite view |
| **H12 checkpoint 2** | Evaluation table v1 | Draft slides (humans) |
| H12–H18 | Map polish, track-specific feature | Sleep in shifts |
| **H18 freeze** | Bug fixes, README, deploy app | Record video |
| H18–H24 | Final evaluation run, submission | Rehearse pitch x3 |

**Humans by hand:** choose spike days, check sites on satellite imagery, gather BMC guidelines and news, write slides, pitch.

### d) Hardware and parts
- None required.
- Optional live prop: ESP32 + SDS011 PM sensor (≈ ₹2,000 on Robu.in) to show a live PM reading on stage. Skip unless time allows; it adds nothing to the method.
- Get early: **OpenAQ API key**, a cloud or Streamlit Community account for the app link.

### e) The demo (3 minutes)

| Time | Action |
|---|---|
| 0:00–0:20 | "Every winter Mumbai blames construction. Which site should an inspector visit first?" |
| 0:20–1:20 | Pick a past spike day; wind cone draws from the station; sites ranked |
| **1:20–2:00** | **Placebo test: upwind cone predicts the spike, downwind cone does not; the numbers sit beside the map** |
| 2:00–2:40 | Hit rate on known actioned sites vs random choice |
| 2:40–3:00 | Limits (sparse stations) and next step (ward pilot) |

**Memorable moment:** the downwind "placebo" cone fails while the upwind cone succeeds. That is the honest test a data-science panel remembers.
**Fallbacks:** API down: cached parquet files in the repo; app link down: run locally; network down: everything on one laptop.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Isn't this correlation, not causation? | Yes; we frame it as inspection prioritisation. The placebo test rules out "any nearby site looks guilty". |
| Stations are sparse. | We report coverage and only rank sites within reach of a station; more low-cost sensors would extend it. |
| OSM construction tags are incomplete. | We report how many sites we had; MahaRERA project lists are the next data source. |
| What is your ground truth? | Known actioned sites from news and the placebo test; we do not claim more. |
| What is the baseline? | Random choice and "nearest site to station". |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Not eligible for Mumbai hub | Confirm by early January |
| Weak signal in real data | Report it honestly; the planted-source and placebo framework still earns credit |
| Sponsor track is unrelated | Use NSQ-Radar or a sponsor-specific core instead |
| Mumbai AQI facts unsourced | Source BMC guidelines and an AQI episode before applying |

---

## 3. Problem statement 2: NSQ-Radar (which drug makers will fail CDSCO tests next)

Health, bend to a sponsor track on the day. Replaced the Waterlog Nowcaster (a flood-map cliché).

### a) Pitch in two sentences
CDSCO flags 94–211 drug samples a month as not of standard quality, yet sampling is not targeted using the history of which makers and molecules keep failing. NSQ-Radar turns two years of CDSCO alerts into a risk model that ranks makers and molecules to test first, and shows it beats random sampling on a time-split backtest.

### b) Submission plan
- **Registration blurb:** problem (205 NSQ samples in Nov 2025, IBTimes), data (CDSCO monthly alert PDFs), method (entity resolution, recurrence model), evaluation (train 2024, test 2025), users (state drug inspectors, hospital procurement).
- **Final submission:** repo with parser and model; app link (ranked list, maker profile page); 2–3 minute video; 4–6 slides; evaluation table with lift over random.

### c) Agent build plan

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Backtest + metrics | **A** | `contracts/alert.parquet` {month, drug, batch, maker_raw, maker_id, molecule, reason, lab, state}; target = maker appears in alerts in the test year; metrics: share of test-year failures captured by top 10% of makers vs random; precision@k | Leakage checks: features use only data before the split date |
| M1 PDF parser + entity resolution | **B** | pdfplumber/camelot table extraction; maker-name normalisation (lower-case, strip "Pvt Ltd", address tokens), fuzzy matching with blocking by state; manual review queue | 100 hand-labelled rows; parser field accuracy and match precision reported |
| M2 Risk model, dashboard, report | **C** | Features: past alert count, months since last alert, molecule mix, failure reasons, state; models: logistic regression baseline, gradient-boosted trees, simple survival model; dashboard | Time-split evaluation; calibration plot |
| M3 Integration | **A** | Pipeline from PDFs to dashboard; evaluation report | End-to-end on 6 months, then 24 |

**Code reuse warning:** the Marunthu CDSCO parser is planned for KAIROS (Chennai). Code written before ImpactHack counts as pre-existing work. Either disclose it and follow the rules on prior work, or rebuild the parser at the event. Downloading the public PDFs in advance is normally fine **[check rules]**.

**24-hour timeline:** H0–H1 track choice; H1–H7 parser and entity resolution on the pre-downloaded PDFs, model on a small parsed sample; **H7 checkpoint** (12 months parsed); H7–H13 full 24 months, first backtest; **H13 checkpoint** (lift number exists); H13–H18 dashboard, maker profiles; **H18 freeze**, video; H18–H24 rehearse and submit.

**Humans by hand:** spot-check 100 parsed rows, review fuzzy matches, frame the inspector story, slides, pitch.

### d) Hardware and parts
- None. Pre-download all CDSCO monthly alert PDFs for 2024–2025 (check the CDSCO drug-alert page) and keep them on all three laptops.

### e) The demo (3 minutes)

| Time | Action |
|---|---|
| 0:00–0:20 | "Hundreds of drug samples fail every month. Inspectors test at random." |
| 0:20–1:00 | Maker profile: 7 alerts in 18 months, same molecule failing |
| **1:00–1:50** | **Train on 2024, rank 2025: top 10% of makers caught X% of actual 2025 failures vs 10% for random. Bar chart side by side** |
| 1:50–2:30 | Ranked sampling list for next month, filterable by state |
| 2:30–3:00 | Limits (alerts are not random samples) and next step (state drug control pilot) |

**Memorable moment:** the lift bar: "the same number of tests, X times more failures found".
**Fallbacks:** cached parsed table; local app; screenshots of results.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Alerts are not a random sample; isn't the model biased? | Yes, it learns where inspectors already look. We frame it as prioritisation and show that it still beats random. Adding the number of samples tested per maker would fix the denominator. |
| How accurate is entity resolution? | Report match precision on the hand-labelled rows. |
| Could this unfairly target small makers? | The ranking suggests tests, not penalties; a test clears a maker. |
| Is there data leakage? | Features use only data before the split date; we show the check. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| PDF formats vary by month | Pre-download and inspect formats before the event |
| Overlap with KAIROS code | Disclose or rebuild |
| Health track missing | Bend to finance (procurement risk) or sustainability is weak; then lead with Dust-Proof |

---

## 4. Checklists

**Pre-event**
- [ ] Early Jan: confirm eligibility, team size, registration deadline, prior-work rules.
- [ ] Late Jan: re-check sponsors and tracks; shortlist which core fits each.
- [ ] Accounts: OpenAQ key, Streamlit/cloud account, GitHub org repo owned by Agent A's human.
- [ ] Pre-download data (OpenAQ history, Open-Meteo wind, OSM extract for Mumbai, CDSCO PDFs) to all laptops.
- [ ] If rules allow, agents prepare only generic tooling (repo template, CI, data loaders that just download public data). Product code at the event.
- [ ] **Tailscale:** three laptops on one tailnet; one machine with the most RAM hosts the shared data folder (`tailscale serve` or SSH); bare git mirror on `agent-a`. Hardware is not involved, so the mesh is a team tool only, not part of the pitch.
- [ ] **Offline fallback:** coding agents need internet; two SIMs, 10+ GB data; cached data in each repo clone.
- [ ] Mumbai travel booked for 12 Feb.

**Day of**
- [ ] Read sponsor challenges in hour 0; choose the core; talk to sponsor mentors.
- [ ] Checkpoints at H6/H7 and H12/H13; freeze at H18.
- [ ] Show the baseline and the honest test on the first slide after the problem.
- [ ] Submit early (H23), then rehearse.

---

## 5. Which to lead with

**Lead with Dust-Proof Lite** if the sponsor tracks include sustainability, cities or general "impact": it is Mumbai-specific, multi-source, and its placebo test fits a data-science panel. **Lead with NSQ-Radar** if a health or pharma sponsor sets a track, or if the KAIROS parser question is settled cleanly; its lift-over-random result is the easiest single number to explain. Decide in hour 0 after reading the sponsor briefs.
