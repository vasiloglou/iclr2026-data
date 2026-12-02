# Theory, optimization, scaling, and structured learning
Status: deep-narrative-v1

## Executive Summary

The dominant story across this topic is not that scaling has stopped working, nor that theory has suddenly produced a universal replacement for empirical scaling. The stronger thesis is that scaling is becoming conditional. The source pack repeatedly points to a field moving from generic “make it bigger” heuristics toward structure-aware accounts in which optimizer dynamics, data quality, architecture, sequence geometry, graph topology, causal assumptions, physical priors, and evaluation protocols determine when scale pays off. This is the connective tissue across clipped-SGD theory, edge-of-stability dynamics, Transformer and SSM expressivity, MoE and data-curation scaling, graph and causal learning, PDE/symmetry work, and structured offline decision-making.

What changed is the level at which theory is expected to explain practice. Optimization papers in the pack are not only proving rates for idealized first-order methods; they are trying to model the regimes practitioners actually face: heavy-tailed stochastic gradients, finite-moment noise, adaptive steps, high-dimensional limits, asynchronous heterogeneity, weak convexity, and edge-of-stability oscillations. The Sci4DL talk “Gradient Descent at the Edge of Stability” by Jeremy Kohn is emblematic: the relevant object is not merely asymptotic convergence but finite-time training dynamics shaped by sharpness, Hessian eigenstructure, oscillation, and self-regulation.

The scaling evidence similarly becomes more granular. The reconciliation notes work on multilingual transfer scaling, MoE sparsity, data repetition, data curation, learning-rate schedules, long-context geometry, and scientific-domain scaling. The implication is that “scaling law” is no longer a single pretraining-loss curve; it is a family of conditional empirical and theoretical models whose variables include data composition, repetition, architecture, sparse routing, context length, post-training, and verifier behavior. The right high-level message is therefore: scale remains useful, but it is increasingly mediated by mechanisms.

Structured learning supplies the strongest stress test for that thesis. Graphs, causal models, PDEs, symmetry, conformal prediction under corruptible labels, dataset distillation, offline RL with sparse reward, pairwise preference models, and model editing all appear as settings where abstract capacity is insufficient. Guarantees depend on assumptions: exchangeability, finite moments, identifiability, topology, boundary conditions, privileged information, reward sparsity, or distributional overlap. That makes this topic unusually broad, but also unusually coherent: the field is converging on the idea that structure is not an optional inductive bias; it is the object that determines whether optimization and scaling generalize.

The practical consequence is that evaluation must become mechanism-aware. Aggregate benchmark wins are no longer enough when the same source pack warns about context parroting, synthetic-data collapse, verifier bias, softmax overconfidence, causal-transfer failure, conformal-assumption violations, and expressivity/learnability gaps. The next frontier is not simply better rates or larger runs, but diagnostics that can tell whether a model learned the intended mechanism, exploited a benchmark shortcut, or merely rode a favorable scaling regime.

## Key Findings

- **The central synthesis is conditional, structure-aware scaling.** The topic reconciliation states that scale remains useful, but its payoff is mediated by optimizer dynamics, data quality, architecture, topology, causal assumptions, physical priors, precision, and evaluation regime. This is supported by the full-read topic evidence for 3,522 assigned transcript windows and paper abstracts, with research id `iclr2026-live-production:08_theory_optimization_structure:d082d866412b`.

- **Optimization theory is increasingly aligned with realistic training pathologies.** `Clipped Gradient Methods for Nonsmooth Convex Optimization under Heavy-Tailed Noise: A Refined Analysis` (`paper_abstract:2dbLeXDe39`) and `High-Probability Bounds for the Last Iterate of Clipped SGD` (`paper_abstract:4sGEvpwyxN`) address heavy-tailed or finite-moment stochastic settings rather than clean sub-Gaussian assumptions.

- **High-dimensional and adaptive optimizer dynamics are first-class theoretical objects.** `High-dimensional limit theorems for SGD: Momentum and Adaptive Step-sizes` (`paper_abstract:5OJLOwwXV4`) develops scaling-limit analysis for SGD with momentum and adaptive step sizes, while `A Physics-Inspired Optimizer: Velocity Regularized Adam` (`paper_abstract:6BhduwrCp3`) introduces VRAdam with convergence bounds and a stabilizing motivation.

- **Edge-of-stability is supported as a training-dynamics mechanism, not a universal recipe.** Sci4DL workshop talk `talk_002`, Jeremy Kohn, `Gradient Descent at the Edge of Stability`, transcript units `speech_transcript:206b004d229c4d496856e918:segment:00004`–`00007`, describes sharpness/top Hessian eigenvalue, oscillations along the top eigenvector, and threshold behavior. Deep-dive reconciliation warns that these diagnostics remain optimizer-specific and not universally prescriptive.

