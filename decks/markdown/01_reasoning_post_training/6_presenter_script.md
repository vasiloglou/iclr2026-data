# Structured Presenter Script

### [SLIDE 1] sl_01_llm-reasoning-post-training-and-test-time
**SAY:**
> LLM reasoning, post-training, and test-time compute. LLM reasoning, post-training, and test-time compute: the cluster map and its anchor evidence. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Nuha Zeri keynote; Workshop on Scaling Post-training for LLMs (SPOT); The 3rd Workshop on Test-Time Updates (TTU); Latent & Implicit Thinking - Going Beyond CoT Reasoning; and Multimodal Intelligence workshop. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with LaSeR: Reinforcement Learning with Last-Token Self-Rewarding; FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning; and ATTS. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_sparse-binary-rewards-under-credit-reasoni
**SAY:**
> Sparse binary rewards under-credit reasoning in RLVR. Sparse binary rewards under-credit reasoning in RLVR: A reasoning rollout reduced to a single binary verifier bit, showing where partial-credit and flawed-positive information is lost. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding is the source to keep in mind here.

### [SLIDE 4] sl_03_flawed-positives-rlvr-rewards-guessing-and
**SAY:**
> Flawed positives: RLVR rewards guessing and reasoning jumps. Flawed positives: RLVR rewards guessing and reasoning jumps: Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning is the source to keep in mind here.

### [SLIDE 5] sl_04_hybrid-sparse-dense-rewards-as-a-credit-as
**SAY:**
> Hybrid sparse + dense rewards as a credit-assignment fix. Hybrid sparse + dense rewards as a credit-assignment fix: Reward-design space spanning verifier-only, reward-model-only, and HERO, plotting trustworthiness against gradient density. Hybrid Reinforcement: when reward is sparse, better to be dense is the source to keep in mind here.

### [SLIDE 6] sl_05_where-reward-lands-sparse-but-critical-tok
**SAY:**
> Where reward lands: sparse but critical token-level edits. Where reward lands: sparse but critical token-level edits: Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps.

### [SLIDE 7] sl_06_reverse-kl-rlvr-drives-diversity-collapse
**SAY:**
> Reverse-KL RLVR drives diversity collapse and forgetting. Reverse-KL RLVR drives diversity collapse and forgetting: Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention. The Choice of Divergence: A Neglected Key to Mitigating Diversity Collapse in Reinforcement Learning with Verifiable Reward is the source to keep in mind here.

### [SLIDE 8] sl_07_match-the-reward-distribution-don-t-just-m
**SAY:**
> Match the reward distribution, don't just maximize its scalar. Match the reward distribution, don't just maximize its scalar: From scalar reward maximization to full reward-distribution matching and its effect on trajectory diversity. FlowRL: Matching Reward Distributions for LLM Reasoning is the source to keep in mind here.

### [SLIDE 9] sl_08_stabilizing-and-cheapening-rlvr-with-off-p
**SAY:**
> Stabilizing and cheapening RLVR with off-policy reuse. Stabilizing and cheapening RLVR with off-policy reuse: Off-policy buffer reuse with prioritization, quantile baselines, and trust regions feeding a stabilized policy update. CAPO is the source to keep in mind here.

