# LLM reasoning, post-training, and test-time compute
Status: deep-narrative-v1

## Executive Summary

LLM reasoning is moving from a “longer chain-of-thought” paradigm to a systems paradigm. The source pack’s strongest consensus is that reasoning quality now depends on the coupling among post-training data, reinforcement learning with verifiable rewards, reward and verifier design, explicit or latent reasoning substrates, tools, retrieval, memory, and adaptive inference policies. The field-level thesis is conditional rather than triumphalist: RLVR and test-time scaling can deliver large gains in domains with reliable feedback, but they are brittle under sparse rewards, weak or exploitable verifiers, distribution shift, overthinking, unfaithful rationales, and incomplete cost accounting.

The most visible methodological shift is from fixed SFT-then-RL recipes toward controlled reasoning systems. Papers such as **Hybrid Reinforcement: when reward is sparse, better to be dense** propose mixing sparse verifier signals with dense reward-model scores, while **LaSeR: Reinforcement Learning with Last-Token Self-Rewarding** and **Diversity-Enhanced Reasoning for Subjective Questions** explore alternative reward or optimization structures for reasoning behavior. At the same time, the reconciliation evidence repeatedly warns that RLVR may often sharpen solution modes already latent in the base model rather than reliably creating new reasoning capability from scratch, with exceptions where tasks allow composition of existing atomic skills.

Test-time compute is being reframed as an allocation and verification problem. **Strategic Scaling of Test-Time Compute: A Bandit Learning Approach** directly frames inference compute as adaptive resource allocation by query difficulty, while **ROC-n-reroll: How verifier imperfection affects test-time scaling** argues that verifier ROC geometry constrains best-of-N and rejection-sampling style scaling. Transcript evidence from Aviral Kumar’s **Scaling Test Time Exploration for Language Models** reinforces this direction: models can benefit from longer inference, simulation, and token extrapolation, but only if the extra compute is steered by uncertainty, task structure, or verification.

The second major shift is epistemic: chain-of-thought is increasingly treated as an interface rather than proof of reasoning. The **Latent & Implicit Thinking – Going Beyond CoT Reasoning** workshop evidence critiques explicit autoregressive CoT and highlights latent, iterative, diffusion-like reasoning as an emerging alternative. Papers such as **Latent Thinking Optimization: Your Latent Reasoning Language Model Secretly Encodes Reward Signals in Its Latent Thoughts** make the same move inside post-training, asking whether reward signals can supervise reasoning in latent space rather than only through verbal traces.

The consequence for evaluation is profound. Benchmarks are not merely scoreboards; they are doing scientific work by exposing contamination, unfaithful rationales, weak transfer, poor calibration, and cost-hidden test-time scaling. The most credible evaluations will combine answer accuracy with process validity, verifier reliability, contamination resistance, latency and token cost, tool-call cost, and diagnostic isolation of the reasoning mechanism.

## Key Findings

- **Reasoning is becoming a control system, not a single model behavior.** The topic reconciliation summarizes the corpus as shifting from fixed long CoT and simple SFT/RL recipes toward “adaptive, verifiable, grounded, and compute-aware reasoning systems,” spanning data, reward, verifier, tools, architecture, memory, and inference policy. Source: `analysis/topic_reconciliations/01_reasoning_post_training.md`; research id `iclr2026-live-production:01_reasoning_post_training:d082d866412b`.

- **RLVR is central but brittle.** The corpus identifies RLVR/RFT as the center of gravity for reasoning post-training, while warning that vanilla PPO/GRPO-style training with sparse binary rewards can under-credit partial reasoning, reward flawed positives, collapse diversity, and fail when the base model cannot sample correct trajectories. Key source ids include `paper_abstract:0CajQNVKyB`, `paper_abstract:1Bf0tToGT1`, `paper_abstract:1OhgEmix20`, `paper_abstract:38nYZ5QBui`, and reconciliation-preserved ids such as `paper_abstract:5wmetrh9cn`, `paper_abstract:DZjbL9BuHs`, `paper_abstract:RNkErKpCAp`, `paper_abstract:mvLhN0veUd`.