- **Classical optimization is being reworked with adaptive and geometric structure.** `Newton Method Revisited: Global Convergence Rates up to O(1/k^3) for Stepsize Schedules and Linesearch Procedures` (`paper_abstract:0eM74HjPQA`) analyzes global rates for Newton-type methods; transcript `speech_transcript:0d37ad3ed5502c14bcd8119c:segment:00000` presents a branched Frank-Wolfe algorithm with adaptive step sizes and weakly convex convergence guarantees; `speech_transcript:0df2c74b624f6f7f3fee53af:segment:00000` analyzes alternating gradient descent-ascent in bilinear games via performance estimation programming.

- **Transformer theory is maturing into capability-plus-limits analysis.** `Transformers as Measure-Theoretic Associative Memory: A Statistical Perspective and Minimax Optimality` (`paper_abstract:2JilrTRyhh`) frames Transformers as associative memory with minimax optimality and convergence rates. `Minimax Rates for Learning Pairwise Interactions in Attention-Style Models` (`paper_abstract:7Gfheg6seM`) gives minimax rates independent of embedding dimension and token count. In contrast, `The Expressive Limits of Diagonal SSMs for State-Tracking` (`paper_abstract:5bg5Ru5OML`) identifies limits of diagonal SSMs and a gap between expressivity and empirical learnability.

- **Long-context generalization is treated as an architecture/training alignment problem.** Reconciliation evidence links long-context behavior to positional geometry, RoPE frequency bands, sparse attention, recurrence/state transition dynamics, and training across sequence lengths, anchored by ledger-supported ids including `paper_abstract:7SLtElfqCW`, `paper_abstract:1J63FJYJKg`, and `paper_abstract:AQo1SEElNb`.

- **Data quality, repetition, curation, and schedule are optimization variables.** The source pack identifies `Larger Datasets Can Be Repeated More` (`paper_abstract:0CXjpAxHUE`) and `Why Less is More (Sometimes): A Theory of Data Curation` (`paper_abstract:8KcjEygedc`) as anchors for the claim that dataset scale is conditional on reuse and selection, not merely raw token count.

- **Structured learning appears as a theory testbed, not a downstream application area.** Graph/topology anchors include `paper_abstract:8w8jzJXjhj`, associated with `Canonical Tree Cover Neural Networks for Expressive and Invariant Graph Learning`, `Demystifying Common Beliefs in Graph Machine Learning`, and `Minimax Sample Complexity of Graph Neural Networks`; sheaf/graph reasoning anchors include `paper_abstract:DgkWFPZMPp`, `paper_abstract:Dt4XAIKYbf`, `paper_abstract:FmxRzlu0rT`, and `paper_abstract:IAZXEX1dVV`.

- **Causal and off-policy learning guarantees are assumption-sensitive.** Ledger-supported causal/off-policy anchors include `paper_abstract:80vdaC5DsD`, `paper_abstract:0Xi3WDwd5w`, `paper_abstract:5fN48w1lhy`, and `paper_abstract:7nTKiJLkWS`, associated with causal discovery, individualized outcomes in MDPs, debiased front-door learners, and off-policy learning under unobserved confounding.

- **AI-for-science is one of the clearest demonstrations of structure-aware scaling.** AI&PDE workshop transcript `speech_transcript:13ca0428bbc881063b265c1f:segment:00149`, talk `talk_008`, Hou Jiwoo, `Discovery of Symmetry and Symmetry for Discovery in Differential Equations`, supports the role of symmetry, invariance, and equivariance in differential equations and dynamical systems. Paper anchors include `paper_abstract:3VdSuh3sie`, `paper_abstract:EQNp3sFrY3`, `paper_abstract:06I7jcrkW2`, and `paper_abstract:HDdkFjFEZd`.

- **Optimization-style formulations are spreading into dataset, memory, and decision problems.** `Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset` (`speech_transcript:9362bb887833d339ee355f9b`) frames dataset distillation as compact synthetic data that mimics full-data MSE behavior. `Knowledge Smith, a current knowledge updating in LLMs with model editing memory` (`speech_transcript:8109bcb12cba33066d8debfc`) frames editing and learning as related constrained optimization problems. `Preference-based Policy Optimization from Sparse Reward Offline Dataset` (`speech_transcript:ae983196941892fa8ff53521`) targets fixed datasets with limited reward signal.

## Detailed Analysis

### 1. From generic scaling to conditional scaling

The field-level shift is best understood as a change in explanatory variables. Earlier scaling narratives often treated model size, data size, and compute as the dominant axes. The evidence here says those variables remain important, but they are no longer enough. Scaling is being decomposed into conditional factors: multilingual transfer, MoE sparsity, data reuse, curation, learning-rate schedule, post-training, long-context geometry, diffusion/scientific-domain settings, and evaluation protocols.

