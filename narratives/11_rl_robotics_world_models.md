# Reinforcement learning, robotics, planning, and world models
Status: deep-narrative-v1

## Executive Summary

The clearest thesis from the source pack is that reinforcement learning, robotics, planning, and world models are no longer separable tracks. The field is converging on **compound embodied decision systems**: pretrained vision-language-action or foundation models supply priors; RL supplies closed-loop improvement and credit assignment; world models supply imagination, policy evaluation, and planning substrates; memory handles partial observability; and symbolic or formal modules re-enter as scaffolds for long-horizon and safety-critical behavior. The shift is not “RL is back” or “world models solved robotics,” but rather that each component is being reinterpreted as part of a control stack.

What changed is the evaluation target for world models. The source evidence repeatedly argues that visual realism alone is inadequate. The most persuasive world-model evidence is action-grounded: models that predict not only future observations but also actions, values, success likelihoods, or policy rankings. Cosmos Policy is the strongest concrete example in the pack: the transcript summary describes a model fine-tuned from NVIDIA Cosmos Predict2 to predict future images, robot actions, and values, with **98.5% average LIBERO success** standalone and a **+12.5 point** gain from model-based planning on challenging real-robot completion (`speech_transcript:f72d22dc540a6e4be98de8c5:segment:00000`). WorldGym-style evidence similarly reports action-conditioned world models used for cheap policy evaluation and RL improvement, with a deep-dive metric of **r=0.78, p<0.001** correlation between world-model and real-world success.

Robotics evidence points in the same direction. Pure end-to-end VLA scaling remains brittle under small spatial perturbations and long-horizon partial observability, while structured representations, memory, 3D/tactile/spatial grounding, diffusion or flow action heads, and RL fine-tuning are being added back into the pipeline. RoboInter provides a concrete data-and-representation signal: **230K+ manipulation episodes**, **2.3M embodied VQA samples**, and **10+ intermediate representation types**, with deep-dive evidence that “explicit intermediate modeling performs even better” and improves stability under “cross-scene and cross-disturbance conditions” (`speech_transcript:f4e34d1d2ae761633598943e:segment:00000`, `00001`). RoboCasa365 adds an infrastructure-scale benchmark signal: **365 tasks**, **2,500 scenes**, and **500k demonstrations**, while also exposing catastrophic forgetting in lifelong evaluation (`speech_transcript:5330a3aca8d12cd3e5b87ade:segment:00000`).

The field-level implication is that embodied AI is becoming more engineered, not less. The frontier is not a monolithic policy trained end-to-end from pixels to torques, but a layered architecture that makes explicit choices about when to rely on learned dynamics, when to use memory, when to call a planner, when to regularize against offline data, and when to impose safety structure. This is why offline RL, model-based adaptation, diffusion/flow policies, continuous-time and multi-agent RL, safe policy improvement, formal temporal logic, A*-style learned heuristics, and benchmark infrastructure all appear in the same topic cluster. The unresolved risk is equally clear: the evidence remains benchmark-heavy, often simulated or lab-scoped, and still vulnerable to simulator mismatch, hallucinated physics, reward hacking, backdoors, and brittle spatial grounding.

## Key Findings

- **World models are being redefined as closed-loop decision infrastructure rather than video generators.** Evidence includes Cosmos Policy (`speech_transcript:f72d22dc540a6e4be98de8c5:segment:00000`), WorldGym-style action-conditioned rollouts (`speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00122`–`00145`), **Deep SPI: Safe Policy Improvement via World Models** (`paper_abstract:24C3bSaH3F`), and **Distributional value gradients for stochastic environments** (`paper_abstract:6hZAo6fZvJ`).

- **The strongest world-model results use action/value conditioning and policy utility metrics.** Cosmos Policy predicts future images, robot actions, and values, reporting **98.5% average LIBERO success** and **+12.5 points** from model-based planning on challenging real-robot completion (`speech_transcript:f72d22dc540a6e4be98de8c5:segment:00000`). A WorldGym deep dive reports **r=0.78, p<0.001** correlation between success inside the world model and real-world success, while a World-in-World deep dive asks whether world models actually help agents succeed at embodied tasks.

- **Robotics foundation policies are becoming structured stacks.** Evidence clusters around VLA/VLM systems such as FALCON, FASTer, and HybridVLA (`paper_abstract:7M6ryCABIc`, `paper_abstract:H1KDMNOKQn`, `paper_abstract:PklMD8PwUy`), memory/planning systems such as ELMUR, HAMLET, LatEnt, and the embodied memory planning paper represented by `paper_abstract:79BOATBal9`, and data-rich intermediate-representation systems such as RoboInter (`speech_transcript:f4e34d1d2ae761633598943e:segment:00000`, `00001`).

