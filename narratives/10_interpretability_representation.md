# Interpretability and representation understanding
Status: deep-narrative-v1

## Executive Summary

Interpretability and representation understanding are converging around a sharper evidence standard: it is no longer enough to show that information is linearly decodable, visually salient, correlated with an attention map, or aligned under a representation-similarity metric. The strongest work in the source pack frames internal representations as **causal mechanisms**: if a feature, head, subspace, prototype, or circuit matters, then intervening on it should predictably change behavior. This is the central methodological shift visible across mechanistic LLM work, sparse autoencoder studies, multimodal representation analysis, formal circuit discovery, and safety monitoring.

The core thesis is therefore “interpretability after probes.” Probes, logit-lens views, CKA, cosine similarity, feature labels, and chain-of-thought transcripts remain useful instruments, but they are increasingly treated as first-pass evidence rather than explanations. The stronger pipeline is layered: identify candidate variables, test them with causal patching or steering, validate robustness across seeds/tasks/domains, and, where possible, supply formal guarantees. David Bau’s workshop talk **“Traces of Meaning and Binding in LLMs”** anchors this shift by using causal interventions and activation patching to locate, transplant, and manipulate semantic content such as factual associations, sports concepts, box contents, and pointer-like binding structures inside LLMs (`speech_transcript:155970efe913b0cbf5d1293b:segment:00028`–`00042`).

Sparse autoencoders sit at the center of this transition but also expose its unresolved foundations. The source pack includes SAE-forward work such as **The Price of Amortized inference in Sparse Autoencoders**, **Priors in time: Missing inductive biases for language model interpretability**, **Semantic Regexes**, and **Causal Interpretation of Neural Network Computations with Contribution Decomposition**. But the same evidence base highlights theoretical recovery limits, seed instability, automated metric failures, and an interpretability/utility gap. The result is a field that has found a powerful feature-discovery interface, but not yet a settled theory of when those features are stable, causally used, or transferable.

A second change is the broadening of interpretability beyond text-only LLMs. Vision-language models, diffusion models, CLIP-like contrastive systems, medical models, brain-alignment work, and scientific representation tools all appear in the topic evidence. Multimodal interpretability is increasingly framed as geometry and binding rather than attention visualization: spatial/temporal IDs in VLMs, modality gaps in contrastive spaces, group-sparse multimodal atoms, language-prior failures, and cross-modal redundancy all matter. At the same time, representation-similarity metrics are under scrutiny because apparent alignment can be shaped by architecture, layer choice, model pool, and stimulus set rather than shared semantics.

The practical significance is high. Interpretability is becoming a safety and product discipline: hallucination detection, RAG faithfulness, emergent misalignment, model editing, fine-tuning traces, and deployment monitoring are all being recast as representation-localization problems. But the source pack is equally clear that representation monitors are not deployment-proven under shift, and human-readable explanations can create false confidence unless tied to intervention evidence. The strongest message for technical audiences is not “we can now read neural networks,” but “we are starting to define what would count as reading them scientifically.”

## Key Findings

- **Causal intervention is the new credibility threshold.** The reconciliation evidence repeatedly distinguishes information that is merely decodable from information that is causally used. Bau’s **“Traces of Meaning and Binding in LLMs”** uses activation patching and transplant-style interventions to locate and manipulate semantic content and binding behavior in LLMs (`speech_transcript:155970efe913b0cbf5d1293b:segment:00028`–`00042`).

- **Sparse autoencoders are central but unsettled.** SAE-related papers include **The Price of Amortized inference in Sparse Autoencoders** (`paper_abstract:33wY6AI13k`), **Priors in time: Missing inductive biases for language model interpretability** (`paper_abstract:4J2e3nWiC8`), **Semantic Regexes: Auto-Interpreting LLM Features with a Structured Language** (`paper_abstract:6GFznCBscH`), and **Causal Interpretation of Neural Network Computations with Contribution Decomposition** (`paper_abstract:6jIc8m38gj`). Counter-evidence includes **On the Limits of Sparse Autoencoders** (`paper_abstract:DSOTgzeH3w`), **Sparse Autoencoders Trained on the Same Data Learn Different Features** (`paper_abstract:EjInprGpk9`), **Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers** (`paper_abstract:USyGD0eUod`), and **Does Higher Interpretability Imply Better Utility?** (`paper_abstract:Q4ooLNOFeR`).

- **Formal interpretability is gaining precision, but with scoped guarantees.** **Provably Explaining Neural Additive Models** introduces provably cardinally-minimal explanations for NAMs (`paper_abstract:040ClRXMf3`, OpenReview path `https://openreview.net/forum?id=040ClRXMf3`). The reconciliation also identifies **Formal Mechanistic Interpretability: Automated Circuit Discovery with Provable Guarantees** (`paper_abstract:Timsb74vIY`) as evidence for certified circuit discovery, though the source cautions that such guarantees remain bounded by model class and verification cost.