The source pack’s strongest scaling anchors include `ATLAS: Adaptive Transfer Scaling Laws for Multilingual Pretraining, Finetuning, and Decoding the Curse of Multilinguality` (`paper_abstract:0BkvUY61MX`), MoE/sparsity ids `paper_abstract:0TmVqOpBbK` and `paper_abstract:7r2lkhDGUj`, and data-quality ids `paper_abstract:0CXjpAxHUE` and `paper_abstract:8KcjEygedc`. These are not interchangeable claims. Multilingual transfer scaling asks how capacity and data allocation behave across languages; MoE scaling asks how sparse routing changes parameter/compute tradeoffs; data repetition and curation ask whether the marginal utility of more examples depends on dataset quality and reuse. The reconciliation explicitly warns that these should not be collapsed into one universal exponent framework.

The field-level interpretation is that “scaling law” is becoming plural. Rather than asking whether a single law predicts loss, the better question is which regime a system occupies. Data-curation theory changes the data axis; MoE changes the active-parameter axis; long-context work changes the sequence-length axis; post-training and verifier pipelines change the evaluation axis. This matters because product and research decisions based on one scalar “scale” can misallocate effort: a model might benefit more from improved curation, sparse architecture, schedule tuning, or domain structure than from raw parameter increase.

The limitation is that the source pack does not provide a unified empirical comparison of all these scaling variables. Deep dive `dd01` explicitly says there is no unified empirical exponent framework across the local evidence. That is a useful negative result: the right conference narrative is not “we now know the scaling law,” but “the field is identifying the conditional variables that any credible scaling law must include.”

### 2. Optimization theory is becoming finite-time and noise-aware

The optimization cluster is unusually coherent. `Clipped Gradient Methods for Nonsmooth Convex Optimization under Heavy-Tailed Noise: A Refined Analysis` (`paper_abstract:2dbLeXDe39`) and `High-Probability Bounds for the Last Iterate of Clipped SGD` (`paper_abstract:4sGEvpwyxN`) focus on clipped SGD under heavy-tailed or finite-moment settings. This matters because deep learning gradients are often noisy, heterogeneous, and poorly captured by idealized sub-Gaussian assumptions. Clipping is not merely a practical hack here; it becomes a theoretically analyzable robustness mechanism.

`High-dimensional limit theorems for SGD: Momentum and Adaptive Step-sizes` (`paper_abstract:5OJLOwwXV4`) pushes in another direction: rather than treating dimension as a nuisance, it studies the high-dimensional regime directly. `On the Convergence Direction of Gradient Descent` (`paper_abstract:3U6wH7uAPZ`) links asymptotic direction and oscillatory behavior to edge-of-stability-style dynamics. `A Physics-Inspired Optimizer: Velocity Regularized Adam` (`paper_abstract:6BhduwrCp3`) adds a stabilizing optimizer design, while `Ringleader ASGD: The First Asynchronous SGD with Optimal Time Complexity under Data Heterogeneity` (`paper_abstract:5wqTal0EuC`) addresses distributed heterogeneity and asynchronous computation.

The classical side is not absent. `Newton Method Revisited: Global Convergence Rates up to O(1/k^3) for Stepsize Schedules and Linesearch Procedures` (`paper_abstract:0eM74HjPQA`) revisits Newton-type methods with global convergence-rate analysis. A transcript-selected poster, `speech_transcript:0d37ad3ed5502c14bcd8119c:segment:00000`, presents a branched Frank-Wolfe algorithm with adaptive step sizes and weakly convex convergence guarantees. Another transcript, `speech_transcript:0df2c74b624f6f7f3fee53af:segment:00000`, analyzes alternating gradient descent-ascent in bilinear games via performance estimation programming.

The benchmark/evaluation challenge for this cluster is that “efficiency” is heterogeneous. The source pack notes distinct axes: iterations, wall-clock time, FLOPs, memory, communication, sample complexity, query complexity, and inference throughput. An optimizer can improve one axis while worsening another. The right interpretation is therefore not “optimizer X is better,” but “optimizer theory is becoming more explicit about the operational regime: heavy-tailed noise, finite moments, high dimension, weak convexity, asynchrony, or game dynamics.”

### 3. Edge-of-stability as mechanism, not magic prescription

The Sci4DL workshop evidence gives the optimization story its most vivid mechanism. In `Gradient Descent at the Edge of Stability`, Jeremy Kohn’s talk (`talk_002`, `speech_transcript:206b004d229c4d496856e918:segment:00004`–`00007`) is summarized as analyzing how sharpness, especially the top Hessian eigenvalue, determines whether gradient descent oscillates or diverges near the edge of stability. The dynamics include oscillations along the top eigenvector, exponential growth of oscillations until sharpness falls below a critical threshold, and a subsequent contractive regime where loss decreases.

