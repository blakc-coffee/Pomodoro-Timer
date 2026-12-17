# Shared context for researchers (coordinator brief, 17 Dec 2026)

## The team
- 3 students from Tamil Nadu (strong ML and software). **Software only: no hardware of any kind.**
- They build with four AI coding agents (Claude Code, Codex CLI, Grok Build, Antigravity CLI or a second Claude Code) on a Tailscale mesh. See `research_notes/Two reusable hackathon PRDs/tailscale_four_agents.md`.
- They plan to recruit a **4th member, ideally a woman** (BeachHack needs exactly 4; Inceptrix needs 4-5 with at least one woman). A Malayalam speaker would help at BeachHack.

## The events the user has now chosen (BeachHack is the priority)
| Event | Where | Build | Apply by | Team | Notes |
|---|---|---|---|---|---|
| **BeachHack Season 8** (Christ College of Engineering, Irinjalakuda) | Beach homestay, Blangad, Chavakkad, Thrissur | 5 Feb 2 PM - 7 Feb 1 PM 2027, 36h | **25 Dec 2026, 11:59 PM IST** (Unstop) | Exactly 4 | Free; 25 teams; last season 210 applied, 21 got in. Idea only gets you shortlisted; **problem statements are released on the beach**. Six tracks (PDF in `sources/beachhack_s8_tracks.pdf`). Screening 2-6 Jan, results 6 Jan, confirmation 7-12 Jan. 7 min pitch+demo, 3 min Q&A. Official abstract template tinyurl.com/pitch-deck-bh08. Unstop: https://unstop.com/hackathons/beachhack-season-8-christ-college-of-engineering-irinjalakuda-1759192 ; site https://www.beachhack.in/ (main site said to launch 19 Dec) |
| **Inceptrix 3.0** (JAIN University FET) | Kanakapura Road, Bengaluru | 19-20 Feb 2027 | **24 Dec 2026, 5:00 PM IST** (Devpost; Unstop 11:59 PM) | 4-5 incl. at least one woman | Round 1 free: problem, solution, tech stack, feasibility, implementation, team roles, prototype material. Top 120 pay Rs 1,000. Theme "Intelligence Unbound", open innovation. https://inceptrix-hackathon.devpost.com/ , https://unstop.com/hackathons/inceptrix-30-faculty-of-engineering-and-technology-jain-deemed-to-be-university-1794479 , https://inceptrix.in/ |
| **DevQuest 2027** (CMR University) | Bengaluru | 22-23 Jan 2027, 30h | **10 Jan 2027, 11:59 PM** (MastryHub) | 2-5 | Rs 250 each if shortlisted. Tracks: AI & Open Innovation; Web3 & Blockchain; Hardware Innovation. https://mastryhub.com/event/devquest-cmru |
| **Hackcelerate '27** (SRM Ramapuram, DSC + Cloud Computing dept) | Chennai | 29-30 Jan 2027 | Register by 27 Jan (Devfolio), **no screening** | 2-4 | Tracks: Web3, Healthcare, Hardware & IoT, Environment & Sustainability, Fintech, Open Innovation. Earlier work allowed only if disclosed. https://hackcelerate27.devfolio.co/ |
| **Hacksprint 3.0** (Karpagam Academy, KAHE) | Coimbatore | 5-6 Feb 2027, 36h | **28 Dec 2026, 11:59 PM** idea PPT (Devfolio); shortlist 5 Jan 5 PM | 2-5 | **Clashes with BeachHack**: backup only. Tracks AgroTech, EduTech, MedTech, WildVision Tech, Open Innovation, Cyberwave Physical AI (simulation accepted). PPT includes team portfolio. https://hacksprint-3.devfolio.co/ , https://www.hacksprint.tech/ |

Build order the user is considering: DevQuest (22-23 Jan) -> Hackcelerate (29-30 Jan) -> BeachHack (5-7 Feb; Hacksprint only if BeachHack rejects) -> Inceptrix (19-20 Feb).

## Reuse rules (from earlier research)
- Ideas may be re-pitched at several events; **code must be new at each build event** (fresh repo at kickoff). Rewrite decks per event; disclose earlier submissions where asked.
- Avoid the same idea at two events in the same city (DevQuest and Inceptrix are both Bengaluru) or with overlapping dates.

## Candidate pool from earlier research (all software)
Paths: `research_notes/Software only picks and schedule/ps_software.json` (cards), `research_notes/Two reusable hackathon PRDs/council_selection.md` (12-idea council, crowding notes, reuse map), `research_notes/Two reusable hackathon PRDs/*_product.md` and `*_tech.md` (deep notes on Kavach-APK, Agent Black Box, Marunthu-Check), `reports/hackathon-playbooks/*.md` (per-event playbooks).
- **Agent Black Box** (records coding-agent prompts/reads/diffs, symbol leases, explains which agent and which missing context broke a test). 44/60. Crowded by Foremerge, librarian, git-ai, Entire; novelty = context-gap attribution.
- **Kavach-APK Responder** (scam-APK static triage + lockdown + 1930 fund-freeze complaint pack, Tamil). 43/60. Needs a new name ("Kavach" taken; "Thadam" free). Close copies on GitHub.
- **OTP-Access** (agent audits banking OTP/CAPTCHA flows as a blind TalkBack user). 44/60.
- **Marunthu-Check** (NSQ drug batch check at pharmacy). 39/60, ~15 clones.
- **Joli-Kenni** (Malayalam overseas job-trap checker, BeachHack Trust Layer). 43/60.
- **Azhimukham Go/No-Go** (harbour-bar crossing advisory for Kerala fishers, software). 40/60.
- Others: Vish-Path (antivenom stock routing), Aanai-Sanket (elephant alerts from reports), Mismatch Pre-flight (EPF/ITR mismatch reconciler), Listing Integrity API, Monitor-Truth, Deposit-Proof, Vayu-Permit, Kere-Sentinel v2, Tod-Kram, Vinaa-Lock, Compensation Auditor.

## Council method
Score each idea per event with six judges, 1-10 each (total /60), one-line reason each:
1. Event judge / track fit (does it match the event's stated tracks, PS and shortlisting criteria?)
2. Sponsor and jury appeal
3. Feasibility: 4 people + 4 AI agents, software only, inside the event's build time
4. Originality / crowding (check GitHub, Devpost, Devfolio for clones made in 2026)
5. User evidence (fresh 2025-2026 sources; named person; numbers)
6. AI-workflow fit (clean module split for parallel agents; demo works offline)
Also give a reuse score: how many of the five events the idea fits.
