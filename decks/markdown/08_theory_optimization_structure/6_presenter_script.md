# Structured Presenter Script

### [SLIDE 1] sl_01_scaling-becomes-conditional
**SAY:**
> Scaling becomes conditional. Scaling becomes conditional: the field frame and its anchor evidence. Larger Datasets Can Be Repeated More is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Workshop on Scaling Post-training for LLMs (SPOT); 1st ICLR Workshop on Time Series in the Age of Large Models; Scientific Methods for Understanding Deep Learning (Sci4DL); The 2nd Workshop on World Models: Understanding, Modelling and Scaling; and Converge Faster, Talk Less: Hessian-Informed Federated Zeroth-Order Optimization. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Larger Datasets Can Be Repeated More; How Text Quality Interventions Reshape Neural Scaling Laws for LLMs; and Optimal Sparsity of Mixture-of-Experts Language Models for Reasoning Tasks. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_scaling-is-now-conditional-on-data-not-jus
**SAY:**
> Scaling is now conditional on data, not just token count. Scaling is now conditional on data, not just token count: Matrix of data interventions (reuse, curation, quality) against their effect on scaling-law exponents, coefficients, and compute-optimal ratios. Larger Datasets Can Be Repeated More is the source to keep in mind here.

### [SLIDE 4] sl_03_architecture-and-routing-decide-whether-mo
**SAY:**
> Architecture and routing decide whether more parameters pay off. Architecture and routing decide whether more parameters pay off: Tradeoff map of MoE activation ratio and granularity against efficiency leverage, with dense baseline as reference contour. Optimal Sparsity of Mixture-of-Experts Language Models for Reasoning Tasks is the source to keep in mind here.

### [SLIDE 5] sl_04_schedules-and-training-curves-are-now-theo
**SAY:**
> Schedules and training curves are now theoretical objects. Schedules and training curves are now theoretical objects: Pipeline showing curriculum order and LR schedule feeding into loss-curve collapse diagnostics, then into SFT adaptability outcomes. How Learning Rate Decay Wastes Your Best Data in Curriculum-Based LLM Pretraining is the source to keep in mind here.

### [SLIDE 6] sl_05_post-training-and-generative-scaling-need
**SAY:**
> Post-training and generative scaling need their own dynamics laws. Post-training and generative scaling need their own dynamics laws: Two-panel chart: sigmoidal RL compute-performance curve and diffusion loss before/after subtracting the optimal loss value. CurES is the source to keep in mind here.

### [SLIDE 7] sl_06_heavy-tailed-noise-is-now-the-default-assu
**SAY:**
> Heavy-tailed noise is now the default assumption,. Heavy-tailed noise is now the default assumption,: Matrix contrasting classical SGD assumptions versus heavy-tailed clipped-SGD analysis across noise model, iterate guaranteed, and rate dependence. High-Probability Bounds for the Last Iterate of Clipped SGD is the source to keep in mind here.

### [SLIDE 8] sl_07_high-dimensional-limits-make-momentum-and
**SAY:**
> High-dimensional limits make momentum and adaptive steps. High-dimensional limits make momentum and adaptive steps: Pipeline from finite-dimension SGD analysis to high-dimensional scaling limits, then to adaptive/momentum dynamics and physics-inspired stabilization. High-dimensional limit theorems for SGD: Momentum and Adaptive Step-sizes is the source to keep in mind here.

### [SLIDE 9] sl_08_practical-optimizer-tricks-are-getting-mat
**SAY:**
> Practical optimizer tricks are getting matching guarantees. Practical optimizer tricks are getting matching guarantees: Matrix mapping practical optimizer modifications to their idealized counterparts and the proven gap between them. Cautious Optimizers: Improving Training with One Line of Code is the source to keep in mind here.

### [SLIDE 10] sl_09_quantization-robustness-is-an-optimizer-pr
**SAY:**
> Quantization robustness is an optimizer property, not a data-scale. Quantization robustness is an optimizer property, not a data-scale: Tradeoff map of mantissa bits versus convergence quality, separating adaptive optimizers from precision-sensitive Shampoo. A Convergence Analysis of Adaptive Optimizers under Floating-point Quantization is the source to keep in mind here.

### [SLIDE 11] sl_10_optimizer-theory-now-spans-the-full-pathol
**SAY:**
> Optimizer theory now spans the full pathology stack practitioners. Optimizer theory now spans the full pathology stack practitioners: Synthesis diagram linking four pathology regimes to the assigned works and to the conditional-scaling thesis. High-Probability Bounds for the Last Iterate of Clipped SGD is the source to keep in mind here.

### [SLIDE 12] sl_11_implicit-bias-is-non-universal-the-optimiz
**SAY:**
> Implicit bias is non-universal: the optimizer picks the solution. Implicit bias is non-universal: the optimizer picks the solution: Matrix mapping optimizer (Adam, SAM, SGD) against the implicit bias it induces and its effect on feature emergence and shortcut learning. Generalization Below the Edge of Stability is the source to keep in mind here.

### [SLIDE 13] sl_12_saddle-to-saddle-dynamics-explains-a-share
**SAY:**
> Saddle-to-saddle dynamics explains a shared simplicity bias. Saddle-to-saddle dynamics explains a shared simplicity bias: Trajectory across a sequence of saddles, each escape triggering a loss-plateau exit and an increment in learned complexity, shown across architecture families. Saddle-to-Saddle Dynamics Explains A Simplicity Bias Across Neural Network Architectures is the source to keep in mind here.

