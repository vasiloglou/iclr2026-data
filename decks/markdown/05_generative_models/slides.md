# Generative AI after sample quality

<!--
GENERATED: 2026-06-16T22:09:47.127395
PRESENTATION_ID: 05_generative_models
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 05_generative_models
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Generative AI after sample quality

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-003, SRC-004
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_generative-ai-after-sample-quality
BLUEPRINT_CLUSTER_ID: beyond-sample-quality
SOURCE_REFS: SRC-001, SRC-003, SRC-004
APPROVED_SOURCE_LABELS: SRC-001, SRC-003, SRC-004
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 generative-modeling evidence shows a field moving beyond prettier samples toward operational generative systems: controllable, efficient, auditable, provenance-aware, and valid under real domain constraints.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 generative-modeling evidence shows a field moving beyond prettier samples toward operational generative systems: controllable, efficient, auditable, provenance-aware, and valid under real domain constraints.
-->

---

## Slide 2: The scoreboard moved: from sample quality to operational systems

- Establish the field-level thesis that the scoreboard moved beyond plausibility toward operational systems.
- Evidence: SRC-001, SRC-002
- Visual: tradeoff_map: A map repositioning the field's axes from a single 'sample quality' axis to five operational burdens carried by the generative stack. | components: Sample quality (old scoreboard); Control; Efficiency; Evaluation; Provenance; Domain validity; Diffusion/flow mechanism layer | data: AliTok: ~10x faster sampling than diffusion SOTA; ReALM-GEN spans 7 sub-areas | edges: Sample quality -> insufficient alone; Diffusion/flow mechanism layer -> serves all five burdens; Control+Efficiency+Evaluation+Provenance+Validity -> operational system

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_the-scoreboard-moved-from-sample-quality-t
BLUEPRINT_CLUSTER_ID: beyond-sample-quality
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: tradeoff_map: A map repositioning the field's axes from a single 'sample quality' axis to five operational burdens carried by the generative stack. | components: Sample quality (old scoreboard); Control; Efficiency; Evaluation; Provenance; Domain validity; Diffusion/flow mechanism layer | data: AliTok: ~10x faster sampling than diffusion SOTA; ReALM-GEN spans 7 sub-areas | edges: Sample quality -> insufficient alone; Diffusion/flow mechanism layer -> serves all five burdens; Control+Efficiency+Evaluation+Provenance+Validity -> operational system
NARRATION_BEAT: The ReALM-GEN opening remarks frame diffusion and flow post-training as one unifying research area spanning alignment and guidance, bio-proteins and molecules, theory and samplers, robotics and control, diffusion language models, and scientific generation. That breadth is the tell: the same machinery is being pulled toward operational use across radically different domains, so the field-level question is no longer 'is this image plausible?' but 'is this system controllable, fast, and valid in context?'.
FIGURE_NEED: tradeoff_map: A map repositioning the field's axes from a single 'sample quality' axis to five operational burdens carried by the generative stack. | components: Sample quality (old scoreboard); Control; Efficiency; Evaluation; Provenance; Domain validity; Diffusion/flow mechanism layer | data: AliTok: ~10x faster sampling than diffusion SOTA; ReALM-GEN spans 7 sub-areas | edges: Sample quality -> insufficient alone; Diffusion/flow mechanism layer -> serves all five burdens; Control+Efficiency+Evaluation+Provenance+Validity -> operational system
SPEAKER_NOTES: The ReALM-GEN opening remarks frame diffusion and flow post-training as one unifying research area spanning alignment and guidance, bio-proteins and molecules, theory and samplers, robotics and control, diffusion language models, and scientific generation. That breadth is the tell: the same machinery is being pulled toward operational use across radically different domains, so the field-level question is no longer 'is this image plausible?' but 'is this system controllable, fast, and valid in context?'.
-->

---

## Slide 3: Speed becomes a full-stack design problem

- Establish the field-level thesis that the scoreboard moved beyond plausibility toward operational systems.
- Evidence: SRC-003, SRC-001
- Visual: mechanism_pipeline: FlashWorld's dual-mode diffusion pipeline alongside the full acceleration stack, annotated with the non-comparability caveat across metric types. | components: Multi-view branch; Direct 3D branch; Dual-mode diffusion; Gaussian splatting output; NFEs metric; Wall-clock metric; FLOPs metric; Hardware normalization gap | data: FlashWorld: 3D scenes in seconds; Speedups mix NFE/wall-clock/FLOPs | edges: Multi-view branch -> dual-mode diffusion; Direct 3D branch -> dual-mode diffusion; Dual-mode diffusion -> Gaussian splatting output; Unnormalized metrics -> no valid speed ranking

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_speed-becomes-a-full-stack-design-problem
BLUEPRINT_CLUSTER_ID: beyond-sample-quality
SOURCE_REFS: SRC-003, SRC-001
APPROVED_SOURCE_LABELS: SRC-003, SRC-001
VISUAL_ROLE: mechanism_pipeline: FlashWorld's dual-mode diffusion pipeline alongside the full acceleration stack, annotated with the non-comparability caveat across metric types. | components: Multi-view branch; Direct 3D branch; Dual-mode diffusion; Gaussian splatting output; NFEs metric; Wall-clock metric; FLOPs metric; Hardware normalization gap | data: FlashWorld: 3D scenes in seconds; Speedups mix NFE/wall-clock/FLOPs | edges: Multi-view branch -> dual-mode diffusion; Direct 3D branch -> dual-mode diffusion; Dual-mode diffusion -> Gaussian splatting output; Unnormalized metrics -> no valid speed ranking
NARRATION_BEAT: FlashWorld, by Li, Wang, Gu and colleagues, generates high-quality 3D scenes within seconds using a dual-mode diffusion approach that bridges multi-view and direct 3D generation. It typifies how efficiency has migrated from a sampler footnote into the architecture itself — the generative process is redesigned around deployment latency, and 3D and 4D generation are converging with rendering and reconstruction.
FIGURE_NEED: mechanism_pipeline: FlashWorld's dual-mode diffusion pipeline alongside the full acceleration stack, annotated with the non-comparability caveat across metric types. | components: Multi-view branch; Direct 3D branch; Dual-mode diffusion; Gaussian splatting output; NFEs metric; Wall-clock metric; FLOPs metric; Hardware normalization gap | data: FlashWorld: 3D scenes in seconds; Speedups mix NFE/wall-clock/FLOPs | edges: Multi-view branch -> dual-mode diffusion; Direct 3D branch -> dual-mode diffusion; Dual-mode diffusion -> Gaussian splatting output; Unnormalized metrics -> no valid speed ranking
SPEAKER_NOTES: FlashWorld, by Li, Wang, Gu and colleagues, generates high-quality 3D scenes within seconds using a dual-mode diffusion approach that bridges multi-view and direct 3D generation. It typifies how efficiency has migrated from a sampler footnote into the architecture itself — the generative process is redesigned around deployment latency, and 3D and 4D generation are converging with rendering and reconstruction.
-->

---

## Slide 4: Guidance can inflate preference scores while damaging quality

- Establish the field-level thesis that the scoreboard moved beyond plausibility toward operational systems.
- Evidence: SRC-004, SRC-005, SRC-006
- Visual: evidence_chart: Curves of human-preference score vs CFG scale rising while a true-quality curve falls, with overshoot/shrinkage decaying as dimension grows. | components: CFG scale axis; Human-preference curve (rising); True-quality curve (falling); Overshoot region (low-dim); Variance shrinkage; High-dimensional regime; Power-law guidance curve | data: Higher CFG -> inflated preference, lower quality; Overshoot vanishes in high dimensions | edges: CFG up -> preference up; CFG up -> quality down; Dimension up -> overshoot/shrinkage vanish; Power-law guidance -> diversity up

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_guidance-can-inflate-preference-scores-whi
BLUEPRINT_CLUSTER_ID: plausible-not-valid
SOURCE_REFS: SRC-004, SRC-005, SRC-006
APPROVED_SOURCE_LABELS: SRC-004, SRC-005, SRC-006
VISUAL_ROLE: evidence_chart: Curves of human-preference score vs CFG scale rising while a true-quality curve falls, with overshoot/shrinkage decaying as dimension grows. | components: CFG scale axis; Human-preference curve (rising); True-quality curve (falling); Overshoot region (low-dim); Variance shrinkage; High-dimensional regime; Power-law guidance curve | data: Higher CFG -> inflated preference, lower quality; Overshoot vanishes in high dimensions | edges: CFG up -> preference up; CFG up -> quality down; Dimension up -> overshoot/shrinkage vanish; Power-law guidance -> diversity up
NARRATION_BEAT: Chen, Zhu, Feng and colleagues, in Guidance Matters, and Xie, Shao, Bai and colleagues, in Dynamic CFG via Online Feedback, converge on an uncomfortable finding: guidance-aware evaluation shows that increasing classifier-free guidance can inflate human-preference scores while actually damaging quality. That decouples the metric from the thing it claims to measure, casting doubt on any guidance improvement validated only by preference.
FIGURE_NEED: evidence_chart: Curves of human-preference score vs CFG scale rising while a true-quality curve falls, with overshoot/shrinkage decaying as dimension grows. | components: CFG scale axis; Human-preference curve (rising); True-quality curve (falling); Overshoot region (low-dim); Variance shrinkage; High-dimensional regime; Power-law guidance curve | data: Higher CFG -> inflated preference, lower quality; Overshoot vanishes in high dimensions | edges: CFG up -> preference up; CFG up -> quality down; Dimension up -> overshoot/shrinkage vanish; Power-law guidance -> diversity up
SPEAKER_NOTES: Chen, Zhu, Feng and colleagues, in Guidance Matters, and Xie, Shao, Bai and colleagues, in Dynamic CFG via Online Feedback, converge on an uncomfortable finding: guidance-aware evaluation shows that increasing classifier-free guidance can inflate human-preference scores while actually damaging quality. That decouples the metric from the thing it claims to measure, casting doubt on any guidance improvement validated only by preference.
-->

