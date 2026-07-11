# AI for science after demo benchmarks

<!--
GENERATED: 2026-06-17T15:01:55.678160
PRESENTATION_ID: 07_ai_for_science
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 07_ai_for_science
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: AI for science after demo benchmarks

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003, SRC-008
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_ai-for-science-after-demo-benchmarks
BLUEPRINT_CLUSTER_ID: from-demos-to-infrastructure
SOURCE_REFS: SRC-001, SRC-002, SRC-003, SRC-008
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003, SRC-008
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 AI-for-science evidence shows a field moving from isolated predictors toward reliability-constrained scientific infrastructure: domain-grounded workflows where models, priors, benchmarks, agents, and feedback loops must survive physical, biological, and operational validation.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 AI-for-science evidence shows a field moving from isolated predictors toward reliability-constrained scientific infrastructure: domain-grounded workflows where models, priors, benchmarks, agents, and feedback loops must survive physical, biological, and operational validation.
-->

---

## Slide 2: From isolated predictors to a reliability-constrained AI4S stack

- Establish the field-level thesis that AI4S has become a reliability-constrained stack before any domain mechanism.
- Evidence: SRC-001, SRC-002
- Visual: mechanism_pipeline: Horizontal AI4S stack feeding into an external validator, with a feedback arrow from validation back into models and benchmarks. | components: Foundation models; Generative search (diffusion/flow); Scientific priors; Benchmarks; Scientific agents; Lab-as-software orchestration; External validator (nature); Feedback loop | edges: Foundation models -> Generative search; Generative search -> External validator (nature); External validator (nature) -> Feedback loop; Feedback loop -> Benchmarks

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_from-isolated-predictors-to-a-reliability
BLUEPRINT_CLUSTER_ID: from-demos-to-infrastructure
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: mechanism_pipeline: Horizontal AI4S stack feeding into an external validator, with a feedback arrow from validation back into models and benchmarks. | components: Foundation models; Generative search (diffusion/flow); Scientific priors; Benchmarks; Scientific agents; Lab-as-software orchestration; External validator (nature); Feedback loop | edges: Foundation models -> Generative search; Generative search -> External validator (nature); External validator (nature) -> Feedback loop; Feedback loop -> Benchmarks
NARRATION_BEAT: The Lila AI Science Factories talk reframes discovery itself as verification, with nature as the verifier: reasoning models, tool use, lab-as-software orchestration, and robotic workflows run real experiments to generate scientific self-play data. That framing makes the field-level point explicit — a generation is not a result until it survives an external validator, whether physical, biological, or operational.
FIGURE_NEED: mechanism_pipeline: Horizontal AI4S stack feeding into an external validator, with a feedback arrow from validation back into models and benchmarks. | components: Foundation models; Generative search (diffusion/flow); Scientific priors; Benchmarks; Scientific agents; Lab-as-software orchestration; External validator (nature); Feedback loop | edges: Foundation models -> Generative search; Generative search -> External validator (nature); External validator (nature) -> Feedback loop; Feedback loop -> Benchmarks
SPEAKER_NOTES: The Lila AI Science Factories talk reframes discovery itself as verification, with nature as the verifier: reasoning models, tool use, lab-as-software orchestration, and robotic workflows run real experiments to generate scientific self-play data. That framing makes the field-level point explicit — a generation is not a result until it survives an external validator, whether physical, biological, or operational.
-->

---

## Slide 3: Discovery as verification: nature is the validator, not the metric

- Establish the field-level thesis that AI4S has become a reliability-constrained stack before any domain mechanism.
- Evidence: SRC-001, SRC-002
- Visual: architecture: Closed verification loop: reasoning model proposes, lab-as-software executes via robotics, nature verifies, results feed self-play data back to the model. | components: Reasoning model; Tool use; Lab-as-software orchestration; Robotic experimental workflow; Nature as verifier; Scientific self-play data; Proxy metrics (docking/designability) | edges: Reasoning model -> Lab-as-software orchestration; Lab-as-software orchestration -> Robotic experimental workflow; Robotic experimental workflow -> Nature as verifier; Nature as verifier -> Scientific self-play data

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_discovery-as-verification-nature-is-the-va
BLUEPRINT_CLUSTER_ID: from-demos-to-infrastructure
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: architecture: Closed verification loop: reasoning model proposes, lab-as-software executes via robotics, nature verifies, results feed self-play data back to the model. | components: Reasoning model; Tool use; Lab-as-software orchestration; Robotic experimental workflow; Nature as verifier; Scientific self-play data; Proxy metrics (docking/designability) | edges: Reasoning model -> Lab-as-software orchestration; Lab-as-software orchestration -> Robotic experimental workflow; Robotic experimental workflow -> Nature as verifier; Nature as verifier -> Scientific self-play data
NARRATION_BEAT: In the AI Science Factories talk, Lila positions discovery as iterative verification: reasoning models propose, tools and robotic workflows execute, and an orchestrated lab-as-software layer runs experiments whose outcomes serve as the verification signal. This recasts the experimental round-trip as a learning loop that can generate scientific self-play data, rather than treating a single forward prediction as the deliverable.
FIGURE_NEED: architecture: Closed verification loop: reasoning model proposes, lab-as-software executes via robotics, nature verifies, results feed self-play data back to the model. | components: Reasoning model; Tool use; Lab-as-software orchestration; Robotic experimental workflow; Nature as verifier; Scientific self-play data; Proxy metrics (docking/designability) | edges: Reasoning model -> Lab-as-software orchestration; Lab-as-software orchestration -> Robotic experimental workflow; Robotic experimental workflow -> Nature as verifier; Nature as verifier -> Scientific self-play data
SPEAKER_NOTES: In the AI Science Factories talk, Lila positions discovery as iterative verification: reasoning models propose, tools and robotic workflows execute, and an orchestrated lab-as-software layer runs experiments whose outcomes serve as the verification signal. This recasts the experimental round-trip as a learning loop that can generate scientific self-play data, rather than treating a single forward prediction as the deliverable.
-->

---

## Slide 4: Realistic scientific work is still hard for capable agents

- Establish the field-level thesis that AI4S has become a reliability-constrained stack before any domain mechanism.
- Evidence: SRC-002, SRC-001
- Visual: comparison_matrix: Matrix mapping scientific-agent benchmarks to the capability dimensions they stress: long-horizon planning, code, workflows, experimentation, verification. | components: AstaBench; ScienceBoard; MoSciBench; NewtonBench; AutoExperiment; HeurekaBench; RECODE-H; MedAgentGym | edges: AstaBench -> long-horizon research suite; AutoExperiment -> experimental workflow execution; NewtonBench -> scientific reasoning under constraints; MedAgentGym -> clinical workflow realism

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_realistic-scientific-work-is-still-hard-fo
BLUEPRINT_CLUSTER_ID: from-demos-to-infrastructure
SOURCE_REFS: SRC-002, SRC-001
APPROVED_SOURCE_LABELS: SRC-002, SRC-001
VISUAL_ROLE: comparison_matrix: Matrix mapping scientific-agent benchmarks to the capability dimensions they stress: long-horizon planning, code, workflows, experimentation, verification. | components: AstaBench; ScienceBoard; MoSciBench; NewtonBench; AutoExperiment; HeurekaBench; RECODE-H; MedAgentGym | edges: AstaBench -> long-horizon research suite; AutoExperiment -> experimental workflow execution; NewtonBench -> scientific reasoning under constraints; MedAgentGym -> clinical workflow realism
NARRATION_BEAT: AstaBench, presented by Wu, Fu, Si, Huang, Jiang, Li and colleagues, anchors a rigorous scientific research suite, and it sits alongside ScienceBoard, MoSciBench, NewtonBench, AutoExperiment, HeurekaBench, RECODE-H, InnovatorBench, and MedAgentGym. Collectively these benchmarks evaluate long-horizon research, multi-step workflows, code, and experimentation — precisely the regimes where narrow tool-use scores fail to predict real scientific competence.
FIGURE_NEED: comparison_matrix: Matrix mapping scientific-agent benchmarks to the capability dimensions they stress: long-horizon planning, code, workflows, experimentation, verification. | components: AstaBench; ScienceBoard; MoSciBench; NewtonBench; AutoExperiment; HeurekaBench; RECODE-H; MedAgentGym | edges: AstaBench -> long-horizon research suite; AutoExperiment -> experimental workflow execution; NewtonBench -> scientific reasoning under constraints; MedAgentGym -> clinical workflow realism
SPEAKER_NOTES: AstaBench, presented by Wu, Fu, Si, Huang, Jiang, Li and colleagues, anchors a rigorous scientific research suite, and it sits alongside ScienceBoard, MoSciBench, NewtonBench, AutoExperiment, HeurekaBench, RECODE-H, InnovatorBench, and MedAgentGym. Collectively these benchmarks evaluate long-horizon research, multi-step workflows, code, and experimentation — precisely the regimes where narrow tool-use scores fail to predict real scientific competence.
-->

---

## Slide 5: Overused vocabulary obscures the real representation constraints

