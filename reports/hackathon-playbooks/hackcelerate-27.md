# Hackcelerate '27 (SRM IST Ramapuram, Big Data & Cloud dept, Chennai): playbook

Prepared 15 Dec 2026. 2027 facts come from search summaries of hackcelerate.org and EventNews. Submission rules below are from the **2026 edition's Devfolio page** and may change. Anything marked **(unverified)** needs checking on the 2027 Devfolio page once registration opens.

Team: 3 students (ML/software x2, hardware builder x1) plus three AI coding agents on a Tailscale mesh (A = orchestrator, integrator and repo owner; B and C = module builders).

---

## Browser check, 15 Dec 2026

Checked on the official pages ([hackcelerate27.devfolio.co](https://hackcelerate27.devfolio.co/), [www.hackcelerate.org](https://www.hackcelerate.org/)). Where this block and the sections below disagree, this block wins.

- **Registration is open on Devfolio (hackcelerate27.devfolio.co) until 27 Jan 2027, 11:59 PM IST.** The Devfolio text says there is **no online idea submission or screening round**: registered teams report to the venue.
- Organiser: Developer Students Club with the Dept of Cloud Computing & Big Data Analytics, SRM Ramapuram. Free; teams 2–4; open to students and working professionals from any institution. Prize >₹1L. Six tracks as below.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Dates | **24 h, 29–30 Jan 2027.** 2026 ran **10:00 am Day 1 to 10:00 am Day 2** (likely again). |
| Venue | SRM IST Ramapuram, Chennai. |
| Organiser | Dept of CSE (Big Data Analytics & Cloud Computing). |
| Tracks | Web3, Healthcare, Hardware & IoT, Environment & Sustainability, **Fintech**, **Open Innovation**. |
| Round 1 | **None in 2027**: Devfolio says no online idea or screening round. Register by 27 Jan, 11:59 PM IST. |
| Team size / fee | **2–4**; members may be from different colleges; fee not found (2026 appeared free). |
| Prize | >₹1L. 2026: ₹50k / ₹30k / ₹20k (overall, not per track). |
| Past winners | AuroraWave (SRM KTR), OverClocked (PSNACET/KCET/VCET), NEXARA (SMVEC). Projects unknown. |

**Go/no-go**
- **Council recommendation: skip Hackcelerate and attend Agri-Tech KJSCE (same window) unless the team wants to stay in Chennai.** Both picks here scored only 4.8.
- Clashes: Agri-Tech KJSCE (28–30 Jan), HackZ finale at CEG (29–30 Jan). **Hackverse'27 is on the same campus on 31 Jan**, one night later; doing both means two 24 h events in 3 days.
- If you go: use topics unrelated to Hackverse (done: no overlap).

---

## 2. What wins here

**Judging (inferred, criteria not found)**
- A Big Data & Cloud department hosts, so judges likely reward a **visible data pipeline** (ingest → clean → join → rules → dashboard) and a **cloud deployment**, not just a UI.
- One overall podium across six tracks, so you compete with hardware teams for the same prize; a clear demo is essential.
- Shortlisting from the template PPT, then table rounds and a final pitch (unverified).

**What the format rewards**
- Following the PPT template exactly (2026 said "strictly").
- A pipeline diagram with data volumes and a deployed link.
- A dashboard that shows numbers changing live.

**What to avoid**
- Expense trackers, credit scores, UPI fraud detectors (the Fintech clichés).
- Using real personal financial documents in the demo. Use synthetic ones and say so.
- Promising legal outcomes ("your claim will be approved").

---

## 3A. Problem statement 1: Mismatch Pre-flight (catch EPF/ITR rejections early)

Track: Open Innovation / Fintech (data pipeline).

### a) Pitch
EPF claims and tax refunds get stuck over tiny mismatches: a name spelt differently, a different date of birth, an old bank account. Mismatch Pre-flight reads your EPF passbook, AIS and Form 16 locally, cross-checks every identity and amount, and tells you what will be rejected before you file, with the correction request drafted.

### b) Round 1 PPT (on the official template; typical 6–8 slides)

| Slide | Content |
|---|---|
| 1 | Title, track, team. |
| 2 | Problem: name/DOB/bank mismatches are among top EPF rejection reasons (Finright); stuck refunds (Business Standard). Say honestly that no official rejection count is public. |
| 3 | User: a salaried employee changing jobs or filing ITR. |
| 4 | Pipeline: PDF parsers → canonical records → DuckDB entity resolution (fuzzy joins on name, DOB, PAN, UAN, IFSC, employer TAN) → rule engine → dashboard → grievance draft. |
| 5 | Local-first: runs in the browser (DuckDB-WASM) or on the laptop; documents never leave. |
| 6 | Rules examples and expected outputs. |
| 7 | Feasibility: synthetic document set, tech stack, 24 h plan. |
| 8 | Impact and limits. |

### c) Agent build plan (24 h)

**Contracts (A, hour 0–1)**

| Module | Interface | Owner |
|---|---|---|
| M1 Canonical schema | `Person {source, name, dob, pan, uan, aadhaar_last4, bank_ifsc, bank_acct_last4, employer, tan}`; `Money {source, fy, employer_tan, gross, tds, pf_employee, pf_employer}` | A |
| M2 Parsers | `parse_epf_passbook(pdf)`, `parse_ais(pdf/json)`, `parse_form16(pdf) -> [Person], [Money]` using pdfplumber; regex + LLM fallback | B |
| M3 Resolver | DuckDB SQL: normalise names (initials, order, titles), `jaro_winkler_similarity`, date parsing; output `pairs` with similarity scores | C |
| M4 Rule engine | YAML rules → `Finding {severity, field, sources, values, why, fix}`; e.g. DOB differs EPF vs PAN → HIGH "EPF claim likely rejected" | A |
| M5 Dashboard + grievance | Streamlit or React: red/amber/green table; per-finding drafted EPFO grievance / e-KYC correction text | C |
| M6 Synthetic data generator | Faker-based generator for 3 documents with controlled mismatches + ground truth | A (first) |

**Order:** A builds the synthetic generator and schema first; B parses generated PDFs; C builds resolver on schema fixtures; A writes rules with tests that use the ground truth.

**Test strategy:** 50 synthetic people with injected mismatches; precision/recall of findings vs ground truth printed on the dashboard (judges like numbers); parser tests per document type.

**Timeline**

| Hours (10 am start) | Work |
|---|---|
| 0–1 | Contracts, repo, generator stub. |
| 1–6 | B parsers; C resolver; A rules + generator. |
| 6 | **Integration 1** on fixtures. |
| 6–12 | Dashboard, grievance drafts, accuracy panel; cloud deploy (a small VM or container service, behind login). |
| 12 | **Integration 2**, first judge round. |
| 12–18 | Edge cases (name order, initials, missing AIS fields); polish. |
| 18 | Freeze, backup video. |
| 18–24 | Rehearse, README, submit by 10 am. |

**Humans:** build realistic synthetic PDFs (copy layouts, fake data), verify rules against EPFO/ITR help pages, pitch.

### d) Hardware and parts
None.

### e) The demo (4–5 minutes)

| Time | Beat |
|---|---|
| 0:00–0:30 | "Your PF claim gets rejected after 20 days because your DOB has one digit different." |
| 0:30–1:30 | Drop three PDFs; pipeline steps animate (parsed → resolved → rules). |
| 1:30–2:30 | Red row: DOB differs between EPF and PAN → "claim likely rejected"; amber: Form 16 TDS ≠ AIS TDS. |
| 2:30–3:15 | Click "fix": drafted correction request. |
| 3:15–4:15 | Accuracy on 50 synthetic people; local-first privacy. |
| 4:15–5:00 | Who pays: HR/payroll teams and tax filers. |

**Memorable moment:** one red row that predicts a rejection before it happens.

**Fallback:** fully offline (local DuckDB); backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Where is the big data? | Each run is small, but the same pipeline batch-runs for an employer's whole payroll (we show 10,000 synthetic employees in under N seconds). |
| How do you get AIS/EPF? | User downloads from the official portals; we never log in for them. |
| Real data tested? | Synthetic only, by design, to avoid handling PII. |
| Rule accuracy? | Measured against ground truth on the synthetic set; rules cite their source page. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Dry demo | Animated pipeline, red row, payroll-scale run. |
| Synthetic docs look fake | Copy real layouts closely. |
| Rule conflicts | Severity ordering; disclaimers. |

---

## 3B. Problem statement 2: Paisa-Wapas + AutoPay auditor

Track: Fintech.

### a) Pitch
When a UPI payment fails but money leaves your account, RBI rules say the bank must reverse it by T+1 or pay you ₹100 a day, and almost nobody knows. Paisa-Wapas reads your bank SMS, starts the compensation clock, drafts the bank then RBI complaint, and audits the forgotten AutoPay mandates quietly draining your account.

### b) Round 1 PPT

| Slide | Content |
|---|---|
| 1 | Title, Fintech. |
| 2 | Problem: RBI's 2019 turnaround-time circular sets T+1 reversal and ₹100/day compensation for failed UPI debits (verify circular details); users don't claim; forums full of stuck reversals. Be honest: no official count. |
| 3 | User: everyday UPI users, especially elders and small shopkeepers. |
| 4 | Pipeline: SMS → parser → transaction ledger → failed-debit detector → per-transaction timer → compensation calculator → complaint drafts (bank, then RBI CMS after 30 days). Mandate auditor over 12 months of debits. |
| 5 | Data pipeline + cloud diagram (scheduler for timers, DB, dashboard). |
| 6 | Demo storyboard. |
| 7 | Feasibility and 24 h plan. |
| 8 | Impact and limits. |

### c) Agent build plan (24 h)

**Contracts**

| Module | Interface | Owner |
|---|---|---|
| M1 TAT rule engine | rule table from the RBI circular: `{channel, failure_type, tat_days, compensation_per_day}`; `compensation(txn, today)` | A |
| M2 SMS parser | `parse_sms(text, sender) -> Txn {bank, amount, utr/rrn, ts, status: DEBIT/CREDIT/REVERSAL/FAILED, merchant}`; template library for 10 major banks; LLM fallback | B |
| M3 Matcher + timer | links failed debit ↔ later reversal by amount + UTR; schedules daily check; emits `Case {txn, days_overdue, compensation}` | C |
| M4 Complaint drafter | bank grievance email + RBI CMS text after 30 days; includes UTR, dates, circular clause | C |
| M5 Mandate auditor | detects recurring debits/AutoPay mandates (period, amount, merchant), last-used signals; flags stale ones | B |
| M6 Dashboard | live counter per case; mandate list; cloud-deployed | A |
| M7 Synthetic SMS generator | 12 months of realistic SMS with failures, reversals, mandates + ground truth | A (first) |

**Test strategy:** parser accuracy on synthetic + hand-collected anonymised SMS formats; matcher tests with tricky cases (partial reversal, same amount twice); time-travel tests for the counter (fake clock).

**Timeline:** same shape as 3A: hour 0–1 contracts and generator; 1–6 modules; 6 integration 1; 6–12 dashboard and drafts, deploy; 12 integration 2; 12–18 mandate auditor polish; 18 freeze and backup video; 18–24 rehearse and submit.

**Humans:** collect real SMS formats from family phones (anonymise: amounts and UTRs changed), read the RBI circular and confirm clauses, pitch.

### d) Hardware and parts
None. Optional: an Android phone running an SMS-forwarder app to show live ingest (test before; Play Store policy limits SMS apps).

### e) The demo

| Time | Beat |
|---|---|
| 0:00–0:30 | "₹2,000 left your account, the payment failed, it's been 9 days. The bank owes you ₹800." |
| 0:30–1:30 | Paste/forward a failed-debit SMS: case opens, counter starts. |
| 1:30–2:15 | Fast-forward clock: counter at ₹800; complaint drafted citing the circular and UTR. |
| 2:15–3:15 | Mandate auditor: three stale AutoPay mandates (₹149, ₹299, ₹999 a month) flagged with total yearly drain. |
| 3:15–4:15 | Pipeline + numbers (parser accuracy, 12 months processed in N s). |
| 4:15–5:00 | Distribution: bank-agnostic app or a feature for UPI apps. |

**Memorable moment:** the running rupee counter ticking up on a failed payment.

**Fallback:** offline mode with synthetic SMS file; video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Is the ₹100/day rule real? | Yes, RBI's TAT harmonisation circular (2019); we cite the clause and update the rule table if amended. |
| SMS access is restricted on Android. | We support forward/paste and email statement import; SMS permission only where policy allows. |
| Why would banks like this? | They don't have to; it is for customers. For banks it is an early-resolution tool that avoids ombudsman escalations. |
| Mandates: can you cancel them? | We deep-link to the UPI app's mandate screen; we don't hold credentials. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Thin scope | AutoPay auditor bundled; pipeline metrics. |
| Synthetic SMS | Real templates (anonymised) from family phones. |
| Rule misstatement | Read the circular; show the clause on screen. |

---

## 4. Checklists

### Pre-event
- [ ] Decide **Hackcelerate vs Agri-Tech KJSCE** now (council: Agri-Tech). If Hackcelerate, plan sleep before Hackverse on 31 Jan.
- [ ] Watch Devfolio for registration; download the PPT template; submit the PDF from **every member's account** by the deadline (~15 Jan, unverified).
- [ ] Confirm whether pre-built code is allowed. If not stated, assume no: prepare specs, contracts, rule tables and synthetic-data recipes (as documents), and let agents scaffold at hour 0.
- [ ] Accounts: GitHub repo (A), cloud account for deployment (free tier), LLM API keys on all three machines.
- [ ] Tailscale: three laptops; ACL; `tailscale netcheck`; hotspot + local git fallback; two phones with data.
- [ ] Collect SMS formats and document layouts (anonymised).

### Day of
- [ ] Chargers, extension board, hotspot phones.
- [ ] Integrations at hours 6, 12, 18; backup video by hour 18.
- [ ] Deployed link behind a login; offline mode tested.
- [ ] Leave the campus with enough rest for Hackverse (if attending).

---

## 5. Which PS to lead with

**Lead with Paisa-Wapas + AutoPay auditor** in the confirmed Fintech track. Both picks tie at 4.8, but Paisa-Wapas has the clearer user, a little-known RBI rule with a rupee number, and a live counter that makes a memorable demo; build it with a visible SMS-to-ledger pipeline for the Big Data judges. Keep Mismatch Pre-flight as the second entry if the team wants a pure data-pipeline story. Better still, follow the council and spend this window at Agri-Tech KJSCE.
