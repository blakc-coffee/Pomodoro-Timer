# HackZ'26 (CEG) vs Inceptrix (JAIN): pick HackZ'26, and submit by tomorrow

## Short answer
**Go for HackZ'26 at CEG, Anna University, Chennai.** It is the only one of the two you can actually enter right now. **Its Round 1 (online screening) closes on 15 Dec 2026, which is tomorrow.** If you want in, your idea submission has to go in today or tomorrow.

Inceptrix isn't really an option right now. Its last edition, **Inceptrix 2.0, already took place on 27–28 Feb 2026**, and I couldn't find any announcement of an Inceptrix 3.0 or a 2027 edition.

## Side by side

| | **HackZ'26 – CEG, Anna Univ (Chennai)** | **Inceptrix – JAIN Univ (Bengaluru)** |
|---|---|---|
| Status | **Open.** Round 1 deadline is **15 Dec 2026** | Last edition (2.0) ended 28 Feb 2026. Next edition **not announced** |
| Format | Round 1: online screening. **Top 20 teams** go to an on-site finale on **29–30 Jan 2027** at the Guindy campus. **New problem statements are released at the finale** | 2.0 was a 24-hour in-person sprint at JAIN Global Campus, Kanakapura Road |
| Prizes | ₹1.9L total (₹75k / ₹50k / ₹25k) | 2.0 paid ₹1L / ₹50k / ₹25k (₹1.75L total) |
| Sponsors / slant | Temenos (banking software) is title sponsor, IBM supports, run with ISEA (Information Security Education & Awareness). That points to **fintech + security + AI** | The 2025 edition had one broad theme, "Shaping tomorrow's world through intelligent innovation". I couldn't confirm the 2.0 tracks |
| Competition | Finale is capped at 20 teams | 2.0 reported 600+ teams from 28 states |
| Fee | The listing contradicts itself: it says "₹250 for Round 2" in one place and "FREE" in another. **Check the Unstop page before you pay** | n/a |

**Inceptrix timing:** the first edition was in May 2025 and 2.0 in Feb 2026. A 3.0 could plausibly show up around Feb–Apr 2027, but that is a guess, not a confirmed date. Watch inceptrix.in and JAIN's SET events page. You could do both: HackZ in January, then Inceptrix if it's announced.

## Why HackZ'26 suits your team
- **ML strength:** the sponsors (Temenos for banking, ISEA for security) point toward fraud, risk and threat detection. These are ML-heavy problems where a team with real modelling skills (good evaluation, explainability, handling imbalanced data) stands out from teams that just wrap an LLM.
- **Hardware guy:** most fintech and security entries are software only. A physical, working demo at the on-site finale helps you stand out among the 20 finalists.
- **Caveat:** the finale releases **fresh problem statements**. Round 1 is mainly a screen of your idea and your team's ability. Pick an idea that shows off a reusable stack (an edge sensor, an ML pipeline and a dashboard) that you can quickly adapt to whatever problem they hand you in January.
- I couldn't find the official Round 1 track list in search results. **Open the HackZ'26 Unstop page first** and fit one of the ideas below to whichever track is the closest match.

## What to build

### Pick #1 (recommended): "SkimShield", ATM/POS tamper and skimmer detection at the edge
- **Problem:** card skimmers, fake keypad overlays and hidden pinhole cameras on ATMs and POS terminals are still a real fraud route. Banks mostly find them through manual inspection or after customers complain.
- **Hardware (your hardware guy):** an ESP32 or Raspberry Pi module that sits on or near the card slot and keypad, with:
  - a magnetometer and capacitive/proximity sensors to detect foreign objects and magnetic read heads
  - a small camera to catch new pinhole-camera bodies or overlays by comparing against a known-good baseline
  - optionally, an IMU to detect forced tampering
- **ML (your strength):**
  - an on-device anomaly-detection model (an autoencoder or isolation forest on the sensor streams; a tiny CNN/Siamese comparison for the camera)
  - a server-side model that **links tamper alerts with transaction anomalies**, such as unusual card-reads-then-fraud patterns at that terminal
- **Software:** an alert dashboard for the bank's ops team, with explanations of why each alert fired.
- **Why it works for this event:** it fits banking (Temenos), security (ISEA) and AI. The live demo is concrete and convincing: put a 3D-printed fake overlay on a mock card slot and the alert fires on stage.

### Backup #2: "Voice-shield for bank calls", detecting scam and deepfake calls
- A real-time classifier that flags likely voice-clone or deepfake audio, plus scam-script cues ("share your OTP", "KYC expiry"), on calls to bank customers or call-centre agents.
- **Hardware angle:** a small edge box or USB dongle for branch and helpdesk phones that runs the model locally for privacy.
- Pure ML depth (audio anti-spoofing plus NLP) with a strong India-specific story (UPI/OTP scams).

### Backup #3: explainable transaction-fraud scoring for core banking
- A real-time fraud and anomaly model (graph features for mule-account rings, plus gradient boosting) behind an API a core banking system could call, with SHAP-style explanations for each decision.
- **Hardware angle:** weaker here. The hardware member could build a POS/soft-POS simulator that generates live transactions for the demo.
- This is the safest fit if the tracks turn out to be pure fintech. It is also the most common idea, so the explainability and mule-ring graph parts are what set it apart.

## Today's to-do (deadline 15 Dec)
1. Open the HackZ'26 page on Unstop. Confirm the tracks, team size and the fee question, then register the team.
2. Choose SkimShield, or whichever backup best matches the actual tracks.
3. Write the Round 1 submission:
   - the problem and fraud context, with one or two sourced stats
   - an architecture diagram (sensor → edge ML → backend → dashboard)
   - which models you'll use and why
   - what the demo will show
   - team roles, making clear that you have both ML and hardware skills
4. If you can, add a 30-second clip or photo of a sensor prototype. Even rough proof of a prototype stands out in an idea screening.

## Sources
- [HackZ'26 listing (IndCareer)](https://www.indcareer.com/events/hackz26)
- [Inceptrix 2026 event page, JAIN SET](https://set.jainuniversity.ac.in/events/inceptrix-hackathon-2026)
- [Inceptrix 2.0 news, JAIN SET](https://set.jainuniversity.ac.in/news/inceptrix-hackathon-2-news)
- [Inceptrix 2.0 scheduled for 27–28 Feb (education21)](https://education21.in/inceptrix-2-0-at-jain-deemed-to-be-university-scheduled-for-27-28-february/)
- [Inceptrix 2.0 (Sugermint)](https://sugermint.com/inceptrix-2-0-jain-university-innovation-summit/)
- [Inceptrix 2025 on Unstop](https://unstop.com/hackathons/inceptrix-2025-pan-india-hackathon-school-of-computer-science-and-engineering-scse-jain-university-1463456/amp)
- [Inceptrix 2025 news, JAIN SET](https://set.jainuniversity.ac.in/news/inceptrix-hackathon-2025)
