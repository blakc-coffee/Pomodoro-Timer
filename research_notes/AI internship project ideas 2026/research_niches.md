# Research niches for a student with limited compute (late 2025 to Dec 2026)

Notes on method: about 15 searches and fetches. Several primary sources could NOT be fetched because their hosts are blocked in this session's network (alignment.anthropic.com, matsprogram.org, lesswrong.com). Claims about those sources come only from search-result snippets and are marked. The list of project directions (Q1 below) is the main deliverable. Each direction gives the open question, why it matters, skills and compute, how to measure it, and prior work.

## Q1: Which 8-12 project directions are specific, feasible and novel, and what does each involve?

### Takeaway
The best student niches in 2026 sit where labs have **named an open problem** and the **work runs on open models of 0.5B to 9B parameters**. The strongest are: probe-vs-SAE baselines, eval-awareness probing and steering, CoT monitorability on small reasoning models, LLM-judge reliability (especially for non-English and Indic content), sycophancy and reward-hacking measurement, GRPO on narrow verifiable tasks, RL environments on the Verifiers/Environments Hub stack, and Indic-specific work on tokenizers, quantization and benchmarks. Pure SAE architecture work and frontier-scale agent evals are poor fits. The first is heavily crowded and its value is contested; the second needs too much compute.

### Cited Findings (by direction)

