# Sponsor and platform-specific hackathon problem statements (2025-2026), plus a 3-agent Tailscale setup

Method note: about 20 WebSearch queries. Direct page fetching was not used because the sandbox blocks it, so most facts come from search-result snippets of the cited pages. Some figures come from third-party mirrors (Scribd, blogs, vercel-hosted listings), and these are flagged where they appear.

## Q1. AI/agentic tracks: what sponsors ask for and how they judge

### Takeaway
Sponsors who run AI tracks reward the use of their own primitive (Gemini 3, Bedrock AgentCore, MCP servers built with Gradio, ElevenLabs conversational agents). In weighted rubrics, technical execution and depth of SDK use count for roughly 40-50%. The 2025 trend was MCP servers and tool-using agents, not plain chatbots. Indic-language sponsors (Bhashini, Sarvam) run separate India-specific challenges.

### Cited Findings
- **Google Gemini 3 Hackathon (Devpost) official weighting:** Technical Execution 40% (app quality, use of Gemini 3, code quality), Innovation 30%, Potential Impact 20% (usefulness to a broad market), Presentation 10%. — [Gemini 3 Hackathon rules](https://gemini3.devpost.com/rules)
- **India college "Build With Gemini" (Devpost):** Innovation 25%, Use of Gemini AI 25%, Technical Implementation 20%, Feasibility/Impact 15%, Presentation/Demo 15%. Other Gemini events offer a single "Best Use of Gemini API" prize. — [Build With Gemini](https://build-with-gemini-28738.devpost.com/); [Code with Gemini API](https://code-api.devpost.com/)
- **AWS AI Agent Global Hackathon (submissions 8 Sep to 20 Oct 2025):** teams build agents on Bedrock, SageMaker and AgentCore. Prize pool $45K, grand prizes $16K/$9K/$5K. Category prizes of $3K each include "Best Amazon Bedrock AgentCore Implementation". Winners were announced at re:Invent 2025. — [Devpost blog](https://info.devpost.com/blog/aws-ai-agent-global-hackathon?trk=ac97e39c-d115-4d4a-b3fe-c695e0c9a7ee&amp=&sc_channel=el); [Devpost on X](https://x.com/devpost/status/1965192462877757865)
- **AWS MCP Agents Hackathon (May 2025):** $52,250+ in prizes, top prize $10K in AWS credits, plus "Best Use of AWS" at $5K credits. The MCP-AWS Enterprise Agents Challenge (SF, 25 Jul 2025) paid $10K/$5K in AWS credits for best use of AWS AI. — [AWS MCP Agents Hackathon](https://aws-mcp-agents-hackathon.devpost.com/); [Enterprise Agents Challenge](https://mcp-aws-enterprise-agents.devpost.com/)
- **"World's Biggest MCP Hackathon" (17 May 2025):** invite-only, non-cash prizes, with an Anthropic judge listed. — [Devpost](https://biggest-mcp-hackathon.devpost.com/)
- **Hugging Face/Gradio Agents & MCP Hackathon (2-10 Jun 2025):** three tracks (MCP Tool/Server, Custom Components for Agents, Agentic Demo Showcase), $16.5K cash. Gradio said it grew to 2,500+ registrants and $700K in sponsorships. The winter edition, "MCP's 1st Birthday" (14-30 Nov 2025), was hosted by Anthropic and Gradio, paid $21K cash and centred on building MCP servers with Gradio 6. — [HF Agents-MCP-Hackathon](https://huggingface.co/Agents-MCP-Hackathon); [Gradio on X](https://x.com/Gradio/status/1929331605081829385); [MCP-1st-Birthday](https://huggingface.co/MCP-1st-Birthday)
- **ElevenLabs:** the February 2025 Worldwide Hackathon's global winner was "Gibberlink", in which agents switch to a data-over-sound protocol. The 2-hour online Conversational Agent Hackathon paid $20K in ElevenLabs credits for first place, with partner tracks from Exa, n8n, Notion, Lovable and Bolt. A worldwide event on 11 December across about 30 cities offered $200K+ for conversational agents. — [ElevenLabs winners blog](https://elevenlabs.io/blog/announcing-the-winners-of-the-elevenlabs-worldwide-hackathon); [Online hackathon blog](https://elevenlabs.io/blog/online-conversational-agent-hackathon); [ElevenLabs on X](https://x.com/ElevenLabs/status/1989387625397101016)
- **Indic language AI:** SAWiT.AI (8-18 Feb 2025) was a women-only GenAI hackathon in which participants built colloquial-language datasets to improve the Bhashini LLM. Prizes went up to ₹75,000. — [Scholastic World](https://scholasticworld.blogspot.com/2024/12/sawitai-hackathon-2025-gen-ai-challenge.html)
- **Bhashini Grand Innovation Challenge:** teams built live speech translation with captions on Bhashini APIs, and each selected team got ₹1 lakh to develop its prototype further. The date is unclear and may be before 2025. — [MyGov Bhashini Challenge](https://innovateindia.mygov.in/bhashini-challenge/)
- **Sarvam AI "BuildIn' Hours":** a 12-hour hackathon at Zo House Bengaluru that drew 6,272 applications for 100 places. One winner built storytelling for kids in Indic languages. The exact date is not confirmed. — [Digital Terminal](https://digitalterminal.in/tech-companies/zo-house-bengaluru-hosts-sarvam-ai-hackathon)

### Free tiers and credits (AI)
- **Gemini API:** has a free tier, with limits applied per project (not per API key) and daily counts reset at midnight Pacific time. Free-tier content may be used to improve Google products. — [Gemini rate limits](https://ai.google.dev/gemini-api/docs/rate-limits). Third-party figures for the 2.5 models (e.g. Flash at 10 RPM / 250 RPD) are secondhand and may be out of date. — [stackwrite](https://stackwrite.com/blog/free-ai-apis-developers-2026/)
- **Groq free plan:** about 30 RPM, 1,000 requests/day and 200K tokens/day per model. These numbers come from third-party sources and the sources conflict. — [grokified](https://grokified.com/blog/free-llm-api); [pecollective](https://pecollective.com/blog/free-llm-api-tiers-compared-2026/)
- **Hackathon prizes are often paid as cloud or API credits** (AWS credits, ElevenLabs credits), as the events above show.

### Inferences
- A winning AI submission shows the sponsor's distinctive primitive (AgentCore runtime, MCP server, Gemini multimodal or long context, ElevenLabs real-time voice), not a generic LLM call. Rubrics with a separate "use of X" criterion (25-40%) penalise thin wrappers.
- In India, an Indic-language or voice angle (Bhashini or Sarvam) differentiates a project and fits government-aligned judging.

### Gaps
- No 2025-2026 track pages were found for Microsoft Azure AI, OpenAI or Groq hackathons, so their specific asks are not documented here.
- Sarvam API free tier and credits, and Bhashini API access terms, were not confirmed.
- India-specific student credit programs (Google for Students, AWS Educate, Azure for Students) were not verified in this pass.

## Q2. Web3 tracks (ETHIndia/Devfolio, ETHGlobal, Solana, Aptos, Sui)

### Takeaway
Web3 sponsor tracks are tightly product-scoped: Uniswap v4 hooks, World ID, deployment on Base, Polygon. Solana's Colosseum runs themed tracks (DeFi, Stablecoins, RWA, DePIN, AI, Consumer). In India, many college events on Devfolio carry small standing sponsor bounties: Polygon $200, ETHIndia $100, Aptos $250.

### Cited Findings
- **ETHIndia 2025 "Villa" format:** online hacking on 28-29 Nov 2025, then in person in Bengaluru on 30 Nov - 1 Dec 2025. Winners were not found. — [ETHIndia Villa Devfolio](https://ethindia-villa.devfolio.co/)
- **1inch bounties at an ETHIndia edition (year unconfirmed, probably 2023 or earlier):** $20K across Fusion API, Token Plugins and Developer Portal APIs, with 56 projects submitted to these tracks. — [1inch blog](https://1inch.com/blog/post/ethindia-winners-of-1inch-bounties)
- **ETHGlobal New Delhi (Sept 2025):** prize pool about $200K from 21 partners. The Uniswap Foundation paid $10K for v4 hooks (custom fees, liquidity logic), and Polygon offered $10K. — [ETHGlobal New Delhi prizes](https://ethglobal.com/events/newdelhi/prizes); [ETHGlobal on X](https://x.com/ETHGlobal/status/1967677015961817088)
- **Other ETHGlobal 2025 events:** Buenos Aires had Uniswap hook tracks (stable-asset and volatile-pair, $10K each) and World at $20K. In Sydney, Base qualification required projects to be deployed on or connected to Base and open source, and Best World ID Usage paid $10K. — [Buenos Aires](https://ethglobal.com/events/buenosaires/prizes); [Sydney](https://ethglobal.com/events/sydney/prizes)
- **Base-sponsored "Agentic Ethereum" hackathon (Feb 2025):** $175K in prizes. This figure comes from a secondary report. — [blockchain.news](https://blockchain.news/flashnews/agentic-ethereum-hackathon-offers-175k-in-prizes-sponsored-by-base); an India edition is listed at [Reskilll](https://reskilll.com/hack/agentic)
- **Solana Colosseum Breakout (14 Apr - 16 May 2025):** tracks were DePIN, Stablecoins, DeFi, AI, Gaming, Infrastructure and Consumer, with 1,412 submissions. Cypherpunk (late 2025) tracks were DeFi, Stablecoins, Infrastructure, Consumer, RWA and Undefined. — [Colosseum blog](https://blog.colosseum.com/announcing-the-solana-breakout-hackathon/); [SolanaFloor](https://solanafloor.com/news/solana-breakout-hackathon-sees-1-412-submissions-becomes-biggest-hackathon-in-solana-history); [Solana Compass](https://solanacompass.com/learn/breakpoint-25/winners-of-the-colosseum-cypherpunk-hackathon)
- **Build On Aptos, New Delhi (24-25 Sep 2025):** tracks were DeFi Trading, Payments & RWA, and Consumer; the pool was $15K and Payments & RWA got $4,800. — [Luma](https://luma.com/0on23yvf)
- **Sui Overflow 2025 (1 Apr - 25 May):** nine tracks, including AI, Cryptography, Payments and Explorations (where RWA sits). — [Sui blog](https://blog.sui.io/overflow-hackathon-2025-registration-opens/)
- **Standing Devfolio sponsor bounties at Indian college hackathons:** Polygon $200, ETHIndia "Ethereum Track" $100, Aptos $250. — [CodeZen 2025](https://codezen2025.devfolio.co/prizes); [Hacksagon 2025](https://hacksagon-2025.devfolio.co/prizes)

### Inferences
- The typical requirement is a deployed, open-source contract on the sponsor's chain that uses one named feature (hook, World ID proof, Move module). One project can stack several sponsor bounties.
- Agentic Web3 (AI agents with wallets) was a 2025 cross-over theme.

### Gaps
- No official ETHIndia 2025 track list or winners were found. Starknet, zk and account-abstraction (ERC-4337) track specifics for India 2025 were not found. DoraHacks was not searched.

## Q3. Fintech (UPI, AA, ONDC, NPCI)

### Takeaway
NPCI-backed problem statements centre on fraud detection at UPI scale and on onboarding. DPI-themed hackathons ask for cross-DPI consent and transparency dashboards and for troubleshooting assistants for failed UPI and ONDC transactions.

### Cited Findings
- **MTW 2025 FinTech Hackathon, powered by NPCI (Mumbai Tech Week):** problem statements were AI/ML fraud detection at UPI scale, toll-plaza traffic optimisation, and a PDF knowledge-base chat interface. — [Luma](https://luma.com/5bhpkke4)
- **NPCI hackathon on HackerEarth:** the stated problem is seamless onboarding of users to UPI. — [NPCI HackerEarth](https://npci.hackerearth.com/)
- **SciTech Park hackathon, DPI domain:** problems include a dashboard of a user's data-sharing history across UPI, ONDC and ABDM; an assistant for failed UPI transactions and ONDC order errors; and a multilingual onboarding suite for first-time DPI users. — [SciTech Park](https://scitechpark.org.in/hackathon/)
- **Example agentic-fintech project:** UPISensei (Hacknovate 2025 Agentic AI track) is an agent that analyses UPI transactions from bank statements. — [GitHub](https://github.com/saad2134/UPISensei)
- **Account Aggregator** is governed by Sahamati, an industry alliance. — [Wikipedia India Stack](https://en.wikipedia.org/wiki/India_Stack)

### Gaps
- No 2025 hackathon tracks were found for Razorpay, Juspay or OCEN. AA and ONDC sandbox access terms for hackathon teams were not verified.

## Q4. Healthtech (ABDM/ABHA, FHIR)

### Takeaway
The National Health Authority's (NHA) own ABDM hackathon (NHCX) focused on FHIR conversion for insurance claims. ABDM sandbox work is structured around the M1 (ABHA creation), M2 (record linking) and M3 (consent-based retrieval) milestones.

### Cited Findings
- **NHCX Hackathon under ABDM (NHA):** five problem statements, including converters from legacy systems to NHCX-aligned FHIR, conversion of diagnostic reports and discharge summaries into FHIR, and conversion of PDF insurance plans into FHIR bundles. It received 112 submissions. — [Devdiscourse](https://www.devdiscourse.com/article/law-order/3829785-nha-concludes-nhcx-hackathon-under-abdm-showcases-digital-solutions-to-transform-health-insurance-claims)
- **ABDM sandbox milestones:** M1 = ABHA creation and verification, M2 = linking records to an ABHA address, M3 = consent-based record requests. This comes from secondary guides. — [Codingclave](https://codingclave.com/guides/abdm-m1-m2-m3-certification-guide-india-2026); [Nirmitee case study](https://nirmitee.io/case-study/abdm-sandbox-exit-m1-m2-m3-screening-platform-case-study/)

### Gaps
- Sandbox onboarding time for a hackathon team was not confirmed. If it requires approval, a team may need to use mock FHIR data instead.

## Q5. Agritech, climate, smart cities, govtech (SIH, KSUM, iTNT)

### Takeaway
SIH problem statements come from ministries and states, split into software and hardware, with themes such as Agriculture/FoodTech, Disaster Management, MedTech, Smart Education, Clean & Green Tech, Robotics & Drones, and Blockchain & Cybersecurity. Kerala and Tamil Nadu run their own govtech and innovation challenges with concrete civic problems.

### Cited Findings
- **Official SIH theme list:** includes Smart Automation, Fitness & Sports, Heritage & Culture, MedTech/BioTech/HealthTech, Agriculture, FoodTech & Rural Development, Smart Vehicles, and Robotics & Drones. — [SIH Themes](https://www.sih.gov.in/SIH_Themes)
- **SIH 2025 counts:** one summary reports 80 hardware and 191 software problem statements; others give 134/135 or "28 hardware across 10 themes". These are unofficial and conflict with each other. — [Scribd](https://www.scribd.com/document/912785912/Smart-India-Hackathon-Problem-Statement-2025); [Scribd hardware](https://www.scribd.com/document/931632260/Smart-India-Hackathon-2025-Comprehensive-Analysis)
- **SIH 2025 examples:** SIH25047 "Disaster Response Drone for Remote Areas" (Govt of Odisha, Robotics & Drones); Kerala's "AI-Based Farmer Query Support and Advisory System"; Kochi Metro "Train Induction Planning/Scheduling"; blockchain traceability for Ayurvedic herbs. — [SIH Navigator](https://sih-nav.vercel.app/); [SIH 2025 PS list](https://sih2025probelmstatement.vercel.app/)
- **Kerala (IEDC Summit / KSUM) "Gov Tech – Citizen Centric Digital Governance" track:** problems include AI complaint tracking across the Corporation, Water Authority and KSEB with SLA enforcement, and localised flood prediction for Trivandrum from rainfall, drainage mapping and citizen reports. — [IEDC hackathon](https://hackathon.iedcstartupsummit.in/)
- **Other Kerala challenges:** a KSUM agritech hackathon (Rural India Business Conclave), the Kerala Police "HackP" problem statements, and the K-DISC Zero Waste Hackathon. — [RIBC](https://ribc.startupmission.in/); [HackP](https://hackp.kerala.gov.in/problem-statements/); [K-DISC](https://kdisc.kerala.gov.in/en/zero-waste-hackathon/)
- **Tamil Nadu iTNT Hub:** innovation challenges are open to DPIIT-registered TN startups. They include the Bosch Innovation Challenge (192 submissions, launched 22 Nov 2025 at the Coimbatore hub), a Geospatial Innovation Challenge on agricultural mapping (UmagineTN 2025), and IITM-CDOT-SAMGNYA (deep-tech, hardware, quantum). — [iTNT hackathon](https://itnthub.tn.gov.in/hackathon-itnt.html); [Bosch challenge](https://itnthub.tn.gov.in/bosch-innovation-challenge.html); [Geospatial](https://itnthub.tn.gov.in/geospatial_Innovation_challenge.html); [SAMGNYA](https://itnthub.tn.gov.in/samgnya-innovation-challenge.html)

### Inferences
- iTNT challenges target startups, not student teams. SIH and KSUM/IEDC are the student-accessible govtech routes.

### Gaps
- The official SIH 2025 total count was not verified, and the SIH 2026 problem statements were not checked.

## Q6. Hardware/IoT/edge, cybersecurity, devtools

### Takeaway
Hardware statements in India are dominated by SIH drone and robotics problems and by secure-hardware problems (ESP32-CAM, Raspberry Pi). Little was found on dedicated devtools/devops sponsor tracks.

### Cited Findings
- **BPRD CCTV Surveillance Security & Forensics Hackathon (registration May-Jun 2025):** asks for indigenous, secure-by-design CCTV hardware, with suggested components including Raspberry Pi and ESP32-CAM. — [cyberchallenge.in](https://www.cyberchallenge.in/bprd)
- **Quantum Arena 1.0 (Pune, 2026):** hardware track with a multi-factor access-control problem and an ESP32 health-monitoring problem. — [quantumarena.in](https://quantumarena.in/)
- **CodeFiesta 4.0 (Jaipur):** a drone for aerial inspection with obstacle alerts, and an IoT firmware-patch tracker. — [GIT Jaipur report](https://gitjaipur.com/wp-content/uploads/2026/01/hackathon-Report_4.0.pdf)

### Gaps
- No developer-tooling or devops sponsor tracks (e.g. GitHub, Vercel, Docker) were researched in depth. No CTF-adjacent sponsor tracks for India 2025 were found.

## Q7. Tailscale for hackathons and a 3-agent mesh (secondary topic)

### Takeaway
Tailscale's free Personal plan is enough for a 3-person, 3-machine team. Funnel gives a public HTTPS demo URL, and DERP relays over TCP 443 keep the mesh working on UDP-blocking venue Wi-Fi, though slower. Tailscale has sponsored at least one hackathon prize, "Best Use of Tailscale" at DeltaHacks 12. Its brief asked teams to connect components across teammates' devices and to restrict a service with an ACL.

### Cited Findings
- **Free Personal plan:** up to 6 users, unlimited user devices, non-commercial use only. Tagged devices are capped at 50 (reportedly not enforced), with 3 ACL groups. These details are from third-party summaries; verify them at tailscale.com/pricing. — [SSD Nodes](https://www.ssdnodes.com/learn/is-tailscale-free-plan-limits); [costbench](https://costbench.com/software/business-vpn/tailscale/free-plan/)
- **Serve vs Funnel:** Serve shares a service only within the tailnet. Funnel exposes it to the public internet at an `https://*.ts.net` URL (`tailscale funnel 3000`), and viewers don't need Tailscale. It requires HTTPS and Funnel to be enabled in the admin console, is in beta, and is available on all plans. Funnel has no built-in authentication and publishes tailnet names in certificate logs. — [Tailscale Funnel docs](https://tailscale.com/docs/features/tailscale-funnel.md); [Share local dev server](https://tailscale.com/docs/use-cases/application-testing/share-local-dev-server-with-internet); [Serve CLI](https://tailscale.com/docs/reference/tailscale-cli/serve); [Reintroducing Serve & Funnel](https://tailscale.com/blog/reintroducing-serve-funnel)
- **Restrictive networks:** when UDP is blocked, Tailscale falls back to Peer Relays or DERP; secondary sources say DERP runs over TCP 443. `tailscale netcheck` diagnoses the problem. Plain WireGuard has no TCP mode. — [Tailscale connection types](https://tailscale.com/docs/reference/connection-types); [techfuelhq](https://techfuelhq.com/networking/tailscale-vs-wireguard-2026/)
- **Hackathon prize:** at DeltaHacks 12, Tailscale was a Silver sponsor offering "Best Use of Tailscale". Requirements included linking at least two devices and restricting a service with an ACL. The prize was a Raspberry Pi 4 per member plus an AMA with Tailscale devrel. The reported winner was tailSync, peer-to-peer chat and file sharing (self-reported on LinkedIn). — [DeltaHacks 12 Devpost](https://deltahacks-12.devpost.com/); [LinkedIn](https://www.linkedin.com/in/aurick-anwar/)
- **MCP over a tailnet:** local agents (Claude Code, Codex, Cursor) reach an MCP server on another tailnet machine by its MagicDNS name or Tailscale IP. Cloud assistants (Claude.ai, ChatGPT) need Funnel to reach it. Tailscale's official MCP connectors are alpha and sit inside its "Aperture" AI gateway. Community MCP servers (YawLabs, HexSleeves, tailnet-agent-mcp) manage tailnets. — [Upsy guide](https://upsy.ai/guides/tailscale-mcp-server); [Scalekit](https://www.scalekit.com/blog/tailscale-mcp-vs-api); [YawLabs](https://github.com/YawLabs/tailscale-mcp)
- **Distributed local inference:** llama.cpp RPC (`rpc-server` on helper machines, `--rpc` on the main server) has been run over Tailscale. The RPC protocol has no authentication or encryption, so it should only run on a private network such as a tailnet. exo's archived README lists Tailscale as a discovery module. There are no published benchmarks for llama.cpp RPC over Wi-Fi. — [Zulard75 prototype](https://github.com/Zulard75/Distributed--Inference_engine.); [hearthwork research issue](https://github.com/BillyMRX1/hearthwork/issues/23); [ex-exo](https://github.com/exo-explore/ex-exo); [inventivehq](https://inventivehq.com/blog/clustering-machines-for-local-ai)

### Inferences (project ideas where a 3-agent private mesh is a real advantage)
- **Privacy-preserving health or fintech agents:** for example, an ABDM/FHIR record agent on a "clinic" node, a consent/AA agent on a "patient phone" node, and an orchestrator. Data stays on nodes, and ACLs show least-privilege access. This fits the Q3/Q4 consent themes.
- **Edge/offline field deployment:** for example, an ESP32/Raspberry Pi sensor or drone node, an edge-inference laptop and a coordinator agent for agriculture or disaster response (SIH Robotics & Drones, Kerala flood prediction). Tailscale links devices across different networks (4G hotspot vs venue Wi-Fi).
- **Pooled local LLM across teammates' laptops** (llama.cpp RPC/exo) for sovereign or on-prem Indic AI. This is a novel demo, but the expected throughput is weak.
- **Team dev setup:** shared MCP servers, a shared GPU box, and a Funnel URL for judges.
- **Risks:** venue Wi-Fi may block UDP, causing DERP relay latency; bring a mobile hotspot. Funnel exposes an app without authentication. Judges may see the networking as plumbing unless the privacy or edge story is explicit. Unless the event has a Tailscale track, the mesh earns no sponsor points by itself. The free plan's non-commercial restriction is a factor if the project continues as a startup.

### Gaps
- No official Tailscale hackathon sponsorship program or list of bounties was found; DeltaHacks 12 is the only confirmed instance.
- No tsnet-specific hackathon examples were found.
- No credible blog post documenting a "3 agents on 3 machines over Tailscale" hackathon project was found.
