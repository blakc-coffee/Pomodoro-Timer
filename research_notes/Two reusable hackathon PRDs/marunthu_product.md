# Marunthu-Check: problem, users, regulation, competition (product half of the PRD)

Researcher notes, 16 Dec 2026. Scope: India, with Tamil Nadu detail. Starting points were `context.md` and the KAIROS 2027 card in `ps_software.json`. That card pitches billing scans that flag any batch in CDSCO's monthly NSQ/spurious alerts. Its build is Textract/LLM parsing into DynamoDB, manufacturer-plus-batch matching, a Bedrock return-note agent, SNS alerts and a Tamil voice warning. Its demo row is Pregabalin 300 mg, batch 531-761, from the Oct 2026 list.

**Reachability:** cdsco.gov.in and cdscoonline.gov.in could not be opened from this environment (curl got a connection reset; WebFetch got HTTP 503), and neither could pib.gov.in (HTTP 403 to WebFetch). Reddit is blocked for the fetch tool, and X was not tried. So CDSCO figures below come from secondary reports (NewsOnAir, Medical Dialogues, Business Standard, Elets, The South First), not from the CDSCO PDFs. The full list of what could not be opened is under the Gaps of the last question.

---

## Q1. How big is the problem (2024–2026): monthly NSQ/spurious counts, notable recalls, deaths, Tamil Nadu specifics

### Takeaway
India's labs now flag about 160–330 NSQ drug samples a month, plus a handful of spurious ones. Central labs report about 30–60 of these and state labs most of the rest. The count roughly doubled between H1 2026 (about 160/month) and Sep–Oct 2026 (330 and 324/month). Every year about 3,000 of about 1.1 lakh samples tested fail, and about 250 are spurious or adulterated. The Coldrif diethylene-glycol syrup, made in Kancheepuram, Tamil Nadu, killed about 20–24 children in 2025. That gives the problem a Tamil Nadu face.

### Cited Findings