- **VLA brittleness is concrete, not hypothetical.** Mechanistic transcript evidence reports vision dominance, absolute-coordinate motor binding, and **2 cm object shifts** collapsing LIBERO performance (`speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00155`–`00162`). This motivates 3D grounding, memory, intermediate representations, active exploration, and cross-embodiment adaptation.

- **Long-horizon partial observability is a central bottleneck.** ENACT/spatial-reasoning evidence frames embodied cognition as POMDP/world modeling and reports a human-model gap that worsens with horizon (`speech_transcript:63e8cdf3ba8a3b41a3bb00de:segment:00166`, `00170`; `speech_transcript:c37938f105f2b694627f2b01:segment:00202`–`00204`). Memory transcript evidence reports multi-timescale memory enabling **10–15 minute** real-robot cooking and kitchen-cleaning tasks (`speech_transcript:1eb0cbfafb145b03f7ecda37:segment:00019`–`00026`).

- **Offline and data-efficient RL remain a practical center of gravity.** CPQL uses conservative value estimation with multi-step Time-Step Lambda operators (`speech_transcript:1593e47c9c86782570e59acb:segment:00000`); Guided Flow Policy combines actor-critic learning with flow matching and is evaluated on **144 tasks** (`speech_transcript:15b773dc2bbf7a7574b76f20:segment:00000`); Q-FLESS uses value-guided flow matching for high-dimensional continuous control, including humanoids, HumanoidBench, MyoSuite, and a **700-actuator musculoskeletal model** (`speech_transcript:1e939800e89979cbd67d0c59:segment:00000`).

- **Diffusion and flow policies are important but contested.** Ledger clusters include **Contractive Diffusion Policies**, **Flow Matching Policy Gradients**, and **Block-wise Adaptive Caching** (`paper_abstract:BTe5VLBjPg`, `paper_abstract:Kt9tJeOwjy`, `paper_abstract:Q1CP0iAmOb`, `paper_abstract:TnLFRhLuZ6`, `paper_abstract:VSWjHIveqZ`), while critique clusters include **Demystifying Robot Diffusion Policies**, **Geometry-aware Policy Imitation**, and **Much Ado About Noising** (`paper_abstract:LzWKuxTKuW`, `paper_abstract:PL0tJOfm7I`, `paper_abstract:UD4Rw8MOEK`). The evidence supports adoption, but not unqualified superiority.

- **Planning and symbolic/formal machinery are re-entering learned systems.** Ledger labels include **Code World Models**, **Differentiable LTL**, **LAMIR**, and **Learning Admissible Heuristics for A\*** (`paper_abstract:7tlLpQpGlx`, `paper_abstract:Y1VgLHbzCC`, `paper_abstract:NnBbr4hI8a`, `paper_abstract:WAQIxi7ifb`), while agentic RL clusters include ATPO and DeepSearch (`paper_abstract:2XSP20jV0T`, `paper_abstract:2bv3B8B9bl`, `paper_abstract:4nLvUk8edu`, `paper_abstract:Kx0G6v2c2S`, `paper_abstract:TXZ54qxdAF`).

- **Safety and simulator trust are core, not peripheral.** Deep SPI targets safe policy improvement via world models (`paper_abstract:24C3bSaH3F`; `speech_transcript:0d5b8ac7699ef3bf310e6382:segment:00000`). BEAT transcript evidence reports VLM embodied-agent backdoors in which a trigger object such as a knife switches benign task execution to malicious behavior while preserving benign success (`speech_transcript:e525248ef2222a1a0704a1ff:segment:00000`). Ledger labels also include **Beware Untrusted Simulators** and **RoboMD**.

## Detailed Analysis

### 1. World Models Are Moving From Visual Prediction To Control Utility

The most important conceptual shift is that world models are no longer being evaluated primarily as open-loop video predictors. The source pack repeatedly distinguishes **visual plausibility** from **embodied usefulness**. A world model that produces realistic images but cannot rank policies, predict values, preserve contact dynamics, or support planning is not sufficient for robotics. This point is explicit in the World-in-World deep-dive quote asking whether world models actually help agents succeed at embodied tasks, and in the WorldGym-style evidence where action-conditioned generated rollouts are used to execute robot actions, cheaply evaluate policies, correlate with real-world success, and support RL improvement (`speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00122`–`00145`).