---

## Slide 5: One reward is not enough: ensembles and fine-grained rubrics

- Establish the field-level thesis that the scoreboard moved beyond plausibility toward operational systems.
- Evidence: SRC-007, SRC-004
- Visual: comparison_matrix: Matrix of reward objectives vs measured qualities showing a single-reward run spiking one column while others drop, versus an ensemble balancing across columns. | components: Single reward objective; Prompt faithfulness; Aesthetics; Diversity; Reward ensemble; Fine-grained rubric; Reward-hacking failure cell | data: Single-reward: target up, others down; Ensemble: balanced across objectives | edges: Single reward -> target metric up; Single reward -> other metrics down; Reward ensemble -> balanced objectives; Fine-grained rubric -> prompt faithfulness measured

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_one-reward-is-not-enough-ensembles-and-fin
BLUEPRINT_CLUSTER_ID: plausible-not-valid
SOURCE_REFS: SRC-007, SRC-004
APPROVED_SOURCE_LABELS: SRC-007, SRC-004
VISUAL_ROLE: comparison_matrix: Matrix of reward objectives vs measured qualities showing a single-reward run spiking one column while others drop, versus an ensemble balancing across columns. | components: Single reward objective; Prompt faithfulness; Aesthetics; Diversity; Reward ensemble; Fine-grained rubric; Reward-hacking failure cell | data: Single-reward: target up, others down; Ensemble: balanced across objectives | edges: Single reward -> target metric up; Single reward -> other metrics down; Reward ensemble -> balanced objectives; Fine-grained rubric -> prompt faithfulness measured
NARRATION_BEAT: The Arena auto-evaluation and reward-model work shows directly that training an image generator on a single reward improves that reward while degrading others — a textbook reward-hacking failure that pretty-sample metrics hide entirely. This is why evaluation has become part of the generative stack rather than a post-hoc check: the optimization target shapes the model, and a narrow target collapses the qualities it does not score.
FIGURE_NEED: comparison_matrix: Matrix of reward objectives vs measured qualities showing a single-reward run spiking one column while others drop, versus an ensemble balancing across columns. | components: Single reward objective; Prompt faithfulness; Aesthetics; Diversity; Reward ensemble; Fine-grained rubric; Reward-hacking failure cell | data: Single-reward: target up, others down; Ensemble: balanced across objectives | edges: Single reward -> target metric up; Single reward -> other metrics down; Reward ensemble -> balanced objectives; Fine-grained rubric -> prompt faithfulness measured
SPEAKER_NOTES: The Arena auto-evaluation and reward-model work shows directly that training an image generator on a single reward improves that reward while degrading others — a textbook reward-hacking failure that pretty-sample metrics hide entirely. This is why evaluation has become part of the generative stack rather than a post-hoc check: the optimization target shapes the model, and a narrow target collapses the qualities it does not score.
-->

---

## Slide 6: Plausible is not valid: benchmarks and medical priors

- Establish the field-level thesis that the scoreboard moved beyond plausibility toward operational systems.
- Evidence: SRC-008, SRC-009, SRC-010
- Visual: comparison_matrix: Benchmarks and medical pipelines mapped against the failure modes they expose that generic visual metrics cannot detect. | components: CULTIVate; DM4CT; AVDE; Generic FID/CLIP score; Physical/structured realism; Historical/geographic bias; CT reconstruction fidelity; fMRI/EEG/cryo-EM validity | data: Generic visual scores miss structured failures; AVDE spans fMRI, EEG, cryo-EM, microscopy | edges: CULTIVate -> exposes bias + structured-visual failures; DM4CT -> exposes CT reconstruction gaps; AVDE -> requires measurement-consistent validity; Generic FID/CLIP -> misses these failures

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_plausible-is-not-valid-benchmarks-and-medi
BLUEPRINT_CLUSTER_ID: plausible-not-valid
SOURCE_REFS: SRC-008, SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-008, SRC-009, SRC-010
VISUAL_ROLE: comparison_matrix: Benchmarks and medical pipelines mapped against the failure modes they expose that generic visual metrics cannot detect. | components: CULTIVate; DM4CT; AVDE; Generic FID/CLIP score; Physical/structured realism; Historical/geographic bias; CT reconstruction fidelity; fMRI/EEG/cryo-EM validity | data: Generic visual scores miss structured failures; AVDE spans fMRI, EEG, cryo-EM, microscopy | edges: CULTIVate -> exposes bias + structured-visual failures; DM4CT -> exposes CT reconstruction gaps; AVDE -> requires measurement-consistent validity; Generic FID/CLIP -> misses these failures
NARRATION_BEAT: Li, Rossi, Kim and colleagues' CULTIVate and Wang, Wu, Zhou and colleagues' DM4CT exemplify a wave of benchmarks built precisely because generic FID, CLIP, and VLM-judge scores miss structured failures — physical realism, charts and structured visuals, historical and geographic bias, and CT reconstruction fidelity. These benchmarks are self-correction signals: the community is constructing the instruments that distinguish genuinely valid generation from merely plausible output.
FIGURE_NEED: comparison_matrix: Benchmarks and medical pipelines mapped against the failure modes they expose that generic visual metrics cannot detect. | components: CULTIVate; DM4CT; AVDE; Generic FID/CLIP score; Physical/structured realism; Historical/geographic bias; CT reconstruction fidelity; fMRI/EEG/cryo-EM validity | data: Generic visual scores miss structured failures; AVDE spans fMRI, EEG, cryo-EM, microscopy | edges: CULTIVate -> exposes bias + structured-visual failures; DM4CT -> exposes CT reconstruction gaps; AVDE -> requires measurement-consistent validity; Generic FID/CLIP -> misses these failures
SPEAKER_NOTES: Li, Rossi, Kim and colleagues' CULTIVate and Wang, Wu, Zhou and colleagues' DM4CT exemplify a wave of benchmarks built precisely because generic FID, CLIP, and VLM-judge scores miss structured failures — physical realism, charts and structured visuals, historical and geographic bias, and CT reconstruction fidelity. These benchmarks are self-correction signals: the community is constructing the instruments that distinguish genuinely valid generation from merely plausible output.
-->

---

## Slide 7: Safety is now a denoising-specific attack surface

