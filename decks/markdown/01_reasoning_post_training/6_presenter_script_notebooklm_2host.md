# Structured Presenter Script

### [SLIDE 1] sl_01_llm-reasoning-post-training-and-test-time
**DIALOGUE:**
- **Speaker 1:** LLM reasoning, post-training, and test-time compute: the cluster map and its anchor evidence. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting thesis map connecting the talk's clusters to their anchor sources. The takeaway is that lLM reasoning, post-training, and test-time compute. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding grounds that point.

### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Nuha Zeri keynote; Workshop on Scaling Post-training for LLMs (SPOT); The 3rd Workshop on Test-Time Updates (TTU); Latent & Implicit Thinking - Going Beyond CoT Reasoning; and Multimodal Intelligence workshop.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: LaSeR: Reinforcement Learning with Last-Token Self-Rewarding; FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning; and ATTS.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_sparse-binary-rewards-under-credit-reasoni
**DIALOGUE:**
- **Speaker 1:** Sparse binary rewards under-credit reasoning in RLVR: A reasoning rollout reduced to a single binary verifier bit, showing where partial-credit and flawed-positive information is lost. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that sparse binary rewards under-credit reasoning in RLVR. LaSeR: Reinforcement Learning with Last-Token Self-Rewarding supplies the evidence anchor.

### [SLIDE 4] sl_03_flawed-positives-rlvr-rewards-guessing-and
**DIALOGUE:**
- **Speaker 1:** Flawed positives: RLVR rewards guessing and reasoning jumps: Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a coverage matrix for Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. So read the visual as evidence that flawed positives: RLVR rewards guessing and reasoning jumps. FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning grounds that point.

### [SLIDE 5] sl_04_hybrid-sparse-dense-rewards-as-a-credit-as
**DIALOGUE:**
- **Speaker 1:** Hybrid sparse + dense rewards as a credit-assignment fix: Reward-design space spanning verifier-only, reward-model-only, and HERO, plotting trustworthiness against gradient density. Hybrid Reinforcement: when reward is sparse, better to be dense is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is an evaluation pipeline that treats benchmark construction, judge bias, and monitor behavior as attack surfaces. The takeaway is that hybrid sparse + dense rewards as a credit-assignment fix. Hybrid Reinforcement: when reward is sparse, better to be dense is the source behind that claim.

### [SLIDE 6] sl_05_where-reward-lands-sparse-but-critical-tok
**DIALOGUE:**
- **Speaker 1:** Where reward lands: sparse but critical token-level edits: Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps.
- **Speaker 2:** The figure turns the claim into a map connecting Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps. |. That matters because where reward lands: sparse but critical token-level edits.

### [SLIDE 7] sl_06_reverse-kl-rlvr-drives-diversity-collapse
**DIALOGUE:**
- **Speaker 1:** Reverse-KL RLVR drives diversity collapse and forgetting: Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention. The Choice of Divergence: A Neglected Key to Mitigating Diversity Collapse in Reinforcement Learning with Verifiable Reward is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a coverage matrix for Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention | components: Reverse-KL. The reason to care is that reverse-KL RLVR drives diversity collapse and forgetting. The Choice of Divergence: A Neglected Key to Mitigating Diversity Collapse in Reinforcement Learning with Verifiable Reward grounds that point.

### [SLIDE 8] sl_07_match-the-reward-distribution-don-t-just-m
**DIALOGUE:**
- **Speaker 1:** Match the reward distribution, don't just maximize its scalar: From scalar reward maximization to full reward-distribution matching and its effect on trajectory diversity. FlowRL: Matching Reward Distributions for LLM Reasoning is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that match the reward distribution, don't just maximize its scalar. FlowRL: Matching Reward Distributions for LLM Reasoning is the source behind that claim.

### [SLIDE 9] sl_08_stabilizing-and-cheapening-rlvr-with-off-p
**DIALOGUE:**
- **Speaker 1:** Stabilizing and cheapening RLVR with off-policy reuse: Off-policy buffer reuse with prioritization, quantile baselines, and trust regions feeding a stabilized policy update. CAPO is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that stabilizing and cheapening RLVR with off-policy reuse.

