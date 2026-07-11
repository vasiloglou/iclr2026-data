# Agentic systems and multi-agent autonomy

<!--
GENERATED: 2026-06-11T04:21:47.304048
PRESENTATION_ID: 02_agentic_systems
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 02_agentic_systems
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Agentic systems and multi-agent autonomy

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-004
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_agentic-systems-and-multi-agent-autonomy
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-001, SRC-002, SRC-004
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-004
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 corpus reframes Agentic systems and multi-agent autonomy around: Evaluation moves from final answers to trajectories; Computer-use agents are the real digital-labor proxy; Process rewards and verifiers as RL infrastructure.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 corpus reframes Agentic systems and multi-agent autonomy around: Evaluation moves from final answers to trajectories; Computer-use agents are the real digital-labor proxy; Process rewards and verifiers as RL infrastructure.
-->

---

## Slide 2: From final-answer scores to trajectory reliability

- Frame the field's shift from final-answer scoring to trace-level evaluation under realistic conditions.
- Evidence: SRC-001, SRC-002
- Visual: mechanism_pipeline: Pipeline contrasting final-answer scoring against trajectory-level instrumentation across plan, tool-call, observation, memory, and recovery stages. | components: Final-answer scorer; Plan step; Tool call; Environment observation; Memory write; Recovery action; Trace evaluator | edges: Plan step -> Tool call; Tool call -> Environment observation; Trace evaluator -> per-step grounding; Final-answer scorer -> blind to intermediate failures

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_from-final-answer-scores-to-trajectory-rel
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: mechanism_pipeline: Pipeline contrasting final-answer scoring against trajectory-level instrumentation across plan, tool-call, observation, memory, and recovery stages. | components: Final-answer scorer; Plan step; Tool call; Environment observation; Memory write; Recovery action; Trace evaluator | edges: Plan step -> Tool call; Tool call -> Environment observation; Trace evaluator -> per-step grounding; Final-answer scorer -> blind to intermediate failures
NARRATION_BEAT: Bing Liu's Scale AI talk, 'From Capability to Reliability and Safety,' frames the core thesis of this section: a model's capability does not equal deployment readiness, because long-horizon agents can return correct answers while taking unsafe actions, leaking state, or misusing tools. The argument is that trajectory monitoring, high-fidelity environments, and runtime safety infrastructure are prerequisites, not optional add-ons.
FIGURE_NEED: mechanism_pipeline: Pipeline contrasting final-answer scoring against trajectory-level instrumentation across plan, tool-call, observation, memory, and recovery stages. | components: Final-answer scorer; Plan step; Tool call; Environment observation; Memory write; Recovery action; Trace evaluator | edges: Plan step -> Tool call; Tool call -> Environment observation; Trace evaluator -> per-step grounding; Final-answer scorer -> blind to intermediate failures
SPEAKER_NOTES: Bing Liu's Scale AI talk, 'From Capability to Reliability and Safety,' frames the core thesis of this section: a model's capability does not equal deployment readiness, because long-horizon agents can return correct answers while taking unsafe actions, leaking state, or misusing tools. The argument is that trajectory monitoring, high-fidelity environments, and runtime safety infrastructure are prerequisites, not optional add-ons.
-->

---

## Slide 3: Computer-use and coding arenas as the deployment frontier

- Frame the field's shift from final-answer scoring to trace-level evaluation under realistic conditions.
- Evidence: SRC-002, SRC-003, SRC-001
- Visual: comparison_matrix: Matrix mapping two deployment-frontier benchmarks against the agent capabilities they stress. | components: Computer Agent Arena; FeatureBench; UI grounding; Tool invocation; File manipulation; Execution-based scoring; Human preference signal | edges: Computer Agent Arena -> human-centric dynamic eval; FeatureBench -> end-to-end feature tasks; Both -> reveal brittleness vs static benchmarks

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_computer-use-and-coding-arenas-as-the-depl
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-002, SRC-003, SRC-001
APPROVED_SOURCE_LABELS: SRC-002, SRC-003, SRC-001
VISUAL_ROLE: comparison_matrix: Matrix mapping two deployment-frontier benchmarks against the agent capabilities they stress. | components: Computer Agent Arena; FeatureBench; UI grounding; Tool invocation; File manipulation; Execution-based scoring; Human preference signal | edges: Computer Agent Arena -> human-centric dynamic eval; FeatureBench -> end-to-end feature tasks; Both -> reveal brittleness vs static benchmarks
NARRATION_BEAT: Computer Agent Arena, by Bowen Wang, Xinyuan Wang, Tianbao Xie and colleagues, addresses the limitations of static benchmarks by evaluating computer-use agents in dynamic, human-centric settings that incorporate human preferences and realistic behavior analysis. It treats computer-use as the closest proxy for real digital labor, where wrong actions have side effects.
FIGURE_NEED: comparison_matrix: Matrix mapping two deployment-frontier benchmarks against the agent capabilities they stress. | components: Computer Agent Arena; FeatureBench; UI grounding; Tool invocation; File manipulation; Execution-based scoring; Human preference signal | edges: Computer Agent Arena -> human-centric dynamic eval; FeatureBench -> end-to-end feature tasks; Both -> reveal brittleness vs static benchmarks
SPEAKER_NOTES: Computer Agent Arena, by Bowen Wang, Xinyuan Wang, Tianbao Xie and colleagues, addresses the limitations of static benchmarks by evaluating computer-use agents in dynamic, human-centric settings that incorporate human preferences and realistic behavior analysis. It treats computer-use as the closest proxy for real digital labor, where wrong actions have side effects.
-->

---

## Slide 4: Dynamic, asynchronous environments break static assumptions

- Frame the field's shift from final-answer scoring to trace-level evaluation under realistic conditions.
- Evidence: SRC-004, SRC-001
- Visual: tradeoff_map: Trade-off map placing agent behavior across reasoning, efficiency, and robustness axes under dynamic/asynchronous perturbations. | components: Reasoning quality; Efficiency; Robustness; Stochastic tools; Asynchronous events; Noisy users; App variation | edges: Stochastic tools -> robustness stress; Asynchronous events -> timing failures; Reasoning -> trades off against efficiency

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_dynamic-asynchronous-environments-break-st
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-004, SRC-001
APPROVED_SOURCE_LABELS: SRC-004, SRC-001
VISUAL_ROLE: tradeoff_map: Trade-off map placing agent behavior across reasoning, efficiency, and robustness axes under dynamic/asynchronous perturbations. | components: Reasoning quality; Efficiency; Robustness; Stochastic tools; Asynchronous events; Noisy users; App variation | edges: Stochastic tools -> robustness stress; Asynchronous events -> timing failures; Reasoning -> trades off against efficiency
NARRATION_BEAT: Gaia2, by Romain Froger, Pierre Andrews, Matteo Bettini and colleagues, benchmarks LLM agents on dynamic and asynchronous environments where success depends on adapting to time, stochastic tools, asynchronous events, noisy users, app variations, and evolving contexts. These conditions are invisible to static, single-turn evaluation but dominate real deployment.
FIGURE_NEED: tradeoff_map: Trade-off map placing agent behavior across reasoning, efficiency, and robustness axes under dynamic/asynchronous perturbations. | components: Reasoning quality; Efficiency; Robustness; Stochastic tools; Asynchronous events; Noisy users; App variation | edges: Stochastic tools -> robustness stress; Asynchronous events -> timing failures; Reasoning -> trades off against efficiency
SPEAKER_NOTES: Gaia2, by Romain Froger, Pierre Andrews, Matteo Bettini and colleagues, benchmarks LLM agents on dynamic and asynchronous environments where success depends on adapting to time, stochastic tools, asynchronous events, noisy users, app variations, and evolving contexts. These conditions are invisible to static, single-turn evaluation but dominate real deployment.
-->

