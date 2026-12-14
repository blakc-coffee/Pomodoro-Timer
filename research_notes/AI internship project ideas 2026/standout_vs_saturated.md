# Standout vs. Saturated Student AI Projects (2024-2026)

Research note: WebFetch was blocked for most hosts in this session (36kr.com, dwarkesh.com, huyenchip.com, dev.to, substack.com all failed DNS resolution). Findings below come from search-result snippets/summaries of the cited pages, not full-page reads. Treat exact quotes as paraphrase-level unless marked as a direct quote, and re-check key pages if network access becomes available.

## Which project types do hiring managers explicitly call cliché?

### Takeaway
The most consistently named "overdone" projects are tutorial replications: Titanic/house-price prediction, tweet sentiment analysis, stock-price prediction, generic chatbots / ChatGPT clones, and (in 2025-2026) "chat with your PDF" RAG apps and thin LLM-API wrappers. The objection is not the technique itself but lack of new insight, evaluation, or real users. RAG/agents are still in demand when shown with evaluation, guardrails, and a specific real use case.

### Cited Findings
- Chip Huyen (hiring-side, Claypot AI, Jan 2023) calls out "cookie-cutter" projects that replicate a common solution to a popular project "like titanic, sentiment analysis of tweets, stock trading, chatbots" without a new approach or insight; she says these appear in about one third of the resumes her team received. She says they're fine for practice ("I myself practiced on them when I started") but "won't help you stand out." — [Chip Huyen, "What we look for in a candidate"](https://huyenchip.com/2023/01/24/what-we-look-for-in-a-candidate.html)
- 2026 practitioner posts say another "chat with your PDF" project won't make an AI portfolio stand out because recruiters have already seen thousands; they point instead to evaluation, guardrails, and access control as the engineering work tutorials skip. — [DEV Community, "5 AI Portfolio Projects That Actually Get You Hired in 2026"](https://dev.to/klement_gunndu/5-ai-portfolio-projects-that-actually-get-you-hired-in-2026-5bpl); [Towards AI, "Stop Building Toy Chatbots"](https://pub.towardsai.net/stop-building-toy-chatbots-the-5-ai-engineering-projects-that-will-get-you-hired-d569eebe89fd); [Towards AI, "Your AI portfolio isn't missing projects, it's missing proof"](https://pub.towardsai.net/your-ai-portfolio-isnt-missing-projects-it-s-missing-proof-5d738b74995b)
- Framing point repeated in 2026 guides: "A support assistant that answers from a company's real documentation" is a product; "A RAG chatbot" is a technique. Specificity of use case is what differentiates. — [DEV Community, "Portfolio strategy for 2026: surviving the AI-generated noise filter"](https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3); [techinterview.org, "The AI Portfolio: What 'Built With AI' Means in 2026 Interviews"](https://www.techinterview.org/post/3233475399/ai-portfolio-built-with-ai-2026-interviews/)
- A 2026 Substack contrasts "3 portfolio projects that actually impress" with "3 that scream 'tutorial follower'" (content not fully retrievable in this session). — [arslandg Substack](https://arslandg.substack.com/p/3-portfolio-projects-that-actually)
- One practitioner noted an embedded "chat with me/my resume" bot is the default move for AI-engineer portfolio sites (and deliberately left it off theirs); such "chat with your resume" bots continue to be posted (e.g., an HN showcase in March 2026). — [DEV Community, chat-with-my-resume bot](https://dev.to/okasputra/stop-sending-static-resumes-how-i-built-a-chat-with-my-resume-bot-nextjs-rag-4kdm); [HN Showcase, AI resume chatbot](https://www.hnshowcase.com/post/47268510/ai-resume-chatbot-recruiters-can-chat-with-your-resume)
- Guides say hiring managers use projects to evaluate AI fluency, design taste, evaluation rigor, and shipping ability; recommended substitutes emphasize RAG with evals, LLM infrastructure, fine-tuning, and agent orchestration with measurable outcomes. — [techinterview.org](https://www.techinterview.org/post/3233475399/ai-portfolio-built-with-ai-2026-interviews/); [markaicode, "Build 5 AI Portfolio Projects That Get Interviews in 2026"](https://www.markaicode.com/ai-portfolio-projects-recruiters/)
- Proof over polish: with AI-generated applications flooding roles, Wellfound advises showing concrete proof of work (real users, shipped status). — [Wellfound, "Proof beats polish: how to stand out when 500 people apply"](https://wellfound.com/blog/proof-beats-polish-how-to-stand-out-when-500-people-apply-from-writer-ais); [Nate's Newsletter, AI Resume Survival Guide](https://natesnewsletter.substack.com/p/the-ai-resume-survival-guide-for-72f)
- Anthropic's careers page explicitly invites candidates who have "done interesting independent research, written a thoughtful blog post, or contributed to open source" to put that at the top of their resume. — [Anthropic Careers](https://www.anthropic.com/careers)

### Inferences
- Overdone list for 2026 (to avoid as headline projects): Titanic/MNIST/house-price; tweet/IMDB sentiment; stock-price LSTM; ChatGPT/UI clone; "chat with your PDF"/generic RAG chatbot; "chat with my resume" bot; generic LangChain/CrewAI "AI agent" that calls a few APIs; AI resume screener/roaster; thin GPT-wrapper SaaS. These are inferred from the above sources' repeated naming; no single authoritative hiring survey ranks them.
- The fix is usually not to abandon the domain but to add something tutorials lack: an eval harness with numbers, a failure analysis, a real user group, a speed/cost result, or a novel finding.
- Many "what impresses recruiters" articles are SEO/LinkedIn content with unsourced stats; a widely repeated "78% of AI portfolio projects are variations of the same ideas" figure has no visible source and should not be used.

### Gaps
- No primary 2025-2026 hiring-manager survey quantifying cliché project prevalence; Huyen's "~1/3 of resumes" figure is from 2023 and pre-dates the RAG wave.
- Could not locate a specific Reddit (r/cscareerquestions, r/MachineLearning) thread with hiring managers naming chat-with-PDF explicitly.

## Who got hired or got significant attention because of a public project, and what did they build?

### Takeaway
The strongest documented cases share a pattern: a narrow, technically deep artifact with a clear, verifiable number (a speedrun time, a benchmark score, a $ cost, a kernel throughput) published openly (repo + blog/X thread), often on a problem frontier labs care about (training efficiency, RL reasoning, kernels, interpretability, evals). Structured programs (Anthropic Fellows, MATS) convert public research output into hires at high rates.

### Cited Findings

**Keller Jordan — modded-nanogpt speedrun + Muon optimizer -> OpenAI (Dec 2024)**
- Built "modded-nanogpt," a public speedrun repo for training a NanoGPT (124M) to a target loss as fast as possible; introduced the Muon optimizer in an Oct 2024 X thread on the speedrun and "was unsurprisingly hired to work at OpenAI on pretraining shortly after." — [LessWrong, "How the NanoGPT speedrun WR dropped by 20% in 3 months"](https://www.lesswrong.com/posts/j3gp8tebQiFJqzBgg/how-the-nanogpt-speedrun-wr-dropped-by-20-in-3-months); [GitHub, modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt)
- Chinese tech press framed it as landing an OpenAI ML research job "just by publishing" a blog post on Muon; coverage notes the speedrun caught Karpathy's and OpenAI's attention. Claims that Muon was used in GPT-5 training are speculation (attributed to Hyperbolic co-founder Yuchen Jin), not confirmed. — [36Kr](https://www.36kr.com/p/3338821439222025); [AIBase](https://news.aibase.com/news/18953)
- Speedrun record by Jan 2025 had been pushed to ~3 minutes with community collaborators — the repo became a collaborative leaderboard. — [LessWrong](https://www.lesswrong.com/posts/j3gp8tebQiFJqzBgg/how-the-nanogpt-speedrun-wr-dropped-by-20-in-3-months)
- His X bio: "CIFAR-10 fanatic. Pretraining @OpenAI" — prior public work was CIFAR-10 training speedruns. — [Digg profile](https://digg.com/rankings/kellerjordan0)
- Why it worked: a single objective metric (wall-clock to target loss), fully reproducible, open to others' contributions, directly relevant to frontier pretraining efficiency.

**Will Brown — GRPO gist (Jan 2025) + `verifiers` library -> Prime Intellect**
- Published a GitHub gist (Jan 25, 2025, right after DeepSeek-R1) demoing GRPO training of a small Qwen model on math with granular format rewards; it became a widely referenced early GRPO example (gist has many community comments). — [GitHub gist](https://gist.github.com/willccbb/4676755236bb08cab5f4e54a0475d6fb)
- Previously at Morgan Stanley ML Research; now leads applied research at Prime Intellect and created `verifiers`, an open-source framework for training/evaluating LLM agents with RL; later gave AI Engineer World's Fair talks. — [Latent Space](https://www.latent.space/p/willccbb); [AI Engineer speaker page](https://www.ai.engineer/speakers/will-brown); [Sequoia podcast](https://sequoiacap.com/podcast/building-the-github-for-rl-environments-prime-intellect-will-brown-johannes-hagemann)
- Caveat: exact join date not found; "viral" not quantitatively documented. Not a student (early-career industry researcher).

**Jiayi Pan et al. — TinyZero (Berkeley PhD student, Jan 2025)**
- Reproduced DeepSeek R1-Zero-style emergent reasoning (self-verification, search) in a 3B model on the Countdown game for ~$30 compute; X post "it just works"; open-sourced on GitHub; picked up by Tom's Hardware, BGR, Notebookcheck, gHacks, etc. Pan cautioned the result is narrow-domain. — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-research-team-claims-to-reproduce-deepseek-core-technologies-for-usd30-relatively-small-r1-zero-model-has-remarkable-problem-solving-abilities); [gHacks](https://www.ghacks.net/2025/01/31/berkeley-researchers-recreate-deepseek-ais-core-for-just-30-heres-what-it-means/); [BGR](https://bgr.com/tech/researchers-recreated-deepseeks-core-technology-for-just-30)
- Why it worked: fast-follow reproduction of the week's biggest paper, at a strikingly low, quotable cost, with open code. (Career outcome for Pan not verified in this research.)

**Jeremy Berman — ARC-AGI public leaderboard records -> Reflection AI**
- Set top scores on ARC-AGI public leaderboards with "Evolutionary Test-time Compute" (53.6% on ARC-AGI-1 semi-private, late 2024) and later 29.4% on ARC-AGI-2-pub (2025), documenting approaches in Substack write-ups; was then a research scientist at Reflection AI (post-training/RL) and later moved to humans&. — [ARC Prize 2024 progress blog](https://arcprize.org/blog/2024-progress-arc-agi-pub); [StartupHub](https://www.startuphub.ai/news/jeremy-bermans-evolutionary-leap-natural-language-for-arc-agi-2); [podcast summary](https://bigdegenenergy.github.io/podcast-summaries/episodes/2025/10/03/new-top-score-on-arc-agi-2-pub-294-jeremy-berman); [TWiT](https://twit.tv/posts/tech/how-reflection-ai-building-smarter-machines-reinforcement-learning-and-future-agi)
- A later Digg-reported claim of 96.2% on ARC-AGI-3 is unverified by ARC Prize. — [Digg](https://digg.com/ai/nr2yzmds)
- Causality between leaderboard and hire is inferred, not stated by him in sources found.

**Simon Boehm — CUDA matmul worklog blog -> Anthropic performance team**
- Wrote "How to Optimize a CUDA Matmul Kernel for cuBLAS-like Performance: a Worklog" (Dec 2022), a step-by-step kernel optimization post that became a canonical learning resource (spawned many follow-up "worklogs," e.g., H100 versions). His site states he works on the performance team at Anthropic. — [Archived worklog (gwern mirror)](https://gwern.net/doc/www/siboehm.com/d4b3e9d6de0655f490fe6369f4d004936248a833.html); [follow-up H100 worklog citing it](https://cudaforfun.substack.com/p/outperforming-cublas-on-h100-a-worklog)
- Caveat: pre-2024 and hire date/causation not confirmed; the "worklog" format itself has become a common 2025-2026 student genre (see many derivative posts in search results), so it is now less novel for plain GEMM.

**Sholto Douglas / Trenton Bricken (Dwarkesh Podcast, 2024)**
- The episode covers how both "became leading AI researchers in just 1 year"; summaries describe nights-and-weekends independent research, public questions/blog posts (e.g., on scaling/robotics) and Google TPU Research Cloud usage that caught the attention of a senior Google researcher (reportedly James Bradbury), who ran a hiring "experiment" pairing a high-agency outsider with top engineers. Attribution of details between the two is unclear in secondary summaries; primary transcript could not be fetched. — [Dwarkesh Podcast](https://www.dwarkesh.com/p/sholto-douglas-trenton-bricken); [rosetta.to transcript excerpt](https://rosetta.to/u/dwarkeshpatel/how-they-became-leading-ai-researchers-in-just-1-year-sholto-douglas-trenton-bri)

**Felix Wallis — coded a fix for a startup's product -> AI internship -> full-time (Business Insider, Nov 2025)**
- 23-year-old research engineer; got an early AI internship by posting a coding fix to a company's Facebook group instead of mass-applying; later joined startup Artificial Societies full-time. BI verified his education and employment. — [AOL/Business Insider syndication](https://www.aol.com/articles/got-ai-internship-college-posting-174159541.html); [benzatine repost](https://benzatine.com/news-room/from-coding-fix-to-full-time-engineer-my-journey-in-ai)
- Why it worked: demonstrated product-specific interest and ability on the employer's own problem.

**Other student/early-career signals (secondary sources, lower confidence)**
- Indian college student reportedly received a ~INR 50 lakh/yr remote offer after building an AI video editor with a friend; a founder found it on Twitter/X, plus a second offer from a YC-backed company after he emailed startups. — [NewsBytes](https://www.newsbytesapp.com/news/business/college-student-lands-50l-remote-job-after-building-ai-editor/tldr)
- Bengaluru student's open-source tool GitVizz passed 10k GitHub stars and entered Vercel's OSS sponsorship program. — [LetsDataScience](https://letsdatascience.com/news/bengaluru-student-secures-grants-and-releases-ai-tools-878e4538)
- Chinese senior student built BettaFish (multi-agent public-opinion analysis) in ~10 days with AI coding tools; follow-up MiroFish topped GitHub trending and reportedly became a startup with ~30M yuan investment. — [NetEase/163](https://c.m.163.com/news/a/KNH0I4B205118DFD.html)
- Uzair Ali: open-source route (merged PRs to LiteLLM and others; associated with Agno agent framework, 42k+ stars) led to global roles (Nov 2026). — [YourStory](https://yourstory.com/2026/11/how-the-open-source-route-helped-uzair-ali-land-global-roles)

**Structured research programs as a conversion channel**
- Anthropic Fellows first cohort: over 80% of fellows produced papers (e.g., agentic misalignment, subliminal learning, rapid response to ASL-3 jailbreaks, open-source circuits) and over 40% subsequently joined Anthropic full-time; program since expanded across teams with multiple cohorts per year. — [Anthropic Alignment Science Blog, Fellows 2026](https://alignment.anthropic.com/2025/anthropic-fellows-program-2026); [Built In](https://builtin.com/articles/anthropic-fellows-program)
- Selectivity: one second-cohort fellow was one of 32 accepted out of ~2,000 applicants (~1.6%). — [Virginia Tech ECE news](https://ece.vt.edu/news/vt-ece-department-news/ece-computer-engineering-phd-anthrophic-fellow.html)
- MATS: ~79-80% of 700+ alumni work in AI safety/security; 200+ at Anthropic, Google DeepMind, OpenAI, etc.; ~27% at for-profit orgs (Anthropic, GDM, OpenAI, Goodfire, Meta...). — [MATS](https://matsprogram.org/); [Ryan Kidd shortform](https://www.greaterwrong.com/posts/tPjAgWpsQrveFECWP/ryan-kidd-s-shortform/comment/6dwq7qkszz5dyZ6sj); [MATS Alumni Impact Analysis](https://www.lesswrong.com/posts/jeBkx6agMuBCQW94C/mats-alumni-impact-analysis)
- Neel Nanda (GDM mech interp lead) advises learning minimal basics fast then "immediately transition to learning by doing research," and points aspirants to his MATS stream; a secondary profile says 7 of ~50 juniors he mentored now work at major AI companies. — [LessWrong, How to become a mech interp researcher (updated Sept 2025)](https://www.lesswrong.com/posts/jP9KDyMkchuv6tHwm/how-to-become-a-mechanistic-interpretability-researcher); [80,000 Hours podcast](https://80000hours.org/podcast/episodes/neel-nanda-career-advice-frontier-ai-companies/)

### Inferences
- Common traits of what worked: (1) a measurable headline number; (2) timeliness (fast reproduction of a hot paper like R1); (3) relevance to what labs actually do (pretraining efficiency, RL post-training, kernels, evals, interpretability); (4) openness that invites others to build on it (speedrun leaderboard, gist, library); (5) a written explanation (blog/worklog/thread) alongside the code.
- For student-level people, the highest-probability documented route into frontier labs is a research program (MATS / Anthropic Fellows) producing a paper, rather than viral virality.
- For startups, solving the employer's own product problem (Wallis) or a demo that founders see on X (Indian AI video editor) works without huge star counts.

### Gaps
- Could not verify career outcomes for Jiayi Pan (TinyZero) or exact Will Brown/Simon Boehm hire dates.
- Did not find primary first-person "I got hired at Anthropic/OpenAI because of X" blog posts from 2025-2026 students; Anthropic-specific individual hire stories are mostly undocumented publicly.
- Not researched in depth (worth follow-up): Kaggle Grandmasters to NVIDIA; Hugging Face hires from community contributions; ARENA/Callum McDougall; SAELens/Joseph Bloom; refusal-direction (Arditi et al., MATS) authors' outcomes.

## What formats amplify a project, and how much traction is typical?

### Takeaway
Amplification in documented cases came from pairing code with an explanatory artifact (X thread, blog/worklog, LessWrong post, arXiv preprint) and plugging into an existing leaderboard or community (nanoGPT speedrun, ARC Prize, Kaggle, HF). Traction that mattered for hiring was often modest in star terms but high in expert attention; star counts in the 10k+ range appear mainly in startup/founder outcomes, not lab hires.

### Cited Findings
- Muon was introduced via an X thread on a public speedrun, then a blog post; repo became a community leaderboard. — [LessWrong](https://www.lesswrong.com/posts/j3gp8tebQiFJqzBgg/how-the-nanogpt-speedrun-wr-dropped-by-20-in-3-months)
- TinyZero spread via an X post plus GitHub repo, amplified by mainstream tech press within days. — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-research-team-claims-to-reproduce-deepseek-core-technologies-for-usd30-relatively-small-r1-zero-model-has-remarkable-problem-solving-abilities)
- Will Brown's GRPO demo was a single GitHub gist, later formalized into a library and conference talks. — [GitHub gist](https://gist.github.com/willccbb/4676755236bb08cab5f4e54a0475d6fb); [AI Engineer](https://www.ai.engineer/talks/PbHm2qKnu10-training-agentic-reasoners)
- Berman leveraged the ARC Prize public leaderboard plus Substack write-ups. — [ARC Prize blog](https://arcprize.org/blog/2024-progress-arc-agi-pub)
- Boehm's long-form "worklog" blog became canonical and spawned a genre of derivative worklogs. — [cudaforfun Substack](https://cudaforfun.substack.com/p/outperforming-cublas-on-h100-a-worklog); [hamzaelshafie worklog](https://hamzaelshafie.bearblog.dev/worklog-optimising-gemm-on-nvidia-h100-for-cublas-like-performance-wip/)
- Hugging Face community blog posts (e.g., on the Prime Intellect Environments Hub) are a venue for students to publish RL-environment work. — [HF blog, Exploring Environments Hub](https://huggingface.co/blog/anakin87/environments-hub)
- Anthropic's careers page explicitly elevates independent research, thoughtful blog posts, and open-source contributions. — [Anthropic Careers](https://www.anthropic.com/careers)
- Star counts cited in startup/founder-type stories: GitVizz >10k stars; Agno >42k stars; a career-ops AI job-search agent repo hit ~68k stars (2026). — [LetsDataScience](https://letsdatascience.com/news/bengaluru-student-secures-grants-and-releases-ai-tools-878e4538); [YourStory](https://yourstory.com/2026/11/how-the-open-source-route-helped-uzair-ali-land-global-roles); [Inside.com.tw](https://www.inside.com.tw/article/42181-2026-08-24-career-ops-ai-job-search-agent)

### Inferences
- For lab hiring, the target audience is a few dozen expert researchers on X/LessWrong; a project with hundreds (not tens of thousands) of stars can suffice if it carries a credible new result. Star counts alone are not the signal.
- Best amplification stack for a student: GitHub repo + reproducible numbers + short X thread with a chart + longer blog/LessWrong/HF post; optionally arXiv preprint or leaderboard submission (ARC Prize, Kaggle, speedruns, HF leaderboards).

### Gaps
- No systematic data on star/user thresholds correlated with hiring; figures above are anecdotal.
- Could not quantify views/engagement for the X threads cited.
