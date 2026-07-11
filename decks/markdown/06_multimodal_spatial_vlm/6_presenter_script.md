# Structured Presenter Script

### [SLIDE 1] sl_01_multimodal-intelligence-and-spatial-founda
**SAY:**
> Multimodal intelligence and spatial foundation models. Multimodal intelligence and spatial foundation models: the cluster map and its anchor evidence. ICLR 2026 Workshop on Multimodal Intelligence: Next Token Prediction and Beyond is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Mike Shaw - Multimodal Intelligence workshop; Oral Session 5B Video and scene generation; Memory-T1: Reinforcement Learning for Temporal Reasoning in Multi-session Agents; Geometry-grounded Representation Learning and Generative Modeling; and Principled Design for Trustworthy. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with How well does GPT-4o understand vision? benchmark; Geek 3D geometry benchmark; and GPT4Scene. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_from-caption-plus-answer-to-persistent-spa
**SAY:**
> From caption-plus-answer to persistent spatial world state. From caption-plus-answer to persistent spatial world state: Contrast pipeline: static VQA path (image -> caption -> answer) versus spatial world-modeling path (video -> persistent state -> evidence selection -> action re. ICLR 2026 Workshop on Multimodal Intelligence: Next Token Prediction and Beyond is the source to keep in mind here.

### [SLIDE 4] sl_03_semantic-generalists-geometric-specialists
**SAY:**
> Semantic generalists, geometric specialists: the GPT-4o gap. Semantic generalists, geometric specialists: the GPT-4o gap: Bar comparison of MFM performance against specialist baselines, separated into semantic tasks (high) versus geometric depth/normal tasks (low). How well does GPT-4o understand vision? benchmark is the source to keep in mind here.

### [SLIDE 5] sl_04_3d-geometry-and-comprehensive-spatial-benc
**SAY:**
> 3D geometry and comprehensive spatial benchmarks expose deep gaps. 3D geometry and comprehensive spatial benchmarks expose deep gaps: Matrix of spatial benchmarks (rows) against capability axes (columns) showing consistent model deficits across geometric and compositional spatial tasks. Geek 3D geometry benchmark is the source to keep in mind here.

### [SLIDE 6] sl_05_mental-models-from-limited-views-near-rand
**SAY:**
> Mental models from limited views: near-random without scaffolds. Mental models from limited views: near-random without scaffolds: Pipeline showing limited-view inputs feeding a map-then-reason scaffold trained with SFT+RL, with performance bars rising from near-random toward but below huma. MMSI-Bench is the source to keep in mind here.

### [SLIDE 7] sl_06_map-reading-the-open-frontier-40-points-be
**SAY:**
> Map reading: the open frontier 40 points below humans. Map reading: the open frontier 40 points below humans: Gap chart placing Frida/3DOP map-reasoning model scores against human baseline, broken down by failure category, anchoring the section's spatial-bottleneck thes. Frida / 3DOP map reasoning benchmark is the source to keep in mind here.

### [SLIDE 8] sl_07_bev-maps-and-subspace-cues-make-video-evid
**SAY:**
> BEV maps and subspace cues make video evidence explicit. BEV maps and subspace cues make video evidence explicit: Two parallel pipelines: GPT4Scene projecting video to BEV+IDs, and VideoAnchor imposing subspace structure over per-frame cues feeding a video VLM.

### [SLIDE 9] sl_08_camera-geometry-as-a-prerequisite-not-meta
**SAY:**
> Camera geometry as a prerequisite, not metadata. Camera geometry as a prerequisite, not metadata: A unified model fusing language tokens, image tokens, and explicit camera intrinsics/extrinsics feeding both an understanding head and a diffusion generation he. Thinking with Camera: A Unified Multimodal Model for Camera-Centric Understanding and Generation is the source to keep in mind here.

### [SLIDE 10] sl_09_gaussian-substrates-carry-spatially-disent
**SAY:**
> Gaussian substrates carry spatially disentangled 3D features. Gaussian substrates carry spatially disentangled 3D features: Text and image encoders aligning into a disentangled 3D Gaussian Splatting field that exposes spatially-aware features to a downstream reasoner. TIGaussian: Disentangle Gaussians for Spatial-Awared Text-Image-3D Alignment is the source to keep in mind here.

### [SLIDE 11] sl_10_one-stack-maps-cameras-subspaces-and-gauss
**SAY:**
> One stack: maps, cameras, subspaces, and Gaussian fields. One stack: maps, cameras, subspaces, and Gaussian fields: A matrix mapping four explicit-structure methods to the world-interface gap each one fills in implicit VLM embeddings. GPT4Scene is the source to keep in mind here.

### [SLIDE 12] sl_11_two-substrates-for-space-explicit-geometry
**SAY:**
> Two substrates for space: explicit geometry vs. token-level IDs. Two substrates for space: explicit geometry vs. token-level IDs: Side-by-side of explicit-geometry foundation models versus token-level spatial-ID mechanisms, with a bridge column. Dens3R is the source to keep in mind here.

### [SLIDE 13] sl_12_spatial-ids-are-causal-not-just-correlatio
**SAY:**
> Spatial IDs are causal, not just correlational. Spatial IDs are causal, not just correlational: Flow of spatial information from image patches through modality-merging layers into object tokens, with an intervention arrow injecting steered spatial IDs. Linear mechanisms for spatial-temporal reasoning in VLMs is the source to keep in mind here.

### [SLIDE 14] sl_13_the-geometry-pole-unified-prediction-and-f
**SAY:**
> The geometry pole: unified prediction and feed-forward. The geometry pole: unified prediction and feed-forward: Multi-view input feeding a unified geometry predictor and a streaming feed-forward reconstructor emitting pose, point maps, and Gaussians. Dens3R is the source to keep in mind here.

### [SLIDE 15] sl_14_bridging-the-poles-decouple-2d-semantics-f
**SAY:**
> Bridging the poles: decouple 2D semantics from 3D priors,. Bridging the poles: decouple 2D semantics from 3D priors,: A bridge diagram linking 2D VLM semantics and 3D geometric priors via GeoPurify, with FlashWorld marking the photorealism-vs-physical-correctness axis.

### [SLIDE 16] sl_15_long-video-is-evidence-selection-not-longe
**SAY:**
> Long video is evidence selection, not longer context. Long video is evidence selection, not longer context: Pipeline from raw stream through evidence-selection stages to a grounded answer, contrasted with brute-force full-context ingestion. IV-Bench is the source to keep in mind here.

### [SLIDE 17] sl_16_streaming-forces-the-hard-question-when-is
**SAY:**
> Streaming forces the hard question: when is enough evidence. Streaming forces the hard question: when is enough evidence: Timeline axis showing evidence accumulation versus answer-timing decision, with failure regions for premature and late responses. QIVD streaming audio-video benchmark is the source to keep in mind here.

### [SLIDE 18] sl_17_compression-s-hidden-cost-dropping-rare-de
**SAY:**
> Compression's hidden cost: dropping rare decisive cues. Compression's hidden cost: dropping rare decisive cues: Matrix contrasting average-accuracy-optimized compression against causal-value-aware retention across cue types. FLoC is the source to keep in mind here.

### [SLIDE 19] sl_18_active-perception-surprise-driven-sampling
**SAY:**
> Active perception: surprise-driven sampling and iterative evidence. Active perception: surprise-driven sampling and iterative evidence: Loop showing active evidence-seeking: hypothesis rescoring and surprise detection feeding back into timestamp, frame-rate, and resolution selection. Poster: SPIKE / video LLMs meet Bayesian surprise is the source to keep in mind here.

### [SLIDE 20] sl_19_longer-multimodal-reasoning-can-degrade-vi
**SAY:**
> Longer multimodal reasoning can degrade visual grounding. Longer multimodal reasoning can degrade visual grounding: Accuracy versus reasoning length, showing grounding decay as attention drifts off visual tokens past an optimal chain length. More Thought, Less Accuracy? is the source to keep in mind here.

### [SLIDE 21] sl_20_cold-start-data-and-visual-rewards-keep-rl
**SAY:**
> Cold-start data and visual rewards keep RL honest. Cold-start data and visual rewards keep RL honest: Staged multimodal RL pipeline showing cold-start, visual perception rewards, and verifier-backed process supervision gating policy updates. MM-HELIX is the source to keep in mind here.

### [SLIDE 22] sl_21_attribution-aware-rl-updates-only-the-cons
**SAY:**
> Attribution-aware RL updates only the consequential tokens. Attribution-aware RL updates only the consequential tokens: Uniform trace-level reward versus attribution-aware token-level reward, contrasting credit assignment and grounding outcomes. PAPO is the source to keep in mind here.

### [SLIDE 23] sl_22_agentic-multimodal-tool-use-is-brittle-bel
**SAY:**
> Agentic multimodal tool use is brittle below 50% goal accuracy. Agentic multimodal tool use is brittle below 50% goal accuracy: AgentX failure breakdown: goal accuracy ceiling versus human, with stacked error categories across 14 tools and 828 tasks. AgentX benchmark is the source to keep in mind here.

### [SLIDE 24] sl_23_embodied-cognition-degrades-with-interacti
**SAY:**
> Embodied cognition degrades with interaction length. Embodied cognition degrades with interaction length: ENACT accuracy versus interaction length, with forward-prediction and inverse-matching curves diverging and error-type breakdown. ENACT embodied reasoning benchmark is the source to keep in mind here.

### [SLIDE 25] sl_24_decouple-language-and-action-to-keep-both
**SAY:**
> Decouple language and action to keep both — InstructVLA. Decouple language and action to keep both — InstructVLA: InstructVLA pipeline: shared multimodal encoder, decoupled language head and frozen action expert connected via latent action tokens, trained on hierarchical em.

### [SLIDE 26] sl_25_deployment-gates-domain-native-validation
**SAY:**
> Deployment gates: domain-native validation and pixels-to-actions. Deployment gates: domain-native validation and pixels-to-actions: Deployment gate map: domain-native validation axis (medical, geospatial, scientific) against safety axis (pixels-to-actions), with FETAL-GAUGE and AFAA framing. FETAL-GAUGE: A BENCHMARK FOR ASSESSING VISION-LANGUAGE MODELS IN FETAL ULTRASOUND is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