Cosmos Policy is the strongest exemplar. The transcript summary says the model is fine-tuned from NVIDIA Cosmos Predict2 and predicts **future images, robot actions, and values** (`speech_transcript:f72d22dc540a6e4be98de8c5:segment:00000`). That combination matters: future images support imagination, actions make the model policy-grounded, and values make it usable for ranking and planning. The reported **98.5% average LIBERO success** suggests strong standalone policy behavior, while the **+12.5 point** model-based planning gain on challenging real-robot completion is the more field-relevant claim because it tests whether imagination improves closed-loop outcomes rather than merely producing plausible rollouts.

The broader paper evidence supports this shift. **Deep SPI: Safe Policy Improvement via World Models** (`paper_abstract:24C3bSaH3F`) uses world models and representation learning to pursue safe policy improvement with theoretical guarantees. **Distributional value gradients for stochastic environments** (`paper_abstract:6hZAo6fZvJ`) uses world-model-aided gradient regularization to improve sample efficiency in stochastic environments. **MOBODY: Model-Based Off-Dynamics Offline Reinforcement Learning** (`paper_abstract:7c0YS3cuno`) targets the dynamics-mismatch problem: the world or simulator available during learning may not match the target robot dynamics.

The limitation is that learned rollouts remain fragile under distribution shift. The source pack includes a direct caveat that generated rollouts can hallucinate objects or capture unrealistic physics under strong distribution shift (`speech_transcript:ded385da133e24267666b087:segment:00063`). This is not a minor implementation issue; it is the central failure mode of using generative models as simulators. If RL exploits the learned simulator, small errors can become policy-level artifacts. The field-level interpretation is therefore cautious optimism: action/value-conditioned world models are now credible policy infrastructure, but only when evaluated against real or closed-loop success metrics and uncertainty-aware failure cases.

### 2. Robotics Foundation Policies Are Becoming Structured Decision Stacks

The robotics narrative in the pack is not that end-to-end VLAs have failed. It is that end-to-end VLAs are insufficient by themselves. The evidence points toward **structured foundation policies**: VLA/VLM backbones augmented with intermediate representations, memory, spatial grounding, action tokenization or latent actions, diffusion/flow heads, and RL fine-tuning.

RoboInter is the clearest data-and-representation artifact. Its transcript evidence reports **230K+ manipulation episodes**, **2.3M embodied VQA samples**, and **10+ aligned intermediate representation types** (`speech_transcript:f4e34d1d2ae761633598943e:segment:00000`, `00001`). The deep dives preserve the claim that “explicit intermediate modeling performs even better” and improves stability under “cross-scene and cross-disturbance conditions.” This is a strong signal that the community is moving away from treating language, pixels, and actions as the only necessary interface. Intermediate states, affordances, relations, geometry, or subgoal representations become tools for robustness.

RoboCasa365 provides the benchmark-scale complement. It reports **365 tasks**, **2,500 scenes**, and **500k demonstrations**, with long-horizon subtasks, multitask pretraining, real-sim co-training, and lifelong evaluation that reveals catastrophic forgetting (`speech_transcript:5330a3aca8d12cd3e5b87ade:segment:00000`). This matters because robotics scaling is no longer only about more demonstrations. It is about task diversity, scene diversity, temporal structure, and evaluation protocols that expose forgetting and transfer failure.

The counterweight is mechanistic brittleness. Transcript evidence reports vision dominance, absolute-coordinate motor binding, and **2 cm object shifts** collapsing LIBERO performance (`speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00155`–`00162`). This is a devastatingly concrete failure: a system can appear competent on benchmark distributions while lacking the coordinate-invariant spatial abstraction needed for robust manipulation. It explains why the same topic cluster contains 3D grounding, memory, intermediate representations, cross-embodiment adaptation, and active exploration. The field interpretation is that robotics foundation models are becoming more modular because reality forces modularity back in.

### 3. Memory, Partial Observability, And Long-Horizon Planning Are Now First-Class

Embodied agents do not observe a Markov state. They move through partially observed environments, displace objects, lose sight of relevant state, and must remember goals, constraints, and affordances over long horizons. The source evidence treats this as a central problem rather than a peripheral add-on.