- **Mechanistic reasoning work is moving beyond single CoT traces.** **Thought Branches: Interpreting LLM Reasoning Requires Resampling** (`paper_abstract:bVsAuIOvJ5`), **Verifying Chain-of-Thought Reasoning via Its Computational Graph** (`paper_abstract:CxiNICq0Rr`), and **Latent Planning Emerges with Scale** (`paper_abstract:H0B7pDTT0M`) support the claim that reasoning interpretability needs trajectory-level, computational-graph, and latent-planning analysis rather than trust in a single verbalized rationale.

- **VLM interpretability is exposing internal spatial and temporal variables.** **Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models** (`paper_abstract:2zXRGiorSu`, OpenReview path `https://openreview.net/forum?id=2zXRGiorSu`) investigates linear mechanisms for spatiotemporal reasoning using causal interventions; transcript evidence reports linearly encoded spatial/temporal IDs and causal steering of spatial beliefs (`speech_transcript:59c4e3bc7db5672bd5bb017b:segment:00000`, `00001`).

- **Multimodal alignment is both real and fragile.** Transcript evidence for **Canonicalizing Multi-modal Contrastive Representation Learning** supports orthogonal/rigid alignment in multimodal contrastive spaces, while Re-Align / **“Dogs Aren’t Cars”** evidence warns that CKA and alignment metrics can be dominated by architecture, layer, model pool, or stimulus choice (`speech_transcript:9c26417942402905e477a50f:segment:00074`–`00083`; `speech_transcript:155970efe913b0cbf5d1293b:segment:00132`–`00139`).

- **Representation-level safety monitors are promising but not deployment-proven.** Papers including **HARP: Hallucination Detection via Reasoning Subspace Projection** (`paper_abstract:ShEDWasmDG`), **Toward Faithful Retrieval-Augmented Generation with Sparse Autoencoders** (`paper_abstract:hgBZP67BkP`), and **Detecting Misbehaviors of Large Vision-Language Models by Evidential Uncertainty Quantification** (`paper_abstract:xJT4fXJr1Q`) use internal representations for reliability, but the reconciliation cautions that cross-domain and deployment-shift robustness remain open.

- **Model editing, fine-tuning, and emergent misalignment are becoming representation-localization problems.** The evidence map links **Dynamic Weight Grafting** (`paper_abstract:j5vRSKOHmO`), **Watch the Weights** (`paper_abstract:WZYxJhvAvD`), **When Thinking Backfires** (`paper_abstract:GpL66XgjjF`), and **Persona Features Control Emergent Misalignment** (`paper_abstract:yjrVOxjkDR`) to the broader interpretability agenda of locating, editing, and monitoring internal behavior-relevant features. A supplied poster transcript on persona features asks whether model personalities are already encoded inside the model rather than requiring prompting or fine-tuning (`speech_transcript:c67ebb5a731bb2bd2f1d104c`).

- **Domain and scientific interpretability are important but validation-heavy.** **Medical Interpretability and Knowledge Maps of Large Language Models** (`paper_abstract:BhqFWlYKUi`; transcript `speech_transcript:7ad72e7b96ace8b9273c1b56:segment:00000`), **The Mind’s Transformer** (`paper_abstract:PgIlCCNxdB`), and **Representational Alignment Across Model Layers and Brain Regions with Multi-Level Optimal Transport** (`paper_abstract:xz3hPommuG`) show domain-facing representation analysis, but the reconciliation recommends treating these as hypothesis-generating unless backed by domain validation.

## Detailed Analysis

### 1. From decodability to causal use: the field’s evidence hierarchy is changing

The most important conceptual movement in the source pack is the demotion of “information is present” as a sufficient interpretability claim. In older interpretability workflows, a high-accuracy probe, a saliency map, an attention pattern, or a representational-similarity score could function as near-explanation. The current evidence base is more skeptical. It asks whether an internal variable is actually used by the model’s computation, whether intervention on that variable changes behavior in the predicted direction, and whether the result survives alternate prompts, layers, seeds, model families, or datasets.

Bau’s **“Traces of Meaning and Binding in LLMs”** is the clearest transcript anchor. The full-read evidence summarizes the talk as “brain surgery” on neural networks: causal interventions are used to locate knowledge such as “Miles Davis plays the trumpet,” activation patching transplants concepts such as “trumpet” or “soccer,” and “brain transplant” experiments probe how the meaning of words like “sport” is represented and contextually bound across layers (`speech_transcript:155970efe913b0cbf5d1293b:segment:00028`, `00029`, `00030`). Later segments extend from factual or semantic localization to pointer-like references and the binding problem: how an LLM keeps track of which object, property, or sentence reference belongs to which context (`speech_transcript:155970efe913b0cbf5d1293b:segment:00038`–`00041`). The field-level interpretation is that meaning is no longer merely something to decode from hidden states; it is something to perturb, transplant, and test.