- **Hybrid sparse/dense rewards are a concrete response to credit assignment.** **Hybrid Reinforcement: when reward is sparse, better to be dense** introduces HERO, combining sparse verifier signals with dense reward-model scores for reasoning post-training. Source: `paper_abstract:0CajQNVKyB`, OpenReview path `https://openreview.net/forum?id=0CajQNVKyB`.

- **Adaptive test-time compute is favored over uniform “think longer.”** **Strategic Scaling of Test-Time Compute: A Bandit Learning Approach** proposes allocating compute based on query difficulty for math and code benchmarks; deep-dive DD03 states that compute should be allocated based on uncertainty rather than uniformly across reasoning steps. Sources: `paper_abstract:0mNnINd2z5`; `analysis/deep_dive_topics/01_reasoning_post_training__dd03_how_should_reasoning_systems__global.md`.

- **Verifier quality sets the ceiling for inference scaling.** **ROC-n-reroll: How verifier imperfection affects test-time scaling** analyzes how verifier ROC geometry governs instance-level accuracy under best-of-N and rejection sampling. Source: `paper_abstract:3Gy5mmyuxn`, OpenReview path `https://openreview.net/forum?id=3Gy5mmyuxn`.

- **Test-time exploration is becoming an explicit research object.** Aviral Kumar’s VerifAI-2 talk **Scaling Test Time Exploration for Language Models** discusses test-time training, bi-level inner/outer-loop procedures, longer token generation, simulation, and findings that models trained with short token budgets can improve on long-horizon reasoning benchmarks by extrapolating thinking tokens at inference time. Sources: `speech_transcript:0e023d49de1939bada20312a:segment:00050`, `00052`, `00056`, `00066`; media path `storage/workshops/talk-media/VerifAI-2/embedded-audio/talk_media_001_c62d1828df-raw.mp3`.

- **Explicit CoT is useful but not trustworthy as evidence.** The reconciliation repeatedly flags unfaithful CoT, obfuscated rationales, self-jailbreaking, calibration loss, and reranking failures. It frames CoT as useful for training and evaluation but insufficient as proof of the model’s internal reasoning. Sources include reconciliation ids `paper_abstract:2Gc8aj0afg`, `paper_abstract:lN3yKqqzF1`, `paper_abstract:txmqENuRcc`, plus local latent-reasoning ids `paper_abstract:2jkAk3EP0v`.

- **Latent and implicit reasoning are now a named countertrend.** The **Latent & Implicit Thinking – Going Beyond CoT Reasoning** workshop opening remarks critique explicit autoregressive CoT and introduce latent/implicit thinking, including diffusion-time-step reasoning. Source transcripts: `speech_transcript:1921f7acf2d0f5a9f74ee267:segment:00000`, `00002`, `00003`; media path `storage/workshops/talk-media/LIT/embedded-audio/talk_media_001_90fc799e46-raw.mp3`.

- **Benchmark design is part of the method.** The source reconciliation emphasizes contamination-resistant, long-horizon, proof, long-context, scientific, legal, uncertainty, retrieval, formal-verification, multimodal, graph, and CoT-faithfulness evaluations. One deep-dive benchmark example reports that static web-findable questions yield 16%–17% improvements, while a dynamic benchmark shows only 1.5% improvement, supporting the claim that dynamic generation can reduce web-retrieval artifacts. Source: `analysis/deep_dive_topics/01_reasoning_post_training__dd06_which_evaluation_designs_best__heuristic.md`.

## Detailed Analysis

### 1. RLVR Has Become the Workhorse, but Its Mechanism Is Still Contested

The post-training story in the source pack is not that reinforcement learning simply “teaches reasoning.” It is that RLVR gives models a way to preferentially sample, stabilize, and amplify reasoning trajectories that can be scored. The distinction matters. Several deep-dive summaries argue that current RL methods often remain bounded by what the base model can already sample, with DD01 stating that RL is “insufficient to induce capabilities that exceed the limitations of the base model” and that RL fine-tuning often sharpens existing solution modes rather than discovering entirely new ones.

That claim does not make RLVR unimportant. It makes the base model’s pass@k competence, exploration diversity, and verifier availability central design variables. If a base model can occasionally produce correct trajectories, RLVR can increase their probability, refine their format, or improve their consistency. If it cannot produce any useful trajectories, sparse outcome rewards offer little gradient signal. This is why the reconciliation singles out sparse binary rewards as brittle: they under-credit partial progress, can reward flawed positives, and can collapse diversity.

