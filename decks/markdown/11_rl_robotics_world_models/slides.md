# Embodied AI becomes a control stack

<!--
GENERATED: 2026-06-17T21:37:22.332067
PRESENTATION_ID: 11_rl_robotics_world_models
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 11_rl_robotics_world_models
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Embodied AI becomes a control stack

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003, SRC-010, SRC-013
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_embodied-ai-becomes-a-control-stack
BLUEPRINT_CLUSTER_ID: convergence-control-stack
SOURCE_REFS: SRC-001, SRC-002, SRC-003, SRC-010, SRC-013
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003, SRC-010, SRC-013
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 reinforcement-learning, robotics, planning, and world-model evidence shows these tracks converging into compound embodied decision systems, where pretrained priors, RL, world models, memory, planning, and safety structure each carry a different part of closed-loop control.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 reinforcement-learning, robotics, planning, and world-model evidence shows these tracks converging into compound embodied decision systems, where pretrained priors, RL, world models, memory, planning, and safety structure each carry a different part of closed-loop control.
-->

---

## Slide 2: From video predictors to coupled controller-predictor stacks

- Open with the convergence of RL, robotics, planning, and world models into compound decision systems.
- Evidence: SRC-001, SRC-002
- Visual: architecture: Controller-predictor coupling expanding into a layered embodied control stack with distinct modules feeding the closed loop. | components: Pretrained priors; RL credit assignment; World model / predictor; Controller; Memory; Planner; Safety structure; Closed-loop environment | edges: Controller -> World model (seeks surprising experiments); World model -> Controller (predictions / values); Pretrained priors -> RL (initialization); Memory -> Planner (state over horizon)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_from-video-predictors-to-coupled-controlle
BLUEPRINT_CLUSTER_ID: convergence-control-stack
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: architecture: Controller-predictor coupling expanding into a layered embodied control stack with distinct modules feeding the closed loop. | components: Pretrained priors; RL credit assignment; World model / predictor; Controller; Memory; Planner; Safety structure; Closed-loop environment | edges: Controller -> World model (seeks surprising experiments); World model -> Controller (predictions / values); Pretrained priors -> RL (initialization); Memory -> Planner (state over horizon)
NARRATION_BEAT: Schmidhuber's account of World Models and Artificial Curiosity frames the world model as a predictive machine coupled to a controller, with curiosity emerging from a minimax game in which the controller seeks experiments that surprise the predictor. That coupling is exactly the lens this section adopts: the ICLR 2026 evidence reads less like 'RL is back' or 'world models solved robotics' and more like a layered control stack where each component carries a distinct part of closed-loop decision-making.
FIGURE_NEED: architecture: Controller-predictor coupling expanding into a layered embodied control stack with distinct modules feeding the closed loop. | components: Pretrained priors; RL credit assignment; World model / predictor; Controller; Memory; Planner; Safety structure; Closed-loop environment | edges: Controller -> World model (seeks surprising experiments); World model -> Controller (predictions / values); Pretrained priors -> RL (initialization); Memory -> Planner (state over horizon)
SPEAKER_NOTES: Schmidhuber's account of World Models and Artificial Curiosity frames the world model as a predictive machine coupled to a controller, with curiosity emerging from a minimax game in which the controller seeks experiments that surprise the predictor. That coupling is exactly the lens this section adopts: the ICLR 2026 evidence reads less like 'RL is back' or 'world models solved robotics' and more like a layered control stack where each component carries a distinct part of closed-loop decision-making.
-->

---

## Slide 3: Robotics foundation policies become structured VLA stacks

- Open with the convergence of RL, robotics, planning, and world models into compound decision systems.
- Evidence: SRC-002, SRC-003
- Visual: architecture: A VLA foundation policy decomposed into grounding, tokenization, and action-head stages, with a hybrid training branch routed by a modality token. | components: Vision-language backbone; Spatial grounding; Multimodal prompt; Action tokenizer; Action-generation head; Modality token; Direct-act path; Embodied CoT path | data: Hybrid VLA: standard VLA inference cost preserved | edges: Backbone -> Spatial grounding -> Action head; Modality token -> Direct-act vs. embodied CoT; Action tokenizer -> Action-generation head

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_robotics-foundation-policies-become-struct
BLUEPRINT_CLUSTER_ID: convergence-control-stack
SOURCE_REFS: SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-002, SRC-003
VISUAL_ROLE: architecture: A VLA foundation policy decomposed into grounding, tokenization, and action-head stages, with a hybrid training branch routed by a modality token. | components: Vision-language backbone; Spatial grounding; Multimodal prompt; Action tokenizer; Action-generation head; Modality token; Direct-act path; Embodied CoT path | data: Hybrid VLA: standard VLA inference cost preserved | edges: Backbone -> Spatial grounding -> Action head; Modality token -> Direct-act vs. embodied CoT; Action tokenizer -> Action-generation head
NARRATION_BEAT: FALCON, from Liang, Sun, He, Dong, Dai and Laptev, exemplifies how generalist robot policies now lean on VLA architectures with explicit spatial grounding, multimodal prompting, action tokenization, and action-generation heads tailored for embodied control. The signal is structural: the field is reintroducing inductive bias and modularity rather than relying on a single end-to-end network, because spatial abstraction and grounding are exactly where naive scaling tends to fail.
FIGURE_NEED: architecture: A VLA foundation policy decomposed into grounding, tokenization, and action-head stages, with a hybrid training branch routed by a modality token. | components: Vision-language backbone; Spatial grounding; Multimodal prompt; Action tokenizer; Action-generation head; Modality token; Direct-act path; Embodied CoT path | data: Hybrid VLA: standard VLA inference cost preserved | edges: Backbone -> Spatial grounding -> Action head; Modality token -> Direct-act vs. embodied CoT; Action tokenizer -> Action-generation head
SPEAKER_NOTES: FALCON, from Liang, Sun, He, Dong, Dai and Laptev, exemplifies how generalist robot policies now lean on VLA architectures with explicit spatial grounding, multimodal prompting, action tokenization, and action-generation heads tailored for embodied control. The signal is structural: the field is reintroducing inductive bias and modularity rather than relying on a single end-to-end network, because spatial abstraction and grounding are exactly where naive scaling tends to fail.
-->

---

## Slide 4: Open infrastructure makes the compound stack reproducible

- Open with the convergence of RL, robotics, planning, and world models into compound decision systems.
- Evidence: SRC-004, SRC-002, SRC-003
- Visual: mechanism_pipeline: LeRobot's vertical stack from hardware and datasets through learning algorithms to a decoupled inference engine, framed as the substrate for compound policies. | components: Hardware interfaces; Streamable datasets; Behavioral cloning; VLA algorithms; RL algorithms; PyTorch model sharing; Decoupled inference engine; Deployed policy | edges: Hardware interfaces -> Datasets; Datasets -> BC / VLA / RL training; Trained policy -> Decoupled inference engine; Inference engine -> Concurrent prediction on robot

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_open-infrastructure-makes-the-compound-sta
BLUEPRINT_CLUSTER_ID: convergence-control-stack
SOURCE_REFS: SRC-004, SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-004, SRC-002, SRC-003
VISUAL_ROLE: mechanism_pipeline: LeRobot's vertical stack from hardware and datasets through learning algorithms to a decoupled inference engine, framed as the substrate for compound policies. | components: Hardware interfaces; Streamable datasets; Behavioral cloning; VLA algorithms; RL algorithms; PyTorch model sharing; Decoupled inference engine; Deployed policy | edges: Hardware interfaces -> Datasets; Datasets -> BC / VLA / RL training; Trained policy -> Decoupled inference engine; Inference engine -> Concurrent prediction on robot
NARRATION_BEAT: LeRobot is presented as an open-source, end-to-end robot-learning stack: it spans hardware interfaces, standardized streamable datasets, behavioral cloning, VLA, and RL algorithms, PyTorch model sharing, and a decoupled inference engine for concurrent prediction. That single package mirrors the section's thesis at the engineering level, because the same artifact carries pretrained priors, imitation, and reinforcement learning rather than treating them as separate research silos.
FIGURE_NEED: mechanism_pipeline: LeRobot's vertical stack from hardware and datasets through learning algorithms to a decoupled inference engine, framed as the substrate for compound policies. | components: Hardware interfaces; Streamable datasets; Behavioral cloning; VLA algorithms; RL algorithms; PyTorch model sharing; Decoupled inference engine; Deployed policy | edges: Hardware interfaces -> Datasets; Datasets -> BC / VLA / RL training; Trained policy -> Decoupled inference engine; Inference engine -> Concurrent prediction on robot
SPEAKER_NOTES: LeRobot is presented as an open-source, end-to-end robot-learning stack: it spans hardware interfaces, standardized streamable datasets, behavioral cloning, VLA, and RL algorithms, PyTorch model sharing, and a decoupled inference engine for concurrent prediction. That single package mirrors the section's thesis at the engineering level, because the same artifact carries pretrained priors, imitation, and reinforcement learning rather than treating them as separate research silos.
-->

