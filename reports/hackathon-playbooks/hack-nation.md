# Hack-Nation Global AI Hackathon 8 playbook (MIT Sloan AI Club, online + hubs)

Written 15 Dec 2026. Sources: `ps_verified.json`, `council_decisions.md`, `verification.md`, `online_events.md`, plus WebSearch (Dec 2026). hack-nation.ai could not be fetched; facts marked **(unverified)** must be checked on the official site once the 2027 challenges drop.

---

## Browser check, 15 Dec 2026

Checked on the official pages ([hack-nation.ai](https://hack-nation.ai/)). Where this block and the sections below disagree, this block wins.

- Official: **hack-nation.ai, Global AI Hackathon 8, 27–28 Feb 2027.** Applications are reviewed in batches. **The next batch closes Sat 19 Dec 2026, 1:29 PM IST** (11:59 PM PT, 18 Dec); decisions on 20 Dec.
- Kickoff Sat 27 Feb, 17:00 UTC (10:30 PM IST); submit Sun 28 Feb, 14:00 UTC (7:30 PM IST). **No India hub** among the 18 cities, so we join online. Finals online on 6 Mar.
- "One project, one challenge, **one team of up to four**." Challenges are revealed at kickoff; partners are named 10 Jan. Prizes $30K+ (first, second and third per track plus an overall winner), judged on **creativity, technical depth and communication**; $200K+ in credits.

---

## 1. At a glance

| Item | Detail |
|---|---|
| Format | Free, hybrid: online or at global hubs (Munich, Armenia and others in past editions; **no Indian hub confirmed**) |
| Build window | **24 hours, 27–28 Feb 2027** (one aggregator says 48h; trust the official 24h). Start time not found: if it starts on US Eastern morning, the team builds through the Indian night |
| Application | Batch reviews. **Next batch closes 19 Dec 2026, 1:29 PM IST**; apply now. |
| Rule that shapes everything | **Every team must build for one official sponsor challenge.** The 2027 challenges are not yet announced, so both picks below are templates |
| Submission | Not verified for 2027. A 2025 team's repo lists **a demo video, a tech video, a short description and a one-page report**; plan for all four plus a public repo |
| Finals | Top 3 per challenge pitch at a **virtual final, Sat 6 Mar 2027**. A **Venture Track** follows for the top ~15 teams (judged on technical execution and venture potential) |
| Prize | "$30K+ in cash and API credits across ~6–8 challenges", plus $200K+ in tools and credits for participants. Split TBA |
| Team size | **Up to 4** (hack-nation.ai). |
| Payout to India | US/MIT-linked organiser: expect a **W-8BEN** and PayPal/Payoneer/wire (unverified). Part of the prize may be API credits, not cash |

### Go / no-go
- **GO: apply now.** Entry is the bottleneck, not the build. The application should show agent and devtools work (GitHub links, past hackathon results).
- **Window:** it does not overlap DeveloperWeek (ends 11 Feb) or HackTitan (2–4 Feb), but sits in the same online cluster, so the council banned Agent ATC here.
- **Reuse rule:** OTP-Access also appears at HackIndia Overdrive (11–12 Feb, an Android version). Hack-Nation's version **must be new, web-first code**, written inside the 24 hours. Reusing ideas is fine; reusing code is not.
- **Bait-Listing:** only if Bright Data or a web-data/agents challenge returns.

---

## 2. What wins here

- **Ranking is per challenge.** You compete only with teams on your challenge, so picking the right challenge in hour 0 is the biggest decision. Choose the challenge where the sponsor's API does the core job in your idea.
- **What judges reward (inferred):** a working demo, deep use of the sponsor's model or API, and business potential (the Venture Track). Action-taking agents and computer-use agents won the 2025–26 AI grand prizes; chatbots did not.
- **Submission:** a 2–3 minute demo video that shows the agent acting, a separate short tech video (architecture and code walk-through), a one-page report, and a repo. Record before the deadline; don't edit after.
- **Global panel:** frame India-sourced problems globally (blind users worldwide; rental scams in every big city).
- **Avoid:** building something with no clear tie to a challenge (ineligible); "multimodal assistant for the blind" framing (baseline idea); scraping that breaks site terms on camera; a 12-feature scope in 24 hours. Core loop working by **hour 12**.

---

## 3. Problem statement 1: OTP-Access (computer-use accessibility auditor)

**Fits:** an OpenAI computer-use / agents challenge, a Mozilla open-web or accessibility challenge, or a social-good challenge (re-map in hour 0).

### a) Pitch
Login, OTP and CAPTCHA steps lock screen-reader users out of apps worldwide, and audits rarely test the whole journey. OTP-Access is a computer-use agent that walks those flows the way a blind user does, using only the accessibility tree, and files the barriers it hits with evidence.

### b) Submission plan

**Demo video shot list (2:30)**
| Time | Shot |
|---|---|
| 0:00–0:15 | A screen reader reading a login page: "edit text… edit text… button". Caption: CAPTCHA a barrier in 14 studies, OTP in 13 (JMIR 2026 review) |
| 0:15–0:45 | The agent starts on our planted inaccessible site, seeing only the accessibility tree (screen visibly greyed out) |
| 0:45–1:30 | **The moment:** the agent narrates in a calm synthetic voice: "I am blind. The OTP field has no label, and the timer expires in 30 seconds." It fails where a screen-reader user fails |
| 1:30–2:00 | Same agent on one real public site: report with WCAG criterion, element, screenshot and fix |
| 2:00–2:30 | Report export; "what's next": CI check for every release |

**Tech video (2:00):** architecture (Playwright → accessibility snapshot → sponsor model plans the next action → WCAG classifier → report), how the agent is denied pixels, eval numbers on planted barriers.

**One-page report:** problem and evidence, method, eval (planted barriers found / total), limits, next steps.

### c) Agent build plan (24 hours)

| Module | Owner | Contract |
|---|---|---|
| M1 Challenge mapping + eval harness | Agent A | `barriers.yaml` lists each planted barrier `{id, page, wcag, expected_detect}`; `eval.py` reports recall and false positives |
| M2 Inaccessible demo site | Agent B | Static site with login → OTP → CAPTCHA → success; planted barriers: unlabeled OTP input, 30s timer with no extension, image-only CAPTCHA with no audio alternative, focus trap, a "Verify" div that isn't a button |
| M3 Computer-use agent | Agent C | Loop: `observe() -> aria snapshot text` → model picks `{action: click/type/tab/press, target_ref, reason}` → `act()`. No screenshots to the model (blind mode) |
| M4 WCAG classifier | Agent C | axe-core results plus agent-observed blockers mapped to WCAG success criteria (1.1.1, 1.3.1, 2.1.2, 2.2.1, 3.3.2, 4.1.2) |
| M5 Narrator + report | Agent A | TTS narration of each step (sponsor voice API if one exists); HTML/PDF report with element, criterion, evidence, fix |

**Order:** hour 0 read challenges and re-map; A writes contracts and `barriers.yaml`; B builds M2 (by hour 4) while C builds M3 against a tiny two-field fixture page; A builds M1/M5; hour 8 the agent runs the full planted site.

**Test strategy:** the planted site *is* the test fixture; each barrier has an expected finding; a "fixed" version of the site must produce zero blockers (false-positive check). Mock model responses let M3's loop be tested without API calls.

**Checkpoints:** hour 4 site plus agent clicking through a fixture; hour 8 full planted flow; **hour 12 core loop done (eval ≥ 4/5 barriers)**; hour 16 public site run and report; hour 18 record both videos; hour 20 freeze; submit by hour 22.

**Humans by hand:** validate the barriers with NVDA (Windows) or VoiceOver so the claim "fails where a screen-reader user fails" is true; pick the public site (one that allows automated testing); write the one-page report; record videos; re-map to the challenge text.

### d) Credits and cost
Sponsor model API (credits usually given to participants; otherwise about $10–20). Playwright, axe-core: free. **Total about $0–20.**

### e) Demo (if picked for the 6 Mar virtual final, 3 minutes)
| Time | Beat |
|---|---|
| 0:00–0:30 | The screen-reader audio clip |
| 0:30–1:45 | Live agent on the planted site, narrating, failing at the OTP field |
| 1:45–2:30 | Report on a real site |
| 2:30–3:00 | Market: accessibility laws (EU Accessibility Act, ADA suits, Indian court notices) make this a compliance product |

- **Memorable moment:** the agent saying "I am blind; the timer expires in 30 seconds" and failing.
- **Fallback:** the recorded demo video; cached run logs replay into the report viewer.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Isn't axe-core enough? | axe checks single pages. It can't tell you a blind user can't finish OTP before the timer runs out; our agent tries the whole journey. |
| Is the agent really "blind"? | It receives only the accessibility tree, never pixels. We validated every barrier with a real screen reader. |
| Won't sites block bots? | We target sites' own staging environments in CI; the demo uses our site and one public site that permits testing. |
| Business model? | Per-release audits for fintech and e-commerce login flows; compliance reports. |

### g) Risks
| Risk | Mitigation |
|---|---|
| No matching challenge | Re-frame for any agents/computer-use challenge; else lead with Bait-Listing |
| Code reuse from HackIndia | New repo, web-first, written in the window |
| Not accepted | Strong application by mid-Jan |

---

## 3. Problem statement 2: Bait-Listing Detector

**Fits:** a Bright Data or web-data/agents challenge (Bright Data was a past sponsor). Use only if one is offered.

### a) Pitch
Fake or already-let rental listings and fake job posts collect "token" payments and registration fees from people in big cities. Bait-Listing Detector scrapes listings, clusters reused photos and text across different addresses, and flags bait listings before anyone pays.

### b) Submission plan

**Demo video shot list (2:30)**
| Time | Shot |
|---|---|
| 0:00–0:15 | A "2BHK Koramangala ₹25K" listing that looks perfect |
| 0:15–0:45 | The Bright Data scraper pulling listings from two sites live |
| 0:45–1:30 | **The moment:** the same photos appear in 7 other listings at 3 different addresses; risk score turns red |
| 1:30–2:00 | Browser extension badge on the listing page: "Photos reused at 3 addresses. Don't pay a token." |
| 2:00–2:30 | Same engine on job posts; next steps |

**Tech video:** Bright Data collection, pHash + CLIP clustering, LLM consistency check, scoring, eval on a hand-labelled set. **One-page report** as for PS1.

### c) Agent build plan (24 hours)

| Module | Owner | Contract |
|---|---|---|
| M1 Risk-score spec + labelled set | Agent A | `Listing {id, site, url, title, price, address, geo?, photos[], text, posted_at}`; `score(listing) -> {risk 0–1, reasons[]}`; 100 hand-labelled listings |
| M2 Scraper | Agent B | Bright Data API on two listing sites → `Listing` JSONL; cached copy committed for offline runs |
| M3 Photo clustering | Agent C | pHash for exact/near copies, CLIP embeddings for crops and edits → clusters with distinct addresses |
| M4 Consistency check | Agent C | LLM compares the same photo cluster's prices, addresses and descriptions; flags contradictions |
| M5 Extension badge | Agent A | Chrome extension calls `/score?url=` and overlays the badge |

**Order:** A defines `Listing` and starts labelling at hour 0; B gets 500+ listings by hour 4 and caches them; C clusters the cache; A builds API + extension; hour 12 end-to-end on cache.

**Tests:** cached JSONL fixtures so nothing depends on live scraping; precision/recall on the labelled set; planted duplicates (same photo, edited crop) must cluster.

**Checkpoints:** hour 4 data cached; hour 8 clusters; **hour 12 scores plus badge on cache**; hour 16 live scrape demo; hour 18 videos; submit by hour 22.

**Humans by hand:** label listings, collect the original r/bangalorerentals thread links (the evidence is second-hand until then), read both sites' terms, record videos.

### d) Credits and cost
Bright Data credits from the sponsor (otherwise a small paid plan, about $10–30). CLIP runs locally. **Total about $0–30.**

### e) Demo (virtual final, 3 minutes)
0:00 the perfect listing (30 s); 0:30 live scrape and cluster (75 s); 1:45 extension badge (30 s); 2:15 eval numbers and market (45 s).
- **Memorable moment:** one photo, seven listings, three addresses.
- **Fallback:** run on the cached dataset; video.

### f) Likely judge questions
| Question | Answer |
|---|---|
| Isn't scraping against terms? | We collect through Bright Data's compliant infrastructure, only public listing data, and keep a cache for research; production would partner with platforms. |
| Legit agents reuse photos too. | Reuse alone is a weak signal; reuse at different addresses or prices is the strong one, and the score explains its reasons. |
| Evidence of harm? | Reddit and news reports of bait listings (sources linked); we will add platform data in a pilot. |

### g) Risks
| Risk | Mitigation |
|---|---|
| No Bright Data/data challenge | Don't force it; council allows swapping in the Vellam flood-triage template if an ElevenLabs/World Bank challenge appears |
| Terms of service | Public data only, cache, no login-walled scraping |
| Thin evidence | Collect the original threads before the event |

---

## 4. Checklists

**Pre-event**
- [ ] Apply early with a strong portfolio (agent/devtools repos, past results).
- [ ] Accounts: OpenAI, Bright Data, ElevenLabs, Databricks, Hugging Face (likely sponsors), GitHub org.
- [ ] W-8BEN and PayPal/Payoneer ready.
- [ ] Prepare **no code**. Allowed prep: idea notes, evidence links, a screen-reader test plan, a labelling guide, the video storyboards.
- [ ] Tailscale for the team only (not in the pitch): three machines, MagicDNS, `tailscale ssh`; Agent A pulls B/C branches and runs tests. **Fallback:** GitHub sync plus phone hotspots; Tailscale relays over 443 if needed.
- [ ] Plan sleep: 24h from an unknown start time, probably overnight IST.

**Day of**
- [ ] Hour 0: read all challenges together; pick one in 30 minutes; re-map the PS to the challenge wording.
- [ ] Keys in `.env`, never in the repo.
- [ ] Hour 12 core loop; hour 18 record both videos; hour 20 freeze.
- [ ] Submit with at least 2 hours to spare; check video links open in a private window.

---

## 5. Which to lead with

**Lead with OTP-Access.** It has the top council mean here (6.6) with the tightest agreement, fits the computer-use/agent pattern that wins AI hackathons, and maps onto OpenAI, Mozilla or any social-good challenge, so it survives an unknown challenge list. Switch to Bait-Listing only if a Bright Data or web-data challenge appears and no agent/accessibility challenge does.