- Show that safety, erasure, and memorization are now modeling concerns with modality-specific attack models.
- Evidence: SRC-011
- Visual: mechanism_pipeline: Masked iterative denoising loop annotated with where each DIJA attack vector injects, from masked input through intermediate tokens to final output. | components: Masked input; Denoising step t; Intermediate affirmative tokens; eos overflow point; Denoising-path dependence; Final output; Membership-inference channel | edges: Masked input -> Masked-input jailbreak; Intermediate affirmative tokens -> Priming attack; Denoising step t -> Membership inference

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_safety-is-now-a-denoising-specific-attack
BLUEPRINT_CLUSTER_ID: safety-provenance-burden
SOURCE_REFS: SRC-011
APPROVED_SOURCE_LABELS: SRC-011
VISUAL_ROLE: mechanism_pipeline: Masked iterative denoising loop annotated with where each DIJA attack vector injects, from masked input through intermediate tokens to final output. | components: Masked input; Denoising step t; Intermediate affirmative tokens; eos overflow point; Denoising-path dependence; Final output; Membership-inference channel | edges: Masked input -> Masked-input jailbreak; Intermediate affirmative tokens -> Priming attack; Denoising step t -> Membership inference
NARRATION_BEAT: Chen, Zhang, Du and colleagues in the DIJA jailbreak framework demonstrate that diffusion language models are not simply text-domain copies of image diffusion: the masked iterative denoising loop is itself the vulnerability. They identify priming through intermediate affirmative tokens, eos overflow, masked-input jailbreaks, and denoising-path dependence, each of which targets mechanics that left-to-right autoregressive models never expose.
FIGURE_NEED: mechanism_pipeline: Masked iterative denoising loop annotated with where each DIJA attack vector injects, from masked input through intermediate tokens to final output. | components: Masked input; Denoising step t; Intermediate affirmative tokens; eos overflow point; Denoising-path dependence; Final output; Membership-inference channel | edges: Masked input -> Masked-input jailbreak; Intermediate affirmative tokens -> Priming attack; Denoising step t -> Membership inference
SPEAKER_NOTES: Chen, Zhang, Du and colleagues in the DIJA jailbreak framework demonstrate that diffusion language models are not simply text-domain copies of image diffusion: the masked iterative denoising loop is itself the vulnerability. They identify priming through intermediate affirmative tokens, eos overflow, masked-input jailbreaks, and denoising-path dependence, each of which targets mechanics that left-to-right autoregressive models never expose.
-->

---

## Slide 8: Erasure must survive semantic reactivation

- Show that safety, erasure, and memorization are now modeling concerns with modality-specific attack models.
- Evidence: SRC-012, SRC-013
- Visual: tradeoff_map: Two-axis map: erasure strength versus retained utility and benign-concept preservation, with a reactivation-failure region under related prompts. | components: Target concept; Benign co-occurring concepts; Utility on benign tasks; Erasure operator; Semantic-reactivation attack; Attribution/memorization probe; Conceptual blindspot | edges: Erasure operator -> Target concept suppressed; Erasure operator -> Benign concepts at risk; Semantic-reactivation attack -> Erased concept returns

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_erasure-must-survive-semantic-reactivation
BLUEPRINT_CLUSTER_ID: safety-provenance-burden
SOURCE_REFS: SRC-012, SRC-013
APPROVED_SOURCE_LABELS: SRC-012, SRC-013
VISUAL_ROLE: tradeoff_map: Two-axis map: erasure strength versus retained utility and benign-concept preservation, with a reactivation-failure region under related prompts. | components: Target concept; Benign co-occurring concepts; Utility on benign tasks; Erasure operator; Semantic-reactivation attack; Attribution/memorization probe; Conceptual blindspot | edges: Erasure operator -> Target concept suppressed; Erasure operator -> Benign concepts at risk; Semantic-reactivation attack -> Erased concept returns
NARRATION_BEAT: Miao, Fang, Yu and colleagues in A2D frame concept erasure, unlearning, and safety guidance as a unified modeling problem across diffusion, video, and dLLM systems: the goal is to suppress harmful or unwanted content while preserving utility and benign co-occurring concepts. That preservation constraint is the hard part — naive suppression damages the broader generative distribution the model still needs.
FIGURE_NEED: tradeoff_map: Two-axis map: erasure strength versus retained utility and benign-concept preservation, with a reactivation-failure region under related prompts. | components: Target concept; Benign co-occurring concepts; Utility on benign tasks; Erasure operator; Semantic-reactivation attack; Attribution/memorization probe; Conceptual blindspot | edges: Erasure operator -> Target concept suppressed; Erasure operator -> Benign concepts at risk; Semantic-reactivation attack -> Erased concept returns
SPEAKER_NOTES: Miao, Fang, Yu and colleagues in A2D frame concept erasure, unlearning, and safety guidance as a unified modeling problem across diffusion, video, and dLLM systems: the goal is to suppress harmful or unwanted content while preserving utility and benign co-occurring concepts. That preservation constraint is the hard part — naive suppression damages the broader generative distribution the model still needs.
-->

---

## Slide 9: Synthetic data is both a provenance asset and a risk

- Show that safety, erasure, and memorization are now modeling concerns with modality-specific attack models.
- Evidence: SRC-014, SRC-013
- Visual: mechanism_pipeline: Pipeline from diffusion generator to distilled/augmented dataset to downstream model, with audit checkpoints for memorization, bias, and diversity. | components: Diffusion generator; Dataset distillation; Targeted augmentation; Debiasing module; Downstream detector/classifier; Memorization probe; Bias/diversity audit; Provenance record | edges: Diffusion generator -> Distilled dataset; Distilled dataset -> Downstream model; Memorization probe -> Provenance record; Bias/diversity audit -> Reject collapsed datasets

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_synthetic-data-is-both-a-provenance-asset
BLUEPRINT_CLUSTER_ID: safety-provenance-burden
SOURCE_REFS: SRC-014, SRC-013
APPROVED_SOURCE_LABELS: SRC-014, SRC-013
VISUAL_ROLE: mechanism_pipeline: Pipeline from diffusion generator to distilled/augmented dataset to downstream model, with audit checkpoints for memorization, bias, and diversity. | components: Diffusion generator; Dataset distillation; Targeted augmentation; Debiasing module; Downstream detector/classifier; Memorization probe; Bias/diversity audit; Provenance record | edges: Diffusion generator -> Distilled dataset; Distilled dataset -> Downstream model; Memorization probe -> Provenance record; Bias/diversity audit -> Reject collapsed datasets
NARRATION_BEAT: Su, Wu, Chen and colleagues in CoDA position synthetic data generation as both opportunity and risk: diffusion is deployed for dataset distillation, targeted augmentation, salient and object detection, debiasing, and visual-generation training. The same paper pack also analyzes the recurring downside — distilled datasets can improve narrow benchmarks while amplifying generator biases or collapsing distributional diversity.
FIGURE_NEED: mechanism_pipeline: Pipeline from diffusion generator to distilled/augmented dataset to downstream model, with audit checkpoints for memorization, bias, and diversity. | components: Diffusion generator; Dataset distillation; Targeted augmentation; Debiasing module; Downstream detector/classifier; Memorization probe; Bias/diversity audit; Provenance record | edges: Diffusion generator -> Distilled dataset; Distilled dataset -> Downstream model; Memorization probe -> Provenance record; Bias/diversity audit -> Reject collapsed datasets
SPEAKER_NOTES: Su, Wu, Chen and colleagues in CoDA position synthetic data generation as both opportunity and risk: diffusion is deployed for dataset distillation, targeted augmentation, salient and object detection, debiasing, and visual-generation training. The same paper pack also analyzes the recurring downside — distilled datasets can improve narrow benchmarks while amplifying generator biases or collapsing distributional diversity.
-->

---

## Slide 10: Speed is a full-stack problem, not a sampler footnote

- Introduce diffusion/flow as mechanisms by treating speed as a full-stack problem resisting naive ranking.
- Evidence: SRC-015, SRC-016
- Visual: tradeoff_map: A full-stack efficiency map showing acceleration mechanisms across layers and the incomparable metrics they report | components: PDE/process dynamics; Flow/ODE solvers; Step distillation; Sparse/linear attention; Caching; Quantization/pruning; NFE metric; Wall-clock metric | data: Astraea: 2x-10x class speedups; Mixed metrics: NFE vs FLOPs vs wall-clock | edges: Acceleration mechanisms -> heterogeneous metrics; Heterogeneous metrics -> no normalized ranking; Deployment constraints -> full-stack redesign

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_speed-is-a-full-stack-problem-not-a-sample
BLUEPRINT_CLUSTER_ID: efficiency-full-stack
SOURCE_REFS: SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-015, SRC-016
VISUAL_ROLE: tradeoff_map: A full-stack efficiency map showing acceleration mechanisms across layers and the incomparable metrics they report | components: PDE/process dynamics; Flow/ODE solvers; Step distillation; Sparse/linear attention; Caching; Quantization/pruning; NFE metric; Wall-clock metric | data: Astraea: 2x-10x class speedups; Mixed metrics: NFE vs FLOPs vs wall-clock | edges: Acceleration mechanisms -> heterogeneous metrics; Heterogeneous metrics -> no normalized ranking; Deployment constraints -> full-stack redesign
NARRATION_BEAT: Tom Goldstein's workshop talk Efficient Generation with Fewer Forward Passes frames the central question precisely: the bottleneck is not one sampler but the whole pipeline of forward passes, solvers, and architecture. The corpus reinforces this — Astraea by Park, Haji-Ali, Li and colleagues attacks DiT and video diffusion through token dropping, sparse and linear attention, timestep patchification, caching, pruning, quantization, and policy-learned acceleration, reporting 2x to 10x class speedups with limited quality loss.
FIGURE_NEED: tradeoff_map: A full-stack efficiency map showing acceleration mechanisms across layers and the incomparable metrics they report | components: PDE/process dynamics; Flow/ODE solvers; Step distillation; Sparse/linear attention; Caching; Quantization/pruning; NFE metric; Wall-clock metric | data: Astraea: 2x-10x class speedups; Mixed metrics: NFE vs FLOPs vs wall-clock | edges: Acceleration mechanisms -> heterogeneous metrics; Heterogeneous metrics -> no normalized ranking; Deployment constraints -> full-stack redesign
SPEAKER_NOTES: Tom Goldstein's workshop talk Efficient Generation with Fewer Forward Passes frames the central question precisely: the bottleneck is not one sampler but the whole pipeline of forward passes, solvers, and architecture. The corpus reinforces this — Astraea by Park, Haji-Ali, Li and colleagues attacks DiT and video diffusion through token dropping, sparse and linear attention, timestep patchification, caching, pruning, quantization, and policy-learned acceleration, reporting 2x to 10x class speedups with limited quality loss.
-->

