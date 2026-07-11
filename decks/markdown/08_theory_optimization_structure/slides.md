# Scaling becomes conditional

<!--
GENERATED: 2026-06-17T16:28:50.202021
PRESENTATION_ID: 08_theory_optimization_structure
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 08_theory_optimization_structure
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Scaling becomes conditional

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_scaling-becomes-conditional
BLUEPRINT_CLUSTER_ID: scaling-became-conditional
SOURCE_REFS: SRC-001, SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 theory and optimization evidence shows scale remaining useful, but increasingly conditional on optimizer dynamics, data quality, architecture, sequence geometry, topology, causal assumptions, physical priors, and evaluation protocols.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 theory and optimization evidence shows scale remaining useful, but increasingly conditional on optimizer dynamics, data quality, architecture, sequence geometry, topology, causal assumptions, physical priors, and evaluation protocols.
-->

---

## Slide 2: Scaling is now conditional on data, not just token count

- Establish the field-level thesis that scaling has become conditional on data, schedule, and routing before naming mechanisms.
- Evidence: SRC-001, SRC-002
- Visual: comparison_matrix: Matrix of data interventions (reuse, curation, quality) against their effect on scaling-law exponents, coefficients, and compute-optimal ratios. | components: Naive token count axis; Multi-epoch reuse rate; Curation phase transition; Text-quality intervention; Scaling-law exponent; Scaling-law coefficient; Compute-optimal token/parameter ratio | data: token-to-parameter ratio varies by orders of magnitude; reuse rate grows then plateaus with data size | edges: Reuse rate -> effective dataset scaling; Curation -> beats full-data training; Text quality -> changes exponent and coefficient

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_scaling-is-now-conditional-on-data-not-jus
BLUEPRINT_CLUSTER_ID: scaling-became-conditional
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: comparison_matrix: Matrix of data interventions (reuse, curation, quality) against their effect on scaling-law exponents, coefficients, and compute-optimal ratios. | components: Naive token count axis; Multi-epoch reuse rate; Curation phase transition; Text-quality intervention; Scaling-law exponent; Scaling-law coefficient; Compute-optimal token/parameter ratio | data: token-to-parameter ratio varies by orders of magnitude; reuse rate grows then plateaus with data size | edges: Reuse rate -> effective dataset scaling; Curation -> beats full-data training; Text quality -> changes exponent and coefficient
NARRATION_BEAT: Yan, Wen, Li, Luo, Chen, and Lyu show in 'Larger Datasets Can Be Repeated More' that multi-epoch reuse has an effective reuse rate that itself grows and plateaus with data size and distribution, so 'more data' is not a single scalar axis. Their phase-transition analysis even shows curation can beat full-data training, meaning the data axis is governed by reuse and selection mechanisms, not raw token count.
FIGURE_NEED: comparison_matrix: Matrix of data interventions (reuse, curation, quality) against their effect on scaling-law exponents, coefficients, and compute-optimal ratios. | components: Naive token count axis; Multi-epoch reuse rate; Curation phase transition; Text-quality intervention; Scaling-law exponent; Scaling-law coefficient; Compute-optimal token/parameter ratio | data: token-to-parameter ratio varies by orders of magnitude; reuse rate grows then plateaus with data size | edges: Reuse rate -> effective dataset scaling; Curation -> beats full-data training; Text quality -> changes exponent and coefficient
SPEAKER_NOTES: Yan, Wen, Li, Luo, Chen, and Lyu show in 'Larger Datasets Can Be Repeated More' that multi-epoch reuse has an effective reuse rate that itself grows and plateaus with data size and distribution, so 'more data' is not a single scalar axis. Their phase-transition analysis even shows curation can beat full-data training, meaning the data axis is governed by reuse and selection mechanisms, not raw token count.
-->

---

## Slide 3: Architecture and routing decide whether more parameters pay off

- Establish the field-level thesis that scaling has become conditional on data, schedule, and routing before naming mechanisms.
- Evidence: SRC-003, SRC-001
- Visual: tradeoff_map: Tradeoff map of MoE activation ratio and granularity against efficiency leverage, with dense baseline as reference contour. | components: Total parameters; Active parameters; Activation ratio; Expert granularity; Compute budget; Efficiency Leverage; Dense baseline contour; Reasoning-task accuracy | data: Efficiency Leverage power laws over activation ratio; GQA and MLP/attention conditional laws | edges: Activation ratio -> Efficiency Leverage; Granularity -> compute-optimal sparsity; Architecture choice -> conditional scaling exponent

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_architecture-and-routing-decide-whether-mo
BLUEPRINT_CLUSTER_ID: scaling-became-conditional
SOURCE_REFS: SRC-003, SRC-001
APPROVED_SOURCE_LABELS: SRC-003, SRC-001
VISUAL_ROLE: tradeoff_map: Tradeoff map of MoE activation ratio and granularity against efficiency leverage, with dense baseline as reference contour. | components: Total parameters; Active parameters; Activation ratio; Expert granularity; Compute budget; Efficiency Leverage; Dense baseline contour; Reasoning-task accuracy | data: Efficiency Leverage power laws over activation ratio; GQA and MLP/attention conditional laws | edges: Activation ratio -> Efficiency Leverage; Granularity -> compute-optimal sparsity; Architecture choice -> conditional scaling exponent
NARRATION_BEAT: Tian, Chen, Liu, Liu, Zhang, and Zhou study 'Optimal Sparsity of Mixture-of-Experts Language Models for Reasoning Tasks' and derive Efficiency Leverage power laws that tie MoE activation ratio, compute budget, and granularity to predictable efficiency. The point is that the parameter axis splits into total versus active parameters, and the optimal sparsity is conditional on the reasoning task rather than a universal constant.
FIGURE_NEED: tradeoff_map: Tradeoff map of MoE activation ratio and granularity against efficiency leverage, with dense baseline as reference contour. | components: Total parameters; Active parameters; Activation ratio; Expert granularity; Compute budget; Efficiency Leverage; Dense baseline contour; Reasoning-task accuracy | data: Efficiency Leverage power laws over activation ratio; GQA and MLP/attention conditional laws | edges: Activation ratio -> Efficiency Leverage; Granularity -> compute-optimal sparsity; Architecture choice -> conditional scaling exponent
SPEAKER_NOTES: Tian, Chen, Liu, Liu, Zhang, and Zhou study 'Optimal Sparsity of Mixture-of-Experts Language Models for Reasoning Tasks' and derive Efficiency Leverage power laws that tie MoE activation ratio, compute budget, and granularity to predictable efficiency. The point is that the parameter axis splits into total versus active parameters, and the optimal sparsity is conditional on the reasoning task rather than a universal constant.
-->

---

## Slide 4: Schedules and training curves are now theoretical objects

- Establish the field-level thesis that scaling has become conditional on data, schedule, and routing before naming mechanisms.
- Evidence: SRC-004, SRC-002
- Visual: mechanism_pipeline: Pipeline showing curriculum order and LR schedule feeding into loss-curve collapse diagnostics, then into SFT adaptability outcomes. | components: Curriculum data order; Learning-rate decay; No-decay (WSO); Checkpoint merging (WSM); Loss-curve collapse diagnostic; Compute efficiency; SFT adaptability | data: WSO no-decay improves SFT adaptability; decay wastes late high-quality data | edges: LR decay -> wasted late curriculum data; No-decay pretraining -> better SFT adaptability; Loss-curve collapse -> compute-efficient diagnosis

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_schedules-and-training-curves-are-now-theo
BLUEPRINT_CLUSTER_ID: scaling-became-conditional
SOURCE_REFS: SRC-004, SRC-002
APPROVED_SOURCE_LABELS: SRC-004, SRC-002
VISUAL_ROLE: mechanism_pipeline: Pipeline showing curriculum order and LR schedule feeding into loss-curve collapse diagnostics, then into SFT adaptability outcomes. | components: Curriculum data order; Learning-rate decay; No-decay (WSO); Checkpoint merging (WSM); Loss-curve collapse diagnostic; Compute efficiency; SFT adaptability | data: WSO no-decay improves SFT adaptability; decay wastes late high-quality data | edges: LR decay -> wasted late curriculum data; No-decay pretraining -> better SFT adaptability; Loss-curve collapse -> compute-efficient diagnosis
NARRATION_BEAT: Bergsma, Zhang, Dey, Muhammad, Gosal, and Hestness show in 'How Learning Rate Decay Wastes Your Best Data in Curriculum-Based LLM Pretraining' that the schedule is not a neutral knob: decaying the learning rate while feeding the highest-quality curriculum data late can squander that data, and they connect decay to checkpoint merging through WSM. Their WSO finding that no-decay pretraining improves SFT adaptability shows the schedule conditions downstream post-training, not just final loss.
FIGURE_NEED: mechanism_pipeline: Pipeline showing curriculum order and LR schedule feeding into loss-curve collapse diagnostics, then into SFT adaptability outcomes. | components: Curriculum data order; Learning-rate decay; No-decay (WSO); Checkpoint merging (WSM); Loss-curve collapse diagnostic; Compute efficiency; SFT adaptability | data: WSO no-decay improves SFT adaptability; decay wastes late high-quality data | edges: LR decay -> wasted late curriculum data; No-decay pretraining -> better SFT adaptability; Loss-curve collapse -> compute-efficient diagnosis
SPEAKER_NOTES: Bergsma, Zhang, Dey, Muhammad, Gosal, and Hestness show in 'How Learning Rate Decay Wastes Your Best Data in Curriculum-Based LLM Pretraining' that the schedule is not a neutral knob: decaying the learning rate while feeding the highest-quality curriculum data late can squander that data, and they connect decay to checkpoint merging through WSM. Their WSO finding that no-decay pretraining improves SFT adaptability shows the schedule conditions downstream post-training, not just final loss.
-->

