# Playbook: She Builds Tech (Kerala Startup Mission), written for the NEXT edition

Written 15 Dec 2026. Sources: `ps_verified.json`, `verification.md`, `council_decisions.md`, `blr_kerala_events.md`, `offline_india_events.md`, `winning_trends_judging.md`, `tailscale-mesh.md`. shebuildstech.startupmission.in could not be fetched; facts come from search summaries. **[unverified]** marks items to check.

> **Important:** She Builds Tech **3.0's 20-hour hackathon already ran on 16–17 Oct 2026** at KSUM Kochi (applications closed 10 Sep 2026). Jan–Mar 2027 is the pre-incubation phase for 3.0's winners, not an open hackathon. This playbook targets **the next edition (likely "4.0", guessed at about Sep 2027 applications and Oct 2027 hackathon, unconfirmed)**. Teams must be **all women**.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([shebuildstech.startupmission.in](https://shebuildstech.startupmission.in/)). Where this block and the sections below disagree, this block wins.

- Official site confirms 3.0 is closed: applications closed 10 Sep 2026, 11:59 PM; shortlist 9 Oct; 20-hour AI hackathon 16–17 Oct 2026; pre-incubation Jan–Mar 2027 for the top 20 teams.
- Eligibility: **women students in Kerala** (UG, diploma, polytechnic, any year; recent graduates not eligible); teams of 2–4; free. The picks remain for the next edition.

---

## 1. At a glance

| Item | Detail (3.0 pattern; assume similar for the next edition) |
|---|---|
| Organiser | Kerala Startup Mission (KSUM) |
| Format | 20-hour offline AI hackathon at KSUM Kochi; teams build a working AI prototype of the idea proposed in their application |
| Tracks | AI in Education; AI in Health & Wellness; AI in Social Impact; Open Innovation |
| Round 1 | **Written application** (problem and proposed solution). 3.0: applications closed **10 Sep 2026**, decisions by **9 Oct 2026**, hackathon **16–17 Oct 2026** |
| Next edition | **Guess: applications ~Aug–Sep 2027, hackathon ~Oct 2027 [unverified].** Watch the KSUM site and social channels from June 2027 |
| Selectivity | One self-reported post: 31 teams selected from 300+ applications (about 10%) |
| Team size | **2–4, all women**; UG, diploma or polytechnic students |
| Fee | Free |
| Prize | Top 20 teams: micro innovation funding + direct entry to a 2-month KSUM pre-incubation programme |
| Judging criteria | Not found. The prize is pre-incubation, so expect a startup lens: real user, paying customer or government channel, Kerala go-to-market |

**Go / no-go: NO-GO for 2026–27; plan for the next edition.**
- **Eligibility:** the base trio can enter only if all three are women. Otherwise, the women in the wider group form a team of 2–4 (the hardware builder is not needed: both ideas are phone-only).
- No clash is known yet for Oct 2027.
- The three AI coding agents and the Tailscale setup still work for a women-only team; rules on AI tools are unknown, so check them.

---

## 2. What wins here

**How judging works (inferred)**
- The written application is the main gate (about 1 in 10 selected).
- At the hackathon, judges look for a working AI prototype of what you promised, plus a believable path to a product in 2 months of pre-incubation.

**What the format rewards**
- **Application:** a specific Kerala user, a sourced number, what the AI does that nothing else does, a pilot partner (school, PHC, KITE, Samagra Shiksha, NHM), and a team that can build it.
- **20-hour build:** two polished features beat five broken ones.
- **Pitch (length unknown; prepare 3 and 5 minutes):** live demo, the pilot plan, the business model (B2G or CSR), and how the team keeps going after the hackathon.

**What to avoid at this event**
- AI tutors, quiz generators, generic regional-language health chatbots, mental-wellness chatbots.
- Ideas that need data you cannot get without approvals during 20 hours.
- Medical diagnosis claims; recording children without consent.

---

## 3. Problem statement 1: Vaayana-Meter (Malayalam reading fluency check)

Track: AI in Education. Council mean 6.0 (originality 8; user evidence 3, because the reading figures are not yet sourced).

### a) Pitch in two sentences
Primary teachers check reading fluency by hand, one child at a time, so they cannot see which children or which letters need help. Vaayana-Meter listens to a child read a Malayalam passage into a phone and instantly gives the teacher words-correct-per-minute, the words misread, and a class heat-map of problem letters.

### b) Round 1 plan: the application

| Section | What to write |
|---|---|
| Problem | Foundational reading in Kerala primary classes; **source an ASER or NIPUN Bharat Malayalam reading figure before applying**; teacher time per child |
| User | Class 1–4 teachers in Kerala government and aided schools; head teachers; KITE / Samagra Shiksha Kerala as the channel |
| Solution | Phone app: child reads a graded passage; speech recognition and alignment score each word; teacher dashboard |
| AI use | Malayalam ASR (AI4Bharat IndicConformer or Bhashini), forced alignment, error typing (substitution, omission, insertion, self-correction) |
| Why new | Word-by-word oral fluency scoring in Malayalam for a whole class is rare |
| Feasibility | Open models, passages from openly licensed Malayalam storybooks (e.g. StoryWeaver, CC BY **[check licence per book]**), adult test recordings |
| Pilot and business | Free for teachers; paid district or CSR pilots; KITE integration |
| Team | Names, roles, any prior builds |

Optional (if the form allows a link): a 2-minute video of the prototype scoring an adult reading with deliberate errors.

### c) Agent build plan

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Scoring spec + test passages | **A** | `contracts/passage.json` {id, grade, text, words[]}; `contracts/attempt.json` {passage_id, audio_path, duration_s}; `contracts/result.json` {wcpm, accuracy, words[{expected, heard, type, t_start, t_end}]} | Hand-scored adult recordings with known errors are the ground truth |
| M1 ASR + forced alignment | **B** | IndicConformer Malayalam (or Bhashini ASR) for transcript; CTC alignment of expected text to audio for word timings | Word error rate on 40 adult recordings; alignment checked by ear on 10 |
| M2 Scoring, error typing, teacher heat-map | **C** | WCPM = correct words / minutes; Levenshtein alignment of expected vs heard; heat-map by akshara/conjunct across a class | Unit tests on crafted errors; class of 30 synthetic results |
| M3 App + integration | **A** | Mobile-friendly web app (record, upload, result), teacher dashboard | End-to-end on recorded files, then live microphone |

**20-hour timeline**

| Hour | Agents | Humans |
|---|---|---|
| H0–H1 | Contracts, passages loaded | Record 20 adult readings with planned errors |
| H1–H6 | B: ASR + alignment; C: scoring on fixtures; A: app shell | Hand-score the recordings |
| **H6 checkpoint** | Recording → transcript → score works offline | Malayalam review of passages and UI |
| H6–H12 | Error typing, heat-map, live recording | Test on different voices and phones |
| **H12 checkpoint** | Full flow live on a phone | Pilot plan with KITE / school |
| H12–H16 | Polish, accuracy table | Slides and pitch |
| **H16 freeze** | Bug fixes only | Backup video |
| H16–H20 | README, deploy | Rehearse |

**Humans by hand:** adult recordings, hand scoring, Malayalam review, pilot and business plan, pitch. **Do not record children** without school and parental consent; for the hackathon use adults reading in a child-like style.

### d) Hardware and parts
- None: phones and laptops. A ₹500–1,000 clip-on microphone helps in a noisy hall.
- Get early: Bhashini API access (lead time), IndicConformer weights downloaded, passages prepared.

### e) The demo (3 minutes)

| Time | Action |
|---|---|
| 0:00–0:30 | "A teacher with 35 children has no time to hear each one read." |
| **0:30–1:30** | **A teammate reads a passage with three deliberate mistakes; the app highlights each misread word and shows WCPM** |
| 1:30–2:15 | Class heat-map: which letters the class struggles with |
| 2:15–3:00 | Accuracy table, pilot plan with KITE, pricing |

**Memorable moment:** the app catches every planted mistake as she reads.
**Fallbacks:** live microphone noisy: play a pre-recorded attempt; ASR API down: local IndicConformer; backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| Does ASR work on children's speech? | Accuracy drops on child speech; the pilot collects consented child recordings to fine-tune. We show adult numbers honestly. |
| Consent and privacy? | School and parent consent; audio deleted after scoring; only scores stored. |
| How do you reach schools? | KITE and Samagra Shiksha Kerala; one-school pilot first. |
| Business model? | Free for teachers; district, CSR or state-programme contracts. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| No sourced reading figure | Find ASER / NIPUN data before applying |
| Child-speech accuracy | Honest framing; fine-tune plan |
| Consent | Adults only during the hackathon |

---

## 3. Problem statement 2: Saathi-Clinic (migrant-worker triage bridge)

Tracks: AI in Health & Wellness or AI in Social Impact. Council mean 5.6 (originality 8). Sharpened from translation alone to treatment follow-through.

### a) Pitch in two sentences
Kerala's guest workers struggle to explain symptoms or follow instructions at public clinics: 64.8% of 353 migrant workers surveyed named language as their top healthcare barrier. Saathi-Clinic takes the worker's symptoms by voice in Bengali, Hindi or Odia, gives the doctor a Malayalam summary, reads instructions back in the worker's language, and calls later to check the medicine is being taken.

### b) Round 1 plan: the application

| Section | What to write |
|---|---|
| Problem | 64.8% of 353 migrants named language as the top barrier (J. Social Work Education and Practice, 2024); missed doses after discharge |
| User | Guest workers at PHCs and family health centres; doctors and nurses; NHM Kerala / Arogyakeralam as channel |
| Solution | Voice intake in the worker's language → Malayalam summary → instructions in the worker's language → scheduled voice check-ins |
| AI use | Bhashini speech pipelines (ASR, translation, TTS) or IndicTrans2; structured question flow, not free diagnosis |
| Safety | Intake and logistics only; the doctor decides everything; summaries show the original audio for checking |
| Pilot and business | One PHC near a migrant cluster (e.g. Perumbavoor **[verify]**); NHM or CSR funding |

### c) Agent build plan

| Module | Owner | Contract | Test strategy |
|---|---|---|---|
| M0 Intake schema + dialogue tests | **A** | `contracts/intake.json` {patient_lang, complaint, duration_days, fever, pain_site, current_meds, allergies, audio_refs[]}; fixed question flow per language | Scripted dialogues in Bengali, Hindi, Odia with expected structured output |
| M1 Speech translation pipeline | **B** | ASR + translation + TTS for bn/hi/or ↔ ml via Bhashini, fallback IndicTrans2 + open TTS | Round-trip tests on recorded sample answers; native-speaker scoring |
| M2 Doctor summary, discharge sheet, check-in scheduler | **C** | Malayalam + English summary card; discharge instructions rendered in the worker's language (text + audio); check-in calls or voice messages with keypress answers ("press 1 if you took today's tablets") and a missed-dose flag list | Fixture intakes; scheduler tested with simulated time |
| M3 App + integration | **A** | Nurse tablet web app, worker phone flow, PHC dashboard | End-to-end on recorded audio, then live |

**20-hour timeline:** H0–H1 contracts and scripts; H1–H6 modules on recorded audio; **H6 checkpoint** (one language end-to-end); H6–H12 two more languages, discharge sheet; **H12 checkpoint** (full flow live); H12–H16 check-ins and dashboard; **H16 freeze**, backup video; H16–H20 rehearse.

**Humans by hand:** native-speaker validation in Bengali, Hindi and Odia (recruit before the event), interviews with PHC staff, the pitch.

### d) Hardware and parts
- None: one tablet or laptop for the nurse, one phone for the worker. Optional headset microphone (₹500–1,000).
- Get early: Bhashini API access, a calling service trial for check-ins (Twilio trial to verified numbers; Indian providers need business KYC).

### e) The demo (3 minutes)

| Time | Action |
|---|---|
| 0:00–0:30 | "He has had fever for three days. The doctor speaks Malayalam, he speaks Bengali." |
| **0:30–1:30** | **A teammate describes a fever in Bengali; the doctor's screen shows a Malayalam summary; the worker hears the instructions back in Bengali** |
| 1:30–2:15 | Day 3 check-in call: worker presses 2 (missed dose); the PHC dashboard flags him |
| 2:15–3:00 | Safety limits, pilot plan, cost |

**Memorable moment:** two people who share no language complete a clinic visit through the phone.
**Fallbacks:** speech API slow: pre-recorded audio through the same pipeline; translation fails: typed intake with the same question flow; backup video.

### f) Likely judge questions

| Question | Answer |
|---|---|
| What if translation is wrong? | Structured questions limit errors; the doctor sees the original audio and the summary; no diagnosis by the app. |
| Medical liability? | Intake and logistics only; clinical decisions stay with the doctor. |
| Do workers have phones? | Most have basic or smart phones; check-ins work as voice calls with keypresses. |
| Why four languages in 20 hours? | We demo one fully and two more on the same pipeline. |

### g) Risks and mitigations

| Risk | Mitigation |
|---|---|
| Medical translation liability | No diagnosis; doctor-in-the-loop |
| Four-language speech is heavy | One language polished first |
| No native speakers in the team | Recruit validators before applying |

---

## 4. Checklists

**Pre-event (next edition)**
- [ ] Form an all-women team of 2–4 now; confirm every member is an eligible UG, diploma or polytechnic student.
- [ ] From June 2027, watch the KSUM site for dates; submit the application early.
- [ ] Source the missing evidence: ASER / NIPUN Malayalam reading figures (Vaayana-Meter).
- [ ] Line up a pilot letter or contact (a school head teacher; a PHC medical officer).
- [ ] Bhashini access; models downloaded; native-speaker reviewers recruited.
- [ ] Check rules on AI coding tools and starter code. If allowed, agents prepare repo template, CI, contracts, test fixtures; otherwise only generic tooling.
- [ ] **Tailscale:** three laptops on one tailnet (free Personal plan), MagicDNS `agent-a/b/c`, bare git mirror on `agent-a`. The mesh is a team tool, not part of the pitch.
- [ ] **Offline fallback:** coding agents need internet; two SIMs and 10+ GB data; local copies of models and fixtures; demo runs on one laptop.

**Day of**
- [ ] Checkpoints at H6 and H12, freeze at H16, backup video before H17.
- [ ] Show the pilot plan and business model as clearly as the demo.

---

## 5. Which to lead with

**Lead with Vaayana-Meter.** It has the higher council score (6.0 vs 5.6), a clear government route (KITE, Samagra Shiksha) that suits a pre-incubation panel, a lighter build (one language), and a demo that works with one phone. **Saathi-Clinic** is the backup for a Health or Social Impact entry; it needs three native-speaker validators and careful safety framing.