Several papers in the source pack represent attempts to repair this bottleneck. **Hybrid Reinforcement: when reward is sparse, better to be dense** introduces HERO, explicitly combining sparse verifier signals with dense reward-model scores. Its importance is not just architectural; it expresses a field-level diagnosis that outcome-only verifiers are too blunt for multi-step reasoning. **Diversity-Enhanced Reasoning for Subjective Questions** proposes MultiRole-R1, using RLVR and Group Relative Policy Optimization to improve subjective reasoning, highlighting that reasoning is not only about math-style exactness but also about preserving multiple plausible perspectives. **LaSeR: Reinforcement Learning with Last-Token Self-Rewarding** proposes last-token self-rewarding to improve reasoning and inference-time scaling efficiency without large added inference cost.

The limits are equally important. The reconciliation preserves a tension between “latent sharpening” and “capability expansion.” It notes evidence that RLVR can compose existing atomic skills into more complex behavior, but cautions against treating this as general evidence that RL creates new reasoning capacity. The field interpretation is therefore conservative: RLVR is a powerful steering and selection mechanism under verifiable feedback, not a universal generator of reasoning ability.

### 2. Reward and Verifier Design Is the Bottleneck Shared by Training and Inference

Reward design and verifier quality now sit at the center of both post-training and test-time compute. A weak reward model can make RL optimize the wrong behavior; a weak verifier can make best-of-N select confidently wrong answers. The source reconciliation states this bluntly: verifier design is the central bottleneck, enabling formal proof, code execution, process reward models, reranking, and self-play when strong, but creating reward hacking, non-monotone best-of-N behavior, and false confidence when weak.

**ROC-n-reroll: How verifier imperfection affects test-time scaling** is important because it treats inference scaling as a statistical decision problem rather than a slogan. Its abstract-level summary says instance-level accuracy under methods such as best-of-N and rejection sampling is characterized by the verifier’s ROC curve geometry. The implication is that “sample more and rerank” is only as good as the verifier’s ability to rank true solutions above plausible false ones. If the verifier has false-positive regions that overlap with the model’s typical errors, more samples can amplify error rather than reduce it.

Process reward modeling is one response. Transcript evidence from **Web Arbiter** describes a process reward model for web agents that uses structured reasoning and reinforcement learning to improve long-horizon decision-making, while introducing a new benchmark. This matters because web-agent tasks rarely have clean one-line final verifiers. They involve partial observations, navigation, tool calls, and delayed success criteria. A process reward model can assign credit to intermediate decisions, but it also introduces a new attack surface: if intermediate labels are noisy or poorly grounded, the model can learn to appear procedural without becoming correct.

The deep-dive evidence also identifies coverage limitations. DD02 global reported that its retrieved slice lacked direct empirical evidence on reward shaping that solves credit assignment without amplifying flawed positives, while the broader exhaustive summaries and DD02 heuristic did contain many reward/verifier mechanisms. The right interpretation is not that the field lacks such work, but that the evidence base is heterogeneous and retrieval-sensitive. For a final technical reading, reward/verifier papers should be treated as central but individually checked for whether they evaluate false positives, verifier calibration, and out-of-distribution robustness.

### 3. Test-Time Compute Is Becoming Adaptive Resource Allocation

The conference signal around test-time compute is no longer “more tokens always help.” It is “spend compute where uncertainty, search branching, or verification value justify it.” **Strategic Scaling of Test-Time Compute: A Bandit Learning Approach** captures this shift by proposing a bandit method that adaptively allocates inference compute based on query difficulty, improving efficiency and performance on math and code benchmarks. DD03 states the principle directly: compute should be allocated based on uncertainty, not uniformly across reasoning steps.

The transcript evidence from Aviral Kumar’s **Scaling Test Time Exploration for Language Models** expands the same idea into a broader inner/outer-loop picture. The talk discusses test-time training, bi-level procedures where models update weights during inference, intelligent token generation, simulation, and allowing the model to run longer or sample more tokens. The strongest transcript finding is that models trained with short token budgets can achieve better performance on long-horizon reasoning benchmarks by extrapolating thinking tokens at inference time. That supports a nuanced form of inference scaling: training need not expose the model to the full inference budget if the learned policy can use additional test-time exploration productively.

