# Multimodal intelligence and spatial foundation models

<!--
GENERATED: 2026-06-15T10:48:18.195005
PRESENTATION_ID: 06_multimodal_spatial_vlm
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 06_multimodal_spatial_vlm
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Multimodal intelligence and spatial foundation models

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_multimodal-intelligence-and-spatial-founda
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-001, SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 corpus reframes Multimodal intelligence and spatial foundation models around: Spatial reasoning is the bottleneck beyond VQA; The remedy is explicit spatial structure, not scale; Hybrid stack: geometry foundations and spatial IDs.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 corpus reframes Multimodal intelligence and spatial foundation models around: Spatial reasoning is the bottleneck beyond VQA; The remedy is explicit spatial structure, not scale; Hybrid stack: geometry foundations and spatial IDs.
-->

---

## Slide 2: From caption-plus-answer to persistent spatial world state

- Establish that spatial reasoning, not semantics, is the bottleneck blocking next-gen multimodal intelligence.
- Evidence: SRC-001, SRC-002
- Visual: mechanism_pipeline: Contrast pipeline: static VQA path (image -> caption -> answer) versus spatial world-modeling path (video -> persistent state -> evidence selection -> action reasoning) | components: Static image input; Caption generator; Answer head; Video stream input; Persistent spatial state; Evidence selector; Action/constraint reasoner | edges: Static image -> Caption -> Answer; Video stream -> Persistent spatial state; Persistent spatial state -> Evidence selector -> Action reasoner

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_from-caption-plus-answer-to-persistent-spa
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: mechanism_pipeline: Contrast pipeline: static VQA path (image -> caption -> answer) versus spatial world-modeling path (video -> persistent state -> evidence selection -> action reasoning) | components: Static image input; Caption generator; Answer head; Video stream input; Persistent spatial state; Evidence selector; Action/constraint reasoner | edges: Static image -> Caption -> Answer; Video stream -> Persistent spatial state; Persistent spatial state -> Evidence selector -> Action reasoner
NARRATION_BEAT: Mike Shaw's MM_Intelligence workshop framing reorganizes unified multimodal understanding and generation around video-text correspondence, video understanding, and video generation as pillars of next-generation foundation models. That framing matters because video — unlike static VQA — forces object permanence, viewpoint change, and causal sequencing, the exact properties that 'caption plus answer' pipelines can route around.
FIGURE_NEED: mechanism_pipeline: Contrast pipeline: static VQA path (image -> caption -> answer) versus spatial world-modeling path (video -> persistent state -> evidence selection -> action reasoning) | components: Static image input; Caption generator; Answer head; Video stream input; Persistent spatial state; Evidence selector; Action/constraint reasoner | edges: Static image -> Caption -> Answer; Video stream -> Persistent spatial state; Persistent spatial state -> Evidence selector -> Action reasoner
SPEAKER_NOTES: Mike Shaw's MM_Intelligence workshop framing reorganizes unified multimodal understanding and generation around video-text correspondence, video understanding, and video generation as pillars of next-generation foundation models. That framing matters because video — unlike static VQA — forces object permanence, viewpoint change, and causal sequencing, the exact properties that 'caption plus answer' pipelines can route around.
-->

---

## Slide 3: Semantic generalists, geometric specialists: the GPT-4o gap

- Establish that spatial reasoning, not semantics, is the bottleneck blocking next-gen multimodal intelligence.
- Evidence: SRC-002, SRC-003
- Visual: evidence_chart: Bar comparison of MFM performance against specialist baselines, separated into semantic tasks (high) versus geometric depth/normal tasks (low) | components: GPT-4o / MFM generalist; Task-specialist baseline; Semantic recognition tasks; Depth estimation; Surface-normal estimation; Human/specialist ceiling | data: MFMs respectable generalists, behind specialists; Semantic >> geometric (depth, normals) | edges: Semantic tasks -> small gap to specialist; Geometric tasks -> large gap to specialist

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_semantic-generalists-geometric-specialists
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-002, SRC-003
VISUAL_ROLE: evidence_chart: Bar comparison of MFM performance against specialist baselines, separated into semantic tasks (high) versus geometric depth/normal tasks (low) | components: GPT-4o / MFM generalist; Task-specialist baseline; Semantic recognition tasks; Depth estimation; Surface-normal estimation; Human/specialist ceiling | data: MFMs respectable generalists, behind specialists; Semantic >> geometric (depth, normals) | edges: Semantic tasks -> small gap to specialist; Geometric tasks -> large gap to specialist
NARRATION_BEAT: The 'How well does GPT-4o understand vision?' benchmark evaluates multimodal foundation models across standard computer-vision tasks and finds them respectable generalists that are nonetheless significantly behind task specialists. The split is diagnostic: semantic tasks are much stronger than geometric depth and surface-normal estimation, exactly the signal predicting where spatial reasoning will break.
FIGURE_NEED: evidence_chart: Bar comparison of MFM performance against specialist baselines, separated into semantic tasks (high) versus geometric depth/normal tasks (low) | components: GPT-4o / MFM generalist; Task-specialist baseline; Semantic recognition tasks; Depth estimation; Surface-normal estimation; Human/specialist ceiling | data: MFMs respectable generalists, behind specialists; Semantic >> geometric (depth, normals) | edges: Semantic tasks -> small gap to specialist; Geometric tasks -> large gap to specialist
SPEAKER_NOTES: The 'How well does GPT-4o understand vision?' benchmark evaluates multimodal foundation models across standard computer-vision tasks and finds them respectable generalists that are nonetheless significantly behind task specialists. The split is diagnostic: semantic tasks are much stronger than geometric depth and surface-normal estimation, exactly the signal predicting where spatial reasoning will break.
-->

---

## Slide 4: 3D geometry and comprehensive spatial benchmarks expose deep gaps

- Establish that spatial reasoning, not semantics, is the bottleneck blocking next-gen multimodal intelligence.
- Evidence: SRC-003, SRC-004, SRC-005
- Visual: comparison_matrix: Matrix of spatial benchmarks (rows) against capability axes (columns) showing consistent model deficits across geometric and compositional spatial tasks | components: Geek (polyhedra geometry); OmniSpatial (comprehensive); Ego3D-Bench (egocentric multi-view); 3D reconstruction axis; Mental rotation axis; Compositional spatial axis; Real-world environment axis | data: Geek: foundation models lack precise geometric reasoning; OmniSpatial: large comprehensive spatial gaps | edges: Geek -> geometry/mental-rotation deficit; OmniSpatial -> compositional spatial deficit; Ego3D-Bench -> multi-view 3D QA deficit

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_3d-geometry-and-comprehensive-spatial-benc
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-003, SRC-004, SRC-005
APPROVED_SOURCE_LABELS: SRC-003, SRC-004, SRC-005
VISUAL_ROLE: comparison_matrix: Matrix of spatial benchmarks (rows) against capability axes (columns) showing consistent model deficits across geometric and compositional spatial tasks | components: Geek (polyhedra geometry); OmniSpatial (comprehensive); Ego3D-Bench (egocentric multi-view); 3D reconstruction axis; Mental rotation axis; Compositional spatial axis; Real-world environment axis | data: Geek: foundation models lack precise geometric reasoning; OmniSpatial: large comprehensive spatial gaps | edges: Geek -> geometry/mental-rotation deficit; OmniSpatial -> compositional spatial deficit; Ego3D-Bench -> multi-view 3D QA deficit
NARRATION_BEAT: The Geek 3D geometry benchmark uses polyhedra to probe 3D reconstruction, symmetry detection, mental rotation, and zero-shot polyhedron classification, and finds that current foundation models lack precise geometric reasoning — a clean isolation of geometry from semantics. OmniSpatial, positioned by Jia, Qi, Zhang and colleagues as a comprehensive spatial reasoning benchmark for VLMs, converges on the same conclusion across 3D QA, compositional spatial capability, and spatial visualization.
FIGURE_NEED: comparison_matrix: Matrix of spatial benchmarks (rows) against capability axes (columns) showing consistent model deficits across geometric and compositional spatial tasks | components: Geek (polyhedra geometry); OmniSpatial (comprehensive); Ego3D-Bench (egocentric multi-view); 3D reconstruction axis; Mental rotation axis; Compositional spatial axis; Real-world environment axis | data: Geek: foundation models lack precise geometric reasoning; OmniSpatial: large comprehensive spatial gaps | edges: Geek -> geometry/mental-rotation deficit; OmniSpatial -> compositional spatial deficit; Ego3D-Bench -> multi-view 3D QA deficit
SPEAKER_NOTES: The Geek 3D geometry benchmark uses polyhedra to probe 3D reconstruction, symmetry detection, mental rotation, and zero-shot polyhedron classification, and finds that current foundation models lack precise geometric reasoning — a clean isolation of geometry from semantics. OmniSpatial, positioned by Jia, Qi, Zhang and colleagues as a comprehensive spatial reasoning benchmark for VLMs, converges on the same conclusion across 3D QA, compositional spatial capability, and spatial visualization.
-->