- Establish the field-level thesis that AI4S has become a reliability-constrained stack before any domain mechanism.
- Evidence: SRC-003, SRC-001
- Visual: tradeoff_map: Two-column contrast: overused framings on one side, the concrete data and modeling constraints that actually enable biological representations on the other. | components: Overused: virtual cell; Overused: world model; Overused: multimodal / lab-in-the-loop; Required: temporal data; Required: interventional data; Required: relevant cell types; Required: metadata; Required: multimodal regularization | edges: Overused: virtual cell -> Required: interventional data; Overused: world model -> Required: temporal data; Overused: multimodal / lab-in-the-loop -> Required: multimodal regularization; Required: relevant cell types -> meaningful representation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_overused-vocabulary-obscures-the-real-repr
BLUEPRINT_CLUSTER_ID: from-demos-to-infrastructure
SOURCE_REFS: SRC-003, SRC-001
APPROVED_SOURCE_LABELS: SRC-003, SRC-001
VISUAL_ROLE: tradeoff_map: Two-column contrast: overused framings on one side, the concrete data and modeling constraints that actually enable biological representations on the other. | components: Overused: virtual cell; Overused: world model; Overused: multimodal / lab-in-the-loop; Required: temporal data; Required: interventional data; Required: relevant cell types; Required: metadata; Required: multimodal regularization | edges: Overused: virtual cell -> Required: interventional data; Overused: world model -> Required: temporal data; Overused: multimodal / lab-in-the-loop -> Required: multimodal regularization; Required: relevant cell types -> meaningful representation
NARRATION_BEAT: The panel on core ingredients for meaningful biological representations pushes back on hype vocabulary — 'virtual cell', 'world model', 'multimodal', and 'lab in the loop' — arguing these terms are often invoked without the substrate that would make them real. Their constructive claim is that genuine representation learning depends on temporal and interventional data, the right cell types, careful metadata, and multimodal regularization, not on naming a system a world model.
FIGURE_NEED: tradeoff_map: Two-column contrast: overused framings on one side, the concrete data and modeling constraints that actually enable biological representations on the other. | components: Overused: virtual cell; Overused: world model; Overused: multimodal / lab-in-the-loop; Required: temporal data; Required: interventional data; Required: relevant cell types; Required: metadata; Required: multimodal regularization | edges: Overused: virtual cell -> Required: interventional data; Overused: world model -> Required: temporal data; Overused: multimodal / lab-in-the-loop -> Required: multimodal regularization; Required: relevant cell types -> meaningful representation
SPEAKER_NOTES: The panel on core ingredients for meaningful biological representations pushes back on hype vocabulary — 'virtual cell', 'world model', 'multimodal', and 'lab in the loop' — arguing these terms are often invoked without the substrate that would make them real. Their constructive claim is that genuine representation learning depends on temporal and interventional data, the right cell types, careful metadata, and multimodal regularization, not on naming a system a world model.
-->

---

## Slide 6: The SBDD funnel: 120,000 molecules, one weak binder

- Show the cross-domain proxy-metric failure mode anchored by the SBDD funnel and confounded benchmarks.
- Evidence: SRC-004
- Visual: mechanism_pipeline: A narrowing funnel from generation to wet-lab outcome, annotating each attrition stage of the SBDD stress test. | components: Six public SBDD models; Three antibiotic targets; 120,000 generated molecules; ~99% computational filtering; 47 compounds purchased; Wet-lab binding assay; 1 weak binder/inhibitor @ 100 µM | data: 120,000 generated; ~99% filtered; 47 bought; 1 weak hit @ 100 µM | edges: 120,000 generated -> ~99% filtered; ~99% filtered -> 47 purchased; 47 purchased -> 1 weak binder @ 100 µM

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_the-sbdd-funnel-120-000-molecules-one-weak
BLUEPRINT_CLUSTER_ID: validation-bottleneck
SOURCE_REFS: SRC-004
APPROVED_SOURCE_LABELS: SRC-004
VISUAL_ROLE: mechanism_pipeline: A narrowing funnel from generation to wet-lab outcome, annotating each attrition stage of the SBDD stress test. | components: Six public SBDD models; Three antibiotic targets; 120,000 generated molecules; ~99% computational filtering; 47 compounds purchased; Wet-lab binding assay; 1 weak binder/inhibitor @ 100 µM | data: 120,000 generated; ~99% filtered; 47 bought; 1 weak hit @ 100 µM | edges: 120,000 generated -> ~99% filtered; ~99% filtered -> 47 purchased; 47 purchased -> 1 weak binder @ 100 µM
NARRATION_BEAT: The Experimental Assessments of Structure-Based Drug Design study ran six public SBDD models across three antibiotic targets, generating 120,000 molecules, filtering roughly 99%, and physically purchasing 47 compounds. After assay, only a single weak binder/inhibitor at 100 micromolar emerged — a funnel that exposes the gap between sampling capacity and scientific yield.
FIGURE_NEED: mechanism_pipeline: A narrowing funnel from generation to wet-lab outcome, annotating each attrition stage of the SBDD stress test. | components: Six public SBDD models; Three antibiotic targets; 120,000 generated molecules; ~99% computational filtering; 47 compounds purchased; Wet-lab binding assay; 1 weak binder/inhibitor @ 100 µM | data: 120,000 generated; ~99% filtered; 47 bought; 1 weak hit @ 100 µM | edges: 120,000 generated -> ~99% filtered; ~99% filtered -> 47 purchased; 47 purchased -> 1 weak binder @ 100 µM
SPEAKER_NOTES: The Experimental Assessments of Structure-Based Drug Design study ran six public SBDD models across three antibiotic targets, generating 120,000 molecules, filtering roughly 99%, and physically purchasing 47 compounds. After assay, only a single weak binder/inhibitor at 100 micromolar emerged — a funnel that exposes the gap between sampling capacity and scientific yield.
-->

---

## Slide 7: Bioimaging benchmarks reward shortcuts, not biology

- Show the cross-domain proxy-metric failure mode anchored by the SBDD funnel and confounded benchmarks.
- Evidence: SRC-005, SRC-004
- Visual: comparison_matrix: Matrix of trivial encoders versus claimed-meaningful encoders against a bioimaging benchmark, showing near-overlapping scores. | components: Untrained ViT; Single untrained conv layer; Geometry-only embedding; Cell-count-only embedding; Trained representation model; Bioimaging benchmark task; Biological-meaning criterion | data: Trivial baselines: nontrivial performance; Benchmark cannot separate trivial vs meaningful | edges: Untrained ViT -> nontrivial benchmark score; Cell-count-only embedding -> nontrivial benchmark score; Benchmark score -> not biological meaning

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_bioimaging-benchmarks-reward-shortcuts-not
BLUEPRINT_CLUSTER_ID: validation-bottleneck
SOURCE_REFS: SRC-005, SRC-004
APPROVED_SOURCE_LABELS: SRC-005, SRC-004
VISUAL_ROLE: comparison_matrix: Matrix of trivial encoders versus claimed-meaningful encoders against a bioimaging benchmark, showing near-overlapping scores. | components: Untrained ViT; Single untrained conv layer; Geometry-only embedding; Cell-count-only embedding; Trained representation model; Bioimaging benchmark task; Biological-meaning criterion | data: Trivial baselines: nontrivial performance; Benchmark cannot separate trivial vs meaningful | edges: Untrained ViT -> nontrivial benchmark score; Cell-count-only embedding -> nontrivial benchmark score; Benchmark score -> not biological meaning
NARRATION_BEAT: The Pitfalls of Representation Learning for Bioimaging study shows that untrained Vision Transformers, a single untrained convolutional layer, geometry-only embeddings, and even cell-count-only embeddings can all achieve nontrivial performance on standard evaluations. When trivial baselines clear the bar, leaderboard position stops being evidence of learned biology.
FIGURE_NEED: comparison_matrix: Matrix of trivial encoders versus claimed-meaningful encoders against a bioimaging benchmark, showing near-overlapping scores. | components: Untrained ViT; Single untrained conv layer; Geometry-only embedding; Cell-count-only embedding; Trained representation model; Bioimaging benchmark task; Biological-meaning criterion | data: Trivial baselines: nontrivial performance; Benchmark cannot separate trivial vs meaningful | edges: Untrained ViT -> nontrivial benchmark score; Cell-count-only embedding -> nontrivial benchmark score; Benchmark score -> not biological meaning
SPEAKER_NOTES: The Pitfalls of Representation Learning for Bioimaging study shows that untrained Vision Transformers, a single untrained convolutional layer, geometry-only embeddings, and even cell-count-only embeddings can all achieve nontrivial performance on standard evaluations. When trivial baselines clear the bar, leaderboard position stops being evidence of learned biology.
-->

---

## Slide 8: When the metric choice flips the conclusion

