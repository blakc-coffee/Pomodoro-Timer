# KJSCE AgriTech Hackathon: 10 project ideas that aren't crop-disease or mandi-price apps

Congratulations on the shortlist. Below are 10 ideas, each tied to a farmer problem reported in the news, each with a 24-hour build plan for 4 people. All of them avoid the usual ideas: no leaf-photo disease classifier, no mandi price lister, and no chatbot.

## First, what this event rewards (from past editions)

I couldn't find a public page for the 2026–27 edition, so this is based on news coverage of the last two editions. Please check it against your shortlist email.

- **The 2025–26 edition** was run by KJSCE's Electronics and Computer Engineering department with the **K J Somaiya Institute of Applied Agricultural Research (KIAAR), Karnataka**. In phase 1, teams talked to 300+ farmers and scientists in the field, which produced **26 problem statements**. Those covered soil conservation, irrigation efficiency, crop disease control, nutrient optimisation, yield forecasting and sustainable cultivation. The final was in Mumbai. ([Agro Spectrum](https://agrospectrumindia.com/2026/02/17/somaiya-vidyavihar-universitys-agritech-hackathon-shows-how-technology-can-learn-directly-from-farmer.html), [Hans India](https://www.thehansindia.com/hans/education-careers/agritech-hackathon-202526-bridges-gap-between-farmers-and-engineers-1050017), [The Machine Maker](https://themachinemaker.com/news/somaiya-vidyavihar-university-hosts-agritech-hackathon-linking-farmers-and-engineers/))
- **Hardware gets its own recognition.** Last edition had a "Best Hardware Implementation" award (Team Black 2.0), and two more teams were recognised for "application-oriented hardware solutions". The first prize went to Snack Overflow (DJ Sanghvi). I couldn't find what any of these teams built. ([Digital Terminal](https://digitalterminal.in/edutech/somaiya-vidyavihar-university-showcases-farmer-centric-innovation-at-agritech-hackathon))
- **The March 2025 edition** (24 hours, 27–28 Mar) had these themes: precision agriculture, supply-chain optimisation, farmers' empowerment, biofuel innovation and open innovation. Judging was in **three jury rounds**. ([KJSCE](https://kjsce.somaiya.edu/en/view-media-coverage/1542), [Indian Chemical News](https://www.indianchemicalnews.com/general/k-j-somaiya-school-of-engineering-hosts-24-hour-agritech-hackathon-25676))
- **What this means for you:**
  - KIAAR is run alongside Godavari Biorefineries' sugar and ethanol complex at Sameerwadi, so **sugarcane, water and soil** are likely familiar ground for the judges ([Godavari](https://godavaribiorefineries.com/page/70)).
  - If this edition gives out a problem-statement list, use the statement's exact wording in your pitch.
  - Bring a physical prototype. Hardware has been rewarded here before.
  - Plan for three jury check-ins, so get something working early.

**Approach used for all 10:** each idea adds a sensor, an evidence trail or a rule engine on top of a system that's already failing farmers. Wherever possible the demo is something judges can touch. Teams are A = hardware, B = firmware/edge, C = app/backend, D = data, pitch and demo prep.

---

## Score table (skill rubric: judge appeal, 24h feasibility, data access, track fit, originality)

