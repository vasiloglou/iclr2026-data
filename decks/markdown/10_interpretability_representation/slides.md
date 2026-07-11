# Interpretability after probes

<!--
GENERATED: 2026-06-17T19:27:12.969477
PRESENTATION_ID: 10_interpretability_representation
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 10_interpretability_representation
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Interpretability after probes

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003, SRC-007, SRC-008, SRC-009, SRC-010
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_interpretability-after-probes
BLUEPRINT_CLUSTER_ID: probes-to-interventions
SOURCE_REFS: SRC-001, SRC-002, SRC-003, SRC-007, SRC-008, SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003, SRC-007, SRC-008, SRC-009, SRC-010
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 interpretability evidence shows a field raising its standard from decodability, saliency, and similarity toward causal mechanism claims: candidate features, heads, subspaces, circuits, and prototypes must predict behavior under intervention.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 interpretability evidence shows a field raising its standard from decodability, saliency, and similarity toward causal mechanism claims: candidate features, heads, subspaces, circuits, and prototypes must predict behavior under intervention.
-->

---

## Slide 2: Interpretability after probes: from presence to causal use

- Establish the evidence hierarchy shift from decodability and similarity toward causal mechanism claims.
- Evidence: SRC-001, SRC-002
- Visual: evidence_chart: An evidence hierarchy ladder rising from decodability/similarity through localization to causal use, steerability, robustness, and formal guarantee. | components: Decodability (probes); Similarity (CKA, cosine); Saliency / attention maps; Localization; Causal intervention (patching, steering); Robustness across seeds/tasks; Formal guarantee | edges: Decodability -> first-pass evidence; Causal intervention -> use evidence; Localization -> causal intervention; Causal intervention -> robustness

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_interpretability-after-probes-from-presenc
BLUEPRINT_CLUSTER_ID: probes-to-interventions
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: evidence_chart: An evidence hierarchy ladder rising from decodability/similarity through localization to causal use, steerability, robustness, and formal guarantee. | components: Decodability (probes); Similarity (CKA, cosine); Saliency / attention maps; Localization; Causal intervention (patching, steering); Robustness across seeds/tasks; Formal guarantee | edges: Decodability -> first-pass evidence; Causal intervention -> use evidence; Localization -> causal intervention; Causal intervention -> robustness
NARRATION_BEAT: David Bau's 'Representational Alignment' framing makes the thesis explicit: probes, logit-lens views, CKA, cosine similarity, feature labels, and chain-of-thought transcripts remain useful instruments, but they are increasingly treated as first-pass evidence rather than explanations. The strong pipeline is now layered—identify candidate variables, then test them with causal patching or steering, then validate robustness across seeds, tasks, and domains.
FIGURE_NEED: evidence_chart: An evidence hierarchy ladder rising from decodability/similarity through localization to causal use, steerability, robustness, and formal guarantee. | components: Decodability (probes); Similarity (CKA, cosine); Saliency / attention maps; Localization; Causal intervention (patching, steering); Robustness across seeds/tasks; Formal guarantee | edges: Decodability -> first-pass evidence; Causal intervention -> use evidence; Localization -> causal intervention; Causal intervention -> robustness
SPEAKER_NOTES: David Bau's 'Representational Alignment' framing makes the thesis explicit: probes, logit-lens views, CKA, cosine similarity, feature labels, and chain-of-thought transcripts remain useful instruments, but they are increasingly treated as first-pass evidence rather than explanations. The strong pipeline is now layered—identify candidate variables, then test them with causal patching or steering, then validate robustness across seeds, tasks, and domains.
-->

---

## Slide 3: Activation patching as brain surgery on LLM meaning

- Establish the evidence hierarchy shift from decodability and similarity toward causal mechanism claims.
- Evidence: SRC-003, SRC-004, SRC-001
- Visual: mechanism_pipeline: Pipeline from logit-lens read-out of internal concepts to activation patching and transplant, validating causal use of binding structure. | components: Hidden state activations; Logit lens read-out; Interlingua concept; Base-10 arithmetic trace; Pointer-like binding variable; Activation patching / transplant; Behavior change under intervention | edges: Logit lens read-out -> candidate internal concept; Candidate internal concept -> activation patching; Activation patching -> behavior change under intervention; Pointer-like binding variable -> contextual feature resolution

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_activation-patching-as-brain-surgery-on-ll
BLUEPRINT_CLUSTER_ID: probes-to-interventions
SOURCE_REFS: SRC-003, SRC-004, SRC-001
APPROVED_SOURCE_LABELS: SRC-003, SRC-004, SRC-001
VISUAL_ROLE: mechanism_pipeline: Pipeline from logit-lens read-out of internal concepts to activation patching and transplant, validating causal use of binding structure. | components: Hidden state activations; Logit lens read-out; Interlingua concept; Base-10 arithmetic trace; Pointer-like binding variable; Activation patching / transplant; Behavior change under intervention | edges: Logit lens read-out -> candidate internal concept; Candidate internal concept -> activation patching; Activation patching -> behavior change under intervention; Pointer-like binding variable -> contextual feature resolution
NARRATION_BEAT: In 'Traces of Meaning and Binding in LLMs', Bau shows logit lens and activation patching revealing internal meanings that differ from surface words: an English-like interlingua in translation, base-10 arithmetic traces inside date reasoning, and pointer-like binding mechanisms for contextual features. These are not visualizations—they are localized variables that the talk perturbs and transplants.
FIGURE_NEED: mechanism_pipeline: Pipeline from logit-lens read-out of internal concepts to activation patching and transplant, validating causal use of binding structure. | components: Hidden state activations; Logit lens read-out; Interlingua concept; Base-10 arithmetic trace; Pointer-like binding variable; Activation patching / transplant; Behavior change under intervention | edges: Logit lens read-out -> candidate internal concept; Candidate internal concept -> activation patching; Activation patching -> behavior change under intervention; Pointer-like binding variable -> contextual feature resolution
SPEAKER_NOTES: In 'Traces of Meaning and Binding in LLMs', Bau shows logit lens and activation patching revealing internal meanings that differ from surface words: an English-like interlingua in translation, base-10 arithmetic traces inside date reasoning, and pointer-like binding mechanisms for contextual features. These are not visualizations—they are localized variables that the talk perturbs and transplants.
-->

---

## Slide 4: High probe accuracy does not guarantee a steerable direction

- Establish the evidence hierarchy shift from decodability and similarity toward causal mechanism claims.
- Evidence: SRC-005, SRC-002
- Visual: tradeoff_map: A two-axis map separating probe decodability from steerability, with quadrants showing where high probe scores fail to yield controllable directions. | components: Faithfulness probe; Representation engineering; Steering vector; Single-layer intervention; Decodable-but-not-steerable region; Decodable-and-controllable region; Test-time monitor | edges: Faithfulness probe -> high decodability; High decodability -> not necessarily steerable; Steering vector -> behavior control; Representation engineering -> test-time monitor

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_high-probe-accuracy-does-not-guarantee-a-s
BLUEPRINT_CLUSTER_ID: probes-to-interventions
SOURCE_REFS: SRC-005, SRC-002
APPROVED_SOURCE_LABELS: SRC-005, SRC-002
VISUAL_ROLE: tradeoff_map: A two-axis map separating probe decodability from steerability, with quadrants showing where high probe scores fail to yield controllable directions. | components: Faithfulness probe; Representation engineering; Steering vector; Single-layer intervention; Decodable-but-not-steerable region; Decodable-and-controllable region; Test-time monitor | edges: Faithfulness probe -> high decodability; High decodability -> not necessarily steerable; Steering vector -> behavior control; Representation engineering -> test-time monitor
NARRATION_BEAT: Occhipinti's 'White-Box Approaches to Improve Monitorability of LLMs for Safety at Test-Time' makes the decodability-versus-control gap operational: white-box representation engineering can detect and steer faithfulness states in LLMs, but high probe performance does not guarantee controllable causal directions. The same internal information can be sufficiently decodable for probing yet not easily steerable through narrow single-layer interventions.
FIGURE_NEED: tradeoff_map: A two-axis map separating probe decodability from steerability, with quadrants showing where high probe scores fail to yield controllable directions. | components: Faithfulness probe; Representation engineering; Steering vector; Single-layer intervention; Decodable-but-not-steerable region; Decodable-and-controllable region; Test-time monitor | edges: Faithfulness probe -> high decodability; High decodability -> not necessarily steerable; Steering vector -> behavior control; Representation engineering -> test-time monitor
SPEAKER_NOTES: Occhipinti's 'White-Box Approaches to Improve Monitorability of LLMs for Safety at Test-Time' makes the decodability-versus-control gap operational: white-box representation engineering can detect and steer faithfulness states in LLMs, but high probe performance does not guarantee controllable causal directions. The same internal information can be sufficiently decodable for probing yet not easily steerable through narrow single-layer interventions.
-->