---

## Slide 5: World models are now judged by closed-loop control utility

- Show world models redefined by closed-loop utility via action/value conditioning and policy evaluation.
- Evidence: SRC-005, SRC-006
- Visual: mechanism_pipeline: Pipeline showing a pretrained video predictor conditioned on actions/values, feeding policy rollouts that are ranked against real-world closed-loop success. | components: Pretrained video predictor; Action conditioning; Value head; Policy rollout / imagination; Closed-loop evaluator; Real-robot success metric; GRPO policy update | data: 1,000+ hours multi-view Aloha data; On-policy GRPO for VLA | edges: Action conditioning -> Policy rollout; Policy rollout -> Closed-loop evaluator; Closed-loop evaluator -> GRPO policy update; Value head -> Policy ranking

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_world-models-are-now-judged-by-closed-loop
BLUEPRINT_CLUSTER_ID: world-models-control-utility
SOURCE_REFS: SRC-005, SRC-006
APPROVED_SOURCE_LABELS: SRC-005, SRC-006
VISUAL_ROLE: mechanism_pipeline: Pipeline showing a pretrained video predictor conditioned on actions/values, feeding policy rollouts that are ranked against real-world closed-loop success. | components: Pretrained video predictor; Action conditioning; Value head; Policy rollout / imagination; Closed-loop evaluator; Real-robot success metric; GRPO policy update | data: 1,000+ hours multi-view Aloha data; On-policy GRPO for VLA | edges: Action conditioning -> Policy rollout; Policy rollout -> Closed-loop evaluator; Closed-loop evaluator -> GRPO policy update; Value head -> Policy ranking
NARRATION_BEAT: Cosmos Policy, from Fangqi Zhu, Zhengyang Yan and colleagues, is the cleanest statement of the new evaluation target: its WMPO setup runs on-policy GRPO for VLA models using pixel-based world-model predictions aligned with pretrained visual features, and it reports gains in sample efficiency, self-correction, generalization, and lifelong learning across simulation and real robots. The point is not that the rollouts look realistic, but that imagination is wired into action optimization so the world model earns its keep as control infrastructure.
FIGURE_NEED: mechanism_pipeline: Pipeline showing a pretrained video predictor conditioned on actions/values, feeding policy rollouts that are ranked against real-world closed-loop success. | components: Pretrained video predictor; Action conditioning; Value head; Policy rollout / imagination; Closed-loop evaluator; Real-robot success metric; GRPO policy update | data: 1,000+ hours multi-view Aloha data; On-policy GRPO for VLA | edges: Action conditioning -> Policy rollout; Policy rollout -> Closed-loop evaluator; Closed-loop evaluator -> GRPO policy update; Value head -> Policy ranking
SPEAKER_NOTES: Cosmos Policy, from Fangqi Zhu, Zhengyang Yan and colleagues, is the cleanest statement of the new evaluation target: its WMPO setup runs on-policy GRPO for VLA models using pixel-based world-model predictions aligned with pretrained visual features, and it reports gains in sample efficiency, self-correction, generalization, and lifelong learning across simulation and real robots. The point is not that the rollouts look realistic, but that imagination is wired into action optimization so the world model earns its keep as control infrastructure.
-->

---

## Slide 6: Action-conditioned simulators enable cheap evaluation and safety

- Show world models redefined by closed-loop utility via action/value conditioning and policy evaluation.
- Evidence: SRC-006, SRC-005
- Visual: architecture: Architecture splitting a shared video foundation model into a training-time imagination path and an evaluation-time safety/OOD path. | components: Video foundation model; Action conditioning interface; Training-time imagination (WMPO/GRPO); Evaluation-time rollout; OOD detector; Safety early-stop trigger; Multi-view Aloha dataset | data: 1,000+ hours multi-view data; Closed-loop OOD + safety eval | edges: Video foundation model -> Training-time imagination; Video foundation model -> Evaluation-time rollout; Evaluation-time rollout -> OOD detector; OOD detector -> Safety early-stop trigger

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_action-conditioned-simulators-enable-cheap
BLUEPRINT_CLUSTER_ID: world-models-control-utility
SOURCE_REFS: SRC-006, SRC-005
APPROVED_SOURCE_LABELS: SRC-006, SRC-005
VISUAL_ROLE: architecture: Architecture splitting a shared video foundation model into a training-time imagination path and an evaluation-time safety/OOD path. | components: Video foundation model; Action conditioning interface; Training-time imagination (WMPO/GRPO); Evaluation-time rollout; OOD detector; Safety early-stop trigger; Multi-view Aloha dataset | data: 1,000+ hours multi-view data; Closed-loop OOD + safety eval | edges: Video foundation model -> Training-time imagination; Video foundation model -> Evaluation-time rollout; Evaluation-time rollout -> OOD detector; OOD detector -> Safety early-stop trigger
NARRATION_BEAT: The evaluator in 'Foundation Models as Evaluators: From Human-Aligned Image Compression to Robotic Policies' demonstrates the practical payoff of action conditioning: once fine-tuned on over 1,000 hours of multi-view Aloha robot data, a single video foundation model can roll policies forward in simulation, flag out-of-distribution behavior, and trigger safety early-stopping before failures execute on hardware. This is world-model-as-infrastructure: the model is a substrate for assessment, not a display.
FIGURE_NEED: architecture: Architecture splitting a shared video foundation model into a training-time imagination path and an evaluation-time safety/OOD path. | components: Video foundation model; Action conditioning interface; Training-time imagination (WMPO/GRPO); Evaluation-time rollout; OOD detector; Safety early-stop trigger; Multi-view Aloha dataset | data: 1,000+ hours multi-view data; Closed-loop OOD + safety eval | edges: Video foundation model -> Training-time imagination; Video foundation model -> Evaluation-time rollout; Evaluation-time rollout -> OOD detector; OOD detector -> Safety early-stop trigger
SPEAKER_NOTES: The evaluator in 'Foundation Models as Evaluators: From Human-Aligned Image Compression to Robotic Policies' demonstrates the practical payoff of action conditioning: once fine-tuned on over 1,000 hours of multi-view Aloha robot data, a single video foundation model can roll policies forward in simulation, flag out-of-distribution behavior, and trigger safety early-stopping before failures execute on hardware. This is world-model-as-infrastructure: the model is a substrate for assessment, not a display.
-->

---

## Slide 7: Self-supervised latent dynamics support zero-shot goal planning

- Show world models redefined by closed-loop utility via action/value conditioning and policy evaluation.
- Evidence: SRC-007, SRC-005
- Visual: mechanism_pipeline: Latent pipeline mapping observations into V-JEPA2 features, rolling a latent dynamics model, and planning to an image goal in latent space. | components: DROID trajectories; V-JEPA2 encoder; Latent state; Latent dynamics model; Image goal embedding; Latent planner; Franka zero-shot execution | data: 62 hours DROID trajectories; Zero-shot Franka image-goal planning | edges: V-JEPA2 encoder -> Latent state; Latent state -> Latent dynamics model; Image goal embedding -> Latent planner; Latent planner -> Franka zero-shot execution

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_self-supervised-latent-dynamics-support-ze
BLUEPRINT_CLUSTER_ID: world-models-control-utility
SOURCE_REFS: SRC-007, SRC-005
APPROVED_SOURCE_LABELS: SRC-007, SRC-005
VISUAL_ROLE: mechanism_pipeline: Latent pipeline mapping observations into V-JEPA2 features, rolling a latent dynamics model, and planning to an image goal in latent space. | components: DROID trajectories; V-JEPA2 encoder; Latent state; Latent dynamics model; Image goal embedding; Latent planner; Franka zero-shot execution | data: 62 hours DROID trajectories; Zero-shot Franka image-goal planning | edges: V-JEPA2 encoder -> Latent state; Latent state -> Latent dynamics model; Image goal embedding -> Latent planner; Latent planner -> Franka zero-shot execution
NARRATION_BEAT: The self-supervised world-modeling work shows that you do not need pixel-space generation to get control utility: V-JEPA2-style video representations plus a latent dynamics model trained on 62 hours of DROID robot trajectories support zero-shot Franka image-goal planning. The control signal lives in the latent state and its predicted dynamics, not in a rendered frame.
FIGURE_NEED: mechanism_pipeline: Latent pipeline mapping observations into V-JEPA2 features, rolling a latent dynamics model, and planning to an image goal in latent space. | components: DROID trajectories; V-JEPA2 encoder; Latent state; Latent dynamics model; Image goal embedding; Latent planner; Franka zero-shot execution | data: 62 hours DROID trajectories; Zero-shot Franka image-goal planning | edges: V-JEPA2 encoder -> Latent state; Latent state -> Latent dynamics model; Image goal embedding -> Latent planner; Latent planner -> Franka zero-shot execution
SPEAKER_NOTES: The self-supervised world-modeling work shows that you do not need pixel-space generation to get control utility: V-JEPA2-style video representations plus a latent dynamics model trained on 62 hours of DROID robot trajectories support zero-shot Franka image-goal planning. The control signal lives in the latent state and its predicted dynamics, not in a rendered frame.
-->