---

## Slide 11: Video acceleration: mechanisms interact, naive stacking fails

- Introduce diffusion/flow as mechanisms by treating speed as a full-stack problem resisting naive ranking.
- Evidence: SRC-017, SRC-015
- Visual: architecture: Video DiT acceleration pipeline showing where sparse attention is safe versus where early-step density must be preserved | components: Early denoising steps (dense); Late denoising steps (sparse); Block-sparse attention; Sparsity-aware distillation; VBench scoring; Caching/self-forcing | data: BLADE: 8.89x-14.10x speedup; VBench scores improved | edges: Naive sparse+distill -> quality drop; Sparsity-aware distillation -> preserved quality; Early steps -> dense attention required

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_video-acceleration-mechanisms-interact-nai
BLUEPRINT_CLUSTER_ID: efficiency-full-stack
SOURCE_REFS: SRC-017, SRC-015
APPROVED_SOURCE_LABELS: SRC-017, SRC-015
VISUAL_ROLE: architecture: Video DiT acceleration pipeline showing where sparse attention is safe versus where early-step density must be preserved | components: Early denoising steps (dense); Late denoising steps (sparse); Block-sparse attention; Sparsity-aware distillation; VBench scoring; Caching/self-forcing | data: BLADE: 8.89x-14.10x speedup; VBench scores improved | edges: Naive sparse+distill -> quality drop; Sparsity-aware distillation -> preserved quality; Early steps -> dense attention required
NARRATION_BEAT: BLADE, by Jia, Lu, Huang, Wang and colleagues, marries adaptive block-sparse attention with sparsity-aware step distillation for video DiTs, reporting 8.89x to 14.10x speedups while improving VBench scores. The key finding is not the headline number but the interaction: the authors warn a naive, training-free combination of sparse attention and distillation yields suboptimal results.
FIGURE_NEED: architecture: Video DiT acceleration pipeline showing where sparse attention is safe versus where early-step density must be preserved | components: Early denoising steps (dense); Late denoising steps (sparse); Block-sparse attention; Sparsity-aware distillation; VBench scoring; Caching/self-forcing | data: BLADE: 8.89x-14.10x speedup; VBench scores improved | edges: Naive sparse+distill -> quality drop; Sparsity-aware distillation -> preserved quality; Early steps -> dense attention required
SPEAKER_NOTES: BLADE, by Jia, Lu, Huang, Wang and colleagues, marries adaptive block-sparse attention with sparsity-aware step distillation for video DiTs, reporting 8.89x to 14.10x speedups while improving VBench scores. The key finding is not the headline number but the interaction: the authors warn a naive, training-free combination of sparse attention and distillation yields suboptimal results.
-->

---

## Slide 12: Flow as transport redesign: changing the process itself

- Introduce diffusion/flow as mechanisms by treating speed as a full-stack problem resisting naive ranking.
- Evidence: SRC-018, SRC-019
- Visual: comparison_matrix: Comparison of standard parabolic diffusion versus damped-wave hyperbolic flow on transport speed and step count | components: Parabolic diffusion; Damped-wave hyperbolic flow; Infinite-speed propagation; Finite-speed propagation; Few-step sampling; High-dim open question | data: Fewer NFEs than standard diffusion; Competitive image sample quality | edges: Hyperbolic PDE -> finite-speed transport; Finite-speed transport -> fewer function evaluations; High-dim regime -> unresolved theory

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_flow-as-transport-redesign-changing-the-pr
BLUEPRINT_CLUSTER_ID: efficiency-full-stack
SOURCE_REFS: SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-018, SRC-019
VISUAL_ROLE: comparison_matrix: Comparison of standard parabolic diffusion versus damped-wave hyperbolic flow on transport speed and step count | components: Parabolic diffusion; Damped-wave hyperbolic flow; Infinite-speed propagation; Finite-speed propagation; Few-step sampling; High-dim open question | data: Fewer NFEs than standard diffusion; Competitive image sample quality | edges: Hyperbolic PDE -> finite-speed transport; Finite-speed transport -> fewer function evaluations; High-dim regime -> unresolved theory
NARRATION_BEAT: The damped-wave generative modeling work uses a hyperbolic PDE to create finite-speed stochastic flows, and is summarized as producing competitive image samples with fewer function evaluations than standard diffusion. This is conceptually distinct from solver tricks: it changes the transport behavior of the generative process at the dynamics level, replacing infinite-speed parabolic diffusion with finite-speed propagation.
FIGURE_NEED: comparison_matrix: Comparison of standard parabolic diffusion versus damped-wave hyperbolic flow on transport speed and step count | components: Parabolic diffusion; Damped-wave hyperbolic flow; Infinite-speed propagation; Finite-speed propagation; Few-step sampling; High-dim open question | data: Fewer NFEs than standard diffusion; Competitive image sample quality | edges: Hyperbolic PDE -> finite-speed transport; Finite-speed transport -> fewer function evaluations; High-dim regime -> unresolved theory
SPEAKER_NOTES: The damped-wave generative modeling work uses a hyperbolic PDE to create finite-speed stochastic flows, and is summarized as producing competitive image samples with fewer function evaluations than standard diffusion. This is conceptually distinct from solver tricks: it changes the transport behavior of the generative process at the dynamics level, replacing infinite-speed parabolic diffusion with finite-speed propagation.
-->

---

## Slide 13: Few-step generation: a dense field of flow-path reframings

- Introduce diffusion/flow as mechanisms by treating speed as a full-stack problem resisting naive ranking.
- Evidence: SRC-019, SRC-020, SRC-021
- Visual: mechanism_pipeline: Taxonomy of few-step generation mechanisms reframing diffusion/flow paths toward low-NFE synthesis | components: Recursive consistent velocity field; Learned ODE solver; Few-step flow map; Distillation (DistillKac); Solver correction; Shortcut diffusion; Quality-preservation constraint | data: Target: 1-step / few-step NFE; Quality preserved vs many-step baseline | edges: Velocity-field reframing -> fewer NFEs; Distillation -> collapsed trajectory; Low NFE -> quality-preservation tradeoff

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_few-step-generation-a-dense-field-of-flow
BLUEPRINT_CLUSTER_ID: efficiency-full-stack
SOURCE_REFS: SRC-019, SRC-020, SRC-021
APPROVED_SOURCE_LABELS: SRC-019, SRC-020, SRC-021
VISUAL_ROLE: mechanism_pipeline: Taxonomy of few-step generation mechanisms reframing diffusion/flow paths toward low-NFE synthesis | components: Recursive consistent velocity field; Learned ODE solver; Few-step flow map; Distillation (DistillKac); Solver correction; Shortcut diffusion; Quality-preservation constraint | data: Target: 1-step / few-step NFE; Quality preserved vs many-step baseline | edges: Velocity-field reframing -> fewer NFEs; Distillation -> collapsed trajectory; Low NFE -> quality-preservation tradeoff
NARRATION_BEAT: Kornilov, Li, Mavrin and colleagues' Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation situates broad efficiency work spanning learned ODE solvers, few-step flow maps, distillation, and solver correction for low-NFE image and video generation. Cheng, Sun, Li and Lin's recursive consistent velocity field estimation reinforces the dominant pattern: one-step and few-step generation from scratch or via distillation, with families like SoFlow, TwinFlow, FACM, TVM, shortcut diffusion, RMFlow, and GenDR all reframing the flow path to cut NFEs while preserving quality.
FIGURE_NEED: mechanism_pipeline: Taxonomy of few-step generation mechanisms reframing diffusion/flow paths toward low-NFE synthesis | components: Recursive consistent velocity field; Learned ODE solver; Few-step flow map; Distillation (DistillKac); Solver correction; Shortcut diffusion; Quality-preservation constraint | data: Target: 1-step / few-step NFE; Quality preserved vs many-step baseline | edges: Velocity-field reframing -> fewer NFEs; Distillation -> collapsed trajectory; Low NFE -> quality-preservation tradeoff
SPEAKER_NOTES: Kornilov, Li, Mavrin and colleagues' Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation situates broad efficiency work spanning learned ODE solvers, few-step flow maps, distillation, and solver correction for low-NFE image and video generation. Cheng, Sun, Li and Lin's recursive consistent velocity field estimation reinforces the dominant pattern: one-step and few-step generation from scratch or via distillation, with families like SoFlow, TwinFlow, FACM, TVM, shortcut diffusion, RMFlow, and GenDR all reframing the flow path to cut NFEs while preserving quality.
-->