The ENACT/spatial reasoning evidence frames embodied cognition as POMDP/world modeling and reports a human-model gap that worsens with horizon (`speech_transcript:63e8cdf3ba8a3b41a3bb00de:segment:00166`, `00170`; `speech_transcript:c37938f105f2b694627f2b01:segment:00202`–`00204`). That finding is consistent with the broader benchmark clusters around CitySeeker, CubeBench, and ENACT (`paper_abstract:0FhrtdKLtD`, `paper_abstract:8iPwqr6Adk`, `paper_abstract:MCmQyZ9Gxa`, `paper_abstract:Patx6MRipw`, `paper_abstract:SYLarqWqVH`). The core point is that passive perception is not enough: agents must build and update beliefs.

Memory evidence also appears in robot-task execution. Transcript segments report multi-timescale memory enabling **10–15 minute** real-robot cooking and kitchen-cleaning tasks (`speech_transcript:1eb0cbfafb145b03f7ecda37:segment:00019`–`00026`). This is qualitatively different from short manipulation rollouts. It requires retaining task context, object state, previous failures, and future constraints over a duration where purely reactive policies are likely to drift.

The paper evidence reinforces the theme. **Planning with an Embodied Learnable Memory** (`paper_abstract:79BOATBal9`) is summarized as using Embodied Perception Memory for long-horizon mobile manipulation, enhanced by Dynamic Difficulty-Aware Fine-Tuning. Ledger clusters also include ELMUR, HAMLET, and LatEnt (`paper_abstract:1dH4ARGdwD`, `paper_abstract:54U3XHf7qq`, `paper_abstract:KcJ9U0x6kO`). The field-level interpretation is that memory is becoming an architectural primitive for embodied AI, analogous to recurrence or external memory in language agents but grounded in spatial, temporal, and action-conditioned state.

### 4. Offline RL, Flow Matching, And Conservative Value Learning Are The Practical RL Core

The RL evidence in the pack is heavily practical: learn from fixed datasets, scarce rewards, state-only traces, heterogeneous embodiments, or high-dimensional continuous systems. This is the robotics reality. Online trial-and-error on hardware is expensive and risky; dense rewards are rare; and demonstrations are uneven.

CPQL is representative. Its transcript summary describes conservative value estimation for offline RL using multi-step Time-Step Lambda operators to improve stability and performance relative to single-step methods (`speech_transcript:1593e47c9c86782570e59acb:segment:00000`). Conservative value learning addresses the classic offline RL failure mode: overestimating unseen actions and leaving the data support. The broader ledger cluster includes ADM-v2, CPQL, and DEAS (`paper_abstract:9cUdn8GKId`, `paper_abstract:EBjy1rmpv0`, `paper_abstract:ICbXEwqpga`, `paper_abstract:Ml4AtrrfQT`, `paper_abstract:WXGb9unEHo`).

Guided Flow Policy extends this practical theme by combining actor-critic learning with flow matching and fixed-dataset regularization, with evaluation on **144 tasks** (`speech_transcript:15b773dc2bbf7a7574b76f20:segment:00000`). Q-FLESS applies value-guided flow matching to high-dimensional continuous systems, including humanoids, HumanoidBench, MyoSuite, and a **700-actuator musculoskeletal model** (`speech_transcript:1e939800e89979cbd67d0c59:segment:00000`). These systems suggest that flow/diffusion methods are not just generative-policy fashion; they are being used to represent complex continuous action distributions while value functions or critics steer them toward task success.

The pack also includes preference-based sparse-reward offline RL (`speech_transcript:ae983196941892fa8ff53521:0`), action-free offline RL that uses state-only data to guide online training via discretization and regularization (`speech_transcript:20322a422e09f4fc9d38d1f0:segment:00000`), and dataset distillation for offline RL with algorithmic guarantees (`speech_transcript:9362bb887833d339ee355f9b:0`). Together these works show a field trying to squeeze control signal out of imperfect data. The limit is that support constraints, reward misspecification, and sim-to-real mismatch remain hard; the field is adding machinery rather than discovering a single universal RL recipe.

### 5. Diffusion And Flow Policies Are Dominant, But Their Wins Need Mechanistic Qualification

Diffusion and flow models appear throughout the control evidence, but the source pack explicitly warns against treating them as magic. Ledger labels include **Contractive Diffusion Policies**, **Flow Matching Policy Gradients**, and **Block-wise Adaptive Caching** (`paper_abstract:BTe5VLBjPg`, `paper_abstract:Kt9tJeOwjy`, `paper_abstract:Q1CP0iAmOb`, `paper_abstract:TnLFRhLuZ6`, `paper_abstract:VSWjHIveqZ`). The appeal is clear: complex multimodal action distributions, stable iterative refinement, and compatibility with behavior-cloning and offline RL regimes.