### [SLIDE 14] sl_13_trajectory-geometry-not-the-minimum-decide
**SAY:**
> Trajectory geometry, not the minimum, decides what scale. Trajectory geometry, not the minimum, decides what scale: Map overlaying the saddle-to-saddle staircase with optimizer-dependent branch points, showing how implicit bias re-routes feature acquisition at each plateau. Saddle-to-Saddle Dynamics Explains A Simplicity Bias Across Neural Network Architectures is the source to keep in mind here.

### [SLIDE 15] sl_14_attention-theory-now-proves-capability-and
**SAY:**
> Attention theory now proves capability and its statistical price. Attention theory now proves capability and its statistical price: Pipeline from attention-style model to pairwise interaction estimator to minimax rate, showing dimension/token independence. Minimax Rates for Learning Pairwise Interactions in Attention-Style Models is the source to keep in mind here.

### [SLIDE 16] sl_15_in-context-learning-tracks-intrinsic-not-a
**SAY:**
> In-context learning tracks intrinsic, not ambient, dimension. In-context learning tracks intrinsic, not ambient, dimension: Rate curves showing convergence governed by intrinsic manifold dimension versus ambient dimension for in-context regression. Understanding In-Context Learning on Structured Manifolds is the source to keep in mind here.

### [SLIDE 17] sl_16_expressivity-is-settled-learnability-is-th
**SAY:**
> Expressivity is settled; learnability is the open frontier. Expressivity is settled; learnability is the open frontier: Matrix of formal capability results versus practical learnability axes, exposing the expressivity-learnability gap. In-Context Algorithm Emulation in Fixed-Weight Transformers is the source to keep in mind here.

### [SLIDE 18] sl_17_selective-ssms-optimal-estimators-with-har
**SAY:**
> Selective SSMs: optimal estimators with hard expressivity limits. Selective SSMs: optimal estimators with hard expressivity limits: Map of selective-SSM capability (optimal estimation, feature filtering) against its expressivity limits keyed to gating and precision. A Theoretical Analysis of Mamba’s Training Dynamics is the source to keep in mind here.

### [SLIDE 19] sl_18_long-context-is-an-alignment-problem-not-a
**SAY:**
> Long context is an alignment problem, not a length knob. Long context is an alignment problem, not a length knob: Pipeline linking positional geometry, critical attention scaling, and compositional path structure to usable long-context generalization. Critical attention scaling in long-context transformers is the source to keep in mind here.

### [SLIDE 20] sl_19_graph-expressivity-is-only-useful-when-top
**SAY:**
> Graph expressivity is only useful when topology matches the task. Graph expressivity is only useful when topology matches the task: Matrix of graph methods against structural assumptions they require and the failure mode when the assumption is violated. Canonical Tree Cover Neural Networks for Expressive and Invariant Graph Learning is the source to keep in mind here.

### [SLIDE 21] sl_20_geometry-and-topology-are-operational-prio
**SAY:**
> Geometry and topology are operational priors, not decoration. Geometry and topology are operational priors, not decoration: Map of geometric priors versus data-manifold match, showing where structured architectures win and where they impose brittleness. AdS-GNN is the source to keep in mind here.

### [SLIDE 22] sl_21_causal-guarantees-are-assumption-sensitive
**SAY:**
> Causal guarantees are assumption-sensitive, not capacity-limited. Causal guarantees are assumption-sensitive, not capacity-limited: Pipeline from structural causal assumptions through estimator construction to guarantee, annotated with failure conditions at each assumption. An Orthogonal Learner for Individualized Outcomes in MDPs is the source to keep in mind here.

### [SLIDE 23] sl_22_conformal-validity-is-conditional-on-excha
**SAY:**
> Conformal validity is conditional on exchangeability you must. Conformal validity is conditional on exchangeability you must: Chart of conformal variants against the assumption each requires and the deployment setting where that assumption is most fragile. Adaptive Conformal Prediction via MoE Gating Similarity is the source to keep in mind here.

### [SLIDE 24] sl_23_pdes-force-structure-physics-aware-operato
**SAY:**
> PDEs force structure: physics-aware operators replace black boxes. PDEs force structure: physics-aware operators replace black boxes: Pipeline from PDE structure priors through operator/PINN architectures into a multi-objective optimization stage stabilized by saddle-point and natural-gradient. Adaptive Mamba Neural Operators is the source to keep in mind here.

### [SLIDE 25] sl_24_overclaim-diagnostics-scale-anchoring-and
**SAY:**
> Overclaim diagnostics: scale anchoring and verifier drift. Overclaim diagnostics: scale anchoring and verifier drift: Matrix contrasting claimed foundation-model gains against simple baselines and verifier-driven trajectories, exposing where headline numbers do not reflect mech. Breaking Scale Anchoring is the source to keep in mind here.

### [SLIDE 26] sl_25_mechanism-aware-evaluation-is-the-next-fro
**SAY:**
> Mechanism-aware evaluation is the next frontier. Mechanism-aware evaluation is the next frontier: Map placing methods on axes of aggregate-score gain versus mechanism fidelity, with the target region being high mechanism fidelity verified by physics and opti. Adaptive Mamba Neural Operators is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