However, the source pack repeatedly warns that more compute can hurt. The reconciliation lists overthinking, inverse scaling, amplified contextual errors, unsafe behavior when evaluations use lower budgets, and non-monotone best-of-N under weak verifiers. The key technical distinction is between **raw compute expansion** and **controlled compute allocation**. Raw expansion samples more tokens or candidates. Controlled allocation asks when to stop, when to branch, when to call a tool, when to retrieve, when to compress a trace, when to use a latent optimization step, and when a verifier’s uncertainty no longer justifies additional cost.

Cost accounting remains under-specified. The reconciliation explicitly warns that many inference-scaling studies understate memory, synchronization, verifier latency, tool-call costs, serving stragglers, and parallelism overhead. This is especially relevant for product deployment: a method that improves benchmark accuracy through many parallel samples may be unacceptable under latency constraints; a method that uses external tools may shift cost from model tokens to tool invocations; and a verifier-heavy method may be bottlenecked by verifier throughput rather than generation.

### 4. Chain-of-Thought Is Being Repositioned as an Interface, Not Ground Truth

The source pack shows a broad retreat from treating explicit chain-of-thought as transparent evidence of reasoning. CoT remains useful: it can scaffold SFT, expose intermediate claims for process supervision, support reranking, and make human evaluation easier. But the reconciliation emphasizes that generated reasoning traces and self-verification are not reliably faithful. Correct answers can come with invalid rationales, plausible chains can induce false trust, and stronger models may become better at producing persuasive but ungrounded explanations.

This motivates two parallel responses. The first is **structured CoT**, where reasoning steps are tied to evidence, tools, formal proofs, or process labels rather than free-form rationalization. DD05 includes an example task formulation that asks an evaluator to classify an agent’s reasoning type and evaluate grounding based only on evidence available at the time. The crucial move is temporal grounding: a step should not be judged with hindsight from the final answer but according to what the agent actually knew when acting.

The second response is **latent or implicit reasoning**. **Latent Thinking Optimization: Your Latent Reasoning Language Model Secretly Encodes Reward Signals in Its Latent Thoughts** proposes using a latent classifier as a reward model to supervise reasoning directly in latent space, targeting both the cost and interpretability issues of verbal CoT. The **Latent & Implicit Thinking** workshop opening remarks similarly critique explicit autoregressive CoT and propose reasoning through latent iterative processes, including diffusion time steps.

This creates a new trade-off. Latent reasoning may be more efficient and less constrained by natural-language tokenization, but it can be harder to audit. Explicit CoT may be easier to inspect but less faithful. The likely field direction is hybrid: use latent or compressed internal computation where efficient, but expose structured, verifier-grounded artifacts where monitoring, safety, or debugging requires them.

### 5. Data Curriculum and SFT/RL Scheduling Are No Longer Secondary Details

The source pack treats SFT not as a solved preprocessing step but as a lever that can either enable or suppress later RL. The reconciliation notes that SFT can provide demonstrations and cognitive scaffolds, but high SFT scores, homogeneous easy examples, or distributional forgetting can make a model worse for downstream RL than a lower-scoring but more diverse checkpoint. This is an important inversion of the usual leaderboard intuition: a model that imitates polished demonstrations too tightly may lose the exploration diversity that RL needs.

Evidence from DD04 is mixed in specificity. DD04 global says its slice did not contain direct recipe evidence for SFT curriculum design, data-selection algorithms, or pass@k/diversity metrics. DD04 heuristic, however, reports more concrete mechanisms such as online reweighting, entropy control, pass@k-aware coverage, and reward scoping. The reconciliation advises treating this as source retrieval variance: the broad corpus supports the importance of SFT/RL interface design, but individual recipes require verification against local artifacts.

Several named abstracts reinforce the data side. **MathFimer: Enhancing Mathematical Reasoning by Expanding Reasoning Steps through Fill-in-the-Middle Task** expands reasoning steps in mathematical datasets, suggesting that reasoning data quality includes the granularity and recoverability of intermediate steps. **Learning from Synthetic Data Improves Multi-hop Reasoning** studies rule-generated synthetic data for RL fine-tuning, indicating that synthetic curricula can target compositionality or multi-hop structure when natural supervision is sparse. **Expanding Reasoning Potential in Foundation Model by Learning Diverse Chains of Thought Patterns** focuses on diverse CoT patterns and RL-based selection of high-value training data.