This is important because it reframes optimization from monotone descent to controlled instability. In many deep networks, training can operate near a boundary where classical smoothness-based step-size assumptions would predict trouble. The source evidence supports a view in which oscillation and sharpness self-regulation are not merely failures; they may be part of the training dynamics. That links directly to `On the Convergence Direction of Gradient Descent` (`paper_abstract:3U6wH7uAPZ`) and to the broader finite-time diagnostics discussion in deep dive `dd02`.

But the source pack is careful not to overstate this. The reconciliation notes that edge-of-stability is descriptive but not universally prescriptive. Curvature diagnostics can be costly, optimizer-specific, and vulnerable to non-quadratic failure modes. Adam, VRAdam, first-order methods, zero-order methods, and distributed optimizers may require different diagnostic signals. The local evidence supports proxies such as robustness, optimal stopping, one-epoch overfitting, and structural sparsity, but does not support a universal finite-time predictor.

The field-level interpretation is that edge-of-stability is becoming a mechanistic language for training, not a one-line recipe. It is useful because it connects empirical observations—sharpness growth, oscillations, loss decrease—to analyzable local geometry. Its limit is that deep learning objectives are not globally quadratic, and the relevant Hessian structure may be expensive or unstable to estimate at scale.

### 4. Sequence-model theory: associative memory, pairwise rates, and state-tracking limits

The Transformer/sequence cluster combines strong positive capability results with explicit limitations. `Transformers as Measure-Theoretic Associative Memory: A Statistical Perspective and Minimax Optimality` (`paper_abstract:2JilrTRyhh`) frames Transformers as associative memory and establishes minimax optimality and convergence rates for learned attention mechanisms. `Minimax Rates for Learning Pairwise Interactions in Attention-Style Models` (`paper_abstract:7Gfheg6seM`) analyzes pairwise interactions in attention-style models, with rates described as independent of embedding dimension and token count.

Those results sit beside formal capability labels in the reconciliation: `In-Context Algorithm Emulation in Fixed-Weight Transformers` (`paper_abstract:BC7YLA0zJ0`), `Softmax Transformers are Turing-Complete` (`paper_abstract:FdkPOHlChS`), and `The Counting Power of Transformers` (`paper_abstract:IAFwK6NyrP`). The point is not just that Transformers are expressive; it is that their computational and statistical roles are being decomposed into memory, pairwise interaction, algorithm emulation, counting, and formal computation.

The limiting evidence is just as important. `The Expressive Limits of Diagonal SSMs for State-Tracking` (`paper_abstract:5bg5Ru5OML`) establishes limits on diagonal SSMs for tracking non-Abelian groups and identifies a gap between theoretical expressivity and empirical learnability. Long-context work, anchored by `paper_abstract:7SLtElfqCW` and positional/context-extension ids such as `paper_abstract:1J63FJYJKg`, `paper_abstract:1JZuEDq62N`, `paper_abstract:AQo1SEElNb`, and `paper_abstract:D5PJX02Jki`, is reconciled as requiring alignment among positional geometry, recurrence/state dynamics, sparsity, and training-length distribution.

The field-level interpretation is that sequence-model theory is exiting the era of pure expressivity headlines. Turing-completeness, counting ability, and minimax rates are meaningful, but they do not imply trainability, precision robustness, length extrapolation, or hardware efficiency. The key distinction is capability versus usable capability. For long context especially, simply increasing context length is not enough; positional encodings, sparse attention patterns, recurrence, gating/convolution, and training distribution all determine whether the model actually extrapolates.

### 5. Structured learning: graphs, causality, conformal prediction, and preference models

Structured learning appears across several modalities, but the shared theme is assumption-sensitive generalization. In graph learning, the reconciliation anchors `paper_abstract:8w8jzJXjhj` to titles including `Canonical Tree Cover Neural Networks for Expressive and Invariant Graph Learning`, `Demystifying Common Beliefs in Graph Machine Learning`, and `Minimax Sample Complexity of Graph Neural Networks`. Additional graph/sheaf/reasoning ids include `paper_abstract:DgkWFPZMPp`, `paper_abstract:Dt4XAIKYbf`, `paper_abstract:FmxRzlu0rT`, `paper_abstract:G3uNHQpP7J`, `paper_abstract:IAZXEX1dVV`, and `paper_abstract:AHpexliCTM`, associated with graph foundation, sheaf neural network, ECHO, LRIM, and G-reasoner labels.

