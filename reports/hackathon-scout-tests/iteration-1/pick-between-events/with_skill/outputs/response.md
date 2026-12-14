# HackZ'26 vs Inceptrix 3.0: my pick

**Pick HackZ'26 (CEG, Chennai), but only if you can submit the Round 1 proposal before 10:00 AM IST tomorrow, 15 Dec.** If you can't make that deadline, switch to Inceptrix 3.0 (closes 24 Dec). Inceptrix also requires a team of 4–5 with at least one woman, so check that rule first.

You don't actually have to choose. Both Round 1s are free, and the finals are three weeks apart (29–30 Jan and 19–20 Feb). The best plan is to send HackZ tonight and reuse the same project for Inceptrix by 24 Dec, as long as your team fits Inceptrix's rules.

All event details below come from search-result summaries of the Unstop, Devpost, official-site and aggregator pages. The sandbox blocked me from opening the pages themselves, so confirm on Unstop before you submit.

## Side by side

| | **HackZ'26** | **Inceptrix 3.0** |
|---|---|---|
| Status (today, 14 Dec 2026) | **Closes within 24 hours**: Round 1 closes 15 Dec 2026, 10:00 AM IST | Open, 10 days left: closes 24 Dec 2026 (one Unstop listing says 31 Dec; plan for 24 Dec) |
| Organiser | CSE Association, College of Engineering Guindy (Anna University), with MeitY's ISEA programme. Temenos is title sponsor, IBM is a supporting partner | Tech Council, Faculty of Engineering & Technology, JAIN (Deemed-to-be University) |
| Venue | CEG Guindy campus, Chennai | JAIN Global Campus, Kanakapura Road, Bengaluru (outside the city) |
| Final | 24-hour on-site, 29–30 Jan 2027 | 24-hour on-site, 19–20 Feb 2027 |
| Rounds | R1 online ideathon (a security-focused proposal in one of 6 tracks). Top 20 announced 31 Dec. Fresh problem statements arrive about 15 days before the final | R1 idea/prototype submission. Shortlist announced 10 Jan. Seat fee due 11–20 Jan. Final in February |
| Team size | 2–4, cross-college allowed | **4–5, must include at least one woman** |
| Eligibility | UG/PG students in India | Students (national level) |
| Fee | R1 free. **R2 ₹250** per KnowAFest; no other source confirms it | R1 free. **₹1,000 per team** if shortlisted |
| Prize | **₹1.83L cash**: ₹75K / ₹50K / ₹25K, plus ₹15K for the best women's team and ₹3K for the best entry in each of the 6 tracks | **₹2.5L total pool**. I found no split; last year's edition (2.0) paid ₹1L / ₹50K / ₹25K |
| Finalists | **20 teams** | **120 teams** |
| Tracks | Women's Safety & Digital Security · Supply Chain, Logistics & Product Authenticity Security · Environment, Disaster Mgmt & Response Security · FinTech, Fraud & Financial Security · Health, Privacy & MedTech Security · Critical Infrastructure, Energy & Grid Security | Theme "Intelligence Unbound — Beyond Every Boundary". I found no track list. The official site mentions "hardware allocations" without details |
| Field size | Not stated | Last year had 600+ teams from 28 states (2.0, per news reports) |

**Conflicts to know about:**
- *HackZ prize:* Eventopia and IndCareer say ₹1.9L. The official site says ₹1.83L, and its itemised prizes add up to ₹1.83L, so ₹1.83L is the figure to trust.
- *HackZ mode:* one aggregator lists HackZ as online. Every other source has an on-site final at CEG.
- *HackZ R2 fee:* the ₹250 figure appears only on KnowAFest.
- *Inceptrix deadline:* one Unstop listing says 31 Dec, but Devpost and inceptrix.in say 24 Dec.

## Why HackZ wins for your team

1. **Much better odds per finalist.** HackZ spreads ₹1.83L and 10 prize slots across 20 finalists, about ₹9K of prize money per finalist team. Inceptrix spreads ₹2.5L and probably 3 main prizes across 120 finalists, about ₹2K per team. Getting into the Inceptrix final is easier, but winning it is much harder.
2. **The tracks suit ML plus hardware.** Every HackZ track needs a "strong security component", and two of them (Critical Infrastructure/Grid, and Supply Chain/Product Authenticity) are physical-world tracks where a sensor demo stands out. Physical-world AI took most of the big grand prizes in 2025–26. Inceptrix hasn't published tracks, so the fit there is unknown.
3. **Cheaper and fewer rules.** HackZ costs ₹0–250 against ₹1,000, and teams of 2–4 have no composition rule. Inceptrix needs 4–5 people including a woman.

**Where Inceptrix is better:** the bigger headline pool, a 10-day runway for a polished submission, and a 6× bigger finalist list, so it's the safer bet for simply reaching a final.