### [SLIDE 10] sl_09_does-rl-sharpen-latent-modes-or-compose-ge
**SAY:**
> Does RL sharpen latent modes or compose genuinely new skills? Does RL sharpen latent modes or compose genuinely new skills?: Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence. From f(x) and g(x) to f(g(x): LLMs Learn New Skills in RL by Composing Old Ones is the source to keep in mind here.

### [SLIDE 11] sl_10_what-transfers-and-how-to-select-models-be
**SAY:**
> What transfers, and how to select models before RL. What transfers, and how to select models before RL: Predictors of post-RL success and cross-domain transfer reliability across math benchmarks and unseen domains. Breaking Barriers: Do Reinforcement Post Training Gains Transfer To Unseen Domains? is the source to keep in mind here.

### [SLIDE 12] sl_11_front-loading-reasoning-data-into-pretrain
**SAY:**
> Front-loading reasoning data into pretraining beats late SFT. Front-loading reasoning data into pretraining beats late SFT: Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality, alongside open vs proprietary recipe.

### [SLIDE 13] sl_12_self-play-co-evolution-to-cut-reliance-on
**SAY:**
> Self-play co-evolution to cut reliance on human labels. Self-play co-evolution to cut reliance on human labels: Closed-loop self-play system where challenger proposes tasks, solver answers, verifier scores, and both networks co-evolve from a shared base model. R-Zero is the source to keep in mind here.

### [SLIDE 14] sl_13_eliciting-latent-reasoning-without-full-rl
**SAY:**
> Eliciting latent reasoning without full RL post-training. Eliciting latent reasoning without full RL post-training: Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. COLD-Steer is the source to keep in mind here.

### [SLIDE 15] sl_14_in-context-rl-improving-at-inference-from
**SAY:**
> In-context RL: improving at inference from scalar rewards alone. In-context RL: improving at inference from scalar rewards alone: Inference-time loop where the model conditions on a history of past attempts and their scalar rewards to produce improved next attempts. Reward Is Enough: LLMs Are In-Context Reinforcement Learners is the source to keep in mind here.

### [SLIDE 16] sl_15_reframing-test-time-compute-as-uncertainty
**SAY:**
> Reframing test-time compute as uncertainty-driven allocation. Reframing test-time compute as uncertainty-driven allocation: Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation. Optimal Aggregation of LLM and PRM Signals for Efficient Test-Time Scaling is the source to keep in mind here.

### [SLIDE 17] sl_16_knowing-when-to-stop-early-exit-and-overth
**SAY:**
> Knowing when to stop: early exit and overthinking penalties. Knowing when to stop: early exit and overthinking penalties: Reasoning trace with a learned halting controller that exits early once confidence is sufficient. Dynamic Early Exit in Reasoning Models is the source to keep in mind here.

### [SLIDE 18] sl_17_where-more-compute-fails-noisy-search-and
**SAY:**
> Where more compute fails: noisy search and visual forgetting. Where more compute fails: noisy search and visual forgetting: Accuracy versus compute curves flattening or declining for noisy search and multimodal long-CoT settings. SealQA: Raising the Bar for Reasoning in Search-Augmented Language Models is the source to keep in mind here.

### [SLIDE 19] sl_18_cheaper-compute-that-still-verifies-latent
**SAY:**
> Cheaper compute that still verifies: latent descent and accelerate. Cheaper compute that still verifies: latent descent and accelerate: Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output. $\nabla$-Reasoner: LLM Reasoning via Test-Time Gradient Descent in Latent Space is the source to keep in mind here.

### [SLIDE 20] sl_19_beyond-verbal-cot-latent-reasoning-substra
**SAY:**
> Beyond verbal CoT: latent reasoning substrates. Beyond verbal CoT: latent reasoning substrates: Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline. KaVa is the source to keep in mind here.

### [SLIDE 21] sl_20_diffusion-and-parallel-substrates-for-reas
**SAY:**
> Diffusion and parallel substrates for reasoning. Diffusion and parallel substrates for reasoning: Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline. ESPO is the source to keep in mind here.

### [SLIDE 22] sl_21_grounding-reasoning-in-tools-code-executio
**SAY:**
> Grounding reasoning in tools: code execution under RL. Grounding reasoning in tools: code execution under RL: ReTool's interleaved loop: language reasoning emits code, executes it, and feeds results back into the reasoning trace under RL. ReTool: Reinforcement Learning for Strategic Tool Use in LLMs is the source to keep in mind here.

### [SLIDE 23] sl_22_agentic-search-and-long-context-reasoning
**SAY:**
> Agentic search and long-context reasoning that recheck. Agentic search and long-context reasoning that recheck: Agentic controller over tools and memory plus LoongRL's plan-retrieve-reason-recheck loop with length transfer. ASearcher is the source to keep in mind here.

### [SLIDE 24] sl_23_chain-of-thought-is-an-interface-not-a-fai
**SAY:**
> Chain-of-thought is an interface, not a faithful proof. Chain-of-thought is an interface, not a faithful proof: Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration outcomes. FaithCoT-Bench: Benchmarking Instance-Level Faithfulness of Chain-of-Thought Reasoning is the source to keep in mind here.

### [SLIDE 25] sl_24_contamination-resistant-generation-exposes
**SAY:**
> Contamination-resistant generation exposes real reasoning gaps. Contamination-resistant generation exposes real reasoning gaps: Chart contrasting apparent gains on static vs dynamic benchmarks and accuracy collapse across complexity classes and tool ablation. BeyondBench is the source to keep in mind here.

### [SLIDE 26] sl_25_process-aware-evaluation-where-scale-and-r
**SAY:**
> Process-aware evaluation: where scale and reasoning stop helping. Process-aware evaluation: where scale and reasoning stop helping: Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence as the persistent failure region. Can Large Language Models Match the Conclusions of Systematic Reviews? is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