---

## Slide 14: Hybridization: flow matching meets GANs for few-step fidelity

- Introduce diffusion/flow as mechanisms by treating speed as a full-stack problem resisting naive ranking.
- Evidence: SRC-022, SRC-017, SRC-020
- Visual: architecture: Hybrid flow-matching + GAN audio generator with a multi-resolution discriminator enabling few-step fidelity | components: Flow-matching backbone; GAN adversarial head; Multi-resolution network; Few-step sampler; High-frequency detail path; Audio output | data: Few-step high-fidelity audio; Flow + adversarial co-design | edges: Flow matching -> global structure; GAN head -> high-frequency detail; Hybrid co-design -> few-step fidelity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_hybridization-flow-matching-meets-gans-for
BLUEPRINT_CLUSTER_ID: efficiency-full-stack
SOURCE_REFS: SRC-022, SRC-017, SRC-020
APPROVED_SOURCE_LABELS: SRC-022, SRC-017, SRC-020
VISUAL_ROLE: architecture: Hybrid flow-matching + GAN audio generator with a multi-resolution discriminator enabling few-step fidelity | components: Flow-matching backbone; GAN adversarial head; Multi-resolution network; Few-step sampler; High-frequency detail path; Audio output | data: Few-step high-fidelity audio; Flow + adversarial co-design | edges: Flow matching -> global structure; GAN head -> high-frequency detail; Hybrid co-design -> few-step fidelity
NARRATION_BEAT: Flow2GAN, by Yao, Kang, Zhu, Guo and colleagues, combines flow matching with a GAN and a multi-resolution network for few-step high-fidelity audio generation. The design intuition is complementary: flow matching supplies a stable transport objective and global structure, while the adversarial component sharpens high-frequency detail in the very few steps where pure flow sampling would underfit.
FIGURE_NEED: architecture: Hybrid flow-matching + GAN audio generator with a multi-resolution discriminator enabling few-step fidelity | components: Flow-matching backbone; GAN adversarial head; Multi-resolution network; Few-step sampler; High-frequency detail path; Audio output | data: Few-step high-fidelity audio; Flow + adversarial co-design | edges: Flow matching -> global structure; GAN head -> high-frequency detail; Hybrid co-design -> few-step fidelity
SPEAKER_NOTES: Flow2GAN, by Yao, Kang, Zhu, Guo and colleagues, combines flow matching with a GAN and a multi-resolution network for few-step high-fidelity audio generation. The design intuition is complementary: flow matching supplies a stable transport objective and global structure, while the adversarial component sharpens high-frequency detail in the very few steps where pure flow sampling would underfit.
-->

---

## Slide 15: Control as a structured interface, not a longer prompt

- Show controllability as a structured interface using steering, region/physics edits, and transport.
- Evidence: SRC-023, SRC-024
- Visual: comparison_matrix: Matrix contrasting prompt-only control against structured control interfaces across image and video, with named control axes and failure modes | components: Prompt-only baseline; ChronoEdit (region/physics edits); DanceTogether (multi-subject video); Control axis: motion; Control axis: identity; Control axis: lighting/shadow; Failure: identity drift; Failure: physical inconsistency | edges: Prompt-only -> insufficient for region edits; ChronoEdit -> physics/shadow-aware editing; DanceTogether -> exposes identity drift + temporal breaks

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_control-as-a-structured-interface-not-a-lo
BLUEPRINT_CLUSTER_ID: structured-control
SOURCE_REFS: SRC-023, SRC-024
APPROVED_SOURCE_LABELS: SRC-023, SRC-024
VISUAL_ROLE: comparison_matrix: Matrix contrasting prompt-only control against structured control interfaces across image and video, with named control axes and failure modes | components: Prompt-only baseline; ChronoEdit (region/physics edits); DanceTogether (multi-subject video); Control axis: motion; Control axis: identity; Control axis: lighting/shadow; Failure: identity drift; Failure: physical inconsistency | edges: Prompt-only -> insufficient for region edits; ChronoEdit -> physics/shadow-aware editing; DanceTogether -> exposes identity drift + temporal breaks
NARRATION_BEAT: ChronoEdit, from Yuandong Pu, Le Zhuo, Songhao Han and colleagues, marks the shift in image editing toward physically plausible, region-aware, multi-turn, structured, and reward-guided edits rather than mere instruction adherence — the success criterion is no longer 'did the object change' but 'did the scene's lighting, shadows, and structure stay consistent across turns.'
FIGURE_NEED: comparison_matrix: Matrix contrasting prompt-only control against structured control interfaces across image and video, with named control axes and failure modes | components: Prompt-only baseline; ChronoEdit (region/physics edits); DanceTogether (multi-subject video); Control axis: motion; Control axis: identity; Control axis: lighting/shadow; Failure: identity drift; Failure: physical inconsistency | edges: Prompt-only -> insufficient for region edits; ChronoEdit -> physics/shadow-aware editing; DanceTogether -> exposes identity drift + temporal breaks
SPEAKER_NOTES: ChronoEdit, from Yuandong Pu, Le Zhuo, Songhao Han and colleagues, marks the shift in image editing toward physically plausible, region-aware, multi-turn, structured, and reward-guided edits rather than mere instruction adherence — the success criterion is no longer 'did the object change' but 'did the scene's lighting, shadows, and structure stay consistent across turns.'
-->

---

## Slide 16: Steering as inference-time control: SMC and clean-sample guidance

- Show controllability as a structured interface using steering, region/physics edits, and transport.
- Evidence: SRC-025, SRC-026
- Visual: mechanism_pipeline: Pipeline showing two steering strategies layered on a frozen diffusion sampler: SMC-based Feynman-Kac correction vs clean-sample MH guidance | components: Frozen diffusion/flow base; Feynman-Kac SMC corrector; Reward / product / annealed target; Clean Sample Markov Chain; Metropolis-Hastings proposal; Molecule + DNA tasks; Baselines: SMC/SVDD/SGDD/best-of-N | data: Clean-sample MH > SMC/SVDD/SGDD/best-of-N on molecule + DNA | edges: Base model -> SMC corrector -> tilted distribution; Noisy-prediction guidance -> clean-sample MH guidance; Clean Sample Markov Chain -> outperforms best-of-N

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_steering-as-inference-time-control-smc-and
BLUEPRINT_CLUSTER_ID: structured-control
SOURCE_REFS: SRC-025, SRC-026
APPROVED_SOURCE_LABELS: SRC-025, SRC-026
VISUAL_ROLE: mechanism_pipeline: Pipeline showing two steering strategies layered on a frozen diffusion sampler: SMC-based Feynman-Kac correction vs clean-sample MH guidance | components: Frozen diffusion/flow base; Feynman-Kac SMC corrector; Reward / product / annealed target; Clean Sample Markov Chain; Metropolis-Hastings proposal; Molecule + DNA tasks; Baselines: SMC/SVDD/SGDD/best-of-N | data: Clean-sample MH > SMC/SVDD/SGDD/best-of-N on molecule + DNA | edges: Base model -> SMC corrector -> tilted distribution; Noisy-prediction guidance -> clean-sample MH guidance; Clean Sample Markov Chain -> outperforms best-of-N
NARRATION_BEAT: The Feynman-Kac correctors work uses sequential Monte Carlo to steer both continuous and discrete diffusion models toward products of distributions, annealed distributions, geometric averages, or reward-tilted targets — a general inference-time control vocabulary demonstrated on biomolecules and text, where the goal distribution is specified externally rather than baked into training.
FIGURE_NEED: mechanism_pipeline: Pipeline showing two steering strategies layered on a frozen diffusion sampler: SMC-based Feynman-Kac correction vs clean-sample MH guidance | components: Frozen diffusion/flow base; Feynman-Kac SMC corrector; Reward / product / annealed target; Clean Sample Markov Chain; Metropolis-Hastings proposal; Molecule + DNA tasks; Baselines: SMC/SVDD/SGDD/best-of-N | data: Clean-sample MH > SMC/SVDD/SGDD/best-of-N on molecule + DNA | edges: Base model -> SMC corrector -> tilted distribution; Noisy-prediction guidance -> clean-sample MH guidance; Clean Sample Markov Chain -> outperforms best-of-N
SPEAKER_NOTES: The Feynman-Kac correctors work uses sequential Monte Carlo to steer both continuous and discrete diffusion models toward products of distributions, annealed distributions, geometric averages, or reward-tilted targets — a general inference-time control vocabulary demonstrated on biomolecules and text, where the goal distribution is specified externally rather than baked into training.
-->

