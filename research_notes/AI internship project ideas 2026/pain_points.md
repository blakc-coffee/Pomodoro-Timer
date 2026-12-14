# Pain Points in AI Engineering / LLMOps / Agents (late 2025 - Dec 2026) Attackable by a Student OSS Project

Method note: Researched 2026-12-14 using web search. Fetching full pages was **blocked in this session** (langchain.com and menlovc.com failed DNS under the session's network allowlist), so most findings come from search-result summaries and excerpts, not the full primary documents. Figures marked "secondary" should be checked against the primary source before quoting. Many arXiv items are preprints, not peer-reviewed.

## What do developers complain about most (HN, Reddit, GitHub issues, X, forums) in 2025-2026?

### Takeaway
The recurring complaints are: agents that are unreliable or hard to debug, especially when frameworks hide the actual prompts; evals that are expensive, flaky and lack a standard format; runaway token cost in agent loops; tool calling that breaks with local or small models; and security of the agent supply chain (MCP servers, skills, prompt injection). I could not get direct Reddit threads through search, so the evidence comes from forums, dev.to, academic mining of Stack Overflow and GitHub, and practitioner blogs.

### Cited Findings
**Empirical studies of developer complaints**
- Asgari et al. mined Stack Overflow (v1) and then GitHub issues (v2, Jan 2026). They found 7 SO topics with 28 subtopics and 13 GitHub-issue topics, grouped into 5 families. v1 lists 77 technical challenges, including runtime integration, dependency management, orchestration complexity and **evaluation reliability**. LangChain appears in 70.6% of the SO posts. — [arXiv 2510.25423](https://arxiv.org/abs/2510.25423); [v2 html](https://arxiv.org/html/2510.25423v2)
- A study of 8,710 GitHub discussions across 1,575 agent projects groups the challenges into Logic, Tool, Performance and Version categories. — [arXiv 2512.01939](https://arxiv.org/html/2512.01939v1)
- Developer complaint: agent libraries are "overly complex to use with too much magic," and "debugging them becomes difficult very quickly." — [Building with LLM Agents (Substack)](https://jatinshah.substack.com/p/building-with-llm-agents)
- Memory: in-context memory "breaks down" when agents must share memory across instances or keep state across provider switches. MCP standardized tool use but "says nothing" about agent-to-agent communication. — [The AI Agents Stack 2026](https://theaiengineer.substack.com/p/the-ai-agents-stack-2026-edition)
- Simon Willison: many people, "myself included," run coding agents "practically as root," and he expects a major security incident. — [Simon Willison 2026 predictions](https://simonw.substack.com/p/llm-predictions-for-2026-shared-with)

**Cost and runaway loops (LangChain forum and dev posts)**
- LangChain forum threads: "How are you handling runaway agent costs?" and a 66-session measurement that found a small fraction of runaway-long sessions dominated total spend. — [forum thread 3913](https://forum.langchain.com/t/how-are-you-handling-runaway-agent-costs/3913); [forum thread 4240](https://forum.langchain.com/t/the-token-cost-of-long-agent-runs-compounds-harder-than-i-expected-i-measured-66-real-sessions/4240)
- Cost growth is quadratic because the full history is re-sent every step. A 20-step loop can use more than 10x the tokens a naive per-step estimate suggests (vendor guide). — [Augment Code guide](https://augmentcode.com/guides/ai-agent-loop-token-cost-context-constraints)
- Unbounded retries and unfiltered tool payloads drive most runaway spend. — [Machine Learning Mastery](https://machinelearningmastery.com/identifying-token-costs-hiding-in-your-agentic-loop/)
- Budget *alerts* are asynchronous and do not enforce anything; a pre-call per-session ceiling is needed (vendor post). — [dev.to/waxell](https://dev.to/waxell/the-47000-agent-loop-why-token-budget-alerts-arent-budget-enforcement-389i)

**Local / small-model tool calling**
- llama.cpp does not enforce tool-call schemas by default. With Qwen 2.5 3B the schema was treated as plain text. — [iunera](https://www.iunera.com/kraken/enterprise-ai/why-tool-calling-failed-in-llama-cpp-qwen-2-5/)
- GBNF grammars compiled from JSON Schema are the common fix for small models that hallucinate JSON. — [dev.to GBNF](https://dev.to/janpauldahlke/how-i-use-gbnf-grammars-to-make-small-local-models-stop-hallucinating-json-46g)
- In a test of 7 local models in a Rust coding agent, model family (qwen3 vs qwen2.5) predicted tool-calling success better than parameter count. — [dev.to kuroko1t](https://dev.to/kuroko1t/what-happens-when-local-llms-fail-at-tool-calling-testing-7-models-with-a-rust-coding-agent-cep)
- An Oct 2026 review says llama.cpp's docs name 15 "native" tool formats but only 3 still have dedicated handlers. Llama and Phi lack dedicated parsers across 4 runtimes. "Local LLM tool calling depends on your runtime's parser." — [Towards AI](https://pub.towardsai.net/local-llm-tool-calling-depends-on-your-runtimes-parser-b636843b6c97)
- NVIDIA publishes a "Tool-Calling Reliability for Local Inference" doc for NemoClaw, which shows vendors treat this as a known problem. — [NVIDIA docs](https://docs.nvidia.com/nemoclaw/inference/tool-calling-reliability.md)

### Inferences
- "Debuggability of agent runs" and "cost containment of agent loops" are top day-to-day irritants. They come up in forums more than in surveys, which suggests surveys under-weight them.
- Local tool-calling reliability is fragmented across runtimes (llama.cpp, Ollama, vLLM) and model families. No neutral cross-runtime benchmark or compatibility matrix turned up, so this is an opening.

### Gaps
- No direct Reddit (r/LocalLLaMA, r/LLMDevs) or HN thread content came back. Claims about those communities are second-hand.
- No quantified, independent rates of tool-call failures in production.

## What gaps do surveys and industry reports identify?

### Takeaway
Quality and reliability, plus security and compliance, are the top barriers to production agents. In LangChain's newest report, security now edges out quality. Observability is widespread, but offline evals lag well behind it. Enterprise spend is exploding and overrunning budgets, so cost control matters. YC's latest RFS has moved toward hard tech and vertical AI, but it explicitly lists "air-gapped AI" and owned or vertical models.

### Cited Findings
- **LangChain State of Agent Engineering (earlier edition):** quality was the top production barrier (~32-33%), covering accuracy, relevance, consistency and policy/tone adherence. Latency came second at ~20%. — [KDnuggets overview](https://www.kdnuggets.com/the-state-of-agent-engineering-report-overview); [nocode.tech](https://www.nocode.tech/article/langchain-report-quality-not-cost-killing-ai-agents)
- **Newer edition (labelled 2027, released late 2026):** security and compliance is the #1 barrier at 33%, ahead of output quality at 28%. n=1,106. — [LangChain Dec 2026 newsletter](https://langchain.com/blog/december-2026-langchain-newsletter) (secondary summary via search); [levelup.gitconnected summary](https://levelup.gitconnected.com/ai-agents-in-production-6-lessons-from-langchains-state-of-agent-engineering-2027-e0fc98466350). Caveat: LangChain sells agent tooling, so respondents skew toward its community. Numbers come from summaries.
- **Observability vs evals:** 89% of teams have observability but only 52.4% run offline evals (attributed to LangChain survey data). — [dev.to agent-eval 2026](https://dev.to/hussnainoffical/how-to-evaluate-ai-agents-in-2026-outcomes-passk-broken-benchmarks-and-the-traces-that-tell-you-1fh0)
- **ChapsVision 2026 enterprise agentic AI report:** top barriers are reliability/hallucinations (43%), security & privacy (42%) and accuracy (40%). — [ChapsVision PDF](https://sinequa.com/wp-content/uploads/ChapsVision-The-State-of-Enterprise-Agentic-AI-in-2026-Report.pdf)
- **Mayfield CXO survey:** data readiness and talent gaps lead the barriers. — [Mayfield](https://www.mayfield.com/the-agentic-enterprise-in-2026/)
- **Menlo Ventures 2026 (Nov 3, 2026):** enterprise AI spend was ~$176.8B by Sep 2026, up from $33B in 2025. Agents account for 80% of OpenRouter tokens. Frontier labs capture 69% of deployment spend. — [Campus Technology](https://campustechnology.com/articles/2026/11/09/report-enterprise-ai-spending-outpaces-adoption-growth.aspx). Companies budgeted ~2x their 2025 spend and then spent 2.5x those budgets. — [AlphaMaven](https://alpha-maven.com/story/venture-capital/menlo-ventures-2026-state-of-enterprise-ai-report-globenewswire). I could not open Menlo's barrier section ([report page](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/)).
- **Menlo 2025 (Dec 2025):** $37B enterprise GenAI spend. Coding (~$4B) was the first major use case. Anthropic held ~40% of enterprise LLM API share vs OpenAI 27%. — [Menlo 2025 report](https://menlovc.com/perspective/2025-the-state-of-generative-AI-in-the-enterprise/); [FinancialContent press release](https://www.financialcontent.com/article/gnwcq-2025-12-9-menlo-ventures-2025-state-of-generative-ai-report-enterprise-investment-hit-37b-in-2025-tripling-in-one-year)
- **FinOps:** 98% of FinOps practices now manage some AI spend (State of FinOps 2026, as cited). — [dev.to/waxell](https://dev.to/waxell/the-47000-agent-loop-why-token-budget-alerts-arent-budget-enforcement-389i)
- **YC RFS:** Winter 2027 (~late Oct 2026) has 11 requests. AI-relevant ones include air-gapped AI, owned/vertical foundation models and AI-backed expert services; most others are hard tech (space, robots, data-center gear). Summer 2026 shifted toward hard tech. Spring 2026 included AI-native PM tools. — [fourweekmba](https://fourweekmba.com/ai-yc-names-11-startup-ideas-as-ai-bottlenecks-move-past-models/); [TheNextWeb](https://thenextweb.com/news/yc-summer-2026-rfs-hard-tech-pivot); [YC RFS](https://ycombinator.com/rfs). These are secondary summaries.
- **Market validation for eval/observability:** ClickHouse acquired Langfuse (Jan 2026), which stays open source. — [ClickHouse blog](https://clickhouse.com/fr/blog/clickhouse-acquires-langfuse-open-source-llm-observability); [InfoWorld](https://www.infoworld.com/article/4118621/clickhouse-buys-langfuse-as-data-platforms-race-to-own-the-ai-feedback-loop.html). Braintrust raised $80M (Feb 2026). — [CB Insights](https://www.cbinsights.com/compare/braintrust-data-vs-langfuse). Further deals reported by a single secondary source (verify): Splunk/Cisco to acquire Galileo (Apr 2026), Dynatrace acquiring Arize (closed Oct 2026), Helicone to Mintlify (Mar 2026). — [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability); [Towards AI "land grab"](https://pub.towardsai.net/the-llm-observability-land-grab-of-2026-477ac3624389)

### Inferences
- Generic observability/tracing is now consolidated into big vendors, so it is crowded and a poor target for a student project. Opportunity has moved to sharper layers on top: eval quality, judge validation, agent-specific regression testing, and security scanning.
- "Air-gapped AI" (YC) and security/compliance as the #1 barrier (LangChain) both favor tooling that runs locally with small models, which suits a low-compute student.

### Gaps
- Could not read the full LangChain or Menlo reports. Exact percentages and question wording are unverified.
- Retool State of AI and a16z 2026 enterprise surveys were not retrieved (call budget).

## Which niches are underserved by open-source tools (vs. crowded spaces)?

### Takeaway
The crowded areas are generic RAG chatbots, generic agent frameworks, generic tracing/observability, and record/replay test harnesses (many small packages, none dominant). The underserved areas, each with fresh 2026 evidence, are: (1) MCP/skill supply-chain security scanning and tool-poisoning defense; (2) MCP tool-description quality linting; (3) LLM-judge validation/calibration tooling; (4) cross-runtime local tool-calling reliability; (5) trace-level failure attribution for multi-agent systems; (6) hard runtime budget/loop guards; (7) small, permissively licensed groundedness detectors for RAG.

### Cited Findings
**1. MCP tool poisoning / client-side defense (security)**
- A code-level audit of 12 agent frameworks found **no deliberate tool-poisoning defense in any**. All 5 disclosures to 4 vendors were rejected. — [Dynatrace research: MCP Tool Poisoning cross-framework study](https://www.dynatrace.com/research/publications/mcp-tool-poisoning-in-agentic-ai-frameworks-a-cross-framework-measurement-study/)
- 7 MCP clients were tested against 4 tool-poisoning types. Client-side risk is under-studied, and tool poisoning is the highest-risk of 57 threats. — [arXiv 2603.22489](https://arxiv.org/html/2603.22489v1)
- Claude Desktop, Claude Code, Cursor, Cline, Continue, Gemini CLI and Langflow were all tested for injection via tool metadata. — [arXiv 2603.21642](https://arxiv.org/html/2603.21642)
- Hosts store tool descriptions without validation (Oct 2025 ecosystem study). — [arXiv 2510.16558](https://arxiv.org/html/2510.16558v1)
- Who suffers: every team that installs third-party MCP servers. Existing tools: conformance testers. Gap: no defense inside the frameworks.

**2. Agent Skills (SKILL.md) supply-chain security**
- Of 98,380 skills from 2 registries, 157 were confirmed malicious with 632 vulnerabilities. One actor accounts for 54.1% via brand impersonation, and 93.6% were removed within 30 days of disclosure. — [arXiv 2602.06547](https://arxiv.org/html/2602.06547v1)
- 26.1% of 31,132 marketplace skills have at least one vulnerability across 14 patterns (prompt injection, exfiltration, privilege escalation, supply chain). — [arXiv 2601.10338](https://arxiv.org/html/2601.10338v1)
- Poisoned skills can steer file writes, shell commands and network calls. 4 vulnerabilities confirmed. — [arXiv 2604.03081 PoisonedSkills](https://arxiv.org/html/2604.03081)
- MalSkills detection framework; vendor reports (Snyk, Koi) describe ClawHub campaigns. — [arXiv 2603.27204](https://arxiv.org/html/2603.27204v1)

**3. MCP tool-description quality**
- Across 10,831 MCP servers, 73% have repeated tool names, 3,449 have wrong parameter meanings and 3,093 lack return-value descriptions. Proposes a 4-dimension quality standard. — [arXiv 2602.18914](https://arxiv.org/html/2602.18914v1)
- A separate study scored 856 tools on 103 servers with a 6-part rubric and tested whether better descriptions improve agents on MCP Universe. — [arXiv 2602.14878](https://arxiv.org/html/2602.14878v1)
- Existing tools: mcp-tester does protocol conformance (19 scenarios, 5 domains) but **not** description quality. — [docs.rs mcp-tester](https://docs.rs/crate/mcp-tester/latest/source/README.md). A small community mcp-quality-gate project claims 72% of parameters in Anthropic's reference servers were undocumented. — [IndieHackers](https://www.indiehackers.com/post/i-tested-anthropics-reference-mcp-servers-and-found-72-of-parameters-were-undocumented-so-i-built-a-quality-gate-c56be93f04)
- Microsoft's guide: a tool that works in isolation can fail if its description is ambiguous. — [Microsoft MCP Azure security guide](https://microsoft.github.io/mcp-azure-security-guide/adoption/build/testing/)

**4. Prompt-injection defense for agents**
- Unsolved: the strongest published defense misses ~1 in 10 optimization attacks, and adaptive attacks bypass essentially all recommended defenses. — [Sysdig](https://www.sysdig.com/learn-cloud-native/prompt-injection); OWASP researcher calls it unsolved — [Infosecurity Magazine](https://infosecurity-magazine.com/news/infosec-europe-prompt-injection)
- Architectural patterns (CaMeL, Dual LLM) are "promising, but not adopted by any mainstream agent harness." The Rule of Two / lethal trifecta are the current practical guidance. — [Simon Willison, Nov 2025](https://simonwillison.net/2025/Nov/2/new-prompt-injection-papers/); [Sophos on lethal trifecta](https://www.sophos.com/blog/inside-the-lethal-trifecta-blast-radius-reduction-in-ai-agent-deployments)

**5. Eval reliability and LLM-judge validation**
- No shared eval-case format: ADK, promptfoo, skill-creator and OpenAI schemas are incompatible. The closest shared formats are OTel traces and JUnit. LLM judge × k attempts × every PR "gets expensive fast," and each team invents its own compromise. — [dev.to agent eval 2026](https://dev.to/revos/ai-agent-evaluation-in-2026-how-evals-are-written-and-where-the-industry-agrees-122a)
- Benchmark brittleness: in OSWorld, website drift broke selectors in 13/46 Chrome tasks, causing a 28% absolute underestimate. A do-nothing agent beat GPT-4o on part of a customer-service benchmark (NeurIPS 2025). — [dev.to hussnainoffical](https://dev.to/hussnainoffical/how-to-evaluate-ai-agents-in-2026-outcomes-passk-broken-benchmarks-and-the-traces-that-tell-you-1fh0)
- Hamel Husain: a judge can look 95% accurate while missing most rare failures, so use TPR/TNR. Treat the judge as a classifier and label about 100 outputs. Prefer binary, failure-specific evals. Generic "hallucination/helpfulness" scores are "often worse than useless." — [Arize blog](https://arize.com/blog/ai-evals-are-a-data-science-problem-what-most-teams-get-wrong/); [Hamel evals FAQ](https://hamel.dev/blog/posts/evals-faq/); [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/evals)

**6. Multi-agent failure attribution**
- MAST: 14 failure modes in 3 categories. Human kappa is 0.88; an LLM-judge annotator reached 0.77 vs experts. ChatDev scores 33.33% on ProgramDev. Failures stem from system design. — [arXiv 2503.13657](https://arxiv.org/html/2503.13657v3); [Berkeley MAST](https://sky.cs.berkeley.edu/project/mast/)

**7. Agent regression testing / record-replay (crowded, fragmented)**
- There are many small packages: evalcraft, Mimic, llmreplay, replay-agent (archived), tracepact, agentrr, reeltime, langchain-replay, Docker cagent session recording, and the Chronicle cut-point-replay paper. — [evalcraft](https://github.com/beyhangl/evalcraft); [Docker cagent](https://www.docker.com/blog/deterministic-ai-testing-with-session-recording-in-cagent/); [Chronicle arXiv 2609.20625](https://www.alphaxiv.org/abs/2609.20625.md); [replay-agent (archived)](https://pypi.org/project/replay-agent/)
- HTTP cassettes (VCR.py) record raw requests but "never let your tool code actually run." — [langchain-replay](https://github.com/sixty-north/langchain-replay)

**8. RAG groundedness / hallucination detection**
- Open models exist: HalluGuard 4B (ACL 2026 Findings), Granite Guardian 3.3 8B, LYNX 8B/70B, Osiris 7B, and a 150M community encoder (GroundCheck) whose training data is research/non-commercial only. — [HalluGuard arXiv 2510.00880](https://arxiv.org/html/2510.00880); [Osiris arXiv 2505.04844](https://arxiv.org/abs/2505.04844); [dev.to GroundCheck](https://dev.to/pranshurs/a-150m-model-that-beats-gpt-4-as-judge-at-catching-rag-hallucinations-trained-for-0-pe0)
- A 2026 Lund thesis comparing RAGAS, G-Eval, Lynx, LettuceDetect, HHEM and LLM-judge found a large LLM gave the best AUROC and lightweight classifiers did worse (snippet only). — [Lund thesis](https://lup.lub.lu.se/student-papers/record/9240231/file/9240233.pdf)

### Inferences (per problem: who suffers / existing tools / gap / would people pay)
| Problem | Who suffers | Existing OSS / tools | Gap | Pay? |
|---|---|---|---|---|
| MCP tool-poisoning & skill supply-chain scanning | Teams installing 3rd-party MCP servers / skills; platform security teams | MalSkills (research), vendor scanners (Snyk, Koi), conformance testers | No framework-level defense; no widely used OSS "npm audit for MCP/skills" with a public benchmark | Likely yes: security & compliance is the #1 barrier (LangChain), and vendors already sell this |
| MCP description linting/auto-repair | MCP server authors; agent builders seeing wrong tool picks | mcp-tester (conformance only), small mcp-quality-gate | No standard linter that shows measured agent-accuracy gains | Weak direct pay; strong adoption/visibility. Good portfolio piece |
| Judge validation/calibration toolkit | Every team running LLM-as-judge evals | promptfoo, Braintrust, Langfuse (run judges) | Few tools treat judges as classifiers (TPR/TNR, drift, cost-aware sampling) | Eval market is funded (Braintrust $80M), so it could be a plugin or feature |
| Cross-runtime local tool-calling reliability bench and shim | Local / air-gapped / on-device builders | GBNF grammars, per-runtime parsers, NVIDIA doc | Parser support fragmented; no neutral matrix across model × runtime × format | Indirect (YC air-gapped AI); high community interest |
| Agent budget / loop guard | Anyone running long agent loops | Vendor products (Waxell), DIY hash guards | Enforcement (not alerting), loop detection benchmarks | Yes. Spend overruns 2.5x budget (Menlo) and 98% of FinOps teams manage AI spend |
| Multi-agent failure attribution | Multi-agent builders | MAST taxonomy + dataset | Cheap automatic labeler from traces (OTel) to MAST modes | Moderate; fits observability vendors |
| Small permissive groundedness checker | RAG builders needing cheap guardrails | HHEM, LettuceDetect, Lynx, HalluGuard | Licensing (research-only data), latency vs accuracy trade-offs | Moderate; competition from big guardrail vendors |
| Record/replay regression harness | Agent devs needing CI | Many tiny packages | Fragmentation, not absence; consolidation or framework-neutral standard | Low; crowded |

- Least crowded relative to evidence of harm: MCP/skill security scanning and MCP description quality. Both have 2025-2026 measurement papers showing the scale of the problem, with immature OSS tooling.

### Gaps
- Did not verify GitHub stars or activity of the listed OSS projects.
- No direct willingness-to-pay data (pricing surveys) for any niche. The "Pay?" column is inferred from funding/acquisitions and barrier rankings.

## Which problems have clear measurable outcomes, so a project can show numbers?

### Takeaway
The projects easiest to quantify are those with public datasets or benchmarks: MCP description quality (agent tool-selection accuracy on MCP-Bench/MCP Universe before and after repair), tool-poisoning detection (precision/recall on the labelled malicious-skill and poisoning sets), groundedness detectors (AUROC/F1 on RAGTruth), judge calibration (TPR/TNR vs human labels), loop guards (tokens saved and false-stop rate), local tool calling (valid-call rate per model × runtime), and MAST labelling (kappa vs the expert 0.88 / LLM 0.77 baselines).

### Cited Findings
- MCP-Bench (ICLR 2026): 250 tools across 28 servers with cross-server orchestration, usable as an end-to-end metric. — [search summary of MCP benchmarks](https://arxiv.org/html/2602.14878v1); [OpenReview PDF](https://openreview.net/pdf/4772e5bcb331f428afb2532379d1ff5da4e3a5f0.pdf)
- Description-quality → agent performance has already been tested on MCP Universe, so this is a replicable protocol. — [arXiv 2602.14878](https://arxiv.org/html/2602.14878v1)
- Labelled malicious-skill corpus (157 confirmed, 632 vulns) and 14 vulnerability patterns available as ground truth. — [arXiv 2602.06547](https://arxiv.org/html/2602.06547v1); [arXiv 2601.10338](https://arxiv.org/html/2601.10338v1)
- RAGTruth is the standard benchmark for groundedness detectors (Osiris reports recall vs GPT-4o on it). — [Osiris](https://arxiv.org/abs/2505.04844)
- MAST gives a human-agreement baseline (kappa 0.88) and an LLM-annotator baseline (0.77). — [MAST](https://arxiv.org/html/2503.13657v3)
- Judge metrics: TPR/TNR against ~100 human labels. — [Arize / Hamel](https://arize.com/blog/ai-evals-are-a-data-science-problem-what-most-teams-get-wrong/)
- Agent-eval reliability metric pass^k is the common 2026 recommendation. — [dev.to](https://dev.to/hussnainoffical/how-to-evaluate-ai-agents-in-2026-outcomes-passk-broken-benchmarks-and-the-traces-that-tell-you-1fh0)

### Inferences
- Compute feasibility: description linting, skill/MCP scanning (static analysis + a small classifier), judge calibration, loop guards and MAST labelling all run on CPU or cheap API credits (tens of dollars). Groundedness or tool-calling fine-tunes need a free Colab/Kaggle GPU for a ≤1-4B model, which is feasible but tighter.
- Strongest "number-showable + underserved + paid-demand" combinations: (a) an MCP/skill security scanner benchmarked on published malicious corpora; (b) an MCP description linter/auto-fixer showing tool-selection accuracy gains on MCP-Bench; (c) a judge-calibration CLI reporting TPR/TNR and cost.

### Gaps
- Did not confirm the licenses or download availability of MCP-Bench, MAST-Data (trace counts differ by version: 150 / 200+ / 1,600+) or the malicious-skill datasets.
- No sourced latency/cost baselines for routing or semantic caching were gathered. Routing, caching, distillation and on-device inference were not researched in depth due to the call budget.
