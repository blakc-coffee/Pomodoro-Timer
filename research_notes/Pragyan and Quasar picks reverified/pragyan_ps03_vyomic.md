# Pragyan'27 Space Tech PS-03 (VyomIC): LEO maritime search-and-rescue beacon. Re-check of Thedal, alternatives and council scores

Researched 15 Dec 2026. The PS text comes from `sources/1847928_Space_Tech.txt`. The earlier Thedal entry comes from `research_notes/Problem statements per hackathon/ps_verified.json`.

## What the PS requires, and does Thedal meet every mandatory item?

### Takeaway
Thedal fits the PS's main technical items: beacon, SDR payload replica, Doppler positioning with uncertainty, drift prediction and an EKF that updates the search area. It is under-specified on three scored items:
- the **rescue interface** (an architecture that relays the alert and supports the rescue, such as an acknowledgement or a hand-off to the rescue centre),
- **cost and power** (10 points),
- the **deliverables paperwork** (circuit diagrams, bill of materials).

Its Doppler fix also cannot come from physical motion of a hand-moved rig. It has to be emulated, and the pitch must say so honestly.

### Cited Findings
- The sponsor is **AeroDome Technologies Private Limited (VYOMIC)**. The type is Hardware + Software. A real satellite is out of scope: "The LEO satellite receiver is simulated by a ground-based payload replica." — PS text, `sources/1847928_Space_Tech.txt`.
- Mandatory requirements in the PS:
  - **Beacon:** portable, battery-powered, with a microcontroller, "a location detection system" and a wireless link to the payload.
  - **Payload replica:** receives and decodes the transmission with an SDR or an equivalent RF receiver.
  - **Positioning:** GNSS at the beacon, "satellite-based Doppler measurements processed by the simulated LEO payload, or other innovative positioning techniques", with accuracy and uncertainty reported.
  - **Drift:** a model that "integrates ocean-current and wind data".
  - **Fusion:** "Combine multiple distress beacon observations with environmental data… Extended Kalman Filtering or Least Squares… Continuously update the estimated search area."
  - **Rescue interface:** "An architecture to transmit the distress signal and facilitate rescue."
  - **Outputs:** decoded message, position and velocity, predicted trajectory, search-area visualisation, accuracy and uncertainty.
  - Source: PS text.
- Deliverables: working beacon and payload replica; an RF transmit-receive-decode demo; a PVT/localisation demo with accuracy; drift, trajectory and search-area visualisation; and "Hardware architecture, circuit diagrams, bill of materials and source code." — PS text.
- Weights: working hardware 30, RF transmit/receive 20, location detection 20, drift 10, cost and power 10, innovation and LEO-PNT integration potential 10. — PS text.
- Thedal as recorded on 15 Dec: an ESP32 beacon with GNSS and a no-GNSS mode, an RTL-SDR "payload replica" on a moving rig that measures Doppler, an EKF that fuses passes with INCOIS currents and wind leeway, and a Leaflet search-box map. Parts were estimated at about ₹6k. Its own risk note: "Doppler from a hand-moved rig is tiny… so simulate pass geometry in software." — `ps_verified.json`.

### Inferences
- **Item-by-item check of Thedal:**

  | PS item | Thedal status |
  |---|---|
  | Beacon with MCU and location | Met (GNSS module plus a Doppler mode) |
  | SDR payload replica | Met (RTL-SDR) |
  | Signal decode | Met, but the message format must be specified |
  | Positioning with uncertainty | Met through the EKF covariance ellipse, but see the physics note below |
  | Drift with currents and wind | Met (INCOIS currents plus wind leeway) |
  | Multi-observation EKF with live search area | Met |
  | **Rescue interface** | **Weak:** only a map. Add an MRCC-style hand-off and a downlink acknowledgement to the beacon, as DAT-SG does (next section). |
  | **Cost and power (10 points)** | **Not addressed:** needs measured mA per state, battery hours and the BOM total |
  | Circuit diagrams, BOM, source | Not mentioned; easy to add |