---

## Slide 5: Mental models from limited views: near-random without scaffolds

- Establish that spatial reasoning, not semantics, is the bottleneck blocking next-gen multimodal intelligence.
- Evidence: SRC-006, SRC-007
- Visual: mechanism_pipeline: Pipeline showing limited-view inputs feeding a map-then-reason scaffold trained with SFT+RL, with performance bars rising from near-random toward but below human | components: Limited multi-view frames; Baseline VLM (near-random); Map-then-reason scaffold; SFT stage; RL stage; Unseen-space reasoning output; Human baseline | data: Baseline VLMs near-random on mental modeling; Map-then-reason + RL improves unseen-space reasoning | edges: Limited views -> baseline VLM -> near-random; Limited views -> map-then-reason scaffold -> SFT+RL -> improved reasoning; Improved reasoning -> still below human baseline

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_mental-models-from-limited-views-near-rand
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-006, SRC-007
APPROVED_SOURCE_LABELS: SRC-006, SRC-007
VISUAL_ROLE: mechanism_pipeline: Pipeline showing limited-view inputs feeding a map-then-reason scaffold trained with SFT+RL, with performance bars rising from near-random toward but below human | components: Limited multi-view frames; Baseline VLM (near-random); Map-then-reason scaffold; SFT stage; RL stage; Unseen-space reasoning output; Human baseline | data: Baseline VLMs near-random on mental modeling; Map-then-reason + RL improves unseen-space reasoning | edges: Limited views -> baseline VLM -> near-random; Limited views -> map-then-reason scaffold -> SFT+RL -> improved reasoning; Improved reasoning -> still below human baseline
NARRATION_BEAT: MMSI-Bench, with MindCube from Wang, Yin, Zhang and colleagues, demonstrates that current VLMs are near-random when asked to construct a spatial mental model from limited views — the core operation a world model must perform. Their fix is mechanistic: an explicit map-then-reason training scaffold plus reinforcement learning substantially improves reasoning about unseen space, showing the deficit is addressable but not free.
FIGURE_NEED: mechanism_pipeline: Pipeline showing limited-view inputs feeding a map-then-reason scaffold trained with SFT+RL, with performance bars rising from near-random toward but below human | components: Limited multi-view frames; Baseline VLM (near-random); Map-then-reason scaffold; SFT stage; RL stage; Unseen-space reasoning output; Human baseline | data: Baseline VLMs near-random on mental modeling; Map-then-reason + RL improves unseen-space reasoning | edges: Limited views -> baseline VLM -> near-random; Limited views -> map-then-reason scaffold -> SFT+RL -> improved reasoning; Improved reasoning -> still below human baseline
SPEAKER_NOTES: MMSI-Bench, with MindCube from Wang, Yin, Zhang and colleagues, demonstrates that current VLMs are near-random when asked to construct a spatial mental model from limited views — the core operation a world model must perform. Their fix is mechanistic: an explicit map-then-reason training scaffold plus reinforcement learning substantially improves reasoning about unseen space, showing the deficit is addressable but not free.
-->

---

## Slide 6: Map reading: the open frontier 40 points below humans

- Establish that spatial reasoning, not semantics, is the bottleneck blocking next-gen multimodal intelligence.
- Evidence: SRC-008, SRC-004, SRC-001
- Visual: evidence_chart: Gap chart placing Frida/3DOP map-reasoning model scores against human baseline, broken down by failure category, anchoring the section's spatial-bottleneck thesis | components: Frida/3DOP map reasoning; Human baseline; Legend interpretation; Symbol grounding; Topology reasoning; Multi-map merging; Best current VLM | data: Best models >40 percentage points below humans; Failures across legends, symbols, topology, scale | edges: Best VLM -> >40pt gap to human baseline; Map input -> legend/symbol/topology errors; Multi-map merging -> compounded failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_map-reading-the-open-frontier-40-points-be
BLUEPRINT_CLUSTER_ID: spatial-is-the-bottleneck
SOURCE_REFS: SRC-008, SRC-004, SRC-001
APPROVED_SOURCE_LABELS: SRC-008, SRC-004, SRC-001
VISUAL_ROLE: evidence_chart: Gap chart placing Frida/3DOP map-reasoning model scores against human baseline, broken down by failure category, anchoring the section's spatial-bottleneck thesis | components: Frida/3DOP map reasoning; Human baseline; Legend interpretation; Symbol grounding; Topology reasoning; Multi-map merging; Best current VLM | data: Best models >40 percentage points below humans; Failures across legends, symbols, topology, scale | edges: Best VLM -> >40pt gap to human baseline; Map input -> legend/symbol/topology errors; Multi-map merging -> compounded failure
NARRATION_BEAT: The Frida/3DOP map-reasoning benchmark shows map reading remains an open challenge for VLMs, with the best models more than 40 percentage points below human performance and systematic errors in legends, symbols, topology, scale, and multi-map merging. Maps encode space symbolically and by convention, so a model that treats a map as just another natural image misses the ontology of roads, boundaries, and projections entirely.
FIGURE_NEED: evidence_chart: Gap chart placing Frida/3DOP map-reasoning model scores against human baseline, broken down by failure category, anchoring the section's spatial-bottleneck thesis | components: Frida/3DOP map reasoning; Human baseline; Legend interpretation; Symbol grounding; Topology reasoning; Multi-map merging; Best current VLM | data: Best models >40 percentage points below humans; Failures across legends, symbols, topology, scale | edges: Best VLM -> >40pt gap to human baseline; Map input -> legend/symbol/topology errors; Multi-map merging -> compounded failure
SPEAKER_NOTES: The Frida/3DOP map-reasoning benchmark shows map reading remains an open challenge for VLMs, with the best models more than 40 percentage points below human performance and systematic errors in legends, symbols, topology, scale, and multi-map merging. Maps encode space symbolically and by convention, so a model that treats a map as just another natural image misses the ontology of roads, boundaries, and projections entirely.
-->

---

## Slide 7: BEV maps and subspace cues make video evidence explicit

