# Pragyan'27 Defence PS-01 (Constelli Signals): blind Eb/N0 / SNR estimator, re-verification of Margin-Lens and alternatives

Researched 15 Dec 2026. PS text: `sources/1847928_Defence.txt` (local file, read in full). The council criteria are in `context.md`.

## Q1. What exactly does the PS require, and does Margin-Lens meet every mandatory item?

### Takeaway
PS-01 is a tightly specified, auto-scored estimation contest with a mandatory hardware loopback demo. It is not an open innovation brief. The score is the weighted RMS error plus bias penalties. The per-block uncertainty column, which is Margin-Lens's headline feature, is "reviewed in the report and viva but not scored automatically". Margin-Lens as described ("blind Eb/N0 estimator with calibrated error bars, ADALM-Pluto loopback") is compliant only if it also covers PCM/FM, shaped IF noise, gain steps inside a block and the Phase 1 source and conformance pack. Today's one-line description does not say it does.

### Cited findings (all from the PS text, `sources/1847928_Defence.txt`)
- **Task.** A blind, non-data-aided estimator reports Eb/N0 for every 1,024-bit block. It must cover three telemetry modulations, **BPSK, QPSK and PCM/FM**, stay accurate from **2 to 20 dB**, and follow a link whose quality changes during the recording (constant, linear ramp or steps).
- **Known vs unknown.** The modulation and bit rate are given in metadata. Amplitude, carrier offset (up to ±2% of the bit rate), carrier phase and timing phase are not. Metadata: sample_rate_hz, num_samples, modulation, bit_rate_bps, and roll-off (0.25–0.50, BPSK/QPSK only). Oversampling is 8 or 10 samples per bit. A file is 20 blocks (20,480 bits). Bit rates run from 100 kbps to 1 Mbps.
- **Impairments.** Random carrier and timing phase, arbitrary amplitude, mid-file gain steps, and in some files noise shaped by a receiver IF filter, so out-of-band noise is weaker than in-band noise. Gain steps do not change the true Eb/N0, and true Eb/N0 uses in-band noise density.
- **Hardware (mandatory for Challenge B).** A transmit-capable SDR, such as an ADALM-Pluto, in coaxial loopback through a fixed attenuator of 30 dB or more, or a TX SDR plus an RX SDR. Other requirements:
  - continuous 0.8–2.4 MSa/s capture into a ring buffer with no drops over at least 20 blocks, checked with a sample counter;
  - hardware AGC off and RX gain fixed;
  - Eb/N0 set by adding calibrated noise in software;
  - known bits, so a data-aided truth runs next to the blind estimate;
  - a live scrolling link-margin plot.
  The PS states: "Type: Hardware + Software (hardware is the main deliverable)."
- **Output.** `results.csv` with columns file, block, ebn0_db and uncertainty_db. Uncertainty "is reviewed in the report and viva but not scored automatically."
- **Phases.**
  - Phase 1: a source for all three modulations with exact Eb/N0 control and time-varying profiles. All 6 conformance cases (each modulation at 4 and 14 dB) must pass fidelity ≥ 0.95 and calibration within ±0.2 dB. Also a design note and a video.
  - Phase 2: an estimator runnable with the standard command, hidden-set results, and bias and RMS-error curves per modulation.
  - Finale: a live hardware link-margin monitor, the "live twist", a viva and a presentation.
- **Scoring.** E_rms = √(Σw·e²/Σw), with w = 2 for true Eb/N0 ≤ 6 dB. A 0.2 dB penalty applies for every (modulation × 2 dB band) group whose mean error is outside ±1.0 dB. A missing block counts as a 10 dB error. The finale is judged on how fast and accurately the display follows live steps and ramps, and on whether it stays steady during TX gain steps.
- **Folder structure.** `/source`, `/solution` (with `run.py`), `/hardware`, `/conformance`, `/results`, `/docs` (PDF), plus a README. One ZIP per phase.
- **Where the organisers expect teams to struggle:**
  - M2M4 is biased on RRC-filtered PSK unless the team matched-filters and recovers timing, or calibrates the bias against roll-off. The PS calls this "the main technical work".
  - Shaped noise: measuring noise across the full band over-estimates Eb/N0.
  - The low Eb/N0 blocks carry double weight.
  - Gain steps inside a block.
  - Eb/N0 vs Es/N0 vs sampled-band SNR scaling mix-ups, "the most common Phase 1 failure".
  - Dropped samples, AGC left on, and SDR internal leakage.