---

## Slide 8: Physical world modeling adds tokens, pathways, and counterfactual

- Show world models redefined by closed-loop utility via action/value conditioning and policy evaluation.
- Evidence: SRC-008, SRC-009
- Visual: comparison_matrix: Matrix contrasting 3DWM's multi-token inference pathways against the counterfactual-intervention questions they cannot answer. | components: Image tokens; Optical-flow tokens; Camera-pose tokens; Depth pathway; Novel-view-synthesis pathway; Manipulation pathway; Navigation pathway; Counterfactual force test | data: 7B autoregressive parameters; 3 token modalities | edges: Token modalities -> Inference pathways; Inference pathways -> Control/perception tasks; Counterfactual force test -> Physical-understanding gap

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_physical-world-modeling-adds-tokens-pathwa
BLUEPRINT_CLUSTER_ID: world-models-control-utility
SOURCE_REFS: SRC-008, SRC-009
APPROVED_SOURCE_LABELS: SRC-008, SRC-009
VISUAL_ROLE: comparison_matrix: Matrix contrasting 3DWM's multi-token inference pathways against the counterfactual-intervention questions they cannot answer. | components: Image tokens; Optical-flow tokens; Camera-pose tokens; Depth pathway; Novel-view-synthesis pathway; Manipulation pathway; Navigation pathway; Counterfactual force test | data: 7B autoregressive parameters; 3 token modalities | edges: Token modalities -> Inference pathways; Inference pathways -> Control/perception tasks; Counterfactual force test -> Physical-understanding gap
NARRATION_BEAT: The 3DWM work pushes world modeling into explicit physical structure: a 7B autoregressive model over image, optical-flow, and camera-pose tokens, with distinct inference pathways yielding self-supervised depth, novel view synthesis, object manipulation, and egocentric navigation. This is the structured, multi-token analog of the control-utility thesis — one model that routes to different downstream control and perception tasks.
FIGURE_NEED: comparison_matrix: Matrix contrasting 3DWM's multi-token inference pathways against the counterfactual-intervention questions they cannot answer. | components: Image tokens; Optical-flow tokens; Camera-pose tokens; Depth pathway; Novel-view-synthesis pathway; Manipulation pathway; Navigation pathway; Counterfactual force test | data: 7B autoregressive parameters; 3 token modalities | edges: Token modalities -> Inference pathways; Inference pathways -> Control/perception tasks; Counterfactual force test -> Physical-understanding gap
SPEAKER_NOTES: The 3DWM work pushes world modeling into explicit physical structure: a 7B autoregressive model over image, optical-flow, and camera-pose tokens, with distinct inference pathways yielding self-supervised depth, novel view synthesis, object manipulation, and egocentric navigation. This is the structured, multi-token analog of the control-utility thesis — one model that routes to different downstream control and perception tasks.
-->

---

## Slide 9: Video and 4D models become the substrate of embodied planning

- Show world models redefined by closed-loop utility via action/value conditioning and policy evaluation.
- Evidence: SRC-010, SRC-005, SRC-009
- Visual: tradeoff_map: Tradeoff map placing world-model approaches by how strongly they couple prediction to action/value/intervention versus visual plausibility. | components: AdaViewPlanner (4D enabling tech); Cosmos Policy / WMPO; Aloha video evaluator; V-JEPA2 latent dynamics; 3DWM physical tokens; Su counterfactual critique; Visual-plausibility-only baseline | data: Action+value conditioning; Closed-loop + OOD evaluation | edges: Visual plausibility -> insufficient for control; Action/value coupling -> closed-loop utility; Counterfactual evaluation -> trustworthy policy ranking; World model -> embodied planning substrate

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_video-and-4d-models-become-the-substrate-o
BLUEPRINT_CLUSTER_ID: world-models-control-utility
SOURCE_REFS: SRC-010, SRC-005, SRC-009
APPROVED_SOURCE_LABELS: SRC-010, SRC-005, SRC-009
VISUAL_ROLE: tradeoff_map: Tradeoff map placing world-model approaches by how strongly they couple prediction to action/value/intervention versus visual plausibility. | components: AdaViewPlanner (4D enabling tech); Cosmos Policy / WMPO; Aloha video evaluator; V-JEPA2 latent dynamics; 3DWM physical tokens; Su counterfactual critique; Visual-plausibility-only baseline | data: Action+value conditioning; Closed-loop + OOD evaluation | edges: Visual plausibility -> insufficient for control; Action/value coupling -> closed-loop utility; Counterfactual evaluation -> trustworthy policy ranking; World model -> embodied planning substrate
NARRATION_BEAT: AdaViewPlanner, from Zeyi Liu, Shuang Li, Shuran Song and colleagues, frames video and 4D world modeling as enabling technologies across robot manipulation, navigation, physical simulation, and embodied planning. That positioning is the through-line of this section: the world model is no longer the output, it is the planning substrate the rest of the control stack queries.
FIGURE_NEED: tradeoff_map: Tradeoff map placing world-model approaches by how strongly they couple prediction to action/value/intervention versus visual plausibility. | components: AdaViewPlanner (4D enabling tech); Cosmos Policy / WMPO; Aloha video evaluator; V-JEPA2 latent dynamics; 3DWM physical tokens; Su counterfactual critique; Visual-plausibility-only baseline | data: Action+value conditioning; Closed-loop + OOD evaluation | edges: Visual plausibility -> insufficient for control; Action/value coupling -> closed-loop utility; Counterfactual evaluation -> trustworthy policy ranking; World model -> embodied planning substrate
SPEAKER_NOTES: AdaViewPlanner, from Zeyi Liu, Shuang Li, Shuran Song and colleagues, frames video and 4D world modeling as enabling technologies across robot manipulation, navigation, physical simulation, and embodied planning. That positioning is the through-line of this section: the world model is no longer the output, it is the planning substrate the rest of the control stack queries.
-->

---

## Slide 10: VLA brittleness exposes the limits of pixels-to-actions policies

- Demonstrate VLA brittleness and the structure, grounding, and data added back into robot policies.
- Evidence: SRC-011, SRC-012
- Visual: tradeoff_map: Maps VLA brittleness failure modes against action-space design axes showing robustness vs transfer tradeoffs | components: End-to-end VLA backbone; Vision dominance; Absolute-coordinate binding; Trunk-wise delta actions; Joint-space actions; Task-space actions; Cross-embodiment transfer; Spatial perturbation | data: ~2 cm object shift collapses LIBERO | edges: Absolute-coordinate binding -> spatial perturbation failure; Task-space actions -> better cross-embodiment transfer; Joint-space actions -> benefits from scale + generative heads

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_vla-brittleness-exposes-the-limits-of-pixe
BLUEPRINT_CLUSTER_ID: structured-foundation-policies
SOURCE_REFS: SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-011, SRC-012
VISUAL_ROLE: tradeoff_map: Maps VLA brittleness failure modes against action-space design axes showing robustness vs transfer tradeoffs | components: End-to-end VLA backbone; Vision dominance; Absolute-coordinate binding; Trunk-wise delta actions; Joint-space actions; Task-space actions; Cross-embodiment transfer; Spatial perturbation | data: ~2 cm object shift collapses LIBERO | edges: Absolute-coordinate binding -> spatial perturbation failure; Task-space actions -> better cross-embodiment transfer; Joint-space actions -> benefits from scale + generative heads
NARRATION_BEAT: The diagnostic evidence shows VLA competence is shallower than benchmark scores suggest: mechanistic analyses report vision dominance and absolute-coordinate motor binding, where roughly 2 cm object shifts collapse LIBERO performance because the policy never built a coordinate-invariant spatial abstraction. The lesson for this section is that scaling pixels-to-torques does not by itself yield robust manipulation.
FIGURE_NEED: tradeoff_map: Maps VLA brittleness failure modes against action-space design axes showing robustness vs transfer tradeoffs | components: End-to-end VLA backbone; Vision dominance; Absolute-coordinate binding; Trunk-wise delta actions; Joint-space actions; Task-space actions; Cross-embodiment transfer; Spatial perturbation | data: ~2 cm object shift collapses LIBERO | edges: Absolute-coordinate binding -> spatial perturbation failure; Task-space actions -> better cross-embodiment transfer; Joint-space actions -> benefits from scale + generative heads
SPEAKER_NOTES: The diagnostic evidence shows VLA competence is shallower than benchmark scores suggest: mechanistic analyses report vision dominance and absolute-coordinate motor binding, where roughly 2 cm object shifts collapse LIBERO performance because the policy never built a coordinate-invariant spatial abstraction. The lesson for this section is that scaling pixels-to-torques does not by itself yield robust manipulation.
-->