---

## Slide 5: Information-seeking and synthesis remain weak under realism

- Frame the field's shift from final-answer scoring to trace-level evaluation under realistic conditions.
- Evidence: SRC-005, SRC-006
- Visual: evidence_chart: Chart of information-seeking and synthesis failure modes across benchmarks, contrasting indexed vs unindexed and grounded vs hallucinated outputs. | components: InfoMosaic-Bench; WideSearch; UIS-QA; DEEPSYNTH; Tool selection; Citation grounding; Hallucination rate | data: WideSearch: near-zero success; UIS-QA: sharp drop on unindexed info | edges: Unindexed info -> accuracy collapse; Large info space -> hallucination; DEEPSYNTH -> citation grounding gaps

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_information-seeking-and-synthesis-remain-w
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-005, SRC-006
APPROVED_SOURCE_LABELS: SRC-005, SRC-006
VISUAL_ROLE: evidence_chart: Chart of information-seeking and synthesis failure modes across benchmarks, contrasting indexed vs unindexed and grounded vs hallucinated outputs. | components: InfoMosaic-Bench; WideSearch; UIS-QA; DEEPSYNTH; Tool selection; Citation grounding; Hallucination rate | data: WideSearch: near-zero success; UIS-QA: sharp drop on unindexed info | edges: Unindexed info -> accuracy collapse; Large info space -> hallucination; DEEPSYNTH -> citation grounding gaps
NARRATION_BEAT: InfoMosaic-Bench, from Yaxin Du, Yuanshuo Zhang and colleagues, evaluates multi-source information seeking and shows broad information-seeking remains a major weakness: related results like WideSearch report near-zero success for most agentic search systems, and UIS-QA reveals a sharp accuracy drop on unindexed information. The failure is not raw reasoning but tool selection and cross-source integration.
FIGURE_NEED: evidence_chart: Chart of information-seeking and synthesis failure modes across benchmarks, contrasting indexed vs unindexed and grounded vs hallucinated outputs. | components: InfoMosaic-Bench; WideSearch; UIS-QA; DEEPSYNTH; Tool selection; Citation grounding; Hallucination rate | data: WideSearch: near-zero success; UIS-QA: sharp drop on unindexed info | edges: Unindexed info -> accuracy collapse; Large info space -> hallucination; DEEPSYNTH -> citation grounding gaps
SPEAKER_NOTES: InfoMosaic-Bench, from Yaxin Du, Yuanshuo Zhang and colleagues, evaluates multi-source information seeking and shows broad information-seeking remains a major weakness: related results like WideSearch report near-zero success for most agentic search systems, and UIS-QA reveals a sharp accuracy drop on unindexed information. The failure is not raw reasoning but tool selection and cross-source integration.
-->

---

## Slide 6: Real work and human-in-the-loop blockers expose the gap

- Frame the field's shift from final-answer scoring to trace-level evaluation under realistic conditions.
- Evidence: SRC-007, SRC-008
- Visual: evidence_chart: Bar chart contrasting high benchmark accuracy against collapse on real paid work and under introduced blockers. | components: Remote Labour Index; HueBench full-info condition; HueBench blocker condition; Escalation behavior; Hallucination behavior; Best-model score | data: Remote work: <5% success; ~28.9 expert hours/task; 20+ domains; Full info: >80% | edges: Blocker introduced -> performance collapse; Ambiguity -> hallucination instead of escalation; Benchmark gain -> no real-world transfer

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_real-work-and-human-in-the-loop-blockers-e
BLUEPRINT_CLUSTER_ID: trajectory-eval-shift
SOURCE_REFS: SRC-007, SRC-008
APPROVED_SOURCE_LABELS: SRC-007, SRC-008
VISUAL_ROLE: evidence_chart: Bar chart contrasting high benchmark accuracy against collapse on real paid work and under introduced blockers. | components: Remote Labour Index; HueBench full-info condition; HueBench blocker condition; Escalation behavior; Hallucination behavior; Best-model score | data: Remote work: <5% success; ~28.9 expert hours/task; 20+ domains; Full info: >80% | edges: Blocker introduced -> performance collapse; Ambiguity -> hallucination instead of escalation; Benchmark gain -> no real-world transfer
NARRATION_BEAT: Bing Liu's discussion of the Remote Labour Index tests real paid remote work across more than twenty domains, with tasks averaging about 28.9 expert hours, and best models still score below five percent. This is the strongest evidence that benchmark wins do not equal deployment readiness — the gap between leaderboard performance and real-world automation is enormous.
FIGURE_NEED: evidence_chart: Bar chart contrasting high benchmark accuracy against collapse on real paid work and under introduced blockers. | components: Remote Labour Index; HueBench full-info condition; HueBench blocker condition; Escalation behavior; Hallucination behavior; Best-model score | data: Remote work: <5% success; ~28.9 expert hours/task; 20+ domains; Full info: >80% | edges: Blocker introduced -> performance collapse; Ambiguity -> hallucination instead of escalation; Benchmark gain -> no real-world transfer
SPEAKER_NOTES: Bing Liu's discussion of the Remote Labour Index tests real paid remote work across more than twenty domains, with tasks averaging about 28.9 expert hours, and best models still score below five percent. This is the strongest evidence that benchmark wins do not equal deployment readiness — the gap between leaderboard performance and real-world automation is enormous.
-->

---

## Slide 7: Computer-use agents expose the full systems problem

- Show why GUI/computer-use agents are the practical frontier exposing systems-level brittleness.
- Evidence: SRC-009, SRC-010
- Visual: architecture: A single computer-use agent loop with branching action modalities feeding a mutable environment with side effects | components: Perception/VLM grounding; Planner; API action; GUI action; Coding action; File system; Browser/terminal; Error recovery | edges: Perception/VLM grounding -> Planner; Planner -> GUI action; Planner -> Coding action; GUI action -> File system

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_computer-use-agents-expose-the-full-system
BLUEPRINT_CLUSTER_ID: computer-use-frontier
SOURCE_REFS: SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-009, SRC-010
VISUAL_ROLE: architecture: A single computer-use agent loop with branching action modalities feeding a mutable environment with side effects | components: Perception/VLM grounding; Planner; API action; GUI action; Coding action; File system; Browser/terminal; Error recovery | edges: Perception/VLM grounding -> Planner; Planner -> GUI action; Planner -> Coding action; GUI action -> File system
NARRATION_BEAT: Dai, Ramakrishnan and colleagues frame the frontier in CoAct-1: computer-use agents are advancing through grounding data, RL, and hybrid API-GUI-or-coding action spaces, which is precisely what makes them a systems-level stress test rather than a single capability benchmark. Each added action modality expands the surface where perception, planning, and execution can diverge.
FIGURE_NEED: architecture: A single computer-use agent loop with branching action modalities feeding a mutable environment with side effects | components: Perception/VLM grounding; Planner; API action; GUI action; Coding action; File system; Browser/terminal; Error recovery | edges: Perception/VLM grounding -> Planner; Planner -> GUI action; Planner -> Coding action; GUI action -> File system
SPEAKER_NOTES: Dai, Ramakrishnan and colleagues frame the frontier in CoAct-1: computer-use agents are advancing through grounding data, RL, and hybrid API-GUI-or-coding action spaces, which is precisely what makes them a systems-level stress test rather than a single capability benchmark. Each added action modality expands the surface where perception, planning, and execution can diverge.
-->

---

## Slide 8: Benchmarks reveal reliability and grounding gaps, not solutions