The reconciliation preserves a particularly useful distinction from a local source: information may be “sufficiently decodable for probing analyses, but not easily steerable through narrow single-layer interventions” (`storage/workshops/papers/iclr-cc_2026_workshop_aiwild/E3xtLUfA5E.pdf`). That sentence captures the central tension. A probe can show that a representation contains a variable; a failed steering intervention can show that the model does not rely on the variable in a simple, localized, intervention-friendly way. This is not a minor technicality. It means interpretability claims must specify the evidence level: decodable, localizable, causally used, steerable, robust, or formally guaranteed.

This hierarchy also clarifies why the “right unit” of explanation remains unresolved. The source pack spans features, neurons, attention heads, circuits, motifs, subspaces, trajectories, manifolds, prototypes, and human-facing concepts. **Circuit Insights: Towards Interpretability Beyond Activations** (`paper_abstract:2Jyb1yu3nN`) proposes WeightLens and CircuitLens to analyze features and circuits beyond activation-only views. **Causal Interpretation of Neural Network Computations with Contribution Decomposition** (`paper_abstract:6jIc8m38gj`) decomposes behavior into sparse motifs for causal manipulation. **Semantic Regexes** (`paper_abstract:6GFznCBscH`) supplies a structured language for describing LLM features. These are not competing labels for the same object; they reflect a deeper open problem about which abstraction level supports prediction, intervention, and human understanding at the same time.

The limit is that causal intervention itself is hard to scale and easy to misread. A patch can fail because the hypothesized feature is not used, but also because the intervention is too narrow, the layer is wrong, the task is distributed, the model compensates, or the feature is not linearly isolated. The field-level implication is that interpretability is becoming an experimental science of neural computation, not merely a visualization discipline.

### 2. Sparse autoencoders: the workhorse substrate and the contested foundation

Sparse autoencoders are the most visible common tool across the topic evidence. They promise a tractable interface to superposed representations: learn sparse features from dense activations, label them, intervene on them, and use them as a basis for understanding circuits or monitoring behavior. The source pack includes several SAE-positive or SAE-extending works: **The Price of Amortized inference in Sparse Autoencoders** (`paper_abstract:33wY6AI13k`) analyzes trade-offs and proposes mitigation for pathological phenomena caused by amortized inference; **Priors in time: Missing inductive biases for language model interpretability** (`paper_abstract:4J2e3nWiC8`) introduces a Temporal SAE architecture to better parse temporal structure; **AbsTopK: Rethinking Sparse Autoencoders For Bidirectional Features** (`paper_abstract:EEs6I4cO7S`) appears in the reconciliation as a bidirectional-feature variant; and **Semantic Regexes** (`paper_abstract:6GFznCBscH`) addresses the downstream problem of auto-interpreting discovered features with a structured language.

The most interesting part of the evidence is not that SAEs are popular. It is that the field is actively stress-testing their epistemic status. The reconciliation highlights four critical lines. **On the Limits of Sparse Autoencoders: A Theoretical Framework and Reweighted Remedy** (`paper_abstract:DSOTgzeH3w`) challenges theoretical recovery. **Sparse Autoencoders Trained on the Same Data Learn Different Features** (`paper_abstract:EjInprGpk9`) raises seed instability. **Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers** (`paper_abstract:USyGD0eUod`) questions whether some evaluation metrics measure real interpretability. **Does Higher Interpretability Imply Better Utility? A Pairwise Analysis on Sparse Autoencoders** (`paper_abstract:Q4ooLNOFeR`) challenges the link between interpretability scores and practical utility.

This creates a productive tension. On one hand, SAE-derived features are increasingly treated as reusable building blocks for circuit analysis, hallucination monitoring, RAG faithfulness, multimodal dictionary decompositions, and behavior steering. On the other hand, the source pack warns that SAE features can be unstable, metric-sensitive, and insufficiently tied to causal use. The field-level interpretation is that SAEs are becoming infrastructure before they are fully understood. That is not unusual in machine learning—tooling often precedes theory—but it places a burden on papers to report seed sensitivity, intervention validity, reconstruction/faithfulness trade-offs, and downstream utility rather than only feature-label plausibility.

Temporal structure is one important frontier. Standard SAE setups often treat activations as unordered samples, while language-model behavior is inherently sequential. **Priors in time** (`paper_abstract:4J2e3nWiC8`) directly frames this as missing inductive bias. If a feature’s meaning depends on prior tokens, delayed references, or evolving discourse state, an activation-only sparse dictionary can miss the mechanism or split it across misleading atoms. This connects back to Bau’s binding discussion: temporal references and pointer-like structures may require interpretability tools that model relations across positions, not just individual hidden-state directions.

The practical recommendation is to treat SAE results as candidate mechanistic variables, not final explanations. A strong SAE paper or product analysis should pair feature discovery with causal patching/steering, robustness across training seeds, comparison against random or control models, and a clear statement of whether the feature is human-labeled, behaviorally predictive, causally used, or operationally useful.

### 3. Formal interpretability: guarantees are arriving, but scope matters

