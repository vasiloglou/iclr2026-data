# LLM reasoning, post-training, and test-time compute

<!--
GENERATED: 2026-06-11T00:31:20.059355
PRESENTATION_ID: 01_reasoning_post_training
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 01_reasoning_post_training
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: LLM reasoning, post-training, and test-time compute

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-003, SRC-004
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_llm-reasoning-post-training-and-test-time
BLUEPRINT_CLUSTER_ID: rlvr-reward-design
SOURCE_REFS: SRC-001, SRC-003, SRC-004
APPROVED_SOURCE_LABELS: SRC-001, SRC-003, SRC-004
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 corpus reframes LLM reasoning, post-training, and test-time compute around: Reward and verifier design is RLVR's true bottleneck; Stabilizing RLVR without collapsing diversity; What RLVR actually creates versus sharpens.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 corpus reframes LLM reasoning, post-training, and test-time compute around: Reward and verifier design is RLVR's true bottleneck; Stabilizing RLVR without collapsing diversity; What RLVR actually creates versus sharpens.
-->

---

## Slide 2: Sparse binary rewards under-credit reasoning in RLVR

- Establish that RLVR's central failure mode is credit assignment under weak verifiers and motivate hybrid/process rewards.
- Evidence: SRC-001, SRC-002
- Visual: mechanism_pipeline: A reasoning rollout reduced to a single binary verifier bit, showing where partial-credit and flawed-positive information is lost. | components: Base model rollout; Step 1 reasoning; Step 2 reasoning; Final answer; Binary verifier; Sparse reward signal; Policy update | edges: Reasoning steps -> Final answer; Final answer -> Binary verifier; Binary verifier -> Sparse reward signal; Sparse reward signal -> Policy update

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_sparse-binary-rewards-under-credit-reasoni
BLUEPRINT_CLUSTER_ID: rlvr-reward-design
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: mechanism_pipeline: A reasoning rollout reduced to a single binary verifier bit, showing where partial-credit and flawed-positive information is lost. | components: Base model rollout; Step 1 reasoning; Step 2 reasoning; Final answer; Binary verifier; Sparse reward signal; Policy update | edges: Reasoning steps -> Final answer; Final answer -> Binary verifier; Binary verifier -> Sparse reward signal; Sparse reward signal -> Policy update
NARRATION_BEAT: Yang, Liu and colleagues in LaSeR frame RLVR/RFT as the center of gravity for reasoning post-training, but warn that vanilla PPO and GRPO with sparse binary rewards systematically under-credit partial reasoning. When the only signal is a final correctness bit, intermediate steps that build toward a correct solution receive no gradient, and the optimizer cannot distinguish a lucky guess from a faithful derivation.
FIGURE_NEED: mechanism_pipeline: A reasoning rollout reduced to a single binary verifier bit, showing where partial-credit and flawed-positive information is lost. | components: Base model rollout; Step 1 reasoning; Step 2 reasoning; Final answer; Binary verifier; Sparse reward signal; Policy update | edges: Reasoning steps -> Final answer; Final answer -> Binary verifier; Binary verifier -> Sparse reward signal; Sparse reward signal -> Policy update
SPEAKER_NOTES: Yang, Liu and colleagues in LaSeR frame RLVR/RFT as the center of gravity for reasoning post-training, but warn that vanilla PPO and GRPO with sparse binary rewards systematically under-credit partial reasoning. When the only signal is a final correctness bit, intermediate steps that build toward a correct solution receive no gradient, and the optimizer cannot distinguish a lucky guess from a faithful derivation.
-->

---

## Slide 3: Flawed positives: RLVR rewards guessing and reasoning jumps

- Establish that RLVR's central failure mode is credit assignment under weak verifiers and motivate hybrid/process rewards.
- Evidence: SRC-003, SRC-001
- Visual: comparison_matrix: Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. | components: Faithful rollout; Flawed-positive rollout; Answer guessing; Reasoning jump; Outcome verifier; GenRM process penalty; Reliability-weighted reward | edges: Outcome verifier -> both rollouts pass; GenRM process penalty -> downweights flawed-positive rollout; Reliability-weighted reward -> favors faithful rollout

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_flawed-positives-rlvr-rewards-guessing-and
BLUEPRINT_CLUSTER_ID: rlvr-reward-design
SOURCE_REFS: SRC-003, SRC-001
APPROVED_SOURCE_LABELS: SRC-003, SRC-001
VISUAL_ROLE: comparison_matrix: Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. | components: Faithful rollout; Flawed-positive rollout; Answer guessing; Reasoning jump; Outcome verifier; GenRM process penalty; Reliability-weighted reward | edges: Outcome verifier -> both rollouts pass; GenRM process penalty -> downweights flawed-positive rollout; Reliability-weighted reward -> favors faithful rollout
NARRATION_BEAT: Ding, Zhang and colleagues in FAPO make the flawed-positive failure concrete: outcome-verified RLVR rewards rollouts that arrive at the correct answer via answer guessing or reasoning jumps, training the policy to exploit the verifier rather than reason. Because these rollouts are scored identically to faithful derivations, the policy has no incentive to internalize reliable reasoning.
FIGURE_NEED: comparison_matrix: Two rollouts that both pass the outcome verifier — one flawed, one faithful — and how a GenRM process penalty separates them. | components: Faithful rollout; Flawed-positive rollout; Answer guessing; Reasoning jump; Outcome verifier; GenRM process penalty; Reliability-weighted reward | edges: Outcome verifier -> both rollouts pass; GenRM process penalty -> downweights flawed-positive rollout; Reliability-weighted reward -> favors faithful rollout
SPEAKER_NOTES: Ding, Zhang and colleagues in FAPO make the flawed-positive failure concrete: outcome-verified RLVR rewards rollouts that arrive at the correct answer via answer guessing or reasoning jumps, training the policy to exploit the verifier rather than reason. Because these rollouts are scored identically to faithful derivations, the policy has no incentive to internalize reliable reasoning.
-->

---

## Slide 4: Hybrid sparse + dense rewards as a credit-assignment fix

- Establish that RLVR's central failure mode is credit assignment under weak verifiers and motivate hybrid/process rewards.
- Evidence: SRC-004, SRC-003
- Visual: tradeoff_map: Reward-design space spanning verifier-only, reward-model-only, and HERO, plotting trustworthiness against gradient density. | components: Verifier-only RL; Reward-model-only RL; HERO hybrid; Binary correctness anchor; Dense quality score; Reward hacking region; Sparse-gradient region | edges: Binary correctness anchor -> HERO hybrid; Dense quality score -> HERO hybrid; HERO hybrid -> outperforms verifier-only and reward-model-only

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_hybrid-sparse-dense-rewards-as-a-credit-as
BLUEPRINT_CLUSTER_ID: rlvr-reward-design
SOURCE_REFS: SRC-004, SRC-003
APPROVED_SOURCE_LABELS: SRC-004, SRC-003
VISUAL_ROLE: tradeoff_map: Reward-design space spanning verifier-only, reward-model-only, and HERO, plotting trustworthiness against gradient density. | components: Verifier-only RL; Reward-model-only RL; HERO hybrid; Binary correctness anchor; Dense quality score; Reward hacking region; Sparse-gradient region | edges: Binary correctness anchor -> HERO hybrid; Dense quality score -> HERO hybrid; HERO hybrid -> outperforms verifier-only and reward-model-only
NARRATION_BEAT: Tao, Kulikov, Saha, Wang, Xu and Li argue in Hybrid Reinforcement: when reward is sparse, better to be dense that the right answer is not to discard the verifier but to densify around it. Their HERO design keeps the binary correctness signal as an anchor while layering dense reward-model scores to supply gradient on partial progress, directly attacking the credit-assignment gap from the previous slides.
FIGURE_NEED: tradeoff_map: Reward-design space spanning verifier-only, reward-model-only, and HERO, plotting trustworthiness against gradient density. | components: Verifier-only RL; Reward-model-only RL; HERO hybrid; Binary correctness anchor; Dense quality score; Reward hacking region; Sparse-gradient region | edges: Binary correctness anchor -> HERO hybrid; Dense quality score -> HERO hybrid; HERO hybrid -> outperforms verifier-only and reward-model-only
SPEAKER_NOTES: Tao, Kulikov, Saha, Wang, Xu and Li argue in Hybrid Reinforcement: when reward is sparse, better to be dense that the right answer is not to discard the verifier but to densify around it. Their HERO design keeps the binary correctness signal as an anchor while layering dense reward-model scores to supply gradient on partial progress, directly attacking the credit-assignment gap from the previous slides.
-->