- Show maps, camera, and subspace cues give models the explicit world interfaces implicit embeddings lack.
- Evidence: SRC-009, SRC-010
- Visual: mechanism_pipeline: Two parallel pipelines: GPT4Scene projecting video to BEV+IDs, and VideoAnchor imposing subspace structure over per-frame cues feeding a video VLM. | components: Input video frames; BEV reprojection; Object-ID markers; Global-local correspondence; Subspace clustering; Cross-frame visual cues; Video VLM reasoner | edges: Input video frames -> BEV reprojection; BEV reprojection -> Global-local correspondence; Subspace clustering -> Cross-frame visual cues; Cross-frame visual cues -> Video VLM reasoner

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_bev-maps-and-subspace-cues-make-video-evid
BLUEPRINT_CLUSTER_ID: explicit-structure-substrate
SOURCE_REFS: SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-009, SRC-010
VISUAL_ROLE: mechanism_pipeline: Two parallel pipelines: GPT4Scene projecting video to BEV+IDs, and VideoAnchor imposing subspace structure over per-frame cues feeding a video VLM. | components: Input video frames; BEV reprojection; Object-ID markers; Global-local correspondence; Subspace clustering; Cross-frame visual cues; Video VLM reasoner | edges: Input video frames -> BEV reprojection; BEV reprojection -> Global-local correspondence; Subspace clustering -> Cross-frame visual cues; Cross-frame visual cues -> Video VLM reasoner
NARRATION_BEAT: Chen, Qi, Zhang and colleagues build GPT4Scene by constructing bird's-eye-view images from raw video and establishing global-local correspondence with object-ID markers, transforming viewpoint-dependent observations into a stable coordinate frame for indoor 3D scene understanding. The principle is general: layout, adjacency, and navigation-like reasoning become explicit once observations are projected onto a map rather than left as flat image tokens.
FIGURE_NEED: mechanism_pipeline: Two parallel pipelines: GPT4Scene projecting video to BEV+IDs, and VideoAnchor imposing subspace structure over per-frame cues feeding a video VLM. | components: Input video frames; BEV reprojection; Object-ID markers; Global-local correspondence; Subspace clustering; Cross-frame visual cues; Video VLM reasoner | edges: Input video frames -> BEV reprojection; BEV reprojection -> Global-local correspondence; Subspace clustering -> Cross-frame visual cues; Cross-frame visual cues -> Video VLM reasoner
SPEAKER_NOTES: Chen, Qi, Zhang and colleagues build GPT4Scene by constructing bird's-eye-view images from raw video and establishing global-local correspondence with object-ID markers, transforming viewpoint-dependent observations into a stable coordinate frame for indoor 3D scene understanding. The principle is general: layout, adjacency, and navigation-like reasoning become explicit once observations are projected onto a map rather than left as flat image tokens.
-->

---

## Slide 8: Camera geometry as a prerequisite, not metadata

- Show maps, camera, and subspace cues give models the explicit world interfaces implicit embeddings lack.
- Evidence: SRC-011, SRC-012
- Visual: architecture: A unified model fusing language tokens, image tokens, and explicit camera intrinsics/extrinsics feeding both an understanding head and a diffusion generation head. | components: RGB input; Camera intrinsics/extrinsics; Language tokens; Unified multimodal backbone; Understanding head; Diffusion generation head; Cross-camera test scenes | edges: Camera intrinsics/extrinsics -> Unified multimodal backbone; RGB input -> Unified multimodal backbone; Unified multimodal backbone -> Diffusion generation head; Camera intrinsics/extrinsics -> Cross-camera test scenes

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_camera-geometry-as-a-prerequisite-not-meta
BLUEPRINT_CLUSTER_ID: explicit-structure-substrate
SOURCE_REFS: SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-011, SRC-012
VISUAL_ROLE: architecture: A unified model fusing language tokens, image tokens, and explicit camera intrinsics/extrinsics feeding both an understanding head and a diffusion generation head. | components: RGB input; Camera intrinsics/extrinsics; Language tokens; Unified multimodal backbone; Understanding head; Diffusion generation head; Cross-camera test scenes | edges: Camera intrinsics/extrinsics -> Unified multimodal backbone; RGB input -> Unified multimodal backbone; Unified multimodal backbone -> Diffusion generation head; Camera intrinsics/extrinsics -> Cross-camera test scenes
NARRATION_BEAT: Liao, Wu and colleagues argue in Thinking with Camera that camera pose should not sit outside the language model as metadata; their unified multimodal model places camera parameters alongside language and diffusion-based generation, giving the model an explicit handle on viewpoint, projection, and spatial transformation for camera-centric understanding and generation.
FIGURE_NEED: architecture: A unified model fusing language tokens, image tokens, and explicit camera intrinsics/extrinsics feeding both an understanding head and a diffusion generation head. | components: RGB input; Camera intrinsics/extrinsics; Language tokens; Unified multimodal backbone; Understanding head; Diffusion generation head; Cross-camera test scenes | edges: Camera intrinsics/extrinsics -> Unified multimodal backbone; RGB input -> Unified multimodal backbone; Unified multimodal backbone -> Diffusion generation head; Camera intrinsics/extrinsics -> Cross-camera test scenes
SPEAKER_NOTES: Liao, Wu and colleagues argue in Thinking with Camera that camera pose should not sit outside the language model as metadata; their unified multimodal model places camera parameters alongside language and diffusion-based generation, giving the model an explicit handle on viewpoint, projection, and spatial transformation for camera-centric understanding and generation.
-->

---

## Slide 9: Gaussian substrates carry spatially disentangled 3D features

- Show maps, camera, and subspace cues give models the explicit world interfaces implicit embeddings lack.
- Evidence: SRC-013, SRC-009
- Visual: architecture: Text and image encoders aligning into a disentangled 3D Gaussian Splatting field that exposes spatially-aware features to a downstream reasoner. | components: Text encoder; Image encoder; 3D Gaussian field; Disentanglement module; Spatial-aware features; Rendering output; Downstream VLM reasoner | edges: Text encoder -> Disentanglement module; Image encoder -> Disentanglement module; Disentanglement module -> 3D Gaussian field; 3D Gaussian field -> Spatial-aware features

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_gaussian-substrates-carry-spatially-disent
BLUEPRINT_CLUSTER_ID: explicit-structure-substrate
SOURCE_REFS: SRC-013, SRC-009
APPROVED_SOURCE_LABELS: SRC-013, SRC-009
VISUAL_ROLE: architecture: Text and image encoders aligning into a disentangled 3D Gaussian Splatting field that exposes spatially-aware features to a downstream reasoner. | components: Text encoder; Image encoder; 3D Gaussian field; Disentanglement module; Spatial-aware features; Rendering output; Downstream VLM reasoner | edges: Text encoder -> Disentanglement module; Image encoder -> Disentanglement module; Disentanglement module -> 3D Gaussian field; 3D Gaussian field -> Spatial-aware features
NARRATION_BEAT: Liu, Chen, Zhao and colleagues build TIGaussian to disentangle Gaussians for spatial-aware text-image-3D alignment, integrating 3D Gaussian Splatting with text and image modalities so that cross-modal features are tied to an explicit geometric field rather than a flat embedding space. This brings the rendering substrate and the language interface into contact, extracting spatial-aware 3D features for downstream reasoning.
FIGURE_NEED: architecture: Text and image encoders aligning into a disentangled 3D Gaussian Splatting field that exposes spatially-aware features to a downstream reasoner. | components: Text encoder; Image encoder; 3D Gaussian field; Disentanglement module; Spatial-aware features; Rendering output; Downstream VLM reasoner | edges: Text encoder -> Disentanglement module; Image encoder -> Disentanglement module; Disentanglement module -> 3D Gaussian field; 3D Gaussian field -> Spatial-aware features
SPEAKER_NOTES: Liu, Chen, Zhao and colleagues build TIGaussian to disentangle Gaussians for spatial-aware text-image-3D alignment, integrating 3D Gaussian Splatting with text and image modalities so that cross-modal features are tied to an explicit geometric field rather than a flat embedding space. This brings the rendering substrate and the language interface into contact, extracting spatial-aware 3D features for downstream reasoning.
-->

---

## Slide 10: One stack: maps, cameras, subspaces, and Gaussian fields

- Show maps, camera, and subspace cues give models the explicit world interfaces implicit embeddings lack.
- Evidence: SRC-009, SRC-010, SRC-011, SRC-012
- Visual: comparison_matrix: A matrix mapping four explicit-structure methods to the world-interface gap each one fills in implicit VLM embeddings. | components: GPT4Scene; VideoAnchor; Thinking with Camera; TIGaussian; Layout/map interface; Temporal binding; Viewpoint/camera; 3D feature field | edges: GPT4Scene -> Layout/map interface; VideoAnchor -> Temporal binding; Thinking with Camera -> Viewpoint/camera; TIGaussian -> 3D feature field

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_one-stack-maps-cameras-subspaces-and-gauss
BLUEPRINT_CLUSTER_ID: explicit-structure-substrate
SOURCE_REFS: SRC-009, SRC-010, SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-009, SRC-010, SRC-011, SRC-012
VISUAL_ROLE: comparison_matrix: A matrix mapping four explicit-structure methods to the world-interface gap each one fills in implicit VLM embeddings. | components: GPT4Scene; VideoAnchor; Thinking with Camera; TIGaussian; Layout/map interface; Temporal binding; Viewpoint/camera; 3D feature field | edges: GPT4Scene -> Layout/map interface; VideoAnchor -> Temporal binding; Thinking with Camera -> Viewpoint/camera; TIGaussian -> 3D feature field
NARRATION_BEAT: The unifying thesis across these works is that the remedy is structure, not scale alone: GPT4Scene supplies map-like BEV state, VideoAnchor supplies subspace priors over video evidence, Thinking with Camera supplies viewpoint-aware camera conditioning, and TIGaussian supplies an explicit 3D Gaussian feature field. Each makes a different part of the model's world explicit enough to reason over.
FIGURE_NEED: comparison_matrix: A matrix mapping four explicit-structure methods to the world-interface gap each one fills in implicit VLM embeddings. | components: GPT4Scene; VideoAnchor; Thinking with Camera; TIGaussian; Layout/map interface; Temporal binding; Viewpoint/camera; 3D feature field | edges: GPT4Scene -> Layout/map interface; VideoAnchor -> Temporal binding; Thinking with Camera -> Viewpoint/camera; TIGaussian -> 3D feature field
SPEAKER_NOTES: The unifying thesis across these works is that the remedy is structure, not scale alone: GPT4Scene supplies map-like BEV state, VideoAnchor supplies subspace priors over video evidence, Thinking with Camera supplies viewpoint-aware camera conditioning, and TIGaussian supplies an explicit 3D Gaussian feature field. Each makes a different part of the model's world explicit enough to reason over.
-->