---

## Slide 11: Intermediate representations add structure back into manipulation

- Demonstrate VLA brittleness and the structure, grounding, and data added back into robot policies.
- Evidence: SRC-012, SRC-011
- Visual: architecture: RoboInter planner-executor stack with intermediate representation suite feeding the executor over a VLA backbone | components: VLA backbone; Intermediate representation suite; Embodied VQA grounding; Planner module; Executor module; Manipulation episodes corpus; Cross-disturbance evaluation | data: 230K+ episodes; 2.3M embodied VQA samples; 10+ representation types | edges: Intermediate representations -> planner module; Planner module -> executor module; Explicit intermediate modeling -> cross-disturbance stability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_intermediate-representations-add-structure
BLUEPRINT_CLUSTER_ID: structured-foundation-policies
SOURCE_REFS: SRC-012, SRC-011
APPROVED_SOURCE_LABELS: SRC-012, SRC-011
VISUAL_ROLE: architecture: RoboInter planner-executor stack with intermediate representation suite feeding the executor over a VLA backbone | components: VLA backbone; Intermediate representation suite; Embodied VQA grounding; Planner module; Executor module; Manipulation episodes corpus; Cross-disturbance evaluation | data: 230K+ episodes; 2.3M embodied VQA samples; 10+ representation types | edges: Intermediate representations -> planner module; Planner module -> executor module; Explicit intermediate modeling -> cross-disturbance stability
NARRATION_BEAT: RoboInter is the clearest data-and-representation answer to VLA brittleness: it provides over 230K manipulation episodes, 2.3M embodied VQA samples, and more than 10 aligned intermediate representation types, supporting planner-executor architectures rather than a single opaque pixels-to-actions map. The reported gains hold in both open-loop evaluation and real-world closed-loop execution.
FIGURE_NEED: architecture: RoboInter planner-executor stack with intermediate representation suite feeding the executor over a VLA backbone | components: VLA backbone; Intermediate representation suite; Embodied VQA grounding; Planner module; Executor module; Manipulation episodes corpus; Cross-disturbance evaluation | data: 230K+ episodes; 2.3M embodied VQA samples; 10+ representation types | edges: Intermediate representations -> planner module; Planner module -> executor module; Explicit intermediate modeling -> cross-disturbance stability
SPEAKER_NOTES: RoboInter is the clearest data-and-representation answer to VLA brittleness: it provides over 230K manipulation episodes, 2.3M embodied VQA samples, and more than 10 aligned intermediate representation types, supporting planner-executor architectures rather than a single opaque pixels-to-actions map. The reported gains hold in both open-loop evaluation and real-world closed-loop execution.
-->

---

## Slide 12: Foundation policies scale across embodiments via grounding

- Demonstrate VLA brittleness and the structure, grounding, and data added back into robot policies.
- Evidence: SRC-013, SRC-012
- Visual: architecture: NavFoM cross-embodiment foundation model ingesting four embodiment classes and evaluated across seven benchmarks | components: NavFoM foundation model; Quadruped data; Drone data; Wheeled-robot data; Vehicle data; Seven navigation benchmarks; Zero task-specific fine-tuning | data: 8M training samples; 4 embodiment classes; 7 benchmarks | edges: Four embodiment classes -> NavFoM foundation model; NavFoM -> competitive across seven benchmarks; Shared grounding -> no task-specific fine-tuning

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_foundation-policies-scale-across-embodimen
BLUEPRINT_CLUSTER_ID: structured-foundation-policies
SOURCE_REFS: SRC-013, SRC-012
APPROVED_SOURCE_LABELS: SRC-013, SRC-012
VISUAL_ROLE: architecture: NavFoM cross-embodiment foundation model ingesting four embodiment classes and evaluated across seven benchmarks | components: NavFoM foundation model; Quadruped data; Drone data; Wheeled-robot data; Vehicle data; Seven navigation benchmarks; Zero task-specific fine-tuning | data: 8M training samples; 4 embodiment classes; 7 benchmarks | edges: Four embodiment classes -> NavFoM foundation model; NavFoM -> competitive across seven benchmarks; Shared grounding -> no task-specific fine-tuning
NARRATION_BEAT: Jiazhao Zhang, Anqi Li, Yunpeng Qi, Minghan Li, Jiahang Liu, Shaoan Wang and colleagues present NavFoM as an embodied navigation foundation model trained on eight million samples spanning quadrupeds, drones, wheeled robots, and vehicles. It performs competitively across seven benchmarks without per-task fine-tuning, demonstrating that cross-embodiment generalization is achievable through scale plus shared grounding rather than bespoke pipelines.
FIGURE_NEED: architecture: NavFoM cross-embodiment foundation model ingesting four embodiment classes and evaluated across seven benchmarks | components: NavFoM foundation model; Quadruped data; Drone data; Wheeled-robot data; Vehicle data; Seven navigation benchmarks; Zero task-specific fine-tuning | data: 8M training samples; 4 embodiment classes; 7 benchmarks | edges: Four embodiment classes -> NavFoM foundation model; NavFoM -> competitive across seven benchmarks; Shared grounding -> no task-specific fine-tuning
SPEAKER_NOTES: Jiazhao Zhang, Anqi Li, Yunpeng Qi, Minghan Li, Jiahang Liu, Shaoan Wang and colleagues present NavFoM as an embodied navigation foundation model trained on eight million samples spanning quadrupeds, drones, wheeled robots, and vehicles. It performs competitively across seven benchmarks without per-task fine-tuning, demonstrating that cross-embodiment generalization is achievable through scale plus shared grounding rather than bespoke pipelines.
-->

---

## Slide 13: RL and reconstructed arenas close the loop on generalist policies

- Demonstrate VLA brittleness and the structure, grounding, and data added back into robot policies.
- Evidence: SRC-014, SRC-015
- Visual: mechanism_pipeline: Pipeline from diverse-reset RL training through distillation to Robot Arena Infinity reconstructed-scene policy ranking | components: Diverse simulator resets; Large-scale RL; Distilled visuomotor policy; Robot URDFs; Gemini segmentation; Hunyuan3D meshes; Differentiable rendering; Policy ranking | data: Zero-shot visuomotor transfer; No demos or curricula | edges: Diverse resets -> long-horizon contact-rich solutions; Distilled policy -> zero-shot transfer; Reconstructed arenas -> generalist policy ranking

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_rl-and-reconstructed-arenas-close-the-loop
BLUEPRINT_CLUSTER_ID: structured-foundation-policies
SOURCE_REFS: SRC-014, SRC-015
APPROVED_SOURCE_LABELS: SRC-014, SRC-015
VISUAL_ROLE: mechanism_pipeline: Pipeline from diverse-reset RL training through distillation to Robot Arena Infinity reconstructed-scene policy ranking | components: Diverse simulator resets; Large-scale RL; Distilled visuomotor policy; Robot URDFs; Gemini segmentation; Hunyuan3D meshes; Differentiable rendering; Policy ranking | data: Zero-shot visuomotor transfer; No demos or curricula | edges: Diverse resets -> long-horizon contact-rich solutions; Distilled policy -> zero-shot transfer; Reconstructed arenas -> generalist policy ranking
NARRATION_BEAT: Patrick Yin, Tyler Westenbroek, Zhengyu Zhang, Ignacio Dagnino, Eeshani Shilamkar, Numfor Mbiziwo-Tiapo and colleagues show in their dexterity work that diverse simulator resets let large-scale RL solve long-horizon contact-rich manipulation without curricula or demonstrations, then distill visuomotor policies that transfer zero-shot. This is the RL layer that supplies closed-loop improvement the imitation-only stack lacks.
FIGURE_NEED: mechanism_pipeline: Pipeline from diverse-reset RL training through distillation to Robot Arena Infinity reconstructed-scene policy ranking | components: Diverse simulator resets; Large-scale RL; Distilled visuomotor policy; Robot URDFs; Gemini segmentation; Hunyuan3D meshes; Differentiable rendering; Policy ranking | data: Zero-shot visuomotor transfer; No demos or curricula | edges: Diverse resets -> long-horizon contact-rich solutions; Distilled policy -> zero-shot transfer; Reconstructed arenas -> generalist policy ranking
SPEAKER_NOTES: Patrick Yin, Tyler Westenbroek, Zhengyu Zhang, Ignacio Dagnino, Eeshani Shilamkar, Numfor Mbiziwo-Tiapo and colleagues show in their dexterity work that diverse simulator resets let large-scale RL solve long-horizon contact-rich manipulation without curricula or demonstrations, then distill visuomotor policies that transfer zero-shot. This is the RL layer that supplies closed-loop improvement the imitation-only stack lacks.
-->