---

## Slide 5: Where reward lands: sparse but critical token-level edits

- Establish that RLVR's central failure mode is credit assignment under weak verifiers and motivate hybrid/process rewards.
- Evidence: SRC-005, SRC-001
- Visual: evidence_chart: Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps. | components: Full token sequence; Critical RL-token subset; Token-swap ablation; Performance recovered; Performance destroyed; Last-token self-reward signal; Process-level penalty | edges: Critical RL-token subset -> carries most of gain; Token-swap ablation -> recovers or destroys performance; Last-token self-reward signal -> targets critical tokens

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_where-reward-lands-sparse-but-critical-tok
BLUEPRINT_CLUSTER_ID: rlvr-reward-design
SOURCE_REFS: SRC-005, SRC-001
APPROVED_SOURCE_LABELS: SRC-005, SRC-001
VISUAL_ROLE: evidence_chart: Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps. | components: Full token sequence; Critical RL-token subset; Token-swap ablation; Performance recovered; Performance destroyed; Last-token self-reward signal; Process-level penalty | edges: Critical RL-token subset -> carries most of gain; Token-swap ablation -> recovers or destroys performance; Last-token self-reward signal -> targets critical tokens
NARRATION_BEAT: Meng, Huang, Wei and colleagues show in Sparse but Critical that RLVR's effect on the policy is not diffuse: it concentrates on a small fraction of token-level distributional changes, and swapping just those RL-chosen tokens can recover or destroy much of the performance gain. This means weak verifiers don't just waste signal — they misplace it onto the wrong critical tokens, which is exactly the credit-assignment failure mode.
FIGURE_NEED: evidence_chart: Token-level heatmap showing the small critical-token subset that carries the RLVR gain, with an ablation of token swaps. | components: Full token sequence; Critical RL-token subset; Token-swap ablation; Performance recovered; Performance destroyed; Last-token self-reward signal; Process-level penalty | edges: Critical RL-token subset -> carries most of gain; Token-swap ablation -> recovers or destroys performance; Last-token self-reward signal -> targets critical tokens
SPEAKER_NOTES: Meng, Huang, Wei and colleagues show in Sparse but Critical that RLVR's effect on the policy is not diffuse: it concentrates on a small fraction of token-level distributional changes, and swapping just those RL-chosen tokens can recover or destroy much of the performance gain. This means weak verifiers don't just waste signal — they misplace it onto the wrong critical tokens, which is exactly the credit-assignment failure mode.
-->

---

## Slide 6: Reverse-KL RLVR drives diversity collapse and forgetting

- Show how to stabilize RLVR without collapsing diversity and clarify when RL sharpens versus composes new skills.
- Evidence: SRC-006, SRC-007
- Visual: comparison_matrix: Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention | components: Reverse-KL objective; Mass-covering divergence; Reference policy support; Pass@1; Pass@k; Out-of-domain skills; Mode collapse | edges: Reverse-KL -> mode collapse; Mode collapse -> Pass@k degradation; Mass-covering divergence -> Pass@k preserved; Reverse-KL -> out-of-domain forgetting

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_reverse-kl-rlvr-drives-diversity-collapse
BLUEPRINT_CLUSTER_ID: rlvr-stability-diversity
SOURCE_REFS: SRC-006, SRC-007
APPROVED_SOURCE_LABELS: SRC-006, SRC-007
VISUAL_ROLE: comparison_matrix: Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention | components: Reverse-KL objective; Mass-covering divergence; Reference policy support; Pass@1; Pass@k; Out-of-domain skills; Mode collapse | edges: Reverse-KL -> mode collapse; Mode collapse -> Pass@k degradation; Mass-covering divergence -> Pass@k preserved; Reverse-KL -> out-of-domain forgetting
NARRATION_BEAT: Li, Zhou, Hao and colleagues argue in DPH-RL that the neglected key to diversity collapse is the divergence itself: reverse-KL is mode-seeking, so standard RLVR concentrates probability mass on a few high-reward trajectories and quietly erases alternatives. The visible cost is degraded Pass@k and catastrophic forgetting of out-of-domain skills the base model already had.
FIGURE_NEED: comparison_matrix: Reverse-KL vs mass-covering divergence across mode coverage, Pass@k, and out-of-domain retention | components: Reverse-KL objective; Mass-covering divergence; Reference policy support; Pass@1; Pass@k; Out-of-domain skills; Mode collapse | edges: Reverse-KL -> mode collapse; Mode collapse -> Pass@k degradation; Mass-covering divergence -> Pass@k preserved; Reverse-KL -> out-of-domain forgetting
SPEAKER_NOTES: Li, Zhou, Hao and colleagues argue in DPH-RL that the neglected key to diversity collapse is the divergence itself: reverse-KL is mode-seeking, so standard RLVR concentrates probability mass on a few high-reward trajectories and quietly erases alternatives. The visible cost is degraded Pass@k and catastrophic forgetting of out-of-domain skills the base model already had.
-->

---

## Slide 7: Match the reward distribution, don't just maximize its scalar

- Show how to stabilize RLVR without collapsing diversity and clarify when RL sharpens versus composes new skills.
- Evidence: SRC-008, SRC-006
- Visual: mechanism_pipeline: From scalar reward maximization to full reward-distribution matching and its effect on trajectory diversity | components: Rollout trajectories; Scalar reward; Reward distribution; FlowRL matching objective; Policy update; GRPO/PPO baseline; Math/code benchmarks | edges: Scalar reward -> single mode; Reward distribution -> FlowRL matching; FlowRL matching -> diverse correct trajectories; FlowRL -> outperforms GRPO/PPO

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_match-the-reward-distribution-don-t-just-m
BLUEPRINT_CLUSTER_ID: rlvr-stability-diversity
SOURCE_REFS: SRC-008, SRC-006
APPROVED_SOURCE_LABELS: SRC-008, SRC-006
VISUAL_ROLE: mechanism_pipeline: From scalar reward maximization to full reward-distribution matching and its effect on trajectory diversity | components: Rollout trajectories; Scalar reward; Reward distribution; FlowRL matching objective; Policy update; GRPO/PPO baseline; Math/code benchmarks | edges: Scalar reward -> single mode; Reward distribution -> FlowRL matching; FlowRL matching -> diverse correct trajectories; FlowRL -> outperforms GRPO/PPO
NARRATION_BEAT: Zhu, Cheng, Zhang and colleagues introduce FlowRL, which reframes the objective from maximizing a scalar reward to matching the full reward distribution. Because scalar maximization is inherently mode-seeking, it discards low-probability but valid solution paths; distribution matching instead spreads probability across the family of high-reward trajectories.
FIGURE_NEED: mechanism_pipeline: From scalar reward maximization to full reward-distribution matching and its effect on trajectory diversity | components: Rollout trajectories; Scalar reward; Reward distribution; FlowRL matching objective; Policy update; GRPO/PPO baseline; Math/code benchmarks | edges: Scalar reward -> single mode; Reward distribution -> FlowRL matching; FlowRL matching -> diverse correct trajectories; FlowRL -> outperforms GRPO/PPO
SPEAKER_NOTES: Zhu, Cheng, Zhang and colleagues introduce FlowRL, which reframes the objective from maximizing a scalar reward to matching the full reward distribution. Because scalar maximization is inherently mode-seeking, it discards low-probability but valid solution paths; distribution matching instead spreads probability across the family of high-reward trajectories.
-->

---

## Slide 8: Stabilizing and cheapening RLVR with off-policy reuse