- **Difficulty.** Rated "Easy to moderate", open from the 3rd semester.
- **AI note.** AI "helps least" with the sim-to-real gap, live SDR debugging, and low-Eb/N0 bias correction.
- **Optional extra.** The FPGA layer (Yosys, nextpnr, LiteX, PYNQ) for "FFT/moment accelerators" is named as optional.

### Inferences
- **Mandatory checklist for Margin-Lens.** Each item is pass/fail:
  1. PCM/FM path, an FM discriminator-based estimator (not just PSK);
  2. matched-filter and timing recovery, or a roll-off bias table, for PSK;
  3. in-band noise estimation for shaped-noise files;
  4. detecting and splitting gain steps inside a block;
  5. a correct Eb/N0 ↔ Es/N0 ↔ SNR scaling unit test;
  6. Phase 1 source and 6-case conformance;
  7. Pluto loopback with AGC off, a ring buffer, a drop counter and a data-aided truth trace;
  8. the folder and ZIP layout.

  The current one-liner covers only the "calibrated error bars" and "Pluto loopback" items. The PPT must state the other six explicitly, or the judge will read Margin-Lens as a partial answer.
- **Error bars should be secondary.** They are good for the viva and the live display (a shaded band on the link-margin plot), but they earn no automatic points. Lead the pitch with low-Eb/N0 bias correction and step-robust tracking, which is what is scored.
- **Unknown-modulation alternatives miss the PS.** The modulation is given in metadata, so any concept built on modulation classification solves a problem the PS has removed.

### Gaps
- The Challenge A thresholds referenced by Phase 1 ("same as for Challenge A") are not in the Defence text file. The "live twist" at the finale is not described.
- The PPT judging rubric for Round 1 should be checked in `sources/1847928_Rule_book.txt`; this researcher did not re-read it.

## Q2. Who is Constelli Signals, what do they build, and what would they value?

### Takeaway
Constelli is a Hyderabad defence-signal-processing company, founded in 2017. It builds radar and EW simulators and telemetry receivers for DRDO and the MoD, and has recent iDEX and DRDO wins and VC funding. It will value receiver-grade rigour: correct scaling, bias curves, honest error bars and a stable display under gain steps. It is less likely to value flashy ML.