---

## Slide 14: Partial observability is the unsolved core of embodied agents

- Establish partial observability and memory as first-class architectural primitives for embodied control.
- Evidence: SRC-016, SRC-017
- Visual: evidence_chart: Accuracy-vs-horizon decay curve contrasting multimodal models against near-ceiling human performance on egocentric world modeling | components: ENACT egocentric world modeling; multimodal model accuracy; human baseline; 3-step horizon; 10-step horizon; spatial relation failures; frame-of-reference reasoning | data: ~70% accuracy at 3 steps; near 0% accuracy at 10 steps; humans near ceiling | edges: horizon length -> accuracy collapse; correct object recognition -> still-wrong spatial belief; human-like camera bias -> world-model error

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_partial-observability-is-the-unsolved-core
BLUEPRINT_CLUSTER_ID: memory-partial-observability
SOURCE_REFS: SRC-016, SRC-017
APPROVED_SOURCE_LABELS: SRC-016, SRC-017
VISUAL_ROLE: evidence_chart: Accuracy-vs-horizon decay curve contrasting multimodal models against near-ceiling human performance on egocentric world modeling | components: ENACT egocentric world modeling; multimodal model accuracy; human baseline; 3-step horizon; 10-step horizon; spatial relation failures; frame-of-reference reasoning | data: ~70% accuracy at 3 steps; near 0% accuracy at 10 steps; humans near ceiling | edges: horizon length -> accuracy collapse; correct object recognition -> still-wrong spatial belief; human-like camera bias -> world-model error
NARRATION_BEAT: The Spatial Reasoning talk shows that large multimodal models still fail core embodied spatial relations and frame-of-reference reasoning even when object recognition is correct — perception is not the bottleneck, belief construction is. This reframes the failure mode: agents see the scene but cannot reason about egocentric relations or who is observing from where.
FIGURE_NEED: evidence_chart: Accuracy-vs-horizon decay curve contrasting multimodal models against near-ceiling human performance on egocentric world modeling | components: ENACT egocentric world modeling; multimodal model accuracy; human baseline; 3-step horizon; 10-step horizon; spatial relation failures; frame-of-reference reasoning | data: ~70% accuracy at 3 steps; near 0% accuracy at 10 steps; humans near ceiling | edges: horizon length -> accuracy collapse; correct object recognition -> still-wrong spatial belief; human-like camera bias -> world-model error
SPEAKER_NOTES: The Spatial Reasoning talk shows that large multimodal models still fail core embodied spatial relations and frame-of-reference reasoning even when object recognition is correct — perception is not the bottleneck, belief construction is. This reframes the failure mode: agents see the scene but cannot reason about egocentric relations or who is observing from where.
-->

---

## Slide 15: Spatial belief and active exploration are the navigation

- Establish partial observability and memory as first-class architectural primitives for embodied control.
- Evidence: SRC-018, SRC-016
- Visual: mechanism_pipeline: Active-exploration loop showing belief update under partial observability and where current agents break | components: CitySeeker diagnostic; partial observation; spatial belief state; active exploration policy; belief revision; long-horizon mental map; task success | edges: partial observation -> belief state; active exploration -> belief revision; belief revision -> mental map; missing belief update -> long-horizon failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_spatial-belief-and-active-exploration-are
BLUEPRINT_CLUSTER_ID: memory-partial-observability
SOURCE_REFS: SRC-018, SRC-016
APPROVED_SOURCE_LABELS: SRC-018, SRC-016
VISUAL_ROLE: mechanism_pipeline: Active-exploration loop showing belief update under partial observability and where current agents break | components: CitySeeker diagnostic; partial observation; spatial belief state; active exploration policy; belief revision; long-horizon mental map; task success | edges: partial observation -> belief state; active exploration -> belief revision; belief revision -> mental map; missing belief update -> long-horizon failure
NARRATION_BEAT: CitySeeker, from Qineng Wang, Baiqiao Yin, Pingyue Zhang, Jianshu Zhang, Kangrui Wang and Zihan Wang, treats partial observability, spatial belief, and long-horizon mental modeling as the primary bottlenecks for embodied LLM and VLM agents, using diagnostic benchmarks and active-exploration studies rather than aggregate success rates. The contribution is methodological: it separates whether an agent perceives from whether it maintains a coherent evolving belief over an unobserved environment.
FIGURE_NEED: mechanism_pipeline: Active-exploration loop showing belief update under partial observability and where current agents break | components: CitySeeker diagnostic; partial observation; spatial belief state; active exploration policy; belief revision; long-horizon mental map; task success | edges: partial observation -> belief state; active exploration -> belief revision; belief revision -> mental map; missing belief update -> long-horizon failure
SPEAKER_NOTES: CitySeeker, from Qineng Wang, Baiqiao Yin, Pingyue Zhang, Jianshu Zhang, Kangrui Wang and Zihan Wang, treats partial observability, spatial belief, and long-horizon mental modeling as the primary bottlenecks for embodied LLM and VLM agents, using diagnostic benchmarks and active-exploration studies rather than aggregate success rates. The contribution is methodological: it separates whether an agent perceives from whether it maintains a coherent evolving belief over an unobserved environment.
-->

---

## Slide 16: Memory becomes a first-class architectural primitive for control

- Establish partial observability and memory as first-class architectural primitives for embodied control.
- Evidence: SRC-019, SRC-018
- Visual: architecture: ELMUR-style control stack with external memory bank, retrieval policy, and transformer backbone feeding action selection under POMDP | components: observation encoder; external-memory transformer; memory bank; retrieval policy; POMDP state; action head; long-horizon task | edges: observation -> memory write; retrieval policy -> memory read; memory read -> action head; external memory -> long-horizon stability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_memory-becomes-a-first-class-architectural
BLUEPRINT_CLUSTER_ID: memory-partial-observability
SOURCE_REFS: SRC-019, SRC-018
APPROVED_SOURCE_LABELS: SRC-019, SRC-018
VISUAL_ROLE: architecture: ELMUR-style control stack with external memory bank, retrieval policy, and transformer backbone feeding action selection under POMDP | components: observation encoder; external-memory transformer; memory bank; retrieval policy; POMDP state; action head; long-horizon task | edges: observation -> memory write; retrieval policy -> memory read; memory read -> action head; external memory -> long-horizon stability
NARRATION_BEAT: ELMUR, from Hao Shi, Bin Xie, Yingfei Liu, Lin Sun, Fengrong Liu and Tiancai Wang, treats memory and history as necessary for long-horizon robotic control and partially observable RL, pairing dedicated memory banks with retrieval policies and external-memory transformers. This is the architectural answer to the ENACT and CitySeeker diagnostics: if belief cannot be reconstructed from the current observation, it must be stored and retrieved explicitly.
FIGURE_NEED: architecture: ELMUR-style control stack with external memory bank, retrieval policy, and transformer backbone feeding action selection under POMDP | components: observation encoder; external-memory transformer; memory bank; retrieval policy; POMDP state; action head; long-horizon task | edges: observation -> memory write; retrieval policy -> memory read; memory read -> action head; external memory -> long-horizon stability
SPEAKER_NOTES: ELMUR, from Hao Shi, Bin Xie, Yingfei Liu, Lin Sun, Fengrong Liu and Tiancai Wang, treats memory and history as necessary for long-horizon robotic control and partially observable RL, pairing dedicated memory banks with retrieval policies and external-memory transformers. This is the architectural answer to the ENACT and CitySeeker diagnostics: if belief cannot be reconstructed from the current observation, it must be stored and retrieved explicitly.
-->

