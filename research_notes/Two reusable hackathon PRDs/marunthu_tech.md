# Marunthu-Check: technical path (data sources, parsing, pack reading, matching, architecture, risks)

Researcher notes, 16 Dec 2026. "Spike" means code I wrote and ran in the sandbox. The scripts are in `/tmp/claude-0/s/297463451786/scratchpad/marunthu_spike/scripts/` and the downloads are in `.../marunthu_spike/dl/`, `dl2/`, `dl3/` and `gh/`. All Python ran with `-I`, from a venv in `.../marunthu_spike/venv`. These scripts are for learning only: the event rules say code must be new at each event (see context.md), so do not copy them into an event repo. Reuse the specs, the numbers and the seed data.

---

## Q1. Where are the NSQ and spurious alerts published, in what format, and can we get them?

### Takeaway
Since 28 Aug 2025 the official source is a CDSCO portal page backed by JSON, not monthly PDFs. The page is cdsco.gov.in `/Notifications/nsq-drugs/`, which embeds `cdscoonline.gov.in/CDSCO/viewPublicNSQDrug`. It covers central (CDSCO) labs and state labs, plus a separate spurious tab. Every row has the same 10 fields: product, brand, batch, mfg date, expiry date, manufacturer, NSQ result, reporting source, lab/state, and month. Both cdsco.gov.in and cdscoonline.gov.in were unreachable from this sandbox, which looks like a block on non-Indian IPs. Medical Dialogues mirrors the full monthly tables as HTML, and older PDFs at `medicaldialogues.in/pdf_upload/`. A public GitHub snapshot of the portal JSON (6,975 rows) let me test everything at scale.