| Rank | Idea | Score | Judge | 24h | Data | Track fit | Original |
|---|---|---|---|---|---|---|---|
| 1 | **Kata-Sentinel**: weighing scale that catches its own tampering | 88.8 | 5 | 4 | 5 | 4 | 5 |
| 2 | **Raat-Pahara**: wild boar and nilgai deterrent that also builds the compensation claim | 86.2 | 5 | 4 | 4 | 5 | 4 |
| 3 | **Bijli-Aayi**: starts the pump when night power arrives, so nobody walks the field at 1 am | 83.8 | 5 | 5 | 5 | 4 | 2 |
| 4 | **Kanda-Kosh**: rot alarm for onion storage sheds | 80.0 | 4 | 4 | 4 | 5 | 4 |
| 5 | **Claim-Ready**: crop-insurance + e-Pik Pahani mismatch check and evidence pack | 77.5 | 5 | 4 | 3 | 4 | 4 |
| 6 | **Beej-Sach**: seed and fertiliser check that a copied QR code can't fool | 77.5 | 4 | 5 | 4 | 4 | 3 |
| 7 | **Ganna-Queue**: public sugarcane cutting queue + FRP payment clock | 76.2 | 4 | 4 | 3 | 5 | 4 |
| 8 | **Spray-Safe**: "don't spray now" advisor + banned-pesticide label check | 70.0 | 4 | 4 | 4 | 3 | 4 |
| 9 | **Mitti-Strip**: phone camera reads a soil test strip and answers in bags and rupees | 55.0 | 3 | 3 | 3 | 4 | 3 |
| 10 | **Doodh-Sach**: low-cost milk adulterant screen at the collection centre | 43.8 | 3 | 2 | 3 | 3 | 3 |

The scores are my judgement calls, run through the skill's scoring script (`rank.py`). Argue with them.

---

## The 10 ideas