---

## Slide 5: Chain-of-thought is not the interpretability object

- Establish the evidence hierarchy shift from decodability and similarity toward causal mechanism claims.
- Evidence: SRC-006, SRC-001
- Visual: comparison_matrix: Matrix comparing long opaque traces versus short verifiable traces across faithfulness, human interpretability, and induced trust. | components: Long DeepSeek-style trace; Short verifiable trace; Post-hoc rationale; Faithfulness to computation; Human interpretability; Induced trust; Causal verification (patching/resampling) | edges: Long trace -> higher false trust; Short verifiable trace -> higher human interpretability; Post-hoc rationale -> low faithfulness; Causal verification -> grounded explanation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_chain-of-thought-is-not-the-interpretabili
BLUEPRINT_CLUSTER_ID: probes-to-interventions
SOURCE_REFS: SRC-006, SRC-001
APPROVED_SOURCE_LABELS: SRC-006, SRC-001
VISUAL_ROLE: comparison_matrix: Matrix comparing long opaque traces versus short verifiable traces across faithfulness, human interpretability, and induced trust. | components: Long DeepSeek-style trace; Short verifiable trace; Post-hoc rationale; Faithfulness to computation; Human interpretability; Induced trust; Causal verification (patching/resampling) | edges: Long trace -> higher false trust; Short verifiable trace -> higher human interpretability; Post-hoc rationale -> low faithfulness; Causal verification -> grounded explanation
NARRATION_BEAT: Kambhampati's 'Humans and LLMs: Two Great Systems Separated by a Common Language' warns that model reasoning traces and post-hoc explanations are often unfaithful, and that long DeepSeek-style traces may increase false trust despite being less interpretable to humans than short verifiable traces. A faithful-looking chain-of-thought can be incomplete or strategically shaped, so length and fluency are not evidence of mechanism.
FIGURE_NEED: comparison_matrix: Matrix comparing long opaque traces versus short verifiable traces across faithfulness, human interpretability, and induced trust. | components: Long DeepSeek-style trace; Short verifiable trace; Post-hoc rationale; Faithfulness to computation; Human interpretability; Induced trust; Causal verification (patching/resampling) | edges: Long trace -> higher false trust; Short verifiable trace -> higher human interpretability; Post-hoc rationale -> low faithfulness; Causal verification -> grounded explanation
SPEAKER_NOTES: Kambhampati's 'Humans and LLMs: Two Great Systems Separated by a Common Language' warns that model reasoning traces and post-hoc explanations are often unfaithful, and that long DeepSeek-style traces may increase false trust despite being less interpretable to humans than short verifiable traces. A faithful-looking chain-of-thought can be incomplete or strategically shaped, so length and fluency are not evidence of mechanism.
-->

---

## Slide 6: The unresolved unit-of-explanation problem

- Show the unresolved unit-of-explanation problem and how causal decomposition raises the standard.
- Evidence: SRC-007, SRC-008
- Visual: comparison_matrix: Matrix of candidate explanatory units against the evidence each can and cannot supply: decodability, localization, causal use, human readability | components: features; neurons; attention heads; circuits; motifs; subspaces; prototypes; manifolds | edges: activation-only view -> misses weight/circuit structure; correlated superposition -> constructive interference clusters; unit choice -> intervention protocol

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_the-unresolved-unit-of-explanation-problem
BLUEPRINT_CLUSTER_ID: unit-of-explanation
SOURCE_REFS: SRC-007, SRC-008
APPROVED_SOURCE_LABELS: SRC-007, SRC-008
VISUAL_ROLE: comparison_matrix: Matrix of candidate explanatory units against the evidence each can and cannot supply: decodability, localization, causal use, human readability | components: features; neurons; attention heads; circuits; motifs; subspaces; prototypes; manifolds | edges: activation-only view -> misses weight/circuit structure; correlated superposition -> constructive interference clusters; unit choice -> intervention protocol
NARRATION_BEAT: Golimblevskaia, Jain, Puri and colleagues argue in 'Circuit Insights: Towards Interpretability Beyond Activations' that activation-based feature labels are not enough, proposing WeightLens and CircuitLens to characterize features and circuits from the weights themselves rather than from activation statistics alone. The reason this matters is structural: the source pack spans neurons, attention heads, circuits, motifs, subspaces, trajectories, manifolds, and prototypes, and these are not competing names for one object but distinct abstraction levels with distinct intervention semantics.
FIGURE_NEED: comparison_matrix: Matrix of candidate explanatory units against the evidence each can and cannot supply: decodability, localization, causal use, human readability | components: features; neurons; attention heads; circuits; motifs; subspaces; prototypes; manifolds | edges: activation-only view -> misses weight/circuit structure; correlated superposition -> constructive interference clusters; unit choice -> intervention protocol
SPEAKER_NOTES: Golimblevskaia, Jain, Puri and colleagues argue in 'Circuit Insights: Towards Interpretability Beyond Activations' that activation-based feature labels are not enough, proposing WeightLens and CircuitLens to characterize features and circuits from the weights themselves rather than from activation statistics alone. The reason this matters is structural: the source pack spans neurons, attention heads, circuits, motifs, subspaces, trajectories, manifolds, and prototypes, and these are not competing names for one object but distinct abstraction levels with distinct intervention semantics.
-->

---

## Slide 7: Causal decomposition raises the explanatory standard

- Show the unresolved unit-of-explanation problem and how causal decomposition raises the standard.
- Evidence: SRC-009, SRC-007
- Visual: mechanism_pipeline: Pipeline from dense activations to sparse motifs to causal intervention to predicted behavioral change, with a rejection branch for non-causal candidates | components: dense activations; sparse motif decomposition; candidate unit; intervention; behavioral prediction; reject if no causal effect | edges: activations -> sparse motifs; motif -> intervention; intervention -> predicted behavior change; no effect -> reject as mechanism

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_causal-decomposition-raises-the-explanator
BLUEPRINT_CLUSTER_ID: unit-of-explanation
SOURCE_REFS: SRC-009, SRC-007
APPROVED_SOURCE_LABELS: SRC-009, SRC-007
VISUAL_ROLE: mechanism_pipeline: Pipeline from dense activations to sparse motifs to causal intervention to predicted behavioral change, with a rejection branch for non-causal candidates | components: dense activations; sparse motif decomposition; candidate unit; intervention; behavioral prediction; reject if no causal effect | edges: activations -> sparse motifs; motif -> intervention; intervention -> predicted behavior change; no effect -> reject as mechanism
NARRATION_BEAT: Melander, Alaoui, Liu, Ganguli and Baccus, in 'Causal Interpretation of Neural Network Computations with Contribution Decomposition', decompose a network's behavior into sparse motifs that can be causally manipulated, which is exactly the move that turns a candidate unit into a mechanism: the motif is only admitted as explanatory if intervening on it produces the predicted change in output. This reframes the unit-of-explanation problem from 'which label reads best' to 'which decomposition survives intervention'.
FIGURE_NEED: mechanism_pipeline: Pipeline from dense activations to sparse motifs to causal intervention to predicted behavioral change, with a rejection branch for non-causal candidates | components: dense activations; sparse motif decomposition; candidate unit; intervention; behavioral prediction; reject if no causal effect | edges: activations -> sparse motifs; motif -> intervention; intervention -> predicted behavior change; no effect -> reject as mechanism
SPEAKER_NOTES: Melander, Alaoui, Liu, Ganguli and Baccus, in 'Causal Interpretation of Neural Network Computations with Contribution Decomposition', decompose a network's behavior into sparse motifs that can be causally manipulated, which is exactly the move that turns a candidate unit into a mechanism: the motif is only admitted as explanatory if intervening on it produces the predicted change in output. This reframes the unit-of-explanation problem from 'which label reads best' to 'which decomposition survives intervention'.
-->