**Annual scale (Parliament replies)**
- FY2024-25: of 1.16 lakh drug samples tested, 3,104 were declared NSQ and 245 spurious or adulterated. This is Lok Sabha unstarred question 2278, answered 12 Dec 2025 by Health Minister J P Nadda. — [ThePrint](https://theprint.in/india/3104-drugs-found-to-be-not-of-standard-quality-between-april-24-and-march-25-govt/2698718); [Deccan Herald](https://www.deccanherald.com/india/3104-drugs-found-to-be-not-of-standard-quality-between-april-24-and-march-25-govt-3642541); [Sansad e-library AU2278](https://eparlib.sansad.in/bitstream/123456789/3017758/1/AU2278_x0pxxg.pdf) (PDF not opened by me; figures from the search summary of these reports)
- FY2023-24: 1,06,150 samples tested, 2,988 NSQ and 282 spurious or adulterated. — same reports as above
- FY2022-23: 3,053 of 96,713 samples were declared NSQ. In a risk-based inspection of 400 units, 118 of 812 samples (14.5%) were NSQ. — [ThePrint, 22 Aug 2024](https://theprint.in/health/drug-regulators-latest-guidelines-on-recall-lack-teeth-legal-backing-have-too-many-loopholes/2232507)
- More than 14,300 drug samples failed quality tests over five years. — [Medical Dialogues](https://medicaldialogues.in/amp/news/industry/pharma/over-14300-drug-samples-fail-quality-tests-in-five-years-minister-160877) (headline only)
- Prosecutions for spurious or adulterated drugs in 2024-25 were reported as 961 by [Millennium Post](https://www.millenniumpost.in/nation/spike-in-fake-drug-seizures-govt-presents-action-plan-in-parl-621367). A July 2025 Rajya Sabha report gives 604 ([Business Standard](https://www.business-standard.com/india-news/substandard-spurious-drugs-quality-checks-cdsco-jp-nadda-fy25-125072201548_1.html)), and [The South First](https://thesouthfirst.com/health/prosecutions-for-spurious-drugs-hit-five-year-high-in-2024-25-even-as-detections-fall/) calls 2024-25 a five-year high. **The sources conflict.**
- DCGI Rajeev Singh Raghuvanshi reportedly said about 1.5% of samples in recent surveys were "less efficacious". — [Elets eHealth, 26 Nov 2026](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)

**Monthly alerts, Nov 2025 to Oct 2026 (central + state labs)**

| Month tested | Central labs NSQ | State labs NSQ | Total NSQ | Spurious | Source(s) |
|---|---|---|---|---|---|
| Jun 2025 | 55 | 130 | 185 | 4 | [Business Standard](https://www.business-standard.com/industry/news/cdsco-flags-4-drugs-spurious-185-not-standard-quality-june-2025-125071801459_1.html); [MD central 55](https://medicaldialogues.in/amp/news/industry/pharma/cdsco/cdsco-flags-55-substandard-4-spurious-drugs-in-june-batch-alert-full-list-inside-152088); [MD state 130 (no data from Delhi, Gujarat, UP)](https://medicaldialogues.in/amp/news/industry/pharma/cdsco/state-drug-alert-130-batches-found-not-of-standard-quality-in-june-no-data-received-from-delhi-gujarat-up-152090). This resolves the council's earlier "55 vs 185" conflict: 55 is central only, 185 is central + state. |
| Nov 2025 | 64 | 141 | 205 | – | [IBTimes](https://www.ibtimes.co.in/cdsco-labs-flag-205-drug-samples-not-standard-quality-november-894458); [MD 64](https://medicaldialogues.in/amp/news/industry/pharma/cdsco/cdsco-alert-64-drug-batches-including-metformin-paracetamol-declared-not-of-standard-quality-in-november-161064); [MD state 141](https://medicaldialogues.in/news/industry/pharma/cdsco/state-drug-alert-141-medicine-samples-including-mankinds-telmisartan-fail-cdsco-quality-tests-in-november-161259) |
| Dec 2025 | ? | ? | 167 | 7 | [Business Standard](https://www.business-standard.com/health/cdsco-flags-7-drugs-as-spurious-167-fail-quality-tests-in-dec-2025-126012101579_1.html); [Deccan Herald](https://www.deccanherald.com/india/167-drug-samples-flagged-as-not-of-standard-quality-in-december-2025-health-ministry-3870598) |
| Jan 2026 | ? | 147 | ? | ? | [MD state 147](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-147-medicine-samples-fail-cdsco-quality-tests-in-january-2026-165395) |
| Feb 2026 | 60 | ? | ? | ? | [MD central 60](https://medicaldialogues.in/news/industry/pharma/cdsco/nsq-drug-alert-60-batches-including-paracetamol-cefixime-telmisartan-fail-cdsco-quality-tests-in-february-167138) |
| Mar 2026 | 48 | ? | ? | ? | [MD central 48](https://medicaldialogues.in/news/industry/pharma/cdsco/48-drug-batches-fail-quality-tests-in-cdscos-march-2026-nsq-alert-169303) |
| Apr 2026 | 42 | 129 | 169 (as reported) | 1 (liver drug) | [Business Standard](https://www.business-standard.com/health/cdsco-flags-spurious-liver-drug-169-others-fail-quality-tests-in-april-126052201768_1.html) (42 + 129 = 171 versus the 169 headline; minor inconsistency) |
| May 2026 | 46 | 111–113 | 157–162 | 2 | [Daily Pioneer 46](https://dailypioneer.com/news/cdsco-finds-46-drug-samples-not-of-standard-quality-for-may); [PharmaTutor 157 + 2 spurious](https://www.pharmatutor.org/pharma-news/2026/cdsco-flags-157-drug-samples-as-not-of-standard-quality-2-declared-spurious-in-may-2026); [Asianet 159](https://newsable.asianetnews.com/india/cdsco-finds-159-drugs-substandard-in-monthly-quality-check-for-may-articleshow-fannc71); [Blacklisted 162](https://blacklisted.co.in/medicines/nsq/2026-05). **Sources conflict.** |
| Jun 2026 | 27 | 132 | 159 (FPJ) / 193 (Blacklisted) | ? | [Free Press Journal](https://freepressjournal.in/mumbai/cdsco-flags-159-substandard-drug-samples-as-nsq-including-14-linked-to-maharashtra); [MD state 132](https://medicaldialogues.in/news/industry/pharma/cdsco/cdsco-state-drug-alert-132-drug-batches-including-telmisartan-azithromycin-fail-quality-tests-175704); [Blacklisted July page archive](https://blacklisted.co.in/medicines/nsq/2026-07) |
| Jul 2026 | 40 | 199 | 239 | 1 (buprenorphine inj., batch LM1888) | [Blacklisted](https://blacklisted.co.in/medicines/nsq/2026-07); [MD central 40](https://medicaldialogues.in/news/industry/pharma/cdsco/cdsco-drug-alert-40-batches-including-paracetamol-telmisartan-metformin-ibuprofen-fail-quality-tests-in-july-177800) |
| Aug 2026 | 29 | 191 | 220 | 1 (Telma AM, batch 18230791) | [Asianet](https://newsable.asianetnews.com/india/cdsco-finds-220-substandard-drug-samples-one-spurious-drug-in-delhi-articleshow-7bg7lqo); [The South First](https://thesouthfirst.com/health/fake-drugs-in-the-market-cdsco-flags-blood-pressure-drug-telma-am-spurious-220-medicine-batches-fail-tests/) |
| Sep 2026 | 42 | 288 | 330 | – | [NewsOnAir, 23 Oct 2026](https://newsonair.gov.in/cdsco-flags-330-drug-samples-as-not-of-standard-quality-in-september-2026/); [MD state 288, incl. Thyrox, Mounjaro](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-cdsco-flags-288-samples-including-thyrox-mounjaro-as-nsq-in-september-181964) |
| Oct 2026 | 37 | 287 | 324 | 1 (Assam) | [Elets, 26 Nov 2026](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/); [NewsOnAir, 25 Nov 2026](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/); [MD state 287](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065) |
| Nov 2026 | – | – | not yet published on 16 Dec 2026 | – | Search found none. Alerts usually appear around the 20th–26th of the following month (Sep's on 23 Oct, Oct's on 25 Nov). |

**What the Oct 2026 lists contain**
- Pregabalin 300 mg failed the uniformity of weight/dosage tests. Oxytocin injection failed IP 2022 sterility. Albendazole 400 mg failed dissolution. — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)
- In the Oct 2026 state list, Bihar's lab found Azithral 500 (Alembic) with zero azithromycin. Taxim-O-200, PAN-40, Clavam-625 and JIKCF-AZ were reported with zero active content. POCLAV M X T (Ciphem) had no clavulanic acid and was declared spurious. Cosmetics carried mercury far above 1 ppm. — [Medical Dialogues, 26 Nov 2026](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065)
- The Maharashtra FDA cancelled a Pune drugmaker's licences on 23 Nov 2026 after nine of its products were declared NSQ, misbranded or spurious. — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)

**Notable recalls, bans and deaths**
- **Coldrif (Sresan Pharmaceuticals, Kancheepuram, TN).**
  - Tests found 48.6% diethylene glycol in the syrup.
  - TN fully revoked the firm's manufacturing licence and shut the plant (announced 13 Oct 2025).
  - The owner, G. Ranganathan, was arrested in Chennai on 9 Oct 2025 by a Madhya Pradesh SIT.
  - Inspectors reported more than 300 violations at the plant, and two TN drug inspectors were suspended.
  - Reported deaths range from 14 to 22+ children in MP (sources differ).
  - Sources: [Business Today](https://www.businesstoday.in/india/story/cough-syrup-deaths-sresan-pharmas-license-cancelled-owner-arrested-497960-2025-10-13); [The News Minute (20 children)](https://www.thenewsminute.com/tamil-nadu/tn-cancels-sresan-pharma-licence-after-coldrif-cough-syrup-kills-20-children); [Free Press Journal (22 deaths)](https://www.freepressjournal.in/amp/india/tamil-nadu-cancels-sresan-pharma-license-after-coldrif-cough-syrup-linked-to-22-deaths-in-madhya-pradesh); [DT Next](https://www.dtnext.in/amp/story/news/tamilnadu/cough-syrup-deaths-tn-cancels-manufacturing-licence-of-kancheepuram-unit-848687)
  - Context.news (Dec 2025) puts the toll at "at least 24 children". — [Context](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)
- WHO issued Medical Product Alert N°5/2025 on 13 Oct 2025 for DEG-contaminated oral liquids. It says the products were "reportedly consumed by the affected children". — [WHO](https://www.who.int/news/item/13-10-2025-medical-product-alert-n-5-2025--substandard-(contaminated)-oral-liquid-medicines)
- **"Almond Kit" syrup (Bihar-made), batch AL24002, Jan 2026.**
  - The TN Drug Control Directorate banned its manufacture, sale, distribution and consumption after ethylene glycol was found.
  - It ordered shops, distributors, hospitals and pharmacies to withdraw the syrup, and asked consumers to check the batch number.
  - Its WhatsApp helpline is 94458 65400.
  - Source: [IANS, 18 Jan 2026](https://ianslive.in/tn-bans-almond-kit-syrup-after-toxic-chemical-found--20260118085430)
- **Spurious Telma AM**, batch 18230791 (made Dec 2023, expiry Nov 2026), was flagged in the Aug 2026 alert. The labelled company told CDSCO it had not made the batch. Separately, a genuine Glenmark Telma AM batch (18240554) failed assay and was listed as NSQ. — [The South First, 26 Sep 2026](https://thesouthfirst.com/health/fake-drugs-in-the-market-cdsco-flags-blood-pressure-drug-telma-am-spurious-220-medicine-batches-fail-tests/)
- A spurious Telma batch also appeared in the Mar 2025 alert, along with 131 NSQ drugs. — [Business Standard](https://business-standard.com/industry/news/cdsco-flags-spurious-batch-of-telma-131-other-drugs-fail-quality-tests-125041800919_1.html) (headline only)
- Kerala found more than ₹2 crore of substandard medicines, including Telmisartan 40 mg, in government and private hospitals. — [Onmanorama, 30 Nov 2026](https://www.onmanorama.com/news/kerala/2026/11/30/2-crore-worth-of-substandard-medicines-found-in-hospitals-across-keralam.amp.html) (via search summary)
- Karnataka recalled medicines worth ₹1.85 crore in 2025-26. — [Medical Dialogues, 17 May 2026](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)

**Tamil Nadu specifics**
- Three TN labs report into the CDSCO state list: DTL Chennai-06, DTL Madurai-19 and King Institute, Guindy.
- The Oct 2026 state list includes TN manufacturers such as Revive Formulations (Xpetus cough syrup), Sai Mirra Innopharm (Hemocare syrup) and Bharath Surgical Dressing.
- TN labs also reported Puducherry makers (Bonn Stering Bio Science).
- Source for the three points above: [Medical Dialogues, 26 Nov 2026](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065)
- In at least one earlier state alert, Tamil Nadu was listed among states that "have not submitted any data" for the NSQ alert. The alert's date was not confirmed. — [Medical Dialogues (state alert, ~2024)](https://medicaldialogues.in/news/industry/pharma/93-formulations-declared-not-of-standard-quality-as-per-data-provided-by-states-cdsco-drug-alert-144167) (search snippet)
- About 40,000 pharmacies in TN shut during a chemists' strike, and a May 2026 report says nearly 42,000. These are strike-day estimates, not a licence registry count. — [Deccan Chronicle](https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/40000-medical-shops-shut-across-tamil-nadu-during-nationwide-chemists-strike-1957930) (via search summary)
- Nationally, AIOCD says it represents more than 12.40 lakh chemists and druggists. That self-reported figure includes wholesalers. — [AIOCD press note PDF, Mar 2026](https://medicaldialogues.in/pdf_upload/2026/03/07/pacs-letter-and-press-note-english-5-3-26-331597.pdf) (via search summary)

### Inferences
- Over Sep–Oct 2026, state labs produced about 88–89% of NSQ rows (288/330 and 287/324). A counter tool that ingests only the central CDSCO list would miss most flagged batches. State lists are a must-have.
- The jump from about 160 to about 325 a month in H2 2026 lines up in time with the May 2026 revised sampling guidelines, which require 10 samples per inspector per month (Q3). The causation is not established.
- For a pitch, "about 300 failed batches a month, about 10 every day" is defensible for Sep–Oct 2026. For 2026 as a whole, "160–330 a month" is safer.
- The Coldrif case (a TN manufacturer, deaths in MP) and the Almond Kit ban (a TN directorate asking consumers to check a batch number) give a Tamil Nadu jury a local, emotional hook. Both were also acute bans, not routine monthly NSQ rows.

### Gaps
- Central-lab counts for Dec 2025 and Jan 2026, and state-lab counts for Feb–Mar 2026, were not found. CDSCO's own PDFs could not be opened.
- No TN-only monthly NSQ count was found, and no confirmation was found that TN's Drugs Control Department publishes its own monthly list.
- Exact Coldrif death toll: sources range from 14 to 24.

---

## Q2. How NSQ news reaches the pharmacist today, and how long a bad batch stays on shelves

### Takeaway
Detection is slow (lab results can take months), alerts are monthly lists, and the push to individual shops is patchy and state-dependent.
- The central channel is a monthly PDF list on cdsco.gov.in, republished by trade press.
- On top of that sit state actions: Kerala's monthly ban orders, Telangana's SMS blasts (since Mar 2026), Karnataka's wholesaler-level auto-lock portal (May 2026), and TN directorate orders with a WhatsApp helpline.
- Retailers learn through notices, associations and distributors.

As a result, a flagged batch can be manufactured, sold and nearly expired before it is listed.

### Cited Findings
- **The monthly CDSCO portal list.** CDSCO's stated purpose is to display NSQ lists "on CDSCO portal on monthly basis" to "make stakeholders aware about the NSQ batches identified in the market." — [CDSCO alert PDFs via search, e.g. NSQ Alert Oct 2024](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/NSQ%20ALERT%20FOR%20THE%20MONTH%20OF%20October-2024%20for%20website.pdf) (quoted in search results; not opened by me)
- **The state-list format** gives the field set a parser must handle. The columns are S.No, Name of Product (brand), Batch No, Manufacturing Date, Expiry Date, Manufactured By (with address), NSQ Result (free-text reason), Reporting Source (state lab), Reporting by Lab/State, and Reporting Month & Year. — [Medical Dialogues, 26 Nov 2026](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065)
- **The list only covers the batch tested.** CDSCO says an NSQ result "applies only to the batch tested by the government laboratory" and "does not raise concerns about other batches." — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/); [NewsOnAir](https://newsonair.gov.in/cdsco-flags-330-drug-samples-as-not-of-standard-quality-in-september-2026/)
- **Telangana (Mar 2026).** When the Hyderabad Drugs Control Laboratory declares a sample NSQ, the DCA sends an immediate bulk SMS to retail pharmacies and wholesale dealers telling them to halt sale and withdraw the batch. — [Medical Dialogues, 11 Mar 2026](https://medicaldialogues.in/amp/news/industry/pharma/telangana-dca-introduces-sms-alert-system-to-warn-pharmacies-about-substandard-medicines-166301)
  - MedBound adds: "Previously, information about substandard medicines was circulated through official notices or regulatory communication channels, which could take time to reach every pharmacy." — [MedBound Times](https://www.medboundtimes.com/pharmacy/telangana-launches-sms-alerts-for-substandard-medicines) (search snippet)
- **Karnataka (May 2026).** A portal from the Food Safety and Drug Administration department "automatically" locks an NSQ batch across about 15,000 linked wholesalers and stockists. About 45,000 retailers are to be added later.
  - Minister Dinesh Gundu Rao: "Once the information is updated, further sale of that batch will automatically stop … no other state in the country has introduced such a system."
  - Source: [Medical Dialogues, 17 May 2026](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)
- **Kerala.** On 3 Oct 2026 the State Drugs Controller banned 41 batches that failed September tests and directed dealers, hospitals and institutions to stop sale and return stock. Kerala issues such ban lists regularly. — [UNI](https://www.uniindia.com/south-india/health-kerala-drugs-ban-03ms28/201775); [The South First, Kerala bans 17](https://thesouthfirst.com/kerala/kerala-bans-17-substandard-medicines-in-major-crackdown-on-unsafe-drugs/) (via search summary)
- **Tamil Nadu.** For acute cases, the Drug Control Directorate issues state-wide withdrawal orders and asks the public to check batch numbers (Almond Kit, Jan 2026, WhatsApp 94458 65400). — [IANS](https://ianslive.in/tn-bans-almond-kit-syrup-after-toxic-chemical-found--20260118085430)
  - For routine NSQ, a former TN Druggists and Chemists Association secretary, S. Ramachandran, described it this way: "The respective drug control officers will have to identify the batch numbers," and withdrawal is then done from wholesalers and retailers. — [DT Next, 24 Jul 2023](https://www.dtnext.in/amp/story/news/tamilnadu/random-drug-sample-test-48-fail-standard-quality-check-one-declared-spurious-726072)
- **Associations.** In Dec 2025, AIOCD told state and UT bodies to "immediately circulate the full list" of 35 banned FDCs to all stockists and retail chemists. That shows the association cascade is a real channel, although this example was an FDC ban, not NSQ. — [Chronicle Pharmabiz via Magzter](https://www.magzter.com/stories/health/Chronicle-Pharmabiz/AIOCD-ASKS-TRADERS-TO-STRICTLY-COMPLY-WITH-BAN-ON-35-FDCS) (search summary)
- **Returns friction.**
  - In the 2016 FDC ban, AIOCD said returning stock would take "at least 60 days".
  - A chemists' body said "the distributors will not take back stocks".
  - Telangana regulators said only three companies sent lists of banned drugs.
  - Source: [Medical Dialogues (2016)](https://business.medicaldialogues.in/chemists-express-inability-to-return-banned-drugs-immediately); [The Hans India](https://www.thehansindia.com/posts/index/National/2016-03-17/Drug-ban-throws-chemists-into-a-tizzy/214267) (search summaries)
  - AIOCD also says cut strips "cannot be taken back by distributors or companies." — [Medical Dialogues](https://medicaldialogues.in/news/industry/industry-perspective/pharmacies-deny-loose-tablets-govt-mulls-exact-prescription-quantity-drug-dispensing-aiocd-raises-concerns-168463) (search summary)
- **Shelf-life evidence.**
  - **Methylprednisolone (Zee Laboratories).** Sampled in Wardha in Sep 2022, the Mumbai state lab took **seven months** to report bacterial contamination. By then more than 100 vials from the batch had been given to patients. — [Context.news, Dec 2025](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)
  - **Spurious Telma AM**, batch 18230791, was made Dec 2023, flagged in the Aug 2026 alert (published Sep 2026) and expires Nov 2026. It was listed about 33 months after manufacture and two months before expiry. — [The South First](https://thesouthfirst.com/health/fake-drugs-in-the-market-cdsco-flags-blood-pressure-drug-telma-am-spurious-220-medicine-batches-fail-tests/)
  - **Rajasthan.** A local report says lab results take about a month, so substandard drugs may be used before they are flagged. — [MedBound Times](https://www.medboundtimes.com/medbound-blog/8-medicines-deemed-substandard-in-rajasthans-medicine-scheme) (secondary; treat with caution)
  - **Karnataka IV fluids.** The health minister demanded an explanation for delays in test reports on 22 substandard batches. — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fsubstandard-iv-solution-dinesh-for-action-against-drug-firm-3304104) (search summary)
- **Inspector capacity.**
  - 230 of CDSCO's 419 inspector posts were vacant in Nov 2024.
  - A single Wardha inspector covered up to 950 pharmacies.
  - About 100,000 samples were collected nationwide in 2022.
  - Source: [Context.news](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)

### Inferences
- The time a bad batch spends in the market has three parts: lab turnaround (weeks to months), monthly batching (up to about 4–8 weeks from report to list), and last-mile push (unknown, state-dependent). A counter tool can only remove the third part. The pitch should say so honestly: "we close the last mile, not the lab lag."
- Many listed batches are near expiry by the time they are published (Telma AM example). The product should show "expires in N days" and help with returns, not just block sale.
- Telangana and Karnataka have both built push systems in 2026. That shows regulators see the last mile as a real gap, but neither reaches every retail counter yet (Karnataka's retailers are "later"; Telangana's SMS carries no structured batch data per the article). No equivalent was found for Tamil Nadu.

### Gaps
- No systematic study measuring the gap between sampling and alert, or between alert and shelf removal, in India.
- No first-hand pharmacist account of how they learn about NSQ batches in TN (WhatsApp groups, distributor messages and so on). Reddit and X could not be searched.
- Whether TN's Drugs Control Department sends NSQ circulars to retailers (and how) was not found.

---

## Q3. Rules: retailer duties, recall guidelines, QR/barcode mandates, track-and-trace, 2025–2026 changes

### Takeaway
The law prohibits selling NSQ or spurious drugs (Drugs and Cosmetics Act, Section 18). A retailer escapes liability (Section 19(3)) only by proving three things: a licensed source, that they "could not, with reasonable diligence, have ascertained" the defect, and proper storage. Once a batch is publicly listed, that diligence test gets harder to meet. That is the core legal hook for a counter-side check.

The surrounding rules are weak but improving:
- CDSCO's recall guidelines (July 2024) cover retailers but have no statutory force.
- The 2026 revised sampling guidelines add risk-based sampling and monthly publication.
- The June 2026 Schedule H2 amendment extends QR codes with batch data to vaccines, anti-cancer and NDPS drugs from 1 Jul 2027 and to all antimicrobials from 1 Jul 2028.

### Cited Findings
- **Section 19(3) of the Drugs and Cosmetics Act, 1940.** A non-manufacturer "shall not be liable for a contravention of section 18 if he proves" three things:
  - (a) "that he acquired the drug … from a duly licensed manufacturer, distributor or dealer";
  - (b) "that he did not know and could not, with reasonable diligence, have ascertained that the drug … in any way contravened the provisions of that section"; and
  - (c) "that the drug … while in his possession was properly stored and remained in the same state as when he acquired it."
  - Source: [AdvocateKhoj bare act, s.19](https://www.advocatekhoj.com/library/bareacts/drugsandcosmetics/19.php)
  - Section 19(1) adds that mere ignorance of the drug's quality is no defence. — same source
- Courts treat the 19(3) defence as a question of fact for trial. In a J&K (Udhampur) case, the prosecution argued it is unavailable when the drug distributed is NSQ. — [Indian Kanoon (various judgments)](https://future.indiankanoon.org/doc/117541162/); [Gujarat HC 1962 via CourtKutchehry](https://courtkutchehry.com/judgments/state-appellant-hash-harilal-jethalal-respondent) (search summaries; outcomes not read)
- **CDSCO Guidelines on Recall and Rapid Alert System** (Doc CDSCO/RRAS Ver. 00, effective 18 Jul 2024):
  - They apply to "licensees (manufacturers, importers, stockists, distributors, retailers)".
  - A statutory recall is one directed by drug control authorities when government analysts declare a product NSQ.
  - "All Class I recalls shall be executed to the levels of Wholesale/Distributors, retail, and consumer."
  - For Class I, the "alert shall be ensured within 24 hours" and physical recall completed "within 72 hours".
  - Source: [CDSCO PDF](https://cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/biologicals/Guidelinerapid24.pdf). **Could not be opened (HTTP 503).** The quotes come from search-result snippets of the PDF, so verify them before putting them on a slide.
- **Critique of the guidelines** ([ThePrint, 22 Aug 2024](https://theprint.in/health/drug-regulators-latest-guidelines-on-recall-lack-teeth-legal-backing-have-too-many-loopholes/2232507)):
  - They were released more than seven years after the previous set, lack legal backing, and have no public recall database.
  - Dinesh Thakur: "If … there is a violation of these guidelines, what is the recourse available to the CDSCO? Nothing." He also asks "who tells doctors" and who verifies national recall.
  - Chinu Srinivasan (AIDAN): "There are no changes in the new advisory when compared to the previous one."
- **Revised sampling guidelines** (CDSCO portal, PTI 26 May 2026):
  - Each inspector must collect at least 10 samples a month (9 drugs plus 1 cosmetic or device).
  - Sampling is risk-based: heavy discounts, tampered labels, look-alike brands.
  - Scrutiny increases for "outlets linked to repeated cases of NSQ or spurious drugs".
  - NSQ and spurious alerts are reported monthly for publication on the CDSCO website.
  - A centralised database of wholesalers and retailers linked to spurious products or broken supply chains "will be shared publicly."
  - Sources: [ThePrint (PTI)](https://theprint.in/india/apex-drug-regulatory-body-issues-revised-guidelines-for-sampling-of-drugs/2942470/); [Outlook](https://www.outlookindia.com/healthcare-spotlight/cdsco-tightens-drug-quality-surveillance-with-revised-sampling-guidelines)
- **Schedule H2 QR and barcode mandate**
  - The top 300 brands had to print a barcode or QR code from 1 Aug 2023 (RAPS dates the framework to 2022). — [Outlook](https://www.outlookindia.com/healthcare-spotlight/health-ministry-extends-qr-tracking-to-vaccines-cancer-and-antimicrobial-drugs); [RAPS](https://www.raps.org/resource/asia-pacific-roundup-india-expands-mandatory-use-of-qr-codes-for-traceability-starts-phased-transition.html)
  - The June 2026 amendment was notified 22 Jun 2026 (PIB release dated 25 Jun 2026). It brings vaccines, antimicrobials, NDPS narcotic/psychotropic drugs and anti-cancer drugs under Schedule H2, with the code on primary packaging (secondary if space is short). Vaccines, anti-cancer and NDPS drugs comply from **1 Jul 2027**, antimicrobials from **1 Jul 2028**, and early voluntary adoption is allowed. — [Down To Earth, 3 Jul 2026](https://www.downtoearth.org.in/health/how-qr-codes-on-antibiotics-can-strengthen-indias-fight-against-amr); [NewsOnAir, 25 Jun 2026](https://newsonair.gov.in/health-ministry-expands-qr-code-based-track-and-trace-framework-for-medicines/); [PIB PRID 2277691](https://pib.gov.in/PressReleasePage.aspx?PRID=2277691) (403, not opened)
  - The QR data elements include the unique product identification code, generic and brand name, manufacturer name and address, **batch number**, manufacturing date, expiry date, manufacturing licence number and excipient details. — [Down To Earth](https://www.downtoearth.org.in/health/how-qr-codes-on-antibiotics-can-strengthen-indias-fight-against-amr); [Onmanorama](https://www.onmanorama.com/upsc/current-affairs/2026/06/26/qr-codes-now-mandatory-for-vaccines-cancer-drugs.html)
  - The DTE article does not say whether consumers or pharmacists can verify codes through a central portal. — [Down To Earth](https://www.downtoearth.org.in/health/how-qr-codes-on-antibiotics-can-strengthen-indias-fight-against-amr)
  - The amendment advances track-and-trace for antimicrobials under the National Action Plan on AMR 2.0. — same source
- **Revised Schedule M (GMP).** MSME manufacturers (about 8,500 units) had a 31 Dec 2025 deadline. Late-Dec 2025 reports conflicted: Business Standard said an extension was "unlikely", while KNN said a one-year extension was "being considered". — [Business Standard](https://www.business-standard.com/industry/news/schedule-m-extension-for-msme-pharma-firms-unlikely-125122901058_1.html); [KNN India](https://knnindia.co.in/news/newsdetails/msme/govt-considers-1-year-extension-for-small-pharma-firms-ahead-of-schedule-m-2026-rollout)
- **Proposed licence suspension** for drugs failing quality standards, opposed by industry groups. — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/health-ministry-plans-licence-suspension-for-drugs-failing-quality-standards-report-150665) (search summary)
- **Spurious cases** are investigated with "action … under the Drugs and Cosmetics Act, 1940, and its Rules" (Union Health Ministry). — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)

### Inferences
- Pitch line (needs a lawyer's check): "Section 19(3) protects you only if you couldn't, with reasonable diligence, have known. Once CDSCO publishes the batch, Marunthu-Check is your reasonable diligence, with a timestamped log to prove it." This is an inference from the statute text, not a court holding.
- The H2 QR carries the batch number. For top-300 brands now, and for vaccines, anti-cancer and NDPS drugs from Jul 2027, the counter can read batch and manufacturer straight from the QR, with no foil OCR. This beats camera OCR for reliability and should be the primary input in the PRD, with OCR and manual entry as fallbacks.
- The Class I recall guideline asks for recall down to the **consumer** level. A pharmacy's own sales ledger is the only practical way to reach consumers who already bought the batch. This is an unfilled gap (Q5) and a strong differentiator.
- The planned public database of outlets linked to spurious products gives retailers a reputational reason to keep an audit trail.

### Gaps
- The exact Section 18 text and the Rule 65 conditions (retail licence record-keeping and purchase-record retention) were not opened this session. Pull them from the bare Act/Rules before writing the PRD's compliance section.
- **The QR mandate for APIs** (widely reported as effective 1 Jan 2023) was **not verified** this session.
- **SUGAM / ONDLS (online licensing)** and any "national drug database" or verification portal for H2 QR codes: no 2025–2026 source found. Treat as unverified.
- The final status of the revised Schedule M MSME deadline after 31 Dec 2025 was not found.
- Recall-guideline timelines come from snippets only; the CDSCO PDF was unreachable.

---

## Q4. Users: personas, journeys, real complaints and quotes

### Takeaway
The council's view (pharmacist first, patient second) is supported by the evidence:
- The pharmacist carries the legal exposure (Section 19(3)), already scans or keys every batch at billing and purchase entry, and is the target of state push systems (Telangana SMS, Karnataka "retailers later").
- Patients are reached most realistically *through* the pharmacist's sales ledger, or for acute bans where regulators explicitly ask the public to check batch numbers.
- Inspectors and distributors are secondary users who consume the audit trail and the return workflow.
- First-hand complaints from Reddit and X could not be gathered. The quotes below are from news.

### Cited Findings (evidence per persona)
- **Independent pharmacist (TN: about 40,000–42,000 shops):**
  - Liability turns on "reasonable diligence". — [s.19(3)](https://www.advocatekhoj.com/library/bareacts/drugsandcosmetics/19.php)
  - Returns are painful: distributors refuse stock, returns take 60+ days, and cut strips cannot be returned. — [Medical Dialogues 2016](https://business.medicaldialogues.in/chemists-express-inability-to-return-banned-drugs-immediately); [Medical Dialogues, loose tablets](https://medicaldialogues.in/news/industry/industry-perspective/pharmacies-deny-loose-tablets-govt-mulls-exact-prescription-quantity-drug-dispensing-aiocd-raises-concerns-168463)
  - TN shop counts are strike-day estimates. — [Deccan Chronicle](https://www.deccanchronicle.com/amp/southern-states/tamil-nadu/40000-medical-shops-shut-across-tamil-nadu-during-nationwide-chemists-strike-1957930)
- **Chain pharmacist (Apollo, MedPlus and similar):** no evidence was found on how chains handle NSQ lists. The likely model is central QA plus ERP; this is unverified.
- **Patient or caregiver:**
  - DEG syrup deaths concern children's cough syrups. — [WHO](https://www.who.int/news/item/13-10-2025-medical-product-alert-n-5-2025--substandard-(contaminated)-oral-liquid-medicines)
  - The TN directorate asked consumers to check batch AL24002. — [IANS](https://ianslive.in/tn-bans-almond-kit-syrup-after-toxic-chemical-found--20260118085430)
  - The council's 15 Dec notes flagged that "patients don't photograph foil strips". — local note `research_notes/Problem statements per hackathon/council_user_evidence.md`
- **Hospital pharmacy:**
  - More than 100 vials of contaminated methylprednisolone were administered in hospitals. — [Context.news](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)
  - Kerala found more than ₹2 crore of substandard drugs in government and private hospitals, mostly KMSCL-supplied; KMSCL's in-house QC wing was discontinued in Sep 2026. — [Onmanorama](https://www.onmanorama.com/news/kerala/2026/11/30/2-crore-worth-of-substandard-medicines-found-in-hospitals-across-keralam.amp.html) (search summary)
  - Oxytocin injection failed sterility in Oct 2026. — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)
- **State drug inspector:**
  - 230 of 419 CDSCO inspector posts are vacant, and one inspector covers up to 950 pharmacies.
  - Inspector Manish Chaudhary has filed 70 cases in 13 years with two convictions: "the output is zero."
  - Source for both points: [Context.news](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)
  - The new monthly 10-sample quota targets outlets with repeat NSQ cases. — [ThePrint](https://theprint.in/india/apex-drug-regulatory-body-issues-revised-guidelines-for-sampling-of-drugs/2942470/)
- **Distributor or wholesaler:**
  - Karnataka links about 15,000 wholesalers to an auto-lock portal. — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)
  - Distributors resist taking back stock. — [Medical Dialogues 2016](https://business.medicaldialogues.in/chemists-express-inability-to-return-banned-drugs-immediately)
- **Expert and official quotes usable in a deck:**
  - Thakur: "No one knows which were these companies, what were the products and when they were recalled." — [ThePrint](https://theprint.in/health/drug-regulators-latest-guidelines-on-recall-lack-teeth-legal-backing-have-too-many-loopholes/2232507)
  - Chaitanya Kumar Koduri (USP): a bad drug reaching a patient means "missing three or four levels of testing." — [Context.news](https://www.context.news/money-power-people/drug-inspectors-in-india-struggle-to-keep-worlds-pharmacy-safe)
  - Karnataka minister: "Once the information is updated, further sale of that batch will automatically stop." — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)

### Inferences (proposed personas and journeys for the PRD)
- **P1 "Selvi", independent pharmacist, Coimbatore** (primary).
  - Today: a distributor WhatsApp or an association forward *may* mention a bad batch, and she rarely opens the CDSCO PDFs.
  - With the tool:
    - (a) At purchase entry, the invoice CSV or a QR scan screens every incoming batch against central and state lists.
    - (b) At billing, scanning the H2 QR (or OCR or typing) gives a red, amber or green result in under 3 seconds, citing the alert row.
    - (c) A nightly re-screen of on-hand stock runs when new lists land.
    - (d) On a hit: quarantine the batch, draft a return note to the distributor, and log the action.
    - (e) "Who did I sell this to?" pulls a list of patients from the sales ledger, and a Tamil SMS or voice message goes to those who consented.
- **P2 "Arun", chain store pharmacist:** the same counter flow, plus a regional dashboard for the chain QA lead. Evidence is weak, so keep it secondary.
- **P3 "Meena", caregiver of a child or elderly parent** (secondary).
  - She scans the strip or syrup label at home, or gets a recall SMS from her pharmacy.
  - She is told "this batch is listed in CDSCO's Oct 2026 alert: do not stop prescribed medicine without advice; return it to your pharmacy or call 94458 65400 (TN)". The helpline only appears where the alert is a TN ban.
- **P4 Hospital pharmacy store-keeper:** bulk GRN screening plus a ward-level stop-issue alert. Oxytocin, IV fluids and methylprednisolone show the stakes.
- **P5 State drug inspector:** read-only view of each shop's diligence log ("screened on X, quarantined on Y") and an exportable register for an inspection. Do not pitch the tool as an enforcement surveillance product.
- **P6 Distributor:** receives structured return requests (batch, quantity, shop). Optional hold on dispatch of listed batches (cf. RecallOps India).

### Gaps
- No first-hand pharmacist, patient or inspector quotes from Reddit (r/india, r/IndianPharma) or X. Reddit is blocked for the fetch tool, X was not tried, and web search returned no relevant threads.
- No data on what share of TN pharmacies use billing software, or which brands (Marg, GoFrugal and so on).
- No evidence on how chain pharmacies process NSQ lists.
- Primary interviews with 3–5 Coimbatore or Chennai pharmacists before the KAIROS POC would close this gap.

---

## Q5. Existing solutions and gaps (government, commercial, open-source crowding)

### Takeaway
"Check a batch against CDSCO's NSQ list" is no longer novel:
- Government push systems exist in Telangana (SMS) and Karnataka (wholesaler auto-lock).
- A public third-party lookup exists (Blacklisted.co.in, with batch search, CSV and email alerts).
- **At least 20 GitHub projects** created Jun–Dec 2026 do the same thing, several from hackathons, some polished (StripSafe has a live demo, RecallReach a compliance ledger, BatchWatch agentic Telegram approvals).

Gaps that remain:
- No retail point-of-sale integration found (Marg has no NSQ feature found).
- No TN state push system.
- No H2-QR-first counter flow.
- No consumer-level recall from the pharmacy's own sales ledger.
- No Tamil-first experience.

### Cited Findings

**Government**
- **CDSCO monthly PDFs**, central and state, on cdsco.gov.in "Latest Alerts". — [CDSCO Latest Alerts](https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts) (unreachable from here: 503 / connection reset)
- **A CDSCO structured feed (unverified).**
  - The RecallReach README says it ingests "the CDSCO public JSON API, covering 104 monthly endpoints and about 6,450 raw records from 2019–2026." — [RecallReach (GitHub)](https://github.com/Aryandx/recallreach)
  - The StripSafe README says it reads "the CDSCO NSQ and spurious portal (cdscoonline.gov.in) … as JSON", with a snapshot of 6,975 rows from Jan 2019 to Sep 2026. — [StripSafe (GitHub)](https://github.com/Ritesh-Root/stripsafe)
  - No news or official source was found announcing such a portal, and cdscoonline.gov.in was unreachable from here.
- **Telangana DCA bulk SMS** to pharmacies and wholesalers (Mar 2026). — [Medical Dialogues](https://medicaldialogues.in/amp/news/industry/pharma/telangana-dca-introduces-sms-alert-system-to-warn-pharmacies-about-substandard-medicines-166301)
- **Karnataka FSDA portal**, which auto-locks NSQ batches at about 15,000 wholesalers, with about 45,000 retailers to follow (May 2026). — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)
- **Kerala** monthly ban orders. — [UNI](https://www.uniindia.com/south-india/health-kerala-drugs-ban-03ms28/201775)
- **TN** ad-hoc directorate orders plus a WhatsApp helpline. — [IANS](https://ianslive.in/tn-bans-almond-kit-syrup-after-toxic-chemical-found--20260118085430)

**Third-party, consumer-facing**
- **Blacklisted.co.in** describes itself as "An independent record. Not a government website".
  - It offers batch-number lookup, product, manufacturer and batch listings, monthly CSV downloads, a monthly email alert and RSS.
  - Its July 2026 page shows 239 batches from 198 manufacturers; Himachal Pradesh is the most common manufacturing state (73) and the most common failure is assay.
  - It disclaims medical advice.
  - Source: [Blacklisted, Jul 2026](https://blacklisted.co.in/medicines/nsq/2026-07)
- **Medical Dialogues** republishes full monthly lists as tables. — [Medical Dialogues NSQ topic](https://medicaldialogues.in/topics/nsq-alert)

**Pharmacy software**
- **Marg ERP:** the only batch "alert" found is "Batch Not Sold to that customer" on breakage/expiry returns, not quality recalls. No NSQ feature was found. — [Marg Care](https://care.margcompusoft.com/margerp/batch/3914/1/if-batch-not-sold-for-that-customer-alert-appears-while-creating-brk-exp-return-then-how-to-resolve-it-in-marg-software)
- **GoFrugal and other POS products:** not checked (see Gaps).

**Open-source and hackathon crowding (GitHub search, 16 Dec 2026)**
- **StripSafe**
  - A PWA that reads the strip with tesseract.js OCR and fuzzy-matches the batch with OCR-confusion handling (0/O, 1/I and so on).
  - It requires the manufacturer and product to agree for a near-miss match.
  - It re-checks the "My cabinet" history when new lists arrive.
  - It has a chemist mode that screens a CSV invoice and exports a quarantine PDF.
  - Data refreshes weekly via a GitHub Action.
  - It was built for the Parallax Hackathon 2026 (Unstop) and has a live demo at ritesh-root.github.io/stripsafe.
  - Source: [GitHub](https://github.com/Ritesh-Root/stripsafe)
- **RecallReach**
  - Imports purchase-register CSVs from billing software.
  - Its match score weights batch 0.60, product 0.25 and manufacturer 0.15; "batch numbers alone cannot trigger an alert."
  - Maps alerts to CDSCO recall classes I–III.
  - Sends SSE and AWS SES email alerts.
  - Keeps an append-only compliance ledger with a printable inspector register, and has owner, pharmacist and inspector roles.
  - Claims 91.1% precision and 90% recall on a constructed set, not validated on real shop stock.
  - Source: [GitHub](https://github.com/Aryandx/recallreach)
- **BatchWatch** (Pulkit Pathak)
  - A watcher → matcher → Gemini reviewer → Telegram human-approval pipeline with an append-only audit and a Streamlit dashboard.
  - Uses synthetic stock.
  - Built at AgentOps 2026, MIT Bengaluru.
  - Source: [GitHub](https://github.com/Pulkit-Pathak-bug/Batchwatch)
- **Others found by repository description** (created or updated Jun–Dec 2026):
  - [ibnweb3/recallops-india](https://github.com/ibnweb3/recallops-india): an agent turning NSQ alerts into verified holds at a distributor.
  - [HARITH935/drugwatch-india](https://github.com/HARITH935/drugwatch-india): "Is my medicine batch flagged?" plus prices.
  - [ankithsurapani/medcheck](https://github.com/ankithsurapani/medcheck)
  - [shashankedu02/MedCheck](https://github.com/shashankedu02/MedCheck): photo-based batch check.
  - [shaurya703/safedose](https://github.com/shaurya703/safedose)
  - [ayushanupam32-pixel/medicheck](https://github.com/ayushanupam32-pixel/medicheck): NSQ plus Jan Aushadhi plus NPPA prices.
  - [charvi52/newpro](https://github.com/charvi52/newpro): "MedPro", offline family verification, Vercel demo.
  - [micneeraj/dawashield](https://github.com/micneeraj/dawashield): Hindi, offline.
  - [PiSquareLabs/BatchTrace](https://github.com/PiSquareLabs/BatchTrace): Snowflake hackathon.
  - [avi2512/BatchWatch](https://github.com/avi2512/BatchWatch)
  - [insightLegion/cdsco.gov.in-scraper](https://github.com/insightLegion/cdsco.gov.in-scraper)
  - [s1d-labs/cdsco](https://github.com/s1d-labs/cdsco)
  - [Saniya-Sayyad144/PharmaGuard](https://github.com/Saniya-Sayyad144/PharmaGuard-CDSCO-Drug-Quality-Analysis)
  - [kaif007219/cdsco-nsq-analysis](https://github.com/kaif007219/cdsco-nsq-analysis)
  - [runi619/Meditrace](https://github.com/runi619/Meditrace)
  - [tyanannab00/nsq_alert_bot](https://github.com/tyanannab00/nsq_alert_bot) (2024)
  - Descriptions come from `gh search repos`. READMEs other than the three above were not read (the GitHub API refused repo reads in this session; WebFetch was used for those three).

### Inferences
- **Crowding risk is now high.** A judge or AWS SA who searches "CDSCO NSQ GitHub" will find StripSafe and RecallReach. KAIROS's hidden "code originality" points and the "no pre-written logic" rule mean the team must build fresh and *visibly differ*. The KAIROS card's freshness note already named Batchwatch and RecallOps India; the field has since grown to about 20 repos.
- **Defensible differentiators** (none seen in the repos read):
  1. **H2-QR-first scanning at billing.** The QR carries batch, expiry and manufacturer, so there is no OCR guesswork for QR-bearing packs.
  2. **Consumer-level recall from the sales ledger.** "Who bought batch X?", followed by a consented Tamil SMS or voice call. This fulfils the guideline's "consumer level" recall.
  3. **A Section 19(3) diligence ledger.** Timestamped proof that each batch was screened when it was bought and sold. RecallReach has a ledger, so frame ours around the statute and the inspector export.
  4. **State lists beyond CDSCO.** Ingest Kerala, Telangana and TN directorate bans (acute bans like Almond Kit appear before or outside CDSCO lists).
  5. **A Tamil-first voice UI** for the counter and for patients.
  6. **Expiry-aware triage and a returns workflow** (distributor return note, cut-strip handling).
- If CDSCO's JSON feed really exists, Textract or LLM PDF parsing becomes a fallback, not the core. The KAIROS AWS story should then lean on Bedrock (state-circular parsing, Tamil voice and SMS, return-note drafting), DynamoDB, SNS/Pinpoint and Lambda schedules, not on Textract.

### Gaps
- Whether Tata 1mg, PharmEasy, Apollo 24|7 or Truemeds show NSQ or recall warnings: not checked.
- GoFrugal, RetailGraph, Medeil and other pharmacy POS recall features: not checked.
- The CDSCO JSON or cdscoonline feed is claimed only in GitHub READMEs. It must be verified from a network that can reach CDSCO before the PRD depends on it.
- No Devpost search was run (Devpost search pages were not fetched).

---

## Q6. Product scope (24–48h MVP and stretch) and what the target juries reward

### Takeaway
The MVP should be a pharmacist counter app:
- Ingest central and state NSQ/spurious data (JSON if available, PDFs as fallback).
- Screen a purchase invoice CSV and individual scans (H2 QR, then OCR, then manual).
- Match on manufacturer, batch and product with explainable confidence.
- Show red or amber results citing the exact alert row.
- Log every check to a diligence ledger.
- Demo "who did I sell this to?" with a Tamil SMS or voice recall.

This meets KAIROS's 25-point working-prototype weight and AWS-depth expectations, Hacksprint's "Wow-Factor/Practicality", and HACK 2027's "working prototype + impact".

### Cited Findings
- **KAIROS 2027 rubric:** 100 published points (problem 15, solution/impact 20, working prototype 25, innovation 15, technical implementation 15, presentation 10) plus 100 hidden integrity points ("commit authenticity, code originality, independent problem solving, architectural rigor, and table-side defense consistency"). AWS is "strongly encouraged", the jury includes AWS Solutions Architects, and Checkpoint 1 is an "Architecture & Cloud Feasibility Gate". — [kairos2027.in](https://kairos2027.in/); [KAIROS rules](https://www.kairos2027.in/rules) (via local note `research_notes/Hackathon picks reverified and schedule/cluster2_agritech_kairos_hacksprint.md`)
- **Hacksprint 3.0** judging factors: "Technicality, Originality, Practicality, Aesthetics, Wow-Factor". The guidelines also mention innovation, feasibility, scalability and real-world impact. — [Devfolio API](https://api.devfolio.co/api/hackathons/hacksprint-3); [hacksprint.tech guidelines](https://www.hacksprint.tech/guidelines) (via the same local note)
- **HACK 2027 (SIMATS)** finale criteria: Innovation & Uniqueness, Technical Execution & Working Prototype, Impact & Feasibility, Final Presentation. Teams "prototype from scratch". — [hack2027.in](https://hack2027.in/); [Devfolio API](https://api.devfolio.co/api/hackathons/hack2027) (via local note `cluster4_hack2027_hacknexus_microhack.md`)
- **ImpactHack (MLH):** no published criteria. AI use must be disclosed ("If you do not credit your AI usage, you will be disqualified"), and there must be no prior work. — [impact-hack.com](https://impact-hack.com/); [MLH guide](https://guide.mlh.com/general-information/judging-and-submissions/rules-for-your-hackathon) (via local note `cluster6_impacthack_hackindia_shebuilds.md`)
- **HackNexus MedTech:** no judging criteria were published, per the earlier notes. — local note `cluster4_hack2027_hacknexus_microhack.md`
- **Existing builds set the bar:** StripSafe already does OCR, fuzzy matching and a chemist CSV mode with a live demo. RecallReach already does CSV import, recall classes, an SES email ledger and inspector roles. — [StripSafe](https://github.com/Ritesh-Root/stripsafe); [RecallReach](https://github.com/Aryandx/recallreach)

### Inferences (proposed scope)

**MVP (24–48h, built fresh at each event)**
1. **Ingest:** the central and state NSQ/spurious lists for the last 12–24 months, normalised into one batch table. Fields: product, generic, batch, mfg and exp dates, manufacturer plus normalised manufacturer key, failure reason, reporting lab, alert month, list type (NSQ/spurious), source URL and row number. JSON feed if verified, otherwise pdfplumber/Textract plus an LLM for row repair. Pre-event data prep is allowed as "data", but code must be new at each event (`context.md`).
2. **Match API:** batch normalisation (case, spaces, hyphens, OCR confusions) plus manufacturer fuzzy match plus product/generic match, returning confirmed / check / clear with reasons. A batch number never matches on its own. Unbranded rows ("Brand Name: NA") match on generic plus manufacturer.
3. **Counter UI** (PWA, works on the pharmacist's phone):
   - Scan the H2 QR, else OCR the label, else type it.
   - The screen turns red or amber, cites "CDSCO State NSQ alert, Oct 2026, row N, reported by DTL Chennai" and shows expiry.
   - A Tamil and English voice reads the result.
4. **Invoice screen:** upload a distributor invoice or purchase CSV and get a quarantine list.
5. **Diligence ledger:** every check is logged with a timestamp, data version and result. Export a PDF register.
6. **Demo hook:**
   - A real row from the latest list. The card proposes Pregabalin 300 mg, batch 531-761 (Oct 2026). Re-verify it against the actual list on demo day.
   - Plus a near-miss case (same batch number, different manufacturer → "clear, but similar batch listed for X"), to show false-positive control.

**Stretch (48h teams, or later events)**
- **Consumer recall:** sales ledger, then "who bought batch X", then a consented Tamil SMS or voice call. Bedrock drafts patient-safe wording ("do not stop prescribed medicine; return to pharmacy").
- **Return-note agent:** drafts a distributor return or debit note and tracks acknowledgement.
- **State-circular ingestion:** Kerala, Telangana and TN directorate bans, parsed by an LLM with a human confirmation step.
- **Nightly re-screen of on-hand stock** and a WhatsApp or SNS push to the owner.
- **Inspector read-only view.**
- **Analytics** (the ImpactHack "NSQ-Radar" variant): manufacturer and state failure trends to prioritise sampling.

**AWS mapping for KAIROS:** S3 (raw lists), Lambda + EventBridge (daily fetch), Textract (PDF fallback), Bedrock (row repair, circular parsing, Tamil messages), DynamoDB (batch table and ledger), API Gateway, SNS/Pinpoint (alerts), Polly (Tamil voice; check that a Tamil voice is available). Polly's Tamil support was **not verified**.

**Per-event framing**
- KAIROS: lead with AWS depth and the diligence ledger.
- Hacksprint/HackNexus MedTech: lead with the patient recall and the Coldrif story.
- HACK 2027 AI/ML: lead with the matching model (OCR-robust batch matching, manufacturer entity resolution) and precision/recall numbers.
- ImpactHack: the NSQ-Radar sampling-prioritisation variant (already assigned by the council).

### Gaps
- KAIROS has not stated whether AI coding assistants are allowed (the card says "ask").
- HackNexus and ImpactHack publish no criteria.
- Amazon Polly's Tamil voice support and Bedrock model availability in ap-south-1 were not checked.

---

## Q7. Success metrics

### Takeaway
Use three tiers of metrics: accuracy (precision on "confirmed" alerts, recall on held-out real rows), latency (from list publication to counter alert, and from scan to verdict), and adoption and outcome (share of purchase lines screened, quarantines actioned, patients reached). For demos, anchor on accuracy figures measured on real CDSCO rows, plus the 24-hour Class I alert benchmark from CDSCO's own guideline.

### Cited Findings
- **Benchmark from CDSCO's recall guideline:** for Class I recalls, the alert is "ensured within 24 hours" and physical recall within 72 hours. — [CDSCO RRAS 2024 (snippet)](https://cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/biologicals/Guidelinerapid24.pdf)
- **Comparator accuracy:** RecallReach reports 91.1% precision and 90% recall overall, and 100% precision in its CONFIRMED band, on a constructed test set. — [RecallReach](https://github.com/Aryandx/recallreach)
- **Data volume** for test sets: about 6,450–6,975 NSQ rows for 2019–2026, per the two READMEs. — [RecallReach](https://github.com/Aryandx/recallreach); [StripSafe](https://github.com/Ritesh-Root/stripsafe)
- **Market-level outcome:** Karnataka recalled ₹1.85 crore of medicines in 2025-26. This could be a baseline for "value of stock quarantined". — [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/karnataka-launches-real-time-portal-to-freeze-nsq-drugs-track-ndps-medicine-sales-170872)

### Inferences (proposed metrics; targets are our proposals, not sourced)
- **Accuracy:**
  - Confirmed-band precision of at least 99% (no false reds on a held-out set of real rows plus synthetic look-alikes).
  - Recall of at least 95% on real rows with OCR noise injected.
  - OCR batch-field exact-match rate reported separately.
  - QR path: 100% field extraction.
- **Freshness:** a new CDSCO or state list is ingested and live within 24 hours of publication, matching the Class I benchmark. Show "data as of" on every verdict.
- **Speed:** scan to verdict in 3 seconds or less on a mid-range Android phone; a 200-line invoice screened in 10 seconds or less.
- **Coverage:** share of rows parsed per list (target 98% or more, with failures queued for human review). Share of reporting states covered.
- **Adoption (pilot):**
  - Share of purchase lines screened per shop per week.
  - Number of shops (target 5 pilot pharmacies in Coimbatore or Chennai).
  - Median time from alert to quarantine.
- **Outcome:** listed units quarantined or returned; consented patients reached per recall; inspector-register exports.
- **Hackathon-specific:** live demo with a real current-month row; a confusion matrix shown on the slide; commit history split across humans (KAIROS integrity points).

### Gaps
- No published baseline for current alert-to-shelf removal time in TN, so improvement cannot yet be quantified.
- No real pharmacy inventory data available. Pilot data would need consent and anonymisation.

---

## Q8. Ethical and legal risks (false positives, defamation, medical advice, data)

### Takeaway
The main risks:
- **False positives:** batch numbers collide across manufacturers.
- **False negatives:** "not listed" is not "safe".
- **Defamation:** spurious batches carry a genuine company's brand, as with Telma AM.
- **Medical advice:** patients stopping essential drugs.
- **Data staleness or unavailability:** CDSCO pages are often unreachable.

Mitigations: require manufacturer plus batch to match, use regulator wording only ("listed in CDSCO alert X"; "purported to be spurious"), show a "data as of" date and the source row, never say "safe" or "fake", route patients to the pharmacist or doctor, and keep a human in the loop for anything parsed by an LLM.

### Cited Findings
- **Batch numbers alone are unreliable:** RecallReach's design rule is "Batch numbers alone cannot trigger an alert". StripSafe counts a near miss only when the manufacturer and product also agree. — [RecallReach](https://github.com/Aryandx/recallreach); [StripSafe](https://github.com/Ritesh-Root/stripsafe)
- **NSQ is batch-specific:** CDSCO says a result "applies only to the batch tested" and does not by itself raise concerns about other batches. Medical Dialogues adds that findings "relate to the specific batches tested" and "should not automatically be applied to every batch of a named product or brand." — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/); [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065)
- **Spurious batches use a genuine company's name.** On Telma AM, the labelled company said it did not make the batch, and CDSCO lists the manufacturer as under investigation ("The product is purported to be spurious"). — [The South First](https://thesouthfirst.com/health/fake-drugs-in-the-market-cdsco-flags-blood-pressure-drug-telma-am-spurious-220-medicine-batches-fail-tests/)
  - The Oct 2026 Assam spurious product was "made by unauthorised manufacturers using another company's brand name". — [Elets](https://ehealth.eletsonline.com/2026/11/cdsco-nsq-drug-alert/)
- **Some alerts omit manufacturer names.** One report notes a recent alert "did not specify the original manufacturers' names". — search summary citing [Medical Dialogues spurious alerts](https://medicaldialogues.in/amp/news/industry/pharma/cdsco-flags-7-batches-of-popular-medicines-as-purportedly-spurious-in-december-163217) (not opened)
- **Medical-advice disclaimers used by peers:**
  - Blacklisted: not medical advice; "speak to a doctor or pharmacist before stopping any medicine". — [Blacklisted](https://blacklisted.co.in/medicines/nsq/2026-07)
  - StripSafe "doesn't call a medicine safe, and it is not medical advice". — [StripSafe](https://github.com/Ritesh-Root/stripsafe)
- **Missing state data:** the June 2025 state alert received no data from Delhi, Gujarat or UP, and TN was absent from at least one earlier alert. — [Medical Dialogues](https://medicaldialogues.in/amp/news/industry/pharma/cdsco/state-drug-alert-130-batches-found-not-of-standard-quality-in-june-no-data-received-from-delhi-gujarat-up-152090); [Medical Dialogues](https://medicaldialogues.in/news/industry/pharma/93-formulations-declared-not-of-standard-quality-as-per-data-provided-by-states-cdsco-drug-alert-144167)
- **Lab disagreements:** in Karnataka, state and central labs disagreed on 13 of 22 IV-fluid batches. — [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fsubstandard-iv-solution-dinesh-for-action-against-drug-firm-3304104) (search summary)
- **Source availability:** cdsco.gov.in and cdscoonline.gov.in returned connection resets or HTTP 503 from this environment on 16 Dec 2026 (observed directly).

### Inferences
- **Wording rules for the PRD:**
  - Red: "This batch (manufacturer + batch) appears in CDSCO State NSQ Alert, Oct 2026, row N: reason '…'."
  - Amber: "Similar batch listed for a different manufacturer: verify the label."
  - Green: "Not found in alerts up to <date>. This is not a quality certificate."
  - For spurious rows, add "Purported spurious; the named company may not be the maker."
  - Never say "fake", "unsafe" or "safe".
- **Patient flow:** never instruct a patient to stop medicine. Say "contact your pharmacist or doctor; do not stop prescribed treatment without advice", and give the TN directorate helpline only for TN bans.
- **Defamation and product-disparagement exposure** is lowest when the app reproduces regulator data verbatim with a link and date, and does no scoring or ranking of brands in the counter app. A manufacturer league table (the NSQ-Radar variant) carries more risk. Frame it as "regulator-reported failures", normalise by sample counts, and show disclaimers.
- **LLM parsing risk:** a hallucinated batch number could wrongly flag a product. Every LLM-repaired row should keep the raw text and a confidence score, and hits on LLM-repaired rows should go to amber, not red.
- **Patient contact data** for recalls is personal data, so consent capture and retention limits are needed. India's DPDP Act 2023 likely applies. **Not researched this session; verify.**
- **Commercial risk:** pharmacists may fear that the diligence log becomes evidence against them. Make the ledger owner-controlled and exportable, not uploaded to regulators by default.

### Gaps (including all sources that could not be opened)
- No Indian case law found on liability of third-party apps for republishing CDSCO NSQ data. DPDP Act obligations were not researched.
- **Could not open:**
  - cdsco.gov.in Latest-Alerts page and all CDSCO PDFs, including the Recall & Rapid Alert guideline (Guidelinerapid24.pdf), the "Regulatory guidelines on taking action on NSQ drugs" PDF and the monthly NSQ PDFs. All returned HTTP 503 or a connection reset.
  - cdscoonline.gov.in (connection reset).
  - pib.gov.in PRID 2277691 (HTTP 403).
  - Reddit search (blocked for the fetch tool).
  - X/Twitter (not attempted).
  - GitHub API README reads for most repos (session lacked repo access; three READMEs read via WebFetch instead).
  - Sansad e-library PDFs (not opened; figures via news reports).
- **Not checked:** 1mg, PharmEasy, Apollo 24|7, GoFrugal and other POS recall features; Devpost search; the API QR mandate; SUGAM/ONDLS or a national drug database; Amazon Polly Tamil; the final status of revised Schedule M after Dec 2025.