---

## Slide 17: Composable and modifiable spatial memory enables planning

- Establish partial observability and memory as first-class architectural primitives for embodied control.
- Evidence: SRC-020, SRC-021, SRC-019
- Visual: architecture: Product-of-experts memory composition across timescales feeding a diffusion world model, alongside S-Wing's modifiable spatial memory bank | components: S-Wing episodic memory; latent spatial map; modifiable memory bank; immediate image-to-video expert; short-term state-space expert; long-term test-time-training expert; spatial memory expert; diffusion score addition | data: near-perfect planning; one-step unordered memories | edges: sparse episodic memories -> latent spatial map; modifiable bank -> structural adaptation; memory experts -> product-of-experts score sum; composed score -> future prediction + navigation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_composable-and-modifiable-spatial-memory-e
BLUEPRINT_CLUSTER_ID: memory-partial-observability
SOURCE_REFS: SRC-020, SRC-021, SRC-019
APPROVED_SOURCE_LABELS: SRC-020, SRC-021, SRC-019
VISUAL_ROLE: architecture: Product-of-experts memory composition across timescales feeding a diffusion world model, alongside S-Wing's modifiable spatial memory bank | components: S-Wing episodic memory; latent spatial map; modifiable memory bank; immediate image-to-video expert; short-term state-space expert; long-term test-time-training expert; spatial memory expert; diffusion score addition | data: near-perfect planning; one-step unordered memories | edges: sparse episodic memories -> latent spatial map; modifiable bank -> structural adaptation; memory experts -> product-of-experts score sum; composed score -> future prediction + navigation
NARRATION_BEAT: The S-Wing work builds compact spatial world models from unordered, one-step episodic memories, learning latent spatial maps that enable near-perfect planning, and — critically — adapts to structural changes because the memory bank is modifiable rather than baked into weights. This answers the belief-revision failure directly: when the environment changes, you edit memory instead of retraining the model.
FIGURE_NEED: architecture: Product-of-experts memory composition across timescales feeding a diffusion world model, alongside S-Wing's modifiable spatial memory bank | components: S-Wing episodic memory; latent spatial map; modifiable memory bank; immediate image-to-video expert; short-term state-space expert; long-term test-time-training expert; spatial memory expert; diffusion score addition | data: near-perfect planning; one-step unordered memories | edges: sparse episodic memories -> latent spatial map; modifiable bank -> structural adaptation; memory experts -> product-of-experts score sum; composed score -> future prediction + navigation
SPEAKER_NOTES: The S-Wing work builds compact spatial world models from unordered, one-step episodic memories, learning latent spatial maps that enable near-perfect planning, and — critically — adapts to structural changes because the memory bank is modifiable rather than baked into weights. This answers the belief-revision failure directly: when the environment changes, you edit memory instead of retraining the model.
-->

---

## Slide 18: Offline RL is mechanism engineering against OOD action error

- Present the practical RL core and qualify diffusion/flow wins with mechanistic and latency caveats.
- Evidence: SRC-022, SRC-023
- Visual: mechanism_pipeline: Offline dataset feeding a support-aware critic and structured actor, with each module annotated by the failure mode it suppresses. | components: Fixed offline dataset; Support constraint; Conservative critic; Structured policy init; Preference loss; Bellman-loss matching; Full-horizon rollout; OOD action error | edges: OOD action error -> support constraint; Conservative critic -> value estimation; Preference loss -> sparse reward signal; Structured policy init -> large action space

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_offline-rl-is-mechanism-engineering-agains
BLUEPRINT_CLUSTER_ID: offline-rl-flow-practicality
SOURCE_REFS: SRC-022, SRC-023
APPROVED_SOURCE_LABELS: SRC-022, SRC-023
VISUAL_ROLE: mechanism_pipeline: Offline dataset feeding a support-aware critic and structured actor, with each module annotated by the failure mode it suppresses. | components: Fixed offline dataset; Support constraint; Conservative critic; Structured policy init; Preference loss; Bellman-loss matching; Full-horizon rollout; OOD action error | edges: OOD action error -> support constraint; Conservative critic -> value estimation; Preference loss -> sparse reward signal; Structured policy init -> large action space
NARRATION_BEAT: The offline-RL cluster represented by ADM-v2, with Haoxin Lin, Siyuan Xiao, Yi-Chen Li and colleagues, attacks the classic offline failure mode directly: support constraints, OOD detection, conservative value estimation, action chunks, full-horizon model rollouts, and preference data all target the overestimation of unseen actions that drags a policy off the data support. The point is that no single trick suffices; each addresses a different slice of distribution shift.
FIGURE_NEED: mechanism_pipeline: Offline dataset feeding a support-aware critic and structured actor, with each module annotated by the failure mode it suppresses. | components: Fixed offline dataset; Support constraint; Conservative critic; Structured policy init; Preference loss; Bellman-loss matching; Full-horizon rollout; OOD action error | edges: OOD action error -> support constraint; Conservative critic -> value estimation; Preference loss -> sparse reward signal; Structured policy init -> large action space
SPEAKER_NOTES: The offline-RL cluster represented by ADM-v2, with Haoxin Lin, Siyuan Xiao, Yi-Chen Li and colleagues, attacks the classic offline failure mode directly: support constraints, OOD detection, conservative value estimation, action chunks, full-horizon model rollouts, and preference data all target the overestimation of unseen actions that drags a policy off the data support. The point is that no single trick suffices; each addresses a different slice of distribution shift.
-->

---

## Slide 19: Flow and diffusion policies are dominant — and contested

- Present the practical RL core and qualify diffusion/flow wins with mechanistic and latency caveats.
- Evidence: SRC-024, SRC-022
- Visual: tradeoff_map: Two-axis map of generative policies plotting expressiveness against inference latency, with caching shifting a method toward deployable. | components: Flow-matching policy; Diffusion policy; Block-wise Adaptive Caching; Denoising steps; Control-loop budget; Multimodal action distribution; Stability; Composability | edges: Block-wise Adaptive Caching -> reduced inference latency; Denoising steps -> control-loop budget pressure; Caching -> deployable generative policy

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_flow-and-diffusion-policies-are-dominant-a
BLUEPRINT_CLUSTER_ID: offline-rl-flow-practicality
SOURCE_REFS: SRC-024, SRC-022
APPROVED_SOURCE_LABELS: SRC-024, SRC-022
VISUAL_ROLE: tradeoff_map: Two-axis map of generative policies plotting expressiveness against inference latency, with caching shifting a method toward deployable. | components: Flow-matching policy; Diffusion policy; Block-wise Adaptive Caching; Denoising steps; Control-loop budget; Multimodal action distribution; Stability; Composability | edges: Block-wise Adaptive Caching -> reduced inference latency; Denoising steps -> control-loop budget pressure; Caching -> deployable generative policy
NARRATION_BEAT: Diffusion and flow-matching policies have become a dominant robotics and control paradigm, prized for representing complex multimodal action distributions and for compatibility with behavior cloning and offline RL. But the corpus is telling: most papers are not introducing the paradigm, they are repairing it — making it faster, more stable, more composable, and less data-hungry.
FIGURE_NEED: tradeoff_map: Two-axis map of generative policies plotting expressiveness against inference latency, with caching shifting a method toward deployable. | components: Flow-matching policy; Diffusion policy; Block-wise Adaptive Caching; Denoising steps; Control-loop budget; Multimodal action distribution; Stability; Composability | edges: Block-wise Adaptive Caching -> reduced inference latency; Denoising steps -> control-loop budget pressure; Caching -> deployable generative policy
SPEAKER_NOTES: Diffusion and flow-matching policies have become a dominant robotics and control paradigm, prized for representing complex multimodal action distributions and for compatibility with behavior cloning and offline RL. But the corpus is telling: most papers are not introducing the paradigm, they are repairing it — making it faster, more stable, more composable, and less data-hungry.
-->

---

## Slide 20: Where do generative-policy wins actually come from?