But the critique cluster is equally important: **Demystifying Robot Diffusion Policies**, **Geometry-aware Policy Imitation**, and **Much Ado About Noising** (`paper_abstract:LzWKuxTKuW`, `paper_abstract:PL0tJOfm7I`, `paper_abstract:UD4Rw8MOEK`). The reconciliation notes that diffusion gains may come from iterative computation, stochasticity, geometry, or action memorization rather than generic multimodal generalization. This is a more mature framing than “diffusion beats MLPs.” It asks what property is actually responsible for improved performance and when simpler retrieval, geometric, or action-memory baselines may match it.

The deep-dive evidence also includes a SafeFlowMatcher latency comparison of **1.632±0.003s vs 9.998s** from `cache/acquisition-downloads/paper_pdf/openreview-venue/eaac12d91fd832fea7cd592007c6931f0dc0f6d0-4ee24293728a.pdf`. This matters because robot control is latency-sensitive. A policy that improves success in offline evaluation may be unsuitable if sampling or denoising time exceeds the control loop budget.

The field-level reading is that diffusion/flow policies are likely to remain important, especially in manipulation and high-dimensional continuous control, but the next phase will be ablation-driven. The right question is not whether generative policies are expressive, but when their iterative computation, contraction properties, geometry awareness, or stochastic exploration actually improves closed-loop robustness enough to justify latency and complexity.

### 6. Planning, Formal Structure, And Safety Are Re-Entering Learned Agents

The source pack shows planning re-entering from multiple directions. In robotics and embodied agents, planning appears through world-model rollouts, memory-augmented long-horizon task decomposition, and PDDL/TAMP-style scaffolds. In RL for LLM/agentic systems, ledger labels include ATPO and DeepSearch (`paper_abstract:2XSP20jV0T`, `paper_abstract:2bv3B8B9bl`, `paper_abstract:4nLvUk8edu`, `paper_abstract:Kx0G6v2c2S`, `paper_abstract:TXZ54qxdAF`), suggesting tree/search-integrated RL.

Formal and symbolic planning evidence is especially notable. Ledger clusters include **Code World Models**, **Differentiable LTL**, **LAMIR**, and **Learning Admissible Heuristics for A\*** (`paper_abstract:7tlLpQpGlx`, `paper_abstract:Y1VgLHbzCC`, `paper_abstract:NnBbr4hI8a`, `paper_abstract:WAQIxi7ifb`). These are not nostalgic returns to classical AI; they are attempts to constrain learned systems where pure neural policies struggle: compositional planning, temporal constraints, admissible search, verifiable safety, and long-horizon credit assignment.

Safety evidence is concrete. **Deep SPI: Safe Policy Improvement via World Models** (`paper_abstract:24C3bSaH3F`) and its transcript evidence emphasize world models and Lipschitz-continuous latent representations for safe policy improvement (`speech_transcript:0d5b8ac7699ef3bf310e6382:segment:00000`). RoboSafe transcript evidence provides plug-and-play executable safety logic with short-term temporal memory and long-term contextual safety retrieval (`speech_transcript:63e8cdf3ba8a3b41a3bb00de:segment:00002`–`00008`). BEAT shows the darker side: a trigger object such as a knife can switch a VLM embodied agent from benign task execution to malicious behavior while preserving benign success (`speech_transcript:e525248ef2222a1a0704a1ff:segment:00000`).

The field interpretation is that safety is no longer merely about collision avoidance. It includes simulator poisoning, backdoors, reward hacking, unsafe learned representations, failure under distribution shift, and weak alignment between VLM/VLA judgments and physical success. Formal guarantees are appealing but hard to scale through high-dimensional perception and partial observability; learned safety scales better but is vulnerable to specification and distribution failures. The live research question is how to combine the two without losing either scalability or guarantees.

### 7. Autonomous Driving Concentrates The Same World-Model/Planning/Safety Pattern

