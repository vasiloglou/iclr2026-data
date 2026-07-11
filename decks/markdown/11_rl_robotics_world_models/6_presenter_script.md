# Structured Presenter Script

### [SLIDE 1] sl_01_embodied-ai-becomes-a-control-stack
**SAY:**
> Embodied AI becomes a control stack. Embodied AI becomes a control stack: the field frame and its anchor evidence. World Models and Artificial Curiosity is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Using World Models to Evaluate and Improve Physical Agents; ReALM-GEN; Geometry-grounded Representation Learning and Generative Modeling; The 2nd Workshop on Foundation Models for Science; and Principled Design for Trustworthy. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with FALCON; Cosmos Policy; and paper/poster: Hybrid training for vision-language-action models. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_from-video-predictors-to-coupled-controlle
**SAY:**
> From video predictors to coupled controller-predictor stacks. From video predictors to coupled controller-predictor stacks: Controller-predictor coupling expanding into a layered embodied control stack with distinct modules feeding the closed loop. World Models and Artificial Curiosity is the source to keep in mind here.

### [SLIDE 4] sl_03_robotics-foundation-policies-become-struct
**SAY:**
> Robotics foundation policies become structured VLA stacks. Robotics foundation policies become structured VLA stacks: A VLA foundation policy decomposed into grounding, tokenization, and action-head stages, with a hybrid training branch routed by a modality token. FALCON is the source to keep in mind here.

### [SLIDE 5] sl_04_open-infrastructure-makes-the-compound-sta
**SAY:**
> Open infrastructure makes the compound stack reproducible. Open infrastructure makes the compound stack reproducible: LeRobot's vertical stack from hardware and datasets through learning algorithms to a decoupled inference engine, framed as the substrate for compound policies. LeRobot: An Open Source Library for End-to-End Robot Learning is the source to keep in mind here.

### [SLIDE 6] sl_05_world-models-are-now-judged-by-closed-loop
**SAY:**
> World models are now judged by closed-loop control utility. World models are now judged by closed-loop control utility: Pipeline showing a pretrained video predictor conditioned on actions/values, feeding policy rollouts that are ranked against real-world closed-loop success. Cosmos Policy is the source to keep in mind here.

### [SLIDE 7] sl_06_action-conditioned-simulators-enable-cheap
**SAY:**
> Action-conditioned simulators enable cheap evaluation and safety. Action-conditioned simulators enable cheap evaluation and safety: Architecture splitting a shared video foundation model into a training-time imagination path and an evaluation-time safety/OOD path. Foundation Models as Evaluators: From Human-Aligned Image Compression to Robotic Policies is the source to keep in mind here.

### [SLIDE 8] sl_07_self-supervised-latent-dynamics-support-ze
**SAY:**
> Self-supervised latent dynamics support zero-shot goal planning. Self-supervised latent dynamics support zero-shot goal planning: Latent pipeline mapping observations into V-JEPA2 features, rolling a latent dynamics model, and planning to an image goal in latent space. Self-Supervised Representation Learning for World Modeling is the source to keep in mind here.

### [SLIDE 9] sl_08_physical-world-modeling-adds-tokens-pathwa
**SAY:**
> Physical world modeling adds tokens, pathways, and counterfactual. Physical world modeling adds tokens, pathways, and counterfactual: Matrix contrasting 3DWM's multi-token inference pathways against the counterfactual-intervention questions they cannot answer. Unified 3D Scene Understanding through Physical World Modeling is the source to keep in mind here.

### [SLIDE 10] sl_09_video-and-4d-models-become-the-substrate-o
**SAY:**
> Video and 4D models become the substrate of embodied planning. Video and 4D models become the substrate of embodied planning: Tradeoff map placing world-model approaches by how strongly they couple prediction to action/value/intervention versus visual plausibility. AdaViewPlanner is the source to keep in mind here.

### [SLIDE 11] sl_10_vla-brittleness-exposes-the-limits-of-pixe
**SAY:**
> VLA brittleness exposes the limits of pixels-to-actions policies. VLA brittleness exposes the limits of pixels-to-actions policies: Maps VLA brittleness failure modes against action-space design axes showing robustness vs transfer tradeoffs. talk/paper: DEMSET-based Action Space Design for Robotic Manipulation Policies is the source to keep in mind here.

### [SLIDE 12] sl_11_intermediate-representations-add-structure
**SAY:**
> Intermediate representations add structure back into manipulation. Intermediate representations add structure back into manipulation: RoboInter planner-executor stack with intermediate representation suite feeding the executor over a VLA backbone. RoboInter: A Holistic Intermediate Representation Suite towards Robotic Manipulation is the source to keep in mind here.

### [SLIDE 13] sl_12_foundation-policies-scale-across-embodimen
**SAY:**
> Foundation policies scale across embodiments via grounding. Foundation policies scale across embodiments via grounding: NavFoM cross-embodiment foundation model ingesting four embodiment classes and evaluated across seven benchmarks. Embodied Navigation Foundation Model is the source to keep in mind here.