- Show how to stabilize RLVR without collapsing diversity and clarify when RL sharpens versus composes new skills.
- Evidence: SRC-009, SRC-010
- Visual: mechanism_pipeline: Off-policy buffer reuse with prioritization, quantile baselines, and trust regions feeding a stabilized policy update | components: Experience buffer; Prioritized selection; Quantile baseline; Trust region; Curvature-aware step; Policy update; Math reasoning benchmark | data: ReMix rollout reduction: 30x–450x | edges: Experience buffer -> prioritized selection; Prioritized selection -> policy update; Quantile baseline -> stabilized gradient; Off-policy reuse -> 30x–450x less data

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_stabilizing-and-cheapening-rlvr-with-off-p
BLUEPRINT_CLUSTER_ID: rlvr-stability-diversity
SOURCE_REFS: SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-009, SRC-010
VISUAL_ROLE: mechanism_pipeline: Off-policy buffer reuse with prioritization, quantile baselines, and trust regions feeding a stabilized policy update | components: Experience buffer; Prioritized selection; Quantile baseline; Trust region; Curvature-aware step; Policy update; Math reasoning benchmark | data: ReMix rollout reduction: 30x–450x | edges: Experience buffer -> prioritized selection; Prioritized selection -> policy update; Quantile baseline -> stabilized gradient; Off-policy reuse -> 30x–450x less data
NARRATION_BEAT: Zhan, Li, Wang and colleagues show in CAPO that RLVR stabilizes through a stack of mechanisms: off-policy experience reuse, prioritized experience selection, quantile-based baselines, trust regions, and curvature awareness, all under a simplified policy-gradient formulation. The combination both stabilizes training dynamics and improves sample efficiency rather than relying on fresh on-policy rollouts.
FIGURE_NEED: mechanism_pipeline: Off-policy buffer reuse with prioritization, quantile baselines, and trust regions feeding a stabilized policy update | components: Experience buffer; Prioritized selection; Quantile baseline; Trust region; Curvature-aware step; Policy update; Math reasoning benchmark | data: ReMix rollout reduction: 30x–450x | edges: Experience buffer -> prioritized selection; Prioritized selection -> policy update; Quantile baseline -> stabilized gradient; Off-policy reuse -> 30x–450x less data
SPEAKER_NOTES: Zhan, Li, Wang and colleagues show in CAPO that RLVR stabilizes through a stack of mechanisms: off-policy experience reuse, prioritized experience selection, quantile-based baselines, trust regions, and curvature awareness, all under a simplified policy-gradient formulation. The combination both stabilizes training dynamics and improves sample efficiency rather than relying on fresh on-policy rollouts.
-->

---

## Slide 9: Does RL sharpen latent modes or compose genuinely new skills?

- Show how to stabilize RLVR without collapsing diversity and clarify when RL sharpens versus composes new skills.
- Evidence: SRC-011, SRC-012
- Visual: tradeoff_map: Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence | components: Atomic skill f; Atomic skill g; Composed skill f(g(x)); Base pass@k; RL sharpening regime; RL composition regime; Causal-reasoning testbed | edges: f + g -> f(g(x)) via RL; Low base pass@k -> sharpening only; High base pass@k -> shortcuts work; Model-task alignment -> RL gains

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_does-rl-sharpen-latent-modes-or-compose-ge
BLUEPRINT_CLUSTER_ID: rlvr-mechanism-transfer
SOURCE_REFS: SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-011, SRC-012
VISUAL_ROLE: tradeoff_map: Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence | components: Atomic skill f; Atomic skill g; Composed skill f(g(x)); Base pass@k; RL sharpening regime; RL composition regime; Causal-reasoning testbed | edges: f + g -> f(g(x)) via RL; Low base pass@k -> sharpening only; High base pass@k -> shortcuts work; Model-task alignment -> RL gains
NARRATION_BEAT: Yuan, Chen, Zhang and colleagues show in 'From f(x) and g(x) to f(g(x))' that RL can produce genuinely new compositional skills by composing previously learned atomic skills, with cross-task transfer that does not emerge under next-token training. This is direct evidence against the pure-sharpening view: RL is doing more than reweighting existing trajectories.
FIGURE_NEED: tradeoff_map: Axis of base pass@k competence vs. RL outcome: sharpening at low competence, composition and transfer at sufficient competence | components: Atomic skill f; Atomic skill g; Composed skill f(g(x)); Base pass@k; RL sharpening regime; RL composition regime; Causal-reasoning testbed | edges: f + g -> f(g(x)) via RL; Low base pass@k -> sharpening only; High base pass@k -> shortcuts work; Model-task alignment -> RL gains
SPEAKER_NOTES: Yuan, Chen, Zhang and colleagues show in 'From f(x) and g(x) to f(g(x))' that RL can produce genuinely new compositional skills by composing previously learned atomic skills, with cross-task transfer that does not emerge under next-token training. This is direct evidence against the pure-sharpening view: RL is doing more than reweighting existing trajectories.
-->

---

## Slide 10: What transfers, and how to select models before RL

- Show how to stabilize RLVR without collapsing diversity and clarify when RL sharpens versus composes new skills.
- Evidence: SRC-013, SRC-014, SRC-007
- Visual: evidence_chart: Predictors of post-RL success and cross-domain transfer reliability across math benchmarks and unseen domains | components: SFT score predictor; Generalization loss predictor; Pass@large-k predictor; In-domain RL gain; Out-of-domain transfer; KL-minimal RL solution; SFT trajectory reshaping | data: Evaluated across hundreds of models, 7 math benchmarks | edges: SFT score -> misleading selection; Generalization loss -> predicts post-RL; Pass@large-k -> predicts post-RL; Domain shift -> transfer gains vanish

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_what-transfers-and-how-to-select-models-be
BLUEPRINT_CLUSTER_ID: rlvr-mechanism-transfer
SOURCE_REFS: SRC-013, SRC-014, SRC-007
APPROVED_SOURCE_LABELS: SRC-013, SRC-014, SRC-007
VISUAL_ROLE: evidence_chart: Predictors of post-RL success and cross-domain transfer reliability across math benchmarks and unseen domains | components: SFT score predictor; Generalization loss predictor; Pass@large-k predictor; In-domain RL gain; Out-of-domain transfer; KL-minimal RL solution; SFT trajectory reshaping | data: Evaluated across hundreds of models, 7 math benchmarks | edges: SFT score -> misleading selection; Generalization loss -> predicts post-RL; Pass@large-k -> predicts post-RL; Domain shift -> transfer gains vanish
NARRATION_BEAT: Hu, Zhu, Kellermann and colleagues show in 'Breaking Barriers' that RLVR gains generalize inconsistently to unseen domains and can vanish entirely when the target domain has a different reasoning pattern — so transfer is contingent, not guaranteed. Kang, Kuchnik, Padthe and colleagues sharpen the practical implication in their SFT-RL 'Quagmires' study: high SFT scores can mislead RL checkpoint selection, while generalization loss and Pass@large-k are far better predictors of post-RL outcomes across hundreds of models and seven math benchmarks.
FIGURE_NEED: evidence_chart: Predictors of post-RL success and cross-domain transfer reliability across math benchmarks and unseen domains | components: SFT score predictor; Generalization loss predictor; Pass@large-k predictor; In-domain RL gain; Out-of-domain transfer; KL-minimal RL solution; SFT trajectory reshaping | data: Evaluated across hundreds of models, 7 math benchmarks | edges: SFT score -> misleading selection; Generalization loss -> predicts post-RL; Pass@large-k -> predicts post-RL; Domain shift -> transfer gains vanish
SPEAKER_NOTES: Hu, Zhu, Kellermann and colleagues show in 'Breaking Barriers' that RLVR gains generalize inconsistently to unseen domains and can vanish entirely when the target domain has a different reasoning pattern — so transfer is contingent, not guaranteed. Kang, Kuchnik, Padthe and colleagues sharpen the practical implication in their SFT-RL 'Quagmires' study: high SFT scores can mislead RL checkpoint selection, while generalization loss and Pass@large-k are far better predictors of post-RL outcomes across hundreds of models and seven math benchmarks.
-->