---

## Slide 5: Post-training and generative scaling need their own dynamics laws

- Establish the field-level thesis that scaling has become conditional on data, schedule, and routing before naming mechanisms.
- Evidence: SRC-005, SRC-006, SRC-003
- Visual: evidence_chart: Two-panel chart: sigmoidal RL compute-performance curve and diffusion loss before/after subtracting the optimal loss value. | components: ScaleRL sigmoidal curve; CurES curriculum allocation; RLVR critical-token signal; Raw diffusion loss; Estimated optimal loss; Residual capacity/training-quality signal; Compute budget axis | data: ScaleRL fit over 400k GPU-hours; optimal-loss subtraction isolates capacity term | edges: RL compute -> sigmoidal performance saturation; Optimal loss subtracted -> clean diffusion scaling signal; CurES allocation -> efficient rollout budget

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_post-training-and-generative-scaling-need
BLUEPRINT_CLUSTER_ID: scaling-became-conditional
SOURCE_REFS: SRC-005, SRC-006, SRC-003
APPROVED_SOURCE_LABELS: SRC-005, SRC-006, SRC-003
VISUAL_ROLE: evidence_chart: Two-panel chart: sigmoidal RL compute-performance curve and diffusion loss before/after subtracting the optimal loss value. | components: ScaleRL sigmoidal curve; CurES curriculum allocation; RLVR critical-token signal; Raw diffusion loss; Estimated optimal loss; Residual capacity/training-quality signal; Compute budget axis | data: ScaleRL fit over 400k GPU-hours; optimal-loss subtraction isolates capacity term | edges: RL compute -> sigmoidal performance saturation; Optimal loss subtracted -> clean diffusion scaling signal; CurES allocation -> efficient rollout budget
NARRATION_BEAT: Devvrit, Madaan, Tiwari, Bansal, Duvvuri, and Zaheer document in the CurES line of work that RL for LLMs now has its own scaling and dynamics theory: ScaleRL fits sigmoidal compute-performance curves over 400k GPU-hours, CurES derives curriculum and rollout-allocation rules, and RLVR concentrates optimization on sparse critical tokens. This shows the compute axis for post-training does not follow the same power law as pretraining and must be modeled as its own object.
FIGURE_NEED: evidence_chart: Two-panel chart: sigmoidal RL compute-performance curve and diffusion loss before/after subtracting the optimal loss value. | components: ScaleRL sigmoidal curve; CurES curriculum allocation; RLVR critical-token signal; Raw diffusion loss; Estimated optimal loss; Residual capacity/training-quality signal; Compute budget axis | data: ScaleRL fit over 400k GPU-hours; optimal-loss subtraction isolates capacity term | edges: RL compute -> sigmoidal performance saturation; Optimal loss subtracted -> clean diffusion scaling signal; CurES allocation -> efficient rollout budget
SPEAKER_NOTES: Devvrit, Madaan, Tiwari, Bansal, Duvvuri, and Zaheer document in the CurES line of work that RL for LLMs now has its own scaling and dynamics theory: ScaleRL fits sigmoidal compute-performance curves over 400k GPU-hours, CurES derives curriculum and rollout-allocation rules, and RLVR concentrates optimization on sparse critical tokens. This shows the compute axis for post-training does not follow the same power law as pretraining and must be modeled as its own object.
-->

---

## Slide 6: Heavy-tailed noise is now the default assumption

- Show optimizer theory moving toward heavy-tailed, high-dimensional, adaptive, and quantized regimes practitioners actually face.
- Evidence: SRC-007, SRC-008
- Visual: comparison_matrix: Matrix contrasting classical SGD assumptions versus heavy-tailed clipped-SGD analysis across noise model, iterate guaranteed, and rate dependence | components: Sub-Gaussian assumption; Heavy-tailed finite-moment noise; Average-iterate bound; Last-iterate high-prob bound; Worst-case dimension rate; Effective-dimension rate; Smooth objective; Nonsmooth convex objective | data: finite-moment noise sufficient; last-iterate guarantee | edges: Heavy-tailed noise -> clipping required; Clipping -> last-iterate high-prob bound; Nonsmooth convex -> finite-moment convergence

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_heavy-tailed-noise-is-now-the-default-assu
BLUEPRINT_CLUSTER_ID: optimizers-meet-pathologies
SOURCE_REFS: SRC-007, SRC-008
APPROVED_SOURCE_LABELS: SRC-007, SRC-008
VISUAL_ROLE: comparison_matrix: Matrix contrasting classical SGD assumptions versus heavy-tailed clipped-SGD analysis across noise model, iterate guaranteed, and rate dependence | components: Sub-Gaussian assumption; Heavy-tailed finite-moment noise; Average-iterate bound; Last-iterate high-prob bound; Worst-case dimension rate; Effective-dimension rate; Smooth objective; Nonsmooth convex objective | data: finite-moment noise sufficient; last-iterate guarantee | edges: Heavy-tailed noise -> clipping required; Clipping -> last-iterate high-prob bound; Nonsmooth convex -> finite-moment convergence
NARRATION_BEAT: Chezhegov, Parletta, Paudice and Gorbunov, in High-Probability Bounds for the Last Iterate of Clipped SGD, push past the convenient sub-Gaussian assumption to give last-iterate high-probability guarantees with refined effective-dimension rates — the iterate practitioners actually deploy, under the noise they actually see.
FIGURE_NEED: comparison_matrix: Matrix contrasting classical SGD assumptions versus heavy-tailed clipped-SGD analysis across noise model, iterate guaranteed, and rate dependence | components: Sub-Gaussian assumption; Heavy-tailed finite-moment noise; Average-iterate bound; Last-iterate high-prob bound; Worst-case dimension rate; Effective-dimension rate; Smooth objective; Nonsmooth convex objective | data: finite-moment noise sufficient; last-iterate guarantee | edges: Heavy-tailed noise -> clipping required; Clipping -> last-iterate high-prob bound; Nonsmooth convex -> finite-moment convergence
SPEAKER_NOTES: Chezhegov, Parletta, Paudice and Gorbunov, in High-Probability Bounds for the Last Iterate of Clipped SGD, push past the convenient sub-Gaussian assumption to give last-iterate high-probability guarantees with refined effective-dimension rates — the iterate practitioners actually deploy, under the noise they actually see.
-->

---

## Slide 7: High-dimensional limits make momentum and adaptive steps

- Show optimizer theory moving toward heavy-tailed, high-dimensional, adaptive, and quantized regimes practitioners actually face.
- Evidence: SRC-009, SRC-010
- Visual: mechanism_pipeline: Pipeline from finite-dimension SGD analysis to high-dimensional scaling limits, then to adaptive/momentum dynamics and physics-inspired stabilization | components: Low-dim convergence theory; High-dimensional scaling limit; Momentum dynamics; Adaptive step-sizes; VRAdam velocity regularization; Convergence bound; Training stabilization | data: convergence bounds derived; high-dim limit characterized | edges: High-dim limit -> momentum dynamics characterized; Adaptive step-sizes -> scaling-limit object; Velocity regularization -> stabilized convergence

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_high-dimensional-limits-make-momentum-and
BLUEPRINT_CLUSTER_ID: optimizers-meet-pathologies
SOURCE_REFS: SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-009, SRC-010
VISUAL_ROLE: mechanism_pipeline: Pipeline from finite-dimension SGD analysis to high-dimensional scaling limits, then to adaptive/momentum dynamics and physics-inspired stabilization | components: Low-dim convergence theory; High-dimensional scaling limit; Momentum dynamics; Adaptive step-sizes; VRAdam velocity regularization; Convergence bound; Training stabilization | data: convergence bounds derived; high-dim limit characterized | edges: High-dim limit -> momentum dynamics characterized; Adaptive step-sizes -> scaling-limit object; Velocity regularization -> stabilized convergence
NARRATION_BEAT: Jagannath, Jones-McCormick and Sarangian, in High-dimensional limit theorems for SGD, develop scaling-limit analysis that directly handles momentum and adaptive step-sizes — exactly the ingredients practitioners use but that classical low-dimensional convergence theory abstracts away. The high-dimensional limit becomes the object of study rather than an obstacle.
FIGURE_NEED: mechanism_pipeline: Pipeline from finite-dimension SGD analysis to high-dimensional scaling limits, then to adaptive/momentum dynamics and physics-inspired stabilization | components: Low-dim convergence theory; High-dimensional scaling limit; Momentum dynamics; Adaptive step-sizes; VRAdam velocity regularization; Convergence bound; Training stabilization | data: convergence bounds derived; high-dim limit characterized | edges: High-dim limit -> momentum dynamics characterized; Adaptive step-sizes -> scaling-limit object; Velocity regularization -> stabilized convergence
SPEAKER_NOTES: Jagannath, Jones-McCormick and Sarangian, in High-dimensional limit theorems for SGD, develop scaling-limit analysis that directly handles momentum and adaptive step-sizes — exactly the ingredients practitioners use but that classical low-dimensional convergence theory abstracts away. The high-dimensional limit becomes the object of study rather than an obstacle.
-->

