# Finding hackathons: sources, queries, verification

## Event schema (fill every field; write "not stated" rather than guessing)

| Field | Notes |
|---|---|
| name | Use the exact name and year from the registration page |
| region / city / venue | Give the real venue. Names can mislead: "Chennai Overdrive" was in Namakkal |
| organiser | College department, club, company |
| start, end, duration | Event days, not registration days |
| mode | Online, offline, or hybrid (online screening + offline final is the norm in India) |
| deadline + round timeline | Abstract/PPT/video round, shortlist date, finalist confirmation, final |
| fee | Entry fee vs finalist fee, and per person vs per team |
| team size | Min–max. Some events require an exact size |
| eligibility | Students only, UG only, women only, school, polytechnic, local colleges only |
| prize | Total, the 1st/2nd/3rd split, special prizes, and cash vs credits |
| tracks / problem statements | Copy them exactly. These drive topic choice |
| shortlist size | e.g. "top 20 teams" — the best predictor of your odds |
| perks | Internships, pre-incubation, travel support, swag |
| link | Registration page (Unstop/Devfolio/Devpost/official) |
| status | Open, closing within 7 days, opens soon, closed, or unconfirmed — computed from today's date |
| conflicts | Every disagreement between sources |

## Where events are listed

**Registration platforms (authoritative):**
- **Unstop:** most Indian college hackathons.
- **Devfolio:** Indian college and Web3 events, on `<event>.devfolio.co`.
- **Devpost:** global and corporate events; Indian colleges use it too.
- **HackIndia** (`hackindia.org/<year>/...`)
- **MLH:** `mlh.io` and Global Hack Week at `ghw.mlh.io`.
- **Web3:** DoraHacks, ETHGlobal.
- **Others:** lablab.ai (AI), Kaggle (competitions), HackerEarth (corporate), Hack2skill (Google Solution Challenge India), and `sih.gov.in` (Smart India Hackathon).

**Aggregators (for discovery; often stale):**
- Techsnap: `techsnap.in/hackathons/<month>-<year>` and `/city/<city>`
- KnowAFest, HackathonRadar, HackathonFinder, Reskilll, Internshala competitions
- insiderOne, Eventopia, TensorHack, StartupGrantsIndia, VybeDriven, allai.events
- Luma (`lu.ma` / `luma.com`) for community and corporate events

**Fest calendar for Indian colleges (approximate; confirm every year):**

| Month | Fests and events |
|---|---|
| Early Jan | IIT Madras Shaastra (NeuroHack, Code Conquest; registration usually closes in early Dec) |
| Mid Jan | Anna University CEG Kurukshetra (K!Hacks finals usually run in Dec) |
| Jan–Feb | NIT Trichy Pragyan (Ingenium, Sangam hardware hackathons) |
| Feb | Kerala BeachHack (Christ College of Engineering); Maker Faire Kochi (not a hackathon) |
| Dec | IIT Bombay Techfest (usually outside a Jan–Feb window) |
| Oct | NIT Calicut Tathva |
| Dec (Indian finals) | Smart India Hackathon; problem statements usually appear around Aug–Sep |
| Mid-year | Google Solution Challenge India (Hack2skill); India finale around July |
| Year-round | Kerala Startup Mission (She Builds Tech, IEDC Summit hackathon) |

Tamil Nadu's iTNT Hub challenges are for DPIIT-registered startups, not student teams.

## Search queries that work

Run several in parallel. Use `mode: "extended"` for hard lookups, and `allowed_domains` to pin a platform.

- `hackathon <Month> <Year> <city> registration open`
- `hackathon <Month> <Year> <state>` (Tamil Nadu, Kerala; then each city: Chennai, Coimbatore, Madurai, Trichy, Vellore, Kochi, Trivandrum, Calicut, Thrissur)
- `<event name> <year> prize pool tracks team size rounds` (one per event, to enrich it)
- `site-restricted`: allowed_domains `["unstop.com"]`, query `hackathon <city> <month> <year>`; repeat for devfolio.co, devpost.com, internshala.com, knowafest.com
- Online: `online hackathon <Month> <Year> devpost`, `lablab.ai hackathon <Month> <Year>`, `MLH global hack week <Month> <Year>`, `kaggle competition deadline <Month> <Year>`
- Corporate: `<company> hackathon <year> India` (Flipkart GRiD, Amazon, Myntra, Google, Microsoft, Razorpay, NPCI)

## Verification rules

1. Check the **year**: aggregators keep last year's pages live.
2. Take **dates, deadline and prize** from the registration page when you can. If you only have search snippets, say so.
3. When sources conflict, list the values and plan for the earliest deadline.
4. Compute "days left" from today's local date, not UTC.
5. Separate **cash from credits** in prize pools.
6. Spot **likely duplicates**: the same department, dates and team size under two names.
7. Mark **expected-but-unconfirmed** recurring events (e.g. "MLH GHW usually runs in early January") clearly as such.

## Payout and eligibility notes for Indian teams

- US-hosted prizes (Devpost, etc.) need a **W-8BEN** form; without it the default withholding is 30%. With it, Indian winners can claim the India–US treaty rate.
- Organisers choose the payout route (PayPal, Payoneer, wire). Winners usually sign identity and affidavit forms first.
- DoraHacks and Web3 events often pay in tokens, which brings KYC and tax issues.
- Some Google Cloud hackathons are region-limited; check the rules for excluded countries.
- Kaggle prizes are large, but entrant counts run into the thousands.

## When the network blocks pages

- Web search usually still works and returns page summaries. Say the details came from search results.
- Reddit often refuses automated access even through search. Fall back to news coverage of viral posts (city newspapers, Newsable, Deccan Herald) and say so.
- X needs a login, so use search snippets only.
- If the person can change network settings, name the exact hosts to allow: reddit.com, www.reddit.com, old.reddit.com, unstop.com, devfolio.co, devpost.com, internshala.com, techsnap.in, www.knowafest.com, news.ycombinator.com, hn.algolia.com, dorahacks.io, ethglobal.com, lu.ma.