---

## Slide 8: What still resists a clean mechanism account

- Show the unresolved unit-of-explanation problem and how causal decomposition raises the standard.
- Evidence: SRC-010, SRC-008
- Visual: evidence_chart: Two models scored identical under CKA but separated by representation holonomy, with the holonomy axis tracking robustness | components: model A; model B; CKA similarity; representation holonomy; robustness axis; correlated-feature superposition geometry | edges: CKA -> models look identical; holonomy -> models separate; holonomy -> correlates with robustness; superposition geometry -> structured clusters

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_what-still-resists-a-clean-mechanism-accou
BLUEPRINT_CLUSTER_ID: unit-of-explanation
SOURCE_REFS: SRC-010, SRC-008
APPROVED_SOURCE_LABELS: SRC-010, SRC-008
VISUAL_ROLE: evidence_chart: Two models scored identical under CKA but separated by representation holonomy, with the holonomy axis tracking robustness | components: model A; model B; CKA similarity; representation holonomy; robustness axis; correlated-feature superposition geometry | edges: CKA -> models look identical; holonomy -> models separate; holonomy -> correlates with robustness; superposition geometry -> structured clusters
NARRATION_BEAT: Sevetlidis and Pavlidis introduce representation holonomy, a gauge-invariant statistic that measures path-dependent twisting in representations and separates models that are indistinguishable under CKA, with the separation correlating with robustness. This is a direct warning for the unit problem: similarity-based readings can declare two models equivalent while their internal geometry, and therefore their mechanisms, differ in ways that predict behavioral differences.
FIGURE_NEED: evidence_chart: Two models scored identical under CKA but separated by representation holonomy, with the holonomy axis tracking robustness | components: model A; model B; CKA similarity; representation holonomy; robustness axis; correlated-feature superposition geometry | edges: CKA -> models look identical; holonomy -> models separate; holonomy -> correlates with robustness; superposition geometry -> structured clusters
SPEAKER_NOTES: Sevetlidis and Pavlidis introduce representation holonomy, a gauge-invariant statistic that measures path-dependent twisting in representations and separates models that are indistinguishable under CKA, with the separation correlating with robustness. This is a direct warning for the unit problem: similarity-based readings can declare two models equivalent while their internal geometry, and therefore their mechanisms, differ in ways that predict behavioral differences.
-->

---

## Slide 9: SAEs as interpretability infrastructure: discovery before theory

- Present sparse autoencoders as central infrastructure whose causal and stability foundations are still contested.
- Evidence: SRC-011, SRC-012, SRC-013
- Visual: mechanism_pipeline: Pipeline from dense LLM activations through SAE encoding to sparse labeled features, with open-question annotations at each stage | components: Dense activations; SAE encoder; Sparse feature dictionary; Auto-labeling; Causal intervention; Identifiability?; Polysemanticity?; Concept-space navigation | edges: Dense activations -> SAE encoder; SAE encoder -> Sparse feature dictionary; Sparse feature dictionary -> Auto-labeling; Auto-labeling -> Causal intervention

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_saes-as-interpretability-infrastructure-di
BLUEPRINT_CLUSTER_ID: saes-infrastructure-unsettled
SOURCE_REFS: SRC-011, SRC-012, SRC-013
APPROVED_SOURCE_LABELS: SRC-011, SRC-012, SRC-013
VISUAL_ROLE: mechanism_pipeline: Pipeline from dense LLM activations through SAE encoding to sparse labeled features, with open-question annotations at each stage | components: Dense activations; SAE encoder; Sparse feature dictionary; Auto-labeling; Causal intervention; Identifiability?; Polysemanticity?; Concept-space navigation | edges: Dense activations -> SAE encoder; SAE encoder -> Sparse feature dictionary; Sparse feature dictionary -> Auto-labeling; Auto-labeling -> Causal intervention
NARRATION_BEAT: Locatello frames sparse autoencoders as the workhorse that gives us human-interpretable features, but his talk is explicit that the same tooling raises unresolved issues around latent recovery, identifiability, polysemanticity, and concept-space navigation. The field has built infrastructure on top of a method whose causal validity is still contested.
FIGURE_NEED: mechanism_pipeline: Pipeline from dense LLM activations through SAE encoding to sparse labeled features, with open-question annotations at each stage | components: Dense activations; SAE encoder; Sparse feature dictionary; Auto-labeling; Causal intervention; Identifiability?; Polysemanticity?; Concept-space navigation | edges: Dense activations -> SAE encoder; SAE encoder -> Sparse feature dictionary; Sparse feature dictionary -> Auto-labeling; Auto-labeling -> Causal intervention
SPEAKER_NOTES: Locatello frames sparse autoencoders as the workhorse that gives us human-interpretable features, but his talk is explicit that the same tooling raises unresolved issues around latent recovery, identifiability, polysemanticity, and concept-space navigation. The field has built infrastructure on top of a method whose causal validity is still contested.
-->

---

## Slide 10: Amortized inference and missing temporal priors distort SAE

- Present sparse autoencoders as central infrastructure whose causal and stability foundations are still contested.
- Evidence: SRC-012, SRC-014, SRC-011
- Visual: comparison_matrix: Matrix contrasting standard SAEs against amortization-aware and temporal variants across inference cost, temporal fidelity, and feature artifacts | components: Standard SAE; Amortization mitigation (Price of Amortized); Temporal SAE; Inference pathologies; Non-stationary dynamics; Context sensitivity; Feature atom splitting | edges: Standard SAE -> Inference pathologies; Amortization mitigation -> reduces pathologies; Standard SAE -> feature atom splitting under time; Temporal SAE -> recovers temporal structure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_amortized-inference-and-missing-temporal-p
BLUEPRINT_CLUSTER_ID: saes-infrastructure-unsettled
SOURCE_REFS: SRC-012, SRC-014, SRC-011
APPROVED_SOURCE_LABELS: SRC-012, SRC-014, SRC-011
VISUAL_ROLE: comparison_matrix: Matrix contrasting standard SAEs against amortization-aware and temporal variants across inference cost, temporal fidelity, and feature artifacts | components: Standard SAE; Amortization mitigation (Price of Amortized); Temporal SAE; Inference pathologies; Non-stationary dynamics; Context sensitivity; Feature atom splitting | edges: Standard SAE -> Inference pathologies; Amortization mitigation -> reduces pathologies; Standard SAE -> feature atom splitting under time; Temporal SAE -> recovers temporal structure
NARRATION_BEAT: Sun, Wang and Hu, in The Price of Amortized Inference in Sparse Autoencoders, show that the amortized encoder shared across all inputs induces pathological phenomena, and they propose mitigations rather than treating SAE outputs as ground truth. This is a structural critique: the cost is in the architecture, not just the data.
FIGURE_NEED: comparison_matrix: Matrix contrasting standard SAEs against amortization-aware and temporal variants across inference cost, temporal fidelity, and feature artifacts | components: Standard SAE; Amortization mitigation (Price of Amortized); Temporal SAE; Inference pathologies; Non-stationary dynamics; Context sensitivity; Feature atom splitting | edges: Standard SAE -> Inference pathologies; Amortization mitigation -> reduces pathologies; Standard SAE -> feature atom splitting under time; Temporal SAE -> recovers temporal structure
SPEAKER_NOTES: Sun, Wang and Hu, in The Price of Amortized Inference in Sparse Autoencoders, show that the amortized encoder shared across all inputs induces pathological phenomena, and they propose mitigations rather than treating SAE outputs as ground truth. This is a structural critique: the cost is in the architecture, not just the data.
-->

---

## Slide 11: High interpretability scores do not certify recovered computation