---

## Slide 8: Practical optimizer tricks are getting matching guarantees

- Show optimizer theory moving toward heavy-tailed, high-dimensional, adaptive, and quantized regimes practitioners actually face.
- Evidence: SRC-011, SRC-012
- Visual: comparison_matrix: Matrix mapping practical optimizer modifications to their idealized counterparts and the proven gap between them | components: Cautious mask; Adam Hamiltonian; Muon Newton-Schulz; Exact polar/SVD; LLM pretraining speed; MAE pretraining; Stationary-point rate; Constant gap | data: same rate as exact polar/SVD; gap improves doubly exponentially; one-line code change | edges: Cautious mask -> preserves Hamiltonian + convergence; Newton-Schulz -> matches exact polar rate; Doubly-exponential constants -> negligible approximation cost

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_practical-optimizer-tricks-are-getting-mat
BLUEPRINT_CLUSTER_ID: optimizers-meet-pathologies
SOURCE_REFS: SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-011, SRC-012
VISUAL_ROLE: comparison_matrix: Matrix mapping practical optimizer modifications to their idealized counterparts and the proven gap between them | components: Cautious mask; Adam Hamiltonian; Muon Newton-Schulz; Exact polar/SVD; LLM pretraining speed; MAE pretraining; Stationary-point rate; Constant gap | data: same rate as exact polar/SVD; gap improves doubly exponentially; one-line code change | edges: Cautious mask -> preserves Hamiltonian + convergence; Newton-Schulz -> matches exact polar rate; Doubly-exponential constants -> negligible approximation cost
NARRATION_BEAT: Liang, Chen, Liu and Liu show in Cautious Optimizers that a single-line masking modification preserves Adam's Hamiltonian function and its convergence guarantee while accelerating LLM pretraining and post-training and improving MAE pretraining — a rare case where a deployed speedup costs nothing in theory.
FIGURE_NEED: comparison_matrix: Matrix mapping practical optimizer modifications to their idealized counterparts and the proven gap between them | components: Cautious mask; Adam Hamiltonian; Muon Newton-Schulz; Exact polar/SVD; LLM pretraining speed; MAE pretraining; Stationary-point rate; Constant gap | data: same rate as exact polar/SVD; gap improves doubly exponentially; one-line code change | edges: Cautious mask -> preserves Hamiltonian + convergence; Newton-Schulz -> matches exact polar rate; Doubly-exponential constants -> negligible approximation cost
SPEAKER_NOTES: Liang, Chen, Liu and Liu show in Cautious Optimizers that a single-line masking modification preserves Adam's Hamiltonian function and its convergence guarantee while accelerating LLM pretraining and post-training and improving MAE pretraining — a rare case where a deployed speedup costs nothing in theory.
-->

---

## Slide 9: Quantization robustness is optimizer-driven, not data-scale

- Show optimizer theory moving toward heavy-tailed, high-dimensional, adaptive, and quantized regimes practitioners actually face.
- Evidence: SRC-013, SRC-011
- Visual: tradeoff_map: Tradeoff map of mantissa bits versus convergence quality, separating adaptive optimizers from precision-sensitive Shampoo | components: Mantissa bits; Adaptive optimizer curve; Shampoo curve; Full-precision baseline; Logarithmic growth region; Divergence region; Training dynamics axis | data: logarithmic mantissa growth; near full-precision convergence; Shampoo highly sensitive | edges: Adaptive optimizer -> log mantissa growth -> near full-precision; Shampoo -> high precision sensitivity -> instability; Optimizer choice -> quantization robustness

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_quantization-robustness-is-an-optimizer-pr
BLUEPRINT_CLUSTER_ID: optimizers-meet-pathologies
SOURCE_REFS: SRC-013, SRC-011
APPROVED_SOURCE_LABELS: SRC-013, SRC-011
VISUAL_ROLE: tradeoff_map: Tradeoff map of mantissa bits versus convergence quality, separating adaptive optimizers from precision-sensitive Shampoo | components: Mantissa bits; Adaptive optimizer curve; Shampoo curve; Full-precision baseline; Logarithmic growth region; Divergence region; Training dynamics axis | data: logarithmic mantissa growth; near full-precision convergence; Shampoo highly sensitive | edges: Adaptive optimizer -> log mantissa growth -> near full-precision; Shampoo -> high precision sensitivity -> instability; Optimizer choice -> quantization robustness
NARRATION_BEAT: Vlassis, Ashkboos, Volkova, Hoefler and Alistarh, in A Convergence Analysis of Adaptive Optimizers under Floating-point Quantization, show that quantization robustness is shaped by optimizer and training dynamics rather than data scale alone. Adaptive optimizers can retain near full-precision convergence with mantissa precision growing only logarithmically — a sharp, actionable bound for low-precision training.
FIGURE_NEED: tradeoff_map: Tradeoff map of mantissa bits versus convergence quality, separating adaptive optimizers from precision-sensitive Shampoo | components: Mantissa bits; Adaptive optimizer curve; Shampoo curve; Full-precision baseline; Logarithmic growth region; Divergence region; Training dynamics axis | data: logarithmic mantissa growth; near full-precision convergence; Shampoo highly sensitive | edges: Adaptive optimizer -> log mantissa growth -> near full-precision; Shampoo -> high precision sensitivity -> instability; Optimizer choice -> quantization robustness
SPEAKER_NOTES: Vlassis, Ashkboos, Volkova, Hoefler and Alistarh, in A Convergence Analysis of Adaptive Optimizers under Floating-point Quantization, show that quantization robustness is shaped by optimizer and training dynamics rather than data scale alone. Adaptive optimizers can retain near full-precision convergence with mantissa precision growing only logarithmically — a sharp, actionable bound for low-precision training.
-->

---

## Slide 10: Optimizer theory now covers practical pathologies

- Show optimizer theory moving toward heavy-tailed, high-dimensional, adaptive, and quantized regimes practitioners actually face.
- Evidence: SRC-007, SRC-008, SRC-009, SRC-012
- Visual: mechanism_pipeline: Synthesis diagram linking four pathology regimes to the assigned works and to the conditional-scaling thesis | components: Heavy-tailed noise; High-dimensional adaptivity; Orthogonalized/cautious updates; Floating-point quantization; Clipped SGD bounds; Scaling-limit theorems; Muon convergence; Conditional scaling thesis | data: four regimes covered; matched idealized rates; log mantissa growth | edges: Heavy-tailed regime -> clipped SGD theory; High-dim regime -> momentum/adaptive limits; Practical updates -> matched guarantees; All regimes -> conditional scaling thesis

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_optimizer-theory-now-spans-the-full-pathol
BLUEPRINT_CLUSTER_ID: optimizers-meet-pathologies
SOURCE_REFS: SRC-007, SRC-008, SRC-009, SRC-012
APPROVED_SOURCE_LABELS: SRC-007, SRC-008, SRC-009, SRC-012
VISUAL_ROLE: mechanism_pipeline: Synthesis diagram linking four pathology regimes to the assigned works and to the conditional-scaling thesis | components: Heavy-tailed noise; High-dimensional adaptivity; Orthogonalized/cautious updates; Floating-point quantization; Clipped SGD bounds; Scaling-limit theorems; Muon convergence; Conditional scaling thesis | data: four regimes covered; matched idealized rates; log mantissa growth | edges: Heavy-tailed regime -> clipped SGD theory; High-dim regime -> momentum/adaptive limits; Practical updates -> matched guarantees; All regimes -> conditional scaling thesis
NARRATION_BEAT: The throughline is that scale stays useful but conditional on optimizer dynamics. Chezhegov et al. and Yu et al. analyze clipped SGD under heavy-tailed and nonsmooth conditions; Jagannath et al. and Vaidhyanathan et al. characterize momentum and adaptive steps in the high-dimensional limit; Liang et al. and Khaled et al. give matching guarantees to cautious updates and Muon's Newton-Schulz orthogonalization.
FIGURE_NEED: mechanism_pipeline: Synthesis diagram linking four pathology regimes to the assigned works and to the conditional-scaling thesis | components: Heavy-tailed noise; High-dimensional adaptivity; Orthogonalized/cautious updates; Floating-point quantization; Clipped SGD bounds; Scaling-limit theorems; Muon convergence; Conditional scaling thesis | data: four regimes covered; matched idealized rates; log mantissa growth | edges: Heavy-tailed regime -> clipped SGD theory; High-dim regime -> momentum/adaptive limits; Practical updates -> matched guarantees; All regimes -> conditional scaling thesis
SPEAKER_NOTES: The throughline is that scale stays useful but conditional on optimizer dynamics. Chezhegov et al. and Yu et al. analyze clipped SGD under heavy-tailed and nonsmooth conditions; Jagannath et al. and Vaidhyanathan et al. characterize momentum and adaptive steps in the high-dimensional limit; Liang et al. and Khaled et al. give matching guarantees to cautious updates and Muon's Newton-Schulz orthogonalization.
-->