---

## Slide 11: Front-loading reasoning data into pretraining beats late SFT

- Connect pretraining data front-loading, self-play co-evolution, and inference-time elicitation as alternatives to costly labels.
- Evidence: SRC-015, SRC-016
- Visual: comparison_matrix: Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality, alongside open vs proprietary recipes. | components: Pretraining front-loading stage; Late SFT stage; Reasoning durability axis; Data-quality sensitivity axis; OpenThoughts public recipe; Proprietary distilled baseline; AIME / LiveCodeBench / GPQA benchmarks | data: OpenThoughts: strong AIME, LiveCodeBench, GPQA on public dat; SFT more sensitive to data quality than pretraining | edges: Front-loading pretraining -> durable reasoning gains; Late SFT -> partial, quality-sensitive recovery; Open data recipe -> matches proprietary distillation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_front-loading-reasoning-data-into-pretrain
BLUEPRINT_CLUSTER_ID: data-selfplay-elicitation
SOURCE_REFS: SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-015, SRC-016
VISUAL_ROLE: comparison_matrix: Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality, alongside open vs proprietary recipes. | components: Pretraining front-loading stage; Late SFT stage; Reasoning durability axis; Data-quality sensitivity axis; OpenThoughts public recipe; Proprietary distilled baseline; AIME / LiveCodeBench / GPQA benchmarks | data: OpenThoughts: strong AIME, LiveCodeBench, GPQA on public dat; SFT more sensitive to data quality than pretraining | edges: Front-loading pretraining -> durable reasoning gains; Late SFT -> partial, quality-sensitive recovery; Open data recipe -> matches proprietary distillation
NARRATION_BEAT: Akter, Prabhumoye, Choi and colleagues argue in Front-Loading Reasoning that the timing of reasoning data matters: front-loading diverse reasoning traces during pretraining produces durable capability that later SFT cannot fully reproduce, while SFT itself is far more sensitive to data quality. This reframes the data question from 'how much to fine-tune' to 'when in the curriculum reasoning must enter.'
FIGURE_NEED: comparison_matrix: Compares where reasoning data is injected (pretraining vs SFT) against durability of gains and sensitivity to data quality, alongside open vs proprietary recipes. | components: Pretraining front-loading stage; Late SFT stage; Reasoning durability axis; Data-quality sensitivity axis; OpenThoughts public recipe; Proprietary distilled baseline; AIME / LiveCodeBench / GPQA benchmarks | data: OpenThoughts: strong AIME, LiveCodeBench, GPQA on public dat; SFT more sensitive to data quality than pretraining | edges: Front-loading pretraining -> durable reasoning gains; Late SFT -> partial, quality-sensitive recovery; Open data recipe -> matches proprietary distillation
SPEAKER_NOTES: Akter, Prabhumoye, Choi and colleagues argue in Front-Loading Reasoning that the timing of reasoning data matters: front-loading diverse reasoning traces during pretraining produces durable capability that later SFT cannot fully reproduce, while SFT itself is far more sensitive to data quality. This reframes the data question from 'how much to fine-tune' to 'when in the curriculum reasoning must enter.'
-->

---

## Slide 12: Self-play co-evolution to cut reliance on human labels

- Connect pretraining data front-loading, self-play co-evolution, and inference-time elicitation as alternatives to costly labels.
- Evidence: SRC-017, SRC-015
- Visual: mechanism_pipeline: Closed-loop self-play system where challenger proposes tasks, solver answers, verifier scores, and both networks co-evolve from a shared base model. | components: Shared base model; Challenger / task proposer; Solver agent; Verifier; Search agent; Co-evolution update loop; Self-generated reward signal | data: No human labels required in the co-evolution loop | edges: Challenger -> targeted tasks for solver; Solver output -> verifier scoring; Verifier reward -> co-evolution of both agents

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_self-play-co-evolution-to-cut-reliance-on
BLUEPRINT_CLUSTER_ID: data-selfplay-elicitation
SOURCE_REFS: SRC-017, SRC-015
APPROVED_SOURCE_LABELS: SRC-017, SRC-015
VISUAL_ROLE: mechanism_pipeline: Closed-loop self-play system where challenger proposes tasks, solver answers, verifier scores, and both networks co-evolve from a shared base model. | components: Shared base model; Challenger / task proposer; Solver agent; Verifier; Search agent; Co-evolution update loop; Self-generated reward signal | data: No human labels required in the co-evolution loop | edges: Challenger -> targeted tasks for solver; Solver output -> verifier scoring; Verifier reward -> co-evolution of both agents
NARRATION_BEAT: Liu, Yu and colleagues introduce R-Zero, where a solver and a challenger co-evolve: the challenger proposes tasks targeted at the solver's frontier, and the solver improves against an automatically maintained difficulty gradient. By co-training solvers, challengers, verifiers, task proposers, and search agents, the system manufactures its own supervision signal instead of paying for human labels.
FIGURE_NEED: mechanism_pipeline: Closed-loop self-play system where challenger proposes tasks, solver answers, verifier scores, and both networks co-evolve from a shared base model. | components: Shared base model; Challenger / task proposer; Solver agent; Verifier; Search agent; Co-evolution update loop; Self-generated reward signal | data: No human labels required in the co-evolution loop | edges: Challenger -> targeted tasks for solver; Solver output -> verifier scoring; Verifier reward -> co-evolution of both agents
SPEAKER_NOTES: Liu, Yu and colleagues introduce R-Zero, where a solver and a challenger co-evolve: the challenger proposes tasks targeted at the solver's frontier, and the solver improves against an automatically maintained difficulty gradient. By co-training solvers, challengers, verifiers, task proposers, and search agents, the system manufactures its own supervision signal instead of paying for human labels.
-->

---

## Slide 13: Eliciting latent reasoning without full RL post-training

- Connect pretraining data front-loading, self-play co-evolution, and inference-time elicitation as alternatives to costly labels.
- Evidence: SRC-018, SRC-017
- Visual: tradeoff_map: Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. | components: Base model latent capacity; Sampling / best-of-N; Prefix optimization; Prompt evolution; Activation steering; Inference-time search; Full RL post-training baseline | data: Elicitation requires no full RL post-training pass | edges: Latent capacity -> surfaced by elicitation; Prefix optimization / steering -> low cost, weaker control; Full RL -> higher cost, stronger steering

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_eliciting-latent-reasoning-without-full-rl
BLUEPRINT_CLUSTER_ID: data-selfplay-elicitation
SOURCE_REFS: SRC-018, SRC-017
APPROVED_SOURCE_LABELS: SRC-018, SRC-017
VISUAL_ROLE: tradeoff_map: Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. | components: Base model latent capacity; Sampling / best-of-N; Prefix optimization; Prompt evolution; Activation steering; Inference-time search; Full RL post-training baseline | data: Elicitation requires no full RL post-training pass | edges: Latent capacity -> surfaced by elicitation; Prefix optimization / steering -> low cost, weaker control; Full RL -> higher cost, stronger steering
NARRATION_BEAT: Agrawal, Tan, Soylu and colleagues, in the COLD-Steer line of work, argue that base models already encode substantial latent reasoning capacity that can be elicited by sampling, prefix optimization, prompt evolution, activation steering, or inference-time search — without paying for full RL post-training. This dovetails with the talk's earlier finding that RLVR often sharpens latent modes rather than creating new ones.
FIGURE_NEED: tradeoff_map: Maps elicitation techniques against cost and control, contrasting label-light inference-time methods with full RL post-training. | components: Base model latent capacity; Sampling / best-of-N; Prefix optimization; Prompt evolution; Activation steering; Inference-time search; Full RL post-training baseline | data: Elicitation requires no full RL post-training pass | edges: Latent capacity -> surfaced by elicitation; Prefix optimization / steering -> low cost, weaker control; Full RL -> higher cost, stronger steering
SPEAKER_NOTES: Agrawal, Tan, Soylu and colleagues, in the COLD-Steer line of work, argue that base models already encode substantial latent reasoning capacity that can be elicited by sampling, prefix optimization, prompt evolution, activation steering, or inference-time search — without paying for full RL post-training. This dovetails with the talk's earlier finding that RLVR often sharpens latent modes rather than creating new ones.
-->