### Cited Findings
**Official pages and URL patterns**
- Legacy "Latest Alerts" / "Alerts" pages: https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts and https://cdsco.gov.in/opencms/opencms/en/Notifications/Alerts — [search listing](https://cdsco.gov.in/opencms/opencms/en/Notifications/Alerts). Search snippets show the Alerts page lists "CDSCO NSQ alert for the month of June 2025" (released 2025-Jul-18) and a notice "Availability of NSQ Alert on New Link in CDSCO Website" dated 2025-Aug-28 — [CDSCO Alerts (search snippet)](https://cdsco.gov.in/opencms/opencms/en/Alerts/).
- Legacy PDFs sit under one folder, but the filenames follow no fixed pattern, so they cannot be predicted: `.../UploadCDSCOWeb/2018/UploadAlertsFiles/Drug%20NSQ%20Alert%20April%202024.pdf`, `.../NSQ%20Alert%20For%20The%20Month%20of%20March-2025.pdf`, `.../STATE NSQ MAY-2025.pdf`, `.../STATE%20NSQ%20%20June%20-2025.pdf`, `.../NSQ%20ALERT%20FOR%20THE%20MONTH%20OF%20October-2024%20for%20website.pdf` — [example 1](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/Drug%20NSQ%20Alert%20April%202024.pdf), [example 2](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/NSQ%20Alert%20For%20The%20Month%20of%20March-2025.pdf), [example 3](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/STATE%20NSQ%20%20June%20-2025.pdf).
- New NSQ page: https://cdsco.gov.in/opencms/opencms/en/Notifications/nsq-drugs. It is described as offering search by product name, manufacturing details and NSQ result, and was launched by the 28 Aug 2025 notice — [legalitysimplified (search snippet)](https://www.legalitysimplified.com/cdsco-launches-new-dedicated-portal-for-nsq-drug-alerts); [Corpseed, 1 Sep 2025](https://www.corpseed.com/news/cdsco-launches-dedicated-link-for-nsq-drug-alerts).
- The page embeds https://cdscoonline.gov.in/CDSCO/viewPublicNSQDrug, which loads its tables from plain GET endpoints that return `{"aaData":[...]}`. Endpoints: `GET /CDSCO/filteredNsqDrugTable?month=Aug-2026&source=All&tab=nsq` (`source` = All | State | CDL; 220 rows for AUG-2026), `GET /CDSCO/viewPublicSpuriousDrugData`, and `GET /CDSCO/filteredSpuriousDrugTable`. Row fields: `str_product_name, str_brand_name, str_batch_no, dt_manufacturing_date, dt_expiry_date, str_manufactured_by, str_nsq_result, str_reporting_source, str_reported_by_lab_or_state, dt_reporting_month_year`. The text decodes as Latin-1 / windows-1252. The last monthly NSQ PDF on the legacy Alerts page is June 2025. All of this comes from a third-party README; I could not check it myself because the host was blocked — [stripsafe README](https://github.com/Ritesh-Root/stripsafe).
- A second scraper also describes the NSQ lists as JSON on cdscoonline.gov.in (NSQ 2019-01 to 2026-12, 7,279 rows; spurious 2025-06 to 2026-12, 50 rows), and says it uses "Indian proxies" for the CDSCO hosts — [s1d-labs/cdsco README](https://github.com/s1d-labs/cdsco).
- The legacy PDF preamble says: "drug samples are picked from sales/distribution point, analyzed and list of Not of Standard Quality (NSQ) drugs are displayed on CDSCO portal on monthly basis" — [Feb 2025 NSQ PDF, Medical Dialogues mirror](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-feb-2025-280934.pdf).

**Monthly volume and timing (2026)**
- October 2026: central and state labs flagged 324 samples (NewsOnAir, 25 Nov 2026) — [NewsOnAir](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/). Medical Dialogues split this into 37 central rows (published 25 Nov 2026) and 287 state rows (published 26 Nov 2026) — [MD central Oct](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994), [MD state Oct](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065). 37 + 287 = 324.
- September 2026: 330 samples — [NewsOnAir](https://newsonair.gov.in/cdsco-flags-330-drug-samples-as-not-of-standard-quality-in-september-2026/). Medical Dialogues gives 42 central rows (published 23 Oct 2026) and 288 state rows (published 25 Oct 2026) — [MD central Sep](https://medicaldialogues.in/news/industry/pharma/nsq-alert-42-drug-surgical-product-samples-fail-cdsco-quality-tests-in-september-181886), [MD state Sep](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-cdsco-flags-288-samples-including-thyrox-mounjaro-as-nsq-in-september-181964).
- I found no November 2026 list as of 16 Dec 2026 (web search, 16 Dec).
- FY26: 3,012 samples NSQ and 283 spurious or adulterated, out of 1,41,322 tested. This is a Lok Sabha reply as quoted in a GitHub README; I did not verify the primary source — [stripsafe README](https://github.com/Ritesh-Root/stripsafe).

**Columns: what I actually saw (spike)**
- Medical Dialogues HTML tables, 2026: `S.No | Name of Product | Batch No | Manufacturing Date | Expiry Date | Manufactured By | NSQ Result | Reporting Source | Reporting by Lab/State | Reporting Month & Year`. Brand sits inside the product cell as "(Brand Name : NA)" or "(Brand Name : Azithral 500 Tablets)". Example row: `Pregabalin Capsules IP 300 mg (Brand Name : NA) | 531-761 | Feb-2026 | Jan-2029 | Signature Phytochemical Industries ,122, MI, Selaqui Industrial Area, Dehradun | ...Uniformity of weight and Assay... | CDSCO Labs | CDL, Kolkata | OCT-2026` — [MD central Oct](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994); spike `scripts/html_tables.py`.
- Legacy PDFs (2024–25): 8 columns, `S.No | Product/Drug Name | Batch No. | Manufacturing Date | Expiry Date | Manufactured By | NSQ Result | Reported by CDSCO Laboratory`. They have a section header "A. CDSCO/Central Laboratories" or "B. State Laboratories". Spurious items sit inline, with "Spurious" in the NSQ Result column (e.g. Sucralfate USP, batch LSU2409105, Legend Industries, Feb 2025; Gentamicin Injection, batch GM-19, "SPURIOUS", Jan 2025) — [Feb 2025 PDF](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-feb-2025-280934.pdf), [Jan 2025 PDF](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-january-2025-277058.pdf); spike `scripts/count_rows.py`.
- The state PDF for Sep 2024 ends with a note that the licensing authorities of many states, including Tamil Nadu, Puducherry, Telangana, Gujarat and West Bengal, "have not submitted any data" for the August 2024 NSQ alert — [State NSQ Sep 2024 PDF (MD mirror)](https://medicaldialogues.in/pdf_upload/state-nsq-alert-for-the-month-of-sept-2024-258534.pdf).
- Portal JSON snapshot fields, as committed by a third party on 25 Nov 2026 (`sourceBase: https://cdscoonline.gov.in/CDSCO`, 93 months JAN-2019 to SEP-2026, 6,975 rows = 6,926 NSQ + 49 spurious): `productName, brandName, batchNo, mfgDate, expDate, manufacturedBy, result, source, reportedBy, month, dosageForm, remarks` — [stripsafe data/alerts.json](https://raw.githubusercontent.com/Ritesh-Root/stripsafe/HEAD/data/alerts.json); spike `scripts/portal_stats.py`.

**Mirrors and other aggregators**
- Medical Dialogues hosts the CDSCO PDFs at `https://medicaldialogues.in/pdf_upload/<slug>-<id>.pdf` (e.g. `nsq-alert-for-the-month-of-feb-2025-280934.pdf`, `state-nsq-alert-for-the-month-of-sept-2024-258534.pdf`). For 2026 months it publishes the full tables as HTML. The state-lab tables run past 280 rows, split into three `<table>` blocks — [MD pdf_upload examples (search result)](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-november-2024-1-267676.pdf); spike.
- A Medical Dialogues topic hub tracks the monthly posts — https://medicaldialogues.in/topics/cdsco-drug-alert ([link found in article HTML](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994)).
- nsq-india is an open REST API (MIT): "10,300 alerts across March 2013 – Dec 2026", built from CDSCO PDFs (pre-2019) plus the "new HTML endpoint (2019–present)", with `GET /alerts` and filters. The hosted demo at https://nsq-india.onrender.com timed out from the sandbox — [nsq-india README](https://github.com/Tusm11/nsq-india); spike (curl timeout after 60 s).
- PIB and NewsOnAir carry monthly summaries (counts only, no rows) — [NewsOnAir Oct 2026](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/).

### Inferences
- Primary ingest for the build should be the cdscoonline JSON endpoint: one GET per month and source, with no PDF parsing. Run it from an Indian IP: the team's laptops, venue Wi-Fi, or AWS Lambda in ap-south-1 (Mumbai). Whether Mumbai-region egress is accepted is an inference I have not tested. Keep the Medical Dialogues HTML or PDF as a fallback parser, and keep the PDF parser for any month before 2019.
- Lists appear about 3–4 weeks after the month ends: the Sep list landed 23–25 Oct and the Oct list 25–26 Nov. So the Nov 2026 list should appear in late December and the Dec 2026 list around late January 2027, possibly during KAIROS (22–24 Jan). A "new list just dropped" live-ingest moment is plausible for the demo, but not guaranteed.
- "Reporting month" is the month of the alert, not of manufacture. The app should always show "data as of <latest month ingested>".

### Gaps
- I could not open cdsco.gov.in (curl: connection reset, "ws_closed_mid_exchange"; WebFetch: HTTP 503) or cdscoonline.gov.in (same errors). Endpoint names and fields therefore come from third-party READMEs, cross-checked only indirectly: the Medical Dialogues column names match the JSON field names one for one.
- The CDSCO notice text of 28 Aug 2025, and whether the portal has an official download or export button, are unverified.
- Wayback Machine (web.archive.org) was blocked, both by curl reset and by WebFetch refusal.
- State drug-control sites: dc.kerala.gov.in returned "509 Bandwidth Limit Exceeded" (HTTP 500), and drugscontrol.tn.gov.in and tnhealth.tn.gov.in did not connect. I could not check whether Tamil Nadu publishes its own NSQ list.

---

## Q2. Parsing a sample: what worked, and how to normalise batch, manufacturer and brand

### Takeaway
On the text-based CDSCO PDFs, pdfplumber's default `extract_tables()` recovered 100% of numbered rows (47/47, 52/52, 18/18). Camelot-lattice got 9–42 and tabula-lattice 3–5 under the same row rule. Rows split across a page break need a merge step. For 2026 data, HTML or JSON is cleaner than any PDF, but the portal data is itself messy. Matching must use normalised batch keys plus fuzzy manufacturer names, because 86% of rows have no brand.

### Cited Findings
**What I ran: PDF parser comparison** (`scripts/parse_compare.py`, `scripts/count_rows.py`, `scripts/recall.py`; pdfplumber 0.11.11, camelot-py 2.2.0, tabula-py 2.11.0 on Java)
- Feb 2025 central PDF (6 pages, text layer, 0 images): pdfplumber 47/47 numbered rows; camelot-lattice 9; tabula-lattice 5, because tabula consumes the first row as a header. 1 continuation row from a page break — [source PDF](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-feb-2025-280934.pdf); spike.
- Jan 2025 central PDF (10 pages): pdfplumber 52/52; camelot-lattice 42; tabula 4. 6 continuation rows — [source PDF](https://medicaldialogues.in/pdf_upload/nsq-alert-for-the-month-of-january-2025-277058.pdf); spike.
- Sep 2024 state PDF (5 pages): pdfplumber 18/18; camelot-lattice 9; tabula 3. 2 continuation rows — [source PDF](https://medicaldialogues.in/pdf_upload/state-nsq-alert-for-the-month-of-sept-2024-258534.pdf); spike.
- Camelot-stream split each page into 1–8 columns with header lines spread over several rows, so it is not usable without heavy cleanup. Cells keep newlines, which come out as `\r` in tabula and `\n` in pdfplumber. Run times were 0.3–2.6 s per file (spike).
- I did not need OCR (Textract or LLM) for these PDFs: they have a text layer, created by Word (spike: `chars p1` = 1,351–1,814, `images p1` = 0).

**What I ran: unified seed table** (`scripts/build_seed.py` → `dl/nsq_seed.csv`)
- 770 rows: MD HTML Oct-2026 central 37, Oct-2026 state 286, Sep-2026 central 42, Sep-2026 state 288, plus PDFs Jan-2025 52, Feb-2025 47 and Sep-2024 state 18. The Oct state headline says 287; my dedupe key (product, batch, manufacturer prefix, month) merged one identical pair (spike).
- Medical Dialogues against the portal snapshot for SEP-2026: 326 MD batch keys, 327 in the portal, overlap 326. MD is a faithful mirror (spike, `portal_stats.py`).

**What I ran: data quality of the portal snapshot (6,975 rows)** (`scripts/portal_stats.py`)
- Source labels are inconsistent: "CDSCO lab" 2,407, "State lab" 2,006, "State Lab" 1,797, "CDSCO Labs" 760, "Not applicable" 5.
- Brand empty or "NA" in 5,997 of 6,975 rows (86%). Expiry empty in 115 rows. 30 placeholder batches ("Not Mentioned", "1", "6"…). 14 batches with trailing junk such as `RT-180380,`. 50 rows where the "manufactured by" field holds batch/date text (e.g. "B. No.: LTPNB2810, Mfg dt: 07/2018 … Mfd by: M/s. Samarth Life Sciences…") — [snapshot](https://raw.githubusercontent.com/Ritesh-Root/stripsafe/HEAD/data/alerts.json); spike.
- Batch-key length (letters and digits only): 426 rows (6%) have 4 or fewer characters; most fall at 6–9 (1,061 / 1,868 / 1,723 / 912 rows for lengths 6/7/8/9) (spike).
- 93 of 6,658 batch keys appear with more than one manufacturer key. Most are spelling variants of one firm ("aspen lifesciences" vs "aspen lifescieces", "mankind pharma" vs "mandkind pharma"). Genuine cross-firm collisions are mostly short keys such as "02" and "04" (18 of the 93 are 4 characters or fewer) (spike).
- 2,479 distinct manufacturer keys. Top counts: unicure 97, jackson laboratories 84, martin brown bio sciences 58, and "under investigation" 54, which marks spurious rows with no confirmed maker (spike).
- 1,178 pairs of batches from the same manufacturer that differ by one character (e.g. AS-6364 / AS-6365 from Yacca Pharmaceuticals; LZR-2208 from Apple Formulations). Firms often have several consecutive batches listed (spike).
- Date formats seen: `11/2023`, `Mar-24`, `12/23` (PDFs), `Mar-2026` (HTML/JSON), `09-2026`. Batch formats seen: `H T N257D`, `D 1 272/24-25`, `L2403/2`, `TP2OX-20`, `C-0050126D`, `2508000965` (spike).

**Normalisation rules that worked in the spike** (`scripts/matcher.py`)
- `batch_key` = uppercase with every non-alphanumeric removed (`"H T N257D"` → `HTN257D`, `531-761` → `531761`).
- `batch_fold` = batch_key with OCR look-alikes mapped (O/Q/D→0, I/L/|→1, S→5, B→8, Z→2, G→6). Use it only for OCR input.
- `month_key` parses all the date formats above to `YYYY-MM`; 115 portal rows stay null because the field is empty.
- `mfr_key`: lowercase; cut at "Mrk./Mkt./Marketed by"; drop "(Unit …)"; keep the text before the first comma; cut at address tokens (k no, plot, khasra, village, sector, industrial, road, gidc, midc, sidcul…); strip legal words (M/s, Pvt, Ltd, Limited, Private, Unit-II…). Results: "M/s. Martin & Brown Bio- Sciences Pvt. Ltd. K. No. 918/419…" → `martin brown bio sciences`; "Intas Pharmaceuticals Ltd. , Samardung Road…" → `intas pharmaceuticals`.
- Manufacturer similarity: remove generic words (pharmaceuticals, pharma, healthcare, labs, lifesciences, biotech, remedies, formulations, surgicals…). Then take min(token_set_ratio, max(token_sort_ratio, partial_ratio)) using RapidFuzz 3.14.7. Plain `token_set_ratio` scored a false 100 when one name was a subset of another; this fix took the "same batch, other manufacturer" false alarms from 2/200 to 0/200 (spike).
- Brand: take it from "(Brand Name : X)", or from a trailing parenthesis in PDFs ("Haloperidol Injection IP (Radipace)"). Brand known in 435 of 770 seed rows and 978 of 6,975 portal rows (spike).

### Inferences
- Treat CDSCO rows as a noisy registry, not ground truth. Store `*_raw` next to the normalised fields, and show the raw CDSCO line as the citation on every hit.
- Manufacturer resolution needs an alias table: cluster `mfr_key` values with RapidFuzz at 90 or above, plus manual merges for the top 100. Seed it from CDSCO's rule-84AB brand-name list (Q4).
- For spurious rows, "manufactured by" is the firm named on the fake label, which usually denies making it, or reads "under investigation". The UI wording must differ for spurious rows.

### Gaps
- I did not test Textract or an LLM on scanned PDFs; none of the samples were scanned.
- I did not test the newest legacy PDFs (Mar–Jun 2025) directly, because cdsco.gov.in was blocked.

---

## Q3. Reading the pack: barcodes, QR (Schedule H2 / APIs) and OCR of the printed batch and expiry

### Takeaway
Since 1 Aug 2023 only the "top 300 brands" (Schedule H2) must carry a QR code or barcode. The June 2026 amendment extends it to all vaccines, NDPS and anti-cancer drugs from 1 Jul 2027, and to antimicrobials from 1 Jul 2028. Most NSQ rows are unbranded generics, so printed-text OCR plus manual typing stays the main path for 2027 hackathons. In tests, GS1 DataMatrix decoding was robust, and dense text QR codes failed when small or blurred. On synthetic foil images, RapidOCR (PaddleOCR PP-OCRv3 ONNX) read batches better than Tesseract. Real-photo accuracy reported by another project is poor, so a confirm step is required.

### Cited Findings
**Regulation and payload**
- Schedule H2 (GSR 823(E), 17 Nov 2022) applies from 1 Aug 2023 to the top 300 brands. Its listed particulars are: unique product identification code, proper and generic name, brand name, name and address of manufacturer, batch number, date of manufacturing, date of expiry, and manufacturing licence number — [CDSCO FAQ on QR code, 21.07.2023 (search snippet)](https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadPublic_NoticesFiles/Final%20FAQs%20on%20QR%20code%2021.07.2023.pdf); [GS1 India implementation guide (search snippet)](https://www.gs1india.org/wp-content/uploads/Implementation-Guide-1.pdf).
- PIB, 25 Jun 2026: amendments bring "all vaccines, antimicrobials, narcotic and psychotropic drugs … and all anti-cancer drugs" under Schedule H2. "The QR Code shall carry nine key data elements … unique product identification code, proper and generic name of the drug, brand name, name and address of the manufacturer, batch number, date of manufacture, date of expiry, manufacturing licence number, and details of excipients." It goes "on the primary packaging label of the product or, where there is inadequate space, on the secondary packaging label". Vaccines, NDPS and anti-cancer drugs from 1 July 2027; antimicrobials from 1 July 2028 — [PIB PRID 2277691](https://pib.gov.in/PressReleasePage.aspx?PRID=2277691) (fetched with curl; WebFetch got 403); [Onmanorama, 26 Jun 2026](https://www.onmanorama.com/upsc/current-affairs/2026/06/26/qr-codes-now-mandatory-for-vaccines-cancer-drugs.amp.html).
- API (bulk drug) labels must carry a QR code at each level of packaging under Drugs (Amendment) Rules 2022, notified 18 Jan 2022 and in force from 1 Jan 2023. The fields are UPIC, API name, brand (if any), manufacturer name and address, batch no., batch size, mfg date, expiry or retest date, serial shipping container code, manufacturing or import licence no., and special storage conditions — [SCC Online](https://www.scconline.com/post/2022/01/22/qr-codes-on-active-pharmaceutical-ingredients-mandatory-vide-drugs-amendment-rules-2022/). A search snippet gives the notification as GSR 20(E) — [search result citing Gazette](https://www.optelgroup.com/app/uploads/2022/02/drugs-amendment.pdf). The API QR is on bulk drums, not on the strips patients get.
- The GS1 Healthcare India paper (Oct 2023) says the GS1 Healthcare community "does NOT recommend the use of QR codes for product identification". The GS1 India guide recommends GS1 DataMatrix, with GTIN → GTIN+batch → GTIN+batch+serial (search snippets; both PDFs returned 403/404 to me) — [GS1 paper](https://www.gs1.org/docs/healthcare/position-papers/paper-gs1-hc-india-oct2023.pdf), [GS1 India guide](https://www.gs1india.org/wp-content/uploads/Implementation-Guide-1.pdf).
- The rule allows "Bar Code or QR Code" and does not fix the encoding. Vendor material describes "dynamic QR codes", i.e. URLs to a verification page — [Markem-Imaje blog](https://markem-imaje.com/blog/post/dynamic-qr-code-india); [hello-pharma (vendor summary)](https://hello-pharma.com/?p=5707).

**What I ran: barcode decoding** (`scripts/barcode_test.py`; zxing-cpp 3.2.2, Apache-2.0)
- GS1 DataMatrix created with `create_barcode(..., DataMatrix, gs1=True)`, payload `(01)08901234567890(17)290131(10)531-761(21)SN0000012345`. It decoded as symbology `]d2`, `ContentType.GS1`, with GS separators in the raw bytes, clean and also with Gaussian blur σ=2 and with 12° rotation plus σ=1 blur. Parsed AIs: 01=GTIN, 17=expiry YYMMDD, 10=batch, 21=serial (spike). Note: `options="gs1"` was silently ignored and produced `]d1` plain text.
- QR holding a short URL (75 chars) decoded at full size and at 40% scale (65 px), but failed at blur σ=3. QR holding all 8 H2 fields as text (about 190 chars) decoded clean, but failed at 40% scale (91 px) and at blur σ=3 (spike).
- An EAN-13 retail barcode decodes (`8901234567890`) but carries only the GTIN: no batch or expiry (spike).

**OCR engines**
- ML Kit Text Recognition v2 covers "Chinese, Devanagari, Japanese, Korean and Latin" scripts, with Android and iOS guides. Batch and expiry are Latin, so it fits; Tamil text on packs is not covered — [ML Kit docs](https://developers.google.com/ml-kit/vision/text-recognition/v2).
- Amazon Textract detects printed text "in more than 40 languages". The free tier gives 1,000 pages a month of DetectDocumentText for 3 months. The docs advise "at least 150 DPI". Textract Core is available in Asia Pacific (Mumbai) — [Textract FAQ](https://aws.amazon.com/textract/faqs/).
- RapidOCR 1.2.3 (Apache-2.0) ships PaddleOCR's `ch_PP-OCRv3_det/rec` and `ch_ppocr_mobile_v2.0_cls` as ONNX models (14 MB), with no Paddle runtime needed. Tesseract 5.3.4 is Apache-2.0 (spike: `pip show`, `/usr/share/doc/tesseract-ocr/copyright`).

**What I ran: OCR on synthetic strip images** (`scripts/ocr_test.py`). Each image had 3 lines: "B.No.: X", "MFD: … EXP: …", "Mfd. by: …". There were 8 real batch strings from the lists. Conditions: carton = black text on white; foil_print = dark ink on a metallic gradient with a glare band, noise, 3° rotation and blur 1.2; foil_embossed = light ink on the same foil background.

| condition | engine | batch exact | after O↔0 / I↔1 fold | expiry exact | typical misses |
|---|---|---|---|---|---|
| carton | Tesseract 5.3.4 (psm 6) | 8/8 | 8/8 | 8/8 | none |
| carton | RapidOCR (PP-OCRv3 ONNX) | 8/8 | 8/8 | 8/8 | none |
| foil_print | Tesseract | 6/8 | 6/8 | 8/8 | `TP2OX-20`→`TP2O0X-20`, `IJTD-11`→`JTD-11` |
| foil_print | RapidOCR | 7/8 | 8/8 | 8/8 | `IJTD-11`→`1JTD-11` |
| foil_embossed | Tesseract | 6/8 | 7/8 | 7/8 | `TP2OX-20`→`TP20X-20`, `IJTD-11`→`JTD-11` |
| foil_embossed | RapidOCR | 7/8 | 8/8 | 8/8 | `IJTD-11`→`1JTD-11` |

Tesseract also misread "MFD" as "MED", "BiieD" and "Mid." on foil, so field anchors must tolerate this. Runtime was about 0.15 s per image for Tesseract and about 0.4 s for RapidOCR on CPU (spike).
- Real photos are much harder. One open project reports: "OCR read the batch exactly in 3 of the 7 development photos … and in 1 of 4 reserved" photos (RapidOCR plus Tesseract; self-reported) — [MedCheck README](https://github.com/shashankedu02/MedCheck).

### Inferences
- Reader priority: (1) GS1 DataMatrix or QR if present, parsing GS1 AIs or a URL, which gives an exact batch; (2) OCR of the printed "B.No./Batch/Lot", "Exp", "Mfg" lines, then an editable confirm screen showing doubtful characters; (3) manual typing. Tag every input with `source = barcode | ocr | typed`, because the matcher behaves differently for each.
- On a phone, use ML Kit on-device (text plus barcode) or the browser `BarcodeDetector` / zxing-wasm. On the server, RapidOCR as the free default and Textract in the AWS variant.
- Foil pitfalls to design for: glare bands, embossed or laser-etched codes with no ink contrast, curved blisters, tiny fonts (about 1.5 mm), and the batch printed only on the carton end-flap. Ask users to photograph the carton flap when possible.

### Gaps
- No real strip photos were tested; the sandbox has no camera and I did not use any real photo dataset. Textract and ML Kit were not run: no AWS credentials, no Android device.
- I did not find what payload domestic H2 QR codes actually carry (URL or fields, GS1 or not), or whether there is a central verification database.
- DGFT export track-and-trace (GS1 on export packs) was not opened — [GS1 India DGFT manual (search result only)](https://www.gs1india.org/media/DGFT_Drug_Track_N_Trace_Implementation_Manual.pdf).

---

## Q4. Matching, confidence and avoiding false alarms; reference drug databases and licences

### Takeaway
Rule tested on 6,975 portal rows: exact batch key plus fuzzy manufacturer (≥85) plus an optional expiry-month check gives "LISTED". Batch alone, OCR-folded or 1-edit candidates give "CHECK_MANUALLY". Anything else gives "NOT_LISTED". In simulation this flagged 200/200 clean positives and 199/200 OCR-noised positives, with 0/200 false alarms for "same batch, other manufacturer". The cost of tolerating OCR errors is that 187/200 "same maker, batch one character off" cases become soft alerts. That is a real-world issue, because consecutive batches are common.

### Cited Findings
**What I ran: matcher evaluation** (`scripts/matcher.py`, `scripts/eval_match.py`; 1,000 queries per run over 6,975 rows in 1.9 s of pure Python). Scores: exact 0.6 / fold 0.5 / edit-1 0.3; manufacturer ≥85 adds 0.3, ≥70 adds 0.1, <70 subtracts 0.4; expiry month match adds 0.1, mismatch subtracts 0.2; a short batch (≤4) without a manufacturer match subtracts 0.3. Thresholds: LISTED ≥0.85, CHECK ≥0.5.

| case (n=200 each, random portal rows) | source=ocr (fold + 1-edit) | source=barcode/typed (exact only) |
|---|---|---|
| clean batch + full manufacturer + expiry | LISTED 200 | LISTED 200 |
| OCR-noised batch (O/0, I/1, S/5, B/8, hyphen dropped) + short maker name ("Signature Phytochem Ltd") | LISTED 199, NOT 1 | n/a |
| batch only, no manufacturer | CHECK 191, NOT 9 | CHECK 191, NOT 9 |
| same manufacturer, batch changed by 1 char | CHECK 187, NOT 10, LISTED 3* | NOT 197, LISTED 3* |
| same batch, different manufacturer | NOT 200 | NOT 200 |

*All 3 "LISTED" hits were real: the changed batch was another listed batch of the same firm (LZR-2208 Apple Formulations, RIX-040 Rippon Laboratories, NHD26176B Nest Healthcare). So no simulated case produced a false LISTED (spike).
- Example verdicts on the 770-row seed: `('531-761','Signature Phytochemical Industries','Jan-2029')` → LISTED 1.0; `('531761','Signature Phytochem','01/2029')` → LISTED; `('S31-761','Signature Phytochemical')` → CHECK_MANUALLY 0.8 (OCR fold); `('531-762', …)` → CHECK_MANUALLY 0.7 (edit-1); `('311')` with no manufacturer → NOT_LISTED; `('311','Brisk Surgicals Cotton Ltd','Mar-2028')` → LISTED. The same Oct-2026 queries against the portal snapshot returned NOT_LISTED because the snapshot ends at SEP-2026. Data freshness decides the verdict (spike).
- Another project takes the same "fail-closed" approach, defaulting to "Unable to verify" and labelling typed batches as user input — [MedCheck README](https://github.com/shashankedu02/MedCheck). stripsafe describes OCR look-alike fuzzy matching (0/O, 1/I/l, 5/S, 8/B, 2/Z) — [stripsafe README](https://github.com/Ritesh-Root/stripsafe).

**Reference drug databases**
- CDSCO's rule-84AB brand-name list has 110,608 rows (firm, licence number, generic name, brand). "Approved Drugs by CDSCO" has 9,013 rows; approvals 2018–2026 have 5,302 rows. All are on cdscoonline.gov.in, as listed by a scraper README — [s1d-labs/cdsco README](https://github.com/s1d-labs/cdsco). This is the best brand ↔ generic ↔ firm bridge, and it is government data.
- Jan Aushadhi (PMBJP): official annexure "The list of 2110 generic medicines under PMBJP till 31.12.2025" (97-page PDF with drug code, generic name and unit size). I downloaded it with curl (HTTP 200, 1.67 MB). pdfplumber's table mode produced sparse or empty cells, but its text mode is clean line by line ("1 1 Aceclofenac 100mg and Paracetamol 325mg Tablets 10's"), so parse it with regex — [PIB annexure PDF](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202626781701.pdf); spike.
- Kaggle "A-Z Medicine Dataset of India": more than 250K allopathy records, with prices as of Nov 2022; licence not shown in my results — [Baselight mirror listing](https://baselight.app/u/kaggle/dataset/shudhanshusingh_az_medicine_dataset_of_india). GitHub "Indian Medicine Dataset": 253,973 medicines with manufacturer and composition; licence not confirmed — [GitHub](https://www.github.com/junioralive/Indian-Medicine-Dataset).

### Inferences
- Verdict wording: LISTED = "This batch is listed in CDSCO's NSQ alert for OCT-2026 (CDL Kolkata): <reason>". CHECK_MANUALLY = "A batch one character away / with an unconfirmed maker is listed; compare the strip". NOT_LISTED = "Not found in alerts up to <month>; this is not proof of quality". Never say "fake" unless the row is a CDSCO spurious row.
- Barcode or typed input → exact matching only. OCR input → fold plus edit-1 allowed, but only as CHECK_MANUALLY until the user confirms the characters.
- A billing/stock "shelf sweep" (CSV of purchase invoice lines) reuses the same matcher. It is the strongest pharmacist feature, and two existing projects have it (Q7).
- Use reference DBs only to enrich the result (brand → generic, firm aliases) and to autocomplete typing, never to decide a match.

### Gaps
- Licences of the Kaggle and GitHub medicine datasets are unverified (pages not opened). CDSCO's terms of reuse for portal data were not found.
- Thresholds were tuned on synthetic noise, not on real pharmacist inputs.

---

## Q5. Notification and multilingual (WhatsApp, SMS, Tamil voice): free or no-approval options

### Takeaway
For a hackathon, use the WhatsApp Cloud API test number (free, up to 5 recipient numbers, pre-approved `hello_world` template), browser push, or a Telegram bot. Avoid Indian SMS: TRAI DLT registration of entity, template and sender ID is mandatory for local routes. Amazon Polly has no Tamil voice, so Tamil voice must come from Google Cloud TTS (ta-IN is on the Chirp 3 HD list), AI4Bharat models, or pre-recorded clips.

### Cited Findings
- WhatsApp Cloud API test number: send free messages "to up to 5 recipient phone numbers"; test assets "don't require a payment method on file in order to send template messages"; you can send the pre-approved `hello_world` template. Free-form replies only inside the 24-hour customer-service window — [Meta Get Started](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started/), [Meta send messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages).
- India SMS via Amazon SNS / End User Messaging: you must supply the Entity ID and Template ID from DLT registration (message attributes `AWS.MM.SMS.EntityId`, `AWS.MM.SMS.TemplateId`). Sender IDs are 3–6 letters and must be registered — [AWS docs](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-sms-senderid-india-specify-ids.html), [AWS What's New 2021](https://aws.amazon.com/about-aws/whats-new/2021/04/amazon-sns-now-supports-setting-attributes-required-for-india-dlt-requirements-when-sending-sms-using-local-routes-in-india).
- Amazon Polly's language list has English (Indian) en-IN and Hindi hi-IN, and no Tamil — [Polly supported languages](https://docs.aws.amazon.com/polly/latest/dg/supported-languages.html). An AWS-based competitor uses Polly voice "Kajal (Hindi and Indian English)" — [dawa-check README](https://github.com/lcbasu/dawa-check).
- Google Cloud TTS Chirp 3 HD lists Tamil (India) ta-IN; release notes mention ta-IN WaveNet voices — [Chirp 3 HD docs](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd?hl=hi), [release notes](https://docs.cloud.google.com/text-to-speech/docs/release-notes).
- AI4Bharat Indic Parler-TTS (covers Tamil) is listed under an MIT licence on India's AIKosh catalogue — [AIKosh](https://aikosh.indiaai.gov.in/home/models/details/ai4bharat_indic_parler_tts_text_to_speech_model.html), [HF model card](https://huggingface.co/ai4bharat/indic-parler-tts). IIT Madras Indic TTS uses its own "License For Use of Indic TTS" — [IITM licence PDF](https://www.iitm.ac.in/donlab/indictts/downloads/license.pdf). A community Piper ta_IN voice exists — [HF](https://huggingface.co/tinisoft/piper-ta_IN-rasa_female-medium).

### Inferences
- The warning text is a small fixed set of templates (LISTED / CHECK / NOT_LISTED × spurious or NSQ), so pre-generate the Tamil audio for each template once with Google TTS or Indic Parler-TTS and ship them as static MP3s. Speak drug names and batch numbers in en-IN using Polly or the browser `speechSynthesis`. This needs no runtime Tamil API.
- Use Bedrock or another LLM only for the "return note" draft and the explanation text, never for the match verdict. dawa-check makes the same split: "Nova transcribes. It never judges." — [dawa-check README](https://github.com/lcbasu/dawa-check).

### Gaps
- I did not verify Bhashini API terms or turnaround, or Twilio WhatsApp sandbox limits.
- I did not verify the exact ta-IN voice names or Google TTS pricing.

---

## Q6. Architecture (plain and AWS), data model, APIs, module split for four agents, seed data and mocks

### Takeaway
Use five modules behind three JSON contracts (`AlertRow`, `DecodeResult`, `MatchResult`): ingest, pack-reader, match API, frontend and notify. Each of four agents owns one or two modules, and builds against fixture files from hour 0. The plain stack is Next.js PWA + FastAPI + Postgres (pg_trgm). The AWS variant swaps in Textract (or Bedrock Nova for label JSON), Lambda, DynamoDB, EventBridge, SNS (email/push) and Polly en-IN/hi-IN, with Bedrock only for the explanation and return note.

### Cited Findings (facts the design relies on)
- The JSON endpoint per month and source is how current data is fetched — [stripsafe README](https://github.com/Ritesh-Root/stripsafe). It probably needs an Indian IP — [s1d-labs README](https://github.com/s1d-labs/cdsco).
- Textract DetectDocumentText is in the Mumbai region, with a 1,000-page monthly free tier for 3 months — [Textract FAQ](https://aws.amazon.com/textract/faqs/).
- Polly has no Tamil — [Polly languages](https://docs.aws.amazon.com/polly/latest/dg/supported-languages.html). SNS SMS to India needs DLT IDs — [AWS docs](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-sms-senderid-india-specify-ids.html).
- A prior AWS build of the same idea used Amplify Gen 3 + Amazon Nova 2 Lite (label → JSON) + Polly, with `POST /api/read-label`, `/api/cabinet/check`, `/api/speak`, `/api/watch` and `/api/admin/sync`, plus a weekly GitHub Action — [dawa-check README](https://github.com/lcbasu/dawa-check).
- The matcher's whole working set (about 7k rows, about 4.7 MB JSON) fits in memory; 1,000 matches took 1.9 s in pure Python (spike).

### Inferences (proposed design)
**Plain stack**
- `web/`: Next.js PWA. Camera via `getUserMedia`; barcodes with the `BarcodeDetector` API or zxing-wasm; an editable confirm screen; a counter view that turns red or amber with the CDSCO citation; a stock-sweep CSV upload; Tamil audio playback.
- `api/`: FastAPI. Routes `/decode`, `/match`, `/alerts`, `/sweep`, `/subscriptions`, `/return-note`. RapidOCR runs in-process for OCR.
- `db`: Postgres 16 with `pg_trgm`. Indexes: btree on `batch_key`, btree on `batch_fold`, GIN trigram on `mfr_key`.
- `ingest/`: cron job. JSON endpoint → normalise → upsert; MD HTML and PDF fallback parsers; writes `alert_source` with sha256 and a diff of new rows.
- `notify/`: WhatsApp Cloud test number, Telegram, Web Push, email.

**AWS variant (for the KAIROS jury)**
- Hosting: S3 + CloudFront, or Amplify, for the PWA.
- API: API Gateway (HTTP API) → Lambda (Python) for `match`, `decode` and `alerts`.
- `decode` Lambda: barcode decode with zxing-cpp in a Lambda layer, then Textract `DetectDocumentText` on the image in S3. Optionally Bedrock (Nova Lite or Claude) turns OCR lines into `{batch, exp, mfg, mfr, brand}` JSON. The LLM is constrained so every value must appear in the OCR text.
- Ingest: EventBridge Scheduler (daily) → ingest Lambda in ap-south-1 → raw JSON to S3 (`raw/nsq/2026-10/All.json`) → normalised rows to DynamoDB.
- DynamoDB single table: `PK=BATCH#<batch_key>`, `SK=ALERT#<month>#<id>`. GSI1 `PK=FOLD#<batch_fold>` for OCR candidates; GSI2 `PK=MFR#<mfr_canon>`, `SK=<month>`; GSI3 `PK=MONTH#<YYYY-MM>` for "new this month". Edit-1 candidates: either query GSI1 for each one-character deletion variant (precompute `DEL#` keys, i.e. a symmetric-delete index), or load all rows into Lambda memory, which is cheap at about 7k.
- Diff → SNS topic → email, push via Lambda → WhatsApp Cloud API, and pharmacy subscriptions on `mfr_canon` or `batch_key`.
- Polly for en-IN/hi-IN speech; Tamil clips pre-generated and stored in S3.
- Bedrock Agent / Converse for the "return-to-distributor note" draft and plain-language explanation. CloudWatch for logs; Cognito optional for pharmacy login.

**Data model (Postgres; the same fields carry over to DynamoDB)**
- `alert_source(id, kind{nsq,spurious}, origin{cdscoonline_json, md_html, cdsco_pdf}, reporting_source{central,state}, month, url, fetched_at, sha256, row_count)`
- `alert_row(id, source_id, product_raw, generic_name, strength, dosage_form, brand, batch_raw, batch_key, batch_fold, mfg_month, exp_month, manufacturer_raw, mfr_key, mfr_canon_id, marketer_raw, reason, is_spurious, reporting_lab, reporting_state, month, first_seen_at)`
- `manufacturer(id, canon_name, aliases[], licence_nos[])`
- `brand_ref(brand, generic, firm, licence_no)` from rule-84AB
- `scan(id, pharmacy_id, ts, input_mode{barcode,ocr,typed}, gtin, batch_read, batch_confirmed, exp_read, mfr_read, ocr_conf, verdict, top_alert_id, score, reasons[], data_as_of)`
- `subscription(id, pharmacy_id, channel, target{batch_key|mfr_canon}, created_at)`
- `notification_log(...)`

**API contract (v1)**
- `POST /v1/decode` (multipart image) → `DecodeResult {barcodes:[{format, text, gs1:{01,10,17,11,21}}], ocr_lines:[{text,conf,bbox}], fields:{batch:{value,conf,alts[]}, exp, mfg, mfr, brand, gtin}, engine}`
- `POST /v1/match {batch, manufacturer?, expiry?, brand?, source}` → `MatchResult {verdict: LISTED|CHECK_MANUALLY|NOT_LISTED|UNABLE_TO_VERIFY, candidates:[{alert_id, score, how{exact,ocr_fold,edit1}, mfr_sim, row:{...raw citation...}}], data_as_of:"2026-10", disclaimer}`
- `GET /v1/alerts?month=&q=&source=&kind=`
- `GET /v1/alerts/{id}`
- `GET /v1/alerts/new?since=`
- `POST /v1/sweep` (CSV of batch, manufacturer, qty) → flagged lines
- `POST /v1/subscriptions`
- `POST /v1/return-note {alert_id, pharmacy}` → draft text
- `GET /v1/tts/{template_id}?lang=ta-IN` → audio URL
- `POST /v1/admin/ingest`, `GET /v1/admin/ingest/status`

**Four-agent split** (contracts are written first and committed by a human; each agent builds against fixtures)
- Agent A, Ingest + normalise: JSON client, HTML and PDF fallbacks, normaliser, alias clustering. Writes `AlertRow` JSONL. Unit tests use the fixture rows below.
- Agent B, Pack reader: barcode (GS1/QR/EAN) and OCR, plus field parser and confidence. Produces `DecodeResult`. Tested on synthetic strip images like those in `ocr_test.py` (regenerate fresh at the event).
- Agent C, Match engine + API + DB: scoring, thresholds, the `MatchResult` contract, sweep, and an eval harness (the five case types above).
- Agent D, Frontend + notify/TTS: PWA screens built first against a mock `/v1/match` serving canned verdicts; WhatsApp, Telegram and push; Tamil clips; the Bedrock return note.
- Mocks: `fixtures/alerts_oct2026.jsonl` (37 central + 50 state rows), `fixtures/decode_*.json` (barcode, OCR-good, OCR-doubtful), `fixtures/match_*.json` (one per verdict). Use a mock server (e.g. Prism or FastAPI stubs) so Agent D never waits for C.

**Seed and demo data**
- Real rows (government data, with a citation per row): Oct 2026 central (37) and state (287); Sep 2026 central (42) and state (288). Already parsed in this sandbox to `dl/nsq_seed.csv` (770 rows including 2024–25 PDFs) and `dl2/portal_rows.csv` (6,975 rows).
- Demo rows. (a) Pregabalin Capsules IP 300 mg, batch 531-761, Signature Phytochemical Industries, OCT-2026, CDL Kolkata, an unbranded generic. (b) Azithromycin Tablets I.P 500mg (Brand: Azithral 500 Tablets), batch 2508000965, Alembic Pharmaceuticals, state lab BDCL Patna, OCT-2026, "0 CONTENT", a branded example. (c) A consecutive-batch pair such as AS-6364/AS-6365 (Yacca) to show the CHECK_MANUALLY path. Source: [MD central Oct](https://medicaldialogues.in/news/industry/pharma/cdsco-flags-37-drug-batches-including-oxytocin-pregabalin-as-nsq-183994), [MD state Oct](https://medicaldialogues.in/news/industry/pharma/state-drug-alert-287-batches-including-azithromycin-pantoprazole-cefixime-fail-cdsco-quality-tests-184065).
- Demo packs: print mock strips or cartons showing those batches. Generate a GS1 DataMatrix with the real batch as AI (10) to show the exact-match path. Say clearly on stage that these are mock packs.

### Gaps
- Lambda egress from ap-south-1 to cdscoonline.gov.in is untested. Bedrock model availability in ap-south-1 for the chosen model is unchecked.

---

## Q7. Existing open-source code to learn from (do not copy) and licences, plus how crowded the space is

### Takeaway
At least 15 public GitHub repos created in 2026 already do "check a medicine batch against CDSCO NSQ". Several do photo/OCR (MedCheck, stripsafe, dawa-check, Carely, batchguard), one is on AWS with Polly voice (dawa-check, Apache-2.0), and two do pharmacy or distributor stock sweeps (Batchwatch, RecallOps). Judges may well have seen the basic version. Differences still open: a Tamil-first pharmacist counter, GS1/QR exact path, state-list coverage with consecutive-batch warnings, return-note workflow, and billing-software integration.

### Cited Findings (GitHub search API, 16 Dec 2026: "CDSCO NSQ" gave total=10, "CDSCO drug alert" gave total=12; licence, created date and description from the API; READMEs read from raw.githubusercontent.com)
- Tusm11/nsq-india: MIT, created 2026-12-06. Open REST API, 10,300 alerts 2013–Dec 2026; "No OCR"; state DCA sites "not yet scraped" — [README](https://github.com/Tusm11/nsq-india).
- Ritesh-Root/stripsafe: no licence, created 2026-11-25. Static PWA; tesseract.js in the browser; OCR look-alike fuzzy matching; chemist-mode CSV invoice → quarantine list; weekly ingest from cdscoonline JSON — [README](https://github.com/Ritesh-Root/stripsafe).
- lcbasu/dawa-check: Apache-2.0, created 2026-12-09. "Photograph an Indian medicine strip; check its batch against CDSCO's failed-drug alerts and banned combinations, and hear the answer in Hindi or English." Amplify Gen 3 + Nova 2 Lite + Polly — [README](https://github.com/lcbasu/dawa-check).
- shashankedu02/MedCheck: MIT, created 2026-11-15. Local OCR (RapidOCR + Tesseract), fail-closed outcomes, 475 tests; real-photo OCR 3/7 and 1/4 — [README](https://github.com/shashankedu02/MedCheck).
- pranshurastogi/Nazar: MIT, created 2026-10-16. QR, Data Matrix and GS1 plus printed batch read on-device; "Shelf sweep" of up to 500 batches; RSS and JSON feeds; MCP endpoint; "every LLM value must appear in the source text" — [README](https://github.com/pranshurastogi/Nazar).
- HARITH935/drugwatch-india: no licence, created 2026-11-03. Portal JSON + PDFs, pdfplumber, Camelot, PySpark, RapidFuzz manufacturer matching, a labelled eval set; 7,449 findings Jan 2019 – Oct 2026 — [README](https://github.com/HARITH935/drugwatch-india).
- s1d-labs/cdsco and insightLegion/cdsco.gov.in-scraper: no licence, created Dec 2026. Scrape NSQ, spurious, approvals, approved drugs and the 84AB brand list — [README](https://github.com/s1d-labs/cdsco).
- Others, all with descriptions from the GitHub search API:
  - Pulkit-Pathak-bug/Batchwatch (no licence; pharmacy stock vs NSQ, human approval) — [repo](https://github.com/Pulkit-Pathak-bug/Batchwatch)
  - ibnweb3/recallops-india (MIT; distributor holds and trace) — [repo](https://github.com/ibnweb3/recallops-india)
  - vvishal0507/batchguard-india (no licence; created 2026-12-11; "Solvers League 2026") — [repo](https://github.com/vvishal0507/batchguard-india)
  - adityagarg6116na-art/Carely (strip photo → OCR → batch check) — [repo](https://github.com/adityagarg6116na-art/Carely)
  - shaurya703/safedose — [repo](https://github.com/shaurya703/safedose)
  - ankithsurapani/medcheck — [repo](https://github.com/ankithsurapani/medcheck)
  - manojk909/AushadhIQ (NOASSERTION) — [repo](https://github.com/manojk909/AushadhIQ)
- Library licences (from `pip show` in the venv): pdfplumber MIT, camelot-py MIT, tabula-py MIT, RapidFuzz MIT, zxing-cpp Apache-2.0, rapidocr-onnxruntime Apache-2.0, onnxruntime MIT, opencv-python-headless Apache-2.0, pandas BSD-3-Clause; Tesseract Apache-2.0 (Debian copyright file) (spike).

### Inferences
- Only learn ideas from these repos; do not copy code. The event rules require new code, and repos with no licence are all-rights-reserved anyway.
- The pitch should open with what the others lack. (1) Tamil voice at the counter and a pharmacist workflow (sweep the day's purchase invoice, auto return note to the distributor, WhatsApp to the owner). (2) An exact path from GS1/QR codes, which becomes more relevant as Schedule H2 widens in Jul 2027. (3) A consecutive-batch warning: "this maker had 4 adjacent batches listed". (4) An honest "data as of" date and fail-closed verdicts.

### Gaps
- The GitHub repo API returned 403 for repos not enabled in this session, so I could not check stars, recent commits or full licences beyond what the search API returned. I read READMEs only, not code.

---

## Q8. Risk list (technical, data, legal and hackathon)

### Takeaway
The biggest risks are source access (geo-blocked portal, undocumented JSON), false or missed alarms (short and consecutive batches, maker spelling variants, list lag), poor foil OCR, and a crowded idea space. Each has a concrete mitigation.

### Cited Findings
- Source access: cdsco.gov.in, cdscoonline.gov.in and web.archive.org were unreachable from the sandbox (spike: curl reset "ws_closed_mid_exchange"; WebFetch 503 or refused). A scraper notes it needs Indian proxies — [s1d-labs README](https://github.com/s1d-labs/cdsco).
- Format churn: publication moved from PDFs to the portal on 28 Aug 2025 — [legalitysimplified](https://www.legalitysimplified.com/cdsco-launches-new-dedicated-portal-for-nsq-drug-alerts). The JSON endpoints are not documented by CDSCO and need a Latin-1 decode — [stripsafe README](https://github.com/Ritesh-Root/stripsafe).
- Lag: a 25 Nov 2026 snapshot ended at SEP-2026 — [snapshot](https://raw.githubusercontent.com/Ritesh-Root/stripsafe/HEAD/data/alerts.json). The Oct list surfaced 25–26 Nov — [NewsOnAir](https://newsonair.gov.in/central-and-state-drug-laboratories-flag-324-samples-not-of-standard-quality/).
- Coverage gaps: many states, Tamil Nadu among them, did not submit state NSQ data for Aug 2024 — [State NSQ PDF](https://medicaldialogues.in/pdf_upload/state-nsq-alert-for-the-month-of-sept-2024-258534.pdf).
- Collision and false-alarm drivers: 6% of rows have batch keys of 4 or fewer characters; 1,178 one-character-apart same-maker pairs; 93 batch keys with more than one maker spelling; 30 placeholder batches; 86% of rows unbranded (spike, `portal_stats.py`).
- OCR on real photos: 3/7 and 1/4 exact batch reads in another project — [MedCheck README](https://github.com/shashankedu02/MedCheck).
- QR coverage: top-300 brands now; vaccines, NDPS and anti-cancer drugs from 1 Jul 2027; antimicrobials from 1 Jul 2028 — [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2277691).
- Messaging: India SMS needs DLT — [AWS](https://docs.aws.amazon.com/sms-voice/latest/userguide/registrations-sms-senderid-india-specify-ids.html). WhatsApp test number allows only 5 recipients — [Meta](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started/). Polly has no Tamil — [AWS Polly](https://docs.aws.amazon.com/polly/latest/dg/supported-languages.html).
- Crowding: 15+ similar repos in 2026 (Q7).

### Inferences (mitigations)
1. Geo-block: ingest from India (laptop, venue, or Lambda in ap-south-1, untested); commit a dated snapshot; fall back to Medical Dialogues HTML; never block the demo on a live fetch.
2. Endpoint change: contract tests on the JSON shape; alert when row counts drop; keep the PDF/HTML parsers.
3. Lag and coverage: always show "alerts up to <month>"; NOT_LISTED wording says "not proof of quality"; add state lists as optional sources.
4. False alarms: exact-only for barcode and typed input; CHECK_MANUALLY for OCR near-misses; short batches need a manufacturer match; show the raw CDSCO row; log user confirmations; consecutive-batch banner.
5. Legal wording: "listed in CDSCO NSQ alert <month>"; "spurious" only for CDSCO spurious rows; note that the named firm may deny making a spurious item; no brand shaming beyond the citation; disclaimer that this is not a medical device and the pharmacist decides.
6. OCR: confirm screen, carton-flap photo prompt, manual entry, and the GS1/QR path. Measure on 30+ real strips at the first event and publish the numbers honestly.
7. Privacy: store customer phone numbers only with opt-in, and allow deletion. The DPDP Act 2023 applies (an inference; not researched here).
8. Hackathon rules: fresh repo per event, human-identity commits, and no copying of this spike or third-party code (context.md).
9. Crowding: lead with the pharmacist counter in Tamil, the return note and the GS1 path, and acknowledge prior art if judges ask.

### Gaps
- The legal position on publishing a CDSCO list in a consumer app is unverified; no CDSCO terms of use were found.
- Bedrock model availability in ap-south-1 and Textract accuracy on foil photos are untested.

---

## Q9. Exactly what I ran, the results, and what I could not open

### Takeaway
Everything below ran in the sandbox on 16 Dec 2026. The hands-on parts (PDF parsing, the 770-row and 6,975-row normalisation, matcher evaluation, GS1 DataMatrix and QR round-trips, and synthetic foil OCR) all worked. Every official CDSCO host was blocked.

### Cited Findings
**Commands and results** (all paths under `/tmp/claude-0/s/297463451786/scratchpad/marunthu_spike/`)
- `curl https://cdsco.gov.in/opencms/opencms/en/Latest-Alerts` → exit 35 "Connection reset by peer"; the agent proxy reported cdsco.gov.in:443 `ws_closed_mid_exchange`. WebFetch → HTTP 503.
- `curl https://cdscoonline.gov.in/CDSCO/filteredNsqDrugTable?month=Oct-2026&source=All&tab=nsq` → the same reset. WebFetch on viewPublicNSQDrug → 503.
- Medical Dialogues article HTML, 4 pages (`dl/md_*.html`, HTTP 200, 0.48–0.60 MB each) → `scripts/html_tables.py` / `build_seed.py` → 653 rows.
- Medical Dialogues PDFs, 3 files (`dl/*.pdf`, HTTP 200, 159–414 KB, 5–10 pages, text layer) → `parse_compare.py` (pdfplumber / camelot / tabula) → results in Q2.
- `build_seed.py` → `dl/nsq_seed.csv` (770 rows; 17 spurious-flagged; 280 "Brand Name : NA").
- stripsafe `data/alerts.json` from raw.githubusercontent (HTTP 200, 4.72 MB) → `portal_stats.py` → `dl2/portal_rows.csv` (6,975 rows) → stats in Q2/Q8.
- `eval_match.py` on both tables → results in Q4 (runtime 1.9 s for about 1,000 queries).
- `pip install pdfplumber camelot-py tabula-py rapidfuzz pandas opencv-python-headless zxing-cpp pillow rapidocr_onnxruntime` into the venv worked. `apt-get install tesseract-ocr` worked, giving Tesseract 5.3.4.
- `barcode_test.py` → GS1 DataMatrix `]d2` decoded under blur and rotation; QR text payload failed at 91 px and at blur σ=3; images in `out/`.
- `ocr_test.py` → the table in Q3; images in `out/strip_*.png`.
- PIB Jan Aushadhi annexure PDF (`dl3/janaushadhi_2110.pdf`, 97 pages): text extraction clean, table extraction sparse.
- PIB PRID 2277691 via curl (HTTP 200) → Schedule H2 expansion text quoted in Q3.
- GitHub: `gh api search/repositories` worked (Q7). `gh api repos/...` → 403, "GitHub access to this repository is not enabled for this session". READMEs fetched from raw.githubusercontent.com (`gh/*.md`), all HTTP 200.

**Could not open**
- cdsco.gov.in (all pages and PDFs), cdscoonline.gov.in, web.archive.org: connection reset, 503, or tool refusal.
- gs1.org paper-gs1-hc-india-oct2023.pdf (403, Cloudflare HTML) and gs1india.org Implementation-Guide-1.pdf (404 via WebFetch).
- legalitysimplified.com (403), Business Standard (403 via WebFetch), ThePrint (403).
- nsq-india.onrender.com API (timed out after 60 s).
- dc.kerala.gov.in ("509 Bandwidth Limit Exceeded"); drugscontrol.tn.gov.in and tnhealth.tn.gov.in (no connection).
- Kaggle dataset pages and licences (not attempted after search; licences unknown).

### Inferences
- The spike numbers are good enough to put in a PRD as "tested on 6,975 real CDSCO rows". The OCR numbers must be labelled synthetic until real strips are photographed.

### Gaps
- No real-photo OCR, no Textract or ML Kit run, no live CDSCO fetch, and no WhatsApp or TTS calls were made from the sandbox.