---

## Slide 11: Implicit bias is non-universal: the optimizer picks the solution

- Reframe optimization as dynamics: implicit bias and saddle-to-saddle simplicity shape what scale generalizes.
- Evidence: SRC-014
- Visual: comparison_matrix: Matrix mapping optimizer (Adam, SAM, SGD) against the implicit bias it induces and its effect on feature emergence and shortcut learning. | components: Adam (margin bias, batch-sensitive); SAM (depth-induced bias); SGD (implicit regularization); Major feature emergence; Minor feature amplification; Shortcut learning suppression; Generalization outcome | edges: Adam batching -> shifted margin bias; SAM depth -> minor features before major; SGD implicit regularization -> reduced shortcut learning

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_implicit-bias-is-non-universal-the-optimiz
BLUEPRINT_CLUSTER_ID: implicit-bias-dynamics
SOURCE_REFS: SRC-014
APPROVED_SOURCE_LABELS: SRC-014
VISUAL_ROLE: comparison_matrix: Matrix mapping optimizer (Adam, SAM, SGD) against the implicit bias it induces and its effect on feature emergence and shortcut learning. | components: Adam (margin bias, batch-sensitive); SAM (depth-induced bias); SGD (implicit regularization); Major feature emergence; Minor feature amplification; Shortcut learning suppression; Generalization outcome | edges: Adam batching -> shifted margin bias; SAM depth -> minor features before major; SGD implicit regularization -> reduced shortcut learning
NARRATION_BEAT: In 'Generalization Below the Edge of Stability', Mirzaie, Alipanah, Abbasi, Farzane, Jafarinia, and Sobhaei show that implicit bias is highly non-universal across optimizers. Adam's margin bias changes with batching, SAM's depth-induced bias can amplify minor features before major ones, and SGD can reduce shortcut learning through implicit regularization — so the same architecture and data can land in solutions with different generalization depending purely on the optimizer.
FIGURE_NEED: comparison_matrix: Matrix mapping optimizer (Adam, SAM, SGD) against the implicit bias it induces and its effect on feature emergence and shortcut learning. | components: Adam (margin bias, batch-sensitive); SAM (depth-induced bias); SGD (implicit regularization); Major feature emergence; Minor feature amplification; Shortcut learning suppression; Generalization outcome | edges: Adam batching -> shifted margin bias; SAM depth -> minor features before major; SGD implicit regularization -> reduced shortcut learning
SPEAKER_NOTES: In 'Generalization Below the Edge of Stability', Mirzaie, Alipanah, Abbasi, Farzane, Jafarinia, and Sobhaei show that implicit bias is highly non-universal across optimizers. Adam's margin bias changes with batching, SAM's depth-induced bias can amplify minor features before major ones, and SGD can reduce shortcut learning through implicit regularization — so the same architecture and data can land in solutions with different generalization depending purely on the optimizer.
-->

---

## Slide 12: Saddle-to-saddle dynamics explains a shared simplicity bias

- Reframe optimization as dynamics: implicit bias and saddle-to-saddle simplicity shape what scale generalizes.
- Evidence: SRC-015
- Visual: mechanism_pipeline: Trajectory across a sequence of saddles, each escape triggering a loss-plateau exit and an increment in learned complexity, shown across architecture families. | components: Initial saddle; Plateau phase; Saddle escape; Complexity increment; Next saddle; Linear / ReLU / conv / attention families; Progressive feature acquisition | edges: Saddle escape -> plateau exit; Plateau exit -> complexity increment; Shared dynamics -> cross-architecture simplicity bias

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_saddle-to-saddle-dynamics-explains-a-share
BLUEPRINT_CLUSTER_ID: implicit-bias-dynamics
SOURCE_REFS: SRC-015
APPROVED_SOURCE_LABELS: SRC-015
VISUAL_ROLE: mechanism_pipeline: Trajectory across a sequence of saddles, each escape triggering a loss-plateau exit and an increment in learned complexity, shown across architecture families. | components: Initial saddle; Plateau phase; Saddle escape; Complexity increment; Next saddle; Linear / ReLU / conv / attention families; Progressive feature acquisition | edges: Saddle escape -> plateau exit; Plateau exit -> complexity increment; Shared dynamics -> cross-architecture simplicity bias
NARRATION_BEAT: Zhang, Saxe, and Latham show in 'Saddle-to-Saddle Dynamics Explains A Simplicity Bias Across Neural Network Architectures' that gradient descent moves between saddle points, predicting the plateaus and stepwise complexity growth seen empirically. Crucially they show this is not architecture-specific: the same dynamical signature appears in linear, ReLU, convolutional, and self-attention networks.
FIGURE_NEED: mechanism_pipeline: Trajectory across a sequence of saddles, each escape triggering a loss-plateau exit and an increment in learned complexity, shown across architecture families. | components: Initial saddle; Plateau phase; Saddle escape; Complexity increment; Next saddle; Linear / ReLU / conv / attention families; Progressive feature acquisition | edges: Saddle escape -> plateau exit; Plateau exit -> complexity increment; Shared dynamics -> cross-architecture simplicity bias
SPEAKER_NOTES: Zhang, Saxe, and Latham show in 'Saddle-to-Saddle Dynamics Explains A Simplicity Bias Across Neural Network Architectures' that gradient descent moves between saddle points, predicting the plateaus and stepwise complexity growth seen empirically. Crucially they show this is not architecture-specific: the same dynamical signature appears in linear, ReLU, convolutional, and self-attention networks.
-->

---

## Slide 13: Trajectory geometry, not the minimum, decides what scale

- Reframe optimization as dynamics: implicit bias and saddle-to-saddle simplicity shape what scale generalizes.
- Evidence: SRC-015, SRC-014
- Visual: tradeoff_map: Map overlaying the saddle-to-saddle staircase with optimizer-dependent branch points, showing how implicit bias re-routes feature acquisition at each plateau. | components: Saddle-to-saddle staircase; Plateau decision point; Adam branch; SAM branch; SGD branch; Mechanism-learning path; Shortcut path; Scale axis (params/data) | edges: Simplicity bias -> staircase ordering; Optimizer implicit bias -> branch selection at plateau; Branch selection -> mechanism vs shortcut outcome; Scale -> features available per saddle

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_trajectory-geometry-not-the-minimum-decide
BLUEPRINT_CLUSTER_ID: implicit-bias-dynamics
SOURCE_REFS: SRC-015, SRC-014
APPROVED_SOURCE_LABELS: SRC-015, SRC-014
VISUAL_ROLE: tradeoff_map: Map overlaying the saddle-to-saddle staircase with optimizer-dependent branch points, showing how implicit bias re-routes feature acquisition at each plateau. | components: Saddle-to-saddle staircase; Plateau decision point; Adam branch; SAM branch; SGD branch; Mechanism-learning path; Shortcut path; Scale axis (params/data) | edges: Simplicity bias -> staircase ordering; Optimizer implicit bias -> branch selection at plateau; Branch selection -> mechanism vs shortcut outcome; Scale -> features available per saddle
NARRATION_BEAT: Putting the two works together: Zhang, Saxe, and Latham give the architecture-independent staircase — plateaus and progressive complexity — while Mirzaie and colleagues show the optimizer decides which feature occupies each step, with Adam, SAM, and SGD producing distinct biases that can amplify minor features early or suppress shortcuts. Scale interacts with both: more parameters or data change what is available at each saddle, but the trajectory decides what gets used.
FIGURE_NEED: tradeoff_map: Map overlaying the saddle-to-saddle staircase with optimizer-dependent branch points, showing how implicit bias re-routes feature acquisition at each plateau. | components: Saddle-to-saddle staircase; Plateau decision point; Adam branch; SAM branch; SGD branch; Mechanism-learning path; Shortcut path; Scale axis (params/data) | edges: Simplicity bias -> staircase ordering; Optimizer implicit bias -> branch selection at plateau; Branch selection -> mechanism vs shortcut outcome; Scale -> features available per saddle
SPEAKER_NOTES: Putting the two works together: Zhang, Saxe, and Latham give the architecture-independent staircase — plateaus and progressive complexity — while Mirzaie and colleagues show the optimizer decides which feature occupies each step, with Adam, SAM, and SGD producing distinct biases that can amplify minor features early or suppress shortcuts. Scale interacts with both: more parameters or data change what is available at each saddle, but the trajectory decides what gets used.
-->

---

## Slide 14: Attention theory now proves capability and its statistical price