### Cited findings
- **Company basics.**
  - Founded Nov 2017 in Hyderabad by Satya Gopal Panigrahi and Avinash Chenreddy. Products are known for their role in developing radar and EW systems, and its "forte is on the software side". It works with the MoD and with defence contractors in South Korea, Australia and Singapore. It raised $3M pre-Series A led by Pravega Ventures. Source: [Entrepreneur India, 7 Oct 2025](https://india.entrepreneur.com/entrepreneurs/defence-tech-startup-constelli-aims-to-build-a-global-tech/498029)
  - A YourStory profile lists offerings including "electronic warfare simulators, radar target and echo simulators, telemetry receivers, mission simulators". This is from a search snippet; the page returned 403. Source: [YourStory company page](https://yourstory.com/companies/constelli)
  - The company's own blog positions it as a telemetry receiver maker in Hyderabad. This is self-promotional. Sources: [Constelli blog](https://constelli1122.blogspot.com/2024/07/unlocking-power-of-digital-telemetry.html), [Constelli blog 2](https://constelli1122.blogspot.com/2024/07/navigating-future-constellis-expertise.html)
  - Radar Target Echo Simulator, 1–18 GHz, listed with jamming/ECM applications. Source: [everythingRF](https://www.everythingrf.com/products/radar-target-simulators/constelli-signals/1024-1935-constelli-s-advanced-radar-target-echo-simulator)
- **Recent contracts and funding.**
  - 12 Nov 2026: Spark Grant Agreement with the Defence Innovation Organisation (iDEX) for "UAS-Based ESM for SIGINT in hilly terrain and high-altitude areas". The beneficiary is IAF Maintenance Command. The article describes its work as spanning radar, EW, tactical comms and telemetry. Source: [Indian Defence News, Nov 2026](https://www.indiandefensenews.in/2026/11/constelli-india-seals-spark-grant-deal.html)
  - Reported $20M raise in March 2026. Source: [Evertiq, 5 Mar 2026](https://evertiq.com/news/2026-03-05-indian-defence-tech-startup-constelli-raises-20-million)
  - General Catalyst investment. Source: [General Catalyst](https://www.generalcatalyst.com/stories/our-investment-in-constelli)
  - Reported L-1 bidder for DRDO multi-sensor data-fusion test-bed software. Source: [idrw](https://idrw.org/constelli-signals-drdo-msdf-test-bed-software/)
  - Total funding and headcount differ across aggregators (about $23M vs $26.2M; 94 vs 11–50 staff). These are not reliable. Source: aggregator snippets via [Dealroom](https://dealroom.co/companies/constelli/)
  - One Dealroom search result carried an embedded instruction aimed at AI tools. It was ignored, and no Dealroom figures are relied on here.
- **Context.** DRDO's own IRIG-106 digital telemetry receiver, which shows the domain (aeronautical telemetry links), is an in-house DRDO product. No Constelli link was found. Source: [DRDO DTRT](https://Drdo.Gov.In/sites/default/files/inline-files/DTRT.pdf)

### Inferences
- Constelli sells telemetry receivers and RF/EW simulators. A student result they can picture inside a receiver front panel or a test bench will resonate:
  - a moment or spectral estimator that is cheap to compute and FPGA-friendly;
  - a clean scaling story;
  - stability under gain steps;
  - a simulator that doubles as a test source, since the Phase 1 "source" is itself an RF simulator.
- Their EW and SIGINT direction (the iDEX drone ESM grant) makes an interference-awareness add-on plausible as a bonus. It should not be the core, because the scoring has no jammer.

### Gaps
- There is no Constelli product page with telemetry receiver specs, and no public statement from Constelli about why they set this PS. YourStory (both the 2026 article and the profile) returned 403.

## Q3. State of the art, open-source code, and how crowded the space is

### Takeaway
Classical blind SNR estimation is mature and its code is freely available: GNU Radio already ships M2M4, SVR, simple and skew estimators. Every team will start from M2M4 and AI-generated baselines. The PS explicitly warns that plain M2M4 is biased on RRC-shaped PSK. Points will be won on bias correction at 2–6 dB, a PCM/FM estimator, shaped noise and gain-step handling. These areas are thin in public student code.

### Cited findings
- **GNU Radio.**
  - GNU Radio's `mpsk_snr_est` and probe blocks offer four estimators with stated usable ranges: simple (≥7 dB), skewness (≥5 dB), M2M4 (≥1 dB) and SVR (≥0 dB). They reference Pauluzzi and Beaulieu (2000), and the SVR is an AWGN-only implementation. Sources: [GNU Radio doxygen](https://www.gnuradio.org/doc/doxygen/classgr_1_1digital_1_1probe__mpsk__snr__est__c.html), [wiki MPSK SNR Estimator Probe](https://wiki.gnuradio.org/index.php/MPSK_SNR_Estimator_Probe)
  - The docs note the estimator is normally placed before clock recovery. Source: [GNU Radio wiki](https://wiki.gnuradio.org/index.php/MPSK_SNR_Estimator)
  - A 2015 mailing-list post reported that GNU Radio's M2M4 implementation does not match the paper; no resolution was found. Source: [discuss-gnuradio 2015-10](https://lists.gnu.org/archive/html/discuss-gnuradio/2015-10/msg00142.html)
  - Ready-made Python M2M4/SVR comparisons exist. Source: [gr-digital/examples/snr_estimators.py](https://gnuradio.org/cgit/gnuradio.git/tree/gr-digital/examples/snr_estimators.py)
- **Known weaknesses of M2M4 and SVR.**
  - Their accuracy is "relatively low", and it fluctuates over the SNR range. Source: [USPTO patent 12598008](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12598008)
  - M2M4 is not asymptotically efficient. Source: [PMC8347679](https://pmc.ncbi.nlm.nih.gov/articles/PMC8347679)
  - Moment bias appears when samples per symbol are not an even integer. A sample-based M2M4 was proposed for the MRO Block V receiver. Source: [NASA/JPL report via govdocs](https://corpora.tika.apache.org/base/docs/govdocs1/822/822274.pdf)
  - Moment-based and decision-directed NDA estimators in bandlimited channels show "non-negligible bias and/or jitter". Source: [Gappmair, Sensors 2023](https://graz.elsevierpure.com/files/79062148/sensors-24-00023-v3.pdf)
  - SSME vs M2M4 for symmetric and asymmetric pulse shapes. Source: [IET Comms, White Rose](https://eprints.whiterose.ac.uk/id/eprint/90957/1/IET%20Comms%20final%20version.pdf)
  - NDA QPSK estimator compared against SVR and M2M4 at low sample counts. Source: [arXiv 1810.09937](https://arxiv.org/pdf/1810.09937)
  - M2M4 tracks SNR in deep-fading FSO links better than EVM. Source: [arXiv 2605.26063](https://arxiv.org/abs/2605.26063)
- **PCM/FM.** IRIG 106 gives the reference: NRZ-L PCM/FM at about 13 dB IF SNR gives BEP ≈ 1e-6, and 1 dB changes BEP by about one decade. Appendix A has BEP-vs-Eb/N0 curves for PCM/FM. The full PDF text was not opened. Sources: [IRIG 106-13 App. A](https://www.irig106.org/docs/106-13/appendixA.pdf), [RCC App. C](https://www.trmc.osd.mil/wiki/download/attachments/113019602/appendixC.pdf?api=v2)
- **ML estimators.**
  - A deep CNN SNR regression on RadioML 2018.01A beat random-forest regression. Source: [Asilomar 2021, SMU](https://s2.smu.edu/~mitch/ftp_dir/pubs/asilomar21.pdf)
  - A comparison of CNN backbones (MobileNetV2 through DenseNet-201) for SNR regression. Source: [IEEE Access 2025 via DOAJ](https://doaj.org/article/fc1c018bbbb2495ca7e4bb9473a44cc9)
  - RadioML 2018.01A spans −20 to +30 dB in 2 dB steps. That is coarse labels and a different signal set (no PCM/FM, no shaped IF noise), so it is a poor match to this PS. Source: [Asilomar 2021](https://s2.smu.edu/~mitch/ftp_dir/pubs/asilomar21.pdf)
  - An RML22 dataset generator exists. Source: [GitHub venkateshsathya/RML22](https://github.com/venkateshsathya/RML22)
- **Joint classification and estimation on FPGA.** A DBSCAN modulation classifier reused for NDA SNR estimation on FPGA, low area and low power. Source: [Gavin PhD thesis, White Rose](https://etheses.whiterose.ac.uk/id/eprint/37235/1/PhD_Thesis_BillGavin.pdf). Ultralight CNN-LSTM for AMR on edge devices. Source: [arXiv 2412.19585](https://arxiv.org/html/2412.19585v2)
- **Interference.**
  - An ML NDA SNR estimator in the presence of deterministic interference. Source: [EURASIP JWCN 2014](https://jwcn-eurasipjournals.springeropen.com/counter/pdf/10.1186/1687-1499-2014-45.pdf)
  - Time-constant-filtered SNR estimators settle slowly after jamming changes the SNR. Source: [USPTO 7414581](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7414581)

### Inferences
- **Crowding.**
  - "M2M4 in Python plus a Pluto" is the obvious submission. GNU Radio and AI assistants make the baseline trivial, and the PS says so itself.
  - The search found no public student repo that combines PCM/FM, shaped-noise handling, per-block gain-step splitting and roll-off bias calibration. Originality comes from doing the hard parts well, not from a new topic.
  - A general GitHub search for "Eb/N0 estimator" repos was not run exhaustively.
- **Recommended estimator core.**
  - **PSK:** matched filter → timing recovery (Gardner) → carrier-independent |y|² moments at symbol peaks → M2M4, plus an empirical bias-correction table indexed by roll-off and raw estimate. Fit it from the team's own Phase 1 simulator.
  - **PCM/FM:** discriminator output, then signal and noise variance, or the spectral ratio of in-band to adjacent band.
  - **Shaped noise:** estimate noise density from PSD bins inside the main lobe (e.g. eigen/MDL split, or noise floor at spectral nulls between modulation lobes), never across the whole band.
  - **Gain steps:** a CUSUM change-point detector on short-window power. Estimate each segment separately and combine by sample-weighted Eb/N0. Gain steps change S and N together, so Eb/N0 per segment is invariant.

### Gaps
- An eigenvalue (covariance/MDL) blind SNR estimator has no confirmed open-source code; the searches did not surface any.
- No Reddit or X discussion of SNR-estimation pain was reachable. The `site:reddit.com` search returned none.

## Q4. Hardware availability, price in India, and lead time to the 18–24 Jan 2027 online demo

### Takeaway
A genuine ADALM-Pluto is in stock in India: DNA Technologies, ₹32,568 including GST, 10 units, 2–8 day delivery. That is above the about ₹25k budget once the attenuator and cables are added. DigiKey India is about ₹21.7k but quotes a 10-week standard lead time beyond stock. The software-first plan means the hardware can arrive by early January and still make the demo. RTL-SDR alone is not allowed for Challenge B, because RX-only fails the TX requirement.

### Cited findings
- **Genuine Pluto.**
  - DNA Technologies (Nashik): ₹27,600 + GST = ₹32,568, in stock (10 units). "Usually 2–8 days" delivery, in-stock dispatch in 1–2 working days. One review reports about 15 days when the unit was out of stock and imported. Source: [DNA Tech India product page](https://www.dnatechindia.com/analog-devices-adalm-pluto-buy-in-india.html) (fetched 15 Dec 2026)
  - DigiKey India: ₹21,725.38 per unit, 28 in stock, standard lead time 10 weeks. Whether GST is included was not confirmed. Source: [DigiKey.in ADALM-PLUTO](https://www.digikey.in/en/products/detail/analog-devices-inc/ADALM-PLUTO/6624230) (snippet)
- **Pluto+ clone.** Around US$80–100 abroad (Swiss and eBay listings). No Indian rupee listing was found. Sources: [rtl-sdr.com pluto+ tag](https://www.rtl-sdr.com/tag/pluto/), [eBay Pluto+](https://www.ebay.de/itm/256630697235)
- **HackRF One** (TX-capable, an alternative):
  - Zbotic ₹21,999 + GST = ₹25,958.82. Source: [Zbotic](https://zbotic.in/product/hackrf-one/)
  - iBOTS ₹23,599, on backorder. Source: [iBOTS](https://ibots.in/product/hackrf-one)
  - The Engineer Store, 7–8 day delivery. Source: [The Engineer Store](https://www.theengineerstore.in/products/sdr-1-mhz-to-6-ghz-hackrf-one)
  - Electropi MRP ₹28,304.66. Source: [Electropi](https://www.electropi.in/official-great-scott-gadgets-hackrf-one)
  - IndiaMART ₹16,800–25,500. Source: [IndiaMART](https://m.indiamart.com/proddetail/hackrf-one-software-defined-radio-sdr-2853043186262.html)
- **What Challenge B allows.** The PS minimum is one TX-capable SDR (e.g. Pluto), or a TX SDR plus an RX SDR, with a coaxial cable and a fixed attenuator of 30 dB or more. Source: `sources/1847928_Defence.txt`
- **Pluto SNR in practice.** An ADI forum user tried adaptive modulation on a Pluto and could not compute SNR precisely, which is evidence that Pluto users hit this exact problem. Source: [ADI EngineerZone thread](https://ez.analog.com/adiacademy/university-program/f/q-a/597021/snr-calculation-on-adalm-pluto-sdr)

### Inferences
- **Cheapest compliant options:**
  - DigiKey Pluto plus attenuator, cables and SMA. Total budget is likely around ₹25–28k if DigiKey adds GST and shipping. Whether GST is included is unverified.
  - DNA Pluto: about ₹33k plus accessories. Over budget, but in stock now.
  - Two-SDR route: HackRF One (TX, about ₹26k) plus an RTL-SDR (RX). HackRF is half-duplex (general knowledge, not verified this session), so a single HackRF cannot do loopback.
- **Order by about 20 Dec.** At 2–8 days, a Pluto arrives around 28 Dec to 3 Jan, leaving 2+ weeks for sim-to-real debugging before the 18–24 Jan demo. All estimator work can proceed on simulated IQ before then.
- **Check whether the college lab has a Pluto.** ADI's university programme makes Plutos common in Indian ECE labs. This is an inference; not verified for the team's college.

### Gaps
- Robu.in returned 403, so its price and stock could not be read. Evelta, Amazon.in and element14 India did not surface a Pluto listing in search.
- The RTL-SDR v4 India price was not found.
- No Indian seller for the Pluto+ clone was found.
- No Indian source for the 30 dB SMA attenuator price was found.

## Q5. Evidence of real need

### Takeaway
The need is real but niche and institutional. Flight-test and telemetry ranges rely on receiver Eb/N0 and link-quality readings, and the PS itself states the consequence ("a wrong reading leads to wrong decisions during a flight test"). The public complaint evidence is thin: forum questions, not news.

### Cited findings
- **The PS itself.** "Receivers display Eb/N0 so that operators can judge the link margin, and a wrong reading leads to wrong decisions during a flight test." Source: `sources/1847928_Defence.txt`
- **Commercial telemetry receivers.** Quasonix RDMS manuals specify required Eb/N0 by modulation tier (about 6 dB Tier 0, about 15 dB Tier II at BER 1e-5), and LDPC modes improve link margin by up to 9 dB. That is, link margin in Eb/N0 terms is the operating currency of telemetry receivers. Source: [Quasonix RDMS manual (manualslib)](https://www.manualslib.com/manual/1564173/Quasonix-Qsx-Rdms-Rm-Series.html) (snippet)
- **Test practice.** IRIG/RCC test methods include an IF SNR measurement procedure and BER-vs-IF-SNR curves for PCM/FM. Sources: [RCC 118 / TRMC](https://www.trmc.osd.mil/wiki/download/attachments/240256873/chapter2.pdf?api=v2), [IRIG 106 App. A](https://www.irig106.org/docs/106-13/appendixA.pdf)
- **Indian context.** DRDO fields IRIG-106 digital telemetry receivers for aeronautical links. Source: [DRDO DTRT](https://Drdo.Gov.In/sites/default/files/inline-files/DTRT.pdf). DRDO also has an air-borne telemetry receiving system. Source: [DRDO page](https://www.drdo.gov.in/air-borne-telemetry-receiving-system)
- **Practitioner pain.**
  - Pluto users struggle to compute SNR for adaptive modulation. Source: [ADI EZ](https://ez.analog.com/adiacademy/university-program/f/q-a/597021/snr-calculation-on-adalm-pluto-sdr)
  - GNU Radio list questions on SNR estimation. Source: [discuss-gnuradio 2014-12](https://lists.gnu.org/archive/html/discuss-gnuradio/2014-12/msg00225.html)
  - The scaling confusion between SNR and Eb/N0 (S/N = Eb/N0 · Rb/B). Source: [linuxtv wiki](https://linuxtv.org/wiki/index.php/Eb/N0)
  - A DSPRelated thread on converting SNR to Eb/N0. Source: [DSPRelated](https://www.dsprelated.com/thread/14229/how-to-convert-snr-to-eb-n0-in-chirp-spread-spectrum-communications)

### Inferences
- For the PPT, the user-evidence story is "Constelli wrote the requirement + IRIG standards + commercial receiver specs". Hunting for news stories will not help; this PS is sponsor-defined. This caps user-evidence scores at about 6–7 for any candidate.

### Gaps
- No Reddit or X threads were reachable.
- No public report was found of a flight test decision going wrong because of a bad Eb/N0 reading.
- No Indian news on telemetry link-margin failures was found.
- The Quasonix manual was not opened in full, so how its Eb/N0 display is computed is unknown.

## Q6. Alternative concepts and council scoring (1–10)

### Takeaway
Keep the PS-01 track, but **re-scope Margin-Lens into "Margin-Lens v2 (Step-Split)"**. This is a bias-calibrated, change-point-aware estimator: per-modulation physics front ends plus a learned bias map, error bars as a display layer, and an optional moment accumulator on the Pluto FPGA as a bonus. Concepts built on modulation classification or jamming are weaker, because the scoring ignores them.

### Candidates
- **A. Margin-Lens (as currently described).** A blind Eb/N0 estimator with calibrated per-block error bars and ADALM-Pluto loopback. The headline is the uncertainty column and a link-margin plot with confidence band.
- **B. Margin-Lens v2 "Step-Split" (recommended).** Margin-Lens plus four additions:
  1. per-modulation front ends: RRC matched filter and Gardner timing for PSK, followed by M2M4/SVR on symbol samples; FM discriminator for PCM/FM;
  2. in-band PSD noise-floor estimation for shaped noise;
  3. CUSUM gain-step detection, with per-segment estimates fused inside a block;
  4. a bias-correction map (small gradient-boosted regressor or lookup table on raw estimate × roll-off × modulation), fit on the team's own Phase 1 simulator with 2–6 dB oversampled in training.

  Uncertainty comes from bootstrap or ensemble spread, calibrated so that about 68% of truths fall within ±1σ. That is the PS's one-sigma definition, and the viva can check it. Live display: blind vs data-aided truth, with a ±σ band and gain-step markers.
- **C. Moment-Core (edge/FPGA).** The same estimator, with M2/M4 and power-change accumulators moved into gateware: either the Pluto's Zynq, or a cheap open-toolchain FPGA via Yosys/nextpnr. The PS names "optional FPGA moment accumulator" and "FFT/moment accelerators". The host only does the division and the bias map. The demo shows FPGA vs Python agreement and the CPU load drop at 2.4 MSa/s.
- **D. Jam-Aware Margin (EW twist).** Estimator B plus an interference detector (kurtosis and spectral-flatness test for tone or partial-band jammers). It reports SJNR with an "untrustworthy reading" flag when non-Gaussian interference is present. The demo injects a tone jammer in software.
- **E. Blind-Mod Margin (rejected as primary).** Modulation classification plus SNR estimation for unknown modulation. The PS gives the modulation in metadata, so this solves a removed problem. Listed only for completeness.

### Council scores

| Criterion | A. Margin-Lens (as is) | B. Margin-Lens v2 Step-Split | C. Moment-Core | D. Jam-Aware | E. Blind-Mod |
|---|---|---|---|---|---|
| Event judge | 6 | 9 | 8 | 7 | 4 |
| Sponsor (Constelli) | 7 | 9 | 9 | 8 | 5 |
| Feasibility | 8 | 7 | 5 | 6 | 6 |
| Originality | 4 | 7 | 8 | 8 | 5 |
| User evidence | 6 | 6 | 6 | 6 | 4 |
| Build-system fit (3 agents, Tailscale) | 7 | 9 | 6 | 8 | 7 |
| **Total /60** | **38** | **47** | **42** | **43** | **31** |

**A. Margin-Lens (as is)**
- **Judge 6:** The headline feature (uncertainty) is explicitly "not scored automatically". The description omits PCM/FM, shaped noise and in-block gain steps, the items the PS flags as the main work.
- **Sponsor 7:** Honest error bars are a receiver-maker virtue, and Constelli sells telemetry receivers ([Entrepreneur](https://india.entrepreneur.com/entrepreneurs/defence-tech-startup-constelli-aims-to-build-a-global-tech/498029), [YourStory](https://yourstory.com/companies/constelli)). But accuracy is what they wrote the scoring for.
- **Feasibility 8:** Python baselines exist ([GNU Radio](https://wiki.gnuradio.org/index.php/MPSK_SNR_Estimator_Probe)). A Pluto is in stock in India ([DNA](https://www.dnatechindia.com/analog-devices-adalm-pluto-buy-in-india.html)), though above budget.
- **Originality 4:** M2M4 plus a Pluto is the default answer for every team. The PS itself says AI produces baselines quickly.
- **User evidence 6:** The PS requirement, IRIG and receiver specs ([Quasonix](https://www.manualslib.com/manual/1564173/Quasonix-Qsx-Rdms-Rm-Series.html)) and the ADI forum question ([ADI EZ](https://ez.analog.com/adiacademy/university-program/f/q-a/597021/snr-calculation-on-adalm-pluto-sdr)). No public incident.
- **Build fit 7:** It splits into sim, estimator and SDR/display, but the scope is thin.

**B. Margin-Lens v2 Step-Split**
- **Judge 9:** It maps one-to-one onto every PS "where teams may struggle" bullet and the scoring terms (low-dB double weight, per-band bias penalty, gain-step steadiness at the finale).
- **Sponsor 9:** A bias curve per modulation, physically correct scaling and gain-step immunity are exactly what a telemetry receiver vendor would ship.
- **Feasibility 7:** The PCM/FM estimator and the bias map need careful measurement. The PS rates this "easy to moderate". Hardware risk is unchanged from A.
- **Originality 7:** Change-point splitting inside a block and an in-band PSD noise floor are not in GNU Radio's blocks ([doxygen](https://www.gnuradio.org/doc/doxygen/classgr_1_1digital_1_1probe__mpsk__snr__est__c.html)). No student repo combining these was found, though the search was not exhaustive.
- **User evidence 6:** Same evidence base as A.
- **Build fit 9:** Clean agent split. Agent 1 owns the Phase 1 source and conformance (also the training data generator). Agent 2 owns the estimator and bias map against simulated files. Agent 3 owns the Pluto ring buffer, drop counter and data-aided truth. The Tailscale mesh is useful: the Pluto laptop streams IQ blocks to the estimator node, and judges get a `tailscale funnel` URL for the live link-margin page during the online demo.

**C. Moment-Core**
- **Judge 8:** The PS names the optional FPGA moment accumulator, but it is optional. Judges score accuracy first.
- **Sponsor 9:** Constelli builds FPGA-heavy receivers and simulators, so gateware that fits in a receiver is directly relevant (inference from [everythingRF](https://www.everythingrf.com/products/radar-target-simulators/constelli-signals/1024-1935-constelli-s-advanced-radar-target-echo-simulator) and [Entrepreneur](https://india.entrepreneur.com/entrepreneurs/defence-tech-startup-constelli-aims-to-build-a-global-tech/498029)).
- **Feasibility 5:** The team has ML/software and ESP32 skills, not HDL. Custom Pluto gateware is a steep step up. The PS warns AI "helps least" with debugging FPGA setups.
- **Originality 8:** Few student teams will attempt it.
- **User evidence 6:** Same as A. FPGA SNR estimators have research precedent ([Gavin thesis](https://etheses.whiterose.ac.uk/id/eprint/37235/1/PhD_Thesis_BillGavin.pdf)).
- **Build fit 6:** The HDL agent cannot test without hardware or simulators, and the HDL path serialises on one person.

**D. Jam-Aware Margin**
- **Judge 7:** Solid only if B is fully done first. Jammer handling earns zero scored points, and a live twist involving interference is unknown.
- **Sponsor 8:** Fits Constelli's EW and SIGINT direction ([iDEX Spark grant](https://www.indiandefensenews.in/2026/11/constelli-india-seals-spark-grant-deal.html)).
- **Feasibility 6:** A software tone jammer is easy. A robust detector that does not false-alarm on PCM/FM spectra needs tuning.
- **Originality 8:** SJNR-aware estimation is a known research topic ([EURASIP 2014](https://jwcn-eurasipjournals.springeropen.com/counter/pdf/10.1186/1687-1499-2014-45.pdf)), but unusual for students.
- **User evidence 6:** Most SNR estimators ignore jamming, per the literature. There is no field incident evidence.
- **Build fit 8:** The jammer and detector module is a clean fourth component.

**E. Blind-Mod Margin**
- **Judge 4:** The modulation is given in the metadata, so classification is out of scope.
- **Sponsor 5:** Interesting for SIGINT, but not what this PS asks.
- **Feasibility 6:** RadioML-style AMR models exist ([Asilomar](https://s2.smu.edu/~mitch/ftp_dir/pubs/asilomar21.pdf)), but PCM/FM is absent from RadioML.
- **Originality 5:** AMR with CNNs on RadioML is very crowded.
- **User evidence 4:** No evidence that operators lack the modulation information.
- **Build fit 7:** Clean ML split.

### Inferences
- **Recommendation.** Keep the Margin-Lens name and PS-01, but submit B as the PPT concept, with D as a stretch "EW mode" slide and C as a future-work or bonus slide. The PPT should:
  1. show the 8-item compliance checklist;
  2. show the estimator block diagram per modulation;
  3. list the low-dB bias-correction method and its validation plan (bias and RMS vs Eb/N0 per modulation, the exact Phase 2 deliverable);
  4. show the hardware wiring (Pluto TX → 30 dB attenuator → RX, AGC off, software noise injection, known PN bits for data-aided truth);
  5. show the live display mock-up with ±σ band and gain-step markers.
- **Budget decision needed now.** Either a DNA Pluto (about ₹33k, in stock, over budget) or DigiKey (about ₹22k plus GST, which may exceed 10 weeks if stock runs out). Borrowing a lab Pluto would remove the main risk.
- **Comparison with other Pragyan picks.** PS-01's "easy to moderate" rating, its open-from-3rd-semester note and the obvious M2M4 path mean many teams will pick it. Expect more competition here than on PS-03 or PS-02. This is an inference, and no registration counts were available.

### Gaps
- Unknown: how many teams chose PS-01, and the content of the finale "live twist".
- No exact open-toolchain FPGA board price in India was gathered for Moment-Core.
- No public student repo search on GitHub was done beyond the web search. Its absence is not proof that no such repo exists.