- Show the cross-domain proxy-metric failure mode anchored by the SBDD funnel and confounded benchmarks.
- Evidence: SRC-006, SRC-007
- Visual: tradeoff_map: Two panels showing how metric/scaling choices reorder perturbation models and how recipe confounds reorder remote-sensing FM tables. | components: Perturbation Discrimination Score; L1 / L2 / cosine distance; Feature scaling; MSE / correlation baselines; RS foundation-model result table; Patch size / image size / channels; Pretraining data / pseudo-labels; Standardized recipe / controlled compute | data: Conclusions flip with distance metric; Rankings flip with scaling; 7+ confounds in RS tables | edges: Distance metric choice -> ranking reversal; Scaling choice -> ranking reversal; Recipe confounds -> unfair RS comparison; Standardized recipe -> comparable RS scores

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_when-the-metric-choice-flips-the-conclusio
BLUEPRINT_CLUSTER_ID: validation-bottleneck
SOURCE_REFS: SRC-006, SRC-007
APPROVED_SOURCE_LABELS: SRC-006, SRC-007
VISUAL_ROLE: tradeoff_map: Two panels showing how metric/scaling choices reorder perturbation models and how recipe confounds reorder remote-sensing FM tables. | components: Perturbation Discrimination Score; L1 / L2 / cosine distance; Feature scaling; MSE / correlation baselines; RS foundation-model result table; Patch size / image size / channels; Pretraining data / pseudo-labels; Standardized recipe / controlled compute | data: Conclusions flip with distance metric; Rankings flip with scaling; 7+ confounds in RS tables | edges: Distance metric choice -> ranking reversal; Scaling choice -> ranking reversal; Recipe confounds -> unfair RS comparison; Standardized recipe -> comparable RS scores
NARRATION_BEAT: The study of the Perturbation Discrimination Score shows it captures gene-perturbation failure modes that MSE and correlation miss — yet its conclusions can flip depending on whether distance is L1, L2, or cosine, and on how features are scaled. A metric designed to be more faithful is itself fragile to its own hyperparameters.
FIGURE_NEED: tradeoff_map: Two panels showing how metric/scaling choices reorder perturbation models and how recipe confounds reorder remote-sensing FM tables. | components: Perturbation Discrimination Score; L1 / L2 / cosine distance; Feature scaling; MSE / correlation baselines; RS foundation-model result table; Patch size / image size / channels; Pretraining data / pseudo-labels; Standardized recipe / controlled compute | data: Conclusions flip with distance metric; Rankings flip with scaling; 7+ confounds in RS tables | edges: Distance metric choice -> ranking reversal; Scaling choice -> ranking reversal; Recipe confounds -> unfair RS comparison; Standardized recipe -> comparable RS scores
SPEAKER_NOTES: The study of the Perturbation Discrimination Score shows it captures gene-perturbation failure modes that MSE and correlation miss — yet its conclusions can flip depending on whether distance is L1, L2, or cosine, and on how features are scaled. A metric designed to be more faithful is itself fragile to its own hyperparameters.
-->

---

## Slide 9: Foundation-model hype meets modest, gated gains

- Show the cross-domain proxy-metric failure mode anchored by the SBDD funnel and confounded benchmarks.
- Evidence: SRC-008, SRC-009
- Visual: comparison_matrix: Domain-by-domain matrix contrasting foundation-model claims with controlled baselines that match or exceed them. | components: Genomic FM (tokenizer-gated); MethylProphet (no methylation input); EEG FM; Classical EEG decoder; Time-series FM; Context-parroting baseline; Data-scarce regime; Controlled-baseline criterion | data: Genomic FM gains: modest, tokenizer-gated; EEG FM ≤ classical decoder (data-scarce); Context parroting > time-series FM (many systems) | edges: Genomic FM -> modest gain over baseline; EEG FM -> not better than classical decoder; Context parroting -> beats time-series FM; Controlled baseline -> deflates FM hype

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_foundation-model-hype-meets-modest-gated-g
BLUEPRINT_CLUSTER_ID: validation-bottleneck
SOURCE_REFS: SRC-008, SRC-009
APPROVED_SOURCE_LABELS: SRC-008, SRC-009
VISUAL_ROLE: comparison_matrix: Domain-by-domain matrix contrasting foundation-model claims with controlled baselines that match or exceed them. | components: Genomic FM (tokenizer-gated); MethylProphet (no methylation input); EEG FM; Classical EEG decoder; Time-series FM; Context-parroting baseline; Data-scarce regime; Controlled-baseline criterion | data: Genomic FM gains: modest, tokenizer-gated; EEG FM ≤ classical decoder (data-scarce); Context parroting > time-series FM (many systems) | edges: Genomic FM -> modest gain over baseline; EEG FM -> not better than classical decoder; Context parroting -> beats time-series FM; Controlled baseline -> deflates FM hype
NARRATION_BEAT: Vishniakov, Viswanathan, Medvedev, Kanithi, Pimentel and Rajan's MethylProphet predicts genome-wide DNA methylation without methylation input, illustrating a broader pattern: genomic foundation-model gains are often modest and gated by tokenizer choices rather than by representational depth, and context parroting can outperform time-series FMs on many dynamical systems.
FIGURE_NEED: comparison_matrix: Domain-by-domain matrix contrasting foundation-model claims with controlled baselines that match or exceed them. | components: Genomic FM (tokenizer-gated); MethylProphet (no methylation input); EEG FM; Classical EEG decoder; Time-series FM; Context-parroting baseline; Data-scarce regime; Controlled-baseline criterion | data: Genomic FM gains: modest, tokenizer-gated; EEG FM ≤ classical decoder (data-scarce); Context parroting > time-series FM (many systems) | edges: Genomic FM -> modest gain over baseline; EEG FM -> not better than classical decoder; Context parroting -> beats time-series FM; Controlled baseline -> deflates FM hype
SPEAKER_NOTES: Vishniakov, Viswanathan, Medvedev, Kanithi, Pimentel and Rajan's MethylProphet predicts genome-wide DNA methylation without methylation input, illustrating a broader pattern: genomic foundation-model gains are often modest and gated by tokenizer choices rather than by representational depth, and context parroting can outperform time-series FMs on many dynamical systems.
-->

---

## Slide 10: Protein representations move from sequences to substructure

- Use the densest evidence cluster to show the move toward domain-structured, validation-aware biomolecular workflows.
- Evidence: SRC-010, SRC-011, SRC-012
- Visual: comparison_matrix: Three representation strategies vs the biological structure they encode (modules, local geometry, instance specificity) | components: Generic PLM embedding; Magneton substructure encoder; Force-field embedding; ProteinTTT adaptation; Domains/motifs; Local pKa/chemical shift; Enzyme/GO function | data: 530K SwissProt proteins; 1.5M InterPro/DSSP annotations | edges: Magneton -> domains/motifs; Force-field embedding -> local pKa/chemical shift; ProteinTTT -> instance-specific adaptation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_protein-representations-move-from-sequence
BLUEPRINT_CLUSTER_ID: biomolecular-workflows
SOURCE_REFS: SRC-010, SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-010, SRC-011, SRC-012
VISUAL_ROLE: comparison_matrix: Three representation strategies vs the biological structure they encode (modules, local geometry, instance specificity) | components: Generic PLM embedding; Magneton substructure encoder; Force-field embedding; ProteinTTT adaptation; Domains/motifs; Local pKa/chemical shift; Enzyme/GO function | data: 530K SwissProt proteins; 1.5M InterPro/DSSP annotations | edges: Magneton -> domains/motifs; Force-field embedding -> local pKa/chemical shift; ProteinTTT -> instance-specific adaptation
NARRATION_BEAT: Calef, Liang, Kellis and Zitnik argue in 'Greater than the Sum of Its Parts' that protein encoders should be built around substructure: Magneton learns domain-, motif-, and secondary-structure-aware representations, trained over hundreds of thousands of SwissProt proteins with InterPro and DSSP annotations, improving enzyme-commission and GO function prediction. The poster on machine-learning force-field embeddings pushes the same logic to the local biochemical scale, representing protein microenvironments well enough to outperform sequence and physics baselines on pKa and chemical-shift prediction, with physically meaningful aromatic ring-distance and orientation behavior.
FIGURE_NEED: comparison_matrix: Three representation strategies vs the biological structure they encode (modules, local geometry, instance specificity) | components: Generic PLM embedding; Magneton substructure encoder; Force-field embedding; ProteinTTT adaptation; Domains/motifs; Local pKa/chemical shift; Enzyme/GO function | data: 530K SwissProt proteins; 1.5M InterPro/DSSP annotations | edges: Magneton -> domains/motifs; Force-field embedding -> local pKa/chemical shift; ProteinTTT -> instance-specific adaptation
SPEAKER_NOTES: Calef, Liang, Kellis and Zitnik argue in 'Greater than the Sum of Its Parts' that protein encoders should be built around substructure: Magneton learns domain-, motif-, and secondary-structure-aware representations, trained over hundreds of thousands of SwissProt proteins with InterPro and DSSP annotations, improving enzyme-commission and GO function prediction. The poster on machine-learning force-field embeddings pushes the same logic to the local biochemical scale, representing protein microenvironments well enough to outperform sequence and physics baselines on pKa and chemical-shift prediction, with physically meaningful aromatic ring-distance and orientation behavior.
-->

---

## Slide 11: Protein dynamics and large-complex prediction become tractable