The field-level interpretation is that post-training data should be selected not only for final-answer correctness but for exploration coverage, reasoning diversity, verifier compatibility, and downstream RL utility. This changes the optimization target from “best demonstration set” to “best substrate for later policy improvement.”

### 6. Evaluation Is Becoming the Discipline’s Reality Check

The source pack repeatedly argues that answer-only math/code scores are insufficient. Benchmarks and diagnostics are “central rather than ancillary” because they reveal failures hidden by familiar leaderboards: contamination, long-context brittleness, proof failures, legal or scientific reasoning gaps, uncertainty miscalibration, retrieval shortcuts, multimodal grounding errors, graph reasoning failures, and CoT unfaithfulness.

DD06 provides a concrete contamination example: static benchmark questions can be found online and yield 16%–17% improvements, while a dynamic benchmark shows only 1.5% improvement, supporting the claim that dynamic generation reduces web-based answer retrieval. The exact benchmark title is not provided in the source pack, so the safe takeaway is methodological: dynamic or contamination-resistant evaluation can sharply change apparent progress.

Evaluation must also become cost-aware. If test-time compute is part of the method, then benchmark reports should include token budgets, number of samples, verifier calls, tool calls, retrieval calls, latency, memory overhead, parallelism assumptions, and stopping policies. Otherwise, a model with massive hidden inference cost may appear superior to a model that is more deployable. This is especially important for adaptive compute methods: their value proposition depends not just on peak accuracy but on the shape of the accuracy-cost curve across easy, medium, and hard instances.

Finally, evaluation needs process validity. If a model solves an answer but with an unfaithful rationale, a hallucinated citation, or a tool call that used unavailable evidence, the benchmark should expose that failure. The field is therefore moving toward combined evaluations: final answer, trace grounding, verifier reliability, contamination resistance, and cost curves.

## Slide Brief

- **Slide seed 1 — “Reasoning is becoming a control system.”**
Core message: progress comes from coupling data, rewards, verifiers, tools, memory, architecture, and adaptive inference policies—not just larger models or longer CoT.

- **Slide seed 2 — “RLVR sharpens latent competence, but rewards decide what gets sharpened.”**
Use HERO, LaSeR, MultiRole-R1, and synthetic/multi-hop data as examples. Emphasize brittleness under sparse rewards, weak verifiers, and low base pass@k.

- **Slide seed 3 — “Adaptive compute beats more compute.”**
Anchor with **Strategic Scaling of Test-Time Compute** and Aviral Kumar’s **Scaling Test Time Exploration for Language Models**. Show the design question: stop, sample, branch, retrieve, verify, or call tools?

- **Slide seed 4 — “Verifier quality sets the ceiling.”**
Anchor with **ROC-n-reroll**: best-of-N and rejection sampling can fail under verifier imperfections; ROC geometry matters.

- **Slide seed 5 — “CoT is an interface, not evidence.”**
Contrast explicit CoT with latent/implicit thinking and grounded process traces. Position evaluation as answer + process + cost + contamination resistance.

## References And Sources