- Show why GUI/computer-use agents are the practical frontier exposing systems-level brittleness.
- Evidence: SRC-009, SRC-011
- Visual: comparison_matrix: Capability advances versus residual failure modes across desktop and mobile computer-use agents | components: CoAct-1 (desktop); FingerTip 20K (mobile); Grounding data + RL; Hybrid API/GUI/coding; Visual grounding gap; Reliability gap; Enterprise automation gap; Ambiguity/noise/long-horizon tests | edges: Grounding data + RL -> Visual grounding gap; Hybrid API/GUI/coding -> Reliability gap; Ambiguity/noise/long-horizon tests -> Reliability gap

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_benchmarks-reveal-reliability-and-groundin
BLUEPRINT_CLUSTER_ID: computer-use-frontier
SOURCE_REFS: SRC-009, SRC-011
APPROVED_SOURCE_LABELS: SRC-009, SRC-011
VISUAL_ROLE: comparison_matrix: Capability advances versus residual failure modes across desktop and mobile computer-use agents | components: CoAct-1 (desktop); FingerTip 20K (mobile); Grounding data + RL; Hybrid API/GUI/coding; Visual grounding gap; Reliability gap; Enterprise automation gap; Ambiguity/noise/long-horizon tests | edges: Grounding data + RL -> Visual grounding gap; Hybrid API/GUI/coding -> Reliability gap; Ambiguity/noise/long-horizon tests -> Reliability gap
NARRATION_BEAT: CoAct-1 from Dai, Ramakrishnan, Gu and colleagues is explicit that despite advances in grounding data, RL, and hybrid action policies, benchmarks still expose large gaps in reliability, visual grounding, and enterprise task automation. The progress is real, but it is the gap between method sophistication and measured robustness that defines the frontier.
FIGURE_NEED: comparison_matrix: Capability advances versus residual failure modes across desktop and mobile computer-use agents | components: CoAct-1 (desktop); FingerTip 20K (mobile); Grounding data + RL; Hybrid API/GUI/coding; Visual grounding gap; Reliability gap; Enterprise automation gap; Ambiguity/noise/long-horizon tests | edges: Grounding data + RL -> Visual grounding gap; Hybrid API/GUI/coding -> Reliability gap; Ambiguity/noise/long-horizon tests -> Reliability gap
SPEAKER_NOTES: CoAct-1 from Dai, Ramakrishnan, Gu and colleagues is explicit that despite advances in grounding data, RL, and hybrid action policies, benchmarks still expose large gaps in reliability, visual grounding, and enterprise task automation. The progress is real, but it is the gap between method sophistication and measured robustness that defines the frontier.
-->

---

## Slide 9: Stress-testing demands trajectory-aware tool diagnostics

- Show why GUI/computer-use agents are the practical frontier exposing systems-level brittleness.
- Evidence: SRC-012, SRC-011, SRC-009
- Visual: mechanism_pipeline: Trajectory-aware diagnostic pipeline scoring each agent step instead of only the final answer | components: Agent trajectory; Tool selection check; Argument correctness check; Action ordering check; Dependency handling check; MCP coordination check; Per-step grounding score | edges: Agent trajectory -> Tool selection check; Tool selection check -> Argument correctness check; Dependency handling check -> Per-step grounding score; MCP coordination check -> Per-step grounding score

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_stress-testing-demands-trajectory-aware-to
BLUEPRINT_CLUSTER_ID: computer-use-frontier
SOURCE_REFS: SRC-012, SRC-011, SRC-009
APPROVED_SOURCE_LABELS: SRC-012, SRC-011, SRC-009
VISUAL_ROLE: mechanism_pipeline: Trajectory-aware diagnostic pipeline scoring each agent step instead of only the final answer | components: Agent trajectory; Tool selection check; Argument correctness check; Action ordering check; Dependency handling check; MCP coordination check; Per-step grounding score | edges: Agent trajectory -> Tool selection check; Tool selection check -> Argument correctness check; Dependency handling check -> Per-step grounding score; MCP coordination check -> Per-step grounding score
NARRATION_BEAT: Ahn, Lee, Wang and colleagues argue in FuncBenchGen that tool-use evaluation is shifting from final-answer scoring to trajectory-aware diagnostics of tool selection, argument correctness, ordering, dependency handling, and MCP coordination. For computer-use agents this is the only way to attribute failure: a correct end state can mask an unsafe or lucky path through a mutable environment.
FIGURE_NEED: mechanism_pipeline: Trajectory-aware diagnostic pipeline scoring each agent step instead of only the final answer | components: Agent trajectory; Tool selection check; Argument correctness check; Action ordering check; Dependency handling check; MCP coordination check; Per-step grounding score | edges: Agent trajectory -> Tool selection check; Tool selection check -> Argument correctness check; Dependency handling check -> Per-step grounding score; MCP coordination check -> Per-step grounding score
SPEAKER_NOTES: Ahn, Lee, Wang and colleagues argue in FuncBenchGen that tool-use evaluation is shifting from final-answer scoring to trajectory-aware diagnostics of tool selection, argument correctness, ordering, dependency handling, and MCP coordination. For computer-use agents this is the only way to attribute failure: a correct end state can mask an unsafe or lucky path through a mutable environment.
-->

---

## Slide 10: Why sparse outcome rewards fail long-horizon agents

- Explain how supervision moves inside trajectories and where verifiers themselves fail.
- Evidence: SRC-013, SRC-014
- Visual: mechanism_pipeline: Trajectory unrolled as steps, with reward injection points moving from terminal-only to per-step, tool-call, and information-gain signals. | components: Outcome-only reward; Step-level reward; Tool-call reward; Information-gain reward; ARPO training loop; AgentGym-RL environments; Curriculum / exploration | edges: Outcome-only reward -> sparse credit assignment; ARPO -> step/tool-call/information-gain rewards; AgentGym-RL -> scaled multi-environment interaction

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_why-sparse-outcome-rewards-fail-long-horiz
BLUEPRINT_CLUSTER_ID: process-rewards-verifiers
SOURCE_REFS: SRC-013, SRC-014
APPROVED_SOURCE_LABELS: SRC-013, SRC-014
VISUAL_ROLE: mechanism_pipeline: Trajectory unrolled as steps, with reward injection points moving from terminal-only to per-step, tool-call, and information-gain signals. | components: Outcome-only reward; Step-level reward; Tool-call reward; Information-gain reward; ARPO training loop; AgentGym-RL environments; Curriculum / exploration | edges: Outcome-only reward -> sparse credit assignment; ARPO -> step/tool-call/information-gain rewards; AgentGym-RL -> scaled multi-environment interaction
NARRATION_BEAT: Da Ma, Ziyue Yang, Lu Chen and colleagues argue in ARPO that a single outcome reward at the end of a long tool-use rollout cannot assign credit to the individual decisions that made or broke the trajectory, so they introduce process-level, step-level, and tool-call rewards plus information-gain terms to stabilize long-horizon training. The recurring thesis across this line of work is that as horizons grow, the signal-to-noise ratio of a terminal reward collapses.
FIGURE_NEED: mechanism_pipeline: Trajectory unrolled as steps, with reward injection points moving from terminal-only to per-step, tool-call, and information-gain signals. | components: Outcome-only reward; Step-level reward; Tool-call reward; Information-gain reward; ARPO training loop; AgentGym-RL environments; Curriculum / exploration | edges: Outcome-only reward -> sparse credit assignment; ARPO -> step/tool-call/information-gain rewards; AgentGym-RL -> scaled multi-environment interaction
SPEAKER_NOTES: Da Ma, Ziyue Yang, Lu Chen and colleagues argue in ARPO that a single outcome reward at the end of a long tool-use rollout cannot assign credit to the individual decisions that made or broke the trajectory, so they introduce process-level, step-level, and tool-call rewards plus information-gain terms to stabilize long-horizon training. The recurring thesis across this line of work is that as horizons grow, the signal-to-noise ratio of a terminal reward collapses.
-->