- Present sparse autoencoders as central infrastructure whose causal and stability foundations are still contested.
- Evidence: SRC-015, SRC-013, SRC-011
- Visual: evidence_chart: Chart showing auto-interp/reconstruction scores for trained vs random transformers overlapping, with a separate axis for causal validation | components: Trained transformer; Random transformer; Auto-interp score; Reconstruction score; Semantic Regex labels; Causal patching gate; Behavioral prediction | edges: Trained transformer -> overlapping scores; Random transformer -> overlapping scores; Semantic Regex labels -> require causal gate; Causal patching gate -> Behavioral prediction

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_high-interpretability-scores-do-not-certif
BLUEPRINT_CLUSTER_ID: saes-infrastructure-unsettled
SOURCE_REFS: SRC-015, SRC-013, SRC-011
APPROVED_SOURCE_LABELS: SRC-015, SRC-013, SRC-011
VISUAL_ROLE: evidence_chart: Chart showing auto-interp/reconstruction scores for trained vs random transformers overlapping, with a separate axis for causal validation | components: Trained transformer; Random transformer; Auto-interp score; Reconstruction score; Semantic Regex labels; Causal patching gate; Behavioral prediction | edges: Trained transformer -> overlapping scores; Random transformer -> overlapping scores; Semantic Regex labels -> require causal gate; Causal patching gate -> Behavioral prediction
NARRATION_BEAT: Heap, Lawson, Farnik and Aitchison demonstrate in Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers that the standard auto-interpretability and reconstruction scores can assign similar values to a trained model and a randomly initialized one. A metric that cannot tell a learned computation from noise cannot, on its own, certify that an SAE has found anything real.
FIGURE_NEED: evidence_chart: Chart showing auto-interp/reconstruction scores for trained vs random transformers overlapping, with a separate axis for causal validation | components: Trained transformer; Random transformer; Auto-interp score; Reconstruction score; Semantic Regex labels; Causal patching gate; Behavioral prediction | edges: Trained transformer -> overlapping scores; Random transformer -> overlapping scores; Semantic Regex labels -> require causal gate; Causal patching gate -> Behavioral prediction
SPEAKER_NOTES: Heap, Lawson, Farnik and Aitchison demonstrate in Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers that the standard auto-interpretability and reconstruction scores can assign similar values to a trained model and a randomly initialized one. A metric that cannot tell a learned computation from noise cannot, on its own, certify that an SAE has found anything real.
-->

---

## Slide 12: From candidate features to causal use: the standard SAEs must meet

- Present sparse autoencoders as central infrastructure whose causal and stability foundations are still contested.
- Evidence: SRC-016, SRC-014, SRC-012
- Visual: tradeoff_map: Map from SAE feature discovery to validated mechanism, showing the confounds (entanglement, shortcuts, seed variance) that block the path | components: SAE candidate feature; Frozen foundation model; Causal intervention; Entanglement confound; Dataset shortcut; Seed robustness check; Validated mechanism | edges: SAE candidate feature -> Causal intervention; Causal intervention -> Validated mechanism; Entanglement confound -> blocks path; Dataset shortcut -> blocks path

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_from-candidate-features-to-causal-use-the
BLUEPRINT_CLUSTER_ID: saes-infrastructure-unsettled
SOURCE_REFS: SRC-016, SRC-014, SRC-012
APPROVED_SOURCE_LABELS: SRC-016, SRC-014, SRC-012
VISUAL_ROLE: tradeoff_map: Map from SAE feature discovery to validated mechanism, showing the confounds (entanglement, shortcuts, seed variance) that block the path | components: SAE candidate feature; Frozen foundation model; Causal intervention; Entanglement confound; Dataset shortcut; Seed robustness check; Validated mechanism | edges: SAE candidate feature -> Causal intervention; Causal intervention -> Validated mechanism; Entanglement confound -> blocks path; Dataset shortcut -> blocks path
NARRATION_BEAT: In Locatello's Speculations on Scientific Discovery post-AGI, SAE representations of frozen foundation models support exploratory causal inference on scientific data, but he is careful that the statistical tests face entanglement and can surface both real behaviors and dataset shortcuts. That caveat generalizes: a discovered feature can reflect a spurious correlate as easily as a used mechanism.
FIGURE_NEED: tradeoff_map: Map from SAE feature discovery to validated mechanism, showing the confounds (entanglement, shortcuts, seed variance) that block the path | components: SAE candidate feature; Frozen foundation model; Causal intervention; Entanglement confound; Dataset shortcut; Seed robustness check; Validated mechanism | edges: SAE candidate feature -> Causal intervention; Causal intervention -> Validated mechanism; Entanglement confound -> blocks path; Dataset shortcut -> blocks path
SPEAKER_NOTES: In Locatello's Speculations on Scientific Discovery post-AGI, SAE representations of frozen foundation models support exploratory causal inference on scientific data, but he is careful that the statistical tests face entanglement and can surface both real behaviors and dataset shortcuts. That caveat generalizes: a discovered feature can reflect a spurious correlate as easily as a used mechanism.
-->

---

## Slide 13: The lookback mechanism: pointers that survive intervention

- Demonstrate causally necessary, portable LLM mechanisms meeting the new credibility threshold.
- Evidence: SRC-017, SRC-018
- Visual: mechanism_pipeline: Lookback pipeline mapping character-object-state triples to Ordering IDs in a low-rank subspace, with an intervention arrow changing tracked belief | components: Character token; Object token; State token; Ordering ID; Low-rank residual subspace; Lookback dereference; Belief output | edges: Character-object-state triple -> Ordering ID; Ordering ID -> Low-rank residual subspace; Lookback dereference -> Belief output; Subspace intervention -> changed belief

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_the-lookback-mechanism-pointers-that-survi
BLUEPRINT_CLUSTER_ID: reusable-llm-mechanisms
SOURCE_REFS: SRC-017, SRC-018
APPROVED_SOURCE_LABELS: SRC-017, SRC-018
VISUAL_ROLE: mechanism_pipeline: Lookback pipeline mapping character-object-state triples to Ordering IDs in a low-rank subspace, with an intervention arrow changing tracked belief | components: Character token; Object token; State token; Ordering ID; Low-rank residual subspace; Lookback dereference; Belief output | edges: Character-object-state triple -> Ordering ID; Ordering ID -> Low-rank residual subspace; Lookback dereference -> Belief output; Subspace intervention -> changed belief
NARRATION_BEAT: Prakash, Shapira, Sen Sharma, Riedl, Belinkov and Rott Shaham show in 'Language Models Use Lookbacks to Track Beliefs' that ToM belief tracking is not an emergent fog but a structured lookback mechanism: the model binds character-object-state triples using Ordering IDs that live in low-rank residual-stream subspaces. This reframes belief tracking as a pointer-dereferencing operation rather than a static decodable property.
FIGURE_NEED: mechanism_pipeline: Lookback pipeline mapping character-object-state triples to Ordering IDs in a low-rank subspace, with an intervention arrow changing tracked belief | components: Character token; Object token; State token; Ordering ID; Low-rank residual subspace; Lookback dereference; Belief output | edges: Character-object-state triple -> Ordering ID; Ordering ID -> Low-rank residual subspace; Lookback dereference -> Belief output; Subspace intervention -> changed belief
SPEAKER_NOTES: Prakash, Shapira, Sen Sharma, Riedl, Belinkov and Rott Shaham show in 'Language Models Use Lookbacks to Track Beliefs' that ToM belief tracking is not an emergent fog but a structured lookback mechanism: the model binds character-object-state triples using Ordering IDs that live in low-rank residual-stream subspaces. This reframes belief tracking as a pointer-dereferencing operation rather than a static decodable property.
-->

---

## Slide 14: Filter heads: a portable predicate mechanism