---

## Slide 17: Region-level scheduling: asynchronous denoising for alignment

- Show controllability as a structured interface using steering, region/physics edits, and transport.
- Evidence: SRC-027, SRC-023
- Visual: architecture: Diagram of a noise map where prompt-relevant regions carry higher timesteps and resolve more gradually against an already-clearer background | components: Input prompt; Per-pixel timestep map; Prompt-relevant region (slow denoise); Background region (fast denoise); Cross-attention to clearer context; Aligned output image | edges: Prompt -> per-pixel timestep map; Slow region -> conditions on clearer background; Asynchronous schedule -> improved text-image alignment

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_region-level-scheduling-asynchronous-denoi
BLUEPRINT_CLUSTER_ID: structured-control
SOURCE_REFS: SRC-027, SRC-023
APPROVED_SOURCE_LABELS: SRC-027, SRC-023
VISUAL_ROLE: architecture: Diagram of a noise map where prompt-relevant regions carry higher timesteps and resolve more gradually against an already-clearer background | components: Input prompt; Per-pixel timestep map; Prompt-relevant region (slow denoise); Background region (fast denoise); Cross-attention to clearer context; Aligned output image | edges: Prompt -> per-pixel timestep map; Slow region -> conditions on clearer background; Asynchronous schedule -> improved text-image alignment
NARRATION_BEAT: Zijing Hu, Yunze Tong, Fengda Zhang and colleagues, in Asynchronous Denoising Diffusion Models for Aligning Text-to-Image Generation, break the assumption that all pixels share one denoising clock — they assign different timesteps to different pixels so that prompt-related regions denoise more gradually and can condition on clearer, more-resolved surrounding context.
FIGURE_NEED: architecture: Diagram of a noise map where prompt-relevant regions carry higher timesteps and resolve more gradually against an already-clearer background | components: Input prompt; Per-pixel timestep map; Prompt-relevant region (slow denoise); Background region (fast denoise); Cross-attention to clearer context; Aligned output image | edges: Prompt -> per-pixel timestep map; Slow region -> conditions on clearer background; Asynchronous schedule -> improved text-image alignment
SPEAKER_NOTES: Zijing Hu, Yunze Tong, Fengda Zhang and colleagues, in Asynchronous Denoising Diffusion Models for Aligning Text-to-Image Generation, break the assumption that all pixels share one denoising clock — they assign different timesteps to different pixels so that prompt-related regions denoise more gradually and can condition on clearer, more-resolved surrounding context.
-->

---

## Slide 18: Transport redesign: flow on the right geometry for the data

- Show controllability as a structured interface using steering, region/physics edits, and transport.
- Evidence: SRC-028, SRC-025, SRC-027
- Visual: tradeoff_map: Map placing control mechanisms by where they intervene: inference-time steering, schedule shaping, region edits, and transport/geometry redesign | components: Inference-time steering (SMC, MH); Schedule shaping (asynchronous denoising); Region/physics edits (ChronoEdit); Transport redesign (copulas, Riemannian flow); Target geometry: manifold; Target geometry: graph; Target geometry: copula | edges: Euclidean Gaussian -> poor fit for manifolds/graphs; Copula/OT flow -> encodes dependency structure; Steering + scheduling + transport -> full-stack control interface

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_transport-redesign-flow-on-the-right-geome
BLUEPRINT_CLUSTER_ID: structured-control
SOURCE_REFS: SRC-028, SRC-025, SRC-027
APPROVED_SOURCE_LABELS: SRC-028, SRC-025, SRC-027
VISUAL_ROLE: tradeoff_map: Map placing control mechanisms by where they intervene: inference-time steering, schedule shaping, region edits, and transport/geometry redesign | components: Inference-time steering (SMC, MH); Schedule shaping (asynchronous denoising); Region/physics edits (ChronoEdit); Transport redesign (copulas, Riemannian flow); Target geometry: manifold; Target geometry: graph; Target geometry: copula | edges: Euclidean Gaussian -> poor fit for manifolds/graphs; Copula/OT flow -> encodes dependency structure; Steering + scheduling + transport -> full-stack control interface
NARRATION_BEAT: Olga Zaghen, Floor Eijkelboom, Alison Pouplin, Cong Liu, Max Welling and Jan-Willem van de Meent, in Diffusion and Flow-based Copulas, situate copula modeling within a broader family of geometric, Riemannian, topological, and optimal-transport variants of flow and diffusion — methods that target manifolds, graphs, copulas, and structured dependency spaces that flat Euclidean formulations represent poorly.
FIGURE_NEED: tradeoff_map: Map placing control mechanisms by where they intervene: inference-time steering, schedule shaping, region edits, and transport/geometry redesign | components: Inference-time steering (SMC, MH); Schedule shaping (asynchronous denoising); Region/physics edits (ChronoEdit); Transport redesign (copulas, Riemannian flow); Target geometry: manifold; Target geometry: graph; Target geometry: copula | edges: Euclidean Gaussian -> poor fit for manifolds/graphs; Copula/OT flow -> encodes dependency structure; Steering + scheduling + transport -> full-stack control interface
SPEAKER_NOTES: Olga Zaghen, Floor Eijkelboom, Alison Pouplin, Cong Liu, Max Welling and Jan-Willem van de Meent, in Diffusion and Flow-based Copulas, situate copula modeling within a broader family of geometric, Riemannian, topological, and optimal-transport variants of flow and diffusion — methods that target manifolds, graphs, copulas, and structured dependency spaces that flat Euclidean formulations represent poorly.
-->

---

## Slide 19: Diffusion LMs: parallel decoding as a complementary paradigm

- Position discrete/masked diffusion LMs and AR hybrids by their parallelism strengths and dependency limits.
- Evidence: SRC-029, SRC-030
- Visual: comparison_matrix: Two-column matrix contrasting autoregressive and diffusion LM operating points across decoding, infilling, length, and coherence axes. | components: Autoregressive: sequential decoding; Diffusion LM: parallel/any-order decoding; Infilling & structured editing; Fixed-length / decoding budget; Confidence-based unmasking; Joint coherence constraint; Train/inference mismatch | edges: Parallel decoding -> infilling & editing strength; Parallel decoding -> joint coherence risk; Fixed-length budget -> train/inference mismatch

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_diffusion-lms-parallel-decoding-as-a-compl
BLUEPRINT_CLUSTER_ID: dllm-complement
SOURCE_REFS: SRC-029, SRC-030
APPROVED_SOURCE_LABELS: SRC-029, SRC-030
VISUAL_ROLE: comparison_matrix: Two-column matrix contrasting autoregressive and diffusion LM operating points across decoding, infilling, length, and coherence axes. | components: Autoregressive: sequential decoding; Diffusion LM: parallel/any-order decoding; Infilling & structured editing; Fixed-length / decoding budget; Confidence-based unmasking; Joint coherence constraint; Train/inference mismatch | edges: Parallel decoding -> infilling & editing strength; Parallel decoding -> joint coherence risk; Fixed-length budget -> train/inference mismatch
NARRATION_BEAT: The DLLM overview source positions diffusion language models as a complementary paradigm to autoregression, not a wholesale replacement: their distinctive value is parallel token generation and infilling, where bidirectional conditioning lets the model fill and revise spans rather than only extend left to right. The same source is explicit that this comes bundled with hard constraints — fixed-length generation, decoding budgets, confidence-based unmasking schedules, joint coherence across simultaneously revealed tokens, and a train/inference mismatch — so the paradigm should be read as a different operating point, not a strictly better one.
FIGURE_NEED: comparison_matrix: Two-column matrix contrasting autoregressive and diffusion LM operating points across decoding, infilling, length, and coherence axes. | components: Autoregressive: sequential decoding; Diffusion LM: parallel/any-order decoding; Infilling & structured editing; Fixed-length / decoding budget; Confidence-based unmasking; Joint coherence constraint; Train/inference mismatch | edges: Parallel decoding -> infilling & editing strength; Parallel decoding -> joint coherence risk; Fixed-length budget -> train/inference mismatch
SPEAKER_NOTES: The DLLM overview source positions diffusion language models as a complementary paradigm to autoregression, not a wholesale replacement: their distinctive value is parallel token generation and infilling, where bidirectional conditioning lets the model fill and revise spans rather than only extend left to right. The same source is explicit that this comes bundled with hard constraints — fixed-length generation, decoding budgets, confidence-based unmasking schedules, joint coherence across simultaneously revealed tokens, and a train/inference mismatch — so the paradigm should be read as a different operating point, not a strictly better one.
-->