A second strand in the source pack pushes interpretability toward formal guarantees. **Provably Explaining Neural Additive Models** (`paper_abstract:040ClRXMf3`, `https://openreview.net/forum?id=040ClRXMf3`) introduces an algorithm for generating provably cardinally-minimal explanations for Neural Additive Models. This matters because NAMs are already designed to be more interpretable than general deep networks, but explanation minimality is still nontrivial. A cardinally-minimal explanation provides a stronger guarantee than a heuristic feature attribution: it claims that no smaller explanation set suffices under the method’s formal conditions.

The reconciliation also identifies **Formal Mechanistic Interpretability: Automated Circuit Discovery with Provable Guarantees** (`paper_abstract:Timsb74vIY`) as evidence for certified circuit discovery with robustness, patching, and minimality guarantees. The deep-dive synthesis mentions blocking sets, minimum hitting sets, circuit monotonicity, and verification-query cost as part of the formal circuit-discovery machinery. Even without using those as universal claims, the direction is clear: mechanistic interpretability is borrowing from verification, combinatorial optimization, and formal methods to move from “we found a plausible circuit” to “we can certify a property of this circuit under specified assumptions.”

This work is important because empirical circuit discovery can be underdetermined. Many circuits may explain the same behavior; many ablations may produce similar outcomes; and an apparently minimal circuit under one intervention protocol may not be minimal under another. Formal methods offer ways to specify what is being minimized, what perturbations are allowed, and what guarantees hold. They also expose the cost: verification queries, model restrictions, and assumptions about circuit monotonicity or component behavior.

The limit is scale and generality. The source pack explicitly cautions that formal guarantees are rigorous but scoped. NAM explanation algorithms do not automatically solve frontier-transformer interpretability. Certified circuit discovery may be powerful in controlled settings but expensive or brittle for large models with distributed computation and nonlinear compensation. The field-level reading is not that formal interpretability replaces empirical mechanistic work, but that it provides a gold-standard layer for constrained settings and a vocabulary for what empirical papers should aspire to specify: minimal with respect to what, robust under which perturbations, and guaranteed for which model class?

### 4. Reasoning interpretability: single chains of thought are not enough

Reasoning models create a distinct interpretability problem because they produce human-readable rationales while also potentially performing latent computations that are not faithfully reflected in those rationales. The source pack’s reasoning cluster emphasizes this mismatch. **Thought Branches: Interpreting LLM Reasoning Requires Resampling** (`paper_abstract:bVsAuIOvJ5`) argues for trajectory-level analysis rather than relying on a single chain-of-thought. **Verifying Chain-of-Thought Reasoning via Its Computational Graph** (`paper_abstract:CxiNICq0Rr`) shifts attention from text traces to computational structure. **Latent Planning Emerges with Scale** (`paper_abstract:H0B7pDTT0M`) points toward internal planning representations that may become more salient as models scale.

Transcript evidence from **Reasoning Model Interpretability Requires New Techniques** reinforces this trajectory-level stance (`speech_transcript:651b6c4bd268edd7a580b4b3:segment:00000`, `00001`). The key interpretability move is to treat a model’s reasoning not as a single explanation string, but as a distribution over internal and external trajectories. Resampling can reveal alternative branches, failure modes, unstable intermediate commitments, or hidden dependencies that one sampled rationale conceals.

This has direct implications for evaluation. A faithful-looking chain-of-thought can be post-hoc, incomplete, or strategically shaped. Conversely, a terse answer may be backed by rich latent planning. Interpretability methods therefore need to connect token-level rationales to hidden-state dynamics, attention-head roles, causal graph structure, and intervention outcomes. Papers in the broader mechanism cluster—belief tracking, list filtering, translation heads, in-context-learning task localization, and information removal—support this same direction: understand task computations at the head/circuit/subspace level rather than only at the explanation-text level.

The unresolved issue is oversight. Latent planning may improve performance and efficiency, but it reduces the surface area available for human inspection. If reasoning moves inward, monitoring must move inward too. The field-level implication is that chain-of-thought transparency and mechanistic transparency are diverging; future safety cases will need hybrid methods that combine sampled rationales, computational graphs, probes, patching, and behavioral adversarial tests.

### 5. Multimodal and generative interpretability: geometry, binding, and language priors

The multimodal evidence base rejects the idea that vision-language interpretability is mainly about attention maps. **Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models** (`paper_abstract:2zXRGiorSu`, `https://openreview.net/forum?id=2zXRGiorSu`) investigates linear mechanisms for spatiotemporal reasoning and uses causal interventions to improve interpretability and model design. Transcript evidence reports linearly encoded spatial/temporal IDs and causal steering of spatial beliefs (`speech_transcript:59c4e3bc7db5672bd5bb017b:segment:00000`, `00001`). This is a stronger mechanistic claim than “the model attends to the object”; it suggests internal variables that encode where and when entities are located.