The causal cluster makes the assumption sensitivity explicit. Anchors include `paper_abstract:4bnCXOtHTm`, `paper_abstract:80vdaC5DsD`, `paper_abstract:I43IOiimO6`, and `paper_abstract:MGMG7yQ18v`, associated with CARL, causal discovery via quantile partial effect, and CausalPitfalls. Off-policy and individualized-outcome anchors include `paper_abstract:0Xi3WDwd5w`, `paper_abstract:5fN48w1lhy`, `paper_abstract:7nTKiJLkWS`, and `paper_abstract:HMMSnGgYOy`, associated with orthogonal learners in MDPs, debiased front-door learners, and off-policy learning under unobserved confounding.

The source-pack transcript chunks add concrete structured-learning problems outside graph and causal theory. `speech_transcript:70a1eb5d7cb86dd8771e783d` studies reliable prediction under corruptible labels using privileged training-only information, with an assumption that privileged information explains corruption occurrences. `speech_transcript:8bd533e447ca5d8b36d57128` motivates axiomatic and interpretable pairwise decision modeling, asking why simple pairwise models such as Bradley-Terry work. `speech_transcript:ae983196941892fa8ff53521` presents `Preference-based Policy Optimization from Sparse Reward Offline Dataset`, targeting fixed offline trajectories where reward signals are sparse or incomplete.

The interpretation is that structure helps only when the structure is aligned with the data-generating process. Graph topology can improve invariance or sample complexity, but wrong topology can encode brittleness. Causal methods can improve transfer, but hidden confounding, low overlap, or violated identifiability assumptions can invalidate guarantees. Conformal-style prediction can be reliable under the right exchangeability/corruption assumptions, but those assumptions are themselves deployment risks. Preference models can be interpretable and sample-efficient, but their pairwise structure is a modeling choice that needs axiomatic and empirical justification.

### 6. AI-for-science and PDEs as hard tests of structure-aware learning

AI-for-science is not peripheral in this topic; it is the clearest place where structure-aware scaling becomes unavoidable. The AI&PDE workshop segment `speech_transcript:13ca0428bbc881063b265c1f:segment:00149`, talk `Discovery of Symmetry and Symmetry for Discovery in Differential Equations` by Hou Jiwoo, describes mathematical definitions and applications of symmetry, invariance, and equivariance in differential equations and dynamical systems. This makes symmetry a method for discovery and generalization, not just a decorative inductive bias.

Paper anchors include `paper_abstract:3VdSuh3sie`, `paper_abstract:EJ8HnNTEAv`, and `paper_abstract:IQhaeSzyup`, associated with `Adaptive Mamba Neural Operators`, `CFO`, and `DGNet`; `paper_abstract:EQNp3sFrY3`, `paper_abstract:IvLVPbeoRx`, and `paper_abstract:KWWfLgkySm`, associated with PINN stability, natural-gradient, and harmonized-cone labels; and scientific-architecture ids `paper_abstract:06I7jcrkW2`, `paper_abstract:3WVihbSW0i`, `paper_abstract:HDdkFjFEZd`, and `paper_abstract:JNuk3yGDKE`, associated with basis-overlap architecture, orbital Transformers for TDDFT, and PRDNet. The reconciliation also notes Lorentz/hyperbolic graph geometry anchors such as `paper_abstract:4zRRnDscqn`, `paper_abstract:B02EqvyiF3`, `paper_abstract:E7D6uybODJ`, `paper_abstract:EIyvsL5Cue`, and `paper_abstract:NNnkLi1ALt`.

The reason AI-for-science matters for this topic is that it exposes benchmark shortcuts. PDE and physical systems force models to respect boundary conditions, conservation laws, symmetries, mesh/geometry variation, uncertainty, and classical solver baselines. A model that scales on generic prediction loss may fail under boundary-condition shift or physical conservation checks. Conversely, a smaller structured model may outperform a larger generic model if the structure matches the governing equations.

The limitation is that the source pack warns about uneven local evidence. One deep dive reports limited direct PDE/neural-operator benchmark evidence, while another provides richer workshop evidence on boundary-indexed operator families, domain decomposition, hard boundary constraints, multiscale features, conservation, compositional neural operators, and PI-ShearletNO. The responsible conclusion is that AI-for-science is a major structure-aware testbed, but claims should be evaluated against strong numerical baselines under matched accuracy, geometry, conservation, and uncertainty requirements.

### 7. Dataset, memory, and model-editing problems as constrained optimization

Several transcript chunks show optimization expanding into problems that might otherwise be described as data management or model maintenance. `Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset` (`speech_transcript:9362bb887833d339ee355f9b`) formulates dataset distillation as finding compact synthetic data such that a model trained on the synthetic set has similar MSE behavior to one trained on the original training set. The benchmark language in the quoted chunk is supervised regression in real-valued space, with MSE as the stated loss.