- Pair attention capability results with SSM limits and long-context alignment to separate capability from usable capability.
- Evidence: SRC-016, SRC-017
- Visual: mechanism_pipeline: Pipeline from attention-style model to pairwise interaction estimator to minimax rate, showing dimension/token independence | components: Input tokens; Pairwise interaction term; Attention-style model; Estimation target; Minimax lower bound; Matching upper bound; Rate (dimension-free) | data: Rate independent of embedding dimension; Rate independent of token count | edges: Attention-style model -> pairwise interaction estimator; Estimation target -> minimax lower bound; Minimax lower bound -> matching upper bound

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_attention-theory-now-proves-capability-and
BLUEPRINT_CLUSTER_ID: sequence-capability-limits
SOURCE_REFS: SRC-016, SRC-017
APPROVED_SOURCE_LABELS: SRC-016, SRC-017
VISUAL_ROLE: mechanism_pipeline: Pipeline from attention-style model to pairwise interaction estimator to minimax rate, showing dimension/token independence | components: Input tokens; Pairwise interaction term; Attention-style model; Estimation target; Minimax lower bound; Matching upper bound; Rate (dimension-free) | data: Rate independent of embedding dimension; Rate independent of token count | edges: Attention-style model -> pairwise interaction estimator; Estimation target -> minimax lower bound; Minimax lower bound -> matching upper bound
NARRATION_BEAT: Zucker, Wang, Lu and Seroussi, in 'Minimax Rates for Learning Pairwise Interactions in Attention-Style Models', establish minimax estimation rates for the pairwise interaction structure at the heart of attention, with rates characterized independently of embedding dimension and token count. This reframes attention not as an unbounded approximator but as a statistical estimator whose sample complexity can be bounded and matched.
FIGURE_NEED: mechanism_pipeline: Pipeline from attention-style model to pairwise interaction estimator to minimax rate, showing dimension/token independence | components: Input tokens; Pairwise interaction term; Attention-style model; Estimation target; Minimax lower bound; Matching upper bound; Rate (dimension-free) | data: Rate independent of embedding dimension; Rate independent of token count | edges: Attention-style model -> pairwise interaction estimator; Estimation target -> minimax lower bound; Minimax lower bound -> matching upper bound
SPEAKER_NOTES: Zucker, Wang, Lu and Seroussi, in 'Minimax Rates for Learning Pairwise Interactions in Attention-Style Models', establish minimax estimation rates for the pairwise interaction structure at the heart of attention, with rates characterized independently of embedding dimension and token count. This reframes attention not as an unbounded approximator but as a statistical estimator whose sample complexity can be bounded and matched.
-->

---

## Slide 15: In-context learning tracks intrinsic, not ambient, dimension

- Pair attention capability results with SSM limits and long-context alignment to separate capability from usable capability.
- Evidence: SRC-017, SRC-016
- Visual: evidence_chart: Rate curves showing convergence governed by intrinsic manifold dimension versus ambient dimension for in-context regression | components: Ambient feature space; Embedded manifold; In-context regression task; Kernel-method analogue; Hölder smoothness class; Minimax rate curve; Intrinsic dimension d | data: Rate scales with intrinsic dimension; Minimax Hölder-manifold rate matched | edges: Embedded manifold -> intrinsic dimension d; Intrinsic dimension d -> minimax rate curve; In-context regression task -> kernel-method analogue

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_in-context-learning-tracks-intrinsic-not-a
BLUEPRINT_CLUSTER_ID: sequence-capability-limits
SOURCE_REFS: SRC-017, SRC-016
APPROVED_SOURCE_LABELS: SRC-017, SRC-016
VISUAL_ROLE: evidence_chart: Rate curves showing convergence governed by intrinsic manifold dimension versus ambient dimension for in-context regression | components: Ambient feature space; Embedded manifold; In-context regression task; Kernel-method analogue; Hölder smoothness class; Minimax rate curve; Intrinsic dimension d | data: Rate scales with intrinsic dimension; Minimax Hölder-manifold rate matched | edges: Embedded manifold -> intrinsic dimension d; Intrinsic dimension d -> minimax rate curve; In-context regression task -> kernel-method analogue
NARRATION_BEAT: Shen, Hsu, Lai and Liao, in 'Understanding In-Context Learning on Structured Manifolds', show that transformers performing in-context regression on data lying on a structured manifold behave like kernel methods and attain minimax Hölder-manifold rates that depend on the intrinsic dimension of the manifold rather than the ambient dimension. This is the data-geometry counterpart to the dimension-free pairwise-interaction rates of Zucker and colleagues.
FIGURE_NEED: evidence_chart: Rate curves showing convergence governed by intrinsic manifold dimension versus ambient dimension for in-context regression | components: Ambient feature space; Embedded manifold; In-context regression task; Kernel-method analogue; Hölder smoothness class; Minimax rate curve; Intrinsic dimension d | data: Rate scales with intrinsic dimension; Minimax Hölder-manifold rate matched | edges: Embedded manifold -> intrinsic dimension d; Intrinsic dimension d -> minimax rate curve; In-context regression task -> kernel-method analogue
SPEAKER_NOTES: Shen, Hsu, Lai and Liao, in 'Understanding In-Context Learning on Structured Manifolds', show that transformers performing in-context regression on data lying on a structured manifold behave like kernel methods and attain minimax Hölder-manifold rates that depend on the intrinsic dimension of the manifold rather than the ambient dimension. This is the data-geometry counterpart to the dimension-free pairwise-interaction rates of Zucker and colleagues.
-->

---

## Slide 16: Expressivity is settled; learnability is the open frontier

- Pair attention capability results with SSM limits and long-context alignment to separate capability from usable capability.
- Evidence: SRC-018, SRC-019
- Visual: comparison_matrix: Matrix of formal capability results versus practical learnability axes, exposing the expressivity-learnability gap | components: Softmax CoT transformer; Fixed-weight transformer; Semialgebraic counting; Turing-completeness; Narrow heads; Trainability axis; Precision axis; Length-extrapolation axis | data: Turing-complete with CoT; Algorithm emulation with two narrow heads | edges: Fixed-weight transformer -> in-context algorithm emulation; Expressivity proof -> no trainability guarantee; Capability ceiling -> precision/length caveats

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_expressivity-is-settled-learnability-is-th
BLUEPRINT_CLUSTER_ID: sequence-capability-limits
SOURCE_REFS: SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-018, SRC-019
VISUAL_ROLE: comparison_matrix: Matrix of formal capability results versus practical learnability axes, exposing the expressivity-learnability gap | components: Softmax CoT transformer; Fixed-weight transformer; Semialgebraic counting; Turing-completeness; Narrow heads; Trainability axis; Precision axis; Length-extrapolation axis | data: Turing-complete with CoT; Algorithm emulation with two narrow heads | edges: Fixed-weight transformer -> in-context algorithm emulation; Expressivity proof -> no trainability guarantee; Capability ceiling -> precision/length caveats
NARRATION_BEAT: Sälzer, Köcher, Kozachinskiy, Zetzsche and Lin, in 'In-Context Algorithm Emulation in Fixed-Weight Transformers', assemble a tight set of formal results: softmax chain-of-thought transformers are Turing-complete, transformers can express semialgebraic counting properties, and fixed-weight transformers can emulate algorithms purely in-context using even very narrow heads. These bound what the architecture can in principle compute.
FIGURE_NEED: comparison_matrix: Matrix of formal capability results versus practical learnability axes, exposing the expressivity-learnability gap | components: Softmax CoT transformer; Fixed-weight transformer; Semialgebraic counting; Turing-completeness; Narrow heads; Trainability axis; Precision axis; Length-extrapolation axis | data: Turing-complete with CoT; Algorithm emulation with two narrow heads | edges: Fixed-weight transformer -> in-context algorithm emulation; Expressivity proof -> no trainability guarantee; Capability ceiling -> precision/length caveats
SPEAKER_NOTES: Sälzer, Köcher, Kozachinskiy, Zetzsche and Lin, in 'In-Context Algorithm Emulation in Fixed-Weight Transformers', assemble a tight set of formal results: softmax chain-of-thought transformers are Turing-complete, transformers can express semialgebraic counting properties, and fixed-weight transformers can emulate algorithms purely in-context using even very narrow heads. These bound what the architecture can in principle compute.
-->

---

## Slide 17: Selective SSMs: optimal estimators with hard expressivity limits