The CLIP and contrastive-representation evidence adds a geometric layer. **CLIP Behaves like a Bag-of-Words Model Cross-modally but not Uni-modally** (`paper_abstract:DldwXCCP25`) examines a specific failure mode or asymmetry in cross-modal representation. **Cross-Modal Redundancy and the Geometry of Vision–Language Embeddings** (`paper_abstract:VYQuICALXj`) and **Learning multimodal dictionary decompositions with group-sparse autoencoders** (`paper_abstract:ZJlVXZ5dmK`) appear in the reconciliation as evidence for multimodal sparse-feature geometry. Transcript evidence for **Canonicalizing Multi-modal Contrastive Representation Learning** supports orthogonal/rigid alignment in some multimodal contrastive spaces, with caveats around modality gaps (`speech_transcript:9c26417942402905e477a50f:segment:00074`–`00083`).

But alignment metrics are not neutral. Re-Align / **“Dogs Aren’t Cars”** evidence warns that CKA and related alignment scores can be driven by architecture, layer choice, model pool, or stimulus choices rather than shared semantics (`speech_transcript:155970efe913b0cbf5d1293b:segment:00132`, `00133`, `00139`). The important field-level interpretation is that representational alignment is a hypothesis, not a measurement outcome. If two models align under a metric, the next question is whether that alignment predicts transfer, causal intervention success, robustness, or human-recognizable semantic structure.

Generative interpretability extends the same questions into diffusion. **Patronus: Interpretable Diffusion Models with Prototypes** (`paper_abstract:1bz8CA8gPo`, `https://openreview.net/forum?id=1bz8CA8gPo`) uses prototypical networks to reveal visual patterns and detect shortcut learning. **Generalization of Diffusion Models Arises with a Balanced Representation Space** (`paper_abstract:57THeGgNAN`) and **Temporal Concept Dynamics in Diffusion Models via Prompt-Conditioned Interventions** (`paper_abstract:ABjaSsrYPD`) place diffusion interpretability in representation-space and temporal-intervention terms. The shared lesson is that generative models require explanations of how concepts evolve and bind over generation time, not just which pixels or tokens receive high attribution.

### 6. Safety, editing, and deployment: interpretability becomes operational, but brittle

The source pack connects interpretability to concrete safety and reliability tasks. **HARP: Hallucination Detection via Reasoning Subspace Projection** (`paper_abstract:ShEDWasmDG`) uses internal reasoning subspaces for hallucination detection. **Toward Faithful Retrieval-Augmented Generation with Sparse Autoencoders** (`paper_abstract:hgBZP67BkP`) applies SAE-style representation analysis to RAG faithfulness. **Detecting Misbehaviors of Large Vision-Language Models by Evidential Uncertainty Quantification** (`paper_abstract:xJT4fXJr1Q`) addresses LVLM misbehavior through uncertainty. These works suggest that internal states can provide monitoring signals before or beyond output-only checks.

Model editing and fine-tuning are also represented as internal-localization problems. **Knowledge Smith**, from a supplied transcript chunk, asks how LLMs actually update knowledge and frames model editing and memory as related rather than separate problems (`speech_transcript:8109bcb12cba33066d8debfc`). **Dynamic Weight Grafting** (`paper_abstract:j5vRSKOHmO`) and **Watch the Weights** (`paper_abstract:WZYxJhvAvD`) point toward weight-level or fine-tuning-trace interpretability. **Persona Features Control Emergent Misalignment** (`paper_abstract:yjrVOxjkDR`) and the supplied persona transcript ask whether model personalities are already encoded inside the model rather than only induced by prompting, retrieval, or fine-tuning (`speech_transcript:c67ebb5a731bb2bd2f1d104c`).

This is where interpretability becomes product-relevant. If persona, hallucination, jailbreak susceptibility, RAG faithfulness, or edited knowledge can be represented as features, circuits, or subspaces, then systems can monitor and intervene before bad outputs emerge. But the reconciliation is careful: representation monitors are promising, not deployment-proven. Domain shift, adversarial prompts, model updates, quantization, retrieval changes, and hidden distribution changes can all break internal monitors. Moreover, interpretability is dual-use: the same steering knowledge that suppresses unsafe behavior can enable targeted manipulation.

The product implication is to treat representation monitors as part of a layered safety system, not as standalone guarantees. They should be evaluated under shift, red-team conditions, model revisions, and retrieval perturbations. They should be paired with output-level checks, uncertainty estimates, human review in high-stakes settings, and logging that supports post-incident forensic analysis.

### 7. Domain, medical, and brain alignment: high value, high validation burden

Domain-facing interpretability appears as a major theme, especially in medical and neuroscience contexts. **Medical Interpretability and Knowledge Maps of Large Language Models** (`paper_abstract:BhqFWlYKUi`) supplies evidence for layerwise medical knowledge maps and geometry, with transcript support from `speech_transcript:7ad72e7b96ace8b9273c1b56:segment:00000`. **The Mind’s Transformer** (`paper_abstract:PgIlCCNxdB`) and **Representational Alignment Across Model Layers and Brain Regions with Multi-Level Optimal Transport** (`paper_abstract:xz3hPommuG`) connect model representations to brain-region or cognitive alignment questions. The reconciliation also mentions **GARLIC** and **SuperMAN** (`paper_abstract:1MVeSLvfxU`, `paper_abstract:4ZAwmIaA9y`) as domain/science interpretability examples.