`Knowledge Smith, a current knowledge updating in LLMs with model editing memory` (`speech_transcript:8109bcb12cba33066d8debfc`) asks whether model editing and memory are fundamentally different or similar, and frames editing and learning as not separate problems but as constrained optimization. This is important because LLM maintenance increasingly involves localized fact updates, memory injection, retrieval, and edits, yet the theoretical vocabulary is converging toward constrained optimization over model behavior.

`Preference-based Policy Optimization from Sparse Reward Offline Dataset` (`speech_transcript:ae983196941892fa8ff53521`) targets fixed offline datasets where explicit reward signals are very limited. The method-level framing is preference-based policy optimization under sparse or weak reward supervision. This aligns with broader offline RL and causal/off-policy evidence: learning from fixed trajectories is not just supervised prediction; it requires assumptions about behavior policy, reward sparsity, preference information, and distributional support.

Together these examples show that optimization is becoming the language of compression, updating, and weak supervision. The limit is that the transcript chunks are short and do not provide full benchmark tables or theorem assumptions. They are best used as evidence of breadth and formulation, not as standalone proof of performance.

## Slide Brief

- **Slide seed 1 — “Scale is conditional, not obsolete.”**
Use ATLAS multilingual scaling (`paper_abstract:0BkvUY61MX`), MoE sparsity (`paper_abstract:0TmVqOpBbK`, `paper_abstract:7r2lkhDGUj`), and data curation/repetition (`paper_abstract:0CXjpAxHUE`, `paper_abstract:8KcjEygedc`) to argue that architecture, data quality, and schedule now mediate scaling payoff.

- **Slide seed 2 — “Optimization theory is now about real training regimes.”**
Anchor with clipped SGD under heavy-tailed noise (`paper_abstract:2dbLeXDe39`, `paper_abstract:4sGEvpwyxN`), high-dimensional SGD (`paper_abstract:5OJLOwwXV4`), VRAdam (`paper_abstract:6BhduwrCp3`), asynchronous SGD (`paper_abstract:5wqTal0EuC`), and Sci4DL edge-of-stability transcript evidence.

- **Slide seed 3 — “Sequence models: capability plus limits.”**
Pair Transformer associative-memory/minimax results (`paper_abstract:2JilrTRyhh`, `paper_abstract:7Gfheg6seM`) with diagonal SSM state-tracking limits (`paper_abstract:5bg5Ru5OML`) and long-context positional/sparsity evidence (`paper_abstract:7SLtElfqCW`).

- **Slide seed 4 — “Structure helps under assumptions.”**
Graph/topology, causal/off-policy, conformal corruptible-label prediction, and preference-based offline RL all show the same pattern: guarantees depend on topology, identifiability, exchangeability, reward support, or privileged information.

- **Slide seed 5 — “AI-for-science is the stress test.”**
Use AI&PDE symmetry talk (`speech_transcript:13ca0428bbc881063b265c1f:segment:00149`) plus neural-operator/PINN/scientific-architecture anchors to emphasize boundary conditions, conservation, symmetry, and numerical baselines.

## References And Sources

- Research id: `iclr2026-live-production:08_theory_optimization_structure:d082d866412b`
- Topic id: `08_theory_optimization_structure`
- Research path: `analysis/provenance/query_plans/08_theory_optimization_structure.json`
- Topic reconciliation markdown: `analysis/topic_reconciliations/08_theory_optimization_structure.md`
- Topic reconciliation JSON: `analysis/topic_reconciliations/08_theory_optimization_structure.json`
- Paper summary path: `analysis/exhaustive_summaries/08_theory_optimization_structure__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/08_theory_optimization_structure__transcripts.md`
- Full-read topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/08_theory_optimization_structure.json`
- Full-read receipt path: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`
- Reference ledger path: `analysis/topic_reference_ledgers/08_theory_optimization_structure.json`
- Reference validation path: `analysis/topic_reference_validation/08_theory_optimization_structure.md`

Main paper and abstract anchors:

