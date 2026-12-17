# Handoff: hackathon research (state on 17 Dec 2026)

This file carries the context of a long cloud session into a new local session. Everything listed here is on branch `claude/ecstatic-goldberg-089c1e`:

```bash
git fetch origin claude/ecstatic-goldberg-089c1e && git checkout claude/ecstatic-goldberg-089c1e
```

## Who and what

- A team of 3 students from Tamil Nadu (strong ML and software). **Software only, no hardware.** They are recruiting a 4th member, ideally a woman (BeachHack needs exactly 4; Inceptrix needs 4–5 with at least one woman).
- They build with four AI coding agents (Claude Code, Codex CLI, Grok Build, Antigravity CLI or a second Claude Code) on a Tailscale mesh.
- Every event bans code written before the event. Prepare prose, decks, data and screenshots only; start each event from an empty repo. Ideas may be re-pitched, code may not be reused.

## Current plan (the user's own choice of events)

| Event | Build | Apply by (IST) | Pick (council /60) | Backup |
|---|---|---|---|---|
| **BeachHack S8** (priority), Chavakkad, Kerala | 5 Feb 14:00 – 7 Feb 13:00 | **Fri 25 Dec, 23:59** (Unstop, official 10-slide template) | Agent Black Box, The Toolchain (45; 48 with own clash log) | Joli-Kenni, The Trust Layer (47) |
| Inceptrix 3.0, JAIN, Bengaluru | 19–20 Feb | **Thu 24 Dec, 17:00** (Devpost; Unstop 23:59) | Kere-Sentinel v2 (45) | Khata-Kavalu (45) |
| DevQuest 2027, CMR, Bengaluru | 22–23 Jan | Sun 10 Jan, 23:59 (MastryHub, 6-slide deck) | Challan-Check (45) | OTP-Access (44) |
| Hackcelerate '27, SRM Ramapuram, Chennai | 29–30 Jan | Register by 27 Jan (no screening); do it now | Nidhi-Kaval (45) | Vish-Path (42) |
| Hacksprint 3.0, Coimbatore (backup; clashes with BeachHack) | 5–6 Feb | Mon 28 Dec, 23:59 (Devfolio PPT) | Aanai-Sanket (46) | Vish-Path (43) |

Key rules and decisions:
- No problem statements are published at any of the five events. BeachHack and Hackcelerate reveal them on site.
- BeachHack decision rule (by 22 Dec): log the team's own four-agent merges 18–22 Dec. Send Agent Black Box only if ≥30 merges and ≥3 "clean but red" merges caused by a stale read, and neither `orchestra-dev/librarian` nor `rohitsalla/context-attribution` already does this. Otherwise send Joli-Kenni.
- Inceptrix pick depends on a Copernicus Browser check: did Sentinel-2 show a signal at Doddagubbi lake before the 5 Oct 2026 fish kill? Yes: Kere-Sentinel v2. No: Khata-Kavalu.
- Hacksprint may shortlist on 4 Jan, before BeachHack's 6 Jan result; hold the ₹500/person payment until BeachHack answers, and withdraw the same day if BeachHack accepts.
- Kavach-APK / Thadam is not a pick anywhere (most-cloned idea); reserve only for a Hackcelerate scam-app statement.
- The user said **no PRDs** for now.

## Where things are

- **Latest report:** `reports/BeachHack and four event picks.md` (picks, council tables, reuse map, dated action list 18 Dec – 20 Feb, unverified facts).
- Its notes: `research_notes/BeachHack and four event picks/` (BeachHack rules and past seasons, BeachHack council by track, Inceptrix, DevQuest, Hackcelerate + Hacksprint; the BeachHack track PDF is in `sources/`).
- Deep notes on the two reusable ideas and the agent setup: `research_notes/Two reusable hackathon PRDs/` (council selection, Agent Black Box and Kavach-APK product and tech spikes, Marunthu-Check, `tailscale_four_agents.md`).
- Earlier reports: `reports/Software only picks and schedule.md`, `reports/Hackathon picks reverified and schedule.md`, `reports/Pragyan and Quasar picks reverified.md`, `reports/Problem statements per hackathon.md`.
- Per-event playbooks: `reports/hackathon-playbooks/*.md` (written 15 Dec; the BeachHack one needs the corrections listed in the latest report: no second entry, no travel support, start 14:00, software-only).
- Website: `reports/top-hackathons.html`, published as the claude.ai artifact "Top hackathons to enter" (https://claude.ai/artifact/6UnyMxppZsb9TL3FuKiTe1). Its plan section still shows the older software-only plan, not the five events above.
- Skill: `.claude/skills/hackathon-scout/` (use it for event and topic work). The "council" means six judges scoring 1–10 each (track fit, jury/sponsor appeal, feasibility, originality/crowding, user evidence, AI-workflow fit), total /60.

## Why a local session helps

The cloud sandbox could not open Reddit, X, cybercrime.gov.in, cdsco.gov.in, Devpost (403 on 17 Dec), Instagram or LinkedIn. With the user's logged-in browser, a local session can:
1. Re-check Inceptrix's Devpost close time and form fields.
2. Read beachhack.in after it launches on 19 Dec (FAQ, AI policy, whether teams may pick any statement on site).
3. Open the snippet-only sources listed in the report (for example the ₹22.3 crore Chennai case behind Nidhi-Kaval) before numbers go on slides.
4. Search Reddit and X for real user complaints behind each pick.

## Open request: an orchestration dashboard

The user wants an interface (ideally a desktop app) showing overall progress, what each of the four agents is doing right now, and usage limits. If a free tool already does this, they would rather use it than build one. Free tools found on 17 Dec (not yet tested):
- AgentPulse (github.com/jstuart0/agentpulse, MIT): self-hosted live dashboard for Claude Code, Codex CLI and Copilot CLI across machines, with a relay per machine.
- Token Monitor (github.com/Javis603/token-monitor): local-first desktop app with multi-device sync; usage, limits and sessions for many tools including Claude Code, Codex and Antigravity.
- ClaudeBar (macOS menu bar), Claude-Code-Usage-Monitor (Windows taskbar), Claude-Code-Agent-Monitor, agent-network, vibe-kanban (task board).
Caution: Agent Black Box is the team's BeachHack application idea. Any dashboard code written now is personal tooling and must never be copied into an event repo.

## Standing instructions from the user

- Software only. Plain, short answers. No PRDs unless asked.
- Commit and push after changes; end commit messages with the session's attribution lines.