- Pair attention capability results with SSM limits and long-context alignment to separate capability from usable capability.
- Evidence: SRC-019, SRC-018
- Visual: tradeoff_map: Map of selective-SSM capability (optimal estimation, feature filtering) against its expressivity limits keyed to gating and precision | components: Selective recurrence; Gating mechanism; Optimal estimator regime; Feature filtering; Temporal-logic task class; Precision budget; Expressivity boundary | data: Learns optimal statistical estimators; Expressivity bounded by gating + precision | edges: Gating mechanism -> feature filtering; Selective recurrence -> optimal estimator regime; Precision budget -> expressivity boundary

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_selective-ssms-optimal-estimators-with-har
BLUEPRINT_CLUSTER_ID: sequence-capability-limits
SOURCE_REFS: SRC-019, SRC-018
APPROVED_SOURCE_LABELS: SRC-019, SRC-018
VISUAL_ROLE: tradeoff_map: Map of selective-SSM capability (optimal estimation, feature filtering) against its expressivity limits keyed to gating and precision | components: Selective recurrence; Gating mechanism; Optimal estimator regime; Feature filtering; Temporal-logic task class; Precision budget; Expressivity boundary | data: Learns optimal statistical estimators; Expressivity bounded by gating + precision | edges: Gating mechanism -> feature filtering; Selective recurrence -> optimal estimator regime; Precision budget -> expressivity boundary
NARRATION_BEAT: Bondaschi, Rajaraman, Wei, Pascanu, Gulcehre and Gastpar, in 'A Theoretical Analysis of Mamba's Training Dynamics', show that selective recurrence can learn optimal statistical estimators during training and use its gating to filter relevant features—a strong positive capability result for SSMs. This is the recurrence-side analogue of the attention minimax results.
FIGURE_NEED: tradeoff_map: Map of selective-SSM capability (optimal estimation, feature filtering) against its expressivity limits keyed to gating and precision | components: Selective recurrence; Gating mechanism; Optimal estimator regime; Feature filtering; Temporal-logic task class; Precision budget; Expressivity boundary | data: Learns optimal statistical estimators; Expressivity bounded by gating + precision | edges: Gating mechanism -> feature filtering; Selective recurrence -> optimal estimator regime; Precision budget -> expressivity boundary
SPEAKER_NOTES: Bondaschi, Rajaraman, Wei, Pascanu, Gulcehre and Gastpar, in 'A Theoretical Analysis of Mamba's Training Dynamics', show that selective recurrence can learn optimal statistical estimators during training and use its gating to filter relevant features—a strong positive capability result for SSMs. This is the recurrence-side analogue of the attention minimax results.
-->

---

## Slide 18: Long context is an alignment problem, not a length knob

- Pair attention capability results with SSM limits and long-context alignment to separate capability from usable capability.
- Evidence: SRC-020, SRC-021, SRC-022, SRC-023
- Visual: mechanism_pipeline: Pipeline linking positional geometry, critical attention scaling, and compositional path structure to usable long-context generalization | components: Raw context length; RoPE frequency bands; Critical attention scaling; Functional-equivalence pattern matching; Path ambiguity barrier; Chain-of-Thought; Imitation-aligned training; Length extrapolation | data: Path ambiguity persists despite CoT; CoT reduces data requirement | edges: RoPE frequency bands -> critical attention scaling; Path ambiguity barrier -> CoT reduces sample complexity; Imitation-aligned training -> length extrapolation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_long-context-is-an-alignment-problem-not-a
BLUEPRINT_CLUSTER_ID: sequence-capability-limits
SOURCE_REFS: SRC-020, SRC-021, SRC-022, SRC-023
APPROVED_SOURCE_LABELS: SRC-020, SRC-021, SRC-022, SRC-023
VISUAL_ROLE: mechanism_pipeline: Pipeline linking positional geometry, critical attention scaling, and compositional path structure to usable long-context generalization | components: Raw context length; RoPE frequency bands; Critical attention scaling; Functional-equivalence pattern matching; Path ambiguity barrier; Chain-of-Thought; Imitation-aligned training; Length extrapolation | data: Path ambiguity persists despite CoT; CoT reduces data requirement | edges: RoPE frequency bands -> critical attention scaling; Path ambiguity barrier -> CoT reduces sample complexity; Imitation-aligned training -> length extrapolation
NARRATION_BEAT: Leng, Hu, Wang, Li, Wu and Lu, in 'Critical attention scaling in long-context transformers', identify a critical scaling regime governing whether attention degrades or stabilizes as context grows, while Movahedi, Carstensen, Afzal, Hutter, Orvieto and Cevher's 'Beyond Real' shows positional encodings like RoPE can be diagnosed for redundant frequency dimensions and repaired by reusing discarded phase information. Together they show length is mediated by geometry and scaling, not delivered by token count.
FIGURE_NEED: mechanism_pipeline: Pipeline linking positional geometry, critical attention scaling, and compositional path structure to usable long-context generalization | components: Raw context length; RoPE frequency bands; Critical attention scaling; Functional-equivalence pattern matching; Path ambiguity barrier; Chain-of-Thought; Imitation-aligned training; Length extrapolation | data: Path ambiguity persists despite CoT; CoT reduces data requirement | edges: RoPE frequency bands -> critical attention scaling; Path ambiguity barrier -> CoT reduces sample complexity; Imitation-aligned training -> length extrapolation
SPEAKER_NOTES: Leng, Hu, Wang, Li, Wu and Lu, in 'Critical attention scaling in long-context transformers', identify a critical scaling regime governing whether attention degrades or stabilizes as context grows, while Movahedi, Carstensen, Afzal, Hutter, Orvieto and Cevher's 'Beyond Real' shows positional encodings like RoPE can be diagnosed for redundant frequency dimensions and repaired by reusing discarded phase information. Together they show length is mediated by geometry and scaling, not delivered by token count.
-->

---

## Slide 19: Graph expressivity is only useful when topology matches the task

- Demonstrate that graph, causal, and conformal guarantees hold only when structural assumptions match the world.
- Evidence: SRC-024, SRC-025
- Visual: comparison_matrix: Matrix of graph methods against structural assumptions they require and the failure mode when the assumption is violated | components: HOD-GNN; Cooperative Sheaf Networks; WL hierarchy reference; ECHO benchmark; LRIM benchmark; oversquashing failure mode; topology-task match axis | data: WL-aligned expressivity tiers; provable long-range tasks in ECHO/LRIM | edges: HOD-GNN -> WL hierarchy alignment; wrong topology -> brittleness not invariance; Cooperative Sheaf -> oversquashing mitigation on long-range edges

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_graph-expressivity-is-only-useful-when-top
BLUEPRINT_CLUSTER_ID: structure-under-assumptions
SOURCE_REFS: SRC-024, SRC-025
APPROVED_SOURCE_LABELS: SRC-024, SRC-025
VISUAL_ROLE: comparison_matrix: Matrix of graph methods against structural assumptions they require and the failure mode when the assumption is violated | components: HOD-GNN; Cooperative Sheaf Networks; WL hierarchy reference; ECHO benchmark; LRIM benchmark; oversquashing failure mode; topology-task match axis | data: WL-aligned expressivity tiers; provable long-range tasks in ECHO/LRIM | edges: HOD-GNN -> WL hierarchy alignment; wrong topology -> brittleness not invariance; Cooperative Sheaf -> oversquashing mitigation on long-range edges
NARRATION_BEAT: Eitan, Eliasof, Frasca, Maron and colleagues' Canonical Tree Cover work, with HOD-GNN, lifts message-passing expressivity by taking high-order node derivatives of MPNNs and proving alignment to the Weisfeiler-Lehman hierarchy while keeping sparse message-passing computation tractable. The key point for this section is that expressivity is measured against a structural reference — the WL hierarchy — not against raw scale, so more capacity only helps when the graph encodes the distinctions WL can separate.
FIGURE_NEED: comparison_matrix: Matrix of graph methods against structural assumptions they require and the failure mode when the assumption is violated | components: HOD-GNN; Cooperative Sheaf Networks; WL hierarchy reference; ECHO benchmark; LRIM benchmark; oversquashing failure mode; topology-task match axis | data: WL-aligned expressivity tiers; provable long-range tasks in ECHO/LRIM | edges: HOD-GNN -> WL hierarchy alignment; wrong topology -> brittleness not invariance; Cooperative Sheaf -> oversquashing mitigation on long-range edges
SPEAKER_NOTES: Eitan, Eliasof, Frasca, Maron and colleagues' Canonical Tree Cover work, with HOD-GNN, lifts message-passing expressivity by taking high-order node derivatives of MPNNs and proving alignment to the Weisfeiler-Lehman hierarchy while keeping sparse message-passing computation tractable. The key point for this section is that expressivity is measured against a structural reference — the WL hierarchy — not against raw scale, so more capacity only helps when the graph encodes the distinctions WL can separate.
-->

---

## Slide 20: Geometry and topology are operational priors, not decoration

