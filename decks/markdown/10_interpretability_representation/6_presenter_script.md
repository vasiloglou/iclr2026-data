# Structured Presenter Script

### [SLIDE 1] sl_01_interpretability-after-probes
**SAY:**
> Interpretability after probes. Interpretability after probes: the field frame and its anchor evidence. Representational Alignment is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: David Bau talk and Representational Alignment panel; Catch, Adapt, and Operate: Monitoring ML Models Under Drift; Geometry-grounded Representation Learning and Generative Modeling; The 3rd Workshop on Test-Time Updates (TTU); and David Bau - Representational Alignment. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Circuit Insights: Towards Interpretability Beyond Activations; From Data Statistics to Feature Geometry; and The Price of Amortized inference in Sparse Autoencoders. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_interpretability-after-probes-from-presenc
**SAY:**
> Interpretability after probes: from presence to causal use. Interpretability after probes: from presence to causal use: An evidence hierarchy ladder rising from decodability/similarity through localization to causal use, steerability, robustness, and formal guarantee. Representational Alignment is the source to keep in mind here.

### [SLIDE 4] sl_03_activation-patching-as-brain-surgery-on-ll
**SAY:**
> Activation patching as brain surgery on LLM meaning. Activation patching as brain surgery on LLM meaning: Pipeline from logit-lens read-out of internal concepts to activation patching and transplant, validating causal use of binding structure. David Bau talk: Traces of Meaning and Binding in LLMs is the source to keep in mind here.

### [SLIDE 5] sl_04_high-probe-accuracy-does-not-guarantee-a-s
**SAY:**
> High probe accuracy does not guarantee a steerable direction. High probe accuracy does not guarantee a steerable direction: A two-axis map separating probe decodability from steerability, with quadrants showing where high probe scores fail to yield controllable directions. Giovanni Occhipinti talk: White-Box Approaches to Improve Monitorability of LLMs for Safety at Test-Time is the source to keep in mind here.

### [SLIDE 6] sl_05_chain-of-thought-is-not-the-interpretabili
**SAY:**
> Chain-of-thought is not the interpretability object. Chain-of-thought is not the interpretability object: Matrix comparing long opaque traces versus short verifiable traces across faithfulness, human interpretability, and induced trust. Subbarao Kambhampati talk: Humans and LLMs: Two Great Systems Separated by a Common Language is the source to keep in mind here.

### [SLIDE 7] sl_06_the-unresolved-unit-of-explanation-problem
**SAY:**
> The unresolved unit-of-explanation problem. The unresolved unit-of-explanation problem: Matrix of candidate explanatory units against the evidence each can and cannot supply: decodability, localization, causal use, human readability. Circuit Insights: Towards Interpretability Beyond Activations is the source to keep in mind here.

### [SLIDE 8] sl_07_causal-decomposition-raises-the-explanator
**SAY:**
> Causal decomposition raises the explanatory standard. Causal decomposition raises the explanatory standard: Pipeline from dense activations to sparse motifs to causal intervention to predicted behavioral change, with a rejection branch for non-causal candidates. Causal Interpretation of Neural Network Computations with Contribution Decomposition is the source to keep in mind here.

### [SLIDE 9] sl_08_what-still-resists-a-clean-mechanism-accou
**SAY:**
> What still resists a clean mechanism account. What still resists a clean mechanism account: Two models scored identical under CKA but separated by representation holonomy, with the holonomy axis tracking robustness. Gauge-invariant representation holonomy is the source to keep in mind here.

### [SLIDE 10] sl_09_saes-as-interpretability-infrastructure-di
**SAY:**
> SAEs as interpretability infrastructure: discovery before theory. SAEs as interpretability infrastructure: discovery before theory: Pipeline from dense LLM activations through SAE encoding to sparse labeled features, with open-question annotations at each stage. Francesco Locatello talk is the source to keep in mind here.

### [SLIDE 11] sl_10_amortized-inference-and-missing-temporal-p
**SAY:**
> Amortized inference and missing temporal priors distort SAE. Amortized inference and missing temporal priors distort SAE: Matrix contrasting standard SAEs against amortization-aware and temporal variants across inference cost, temporal fidelity, and feature artifacts. The Price of Amortized inference in Sparse Autoencoders is the source to keep in mind here.

### [SLIDE 12] sl_11_high-interpretability-scores-do-not-certif
**SAY:**
> High interpretability scores do not certify recovered computation. High interpretability scores do not certify recovered computation: Chart showing auto-interp/reconstruction scores for trained vs random transformers overlapping, with a separate axis for causal validation. Automated Interpretability Metrics Do Not Distinguish Trained and Random Transformers is the source to keep in mind here.

### [SLIDE 13] sl_12_from-candidate-features-to-causal-use-the
**SAY:**
> From candidate features to causal use: the standard SAEs must meet. From candidate features to causal use: the standard SAEs must meet: Map from SAE feature discovery to validated mechanism, showing the confounds (entanglement, shortcuts, seed variance) that block the path. Francesco Locatello, Speculations on Scientific Discovery post AGI is the source to keep in mind here.