---

## Slide 11: Two substrates for space: explicit geometry vs. token-level IDs

- Explain the split between explicit 3D/4D geometry foundations and token-level spatial IDs, and the bridge between them.
- Evidence: SRC-014, SRC-015, SRC-016
- Visual: comparison_matrix: Side-by-side of explicit-geometry foundation models versus token-level spatial-ID mechanisms, with a bridge column. | components: Dens3R unified geometry; Depth/normals/point maps; Camera pose; Linear spatial IDs; Modality-merging layers; Object word tokens; Bridge interface | edges: Dens3R -> explicit 3D/4D field; Image patches -> spatial IDs -> object word tokens; Geometry stack -> bridge -> token stack

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_two-substrates-for-space-explicit-geometry
BLUEPRINT_CLUSTER_ID: geometry-foundation-vs-tokens
SOURCE_REFS: SRC-014, SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-014, SRC-015, SRC-016
VISUAL_ROLE: comparison_matrix: Side-by-side of explicit-geometry foundation models versus token-level spatial-ID mechanisms, with a bridge column. | components: Dens3R unified geometry; Depth/normals/point maps; Camera pose; Linear spatial IDs; Modality-merging layers; Object word tokens; Bridge interface | edges: Dens3R -> explicit 3D/4D field; Image patches -> spatial IDs -> object word tokens; Geometry stack -> bridge -> token stack
NARRATION_BEAT: Fang, Gao, and colleagues frame Dens3R as a unified geometric predictor from arbitrary views, jointly producing depth, normals, point maps, and pose with semantic grounding — the explicit-geometry pole of the substrate. On the other side, Kang, Chen, Gkioxari, and Perona show in their Linear Mechanisms work that VLMs carry spatial information as token-level IDs that flow from image patches to object word tokens in the modality-merging layers.
FIGURE_NEED: comparison_matrix: Side-by-side of explicit-geometry foundation models versus token-level spatial-ID mechanisms, with a bridge column. | components: Dens3R unified geometry; Depth/normals/point maps; Camera pose; Linear spatial IDs; Modality-merging layers; Object word tokens; Bridge interface | edges: Dens3R -> explicit 3D/4D field; Image patches -> spatial IDs -> object word tokens; Geometry stack -> bridge -> token stack
SPEAKER_NOTES: Fang, Gao, and colleagues frame Dens3R as a unified geometric predictor from arbitrary views, jointly producing depth, normals, point maps, and pose with semantic grounding — the explicit-geometry pole of the substrate. On the other side, Kang, Chen, Gkioxari, and Perona show in their Linear Mechanisms work that VLMs carry spatial information as token-level IDs that flow from image patches to object word tokens in the modality-merging layers.
-->

---

## Slide 12: Spatial IDs are causal, not just correlational

- Explain the split between explicit 3D/4D geometry foundations and token-level spatial IDs, and the bridge between them.
- Evidence: SRC-015, SRC-016
- Visual: mechanism_pipeline: Flow of spatial information from image patches through modality-merging layers into object tokens, with an intervention arrow injecting steered spatial IDs. | components: Image patches; Vision encoder; Modality-merging layers; Spatial ID vector; Object word tokens; Relation output (left/right, near/far); Causal intervention | edges: Image patches -> modality-merging layers; Modality-merging layers -> spatial ID vector; Spatial ID intervention -> relation output

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_spatial-ids-are-causal-not-just-correlatio
BLUEPRINT_CLUSTER_ID: geometry-foundation-vs-tokens
SOURCE_REFS: SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-015, SRC-016
VISUAL_ROLE: mechanism_pipeline: Flow of spatial information from image patches through modality-merging layers into object tokens, with an intervention arrow injecting steered spatial IDs. | components: Image patches; Vision encoder; Modality-merging layers; Spatial ID vector; Object word tokens; Relation output (left/right, near/far); Causal intervention | edges: Image patches -> modality-merging layers; Modality-merging layers -> spatial ID vector; Spatial ID intervention -> relation output
NARRATION_BEAT: Kang, Chen, Gkioxari, and Perona's Linear Mechanisms for Spatiotemporal Reasoning identifies where spatial information lives: it propagates from image patches into object word tokens precisely in the layers where the modalities merge. Crucially, the extracted spatial IDs are not passive probes — intervening on them causally steers the model's stated beliefs about left/right, near/far, and related relations.
FIGURE_NEED: mechanism_pipeline: Flow of spatial information from image patches through modality-merging layers into object tokens, with an intervention arrow injecting steered spatial IDs. | components: Image patches; Vision encoder; Modality-merging layers; Spatial ID vector; Object word tokens; Relation output (left/right, near/far); Causal intervention | edges: Image patches -> modality-merging layers; Modality-merging layers -> spatial ID vector; Spatial ID intervention -> relation output
SPEAKER_NOTES: Kang, Chen, Gkioxari, and Perona's Linear Mechanisms for Spatiotemporal Reasoning identifies where spatial information lives: it propagates from image patches into object word tokens precisely in the layers where the modalities merge. Crucially, the extracted spatial IDs are not passive probes — intervening on them causally steers the model's stated beliefs about left/right, near/far, and related relations.
-->

---

## Slide 13: The geometry pole: unified prediction and feed-forward

- Explain the split between explicit 3D/4D geometry foundations and token-level spatial IDs, and the bridge between them.
- Evidence: SRC-014, SRC-017
- Visual: architecture: Multi-view input feeding a unified geometry predictor and a streaming feed-forward reconstructor emitting pose, point maps, and Gaussians. | components: Arbitrary views; Dens3R unified predictor; Depth + normals; Point maps + pose; ARTDECO streaming module; Gaussian representation; Long/online sequence | edges: Arbitrary views -> Dens3R predictor; Dens3R -> point maps + pose; ARTDECO -> Gaussians over long sequence

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_the-geometry-pole-unified-prediction-and-f
BLUEPRINT_CLUSTER_ID: geometry-foundation-vs-tokens
SOURCE_REFS: SRC-014, SRC-017
APPROVED_SOURCE_LABELS: SRC-014, SRC-017
VISUAL_ROLE: architecture: Multi-view input feeding a unified geometry predictor and a streaming feed-forward reconstructor emitting pose, point maps, and Gaussians. | components: Arbitrary views; Dens3R unified predictor; Depth + normals; Point maps + pose; ARTDECO streaming module; Gaussian representation; Long/online sequence | edges: Arbitrary views -> Dens3R predictor; Dens3R -> point maps + pose; ARTDECO -> Gaussians over long sequence
NARRATION_BEAT: Fang, Gao, and colleagues' Dens3R pushes geometry prediction toward a single model that ingests arbitrary views and returns the full geometric bundle — depth, normals, point maps, pose, rendering, and semantic grounding — rather than a pipeline of specialists. Zhuo, Zheng, Lu, and colleagues' ARTDECO complements this by making reconstruction feed-forward and streaming, preserving pose, geometry, point maps, and Gaussian representations across long or online sequences while avoiding expensive per-scene optimization.
FIGURE_NEED: architecture: Multi-view input feeding a unified geometry predictor and a streaming feed-forward reconstructor emitting pose, point maps, and Gaussians. | components: Arbitrary views; Dens3R unified predictor; Depth + normals; Point maps + pose; ARTDECO streaming module; Gaussian representation; Long/online sequence | edges: Arbitrary views -> Dens3R predictor; Dens3R -> point maps + pose; ARTDECO -> Gaussians over long sequence
SPEAKER_NOTES: Fang, Gao, and colleagues' Dens3R pushes geometry prediction toward a single model that ingests arbitrary views and returns the full geometric bundle — depth, normals, point maps, pose, rendering, and semantic grounding — rather than a pipeline of specialists. Zhuo, Zheng, Lu, and colleagues' ARTDECO complements this by making reconstruction feed-forward and streaming, preserving pose, geometry, point maps, and Gaussian representations across long or online sequences while avoiding expensive per-scene optimization.
-->