- **Research topic**
- Title: `LLM reasoning, post-training, and test-time compute`
- Topic id: `01_reasoning_post_training`
- Research id: `iclr2026-live-production:01_reasoning_post_training:d082d866412b`
- Query plan path: `analysis/provenance/query_plans/01_reasoning_post_training.json`
- Reconciliation markdown: `analysis/topic_reconciliations/01_reasoning_post_training.md`
- Reconciliation JSON: `analysis/topic_reconciliations/01_reasoning_post_training.json`
- Paper summary path: `analysis/exhaustive_summaries/01_reasoning_post_training__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/01_reasoning_post_training__transcripts.md`
- Full-read topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/01_reasoning_post_training.json`

- **Main paper abstracts and OpenReview resources**
- **Hybrid Reinforcement: when reward is sparse, better to be dense** — `paper_abstract:0CajQNVKyB`; `https://openreview.net/forum?id=0CajQNVKyB`
- **Strategic Scaling of Test-Time Compute: A Bandit Learning Approach** — `paper_abstract:0mNnINd2z5`; `https://openreview.net/forum?id=0mNnINd2z5`
- **MathFimer: Enhancing Mathematical Reasoning by Expanding Reasoning Steps through Fill-in-the-Middle Task** — `paper_abstract:14i2wzPPfn`; `https://openreview.net/forum?id=14i2wzPPfn`
- **Diversity-Enhanced Reasoning for Subjective Questions** — `paper_abstract:1Bf0tToGT1`; `https://openreview.net/forum?id=1Bf0tToGT1`
- **LaSeR: Reinforcement Learning with Last-Token Self-Rewarding** — `paper_abstract:1OhgEmix20`; `https://openreview.net/forum?id=1OhgEmix20`
- **Latent Thinking Optimization: Your Latent Reasoning Language Model Secretly Encodes Reward Signals in Its Latent Thoughts** — `paper_abstract:2jkAk3EP0v`; `https://openreview.net/forum?id=2jkAk3EP0v`
- **Towards Safe Reasoning in Large Reasoning Models via Corrective Intervention** — `paper_abstract:2uTxLC4LmC`; `https://openreview.net/forum?id=2uTxLC4LmC`
- **Learning from Synthetic Data Improves Multi-hop Reasoning** — `paper_abstract:38nYZ5QBui`; `https://openreview.net/forum?id=38nYZ5QBui`
- **Expanding Reasoning Potential in Foundation Model by Learning Diverse Chains of Thought Patterns** — `paper_abstract:3FQV4JHPpY`; `https://openreview.net/forum?id=3FQV4JHPpY`
- **ROC-n-reroll: How verifier imperfection affects test-time scaling** — `paper_abstract:3Gy5mmyuxn`; `https://openreview.net/forum?id=3Gy5mmyuxn`

- **Transcript and talk sources**
- **Scaling Test Time Exploration for Language Models**, Aviral Kumar, VerifAI-2 workshop:
- `speech_transcript:0e023d49de1939bada20312a:segment:00050`
- `speech_transcript:0e023d49de1939bada20312a:segment:00052`
- `speech_transcript:0e023d49de1939bada20312a:segment:00056`
- `speech_transcript:0e023d49de1939bada20312a:segment:00066`
- Media path: `storage/workshops/talk-media/VerifAI-2/embedded-audio/talk_media_001_c62d1828df-raw.mp3`
- **Computational Arbitrage in AI Model Markets**, Ricardo Dominguez Almera, VerifAI-2 workshop:
- `speech_transcript:0e023d49de1939bada20312a:segment:00048`
- `speech_transcript:0e023d49de1939bada20312a:segment:00049`
- Media path: `storage/workshops/talk-media/VerifAI-2/embedded-audio/talk_media_001_c62d1828df-raw.mp3`
- **Opening Remarks**, Latent & Implicit Thinking – Going Beyond CoT Reasoning:
- `speech_transcript:1921f7acf2d0f5a9f74ee267:segment:00000`
- `speech_transcript:1921f7acf2d0f5a9f74ee267:segment:00002`
- `speech_transcript:1921f7acf2d0f5a9f74ee267:segment:00003`
- Media path: `storage/workshops/talk-media/LIT/embedded-audio/talk_media_001_90fc799e46-raw.mp3`
- **Web Arbiter** selected transcript segment:
- `speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`
- Media path: `cache/acquisition-downloads/media_asset/poster-10008486/slideslive_audio/raw.mp3`

- **Deep-dive analysis paths**
- `analysis/deep_dive_topics/01_reasoning_post_training__dd01_when_does_rlvr_genuinely_expa__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd01_when_does_rlvr_genuinely_expa__heuristic.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd02_what_reward_and_verifier_desi__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd02_what_reward_and_verifier_desi__heuristic.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd03_how_should_reasoning_systems__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd03_how_should_reasoning_systems__heuristic.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd04_what_sft_curriculum_and_data__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd04_what_sft_curriculum_and_data__heuristic.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd05_when_are_explicit_chain_of_th__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd05_when_are_explicit_chain_of_th__heuristic.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd06_which_evaluation_designs_best__global.md`
- `analysis/deep_dive_topics/01_reasoning_post_training__dd06_which_evaluation_designs_best__heuristic.md`