### [SLIDE 14] sl_13_the-lookback-mechanism-pointers-that-survi
**SAY:**
> The lookback mechanism: pointers that survive intervention. The lookback mechanism: pointers that survive intervention: Lookback pipeline mapping character-object-state triples to Ordering IDs in a low-rank subspace, with an intervention arrow changing tracked belief. Language Models Use Lookbacks to Track Beliefs is the source to keep in mind here.

### [SLIDE 15] sl_14_filter-heads-a-portable-predicate-mechanis
**SAY:**
> Filter heads: a portable predicate mechanism. Filter heads: a portable predicate mechanism: Filter heads extracting a portable predicate vector that drives list filtering across multiple input regimes. LLMs Process Lists With General Filter Heads is the source to keep in mind here.

### [SLIDE 16] sl_15_token-alignment-heads-are-causally-necessa
**SAY:**
> Token alignment heads are causally necessary for translation. Token alignment heads are causally necessary for translation: Ablation chart showing sharp translation degradation when sparse token alignment heads are removed versus random head ablation. Token Alignment Heads: Unveiling Attention's Role in LLM Multilingual Translation is the source to keep in mind here.

### [SLIDE 17] sl_16_decomposing-in-context-learning-into-causa
**SAY:**
> Decomposing in-context learning into causal head roles. Decomposing in-context learning into causal head roles: ICL decomposed into TR-head alignment and TL-head rotation, plus a denoising-head information-removal pathway with ablation effect. Localizing Task Recognition and Task Learning in In-Context Learning via Attention Head Analysis is the source to keep in mind here.

### [SLIDE 18] sl_17_localizing-and-repairing-computation-that
**SAY:**
> Localizing and repairing computation that intervention validates. Localizing and repairing computation that intervention validates: Two intervention loops: weight grafting localizing recall pathways and attribution-graph-guided transcoder edits correcting CoT errors. Dynamic Weight Grafting: Localizing Finetuned Factual Knowledge in Transformers is the source to keep in mind here.

### [SLIDE 19] sl_18_binding-in-vlms-reduces-to-content-indepen
**SAY:**
> Binding in VLMs reduces to content-independent spatial indexing. Binding in VLMs reduces to content-independent spatial indexing: Spatial/temporal ID binding pipeline in VLMs and where indexing failures inject binding errors. Linear Mechanisms for Spatiotemporal Reasoning in Vision Language Models is the source to keep in mind here.

### [SLIDE 20] sl_19_contrastive-binding-is-unimodal-but-breaks
**SAY:**
> Contrastive binding is unimodal but breaks at cross-modal. Contrastive binding is unimodal but breaks at cross-modal: Where binding survives and fails across CLIP modalities, and which sparse atoms carry alignment. CLIP Behaves like a Bag-of-Words Model Cross-modally but not Uni-modally is the source to keep in mind here.

### [SLIDE 21] sl_20_seeing-is-not-believing-visual-evidence-pr
**SAY:**
> Seeing is not believing: visual evidence present but not used. Seeing is not believing: visual evidence present but not used: Visual information pathway from ViT sinks to integration point, and where evidence stops driving the answer. Seeing but Not Believing: Probing the Disconnect Between Visual Attention and Answer Correctness in VLMs is the source to keep in mind here.

### [SLIDE 22] sl_21_alignment-metrics-are-conditional-measurem
**SAY:**
> Alignment metrics are conditional measurements, not semantics. Alignment metrics are conditional measurements, not semantics: Orthogonal alignment that transfers vs. CKA scores confounded by measurement conditions. Sharut Gupta talk: Canonicalizing Multi-modal Contrastive Representation Learning is the source to keep in mind here.

### [SLIDE 23] sl_22_safety-monitors-are-representation-localiz
**SAY:**
> Safety monitors are representation-localization, held. Safety monitors are representation-localization, held: Pipeline from SAE feature discovery to causal validation: locate persona feature, ablate to predict, steer to drive misaligned behavior. Persona Features Control Emergent Misalignment is the source to keep in mind here.

### [SLIDE 24] sl_23_internal-state-monitors-for-hallucination
**SAY:**
> Internal-state monitors for hallucination and misbehavior: signal,. Internal-state monitors for hallucination and misbehavior: signal,: Two internal-state monitors compared by signal source, failure decomposition, and the regime where confidence degrades. Toward Faithful Retrieval-Augmented Generation with Sparse Autoencoders is the source to keep in mind here.

### [SLIDE 25] sl_24_deployment-shift-fine-tuning-and-adversari
**SAY:**
> Deployment shift: fine-tuning and adversarial influence rewrite. Deployment shift: fine-tuning and adversarial influence rewrite: Two shift-detection signals: weight-difference detection rates and topological compression under adversarial influence. Watch the Weights: Unsupervised monitoring and control of fine-tuned LLMs is the source to keep in mind here.

### [SLIDE 26] sl_25_entanglement-and-dual-use-the-limits-of-lo
**SAY:**
> Entanglement and dual-use: the limits of localized safety control. Entanglement and dual-use: the limits of localized safety control: Map of entanglement and dual-use limits: shared neurons couple reasoning and safety; steering capability cuts both ways. When Thinking Backfires: Mechanistic Insights into Reason-induced Misalignment is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