- `Newton Method Revisited: Global Convergence Rates up to O(1/k^3) for Stepsize Schedules and Linesearch Procedures` — `paper_abstract:0eM74HjPQA`; OpenReview resource: `https://openreview.net/forum?id=0eM74HjPQA`
- `Transformers as Measure-Theoretic Associative Memory: A Statistical Perspective and Minimax Optimality` — `paper_abstract:2JilrTRyhh`; OpenReview resource: `https://openreview.net/forum?id=2JilrTRyhh`
- `Clipped Gradient Methods for Nonsmooth Convex Optimization under Heavy-Tailed Noise: A Refined Analysis` — `paper_abstract:2dbLeXDe39`; OpenReview resource: `https://openreview.net/forum?id=2dbLeXDe39`
- `On the Convergence Direction of Gradient Descent` — `paper_abstract:3U6wH7uAPZ`; OpenReview resource: `https://openreview.net/forum?id=3U6wH7uAPZ`
- `High-Probability Bounds for the Last Iterate of Clipped SGD` — `paper_abstract:4sGEvpwyxN`; OpenReview resource: `https://openreview.net/forum?id=4sGEvpwyxN`
- `High-dimensional limit theorems for SGD: Momentum and Adaptive Step-sizes` — `paper_abstract:5OJLOwwXV4`; OpenReview resource: `https://openreview.net/forum?id=5OJLOwwXV4`
- `The Expressive Limits of Diagonal SSMs for State-Tracking` — `paper_abstract:5bg5Ru5OML`; OpenReview resource: `https://openreview.net/forum?id=5bg5Ru5OML`
- `Ringleader ASGD: The First Asynchronous SGD with Optimal Time Complexity under Data Heterogeneity` — `paper_abstract:5wqTal0EuC`; OpenReview resource: `https://openreview.net/forum?id=5wqTal0EuC`
- `A Physics-Inspired Optimizer: Velocity Regularized Adam` — `paper_abstract:6BhduwrCp3`; OpenReview resource: `https://openreview.net/forum?id=6BhduwrCp3`
- `Minimax Rates for Learning Pairwise Interactions in Attention-Style Models` — `paper_abstract:7Gfheg6seM`; OpenReview resource: `https://openreview.net/forum?id=7Gfheg6seM`

Main transcript and artifact anchors:

- `Gradient Descent at the Edge of Stability` — Sci4DL workshop, `talk_002`, speaker Jeremy Kohn; transcript units `speech_transcript:206b004d229c4d496856e918:segment:00004`–`00007`; source artifact path `storage/workshops/talk-media/Sci4DL/embedded-audio/talk_media_001_213990ca7e-raw.mp3`
- `Discovery of Symmetry and Symmetry for Discovery in Differential Equations` — AI&PDE workshop, `talk_008`, speaker Hou Jiwoo; transcript unit `speech_transcript:13ca0428bbc881063b265c1f:segment:00149`; source artifact path `storage/workshops/talk-media/AI_and_PDE/embedded-audio/talk_media_001_42521bf919-raw.mp3`
- Branched Frank-Wolfe adaptive step-size poster transcript — `speech_transcript:0d37ad3ed5502c14bcd8119c:segment:00000`; source artifact path `cache/acquisition-downloads/media_asset/poster-10011099/slideslive_audio/raw.mp3`
- Alternating gradient descent-ascent in bilinear games poster transcript — `speech_transcript:0df2c74b624f6f7f3fee53af:segment:00000`; source artifact path `cache/acquisition-downloads/media_asset/poster-10007990/slideslive_audio/raw.mp3`
- `Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset` — `speech_transcript:9362bb887833d339ee355f9b`; source artifact path `cache/acquisition-downloads/media_asset/poster-10006407/slideslive_audio/raw.mp3`
- Reliable prediction under corruptible labels with privileged information — `speech_transcript:70a1eb5d7cb86dd8771e783d`; source artifact path `cache/acquisition-downloads/media_asset/poster-10006410/slideslive_audio/raw.mp3`
- `Knowledge Smith, a current knowledge updating in LLMs with model editing memory` — `speech_transcript:8109bcb12cba33066d8debfc`; source artifact path `cache/acquisition-downloads/media_asset/poster-10006424/slideslive_audio/raw.mp3`
- Axiomatic / interpretable pairwise decision modeling — `speech_transcript:8bd533e447ca5d8b36d57128`; source artifact path `cache/acquisition-downloads/media_asset/poster-10006431/slideslive_audio/raw.mp3`
- `Preference-based Policy Optimization from Sparse Reward Offline Dataset` — `speech_transcript:ae983196941892fa8ff53521`; source artifact path `cache/acquisition-downloads/media_asset/poster-10006399/slideslive_audio/raw.mp3`

Deep-dive paths visible in the source pack:

- `analysis/deep_dive_topics/08_theory_optimization_structure__dd01_which_variables_actuall__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd01_which_variables_actuall__heuristic.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd02_can_finite_time_optimiz__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd02_can_finite_time_optimiz__heuristic.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd03_what_architecture_choic__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd03_what_architecture_choic__heuristic.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd04_when_do_graph_topology__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd04_when_do_graph_topology__heuristic.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd05_for_ai_for_science_and__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd05_for_ai_for_science_and__heuristic.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd06_how_should_evaluations__global.md`
- `analysis/deep_dive_topics/08_theory_optimization_structure__dd06_how_should_evaluations__heuristic.md`