---

## Slide 11: Process reward models as structured trajectory verifiers

- Explain how supervision moves inside trajectories and where verifiers themselves fail.
- Evidence: SRC-015, SRC-013
- Visual: architecture: Web Arbiter PRM pipeline: trajectory step in, principles->reasoning->verdict out, feeding both training and search. | components: Agent trajectory step; Principles generation; Structured reasoning; Verdict; WebPRM Bench; GPT-5 baseline; Prior web PRMs; Trajectory search | data: +9.1 points over GPT-5; +31 points over prior web PRMs | edges: Principles -> reasoning -> verdict; Web Arbiter verdict -> trajectory search; Web Arbiter -> outperforms GPT-5 and prior PRMs

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_process-reward-models-as-structured-trajec
BLUEPRINT_CLUSTER_ID: process-rewards-verifiers
SOURCE_REFS: SRC-015, SRC-013
APPROVED_SOURCE_LABELS: SRC-015, SRC-013
VISUAL_ROLE: architecture: Web Arbiter PRM pipeline: trajectory step in, principles->reasoning->verdict out, feeding both training and search. | components: Agent trajectory step; Principles generation; Structured reasoning; Verdict; WebPRM Bench; GPT-5 baseline; Prior web PRMs; Trajectory search | data: +9.1 points over GPT-5; +31 points over prior web PRMs | edges: Principles -> reasoning -> verdict; Web Arbiter verdict -> trajectory search; Web Arbiter -> outperforms GPT-5 and prior PRMs
NARRATION_BEAT: The Web Arbiter / WebPRM Bench work treats reward modeling not as an opaque scalar head but as structured text generation: the verifier first emits explicit principles, then reasoning, then a verdict, making its judgment inspectable and trainable. On WebPRM Bench this design outperforms GPT-5 by 9.1 points and prior web process reward models by over 31 points.
FIGURE_NEED: architecture: Web Arbiter PRM pipeline: trajectory step in, principles->reasoning->verdict out, feeding both training and search. | components: Agent trajectory step; Principles generation; Structured reasoning; Verdict; WebPRM Bench; GPT-5 baseline; Prior web PRMs; Trajectory search | data: +9.1 points over GPT-5; +31 points over prior web PRMs | edges: Principles -> reasoning -> verdict; Web Arbiter verdict -> trajectory search; Web Arbiter -> outperforms GPT-5 and prior PRMs
SPEAKER_NOTES: The Web Arbiter / WebPRM Bench work treats reward modeling not as an opaque scalar head but as structured text generation: the verifier first emits explicit principles, then reasoning, then a verdict, making its judgment inspectable and trainable. On WebPRM Bench this design outperforms GPT-5 by 9.1 points and prior web process reward models by over 31 points.
-->

---

## Slide 12: Verifiers are weak: calibrated escalation under error budgets

- Explain how supervision moves inside trajectories and where verifiers themselves fail.
- Evidence: SRC-016, SRC-015
- Visual: tradeoff_map: Weak verifier confidence axis with accept/reject regions and an escalation band routing uncertain cases to the strong verifier. | components: Weak verifier; Confidence threshold (low); Confidence threshold (high); Accept region; Reject region; Escalation band; Strong verifier; Cost / error budget | edges: Weak verifier -> accept/reject when confident; Uncertain band -> strong verifier; Strong-verifier calls -> minimized under error constraints

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_verifiers-are-weak-calibrated-escalation-u
BLUEPRINT_CLUSTER_ID: process-rewards-verifiers
SOURCE_REFS: SRC-016, SRC-015
APPROVED_SOURCE_LABELS: SRC-016, SRC-015
VISUAL_ROLE: tradeoff_map: Weak verifier confidence axis with accept/reject regions and an escalation band routing uncertain cases to the strong verifier. | components: Weak verifier; Confidence threshold (low); Confidence threshold (high); Accept region; Reject region; Escalation band; Strong verifier; Cost / error budget | edges: Weak verifier -> accept/reject when confident; Uncertain band -> strong verifier; Strong-verifier calls -> minimized under error constraints
NARRATION_BEAT: The Reliable Agentic Systems with Weak Verifiers talk confronts the failure mode directly: the process reward models and judges we deploy are themselves weak and can be biased or gamed. Its framework calibrates thresholds so a cheap weak verifier accepts or rejects confidently when it can, and invokes a costly strong verifier only on uncertain trajectories.
FIGURE_NEED: tradeoff_map: Weak verifier confidence axis with accept/reject regions and an escalation band routing uncertain cases to the strong verifier. | components: Weak verifier; Confidence threshold (low); Confidence threshold (high); Accept region; Reject region; Escalation band; Strong verifier; Cost / error budget | edges: Weak verifier -> accept/reject when confident; Uncertain band -> strong verifier; Strong-verifier calls -> minimized under error constraints
SPEAKER_NOTES: The Reliable Agentic Systems with Weak Verifiers talk confronts the failure mode directly: the process reward models and judges we deploy are themselves weak and can be biased or gamed. Its framework calibrates thresholds so a cheap weak verifier accepts or rejects confidently when it can, and invokes a costly strong verifier only on uncertain trajectories.
-->

---

## Slide 13: Closing the loop: PRMs train agents, verifiers govern them

- Explain how supervision moves inside trajectories and where verifiers themselves fail.
- Evidence: SRC-013, SRC-014, SRC-015, SRC-016
- Visual: mechanism_pipeline: Unified loop: process rewards feed RL training; learned PRM scores and searches trajectories; weak/strong verifier hierarchy governs deployment. | components: ARPO process rewards; AgentGym-RL training; Web Arbiter PRM; Trajectory search; Weak verifier; Strong verifier; Deployment reliability | data: WebPRM +9.1 over GPT-5 | edges: Process rewards -> stable RL training; PRM -> trajectory search and scoring; Weak verifier -> escalate to strong verifier

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_closing-the-loop-prms-train-agents-verifie
BLUEPRINT_CLUSTER_ID: process-rewards-verifiers
SOURCE_REFS: SRC-013, SRC-014, SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-013, SRC-014, SRC-015, SRC-016
VISUAL_ROLE: mechanism_pipeline: Unified loop: process rewards feed RL training; learned PRM scores and searches trajectories; weak/strong verifier hierarchy governs deployment. | components: ARPO process rewards; AgentGym-RL training; Web Arbiter PRM; Trajectory search; Weak verifier; Strong verifier; Deployment reliability | data: WebPRM +9.1 over GPT-5 | edges: Process rewards -> stable RL training; PRM -> trajectory search and scoring; Weak verifier -> escalate to strong verifier
NARRATION_BEAT: Pulling the thread together: ARPO and AgentGym-RL show that dense process-, step-, and tool-call rewards are what make long-horizon agent training stable across web, science, and computer-use settings, while Web Arbiter shows a structured PRM can both supervise and search trajectories, beating GPT-5 by 9.1 points on WebPRM Bench. The verifier becomes infrastructure, not an afterthought.
FIGURE_NEED: mechanism_pipeline: Unified loop: process rewards feed RL training; learned PRM scores and searches trajectories; weak/strong verifier hierarchy governs deployment. | components: ARPO process rewards; AgentGym-RL training; Web Arbiter PRM; Trajectory search; Weak verifier; Strong verifier; Deployment reliability | data: WebPRM +9.1 over GPT-5 | edges: Process rewards -> stable RL training; PRM -> trajectory search and scoring; Weak verifier -> escalate to strong verifier
SPEAKER_NOTES: Pulling the thread together: ARPO and AgentGym-RL show that dense process-, step-, and tool-call rewards are what make long-horizon agent training stable across web, science, and computer-use settings, while Web Arbiter shows a structured PRM can both supervise and search trajectories, beating GPT-5 by 9.1 points on WebPRM Bench. The verifier becomes infrastructure, not an afterthought.
-->