### [SLIDE 10] sl_09_does-rl-sharpen-latent-modes-or-compose-ge
**DIALOGUE:**
- **Speaker 1:** Does RL sharpen latent modes or compose genuinely new skills?: Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence. From f(x) and g(x) to f(g(x): LLMs Learn New Skills in RL by Composing Old Ones is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a map connecting Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence |. That matters because does RL sharpen latent modes or compose genuinely new skills?. From f(x) and g(x) to f(g(x): LLMs Learn New Skills in RL by Composing Old Ones grounds that point.

### [SLIDE 11] sl_10_what-transfers-and-how-to-select-models-be
**DIALOGUE:**
- **Speaker 1:** What transfers, and how to select models before RL: Predictors of post-RL success and cross-domain transfer reliability across math benchmarks and unseen domains. Breaking Barriers: Do Reinforcement Post Training Gains Transfer To Unseen Domains? is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that what transfers, and how to select models before RL. Breaking Barriers: Do Reinforcement Post Training Gains Transfer To Unseen Domains? is the source behind that claim.

### [SLIDE 12] sl_11_front-loading-reasoning-data-into-pretrain
**DIALOGUE:**
- **Speaker 1:** Front-loading reasoning data into pretraining beats late SFT: Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality, alongside open vs proprietary recipe.
- **Speaker 2:** The figure turns the claim into a coverage matrix for Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality. So read the visual as evidence that front-loading reasoning data into pretraining beats late SFT.

### [SLIDE 13] sl_12_self-play-co-evolution-to-cut-reliance-on
**DIALOGUE:**
- **Speaker 1:** Self-play co-evolution to cut reliance on human labels: Closed-loop self-play system where challenger proposes tasks, solver answers, verifier scores, and both networks co-evolve from a shared base model. R-Zero is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that self-play co-evolution to cut reliance on human labels. R-Zero grounds that point.

### [SLIDE 14] sl_13_eliciting-latent-reasoning-without-full-rl
**DIALOGUE:**
- **Speaker 1:** Eliciting latent reasoning without full RL post-training: Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. COLD-Steer is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a map connecting Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. |. That matters because eliciting latent reasoning without full RL post-training. COLD-Steer is the source behind that claim.

### [SLIDE 15] sl_14_in-context-rl-improving-at-inference-from
**DIALOGUE:**
- **Speaker 1:** In-context RL: improving at inference from scalar rewards alone: Inference-time loop where the model conditions on a history of past attempts and their scalar rewards to produce improved next attempts. Reward Is Enough: LLMs Are In-Context Reinforcement Learners is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that in-context RL: improving at inference from scalar rewards alone. Reward Is Enough: LLMs Are In-Context Reinforcement Learners supplies the evidence anchor.

### [SLIDE 16] sl_15_reframing-test-time-compute-as-uncertainty
**DIALOGUE:**
- **Speaker 1:** Reframing test-time compute as uncertainty-driven allocation: Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation. Optimal Aggregation of LLM and PRM Signals for Efficient Test-Time Scaling is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a map connecting Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation | components: Majority voting. So read the visual as evidence that reframing test-time compute as uncertainty-driven allocation. Optimal Aggregation of LLM and PRM Signals for Efficient Test-Time Scaling grounds that point.

### [SLIDE 17] sl_16_knowing-when-to-stop-early-exit-and-overth
**DIALOGUE:**
- **Speaker 1:** Knowing when to stop: early exit and overthinking penalties: Reasoning trace with a learned halting controller that exits early once confidence is sufficient. Dynamic Early Exit in Reasoning Models is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that knowing when to stop: early exit and overthinking penalties. Dynamic Early Exit in Reasoning Models is the source behind that claim.

### [SLIDE 18] sl_17_where-more-compute-fails-noisy-search-and
**DIALOGUE:**
- **Speaker 1:** Where more compute fails: noisy search and visual forgetting: Accuracy versus compute curves flattening or declining for noisy search and multimodal long-CoT settings. SealQA: Raising the Bar for Reasoning in Search-Augmented Language Models is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. That matters because where more compute fails: noisy search and visual forgetting. SealQA: Raising the Bar for Reasoning in Search-Augmented Language Models supplies the evidence anchor.

### [SLIDE 19] sl_18_cheaper-compute-that-still-verifies-latent
**DIALOGUE:**
- **Speaker 1:** Cheaper compute that still verifies: latent descent and accelerate: Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output. $\nabla$-Reasoner: LLM Reasoning via Test-Time Gradient Descent in Latent Space is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a layered architecture view of Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output | components. The reason to care is that cheaper compute that still verifies: latent descent and accelerate. $\nabla$-Reasoner: LLM Reasoning via Test-Time Gradient Descent in Latent Space grounds that point.

### [SLIDE 20] sl_19_beyond-verbal-cot-latent-reasoning-substra
**DIALOGUE:**
- **Speaker 1:** Beyond verbal CoT: latent reasoning substrates: Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline. KaVa is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a coverage matrix for Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline | components. So read the visual as evidence that beyond verbal CoT: latent reasoning substrates. KaVa is the source behind that claim.

### [SLIDE 21] sl_20_diffusion-and-parallel-substrates-for-reas
**DIALOGUE:**
- **Speaker 1:** Diffusion and parallel substrates for reasoning: Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline. ESPO is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a layered architecture view of Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline |. The takeaway is that diffusion and parallel substrates for reasoning.

### [SLIDE 22] sl_21_grounding-reasoning-in-tools-code-executio
**DIALOGUE:**
- **Speaker 1:** Grounding reasoning in tools: code execution under RL: ReTool's interleaved loop: language reasoning emits code, executes it, and feeds results back into the reasoning trace under RL. ReTool: Reinforcement Learning for Strategic Tool Use in LLMs is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a source-grounded visual that maps named evidence to the slide takeaway. That matters because grounding reasoning in tools: code execution under RL. ReTool: Reinforcement Learning for Strategic Tool Use in LLMs grounds that point.

### [SLIDE 23] sl_22_agentic-search-and-long-context-reasoning
**DIALOGUE:**
- **Speaker 1:** Agentic search and long-context reasoning that recheck: Agentic controller over tools and memory plus LoongRL's plan-retrieve-reason-recheck loop with length transfer. ASearcher is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that agentic search and long-context reasoning that recheck. ASearcher is the source behind that claim.

### [SLIDE 24] sl_23_chain-of-thought-is-an-interface-not-a-fai
**DIALOGUE:**
- **Speaker 1:** Chain-of-thought is an interface, not a faithful proof: Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration outcomes. FaithCoT-Bench: Benchmarking Instance-Level Faithfulness of Chain-of-Thought Reasoning is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a coverage matrix for Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration. So read the visual as evidence that chain-of-thought is an interface, not a faithful proof. FaithCoT-Bench: Benchmarking Instance-Level Faithfulness of Chain-of-Thought Reasoning supplies the evidence anchor.

### [SLIDE 25] sl_24_contamination-resistant-generation-exposes
**DIALOGUE:**
- **Speaker 1:** Contamination-resistant generation exposes real reasoning gaps: Chart contrasting apparent gains on static vs dynamic benchmarks and accuracy collapse across complexity classes and tool ablation. BeyondBench is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that contamination-resistant generation exposes real reasoning gaps. BeyondBench grounds that point.

### [SLIDE 26] sl_25_process-aware-evaluation-where-scale-and-r
**DIALOGUE:**
- **Speaker 1:** Process-aware evaluation: where scale and reasoning stop helping: Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence as the persistent failure region. Can Large Language Models Match the Conclusions of Systematic Reviews? is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a map connecting Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence. That matters because process-aware evaluation: where scale and reasoning stop helping. Can Large Language Models Match the Conclusions of Systematic Reviews? is the source behind that claim.

### [SLIDE 27] s-resources
**DIALOGUE:**
- **Speaker 1:** Prepared by Nikolaos Vasiloglou.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that sources & further reading.