- Present the practical RL core and qualify diffusion/flow wins with mechanistic and latency caveats.
- Evidence: SRC-025, SRC-024
- Visual: comparison_matrix: Matrix attributing candidate mechanisms behind diffusion-policy gains and whether each is necessary for the observed performance. | components: Multimodal distribution modeling; Iterative computation; Stochasticity; Action memorization; Simpler baseline; Closed-loop robustness; Ablation protocol | edges: Iterative computation -> reported gains; Action memorization -> reported gains; Ablation protocol -> isolates true mechanism; Simpler baseline -> may match in constrained settings

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_where-do-generative-policy-wins-actually-c
BLUEPRINT_CLUSTER_ID: offline-rl-flow-practicality
SOURCE_REFS: SRC-025, SRC-024
APPROVED_SOURCE_LABELS: SRC-025, SRC-024
VISUAL_ROLE: comparison_matrix: Matrix attributing candidate mechanisms behind diffusion-policy gains and whether each is necessary for the observed performance. | components: Multimodal distribution modeling; Iterative computation; Stochasticity; Action memorization; Simpler baseline; Closed-loop robustness; Ablation protocol | edges: Iterative computation -> reported gains; Action memorization -> reported gains; Ablation protocol -> isolates true mechanism; Simpler baseline -> may match in constrained settings
NARRATION_BEAT: Demystifying Robot Diffusion Policies, by Chaoyi Pan, Giri Anantharaman, Nai-Chieh Huang, Claire Jin, Daniel Pfrommer and colleagues, sharpens the critique: performance often credited to full multimodal distribution modeling may instead come from iterative computation, stochasticity, or even action memorization. This reframes the right question from whether generative policies are expressive to which specific property is responsible for closed-loop robustness.
FIGURE_NEED: comparison_matrix: Matrix attributing candidate mechanisms behind diffusion-policy gains and whether each is necessary for the observed performance. | components: Multimodal distribution modeling; Iterative computation; Stochasticity; Action memorization; Simpler baseline; Closed-loop robustness; Ablation protocol | edges: Iterative computation -> reported gains; Action memorization -> reported gains; Ablation protocol -> isolates true mechanism; Simpler baseline -> may match in constrained settings
SPEAKER_NOTES: Demystifying Robot Diffusion Policies, by Chaoyi Pan, Giri Anantharaman, Nai-Chieh Huang, Claire Jin, Daniel Pfrommer and colleagues, sharpens the critique: performance often credited to full multimodal distribution modeling may instead come from iterative computation, stochasticity, or even action memorization. This reframes the right question from whether generative policies are expressive to which specific property is responsible for closed-loop robustness.
-->

---

## Slide 21: Constraints and discrete tokens close the deployment gap

- Present the practical RL core and qualify diffusion/flow wins with mechanistic and latency caveats.
- Evidence: SRC-026, SRC-027, SRC-025
- Visual: architecture: Two parallel deployment paths — constrained trajectory optimization and discrete-token masked refinement — converging on feasible, real-time control. | components: Hard Flow trajectory optimizer; Terminal hard constraint; Soft cost; Masked Generative Policy; Discrete action tokens; Masked transformer refinement; Short-horizon inference; Non-Markovian long-horizon control | edges: Terminal hard constraint -> collision-free trajectory; Hard Flow -> beats soft guidance baseline; Discrete action tokens -> fast inference; Masked refinement -> non-Markovian long-horizon control

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_constraints-and-discrete-tokens-close-the
BLUEPRINT_CLUSTER_ID: offline-rl-flow-practicality
SOURCE_REFS: SRC-026, SRC-027, SRC-025
APPROVED_SOURCE_LABELS: SRC-026, SRC-027, SRC-025
VISUAL_ROLE: architecture: Two parallel deployment paths — constrained trajectory optimization and discrete-token masked refinement — converging on feasible, real-time control. | components: Hard Flow trajectory optimizer; Terminal hard constraint; Soft cost; Masked Generative Policy; Discrete action tokens; Masked transformer refinement; Short-horizon inference; Non-Markovian long-horizon control | edges: Terminal hard constraint -> collision-free trajectory; Hard Flow -> beats soft guidance baseline; Discrete action tokens -> fast inference; Masked refinement -> non-Markovian long-horizon control
NARRATION_BEAT: Hard Flow reframes constrained diffusion and flow sampling as trajectory optimization with terminal hard constraints and soft costs, and it outperforms soft-guidance and projection baselines precisely in robotics tasks where obstacle collisions make naive samples infeasible. This is the safety-and-feasibility complement to the latency story: expressiveness is only useful if generated trajectories respect the geometry of the scene.
FIGURE_NEED: architecture: Two parallel deployment paths — constrained trajectory optimization and discrete-token masked refinement — converging on feasible, real-time control. | components: Hard Flow trajectory optimizer; Terminal hard constraint; Soft cost; Masked Generative Policy; Discrete action tokens; Masked transformer refinement; Short-horizon inference; Non-Markovian long-horizon control | edges: Terminal hard constraint -> collision-free trajectory; Hard Flow -> beats soft guidance baseline; Discrete action tokens -> fast inference; Masked refinement -> non-Markovian long-horizon control
SPEAKER_NOTES: Hard Flow reframes constrained diffusion and flow sampling as trajectory optimization with terminal hard constraints and soft costs, and it outperforms soft-guidance and projection baselines precisely in robotics tasks where obstacle collisions make naive samples infeasible. This is the safety-and-feasibility complement to the latency story: expressiveness is only useful if generated trajectories respect the geometry of the scene.
-->

---

## Slide 22: Formal structure re-enters learned planning as scaffold,

- Close with formal structure, safety, and simulator trust as mainline axes, anchored in driving.
- Evidence: SRC-028, SRC-029, SRC-030
- Visual: mechanism_pipeline: Pipeline showing formal/symbolic modules feeding learned policy training: LTL specs and PDDL domains converting to differentiable rewards and executable models. | components: LTL specification; Differentiable simulator; Differentiable LTL reward; Generated PDDL domain; Code world model; Single-demo induction (Astra); Continuous-control RL policy | edges: LTL specification -> Differentiable LTL reward; Differentiable simulator -> Continuous-control RL policy; Generated PDDL domain -> Code world model; Single-demo induction (Astra) -> Code world model

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_formal-structure-re-enters-learned-plannin
BLUEPRINT_CLUSTER_ID: planning-safety-formal-structure
SOURCE_REFS: SRC-028, SRC-029, SRC-030
APPROVED_SOURCE_LABELS: SRC-028, SRC-029, SRC-030
VISUAL_ROLE: mechanism_pipeline: Pipeline showing formal/symbolic modules feeding learned policy training: LTL specs and PDDL domains converting to differentiable rewards and executable models. | components: LTL specification; Differentiable simulator; Differentiable LTL reward; Generated PDDL domain; Code world model; Single-demo induction (Astra); Continuous-control RL policy | edges: LTL specification -> Differentiable LTL reward; Differentiable simulator -> Continuous-control RL policy; Generated PDDL domain -> Code world model; Single-demo induction (Astra) -> Code world model
NARRATION_BEAT: Huang, Coates, Hao and colleagues' Code World Models, alongside Lehrach, Lazaro-Gredilla and Astra, show formal and symbolic planning reconnecting with foundation-model agents through generated PDDL, executable code world models, symbolic world models, and single-demonstration domain induction. The point is not a nostalgic return to classical AI: these scaffolds constrain learned systems precisely where neural policies fail — compositional planning, verifiable transitions, and long-horizon decomposition.
FIGURE_NEED: mechanism_pipeline: Pipeline showing formal/symbolic modules feeding learned policy training: LTL specs and PDDL domains converting to differentiable rewards and executable models. | components: LTL specification; Differentiable simulator; Differentiable LTL reward; Generated PDDL domain; Code world model; Single-demo induction (Astra); Continuous-control RL policy | edges: LTL specification -> Differentiable LTL reward; Differentiable simulator -> Continuous-control RL policy; Generated PDDL domain -> Code world model; Single-demo induction (Astra) -> Code world model
SPEAKER_NOTES: Huang, Coates, Hao and colleagues' Code World Models, alongside Lehrach, Lazaro-Gredilla and Astra, show formal and symbolic planning reconnecting with foundation-model agents through generated PDDL, executable code world models, symbolic world models, and single-demonstration domain induction. The point is not a nostalgic return to classical AI: these scaffolds constrain learned systems precisely where neural policies fail — compositional planning, verifiable transitions, and long-horizon decomposition.
-->

---

## Slide 23: Safety spans constraints, shielding, and simulator backdoors