- **Doppler physics (my own calculation, not from a source):**
  - A LEO satellite moving at about 7.5 km/s gives up to about ±10.8 kHz of Doppler at 433.92 MHz (v/c × f). At 865 MHz it is about ±21.6 kHz.
  - A rig swung by hand at about 2 m/s gives about 3 Hz at 433 MHz. That is far below the oscillator offset of a 1 ppm TCXO RTL-SDR, which is about 430 Hz.
  - So the fix must come from **hardware-in-the-loop Doppler emulation**. Software computes the pass geometry from a real TLE, and the beacon retunes its carrier along that Doppler curve.
  - An SX127x LoRa radio has a synthesiser step of about 61 Hz (32 MHz / 2^19), which is fine enough to do this.
  - The RTL-SDR then measures the received frequency per burst. The EKF/least-squares solver estimates position plus an unknown frequency bias, which is the same idea Argos/Kinéis use.
  - This is honest, demonstrable and scores on "location detection" and "LEO-PNT".
- **Do not transmit on 406.0–406.1 MHz** (the Cospas-Sarsat distress band), even at low power. Use a licence-exempt ISM band instead. My understanding is that 865–867 MHz is licence-exempt in India, but I did not open the exact Indian gazette notification; check it before the PPT.

### Gaps
- I could not open the Pragyan judging rubric beyond the PS weights. The rule book is in `sources/1847928_Rule_book.txt` and was not re-read for this question.
- I did not open the exact Indian licence-exempt band notification (865–867 MHz, 433 MHz).

## Who is VyomIC and what would they value?

### Takeaway
VyomIC (a brand of AeroDome Technologies, Chennai) is a pre-seed startup building India's first private **LEO positioning, navigation and timing (PNT) constellation**, an alternative to GPS that is designed to resist spoofing and jamming. It does not do IoT-over-satellite. It will value anything that shows **LEO-based positioning without GNSS**, honest error and uncertainty reporting, and a path to running on its own future payload. Thedal's GNSS-free Doppler fix is well aimed at this sponsor.