**About the ranking script:** the skill's script actually scores Inceptrix higher (78 vs 73). It rewards Inceptrix for having more finalist slots and penalises HackZ for its 1-day deadline. It doesn't model the chance of winning once you're in the final, and that's what decides this choice. The script also gave Inceptrix a neutral fit score because its tracks are unknown. If you can't produce a good proposal by 10 AM, the script is right and you should go with Inceptrix.

## What to build: MeterGuard (Critical Infrastructure, Energy & Grid Security track)

**Pitch:** a clip-on, tamper-evident "second opinion" for electricity meters. It measures the load independently, signs every reading in hardware, and uses ML to flag theft, slow-down circuits and false data injection before the bill goes out.

- **Pain and evidence:**
  - India has installed over 5.4 crore smart meters under the government's RDSS scheme ([Devdiscourse, Feb 2026](https://www.devdiscourse.com/article/law-order/3790838-over-54-crore-smart-meters-installed-nationwide-under-power-reforms-govt)).
  - In Madhya Pradesh, thieves defeat smart meters by drilling holes and fitting slow-down circuits behind intact seals. Sagar district alone logged 3,230 tampering cases, and only 3,000 of 32,389 transmitters were live ([Business Today, Jun 2026](https://www.businesstoday.in/india/story/holes-drilled-signals-jammed-lines-diverted-how-power-thieves-are-outsmarting-mps-smart-meters-534939-2026-06-05)).
  - CEEW warns that weaknesses in smart-meter networks threaten the confidentiality, integrity and availability of the grid ([CEEW](https://www.ceew.in/publications/making-advanced-metering-infrastructure-resilient-electric-power-grid-security); [Power Line, Nov 2025](https://powerline.net.in/2025/11/18/safeguarding-the-grid-cybersecurity-imperatives-for-indias-smart-meter-roll-out/)).
- **Who cares:** HackZ is backed by MeitY's ISEA programme, so its judges are security people and will want integrity, authenticity and tamper evidence, which is the core of this project. Discoms and CSIRT-Power care too. Business-minded judges will respond to the revenue lost to electricity theft.
- **Best fit:** HackZ, Critical Infrastructure, Energy & Grid Security. It also works for Inceptrix as a general AI + hardware entry.
- **24h MVP (4 people):**
  - **Hardware:** ESP32 with an SCT-013 current clamp and a PZEM-004T module as the "utility meter". Add an enclosure-open sensor (hall or light) and sign each reading with a per-device key, using an ATECC608 chip or the ESP32's eFuse HMAC key.
  - **ML lead:** a residual model (meter-reported vs. independently measured load) for live tamper alerts. Add a consumer-level theft classifier trained on the public SGCC electricity-theft dataset (Kaggle) so you have a real accuracy number for the pitch.
  - **Backend:** MQTT broker with signature and nonce verification (replayed or forged packets get rejected), a hash-chained evidence log and a dashboard.
  - **Fourth member (or split between two):** the attack scripts (replay, false data injection), the proposal and the pitch.
- **Demo moment:** run a hair dryer and watch both readings agree. Flip a switch that puts the "slow-down" in, and the dashboard turns red within seconds. Then replay a captured MQTT packet live: it gets rejected and logged as an attack.
- **Data/APIs:** no approvals needed. The SGCC dataset is public (check its licence), and you generate everything else yourself. Order the CT clamp, PZEM-004T and ATECC608 this week.
- **Differentiator:** student theft-detection projects are usually only a classifier on SGCC data. This one adds independent physical measurement, hardware-signed readings and a live attack-and-defence demo, which is what a security panel scores.
- **Main risk:** mains voltage at the venue. Use the isolated PZEM module, or build a low-voltage DC "mini grid" rig as the demo fallback. Record a backup video.
- **Proposal tip for tonight:** HackZ will give finalists **fresh problem statements about 15 days before the final** (around mid-January). Write the proposal as a reusable platform (signed sensor telemetry plus ML anomaly detection plus an evidence log) so it can bend to whatever statement you get. Use the track's own wording ("security component", integrity, authenticity), and include a deployment and feasibility paragraph.

## Backups

| Rank | Topic | Score | Judge | 48h | Data | Sponsor | Original | HackZ track |
|---|---|---|---|---|---|---|---|---|
| 1 | **MeterGuard** | 81.2 | 4 | 5 | 4 | 4 | 4 | Critical Infra/Grid |
| 2 | LensSweep | 73.8 | 5 | 4 | 3 | 4 | 3 | Women's Safety & Digital Security |
| 3 | Kavach | 73.8 | 5 | 4 | 3 | 4 | 3 | FinTech, Fraud (+ Women's Safety) |
| 4 | PillPrint | 71.2 | 5 | 3 | 3 | 4 | 4 | Supply Chain & Product Authenticity (+ Health) |

These scores come from the skill's rubric (`rank.py topics`); the weights are judge 25%, 48h feasibility 25%, data 15%, sponsor fit 20% and originality 15%.

- **LensSweep: a hostel hidden-camera sweep.** An ESP32 IR-LED ring plus a phone-camera CNN detects lens glint. A Wi-Fi/BLE scan flags camera-vendor MAC addresses. The output is a signed audit report per room.
  - *Evidence:* spy cameras were found in a women's hostel washroom in Krishnagiri, Tamil Nadu in Nov 2025 ([The Print](https://theprint.in/india/woman-male-friend-held-for-installing-spy-camera-in-womens-hostel-in-tns-krishnagiri/2778662)), and in the SR Gudlavalleru college case in Andhra Pradesh in 2024 ([India TV](https://www.indiatvnews.com/news/india/protests-erupt-after-hidden-camera-found-in-girls-hostel-in-andhra-probe-ordered-2024-08-30-949560)).
  - *Why consider it:* it's the strongest choice if your team has a woman and you want a shot at the ₹15K women's team prize as well.
  - *Risk:* hobby camera-detector projects already exist, so the ML glint model and the audit trail have to carry it.
- **Kavach: a "digital arrest" scam guard.** An Android guardian spots the scam pattern (a long video call from an unknown number, CBI/ED vocabulary on screen, a UPI app opened), then warns the victim in their own language and alerts family. It fits the title sponsor Temenos (banking) best, but it has no role for your hardware member.
- **PillPrint: a fake-medicine screen.** An AS7341 spectral sensor plus ML fingerprints a tablet against a reference batch and checks the batch against CDSCO's monthly lists of substandard and fake drugs. CDSCO flagged 330 substandard samples in September 2026 ([News on AIR](https://newsonair.gov.in/cdsco-flags-330-drug-samples-as-not-of-standard-quality-in-september-2026/)). It's the closest match to a 2026 grand-prize winner (HackMIT's Peel). It's the riskiest to build in 24 hours because the spectral readings vary.

## What to do, in deadline order

| When | Action |
|---|---|
| **Tonight, before 10:00 AM IST 15 Dec** | Register on [Unstop: HackZ'26](https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729) and submit the MeterGuard proposal in the Grid track. If anyone on the team is a woman, note it for the women's team prize |
| This week | Order the CT clamp, PZEM-004T, ATECC608 and ESP32s. Get a baseline running on the SGCC dataset |
| **By 24 Dec** | If your team is 4–5 with a woman, submit the same project (rewritten around "Intelligence Unbound") to [Inceptrix 3.0 on Devpost](https://inceptrix-hackathon.devpost.com/) / [inceptrix.in](https://inceptrix.in/) |
| 31 Dec | HackZ top 20 announced |
| 10 Jan / 11–20 Jan | Inceptrix shortlist, then pay the ₹1,000 seat fee if you're in |
| About 14 Jan | HackZ fresh problem statements. Adapt MeterGuard to the statement |
| 29–30 Jan | HackZ final at CEG |
| 19–20 Feb | Inceptrix final at JAIN |

**What I couldn't verify:** Inceptrix 3.0's tracks and prize split, the HackZ ₹250 Round 2 fee, and how many teams have registered for HackZ. The sandbox blocked page fetches: `inceptrix-hackathon.devpost.com` failed. If you want me to read the registration pages directly, allow `unstop.com`, `devpost.com`, `inceptrix-hackathon.devpost.com`, `inceptrix.in` and `hackz.cseaceg.org.in`.

### Sources
- HackZ'26: [Official site](https://hackz.cseaceg.org.in/) · [Unstop](https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729) · [KnowAFest](https://www.knowafest.com/event/hackz26-chennai) · [OneShopAI](https://community.oneshopai.com/opportunities/hackz-26-43ed8733-876c-4c93-9cad-fb5f1f85f3df) · [StartupGrantsIndia](https://www.startupgrantsindia.com/competitions/hackz26) · [HackathonFinder](https://www.hackathonfinder.in/hackathons/hackz-26) · [Eventopia](https://eventopia.in/events/city/chennai/hackathons) · [IndCareer](https://www.indcareer.com/events/hackz26)
- Inceptrix 3.0: [inceptrix.in](https://inceptrix.in/) · [Devpost](https://inceptrix-hackathon.devpost.com/) · [Unstop](https://unstop.com/hackathons/incpetrix-30-faculty-of-engineering-and-technology-jain-deemed-to-be-university-1794479) · [dev.to announcement](https://dev.to/fet_techcouncil/your-next-big-idea-could-win-250000-inceptrix-30-is-calling-innovators-44i0) · [NotesGallery](https://notesgallery.in/inceptrix-3-hackathon-jain-university/) · [StartupGrantsIndia](https://www.startupgrantsindia.com/competitions/inceptrix-30) · [Inceptrix 2.0 coverage (education21)](https://education21.in/inceptrix-2-0-at-jain-deemed-to-be-university-scheduled-for-27-28-february/) · [Sugermint](https://sugermint.com/inceptrix-2-0-jain-university-innovation-summit/)
- Topic evidence: linked inline above.