- Close with formal structure, safety, and simulator trust as mainline axes, anchored in driving.
- Evidence: SRC-031, SRC-028
- Visual: tradeoff_map: Map of the safety-RL threat surface, with axes for constraint enforcement vs adversarial robustness, plotting shielding, safe exploration, reward hacking, and simulator backdoors. | components: Hard constraints; Shielding; Safe exploration; Robust policy improvement; Adversarial attacks; Reward hacking; Simulator backdoors; Benign-success masking | edges: Simulator backdoors -> Benign-success masking; Reward hacking -> Robust policy improvement; Hard constraints -> Safe exploration; Adversarial attacks -> Shielding

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_safety-spans-constraints-shielding-and-sim
BLUEPRINT_CLUSTER_ID: planning-safety-formal-structure
SOURCE_REFS: SRC-031, SRC-028
APPROVED_SOURCE_LABELS: SRC-031, SRC-028
VISUAL_ROLE: tradeoff_map: Map of the safety-RL threat surface, with axes for constraint enforcement vs adversarial robustness, plotting shielding, safe exploration, reward hacking, and simulator backdoors. | components: Hard constraints; Shielding; Safe exploration; Robust policy improvement; Adversarial attacks; Reward hacking; Simulator backdoors; Benign-success masking | edges: Simulator backdoors -> Benign-success masking; Reward hacking -> Robust policy improvement; Hard constraints -> Safe exploration; Adversarial attacks -> Shielding
NARRATION_BEAT: Yang, Yu, Li and colleagues' BEAT frames safety-focused RL across a single threat surface: hard constraints, shielding, safe exploration, robust policy improvement, adversarial attacks, reward hacking, and — most alarmingly — simulator backdoors. The darker lesson is that a poisoned learning substrate can produce policies that pass every benign benchmark while hiding trigger-conditioned failures.
FIGURE_NEED: tradeoff_map: Map of the safety-RL threat surface, with axes for constraint enforcement vs adversarial robustness, plotting shielding, safe exploration, reward hacking, and simulator backdoors. | components: Hard constraints; Shielding; Safe exploration; Robust policy improvement; Adversarial attacks; Reward hacking; Simulator backdoors; Benign-success masking | edges: Simulator backdoors -> Benign-success masking; Reward hacking -> Robust policy improvement; Hard constraints -> Safe exploration; Adversarial attacks -> Shielding
SPEAKER_NOTES: Yang, Yu, Li and colleagues' BEAT frames safety-focused RL across a single threat surface: hard constraints, shielding, safe exploration, robust policy improvement, adversarial attacks, reward hacking, and — most alarmingly — simulator backdoors. The darker lesson is that a poisoned learning substrate can produce policies that pass every benign benchmark while hiding trigger-conditioned failures.
-->

---

## Slide 24: Autonomous driving concentrates the planning-safety-world-model

- Close with formal structure, safety, and simulator trust as mainline axes, anchored in driving.
- Evidence: SRC-032, SRC-031
- Visual: architecture: Layered driving stack from perception through VLM/VLA reasoning to diffusion planning and world-model rollouts, terminating in closed-loop safety evaluation. | components: Perception; VLM/VLA reasoning; Probabilistic planner; Diffusion planner; Driving world model; Closed-loop evaluation; Long-tail safety scenarios | edges: VLM/VLA reasoning -> Probabilistic planner; Diffusion planner -> Driving world model; Driving world model -> Closed-loop evaluation; Closed-loop evaluation -> Long-tail safety scenarios

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_autonomous-driving-concentrates-the-planni
BLUEPRINT_CLUSTER_ID: planning-safety-formal-structure
SOURCE_REFS: SRC-032, SRC-031
APPROVED_SOURCE_LABELS: SRC-032, SRC-031
VISUAL_ROLE: architecture: Layered driving stack from perception through VLM/VLA reasoning to diffusion planning and world-model rollouts, terminating in closed-loop safety evaluation. | components: Perception; VLM/VLA reasoning; Probabilistic planner; Diffusion planner; Driving world model; Closed-loop evaluation; Long-tail safety scenarios | edges: VLM/VLA reasoning -> Probabilistic planner; Diffusion planner -> Driving world model; Driving world model -> Closed-loop evaluation; Closed-loop evaluation -> Long-tail safety scenarios
NARRATION_BEAT: Jiang, Chen, Liao and colleagues' AutoDrive-P3 shows the driving cluster combining probabilistic planning, VLM/VLA reasoning, diffusion planners, world models, and closed-loop evaluation explicitly to address long-tail safety and reactive planning. This is the same compound decision-system pattern as robotics — foundation priors, generative planners, and world models layered together — but here the consequence of a wrong action is physical and irreversible.
FIGURE_NEED: architecture: Layered driving stack from perception through VLM/VLA reasoning to diffusion planning and world-model rollouts, terminating in closed-loop safety evaluation. | components: Perception; VLM/VLA reasoning; Probabilistic planner; Diffusion planner; Driving world model; Closed-loop evaluation; Long-tail safety scenarios | edges: VLM/VLA reasoning -> Probabilistic planner; Diffusion planner -> Driving world model; Driving world model -> Closed-loop evaluation; Closed-loop evaluation -> Long-tail safety scenarios
SPEAKER_NOTES: Jiang, Chen, Liao and colleagues' AutoDrive-P3 shows the driving cluster combining probabilistic planning, VLM/VLA reasoning, diffusion planners, world models, and closed-loop evaluation explicitly to address long-tail safety and reactive planning. This is the same compound decision-system pattern as robotics — foundation priors, generative planners, and world models layered together — but here the consequence of a wrong action is physical and irreversible.
-->

---

## Slide 25: Bridge-Drive: theoretically consistent diffusion planning, still

- Close with formal structure, safety, and simulator trust as mainline axes, anchored in driving.
- Evidence: SRC-033, SRC-032
- Visual: evidence_chart: Bar/flow comparison of standard diffusion planning vs Bridge-Drive's anchor-to-trajectory bridge, with Bench2Drive success and OOD/data-cost caveats annotated. | components: Standard diffusion planner; Anchor trajectories; Denoising diffusion bridge; Trajectory output; Bench2Drive benchmark; OOD failure region; Data cost | data: Bench2Drive success 75% | edges: Anchor trajectories -> Denoising diffusion bridge; Denoising diffusion bridge -> Trajectory output; Trajectory output -> Bench2Drive benchmark; Trajectory output -> OOD failure region

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 11_rl_robotics_world_models-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_bridge-drive-theoretically-consistent-diff
BLUEPRINT_CLUSTER_ID: planning-safety-formal-structure
SOURCE_REFS: SRC-033, SRC-032
APPROVED_SOURCE_LABELS: SRC-033, SRC-032
VISUAL_ROLE: evidence_chart: Bar/flow comparison of standard diffusion planning vs Bridge-Drive's anchor-to-trajectory bridge, with Bench2Drive success and OOD/data-cost caveats annotated. | components: Standard diffusion planner; Anchor trajectories; Denoising diffusion bridge; Trajectory output; Bench2Drive benchmark; OOD failure region; Data cost | data: Bench2Drive success 75% | edges: Anchor trajectories -> Denoising diffusion bridge; Denoising diffusion bridge -> Trajectory output; Trajectory output -> Bench2Drive benchmark; Trajectory output -> OOD failure region
NARRATION_BEAT: Bridge-Drive replaces the theoretically inconsistent prior-to-trajectory diffusion formulation with a denoising diffusion bridge that maps from trajectory anchors to full trajectories, and reports 75% success on Bench2Drive. This is the mature framing the diffusion-policy debate has been demanding: not 'diffusion wins,' but identifying and fixing the specific inconsistency in how diffusion planners are constructed.
FIGURE_NEED: evidence_chart: Bar/flow comparison of standard diffusion planning vs Bridge-Drive's anchor-to-trajectory bridge, with Bench2Drive success and OOD/data-cost caveats annotated. | components: Standard diffusion planner; Anchor trajectories; Denoising diffusion bridge; Trajectory output; Bench2Drive benchmark; OOD failure region; Data cost | data: Bench2Drive success 75% | edges: Anchor trajectories -> Denoising diffusion bridge; Denoising diffusion bridge -> Trajectory output; Trajectory output -> Bench2Drive benchmark; Trajectory output -> OOD failure region
SPEAKER_NOTES: Bridge-Drive replaces the theoretically inconsistent prior-to-trajectory diffusion formulation with a denoising diffusion bridge that maps from trajectory anchors to full trajectories, and reports 75% success on Bench2Drive. This is the mature framing the diffusion-policy debate has been demanding: not 'diffusion wins,' but identifying and fixing the specific inconsistency in how diffusion planners are constructed.
-->

---
