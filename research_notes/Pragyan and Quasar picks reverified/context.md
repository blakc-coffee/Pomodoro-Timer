# Shared context for researchers (written by the coordinator, 15 Dec 2026)

## Team
- 3 students in South India: strong ML/software; one hardware builder (ESP32, Raspberry Pi, sensors, soldering).
- They build with three AI coding agents (one per laptop) connected over a Tailscale mesh (free plan; `tailscale serve` inside the tailnet, `tailscale funnel` for a public judge URL; DERP fallback on venue Wi-Fi).
- Budget: student; hardware under about ₹25k total per event is reasonable.

## Events
- **Ingenium Pragyan'27, NIT Trichy** (Unstop 1847928). Pick ONE of three fixed PS: Defence PS-01 (Constelli) blind Eb/N0/SNR estimator; Space Tech PS-03 (VyomIC) LEO maritime search-and-rescue beacon; Industrial PS-02 (INTECH Additive) early failure detection in laser powder-bed fusion. PPT due 31 Dec 2026 11:59 PM; online demo of a >=50% prototype 18–24 Jan 2027; final at NIT Trichy 20 Feb 2027. Team 2–5. Full PS texts: sources/1847928_*.txt.
- **Quasar 5.0, VPPCOE & VA, Sion, Mumbai** (Unstop 1772406; PS PDF https://quasar-vppcoe.vercel.app/api/problems/pdf, text in sources/quasar_ps.txt). 36-hour hackathon around 22–24 Jan 2027. Registration 21 Dec, PPT 25 Dec. Slots on 15 Dec: PS01 100/100 (full), PS02 27/100, PS03 100/100 (full), PS04 21/100. Only PS02 (CompostIQ housing-society waste) and PS04 (vibration-powered supply for low-energy truck electronics) are open.

## Current picks to re-verify
- Pragyan: **Margin-Lens** (PS-01: blind Eb/N0 estimator with calibrated error bars, ADALM-Pluto loopback) and **Thedal** (PS-03: GNSS-free Doppler fix beacon + INCOIS drift box; evidence cited: Cyclone Murasu missing fishermen, ISRO distress alert transmitter (DAT), AIS-140). No pick yet for PS-02 LPBF.
- Quasar: **Kampan-Power** (PS04: self-tuning vibration harvester tuned across 12–35 Hz, fixed vs tuned side by side, ride-through timer) and **CompostIQ with Thud-Check intake** (PS02: all PS02 essentials, plus an acoustic thud check that rejects closed bags hiding glass).

## Council scoring (every candidate, 1–10 each, give one line of reasoning per score)
1. **Event judge:** how closely it answers the PS text, its deliverables and the event's judging criteria.
2. **Sponsor/partner:** would the partner company (Constelli, VyomIC, INTECH, or Quasar's PS author) want this.
3. **Feasibility:** buildable by this team in the time (parts lead time in India, price, skills, demo reliability).
4. **Originality:** not the obvious answer every team will submit; few public student repos doing it.
5. **User evidence:** real, cited pain or need (news, papers, forum/Reddit/X complaints, government data).
6. **Build-system fit:** how well the work splits across 3 parallel AI coding agents on a Tailscale mesh (clean module boundaries, simulation/mocks so agents can work before hardware arrives, a mesh that adds real demo value vs being a gimmick).

Cite every fact with a URL. Say clearly what you could not open. Reddit and X are often blocked to automated fetches: try web search with site:reddit.com / site:x.com, and say if nothing was reachable.