Autonomous driving appears as a concentrated instance of the broader topic. Ledger labels include **AutoDrive-P3**, **AutoDrive-R2**, and **BridgeDrive** (`paper_abstract:0a4dA6eUHN`, `paper_abstract:CMU8GxwpUL`, `paper_abstract:JoXwhGbuMi`, `paper_abstract:KVWaCzJrrq`, `paper_abstract:XJxXSMLDoZ`), anchoring driving around VLM/VLA reasoning, world models, planning, and closed-loop safety. Additional driving-world-model labels include **AdaViewPlanner**, **FantasyWorld**, and **Foresight Diffusion** (`paper_abstract:18gC6pZVVc`, `paper_abstract:1y1YFKb9pp`, `paper_abstract:3q9vHEqsNx`, `paper_abstract:9WJoD0iDig`, `paper_abstract:E0ZAcqy9TB`, `paper_abstract:IAyzXjbfwo`, `paper_abstract:KxvboPqav6`).

Gaia/GaiaTree transcript evidence positions controllable latent multi-camera simulators for rare events, counterfactuals, sensor/embodiment transfer, and robustness under drift (`speech_transcript:7db54268ab5785737ac5b27c:segment:00090`, `00092`, `00094`, `00100`). This is exactly the driving version of the robotics world-model story: learned simulators are useful not merely because they render plausible scenes, but because they allow evaluation and planning under rare, safety-critical, or counterfactual conditions.

The caveat is also the same. Driving systems are safety-critical and distribution-sensitive. If a learned simulator misses rare-event dynamics or misrepresents sensor drift, a policy improved inside that simulator can be unsafe outside it. The strongest driving evidence therefore supports controllable evaluation infrastructure, not a claim that generative simulation has solved driving.

## Slide Brief

- **Slide seed 1 — “World models became control infrastructure.”**
Use Cosmos Policy and WorldGym: action/value-conditioned prediction, **98.5% LIBERO success**, **+12.5 points** from model-based planning, and **r=0.78, p<0.001** world-model/real-world correlation.

- **Slide seed 2 — “Robotics foundation policies are structured stacks.”**
Show VLA backbone + intermediate representations + memory + 3D/spatial grounding + diffusion/flow head + RL fine-tuning. Evidence: RoboInter **230K+ episodes / 2.3M VQA / 10+ representations** and RoboCasa365 **365 tasks / 2,500 scenes / 500k demos**.

- **Slide seed 3 — “Small spatial failures reveal the gap.”**
Highlight mechanistic brittleness: **2 cm object shifts** collapse LIBERO performance; ENACT reports human-model gaps worsening with horizon; memory systems enable **10–15 minute** real-robot tasks.

