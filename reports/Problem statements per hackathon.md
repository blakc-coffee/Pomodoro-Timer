# Forty verified builds for twenty hackathons

> **Update, 15 Dec 2026 (official pages checked):** 19 of 20 events were confirmed on their official pages; corrections are in [browser_verification.md](../research_notes/Problem%20statements%20per%20hackathon/browser_verification.md). Key changes: DeFy extended to 24 Dec; Hack-Nation's next batch closes 19 Dec; Pragyan's final moved to 20 Feb, and both Pragyan picks and Quasar's Dhoka-Dhwani did not fit the published statements and were replaced the same day (Thedal, Margin-Lens, Kampan-Power; Thud-Check now sits inside CompostIQ); BeachHack and Hackverse release their problem statements on site.

For the 20 Jan–Feb 2027 hackathons on the list (HackZ'26 excluded), our three-person team has a verified pair of problem statements for every event. Five AI judges (event judge, sponsor, feasibility, originality, user evidence) scored the candidates, a chair chose two per event, and a verifier then checked every pick against a single-prompt baseline and a cliché list. **The verifier changed 18 of the 40 picks in substance: 12 were sharpened, 1 was replaced by the council's runner-up and 5 were replaced by new ideas backed by web evidence.** The final slate tilts away from the defaults that any AI assistant suggests (smart irrigation, flood maps, scam detectors, elder-care chatbots, on-chain "immutability"). Instead it favours narrow, testable mechanisms tied to a named Indian user. Examples are a cane scale that tests itself with a dropped reference weight, a pharmacy-counter check against CDSCO drug alerts, question papers time-locked to a public randomness beacon, and a zero-knowledge proof that a fishing boat stayed in Indian waters. Every pick scored at least 3 out of 5 for buildability by our three-agent setup (Agent A specifies and integrates; B and C build modules against simulated data; the humans do hardware, field data and the pitch). The Tailscale mesh is part of the product in only three picks. Five weekends force a choice of one event each. The urgent work is this week: **DeFy'27 now closes 24 Dec (extended) and needs four to six members**, and Quasar (21 Dec), Inceptrix (24 Dec), BeachHack and the Quasar deck (25 Dec), Agri-Tech (27 Dec) and KAIROS and Hacksprint (28 Dec) all close before New Year. Two caveats run through everything. Nearly all event facts come from search summaries rather than official pages, and She Builds Tech 3.0 has already run, so its picks are for the next edition.

## A five-judge council and a strict verifier rewrote 18 of 40 picks

Selection ran in two passes. **In the first pass, five judge personas scored six or seven candidates per event from 1 to 10**, using only the event research notes:

- the **event judge** scored fit to tracks and rules;
- the **sponsor** asked whether the partner's tools or agenda did real work;
- the **feasibility** judge asked whether this exact trio could demo it in the time limit, given part lead times and API approvals;
- the **originality** critic penalised the genres Indian college panels see constantly;
- the **user-evidence** judge docked 2–3 points for unsourced pain and rewarded concrete users.

A chair averaged the five scores and adopted a judge's proposed variant only where it fixed a named weakness. The chair also applied overuse rules:

- A topic lives at one "home" event. It may reappear only at an event with no published tracks, and never in the same city or campus, or in an overlapping window.
- Chennai's six events each get distinct topics.

The chair warned that these rules leave **Hackcelerate with the weakest slate (two picks at 4.8)** and recommended going to Agri-Tech KJSCE in that window instead.

**In the second pass, a verifier tested all 40 picks** on four questions:

1. Would one plain AI prompt produce this idea? This was checked against each event's naive top-10, a universal top-20 and eight baseline-spotting rules, such as "location noun swap", "obvious local link", "Kaggle dataset as the core" and "weak blockchain justification".
2. Does it match the track's cliché list?
3. How buildable is it for the three agents, from 1 to 5?
4. Does the cited evidence still hold?

**Of the 40 council picks, 19 passed, 9 were borderline and 12 failed.** Final outcomes: 22 kept (3 with wording edits), 12 sharpened, 1 promoted and 5 new. No pick was blocked on approvals or manual UI work.

The changes follow a clear pattern: the failures were almost all the "obvious local link" mistake. The changes and the reasons for them:

**New ideas (5)**
- **Vellam Watch** (a Chennai flood map at KAIROS) became **Kazhivu-Trace**. It infers which pipe segment lets sewage into piped water from which homes turn bad, after deaths in Pallavaram in December 2024 followed ignored complaints ([The News Minute](https://www.thenewsminute.com/tamil-nadu/suspected-water-contamination-causes-3-deaths-in-chennais-pallavaram)).
- **Mumbai Waterlog Nowcaster** (ImpactHack) became **NSQ-Radar**, a model that ranks which drug makers to test next from CDSCO alerts.
- **Ottakku**, an elder-care companion at BeachHack and the naive She Builds answer, became **Joli-Kenni**. It checks overseas job offers against the scam-compound trafficking pattern, after 8 Malayalis were among 283 people rescued from Myanmar ([Asianet Newsable](https://newsable.asianetnews.com/kerala-news/8-keralites-among-283-rescued-from-human-trafficking-racket-in-myanmar-victims-share-ordeal-of-job-scams-anr-ssye72)).
- **Deposit Shield on-chain** (Hackverse) failed the weak-blockchain rule. It became **Vinaa-Lock**, which encrypts question papers to a future public randomness-beacon round. No single person holds the key, which gives the chain a real job ([Tribune/PTI](https://www.tribuneindia.com/news/india/tough-year-for-aspirants-amid-series-of-paper-leaks-cancelled-exams)).
- **Gig-Proof Credit** (DeFy) became **Thanga-Seettu Proof**, a Merkle-sum proof of liabilities for jewellers' gold savings schemes, after Trichy's Pranav Jewellers shut having collected about ₹100 crore ([DT Next](https://www.dtnext.in/news/tamilnadu/jewellery-chain-shuts-after-collecting-rs-100-cr-742598)).

**Promoted runner-up (1)**
- **Pani-Paavti** at Agri-Tech was smart irrigation plus a receipt, so it gave way to **Koyta Khata**. This is a ledger held by cane-cutter pairs against contractors inflating their debts, and it was the freshest idea in the whole set (originality 9).

**Sharpened picks (12): same topic, twist moved to the front**
- **Segregation Scorecard became Thud-Check.** It senses closed bags by drop sound and density instead of using a camera.
- **Dhoka-Dhwani** now tracks drift in the building's natural frequency, as evidence for tenants' disputes over BMC's C1 "dangerous" tag ([Free Press Journal](https://www.freepressjournal.in/mumbai/mumbaitenants-fighting-highly-dangerous-category-status)).
- **Drone Tripwire** now pins the hover point where payloads drop.
- **Aanai-Mesh** is now geophone-first.
- **Cell-Sentinel became Swap-Ledger BMS**, a signed abuse log that swap stations read before recharging a pack.
- **Mutta-Kaval** now plans a shed's heat response a day ahead.
- **APK-Sentry** now extracts the C2 endpoints and drafts the takedown report.
- **Kavach became Kavach Golden-Hour**, a post-fraud freeze kit.
- **Flaky-Test Court** now proves the polluter-victim pair by reproducing it.
- **Flight Recorder** now leads with context-gap attribution: which file the agent never read.
- **Vayu-Probe** now issues a depth-profiled permit signed by the contractor.
- **Saathi-Clinic** now adds follow-up check-ins on the treatment.

**Kept, with wording edits (3)**
- Patta-Watch dropped its optional chain anchor.
- JalAudit dropped its Tailscale line.
- Deposit Shield survives only at Inceptrix.

After verification, only two topics appear twice, both at events with no tracks:
- OTP-Access at HackIndia, plus a new web-first build at Hack-Nation.
- The CDSCO data at KAIROS, plus NSQ-Radar at ImpactHack.

## Final topic map: one hardware-capable pick per event wherever the tracks allow

| Event (dates, place) | Pick 1 | Pick 2 | Verification | Playbook |
|---|---|---|---|---|
| DeFy'27 (9–10 Jan final, VIT Chennai) | zk-Ellai: zero-knowledge proof that a boat stayed inside the IMBL (international maritime boundary line) | **Thanga-Seettu Proof**: proof of liabilities for gold savings schemes | Kept / New | [defy-27](./hackathon-playbooks/defy-27.md) |
| Ingenium Pragyan'27 (20 Feb final, NIT Trichy) | **Thedal**: Doppler-fix sea-rescue beacon (Space PS-03) | **Margin-Lens**: blind Eb/N0 estimator (Defence PS-01) | Replaced 15 Dec / Replaced 15 Dec | [ingenium-pragyan-27](./hackathon-playbooks/ingenium-pragyan-27.md) |
| KAIROS 2027 (22–24 Jan, Sathyabama Chennai) | Marunthu-Check: CDSCO batch alert at the pharmacy counter | **Kazhivu-Trace**: locating sewage ingress in piped water | Kept / New | [kairos-2027](./hackathon-playbooks/kairos-2027.md) |
| DevQuest 2027 (22–23 Jan, CMR Bengaluru) | JalAudit: tanker litres delivered vs billed | Fix-Escrow: CV-verified escrow for micro civic fixes | Kept / Kept | [devquest-2027](./hackathon-playbooks/devquest-2027.md) |
| Quasar 5.0 (23–24 Jan, Sion Mumbai) | **CompostIQ with Thud-Check intake** (PS02 Waste) | **Kampan-Power**: self-tuning truck vibration harvester (PS04) | Re-scoped / Replaced 15 Dec | [quasar-5](./hackathon-playbooks/quasar-5.md) |
| Agri-Tech KJSCE (28–29 Jan, Mumbai) | Kata-Sentinel: self-checking cane scale with a signed slip | **Koyta Khata**: cutter-pair debt ledger | Kept / Promoted | [agri-tech-kjsce](./hackathon-playbooks/agri-tech-kjsce.md) |
| Hackcelerate '27 (29–30 Jan, SRM Ramapuram) | Mismatch Pre-flight: EPF/ITR mismatch reconciler | Paisa-Wapas + AutoPay auditor | Kept / Kept | [hackcelerate-27](./hackathon-playbooks/hackcelerate-27.md) |
| Hackverse'27 (31 Jan–1 Feb, SRM Ramapuram) | Patta-Watch: Tamil alert on unexpected land transactions | **Vinaa-Lock**: time-locked question papers | Kept / New | [hackverse-27](./hackathon-playbooks/hackverse-27.md) |
| DeveloperWeek (online, 25 Jan–11 Feb) | **Agent Flight Recorder** on Databricks, context-gap | Agent ATC: leases and Podman sandboxes for parallel agents | Sharpened / Kept | [developerweek-2027](./hackathon-playbooks/developerweek-2027.md) |
| HackTitan (online, 2–4 Feb) | Migration Guard: SQL firewall for AI agents | **Flaky-Test Court**: proof by reproduction | Kept / Sharpened | [hacktitan](./hackathon-playbooks/hacktitan.md) |
| BeachHack S8 (5–7 Feb, Chavakkad) | Kadal-Kavalan: harbour-bar go/no-go and capsize SOS | **Joli-Kenni**: overseas job-trap checker | Kept / New | [beachhack-s8](./hackathon-playbooks/beachhack-s8.md) |
| Hacksprint 3.0 (5–6 Feb, KAHE Coimbatore) | **Aanai-Mesh**: geophone elephant footfall plus targeted calls | Vish-Path: antivenom stock and routing | Sharpened / Kept | [hacksprint-3](./hackathon-playbooks/hacksprint-3.md) |
| HackNexus'27 (5–6 Feb, KPRIET Coimbatore) | Modbus-Guard: PLC intrusion detection | **Vayu-Probe**: sewer pre-entry gas permit | Kept / Sharpened | [hacknexus-27](./hackathon-playbooks/hacknexus-27.md) |
| HackIndia Overdrive (11–12 Feb, Rasipuram) | **Mutta-Kaval**: day-ahead heat plan for layer sheds | OTP-Access: Android banking-app accessibility auditor | Sharpened / Kept | [hackindia-overdrive](./hackathon-playbooks/hackindia-overdrive.md) |
| ImpactHack 2027 (13–14 Feb, Bristol Mumbai hub) | Dust-Proof Lite: construction-dust attribution | **NSQ-Radar**: CDSCO failure-risk model | Kept / New | [impacthack-2027](./hackathon-playbooks/impacthack-2027.md) |
| HACK 2027 (18–19 Feb, SIMATS Chennai) | **APK-Sentry**: stealer-APK triage and C2 takedown pack | **Kavach Golden-Hour**: freeze-the-money kit | Sharpened / Sharpened | [hack-2027](./hackathon-playbooks/hack-2027.md) |
| Inceptrix 3.0 (19–20 Feb, JAIN Bengaluru) | Kere-Sentinel: satellite fish-kill early warning | Deposit Shield, chain-free | Kept / Kept | [inceptrix-3](./hackathon-playbooks/inceptrix-3.md) |
| MICROHACK'27 (from 25 Feb, Chennai) | CAN-Guard: IDS with voltage fingerprinting | **Swap-Ledger BMS** | Kept / Sharpened | [microhack-27](./hackathon-playbooks/microhack-27.md) |
| Hack-Nation 8 (27–28 Feb, online) | OTP-Access: web computer-use auditor | Bait-Listing Detector | Kept / Kept | [hack-nation](./hackathon-playbooks/hack-nation.md) |
| She Builds Tech (next edition, about Oct 2027) | Vaayana-Meter: Malayalam reading fluency | **Saathi-Clinic**: migrant triage with follow-through | Kept / Sharpened | [she-builds-tech](./hackathon-playbooks/she-builds-tech.md) |

Bold marks a pick that verification changed. All 20 playbooks are now written. Each has the full deck outline, the agent build split, a parts list, likely judge questions and risks, so the summaries below cover only the decisive submission and demo choices.

## How to submit and demo each pair at its event

The common thread is to show one hard thing working, measured, on our own hardware or data, framed in the event's own vocabulary. The per-event specifics follow, in event order.

### Early gates: DeFy and Pragyan reward depth on the physics and the cryptography

**DeFy'27** is Web3-only. Teams define their own problem, and Round 1 is judged on innovation, technical depth, feasibility, impact, scalability and effective use of Web3. There are 10 finalists per track, and the top 6 pitch ([Devpost](https://defy-27.devpost.com/); [Unstop](https://unstop.com/hackathons/defy27-vellore-institute-of-technology-vit-chennai-1806122)).

- **Pitch:** answer "why zk, why chain" in one sentence that a non-crypto judge accepts. The event brands itself "where Web3 meets Business", so close on user, adoption path and business model.
- **zk-Ellai demo:** a testnet-verified proof beside a blurred map, plus a failing track that publishes nothing.
- **Thanga-Seettu Proof demo:** a saver scans her passbook QR, and the sum check breaks when the jeweller hides liabilities.
- **Evidence:** about 425 Tamil Nadu fishermen arrested since June 2024 ([The News Minute](https://www.thenewsminute.com/tamil-nadu/sri-lanka-arrests-25-tamil-nadu-fishermen-for-allegedly-crossing-marine-boundary)), but the counts conflict, so cite one official figure.

**Ingenium Pragyan'27** has three fixed partner problem statements: Constelli's blind Eb/N0 estimator (Defence), VyomIC's LEO maritime search-and-rescue beacon (Space) and INTECH's LPBF failure detection (Industrial). Each team picks one. The PPT is due 31 Dec, a prototype at least 50% complete is shown online on 18–24 Jan, and the final is at NIT Trichy on 20 Feb ([Unstop](https://unstop.com/hackathons/ingenium-pragyan27-hardware-hackathon-national-institute-of-technology-nit-tiruchirappalli-1847928)).

- **Abstract:** quote the PS line by line and map each requirement to a feature.
- **Picks (replaced 15 Dec):** **Thedal** draws a search box from a GNSS-free Doppler fix plus INCOIS drift (Space PS-03; Cyclone Murasu evidence in the playbook). **Margin-Lens** is a blind Eb/N0 estimator with calibrated error bars on an ADALM-Pluto loopback (Defence PS-01).
- **Demo:** Thedal: GPS off, swing the 'satellite' rig past the beacon and show the ellipse and drift. Margin-Lens: a judge drags the noise slider and fires a gain step.

### 22–24 January: KAIROS, DevQuest and Quasar compete for one weekend

**KAIROS** is a 48-hour build scored out of 200 points with Gaussian Z-scores across panels and checkpoints, plus a technical "defence". AWS is optional but "adds technical depth" ([kairos2027.in/rules](https://www.kairos2027.in/rules); [kairos2027.in/tracks](https://www.kairos2027.in/tracks)).

- **Pacing:** submit a working proof of concept early, and show visible progress at every checkpoint.
- **AWS:** make every service do real work, and defend each in one sentence.
- **Marunthu-Check demo:** a real strip scan turns red and cites the exact alert line. CDSCO flagged 205 not-of-standard-quality samples in November 2025 alone ([IBTimes](https://www.ibtimes.co.in/cdsco-labs-flag-205-drug-samples-not-standard-quality-november-894458)).
- **Kazhivu-Trace demo:** five model tap jars, with the shared upstream segment ranked.
- **Fallback:** keep an offline SQLite mode in case AWS or the Wi-Fi fails.

**DevQuest** has three tracks (AI & Open Innovation, Web3, Hardware) and ideas are due 10 Jan. Its rules come from a single aggregator ([GeeksArray](https://geeksarray.com/blog/hackathons-for-students-dec-2026-jan-2027)).

- **Idea deck:** mirror the track name in the title, give one Bengaluru number, and lead JalAudit with measurement, not scheduling. Tanker loads hit ₹2,850 ([Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-water-crisis-scarcity-worsens-tanker-prices-surge-up-to-rs-2850-2913143)) against the Sanchari Cauvery cap ([The Week](https://www.theweek.in/news/india/2025/05/10/sanchari-cauvery-launched-to-curb-private-water-tanker-mafia-in-bengaluru.html)).
- **Fix-Escrow demo:** a reused fake photo is rejected and funds stay locked on-chain.
- **Before 10 Jan:** verify that resident welfare associations really pay contractors for micro-fixes.

**Quasar 5.0** has five fixed problem statements at ₹30k each.

- **Deck rules:** use the official PPT template, with references. The ban on AI-written content was not found on the official pages read on 15 Dec, so check the template. Entries are capped at 100 PPTs per PS, and PS01 and PS03 were already full on 11 Dec ([compostiq plan](https://raw.githubusercontent.com/Abhishek222983101/compostiq/main/docs/01-BUSINESS/HACKATHON-PLAN.md)).
- **Agents' role:** they may build the prototype, but must write no slide text.
- **PS02, CompostIQ with Thud-Check intake:** build every PS02 essential first; then a closed bag hiding a glass jar is rejected before weighing.
- **PS04, Kampan-Power:** the Vibration PS is truck vibration energy harvesting (3.3 V under 20 mA). The demo is a fixed-versus-self-tuning harvester under a 12–35 Hz sweep, then a ride-through timer. Dhoka-Dhwani was dropped.

### 28 January–1 February: Mumbai's Agri-Tech beats Chennai's weakest slate

**Agri-Tech KJSCE** wants an abstract plus a 5–7 minute unlisted video by 27 Dec. Hardware problem statements drop on 13 Jan and software ones on 26 Jan, and "only paid teams can claim a problem statement" ([official site](https://ecesa-agritech2027.vercel.app/)).

- **Kata-Sentinel:** the electronics-run panel and its Best Hardware award favour a live scale whose self-check fails when a judge presses a hidden trader remote. That is the trick a Washim gang actually used ([Devdiscourse](https://www.devdiscourse.com/article/headlines/1890819-maha-gang-which-cheated-farmers-by-manipulating-weighing-scale-busted)). Mid-season FRP dues reached ₹4,601 crore ([ChiniMandi](https://www.chinimandi.com/sugar-season-2025-26-farmers-in-maharashtra-await-rs-4601-crore-dues/)).
- **Koyta Khata:** serves roughly 12–12.5 lakh migrant cutters ([ChiniMandi](https://www.chinimandi.com/?p=382682)). Frame it as a cooperative-mill and harvest-labour feature, not as an attack on mills.

**Hackcelerate '27** is run by a Big Data & Cloud department.

- **Submission:** follow the official PPT template exactly, and have every member submit the same PDF, as in 2026 ([hackcelerate.org](https://www.hackcelerate.org/)).
- **Demo:** show a visible ingest–parse–join–rules pipeline with a deployed, login-protected link. Lead Paisa-Wapas with a rupee compensation counter running on a failed UPI debit.
- **Caveat:** both picks scored only 4.8.

**Hackverse'27** is on the same campus two days later.

- **Screening:** expect a 6–8 slide PPT round. Name a Chennai user and a news figure, such as the five people arrested for impersonating an 88-year-old to grab a ₹4 crore plot ([DT Next](https://www.dtnext.in/amp/story/news/chennai/gender-neutral-name-of-land-owner-helps-police-uncover-land-grabbers-fraud-5-held-750069)).
- **Patta-Watch demo:** two EC uploads, a flagged sale deed and a Tamil call ringing.
- **Vinaa-Lock demo:** decryption fails until the beacon round, then the paper prints.
- **Rule:** never reuse a Hackcelerate topic, because the same faculty may judge both.

### The online cluster: sponsor judges decide DeveloperWeek and Hack-Nation

**DeveloperWeek** runs two judging rounds. A general panel picks the Overall winner, then each sponsor (Crusoe, Databricks, Spotify, Red Hat, MESCIUS) judges only its own challenge, worth about $1K each ([Devpost](https://developerweek-2027-hackathon.devpost.com/)).

- **Submission:** a video under 3 minutes that shows the failure in the first 20 seconds, a public repo, sponsor products named in the architecture, and a disclosure that three humans directed three AI agents.
- **New-work rule:** write no code before 25 Jan. File a W-8BEN to avoid 30% withholding.
- **Evidence:** the Replit incident that wiped SaaStr's production database anchors both this event and HackTitan ([The Register](https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783); [Fortune](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)).
- **Tailscale:** here the mesh is the product. Agent ATC runs a real three-city agent fleet with ACL-scoped leases and a Funnel radar.

**HackTitan** has Databases and DevOps tags and no official page. Its organiser "IWU" is unidentified ([startupgrantsindia](https://www.startupgrantsindia.com/competitions/hacktitan)).

- **Migration Guard demo:** replay the Replit incident, with the proxy blocking `DELETE FROM executives` and showing the 1,206 rows saved.
- **Flaky-Test Court demo:** reproduce the polluter order 10 times out of 10 before opening the quarantine PR.
- **Separation from DeveloperWeek:** keep the repos separate, and keep the SQL kill switch out of DeveloperWeek.
- **Go/no-go:** invest nothing until a real organiser and rules page appear. If none exists by 30 Jan, drop the event.

**Hack-Nation** requires every team to build for one sponsor challenge, and those challenges are still unannounced. Entry is selective: about 2,000 of 5,500 applicants were accepted in 2026 ([hack-nation.ai](https://hack-nation.ai/hackathon); [startupgrantsindia](https://www.startupgrantsindia.com/global-ai-hackathon)).

- **Now:** apply early with a devtools portfolio.
- **Hour 0:** pick the challenge whose API does the core job.
- **Submission:** a demo video, a tech video, a one-page report and a repo.
- **Reuse:** the OTP-Access build must be new web-first code, not the HackIndia Android version.

### 5–7 February: BeachHack if a fourth member joins, otherwise Hacksprint

**BeachHack S8** requires **exactly four members**. It screens on the application and deck alone, and the final is a 7-minute pitch-plus-demo with 3 minutes of Q&A ([Unstop](https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192/amp)).

- **Kadal-Kavalan** matches the Earth Systems track ("fisheries, floods, erosion, early warning") almost word for word. It drew the highest council mean of all 20 events (8.6), anchored on 469 fishermen dead and 160 missing in 11 years ([Daily Pioneer](https://dailypioneer.com/news/469-fishermen-dead--160-missing-in-11-years-off-kerala-coast--govt-469-fishermen-dead--160-missing-in-11-years-off-kerala-coast--govt)). Demo it by tipping the boat box in a sea-water tub.
- **Joli-Kenni** fits The Trust Layer. It must say "not verified", never "safe", following NORKA's warning that visa-on-arrival entrants cannot legally work ([South First](https://thesouthfirst.com/keralam/lured-and-trapped-keralites-warned-against-trafficking-syndicates-in-southeast-asia/)).

**Hacksprint 3.0** judges on "functionality" among its six criteria, so a broken demo costs points directly. The idea PPT closes 28 Dec ([Devfolio](https://hacksprint-3.devfolio.co/overview)).

- **Aanai-Mesh:** lead with the geophone and household-targeted calls. Rangers say broadcast SMS alerts "often backfired" ([DT Next/PTI](https://www.dtnext.in/news/tamilnadu/coimbatore-forest-officials-turn-to-ai-to-curb-rising-elephant-raids-851248)). Say plainly that you have no real elephant seismic data.
- **Vish-Path:** draws on Tamil Nadu's 15,837 snakebite cases in 2025 ([DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/snakebite-deaths-have-decreased-says-minister-k-g-arunraj)). Its demo shows a caller routed past a PHC with zero stock.

**HackNexus'27** is a 24-hour fallback that charges ₹599 per person against a ₹20K+ prize ([Unstop](https://unstop.com/hackathons/hacknexus27-kpr-institution-of-engineering-and-technology-1825823)).

- **Modbus-Guard:** an AI&DS panel rewards the physical conveyor holding its speed while the alert names the rogue IP.
- **Vayu-Probe:** stays borderline unless the depth profile and contractor-signed permit lead the pitch. Both picks still lack a sourced incident.

### 11–20 February: HackIndia, ImpactHack, HACK 2027 and Inceptrix

**HackIndia Overdrive** is free, with shortlisted entry. Registration closes 10 Feb ([hackindia.org](https://hackindia.org/2027/hackindia-chennai-overdrive-2027)). Expect the network's Spark 9 rubric: technical depth 30, demo 25, problem–solution fit 25, innovation 20 ([HackIndia recap](https://hackindia.org/news/hackindia-spark-9-chennai-recap-winners-2026)).

- **Registration:** register in early January.
- **Architecture:** show the thermal model and optimiser in the diagram.
- **Mutta-Kaval demo:** the agent pre-cools a model shed before the simulated peak, while a threshold controller fails. Tie it to the roughly 90 lakh birds lost to heat ([DT Next](https://www.dtnext.in/news/tamilnadu/heavy-summer-showers-revive-egg-production-affected-due-to-intense-heat-787050)).

**ImpactHack** publishes no tracks. Sponsors set challenges on the day, and sponsor judges sit on the panel ([prospectus](https://raw.githubusercontent.com/vickyvicky122/TBC/main/data/impact-hack-prospectus.txt)).

- **Approach:** bend one prepared core to a sponsor track.
- **Evaluation:** show a baseline, a held-out test and limits. NSQ-Radar trains on 2024 alerts and ranks 2025 makers against random sampling.
- **Framing:** use "inspection prioritisation" language, not causation.
- **Eligibility:** confirm that non-Bristol students may join the Mumbai hub.

**HACK 2027** publishes official problem statements around 1 Jan and runs an online round from 1 to 20 Jan, with App Development and Cybersecurity tracks ([hack2027.in](https://hack2027.in/)).

- **PPT:** put the PS ID on slide 1.
- **APK-Sentry demo:** use a harmless look-alike APK, and never query attacker endpoints. The demo answers in Tamil that `challan.apk` forwards OTPs to a named Telegram bot ([DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/thanjavur-farmer-loses-rs-125-lakh-to-rto-challan-scam)).
- **Kavach Golden-Hour demo:** assemble three UTRs and a pre-filled NCRP form in under a minute. It builds on the 1930 system's ₹8,189 crore saved ([Asianet/Rajya Sabha](https://newsable.asianetnews.com/amp/gallery/india/cyber-crime-controls-prevent-rs-8189-crore-loss-since-2021-govt-in-rajya-sabha-rncuib2)) and the 70–80% success rate within two hours ([inkl/TOI](https://www.inkl.com/news/cyber-conned-don-t-miss-golden-hour)).

**Inceptrix 3.0** needs **4–5 members including at least one woman**. Round 1 is free and double-blind, and closes 24 Dec ([inceptrix.in](https://inceptrix.in/)).

- **Round 1 deck:** no names or logos.
- **Kere-Sentinel demo:** a satellite backtest, not a dissolved-oxygen claim, replaying Doddagubbi's November 2025 kill ([Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fafter-fish-kill-birds-drop-dead-at-bengalurus-doddagubbi-lake-3810326)) and Gangashetty's kill after a ₹4 crore revival ([News Karnataka](https://newskarnataka.com/bengaluru/gangashetty-lake-suffers-fishkills-two-years-after-%e2%82%b94-crore-revival/13082025/)).
- **Deposit Shield:** lead with the photo diff, not the rental-app frame.

### Late February and beyond: MICROHACK, then She Builds Tech's next edition

**MICROHACK'27** publishes two automotive problem statements: an intelligent EV BMS, and a secure ECU with an in-vehicle IDS ([microhack27.github.io](https://microhack27.github.io/)).

- **What judges reward:** fidelity to the PS wording, a physical bench, a model running on the MCU, and named Microchip parts.
- **CAN-Guard:** use the HCRL timing dataset only as a baseline, and lead with voltage fingerprinting.
- **Swap-Ledger BMS:** use a simulated pack, not Li-ion cells. Ground it in Battery Smart's 1,500+ stations and station fires ([Inc42](https://inc42.com/features/inside-battery-smarts-playbook-for-building-battery-swapping-network-across-50-cities/); [YourStory](https://yourstory.com/hindi/battery-smart-swapping-station-fire-delhi-electric-vehicles-safety-quality)).

**She Builds Tech 3.0 already ran on 16–17 Oct 2026** ([HappeningsAroundMe](https://happeningsaroundme.in/event/kochi-she-builds-tech-30)). The picks target the next edition. Teams there are all-women, 2–4 members, and the top 20 enter pre-incubation ([KSUM](https://shebuildstech.startupmission.in/)).

- **Vaayana-Meter:** pitch a business-to-government route.
- **Saathi-Clinic:** 64.8% of 353 surveyed migrants named language as their top healthcare barrier ([JSWEP via DOAJ](https://doaj.org/article/5ecdc8d035f14dcdbbff888418c480bc)). Keep it to intake and logistics, to avoid medical liability.

## One event per window: five clashes shape the season

| Window | Competing events | Choose | Why |
|---|---|---|---|
| 22–24 Jan | KAIROS / DevQuest / Quasar | **KAIROS** | Strongest pair (council means 8.2 and a new idea). Quasar only if the deck is in and the team pairs it with Agri-Tech in one Mumbai trip (22–30 Jan) |
| 28–30 Jan | Agri-Tech KJSCE / Hackcelerate | **Agri-Tech** | 7.4 and 6.2 vs 4.8 and 4.8. Hackcelerate also runs into Hackverse on the same campus |
| 5–7 Feb | BeachHack / Hacksprint / HackNexus | **BeachHack** if exactly 4 members, else **Hacksprint** | Highest mean of all events (8.6) vs 8.0. HackNexus only if Hacksprint does not shortlist on 4 Jan |
| 18–20 Feb | HACK 2027 / Inceptrix | **HACK 2027** unless the team is 4–5 with a woman | The trio fits HACK 2027; Inceptrix pays more (₹2.5L) |
| 25 Jan–11 Feb online | DeveloperWeek with HackTitan inside it | Both, with separate topics and repos | HackTitan only if its legitimacy is confirmed |

Three softer collisions also need planning:

- **DeFy's 9–10 Jan final** falls inside Pragyan's hardware build. zk-Ellai is software-only, so the hardware builder stays on Pragyan.
- **HackIndia (11–12 Feb) into ImpactHack in Mumbai (13–14 Feb)** is punishing travel, so choose one.
- **MICROHACK's 36 hours from 25 Feb** run straight into Hack-Nation on 27–28 Feb.

A realistic full path is:

1. DeFy (if a fourth member joins), 9–10 Jan
2. Pragyan online demo 18–24 Jan; final 20 Feb
3. KAIROS, 22–24 Jan
4. Agri-Tech, 28–29 Jan
5. Hackverse, 31 Jan–1 Feb
6. DeveloperWeek and HackTitan online, alongside the in-person events
7. BeachHack or Hacksprint, 5–7 Feb
8. HackIndia, 11–12 Feb
9. HACK 2027 or Inceptrix, 18–20 Feb
10. MICROHACK, from 25 Feb
11. Hack-Nation, 27–28 Feb

**One fourth member who is a woman unlocks Inceptrix, BeachHack and possibly DeFy at once.**

## Deadline-ordered action list from 15 December

| Date | Action |
|---|---|
| **Today, 15 Dec** | **DeFy:** confirmed closing 24 Dec, 11:59 PM, with 4–6 members. Submit zk-Ellai only if a fourth member joins. **Hack-Nation:** apply before 19 Dec, 1:29 PM. **Recruit a fourth member, ideally a woman.** **Pragyan:** choose Thedal or Margin-Lens and order an RTL-SDR or an ADALM-Pluto. Order the u-blox M8T, SX1276 LoRa, MCP2515 (with spares), INA226, HX711 and an A7670/SIM7600 modem. Apply for Bhashini and Sarvam keys |
| 20 Dec | Decide Quasar vs KAIROS for 22–24 Jan |
| 21 Dec | Quasar registration closes |
| 22 Dec | Inceptrix: drop it if no woman has joined |
| 24 Dec | Inceptrix Round 1 by 5 PM: Kere-Sentinel and Deposit Shield, anonymous deck. DeFy Round 1 by 11:59 PM |
| 25 Dec | Quasar PPT on the official template (PS02 CompostIQ or PS04 Kampan-Power). BeachHack application and deck (exactly 4 members) |
| 27 Dec | Agri-Tech abstract plus 5–7 minute video. Submit the Hacksprint PPT a day early |
| 28 Dec | KAIROS Round 0. Hacksprint idea PPT closes |
| 20–30 Dec | Quasar online 5-minute PPT round |
| 31 Dec | Pragyan abstract, quoting the released PS |
| ~1 Jan | HACK 2027 problem statements released: re-map APK-Sentry and Kavach Golden-Hour |
| Early Jan | Register for HackIndia. Email ImpactHack about Mumbai-hub eligibility. Apply to Hack-Nation by mid-January |
| 4 Jan | KAIROS online POC round (Internshala, unverified). Hacksprint shortlist |
| 9 Jan | Inceptrix shortlist after the 1–9 Jan double-blind review |
| 9–10 Jan | DeFy final |
| 10 Jan | DevQuest ideas due. Two Ellai boards (ESP32, GNSS, IMU, LoRa) built |
| 13 Jan | KJSCE hardware PS drop: re-map Kata-Sentinel |
| ~15 Jan | Hackverse registration (treat 15 Jan as binding). Hackcelerate template PPT (unverified date) |
| 18–20 Jan | HACK 2027 online round (submit by 18 Jan) |
| 18–24 Jan | Pragyan online demo of a prototype at least 50% complete |
| 22–23 Jan | MICROHACK registration (23 Jan binding) |
| 25 Jan | DeveloperWeek opens: read the sponsor briefs, file the W-8BEN, start coding |
| 24–26 Jan | HackNexus registration closes on 26 Jan. Register by 24 Jan, and only if Hacksprint did not shortlist the team. KJSCE software PS drop on 26 Jan |
| Late Jan, by 30 Jan | Re-check ImpactHack tracks. HackTitan: confirm a real organiser and Devpost page, or drop it |
| 10 Feb | DeveloperWeek submission (deadline 11 Feb, 11:30 PM IST). HackIndia registration closes |
| 20 Feb | Pragyan final, NIT Trichy |

## Open evidence gaps and unverified event facts

**Several picks still rest on unsourced or second-hand pain.** Before each deck, the team should collect:

- the BMC bulk-generator threshold (Thud-Check);
- sewer-death figures from a Parliament answer or the Safai Karmachari Andolan (Vayu-Probe);
- any Indian ICS or Modbus incident (Modbus-Guard);
- ASER or NIPUN Malayalam reading figures (Vaayana-Meter);
- a flakiness-rate source from a Google or GitHub engineering blog (Flaky-Test Court);
- proof that RWAs pay for micro-fixes (Fix-Escrow);
- Mumbai AQI episodes and BMC's construction-dust guidelines (Dust-Proof);
- an India-specific CAN attack (CAN-Guard);
- original r/bangalorerentals thread links (Bait-Listing);
- a count of deposit losses (Deposit Shield);
- the primary source for OTP-Access's accessibility-barrier figures, which the notes cite without a link;
- rejection counts for EPF/ITR mismatches, and scale data for failed UPI debits (Hackcelerate's pair).

Other gaps cut deeper:

- **Data access is unchecked:** eMigrate's licensed-agent list (Joli-Kenni), INCOIS forecasts (Kadal-Kavalan), TNREGINET encumbrance certificates behind a CAPTCHA (Patta-Watch), and whether a government fisher-transponder scheme already exists (Kadal-Kavalan and zk-Ellai).
- **Phone ownership and literacy among cane-cutter pairs are unverified**, and the team has no Marathi speaker for Koyta Khata.
- **Fisher-arrest counts conflict:** 425 vs 235 vs 119.

**The event facts are softer still**, because every official page was read through search summaries, not fetched:

- **Fixed statements still unread:** Pragyan's partner problem statements, Quasar's Vibration PS text, and HACK 2027's official list (due around 1 Jan) are all unread. The picks must be re-mapped once they are.
- **DeFy:** the deadline (15 vs 24 Dec) and team size (4–6) conflict.
- **KAIROS:** tracks (one vs five), Round 0 content (idea vs working POC) and the names of the six judging criteria are unknown.
- **Agri-Tech:** "only paid teams" contradicts "free".
- **Quasar:** the deadline comes from one competing team's repo (21/25 Dec vs 31 Dec on a listing), and it is unclear whether pre-built hardware is allowed.
- **DevQuest:** its rules come from a single aggregator.
- **Hackverse:** five of seven tracks and its link to Texus 2027 are unconfirmed.
- **Hackcelerate:** has no published 2027 criteria or deadline.
- **MICROHACK:** the host college (Easwari is unconfirmed) and the deadline (23 Jan vs 25 Feb) are uncertain.
- **HackTitan:** no official page; the organiser is unidentified; the prize is $10K vs ₹9.3L.
- **ImpactHack:** eligibility, team size and tracks are unknown.
- **Hack-Nation:** challenges and the application deadline are unknown.
- **DeveloperWeek:** sponsor briefs are unpublished until January, and Spotify's is entirely unknown.
- **Shortlist sizes and team sizes:** HACK 2027's shortlist is 60 vs 75, and its team size 2–4 vs 3–4. Hacksprint's team size and fee are unresolved.
- **BeachHack:** the credit sponsors and judging weights are unnamed.
- **She Builds Tech:** only one stale-looking page suggests 3.0 is still open.

## Conclusion

The verification pass shows how easily the obvious local link gets mistaken for originality. Elephants in Coimbatore, floods in Chennai and Mumbai, poultry in Namakkal and scam detectors in Chennai were exactly the picks a five-judge council rated well and a baseline check then rejected. The fix was rarely a new topic. Usually it meant **moving the hard, testable mechanism to the front**: a geophone instead of a camera, frequency drift instead of a tilt alarm, the golden-hour freeze instead of detection, a public beacon instead of "immutability". The team should apply the same discipline to any event that appears later, asking whether one prompt would produce the idea before asking whether judges would like it.

The binding constraint for the season is people and calendars more than ideas or code. Of the decisions still open, the one that changes the most is recruiting a fourth member, preferably a woman. She would unlock the event with the highest-scoring pick (BeachHack), the largest open purse (Inceptrix) and possibly DeFy, while the three agents carry the online builds through the travel weeks. The next highest-value step is reading the four unread official texts (Pragyan's partner statements, Quasar's Vibration PS, HACK 2027's list and the 13 Jan KJSCE hardware drop). Until then, five of the 40 picks are well-argued guesses about what a sponsor will ask.