- Demonstrate that graph, causal, and conformal guarantees hold only when structural assumptions match the world.
- Evidence: SRC-026, SRC-024
- Visual: tradeoff_map: Map of geometric priors versus data-manifold match, showing where structured architectures win and where they impose brittleness | components: AdS-GNN conformal prior; Lorentz/hyperbolic networks; Wasserstein GPCA; spectral-Grassmann metric; MCbiF persistent homology; Euclidean baseline; manifold-match axis | data: conformal symmetry encoded as constraint; hyperbolic geometry for hierarchical data | edges: matched manifold -> structured model wins; mismatched prior -> brittleness; AdS-GNN -> conformal symmetry constraint

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_geometry-and-topology-are-operational-prio
BLUEPRINT_CLUSTER_ID: structure-under-assumptions
SOURCE_REFS: SRC-026, SRC-024
APPROVED_SOURCE_LABELS: SRC-026, SRC-024
VISUAL_ROLE: tradeoff_map: Map of geometric priors versus data-manifold match, showing where structured architectures win and where they impose brittleness | components: AdS-GNN conformal prior; Lorentz/hyperbolic networks; Wasserstein GPCA; spectral-Grassmann metric; MCbiF persistent homology; Euclidean baseline; manifold-match axis | data: conformal symmetry encoded as constraint; hyperbolic geometry for hierarchical data | edges: matched manifold -> structured model wins; mismatched prior -> brittleness; AdS-GNN -> conformal symmetry constraint
NARRATION_BEAT: Bu, Wang, Ma, Zheng, Lu and Wu's AdS-GNN treats geometry and topology as operational rather than decorative: conformal AdS structure, Lorentz networks, Wasserstein GPCA, spectral-Grassmann Wasserstein metrics, MCbiF persistent homology, and neuromanifold singularity analysis are encoded directly as architectural constraints. The thesis of conditional scaling shows up sharply here — a conformal or hyperbolic prior is a structural assumption about the data manifold, and it buys generalization only when the data actually lives on that manifold.
FIGURE_NEED: tradeoff_map: Map of geometric priors versus data-manifold match, showing where structured architectures win and where they impose brittleness | components: AdS-GNN conformal prior; Lorentz/hyperbolic networks; Wasserstein GPCA; spectral-Grassmann metric; MCbiF persistent homology; Euclidean baseline; manifold-match axis | data: conformal symmetry encoded as constraint; hyperbolic geometry for hierarchical data | edges: matched manifold -> structured model wins; mismatched prior -> brittleness; AdS-GNN -> conformal symmetry constraint
SPEAKER_NOTES: Bu, Wang, Ma, Zheng, Lu and Wu's AdS-GNN treats geometry and topology as operational rather than decorative: conformal AdS structure, Lorentz networks, Wasserstein GPCA, spectral-Grassmann Wasserstein metrics, MCbiF persistent homology, and neuromanifold singularity analysis are encoded directly as architectural constraints. The thesis of conditional scaling shows up sharply here — a conformal or hyperbolic prior is a structural assumption about the data manifold, and it buys generalization only when the data actually lives on that manifold.
-->

---

## Slide 21: Causal guarantees are assumption-sensitive, not capacity-limited

- Demonstrate that graph, causal, and conformal guarantees hold only when structural assumptions match the world.
- Evidence: SRC-027, SRC-028
- Visual: mechanism_pipeline: Pipeline from structural causal assumptions through estimator construction to guarantee, annotated with failure conditions at each assumption | components: overlap assumption; no-hidden-confounding; identifiability condition; orthogonal/DRQ learner; front-door debiasing; QPE discovery; two-environment identifiability; guarantee or collapse node | data: latent cyclic non-Gaussian SCMs handled; two-environment nonlinear identifiability | edges: low overlap -> overlap-weighted orthogonal learner; latent confounding -> front-door debiasing; violated identifiability -> guarantee collapse

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_causal-guarantees-are-assumption-sensitive
BLUEPRINT_CLUSTER_ID: structure-under-assumptions
SOURCE_REFS: SRC-027, SRC-028
APPROVED_SOURCE_LABELS: SRC-027, SRC-028
VISUAL_ROLE: mechanism_pipeline: Pipeline from structural causal assumptions through estimator construction to guarantee, annotated with failure conditions at each assumption | components: overlap assumption; no-hidden-confounding; identifiability condition; orthogonal/DRQ learner; front-door debiasing; QPE discovery; two-environment identifiability; guarantee or collapse node | data: latent cyclic non-Gaussian SCMs handled; two-environment nonlinear identifiability | edges: low overlap -> overlap-weighted orthogonal learner; latent confounding -> front-door debiasing; violated identifiability -> guarantee collapse
NARRATION_BEAT: Javurek, Melnychuk, Schweisthal, Hess, Frauen and Feuerriegel's orthogonal learner for individualized outcomes in MDPs builds robustness to low overlap, nuisance misspecification, and unobserved confounding directly into the estimator via overlap-weighted orthogonal learners, front-door debiasing, OAR, and DRQ-learners. The mechanism matters: these are constructions that remain valid under specific assumption relaxations, not generic models that scale their way out of confounding.
FIGURE_NEED: mechanism_pipeline: Pipeline from structural causal assumptions through estimator construction to guarantee, annotated with failure conditions at each assumption | components: overlap assumption; no-hidden-confounding; identifiability condition; orthogonal/DRQ learner; front-door debiasing; QPE discovery; two-environment identifiability; guarantee or collapse node | data: latent cyclic non-Gaussian SCMs handled; two-environment nonlinear identifiability | edges: low overlap -> overlap-weighted orthogonal learner; latent confounding -> front-door debiasing; violated identifiability -> guarantee collapse
SPEAKER_NOTES: Javurek, Melnychuk, Schweisthal, Hess, Frauen and Feuerriegel's orthogonal learner for individualized outcomes in MDPs builds robustness to low overlap, nuisance misspecification, and unobserved confounding directly into the estimator via overlap-weighted orthogonal learners, front-door debiasing, OAR, and DRQ-learners. The mechanism matters: these are constructions that remain valid under specific assumption relaxations, not generic models that scale their way out of confounding.
-->

---

## Slide 22: Conformal validity depends on exchangeability

- Demonstrate that graph, causal, and conformal guarantees hold only when structural assumptions match the world.
- Evidence: SRC-029, SRC-027
- Visual: evidence_chart: Chart of conformal variants against the assumption each requires and the deployment setting where that assumption is most fragile | components: MoE-gating similarity adaptivity; time-series conformal; singleton prediction; smooth calibration; medical segmentation metric; robust-decision conformal; exchangeability assumption axis | data: sharper efficiency guarantees; MoE-gated adaptive coverage | edges: MoE gating similarity -> adaptive coverage; exchangeability violation -> coverage loss; corruption assumption -> conditional validity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_conformal-validity-is-conditional-on-excha
BLUEPRINT_CLUSTER_ID: structure-under-assumptions
SOURCE_REFS: SRC-029, SRC-027
APPROVED_SOURCE_LABELS: SRC-029, SRC-027
VISUAL_ROLE: evidence_chart: Chart of conformal variants against the assumption each requires and the deployment setting where that assumption is most fragile | components: MoE-gating similarity adaptivity; time-series conformal; singleton prediction; smooth calibration; medical segmentation metric; robust-decision conformal; exchangeability assumption axis | data: sharper efficiency guarantees; MoE-gated adaptive coverage | edges: MoE gating similarity -> adaptive coverage; exchangeability violation -> coverage loss; corruption assumption -> conditional validity
NARRATION_BEAT: Kong, Tang, Kong, Kong, Yang and Jiang's Adaptive Conformal Prediction via MoE Gating Similarity is part of a calibration suite that derives sharper guarantees for efficiency, time series, robust decisions, singleton predictions, smooth calibration, MoE-gated adaptivity, and medical segmentation metrics. The adaptivity mechanism — gating similarity to select calibration behavior — is exactly what lets coverage track local distribution shifts, but it does not remove the underlying exchangeability requirement.
FIGURE_NEED: evidence_chart: Chart of conformal variants against the assumption each requires and the deployment setting where that assumption is most fragile | components: MoE-gating similarity adaptivity; time-series conformal; singleton prediction; smooth calibration; medical segmentation metric; robust-decision conformal; exchangeability assumption axis | data: sharper efficiency guarantees; MoE-gated adaptive coverage | edges: MoE gating similarity -> adaptive coverage; exchangeability violation -> coverage loss; corruption assumption -> conditional validity
SPEAKER_NOTES: Kong, Tang, Kong, Kong, Yang and Jiang's Adaptive Conformal Prediction via MoE Gating Similarity is part of a calibration suite that derives sharper guarantees for efficiency, time series, robust decisions, singleton predictions, smooth calibration, MoE-gated adaptivity, and medical segmentation metrics. The adaptivity mechanism — gating similarity to select calibration behavior — is exactly what lets coverage track local distribution shifts, but it does not remove the underlying exchangeability requirement.
-->

---

## Slide 23: PDEs force structure: physics-aware operators replace black boxes