---

## Slide 14: Bridging the poles: decouple 2D semantics from 3D priors,

- Explain the split between explicit 3D/4D geometry foundations and token-level spatial IDs, and the bridge between them.
- Evidence: SRC-018, SRC-019, SRC-014
- Visual: tradeoff_map: A bridge diagram linking 2D VLM semantics and 3D geometric priors via GeoPurify, with FlashWorld marking the photorealism-vs-physical-correctness axis. | components: 2D VLM semantics; 3D geometric priors; GeoPurify recombination; Open-vocab 3D segmentation; FlashWorld dual-mode diffusion; Multi-view branch; Direct 3D branch; Physical-correctness validator | data: ScanNet with 1.5% of 3D data; FlashWorld: 3D scenes in seconds | edges: 2D semantics + 3D priors -> GeoPurify -> segmentation; FlashWorld multi-view -> direct 3D; Photorealism -> (does not imply) physical correctness

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_bridging-the-poles-decouple-2d-semantics-f
BLUEPRINT_CLUSTER_ID: geometry-foundation-vs-tokens
SOURCE_REFS: SRC-018, SRC-019, SRC-014
APPROVED_SOURCE_LABELS: SRC-018, SRC-019, SRC-014
VISUAL_ROLE: tradeoff_map: A bridge diagram linking 2D VLM semantics and 3D geometric priors via GeoPurify, with FlashWorld marking the photorealism-vs-physical-correctness axis. | components: 2D VLM semantics; 3D geometric priors; GeoPurify recombination; Open-vocab 3D segmentation; FlashWorld dual-mode diffusion; Multi-view branch; Direct 3D branch; Physical-correctness validator | data: ScanNet with 1.5% of 3D data; FlashWorld: 3D scenes in seconds | edges: 2D semantics + 3D priors -> GeoPurify -> segmentation; FlashWorld multi-view -> direct 3D; Photorealism -> (does not imply) physical correctness
NARRATION_BEAT: GeoPurify is the cleanest demonstration of the bridge: it decouples a 2D VLM's open-vocabulary semantics from explicit 3D geometric priors and recombines them, reaching strong ScanNet segmentation while using just 1.5% of the 3D training data. That data efficiency is the payoff of treating the two substrates as separable resources — semantics from the token side, structure from the geometry side — rather than forcing one model to learn both end to end.
FIGURE_NEED: tradeoff_map: A bridge diagram linking 2D VLM semantics and 3D geometric priors via GeoPurify, with FlashWorld marking the photorealism-vs-physical-correctness axis. | components: 2D VLM semantics; 3D geometric priors; GeoPurify recombination; Open-vocab 3D segmentation; FlashWorld dual-mode diffusion; Multi-view branch; Direct 3D branch; Physical-correctness validator | data: ScanNet with 1.5% of 3D data; FlashWorld: 3D scenes in seconds | edges: 2D semantics + 3D priors -> GeoPurify -> segmentation; FlashWorld multi-view -> direct 3D; Photorealism -> (does not imply) physical correctness
SPEAKER_NOTES: GeoPurify is the cleanest demonstration of the bridge: it decouples a 2D VLM's open-vocabulary semantics from explicit 3D geometric priors and recombines them, reaching strong ScanNet segmentation while using just 1.5% of the 3D training data. That data efficiency is the payoff of treating the two substrates as separable resources — semantics from the token side, structure from the geometry side — rather than forcing one model to learn both end to end.
-->

---

## Slide 15: Long video is evidence selection, not longer context

- Reframe streaming and long-video intelligence as active evidence management that must preserve rare decisive cues.
- Evidence: SRC-020, SRC-021, SRC-022
- Visual: mechanism_pipeline: Pipeline from raw stream through evidence-selection stages to a grounded answer, contrasted with brute-force full-context ingestion. | components: Raw video stream; Frame selection; Query-aware token pruning; Temporal zooming; Hierarchical compression; Memory module; Grounded answer; Brute-force full context | edges: Raw video stream -> Frame selection; Frame selection -> Query-aware token pruning; Query-aware token pruning -> Memory module; Memory module -> Grounded answer

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_long-video-is-evidence-selection-not-longe
BLUEPRINT_CLUSTER_ID: long-video-evidence-management
SOURCE_REFS: SRC-020, SRC-021, SRC-022
APPROVED_SOURCE_LABELS: SRC-020, SRC-021, SRC-022
VISUAL_ROLE: mechanism_pipeline: Pipeline from raw stream through evidence-selection stages to a grounded answer, contrasted with brute-force full-context ingestion. | components: Raw video stream; Frame selection; Query-aware token pruning; Temporal zooming; Hierarchical compression; Memory module; Grounded answer; Brute-force full context | edges: Raw video stream -> Frame selection; Frame selection -> Query-aware token pruning; Query-aware token pruning -> Memory module; Memory module -> Grounded answer
NARRATION_BEAT: IV-Bench from Yuanxin Liu, Kun Ouyang, Haoning Wu and colleagues reframes evaluation around image-grounded video perception and reasoning, and finds that most MLLMs struggle on vision-centric complex reasoning, long video, multi-timescale temporal questions, and temporally extended mathematical reasoning. This is the diagnostic: longer context alone does not produce grounded temporal reasoning.
FIGURE_NEED: mechanism_pipeline: Pipeline from raw stream through evidence-selection stages to a grounded answer, contrasted with brute-force full-context ingestion. | components: Raw video stream; Frame selection; Query-aware token pruning; Temporal zooming; Hierarchical compression; Memory module; Grounded answer; Brute-force full context | edges: Raw video stream -> Frame selection; Frame selection -> Query-aware token pruning; Query-aware token pruning -> Memory module; Memory module -> Grounded answer
SPEAKER_NOTES: IV-Bench from Yuanxin Liu, Kun Ouyang, Haoning Wu and colleagues reframes evaluation around image-grounded video perception and reasoning, and finds that most MLLMs struggle on vision-centric complex reasoning, long video, multi-timescale temporal questions, and temporally extended mathematical reasoning. This is the diagnostic: longer context alone does not produce grounded temporal reasoning.
-->

---

## Slide 16: Streaming forces the hard question: when is enough evidence