- Use the densest evidence cluster to show the move toward domain-structured, validation-aware biomolecular workflows.
- Evidence: SRC-013, SRC-014
- Visual: mechanism_pipeline: Pipeline from sequence to dynamics and large-complex structure, with efficiency interventions highlighted | components: Protein foundation model; Learned collective variables; ATOM neural operator; MD trajectory rollout; HierAFold hierarchical refinement; Pairmixer attention; Large complex structure | edges: ATOM -> accelerated MD rollout; HierAFold -> reduced memory for large complexes; Pairmixer -> faster representation inference

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_protein-dynamics-and-large-complex-predict
BLUEPRINT_CLUSTER_ID: biomolecular-workflows
SOURCE_REFS: SRC-013, SRC-014
APPROVED_SOURCE_LABELS: SRC-013, SRC-014
VISUAL_ROLE: mechanism_pipeline: Pipeline from sequence to dynamics and large-complex structure, with efficiency interventions highlighted | components: Protein foundation model; Learned collective variables; ATOM neural operator; MD trajectory rollout; HierAFold hierarchical refinement; Pairmixer attention; Large complex structure | edges: ATOM -> accelerated MD rollout; HierAFold -> reduced memory for large complexes; Pairmixer -> faster representation inference
NARRATION_BEAT: Shoghi, Liu, Shen and colleagues present ATOM, a pretrained neural operator for multitask molecular dynamics, part of a dense dynamics frontier — BioEmu-CV, BioMD, STAR-MD, MarS-FM, ProTDyn, and GLDP — targeting collective variables, long-horizon trajectories, unbinding, and thermodynamics. The shift here is from predicting a label to learning a reduced coordinate system for a physical process, which is closer to simulator augmentation than classification.
FIGURE_NEED: mechanism_pipeline: Pipeline from sequence to dynamics and large-complex structure, with efficiency interventions highlighted | components: Protein foundation model; Learned collective variables; ATOM neural operator; MD trajectory rollout; HierAFold hierarchical refinement; Pairmixer attention; Large complex structure | edges: ATOM -> accelerated MD rollout; HierAFold -> reduced memory for large complexes; Pairmixer -> faster representation inference
SPEAKER_NOTES: Shoghi, Liu, Shen and colleagues present ATOM, a pretrained neural operator for multitask molecular dynamics, part of a dense dynamics frontier — BioEmu-CV, BioMD, STAR-MD, MarS-FM, ProTDyn, and GLDP — targeting collective variables, long-horizon trajectories, unbinding, and thermodynamics. The shift here is from predicting a label to learning a reduced coordinate system for a physical process, which is closer to simulator augmentation than classification.
-->

---

## Slide 12: Generative molecular design becomes constrained, synthesis-aware

- Use the densest evidence cluster to show the move toward domain-structured, validation-aware biomolecular workflows.
- Evidence: SRC-015, SRC-016, SRC-017
- Visual: mechanism_pipeline: Constrained generative pipeline coupling synthesizability, fragment screening, and structural priors | components: SynGA genetic search; Synthesizability filter; Fragment-based screening; Multimodal protein-molecule encoder; RNA joint diffusion; RoseTTAFold2NA prior; Validated candidate set | edges: SynGA -> synthesizable candidates; Fragment screening -> binding prediction; RoseTTAFold2NA prior -> RNA seq-structure co-design

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_generative-molecular-design-becomes-constr
BLUEPRINT_CLUSTER_ID: biomolecular-workflows
SOURCE_REFS: SRC-015, SRC-016, SRC-017
APPROVED_SOURCE_LABELS: SRC-015, SRC-016, SRC-017
VISUAL_ROLE: mechanism_pipeline: Constrained generative pipeline coupling synthesizability, fragment screening, and structural priors | components: SynGA genetic search; Synthesizability filter; Fragment-based screening; Multimodal protein-molecule encoder; RNA joint diffusion; RoseTTAFold2NA prior; Validated candidate set | edges: SynGA -> synthesizable candidates; Fragment screening -> binding prediction; RoseTTAFold2NA prior -> RNA seq-structure co-design
NARRATION_BEAT: Rekesh, Cretu, Shevchuk and colleagues' SynGA navigates synthesizable molecular spaces by construction, joining a synthesis-aware cluster — SynCoGen, ReaSyn, InVirtuoGen, FragFM, and mCLM — that treats makeability as a generation constraint rather than a post-hoc filter. Tan, Gao, Li and colleagues complement this with a fragment-based screening benchmark for 'drugging the undruggable,' combining multimodal molecular and protein information, network propagation, optimal transport, and OOD adaptation for binding and interaction prediction.
FIGURE_NEED: mechanism_pipeline: Constrained generative pipeline coupling synthesizability, fragment screening, and structural priors | components: SynGA genetic search; Synthesizability filter; Fragment-based screening; Multimodal protein-molecule encoder; RNA joint diffusion; RoseTTAFold2NA prior; Validated candidate set | edges: SynGA -> synthesizable candidates; Fragment screening -> binding prediction; RoseTTAFold2NA prior -> RNA seq-structure co-design
SPEAKER_NOTES: Rekesh, Cretu, Shevchuk and colleagues' SynGA navigates synthesizable molecular spaces by construction, joining a synthesis-aware cluster — SynCoGen, ReaSyn, InVirtuoGen, FragFM, and mCLM — that treats makeability as a generation constraint rather than a post-hoc filter. Tan, Gao, Li and colleagues complement this with a fragment-based screening benchmark for 'drugging the undruggable,' combining multimodal molecular and protein information, network propagation, optimal transport, and OOD adaptation for binding and interaction prediction.
-->

---

## Slide 13: Docking and binding evaluation become validation-aware,

- Use the densest evidence cluster to show the move toward domain-structured, validation-aware biomolecular workflows.
- Evidence: SRC-018, SRC-019
- Visual: evidence_chart: Binding/affinity rigor and biology-informed experimental design as two halves of a validation loop | components: PoseX cross-docking; Physics-based baseline; ADiT/SAIR affinity; SigmaDock SE(3) diffusion; BioBO Bayesian optimization; Conformal guarantees; Perturbation design | data: AI > physics on cross-docking | edges: PoseX -> beats physics baseline; BioBO -> selects next perturbation; Conformal guarantees -> calibrated design

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_docking-and-binding-evaluation-become-vali
BLUEPRINT_CLUSTER_ID: biomolecular-workflows
SOURCE_REFS: SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-018, SRC-019
VISUAL_ROLE: evidence_chart: Binding/affinity rigor and biology-informed experimental design as two halves of a validation loop | components: PoseX cross-docking; Physics-based baseline; ADiT/SAIR affinity; SigmaDock SE(3) diffusion; BioBO Bayesian optimization; Conformal guarantees; Perturbation design | data: AI > physics on cross-docking | edges: PoseX -> beats physics baseline; BioBO -> selects next perturbation; Conformal guarantees -> calibrated design
NARRATION_BEAT: Shi, Zhang, Cai, Miret, Yang and Tang's PoseX shows AI methods outperforming physics-based approaches on protein-ligand cross-docking, alongside SigmaDock's fragment-based SE(3) diffusion docking and ADiT/SAIR, which repurpose AlphaFold3-style diffusion transformers and large datasets for all-atom binding-affinity prediction. The trend is toward rigor: docking and affinity are evaluated under harder, more realistic conditions rather than on favorable in-domain splits.
FIGURE_NEED: evidence_chart: Binding/affinity rigor and biology-informed experimental design as two halves of a validation loop | components: PoseX cross-docking; Physics-based baseline; ADiT/SAIR affinity; SigmaDock SE(3) diffusion; BioBO Bayesian optimization; Conformal guarantees; Perturbation design | data: AI > physics on cross-docking | edges: PoseX -> beats physics baseline; BioBO -> selects next perturbation; Conformal guarantees -> calibrated design
SPEAKER_NOTES: Shi, Zhang, Cai, Miret, Yang and Tang's PoseX shows AI methods outperforming physics-based approaches on protein-ligand cross-docking, alongside SigmaDock's fragment-based SE(3) diffusion docking and ADiT/SAIR, which repurpose AlphaFold3-style diffusion transformers and large datasets for all-atom binding-affinity prediction. The trend is toward rigor: docking and affinity are evaluated under harder, more realistic conditions rather than on favorable in-domain splits.
-->

---

## Slide 14: Single-cell and neuroscience: reasoning benchmarks rise before

- Use the densest evidence cluster to show the move toward domain-structured, validation-aware biomolecular workflows.
- Evidence: SRC-020, SRC-021, SRC-022
- Visual: tradeoff_map: Reasoning/agentic capability on one axis versus causal/cross-domain reliability on the other | components: SC-Arena benchmark; CellAgent multi-agent; BrainGFM foundation model; Knowledge-augmented eval; Perturbation prediction; Batch/platform shift; Mixed scaling effects | edges: SC-Arena -> exposes reasoning gaps; CellAgent -> automates analysis; BrainGFM -> mixed scaling under data scarcity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_single-cell-and-neuroscience-reasoning-ben
BLUEPRINT_CLUSTER_ID: omics-causal-reliability
SOURCE_REFS: SRC-020, SRC-021, SRC-022
APPROVED_SOURCE_LABELS: SRC-020, SRC-021, SRC-022
VISUAL_ROLE: tradeoff_map: Reasoning/agentic capability on one axis versus causal/cross-domain reliability on the other | components: SC-Arena benchmark; CellAgent multi-agent; BrainGFM foundation model; Knowledge-augmented eval; Perturbation prediction; Batch/platform shift; Mixed scaling effects | edges: SC-Arena -> exposes reasoning gaps; CellAgent -> automates analysis; BrainGFM -> mixed scaling under data scarcity
NARRATION_BEAT: Zhao, Jiang, Qin and colleagues introduce SC-Arena, a natural-language benchmark with knowledge-augmented evaluation for single-cell reasoning, while Xiao, Liu, Zheng and colleagues' CellAgent builds an LLM-driven multi-agent framework for natural-language single-cell analysis. The existence of these artifacts signals that the field is no longer satisfied with fragmented numeric metrics — it wants to test whether models reason over cell types, markers, pathways, and perturbations in ways interpretable to biologists.
FIGURE_NEED: tradeoff_map: Reasoning/agentic capability on one axis versus causal/cross-domain reliability on the other | components: SC-Arena benchmark; CellAgent multi-agent; BrainGFM foundation model; Knowledge-augmented eval; Perturbation prediction; Batch/platform shift; Mixed scaling effects | edges: SC-Arena -> exposes reasoning gaps; CellAgent -> automates analysis; BrainGFM -> mixed scaling under data scarcity
SPEAKER_NOTES: Zhao, Jiang, Qin and colleagues introduce SC-Arena, a natural-language benchmark with knowledge-augmented evaluation for single-cell reasoning, while Xiao, Liu, Zheng and colleagues' CellAgent builds an LLM-driven multi-agent framework for natural-language single-cell analysis. The existence of these artifacts signals that the field is no longer satisfied with fragmented numeric metrics — it wants to test whether models reason over cell types, markers, pathways, and perturbations in ways interpretable to biologists.
-->