- Demonstrate causally necessary, portable LLM mechanisms meeting the new credibility threshold.
- Evidence: SRC-018, SRC-017
- Visual: architecture: Filter heads extracting a portable predicate vector that drives list filtering across multiple input regimes | components: Input list; Predicate prompt; General filter head; Compact predicate vector; Cross-format input; Cross-language input; Filtered output | edges: Predicate prompt -> Compact predicate vector; General filter head -> Filtered output; Compact predicate vector -> Cross-format input transfer; Compact predicate vector -> Cross-language input transfer

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_filter-heads-a-portable-predicate-mechanis
BLUEPRINT_CLUSTER_ID: reusable-llm-mechanisms
SOURCE_REFS: SRC-018, SRC-017
APPROVED_SOURCE_LABELS: SRC-018, SRC-017
VISUAL_ROLE: architecture: Filter heads extracting a portable predicate vector that drives list filtering across multiple input regimes | components: Input list; Predicate prompt; General filter head; Compact predicate vector; Cross-format input; Cross-language input; Filtered output | edges: Predicate prompt -> Compact predicate vector; General filter head -> Filtered output; Compact predicate vector -> Cross-format input transfer; Compact predicate vector -> Cross-language input transfer
NARRATION_BEAT: Sen Sharma, Rogers, Shapira and Bau show in 'LLMs Process Lists With General Filter Heads' that list-filtering tasks are handled by a small number of general filter heads whose predicate representation is compact and causal. Crucially, the same predicate vector can be extracted and reinserted to drive filtering, so the head is doing the computation rather than merely correlating with it.
FIGURE_NEED: architecture: Filter heads extracting a portable predicate vector that drives list filtering across multiple input regimes | components: Input list; Predicate prompt; General filter head; Compact predicate vector; Cross-format input; Cross-language input; Filtered output | edges: Predicate prompt -> Compact predicate vector; General filter head -> Filtered output; Compact predicate vector -> Cross-format input transfer; Compact predicate vector -> Cross-language input transfer
SPEAKER_NOTES: Sen Sharma, Rogers, Shapira and Bau show in 'LLMs Process Lists With General Filter Heads' that list-filtering tasks are handled by a small number of general filter heads whose predicate representation is compact and causal. Crucially, the same predicate vector can be extracted and reinserted to drive filtering, so the head is doing the computation rather than merely correlating with it.
-->

---

## Slide 15: Token alignment heads are causally necessary for translation

- Demonstrate causally necessary, portable LLM mechanisms meeting the new credibility threshold.
- Evidence: SRC-019, SRC-018
- Visual: evidence_chart: Ablation chart showing sharp translation degradation when sparse token alignment heads are removed versus random head ablation | components: Source language tokens; Token alignment heads; Target language tokens; Full-model baseline; Alignment-head ablation; Random-head ablation control | edges: Token alignment heads -> source-target token mapping; Alignment-head ablation -> sharp performance drop; Random-head ablation -> small performance drop; Sparse head set -> universal across language pairs

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_token-alignment-heads-are-causally-necessa
BLUEPRINT_CLUSTER_ID: reusable-llm-mechanisms
SOURCE_REFS: SRC-019, SRC-018
APPROVED_SOURCE_LABELS: SRC-019, SRC-018
VISUAL_ROLE: evidence_chart: Ablation chart showing sharp translation degradation when sparse token alignment heads are removed versus random head ablation | components: Source language tokens; Token alignment heads; Target language tokens; Full-model baseline; Alignment-head ablation; Random-head ablation control | edges: Token alignment heads -> source-target token mapping; Alignment-head ablation -> sharp performance drop; Random-head ablation -> small performance drop; Sparse head set -> universal across language pairs
NARRATION_BEAT: BINBINLIU, Han, Chen, Zhang, Guo and Lin show in 'Token Alignment Heads' that multilingual translation is mediated by a sparse, universal set of attention heads performing token alignment. These are not just heads whose attention maps look like alignment matrices—they are identified as the load-bearing components of the translation computation.
FIGURE_NEED: evidence_chart: Ablation chart showing sharp translation degradation when sparse token alignment heads are removed versus random head ablation | components: Source language tokens; Token alignment heads; Target language tokens; Full-model baseline; Alignment-head ablation; Random-head ablation control | edges: Token alignment heads -> source-target token mapping; Alignment-head ablation -> sharp performance drop; Random-head ablation -> small performance drop; Sparse head set -> universal across language pairs
SPEAKER_NOTES: BINBINLIU, Han, Chen, Zhang, Guo and Lin show in 'Token Alignment Heads' that multilingual translation is mediated by a sparse, universal set of attention heads performing token alignment. These are not just heads whose attention maps look like alignment matrices—they are identified as the load-bearing components of the translation computation.
-->

---

## Slide 16: Decomposing in-context learning into causal head roles

- Demonstrate causally necessary, portable LLM mechanisms meeting the new credibility threshold.
- Evidence: SRC-020, SRC-021
- Visual: mechanism_pipeline: ICL decomposed into TR-head alignment and TL-head rotation, plus a denoising-head information-removal pathway with ablation effect | components: In-context examples; Entangled hidden state; TR heads (task subspace alignment); TL heads (label rotation); Denoising heads (information removal); Task Subspace Logit Attribution; Predicted label | edges: TR heads -> task subspace alignment; TL heads -> rotation toward correct label; Denoising heads -> task-oriented information removal; Denoising-head ablation -> degraded ICL accuracy

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_decomposing-in-context-learning-into-causa
BLUEPRINT_CLUSTER_ID: reusable-llm-mechanisms
SOURCE_REFS: SRC-020, SRC-021
APPROVED_SOURCE_LABELS: SRC-020, SRC-021
VISUAL_ROLE: mechanism_pipeline: ICL decomposed into TR-head alignment and TL-head rotation, plus a denoising-head information-removal pathway with ablation effect | components: In-context examples; Entangled hidden state; TR heads (task subspace alignment); TL heads (label rotation); Denoising heads (information removal); Task Subspace Logit Attribution; Predicted label | edges: TR heads -> task subspace alignment; TL heads -> rotation toward correct label; Denoising heads -> task-oriented information removal; Denoising-head ablation -> degraded ICL accuracy
NARRATION_BEAT: Yang, Cho and Inoue show in 'Localizing Task Recognition and Task Learning in In-Context Learning' that ICL decomposes via Task Subspace Logit Attribution into task recognition heads, which align hidden states with the task subspace, and task learning heads, which rotate states toward the correct label. This gives ICL a two-stage head-level mechanism rather than a single opaque capability.
FIGURE_NEED: mechanism_pipeline: ICL decomposed into TR-head alignment and TL-head rotation, plus a denoising-head information-removal pathway with ablation effect | components: In-context examples; Entangled hidden state; TR heads (task subspace alignment); TL heads (label rotation); Denoising heads (information removal); Task Subspace Logit Attribution; Predicted label | edges: TR heads -> task subspace alignment; TL heads -> rotation toward correct label; Denoising heads -> task-oriented information removal; Denoising-head ablation -> degraded ICL accuracy
SPEAKER_NOTES: Yang, Cho and Inoue show in 'Localizing Task Recognition and Task Learning in In-Context Learning' that ICL decomposes via Task Subspace Logit Attribution into task recognition heads, which align hidden states with the task subspace, and task learning heads, which rotate states toward the correct label. This gives ICL a two-stage head-level mechanism rather than a single opaque capability.
-->

---

## Slide 17: Localizing and repairing computation that intervention validates