**D1. Pragmatic interpretability: do probes beat SAEs on a safety-relevant task? (VERIFIED as a live question)**
- Across 113 probing datasets on Gemma-2-9B and Llama-3.1-8B, SAE-based probes trailed logistic regression on average in every difficult regime. SAE+baseline ensembles did not reliably beat baseline-only ensembles — [arXiv 2502.16681](https://arxiv.org/html/2502.16681v1)
- AxBench: simple baselines outperform SAEs for steering on Gemma-2 — [arXiv 2501.17148](https://export.arxiv.org/pdf/2501.17148)
- Feature absorption: Gemma Scope SAE latents significantly underperform linear probes on feature detection — [arXiv 2409.14507](https://arxiv.org/pdf/2409.14507v4)
- Probes generalize differently from SAEs on answerability: residual probes win in-domain, but generalization results are mixed — [arXiv 2502.19964](https://arxiv.org/html/2502.19964v1)
- The Google DeepMind mech interp team (Nanda et al.) pivoted to "pragmatic interpretability", meaning proxy-task-driven work, around Dec 2025. Probes are framed as cheap monitors. (Search snippets only; LessWrong was blocked.) — [LessWrong post](https://www.lesswrong.com/posts/StENzDcD3kpfGJssR/a-pragmatic-vision-for-interpretability); [FAR.AI talk](https://far.ai/events/sessions/neel-nanda-our-pivot-to-pragmatic-interpretability)
- Nanda's MATS profile, per a search snippet: he has been "more pessimistic about ambitious mechanistic interpretability" since mid-2024 and works more on "model biology" — [MATS stream page](https://www.matsprogram.org/stream/nanda-10-90247)
- Counterpoint: critics argue the pragmatic framing can crowd out understanding and Goodhart on proxies — [Pragmatic Interpretability Trap](https://yogesh.bearblog.dev/pragmatic-interp-trap/)
- *Project:* pick an under-tested proxy task (e.g. detecting deception or sandbagging, or harmful intent in a non-English language). Compare linear probes, SAE-latent probes and attention probes on Gemma-2-2B or Qwen 1.5B to 7B, using an out-of-distribution test split. *Compute:* free Colab T4 or Kaggle P100 for 2B models; caching activations is cheap. *Metric:* AUROC, in-distribution vs OOD. *Gap a student can fill:* most of these comparisons are English-only (inference, not verified).

**D2. Evaluation awareness: probing and steering in small open models (VERIFIED as active)**
- Evaluation awareness, measured with linear probes on 15 open models from 0.27B to 70B, scales as a power law with size. Qwen was excluded as anomalous — [arXiv 2509.13333](https://arxiv.org/html/2509.13333v1)
- Test-awareness steering via linear probes in reasoning models changes harmful-task compliance. Steering toward "unaware" roughly doubled harmful execution for Qwen3. Code is public — [arXiv 2505.14617](https://arxiv.org/html/2505.14617v3) (code: github.com/microsoft/Test_Awareness_Steering)
- An ICML 2026 paper finds near-zero *verbalized* eval awareness in most open models on agentic misalignment scenarios. It tests 9 contrastive steering strategies on Kimi-K2.5 — [ICML 2026 listing](https://icml.cc/virtual/2026/76932)
- Search snippet: subtracting an eval-awareness vector from Claude Sonnet 4.5's activations changed a misalignment score from 0% to 8% — summarized in [LessWrong commentary](https://www.lesswrong.com/posts/fLrn5tSs8wMznFi3X/balancing-rigor-and-utility-a-review-of-a-pragmatic-vision) (unverified, snippet only)
- *Project:* replicate the probe on Qwen3-1.7B or 4B (the scaling paper left Qwen out) and test whether the probe direction transfers across prompt languages or formats. *Compute:* a single consumer GPU. *Metric:* probe AUROC, and the change in behavior under steering.

**D3. Chain-of-thought monitorability and faithfulness on small reasoning models (VERIFIED as a named lab priority)**
- A multi-lab position paper (Korbak, Balesni et al.) says CoT monitorability is "new and fragile" and asks developers to track how training affects it — [arXiv 2507.11473](https://arxiv.org/abs/2507.11473)
- A pragmatic measure of monitorability based on legibility and coverage (Emmons, Shah et al.) — [arXiv 2510.23966](https://arxiv.org/pdf/2510.23966)
- A safety-case roadmap that names neuralese and encoded reasoning as the threats — [arXiv 2510.19476](https://arxiv.org/pdf/2510.19476)
- A NeurIPS 2026 poster argues that faithfulness ≠ monitorability, and proposes reporting each property separately — [NeurIPS 2026](https://neurips.cc/virtual/2026/poster/140099)
- No small-model-specific work turned up in search (a gap and an opportunity).
- *Project:* GRPO-train a small model (Qwen 0.5B to 1.5B) with and without a length or CoT penalty. Measure how its legibility and coverage scores (per 2510.23966) and a weak monitor's catch rate change. *Compute:* roughly $20-50 of rented A100 time, or a long Colab run. *Metric:* monitor recall at a fixed false-positive rate, before and after training.

**D4. LLM-as-judge reliability, especially multilingual and Indic (VERIFIED as active; the Indic angle is unverified as a gap)**
- Scoring-based judges are under-studied compared with pairwise judges. Even advanced LLMs show substantial scoring bias and self-bias; rubric order and the choice of reference answer matter — [arXiv 2506.22316](https://arxiv.org/html/2506.22316v3)
- Position bias is "not due to random chance" and varies across judges and tasks — [arXiv 2406.07791](https://arxiv.org/abs/2406.07791v9)
- An April 2026 benchmark of 9 debiasing strategies x 5 judges found that style bias is the largest effect and position bias is small (≤ about 0.04) — [arXiv 2604.23178](https://arxiv.org/html/2604.23178)
- AACL 2026: judge reliability varies by item, and position bias imposes an accuracy ceiling — [ACL Anthology](https://aclanthology.org/2026.aacl-long.207.pdf)
- *Project:* run a judge-reliability audit for Hindi or Tamil, or code-mixed (Hinglish) outputs. Measure position, verbosity, script (Devanagari vs romanized) and language bias, using cheap API judges plus small open judges. *Compute:* about $20-50 in API credits, or open judges on Kaggle. *Metric:* flip rate under swaps, and agreement with a small human-labelled set (Cohen's kappa).

**D5. Sycophancy and reward-hacking measurement (VERIFIED as active; benchmarks are fragmented)**
- RH-Detect: a unified reward-hacking detection benchmark of about 92.8k rows from 11 datasets, where sycophancy appears only as multiple-choice — [arXiv 2610.10947](https://arxiv.org/pdf/2610.10947)
- A 2026 survey describes the "Beacon" sycophancy benchmark: sycophancy splits into linguistic and affective sub-biases, and larger models are more sycophantic (secondhand via the survey) — [arXiv 2604.13602](https://arxiv.org/pdf/2604.13602)
- Adversarial Reward Auditing measures sycophancy on Llama-3.1-8B and Qwen-2.5-7B — [arXiv 2602.01750](https://arxiv.org/pdf/2602.01750)
- Anthropic open-sourced a replication of a reward-model-sycophancy "model organism" in Dec 2025 as an auditing testbed (snippet only; host blocked) — [Anthropic Alignment blog](https://alignment.anthropic.com/2025/auditing-mo-replication)
- Simple synthetic data reduces sycophancy (Wei et al. 2023, foundational) — [arXiv 2308.03958](https://arxiv.org/pdf/2308.03958)
- *Project:* (a) a multi-turn or open-ended sycophancy eval, since the existing ones lean multiple-choice; or (b) induce reward hacking in a small GRPO run with a gameable reward, then test whether a linear probe or CoT monitor detects it (this combines D1, D3 and D6). *Metric:* sycophancy rate, and detection AUROC.

**D6. GRPO / RLVR on a narrow, verifiable task with a small model (VERIFIED as feasible; mind the caveats)**
- An RL-for-small-LLMs study trained a 1.5B model on 4 A40s in 24 hours, at a lowest cost of about $42 — [arXiv 2503.16219](https://arxiv.org/html/2503.16219v2)
- willccbb's GRPO gist: one user reports Qwen2.5-0.5B-Instruct running on a free Colab T4 at about 13 h/epoch. Others got near 0% accuracy from format non-conformance — [GitHub gist](https://gist.github.com/willccbb/4676755236bb08cab5f4e54a0475d6fb)
- A Groningen thesis found GRPO hurt a 0.5B model on GSM8K (capacity limits), while math-specialized 1.5B models improved — [thesis PDF](https://fse.studenttheses.ub.rug.nl/36470/1/bAI2025SteringaQE.pdf)
- A UCLA thesis used GRPO with LoRA on Qwen2.5-1.5B for multi-digit multiplication on a single Colab A100: big gains, but mid-training instability — [eScholarship](https://escholarship.org/content/qt5xj0h9xd/qt5xj0h9xd.pdf)
- *Project:* pick a narrow verifiable domain without an existing RL recipe, e.g. Indic transliteration, unit-conversion word problems in Hindi, or regex/SQL synthesis. Run ablations on reward shaping or curriculum. *Novelty comes from the ablation and the analysis, not from "I ran GRPO".* *Metric:* pass@1 and pass@k against SFT and base, plus training stability curves.

**D7. Build an RL environment or eval on the open Verifiers / Environments Hub stack (VERIFIED)**
- Verifiers (PrimeIntellect, created by Will Brown) is a library for RL environments that also serve as evals and synthetic data pipelines. Environments are shared on the Environments Hub and can be used directly in prime-rl training — [GitHub](https://github.com/PrimeIntellect-ai/verifiers)
- An HF blog says a market for proprietary environments is emerging, and argues for open ones — [HF blog](https://huggingface.co/blog/anakin87/environments-hub)
- INTELLECT-3 technical report (trained using such environments) — [arXiv 2512.16144](https://arxiv.org/pdf/2512.16144)
- *Project:* publish one well-designed environment for an under-measured capability, e.g. Indic government-form filling, multi-step tool use over Indian railway or UPI-style mock APIs, or reading regional-language documents. Baseline 5-10 models on it. *Compute:* mostly API or inference calls, about $20-50. *Deliverable:* a Hub listing, a leaderboard table, and a reward-hackability analysis.

**D8. Indic tokenization: efficiency and its downstream cost (VERIFIED as active and India-specific)**
- Popular tokenizers reach fertility as high as 10.5 tokens/word (LLaMA-4 on Odia). IndicSuperTokenizer / MUTANT (Krutrim) claims large fertility gains — [arXiv 2511.03237](https://arxiv.org/html/2511.03237v1)
- An evaluation across all 22 scheduled languages found the SUTRA tokenizer best in 14 — [arXiv 2411.12240](https://arxiv.org/html/2411.12240v2)
- Newer 2026 papers on morphology-aware (BHARATI) and script-aware (AdaptTok-Indic) tokenizers exist; their IDs look unusual, so verify before citing — [arXiv 2607.23319](https://arxiv.org/pdf/2607.23319); [arXiv 2610.33017](https://arxiv.org/pdf/2610.33017)
- *Inference:* fertility work is now crowded. The less-studied piece is the **downstream** link: does lower fertility actually improve accuracy, cost or latency per language? Another option is vocabulary extension plus a small continued-pretraining run on a 0.5B to 1B model. *Metric:* fertility, bytes-per-token, and downstream accuracy on MILU or IndicGenBench subsets, plus inference cost in rupees per 1k words.

**D9. Inference optimization × low-resource languages: quantization and speculative decoding (VERIFIED gap for spec decoding)**
- PTQ (AWQ, BnB, GGUF, AutoRound) across 55 languages: 4-bit is mostly fine for high-resource languages, but low-resource Indic languages "start lower and incur the steepest drops", worst at 2-bit — [arXiv 2508.20893](https://arxiv.org/abs/2508.20893)
- The calibration-set language matters: multilingual or target-language calibration improves quantized multilingual LLMs — [arXiv 2601.18306](https://arxiv.org/html/2601.18306v1)
- Compression benchmarking across Arabic, English and Indic languages — [arXiv 2507.19699](https://arxiv.org/abs/2507.19699v1)
- The search found **no** work on speculative-decoding acceptance rates for Indic languages (possible gap, not confirmed absent).
- *Project:* measure draft-model acceptance rate and speedup by language (Hindi, Tamil, Odia vs English) for a Qwen or Llama draft/target pair. Then test whether an Indic-fine-tuned draft model, or an Indic calibration set for AWQ, closes the gap. *Compute:* a single T4 or L4 is enough for 0.5B-8B models. *Metric:* tokens/s, acceptance rate, chrF/accuracy deltas.

**D10. Indic evaluation benchmark for an under-measured capability (VERIFIED gap: no common standard)**
- MILU covers 11 languages and 42 subjects using log-likelihood scoring. The authors note this may differ from generation/CoT results, and compute limits excluded the larger models — [arXiv 2411.02538](https://arxiv.org/pdf/2411.02538)
- IndicGenBench covers 29 languages and finds a significant English–Indic gap — [arXiv 2404.16816](https://www.arxiv.org/pdf/2404.16816)
- A 2026 review: "no single Indic benchmark has achieved broad adoption" across Indian model developers. Sarvam-30B reports IndiVibe and MILU, Sarvam-105B only IndiVibe, Krutrim-2 uses BharatBench — [arXiv 2608.11891](https://arxiv.org/pdf/2608.11891)
- IndicIFEval (AI4Bharat, Feb 2026) targets instruction-following in 14 languages (per search snippet) — [arXiv 2602.22125](https://arxiv.org/pdf/2602.22125)
- *Project:* a small (300-1000 item), carefully validated benchmark for a gap such as Indic safety refusals, code-mixed reasoning, sycophancy in Hindi, or tool-use in Indic languages. Include a contamination check and a human-agreement study.

**D11. Eval methodology / time-horizon style measurement (VERIFIED: METR lists limitations)**
- METR's Jan 2026 note: time-horizon CIs are wide (Opus 4.5's 50% horizon spans about 1h49m to 20h). Human baseline conventions can shift horizons more than 1.25x, horizons depend on the domain, and the task distribution is ill-defined — [METR note](https://metr.org/notes/2026-01-22-time-horizon-limitations/)
- Original paper: 50% horizon doubling about every 7 months on 170 tasks — [arXiv 2503.14499](https://arxiv.org/html/2503.14499v1)
- In Nov 2026 METR said it is moving away from time horizon as its main risk metric, toward multiple score thresholds per task — [METR blog](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Epoch AI tracks METR horizons as a benchmark — [Epoch](https://epoch.ai/benchmarks/metr-time-horizons)
- *Project:* apply the time-horizon method to a new, small domain (e.g. data-cleaning tasks or Indic-language tasks) with your own human baselines, and quantify how sensitive the result is to baseline conventions. Mostly API cost.

**D12 (merged / rejected items)**
- *Synthetic data quality* and *on-device/edge models*: not researched in depth here (tool budget). Treat as unverified. Edge work is folded into D9.
- *Pure SAE architecture improvements*: weak fit. SAEBench authors note newer architectures do not consistently improve downstream tasks (secondhand) — [LessWrong](https://www.lesswrong.com/posts/osNKnwiJWHxDYvQTD/takeaways-from-our-recent-work-on-sae-probing). The area is crowded and its value is contested (see D1).

### Inferences
- The highest-signal projects **combine two directions**. Examples: D6+D3+D5 (train a small model with GRPO and a gameable reward, then measure whether probes or CoT monitors catch the hacking), D4+D10 (Indic judge reliability), and D9+D8 (Indic quantization and speculative decoding). Combinations are less crowded and show breadth.
- Indic framing gives novelty in almost every direction, because most safety, interp and judge studies are English-only.

### Gaps
- Exact wording of Anthropic's "Recommended Directions for AI Safety Research" (2025) could not be fetched (alignment.anthropic.com blocked).
- No information on synthetic-data-quality or on-device-model open problems was gathered.

## Q2: Which open problems do labs and orgs explicitly list (2025-2026)?

### Takeaway
Named priorities overlap heavily: scalable oversight, AI control, model organisms, interpretability, CoT monitorability, eval science and model welfare. DeepMind's interp team now pushes pragmatic, probe-first work. METR publicly lists the limitations of its own metric.

### Cited Findings
- Anthropic Fellows (2026) safety areas: scalable oversight, adversarial robustness and AI control, model organisms, mechanistic interpretability, AI security and model welfare. The program has expanded into security, ML systems, RL and economics/policy tracks. About $3,850/week stipend plus compute, and over 80% of past fellows produced papers (search summary) — [Anthropic Alignment blog](https://alignment.anthropic.com/2025/anthropic-fellows-program-2026); [Builtin](https://builtin.com/articles/anthropic-fellows-program)
- Applications for 2027 fellowships opened in Oct 2026 (headline only) — [Business Today](https://www.businesstoday.in/technology/story/anthropic-opens-applications-for-2027-stem-conceptual-reasoning-fellowships-how-to-apply-562044-2026-10-16)
- Multi-author "Open Problems in Mechanistic Interpretability" (Jan 2025, Nanda co-author) — [arXiv 2501.16496](https://arxiv.org/abs/2501.16496)
- GDM pragmatic interpretability pivot (Dec 2025) — [LessWrong](https://www.lesswrong.com/posts/StENzDcD3kpfGJssR/a-pragmatic-vision-for-interpretability)
- CoT monitorability position paper (multi-lab) — [arXiv 2507.11473](https://arxiv.org/abs/2507.11473)
- METR's time-horizon limitations — [METR](https://metr.org/notes/2026-01-22-time-horizon-limitations/)

### Inferences
- Anthropic's "model organisms" and "AI control" themes map well onto D5 and D6 at small scale.

### Gaps
- OpenAI and DeepMind official "open problems" lists, and the full MATS 2026 project lists, were not retrieved (MATS host blocked; no OpenAI list found).

## Q3: What is doable on free Colab/Kaggle or about $50, and what deliverable convinces?

### Takeaway
Probing and steering on models of 9B or smaller, judge audits, benchmark building, quantization and speculative-decoding measurement all fit in a free GPU or about $50. GRPO is feasible at 0.5B-1.5B, but expect format and instability problems. About $42 bought a 1.5B RL run in published work.

### Cited Findings
- About $42 for a 1.5B RL reasoning run (4xA40, 24 h) — [arXiv 2503.16219](https://arxiv.org/html/2503.16219v2)
- 0.5B GRPO on a free T4 takes about 13 h/epoch; format issues cause near-zero accuracy for some users — [gist](https://gist.github.com/willccbb/4676755236bb08cab5f4e54a0475d6fb)
- Gemma-2 2B/9B and Llama-3.1-8B are the standard probing testbeds in the SAE-vs-probe literature — [arXiv 2502.16681](https://arxiv.org/html/2502.16681v1)

### Inferences
- A convincing deliverable has five parts: (1) a public repo with one-command reproduction; (2) a results table against strong baselines (e.g. logistic regression for probes, SFT for GRPO), with confidence intervals across 3+ seeds; (3) at least one ablation and one negative result; (4) a 4-8 page arXiv-style writeup or a LessWrong/blog post; (5) released artifacts, such as a dataset on HF, an Environments Hub listing, or probe weights.

### Gaps
- No verified current free-tier GPU quotas for Colab and Kaggle were gathered.

## Q4: India-specific opportunities

### Takeaway
There are real, documented gaps. Indic languages suffer more from quantization, tokenizer fertility is uneven, and no Indic benchmark is a shared standard. Indian labs (Sarvam, Krutrim, BharatGen, AI4Bharat) each report different benchmarks.

### Cited Findings
- No common Indic benchmark standard; Sarvam, Krutrim and PARAM report different suites — [arXiv 2608.11891](https://arxiv.org/pdf/2608.11891)
- Steepest quantization drops for low-resource Indic languages — [arXiv 2508.20893](https://arxiv.org/abs/2508.20893)
- Tokenizer fertility up to 10.5 for Odia on LLaMA-4 — [arXiv 2511.03237](https://arxiv.org/html/2511.03237v1)
- AI4Bharat's MILU and IndicIFEval are the natural benchmarks to build on — [MILU](https://arxiv.org/pdf/2411.02538); [IndicIFEval](https://arxiv.org/pdf/2602.22125)

### Inferences
- Unique angles include Indic judge bias (D4), Indic speculative decoding (D9), Indic sycophancy and safety evals (D5, D10), and cross-lingual transfer of safety probes (D1, D2). Each one is "a known problem × an under-served language set". That gives clear novelty without needing frontier compute.

### Gaps
- Sarvam's and AI4Bharat's own stated research wishlists or internship priorities were not found.