## Cross-References

Related visible topics and analysis threads in the source pack include:

- **Scientific Methods for Understanding Deep Learning (Sci4DL)** — especially edge-of-stability, gradient descent dynamics, and finite-time optimization diagnostics.
- **AI&PDE: ICLR 2026 Workshop on AI and Partial Differential Equations** — especially symmetry, invariance, equivariance, neural operators, PINNs, and PDE discovery.
- **Conditional scaling variables** — deep dive `dd01`, covering data curation, sparse architectures, post-training/test-time compute, and domain structure.
- **Finite-time optimization diagnostics** — deep dive `dd02`, covering edge-of-stability, SAM-style robustness, optimal stopping, and optimizer-specific diagnostics.
- **Length generalization and state tracking** — deep dive `dd03`, covering positional geometry, recurrence, Mamba-style architectures, sparse attention, and training across sequence lengths.
- **Graph, topology, and causal structure** — deep dive `dd04`, covering topology-aware graph learning, causal alignment, identifiability, latent confounding, and neuro-symbolic verification.
- **AI-for-science and PDE structure** — deep dive `dd05`, covering boundary conditions, domain decomposition, conservation, compositional neural operators, and PDE-specific priors.
- **Evaluation and mechanism diagnosis** — deep dive `dd06`, covering causal consistency, reward-model faithfulness, context parroting, synthetic-data collapse, calibration, conformal checks, and verifier bias.

## Recommendations

- **Lead the deck with conditionality.** The strongest synthesis is that scale remains powerful but conditional. Avoid “structure beats scale” and “theory solved scaling” framings; use “structure-aware scaling” as the organizing phrase.

- **Separate efficiency axes explicitly.** When discussing optimization papers, distinguish iteration complexity, wall-clock time, communication, memory, FLOPs, sample complexity, and inference throughput. The source pack repeatedly warns that these should not be collapsed.

- **Use edge-of-stability as a mechanism slide, not a prescription slide.** The Sci4DL evidence is strong and intuitive, but the deck should include the caveat that Hessian/sharpness diagnostics are optimizer-specific, costly, and not universally predictive.

- **Pair every expressivity claim with a learnability caveat.** Transformer Turing-completeness, counting, associative-memory views, and minimax rates should be presented alongside SSM/state-tracking limits, long-context alignment requirements, and precision/trainability concerns.

- **Make data quality part of the optimization story.** Treat data curation, repetition, and learning-rate schedules as controllable optimization variables, not preprocessing footnotes.

- **Use AI-for-science as the concrete stress test.** PDEs and physical systems make the abstract thesis tangible because they force boundary conditions, conservation, symmetry, geometry, uncertainty, and classical baseline comparisons.

- **For product/research implications, prioritize diagnostics.** The most actionable implication is to invest in mechanism-aware evaluation: calibration, OOD checks, causal consistency, verifier faithfulness, collapse monitoring, and shortcut detection.

- **For follow-up reading, start with the anchors.** Read the optimizer cluster (`2dbLeXDe39`, `4sGEvpwyxN`, `5OJLOwwXV4`, `3U6wH7uAPZ`, `6BhduwrCp3`), sequence-theory cluster (`2JilrTRyhh`, `7Gfheg6seM`, `5bg5Ru5OML`), and the Sci4DL/AI&PDE transcripts before going into the broader graph/causal/PDE ledgers.

## Questions For Further Investigation

- What unified experimental protocol could compare conditional scaling variables—data curation, MoE sparsity, context length, optimizer schedule, and post-training—without collapsing them into incompatible metrics?

- Which finite-time optimizer diagnostics are robust across SGD, Adam-style methods, VRAdam, zero-order methods, distributed asynchronous methods, and game dynamics?

- How often do edge-of-stability sharpness/oscillation mechanisms predict downstream generalization rather than merely training-loss behavior?

- For long-context models, which failures are due to positional geometry, which are due to insufficient training-length diversity, and which are due to architectural state-tracking limits?

- How should papers report efficiency so that iteration, wall-clock, communication, memory, FLOPs, and sample complexity are not conflated?

- In graph and causal learning, which assumptions are verifiable in deployment, and which merely shift brittleness from the model to the structure prior?

- For conformal or reliable prediction under corruptible labels, how can exchangeability and corruption assumptions be stress-tested when privileged information is training-only?

- For AI-for-science, what are the matched classical numerical baselines, boundary-condition shifts, conservation checks, and uncertainty metrics needed to validate neural-operator or PINN claims?

- How can verifier-based and synthetic-data pipelines be audited for collapse, context parroting, overconfidence, and hidden benchmark leakage?

- Which source-pack paper ids have full theorem assumptions and benchmark details that should be reviewed before final public claims are made?