### [SLIDE 14] sl_13_rl-and-reconstructed-arenas-close-the-loop
**SAY:**
> RL and reconstructed arenas close the loop on generalist policies. RL and reconstructed arenas close the loop on generalist policies: Pipeline from diverse-reset RL training through distillation to Robot Arena Infinity reconstructed-scene policy ranking. Emergent Dexterity Via Diverse Resets and Large-Scale Reinforcement Learning is the source to keep in mind here.

### [SLIDE 15] sl_14_partial-observability-is-the-unsolved-core
**SAY:**
> Partial observability is the unsolved core of embodied agents. Partial observability is the unsolved core of embodied agents: Accuracy-vs-horizon decay curve contrasting multimodal models against near-ceiling human performance on egocentric world modeling. ENACT: Evaluating Embodied Cognition with World Modeling of Egocentric Interactions is the source to keep in mind here.

### [SLIDE 16] sl_15_spatial-belief-and-active-exploration-are
**SAY:**
> Spatial belief and active exploration are the navigation. Spatial belief and active exploration are the navigation: Active-exploration loop showing belief update under partial observability and where current agents break. CitySeeker is the source to keep in mind here.

### [SLIDE 17] sl_16_memory-becomes-a-first-class-architectural
**SAY:**
> Memory becomes a first-class architectural primitive for control. Memory becomes a first-class architectural primitive for control: ELMUR-style control stack with external memory bank, retrieval policy, and transformer backbone feeding action selection under POMDP.

### [SLIDE 18] sl_17_composable-and-modifiable-spatial-memory-e
**SAY:**
> Composable and modifiable spatial memory enables planning. Composable and modifiable spatial memory enables planning: Product-of-experts memory composition across timescales feeding a diffusion world model, alongside S-Wing's modifiable spatial memory bank. Building Spatial World Models from Sparse Transitional Episodic Memories is the source to keep in mind here.

### [SLIDE 19] sl_18_offline-rl-is-mechanism-engineering-agains
**SAY:**
> Offline RL is mechanism engineering against OOD action error. Offline RL is mechanism engineering against OOD action error: Offline dataset feeding a support-aware critic and structured actor, with each module annotated by the failure mode it suppresses. ADM-v2 is the source to keep in mind here.

### [SLIDE 20] sl_19_flow-and-diffusion-policies-are-dominant-a
**SAY:**
> Flow and diffusion policies are dominant — and contested. Flow and diffusion policies are dominant — and contested: Two-axis map of generative policies plotting expressiveness against inference latency, with caching shifting a method toward deployable. Block-wise Adaptive Caching is the source to keep in mind here.

### [SLIDE 21] sl_20_where-do-generative-policy-wins-actually-c
**SAY:**
> Where do generative-policy wins actually come from? Where do generative-policy wins actually come from?: Matrix attributing candidate mechanisms behind diffusion-policy gains and whether each is necessary for the observed performance. Demystifying Robot Diffusion Policies is the source to keep in mind here.

### [SLIDE 22] sl_21_constraints-and-discrete-tokens-close-the
**SAY:**
> Constraints and discrete tokens close the deployment gap. Constraints and discrete tokens close the deployment gap: Two parallel deployment paths — constrained trajectory optimization and discrete-token masked refinement — converging on feasible, real-time control. Hard Flow: Hard Constraint Sampling for Flow Matching Models via Trajectory Optimization is the source to keep in mind here.

### [SLIDE 23] sl_22_formal-structure-re-enters-learned-plannin
**SAY:**
> Formal structure re-enters learned planning as scaffold,. Formal structure re-enters learned planning as scaffold,: Pipeline showing formal/symbolic modules feeding learned policy training: LTL specs and PDDL domains converting to differentiable rewards and executable models. Accelerated Learning with Linear Temporal Logic using Differentiable Simulation is the source to keep in mind here.

### [SLIDE 24] sl_23_safety-spans-constraints-shielding-and-sim
**SAY:**
> Safety spans constraints, shielding, and simulator backdoors. Safety spans constraints, shielding, and simulator backdoors: Map of the safety-RL threat surface, with axes for constraint enforcement vs adversarial robustness, plotting shielding, safe exploration, reward hacking, and s. BEAT is the source to keep in mind here.

### [SLIDE 25] sl_24_autonomous-driving-concentrates-the-planni
**SAY:**
> Autonomous driving concentrates the planning-safety-world-model. Autonomous driving concentrates the planning-safety-world-model: Layered driving stack from perception through VLM/VLA reasoning to diffusion planning and world-model rollouts, terminating in closed-loop safety evaluation. AutoDrive-P3 is the source to keep in mind here.

### [SLIDE 26] sl_25_bridge-drive-theoretically-consistent-diff
**SAY:**
> Bridge-Drive: theoretically consistent diffusion planning, still. Bridge-Drive: theoretically consistent diffusion planning, still: Bar/flow comparison of standard diffusion planning vs Bridge-Drive's anchor-to-trajectory bridge, with Bench2Drive success and OOD/data-cost caveats annotated.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