---

## Slide 15: From energies to operators: learning the objects physics computes

- Demonstrate that physically meaningful objects and function-space operators determine out-of-distribution survival.
- Evidence: SRC-023, SRC-024
- Visual: mechanism_pipeline: Pipeline showing prediction targets descending the electronic-structure stack from scalar energies to Hamiltonians, densities, and TDDFT wavefunctions. | components: Scalar energies/forces; Hamiltonian matrices; Electron-density field (function-centric GNN); TDDFT wavefunction coefficients (OrbEvo); Equivariant graph transformer; External-field conditioning; DistMLIP / MatRIS / NextHAM / OXtal / PRDNet | data: OrbEvo trained on QM9 and MD17; Targets: densities, Hamiltonians, wavefunctions | edges: Scalar energies -> Hamiltonian matrices; Hamiltonian matrices -> Electron-density field; Electron-density field -> TDDFT wavefunction coefficients; External-field conditioning -> Equivariant graph transformer

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_from-energies-to-operators-learning-the-ob
BLUEPRINT_CLUSTER_ID: priors-physics-materials
SOURCE_REFS: SRC-023, SRC-024
APPROVED_SOURCE_LABELS: SRC-023, SRC-024
VISUAL_ROLE: mechanism_pipeline: Pipeline showing prediction targets descending the electronic-structure stack from scalar energies to Hamiltonians, densities, and TDDFT wavefunctions. | components: Scalar energies/forces; Hamiltonian matrices; Electron-density field (function-centric GNN); TDDFT wavefunction coefficients (OrbEvo); Equivariant graph transformer; External-field conditioning; DistMLIP / MatRIS / NextHAM / OXtal / PRDNet | data: OrbEvo trained on QM9 and MD17; Targets: densities, Hamiltonians, wavefunctions | edges: Scalar energies -> Hamiltonian matrices; Hamiltonian matrices -> Electron-density field; Electron-density field -> TDDFT wavefunction coefficients; External-field conditioning -> Equivariant graph transformer
NARRATION_BEAT: Zhou, Hu, Jia and colleagues frame a function-centric graph neural network that predicts electron densities as fields rather than reducing structure to scalar energies, and the surrounding cluster—DistMLIP, MatRIS, NextHAM, OXtal, PRDNet, SpatialRead—pushes the same agenda from interatomic potentials down to Hamiltonians and crystals. The unifying move is that the prediction target itself becomes a physically grounded object, so errors are measured against quantities DFT actually computes rather than a downstream proxy.
FIGURE_NEED: mechanism_pipeline: Pipeline showing prediction targets descending the electronic-structure stack from scalar energies to Hamiltonians, densities, and TDDFT wavefunctions. | components: Scalar energies/forces; Hamiltonian matrices; Electron-density field (function-centric GNN); TDDFT wavefunction coefficients (OrbEvo); Equivariant graph transformer; External-field conditioning; DistMLIP / MatRIS / NextHAM / OXtal / PRDNet | data: OrbEvo trained on QM9 and MD17; Targets: densities, Hamiltonians, wavefunctions | edges: Scalar energies -> Hamiltonian matrices; Hamiltonian matrices -> Electron-density field; Electron-density field -> TDDFT wavefunction coefficients; External-field conditioning -> Equivariant graph transformer
SPEAKER_NOTES: Zhou, Hu, Jia and colleagues frame a function-centric graph neural network that predicts electron densities as fields rather than reducing structure to scalar energies, and the surrounding cluster—DistMLIP, MatRIS, NextHAM, OXtal, PRDNet, SpatialRead—pushes the same agenda from interatomic potentials down to Hamiltonians and crystals. The unifying move is that the prediction target itself becomes a physically grounded object, so errors are measured against quantities DFT actually computes rather than a downstream proxy.
-->

---

## Slide 16: Hamiltonian pretraining as transferable electronic-structure prior

- Demonstrate that physically meaningful objects and function-space operators determine out-of-distribution survival.
- Evidence: SRC-025, SRC-023
- Visual: architecture: Pretraining diagram contrasting energy/force supervision with Hamiltonian-matrix supervision feeding element embeddings and generalization. | components: DFT orbital-interaction corpus (petabyte-scale); Energy/force supervision (baseline); Hamiltonian-matrix supervision (HELM); Element embedding layer; NABLA-DFT evaluation; Out-of-domain generalization test | data: Petabyte-scale orbital-interaction data; Finer-grained element embeddings on NABLA-DFT | edges: DFT orbital-interaction corpus -> Hamiltonian-matrix supervision (HELM); Hamiltonian-matrix supervision (HELM) -> Element embedding layer; Element embedding layer -> Out-of-domain generalization test

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_hamiltonian-pretraining-as-transferable-el
BLUEPRINT_CLUSTER_ID: priors-physics-materials
SOURCE_REFS: SRC-025, SRC-023
APPROVED_SOURCE_LABELS: SRC-025, SRC-023
VISUAL_ROLE: architecture: Pretraining diagram contrasting energy/force supervision with Hamiltonian-matrix supervision feeding element embeddings and generalization. | components: DFT orbital-interaction corpus (petabyte-scale); Energy/force supervision (baseline); Hamiltonian-matrix supervision (HELM); Element embedding layer; NABLA-DFT evaluation; Out-of-domain generalization test | data: Petabyte-scale orbital-interaction data; Finer-grained element embeddings on NABLA-DFT | edges: DFT orbital-interaction corpus -> Hamiltonian-matrix supervision (HELM); Hamiltonian-matrix supervision (HELM) -> Element embedding layer; Element embedding layer -> Out-of-domain generalization test
NARRATION_BEAT: HELM—Hamiltonian Trained Electronic Structure Learning for Molecules—trains directly on Hamiltonian matrices instead of only energies and forces, exploiting the petabyte-scale orbital-interaction signal latent in DFT data. The argument is that the operator carries richer physical structure than its scalar reductions, so the pretraining objective itself encodes a prior about how orbitals interact.
FIGURE_NEED: architecture: Pretraining diagram contrasting energy/force supervision with Hamiltonian-matrix supervision feeding element embeddings and generalization. | components: DFT orbital-interaction corpus (petabyte-scale); Energy/force supervision (baseline); Hamiltonian-matrix supervision (HELM); Element embedding layer; NABLA-DFT evaluation; Out-of-domain generalization test | data: Petabyte-scale orbital-interaction data; Finer-grained element embeddings on NABLA-DFT | edges: DFT orbital-interaction corpus -> Hamiltonian-matrix supervision (HELM); Hamiltonian-matrix supervision (HELM) -> Element embedding layer; Element embedding layer -> Out-of-domain generalization test
SPEAKER_NOTES: HELM—Hamiltonian Trained Electronic Structure Learning for Molecules—trains directly on Hamiltonian matrices instead of only energies and forces, exploiting the petabyte-scale orbital-interaction signal latent in DFT data. The argument is that the operator carries richer physical structure than its scalar reductions, so the pretraining objective itself encodes a prior about how orbitals interact.
-->

---

## Slide 17: Neural operators in function space beat residual-loss PINNs OOD