### Cited Findings
- VyomIC is building a satellite constellation to provide secure, high-precision PNT where GPS is lost. — [YourStory, Aug 2026](https://yourstory.com/2026/08/vyomic-satellite-constellation) (the article returned **HTTP 403**; the facts come from the search snippet and summary).
- Pre-seed of about $1.6M (₹14 cr), led by Speciale Invest, Sept 2025. — [Evertiq](https://evertiq.com/news/2025-09-25-vyomic-raises-16m-in-pre-seed-funding-led-by-speciale-invest); [Raksha Anirveda](https://raksha-anirveda.com/start-up-vyomic-plans-to-build-indias-first-private-global-satellite-constellation-raises-us-1-6-million-in-pre-seed-funding/)
- "Chennai-based VyomIC charts course for India's first private GPS constellation… high-precision PNT services." — [IDRW](https://idrw.org/chennai-based-vyomic-charts-course-for-indias-first-private-gps-constellation-revolutionizing-high-precision-pnt-services/); [tele.net](https://tele.net.in/vyomic-plans-private-gps-constellation-for-india/)
- A 2026 company presentation (search summary, not opened) lists these targets:
  - Oct 2026: "India's first privately built complete PNT payload"
  - 2027: first two satellites
  - 2028: an initial four-satellite constellation

  Source: [Geospatial World presentation by Lokesh Kabdal](https://geospatialworld.net/geointelligence/2026/presentations/day2/track1/s3/the-next-compass_lokesh-kabdal.pdf). The search summary says YourStory reports no published launch timeline, so these are plans, not confirmed dates.
- The PS itself gives 10 points to "Innovation and LEO-PNT integration potential". — PS text.

### Inferences
- VyomIC's engineers will probe the positioning maths: the Doppler/least-squares solution, the covariance, the effect of clock and frequency bias, and pass geometry. The best demo is a correct error ellipse that grows and shrinks honestly with pass geometry, plus a slide showing how VyomIC's own LEO-PNT signal could replace the emulated one.
- An "IoT over satellite" framing (Myriota-style modules) matches VyomIC's business less well than a positioning framing.

### Gaps
- I could not open the YourStory article (403). I found no VyomIC statement on maritime search and rescue specifically.

## Facts behind Thedal's evidence

### Takeaway
- **Cyclone Murasu (Nov 2026) is real**, and the "seven of nine dead" figure is correct. But the case is about a coastal capsize near Andhra Pradesh ports with mobile-phone contact before the capsize, not about a remote ocean with no communication. It argues more for **automatic capsize triggering and person-in-water drift** than for a GNSS-free fix.
- **ISRO DAT and DAT-SG already send alerts with an acknowledgement**, through a communication satellite to INMCC Bengaluru. Thedal must position itself as a complement, not a replacement.
- **INCOIS already runs SARAT, a leeway-based drift and search-area tool** (V2 launched Feb 2025). Thedal's drift box is therefore **not novel** and should integrate with or benchmark against SARAT. The new piece is updating the search area from repeated beacon observations.
- **"AIS-140" is wrong evidence:** it is a road-vehicle tracking standard. Remove it.

### Cited Findings
**Cyclone Murasu**
- Nine fishermen from Kasimedu (boat TN 02 MM 2584) left on 29 Oct 2026. Contact was cut at 3 pm on 3 Nov. The community complained to the Coast Guard and ministers and "heard nothing back". — [Deccan Chronicle, 4 Nov 2026](https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/nine-fishermen-from-chennai-missing-at-sea-amid-cyclone-murasu-2001601) (opened)
- The boats had sheltered at Andhra Pradesh ports. On 3 Nov the nine left Nizampatnam for Ramayapatnam "without informing authorities". The boat capsized and washed ashore at Kothapatnam beach. Seven of nine died and two were still missing on 6 Nov. The article does not mention a DAT or a beacon. — [Siasat/PTI, 6 Nov 2026](https://www.siasat.com/cyclone-murasu-7-of-9-missing-tn-fishermen-dead-says-cm-naidu-3570704/) (opened)
- The final phone call was at about 10:30 pm the night before landfall: the engine had failed and seawater was entering the boat. The crew called nearby boats and "capsized before help arrived". Families accused the boat owner and the Coast Guard of failing to ensure the crew's safety and said timely intervention could have saved them. The Fisheries Director said search and rescue began once the government learned of the disappearance (two helicopter sorties). — [DT Next](https://www.dtnext.in/news/tamilnadu/they-feared-for-their-lives-kin-in-chennai-recall-final-call-with-fishers-killed-by-cyclone-murasu) (opened)
- More coverage: [ThePrint](https://theprint.in/india/nine-fishermen-from-chennai-missing-at-sea-amid-cyclone-murasu/3090011/); [News On AIR](https://newsonair.gov.in/tamil-nadu-massive-hunt-launched-to-locate-missing-fishermen-during-cyclone-murasu/); [The South First](https://thesouthfirst.com/andhrapradesh/cyclone-murasu-proves-fatal-for-fishermen-four-bodies-wash-ashore-at-kothapatnam-coast/). The search summary says opposition leader Kanimozhi alleged a slow response, but I did not open that article.
- **Hans India:** only a tag page was found, headlined "5 TN fishermen found dead after Cyclone Murasu" — [Hans India tag](https://www.thehansindia.com/tags/tamil-nadu-fishermen-tragedy). I did not open a full Hans India article.

**ISRO DAT and DAT-SG**
- The original DAT has been operational since 2010, with "more than 20000" in use. DAT-SG sends an acknowledgement back to the fisherman and receives cyclone and tsunami warnings and Potential Fishing Zone information. Alerts go via "a communication satellite" to INMCC at ISTRAC Bengaluru and on to the Coast Guard's MRCCs. It was declared operational 24x7 on 15 Jan 2024. The page does not name the satellite or NavIC. — [ISRO DAT-SG page](https://www.isro.gov.in/ISRO_EN/Second_Generation_DistressAlertTransmitter.html) (opened)
- The NavIC link (a NavIC receiver module, the NavIC one-way messaging service, and a 220-bit user-defined message) comes only from search summaries of the [ICG-16 UNOOSA presentation](https://www.unoosa.org/documents/pdf/icg/2022/ICG16/WG-B/ICG16_WG-B_19c.pdf) and the [ICG-17 presentation](https://www.unoosa.org/documents/pdf/icg/2023/ICG-17/icg17_wgb_15.pdf). I did not open them.
- DAT-SG technology transfer through NSIL: [NSIL DAT-SG sheet](https://nsilindia.co.in/sites/default/files/u1/2.3%20Distress%20Alert%20Transmitter%20-%20DAT-SG.pdf) (not opened). The MCC at ISTRAC was confirmed to Parliament in March 2025: [Rajya Sabha answer](https://rsdebate.nic.in/bitstream/123456789/757538/1/PQ_267_13032025_U1733_p1217_p1217.pdf) (not opened).
- Tamil Nadu rollout: ISRO transponders on over 4,000 mechanised boats, out of a planned 4,997 at ₹18.01 crore (Dec 2022). — [Business Standard](https://www.business-standard.com/article/current-affairs/tn-launches-isro-developed-transponders-on-4-000-boats-to-help-fisherman-122123000898_1.html) (search snippet)

**Cospas-Sarsat Doppler**
- LEOSAR needs at least three bursts per pass for a Doppler fix, and each pass gives two candidate positions (A and B, a mirror ambiguity). MEOSAR location accuracy degrades when the beacon is moving. — search summaries of the [NOAA SARSAT MEOSAR page](https://www.sarsat.noaa.gov/meosar.html) and [Cospas-Sarsat G.007](https://sar.mot.go.th/document/4Non-IMO%20documents/G007-MAR-25-2022.pdf) (not opened).
- **I found no primary source for a "5 km" LEOSAR accuracy figure.** Do not quote one.
- Argos uses the same Doppler principle. Its location classes are: class 3 ≤150 m, class 2 150–350 m, class 1 350–1000 m, class 0 >1000 m. Kinéis quotes 200 m–1 km for static assets and uses a Kalman filter across satellites. — [Argos system](https://www.argos-system.org/support/users/) and [Kinéis native positioning](https://kineis.helpjuice.com/services-overview/native-positioning-service) (search summaries). The results summary also says Kinéis has entered India for low-data-rate IoT.

**INCOIS SARAT**
- Launched 2016 and used by the Indian Coast Guard. It is based on a leeway model, offers about 60 object types and uses an ensemble for uncertainty in position and time. It is driven by high-resolution ROMS currents and produces a map of the probable search area. — [India Science & Technology](https://indiascienceandtechnology.gov.in/technologies/search-and-rescue-aid-tool-sarat); [INCOIS technical report OMARS-TR-04-2022](https://incois.gov.in/documents/TechnicalReports/ESSO-INCOIS-OMARS-TR-04-2022.pdf) (search summary)
- **SARAT V2 (Feb 2025)** anchors the search area to the last known position, exports search areas digitally, and adds particle tracks and a mean trajectory. It runs at sarat.incois.gov.in/saratV2, with an Android app. A secondary summary says it forecasts up to 10 days. — [Science Reporter "SARAT-2"](https://sciencereporter.niscpr.res.in/home/article/1427); [Adda247](https://currentaffairs.adda247.com/incois-upgrades-sarat-for-enhanced-sea-rescue-operations/); [About SARAT](https://sarat.incois.gov.in/sarat/home.jsp)
- INCOIS ran SARAT for the drift of containers and debris from the Wan Hai 503 fire off Kerala in June 2025. — [Onmanorama](https://www.onmanorama.com/news/kerala/2025/06/10/kerala-coast-ship-fire-incois-response.amp.html)

**AIS-140 and marine AIS**
- **AIS-140** is the Automotive Industry Standard for vehicle tracking (GPS/IRNSS plus GSM). — [Wikipedia AIS-140](https://en.wikipedia.com/wiki/Automotive_Industry_Standard_140); [ARAI PDF](https://hmr.araiindia.com/Control/AIS/14201910518PMAIS-140.pdf)
- Marine AIS transponders are mandatory only above 20 m. Boats under 20 m are a tracking gap, and a transponder costs about ₹20k. — [Tribune](https://www.tribuneindia.com/news/nation/2l-fishing-boats-without-tracking-device-455135); [Tribune 2018: 2.2 lakh boats without trackers](https://www.tribuneindia.com/news/nation/10-years-after-26-11-2-2-lakh-boats-sans-tracking-devices/680893.html)
- The draft Merchant Shipping (Fishing Vessels) Rules 2026 list VHF, AIS, EPIRB and GMDSS "wherever applicable". — [Ministry of Ports, Shipping and Waterways draft](https://shipmin.gov.in/sites/default/files/Draft%20Merchant%20Shipping%20%28Fishing%20Vessels%29%20Rules%2C%202026.pdf) (not opened)

### Inferences
- **Rewrite Thedal's problem line.** The current line, "searches start from a last-known point hours old", is plausible but not shown by the Murasu coverage. A better line: "The Murasu boat capsized after an engine failure; the last contact was a phone call; two men are still missing days later. Survivors in the water drift differently from the hull."
- **Pitch Thedal as complementary to SARAT:** "SARAT forecasts from one last-known position. We continuously assimilate new beacon fixes (EKF or particle filter) and shrink the box." If possible, export the search box in a format SARAT/ICG can read, and show a side-by-side comparison with a SARAT run for the same start point.
- **Pitch Thedal as complementary to DAT-SG:** DAT-SG relays an alert via a geostationary-class communication satellite, and its position comes from the onboard receiver. Thedal adds a GNSS-independent LEO Doppler fallback and drift forecasting.

### Gaps
- I could not confirm whether INCOIS current and wind fields can be downloaded programmatically (ERDDAP/THREDDS/API). A public fallback such as Copernicus Marine or Open-Meteo marine was **not checked** in this session.
- I did not find whether the Murasu boat carried a DAT or transponder.
- The Kanimozhi criticism and the Hans India full article were not opened.

## Real complaints from fishermen

### Takeaway
There is documented evidence that distress transmitters go unused or untrained, get damaged in accidents, or are followed by late responses. The Coast Guard itself calls the missing low-cost DAT "the weakest link". I found no Reddit or X posts.

### Cited Findings
- Paradip, Odisha, July 2022: after two trawler fires, fishermen said they activated their DATs but the Coast Guard arrived late, so they used VHF to call nearby boats. Officials blamed lack of knowledge of how to operate the units and staff turnover, and noted that DATs get damaged in accidents. — [New Indian Express via the seasafetysouthasia group](https://groups.google.com/g/seasafetysouthasia/c/OTVWnfkMhUo) (opened)
- A Coast Guard publication says the lack of life-saving and communication gear, "including low cost Distress Alert Transmitter onboard fishing boats continues to be the weakest link in the SAR mechanism". — [ICG Safe Waters](https://indiancoastguard.gov.in/sites/default/files/2018042010555601116741FinalSafeWaters.pdf) (search summary)
- The Coast Guard urged fishermen to register their DATs after an unregistered alert reached Port Blair. — [Zee News](https://zeenews.india.com/india/icg-to-use-isros-distress-alert-transmitter-in-every-boat-to-save-lives-at-sea-2373401.html) (search summary)
- Six Thoothukudi fishermen were stranded about 60 nautical miles off Tiruchendur "without communicative devices" (date unknown). — [DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/fishers-set-sail-to-save-6-thoothukudi-fishermen-stranded-mid-sea-close-to-imbl-left-without-communicative-devices-813221)
- An older report says Tamil Nadu fishermen were still waiting to receive the DAT. — [DT Next](https://www.dtnext.in/amp/story/news/chennai/tamil-nadu-fishermen-yet-to-get-distress-alert-transmitter)
- Success cases exist: a DAT signal saved seven fishermen ([Hans India](https://www.thehansindia.com/news/national/signal-from-isro-coast-guard-transmitter-saved-7-fishermen-693752)), and an ISRO/ICG device saved nine sailors between India and the Maldives ([Zee News](https://zeenews.india.com/india/isro-icg-device-helps-save-9-sailors-stranded-at-sea-between-india-and-maldives-2400267)).
- After Cyclone Ockhi there were calls for early warning for deep-sea fishermen. — [The Quint](https://www.thequint.com/news/india/deepsea-fishermen-need-early-warning-after-cyclone-ockhi) (not opened)

### Inferences
- The strongest evidence points to **human factors**: manual activation, training and registration. This supports adding an **automatic capsize trigger** and a **self-test/health ping** to any concept.

### Gaps
- A `site:reddit.com` search returned no Reddit posts, and X was not reachable through search. No Kerala-specific complaint was found in this session.

## What a student team can demonstrate without a satellite

### Takeaway
No direct-to-satellite module is needed, and in India one is probably not legally usable. The best demo is:
- an ESP32 + SX127x LoRa (or CC1101) beacon in a licence-exempt band,
- an RTL-SDR or ADALM-Pluto "payload replica" on a Raspberry Pi,
- Doppler applied at the transmitter from real TLE pass geometry (hardware-in-the-loop),
- an EKF that solves position plus frequency bias.

Swarm is dead. Myriota's $199 kit includes a satellite simulator, but India authorisation is unknown, and India requires GMPCS licensing with traffic through an Indian gateway.

### Cited Findings
- **Swarm:** SpaceX halted new device sales in July 2023, announced the satellite sunset in September 2024, and service ended about March 2025 (sources differ between end 2024 and March 2025). — [TechCrunch](https://techcrunch.com/2023/07/20/spacexs-swarm-technologies-is-halting-new-device-sales); [Hackster "Death of a Satellite Swarm"](https://hackster.io/news/death-of-a-satellite-swarm-b5f6d52a1825); [Wikipedia](https://en.wikipedia.org/wiki/Swarm_Technologies)
- **Myriota:** the UltraLite Developer Kit costs $199 and includes an SDK, API, board, antenna and a satellite-simulator USB dongle. — [Myriota Dev Kit](https://myriota.com/myriota-dev-kit/) (search summary)
- **Lacuna Space** (LoRa-based): about 15 satellites (ESA, Nov 2025). In Feb 2026 it opened its "LoneWhisper" D2D technology to collaborators. **Sateliot** deployed five 6U CubeSats on 2 Oct 2026 (11 in total). **Astrocast:** no 2026 status found. — [ESA Connectivity](https://connectivity.esa.int/?p=25257); [SatNews Oct 2026](https://satnews.com/2026/10/03/sateliot-launches-five-alen-space-built-cubesats-for-draconis-5g-ntn-iot-mission/)
- Iridium 9604 module and dev kit became commercially available on 23 June 2026. — [CNX Software](https://www.cnx-software.com/2026/02/25/iridium-9604-3-in-1-iot-module-integrates-iridium-sbd-satellite-service-lte-m-cellular-connectivity-and-gnss-positioning/?amp=1&noamp=mobile)
- **Indian options:** Viasat and WiSig are testing a made-in-India Rel-17 NB-IoT NTN chipset, explicitly for maritime safety and disaster response (June 2026). — [TelecomTalk](https://telecomtalk.info/viasat-tests-made-in-india-satellite-iot-chipset-for-maritime-safety-and-disaster-response/1008662/); [SatNews](https://satnews.com/2026/06/15/global-convergence-viasat-and-indias-wisig-networks-begin-live-testing-of-5g-satellite-iot-chipset/)
- Nelco targets 2028 for commercial D2D in India. — [Outlook Business](https://www.outlookbusiness.com/corporate/tata-backed-nelco-targets-2028-for-direct-to-device-services-india-among-first-markets)
- **India regulation:** satellite IoT data needs a GMPCS authorisation. Licensees listed as of June 2025: Jio Satellite, OneWeb India, Starlink. Traffic must go through Indian gateways. Importing wireless equipment needs a DoT import licence. — [DoT GMPCS](https://www.eservices.dot.gov.in/gmpcs-global-mobile-personal-communication-satellite-service); [DoT import licence](https://eservices.dot.gov.in/import-license); [RCR Wireless](https://www.rcrwireless.com/20250506/asia-pacific/india-satcom) (search summaries)
- **Prior art for Doppler positioning:**
  - EKF-based LEO Doppler positioning with SDRs (Orbcomm, Iridium, Starlink) — [Farhangian & Landry, Sensors 2020](https://www.mdpi.com/1424-8220/20/20/5866)
  - Starlink positioning to about 10 m with six satellites — [Kassas et al., OSU](https://ece.osu.edu/sites/default/files/2022-09/Exploiting_Starlink_signals_for_navigation_first_results.pdf)
  - Accuracy of LEO Doppler navigation — [NAVI 2024](https://navi.ion.org/content/71/2/navi.649)
  - No student GitHub repo for "beacon + emulated LEO Doppler + drift" turned up in one search.

### Inferences
- **Hardware plan (about ₹6–9k):**
  - ESP32 + SX1276/SX1262 or CC1101, with a NEO-6M/M8N or NavIC-capable GNSS module, a Li-ion cell with a fuel gauge, and an IMU plus water/float switch for the auto-trigger.
  - RTL-SDR v3/v4 (TCXO) on a Raspberry Pi as the payload replica.
  - The team's ADALM-Pluto (if bought for Margin-Lens) could also act as payload or channel emulator.
- **Demo steps:** GNSS is unplugged. The software satellite pass from a real TLE drives the beacon's frequency offset per burst. The payload logs the measured frequency and time. Least-squares/EKF yields a fix with its 1-σ/95% ellipse, including the A/B mirror ambiguity, which a second simulated pass resolves. A truth table compares the fix with the known bench GNSS position.
- **Mesh value:** the beacon PC, the payload Pi and the MRCC dashboard sit on separate Tailscale nodes. This mirrors the real chain (satellite → ground station → mission control → rescue centre) and lets judges open the dashboard through `tailscale funnel`. It is genuine, not a gimmick.

### Gaps
- India availability and pricing of the Myriota, Lacuna, Astrocast and Sateliot kits are unconfirmed. Astrocast's 2026 status was not found.

## Alternatives and council scores

### Takeaway
Best option: **Thedal v2**, which is Thedal plus a capsize auto-trigger, a downlink acknowledgement and a rescue-centre hand-off. It keeps the LEO-PNT strength and fixes the weak rescue-interface, power and evidence points. Standalone alternatives score lower:
- **A. Kavizh** (capsize auto-trigger first): close second; it is effectively a different emphasis of the same build.
- **B. store-and-forward relay with acknowledgement:** safe but less novel.
- **C. LEO signal-of-opportunity self-locating beacon:** the sponsor's dream, but not feasible to demo reliably.
- **D. dashboard alone:** fails the hardware-weighted PS.

### Cited Findings (basis for scoring)
- 70 of 100 points go to hardware, RF and location; 10 to LEO-PNT innovation. — PS text
- SARAT already provides leeway drift and search boxes: [Science Reporter](https://sciencereporter.niscpr.res.in/home/article/1427)
- DAT-SG already does alert plus acknowledgement: [ISRO](https://www.isro.gov.in/ISRO_EN/Second_Generation_DistressAlertTransmitter.html)
- Manual DAT use fails in practice (untrained crews, units damaged in accidents): [Paradip report](https://groups.google.com/g/seasafetysouthasia/c/OTVWnfkMhUo)
- The Murasu boat capsized before help arrived: [DT Next](https://www.dtnext.in/news/tamilnadu/they-feared-for-their-lives-kin-in-chennai-recall-final-call-with-fishers-killed-by-cyclone-murasu)
- VyomIC's business is LEO PNT: [IDRW](https://idrw.org/chennai-based-vyomic-charts-course-for-indias-first-private-gps-constellation-revolutionizing-high-precision-pnt-services/)
- LEO SoOp positioning needs real satellite passes and research-grade SDR work: [Farhangian & Landry](https://www.mdpi.com/1424-8220/20/20/5866); [Kassas](https://ece.osu.edu/sites/default/files/2022-09/Exploiting_Starlink_signals_for_navigation_first_results.pdf)

### Inferences: candidate concepts

**T. Thedal v2 (current pick, revised).** Changes from the 15 Dec version:
1. Doppler comes from hardware-in-the-loop emulation driven by real TLEs. The EKF state is position, velocity and frequency bias. A second pass resolves the A/B ambiguity.
2. Drift is a leeway model on INCOIS (or fallback) currents and wind, assimilated with new fixes, and benchmarked against a SARAT V2 run.
3. **Rescue interface:** an MRCC-style dashboard with an alert queue, the search box exported as GeoJSON/KML, and a downlink acknowledgement to the beacon (an LED or buzzer, mirroring DAT-SG).
4. Measured power budget and BOM.
5. Optional capsize auto-trigger: IMU tilt above about 120° for more than 10 s, or the water contact closes. On trigger, the drift class switches from "boat" to "person in water".
6. Drop AIS-140 from the evidence.

**A. Kavizh: capsize-auto-trigger float-free beacon.**
- A float-free puck (IP67 box) that auto-fires on capsize/immersion with IMU + water + pressure fusion, with false-alarm rejection measured on a wave-tank or bucket rig.
- Location is GNSS plus emulated Doppler fallback, as in T. The drift model switches leeway class on separation.
- Evidence: Murasu capsize, Paradip non-use, DATs damaged in accidents.
- Weaker on LEO-PNT if Doppler is dropped, so keep it.

**B. Sagara-Relay: store-and-forward LEO relay with acknowledgement.**
- The beacon sends LoRa bursts. The "satellite" payload (a Pi + SX1262 on a pole or drone) is only "in view" during TLE-scheduled pass windows. It stores messages, forwards them to the ground station when a gateway is in view, and uplinks an acknowledgement back on the next pass.
- It shows the latency and pass-gap reality of LEO.
- Location is GNSS only, so the 20-point location item becomes ordinary.

**C. Swayam-Sthana: LEO signals-of-opportunity self-locating beacon.**
- An SDR on the beacon logs Doppler from real LEO downlinks (for example, Orbcomm at about 137 MHz) to fix itself without GNSS, then sends the fix.
- This matches VyomIC's mission exactly.
- It needs a sky view, real passes at demo time, SDR power on the beacon and research-grade signal processing. The online demo (18–24 Jan) and the Trichy venue make it risky. I did not verify which 137 MHz LEO signals are still active in Dec 2026.

**D. Kaval-Board: fleet beacon-health and rescue-coordination dashboard.**
- Daily beacon self-test pings, registration status, an alert triage queue and SARAT-style boxes.
- Mostly software, so it misses the PS's 30+20 hardware and RF points. Usable only as T's rescue-interface module.

### Council scores (1–10)

| Criterion | T. Thedal v2 | A. Kavizh | B. Sagara-Relay | C. Swayam-Sthana | D. Kaval-Board |
|---|---|---|---|---|---|
| Event judge | **9**: covers every PS row, including the rescue interface and power, once revised | **8**: covers all rows; weighting tilts to triggering, not positioning | **7**: strong RF and rescue interface, but GNSS-only location is ordinary on a 20-point item | **6**: positioning moves to the beacon, so the payload replica's "detect and process Doppler" role shrinks | **3**: no beacon or payload hardware; fails 50+ points |
| Sponsor (VyomIC) | **8**: GNSS-free LEO Doppler with honest covariance is VyomIC's language | **7**: keeps the Doppler fallback but the headline is safety hardware | **5**: comms relay, not PNT | **9**: exactly LEO-PNT at the user terminal | **4**: no PNT content |
| Feasibility | **7**: about ₹6–9k of common parts; Doppler emulation is software plus an SX127x retune; risk is getting EKF and ambiguity right by 18 Jan | **7**: adds IMU and waterproofing (cheap); needs a tank or bucket test | **8**: LoRa store-and-forward is well trodden | **3**: depends on live passes, SDR power and research-level DSP | **9**: software only |
| Originality | **7**: student SAR beacons are usually GPS + LoRa + map; emulated Doppler plus observation-updated drift is rare. Not 8, because SARAT and Argos-style Doppler already exist | **7**: auto-trigger EPIRBs exist commercially, but not cheap and tied to Indian person-in-water drift | **5**: store-and-forward demos are common | **9**: almost no student work | **4**: dashboards are the obvious answer |
| User evidence | **7**: Murasu, ICG "weakest link", Paradip, Thoothukudi; Murasu does not directly prove a GNSS gap | **8**: Murasu capsize before help, DATs damaged and unused in Paradip | **6**: DAT-SG already gives acknowledgements, so the gap is less clear | **5**: GNSS denial at sea for fishermen is not evidenced in found sources | **7**: registration and training failures are documented |
| Build-system fit | **8**: clean modules (beacon firmware, payload DSP + EKF, drift + dashboard); TLE simulator and recorded IQ let agents work before hardware; Tailscale mirrors satellite → mission control → rescue centre | **8**: same split, plus a sensor-fusion module | **8**: three nodes map naturally onto the mesh | **5**: hard to mock without real-pass IQ recordings; DSP bottleneck on one agent | **7**: easy split, but no hardware for the third person |
| **Total /60** | **46** | **45** | **39** | **37** | **34** |

### Recommendation (inference)
Keep **Thedal**, upgraded to v2 and folding in Kavizh's capsize auto-trigger as the "innovation" sub-feature:
- In the PPT, state outright that SARAT and DAT-SG exist and how Thedal plugs into both. Judges from VyomIC or ISRO-adjacent backgrounds will know them.
- Report positioning error as a measured distribution over many emulated passes (CEP50/95), not one lucky fix.
- Report battery life from measured current draw.

### Gaps
- I did not check whether 137 MHz LEO signals (Orbcomm, NOAA POES) are still transmitting in Dec 2026, which matters for C.
- No public student repos were searched on GitHub directly; the originality scores rest on one web search plus the earlier "fresh" note in `ps_verified.json`.
- The INCOIS data API is unverified (see above).