---

## Slide 14: In-context RL: improving at inference from scalar rewards alone

- Connect pretraining data front-loading, self-play co-evolution, and inference-time elicitation as alternatives to costly labels.
- Evidence: SRC-019, SRC-018
- Visual: mechanism_pipeline: Inference-time loop where the model conditions on a history of past attempts and their scalar rewards to produce improved next attempts. | components: Initial attempt; Scalar reward signal; Attempt + reward history buffer; ICRL prompting policy; Self-Refine baseline; Reflexion baseline; Benchmarks: games / writing / ScienceWorld / math | data: ICRL > Self-Refine and Reflexion across 4 domains; No weight updates required | edges: Prior attempts + rewards -> conditioning context; ICRL context -> improved next attempt; ICRL -> outperforms Self-Refine / Reflexion

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_in-context-rl-improving-at-inference-from
BLUEPRINT_CLUSTER_ID: data-selfplay-elicitation
SOURCE_REFS: SRC-019, SRC-018
APPROVED_SOURCE_LABELS: SRC-019, SRC-018
VISUAL_ROLE: mechanism_pipeline: Inference-time loop where the model conditions on a history of past attempts and their scalar rewards to produce improved next attempts. | components: Initial attempt; Scalar reward signal; Attempt + reward history buffer; ICRL prompting policy; Self-Refine baseline; Reflexion baseline; Benchmarks: games / writing / ScienceWorld / math | data: ICRL > Self-Refine and Reflexion across 4 domains; No weight updates required | edges: Prior attempts + rewards -> conditioning context; ICRL context -> improved next attempt; ICRL -> outperforms Self-Refine / Reflexion
NARRATION_BEAT: Song, Moeini, Wang, Chandra and Zhang show in 'Reward Is Enough: LLMs Are In-Context Reinforcement Learners' that models can act as in-context RL agents, improving during inference by conditioning on prior attempts and the scalar rewards those attempts received. This pushes elicitation one step further: even the optimization happens at inference time, with no gradient updates.
FIGURE_NEED: mechanism_pipeline: Inference-time loop where the model conditions on a history of past attempts and their scalar rewards to produce improved next attempts. | components: Initial attempt; Scalar reward signal; Attempt + reward history buffer; ICRL prompting policy; Self-Refine baseline; Reflexion baseline; Benchmarks: games / writing / ScienceWorld / math | data: ICRL > Self-Refine and Reflexion across 4 domains; No weight updates required | edges: Prior attempts + rewards -> conditioning context; ICRL context -> improved next attempt; ICRL -> outperforms Self-Refine / Reflexion
SPEAKER_NOTES: Song, Moeini, Wang, Chandra and Zhang show in 'Reward Is Enough: LLMs Are In-Context Reinforcement Learners' that models can act as in-context RL agents, improving during inference by conditioning on prior attempts and the scalar rewards those attempts received. This pushes elicitation one step further: even the optimization happens at inference time, with no gradient updates.
-->

---

## Slide 15: Reframing test-time compute as uncertainty-driven allocation

- Reframe test-time compute as uncertainty-driven allocation and verification, noting where more compute fails.
- Evidence: SRC-020, SRC-021
- Visual: tradeoff_map: Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation | components: Majority voting baseline; Raw PRM scoring; Calibrated PRM aggregation; LLM-PRM pair weighting; Compute budget axis; Accuracy axis | data: 21.3% of compute for matched or better accuracy; Raw PRM < majority voting when uncalibrated | edges: Calibration -> PRM reliability; Learned weighting -> accuracy at lower compute; Raw PRM -> degraded accuracy

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_reframing-test-time-compute-as-uncertainty
BLUEPRINT_CLUSTER_ID: adaptive-test-time-compute
SOURCE_REFS: SRC-020, SRC-021
APPROVED_SOURCE_LABELS: SRC-020, SRC-021
VISUAL_ROLE: tradeoff_map: Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation | components: Majority voting baseline; Raw PRM scoring; Calibrated PRM aggregation; LLM-PRM pair weighting; Compute budget axis; Accuracy axis | data: 21.3% of compute for matched or better accuracy; Raw PRM < majority voting when uncalibrated | edges: Calibration -> PRM reliability; Learned weighting -> accuracy at lower compute; Raw PRM -> degraded accuracy
NARRATION_BEAT: Kuang, Wang and colleagues in Optimal Aggregation of LLM and PRM Signals reframe test-time scaling as a calibration problem: raw PRM signals can actually be worse than simple majority voting unless they are calibrated against the generator. Their learned weighting across LLM-PRM pairs recovers and exceeds vanilla voting while consuming only about 21.3% of the computation, showing that smarter allocation, not more samples, is the lever.
FIGURE_NEED: tradeoff_map: Accuracy versus compute budget comparing uniform voting, raw PRM, and calibrated LLM-PRM aggregation | components: Majority voting baseline; Raw PRM scoring; Calibrated PRM aggregation; LLM-PRM pair weighting; Compute budget axis; Accuracy axis | data: 21.3% of compute for matched or better accuracy; Raw PRM < majority voting when uncalibrated | edges: Calibration -> PRM reliability; Learned weighting -> accuracy at lower compute; Raw PRM -> degraded accuracy
SPEAKER_NOTES: Kuang, Wang and colleagues in Optimal Aggregation of LLM and PRM Signals reframe test-time scaling as a calibration problem: raw PRM signals can actually be worse than simple majority voting unless they are calibrated against the generator. Their learned weighting across LLM-PRM pairs recovers and exceeds vanilla voting while consuming only about 21.3% of the computation, showing that smarter allocation, not more samples, is the lever.
-->

---

## Slide 16: Knowing when to stop: early exit and overthinking penalties

- Reframe test-time compute as uncertainty-driven allocation and verification, noting where more compute fails.
- Evidence: SRC-022, SRC-021
- Visual: mechanism_pipeline: Reasoning trace with a learned halting controller that exits early once confidence is sufficient | components: Reasoning step generator; Confidence/uncertainty monitor; Early-exit controller; Token budget tracker; Final answer; Overthinking region | data: Fewer tokens at equal or higher accuracy; Overthinking degrades accuracy | edges: Confidence monitor -> early-exit controller; Early exit -> token savings; Excess steps -> overthinking error

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_knowing-when-to-stop-early-exit-and-overth
BLUEPRINT_CLUSTER_ID: adaptive-test-time-compute
SOURCE_REFS: SRC-022, SRC-021
APPROVED_SOURCE_LABELS: SRC-022, SRC-021
VISUAL_ROLE: mechanism_pipeline: Reasoning trace with a learned halting controller that exits early once confidence is sufficient | components: Reasoning step generator; Confidence/uncertainty monitor; Early-exit controller; Token budget tracker; Final answer; Overthinking region | data: Fewer tokens at equal or higher accuracy; Overthinking degrades accuracy | edges: Confidence monitor -> early-exit controller; Early exit -> token savings; Excess steps -> overthinking error
NARRATION_BEAT: Han, Huang and colleagues in Dynamic Early Exit in Reasoning Models show that large reasoning models overthink, and that RL and test-time methods which learn when to stop or truncate the chain improve accuracy while reducing token cost. This converts the chain length itself into a controllable decision rather than a fixed hyperparameter.
FIGURE_NEED: mechanism_pipeline: Reasoning trace with a learned halting controller that exits early once confidence is sufficient | components: Reasoning step generator; Confidence/uncertainty monitor; Early-exit controller; Token budget tracker; Final answer; Overthinking region | data: Fewer tokens at equal or higher accuracy; Overthinking degrades accuracy | edges: Confidence monitor -> early-exit controller; Early exit -> token savings; Excess steps -> overthinking error
SPEAKER_NOTES: Han, Huang and colleagues in Dynamic Early Exit in Reasoning Models show that large reasoning models overthink, and that RL and test-time methods which learn when to stop or truncate the chain improve accuracy while reducing token cost. This converts the chain length itself into a controllable decision rather than a fixed hyperparameter.
-->