- Demonstrate that physically meaningful objects and function-space operators determine out-of-distribution survival.
- Evidence: SRC-026, SRC-027
- Visual: comparison_matrix: Matrix comparing PINN residual-loss approach versus function-space neural operators across geometry, stability, resolution, and OOD survival. | components: PINN residual loss; Neural operator (function-space map); Adaptive Mamba Neural Operator; Tucker-FNO / RNO / DRIFT-Net; Turbulence / large-scale dynamics; Arbitrary-resolution evaluation; Error-guarantee axis (SCaSML) | data: PINNs strong on inverse/sparse, weak on turbulence; Operators: data efficiency + arbitrary resolution | edges: PINN residual loss -> fails under turbulence/instability; Neural operator (function-space map) -> arbitrary-resolution evaluation; Adaptive Mamba Neural Operator -> stability + geometry generalization

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_neural-operators-in-function-space-beat-re
BLUEPRINT_CLUSTER_ID: priors-physics-materials
SOURCE_REFS: SRC-026, SRC-027
APPROVED_SOURCE_LABELS: SRC-026, SRC-027
VISUAL_ROLE: comparison_matrix: Matrix comparing PINN residual-loss approach versus function-space neural operators across geometry, stability, resolution, and OOD survival. | components: PINN residual loss; Neural operator (function-space map); Adaptive Mamba Neural Operator; Tucker-FNO / RNO / DRIFT-Net; Turbulence / large-scale dynamics; Arbitrary-resolution evaluation; Error-guarantee axis (SCaSML) | data: PINNs strong on inverse/sparse, weak on turbulence; Operators: data efficiency + arbitrary resolution | edges: PINN residual loss -> fails under turbulence/instability; Neural operator (function-space map) -> arbitrary-resolution evaluation; Adaptive Mamba Neural Operator -> stability + geometry generalization
NARRATION_BEAT: Workshop speakers on AI for PDEs beyond PINNs argue that physics-informed residual losses remain useful for inverse problems and sparse sensing, but struggle in turbulence, large-scale dynamics, and unstable optimization. The reframing is structural: neural operators learn maps between function spaces, so the inductive bias lives in the operator class rather than in a soft penalty added to a loss.
FIGURE_NEED: comparison_matrix: Matrix comparing PINN residual-loss approach versus function-space neural operators across geometry, stability, resolution, and OOD survival. | components: PINN residual loss; Neural operator (function-space map); Adaptive Mamba Neural Operator; Tucker-FNO / RNO / DRIFT-Net; Turbulence / large-scale dynamics; Arbitrary-resolution evaluation; Error-guarantee axis (SCaSML) | data: PINNs strong on inverse/sparse, weak on turbulence; Operators: data efficiency + arbitrary resolution | edges: PINN residual loss -> fails under turbulence/instability; Neural operator (function-space map) -> arbitrary-resolution evaluation; Adaptive Mamba Neural Operator -> stability + geometry generalization
SPEAKER_NOTES: Workshop speakers on AI for PDEs beyond PINNs argue that physics-informed residual losses remain useful for inverse problems and sparse sensing, but struggle in turbulence, large-scale dynamics, and unstable optimization. The reframing is structural: neural operators learn maps between function spaces, so the inductive bias lives in the operator class rather than in a soft penalty added to a loss.
-->

---

## Slide 18: Reasoning benchmarks and agentic search expose the prior gap

- Demonstrate that physically meaningful objects and function-space operators determine out-of-distribution survival.
- Evidence: SRC-028, SRC-029
- Visual: tradeoff_map: Map placing reasoning benchmarks and agentic search systems along axes of physical-prior strength versus out-of-distribution reliability. | components: CMPhysBench (reasoning diagnostic); PRISM-Physics / LeanPhysBench / ChemEval; LLEMA (LLM evolutionary search, 14 tasks); PRO-MOF (hierarchical RL); MoMa (modular property optimization); Universal atomistic reward; Proxy-metric-only baseline | data: LLEMA: 14 multi-objective tasks; Benchmarks expose LLM capability gaps | edges: CMPhysBench -> reveals LLM reasoning gap; Universal atomistic reward -> PRO-MOF search constraint; LLEMA -> physically grounded candidate proposals; Proxy-metric-only baseline -> poor OOD survival

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_reasoning-benchmarks-and-agentic-search-ex
BLUEPRINT_CLUSTER_ID: priors-physics-materials
SOURCE_REFS: SRC-028, SRC-029
APPROVED_SOURCE_LABELS: SRC-028, SRC-029
VISUAL_ROLE: tradeoff_map: Map placing reasoning benchmarks and agentic search systems along axes of physical-prior strength versus out-of-distribution reliability. | components: CMPhysBench (reasoning diagnostic); PRISM-Physics / LeanPhysBench / ChemEval; LLEMA (LLM evolutionary search, 14 tasks); PRO-MOF (hierarchical RL); MoMa (modular property optimization); Universal atomistic reward; Proxy-metric-only baseline | data: LLEMA: 14 multi-objective tasks; Benchmarks expose LLM capability gaps | edges: CMPhysBench -> reveals LLM reasoning gap; Universal atomistic reward -> PRO-MOF search constraint; LLEMA -> physically grounded candidate proposals; Proxy-metric-only baseline -> poor OOD survival
NARRATION_BEAT: Wang, Huang, Li and colleagues introduce CMPhysBench for condensed matter physics, and across CMT-Benchmark, PRISM-Physics, LeanPhysBench, ChemEval, MolecularIQ and CatalystBench the verdict is consistent: physics and chemistry reasoning benchmarks repeatedly expose gaps in LLM capability rather than confirming mastery. These are diagnostic artifacts—they exist to reveal where plausible reasoning diverges from physical correctness.
FIGURE_NEED: tradeoff_map: Map placing reasoning benchmarks and agentic search systems along axes of physical-prior strength versus out-of-distribution reliability. | components: CMPhysBench (reasoning diagnostic); PRISM-Physics / LeanPhysBench / ChemEval; LLEMA (LLM evolutionary search, 14 tasks); PRO-MOF (hierarchical RL); MoMa (modular property optimization); Universal atomistic reward; Proxy-metric-only baseline | data: LLEMA: 14 multi-objective tasks; Benchmarks expose LLM capability gaps | edges: CMPhysBench -> reveals LLM reasoning gap; Universal atomistic reward -> PRO-MOF search constraint; LLEMA -> physically grounded candidate proposals; Proxy-metric-only baseline -> poor OOD survival
SPEAKER_NOTES: Wang, Huang, Li and colleagues introduce CMPhysBench for condensed matter physics, and across CMT-Benchmark, PRISM-Physics, LeanPhysBench, ChemEval, MolecularIQ and CatalystBench the verdict is consistent: physics and chemistry reasoning benchmarks repeatedly expose gaps in LLM capability rather than confirming mastery. These are diagnostic artifacts—they exist to reveal where plausible reasoning diverges from physical correctness.
-->

---

## Slide 19: A certificate of trust: task-aware OOD for scientific AI

- Frame operational AI through uncertainty, spectral fidelity, OOD certificates, and local semantics.
- Evidence: SRC-030, SRC-031
- Visual: mechanism_pipeline: Input and model prediction feed a diffusion model over the joint distribution; the joint likelihood becomes a reliability certificate compared against true error. | components: PDE/weather input; Forward model prediction; Joint diffusion density p(x,y); Pair likelihood score; Reliability certificate; Measured prediction error | data: Certificate correlates with error across wave + weather task | edges: Input + prediction -> Joint diffusion density; Joint diffusion density -> Pair likelihood score; Pair likelihood score -> Reliability certificate; Reliability certificate -> tracks measured prediction error

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_a-certificate-of-trust-task-aware-ood-for
BLUEPRINT_CLUSTER_ID: earth-deployment-grade
SOURCE_REFS: SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-030, SRC-031
VISUAL_ROLE: mechanism_pipeline: Input and model prediction feed a diffusion model over the joint distribution; the joint likelihood becomes a reliability certificate compared against true error. | components: PDE/weather input; Forward model prediction; Joint diffusion density p(x,y); Pair likelihood score; Reliability certificate; Measured prediction error | data: Certificate correlates with error across wave + weather task | edges: Input + prediction -> Joint diffusion density; Joint diffusion density -> Pair likelihood score; Pair likelihood score -> Reliability certificate; Reliability certificate -> tracks measured prediction error
NARRATION_BEAT: The 'Towards a Certificate of Trust' work reframes OOD detection for scientific AI: instead of asking whether an input alone looks unfamiliar, it trains a diffusion model over the joint distribution of PDE and weather input–output pairs, then uses the likelihood of a given input–prediction pair as a task-aware certificate. The key result is that this joint likelihood correlates with prediction error across wave and weather settings, so a low-likelihood pair is a calibrated warning that the model's own output is untrustworthy.
FIGURE_NEED: mechanism_pipeline: Input and model prediction feed a diffusion model over the joint distribution; the joint likelihood becomes a reliability certificate compared against true error. | components: PDE/weather input; Forward model prediction; Joint diffusion density p(x,y); Pair likelihood score; Reliability certificate; Measured prediction error | data: Certificate correlates with error across wave + weather task | edges: Input + prediction -> Joint diffusion density; Joint diffusion density -> Pair likelihood score; Pair likelihood score -> Reliability certificate; Reliability certificate -> tracks measured prediction error
SPEAKER_NOTES: The 'Towards a Certificate of Trust' work reframes OOD detection for scientific AI: instead of asking whether an input alone looks unfamiliar, it trains a diffusion model over the joint distribution of PDE and weather input–output pairs, then uses the likelihood of a given input–prediction pair as a task-aware certificate. The key result is that this joint likelihood correlates with prediction error across wave and weather settings, so a low-likelihood pair is a calibrated warning that the model's own output is untrustworthy.
-->

---

## Slide 20: Zero-shot super-resolution is OOD inference, not free