- Reframe streaming and long-video intelligence as active evidence management that must preserve rare decisive cues.
- Evidence: SRC-023, SRC-020
- Visual: tradeoff_map: Timeline axis showing evidence accumulation versus answer-timing decision, with failure regions for premature and late responses. | components: Evidence accumulation curve; Premature answer region; Optimal answer window; Late answer region; Action-counting cue; Audio-visual cue; Deictic reference; StreamQwenOmni decision point | edges: Evidence accumulation curve -> Optimal answer window; Premature answer region -> missing decisive cue; Late answer region -> failed interaction

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_streaming-forces-the-hard-question-when-is
BLUEPRINT_CLUSTER_ID: long-video-evidence-management
SOURCE_REFS: SRC-023, SRC-020
APPROVED_SOURCE_LABELS: SRC-023, SRC-020
VISUAL_ROLE: tradeoff_map: Timeline axis showing evidence accumulation versus answer-timing decision, with failure regions for premature and late responses. | components: Evidence accumulation curve; Premature answer region; Optimal answer window; Late answer region; Action-counting cue; Audio-visual cue; Deictic reference; StreamQwenOmni decision point | edges: Evidence accumulation curve -> Optimal answer window; Premature answer region -> missing decisive cue; Late answer region -> failed interaction
NARRATION_BEAT: The QIVD streaming audio-video benchmark, paired with StreamQwenOmni, targets streaming interaction directly and shows that current models are optimized for static scene understanding. They struggle with temporal reasoning, action counting, audio-visual integration, deictic references, and critically with when to answer at all.
FIGURE_NEED: tradeoff_map: Timeline axis showing evidence accumulation versus answer-timing decision, with failure regions for premature and late responses. | components: Evidence accumulation curve; Premature answer region; Optimal answer window; Late answer region; Action-counting cue; Audio-visual cue; Deictic reference; StreamQwenOmni decision point | edges: Evidence accumulation curve -> Optimal answer window; Premature answer region -> missing decisive cue; Late answer region -> failed interaction
SPEAKER_NOTES: The QIVD streaming audio-video benchmark, paired with StreamQwenOmni, targets streaming interaction directly and shows that current models are optimized for static scene understanding. They struggle with temporal reasoning, action counting, audio-visual integration, deictic references, and critically with when to answer at all.
-->

---

## Slide 17: Compression's hidden cost: dropping rare decisive cues

- Reframe streaming and long-video intelligence as active evidence management that must preserve rare decisive cues.
- Evidence: SRC-021, SRC-022, SRC-020
- Visual: comparison_matrix: Matrix contrasting average-accuracy-optimized compression against causal-value-aware retention across cue types. | components: Uniform sampling; Query-aware pruning (FLoC); Hierarchical compression (FOCUS); Small object cue; Brief temporal event; Spatial anchor frame; Rare decisive cue; Average accuracy metric | edges: Uniform sampling -> drops rare decisive cue; Query-aware pruning -> preserves query-relevant cue; Average accuracy metric -> hides rare-cue failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_compression-s-hidden-cost-dropping-rare-de
BLUEPRINT_CLUSTER_ID: long-video-evidence-management
SOURCE_REFS: SRC-021, SRC-022, SRC-020
APPROVED_SOURCE_LABELS: SRC-021, SRC-022, SRC-020
VISUAL_ROLE: comparison_matrix: Matrix contrasting average-accuracy-optimized compression against causal-value-aware retention across cue types. | components: Uniform sampling; Query-aware pruning (FLoC); Hierarchical compression (FOCUS); Small object cue; Brief temporal event; Spatial anchor frame; Rare decisive cue; Average accuracy metric | edges: Uniform sampling -> drops rare decisive cue; Query-aware pruning -> preserves query-relevant cue; Average accuracy metric -> hides rare-cue failure
NARRATION_BEAT: Efficiency methods in the FLoC and FOCUS family achieve their gains by reducing token budgets through query-aware pruning, frame selection, and hierarchical compression. The danger is that these systems report strong retained average accuracy precisely while dropping the rare events that decide hard questions.
FIGURE_NEED: comparison_matrix: Matrix contrasting average-accuracy-optimized compression against causal-value-aware retention across cue types. | components: Uniform sampling; Query-aware pruning (FLoC); Hierarchical compression (FOCUS); Small object cue; Brief temporal event; Spatial anchor frame; Rare decisive cue; Average accuracy metric | edges: Uniform sampling -> drops rare decisive cue; Query-aware pruning -> preserves query-relevant cue; Average accuracy metric -> hides rare-cue failure
SPEAKER_NOTES: Efficiency methods in the FLoC and FOCUS family achieve their gains by reducing token budgets through query-aware pruning, frame selection, and hierarchical compression. The danger is that these systems report strong retained average accuracy precisely while dropping the rare events that decide hard questions.
-->

---

## Slide 18: Active perception: surprise-driven sampling and iterative evidence

- Reframe streaming and long-video intelligence as active evidence management that must preserve rare decisive cues.
- Evidence: SRC-024, SRC-025, SRC-021
- Visual: mechanism_pipeline: Loop showing active evidence-seeking: hypothesis rescoring and surprise detection feeding back into timestamp, frame-rate, and resolution selection. | components: Video stream; Hypothesis pre-score; Hypothesis post-score; Bayesian surprise signal; Timestamp selection; Frame-rate / resolution control; Event memory; Grounded answer | data: SPIKE-human surprise correlation 65% | edges: Bayesian surprise signal -> Timestamp selection; Timestamp selection -> Frame-rate / resolution control; Frame-rate / resolution control -> Event memory; Event memory -> Grounded answer

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_active-perception-surprise-driven-sampling
BLUEPRINT_CLUSTER_ID: long-video-evidence-management
SOURCE_REFS: SRC-024, SRC-025, SRC-021
APPROVED_SOURCE_LABELS: SRC-024, SRC-025, SRC-021
VISUAL_ROLE: mechanism_pipeline: Loop showing active evidence-seeking: hypothesis rescoring and surprise detection feeding back into timestamp, frame-rate, and resolution selection. | components: Video stream; Hypothesis pre-score; Hypothesis post-score; Bayesian surprise signal; Timestamp selection; Frame-rate / resolution control; Event memory; Grounded answer | data: SPIKE-human surprise correlation 65% | edges: Bayesian surprise signal -> Timestamp selection; Timestamp selection -> Frame-rate / resolution control; Frame-rate / resolution control -> Event memory; Event memory -> Grounded answer
NARRATION_BEAT: The SPIKE work models Bayesian surprise in video LLMs by rescoring textual hypotheses before and after a timestep, reporting roughly 65% correlation with human surprise and improved downstream surprise and video reasoning relative to uniform sampling. This gives a concrete, query-agnostic policy for detecting where decisive evidence lives rather than sampling blindly.
FIGURE_NEED: mechanism_pipeline: Loop showing active evidence-seeking: hypothesis rescoring and surprise detection feeding back into timestamp, frame-rate, and resolution selection. | components: Video stream; Hypothesis pre-score; Hypothesis post-score; Bayesian surprise signal; Timestamp selection; Frame-rate / resolution control; Event memory; Grounded answer | data: SPIKE-human surprise correlation 65% | edges: Bayesian surprise signal -> Timestamp selection; Timestamp selection -> Frame-rate / resolution control; Frame-rate / resolution control -> Event memory; Event memory -> Grounded answer
SPEAKER_NOTES: The SPIKE work models Bayesian surprise in video LLMs by rescoring textual hypotheses before and after a timestep, reporting roughly 65% correlation with human surprise and improved downstream surprise and video reasoning relative to uniform sampling. This gives a concrete, query-agnostic policy for detecting where decisive evidence lives rather than sampling blindly.
-->

---

## Slide 19: Longer multimodal reasoning can degrade visual grounding

- Argue that post-training only helps spatial reasoning when perception stays causally in the loop.
- Evidence: SRC-026, SRC-027
- Visual: tradeoff_map: Accuracy versus reasoning length, showing grounding decay as attention drifts off visual tokens past an optimal chain length | components: reasoning length axis; visual grounding accuracy axis; attention-on-image curve; visual forgetting zone; optimal chain length; wrong-premise amplification | edges: longer chain -> attention drift off image tokens; attention drift -> grounding accuracy drop; wrong visual premise -> amplified spatial error

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_longer-multimodal-reasoning-can-degrade-vi
BLUEPRINT_CLUSTER_ID: rl-process-supervision
SOURCE_REFS: SRC-026, SRC-027
APPROVED_SOURCE_LABELS: SRC-026, SRC-027
VISUAL_ROLE: tradeoff_map: Accuracy versus reasoning length, showing grounding decay as attention drifts off visual tokens past an optimal chain length | components: reasoning length axis; visual grounding accuracy axis; attention-on-image curve; visual forgetting zone; optimal chain length; wrong-premise amplification | edges: longer chain -> attention drift off image tokens; attention drift -> grounding accuracy drop; wrong visual premise -> amplified spatial error
NARRATION_BEAT: Tian, Zou, Yang and colleagues, in 'More Thought, Less Accuracy?', show that longer multimodal reasoning can degrade visual grounding, with the model's attention drifting away from image tokens as the textual chain extends — a failure they characterize as visual forgetting. The lesson for spatial reasoning is sharp: when the bottleneck is perception, elaborating a wrong visual premise only amplifies the error, so chain length is not a substitute for grounding.
FIGURE_NEED: tradeoff_map: Accuracy versus reasoning length, showing grounding decay as attention drifts off visual tokens past an optimal chain length | components: reasoning length axis; visual grounding accuracy axis; attention-on-image curve; visual forgetting zone; optimal chain length; wrong-premise amplification | edges: longer chain -> attention drift off image tokens; attention drift -> grounding accuracy drop; wrong visual premise -> amplified spatial error
SPEAKER_NOTES: Tian, Zou, Yang and colleagues, in 'More Thought, Less Accuracy?', show that longer multimodal reasoning can degrade visual grounding, with the model's attention drifting away from image tokens as the textual chain extends — a failure they characterize as visual forgetting. The lesson for spatial reasoning is sharp: when the bottleneck is perception, elaborating a wrong visual premise only amplifies the error, so chain length is not a substitute for grounding.
-->