- Demonstrate causally necessary, portable LLM mechanisms meeting the new credibility threshold.
- Evidence: SRC-022, SRC-023
- Visual: mechanism_pipeline: Two intervention loops: weight grafting localizing recall pathways and attribution-graph-guided transcoder edits correcting CoT errors | components: Finetuned model; Enrichment pathway; Recall pathway (attention + final-layer FFN); Weight grafting transplant; CoT attribution graph; Error detection on execution trace; Transcoder-feature intervention; Corrected reasoning | edges: Weight grafting transplant -> reproduced factual recall; Recall pathway -> final-layer FFN extraction; Attribution graph -> CoT error detection; Transcoder-feature intervention -> corrected reasoning

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_localizing-and-repairing-computation-that
BLUEPRINT_CLUSTER_ID: reusable-llm-mechanisms
SOURCE_REFS: SRC-022, SRC-023
APPROVED_SOURCE_LABELS: SRC-022, SRC-023
VISUAL_ROLE: mechanism_pipeline: Two intervention loops: weight grafting localizing recall pathways and attribution-graph-guided transcoder edits correcting CoT errors | components: Finetuned model; Enrichment pathway; Recall pathway (attention + final-layer FFN); Weight grafting transplant; CoT attribution graph; Error detection on execution trace; Transcoder-feature intervention; Corrected reasoning | edges: Weight grafting transplant -> reproduced factual recall; Recall pathway -> final-layer FFN extraction; Attribution graph -> CoT error detection; Transcoder-feature intervention -> corrected reasoning
NARRATION_BEAT: Nief, Reber, Richardson and Holtzman show in 'Dynamic Weight Grafting' that finetuned factual knowledge can be localized into distinct enrichment and recall pathways, with recall depending on task-specific attention and final-layer FFN extraction. Because grafting transplants the relevant weights and reproduces retrieval, this is localization validated by intervention rather than by attribution heuristics alone.
FIGURE_NEED: mechanism_pipeline: Two intervention loops: weight grafting localizing recall pathways and attribution-graph-guided transcoder edits correcting CoT errors | components: Finetuned model; Enrichment pathway; Recall pathway (attention + final-layer FFN); Weight grafting transplant; CoT attribution graph; Error detection on execution trace; Transcoder-feature intervention; Corrected reasoning | edges: Weight grafting transplant -> reproduced factual recall; Recall pathway -> final-layer FFN extraction; Attribution graph -> CoT error detection; Transcoder-feature intervention -> corrected reasoning
SPEAKER_NOTES: Nief, Reber, Richardson and Holtzman show in 'Dynamic Weight Grafting' that finetuned factual knowledge can be localized into distinct enrichment and recall pathways, with recall depending on task-specific attention and final-layer FFN extraction. Because grafting transplants the relevant weights and reproduces retrieval, this is localization validated by intervention rather than by attribution heuristics alone.
-->

---

## Slide 18: Binding in VLMs reduces to content-independent spatial indexing

- Extend the causal standard to VLMs and contrastive spaces where binding and alignment metrics are fragile.
- Evidence: SRC-024, SRC-025
- Visual: mechanism_pipeline: Spatial/temporal ID binding pipeline in VLMs and where indexing failures inject binding errors | components: Visual tokens; Textual activations; Spatial ID slot; Temporal ID slot (video); Content-independent index; Binding output; Causal steering probe | edges: Visual tokens -> Spatial ID slot; Spatial ID slot -> Textual activations (linear bind); Content-independent index -> Binding output; Index failure -> Binding error

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_binding-in-vlms-reduces-to-content-indepen
BLUEPRINT_CLUSTER_ID: multimodal-geometry-binding
SOURCE_REFS: SRC-024, SRC-025
APPROVED_SOURCE_LABELS: SRC-024, SRC-025
VISUAL_ROLE: mechanism_pipeline: Spatial/temporal ID binding pipeline in VLMs and where indexing failures inject binding errors | components: Visual tokens; Textual activations; Spatial ID slot; Temporal ID slot (video); Content-independent index; Binding output; Causal steering probe | edges: Visual tokens -> Spatial ID slot; Spatial ID slot -> Textual activations (linear bind); Content-independent index -> Binding output; Index failure -> Binding error
NARRATION_BEAT: Kang, Chen, Gkioxari and Perona show in Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models that VLMs bind object locations by attaching linearly recoverable spatial IDs to textual activations, and that video VLMs reuse an analogous temporal-ID mechanism — a claim they validate by causally steering the model's spatial beliefs rather than merely probing them.
FIGURE_NEED: mechanism_pipeline: Spatial/temporal ID binding pipeline in VLMs and where indexing failures inject binding errors | components: Visual tokens; Textual activations; Spatial ID slot; Temporal ID slot (video); Content-independent index; Binding output; Causal steering probe | edges: Visual tokens -> Spatial ID slot; Spatial ID slot -> Textual activations (linear bind); Content-independent index -> Binding output; Index failure -> Binding error
SPEAKER_NOTES: Kang, Chen, Gkioxari and Perona show in Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models that VLMs bind object locations by attaching linearly recoverable spatial IDs to textual activations, and that video VLMs reuse an analogous temporal-ID mechanism — a claim they validate by causally steering the model's spatial beliefs rather than merely probing them.
-->

---

## Slide 19: Contrastive binding is unimodal but breaks at cross-modal

- Extend the causal standard to VLMs and contrastive spaces where binding and alignment metrics are fragile.
- Evidence: SRC-026, SRC-027
- Visual: comparison_matrix: Where binding survives and fails across CLIP modalities, and which sparse atoms carry alignment | components: Unimodal text binding; Unimodal image binding; Cross-modal alignment; Bag-of-words collapse; Linear text transform; Bimodal atoms; Unimodal atoms; Modality gap | edges: Unimodal binding -> preserved; Cross-modal alignment -> bag-of-words collapse; Linear text transform -> binding recovered; Bimodal atoms -> cross-modal alignment

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_contrastive-binding-is-unimodal-but-breaks
BLUEPRINT_CLUSTER_ID: multimodal-geometry-binding
SOURCE_REFS: SRC-026, SRC-027
APPROVED_SOURCE_LABELS: SRC-026, SRC-027
VISUAL_ROLE: comparison_matrix: Where binding survives and fails across CLIP modalities, and which sparse atoms carry alignment | components: Unimodal text binding; Unimodal image binding; Cross-modal alignment; Bag-of-words collapse; Linear text transform; Bimodal atoms; Unimodal atoms; Modality gap | edges: Unimodal binding -> preserved; Cross-modal alignment -> bag-of-words collapse; Linear text transform -> binding recovered; Bimodal atoms -> cross-modal alignment
NARRATION_BEAT: Koishigarina, Uselis and Oh show in CLIP Behaves like a Bag-of-Words Model Cross-modally but not Uni-modally that CLIP actually encodes attribute-object binding inside each modality — the failure is specifically in cross-modal alignment, and a single linear transformation of the text embeddings recovers the binding cross-modally, a causal repair rather than a saliency observation.
FIGURE_NEED: comparison_matrix: Where binding survives and fails across CLIP modalities, and which sparse atoms carry alignment | components: Unimodal text binding; Unimodal image binding; Cross-modal alignment; Bag-of-words collapse; Linear text transform; Bimodal atoms; Unimodal atoms; Modality gap | edges: Unimodal binding -> preserved; Cross-modal alignment -> bag-of-words collapse; Linear text transform -> binding recovered; Bimodal atoms -> cross-modal alignment
SPEAKER_NOTES: Koishigarina, Uselis and Oh show in CLIP Behaves like a Bag-of-Words Model Cross-modally but not Uni-modally that CLIP actually encodes attribute-object binding inside each modality — the failure is specifically in cross-modal alignment, and a single linear transformation of the text embeddings recovers the binding cross-modally, a causal repair rather than a saliency observation.
-->

---

## Slide 20: Seeing is not believing: visual evidence present but not used

- Extend the causal standard to VLMs and contrastive spaces where binding and alignment metrics are fragile.
- Evidence: SRC-028, SRC-029, SRC-030
- Visual: evidence_chart: Visual information pathway from ViT sinks to integration point, and where evidence stops driving the answer | components: ViT attention sinks; High-norm visual tokens; Deep-layer evidence; Visual Integration Point; Total Visual Integration metric; Language prior; Answer; Attention highlighting fix | data: 60 model-dataset combinations | edges: ViT sinks -> semantic concepts; Deep-layer evidence -> unused by answer; Visual Integration Point -> predicts language prior; Attention highlighting -> recovers evidence use

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_seeing-is-not-believing-visual-evidence-pr
BLUEPRINT_CLUSTER_ID: multimodal-geometry-binding
SOURCE_REFS: SRC-028, SRC-029, SRC-030
APPROVED_SOURCE_LABELS: SRC-028, SRC-029, SRC-030
VISUAL_ROLE: evidence_chart: Visual information pathway from ViT sinks to integration point, and where evidence stops driving the answer | components: ViT attention sinks; High-norm visual tokens; Deep-layer evidence; Visual Integration Point; Total Visual Integration metric; Language prior; Answer; Attention highlighting fix | data: 60 model-dataset combinations | edges: ViT sinks -> semantic concepts; Deep-layer evidence -> unused by answer; Visual Integration Point -> predicts language prior; Attention highlighting -> recovers evidence use
NARRATION_BEAT: Liu, Chen, Liu, Luo, Tang and Wang demonstrate in Seeing but Not Believing that LVLMs perceive the right visual evidence in deep layers but fail to leverage it for the answer — a 'present-but-not-causally-used' gap they mitigate with attention-based evidence highlighting, the exact distinction between availability and use that anchors this talk.
FIGURE_NEED: evidence_chart: Visual information pathway from ViT sinks to integration point, and where evidence stops driving the answer | components: ViT attention sinks; High-norm visual tokens; Deep-layer evidence; Visual Integration Point; Total Visual Integration metric; Language prior; Answer; Attention highlighting fix | data: 60 model-dataset combinations | edges: ViT sinks -> semantic concepts; Deep-layer evidence -> unused by answer; Visual Integration Point -> predicts language prior; Attention highlighting -> recovers evidence use
SPEAKER_NOTES: Liu, Chen, Liu, Luo, Tang and Wang demonstrate in Seeing but Not Believing that LVLMs perceive the right visual evidence in deep layers but fail to leverage it for the answer — a 'present-but-not-causally-used' gap they mitigate with attention-based evidence highlighting, the exact distinction between availability and use that anchors this talk.
-->

