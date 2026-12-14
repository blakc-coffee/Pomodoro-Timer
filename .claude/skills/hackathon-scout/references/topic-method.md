# Picking topics that win

## 1. Where real pain points live

Search for complaints, not idea lists. Look for posts that say "I'd pay for", "someone please build", "why is there no", or "lost my deposit / refund stuck / claim rejected".

**India:**
- **City subreddits:** r/bangalore, r/chennai, r/mumbai, r/Kerala, r/hyderabad. Common complaints there cover rent deposits, bait listings, water tankers, potholes, floods and civic apps.
- **Money and government:** r/IndiaInvestments, r/IndiaTax, r/LegalAdviceIndia, r/personalfinanceindia. Recurring topics are EPFO rejections, AIS/26AS mismatches, GSTR-2B, UPI refunds and insurance claims.
- **Students and jobs:** r/developersIndia, r/Indian_Academia, r/JEENEETards.
- **Disability:** blind users on OTP and CAPTCHA flows, and Indian apps that ignore accessibility law.
- **Scams:** "digital arrest" fraud, plus the family-protection angle.

**Global niches:**
- **Trades and care work:** r/smallbusiness, r/Landlord, r/kitchenconfidential, r/nursing, r/Teachers, r/Truckers, r/electricians.
- **Home lab and self-hosting:** r/homelab, r/selfhosted, r/Tailscale.
- **Engineering:** r/sysadmin, r/devops, r/ExperiencedDevs, r/LocalLLaMA (agent tooling gaps).
- **Hacker News:** "Ask HN: What do you wish existed?", and threads about parallel coding agents colliding, MCP token cost, and agent provenance.

**When Reddit is blocked:** search news coverage of viral posts and X posts that quote threads. Treat these as second-hand and say so.

**A strong pain point:**
- recurs across several independent threads,
- names a specific sufferer,
- has workarounds that visibly fail,
- and has data or APIs reachable within 48 hours.

## 2. What won in 2025–26 (patterns to aim at)

- **Physical-world AI took most top prizes.** Examples: TreeHacks 2025 HawkWatch (camera threat detection), TreeHacks 2026 Shepherd (smart cane with computer vision), HackMIT 2026 Peel (low-cost tester for fake medicine), Gemini Live Agent Challenge ORION (voice co-pilot for robotic surgery). Four of five big grand prizes had a physical element.
- **Agents that act, not chatbots.** Cal Hacks 12.0 FaceTimeOS (voice agent that controls a Mac), Gemini 3 Globot (multi-agent supply chain), ADK SalesShortcut (became a business).
- **Web3 rewarded agent payments, privacy and post-quantum.** x402 agent payments, ERC-8004 agent identity, zk privacy and post-quantum vaults beat generic DeFi and NFTs.
- **India rewards fidelity to the problem statement.** SIH winners solved specific ministry problems (railway traffic control, NTRO, jute machinery).
- **Indic voice and documents** are a strong Indian niche. Sarvam's hackathon tracks were Voice AI, Document Intelligence, Multilingual and Agents, and Bhashini challenges cover speech translation and governance.
- **Health, accessibility and safety** dominate impact prizes.

## 3. What judges are tired of

- Resume analyzers
- "Chat with your PDF" and plain RAG
- Generic wellness or mental-health chatbots, unless the modality or population is specific
- To-do and productivity apps
- Generic "AI for X" wrappers that break on the first unscripted click

## 4. What separates winners

- **Two polished features beat five that crash.**
- **Have a demo backup:** a live demo, a recorded backup video, and a rehearsed script.
- **A specific user with a measurable problem**, for example "₹100/day UPI compensation unclaimed", not "fintech for everyone".
- **Use the sponsor's distinctive API deeply** to stack track prizes. Some rubrics weight "use of X" at 25–40%.
- **Pitch to both judge types:** some judges are CTO-minded, others are business-minded.
- **India shortlisting is a written gate.** Mirror the problem statement's wording and include a feasibility and deployment plan plus the social impact. Teams get rejected for proposals that read "like a textbook", plans that are unrealistic, or depending on hardware or government systems they can't access. Apply to more than one statement.

## 5. Sponsor-track playbook

| Track | What sponsors want to see | Watch-outs |
|---|---|---|
| Google Gemini | Multimodal, long context, live/voice agents, UI-navigator agents. Judging: Execution 40%, Innovation 30%, Impact 20%, Presentation 10% | Free-tier limits are per project |
| AWS | Bedrock AgentCore runtime, agents with tools | Prizes are often credits |
| Anthropic / MCP / Hugging Face | MCP servers, tool-using agents, Gradio demos | — |
| ElevenLabs | Real-time conversational voice agents | — |
| Sarvam / Bhashini | Indic speech-to-text, text-to-speech, translation, document AI | Bhashini keys need registration and manual approval: register days early |
| Web3 (Polygon, Base, Aptos, Sui, Uniswap) | A deployed, open-source contract on their chain using one named feature | College Devfolio bounties are small ($100–250) but stack |
| NPCI / UPI / Account Aggregator / ONDC | UPI fraud detection, onboarding, troubleshooting failed transactions, consent dashboards | Account Aggregator sandboxes through Sahamati members (Setu, FinVu, OneMoney…); the ONDC sandbox is unclear |
| ABDM / health | ABHA creation, record linking, consent fetch; FHIR conversion of PDFs and discharge summaries | Sandbox approval time is unknown; Synthea synthetic FHIR is a fallback |
| SIH / KSUM / IEDC govtech | Ministry or state problems: complaint tracking with deadlines, flood prediction, drones, farmer advisory | Mirror the statement exactly |
| Hardware | ESP32, Raspberry Pi, drones, secure CCTV | Some events want the prototype built before the final |

## 6. Scoring rubric (score each 1–5)

| Criterion | 5 means | Weight |
|---|---|---|
| Judge appeal | Specific sufferer; obvious "why didn't this exist"; local judges recognise it | 0.25 |
| 48h feasibility | Core loop works offline with mock data by hour 20 | 0.25 |
| Data/API availability | Public dataset or sandbox, no approval wait | 0.15 |
| Sponsor/track fit | Maps to 2+ tracks at events you're entering | 0.20 |
| Originality | Not in the overdone list; few student repos already exist | 0.15 |

`scripts/rank.py topics <file.json>` computes this.

## 7. Topic card template

```
### N. <Name> — <one-line pitch>
- **Pain + evidence:** <who suffers, what fails> [source links]
- **Who cares:** <judge types, sponsors>
- **Best-fit events/tracks:** <event — track>, <event — track>
- **48h MVP (3 people):** A: <...> · B: <...> · C: <...>
- **Demo moment:** <the 20 seconds judges remember>
- **Data/APIs:** <what, and lead time>
- **Differentiator:** <vs existing apps / student repos>
- **Main risk:** <and mitigation>
- **Infra angle (optional):** <e.g. Tailscale 3-agent mesh, or "not needed">
```