---

## Slide 20: Where parallel decoding actually breaks: conditional independence

- Position discrete/masked diffusion LMs and AR hybrids by their parallelism strengths and dependency limits.
- Evidence: SRC-031, SRC-030, SRC-029
- Visual: evidence_chart: Quality-versus-dependency curve showing parallel decoding collapse as conditional total correlation rises, with a worked token-dependency failure case. | components: Conditional total correlation (x-axis); Decoding quality (y-axis); Static parallel decoding curve; Dependency-aware decoding curve; Conditional independence assumption; Failure case: 'New York' -> 'New City' | edges: High conditional total correlation -> static parallel quality collapse; Conditional independence -> invalid joint token combinations; Provable limits -> remasking / insertion / any-process generation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_where-parallel-decoding-actually-breaks-co
BLUEPRINT_CLUSTER_ID: dllm-complement
SOURCE_REFS: SRC-031, SRC-030, SRC-029
APPROVED_SOURCE_LABELS: SRC-031, SRC-030, SRC-029
VISUAL_ROLE: evidence_chart: Quality-versus-dependency curve showing parallel decoding collapse as conditional total correlation rises, with a worked token-dependency failure case. | components: Conditional total correlation (x-axis); Decoding quality (y-axis); Static parallel decoding curve; Dependency-aware decoding curve; Conditional independence assumption; Failure case: 'New York' -> 'New City' | edges: High conditional total correlation -> static parallel quality collapse; Conditional independence -> invalid joint token combinations; Provable limits -> remasking / insertion / any-process generation
NARRATION_BEAT: ParallelBench makes the limitation precise: when a diffusion LM unmasks multiple positions in one step, it draws them under a conditional independence assumption, so it cannot represent the joint structure between those tokens. The poster introduces conditional total correlation as a measure of how much dependency a span carries, and shows that static parallel decoding degrades severely exactly where that quantity is high — the canonical failure is producing 'New City' instead of 'New York' because the two positions were committed jointly but sampled independently.
FIGURE_NEED: evidence_chart: Quality-versus-dependency curve showing parallel decoding collapse as conditional total correlation rises, with a worked token-dependency failure case. | components: Conditional total correlation (x-axis); Decoding quality (y-axis); Static parallel decoding curve; Dependency-aware decoding curve; Conditional independence assumption; Failure case: 'New York' -> 'New City' | edges: High conditional total correlation -> static parallel quality collapse; Conditional independence -> invalid joint token combinations; Provable limits -> remasking / insertion / any-process generation
SPEAKER_NOTES: ParallelBench makes the limitation precise: when a diffusion LM unmasks multiple positions in one step, it draws them under a conditional independence assumption, so it cannot represent the joint structure between those tokens. The poster introduces conditional total correlation as a measure of how much dependency a span carries, and shows that static parallel decoding degrades severely exactly where that quantity is high — the canonical failure is producing 'New City' instead of 'New York' because the two positions were committed jointly but sampled independently.
-->

---

## Slide 21: AR-diffusion hybrids: interpolating to recover KV caching

- Position discrete/masked diffusion LMs and AR hybrids by their parallelism strengths and dependency limits.
- Evidence: SRC-032, SRC-029, SRC-030
- Visual: architecture: Shared denoising transformer with an interpolation dial between masked-diffusion (bidirectional) and autoregressive (causal) modes, highlighting KV caching unlock. | components: Shared denoising transformer; Bidirectional attention (MDLM mode); Causal attention (Esoteric/SOLM mode); Interpolation dial: diffusion <-> AR; KV cache module; Single-pass likelihood estimate; Attention-mask / loss training strategy | edges: Causal attention -> KV caching enabled; Causal attention -> single-pass likelihood; Interpolation dial -> trade parallel infilling vs sequential coherence

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_ar-diffusion-hybrids-interpolating-to-reco
BLUEPRINT_CLUSTER_ID: dllm-complement
SOURCE_REFS: SRC-032, SRC-029, SRC-030
APPROVED_SOURCE_LABELS: SRC-032, SRC-029, SRC-030
VISUAL_ROLE: architecture: Shared denoising transformer with an interpolation dial between masked-diffusion (bidirectional) and autoregressive (causal) modes, highlighting KV caching unlock. | components: Shared denoising transformer; Bidirectional attention (MDLM mode); Causal attention (Esoteric/SOLM mode); Interpolation dial: diffusion <-> AR; KV cache module; Single-pass likelihood estimate; Attention-mask / loss training strategy | edges: Causal attention -> KV caching enabled; Causal attention -> single-pass likelihood; Interpolation dial -> trade parallel infilling vs sequential coherence
NARRATION_BEAT: Subham Sakar's Esoteric Language Models work targets the most expensive structural cost of masked diffusion LMs: their bidirectional attention blocks KV caching and makes likelihood estimation iterative. Esoteric/SOLM models swap in causal attention, which recovers KV caching and single-forward-pass likelihood estimates, and then explicitly interpolate between diffusion and autoregression using a shared denoising transformer with attention-mask and loss-function training strategies — so the model is not forced to choose a single paradigm.
FIGURE_NEED: architecture: Shared denoising transformer with an interpolation dial between masked-diffusion (bidirectional) and autoregressive (causal) modes, highlighting KV caching unlock. | components: Shared denoising transformer; Bidirectional attention (MDLM mode); Causal attention (Esoteric/SOLM mode); Interpolation dial: diffusion <-> AR; KV cache module; Single-pass likelihood estimate; Attention-mask / loss training strategy | edges: Causal attention -> KV caching enabled; Causal attention -> single-pass likelihood; Interpolation dial -> trade parallel infilling vs sequential coherence
SPEAKER_NOTES: Subham Sakar's Esoteric Language Models work targets the most expensive structural cost of masked diffusion LMs: their bidirectional attention blocks KV caching and makes likelihood estimation iterative. Esoteric/SOLM models swap in causal attention, which recovers KV caching and single-forward-pass likelihood estimates, and then explicitly interpolate between diffusion and autoregression using a shared denoising transformer with attention-mask and loss-function training strategies — so the model is not forced to choose a single paradigm.
-->

---

## Slide 22: Scientific priors as the forcing function for valid generation

- Close by showing scientific constraints as the forcing function that defines valid generation.
- Evidence: SRC-033, SRC-034
- Visual: mechanism_pipeline: Pipeline showing scientific priors injected into a generative process, with a validity gate replacing a generic quality gate. | components: Data prior; Collective variables; Thermodynamic constraint; Causal score graph; Generative process; Hard-constraint gate; Valid sample | edges: Causal score graph -> Generative process; Thermodynamic constraint -> Hard-constraint gate; Hard-constraint gate -> Valid sample

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_scientific-priors-as-the-forcing-function
BLUEPRINT_CLUSTER_ID: science-forces-validity
SOURCE_REFS: SRC-033, SRC-034
APPROVED_SOURCE_LABELS: SRC-033, SRC-034
VISUAL_ROLE: mechanism_pipeline: Pipeline showing scientific priors injected into a generative process, with a validity gate replacing a generic quality gate. | components: Data prior; Collective variables; Thermodynamic constraint; Causal score graph; Generative process; Hard-constraint gate; Valid sample | edges: Causal score graph -> Generative process; Thermodynamic constraint -> Hard-constraint gate; Hard-constraint gate -> Valid sample
NARRATION_BEAT: Nam, Máté, Toshev and colleagues' Causal Score Conditioning is emblematic of the shift: generative models are increasingly coupled to physical and scientific priors rather than merely fit to data, threading collective variables, simulator constraints, physics-informed corrections, thermodynamics, and causal score graphs directly into the score. The point is not a prettier sample — it is that the prior defines the support of valid outputs.
FIGURE_NEED: mechanism_pipeline: Pipeline showing scientific priors injected into a generative process, with a validity gate replacing a generic quality gate. | components: Data prior; Collective variables; Thermodynamic constraint; Causal score graph; Generative process; Hard-constraint gate; Valid sample | edges: Causal score graph -> Generative process; Thermodynamic constraint -> Hard-constraint gate; Hard-constraint gate -> Valid sample
SPEAKER_NOTES: Nam, Máté, Toshev and colleagues' Causal Score Conditioning is emblematic of the shift: generative models are increasingly coupled to physical and scientific priors rather than merely fit to data, threading collective variables, simulator constraints, physics-informed corrections, thermodynamics, and causal score graphs directly into the score. The point is not a prettier sample — it is that the prior defines the support of valid outputs.
-->

