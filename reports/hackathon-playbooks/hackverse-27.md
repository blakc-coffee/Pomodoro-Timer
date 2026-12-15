# Hackverse'27 (CSE Dept, SRM IST Ramapuram, Chennai): playbook

Prepared 15 Dec 2026. Facts come from search summaries of hackverse2027.vercel.app and a sibling Devfolio page (texus27.devfolio.co). Rules, judging and the screening round were **not found**; the closest reference is NXTGEN (Texus 2026, same campus), which used a 6–8 slide PPT round judged on problem clarity, innovation, feasibility and track alignment, with the top 60 teams selected. Treat everything marked **(unverified)** as a guess to check.

Team: 3 students (ML/software x2, hardware builder x1) plus three AI coding agents on a Tailscale mesh (A = orchestrator, integrator and repo owner; B and C = module builders).

---

## Browser check, 15 Dec 2026

Checked on the official pages ([hackverse2027.vercel.app](https://hackverse2027.vercel.app/tracks), [texus27.devfolio.co](https://texus27.devfolio.co/overview)). Where this block and the sections below disagree, this block wins.

- Registration is on **Devfolio as "Texus 2027"** (texus27.devfolio.co) and closes **24 Jan 2027, 11:59 PM IST**. The site says "Sunday, 25 January", but 25 Jan 2027 is a Monday. The "15 Jan" listing is not supported by official pages.
- Seven tracks: T01 AI & Generative Apps, T02 Web3 & Blockchain, T03 HealthTech, T04 Smart Cities & Sustainability, **T05 FinTech & Cybersecurity**, T06 EdTech, T07 Open Innovation. **Detailed problem statements are released at the opening ceremony.** Patta-Watch moves to T05.
- Teams 2–4, free. Hacking 31 Jan 9:00 AM to 1 Feb 9:00 AM; results at noon. Venue to be announced. Prize ₹1L+.

---

## 1. At a glance

| Item | What we know |
|---|---|
| Dates | **24 h, 31 Jan – 1 Feb 2027**, SRM IST Ramapuram, Chennai. Start time not found (Hackcelerate on the same campus ran 10 am to 10 am). |
| Tracks | Seven: T01 AI & Generative Apps, T02 Web3 & Blockchain, T03 HealthTech, T04 Smart Cities & Sustainability, T05 FinTech & Cybersecurity, T06 EdTech, T07 Open Innovation. PS released at the opening ceremony. |
| Registration | Devfolio (Texus 2027) closes **24 Jan 2027, 11:59 PM IST**. |
| Screening | Unknown. Expect a PPT round (Texus 2026 pattern: 6–8 slides, top 60). |
| Team size / fee | **2–4, free.** |
| Prize | ₹1L+ pool. |
| Organiser | CSE Dept; part of the Texus fest (probably). |

**Go/no-go**
- **Go**, if the team has energy after Hackcelerate (29–30 Jan, same campus). If the team skips Hackcelerate (council advice: go to Agri-Tech KJSCE instead), Hackverse is a clean Chennai event.
- Same faculty may judge both Hackcelerate and Hackverse: never reuse a topic.
- Open questions: is Texus the same event; is there a PPT round; exact deadline.

---

## 2. What wins here

**Judging (inferred)**
- College-faculty judges plus a few industry guests. Likely criteria as at Texus: problem clarity, innovation, feasibility, track alignment, plus demo and presentation in the final.
- Judges typically walk to tables 2–3 times in 24 h, then a final 5–7 minute pitch for shortlisted teams (unverified).

**What the format rewards**
- A 6–8 slide PPT that names a specific Chennai/TN user with a cited news number.
- A working demo of one clear flow, not five half-features.
- For Web3: a convincing answer to "why blockchain"; judges here have seen many certificate and land-registry dApps.
- Tamil-language output reads as local depth.

**What to avoid**
- "Land records on blockchain" (the cliché version of Patta-Watch). Our pick deliberately has no chain.
- Generic "secure exam portal" pitches.
- Calling transactions "fraud"; say "unexpected transaction".
- Scraping TNREGINET past its CAPTCHA during the demo (terms and reliability). Use uploaded PDFs.

---

## 3A. Problem statement 1: Patta-Watch (someone is selling your land)

Track: Cybersecurity & Digital Trust (if confirmed) or T01 AI & Generative Apps.

### a) Pitch
Fraudsters impersonate elderly or absent owners and register fake sale deeds, and families find out months later. Patta-Watch checks the family's encumbrance certificate (EC) on a schedule and phones the adult child in Tamil within hours of any unexpected transaction, with a complaint to the District Registrar already drafted.

### b) Round 1 PPT (7 slides)

| Slide | Content |
|---|---|
| 1 | Title, track, team. |
| 2 | Problem: five arrested for impersonating an 88-year-old to grab a ₹4 cr+ Thiruvallur plot (DT Next); Avadi ₹1.4 cr forged deal; ED searches over forged deeds. TN now lets district registrars cancel fake registrations. |
| 3 | User: the NRI or city-based child of an elderly owner who subscribes for the parent. |
| 4 | Solution: EC snapshot → Tamil/English OCR + parser → diff against last snapshot → classify new entries → Tamil voice call + WhatsApp/SMS → drafted complaint. |
| 5 | Architecture and agent roles (simple diagram). |
| 6 | Demo storyboard (3 frames) and feasibility: sample ECs in hand, OCR tested. |
| 7 | Impact, privacy (documents stay with the family), limits, next steps. |

### c) Agent build plan (24 h)

**Contracts (A, hour 0–1)**

| Module | Interface | Owner |
|---|---|---|
| M1 EC record schema | `ECEntry {doc_no, year, sro, date, nature (sale/mortgage/gift/...), executants[], claimants[], survey_nos[], extent, consideration, raw_text}`; `ECSnapshot {property_id, fetched_at, entries[]}` | A |
| M2 OCR + parser | `parse_ec(pdf) -> ECSnapshot`; Tesseract `tam+eng` or PDF text layer when present; table segmentation | B |
| M3 Diff engine | `diff(old, new) -> [Change {type: NEW/MODIFIED/REMOVED, entry, risk: HIGH/MED/LOW, why}]`; HIGH when nature is sale/gift/power of attorney and executant is not the owner on record | C |
| M4 Alerts | `notify(subscriber, change)` → Tamil TTS audio + call/SMS/WhatsApp; English text copy | C |
| M5 Complaint drafter | LLM fills a template letter to the District Registrar with doc number, dates, owner details; human reviews | C |
| M6 Web app | upload two ECs or "check now"; subscriber page; timeline view | A |

**Order:** A writes schema + 3 hand-typed EC fixtures so C builds diff and alerts against fixtures while B fights OCR on real PDFs.

**Test strategy:** fixtures for every change type; OCR accuracy on 5 sample ECs (field-level checks on doc numbers and names); end-to-end test: old + new PDF → exactly one HIGH change.

**Timeline**

| Hours | Work |
|---|---|
| 0–1 | Contracts, repo, fixtures, hotspot + Tailscale check. |
| 1–6 | B: OCR/parser; C: diff + risk rules; A: web shell and upload flow. |
| 6 | **Integration 1** on fixtures. |
| 6–12 | B: real PDFs parse; C: Tamil TTS + SMS/call gateway; A: timeline UI. |
| 12 | **Integration 2**: real PDFs end to end. Judge round. |
| 12–18 | Complaint drafter; edge cases (mortgage vs sale; name spelling variants); humans verify Tamil wording. |
| 18 | **Feature freeze**; record backup video. |
| 18–22 | Polish, README, slides. |
| 22–24 | Rehearse, submit. |

**Humans:** collect 4–6 real or sample EC PDFs beforehand (family members' or public samples, with consent; redact names), check Tamil output, record the call, pitch.

### d) Hardware and parts
None. A phone that can receive the alert call. SMS/WhatsApp gateway trial account (e.g. Twilio/Exotel/Gupshup; check India DLT rules for SMS) or a fallback of a browser push/Telegram bot.

### e) The demo (4–5 minutes)

| Time | Beat |
|---|---|
| 0:00–0:30 | "An 88-year-old's plot was sold while she was alive and at home." |
| 0:30–1:30 | Upload last week's EC: clean timeline. Upload today's EC. |
| 1:30–2:30 | Diff flags a new sale deed by an unknown executant: HIGH. A teammate's phone rings and plays a Tamil message. |
| 2:30–3:30 | Drafted complaint letter on screen with the doc number filled in. |
| 3:30–4:30 | How families subscribe; privacy; scale to every SRO. |

**Memorable moment:** the "daughter's" phone ringing on the table with a Tamil voice naming the plot.

**Fallback:** no network → the call is replaced by a local audio playback and an on-screen SMS mock; OCR results pre-computed and cached; backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Why not just check TNREGINET yourself? | People do not check monthly; the fraud window is days to weeks; automation plus a family subscriber closes it. |
| Legal to fetch ECs? | ECs are public records; we use user-uploaded PDFs, and automated fetching would follow the portal's terms. |
| False alarms? | Mortgages and owner-signed deeds are LOW/MED; HIGH only for transfers by a non-owner executant. |
| Tamil OCR quality? | Measured on our samples (fill in); many ECs have a text layer, so OCR is the fallback. |
| Why no blockchain? | It adds nothing here: the record already exists; speed of alert is the value. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Tamil OCR fails | Prefer PDF text layer; key fields only; hand-typed fixture backup. |
| No real ECs | Ask relatives now; create redacted samples. |
| SMS DLT blocks | Voice call via gateway trial or Telegram bot. |
| Legal wording | "Unexpected transaction"; human-reviewed complaint. |

---

## 3B. Problem statement 2: Vinaa-Lock (time-locked question papers)

Track: T02 Web3 & Blockchain.

### a) Pitch
Exam papers leak in transit because printers, couriers and centres hold them days early. Vinaa-Lock encrypts each paper to a future drand beacon round so nobody can open it until 30 minutes before the exam, and an on-chain commitment proves which paper was released and traces a leaked photo to its centre.

### b) Round 1 PPT (7 slides)

| Slide | Content |
|---|---|
| 1 | Title, T02 track. |
| 2 | Problem: NEET-UG 2024 leak hit 23 lakh candidates; UP constable exam for 48 lakh cancelled; NEET-UG 2026 cancelled again (Rajya Sabha reply, Scroll, The Wire). |
| 3 | Insight: no person should hold the key before release. A public randomness beacon (drand) releases it on time. |
| 4 | Flow: setter → tlock-encrypt to round R → commit `hash(paper)`, `R`, per-centre watermark root on chain → couriers carry ciphertext → at T-30 min centre client fetches beacon, decrypts, prints. |
| 5 | Why blockchain: public, timestamped commitments that the board cannot quietly swap; the beacon is decentralised. |
| 6 | Leak tracing: per-centre question-order/watermark; photo → OCR → match to centre commitment. |
| 7 | Limits: setters still know the paper; removes transit leaks only. |

### c) Agent build plan (24 h)

**Contracts**

| Module | Interface | Owner |
|---|---|---|
| M1 Protocol spec + threat model tests | doc + test vectors: `encrypt(paper, R) -> ct`; `commit = keccak(examId, centreId, hash(plain||salt), R)` | A |
| M2 tlock encryption | tlock-js against drand quicknet; `releaseRound(time)`; CLI and library | B |
| M3 Commitment contract | Solidity `ExamRegistry`: `commit(examId, centreRoot, round)`, `reveal(examId, centreId, salt, proof)`, events; Foundry tests; deploy to Base Sepolia or Polygon Amoy | B |
| M4 Centre client | web app: shows countdown, refuses decryption before round, decrypts, renders PDF, print button, logs reveal on chain | C |
| M5 Per-centre variants + leak checker | question shuffle + invisible text watermark per centre; photo → Tesseract → nearest variant → centre ID | C |

**Order:** A writes spec and vectors; B builds tlock + contract; C builds client with a mock decrypt, then swaps in tlock.

**Test strategy:** unit tests with a short release round (1–2 minutes ahead) so tests run fast; contract tests in Foundry; leak checker on 10 phone photos of printed variants.

**Timeline**

| Hours | Work |
|---|---|
| 0–1 | Spec, wallets funded on testnet, RPC keys. |
| 1–6 | B: tlock + contract; C: client UI; A: variant generator. |
| 6 | **Integration 1**: encrypt → commit → wait 2 min → decrypt. |
| 6–12 | Leak checker; print flow; contract deployed. |
| 12 | **Integration 2** + judge round. |
| 12–18 | Polish countdown UX, admin page, gas/cost note. |
| 18 | Freeze; backup video. |
| 18–24 | Rehearse a timed live release; README; submit. |

**Humans:** write 2 sample papers, print variants, take "leaked" photos, rehearse the timed reveal.

### d) Hardware and parts
None. A printer at the venue (or show print preview). Testnet faucet funds.

### e) The demo

| Time | Beat |
|---|---|
| 0:00–0:30 | NEET leak headline. |
| 0:30–1:30 | Centre laptop holds the encrypted paper; press Decrypt: "Locked until round R (2 minutes)". |
| 1:30–2:30 | Show the commitment on the block explorer; explain no one has the key. |
| 2:30–3:15 | Countdown hits zero; paper decrypts and prints. |
| 3:15–4:15 | Phone photo of a "leaked" page → checker names the centre. |
| 4:15–5:00 | Limits and pilot path. |

**Memorable moment:** the judge pressing Decrypt and seeing it refused, then the paper appearing on the second the beacon ticks.

**Fallback:** if drand or RPC is unreachable, show a recorded run; local drand-compatible test beacon mode (clearly labelled) for logic.

### f) Likely judge questions

| Question | Answer |
|---|---|
| What if drand is down at exam time? | Fetch from several relays; fallback emergency key escrowed with multiple officials (threshold); paper can also be released a round later. |
| Setters can still leak. | Yes. We remove transit leaks (printers, couriers, centres), the most common path. |
| Why not just send the paper at T-30 by email? | Centres need it offline-ready; bandwidth and server load at one moment; email can be intercepted or delayed. Ciphertext is distributed days ahead. |
| Can someone brute force the hash? | Hash includes a secret salt inside the ciphertext. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| tlock library quirks | Spike before the event (if allowed) or first 4 hours; mock if needed. |
| Network for beacon | Hotspot; recorded video. |
| "Why Web3" doubts | The beacon + public commitment do work no single server can. |

---

## 4. Checklists

### Pre-event
- [ ] Register on the site/Devfolio by **15 Jan** (earliest listed date); confirm deadline, PPT template, track list.
- [ ] Confirm the pre-built code rule. If not stated, assume code must be written at the event: prepare only contracts/specs, prompts, and public libraries; let agents scaffold at hour 0 (15–20 minutes).
- [ ] Collect EC samples; test Tesseract Tamil on them at home (that is research, not code).
- [ ] Accounts: GitHub repo (A), SMS/call gateway trial, TTS key, testnet wallets and faucet, RPC provider key.
- [ ] Tailscale: three laptops; ACLs; `tailscale netcheck`; phone hotspot fallback with local git remote; two phones with data for the coding agents.
- [ ] Agent prompt files ready: per-agent CLAUDE.md with role, module, contract path, test command.

### Day of
- [ ] Chargers, extension board, phones charged, printed EC samples.
- [ ] Backup video by hour 18; offline modes tested.
- [ ] Integration at hours 6, 12, 18; A merges, B/C rebase.
- [ ] Sleep rota (one person sleeps 3 h at a time from hour 10).

---

## 5. Which PS to lead with

**Lead with Patta-Watch.** Top council score (7.4, originality 9), a real Chennai story, a phone-ringing demo moment, and no external dependency except OCR. Use Vinaa-Lock only if the organisers require a Web3 entry or the Cyber/AI tracks turn out crowded; it is a good Web3 answer but its demo depends on network timing.