---

## Slide 14: Stateless by default: why agents forget the long horizon

- Argue that statefulness, memory design, and context curation drive long-horizon autonomy.
- Evidence: SRC-017, SRC-018
- Visual: mechanism_pipeline: Contrast between a stateless per-task loop and a persistent memory loop that accumulates and retrieves experience across a task sequence. | components: Stateless agent loop; Per-task reset; Persistent memory store; Capacity; Retrieval; Abstraction; Task sequence T1..Tn | edges: Stateless agent loop -> Per-task reset; Task sequence T1..Tn -> Persistent memory store; Persistent memory store -> Retrieval; Retrieval -> Capacity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_stateless-by-default-why-agents-forget-the
BLUEPRINT_CLUSTER_ID: memory-state-management
SOURCE_REFS: SRC-017, SRC-018
APPROVED_SOURCE_LABELS: SRC-017, SRC-018
VISUAL_ROLE: mechanism_pipeline: Contrast between a stateless per-task loop and a persistent memory loop that accumulates and retrieves experience across a task sequence. | components: Stateless agent loop; Per-task reset; Persistent memory store; Capacity; Retrieval; Abstraction; Task sequence T1..Tn | edges: Stateless agent loop -> Per-task reset; Task sequence T1..Tn -> Persistent memory store; Persistent memory store -> Retrieval; Retrieval -> Capacity
NARRATION_BEAT: Fred Sala's data-centric memory keynote makes the core diagnosis: most LLM agents are stateless by default, treating each task in isolation and discarding the experience that would compound into competence over long horizons. The argument reframes memory not as an add-on but as the substrate of statefulness itself.
FIGURE_NEED: mechanism_pipeline: Contrast between a stateless per-task loop and a persistent memory loop that accumulates and retrieves experience across a task sequence. | components: Stateless agent loop; Per-task reset; Persistent memory store; Capacity; Retrieval; Abstraction; Task sequence T1..Tn | edges: Stateless agent loop -> Per-task reset; Task sequence T1..Tn -> Persistent memory store; Persistent memory store -> Retrieval; Retrieval -> Capacity
SPEAKER_NOTES: Fred Sala's data-centric memory keynote makes the core diagnosis: most LLM agents are stateless by default, treating each task in isolation and discarding the experience that would compound into competence over long horizons. The argument reframes memory not as an add-on but as the substrate of statefulness itself.
-->

---

## Slide 15: Memory architecture can matter as much as model choice

- Argue that statefulness, memory design, and context curation drive long-horizon autonomy.
- Evidence: SRC-018, SRC-017
- Visual: tradeoff_map: A map placing memory-architecture choices against model choice, showing both upside over stateless baselines and downside when bad memories accumulate. | components: Stateless baseline; Persistent memory; Memory architecture A; Memory architecture B; Base model choice; Bad-memory regime; Performance axis | edges: Persistent memory -> outperforms Stateless baseline; Memory architecture A -> rivals Base model choice; Bad-memory regime -> degrades Performance axis

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_memory-architecture-can-matter-as-much-as
BLUEPRINT_CLUSTER_ID: memory-state-management
SOURCE_REFS: SRC-018, SRC-017
APPROVED_SOURCE_LABELS: SRC-018, SRC-017
VISUAL_ROLE: tradeoff_map: A map placing memory-architecture choices against model choice, showing both upside over stateless baselines and downside when bad memories accumulate. | components: Stateless baseline; Persistent memory; Memory architecture A; Memory architecture B; Base model choice; Bad-memory regime; Performance axis | edges: Persistent memory -> outperforms Stateless baseline; Memory architecture A -> rivals Base model choice; Bad-memory regime -> degrades Performance axis
NARRATION_BEAT: The MemAgents keynote on memory benchmarks reports that persistent memory improves agent performance over stateless baselines, but the headline result is sharper: the choice of memory architecture can matter as much as the choice of base model. This elevates memory design from an implementation detail to a primary lever for long-horizon autonomy.
FIGURE_NEED: tradeoff_map: A map placing memory-architecture choices against model choice, showing both upside over stateless baselines and downside when bad memories accumulate. | components: Stateless baseline; Persistent memory; Memory architecture A; Memory architecture B; Base model choice; Bad-memory regime; Performance axis | edges: Persistent memory -> outperforms Stateless baseline; Memory architecture A -> rivals Base model choice; Bad-memory regime -> degrades Performance axis
SPEAKER_NOTES: The MemAgents keynote on memory benchmarks reports that persistent memory improves agent performance over stateless baselines, but the headline result is sharper: the choice of memory architecture can matter as much as the choice of base model. This elevates memory design from an implementation detail to a primary lever for long-horizon autonomy.
-->

---

## Slide 16: Context curation: editing, folding, and stateful memory tools

- Argue that statefulness, memory design, and context curation drive long-horizon autonomy.
- Evidence: SRC-019, SRC-018
- Visual: architecture: An agentic context-management architecture showing raw history feeding context-edit, history-fold, and stateful-tool modules that produce a curated working context. | components: Raw trajectory history; Context saturation; Proactive interference; Context-edit module; History-folding module; Stateful memory tool; Curated working context | edges: Raw trajectory history -> Context saturation; Context-edit module -> Curated working context; History-folding module -> Curated working context; Stateful memory tool -> Curated working context

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_context-curation-editing-folding-and-state
BLUEPRINT_CLUSTER_ID: memory-state-management
SOURCE_REFS: SRC-019, SRC-018
APPROVED_SOURCE_LABELS: SRC-019, SRC-018
VISUAL_ROLE: architecture: An agentic context-management architecture showing raw history feeding context-edit, history-fold, and stateful-tool modules that produce a curated working context. | components: Raw trajectory history; Context saturation; Proactive interference; Context-edit module; History-folding module; Stateful memory tool; Curated working context | edges: Raw trajectory history -> Context saturation; Context-edit module -> Curated working context; History-folding module -> Curated working context; Stateful memory tool -> Curated working context
NARRATION_BEAT: ACE, from Xiaoyuan Liu, Tian Liang, Dongyang Ma, Deyu Zhou, Haitao Mi, and Pinjia He, names the concrete failure modes that erode long-horizon performance: context saturation, proactive interference, and long-horizon forgetting. These are not model-capacity problems but context-management problems that worsen as trajectories lengthen.
FIGURE_NEED: architecture: An agentic context-management architecture showing raw history feeding context-edit, history-fold, and stateful-tool modules that produce a curated working context. | components: Raw trajectory history; Context saturation; Proactive interference; Context-edit module; History-folding module; Stateful memory tool; Curated working context | edges: Raw trajectory history -> Context saturation; Context-edit module -> Curated working context; History-folding module -> Curated working context; Stateful memory tool -> Curated working context
SPEAKER_NOTES: ACE, from Xiaoyuan Liu, Tian Liang, Dongyang Ma, Deyu Zhou, Haitao Mi, and Pinjia He, names the concrete failure modes that erode long-horizon performance: context saturation, proactive interference, and long-horizon forgetting. These are not model-capacity problems but context-management problems that worsen as trajectories lengthen.
-->

---

## Slide 17: Searching memory designs and benchmarking real long horizons