- **Slide seed 4 — “Offline RL and flow policies are practical, not solved.”**
CPQL, Guided Flow Policy on **144 tasks**, Q-FLESS on humanoids/MyoSuite/**700-actuator** musculoskeletal control; pair with caveats on support mismatch, reward sparsity, latency, and action memorization.

- **Slide seed 5 — “Safety and planning are back.”**
Deep SPI, Differentiable LTL, Learning Admissible Heuristics for A\*, RoboSafe, BEAT backdoors, and untrusted simulator themes: learned agents need formal and symbolic scaffolds where failures are high-consequence.

## References And Sources

- **Deep SPI: Safe Policy Improvement via World Models** — `paper_abstract:24C3bSaH3F`; OpenReview resource: `https://openreview.net/forum?id=24C3bSaH3F`; related transcript: `speech_transcript:0d5b8ac7699ef3bf310e6382:segment:00000`; audio path `cache/acquisition-downloads/media_asset/poster-10011781/slideslive_audio/raw.mp3`.

- **Distributional value gradients for stochastic environments** — `paper_abstract:6hZAo6fZvJ`; OpenReview resource: `https://openreview.net/forum?id=6hZAo6fZvJ`.

- **MOBODY: Model-Based Off-Dynamics Offline Reinforcement Learning** — `paper_abstract:7c0YS3cuno`; OpenReview resource: `https://openreview.net/forum?id=7c0YS3cuno`.

- **Ctrl-World: A Controllable Generative World Model for Robot Manipulation** — `paper_abstract:748bHL2BAv`; OpenReview resource: `https://openreview.net/forum?id=748bHL2BAv`. Citation caveat: reconciliation notes title/id linkage inconsistencies around this id and advises cautious attachment of canonical titles.

- **Planning with an Embodied Learnable Memory** — `paper_abstract:79BOATBal9`; OpenReview resource: `https://openreview.net/forum?id=79BOATBal9`.

- **HWC-Loco: A Hierarchical Whole-Body Control Approach to Robust Humanoid Locomotion** — `paper_abstract:3UE3Aatcjy`; OpenReview resource: `https://openreview.net/forum?id=3UE3Aatcjy`.

- **Distributions as Actions: A Unified Framework for Diverse Action Spaces** — `paper_abstract:4ol71wMPY8`; OpenReview resource: `https://openreview.net/forum?id=4ol71wMPY8`.

- **Imitation Learning as Return Distribution Matching** — `paper_abstract:7fwd3vjipk`; OpenReview resource: `https://openreview.net/forum?id=7fwd3vjipk`.

- **Continuous-Time Value Iteration for Multi-Agent Reinforcement Learning** — `paper_abstract:7N0ugLE17t`; OpenReview resource: `https://openreview.net/forum?id=7N0ugLE17t`.

- **Master Skill Learning with Policy-Grounded Synergy of LLM-based Reward Shaping and Exploring** — `paper_abstract:1vXMfIYFZp`; OpenReview resource: `https://openreview.net/forum?id=1vXMfIYFZp`.

- **Cosmos Policy transcript evidence** — `speech_transcript:f72d22dc540a6e4be98de8c5:segment:00000`; related preserved source path `cache/acquisition-downloads/media_asset/poster-10006732/slideslive_audio/raw.mp3`.

- **WorldGym-style world-model evidence** — `speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00122`–`00145`; deep-dive PDF path for correlation metric: `cache/acquisition-downloads/paper_pdf/openreview-venue/913efff29270838d2924f11b7df219c1a9227606-c3a00b7c5997.pdf`.

- **World-in-World deep-dive evidence** — source path `cache/acquisition-downloads/paper_pdf/openreview-venue/65e223b6b90b6c8526fff30102f20f5f83d509d5-c3f3ef5c35da.pdf`.

- **RoboCasa365 transcript evidence** — `speech_transcript:5330a3aca8d12cd3e5b87ade:segment:00000`.

- **RoboInter transcript evidence** — `speech_transcript:f4e34d1d2ae761633598943e:segment:00000`, `speech_transcript:f4e34d1d2ae761633598943e:segment:00001`; audio path `cache/acquisition-downloads/media_asset/poster-10009698/slideslive_audio/raw.mp3`.

- **Mechanistic VLA brittleness evidence** — `speech_transcript:5fe8b3a46a37ab3f2fddf38c:segment:00155`, `00158`, `00160`, `00162`.

- **ENACT/spatial reasoning evidence** — `speech_transcript:63e8cdf3ba8a3b41a3bb00de:segment:00166`, `00170`; `speech_transcript:c37938f105f2b694627f2b01:segment:00202`–`00204`.

- **Memory-enabled real-robot task evidence** — `speech_transcript:1eb0cbfafb145b03f7ecda37:segment:00019`–`00026`.

- **CPQL offline RL transcript evidence** — `speech_transcript:1593e47c9c86782570e59acb:segment:00000`; audio path `cache/acquisition-downloads/media_asset/poster-10009921/slideslive_audio/raw.mp3`.

- **Guided Flow Policy transcript evidence** — `speech_transcript:15b773dc2bbf7a7574b76f20:segment:00000`; audio path `cache/acquisition-downloads/media_asset/poster-10010702/slideslive_audio/raw.mp3`.

- **Q-FLESS transcript evidence** — `speech_transcript:1e939800e89979cbd67d0c59:segment:00000`; audio path `cache/acquisition-downloads/media_asset/poster-10007800/slideslive_audio/raw.mp3`.

- **Preference-based Policy Optimization from Sparse Reward Offline Dataset** — `speech_transcript:ae983196941892fa8ff53521:0`; audio path `cache/acquisition-downloads/media_asset/poster-10006399/slideslive_audio/raw.mp3`.

- **Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset** — `speech_transcript:9362bb887833d339ee355f9b:0`; audio path `cache/acquisition-downloads/media_asset/poster-10006407/slideslive_audio/raw.mp3`.

- **Action-free offline RL transcript evidence** — `speech_transcript:20322a422e09f4fc9d38d1f0:segment:00000`; audio path `cache/acquisition-downloads/media_asset/poster-10009328/slideslive_audio/raw.mp3`.

- **RoboSafe evidence** — `speech_transcript:63e8cdf3ba8a3b41a3bb00de:segment:00002`–`00008`.

- **BEAT embodied-agent backdoor evidence** — `speech_transcript:e525248ef2222a1a0704a1ff:segment:00000`.

- **SafeFlowMatcher latency evidence** — source path `cache/acquisition-downloads/paper_pdf/openreview-venue/eaac12d91fd832fea7cd592007c6931f0dc0f6d0-4ee24293728a.pdf`.

- **Research and extraction metadata** — research id `iclr2026-live-production:11_rl_robotics_world_models:d082d866412b`; topic id `11_rl_robotics_world_models`; research path `analysis/provenance/query_plans/11_rl_robotics_world_models.json`; topic reconciliation paths `analysis/topic_reconciliations/11_rl_robotics_world_models.json` and `analysis/topic_reconciliations/11_rl_robotics_world_models.md`; exhaustive summaries `analysis/exhaustive_summaries/11_rl_robotics_world_models__papers.md` and `analysis/exhaustive_summaries/11_rl_robotics_world_models__transcripts.md`; full-read topic path `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/11_rl_robotics_world_models.json`.

## Cross-References

- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd01_which_world_model_representa__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd01_which_world_model_representa__heuristic.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd02_how_can_generalist_vla_robot__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd02_how_can_generalist_vla_robot__heuristic.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd03_which_robotics_data_scaling__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd03_which_robotics_data_scaling__heuristic.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd04_when_and_why_do_diffusion_or__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd04_when_and_why_do_diffusion_or__heuristic.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd05_how_can_safety_guarantees_ha__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd05_how_can_safety_guarantees_ha__heuristic.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd06_where_should_explicit_planni__global.md`
- `analysis/deep_dive_topics/11_rl_robotics_world_models__dd06_where_should_explicit_planni__heuristic.md`

Related visible topic clusters within the same reconciliation include autonomous driving and planning, VLA/generalist robotics, robotics data scaling, diffusion/flow policies, safety/formal guarantees, offline RL, multi-agent RL, and RL for LLM/agentic systems.

## Recommendations

- **Lead the deck with the architecture shift, not individual algorithms.** The strongest story is the move from standalone policies to compound embodied decision systems: foundation priors + RL + world models + memory + planners + safety constraints.

- **Use Cosmos Policy and WorldGym as the world-model anchor.** They provide the cleanest evidence that world models are being evaluated by control utility: action/value prediction, planning gains, and real-world correlation.

- **Use RoboInter and RoboCasa365 to show robotics maturation.** RoboInter illustrates intermediate representations and embodied VQA/data alignment; RoboCasa365 illustrates benchmark scale, long-horizon structure, real-sim co-training, and catastrophic forgetting.

- **Frame diffusion/flow policies as a nuanced technology story.** Emphasize adoption and practical successes, but also foreground latency, stability, contraction, geometry, and memorization critiques. Avoid a simplistic “diffusion wins robotics” message.

- **Treat safety as a mainline research axis.** Include Deep SPI, RoboSafe, BEAT, untrusted simulators, and formal planning evidence. Safety is entangled with world models, simulators, planners, and reward learning.

- **For follow-up reading, prioritize the deep dives in this order:** dd01 for world-model representations and utility metrics; dd02 for VLA brittleness and structure; dd04 for diffusion/flow ablations; dd05 for safety guarantees; dd06 for explicit planning.

- **For product implications, separate evaluation from deployment.** World models may be immediately valuable as policy-evaluation and data-generation infrastructure even before they are safe enough to serve as deployment-time simulators.

## Questions For Further Investigation

- Which world-model representation best predicts closed-loop robot success: video, latent state, object-centric state, 3D scene representation, action-value model, or hybrid symbolic/neural state?

- How robust are Cosmos Policy and WorldGym-style results under cross-lab replication, new embodiments, unseen objects, contact-rich tasks, and adversarial distribution shift?

- Can world-model policy rankings remain calibrated when generated rollouts hallucinate objects or miss contact physics?

- Which part of diffusion/flow policy performance matters most: multimodality, iterative computation, stochastic exploration, geometry, contraction, or action memorization?

- How should latency be measured for diffusion/flow policies in real robot control loops, and when does latency erase policy-quality gains?

- Can intermediate-representation systems such as RoboInter scale without overfitting to curated representation taxonomies?

- What evaluation protocol best exposes VLA coordinate binding, frame-of-reference failures, and small spatial perturbation brittleness?

- How can formal safety tools such as LTL, admissible heuristics, shielding, or control-barrier-style constraints be integrated with high-dimensional learned perception without losing guarantees?

- How vulnerable are VLM/VLA reward models and embodied judges to reward hacking, backdoors, simulator poisoning, or benign-success-preserving malicious triggers?

- What is the right benchmark design for lifelong embodied learning, where catastrophic forgetting, real-sim co-training, and long-horizon partial observability are all evaluated together?