---

## Slide 17: Where more compute fails: noisy search and visual forgetting

- Reframe test-time compute as uncertainty-driven allocation and verification, noting where more compute fails.
- Evidence: SRC-023, SRC-024
- Visual: evidence_chart: Accuracy versus compute curves flattening or declining for noisy search and multimodal long-CoT settings | components: SealQA conflicting-search task; Frontier reasoning model; Compute budget axis; Multimodal reasoning chain; Perception-aware reward; Visual grounding anchor | data: Accuracy plateaus or declines with more compute; Long CoT -> visual forgetting | edges: More compute -> plateau under conflicting search; Long reasoning -> visual forgetting; Perception reward -> restored grounding

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_where-more-compute-fails-noisy-search-and
BLUEPRINT_CLUSTER_ID: adaptive-test-time-compute
SOURCE_REFS: SRC-023, SRC-024
APPROVED_SOURCE_LABELS: SRC-023, SRC-024
VISUAL_ROLE: evidence_chart: Accuracy versus compute curves flattening or declining for noisy search and multimodal long-CoT settings | components: SealQA conflicting-search task; Frontier reasoning model; Compute budget axis; Multimodal reasoning chain; Perception-aware reward; Visual grounding anchor | data: Accuracy plateaus or declines with more compute; Long CoT -> visual forgetting | edges: More compute -> plateau under conflicting search; Long reasoning -> visual forgetting; Perception reward -> restored grounding
NARRATION_BEAT: Pham, Vu and colleagues in SealQA show that noisy and conflicting search remains hard even for frontier reasoning models, and that increasing test-time compute can plateau or even decline rather than reliably improve accuracy. This is the clearest counterexample to monotone scaling: when the bottleneck is conflicting evidence, more sampling does not resolve it.
FIGURE_NEED: evidence_chart: Accuracy versus compute curves flattening or declining for noisy search and multimodal long-CoT settings | components: SealQA conflicting-search task; Frontier reasoning model; Compute budget axis; Multimodal reasoning chain; Perception-aware reward; Visual grounding anchor | data: Accuracy plateaus or declines with more compute; Long CoT -> visual forgetting | edges: More compute -> plateau under conflicting search; Long reasoning -> visual forgetting; Perception reward -> restored grounding
SPEAKER_NOTES: Pham, Vu and colleagues in SealQA show that noisy and conflicting search remains hard even for frontier reasoning models, and that increasing test-time compute can plateau or even decline rather than reliably improve accuracy. This is the clearest counterexample to monotone scaling: when the bottleneck is conflicting evidence, more sampling does not resolve it.
-->

---

## Slide 18: Cheaper compute that still verifies: latent descent and accelerate

- Reframe test-time compute as uncertainty-driven allocation and verification, noting where more compute fails.
- Evidence: SRC-025, SRC-021, SRC-020
- Visual: architecture: Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output | components: Token logit latent state; Likelihood signal; Reward/verifier signal; Gradient descent step; Speculative decoding; Sparse/KV-cache; Asynchronous conformal prediction; Verified answer | data: +20% math accuracy; Reduced model calls; Acceleration with minimal accuracy loss | edges: Reward signal -> gradient step; Gradient step -> fewer model calls; Speculative + sparse KV -> faster TTS; Conformal prediction -> bounded accuracy loss

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_cheaper-compute-that-still-verifies-latent
BLUEPRINT_CLUSTER_ID: adaptive-test-time-compute
SOURCE_REFS: SRC-025, SRC-021, SRC-020
APPROVED_SOURCE_LABELS: SRC-025, SRC-021, SRC-020
VISUAL_ROLE: architecture: Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output | components: Token logit latent state; Likelihood signal; Reward/verifier signal; Gradient descent step; Speculative decoding; Sparse/KV-cache; Asynchronous conformal prediction; Verified answer | data: +20% math accuracy; Reduced model calls; Acceleration with minimal accuracy loss | edges: Reward signal -> gradient step; Gradient step -> fewer model calls; Speculative + sparse KV -> faster TTS; Conformal prediction -> bounded accuracy loss
NARRATION_BEAT: Wang, Cai and colleagues in nabla-Reasoner perform test-time gradient descent over token logits driven by likelihood and reward signals, improving math accuracy by over 20% while reducing model calls. This shows uncertainty-driven compute can operate inside latent space, using the reward signal as a verifier rather than only reranking discrete samples.
FIGURE_NEED: architecture: Latent test-time optimization loop alongside an accelerated decoding stack feeding a verified output | components: Token logit latent state; Likelihood signal; Reward/verifier signal; Gradient descent step; Speculative decoding; Sparse/KV-cache; Asynchronous conformal prediction; Verified answer | data: +20% math accuracy; Reduced model calls; Acceleration with minimal accuracy loss | edges: Reward signal -> gradient step; Gradient step -> fewer model calls; Speculative + sparse KV -> faster TTS; Conformal prediction -> bounded accuracy loss
SPEAKER_NOTES: Wang, Cai and colleagues in nabla-Reasoner perform test-time gradient descent over token logits driven by likelihood and reward signals, improving math accuracy by over 20% while reducing model calls. This shows uncertainty-driven compute can operate inside latent space, using the reward signal as a verifier rather than only reranking discrete samples.
-->

---

## Slide 19: Beyond verbal CoT: latent reasoning substrates

- Survey latent, diffusion, parallel substrates and tool/search/long-context systems that ground reasoning.
- Evidence: SRC-026
- Visual: comparison_matrix: Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline | components: latent reward models; supervised implicit CoT; compressed KV-cache distillation; soft tokens; single-pass latent networks; verbal CoT baseline | edges: verbal CoT -> latent substrate; full KV-cache -> compressed KV distillation; explicit tokens -> soft tokens

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_beyond-verbal-cot-latent-reasoning-substra
BLUEPRINT_CLUSTER_ID: substrates-tools-agents
SOURCE_REFS: SRC-026
APPROVED_SOURCE_LABELS: SRC-026
VISUAL_ROLE: comparison_matrix: Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline | components: latent reward models; supervised implicit CoT; compressed KV-cache distillation; soft tokens; single-pass latent networks; verbal CoT baseline | edges: verbal CoT -> latent substrate; full KV-cache -> compressed KV distillation; explicit tokens -> soft tokens
NARRATION_BEAT: Wei, Liu, Zang and colleagues in KaVa survey the latent-reasoning frontier, where verbal chain-of-thought is replaced by latent reward models, supervised implicit CoT, soft tokens, or single-pass latent reasoning networks. The unifying motivation is that explicit autoregressive traces are expensive and not trustworthy as evidence of internal computation.
FIGURE_NEED: comparison_matrix: Matrix contrasting latent reasoning approaches by mechanism and what they replace in the verbal CoT pipeline | components: latent reward models; supervised implicit CoT; compressed KV-cache distillation; soft tokens; single-pass latent networks; verbal CoT baseline | edges: verbal CoT -> latent substrate; full KV-cache -> compressed KV distillation; explicit tokens -> soft tokens
SPEAKER_NOTES: Wei, Liu, Zang and colleagues in KaVa survey the latent-reasoning frontier, where verbal chain-of-thought is replaced by latent reward models, supervised implicit CoT, soft tokens, or single-pass latent reasoning networks. The unifying motivation is that explicit autoregressive traces are expensive and not trustworthy as evidence of internal computation.
-->

---

## Slide 20: Diffusion and parallel substrates for reasoning