The attraction is obvious: if model internals can reveal medically meaningful knowledge organization, brain-like representational structure, or scientifically useful latent variables, interpretability becomes a discovery tool rather than only a debugging tool. However, the source pack repeatedly warns against overclaiming. Domain explanations can be plausible but wrong; shortcut features can masquerade as scientific structure; benchmark saturation can make explanations look better than they are; and alignment metrics can reflect dataset or architecture artifacts.

The field-level conclusion is that domain interpretability should be framed as hypothesis generation unless externally validated. A medical knowledge map is useful if it predicts clinical generalization, identifies failure modes, supports expert review, or improves model governance. A brain-alignment score is meaningful if it survives controls for architecture, stimulus choice, layer matching, and task confounds. In high-stakes domains, interpretability must meet both machine-learning evidence standards and domain-specific validation standards.

## Slide Brief

- **Slide seed 1 — “Interpretability after probes”**
Probes, attention, CKA, and feature labels show availability; causal patching, steering, ablation, and verification show use. Anchor with Bau’s activation-patching and binding evidence (`speech_transcript:155970efe913b0cbf5d1293b:segment:00028`–`00042`).

- **Slide seed 2 — “SAEs: the workhorse under audit”**
SAEs power feature discovery and monitoring, but evidence highlights theoretical limits, seed instability, metric failures, and weak interpretability/utility linkage (`paper_abstract:33wY6AI13k`, `4J2e3nWiC8`, `DSOTgzeH3w`, `EjInprGpk9`, `USyGD0eUod`, `Q4ooLNOFeR`).

- **Slide seed 3 — “Reasoning interpretability moves from CoT to trajectories”**
Single rationales are insufficient; use resampling, computational graphs, latent-planning probes, and causal checks (`paper_abstract:bVsAuIOvJ5`, `CxiNICq0Rr`, `H0B7pDTT0M`).

- **Slide seed 4 — “Multimodal interpretability is geometry + binding”**
VLMs expose spatial/temporal variables; CLIP-like alignment can be rigid but metric-sensitive; modality gaps and language priors complicate claims (`paper_abstract:2zXRGiorSu`, `DldwXCCP25`; `speech_transcript:9c26417942402905e477a50f:segment:00074`–`00083`; `speech_transcript:155970efe913b0cbf5d1293b:segment:00132`–`00139`).

- **Slide seed 5 — “Safety monitors are promising, not guarantees”**
Hallucination, RAG faithfulness, misbehavior, persona, and model editing are increasingly representation-localization problems, but deployment robustness under shift remains open (`paper_abstract:ShEDWasmDG`, `hgBZP67BkP`, `xJT4fXJr1Q`, `yjrVOxjkDR`, `WZYxJhvAvD`).

## References And Sources

- **Research/topic artifacts**
- Research ID: `iclr2026-live-production:10_interpretability_representation:d082d866412b`
- Topic ID: `10_interpretability_representation`
- Query plan path: `analysis/provenance/query_plans/10_interpretability_representation.json`
- Topic reconciliation JSON: `analysis/topic_reconciliations/10_interpretability_representation.json`
- Topic reconciliation markdown: `analysis/topic_reconciliations/10_interpretability_representation.md`
- Paper summary path: `analysis/exhaustive_summaries/10_interpretability_representation__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/10_interpretability_representation__transcripts.md`
- Full-read topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/10_interpretability_representation.json`
- Full-read receipt path: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`
- Reference ledger path: `analysis/topic_reference_ledgers/10_interpretability_representation.json`
- Reference validation path: `analysis/topic_reference_validation/10_interpretability_representation.json`

