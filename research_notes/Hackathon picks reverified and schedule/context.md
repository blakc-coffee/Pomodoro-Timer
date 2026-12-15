# Shared context for researchers (coordinator, 15 Dec 2026; the plan starts 16 Dec 2026)

## Team and workflow
- 3 students in South India (Tamil Nadu base; can travel to Kerala, Bengaluru, Mumbai). Strong ML/software; one hardware builder (ESP32, Raspberry Pi, sensors).
- They build with **three AI coding agents** (Claude Code / Codex / Cursor class, one per laptop) linked on a **Tailscale mesh**. Agents write most of the code; humans steer, wire hardware, pitch.
- Team is 3. Some events need 4+, exactly 4, or a woman member: say so and what it would take.

## What to verify for EACH event (official pages only count as confirmed)
1. Every round: what is submitted (deck, abstract, video, code, demo), the exact deadline with time and timezone, and the build dates.
2. **AI policy per round:** are AI coding tools allowed during the build? Is AI-generated deck/abstract/video content banned (Quasar bans AI-written PPT content, for example)? Must code be written during the event (no pre-built code)? Is internet available at the venue (agents need it)? Any rule on disclosure of AI use?
3. Team size, gender/college rules, fee, prize, venue, judging criteria and weights.
4. The published tracks / problem statements: re-read them and say whether each of our two picks still fits.

## What to verify for EACH pick
- Does it answer the event's actual PS/track text? Is the evidence real (open the cited news or data; fix anything wrong)? Is it crowded (GitHub, Devpost galleries of past editions)?
- Propose 1–2 sharper alternatives only where a pick is weak.
- Score every candidate 1–10 on the council (one line of reasoning each):
  1. Event judge (fit to PS and judging criteria); 2. Sponsor/partner appeal; 3. Feasibility for this team in the time (parts, lead time, cost); 4. Originality; 5. User evidence (cited real pain; try site:reddit.com and site:x.com searches, say if unreachable); 6. **AI-workflow fit**: can three AI agents on a Tailscale mesh build it in parallel (clean modules, mocks before hardware), and do the event's AI rules allow that workflow.
- Give a total out of 60.

## Existing material (read the relevant parts)
- /home/user/Pomodoro-Timer/research_notes/Problem statements per hackathon/ps_verified.json (current picks)
- /home/user/Pomodoro-Timer/research_notes/Problem statements per hackathon/browser_verification.md (15 Dec official-page checks, with URLs)
- /home/user/Pomodoro-Timer/reports/hackathon-playbooks/<event>.md
- Tools that worked: Unstop API https://unstop.com/api/public/competition/{id} and https://unstop.com/api/v2/public/competition/{id}?round_lang=1 ; Devfolio API https://api.devfolio.co/api/hackathons/{slug} ; Devpost pages via curl (/, /details/dates, /rules); Playwright with preinstalled Chromium for JS sites (NODE_PATH=$(npm root -g) node script.js).

Cite every fact with a URL. List what you could not open.