- Survey latent, diffusion, parallel substrates and tool/search/long-context systems that ground reasoning.
- Evidence: SRC-027, SRC-028
- Visual: architecture: Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline | components: diffusion LM; ESPO/SPG/GDPO/wd1/TraceRL/HEX; temporal consistency voting; Parallel-R1 SFT stage; Parallel-R1 RL stage; parallel branches; sequential RL baseline | data: Parallel-R1 +42.9% over sequential RL baseline | edges: diffusion LM -> RL/inference adaptation; SFT scaffold -> RL parallel thinking; parallel thinking -> math accuracy gain

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_diffusion-and-parallel-substrates-for-reas
BLUEPRINT_CLUSTER_ID: substrates-tools-agents
SOURCE_REFS: SRC-027, SRC-028
APPROVED_SOURCE_LABELS: SRC-027, SRC-028
VISUAL_ROLE: architecture: Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline | components: diffusion LM; ESPO/SPG/GDPO/wd1/TraceRL/HEX; temporal consistency voting; Parallel-R1 SFT stage; Parallel-R1 RL stage; parallel branches; sequential RL baseline | data: Parallel-R1 +42.9% over sequential RL baseline | edges: diffusion LM -> RL/inference adaptation; SFT scaffold -> RL parallel thinking; parallel thinking -> math accuracy gain
NARRATION_BEAT: Wang, Yang, Li and colleagues' ESPO is part of a wave adapting diffusion language models to reasoning, alongside SPG, GDPO, wd1, TraceRL, HEX, and temporal consistency voting—each rethinking RL and inference for a non-autoregressive generator. The bet is that diffusion-style iterative refinement offers a different exploration profile than left-to-right decoding.
FIGURE_NEED: architecture: Two non-autoregressive substrates: diffusion LM RL methods and Parallel-R1's SFT-then-RL parallel-thinking pipeline | components: diffusion LM; ESPO/SPG/GDPO/wd1/TraceRL/HEX; temporal consistency voting; Parallel-R1 SFT stage; Parallel-R1 RL stage; parallel branches; sequential RL baseline | data: Parallel-R1 +42.9% over sequential RL baseline | edges: diffusion LM -> RL/inference adaptation; SFT scaffold -> RL parallel thinking; parallel thinking -> math accuracy gain
SPEAKER_NOTES: Wang, Yang, Li and colleagues' ESPO is part of a wave adapting diffusion language models to reasoning, alongside SPG, GDPO, wd1, TraceRL, HEX, and temporal consistency voting—each rethinking RL and inference for a non-autoregressive generator. The bet is that diffusion-style iterative refinement offers a different exploration profile than left-to-right decoding.
-->

---

## Slide 21: Grounding reasoning in tools: code execution under RL

- Survey latent, diffusion, parallel substrates and tool/search/long-context systems that ground reasoning.
- Evidence: SRC-029
- Visual: mechanism_pipeline: ReTool's interleaved loop: language reasoning emits code, executes it, and feeds results back into the reasoning trace under RL | components: NL reasoning step; code generation; real-time interpreter; execution result; RL policy update; AIME benchmark | data: 67% AIME @ 400 RL steps; 72.5% AIME extended | edges: reasoning -> code execution; execution result -> reasoning; interpreter feedback -> RL update

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_grounding-reasoning-in-tools-code-executio
BLUEPRINT_CLUSTER_ID: substrates-tools-agents
SOURCE_REFS: SRC-029
APPROVED_SOURCE_LABELS: SRC-029
VISUAL_ROLE: mechanism_pipeline: ReTool's interleaved loop: language reasoning emits code, executes it, and feeds results back into the reasoning trace under RL | components: NL reasoning step; code generation; real-time interpreter; execution result; RL policy update; AIME benchmark | data: 67% AIME @ 400 RL steps; 72.5% AIME extended | edges: reasoning -> code execution; execution result -> reasoning; interpreter feedback -> RL update
NARRATION_BEAT: Feng, Huang, Qu and colleagues' ReTool trains models to interleave natural-language reasoning with real-time code execution under RL, so the interpreter supplies grounded, verifiable feedback on intermediate steps rather than relying on opaque verbal arithmetic. This makes tool use a strategic action the policy learns when to invoke.
FIGURE_NEED: mechanism_pipeline: ReTool's interleaved loop: language reasoning emits code, executes it, and feeds results back into the reasoning trace under RL | components: NL reasoning step; code generation; real-time interpreter; execution result; RL policy update; AIME benchmark | data: 67% AIME @ 400 RL steps; 72.5% AIME extended | edges: reasoning -> code execution; execution result -> reasoning; interpreter feedback -> RL update
SPEAKER_NOTES: Feng, Huang, Qu and colleagues' ReTool trains models to interleave natural-language reasoning with real-time code execution under RL, so the interpreter supplies grounded, verifiable feedback on intermediate steps rather than relying on opaque verbal arithmetic. This makes tool use a strategic action the policy learns when to invoke.
-->

---

## Slide 22: Agentic search and long-context reasoning that recheck

- Survey latent, diffusion, parallel substrates and tool/search/long-context systems that ground reasoning.
- Evidence: SRC-030, SRC-031
- Visual: mechanism_pipeline: Agentic controller over tools and memory plus LoongRL's plan-retrieve-reason-recheck loop with length transfer | components: RL controller; tools/search; memory; test-time scaling; KeyChain task synthesis; verifiable context reward; plan-retrieve-reason-recheck loop | data: 16K train -> 128K test transfer | edges: RL controller -> tools/memory; KeyChain synthesis -> verifiable reward; verifiable reward -> recheck pattern; 16K training -> 128K generalization

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_agentic-search-and-long-context-reasoning
BLUEPRINT_CLUSTER_ID: substrates-tools-agents
SOURCE_REFS: SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-030, SRC-031
VISUAL_ROLE: mechanism_pipeline: Agentic controller over tools and memory plus LoongRL's plan-retrieve-reason-recheck loop with length transfer | components: RL controller; tools/search; memory; test-time scaling; KeyChain task synthesis; verifiable context reward; plan-retrieve-reason-recheck loop | data: 16K train -> 128K test transfer | edges: RL controller -> tools/memory; KeyChain synthesis -> verifiable reward; verifiable reward -> recheck pattern; 16K training -> 128K generalization
NARRATION_BEAT: Li, Zhang, Yin and colleagues' ASearcher exemplifies how agentic reasoning increasingly combines RL, tools, memory, and test-time scaling for web search, GUI control, software engineering, deep research, and math. The reasoning policy is no longer a single forward pass but a controller orchestrating external state.
FIGURE_NEED: mechanism_pipeline: Agentic controller over tools and memory plus LoongRL's plan-retrieve-reason-recheck loop with length transfer | components: RL controller; tools/search; memory; test-time scaling; KeyChain task synthesis; verifiable context reward; plan-retrieve-reason-recheck loop | data: 16K train -> 128K test transfer | edges: RL controller -> tools/memory; KeyChain synthesis -> verifiable reward; verifiable reward -> recheck pattern; 16K training -> 128K generalization
SPEAKER_NOTES: Li, Zhang, Yin and colleagues' ASearcher exemplifies how agentic reasoning increasingly combines RL, tools, memory, and test-time scaling for web search, GUI control, software engineering, deep research, and math. The reasoning policy is no longer a single forward pass but a controller orchestrating external state.
-->

---

## Slide 23: Chain-of-thought is an interface, not a faithful proof