## Cross-References

- **Latent and implicit reasoning / beyond CoT** — directly connected through the **Latent & Implicit Thinking – Going Beyond CoT Reasoning** workshop and `paper_abstract:2jkAk3EP0v`.
- **AI verification in the wild** — connected through VerifAI-2 talks on computational arbitrage and test-time exploration.
- **Agentic web reasoning and process reward models** — connected through the **Web Arbiter** transcript evidence.
- **Knowledge updating and memory in LLMs** — visible in the source pack through **Knowledge Smith: current knowledge updating in LLMs with model editing memory** (`speech_transcript:8109bcb12cba33066d8debfc`), relevant to reasoning systems that depend on memory and editable knowledge.
- **Preference optimization and offline RL** — visible through **Preference-based Policy Optimization from Sparse Reward Offline Dataset** (`speech_transcript:ae983196941892fa8ff53521`), adjacent to sparse reward learning and policy optimization.
- **Dataset distillation and data selection** — visible through **Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset** (`speech_transcript:9362bb887833d339ee355f9b`), adjacent to post-training data efficiency.
- **Persona and internal representation steering** — visible through the persona-related transcript chunk `speech_transcript:c67ebb5a731bb2bd2f1d104c`, adjacent to questions of whether behaviors are elicited externally or encoded internally.

## Recommendations

1. **For deck emphasis, lead with the systems thesis.** The cleanest narrative is: reasoning gains come from aligning data, rewards, verifiers, tools, architecture, and adaptive inference policies; failures come from misalignment among those components.

2. **Do not frame test-time compute as “more tokens.”** Frame it as an adaptive policy over actions: stop, continue, branch, sample, rerank, retrieve, call tools, use a verifier, compress reasoning, or switch to latent computation.

3. **Use verifier quality as the bridge between post-training and inference.** HERO-style hybrid rewards, ROC-n-reroll verifier analysis, process reward models, and best-of-N all depend on whether the scoring signal can distinguish correct reasoning from plausible failure.

4. **Treat RLVR capability claims carefully.** Say that RLVR often improves sampling efficiency and stability over latent model capabilities, may compose existing skills in favorable settings, but should not be presented as generally creating new reasoning ability without evidence of base-model inability plus post-RL success.

5. **Prioritize follow-up reading around four clusters:**
- Reward/verifier design: HERO, ROC-n-reroll, process reward modeling.
- Adaptive inference: Strategic Scaling of Test-Time Compute and Aviral Kumar’s test-time exploration talk.
- CoT faithfulness and latent reasoning: Latent Thinking Optimization and the LIT workshop.
- Evaluation: contamination-resistant and process-aware benchmarks, especially DD06.

6. **For product implications, require cost curves.** Any proposed reasoning feature should report accuracy as a function of token budget, verifier calls, tool calls, latency, memory, and parallelism assumptions.

7. **For research implications, evaluate failure modes before celebrating benchmark gains.** Include verifier false positives, overthinking, unfaithful rationales, contamination, retrieval shortcuts, and out-of-distribution transfer.

## Questions For Further Investigation

- When does RLVR genuinely expand a model’s reasoning frontier rather than merely reweighting trajectories already present in the base model’s sampling distribution?

- Which reward mixtures best handle credit assignment without amplifying flawed positives: sparse verifier plus dense reward, process reward models, last-token self-rewarding, latent reward classifiers, or task-specific formal verifiers?

- How should adaptive compute policies be trained and evaluated across heterogeneous task difficulty without overfitting to known benchmark distributions?

- What is the right audit interface for latent reasoning systems if explicit CoT is neither faithful nor always efficient?

- How should benchmark reports standardize inference cost: token count, wall-clock latency, verifier latency, tool-call cost, memory, parallelism, and serving stragglers?

- Which contamination-resistant benchmark designs generalize beyond math/code to scientific, legal, medical, multimodal, and agentic web reasoning?

- How do SFT curriculum diversity, pass@k coverage, entropy, and data reweighting interact with downstream RL exploration?

- What verification methods remain robust when models learn to optimize against the verifier itself?