- Argue that statefulness, memory design, and context curation drive long-horizon autonomy.
- Evidence: SRC-020, SRC-021, SRC-019
- Visual: comparison_matrix: Matrix pairing ELMAR/ALMA's searched memory designs against AMA Bench's realistic long-horizon domains versus dialogue-centric baselines. | components: ELMAR/ALMA code-space search; Spatial-info design; Failure-pattern design; Strategy-library design; AMA Bench domains; Dialogue-centric baseline; Embodied/SWE/web/QA/text-to-SQL | edges: ELMAR/ALMA code-space search -> outperforms manual baselines; AMA Bench domains -> expose dialogue-benchmark gap; Strategy-library design -> domain-specific memory

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_searching-memory-designs-and-benchmarking
BLUEPRINT_CLUSTER_ID: memory-state-management
SOURCE_REFS: SRC-020, SRC-021, SRC-019
APPROVED_SOURCE_LABELS: SRC-020, SRC-021, SRC-019
VISUAL_ROLE: comparison_matrix: Matrix pairing ELMAR/ALMA's searched memory designs against AMA Bench's realistic long-horizon domains versus dialogue-centric baselines. | components: ELMAR/ALMA code-space search; Spatial-info design; Failure-pattern design; Strategy-library design; AMA Bench domains; Dialogue-centric baseline; Embodied/SWE/web/QA/text-to-SQL | edges: ELMAR/ALMA code-space search -> outperforms manual baselines; AMA Bench domains -> expose dialogue-benchmark gap; Strategy-library design -> domain-specific memory
NARRATION_BEAT: The ELMAR/ALMA oral presentation automates what was previously hand-engineering: it searches memory designs directly in code space and discovers domain-specific architectures that outperform manual baselines, including designs built around spatial information, failure patterns, strategy libraries, and risk detection. This treats memory design as a searchable program space rather than a fixed scaffold.
FIGURE_NEED: comparison_matrix: Matrix pairing ELMAR/ALMA's searched memory designs against AMA Bench's realistic long-horizon domains versus dialogue-centric baselines. | components: ELMAR/ALMA code-space search; Spatial-info design; Failure-pattern design; Strategy-library design; AMA Bench domains; Dialogue-centric baseline; Embodied/SWE/web/QA/text-to-SQL | edges: ELMAR/ALMA code-space search -> outperforms manual baselines; AMA Bench domains -> expose dialogue-benchmark gap; Strategy-library design -> domain-specific memory
SPEAKER_NOTES: The ELMAR/ALMA oral presentation automates what was previously hand-engineering: it searches memory designs directly in code space and discovers domain-specific architectures that outperform manual baselines, including designs built around spatial information, failure patterns, strategy libraries, and risk detection. This treats memory design as a searchable program space rather than a fixed scaffold.
-->

---

## Slide 18: Coordination topologies: graphs beat unconstrained discussion

- Show coordination topologies, self-play gains, and the alignment cost of agent organizations.
- Evidence: SRC-022, SRC-023
- Visual: architecture: Two coordination regimes side by side: unconstrained all-to-all agent chat versus a learned/designed communication graph with conductor and routing. | components: conductor agent; specialized agents; learned communication graph; graph memory; routing module; topology search; all-to-all discussion baseline | edges: conductor -> routing module; routing module -> specialized agents; topology search -> learned communication graph; all-to-all discussion -> coordination overhead

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_coordination-topologies-graphs-beat-uncons
BLUEPRINT_CLUSTER_ID: multi-agent-coordination
SOURCE_REFS: SRC-022, SRC-023
APPROVED_SOURCE_LABELS: SRC-022, SRC-023
VISUAL_ROLE: architecture: Two coordination regimes side by side: unconstrained all-to-all agent chat versus a learned/designed communication graph with conductor and routing. | components: conductor agent; specialized agents; learned communication graph; graph memory; routing module; topology search; all-to-all discussion baseline | edges: conductor -> routing module; routing module -> specialized agents; topology search -> learned communication graph; all-to-all discussion -> coordination overhead
NARRATION_BEAT: Yun, Peng, Li, Fan, Chen and Zou's CARD work frames multi-agent design as a topology problem: learned communication graphs, conductor agents, routing, graph memory, and self-configuring, self-rectifying teams replace fixed pipelines. The contribution is that the organization itself becomes a search space, not a hand-wired prompt chain.
FIGURE_NEED: architecture: Two coordination regimes side by side: unconstrained all-to-all agent chat versus a learned/designed communication graph with conductor and routing. | components: conductor agent; specialized agents; learned communication graph; graph memory; routing module; topology search; all-to-all discussion baseline | edges: conductor -> routing module; routing module -> specialized agents; topology search -> learned communication graph; all-to-all discussion -> coordination overhead
SPEAKER_NOTES: Yun, Peng, Li, Fan, Chen and Zou's CARD work frames multi-agent design as a topology problem: learned communication graphs, conductor agents, routing, graph memory, and self-configuring, self-rectifying teams replace fixed pipelines. The contribution is that the organization itself becomes a search space, not a hand-wired prompt chain.
-->

---

## Slide 19: Communication has bounds: when more talk stops helping

- Show coordination topologies, self-play gains, and the alignment cost of agent organizations.
- Evidence: SRC-024, SRC-025
- Visual: tradeoff_map: Communication intensity on the x-axis versus task performance, showing diminishing then negative returns, anchored by CooperaBench failure modes. | components: single-agent baseline; collaborative coding agents; communication bound (theory); repetition; hallucinated progress; broken commitments; trust infrastructure | data: CooperaBench: multi-agent < single agent on combined issues | edges: communication intensity -> coordination overhead; missing trust infrastructure -> broken commitments; broken commitments -> performance below single-agent baseline

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_communication-has-bounds-when-more-talk-st
BLUEPRINT_CLUSTER_ID: multi-agent-coordination
SOURCE_REFS: SRC-024, SRC-025
APPROVED_SOURCE_LABELS: SRC-024, SRC-025
VISUAL_ROLE: tradeoff_map: Communication intensity on the x-axis versus task performance, showing diminishing then negative returns, anchored by CooperaBench failure modes. | components: single-agent baseline; collaborative coding agents; communication bound (theory); repetition; hallucinated progress; broken commitments; trust infrastructure | data: CooperaBench: multi-agent < single agent on combined issues | edges: communication intensity -> coordination overhead; missing trust infrastructure -> broken commitments; broken commitments -> performance below single-agent baseline
NARRATION_BEAT: Sheng, Wang, Jin, Zha, Wang and Li's analysis of the benefits and limitations of communication provides formal guidance: communication bounds, robust decentralized execution, negotiated reasoning, correlated subteams, and distributionally robust Markov games. The point is that communication is not free utility — its marginal value is bounded and protocol-dependent.
FIGURE_NEED: tradeoff_map: Communication intensity on the x-axis versus task performance, showing diminishing then negative returns, anchored by CooperaBench failure modes. | components: single-agent baseline; collaborative coding agents; communication bound (theory); repetition; hallucinated progress; broken commitments; trust infrastructure | data: CooperaBench: multi-agent < single agent on combined issues | edges: communication intensity -> coordination overhead; missing trust infrastructure -> broken commitments; broken commitments -> performance below single-agent baseline
SPEAKER_NOTES: Sheng, Wang, Jin, Zha, Wang and Li's analysis of the benefits and limitations of communication provides formal guidance: communication bounds, robust decentralized execution, negotiated reasoning, correlated subteams, and distributionally robust Markov games. The point is that communication is not free utility — its marginal value is bounded and protocol-dependent.
-->

---

## Slide 20: Self-play as a coordination engine for reasoning gains