- Argue CoT is an interface not proof, and that contamination-resistant, process-aware evaluation must drive progress.
- Evidence: SRC-032, SRC-033
- Visual: comparison_matrix: Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration outcomes. | components: FaithCoT-Bench instance-level detection; Expert-labeled trajectories; Stronger models; Knowledge-intensive domains; Reranking on BRIGHT / BEIR; Direct reranker baseline; Calibration / variance | data: Detection harder for stronger models; Reasoning rerankers < direct rerankers | edges: Stronger model -> harder unfaithfulness detection; Explicit CoT -> broken calibration + higher variance; CoT interface -> requires independent audit

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_chain-of-thought-is-an-interface-not-a-fai
BLUEPRINT_CLUSTER_ID: faithfulness-evaluation
SOURCE_REFS: SRC-032, SRC-033
APPROVED_SOURCE_LABELS: SRC-032, SRC-033
VISUAL_ROLE: comparison_matrix: Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration outcomes. | components: FaithCoT-Bench instance-level detection; Expert-labeled trajectories; Stronger models; Knowledge-intensive domains; Reranking on BRIGHT / BEIR; Direct reranker baseline; Calibration / variance | data: Detection harder for stronger models; Reasoning rerankers < direct rerankers | edges: Stronger model -> harder unfaithfulness detection; Explicit CoT -> broken calibration + higher variance; CoT interface -> requires independent audit
NARRATION_BEAT: Shen, Wang, Tan and colleagues build FaithCoT-Bench to formulate instance-level unfaithfulness detection over expert-labeled trajectories with fine-grained causes, and the striking result is that detection gets harder for stronger models and in knowledge-intensive domains. This inverts the comfortable assumption that better models produce more trustworthy rationales: the more capable the model, the more its verbal trace can diverge from the computation that actually produced the answer.
FIGURE_NEED: comparison_matrix: Matrix contrasting CoT-as-interface vs CoT-as-proof across faithfulness detection difficulty and downstream calibration outcomes. | components: FaithCoT-Bench instance-level detection; Expert-labeled trajectories; Stronger models; Knowledge-intensive domains; Reranking on BRIGHT / BEIR; Direct reranker baseline; Calibration / variance | data: Detection harder for stronger models; Reasoning rerankers < direct rerankers | edges: Stronger model -> harder unfaithfulness detection; Explicit CoT -> broken calibration + higher variance; CoT interface -> requires independent audit
SPEAKER_NOTES: Shen, Wang, Tan and colleagues build FaithCoT-Bench to formulate instance-level unfaithfulness detection over expert-labeled trajectories with fine-grained causes, and the striking result is that detection gets harder for stronger models and in knowledge-intensive domains. This inverts the comfortable assumption that better models produce more trustworthy rationales: the more capable the model, the more its verbal trace can diverge from the computation that actually produced the answer.
-->

---

## Slide 24: Contamination-resistant generation exposes real reasoning gaps

- Argue CoT is an interface not proof, and that contamination-resistant, process-aware evaluation must drive progress.
- Evidence: SRC-034, SRC-032
- Visual: evidence_chart: Chart contrasting apparent gains on static vs dynamic benchmarks and accuracy collapse across complexity classes and tool ablation. | components: BeyondBench generator; Static web-findable questions; Dynamic generated questions; Polynomial-complexity tasks; Exponential-complexity tasks; Tool-use enabled; Tool-use removed | data: Static gains 16-17%; Dynamic gains ~1.5%; Polynomial -> exponential degradation | edges: Static benchmark -> inflated reasoning score; Algorithmic generation -> contamination resistance; Tool removal -> major accuracy drop

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_contamination-resistant-generation-exposes
BLUEPRINT_CLUSTER_ID: faithfulness-evaluation
SOURCE_REFS: SRC-034, SRC-032
APPROVED_SOURCE_LABELS: SRC-034, SRC-032
VISUAL_ROLE: evidence_chart: Chart contrasting apparent gains on static vs dynamic benchmarks and accuracy collapse across complexity classes and tool ablation. | components: BeyondBench generator; Static web-findable questions; Dynamic generated questions; Polynomial-complexity tasks; Exponential-complexity tasks; Tool-use enabled; Tool-use removed | data: Static gains 16-17%; Dynamic gains ~1.5%; Polynomial -> exponential degradation | edges: Static benchmark -> inflated reasoning score; Algorithmic generation -> contamination resistance; Tool removal -> major accuracy drop
NARRATION_BEAT: Srivastava, Hussain, Bi and colleagues build BeyondBench around algorithmic problem generation precisely to resist contamination, and it surfaces consistent reasoning deficiencies, a sharp degradation as tasks move from polynomial to exponential complexity, and major accuracy drops once tool use is withdrawn. The deep-dive evidence underscores why this matters: static, web-findable questions yield 16 to 17 percent apparent improvements, while a dynamically generated benchmark shows only about 1.5 percent, exposing how much of measured progress is retrieval artifact rather than reasoning.
FIGURE_NEED: evidence_chart: Chart contrasting apparent gains on static vs dynamic benchmarks and accuracy collapse across complexity classes and tool ablation. | components: BeyondBench generator; Static web-findable questions; Dynamic generated questions; Polynomial-complexity tasks; Exponential-complexity tasks; Tool-use enabled; Tool-use removed | data: Static gains 16-17%; Dynamic gains ~1.5%; Polynomial -> exponential degradation | edges: Static benchmark -> inflated reasoning score; Algorithmic generation -> contamination resistance; Tool removal -> major accuracy drop
SPEAKER_NOTES: Srivastava, Hussain, Bi and colleagues build BeyondBench around algorithmic problem generation precisely to resist contamination, and it surfaces consistent reasoning deficiencies, a sharp degradation as tasks move from polynomial to exponential complexity, and major accuracy drops once tool use is withdrawn. The deep-dive evidence underscores why this matters: static, web-findable questions yield 16 to 17 percent apparent improvements, while a dynamically generated benchmark shows only about 1.5 percent, exposing how much of measured progress is retrieval artifact rather than reasoning.
-->

---

## Slide 25: Process-aware evaluation: where scale and reasoning stop helping

- Argue CoT is an interface not proof, and that contamination-resistant, process-aware evaluation must drive progress.
- Evidence: SRC-035, SRC-033, SRC-034
- Visual: tradeoff_map: Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence as the persistent failure region. | components: MedEvidence benchmark; 25 evaluated LLMs; Reasoning enabled; Larger model size; Medical fine-tuning; Calibration / skepticism axis; Overconfidence region | data: 25 LLMs evaluated; No reliable gain from reasoning/size/fine-tuning | edges: More reasoning -> no reliable conclusion gain; Larger model -> persistent overconfidence; Process-aware eval -> exposes calibration failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 01_reasoning_post_training-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_process-aware-evaluation-where-scale-and-r
BLUEPRINT_CLUSTER_ID: faithfulness-evaluation
SOURCE_REFS: SRC-035, SRC-033, SRC-034
APPROVED_SOURCE_LABELS: SRC-035, SRC-033, SRC-034
VISUAL_ROLE: tradeoff_map: Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence as the persistent failure region. | components: MedEvidence benchmark; 25 evaluated LLMs; Reasoning enabled; Larger model size; Medical fine-tuning; Calibration / skepticism axis; Overconfidence region | data: 25 LLMs evaluated; No reliable gain from reasoning/size/fine-tuning | edges: More reasoning -> no reliable conclusion gain; Larger model -> persistent overconfidence; Process-aware eval -> exposes calibration failure
NARRATION_BEAT: Polzak, Lozano, Sun and colleagues benchmark 25 LLMs on MedEvidence, asking whether models can match the conclusions of systematic reviews, and find that reasoning, model size, and medical fine-tuning do not reliably improve expert-level evidence synthesis. The failure mode is epistemic rather than arithmetic: models remain overconfident and insufficiently skeptical, so longer chains and bigger backbones reproduce confident wrong syntheses instead of appropriate uncertainty.
FIGURE_NEED: tradeoff_map: Map showing that scaling axes (reasoning, size, fine-tuning) fail to move evidence-synthesis quality, with overconfidence as the persistent failure region. | components: MedEvidence benchmark; 25 evaluated LLMs; Reasoning enabled; Larger model size; Medical fine-tuning; Calibration / skepticism axis; Overconfidence region | data: 25 LLMs evaluated; No reliable gain from reasoning/size/fine-tuning | edges: More reasoning -> no reliable conclusion gain; Larger model -> persistent overconfidence; Process-aware eval -> exposes calibration failure
SPEAKER_NOTES: Polzak, Lozano, Sun and colleagues benchmark 25 LLMs on MedEvidence, asking whether models can match the conclusions of systematic reviews, and find that reasoning, model size, and medical fine-tuning do not reliably improve expert-level evidence synthesis. The failure mode is epistemic rather than arithmetic: models remain overconfident and insufficiently skeptical, so longer chains and bigger backbones reproduce confident wrong syntheses instead of appropriate uncertainty.
-->

---