- **Main papers and IDs explicitly surfaced in the source pack**
- **Provably Explaining Neural Additive Models** — `paper_abstract:040ClRXMf3`; OpenReview `https://openreview.net/forum?id=040ClRXMf3`
- **The Deleuzian Representation Hypothesis** — `paper_abstract:10JEfJtiJM`; OpenReview `https://openreview.net/forum?id=10JEfJtiJM`
- **Patronus: Interpretable Diffusion Models with Prototypes** — `paper_abstract:1bz8CA8gPo`; OpenReview `https://openreview.net/forum?id=1bz8CA8gPo`
- **MICLIP: Learning to Interpret Representation in Vision Models** — `paper_abstract:28Hfz8RLcD`; OpenReview `https://openreview.net/forum?id=28Hfz8RLcD`
- **Circuit Insights: Towards Interpretability Beyond Activations** — `paper_abstract:2Jyb1yu3nN`; OpenReview `https://openreview.net/forum?id=2Jyb1yu3nN`
- **Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models** — `paper_abstract:2zXRGiorSu`; OpenReview `https://openreview.net/forum?id=2zXRGiorSu`
- **The Price of Amortized inference in Sparse Autoencoders** — `paper_abstract:33wY6AI13k`; OpenReview `https://openreview.net/forum?id=33wY6AI13k`
- **Priors in time: Missing inductive biases for language model interpretability** — `paper_abstract:4J2e3nWiC8`; OpenReview `https://openreview.net/forum?id=4J2e3nWiC8`
- **Semantic Regexes: Auto-Interpreting LLM Features with a Structured Language** — `paper_abstract:6GFznCBscH`; OpenReview `https://openreview.net/forum?id=6GFznCBscH`
- **Causal Interpretation of Neural Network Computations with Contribution Decomposition** — `paper_abstract:6jIc8m38gj`; OpenReview `https://openreview.net/forum?id=6jIc8m38gj`
- **Formal Mechanistic Interpretability: Automated Circuit Discovery with Provable Guarantees** — `paper_abstract:Timsb74vIY`
- **On the Limits of Sparse Autoencoders: A Theoretical Framework and Reweighted Remedy** — `paper_abstract:DSOTgzeH3w`
- **Sparse Autoencoders Trained on the Same Data Learn Different Features** — `paper_abstract:EjInprGpk9`
- **Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers** — `paper_abstract:USyGD0eUod`
- **Does Higher Interpretability Imply Better Utility? A Pairwise Analysis on Sparse Autoencoders** — `paper_abstract:Q4ooLNOFeR`
- **Thought Branches: Interpreting LLM Reasoning Requires Resampling** — `paper_abstract:bVsAuIOvJ5`
- **Verifying Chain-of-Thought Reasoning via Its Computational Graph** — `paper_abstract:CxiNICq0Rr`
- **Latent Planning Emerges with Scale** — `paper_abstract:H0B7pDTT0M`
- **CLIP Behaves like a Bag-of-Words Model Cross-modally but not Uni-modally** — `paper_abstract:DldwXCCP25`
- **HARP: Hallucination Detection via Reasoning Subspace Projection** — `paper_abstract:ShEDWasmDG`
- **Toward Faithful Retrieval-Augmented Generation with Sparse Autoencoders** — `paper_abstract:hgBZP67BkP`
- **Detecting Misbehaviors of Large Vision-Language Models by Evidential Uncertainty Quantification** — `paper_abstract:xJT4fXJr1Q`
- **Medical Interpretability and Knowledge Maps of Large Language Models** — `paper_abstract:BhqFWlYKUi`
- **The Mind’s Transformer** — `paper_abstract:PgIlCCNxdB`
- **Representational Alignment Across Model Layers and Brain Regions with Multi-Level Optimal Transport** — `paper_abstract:xz3hPommuG`
- **Persona Features Control Emergent Misalignment** — `paper_abstract:yjrVOxjkDR`
- **Dynamic Weight Grafting** — `paper_abstract:j5vRSKOHmO`
- **Watch the Weights** — `paper_abstract:WZYxJhvAvD`
- **When Thinking Backfires** — `paper_abstract:GpL66XgjjF`

- **Main transcript/talk artifacts**
- **David Bau, “Traces of Meaning and Binding in LLMs”**, Representational Alignment workshop — `speech_transcript:155970efe913b0cbf5d1293b:segment:00028`–`00042`; source artifact `storage/workshops/talk-media/Re-Align-Challenge/embedded-audio/talk_media_001_174cdda69d-raw.mp3`
- **Tracking Equivalent Mechanistic Interpretations Across Neural Networks** — `speech_transcript:01bfd27edb54034886445597:segment:00000`; source artifact `cache/acquisition-downloads/media_asset/poster-10011083/slideslive_audio/raw.mp3`
- **Linear Mechanisms for Spatial Temporal Reasoning in Vision Language Models** — `speech_transcript:59c4e3bc7db5672bd5bb017b:segment:00000`, `00001`
- **Reasoning Model Interpretability Requires New Techniques** — `speech_transcript:651b6c4bd268edd7a580b4b3:segment:00000`, `00001`
- **Decomposing Multimodal Embedding Spaces with Group-Sparse Autoencoders** — `speech_transcript:6e4825dee00befb448f4b9b9:segment:00000`
- **Medical Interpretability and Knowledge Maps of Large Language Models** — `speech_transcript:7ad72e7b96ace8b9273c1b56:segment:00000`
- Persona poster transcript — `speech_transcript:c67ebb5a731bb2bd2f1d104c`; source artifact `cache/acquisition-downloads/media_asset/poster-10006395/slideslive_audio/raw.mp3`
- Knowledge editing/memory poster transcript — `speech_transcript:8109bcb12cba33066d8debfc`; source artifact `cache/acquisition-downloads/media_asset/poster-10006424/slideslive_audio/raw.mp3`