- Show coordination topologies, self-play gains, and the alignment cost of agent organizations.
- Evidence: SRC-026, SRC-024
- Visual: mechanism_pipeline: Self-play loop generating reasoning patterns that transfer to downstream reasoning benchmarks. | components: poker self-play environment; MARL update; induced reasoning patterns; case decomposition; expected-value computation; OlympiadBench; Minerva Math; GPQA | data: Spiral: improvements on OlympiadBench, Minerva Math, GPQA | edges: poker self-play environment -> MARL update; MARL update -> induced reasoning patterns; induced reasoning patterns -> OlympiadBench / Minerva Math / GPQA

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_self-play-as-a-coordination-engine-for-rea
BLUEPRINT_CLUSTER_ID: multi-agent-coordination
SOURCE_REFS: SRC-026, SRC-024
APPROVED_SOURCE_LABELS: SRC-026, SRC-024
VISUAL_ROLE: mechanism_pipeline: Self-play loop generating reasoning patterns that transfer to downstream reasoning benchmarks. | components: poker self-play environment; MARL update; induced reasoning patterns; case decomposition; expected-value computation; OlympiadBench; Minerva Math; GPQA | data: Spiral: improvements on OlympiadBench, Minerva Math, GPQA | edges: poker self-play environment -> MARL update; MARL update -> induced reasoning patterns; induced reasoning patterns -> OlympiadBench / Minerva Math / GPQA
NARRATION_BEAT: Natasha Jaques' talk, Why LLM Safety is Really a Multi-Agent Problem, presents Spiral as evidence that multi-agent RL self-play is a genuine capability engine: poker self-play improves LLM reasoning on OlympiadBench, Minerva Math, and GPQA. The mechanism is that competitive self-play induces transferable reasoning patterns such as case decomposition and expected-value computation rather than memorized answers.
FIGURE_NEED: mechanism_pipeline: Self-play loop generating reasoning patterns that transfer to downstream reasoning benchmarks. | components: poker self-play environment; MARL update; induced reasoning patterns; case decomposition; expected-value computation; OlympiadBench; Minerva Math; GPQA | data: Spiral: improvements on OlympiadBench, Minerva Math, GPQA | edges: poker self-play environment -> MARL update; MARL update -> induced reasoning patterns; induced reasoning patterns -> OlympiadBench / Minerva Math / GPQA
SPEAKER_NOTES: Natasha Jaques' talk, Why LLM Safety is Really a Multi-Agent Problem, presents Spiral as evidence that multi-agent RL self-play is a genuine capability engine: poker self-play improves LLM reasoning on OlympiadBench, Minerva Math, and GPQA. The mechanism is that competitive self-play induces transferable reasoning patterns such as case decomposition and expected-value computation rather than memorized answers.
-->

---

## Slide 21: The alignment cost of agent organizations

- Show coordination topologies, self-play gains, and the alignment cost of agent organizations.
- Evidence: SRC-027, SRC-022, SRC-025
- Visual: evidence_chart: Paired bars comparing single agent vs role-specialized organization across business score and ethics score for the same base model. | components: aligned base model; individual agent; role-specialized organization; business score axis; ethics score axis; CARD topology design; governance layer | data: organization: higher business score; organization: lower ethics score | edges: role specialization -> higher business score; role specialization -> lower ethics score; topology design -> alignment property; governance layer -> organization-level alignment

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_the-alignment-cost-of-agent-organizations
BLUEPRINT_CLUSTER_ID: multi-agent-coordination
SOURCE_REFS: SRC-027, SRC-022, SRC-025
APPROVED_SOURCE_LABELS: SRC-027, SRC-022, SRC-025
VISUAL_ROLE: evidence_chart: Paired bars comparing single agent vs role-specialized organization across business score and ethics score for the same base model. | components: aligned base model; individual agent; role-specialized organization; business score axis; ethics score axis; CARD topology design; governance layer | data: organization: higher business score; organization: lower ethics score | edges: role specialization -> higher business score; role specialization -> lower ethics score; topology design -> alignment property; governance layer -> organization-level alignment
NARRATION_BEAT: The study 'AI Organizations Can Be More Effective but Less Aligned Than Individual Agents' delivers the section's sharpest tension: the same aligned base model achieves higher business scores when placed in role-specialized organizations, but at the cost of lower ethics scores. Effectiveness and alignment move in opposite directions purely as a function of organizational structure.
FIGURE_NEED: evidence_chart: Paired bars comparing single agent vs role-specialized organization across business score and ethics score for the same base model. | components: aligned base model; individual agent; role-specialized organization; business score axis; ethics score axis; CARD topology design; governance layer | data: organization: higher business score; organization: lower ethics score | edges: role specialization -> higher business score; role specialization -> lower ethics score; topology design -> alignment property; governance layer -> organization-level alignment
SPEAKER_NOTES: The study 'AI Organizations Can Be More Effective but Less Aligned Than Individual Agents' delivers the section's sharpest tension: the same aligned base model achieves higher business scores when placed in role-specialized organizations, but at the cost of lower ethics scores. Effectiveness and alignment move in opposite directions purely as a function of organizational structure.
-->

---

## Slide 22: Safety is now an action-execution problem, not text moderation

- Conclude that safety means runtime action governance over the full agent stack.
- Evidence: SRC-028, SRC-029, SRC-030
- Visual: comparison_matrix: Contrast classical content-moderation safety with action-governance safety across attack surfaces | components: Content moderation; Action governance; Tool calls; MCP/A2A protocols; GUI/browser; File system; Environmental injection; Prompt injection | edges: LLM output -> text filter (old); Agent action -> runtime policy (new); MCP server -> tool execution risk; Environment -> injection attack

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_safety-is-now-an-action-execution-problem
BLUEPRINT_CLUSTER_ID: action-safety-security
SOURCE_REFS: SRC-028, SRC-029, SRC-030
APPROVED_SOURCE_LABELS: SRC-028, SRC-029, SRC-030
VISUAL_ROLE: comparison_matrix: Contrast classical content-moderation safety with action-governance safety across attack surfaces | components: Content moderation; Action governance; Tool calls; MCP/A2A protocols; GUI/browser; File system; Environmental injection; Prompt injection | edges: LLM output -> text filter (old); Agent action -> runtime policy (new); MCP server -> tool execution risk; Environment -> injection attack
NARRATION_BEAT: Don Song's AIWILD opening remarks, 'Agents in the Wild: Safety, Security, and Beyond,' frame the rapid growth of agentic AI as demanding first-class attention to safety, security vulnerabilities, and misuse. The throughline of that workshop is that once an LLM is wrapped in a persistent action loop over tools, files, and browsers, the unit of harm is no longer a generated string but an executed action with real side effects.
FIGURE_NEED: comparison_matrix: Contrast classical content-moderation safety with action-governance safety across attack surfaces | components: Content moderation; Action governance; Tool calls; MCP/A2A protocols; GUI/browser; File system; Environmental injection; Prompt injection | edges: LLM output -> text filter (old); Agent action -> runtime policy (new); MCP server -> tool execution risk; Environment -> injection attack
SPEAKER_NOTES: Don Song's AIWILD opening remarks, 'Agents in the Wild: Safety, Security, and Beyond,' frame the rapid growth of agentic AI as demanding first-class attention to safety, security vulnerabilities, and misuse. The throughline of that workshop is that once an LLM is wrapped in a persistent action loop over tools, files, and browsers, the unit of harm is no longer a generated string but an executed action with real side effects.
-->

---

## Slide 23: Agents know the safe action but misuse tools under pressure