### 1. Kata-Sentinel: a weighing scale that proves it wasn't rigged
- **Pitch:** a load-cell scale that checks itself against a sealed reference weight, signs every reading, and prints a QR slip the farmer can verify. A hidden offset or a remote-control "trim" shows up as a failed self-check.
- **Pain + evidence:**
  - In Washim, a gang rigged a scale with a **remote-control device**. A farmer's 4.23 quintals of cotton read as 1.74 ([Devdiscourse](https://www.devdiscourse.com/article/headlines/1890819-maha-gang-which-cheated-farmers-by-manipulating-weighing-scale-busted)).
  - Maharashtra set up an inquiry panel on **sugar-mill weighing complaints**, and farmers are demanding government-monitored digital scales ([ChiniMandi](https://www.chinimandi.com/?p=364825)).
  - The sugar commissioner has ordered flying squads to do surprise checks ([ChiniMandi](https://www.chinimandi.com/?p=385645)).
  - Farmer leaders allege underweighing in both Maharashtra and Karnataka. These are allegations, not findings ([The Probe](https://theprobe.in/stories/underweighting-sugarcane-farmers-allege-mill-owners-weigh-profits-while-cultivators-register-losses)).
- **Who cares:** sugarcane-linked judges (KIAAR, sugar mills), farmer-empowerment and supply-chain tracks, and hardware awards.
- **24h MVP:**
  - A: HX711 + load cell platform, plus a servo-dropped reference weight.
  - B: ESP32 firmware for self-check before and after each weighing, with HMAC-signed readings.
  - C: web or app QR verifier and a ledger showing each scale's "trust score".
  - D: a "rigged" mode (a hidden button adds an offset, like the Washim device) for the demo, plus the pitch.
- **Demo moment:** a judge weighs a bag. You press the hidden "trader's remote". The reading drops, the self-check fails, and the slip prints **TAMPER SUSPECTED**.
- **Data/APIs:** none needed. Parts are about ₹1,000 and available in Lamington Road shops.
- **Differentiator:** this catches cheating at the scale itself, instead of arguing about it later. I didn't find a student repo doing this, but I didn't search GitHub thoroughly.
- **Main risk:** load-cell drift and noise. Fix: average readings, use a 1 kg reference and allow a ±0.5% tolerance band.
- **Infra angle:** not needed.

### 2. Raat-Pahara: wild boar and nilgai deterrent that also files the claim
- **Pitch:** a solar pole with a PIR sensor and camera. An on-device model tells boar or nilgai apart from people and cattle, then fires a **randomised** light-and-sound pattern so animals don't get used to it. Every raid is saved as a geotagged, timestamped clip. When damage happens, the app compiles a forest-department compensation file.
- **Pain + evidence:**
  - A 2025 Gokhale Institute study estimates Maharashtra's crop losses to wildlife at **₹10,000–40,000 crore a year**. 62% of farmers have cut the area they cultivate. About 25% of affected farmers apply for compensation, but only **1–2%** get paid anything close to their loss ([Mongabay](https://india.mongabay.com/2026/03/fear-may-deter-wild-animals-from-damaging-crops-study-suggests/), [Down To Earth](https://www.downtoearth.org.in/wildlife-biodiversity/conflict-in-the-backyard)).
  - A 2026 study suggests **fear cues** can deter crop raiders (same Mongabay piece).
- **Who cares:** farmer-empowerment and precision-agriculture tracks, and hardware awards. It's also visually striking on stage.
- **24h MVP:**
  - A: ESP32-CAM + PIR + buzzer, LED strobe and speaker.
  - B: a small classifier (Edge Impulse or a YOLO-nano on a laptop) trained on boar, nilgai and cow images.
  - C: a Marathi app with a raid timeline and a one-tap PDF compensation application.
  - D: the dataset, the deterrent-pattern logic and the pitch.
- **Demo moment:** hold up a boar photo or toy to the camera. The strobe and a recorded predator call go off, and the app shows "Raid #3 logged, claim file updated".
- **Data/APIs:** public wildlife image sets (for example iNaturalist and Open Images) and offline map tiles. No approvals needed.
- **Differentiator:** commercial bird and animal scarers don't produce evidence. This one targets the 1–2% compensation gap, not just the scaring.
- **Main risk:** misclassifying animals in poor light. Fix: PIR + classifier together, and the demo uses images.
- **Infra angle:** not needed.

### 3. Bijli-Aayi: the pump starts itself when night power arrives
- **Pitch:** a box on the pump panel detects when three-phase power comes back, starts the motor, guards against dry-running and phase loss, and stops after a set volume (flow sensor) or time. The farmer gets a **Marathi voice call**: "Light aali, pump chalu". They don't have to wait at the field at night.
- **Pain + evidence:**
  - A Maharashtra government planning document says farmers face **wild animal and snakebite risks while irrigating at night** ([Prayas](https://energy.prayaspune.org/images/SolarFeederDocs/23-24/Mission%202025%20Document%2022April%2023.pdf)).
  - Farm feeders get **three nights a week, 1 am to 9 am** ([PARI, Kolhapur](https://ruralindiaonline.org/ur/articles/lights-out-in-kolhapurs-farms)).
  - Farmers in Hingoli protested over load-shedding in 2026 ([FPJ](https://freepressjournal.in/pune/hingoli-farmers-protest-at-msedcl-office-over-load-shedding)).
- **Who cares:** the irrigation-efficiency and precision-agriculture tracks. Every judge from a farming background will recognise the problem.
- **24h MVP:**
  - A: ZMPT101B voltage sensing on each phase + relay or contactor model + YF-S201 flow sensor.
  - B: ESP32 + SIM800L for SMS, missed-call control and the voice call.
  - C: a "water budget" view (litres per crop per week).
  - D: the dry-run and phase-loss logic and the pitch.
- **Demo moment:** flip the "MSEDCL supply" switch on a model panel. The pump (a small DC pump into a bucket) starts and a judge's phone rings with the Marathi voice message.
- **Data/APIs:** none. A SIM card or Twilio trial for calls.
- **Differentiator vs existing products:** GSM "mobile motor starters" already sell in India (general knowledge, not checked in this research), so originality is low. Win on **automatic start when power arrives, stop at a set volume, and voice in Marathi**, not on remote on/off.
- **Main risk:** judges say "this already exists". Have the volume-budget and dry-run story ready. Use low voltage only on stage, with no mains wiring.
- **Infra angle:** not needed.

### 4. Kanda-Kosh: rot alarm for onion storage sheds
- **Pitch:** a ₹1,500 sensor node for the traditional onion storage shed (chawl). It tracks temperature, humidity and rot gases (MQ-135 / MQ-136 for ammonia and H₂S), turns on a ventilation fan when humidity spikes, and sends a **"sell this lot now"** alert before rot spreads through the stack.
- **Pain + evidence:**
  - Maharashtra's Onion Policy Committee head estimates **80–90 lakh tonnes** of onion spoil in storage and transport. Losses come from weight loss, rot and sprouting ([Deccan Herald](https://www.deccanherald.com/india/maharashtra/80-to-90-lakh-tonnes-of-onion-get-spoiled-during-storage-and-transportation-pasha-patel-3674351)).
  - In 2025, rain damaged stored onion in Pune and Lasalgaon. One grower lost about 50% ([FreshPlaza](https://www.freshplaza.com/asia/article/9768109/india-onion-growers-hit-by-storage-losses), [ThePrint](https://theprint.in/india/amid-price-slump-unseasonal-rains-double-headache-for-maharashtras-onion-farmers/2636620)).
- **Who cares:** supply-chain and post-harvest tracks. Nashik is Maharashtra's onion belt, so Mumbai judges will relate.
- **24h MVP:**
  - A: ESP32 + DHT22/SHT31 + MQ gas sensors + a 12 V fan.
  - B: firmware, a rot index, and fan control triggered by a humidity threshold.
  - C: an app showing which shed section is at risk, with an estimated rupee loss.
  - D: build a sealed box test rig and gather gas readings from fresh and rotting onions.
- **Demo moment:** drop a rotting onion into the sealed "mini-chawl". Within a minute the rot index turns red, the fan starts and a Marathi SMS arrives.
- **Data/APIs:** none. **Start rotting onions at home this week** so you have demo material.
- **Differentiator:** this targets cheap traditional sheds, not cold storage. It's post-harvest, which most teams skip.
- **Main risk:** MQ sensors respond to many gases. Present it as a *relative* trend alarm, not a chemical measurement.
- **Infra angle:** not needed.

### 5. Claim-Ready: crop-insurance mismatch check and evidence pack
- **Pitch:** a few weeks before the claim season, the app compares the farmer's land record (7/12 extract), the crop declared in e-Pik Pahani and the crop insured under PMFBY (the national crop-insurance scheme). It catches mismatches that get claims rejected. When a loss happens, it captures geotagged, timestamped photos offline, starts the intimation-deadline clock and pre-fills the complaint.
- **Pain + evidence:**
  - **4,30,443 PMFBY applications were rejected in Maharashtra in Kharif 2024**, up from 2.85 lakh. The government blamed "discrepancies" ([ThePrint](https://theprint.in/india/over-4-3-lakh-crop-insurance-applications-rejected-in-maharashtra-due-to-discrepancies-minister/2541626)).
  - The state ordered a re-review of claims rejected on **technical grounds** ([FPJ](https://www.freepressjournal.in/mumbai/maharashtra-govt-orders-fresh-review-of-rejected-crop-insurance-claims-in-chandrapur-and-wani-to-ensure-farmers-get-compensation)).
  - A Wada farmer was paid **₹230** for a crop loss ([Lokmat](https://www.lokmattimes.com/maharashtra/maharashtra-wada-farmer-receives-rs230-compensation-after-crop-loss-officials-blame-technical-glitch-a475/amp)).
  - The e-Pik Pahani app has had network and server failures, offline upload had to be added, and only 55.69% of Rabi crops were registered ([FPJ](https://www.freepressjournal.in/mumbai/maharashtra-introduces-offline-photo-upload-facility-to-ease-e-crop-registration-for-farmers-facing-connectivity-issues), [Lokmat](https://www.lokmattimes.com/national/deadline-for-rabi-e-pik-pahani-extended-to-march-31-maha-minister)).
- **Who cares:** the farmers'-empowerment track and govtech-minded judges.
- **24h MVP:**
  - A: an offline-first PWA or Android camera with GPS, a tamper-evident hash and plot-boundary check.
  - B: the rule engine for crop, area, season and name/spelling mismatches across the 3 documents.
  - C: a Marathi PDF claim pack and a deadline clock.
  - D: synthetic 7/12, Pahani and policy records with known mismatches, plus the pitch.
- **Demo moment:** load three documents. The app flags "**Pahani says soybean, policy says cotton**: this claim will be rejected", and shows the fix and the deadline.
- **Data/APIs:** no official APIs. Design around **files the user uploads or photographs** (OCR of 7/12 and the policy) and mock data. Don't promise a government integration.
- **Differentiator:** catches the problem *before* rejection, not after.
- **Main risk:** the exact PMFBY intimation rules (the 72-hour window and so on). Verify them on pmfby.gov.in before the pitch.
- **Infra angle:** not needed.

### 6. Beej-Sach: seed and fertiliser check that a copied QR code can't fool
- **Pitch:** each seed or fertiliser bag gets a scratch-off one-time code plus a printed QR. The server tracks scan counts and locations, so a **copied QR scanned in two districts** shows up immediately. The app also checks the dealer's licence and files a complaint to the taluka agriculture officer with photos.
- **Pain + evidence:**
  - Maharashtra raids on bogus seed and fertiliser dealers in 2025 led to 35 licences suspended or cancelled ([Lokmat](https://www.lokmattimes.com/national/strict-action-will-be-taken-against-sellers-of-bogus-seeds-and-fertilisers-maha-minister)).
  - A ₹52 lakh fake-seed seizure in Nagpur in 2026 ([Nagpur Today](https://www.nagpurtoday.in/fake-seed-racket-busted-in-nagpur-₹52-lakh-stock-seized/)).
  - The state plans **QR-based seed traceability** ([FPJ](https://www.freepressjournal.in/mumbai/maharashtra-to-formulate-comprehensive-seed-policy-to-prevent-losses-from-substandard-counterfeit-seeds)).
  - Policy analysts point out that **static QR codes can simply be copied onto fake packets** ([The Policy Edge](https://www.policyedge.in/p/making-indias-fight-against-counterfeit-farm-inputs-more-effective)). That gap is your pitch.
- **Who cares:** supply-chain and farmers'-empowerment tracks.
- **24h MVP:**
  - A and C: issuer portal plus farmer scan app.
  - B: clone detection (same code, more than one scan, far-apart locations, unusual timing).
  - D: printed demo packets, a fake dealer map and the pitch.
- **Demo moment:** a judge scans a genuine packet (green). You photocopy its QR and scan it "in Yavatmal". The app turns red with "**Cloned code: first scanned in Nashik 2 hours ago**".
- **Data/APIs:** none. Mock dealer-licence data.
- **Differentiator:** fixes the known weakness of static QR. Originality is medium because supply-chain QR apps are common, so lead with the clone-detection angle.
- **Main risk:** "who prints the codes?" Answer: it fits the Seeds Bill 2025 traceability portal as an add-on.
- **Infra angle:** not needed.

### 7. Ganna-Queue: public sugarcane cutting queue + FRP payment clock
- **Pitch:** sugarcane farmers wait, unable to see anything, for the mill to assign a cutting gang. Over-mature cane loses weight and sugar recovery. This app registers each plot (planting date, variety), estimates maturity, publishes the mill's cutting order as a **public queue** with SMS on your position, and runs the **14-day FRP payment clock** after delivery, with an auto-drafted complaint if payment is late. FRP is the minimum cane price mills must pay.
- **Pain + evidence:**
  - Cutting labour arrives late, and machines can't fill the gap ([ChiniMandi](https://www.chinimandi.com/?p=382682)).
  - Cane moved across the border to Karnataka mills, and price protests stalled harvesting ([Agro Spectrum](https://agrospectrumindia.com/news/112/32769/maharashtra-sugar-mills-struggle-as-cane-flows-into-karnataka-ahead-of-season.html), [Deccan Herald](https://www.deccanherald.com/india/karnataka/sugarcane-crushing-begins-farmers-breathe-sigh-of-relief-3799556)).
  - Maharashtra mills owed **₹119–175 crore in FRP arrears** going into the new season. The two figures come from different reports ([ChiniMandi](https://www.chinimandi.com/maharashtra-mills-owe-sugarcane-farmers-rs-119-crore-in-frp-arrears-as-new-crushing-season-begins/), [ChiniMandi](https://www.chinimandi.com/maharashtra-25-sugar-mills-yet-to-clear-frp-worth-rs-175-crore-to-farmers/)).
- **Who cares:** this is the closest fit to KIAAR and Sameerwadi, and to the supply-chain and biofuel tracks (cane feeds ethanol).
- **24h MVP:**
  - C: mill dashboard + farmer SMS/IVR.
  - D: maturity model (variety × age × season, with a rule-based ripeness score) and scheduling optimiser (maximise recovery, minimise gang travel).
  - B: the FRP clock and complaint generator.
  - A: optional handheld Brix meter (refractometer) input, or pair this with idea 1.
- **Demo moment:** move one plot up the queue unfairly, and the public queue log shows the jump with the reason field blank.
- **Data/APIs:** synthetic plots. Ask KIAAR mentors during the event for real variety and maturity figures.
- **Differentiator:** transparency for the farmer, not just mill ERP.
- **Main risk:** mills may not want a public queue. Pitch it as a cooperative-mill feature. **Pairs well with Kata-Sentinel** as a "cane fairness" bundle.
- **Infra angle:** not needed.

### 8. Spray-Safe: "don't spray now" advisor + banned-pesticide label check
- **Pitch:** a small wind and temperature unit (or forecast data) plus app rules: stop spraying in high wind, heat or a temperature inversion. Scan the pesticide label (OCR) and check it against the **banned or restricted list**. Clip a timer to the sprayer that logs exposure minutes and warns about missing protective gear.
- **Pain + evidence:**
  - The 2017 Yavatmal spraying deaths: 18 or more dead and **886 hospitalised** in 2017–18 ([Scroll](https://scroll.in/latest/852849/scroll_in), [Down To Earth](https://www.downtoearth.org.in/news/agriculture/yavatmal-farmers-fight-losing-battle-against-pesticide-poisoning-pin-hopes-on-swiss-court-hearing-92490)).
  - A linked insecticide was banned by notification on 29 Sep 2025 but is reportedly **still sold** ([Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Finsecticide-banned-after-farmers-deaths-continues-to-be-sold-expert-3851528)).
- **Who cares:** sustainable-cultivation and precision-agriculture tracks, and safety or health-impact judges.
- **24h MVP:**
  - A: cup anemometer (or a cheap one) + DHT22 on an ESP32.
  - B: spray-window rules + exposure timer.
  - C: label OCR + banned-list lookup in Marathi.
  - D: compile the CIB&RC banned list, prepare demo labels, write the pitch.
- **Demo moment:** hold the unit to a desk fan and the app goes red with "**Wind 18 km/h: spray drift, stop**". Then scan a mock label of a banned product.
- **Data/APIs:** the CIB&RC banned-pesticide list (public PDF, so pre-extract it). Open-Meteo for forecasts (no key needed).
- **Main risk:** OCR on crumpled labels. Allow barcode entry or manual search as a fallback.
- **Infra angle:** not needed.

### 9. Mitti-Strip: soil test results in bags and rupees
- **Pitch:** the farmer dips a cheap colour test strip (N, P, K, pH) in a soil-water mix. The phone camera reads the colour against a printed calibration card. The answer comes back as "**2 bags urea + 1 bag DAP, ₹X, apply on day Y**", using bags sold locally. No waiting months for a Soil Health Card.
- **Pain + evidence:**
  - Soil Health Card testing has lagged: 25 of 33 states/UTs met under 50% of targets in a 2017 review ([Down To Earth PDF](https://cdn.downtoearth.org.in/library/0.72619000_1485953463_soil-health-card-scheme.pdf)).
  - Urea-heavy subsidy policy drives overuse, and the cards have had limited measurable effect on fertiliser use ([ResearchSquare preprint](https://www.researchsquare.com/article/rs-10250021)).
  - "Nutrient optimisation" and "soil conservation" were problem themes last edition.
  - This evidence is older and more national than the others.
- **Who cares:** KIAAR does soil testing and agronomy, which is a direct fit.
- **24h MVP:**
  - A: a light box (uniform LED) for consistent photos.
  - B: colour calibration using card patches (white balance, then distance in Lab colour space).
  - C: the advice engine using ICAR fertiliser-dose rules, plus the app.
  - D: buy test kits this week and build the calibration set.
- **Demo moment:** two soil samples, two strips, two different rupee answers.
- **Main risk:** accuracy. Present it as a **screening test**, not lab-grade. Kits already exist (ICAR's Mridaparikshak), so your novelty is the phone reading plus the bags-and-rupees answer.
- **Infra angle:** not needed.

### 10. Doodh-Sach: milk adulterant screen at the collection centre
- **Pitch:** a low-cost rig at the village collection centre measures conductivity, density and temperature (and optionally optical turbidity). It flags milk whose fat and SNF (solids-not-fat) readings look normal but whose physical signature says powder, oil or detergent was added. Honest pourers are protected when the pooled milk is rejected.
- **Pain + evidence:**
  - Maharashtra FDA busts found adulterants used **specifically to inflate fat and SNF readings**, with collection centres involved ([india.com](https://www.india.com/news/india/detergent-in-your-milk-maharashtra-fda-makes-massive-crackdown-on-milk-adulteration-network-in-pune-8534099/amp/), [Deccan Herald](https://deccanherald.com/health/healthcare/explained-maharashtras-fake-milk-racket-how-is-it-made-health-risks-4084327)).
  - The state has deployed mobile testing labs ([Mumbai Live](https://www.mumbailive.com/en/civic/mobile-milk-labs-rolled-out-in-maharashtra-to-tackle-milk-adulteration-88988)).
  - Caveat: I found evidence of adulteration, **not** of collection-centre machines cheating farmers, so the "farmer harm" angle is my inference.
- **24h MVP:**
  - A: conductivity probe + load cell for density + DS18B20 temperature sensor.
  - B: anomaly model trained on samples spiked with water, milk powder or detergent at the venue.
  - C: centre dashboard.
  - D: sample preparation and the pitch.
- **Main risk:** wet chemistry in 24 hours on a stage. This has the weakest feasibility, so keep it as a reserve.
- **Infra angle:** not needed.

---

## Pick order

1. **Build Kata-Sentinel + Ganna-Queue as one "cane fairness" story** if your team leans hardware. It's sugarcane-centred, which suits KIAAR. It has a memorable tamper demo and the news evidence is strong. Fallback is **Raat-Pahara**, which has the strongest rupee numbers and the best visual.
2. **If you're mostly software:** go with Claim-Ready, or Beej-Sach (lowest build risk).
3. **Avoid Bijli-Aayi as your main idea** unless you can clearly beat the GSM starters already on the market.

**This week (from 14 Dec):**
- Confirm the event date and whether there's a problem-statement list for this edition, and mirror its wording.
- Order the parts (load cells + HX711, ESP32 ×2, ESP32-CAM, MQ sensors, SIM800L).
- Start rotting onions if you're doing Kanda-Kosh.
- Record a backup demo video once the core loop works.

**At the event:** plan for 3 jury rounds. Have the core loop working by round 2 and polish for round 3. Two features that work beat five that crash.

## What I couldn't verify

- **The 2026–27 edition:** no public page found. Dates, tracks, prize and judging criteria are unconfirmed. The details above come from news coverage of the 2025 and 2025–26 editions.
- **Evidence quality:** all evidence is from news and search snippets. I didn't fetch full pages, because page fetching was blocked. Some figures conflict (FRP arrears ₹119 cr vs ₹175 cr). Several news items have unclear dates.
- **Originality:** I didn't check GitHub for existing student repos for each idea. The note on existing GSM pump starters is from general knowledge.