---

## Slide 20: Cold-start data and visual rewards keep RL honest

- Argue that post-training only helps spatial reasoning when perception stays causally in the loop.
- Evidence: SRC-027, SRC-026
- Visual: mechanism_pipeline: Staged multimodal RL pipeline showing cold-start, visual perception rewards, and verifier-backed process supervision gating policy updates | components: cold-start data; policy RL stage; visual perception reward; verifier; process supervision; overthinking guard; reward-hacking guard | edges: cold-start data -> staged RL; visual perception reward -> grounded update; verifier -> blocks reward hacking; process supervision -> validates intermediate state

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_cold-start-data-and-visual-rewards-keep-rl
BLUEPRINT_CLUSTER_ID: rl-process-supervision
SOURCE_REFS: SRC-027, SRC-026
APPROVED_SOURCE_LABELS: SRC-027, SRC-026
VISUAL_ROLE: mechanism_pipeline: Staged multimodal RL pipeline showing cold-start, visual perception rewards, and verifier-backed process supervision gating policy updates | components: cold-start data; policy RL stage; visual perception reward; verifier; process supervision; overthinking guard; reward-hacking guard | edges: cold-start data -> staged RL; visual perception reward -> grounded update; verifier -> blocks reward hacking; process supervision -> validates intermediate state
NARRATION_BEAT: Zhang, Zhang, Wu and colleagues, in MM-HELIX, document that the heavy use of RL and process rewards for multimodal reasoning is not self-sufficient: their recipe depends on cold-start data, explicit visual perception rewards, staged training, verifiers, and process supervision precisely to avoid overthinking and reward hacking. The implication is that the credible variants of post-training are perception-first and verifier-backed, not answer-only or judge-only.
FIGURE_NEED: mechanism_pipeline: Staged multimodal RL pipeline showing cold-start, visual perception rewards, and verifier-backed process supervision gating policy updates | components: cold-start data; policy RL stage; visual perception reward; verifier; process supervision; overthinking guard; reward-hacking guard | edges: cold-start data -> staged RL; visual perception reward -> grounded update; verifier -> blocks reward hacking; process supervision -> validates intermediate state
SPEAKER_NOTES: Zhang, Zhang, Wu and colleagues, in MM-HELIX, document that the heavy use of RL and process rewards for multimodal reasoning is not self-sufficient: their recipe depends on cold-start data, explicit visual perception rewards, staged training, verifiers, and process supervision precisely to avoid overthinking and reward hacking. The implication is that the credible variants of post-training are perception-first and verifier-backed, not answer-only or judge-only.
-->

---

## Slide 21: Attribution-aware RL updates only the consequential tokens

- Argue that post-training only helps spatial reasoning when perception stays causally in the loop.
- Evidence: SRC-028, SRC-027, SRC-026
- Visual: comparison_matrix: Uniform trace-level reward versus attribution-aware token-level reward, contrasting credit assignment and grounding outcomes | components: uniform token reward; attribution-aware reward; visual token credit; temporal token credit; language-prior tokens; grounding outcome | edges: attribution-aware reward -> credit on visual/temporal tokens; uniform reward -> diffuse credit + drift; token-level credit -> perception stays in loop

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_attribution-aware-rl-updates-only-the-cons
BLUEPRINT_CLUSTER_ID: rl-process-supervision
SOURCE_REFS: SRC-028, SRC-027, SRC-026
APPROVED_SOURCE_LABELS: SRC-028, SRC-027, SRC-026
VISUAL_ROLE: comparison_matrix: Uniform trace-level reward versus attribution-aware token-level reward, contrasting credit assignment and grounding outcomes | components: uniform token reward; attribution-aware reward; visual token credit; temporal token credit; language-prior tokens; grounding outcome | edges: attribution-aware reward -> credit on visual/temporal tokens; uniform reward -> diffuse credit + drift; token-level credit -> perception stays in loop
NARRATION_BEAT: Chen, He, Lin and colleagues, in PAPO, show that token-level, attribution-aware RL improves multimodal reasoning by concentrating policy updates on the visually or temporally consequential tokens, instead of rewarding every generated token uniformly. This operationalizes the section's thesis: post-training helps spatial reasoning precisely when perception is kept causally in the optimization loop at the granularity of individual decisions.
FIGURE_NEED: comparison_matrix: Uniform trace-level reward versus attribution-aware token-level reward, contrasting credit assignment and grounding outcomes | components: uniform token reward; attribution-aware reward; visual token credit; temporal token credit; language-prior tokens; grounding outcome | edges: attribution-aware reward -> credit on visual/temporal tokens; uniform reward -> diffuse credit + drift; token-level credit -> perception stays in loop
SPEAKER_NOTES: Chen, He, Lin and colleagues, in PAPO, show that token-level, attribution-aware RL improves multimodal reasoning by concentrating policy updates on the visually or temporally consequential tokens, instead of rewarding every generated token uniformly. This operationalizes the section's thesis: post-training helps spatial reasoning precisely when perception is kept causally in the optimization loop at the granularity of individual decisions.
-->

---

## Slide 22: Agentic multimodal tool use is brittle below 50% goal accuracy

- Close with brittleness of agents and the domain validation and pixels-to-actions safety needed for deployment.
- Evidence: SRC-029
- Visual: evidence_chart: AgentX failure breakdown: goal accuracy ceiling versus human, with stacked error categories across 14 tools and 828 tasks | components: 828 tasks; 14 tools; planning errors; invalid tool use; hallucinated tools; temporal video reasoning; goal accuracy <50% | data: 828 tasks; 14 tools; goal accuracy < 50% | edges: planning errors -> low goal accuracy; hallucinated tools -> invalid trajectories; temporal reasoning gaps -> wrong answers

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_agentic-multimodal-tool-use-is-brittle-bel
BLUEPRINT_CLUSTER_ID: agentic-embodied-domain
SOURCE_REFS: SRC-029
APPROVED_SOURCE_LABELS: SRC-029
VISUAL_ROLE: evidence_chart: AgentX failure breakdown: goal accuracy ceiling versus human, with stacked error categories across 14 tools and 828 tasks | components: 828 tasks; 14 tools; planning errors; invalid tool use; hallucinated tools; temporal video reasoning; goal accuracy <50% | data: 828 tasks; 14 tools; goal accuracy < 50% | edges: planning errors -> low goal accuracy; hallucinated tools -> invalid trajectories; temporal reasoning gaps -> wrong answers
NARRATION_BEAT: AgentX evaluates 828 vision-centric tool-using tasks across 14 tools, and the headline result is that even state-of-the-art multimodal agents stay below 50% goal accuracy. The dominant failure modes are not perception alone: invalid tool use, hallucinated tool calls, broken planning, and weak temporal video reasoning all compound.
FIGURE_NEED: evidence_chart: AgentX failure breakdown: goal accuracy ceiling versus human, with stacked error categories across 14 tools and 828 tasks | components: 828 tasks; 14 tools; planning errors; invalid tool use; hallucinated tools; temporal video reasoning; goal accuracy <50% | data: 828 tasks; 14 tools; goal accuracy < 50% | edges: planning errors -> low goal accuracy; hallucinated tools -> invalid trajectories; temporal reasoning gaps -> wrong answers
SPEAKER_NOTES: AgentX evaluates 828 vision-centric tool-using tasks across 14 tools, and the headline result is that even state-of-the-art multimodal agents stay below 50% goal accuracy. The dominant failure modes are not perception alone: invalid tool use, hallucinated tool calls, broken planning, and weak temporal video reasoning all compound.
-->