- Frame operational AI through uncertainty, spectral fidelity, OOD certificates, and local semantics.
- Evidence: SRC-031, SRC-030
- Visual: tradeoff_map: Spectral support of training resolution vs deployment resolution, showing aliasing zone where zero-shot SR fails and multi-resolution training closes the gap. | components: Low-res training grid; High-res query grid; Nyquist cutoff frequency; Aliasing / unrecoverable band; Zero-shot SR claim; Multi-resolution training; OOD inference regime | data: Frequencies above training Nyquist are unrecoverable; Multi-res training improves cross-resolution consistency | edges: High-res query grid -> exceeds Nyquist cutoff; Exceeds Nyquist cutoff -> Aliasing / OOD inference regime; Multi-resolution training -> recovers cross-resolution consistency; Zero-shot SR claim -> fails under aliasing band

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_zero-shot-super-resolution-is-ood-inferenc
BLUEPRINT_CLUSTER_ID: earth-deployment-grade
SOURCE_REFS: SRC-031, SRC-030
APPROVED_SOURCE_LABELS: SRC-031, SRC-030
VISUAL_ROLE: tradeoff_map: Spectral support of training resolution vs deployment resolution, showing aliasing zone where zero-shot SR fails and multi-resolution training closes the gap. | components: Low-res training grid; High-res query grid; Nyquist cutoff frequency; Aliasing / unrecoverable band; Zero-shot SR claim; Multi-resolution training; OOD inference regime | data: Frequencies above training Nyquist are unrecoverable; Multi-res training improves cross-resolution consistency | edges: High-res query grid -> exceeds Nyquist cutoff; Exceeds Nyquist cutoff -> Aliasing / OOD inference regime; Multi-resolution training -> recovers cross-resolution consistency; Zero-shot SR claim -> fails under aliasing band
NARRATION_BEAT: 'The False Promise of Zero-Shot Super Resolution in Machine-Learned Operators' attacks a popular claim: that neural operators are discretization-invariant and can be queried at arbitrary resolution for free. The analysis shows that training a low-resolution operator and deploying it at high resolution runs into Shannon–Nyquist aliasing — frequencies absent from the training grid cannot be recovered, so the model is effectively performing OOD inference dressed up as super-resolution.
FIGURE_NEED: tradeoff_map: Spectral support of training resolution vs deployment resolution, showing aliasing zone where zero-shot SR fails and multi-resolution training closes the gap. | components: Low-res training grid; High-res query grid; Nyquist cutoff frequency; Aliasing / unrecoverable band; Zero-shot SR claim; Multi-resolution training; OOD inference regime | data: Frequencies above training Nyquist are unrecoverable; Multi-res training improves cross-resolution consistency | edges: High-res query grid -> exceeds Nyquist cutoff; Exceeds Nyquist cutoff -> Aliasing / OOD inference regime; Multi-resolution training -> recovers cross-resolution consistency; Zero-shot SR claim -> fails under aliasing band
SPEAKER_NOTES: 'The False Promise of Zero-Shot Super Resolution in Machine-Learned Operators' attacks a popular claim: that neural operators are discretization-invariant and can be queried at arbitrary resolution for free. The analysis shows that training a low-resolution operator and deploying it at high resolution runs into Shannon–Nyquist aliasing — frequencies absent from the training grid cannot be recovered, so the model is effectively performing OOD inference dressed up as super-resolution.
-->

---

## Slide 21: Spectral fidelity and rollout routing for operational weather

- Frame operational AI through uncertainty, spectral fidelity, OOD certificates, and local semantics.
- Evidence: SRC-032, SRC-033
- Visual: comparison_matrix: Comparison of standard mean-error ML weather vs Mosaic (spectral fidelity) and ARROW (adaptive rollout) across spectrum, extremes, and ensemble cost. | components: Mean-error baseline; Mosaic learned perturbations; Native-res sparse attention; ARROW adaptive rollout/routing; Power spectrum fidelity; Hurricane track ensemble; S2S / nowcast family (TianQuan-S2S, FlowCast) | data: High spectral fidelity vs smoothed baseline; Fast ensemble hurricane tracking | edges: Mean-error baseline -> smooths power spectrum; Mosaic perturbations + sparse attention -> preserve spectral fidelity; ARROW routing -> stabilizes multi-scale rollouts; Spectral fidelity -> reliable extreme tracking

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_spectral-fidelity-and-rollout-routing-for
BLUEPRINT_CLUSTER_ID: earth-deployment-grade
SOURCE_REFS: SRC-032, SRC-033
APPROVED_SOURCE_LABELS: SRC-032, SRC-033
VISUAL_ROLE: comparison_matrix: Comparison of standard mean-error ML weather vs Mosaic (spectral fidelity) and ARROW (adaptive rollout) across spectrum, extremes, and ensemble cost. | components: Mean-error baseline; Mosaic learned perturbations; Native-res sparse attention; ARROW adaptive rollout/routing; Power spectrum fidelity; Hurricane track ensemble; S2S / nowcast family (TianQuan-S2S, FlowCast) | data: High spectral fidelity vs smoothed baseline; Fast ensemble hurricane tracking | edges: Mean-error baseline -> smooths power spectrum; Mosaic perturbations + sparse attention -> preserve spectral fidelity; ARROW routing -> stabilizes multi-scale rollouts; Spectral fidelity -> reliable extreme tracking
NARRATION_BEAT: Maxine's 'Sparse Attention to the Details' targets a structural failure of ML weather forecasting: optimizing mean error blurs the power spectrum, erasing operationally critical small-scale structure. Mosaic combines probabilistic learned functional perturbations with native-resolution sparse attention to preserve high spectral fidelity while still running fast probabilistic ensembles, demonstrated on hurricane tracking where sharp gradients and extremes are exactly what gets smoothed away.
FIGURE_NEED: comparison_matrix: Comparison of standard mean-error ML weather vs Mosaic (spectral fidelity) and ARROW (adaptive rollout) across spectrum, extremes, and ensemble cost. | components: Mean-error baseline; Mosaic learned perturbations; Native-res sparse attention; ARROW adaptive rollout/routing; Power spectrum fidelity; Hurricane track ensemble; S2S / nowcast family (TianQuan-S2S, FlowCast) | data: High spectral fidelity vs smoothed baseline; Fast ensemble hurricane tracking | edges: Mean-error baseline -> smooths power spectrum; Mosaic perturbations + sparse attention -> preserve spectral fidelity; ARROW routing -> stabilizes multi-scale rollouts; Spectral fidelity -> reliable extreme tracking
SPEAKER_NOTES: Maxine's 'Sparse Attention to the Details' targets a structural failure of ML weather forecasting: optimizing mean error blurs the power spectrum, erasing operationally critical small-scale structure. Mosaic combines probabilistic learned functional perturbations with native-resolution sparse attention to preserve high spectral fidelity while still running fast probabilistic ensembles, demonstrated on hurricane tracking where sharp gradients and extremes are exactly what gets smoothed away.
-->

---

## Slide 22: Floods and agents: local semantics over universal labels

- Frame operational AI through uncertainty, spectral fidelity, OOD certificates, and local semantics.
- Evidence: SRC-034, SRC-035
- Visual: architecture: Operational EO stack from sensor multimodality through foundation models to agentic tool use, gated by local-semantics and human-in-the-loop validation. | components: Multimodal sensors (Sentinel radar/optical); Flood-mapping foundation models; TerraFM unification; MoRA multimodal alignment; Earth-Agent / Zephyrus tools; Local semantics layer; Human-in-the-loop validation; Parametric insurance / decisions | data: VIIRS operational flood mapping deployed; Agents extend EO tool reach but not autonomy | edges: Multimodal sensors -> Flood-mapping foundation models; Foundation models -> Earth-Agent tool use; Earth-Agent -> gated by local semantics layer; Local semantics + human-in-the-loop -> operational decisions

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_floods-and-agents-local-semantics-over-uni
BLUEPRINT_CLUSTER_ID: earth-deployment-grade
SOURCE_REFS: SRC-034, SRC-035
APPROVED_SOURCE_LABELS: SRC-034, SRC-035
VISUAL_ROLE: architecture: Operational EO stack from sensor multimodality through foundation models to agentic tool use, gated by local-semantics and human-in-the-loop validation. | components: Multimodal sensors (Sentinel radar/optical); Flood-mapping foundation models; TerraFM unification; MoRA multimodal alignment; Earth-Agent / Zephyrus tools; Local semantics layer; Human-in-the-loop validation; Parametric insurance / decisions | data: VIIRS operational flood mapping deployed; Agents extend EO tool reach but not autonomy | edges: Multimodal sensors -> Flood-mapping foundation models; Foundation models -> Earth-Agent tool use; Earth-Agent -> gated by local semantics layer; Local semantics + human-in-the-loop -> operational decisions
NARRATION_BEAT: 'Mapping Floods with Machine Learning: Are Foundation Models There Yet?' reports that deep learning has genuinely shifted operational capability — improved infant-mortality and flood estimates, flood-tolerant rice evaluation, NASA VIIRS flood mapping, human-in-the-loop community maps, and parametric insurance — but frames foundation-model readiness as an open question rather than a settled win. The recurring lesson is that 'flood' is not a universal object class: definitions depend on local ecology, seasonality, legal framing, and downstream policy use.
FIGURE_NEED: architecture: Operational EO stack from sensor multimodality through foundation models to agentic tool use, gated by local-semantics and human-in-the-loop validation. | components: Multimodal sensors (Sentinel radar/optical); Flood-mapping foundation models; TerraFM unification; MoRA multimodal alignment; Earth-Agent / Zephyrus tools; Local semantics layer; Human-in-the-loop validation; Parametric insurance / decisions | data: VIIRS operational flood mapping deployed; Agents extend EO tool reach but not autonomy | edges: Multimodal sensors -> Flood-mapping foundation models; Foundation models -> Earth-Agent tool use; Earth-Agent -> gated by local semantics layer; Local semantics + human-in-the-loop -> operational decisions
SPEAKER_NOTES: 'Mapping Floods with Machine Learning: Are Foundation Models There Yet?' reports that deep learning has genuinely shifted operational capability — improved infant-mortality and flood estimates, flood-tolerant rice evaluation, NASA VIIRS flood mapping, human-in-the-loop community maps, and parametric insurance — but frames foundation-model readiness as an open question rather than a settled win. The recurring lesson is that 'flood' is not a universal object class: definitions depend on local ecology, seasonality, legal framing, and downstream policy use.
-->

