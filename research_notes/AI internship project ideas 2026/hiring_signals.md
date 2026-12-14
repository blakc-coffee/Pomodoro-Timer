# Hiring Signals: What AI Companies Look For in Student/Intern Personal Projects (late 2026)

Research note: compiled 2026-12-14. WebFetch could reach only anthropic.com. thenewstack.io, fortune.com, aol.com and job-boards.greenhouse.io were blocked by this session's network settings. Most other findings therefore come from search-result summaries rather than full-page reads, and are flagged as such. The searches returned no Reddit or Hacker News threads (except one HN comment), and no X threads from named lab hiring managers. Community-sentiment evidence is thin.

## 1. What do recruiters, hiring managers and engineers at AI companies say about projects that got interns/new grads hired (2025-2026)?

### Takeaway
The clearest employer-side statement is Anthropic's careers page, which says to put "interesting independent research" and open-source contributions at the top of your resume. Across practitioner and founder commentary, the line is the same: a small number of deep projects with public evidence (code, evals, writeups) beats many shallow ones. Candidates should also expect to be grilled on every detail.

### Cited Findings
- Anthropic careers page (fetched directly): "We care about what you can do, not where you learned to do it." It tells candidates with "interesting independent research" or open-source contributions to "put that at the top of your resume." It also says "About half our technical staff had no prior ML experience; about half have PhDs," and "All our papers have engineers as authors, often as first author." — [Anthropic Careers](https://www.anthropic.com/careers)
- Anthropic's Alignment RE/RS posting (per search summary) lists experience contributing to empirical AI research projects, with examples like building tooling to evaluate LLM-generated jailbreaks. The Interpretability RE posting says research experience is not required and asks for curiosity about interpretability and its role in safety. — [Anthropic Alignment RE posting](https://job-boards.greenhouse.io/anthropic/jobs/4631822008); [Anthropic Interpretability RE posting](https://job-boards.greenhouse.io/anthropic/jobs/4980430008)
- A third-party 2026 analysis claims Anthropic has no new-grad program and no internships, and that only ~50 of 1,680 engineer profiles it reviewed had under three years of experience. It recommends "one reproducible research project with careful evaluation." This is unverified blog analysis. Its "no internships" claim should be read alongside the Anthropic Fellows Program below. — [applr.ai, Oct 2026](https://applr.ai/en/blog/2026-10-13-how-to-get-into-anthropic-new-grad)
- Anthropic Fellows Program: a four-month, funded, mentored program on safety/security projects. Earlier cohorts produced public papers, evaluations, technical analyses and open-source contributions. Anthropic announced rounds beginning May and July 2026. Third-party sources report no PhD, prior ML experience or publications required, and a ~$3,850/week stipend plus ~$15k/month compute. There is no visa sponsorship: work authorization in the US, UK or Canada is required, which matters for an Indian student based in India. — [Anthropic on X](https://x.com/AnthropicAI/status/1999233249579794618); [Built In](https://builtin.com/articles/anthropic-fellows-program); [Accel job listing](https://jobs.accel.com/companies/anthropic/jobs/74068663-anthropic-fellows-program)
- AI-lab internship guide (June 2026): publications are critical for research-scientist intern roles, less critical for research-engineer interns, and not required (though they help) for SWE interns. Research teams post scoped projects, and a slot disappears once a team matches an intern. Summer 2026 applications ran Oct-Nov 2025 through Feb-Mar 2026, with most slots filled by April. — [techinterview.org](https://www.techinterview.org/post/3233474936/ai-lab-internship-process-2026/)
- Chip Huyen (VentureBeat interview, undated in the search result and probably pre-2025, so treat as older): "We encourage candidates to be creative with a side project, because we see a lot of value in having interesting ideas and showing the creativity of thinking." She also said, "if you have good engineering fundamentals, like the system's thinking, you can pick up anything." — [VentureBeat](https://venturebeat.com/ai/4-ai-and-ml-job-hunting-tips-from-chip-huyen/)
- Hamel Husain (podcast quote via a third-party summary) says the people building AI products are "mostly software engineers, full stack engineers, not machine learning engineers." His core advice is to instrument your system, look at your data, and derive evals from reading real data. A third-party article suggests a CV line like "categorized N failures from real data and built an eval for the most common category." That wording is not his. — [AI Engineer speaker bio](https://ai.engineer/speakers/hamel-husain); [fdetimes](https://fdetimes.net/en/books-courses/hamel-husain-shreya-shankar-ai-evals-course/); [Hamel Husain Substack](https://hamelhusain.substack.com/p/ai-evals-for-engineers-and-product)
- A 2025 founder hiring post describes a 24-hour take-home where AI tools like Cursor are allowed. Candidates deliver a GitHub repo, a deployed URL and a short video walking through the build. — [Zhi Sun, Medium, 2025](https://zhisun.medium.com/hiring-software-engineers-for-startups-in-the-ai-era-heres-how-i-hire-in-2025-85a8051e4814)
- For applied AI hires, a startup-hiring guide has candidates design an architecture covering retrieval, evaluation and cost per query, and says a demo alone does not satisfy this. — [Cap Table Decoded](https://captabledecoded.com/posts/how-technical-ai-startup-founders-make-their-first-senior-engineering-hire)
- A Hacker News commenter who said they interview for ML roles advised candidates to "invest time creating your own pet projects" rather than cutting corners with interview-prep books (older thread). — [HN](https://hn.svelte.dev/item/41083534)
- A 2026 internship prep guide: "You'll be asked about everything in the interview" — any project on the resume is fair game for deep questioning. — [jugaldb Substack](https://jugaldb.substack.com/p/the-new-grad-and-internship-prep)

### Inferences
- At frontier labs, the realistic student entry points are research-style programs (Anthropic Fellows, OpenAI Residency, Kempner-style academic internships) and RE/SWE intern slots at labs that offer them. The project that helps most there looks like a small piece of empirical research: an eval, an interpretability experiment or a reproduction, with a writeup.
- At AI startups, the project that helps most is a working product with real users plus evidence of engineering judgment (evals, cost/latency trade-offs). Candidates should be able to walk through it live.

### Gaps
- I found no first-hand X/Twitter threads or podcasts from named frontier-lab recruiters describing a specific intern hired because of a specific project in 2025-2026.
- No Reddit r/cscareerquestions, r/MachineLearning or r/learnmachinelearning threads surfaced in search. Community sentiment there is unverified.
- Huyen and Husain material is mostly second-hand or older. Their full primary posts (hamel.dev, huyenchip.com) could not be fetched.

## 2. Which signals matter: evals, ablations, writeups, open source, users/stars, paper reproductions, depth vs breadth?

### Takeaway
The signals that recur across employer postings and practitioner advice, in rough order of weight:
- Public, reviewable artifacts: merged open-source PRs, code that runs, reproducible results.
- Rigorous evaluation that shows what works and what fails.
- Writeups that expose reasoning.
- Depth over breadth: 1-3 strong projects.

Stars and user counts help mainly as evidence of real usage. I found no source that treats them as primary.

### Cited Findings
- Hugging Face's Open-Source ML Engineer posting (per search summary) asks for "a public track record of open-source contributions, for example merged pull requests to ML or data libraries, that we can review on GitHub." The application asks for 2-3 open-source contribution links and says small or in-progress work is welcome. Third-party guides say the HF SWE interview includes a walkthrough of a real PR or open-source contribution. — [Hugging Face via Workable](https://apply.workable.com/huggingface/j/19A136F8E2/apply/); [Welcome to the Jungle listing](https://www.welcometothejungle.com/en/companies/hugging-face/jobs/open-source-machine-learning-engineer_paris_iu62f372); [interviewcoder](https://www.interviewcoder.co/blog/hugging-face-software-engineer-interview)
- OpenAI Residency 2026 (aggregator summaries; I could not read OpenAI's own page): it targets builders, hackers and founders with prototypes, cross-disciplinary researchers, and independent thinkers with self-study or open-source contributions. It also cites high-signal achievements (Olympiads, hackathons, open-source work, publications, major projects). Aggregators report that formal degrees are not required and that applications closed around Feb 28, 2026. — [grantsdatabase.org](https://grantsdatabase.org/2025/12/06/call-for-applications-openai-residency-programme-2026/); [blacktechopportunities](https://blacktechopportunities.com/opportunities/openai-residency-program-6-months-openai-910a6503)
- Kempner Institute (Harvard) 2026 undergrad AI internship: projects span software development, model training, simulation, data analysis, evaluation and experimental design. Outputs may be published on GitHub, Hugging Face or its research blog, which is the shape of artifact academic labs value. — [Kempner Institute](https://kempnerinstitute.harvard.edu/kempner-institute-undergraduate-summer-internship-program-in-ml-research-engineering/)
- A Johns Hopkins APL 2026 AI/ML research-assistant intern posting asks for "an active portfolio of open-source software projects on a GitHub" and Python projects that interface with LLMs, such as a RAG system. — [via search summary; Monster listing](https://www.monster.com/job-openings/2026-internship-artificial-intelligence-and-machine-learning-ai-ml-research-assistant-laurel-md--d338b61c-7898-468c-9eac-0bf439a7bedc)
- Paper reproduction advice from secondary ML-career guides:
  - Implement the simplest component first, then try to match published results.
  - Publish reproductions with their gaps honestly noted.
  - Test reproducibility by having someone rebuild your results using only your public code, data links and Colab.
  - Contribute to open-source ML tooling, because "maintainers vouch loudly."
  - Write a "what broke in production" post.

  — [Towards Data Science](https://towardsdatascience.com/the-machine-learning-projects-employers-want-to-see/); [showproof.io (2026)](https://showproof.io/guides/ml-engineer-portfolio/)
- Depth vs breadth: "Not 5 or 10 mid-tier projects, but 1-3 very good ones." Another guide says 3-5 well-documented end-to-end projects beat 10 half-finished ones. — [Artificial Intelligence Made Simple](https://artificialintelligencemadesimple.substack.com/p/how-to-build-a-side-project-to-get); [machinelearningjobs.co.uk](https://machinelearningjobs.co.uk/career-advice/portfolio-projects-that-get-you-hired-for-machine-learning-jobs-with-real-github-examples-)
- What startup reviewers check in repos: commit history, readability, and real iteration rather than a single bulk upload. Automated commit volume should not count as proof of skill. — [Polaris Campus](https://polariscampus.com/blogs/how-startups-hire-ai-engineers/); [aigrants.in](https://aigrants.in/topics/founder-github-profiles)
- Evaluation as the differentiator for LLM apps: an Indian student-focused blog says "everyone has a chatbot, but almost nobody writes an evaluation section," and that section is the differentiator. — [taskveda.in](https://www.taskveda.in/blog/github-portfolio-examples.html)
- Caution: one 2026 blog claims "has an eval suite" is the #1 portfolio signal in surveys of AI hiring managers, but cites no verifiable survey. Treat it as opinion. — [DEV Community (pickuma)](https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3)

### Inferences
- Evals and ablations are the cheapest way for a student to show "real AI understanding." They prove you measured behavior instead of assuming it, and they map directly onto lab work (Anthropic postings cite jailbreak-eval tooling; Husain's eval methodology is widely adopted).
- Merged PRs to well-known ML libraries (transformers, vLLM, PyTorch, lm-eval-harness and similar) are among the most verifiable signals. A maintainer has already reviewed the code, and HF explicitly asks for them.

### Gaps
- I found no quantitative data (survey or hiring-outcome study) ranking these signals against each other.
- I found nothing on Modal's or other AI-infra companies' stated project criteria. They did not appear in search.
- I found no evidence on how much GitHub stars or user counts weigh in lab hiring specifically.

## 3. How do AI labs' job postings and "how we hire" pages describe desired project experience?

### Takeaway
The labs' public pages stress ability over credentials and explicitly invite independent research and open-source work. Anthropic is also explicit that application content must reflect your real experience, and that take-homes and live interviews are done without AI unless stated.

### Cited Findings
- Anthropic: "put that at the top of your resume" applies to independent research and open source. Degrees and prior ML experience are not prerequisites. Technical interviews use live coding, and candidates should be comfortable with basic syntax and standard libraries. — [Anthropic Careers](https://www.anthropic.com/careers)
- Anthropic candidate AI guidance (fetched directly):
  - Draft applications yourself, then refine with Claude. Using Claude to invent experiences is not allowed.
  - Complete take-homes "without Claude unless we indicate otherwise."
  - Live interviews: "This is all you–no AI assistance unless we indicate otherwise."
  - "We want to see your actual experience and how you think—not AI-generated responses."

  The page also says Anthropic values candidates who "excel at collaborating with AI." — [Anthropic Candidate AI Guidance](https://www.anthropic.com/candidate-ai-guidance)
- A coaching blog reports that only 2 of Anthropic's 34 live RE postings (both in pretraining) required an MS or PhD, and that the minimum on all was a bachelor's or equivalent experience. This is unverified secondary analysis. — [Sundeep Teki](https://www.sundeepteki.org/advice/ai-career-advice-for-openai-anthropic-deepmind-interview-prep)
- OpenAI Residency: see section 2. It is aimed at non-traditional and cross-disciplinary talent with high-signal achievements, and degrees are reportedly not required. — [grantsdatabase.org](https://grantsdatabase.org/2025/12/06/call-for-applications-openai-residency-programme-2026/)
- Hugging Face: a public, reviewable open-source track record. — [Hugging Face via Workable](https://apply.workable.com/huggingface/j/19A136F8E2/apply/)

### Inferences
- The common message from labs is: show us work we can inspect, and be able to explain it yourself without AI help in the room.

### Gaps
- Google DeepMind's and OpenAI's own careers pages could not be fetched (network restrictions). Their wording is not verified first-hand.
- I could not retrieve Modal's careers or hiring pages.

## 4. What red flags make a project look like a tutorial clone or a thin API wrapper?

### Takeaway
The main red flags:
- Generic, over-saturated project types (MNIST/Iris classifiers, "built a chatbot using OpenAI").
- No evaluation section.
- Resume bullets that overclaim relative to the repo.
- Single-dump or bot-inflated commit histories.
- AI-generated code the candidate never examined and cannot explain.

### Cited Findings
- A blog on vibe-coded projects says the red flag is "AI-authored-and-never-examined." It warns that "an inflated claim is the easiest thing for a recruiter to disprove with one click into your GitHub," and suggests briefly disclosing AI tool use in the README. — [slategit.com](https://slategit.com/blog/vibe-coded-projects-on-resume-authenticity-signals)
- Over-saturated projects: Iris and MNIST classifiers are called "over-saturated," while RAG over a domain corpus "still earns second looks" if it has an eval section. A student-placement blog claims generic bullets like "built a chatbot using OpenAI" get rejected, citing Zomato and Swiggy recruiters. The latter is an unverified single blog. — [taskveda.in](https://www.taskveda.in/blog/github-portfolio-examples.html); [getpersonalisedcv.in](https://getpersonalisedcv.in/blog/fresher-ai-engineer-placements-guide-2026)
- Repo hygiene: a single upload rather than iteration, and inflated automated commits, are negative signals. — [Polaris Campus](https://polariscampus.com/blogs/how-startups-hire-ai-engineers/); [aigrants.in](https://aigrants.in/topics/founder-github-profiles)
- For applied AI hires, a demo alone is insufficient. Candidates are expected to reason about retrieval, evaluation and cost per query. — [Cap Table Decoded](https://captabledecoded.com/posts/how-technical-ai-startup-founders-make-their-first-senior-engineering-hire)
- AI-written applications: in a 2026 Resume Genius survey, 49% of 1,500 US hiring managers called heavily AI-generated materials a red flag. A 2025 TopResume survey found 19.6% would reject outright while 52% accept AI for proofreading or drafting. Both are vendor-sponsored surveys. — [via search summary; Entrepreneur](https://www.entrepreneur.com/business-news/employers-can-tell-if-you-used-chatgpt-to-write-your-resume/478444); [Yahoo Tech](https://tech.yahoo.com/business/articles/recruiters-reveal-easy-way-tell-180951316.html)

### Inferences
- A "wrapper" is not damning in itself. The issue is a wrapper with no measured behavior, no failure analysis, no design trade-offs and no part the candidate built that an API call doesn't trivially give you. Adding evals, ablations (prompt/model/retrieval variants), cost and latency measurements, and an honest failure writeup turns a wrapper into evidence of understanding.

### Gaps
- No HN or Reddit threads specifically debating "GPT wrapper" student projects surfaced in search.

## 5. How has the rise of AI coding assistants changed how hiring managers judge portfolios?

### Takeaway
Because anyone can now generate a working app, finished code is a weaker signal. Weight has shifted to:
- Visible authorship and reasoning: decision logs, trade-offs, rejected approaches.
- The ability to explain and defend the code live.
- Increasingly, skill at using AI tools well in AI-allowed interview rounds.

Labs like Anthropic keep some rounds AI-free precisely to test unassisted understanding.

### Cited Findings
- Karpathy coined "vibe coding" in an X post on Feb 2, 2025 ("fully give in to the vibes, embrace exponentials, and forget that the code even exists"). He called it "not too bad for throwaway weekend projects." He later favored the term "agentic engineering" for professional AI-assisted development. — [AOL/Business Insider](https://www.aol.com/news/guy-coined-vibe-coding-predicts-181404391.html); [The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/); [ADS-L](https://listserv.linguistlist.org/pipermail/ads-l/2025-March/166588.html)
- Meta has piloted an AI-enabled coding round since Oct 2025 and is rolling it out across SWE roles through 2026. It is a 60-minute CoderPad session with a built-in assistant that candidates are expected to use, while another round in the same loop stays AI-free. Reports also cite DoorDash (AI-assisted working session), LinkedIn ("coding with AI" round) and Canva (expects ML and other candidates to use Copilot, Cursor or Claude). These come from prep-site sources. — [interviewcake](https://www.interviewcake.com/ai-assisted-coding-interview); [aicodinginterview.com](https://aicodinginterview.com/blog/companies-that-allow-ai-in-coding-interviews/)
- Anthropic, by contrast, requires take-homes and live interviews without AI unless stated, to see "how you think." — [Anthropic Candidate AI Guidance](https://www.anthropic.com/candidate-ai-guidance)
- 2026 practitioner blogs:
  - The portfolio signal is shifting from shipped features toward "trade-offs, rejected paths, and decision logs."
  - Spotting AI mistakes and explaining trade-offs matter more than producing code fast.
  - Hiring managers assume candidates have used AI coding tools and have opinions on them.
  - The trap is "shipping the artifact without showing your fingerprints."

  — [DEV Community (pickuma) junior 2026](https://dev.to/pickuma/getting-hired-as-a-junior-engineer-in-2026-what-actually-changed-with-ai-1o15); [DEV Community (pickuma) portfolio 2026](https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3); [MLH, May 2026](https://news.mlh.io/the-ai-coding-skills-recruiters-are-looking-for-now-05-14-2026)
- Reporting surfaced via search: hiring managers want a "paper trail" beyond the code, and companies are rethinking how they vet engineers given AI tools. — [The New Stack, "how AI changes developer portfolios"](https://thenewstack.io/how-ai-changes-developer-portfolios/); [AOL/BI](https://www.aol.com/companies-rethinking-vetting-engineering-candidates-174232219.html) (titles and snippets only; full text not fetched)
- Founder take-homes now often allow AI but require a video walkthrough explaining the build. — [Zhi Sun, Medium, 2025](https://zhisun.medium.com/hiring-software-engineers-for-startups-in-the-ai-era-heres-how-i-hire-in-2025-85a8051e4814)

### Inferences
- A practical implication for students: keep a design/decision log in the README. Document what you tried, what failed and why you chose X over Y. Expect to rebuild or extend part of the project live without AI.
- Being AI-fluent is now expected rather than penalized. Undisclosed, unexamined AI output is the problem.

### Gaps
- The full-text versions of The New Stack, Fortune/CodePath (Dec 2025) and AOL/BI pieces were blocked. Their specific data and quotes are unverified.
- The DEV.to piece references a mid-2026 Pragmatic Engineer article on hiring managers, but I could not locate or verify it.

## India-specific notes (cross-cutting)

### Cited Findings
- A Studojo 2026 report says AI/ML intern supply is nowhere near demand. India graduates about 1.5M engineers per year, and companies settle for adjacent profiles: "strong Python, some data fluency, genuine curiosity." Recruiters use AI to filter AI-written applications, so a few tailored applications beat mass applying. — [Studojo](https://studojo.com/reports/internships-ai-india-2026)
- Indian placement blogs claim recruiters (e.g., Zomato, Swiggy) prefer "proof of work" over brand-name internships. This is unverified. — [getpersonalisedcv.in](https://getpersonalisedcv.in/blog/fresher-ai-engineer-placements-guide-2026)
- The Anthropic Fellows Program does not sponsor visas and requires US, UK or Canada work authorization. — [Built In](https://builtin.com/articles/anthropic-fellows-program)

### Gaps
- No data on Bengaluru AI-startup or Indian big-tech ML-team intern hiring criteria specifically. Much of the India content is from training-provider or placement blogs of uncertain reliability.