---

## Slide 23: Embodied cognition degrades with interaction length

- Close with brittleness of agents and the domain validation and pixels-to-actions safety needed for deployment.
- Evidence: SRC-030
- Visual: evidence_chart: ENACT accuracy versus interaction length, with forward-prediction and inverse-matching curves diverging and error-type breakdown | components: interaction length axis; forward state prediction; inverse action matching; hallucination errors; omission errors; accuracy decay curve | data: sharp accuracy drop with interaction length; inverse easier than forward | edges: longer interaction -> lower accuracy; forward prediction -> harder than inverse matching; weak world model -> hallucination/omission

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_embodied-cognition-degrades-with-interacti
BLUEPRINT_CLUSTER_ID: agentic-embodied-domain
SOURCE_REFS: SRC-030
APPROVED_SOURCE_LABELS: SRC-030
VISUAL_ROLE: evidence_chart: ENACT accuracy versus interaction length, with forward-prediction and inverse-matching curves diverging and error-type breakdown | components: interaction length axis; forward state prediction; inverse action matching; hallucination errors; omission errors; accuracy decay curve | data: sharp accuracy drop with interaction length; inverse easier than forward | edges: longer interaction -> lower accuracy; forward prediction -> harder than inverse matching; weak world model -> hallucination/omission
NARRATION_BEAT: ENACT probes embodied cognition directly and finds current multimodal LLMs lack a robust action-conditioned world model. Performance drops sharply as interaction length increases, and a telling asymmetry emerges: inverse action matching is easier than forward state prediction, meaning models can recognize what an action was but struggle to simulate its consequences.
FIGURE_NEED: evidence_chart: ENACT accuracy versus interaction length, with forward-prediction and inverse-matching curves diverging and error-type breakdown | components: interaction length axis; forward state prediction; inverse action matching; hallucination errors; omission errors; accuracy decay curve | data: sharp accuracy drop with interaction length; inverse easier than forward | edges: longer interaction -> lower accuracy; forward prediction -> harder than inverse matching; weak world model -> hallucination/omission
SPEAKER_NOTES: ENACT probes embodied cognition directly and finds current multimodal LLMs lack a robust action-conditioned world model. Performance drops sharply as interaction length increases, and a telling asymmetry emerges: inverse action matching is easier than forward state prediction, meaning models can recognize what an action was but struggle to simulate its consequences.
-->

---

## Slide 24: Decouple language and action to keep both — InstructVLA

- Close with brittleness of agents and the domain validation and pixels-to-actions safety needed for deployment.
- Evidence: SRC-031, SRC-032
- Visual: architecture: InstructVLA pipeline: shared multimodal encoder, decoupled language head and frozen action expert connected via latent action tokens, trained on hierarchical embodied data | components: multimodal encoder; language head; latent action tokens; frozen action expert; hierarchical embodied data; general VLM understanding | edges: encoder -> language head; encoder -> latent actions -> frozen action expert; hierarchical embodied data -> training signal; decoupling -> preserved understanding

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_decouple-language-and-action-to-keep-both
BLUEPRINT_CLUSTER_ID: agentic-embodied-domain
SOURCE_REFS: SRC-031, SRC-032
APPROVED_SOURCE_LABELS: SRC-031, SRC-032
VISUAL_ROLE: architecture: InstructVLA pipeline: shared multimodal encoder, decoupled language head and frozen action expert connected via latent action tokens, trained on hierarchical embodied data | components: multimodal encoder; language head; latent action tokens; frozen action expert; hierarchical embodied data; general VLM understanding | edges: encoder -> language head; encoder -> latent actions -> frozen action expert; hierarchical embodied data -> training signal; decoupling -> preserved understanding
NARRATION_BEAT: InstructVLA confronts the core VLA tension: fine-tuning for control usually erodes the model's general multimodal understanding. Its remedy is structural — decouple language and action modeling, route control through latent actions, freeze the action expert, and train on hierarchical multimodal embodied data so the semantic backbone is protected while manipulation skill is acquired.
FIGURE_NEED: architecture: InstructVLA pipeline: shared multimodal encoder, decoupled language head and frozen action expert connected via latent action tokens, trained on hierarchical embodied data | components: multimodal encoder; language head; latent action tokens; frozen action expert; hierarchical embodied data; general VLM understanding | edges: encoder -> language head; encoder -> latent actions -> frozen action expert; hierarchical embodied data -> training signal; decoupling -> preserved understanding
SPEAKER_NOTES: InstructVLA confronts the core VLA tension: fine-tuning for control usually erodes the model's general multimodal understanding. Its remedy is structural — decouple language and action modeling, route control through latent actions, freeze the action expert, and train on hierarchical multimodal embodied data so the semantic backbone is protected while manipulation skill is acquired.
-->

---

## Slide 25: Deployment gates: domain-native validation and pixels-to-actions

- Close with brittleness of agents and the domain validation and pixels-to-actions safety needed for deployment.
- Evidence: SRC-033, SRC-034
- Visual: tradeoff_map: Deployment gate map: domain-native validation axis (medical, geospatial, scientific) against safety axis (pixels-to-actions), with FETAL-GAUGE and AFAA framing the gates | components: FETAL-GAUGE / ultrasound; chest X-ray, MRI, histopathology; weather radar / remote sensing; objective decomposition; distribution-based metrics; pixels-to-actions evaluation; training-loop integration | data: VLM accuracy gaps in fetal ultrasound | edges: domain ontology -> expert validation required; pixels -> actions -> safety metric; evaluation -> integrated into training loop

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 06_multimodal_spatial_vlm-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_deployment-gates-domain-native-validation
BLUEPRINT_CLUSTER_ID: agentic-embodied-domain
SOURCE_REFS: SRC-033, SRC-034
APPROVED_SOURCE_LABELS: SRC-033, SRC-034
VISUAL_ROLE: tradeoff_map: Deployment gate map: domain-native validation axis (medical, geospatial, scientific) against safety axis (pixels-to-actions), with FETAL-GAUGE and AFAA framing the gates | components: FETAL-GAUGE / ultrasound; chest X-ray, MRI, histopathology; weather radar / remote sensing; objective decomposition; distribution-based metrics; pixels-to-actions evaluation; training-loop integration | data: VLM accuracy gaps in fetal ultrasound | edges: domain ontology -> expert validation required; pixels -> actions -> safety metric; evaluation -> integrated into training loop
NARRATION_BEAT: Domain-native settings are the real deployment gate. FETAL-GAUGE evaluates VLMs in fetal ultrasound and exposes accuracy gaps, and it sits within a wave expanding spatial multimodality into ultrasound, chest X-rays, lesions, neurology MRI, EEG, fMRI, histopathology-genomics, cell-transcriptomics, and weather radar — non-natural-image domains with expert ontologies that generic recognition cannot fake.
FIGURE_NEED: tradeoff_map: Deployment gate map: domain-native validation axis (medical, geospatial, scientific) against safety axis (pixels-to-actions), with FETAL-GAUGE and AFAA framing the gates | components: FETAL-GAUGE / ultrasound; chest X-ray, MRI, histopathology; weather radar / remote sensing; objective decomposition; distribution-based metrics; pixels-to-actions evaluation; training-loop integration | data: VLM accuracy gaps in fetal ultrasound | edges: domain ontology -> expert validation required; pixels -> actions -> safety metric; evaluation -> integrated into training loop
SPEAKER_NOTES: Domain-native settings are the real deployment gate. FETAL-GAUGE evaluates VLMs in fetal ultrasound and exposes accuracy gaps, and it sits within a wave expanding spatial multimodality into ultrasound, chest X-rays, lesions, neurology MRI, EEG, fMRI, histopathology-genomics, cell-transcriptomics, and weather radar — non-natural-image domains with expert ontologies that generic recognition cannot fake.
-->

---