---

## Slide 23: Turning PDE residuals into rewards: physics-constrained flow

- Close by showing scientific constraints as the forcing function that defines valid generation.
- Evidence: SRC-035, SRC-033
- Visual: architecture: Flow-matching model fine-tuned by a PDE-residual reward, with an augmented solution-parameter flow feeding both forward generation and inversion. | components: Flow-matching base; Weak-form residual; Local test functions; Inverse parameter predictor; Augmented solution-parameter flow; Reward signal; Forward generation; Inverse solution | edges: Weak-form residual -> Reward signal; Reward signal -> Flow-matching base; Augmented solution-parameter flow -> Inverse solution; Inverse parameter predictor -> Weak-form residual

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_turning-pde-residuals-into-rewards-physics
BLUEPRINT_CLUSTER_ID: science-forces-validity
SOURCE_REFS: SRC-035, SRC-033
APPROVED_SOURCE_LABELS: SRC-035, SRC-033
VISUAL_ROLE: architecture: Flow-matching model fine-tuned by a PDE-residual reward, with an augmented solution-parameter flow feeding both forward generation and inversion. | components: Flow-matching base; Weak-form residual; Local test functions; Inverse parameter predictor; Augmented solution-parameter flow; Reward signal; Forward generation; Inverse solution | edges: Weak-form residual -> Reward signal; Reward signal -> Flow-matching base; Augmented solution-parameter flow -> Inverse solution; Inverse parameter predictor -> Weak-form residual
NARRATION_BEAT: The Physics-Constrained Fine-Tuning poster reframes physical validity as a reward: it turns PDE residuals into rewards using inverse-predicted unknown parameters, weak-form residuals, and local test functions, then fine-tunes a flow-matching model against them. The weak form sidesteps high-order derivative estimation, and predicting the unknown parameters in-loop lets a single objective govern solutions even when the governing equation is only partially specified.
FIGURE_NEED: architecture: Flow-matching model fine-tuned by a PDE-residual reward, with an augmented solution-parameter flow feeding both forward generation and inversion. | components: Flow-matching base; Weak-form residual; Local test functions; Inverse parameter predictor; Augmented solution-parameter flow; Reward signal; Forward generation; Inverse solution | edges: Weak-form residual -> Reward signal; Reward signal -> Flow-matching base; Augmented solution-parameter flow -> Inverse solution; Inverse parameter predictor -> Weak-form residual
SPEAKER_NOTES: The Physics-Constrained Fine-Tuning poster reframes physical validity as a reward: it turns PDE residuals into rewards using inverse-predicted unknown parameters, weak-form residuals, and local test functions, then fine-tunes a flow-matching model against them. The weak form sidesteps high-order derivative estimation, and predicting the unknown parameters in-loop lets a single objective govern solutions even when the governing equation is only partially specified.
-->

---

## Slide 24: Flowcast: conditional flow matching where the forecast must be

- Close by showing scientific constraints as the forcing function that defines valid generation.
- Evidence: SRC-036, SRC-035
- Visual: evidence_chart: Step-count comparison and an extreme-event skill bar contrasting Flowcast flow matching against standard diffusion nowcasting. | components: Radar input sequence; Conditional flow matching; Diffusion baseline; Step-count axis; Extreme-event skill metric; Nowcast output | data: Flowcast: 1-10 steps; Diffusion: 50-100 steps; Extreme-event forecast: improved | edges: Conditional flow matching -> 1-10 steps; Diffusion baseline -> 50-100 steps; Conditional flow matching -> improved extreme-event skill

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_flowcast-conditional-flow-matching-where-t
BLUEPRINT_CLUSTER_ID: science-forces-validity
SOURCE_REFS: SRC-036, SRC-035
APPROVED_SOURCE_LABELS: SRC-036, SRC-035
VISUAL_ROLE: evidence_chart: Step-count comparison and an extreme-event skill bar contrasting Flowcast flow matching against standard diffusion nowcasting. | components: Radar input sequence; Conditional flow matching; Diffusion baseline; Step-count axis; Extreme-event skill metric; Nowcast output | data: Flowcast: 1-10 steps; Diffusion: 50-100 steps; Extreme-event forecast: improved | edges: Conditional flow matching -> 1-10 steps; Diffusion baseline -> 50-100 steps; Conditional flow matching -> improved extreme-event skill
NARRATION_BEAT: Flowcast applies conditional flow matching to radar precipitation nowcasting and reaches near-optimal performance in just 1 to 10 steps, against the 50 to 100 steps typical of diffusion. The efficiency story we built across earlier slides reappears here, but the payoff is domain-specific: a forecast is only useful if it resolves the events that matter.
FIGURE_NEED: evidence_chart: Step-count comparison and an extreme-event skill bar contrasting Flowcast flow matching against standard diffusion nowcasting. | components: Radar input sequence; Conditional flow matching; Diffusion baseline; Step-count axis; Extreme-event skill metric; Nowcast output | data: Flowcast: 1-10 steps; Diffusion: 50-100 steps; Extreme-event forecast: improved | edges: Conditional flow matching -> 1-10 steps; Diffusion baseline -> 50-100 steps; Conditional flow matching -> improved extreme-event skill
SPEAKER_NOTES: Flowcast applies conditional flow matching to radar precipitation nowcasting and reaches near-optimal performance in just 1 to 10 steps, against the 50 to 100 steps typical of diffusion. The efficiency story we built across earlier slides reappears here, but the payoff is domain-specific: a forecast is only useful if it resolves the events that matter.
-->

---

## Slide 25: Molecules and materials: synthesizability as the real scoreboard

- Close by showing scientific constraints as the forcing function that defines valid generation.
- Evidence: SRC-037, SRC-034, SRC-033
- Visual: tradeoff_map: Map contrasting unconstrained sample quality against hard-constraint validity across protein, molecule, and materials generation tasks. | components: Diffusion/flow generator; Folding & docking; Atomistic co-design; Synthesizable 3D molecules; MOFs; Synthesizability constraint; Drug-discovery objective; Sample-quality axis | edges: Diffusion/flow generator -> Synthesizability constraint; Synthesizability constraint -> Drug-discovery objective; Sample-quality axis -> insufficient for validity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 05_generative_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_molecules-and-materials-synthesizability-a
BLUEPRINT_CLUSTER_ID: science-forces-validity
SOURCE_REFS: SRC-037, SRC-034, SRC-033
APPROVED_SOURCE_LABELS: SRC-037, SRC-034, SRC-033
VISUAL_ROLE: tradeoff_map: Map contrasting unconstrained sample quality against hard-constraint validity across protein, molecule, and materials generation tasks. | components: Diffusion/flow generator; Folding & docking; Atomistic co-design; Synthesizable 3D molecules; MOFs; Synthesizability constraint; Drug-discovery objective; Sample-quality axis | edges: Diffusion/flow generator -> Synthesizability constraint; Synthesizability constraint -> Drug-discovery objective; Sample-quality axis -> insufficient for validity
NARRATION_BEAT: Rekesh, Cretu, Shevchuk and colleagues' InVirtuoGen typifies the molecular thread: diffusion and flow drive folding, docking, atomistic co-design, conformer trajectories, molecular editing, and synthesizable 3D molecules and MOFs for drug-discovery optimization. Every one of those tasks carries a pass/fail constraint — a molecule that cannot be made is not a sample, it is an error.
FIGURE_NEED: tradeoff_map: Map contrasting unconstrained sample quality against hard-constraint validity across protein, molecule, and materials generation tasks. | components: Diffusion/flow generator; Folding & docking; Atomistic co-design; Synthesizable 3D molecules; MOFs; Synthesizability constraint; Drug-discovery objective; Sample-quality axis | edges: Diffusion/flow generator -> Synthesizability constraint; Synthesizability constraint -> Drug-discovery objective; Sample-quality axis -> insufficient for validity
SPEAKER_NOTES: Rekesh, Cretu, Shevchuk and colleagues' InVirtuoGen typifies the molecular thread: diffusion and flow drive folding, docking, atomistic co-design, conformer trajectories, molecular editing, and synthesizable 3D molecules and MOFs for drug-discovery optimization. Every one of those tasks carries a pass/fail constraint — a molecule that cannot be made is not a sample, it is an error.
-->

---