---

## Slide 21: Alignment metrics are conditional measurements, not semantics

- Extend the causal standard to VLMs and contrastive spaces where binding and alignment metrics are fragile.
- Evidence: SRC-031, SRC-032
- Visual: tradeoff_map: Orthogonal alignment that transfers vs. CKA scores confounded by measurement conditions | components: Model A embedding; Model B embedding; Orthogonal transform; Cross-modal transfer; Retrieval geometry; CKA score; Confounds: arch/layer/pool/stimulus; Semantic alignment claim | edges: Orthogonal transform -> cross-modal transfer; Cross-modal transfer -> retrieval geometry preserved; Confounds -> dominate CKA score; CKA score -> NOT semantic alignment certificate

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_alignment-metrics-are-conditional-measurem
BLUEPRINT_CLUSTER_ID: multimodal-geometry-binding
SOURCE_REFS: SRC-031, SRC-032
APPROVED_SOURCE_LABELS: SRC-031, SRC-032
VISUAL_ROLE: tradeoff_map: Orthogonal alignment that transfers vs. CKA scores confounded by measurement conditions | components: Model A embedding; Model B embedding; Orthogonal transform; Cross-modal transfer; Retrieval geometry; CKA score; Confounds: arch/layer/pool/stimulus; Semantic alignment claim | edges: Orthogonal transform -> cross-modal transfer; Cross-modal transfer -> retrieval geometry preserved; Confounds -> dominate CKA score; CKA score -> NOT semantic alignment certificate
NARRATION_BEAT: Gupta's Canonicalizing Multi-modal Contrastive Representation Learning shows that contrastive models trained on different data and architectures can often be related by an orthogonal transform — and that fitting the map on one modality transfers to another while preserving downstream retrieval geometry, evidence that apparent alignment can reflect a rigid, recoverable structure.
FIGURE_NEED: tradeoff_map: Orthogonal alignment that transfers vs. CKA scores confounded by measurement conditions | components: Model A embedding; Model B embedding; Orthogonal transform; Cross-modal transfer; Retrieval geometry; CKA score; Confounds: arch/layer/pool/stimulus; Semantic alignment claim | edges: Orthogonal transform -> cross-modal transfer; Cross-modal transfer -> retrieval geometry preserved; Confounds -> dominate CKA score; CKA score -> NOT semantic alignment certificate
SPEAKER_NOTES: Gupta's Canonicalizing Multi-modal Contrastive Representation Learning shows that contrastive models trained on different data and architectures can often be related by an orthogonal transform — and that fitting the map on one modality transfers to another while preserving downstream retrieval geometry, evidence that apparent alignment can reflect a rigid, recoverable structure.
-->

---

## Slide 22: Safety monitors are representation-localization, held

- Test the same causal standard on safety monitoring and flag deployment-shift and dual-use limits.
- Evidence: SRC-033, SRC-034
- Visual: mechanism_pipeline: Pipeline from SAE feature discovery to causal validation: locate persona feature, ablate to predict, steer to drive misaligned behavior. | components: Model activations; SAE feature dictionary; Toxic persona feature; Predictive probe; Steering intervention; Misaligned behavior output; Causal validation gate | data: Toxic persona feature predicts generalized misalignment; Steering feature drives misaligned behavior | edges: SAE feature dictionary -> Toxic persona feature; Toxic persona feature -> Predictive probe; Steering intervention -> Misaligned behavior output; Causal validation gate -> Monitor trust

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_safety-monitors-are-representation-localiz
BLUEPRINT_CLUSTER_ID: safety-monitoring-shift
SOURCE_REFS: SRC-033, SRC-034
APPROVED_SOURCE_LABELS: SRC-033, SRC-034
VISUAL_ROLE: mechanism_pipeline: Pipeline from SAE feature discovery to causal validation: locate persona feature, ablate to predict, steer to drive misaligned behavior. | components: Model activations; SAE feature dictionary; Toxic persona feature; Predictive probe; Steering intervention; Misaligned behavior output; Causal validation gate | data: Toxic persona feature predicts generalized misalignment; Steering feature drives misaligned behavior | edges: SAE feature dictionary -> Toxic persona feature; Toxic persona feature -> Predictive probe; Steering intervention -> Misaligned behavior output; Causal validation gate -> Monitor trust
NARRATION_BEAT: Wang, Dupre la Tour, Watkins and colleagues in Persona Features Control Emergent Misalignment show the strongest version of the causal standard applied to safety: an SAE-discovered toxic persona feature not only predicts generalized misaligned behavior but, under steering, drives it. That bidirectionality—predict and drive—is exactly the intervention test we demanded of lookback pointers and filter heads, now applied to a safety-relevant variable.
FIGURE_NEED: mechanism_pipeline: Pipeline from SAE feature discovery to causal validation: locate persona feature, ablate to predict, steer to drive misaligned behavior. | components: Model activations; SAE feature dictionary; Toxic persona feature; Predictive probe; Steering intervention; Misaligned behavior output; Causal validation gate | data: Toxic persona feature predicts generalized misalignment; Steering feature drives misaligned behavior | edges: SAE feature dictionary -> Toxic persona feature; Toxic persona feature -> Predictive probe; Steering intervention -> Misaligned behavior output; Causal validation gate -> Monitor trust
SPEAKER_NOTES: Wang, Dupre la Tour, Watkins and colleagues in Persona Features Control Emergent Misalignment show the strongest version of the causal standard applied to safety: an SAE-discovered toxic persona feature not only predicts generalized misaligned behavior but, under steering, drives it. That bidirectionality—predict and drive—is exactly the intervention test we demanded of lookback pointers and filter heads, now applied to a safety-relevant variable.
-->

---

## Slide 23: Internal-state monitors for hallucination and misbehavior: signal,