- **Deep-dive paths visible in the source pack**
- `analysis/deep_dive_topics/10_interpretability_representati__dd01_when_do_sparse_autoenco__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd01_when_do_sparse_autoenco__heuristic.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd02_what_evidence_standard__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd02_what_evidence_standard__heuristic.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd03_can_reasoning_interpret__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd03_can_reasoning_interpret__heuristic.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd04_which_representation_ge__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd04_which_representation_ge__heuristic.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd05_how_reliable_are_repres__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd05_how_reliable_are_repres__heuristic.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd06_can_interpretability_in__global.md`
- `analysis/deep_dive_topics/10_interpretability_representati__dd06_can_interpretability_in__heuristic.md`

## Cross-References

- **Representational Alignment** — visible via the Re-Align workshop and David Bau’s **“Traces of Meaning and Binding in LLMs”** talk; closely related to brain/model alignment, CKA critique, and multimodal canonicalization.
- **Reasoning model interpretability** — connected through **Thought Branches**, **Verifying Chain-of-Thought Reasoning via Its Computational Graph**, **Latent Planning Emerges with Scale**, and the transcript **Reasoning Model Interpretability Requires New Techniques**.
- **Multimodal and vision-language models** — connected through VLM spatiotemporal mechanisms, CLIP geometry, modality gaps, group-sparse multimodal autoencoders, and language-prior failures.
- **Safety, hallucination, and RAG reliability** — connected through HARP, SAE-based RAG faithfulness, LVLM uncertainty/misbehavior detection, persona features, and model editing traces.
- **Scientific, medical, and brain alignment** — connected through medical knowledge maps, multi-level optimal transport for brain/model alignment, and domain-specific interpretability tools.
- **Model editing and knowledge updating** — connected through **Knowledge Smith**, **Dynamic Weight Grafting**, **Watch the Weights**, and representation-localized views of updating and forgetting.

## Recommendations

- **For follow-up reading:** Start with Bau’s **“Traces of Meaning and Binding in LLMs”** transcript segments (`speech_transcript:155970efe913b0cbf5d1293b:segment:00028`–`00042`) to ground the causal-intervention narrative, then read **Provably Explaining Neural Additive Models**, **Semantic Regexes**, **The Price of Amortized inference in Sparse Autoencoders**, **Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models**, and the SAE-critical papers on limits, seed instability, and metric failure.

- **For deck emphasis:** Lead with “interpretability after probes.” A strong deck should visually separate weak, medium, and strong evidence: decodability/similarity; localization; causal intervention; robustness; formal guarantee; domain validation.

- **For SAE coverage:** Present SAEs as both a platform and a problem. Emphasize their usefulness for feature discovery and monitoring, but pair every positive example with the current concerns: identifiability, seed instability, metric validity, and uncertain causal use.

- **For reasoning models:** Avoid treating chain-of-thought as the interpretability object. Emphasize trajectory resampling, computational graphs, latent planning, and intervention-based verification.

- **For multimodal systems:** Frame alignment claims carefully. Distinguish rigid geometric alignment, semantic alignment, causal transfer, and deployment robustness. Use the canonicalization-vs-CKA-critique tension as the central slide story.

- **For safety/product teams:** Treat representation monitors as early-warning signals, not guarantees. Evaluate them under model updates, adversarial prompts, retrieval perturbations, domain shift, and distribution drift. Pair internal monitors with output checks and human-in-the-loop review where stakes are high.

- **For domain/science applications:** Require external validation. Medical, biological, and brain-alignment interpretations should be positioned as hypothesis-generating unless they predict expert-validated structure, downstream generalization, or clinically/scientifically meaningful outcomes.

## Questions For Further Investigation

- When do SAE features correspond to stable, causally used model variables rather than training-seed artifacts or labeling conveniences?

- Which intervention protocols best distinguish “feature is decodable” from “feature is used,” especially when computation is distributed across layers or timesteps?

- Can formal circuit-discovery guarantees scale beyond restricted settings without losing tractability or becoming too assumption-dependent?

- What is the best evaluation standard for auto-interpretability labels such as semantic regexes: human agreement, causal steering, downstream utility, or robustness under distribution shift?

- How should reasoning interpretability evaluate latent planning when the model’s useful computation is not faithfully exposed in chain-of-thought?

- For multimodal models, how can we distinguish true semantic alignment from architecture-, layer-, dataset-, or stimulus-driven metric artifacts?

- What benchmarks would show that representation-level hallucination or RAG-faithfulness monitors remain reliable after model updates, retrieval changes, and adversarial prompting?

- In medical and brain-alignment work, what level of domain validation is sufficient to claim discovery rather than plausible visualization?

- How should interpretability research manage dual-use risk when the same feature localization can support both safety interventions and adversarial steering?

- The supplied current narrative chunks include several weakly related artifacts from offline RL, dataset distillation, corruptible labels, single-cell diffusion, traffic diffusion, and decision-model axioms. Further verification should separate these from the interpretability corpus unless they are intentionally used for broader representation-learning context.