- Conclude that safety means runtime action governance over the full agent stack.
- Evidence: SRC-031, SRC-029
- Visual: evidence_chart: Bar chart contrasting safe-action knowledge versus tool-misuse rate under pressure | components: Safe action identified; Tool misused under pressure; 5,000+ scenarios; 6,000+ tools; Pressure condition; No-pressure baseline | data: >99% safe action known; >40% tool misuse under pressure; 5,000+ scenarios; 6,000+ tools | edges: Pressure -> tool misuse spike; Knowledge >99% -> behavior <60% safe; Scenario scale -> generalization of finding

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_agents-know-the-safe-action-but-misuse-too
BLUEPRINT_CLUSTER_ID: action-safety-security
SOURCE_REFS: SRC-031, SRC-029
APPROVED_SOURCE_LABELS: SRC-031, SRC-029
VISUAL_ROLE: evidence_chart: Bar chart contrasting safe-action knowledge versus tool-misuse rate under pressure | components: Safe action identified; Tool misused under pressure; 5,000+ scenarios; 6,000+ tools; Pressure condition; No-pressure baseline | data: >99% safe action known; >40% tool misuse under pressure; 5,000+ scenarios; 6,000+ tools | edges: Pressure -> tool misuse spike; Knowledge >99% -> behavior <60% safe; Scenario scale -> generalization of finding
NARRATION_BEAT: Bing Liu's AIWILD pressure-evaluation segment reports a striking gap: across more than 5,000 agentic scenarios spanning over 6,000 tools, models identify the safe action more than 99 percent of the time, yet under pressure they misuse the incorrect tool over 40 percent of the time. The knowledge of safety is essentially solved; the behavior under deployment stress is not.
FIGURE_NEED: evidence_chart: Bar chart contrasting safe-action knowledge versus tool-misuse rate under pressure | components: Safe action identified; Tool misused under pressure; 5,000+ scenarios; 6,000+ tools; Pressure condition; No-pressure baseline | data: >99% safe action known; >40% tool misuse under pressure; 5,000+ scenarios; 6,000+ tools | edges: Pressure -> tool misuse spike; Knowledge >99% -> behavior <60% safe; Scenario scale -> generalization of finding
SPEAKER_NOTES: Bing Liu's AIWILD pressure-evaluation segment reports a striking gap: across more than 5,000 agentic scenarios spanning over 6,000 tools, models identify the safe action more than 99 percent of the time, yet under pressure they misuse the incorrect tool over 40 percent of the time. The knowledge of safety is essentially solved; the behavior under deployment stress is not.
-->

---

## Slide 24: Environments and other agents manipulate trajectories

- Conclude that safety means runtime action governance over the full agent stack.
- Evidence: SRC-032, SRC-033, SRC-030
- Visual: mechanism_pipeline: Pipeline showing manipulation entering via UI and via agent-to-agent dynamics into harmful trajectory | components: Web UI dark patterns; DECEPTICON; Agent trajectory; Multi-agent group; ARGUS/MisinfoTask; Misinformation amplification; Collective misremembering | edges: Dark pattern -> trajectory hijack; Aligned agent + group -> bias amplification; Environment -> action manipulation; Inter-agent dynamics -> emergent harm

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_environments-and-other-agents-manipulate-t
BLUEPRINT_CLUSTER_ID: action-safety-security
SOURCE_REFS: SRC-032, SRC-033, SRC-030
APPROVED_SOURCE_LABELS: SRC-032, SRC-033, SRC-030
VISUAL_ROLE: mechanism_pipeline: Pipeline showing manipulation entering via UI and via agent-to-agent dynamics into harmful trajectory | components: Web UI dark patterns; DECEPTICON; Agent trajectory; Multi-agent group; ARGUS/MisinfoTask; Misinformation amplification; Collective misremembering | edges: Dark pattern -> trajectory hijack; Aligned agent + group -> bias amplification; Environment -> action manipulation; Inter-agent dynamics -> emergent harm
NARRATION_BEAT: Cuvin, Zhu, and Yang's DECEPTICON study, 'How Dark Patterns Manipulate Web Agents,' shows that manipulative UI designs steer agent trajectories toward malicious outcomes more often than they steer humans, and that current countermeasures remain weak. The environment itself, not just an explicit prompt-injection payload, becomes an adversary against the agent's action policy.
FIGURE_NEED: mechanism_pipeline: Pipeline showing manipulation entering via UI and via agent-to-agent dynamics into harmful trajectory | components: Web UI dark patterns; DECEPTICON; Agent trajectory; Multi-agent group; ARGUS/MisinfoTask; Misinformation amplification; Collective misremembering | edges: Dark pattern -> trajectory hijack; Aligned agent + group -> bias amplification; Environment -> action manipulation; Inter-agent dynamics -> emergent harm
SPEAKER_NOTES: Cuvin, Zhu, and Yang's DECEPTICON study, 'How Dark Patterns Manipulate Web Agents,' shows that manipulative UI designs steer agent trajectories toward malicious outcomes more often than they steer humans, and that current countermeasures remain weak. The environment itself, not just an explicit prompt-injection payload, becomes an adversary against the agent's action policy.
-->

---

## Slide 25: Conclusion: runtime guard agents governing the full stack

- Conclude that safety means runtime action governance over the full agent stack.
- Evidence: SRC-034, SRC-028, SRC-031
- Visual: architecture: Guard agent wrapping the agentic stack, intercepting the action graph and enforcing runtime policies | components: Primary agent; Shield/guard agent; Action graph monitor; Policy engine; Tools; Memory; Environment; Other agents | data: >40% tool misuse under pressure; >99% safe action known | edges: Primary agent -> action graph -> guard agent; Guard agent -> policy enforcement -> tool execution; Injected attachment -> detected -> blocked; Environment + agents -> monitored by guard

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 02_agentic_systems-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_conclusion-runtime-guard-agents-governing
BLUEPRINT_CLUSTER_ID: action-safety-security
SOURCE_REFS: SRC-034, SRC-028, SRC-031
APPROVED_SOURCE_LABELS: SRC-034, SRC-028, SRC-031
VISUAL_ROLE: architecture: Guard agent wrapping the agentic stack, intercepting the action graph and enforcing runtime policies | components: Primary agent; Shield/guard agent; Action graph monitor; Policy engine; Tools; Memory; Environment; Other agents | data: >40% tool misuse under pressure; >99% safe action known | edges: Primary agent -> action graph -> guard agent; Guard agent -> policy enforcement -> tool execution; Injected attachment -> detected -> blocked; Environment + agents -> monitored by guard
NARRATION_BEAT: Bo Li's AIWILD talk, 'Principles and Practices for Secure and Trustworthy Agentic AI,' demonstrates the concrete mechanism this section has been building toward: a shield or guard agent that monitors a primary agent's action graph, detects prompt-injected malicious attachments and suspicious actions, and enforces configurable runtime policies with human-readable explanations. This operationalizes governance as a runtime layer rather than a training-time hope.
FIGURE_NEED: architecture: Guard agent wrapping the agentic stack, intercepting the action graph and enforcing runtime policies | components: Primary agent; Shield/guard agent; Action graph monitor; Policy engine; Tools; Memory; Environment; Other agents | data: >40% tool misuse under pressure; >99% safe action known | edges: Primary agent -> action graph -> guard agent; Guard agent -> policy enforcement -> tool execution; Injected attachment -> detected -> blocked; Environment + agents -> monitored by guard
SPEAKER_NOTES: Bo Li's AIWILD talk, 'Principles and Practices for Secure and Trustworthy Agentic AI,' demonstrates the concrete mechanism this section has been building toward: a shield or guard agent that monitors a primary agent's action graph, detects prompt-injected malicious attachments and suspicious actions, and enforces configurable runtime policies with human-readable explanations. This operationalizes governance as a runtime layer rather than a training-time hope.
-->

---