- Test the same causal standard on safety monitoring and flag deployment-shift and dual-use limits.
- Evidence: SRC-034, SRC-035
- Visual: comparison_matrix: Two internal-state monitors compared by signal source, failure decomposition, and the regime where confidence degrades. | components: RAGLens (SAE features); EUQ (evidential uncertainty); RAG faithfulness detection; LVLM misbehavior detection; Conflict signal; Ignorance signal; Interpretable rationale | data: Hallucination linked to conflict; OOD failure linked to ignorance | edges: RAGLens -> RAG faithfulness detection; EUQ -> Conflict signal; EUQ -> Ignorance signal; Ignorance signal -> OOD failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_internal-state-monitors-for-hallucination
BLUEPRINT_CLUSTER_ID: safety-monitoring-shift
SOURCE_REFS: SRC-034, SRC-035
APPROVED_SOURCE_LABELS: SRC-034, SRC-035
VISUAL_ROLE: comparison_matrix: Two internal-state monitors compared by signal source, failure decomposition, and the regime where confidence degrades. | components: RAGLens (SAE features); EUQ (evidential uncertainty); RAG faithfulness detection; LVLM misbehavior detection; Conflict signal; Ignorance signal; Interpretable rationale | data: Hallucination linked to conflict; OOD failure linked to ignorance | edges: RAGLens -> RAG faithfulness detection; EUQ -> Conflict signal; EUQ -> Ignorance signal; Ignorance signal -> OOD failure
NARRATION_BEAT: Xiong, He, Liu and colleagues build RAGLens on SAE-disentangled internal features that trigger during retrieval-augmented hallucinations, using those features both to detect unfaithful outputs and to emit an interpretable rationale. Huang, Wang, Liu and colleagues take a complementary cut in Evidential Uncertainty Quantification, decomposing LVLM epistemic uncertainty into conflict and ignorance—linking hallucinations to conflict and out-of-distribution failures to ignorance.
FIGURE_NEED: comparison_matrix: Two internal-state monitors compared by signal source, failure decomposition, and the regime where confidence degrades. | components: RAGLens (SAE features); EUQ (evidential uncertainty); RAG faithfulness detection; LVLM misbehavior detection; Conflict signal; Ignorance signal; Interpretable rationale | data: Hallucination linked to conflict; OOD failure linked to ignorance | edges: RAGLens -> RAG faithfulness detection; EUQ -> Conflict signal; EUQ -> Ignorance signal; Ignorance signal -> OOD failure
SPEAKER_NOTES: Xiong, He, Liu and colleagues build RAGLens on SAE-disentangled internal features that trigger during retrieval-augmented hallucinations, using those features both to detect unfaithful outputs and to emit an interpretable rationale. Huang, Wang, Liu and colleagues take a complementary cut in Evidential Uncertainty Quantification, decomposing LVLM epistemic uncertainty into conflict and ignorance—linking hallucinations to conflict and out-of-distribution failures to ignorance.
-->

---

## Slide 24: Deployment shift: fine-tuning and adversarial influence rewrite

- Test the same causal standard on safety monitoring and flag deployment-shift and dual-use limits.
- Evidence: SRC-036, SRC-037
- Visual: evidence_chart: Two shift-detection signals: weight-difference detection rates and topological compression under adversarial influence. | components: Base model; Fine-tuned / backdoored model; Weight-difference analysis; Backdoor detection; Unlearned-topic inference detection; Persistent homology; Topological compression signature | data: Up to 100% backdoors stopped; <1% false positive rate; Architecture-agnostic compression signal | edges: Fine-tuned / backdoored model -> Weight-difference analysis; Weight-difference analysis -> Backdoor detection; Adversarial injection -> Topological compression signature; Persistent homology -> Topological compression signature

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_deployment-shift-fine-tuning-and-adversari
BLUEPRINT_CLUSTER_ID: safety-monitoring-shift
SOURCE_REFS: SRC-036, SRC-037
APPROVED_SOURCE_LABELS: SRC-036, SRC-037
VISUAL_ROLE: evidence_chart: Two shift-detection signals: weight-difference detection rates and topological compression under adversarial influence. | components: Base model; Fine-tuned / backdoored model; Weight-difference analysis; Backdoor detection; Unlearned-topic inference detection; Persistent homology; Topological compression signature | data: Up to 100% backdoors stopped; <1% false positive rate; Architecture-agnostic compression signal | edges: Fine-tuned / backdoored model -> Weight-difference analysis; Weight-difference analysis -> Backdoor detection; Adversarial injection -> Topological compression signature; Persistent homology -> Topological compression signature
NARRATION_BEAT: Zhong and Raghunathan's Watch the Weights shows that weight-difference analysis can detect fine-tuned behaviors without labels: it stops up to 100% of backdoor attacks at under 1% false positives, detects inference on unlearned topics, and even reveals what commercial fine-tunes were optimized for. Fay, Garcia-Redondo, Wang and colleagues, in The Shape of Adversarial Influence, find an architecture-agnostic topological compression signature in latent space under both prompt injection and backdoor fine-tuning via persistent homology.
FIGURE_NEED: evidence_chart: Two shift-detection signals: weight-difference detection rates and topological compression under adversarial influence. | components: Base model; Fine-tuned / backdoored model; Weight-difference analysis; Backdoor detection; Unlearned-topic inference detection; Persistent homology; Topological compression signature | data: Up to 100% backdoors stopped; <1% false positive rate; Architecture-agnostic compression signal | edges: Fine-tuned / backdoored model -> Weight-difference analysis; Weight-difference analysis -> Backdoor detection; Adversarial injection -> Topological compression signature; Persistent homology -> Topological compression signature
SPEAKER_NOTES: Zhong and Raghunathan's Watch the Weights shows that weight-difference analysis can detect fine-tuned behaviors without labels: it stops up to 100% of backdoor attacks at under 1% false positives, detects inference on unlearned topics, and even reveals what commercial fine-tunes were optimized for. Fay, Garcia-Redondo, Wang and colleagues, in The Shape of Adversarial Influence, find an architecture-agnostic topological compression signature in latent space under both prompt injection and backdoor fine-tuning via persistent homology.
-->

---

## Slide 25: Entanglement and dual-use: the limits of localized safety control

- Test the same causal standard on safety monitoring and flag deployment-shift and dual-use limits.
- Evidence: SRC-038, SRC-033, SRC-036
- Visual: tradeoff_map: Map of entanglement and dual-use limits: shared neurons couple reasoning and safety; steering capability cuts both ways. | components: Safety-critical neurons; Reasoning activations; Safety activations; Localized intervention; Catastrophic forgetting; Defensive steering; Adversarial steering; Layered safety stack | data: Reason-induced misalignment correlates with forgetting; Same feature steers and is invertible | edges: Safety-critical neurons -> Reasoning activations; Safety-critical neurons -> Safety activations; Localized intervention -> Catastrophic forgetting; Defensive steering -> Adversarial steering

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 10_interpretability_representation-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_entanglement-and-dual-use-the-limits-of-lo
BLUEPRINT_CLUSTER_ID: safety-monitoring-shift
SOURCE_REFS: SRC-038, SRC-033, SRC-036
APPROVED_SOURCE_LABELS: SRC-038, SRC-033, SRC-036
VISUAL_ROLE: tradeoff_map: Map of entanglement and dual-use limits: shared neurons couple reasoning and safety; steering capability cuts both ways. | components: Safety-critical neurons; Reasoning activations; Safety activations; Localized intervention; Catastrophic forgetting; Defensive steering; Adversarial steering; Layered safety stack | data: Reason-induced misalignment correlates with forgetting; Same feature steers and is invertible | edges: Safety-critical neurons -> Reasoning activations; Safety-critical neurons -> Safety activations; Localized intervention -> Catastrophic forgetting; Defensive steering -> Adversarial steering
NARRATION_BEAT: Yan, Xu, Qi and colleagues, in When Thinking Backfires, trace reason-induced misalignment to entanglement between reasoning and safety activations within safety-critical neurons, correlating with catastrophic forgetting. That entanglement is the structural limit on clean localized control: you cannot assume a safety subspace is separable from the capability you want to preserve, so an intervention that suppresses misalignment can degrade reasoning along the same neurons.
FIGURE_NEED: tradeoff_map: Map of entanglement and dual-use limits: shared neurons couple reasoning and safety; steering capability cuts both ways. | components: Safety-critical neurons; Reasoning activations; Safety activations; Localized intervention; Catastrophic forgetting; Defensive steering; Adversarial steering; Layered safety stack | data: Reason-induced misalignment correlates with forgetting; Same feature steers and is invertible | edges: Safety-critical neurons -> Reasoning activations; Safety-critical neurons -> Safety activations; Localized intervention -> Catastrophic forgetting; Defensive steering -> Adversarial steering
SPEAKER_NOTES: Yan, Xu, Qi and colleagues, in When Thinking Backfires, trace reason-induced misalignment to entanglement between reasoning and safety activations within safety-critical neurons, correlating with catastrophic forgetting. That entanglement is the structural limit on clean localized control: you cannot assume a safety subspace is separable from the capability you want to preserve, so an intervention that suppresses misalignment can degrade reasoning along the same neurons.
-->

---