- Use PDE/PINN structure and overclaim diagnostics to close on mechanism-aware evaluation as the next frontier.
- Evidence: SRC-030, SRC-031
- Visual: mechanism_pipeline: Pipeline from PDE structure priors through operator/PINN architectures into a multi-objective optimization stage stabilized by saddle-point and natural-gradient methods. | components: PDE / boundary conditions / conservation laws; Frozen-PINN (no gradient descent); DGNet (Green's functions); CFO (flow-matched operator); AMO (structured operators); Multi-objective loss (residual + data + BC); Saddle-point reformulation; Natural-gradient + harmonized cones | edges: PDE structure priors -> physics-aware operator architectures; Multi-objective loss -> conflicting gradients; Saddle-point reformulation -> stabilized PINN training; Natural-gradient + harmonized cones -> non-conflicting gradient updates

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_pdes-force-structure-physics-aware-operato
BLUEPRINT_CLUSTER_ID: science-stress-test
SOURCE_REFS: SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-030, SRC-031
VISUAL_ROLE: mechanism_pipeline: Pipeline from PDE structure priors through operator/PINN architectures into a multi-objective optimization stage stabilized by saddle-point and natural-gradient methods. | components: PDE / boundary conditions / conservation laws; Frozen-PINN (no gradient descent); DGNet (Green's functions); CFO (flow-matched operator); AMO (structured operators); Multi-objective loss (residual + data + BC); Saddle-point reformulation; Natural-gradient + harmonized cones | edges: PDE structure priors -> physics-aware operator architectures; Multi-objective loss -> conflicting gradients; Saddle-point reformulation -> stabilized PINN training; Natural-gradient + harmonized cones -> non-conflicting gradient updates
NARRATION_BEAT: Rudikov, Fanaskov, Stepanov and colleagues show in the Adaptive Mamba Neural Operators line of work that PDE and scientific-operator design repeatedly replaces black-box training with physics- and geometry-aware structure — Frozen-PINN without gradient descent, DGNet built on Green's functions, CFO via flow-matched neural operators, and AMO with structured operator blocks. The recurring lesson is that the inductive bias is not decoration: it is the object that decides whether the model respects boundary conditions and conservation rather than merely fitting prediction loss.
FIGURE_NEED: mechanism_pipeline: Pipeline from PDE structure priors through operator/PINN architectures into a multi-objective optimization stage stabilized by saddle-point and natural-gradient methods. | components: PDE / boundary conditions / conservation laws; Frozen-PINN (no gradient descent); DGNet (Green's functions); CFO (flow-matched operator); AMO (structured operators); Multi-objective loss (residual + data + BC); Saddle-point reformulation; Natural-gradient + harmonized cones | edges: PDE structure priors -> physics-aware operator architectures; Multi-objective loss -> conflicting gradients; Saddle-point reformulation -> stabilized PINN training; Natural-gradient + harmonized cones -> non-conflicting gradient updates
SPEAKER_NOTES: Rudikov, Fanaskov, Stepanov and colleagues show in the Adaptive Mamba Neural Operators line of work that PDE and scientific-operator design repeatedly replaces black-box training with physics- and geometry-aware structure — Frozen-PINN without gradient descent, DGNet built on Green's functions, CFO via flow-matched neural operators, and AMO with structured operator blocks. The recurring lesson is that the inductive bias is not decoration: it is the object that decides whether the model respects boundary conditions and conservation rather than merely fitting prediction loss.
-->

---

## Slide 24: Overclaim diagnostics: scale anchoring and verifier drift

- Use PDE/PINN structure and overclaim diagnostics to close on mechanism-aware evaluation as the next frontier.
- Evidence: SRC-032, SRC-033
- Visual: comparison_matrix: Matrix contrasting claimed foundation-model gains against simple baselines and verifier-driven trajectories, exposing where headline numbers do not reflect mechanism learning. | components: Time-series foundation models (TSFMs); Context parroting baseline; One-line anomaly-detection baseline; Scale anchoring bias; Verifier-guided synthetic retraining; Early improvement phase; Long-run plateau / reversal; Verifier knowledge center | edges: Context parroting -> beats leading TSFMs on dynamical systems; One-line baseline -> matches TSFM anomaly detection; Verifier-guided retraining -> early gain then plateau/reversal; Imperfect verifier -> convergence to verifier knowledge center

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_overclaim-diagnostics-scale-anchoring-and
BLUEPRINT_CLUSTER_ID: science-stress-test
SOURCE_REFS: SRC-032, SRC-033
APPROVED_SOURCE_LABELS: SRC-032, SRC-033
VISUAL_ROLE: comparison_matrix: Matrix contrasting claimed foundation-model gains against simple baselines and verifier-driven trajectories, exposing where headline numbers do not reflect mechanism learning. | components: Time-series foundation models (TSFMs); Context parroting baseline; One-line anomaly-detection baseline; Scale anchoring bias; Verifier-guided synthetic retraining; Early improvement phase; Long-run plateau / reversal; Verifier knowledge center | edges: Context parroting -> beats leading TSFMs on dynamical systems; One-line baseline -> matches TSFM anomaly detection; Verifier-guided retraining -> early gain then plateau/reversal; Imperfect verifier -> convergence to verifier knowledge center
NARRATION_BEAT: Zhu, Carpentier and Verbeke warn in Breaking Scale Anchoring that foundation-model performance in time series and scientific ML can be substantially overstated: context parroting alone can beat leading time-series foundation models on dynamical systems, simple one-line baselines match TSFM anomaly detection, and scale anchoring biases the very comparisons we trust. Aggregate benchmark wins, in other words, can ride a favorable anchor rather than mechanism learning.
FIGURE_NEED: comparison_matrix: Matrix contrasting claimed foundation-model gains against simple baselines and verifier-driven trajectories, exposing where headline numbers do not reflect mechanism learning. | components: Time-series foundation models (TSFMs); Context parroting baseline; One-line anomaly-detection baseline; Scale anchoring bias; Verifier-guided synthetic retraining; Early improvement phase; Long-run plateau / reversal; Verifier knowledge center | edges: Context parroting -> beats leading TSFMs on dynamical systems; One-line baseline -> matches TSFM anomaly detection; Verifier-guided retraining -> early gain then plateau/reversal; Imperfect verifier -> convergence to verifier knowledge center
SPEAKER_NOTES: Zhu, Carpentier and Verbeke warn in Breaking Scale Anchoring that foundation-model performance in time series and scientific ML can be substantially overstated: context parroting alone can beat leading time-series foundation models on dynamical systems, simple one-line baselines match TSFM anomaly detection, and scale anchoring biases the very comparisons we trust. Aggregate benchmark wins, in other words, can ride a favorable anchor rather than mechanism learning.
-->

---

## Slide 25: Mechanism-aware evaluation is the next frontier

- Use PDE/PINN structure and overclaim diagnostics to close on mechanism-aware evaluation as the next frontier.
- Evidence: SRC-030, SRC-031, SRC-032, SRC-033
- Visual: tradeoff_map: Map placing methods on axes of aggregate-score gain versus mechanism fidelity, with the target region being high mechanism fidelity verified by physics and optimization checks. | components: Aggregate benchmark score (x-axis); Mechanism fidelity (y-axis); Physics-aware operators (Frozen-PINN, DGNet, CFO, AMO); Saddle-point / natural-gradient stability check; Context parroting / scale anchoring region; Verifier-drift region; Mechanism-aware evaluation target zone; Conservation + boundary-condition + collapse monitors | edges: Physics-aware operators -> high mechanism fidelity; Parroting / scale anchoring -> high score, low mechanism fidelity; Verifier drift -> degrading mechanism fidelity over time; Mechanism-aware checks -> distinguish mechanism learning from shortcuts

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 08_theory_optimization_structure-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_mechanism-aware-evaluation-is-the-next-fro
BLUEPRINT_CLUSTER_ID: science-stress-test
SOURCE_REFS: SRC-030, SRC-031, SRC-032, SRC-033
APPROVED_SOURCE_LABELS: SRC-030, SRC-031, SRC-032, SRC-033
VISUAL_ROLE: tradeoff_map: Map placing methods on axes of aggregate-score gain versus mechanism fidelity, with the target region being high mechanism fidelity verified by physics and optimization checks. | components: Aggregate benchmark score (x-axis); Mechanism fidelity (y-axis); Physics-aware operators (Frozen-PINN, DGNet, CFO, AMO); Saddle-point / natural-gradient stability check; Context parroting / scale anchoring region; Verifier-drift region; Mechanism-aware evaluation target zone; Conservation + boundary-condition + collapse monitors | edges: Physics-aware operators -> high mechanism fidelity; Parroting / scale anchoring -> high score, low mechanism fidelity; Verifier drift -> degrading mechanism fidelity over time; Mechanism-aware checks -> distinguish mechanism learning from shortcuts
NARRATION_BEAT: Read together, the PDE and PINN work of Rudikov, Fanaskov and colleagues and of Scampicchio, Toso, Anderson and Zeilinger shows why scientific domains are the sharpest stress test: structure-aware operators must respect boundary conditions, conservation, and Green's-function priors, and they must do so under a provably hard multi-objective optimization that saddle-point and natural-gradient reformulations exist precisely to stabilize. The claim is not 'we scored higher' but 'we satisfied the mechanism and the training converged'.
FIGURE_NEED: tradeoff_map: Map placing methods on axes of aggregate-score gain versus mechanism fidelity, with the target region being high mechanism fidelity verified by physics and optimization checks. | components: Aggregate benchmark score (x-axis); Mechanism fidelity (y-axis); Physics-aware operators (Frozen-PINN, DGNet, CFO, AMO); Saddle-point / natural-gradient stability check; Context parroting / scale anchoring region; Verifier-drift region; Mechanism-aware evaluation target zone; Conservation + boundary-condition + collapse monitors | edges: Physics-aware operators -> high mechanism fidelity; Parroting / scale anchoring -> high score, low mechanism fidelity; Verifier drift -> degrading mechanism fidelity over time; Mechanism-aware checks -> distinguish mechanism learning from shortcuts
SPEAKER_NOTES: Read together, the PDE and PINN work of Rudikov, Fanaskov and colleagues and of Scampicchio, Toso, Anderson and Zeilinger shows why scientific domains are the sharpest stress test: structure-aware operators must respect boundary conditions, conservation, and Green's-function priors, and they must do so under a provably hard multi-objective optimization that saddle-point and natural-gradient reformulations exist precisely to stabilize. The claim is not 'we scored higher' but 'we satisfied the mechanism and the training converged'.
-->

---