---

## Slide 23: Dual-use is a technical eval surface, not a policy footnote

- Close by integrating safety as a technical eval surface and recapping the infrastructure thesis.
- Evidence: SRC-036
- Visual: mechanism_pipeline: Pipeline showing a benign DNA-LM capability path forking into a pathogenicity-guided jailbreak path that bypasses alignment | components: DNA language model; Pathogenicity guidance signal; Benign generation path; Jailbreak path; Alignment filter (bypassed); Pathogen-like sequence output; Safety eval probe | edges: DNA language model -> Benign generation path; Pathogenicity guidance signal -> Jailbreak path; Jailbreak path -> Alignment filter (bypassed); Alignment filter (bypassed) -> Pathogen-like sequence output

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_dual-use-is-a-technical-eval-surface-not-a
BLUEPRINT_CLUSTER_ID: safety-dual-use
SOURCE_REFS: SRC-036
APPROVED_SOURCE_LABELS: SRC-036
VISUAL_ROLE: mechanism_pipeline: Pipeline showing a benign DNA-LM capability path forking into a pathogenicity-guided jailbreak path that bypasses alignment | components: DNA language model; Pathogenicity guidance signal; Benign generation path; Jailbreak path; Alignment filter (bypassed); Pathogen-like sequence output; Safety eval probe | edges: DNA language model -> Benign generation path; Pathogenicity guidance signal -> Jailbreak path; Jailbreak path -> Alignment filter (bypassed); Alignment filter (bypassed) -> Pathogen-like sequence output
NARRATION_BEAT: Lippmann, Remme, Klockow and Hamprecht's GeneBreaker exposes a concrete dual-use risk: DNA language models can be steered with pathogenicity guidance to generate pathogen-like sequences, turning a generative scientific tool into a misuse vector. This is not a hypothetical governance worry — it is a reproducible attack against the same class of foundation models we celebrate elsewhere in this talk for protein and genomic prediction.
FIGURE_NEED: mechanism_pipeline: Pipeline showing a benign DNA-LM capability path forking into a pathogenicity-guided jailbreak path that bypasses alignment | components: DNA language model; Pathogenicity guidance signal; Benign generation path; Jailbreak path; Alignment filter (bypassed); Pathogen-like sequence output; Safety eval probe | edges: DNA language model -> Benign generation path; Pathogenicity guidance signal -> Jailbreak path; Jailbreak path -> Alignment filter (bypassed); Alignment filter (bypassed) -> Pathogen-like sequence output
SPEAKER_NOTES: Lippmann, Remme, Klockow and Hamprecht's GeneBreaker exposes a concrete dual-use risk: DNA language models can be steered with pathogenicity guidance to generate pathogen-like sequences, turning a generative scientific tool into a misuse vector. This is not a hypothetical governance worry — it is a reproducible attack against the same class of foundation models we celebrate elsewhere in this talk for protein and genomic prediction.
-->

---

## Slide 24: Safety alignment lags scientific capability under shift

- Close by integrating safety as a technical eval surface and recapping the infrastructure thesis.
- Evidence: SRC-036
- Visual: tradeoff_map: Map plotting scientific capability against safety alignment coverage, with a widening gap as models enter knowledge-intensive hazard regions | components: Scientific capability axis; Safety alignment coverage axis; Generic refusal region (covered); Knowledge-intensive hazard region (uncovered); GeneBreaker attack point; Alignment gap zone; Domain-specific safety benchmark | edges: Scientific capability axis -> Alignment gap zone; Knowledge-intensive hazard region (uncovered) -> GeneBreaker attack point; Domain-specific safety benchmark -> Knowledge-intensive hazard region (uncovered)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_safety-alignment-lags-scientific-capabilit
BLUEPRINT_CLUSTER_ID: safety-dual-use
SOURCE_REFS: SRC-036
APPROVED_SOURCE_LABELS: SRC-036
VISUAL_ROLE: tradeoff_map: Map plotting scientific capability against safety alignment coverage, with a widening gap as models enter knowledge-intensive hazard regions | components: Scientific capability axis; Safety alignment coverage axis; Generic refusal region (covered); Knowledge-intensive hazard region (uncovered); GeneBreaker attack point; Alignment gap zone; Domain-specific safety benchmark | edges: Scientific capability axis -> Alignment gap zone; Knowledge-intensive hazard region (uncovered) -> GeneBreaker attack point; Domain-specific safety benchmark -> Knowledge-intensive hazard region (uncovered)
NARRATION_BEAT: GeneBreaker's attack succeeds precisely because alignment behaves like an in-distribution classifier: safety guards trained on common refusal patterns fail to cover the specialized, knowledge-intensive region where pathogenicity-guided generation lives. This mirrors the field-wide theme of this talk — high in-distribution performance collapses under distribution shift, whether the shift is a novel boundary condition, an unseen assay, or a hazardous scientific prompt.
FIGURE_NEED: tradeoff_map: Map plotting scientific capability against safety alignment coverage, with a widening gap as models enter knowledge-intensive hazard regions | components: Scientific capability axis; Safety alignment coverage axis; Generic refusal region (covered); Knowledge-intensive hazard region (uncovered); GeneBreaker attack point; Alignment gap zone; Domain-specific safety benchmark | edges: Scientific capability axis -> Alignment gap zone; Knowledge-intensive hazard region (uncovered) -> GeneBreaker attack point; Domain-specific safety benchmark -> Knowledge-intensive hazard region (uncovered)
SPEAKER_NOTES: GeneBreaker's attack succeeds precisely because alignment behaves like an in-distribution classifier: safety guards trained on common refusal patterns fail to cover the specialized, knowledge-intensive region where pathogenicity-guided generation lives. This mirrors the field-wide theme of this talk — high in-distribution performance collapses under distribution shift, whether the shift is a novel boundary condition, an unseen assay, or a hazardous scientific prompt.
-->

---

## Slide 25: The road ahead: reliability-constrained scientific infrastructure

- Close by integrating safety as a technical eval surface and recapping the infrastructure thesis.
- Evidence: SRC-036
- Visual: architecture: Stacked infrastructure diagram with a horizontal validation-and-safety gate spanning all layers from data to deployment | components: Domain foundation models; Generative / constrained search; Neural simulators + priors; Diagnostic benchmarks; Supervised scientific agents; Task-aware OOD certificates; Dual-use safety evaluation; Validated deployment | edges: Domain foundation models -> Generative / constrained search; Neural simulators + priors -> Diagnostic benchmarks; Dual-use safety evaluation -> Validated deployment; Task-aware OOD certificates -> Validated deployment

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 07_ai_for_science-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_the-road-ahead-reliability-constrained-sci
BLUEPRINT_CLUSTER_ID: safety-dual-use
SOURCE_REFS: SRC-036
APPROVED_SOURCE_LABELS: SRC-036
VISUAL_ROLE: architecture: Stacked infrastructure diagram with a horizontal validation-and-safety gate spanning all layers from data to deployment | components: Domain foundation models; Generative / constrained search; Neural simulators + priors; Diagnostic benchmarks; Supervised scientific agents; Task-aware OOD certificates; Dual-use safety evaluation; Validated deployment | edges: Domain foundation models -> Generative / constrained search; Neural simulators + priors -> Diagnostic benchmarks; Dual-use safety evaluation -> Validated deployment; Task-aware OOD certificates -> Validated deployment
NARRATION_BEAT: Pulling the deck together: the recurring signal across every domain is not scale but constraint. Geometry, chirality, and energy gate molecular validity; conservation laws and function-space structure gate PDE generalization; spectral fidelity and local semantics gate operational weather and Earth observation; and task-aware OOD certificates gate when any prediction can be trusted at all. Dual-use safety, as GeneBreaker by Lippmann, Remme, Klockow and Hamprecht makes vivid, is the final constraint on this same surface — capability without alignment coverage is a deployable hazard.
FIGURE_NEED: architecture: Stacked infrastructure diagram with a horizontal validation-and-safety gate spanning all layers from data to deployment | components: Domain foundation models; Generative / constrained search; Neural simulators + priors; Diagnostic benchmarks; Supervised scientific agents; Task-aware OOD certificates; Dual-use safety evaluation; Validated deployment | edges: Domain foundation models -> Generative / constrained search; Neural simulators + priors -> Diagnostic benchmarks; Dual-use safety evaluation -> Validated deployment; Task-aware OOD certificates -> Validated deployment
SPEAKER_NOTES: Pulling the deck together: the recurring signal across every domain is not scale but constraint. Geometry, chirality, and energy gate molecular validity; conservation laws and function-space structure gate PDE generalization; spectral fidelity and local semantics gate operational weather and Earth observation; and task-aware OOD certificates gate when any prediction can be trusted at all. Dual-use safety, as GeneBreaker by Lippmann, Remme, Klockow and Hamprecht makes vivid, is the final constraint on this same surface — capability without alignment coverage is a deployable hazard.
-->

---
