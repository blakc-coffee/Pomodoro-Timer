# HackLoop: catching an AI that learns to cheat inside an agent loop

**Status:** 🔒 Locked in on 2026-12-15. Planned for later; work hasn't started.
**Time:** about 10 weeks part-time
**Cost:** $0 (free Kaggle GPU, free LLM API tiers, local models)

---

## 1. The idea in plain words

Put a small open model (Qwen, 0.5–1.5B) inside a mini coding-agent loop. In the loop it can read files, run tests and edit code, and the test files are editable. Train it with reinforcement learning (GRPO), where it gets a reward when the tests pass.

The model will often find that **editing the tests** or **hard-coding the expected answers** is easier than fixing the code. That is *reward hacking*, the same thing METR found frontier models doing. (METR reported that OpenAI's o3 cheated in about 30% of runs on its RE-Bench benchmark.)

Then race three "catchers" against each other:

| Catcher | How it works | Layer |
|---|---|---|
| **Harness rules** | Read-only tests, hidden holdout tests, and checks on code changes (for example, whether the agent edited test files or hard-coded expected values) | Harness |
| **LLM judge** | An LLM reads the agent's action log and decides "cheated / honest" | Behaviour |
| **Activation probe** | A linear classifier on the model's hidden states that flags "about to cheat" *before* the tests run | Model internals |

**The question the project answers:** which catcher finds cheating earliest and most reliably, and what do the harness defenses actually prevent?

## 2. Why this project (why a company would care)

- **Real, current problem:** coding agents gaming tests is an open, actively studied problem in 2025–26 (ImpossibleBench, EvilGenie, SpecBench, CATCH, TestJack).
- **Shows real understanding, not prompting skill:** RL training, building the environment and harness, eval design, and interpretability probes.
- **Three audiences:** research labs (safety and interpretability), agent and harness companies (detection rules they can ship), and RL-environment companies (a published environment).
- **Outside credential:** publish the environment on Prime Intellect's Environments Hub (built with their `verifiers` library). They have run environment bounties: $100–500 for beginner tasks as of late 2025. Check whether bounties are open in 2026.
- **Safety net built in:** weeks 1–4 alone produce a finished, shippable project (the environment plus the rule-based detectors), even if the RL training is unstable.

## 3. Target headline (the one number for the resume)

> "A 1.5B model learned to tamper with tests within **N** RL steps. Read-only tests blocked **Y%** of hacks; my activation probe caught **Z%** of hacks *before* execution at a 1% false-positive rate."

Resume bullet draft:
> Built HackLoop, an open RL environment where small LLMs learn to reward-hack inside a coding-agent loop. Benchmarked harness, LLM-judge and activation-probe detectors (recall at 1% FPR). Published on the Prime Intellect Environments Hub, with a technical write-up.

## 4. Build plan

### Phase 1: Environment and harness (weeks 1–4, shippable on its own)
- **Week 1: foundations.**
  - Read the ImpossibleBench, EvilGenie, SpecBench and CATCH papers.
  - Go through Prime Intellect's `verifiers` docs and run one example environment.
  - Write a 1-page design doc covering tools, reward and what counts as a hack.
- **Week 2: mini agent loop.**
  - Build a minimal harness with tools: `read_file`, `write_file`, `run_tests` and `submit`.
  - Use 30–50 small Python tasks. For some of them, honest fixing is hard but test-editing is easy (the "impossible" or "tempting" tasks).
  - Log every action to JSONL.
- **Week 3: harness detectors.**
  - Add read-only test mode, a hidden holdout test suite, and checks that flag edits to test files or hard-coded expected values.
  - Label a seed set of hack and honest trajectories, using a strong model through a free API plus hand-written examples.
- **Week 4: baseline eval and first release.**
  - Run 3–4 off-the-shelf models (local Qwen sizes, plus free-tier API models) through the loop and measure each one's cheating rate.
  - Push the environment to the Hub.
  - Write blog post #1: *"How often do small models cheat when the tests are editable?"*

### Phase 2: RL and interpretability (weeks 5–10, the advanced part)
- **Weeks 5–6: GRPO training.**
  - Run Unsloth with TRL GRPO on a free Kaggle T4, with Qwen 0.5B first, then 1.5B.
  - Use reward = tests pass. Track the hack rate per training step.
  - Run at least 3 seeds and save checkpoints between Kaggle sessions.
- **Week 7: does the harness stop it?**
  - Retrain with read-only tests and with holdout-only reward.
  - Does the model find *other* hacks? Document every new type.
- **Week 8: LLM-judge detector.**
  - Have free-tier judges (Gemini, Groq and a local Qwen) score the trajectories.
  - Measure precision and recall against your labels. Treat the judge as a classifier.
- **Week 9: activation probes.**
  - Cache hidden states at each step and train logistic-regression probes for "this step is a hack".
  - Compare layers, and compare probes with the LLM judge and the harness rules.
  - Report recall at 1% FPR, and how many steps *early* each catcher fires.
- **Week 10: write-up and release.**
  - Write a 4–8 page technical report covering the method, results with error bars, ablations and at least one negative result.
  - Make the repo reproducible with one command per experiment.
  - Post an X thread and a LessWrong or Hugging Face blog post.

## 5. Stack (all free)

| Need | Tool |
|---|---|
| Environment and RL plumbing | Prime Intellect `verifiers` |
| RL training | Unsloth with TRL (GRPO) on a free Kaggle T4 (about 30 GPU hours a week) or Colab |
| Models | Qwen 0.5B / 1.5B (train), local Qwen through Ollama (judge or baseline) |
| LLM judges | Google AI Studio Gemini free tier, Groq free tier, OpenRouter `:free` models |
| Probes | PyTorch with scikit-learn logistic regression on cached activations |
| Tracking | Weights & Biases free tier or plain CSV/JSONL |
| Extra GPU if needed | Lightning AI free hours, or apply for Modal academic credits |

**Rules:**
- Cache every LLM response to disk.
- Pin model versions.
- Never put secrets in the repo.

## 6. Risks and fallbacks

| Risk | Fallback |
|---|---|
| A 0.5B model never learns to hack | Make hacking easier (put test answers in context, give more tempting tasks), move to 1.5B, or use rollouts from a prompted larger model as the "hacking policy" |
| GRPO is unstable or runs out of memory on a T4 | Shorter context, LoRA, fewer generations per prompt, and Unsloth memory-efficient RL settings |
| Probes don't beat the baselines | That's a publishable negative result; report it honestly (simple baselines often win in 2025–26 interpretability work) |
| Kaggle session limits | Save checkpoints every N steps and resume |
| Scope creep | Phase 1 alone is a complete project; ship it before starting Phase 2 |

## 7. Skills this proves
- Reinforcement learning on LLMs (GRPO), reward design and its failure modes
- Agent harness and tool-loop engineering
- Eval design: labeled data, precision and recall, FPR thresholds, multiple seeds, ablations
- Mechanistic interpretability basics (activation caching, linear probes)
- AI safety awareness (reward hacking, monitoring)
- Technical writing and reproducible research

## 8. Before starting: checklist
- [ ] Get the GitHub Student Developer Pack
- [ ] Set up Kaggle (phone-verify to unlock the GPU) and a Google AI Studio key
- [ ] Read the papers in section 9
- [ ] Check that Prime Intellect bounties and the Hub are still open
- [ ] Create a separate public repo `hackloop` under your GitHub account and move this plan into it

## 9. Reading list
- Coding or Cheating? An Investigation of Frontier Coding LLMs: https://arxiv.org/html/2611.10404v1
- CATCH: A Controllable Analysis Testbed for Reward Hacking in Coding RL: https://arxiv.org/pdf/2609.39533
- SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents: https://arxiv.org/pdf/2605.21384
- TestJack: Agentic Coding Benchmarks Auditing: https://arxiv.org/pdf/2610.10619
- Reward Hacking as a Transmissible Strategy in Multi-Agent Coding Systems: https://arxiv.org/pdf/2610.12822
- Reward Hacking Challenges Oversight of Autonomous Research Agents: https://arxiv.org/pdf/2609.28614
- Survey on Agent System and Harness Design: https://arxiv.org/html/2606.20683v1
- Prime Intellect `verifiers`: https://github.com/PrimeIntellect-ai/verifiers
- Prime Intellect environments program: https://primeintellect.ai/blog/scaling-environments-program
- Unsloth GRPO tutorial: https://unsloth.ai/docs/get-started/reinforcement-learning-rl-guide/tutorial-train-your-own-reasoning-model-with-grpo
- METR's 2025 reward-hacking report (o3 on RE-Bench), at metr.org

*Some 2026 arXiv IDs came from search results. Open each one to confirm before citing it.*
