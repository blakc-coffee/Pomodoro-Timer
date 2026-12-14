---
name: hackathon-scout
description: Find hackathons a team can still register for (by city, region, month, online or in person), compare them on prize, deadline, fee, team size and odds, and pick niche, evidence-backed project topics that judges have not seen a hundred times. Use this whenever someone asks about upcoming hackathons, which hackathon to sign up for, hackathon deadlines or prizes, what to build at a hackathon, hackathon project ideas or problem statements, how to get shortlisted (Unstop, Devfolio, Devpost, MLH, SIH, college fests), or how to fit a project to a sponsor track — even if they don't say "skill" or name a platform. Also use it for follow-ups like "any in February too?", "which of these should we pick?" or "give us 10 topics".
---

# Hackathon scout

Two jobs, usually in this order:

1. **Find events** the team can enter now, with every detail that decides whether to apply.
2. **Pick topics** that are specific, buildable in 24–48 hours, backed by real complaints, and aimed at what the judges and sponsors of *those* events reward.

The person usually wants to act today (register before a deadline), so lead with what closes soonest and keep every claim checkable.

## Step 0: Pin down the constraints (ask only what you can't infer)

- **Where:** cities or regions they can travel to, and whether online events count.
- **When:** which months, and today's date (deadlines are judged against it).
- **Who:** team size, student or not (many events are students-only; some are women-only, school-only or polytechnic-only), and skills (hardware, ML, web, Web3).
- **Money:** whether they will pay entry or finalist fees.
- **Extras:** any setup they want to use (for example, a Tailscale mesh of several agents — see `references/tailscale-mesh.md`). Keep these secondary unless they say otherwise.

If the conversation already answers these, don't ask again.

## Step 1: Find events

Read `references/finding-events.md` for the platforms, search queries, the Indian college-fest calendar, and the verification rules.

What matters:

- **Search wide, then verify narrow.** Aggregators (Techsnap, KnowAFest, HackathonRadar, Reskilll, Internshala) find events; the registration page (Unstop, Devfolio, Devpost, the official site) is the authority. Aggregators are often stale or copy each other's mistakes.
- **Record every field** in the event schema in that file: venue, dates, duration, deadline and round timeline, fee, team size, eligibility, prize total and split, tracks, shortlist size, link, and status.
- **Flag conflicts instead of resolving them silently.** When two sources disagree on a date or prize, say so on that event and plan for the earlier deadline.
- **Record the exact closing time** when a source gives one (for example "10:00 AM IST"), not just the date: idea rounds often close in the morning.
- **Check every event against the team** before recommending it: team-size limits (exactly 4, 4–5), gender requirements, student-only or local-college-only rules. Say plainly which ones the team can't enter as-is and what would change that (for example, adding a fourth member).
- **Compute status from today's date:** open, closing within 7 days, opens soon, closed, or unconfirmed. Name closed events briefly so the person doesn't chase them.
- **Network limits:** if page fetches are blocked, use web search with `allowed_domains` (for example `unstop.com`, `devfolio.co`, `devpost.com`) and say the details are from search results. Reddit often refuses automated access; X needs a login. Tell the person which hosts would need allowing, and don't pretend you read pages you didn't.

## Step 2: Rank events

Use `scripts/rank.py` (see its header for the JSON format) to score events consistently. It weighs prize, prize money per finalist team, fee relative to the prize, deadline feasibility and fit. It is a starting point: if your judgement differs, say why. Then judge by hand:

- A ₹1.8L pool with 20 finalist teams beats a ₹2L pool drawing thousands.
- Per-sponsor challenges on Devpost ($1K each, judged by each sponsor) are often the best odds online.
- Paid finals with small prizes (₹199–₹599 per person for a ₹20K pool) are usually poor value.
- US-hosted cash prizes for Indian winners need a W-8BEN form or 30% is withheld; crypto payouts need KYC.

## Step 3: Find topics

Read `references/topic-method.md`. It covers where real pain points live, what won in 2025–26, what judges are tired of, the sponsor-track playbook, and the scoring rubric.

The method:

1. **Mine complaints, not idea lists.** Look in Reddit (city and profession subreddits), X "someone please build" posts, Hacker News "what do you wish existed" threads, and news write-ups of viral complaints, which are a good fallback when Reddit is blocked. A good pain point recurs across several threads and has a named sufferer.
2. **Cross it with what wins.** That means agents that take actions (not chatbots), something in the physical world, Indic voice, privacy and consent, and deep use of a sponsor's distinctive API.
3. **Cross it with the actual events.** Read each target event's tracks and problem statements. A topic that maps to two tracks of an event you are entering is worth more than a clever orphan.
4. **Kill the generic ones:** resume analyzers, "chat with your PDF", generic wellness chatbots, to-do apps, plain RAG, and any "AI for X" that breaks on the first unscripted click.
5. **Check the data and API path** before committing. Name the source for every topic, or say the data is generated by the team's own hardware or demo. Some keys need approval days ahead (for example, Bhashini), and some sandboxes need registration. If a portal can't be scraped, design around files the user uploads.

`references/topic-bank-2027.md` holds topics and pain points already researched for Indian teams in early 2027. Reuse them as a starting point, but re-check anything time-sensitive.

## Step 4: Write it up

For each **event**: name, status, venue and city, dates and duration, apply-by date with days left, fee, team size, eligibility, prize (total and split), tracks, shortlist size, rounds, conflicts or warnings, and link.

For each **topic** (aim for the number asked, default 10), use the topic card in `references/topic-method.md`:
- a one-line pitch, the pain and its evidence (cited), who cares (judges and sponsors), and the best-fit events and tracks by name;
- a 24–48h MVP split across the team, the one demo moment, and the data and APIs with any lead time;
- the differentiator, the main risk, and an optional infrastructure angle (say "not needed" when it doesn't help).

End with a score table and a **pick order matched to deadlines**: what to submit this week, next week, and later.

Format:
- In chat, use markdown tables plus short cards.
- If the person wants something to browse or share, build an HTML page: a deadline timeline, a prize comparison, and filterable event cards work well. Publish it as an artifact if that tool exists.
- Cite sources as links. Say plainly what was second-hand (search snippets, news coverage of Reddit posts) and what could not be verified.

## Things that go wrong

- **Stale listings:** an aggregator still shows last year's edition. Check the year on the registration page.
- **Misleading names:** "HackIndia Chennai" may be 350 km from Chennai, so give the actual venue.
- **Two names, one event:** the same department sometimes lists one event under two names on two platforms. Flag likely duplicates.
- **Deadlines that change:** abstract deadlines get extended or pulled forward. Plan for the earliest one any source gives.
- **"Prize pool" that is mostly credits:** separate the cash from credits.
