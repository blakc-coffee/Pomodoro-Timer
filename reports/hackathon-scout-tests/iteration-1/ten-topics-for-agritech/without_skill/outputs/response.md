# 10 agritech hackathon ideas for KJ Somaiya (24h, 4 people, hardware + software)

## First, what this hackathon seems to reward

- **Farmer contact counts.** The 2025–26 edition was run by KJSCE with the **K J Somaiya Institute of Applied Agricultural Research (KIAAR)**. Students went to farms first, and that fieldwork produced **26 problem statements**. The press coverage says judges looked for "technical strength and practical value". ([KJSCE](https://kjsce.somaiya.edu/en/view-media-coverage/1684), [Hans India](https://www.thehansindia.com/hans/education-careers/agritech-hackathon-202526-bridges-gap-between-farmers-and-engineers-1050017), [AgroSpectrum](https://agrospectrumindia.com/2026/02/17/somaiya-vidyavihar-universitys-agritech-hackathon-shows-how-technology-can-learn-directly-from-farmer.html))
- **The organisers' world is sugarcane and Maharashtra.** KIAAR does sugarcane research, and Godavari Biorefineries (a sugar and ethanol company) took part last year. An idea about cane, onion, dairy or drought in Maharashtra will mean more to these judges than a generic one.
- **Check your shortlist email for an official list of problem statements.** If you have to pick from a list, use the ideas below to choose and position one, not to replace it.
- **Call one farmer before the event.** A relative, a farmer on WhatsApp, or a KIAAR contact is enough. One real quote or photo on your first slide is worth more than another feature.

Each idea below gives the problem with evidence, the 24-hour build, the demo moment, and the main risk. Rough parts costs are my estimates from common Indian maker-store prices.

---

### 1. Onion storage (chawl) spoilage alarm
**Problem:** Onions rot inside the storage shed before anyone sees it. Junnar farmers reported up to **50% of stored onions damaged** after continuous rain this season ([FreshPlaza](https://www.freshplaza.com/article/9768109/india-onion-growers-hit-by-storage-losses/)). A 2026 design paper cites **40–45% storage wastage** ([arXiv 2601.10745](https://arxiv.org/abs/2601.10745)).
**Build in 24h:** An ESP32 with a DHT22 (temperature and humidity) and an MQ-135 or MQ-136 gas sensor, because rotting onions give off sulphur and ammonia gases. A relay switches an exhaust fan on when humidity or gas crosses a threshold. The farmer gets a Marathi SMS or WhatsApp alert ("Bay 2: gas rising, take out and sort the bottom layer"). A small dashboard shows each bay. Parts cost about ₹1,500–2,000.
**Demo:** Put a cut, rotting onion in a sealed box next to a fresh one. The gas line rises, the fan turns on, and a phone buzzes.
**Differentiate from existing work:** The arXiv design costs about ₹60–70k, and a startup (Godaam Sense) already sells a monitor. Pitch a **₹2k-per-chawl** version that a farmer can retrofit.
**Risk:** MQ sensors need roughly 20 minutes of warm-up and drift. Show the trend, not absolute ppm.

### 2. Cane "cut-to-crush" clock for sugar factories
**Problem:** Cut sugarcane loses sucrose and weight while it waits in the field or the factory queue ([Deccan Herald](https://www.deccanherald.com/amp/story/specials%2Frising-consumption-decaying-profits-indias-sugar-story-3308313)). Maharashtra cane area is down about 10% and recovery is expected to fall this season ([Free Press Journal](https://www.freepressjournal.in/pune/maharashtra-sugarcane-planting-slumps-raising-fears-of-shortage-in-2027-28)). Harvesting gangs, trucks and the factory gate are coordinated by phone calls.
**Build in 24h:** The harvest gang marks the cut time with one tap or a missed call, and the GPS location is logged. The factory dashboard shows each load's "hours since cut" and its estimated recovery loss, then reorders the gate queue and truck dispatch so the oldest cane goes first. Add a handheld refractometer or Brix entry so the factory can schedule which fields to harvest next by maturity.
**Demo:** Simulate 30 fields and 10 trucks. Compare FIFO dispatch with your scheduler and show the tonnes of sucrose saved.
**Why it fits:** It talks directly to KIAAR's sugarcane focus and to the biorefinery judges.
**Risk:** I could not find a clean published figure for loss per hour of delay. Present your decay curve as an assumption with a source, or ask KIAAR for one.

### 3. Cow-side mastitis tester for small dairies
**Problem:** A meta-analysis puts **subclinical mastitis** at about **46% of Indian dairy cows**. It causes no visible signs, but milk yield drops. One estimate attributes **₹4,365 crore** in losses to the subclinical form ([meta-analysis](https://agris.fao.org/search/en/records/65debdab63b8185d9ca95fa4), [ICAR epubs](https://epubs.icar.org.in/index.php/IJAnS/article/download/109239/43070/342597)).
**Build in 24h:** A milk electrical-conductivity probe (two stainless electrodes, AC excitation, ESP32 ADC) with a temperature sensor for compensation. Infected quarters have higher conductivity. The app records each cow and quarter, compares the four quarters against each other, and keeps a trend over days. It flags a cow for a CMT test or a vet visit.
**Demo:** Use saline-spiked milk to show a "bad quarter" against normal milk. The app turns that quarter red.
**Risk:** Conductivity alone is a screening tool, not a diagnosis. Say so in the pitch; judges will respect it.

### 4. Tanker-water budget for drought farms
**Problem:** Maharashtra declared **305 talukas drought-affected** in October 2026. Farmers in Ambegaon pay **up to ₹2,000 per tanker** to save onion crops ([Free Press Journal](https://www.freepressjournal.in/pune/pune-ambegaon-farmers-spend-up-to-2000-per-tanker-to-save-drying-onion-crops)). Grape growers fear 40% losses ([Down To Earth](https://www.downtoearth.org.in/agriculture/maharashtra-drought-grape-farmers-fear-40-losses-onion-growers-weigh-next-crop)).
**Build in 24h:** Two capacitive soil-moisture probes at different depths plus the Open-Meteo evapotranspiration forecast (free, no key needed). The tool tells the farmer how many litres each row needs, which day to irrigate, and how many tankers that means this week. A second mode helps decide which plot to save when water runs short (triage).
**Demo:** Probe in a dry pot versus a wet pot. The app says "Plot A: skip, Plot B: 3,200 L Thursday, total 1 tanker, saves ₹2,000".
**Risk:** Soil-moisture apps are common. Your edge is the tanker economics and the triage mode, so lead with those.

### 5. Grain moisture meter for fair price at sale
**Problem:** At procurement and with traders, farmers face price cuts or rejection for "too much moisture", measured on the buyer's meter. The farmer has no reading of their own. (This is a well-known pain point; I did not find a 2026 statistic for it, so get a farmer quote.)
**Build in 24h:** A capacitive moisture cell (a PCB or two plates in a cup), a load cell for a bulk-density correction, and a temperature sensor. Calibrate it against 3–4 samples you dry in a kitchen oven. The app shows moisture %, the expected deduction under published FAQ norms, and whether drying one more day pays off.
**Demo:** Dry rice or wheat against a water-soaked sample, side by side, with the live reading and the rupee difference.
**Risk:** Calibration takes time. Have one person start the oven-dried reference samples in hour 1.

### 6. Spray-safety band for pesticide applicators
**Problem:** Farm workers spray in heat and wind without protective equipment. In the 2017 Yavatmal (Vidarbha) cotton belt, poisonings during spraying killed several people. That figure is from memory of widely reported news; verify it before you put it on a slide.
**Build in 24h:** A wrist or backpack unit (ESP32 with anemometer, temperature and humidity sensors, and a buzzer). It gives a "Don't spray now" warning for high wind, drift risk or heat. It logs exposure minutes per worker and sends the farm owner a daily safety log. Optional: a PM or VOC sensor near the face.
**Demo:** A table fan acts as wind. The band buzzes and a red card appears in Marathi.
**Risk:** Keep the claims modest. It warns; it does not measure the dose.

### 7. Crop-insurance claim evidence kit (PMFBY)
**Problem:** Under PMFBY (the government crop insurance scheme), damage from localised calamities must be reported within **72 hours**. Claims then fail for lack of timestamped, geotagged evidence. Most farmers don't know the steps.
**Build in 24h:** An offline-first Android or PWA app. One button captures geotagged, timestamped photos of the plot boundary and the damage. It auto-fills the intimation details, starts a 72-hour countdown, and produces a PDF evidence pack. Voice prompts in Marathi.
**Demo:** A "Hailstorm happened" flow takes 90 seconds to produce the evidence pack.
**Hook:** You can mention that it could later connect to Farmer ID / AgriStack. Access to those APIs is restricted to authorised apps, so do not claim a live integration ([ICRISAT on AgriStack](https://issca.icrisat.org/scalable-solutions/digital-public-infrastructure-for-agriculture-agristack)).
**Risk:** Software-only, so the build is easy; the polish and the field story have to carry it.

### 8. Soil Health Card reader: card to a fertilizer dose in a sack count
**Problem:** Many farmers hold a Soil Health Card but cannot turn its N, P, K and micronutrient values into "how many bags of urea, DAP and MOP for my 1.5 acres of onion".
**Build in 24h:** Photograph the card, extract the values with OCR, then apply rule-based dose calculation from the card's own recommendations or state package-of-practices tables. Output a bag count and cost in Marathi audio, plus a comparison with what the farmer currently applies ("you are over-applying urea by ₹1,800").
**Demo:** A real card photo becomes a spoken answer in under 10 seconds.
**Risk:** OCR on crumpled cards fails. Keep a manual-entry fallback, and bring 3 sample cards.

### 9. Farm-gate guava and tomato sorter
**Problem:** In the NABCONS 2022 study, **guava (15.05%)** and **tomato (11.61%)** had the highest post-harvest losses among fruits and vegetables. Most guava loss happens on the farm (11.59%) ([PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2151371), [Global Agriculture](https://www.global-agriculture.com/india-region/indias-highest-post-harvest-losses-guava-and-tomato-among-the-worst-hit/)).
**Build in 24h:** A tray or chute with a load cell and a camera (or TCS34725 colour sensor) that grades fruit by ripeness and weight into "ship to far market / near market / process today". The app prints a crate label and recommends which buyer to send each crate to.
**Demo:** Ten tomatoes go through. Crates split into three lanes, with the rupee value per lane.
**Why it isn't a disease detector:** It is a **ripeness and logistics decision**, not a leaf-disease classifier. Keep the pitch on loss reduction.
**Risk:** Lighting. Build a small box with an LED ring.

### 10. Missed-call booking for shared machines and harvest labour
**Problem:** Small farmers wait for rotavators, harvesters and labour gangs at peak season. Booking runs on calls to middlemen. Government advisory has already gone voice/IVRS-first for non-smartphone users with Bharat-VISTAAR (155261) ([NITI Frontier Tech](https://frontiertech.niti.gov.in/story/how-bharat-vistaar-is-connecting-140m-farmers-to-smarter-agriculture/)).
**Build in 24h:** The farmer gives a missed call or uses an IVR menu ("press 1 for rotavator, 2 for labour"). The backend groups nearby requests by village and date so the machine owner gets one efficient route. The owner app shows the route and earnings. Use a Twilio or Exotel trial, or simulate the IVR in the browser.
**Demo:** Five "farmers" call from judges' phones, and the owner's route updates live.
**Risk:** The telephony trial may not work for Indian numbers. Build the simulated IVR first.

---

## How we'd choose
| If your team is… | Pick |
|---|---|
| Strong in embedded / ECE | 1 (onion chawl), 3 (mastitis), 5 (moisture) |
| Want to win the organisers' hearts | 2 (cane cut-to-crush) |
| Mostly software | 7 (PMFBY kit), 8 (Soil Health Card), 10 (IVR booking) |
| Want a showy demo | 1, 9 |

My shortlist: **#1 Onion chawl alarm** (cheap, reliable, very Maharashtra, with a striking demo) or **#2 Cane cut-to-crush** (best fit with KIAAR and Godavari). For a team of four, either can be built in 24 hours.

## 24-hour plan (works for any hardware idea)
- **Before the event:** Order sensors (Robu.in or Lamington Road), flash the ESP32 with a test sketch, prepare the pitch skeleton, and get one farmer quote or photo.
- **Hours 0–2:** Lock scope. Person A: hardware wiring. B: backend and database (Firebase or Supabase). C: app/dashboard in Marathi and English. D: calibration data, the pitch, and the business-cost slide.
- **Hours 2–12:** Hardware sends readings to the backend, which shows them live on the dashboard. Hard rule: hardware and dashboard connected end to end by hour 12.
- **Hours 12–18:** Alerts, Marathi voice/SMS, and the comparison numbers (rupees saved).
- **Hours 18–22:** Freeze features. Build a fallback: recorded video of the demo plus simulated data, in case Wi-Fi fails.
- **Hours 22–24:** Rehearse the pitch 3 times. Slide order: farmer problem (with quote), live demo, cost per farmer, how it scales.

## Caveats
- I could not find the 2026–27 problem-statement list or past winning projects. Check the shortlist mail and Somaiya's event page.
- Parts costs and some problem framings (#5, #6, #10) are my estimates or general knowledge, not sourced figures. Verify before putting numbers on slides.
- The last edition was 5–6 Feb 2026 ([event page](https://kjsce.somaiya.edu/en/view-events/2367/)). Confirm your dates and whether hardware kits are provided.
