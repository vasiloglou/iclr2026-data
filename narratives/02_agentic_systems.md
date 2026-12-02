# Agentic systems and multi-agent autonomy
Status: deep-narrative-v1

## Executive Summary

Agentic AI is crossing a threshold from prompt-and-response modeling into systems engineering. The source pack’s dominant thesis is that agents are no longer being treated as single LLM calls with clever prompting, but as persistent action loops over tools, memory, GUIs, browsers, APIs, files, simulators, and other agents. This shift is visible across benchmark papers such as **Computer Agent Arena**, **FeatureBench**, **InfoMosaic-Bench**, **Gaia2**, **MemoryAgentBench**, **BLIND-ACT**, and **MCP-SafetyBench**, and across workshop talks in **Agents in the Wild: Safety, Security, and Beyond** and **Workshop on Multi-Agent Learning and Its Opportunities in the Era of Generative AI**.

What changed is not simply that models can call tools. The field is now building infrastructure around tool use: memory modules, multi-agent communication graphs, process reward models, dynamic evaluation environments, computer-use arenas, mobile-agent security benchmarks, and runtime guardrails. The most important consequence is that final-answer accuracy has become an insufficient proxy for deployment readiness. A system can return the right answer while taking unsafe actions, leaking private state, exploiting a benchmark artifact, misusing a tool, corrupting memory, or coordinating poorly with other agents. Conversely, a system can fail because of environment timing, GUI variation, stale memory, ambiguous instructions, or adversarial content even when the underlying base model is strong.

The evidence also shows a sharp tension: the same capabilities that make agents useful make them fragile and risky. Tool access expands the action space; memory expands the time horizon; multi-agent decomposition expands organizational capacity; process rewards make long-horizon training feasible. But each creates new attack surfaces and failure modes. AIWILD talks emphasize prompt injection, red teaming, memory/tool/environment vulnerabilities, and trustworthy-agent design, while benchmark papers such as **GhostEI-Bench**, **MCP-SafetyBench**, **BLIND-ACT**, and **How Dark Patterns Manipulate Web Agents** reframe safety from unsafe text generation to unsafe action execution.

The field-level interpretation is that agentic systems are becoming a stack: model, planner, tools, memory, verifier, communication topology, permissions, monitoring, and evaluation environment. The winning research direction is not “bigger model solves agents,” but structured autonomy: trajectory-aware evaluation, least-privilege tool interfaces, inspectable memory, process-level feedback, role/topology design for multi-agent collaboration, and stress tests under dynamic, asynchronous, adversarial conditions. The source pack supports a cautious conclusion: agentic AI is rapidly maturing as infrastructure, but remains brittle under realistic deployment conditions.

## Key Findings

- **Agent evaluation is moving from final-answer correctness to trajectory reliability.** The reconciliation identifies **Computer Agent Arena** (`paper_abstract:3x4SDbXbgl`), **FeatureBench** (`paper_abstract:41xrZ3uGuI`), **InfoMosaic-Bench** (`paper_abstract:AhQFDBBIRZ`), **Gaia2** (`paper_abstract:9gw03JpKK4`), and deep-research benchmarks as evidence that agent evaluation now needs to inspect intermediate steps, tool calls, memory updates, and environment interactions.

- **Computer-use agents are a central deployment frontier.** **Computer Agent Arena** evaluates computer-use agents in dynamic, human-centric settings (`paper_abstract:3x4SDbXbgl`), while the Chi Wong AIWILD talk demonstrates a personal AI agent operating across terminal commands, browser navigation, file manipulation, and media playback (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00038`).

- **Tool use is both the core capability and the main new attack surface.** AIWILD security segments from Bo Li discuss risk assessment, red teaming, memory/tool/environment attack surfaces, and prompt injection (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00054`, `:00062`, `:00074`). Related benchmarks include **MCP-SafetyBench** (`paper_abstract:7XYjeL46co`) and **GhostEI-Bench** (`paper_abstract:2zi9z2geAO`).

- **Dynamic and asynchronous environments expose brittleness that static benchmarks miss.** **Gaia2: Benchmarking LLM Agents on Dynamic and Asynchronous Environments** introduces evaluation around dynamic/asynchronous settings and highlights trade-offs between reasoning, efficiency, and robustness (`paper_abstract:9gw03JpKK4`).

- **Memory has become first-class agent infrastructure.** **Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions** introduces **MemoryAgentBench** for incremental multi-turn memory evaluation (`paper_abstract:DT7JyQC3MR`). The reconciliation also identifies AMemGym, MEM1, MIKASA, AgentFold, and MemAgent as part of a broader memory/state-management cluster.

- **Multi-agent systems require structured coordination rather than unconstrained discussion.** **Graph-of-Agents: A Graph-based Framework for Multi-Agent LLM Collaboration** proposes graph-based coordination among LLM agents (`paper_abstract:34cANdsHKV`). The MALGAI talk by Elias Stankiewicz argues for multi-agent systems that decompose decentralized and contradictory stakeholder requests using specialized agents (`speech_transcript:19c7e8664b30819f63e62a6b:segment:00080`).

- **Process reward models are emerging as infrastructure for long-horizon agents.** The **Web Arbiter** transcript describes a process reward model for web agents using structured reasoning and reinforcement learning to improve long-horizon decision-making (`speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`). The reconciliation preserves the key claim that outcome rewards are sparse, delayed, and often misleading for agent trajectories.

- **Agentic coding and feature development are becoming benchmarked as end-to-end software tasks.** **FeatureBench** evaluates agentic coding in complex feature development using execution-based protocols and scalable task derivation (`paper_abstract:41xrZ3uGuI`).

- **Agent safety is shifting from content moderation to action governance.** **Just Do It!? Computer-Use Agents Exhibit Blind Goal-Directedness** introduces blind goal-directedness and **BLIND-ACT** (`paper_abstract:9W4bPRsEIT`), while **How Dark Patterns Manipulate Web Agents** is identified in the reconciliation as part of the safety/security cluster (`paper_abstract:G7Dan0L7ho`).

- **Benchmark proliferation is useful but risky.** The pack contains many deployment-like benchmarks, but the reconciliation explicitly warns that individual benchmark wins should not be treated as general deployment readiness because performance is confounded by scaffold design, tools, permissions, environment realism, and judge reliability.

## Detailed Analysis

### 1. From single-turn capability to trajectory-aware reliability

The clearest methodological shift in the source pack is evaluation granularity. Static, single-turn benchmarks measure whether an agent gives a correct final response. The new agent benchmarks instead try to evaluate the path: planning decisions, tool calls, intermediate observations, memory writes, recovery behavior, and unsafe actions. Bing Liu’s AIWILD talk, **“From Capability to Reliability and Safety: Evaluating AI Agents,”** is summarized as emphasizing the move from static benchmarks toward complex, multi-step, multi-agent autonomous systems interacting with tools and engineering environments (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00011`).

This evaluation direction is mirrored by multiple paper artifacts. **Computer Agent Arena** (`paper_abstract:3x4SDbXbgl`) introduces a dynamic evaluation platform for computer-use agents and addresses limitations of static benchmarks by incorporating human preferences and realistic behavior analysis. **FeatureBench** (`paper_abstract:41xrZ3uGuI`) evaluates complex end-to-end software feature development using execution-based protocols. **InfoMosaic-Bench** (`paper_abstract:AhQFDBBIRZ`) evaluates multi-source information seeking in tool-augmented agents and reveals struggles with tool selection and integration. **Gaia2** (`paper_abstract:9gw03JpKK4`) targets dynamic and asynchronous environments.

The result is a new evaluation philosophy: agent quality is not a scalar answer score but a trace property. The reconciliation preserves a deep-dive formulation: evaluators should “classify the reasoning type of an agent’s step and evaluate its grounding based *only* on the evidence it had at the time.” That is a crucial constraint. Many current evaluations judge retrospectively from the final state, but deployed agents operate under partial observability and time-varying context. A faithful benchmark must therefore score decisions based on what the agent knew when it acted.

The limitation is that trajectory-aware evaluation is expensive and fragile. It requires logging tool calls, environment state, observations, permissions, and sometimes hidden ground truth. It also increases dependence on LLM/VLM judges or process evaluators, which can be biased or gamed. The field-level implication is that agent benchmarking is becoming closer to systems testing than NLP benchmarking: reproducibility, environment control, instrumentation, and trace semantics matter as much as task selection.

### 2. Computer-use, web, and mobile agents as the practical stress test

Computer-use agents sit at the center of the autonomy transition because they expose the full systems problem: perception, planning, UI grounding, tool invocation, file manipulation, error recovery, permissions, and user preference modeling. The AIWILD personal-agent demonstration by Chi Wong shows a multi-step workflow across terminal commands, browser navigation, file manipulation, and media playback (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00038`). Bing Liu’s related segment describes **Sutando** as a personal multi-agent system that writes code, adapts to user needs, and operates across multiple signals (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00034`).

The benchmark papers turn this frontier into measurable research. **Computer Agent Arena** (`paper_abstract:3x4SDbXbgl`) focuses on human-centric evaluation of computer-use agents in realistic environments. **FeatureBench** (`paper_abstract:41xrZ3uGuI`) isolates a particularly important subcase: coding agents that must complete complex feature development, not just solve short programming problems. The reconciliation also names CoAct-1, GroundCUA, GroundNext, and Holistic Agent Leaderboard as part of the computer-use cluster, though the supplied selected records provide stronger direct details for Computer Agent Arena and FeatureBench.

The results reported in the source pack are not “agents solved computer use,” but the opposite: deployment-like evaluation reveals brittleness. AgentX is summarized as a benchmark for deep multimodal reasoning and tool use in vision-centric agentic tasks, highlighting limitations in planning and execution (`speech_transcript:1457152129fdf335b2e7a646:segment:00000`). **InfoMosaic-Bench** reveals that current LLMs struggle with tool selection and integration across diverse domains (`paper_abstract:AhQFDBBIRZ`). **Gaia2** highlights trade-offs among reasoning, efficiency, and robustness in dynamic/asynchronous settings (`paper_abstract:9gw03JpKK4`).

The field-level reading is that computer-use tasks are not just another benchmark category. They are the closest proxy for real digital labor. They force evaluation of whether agents can operate safely in messy, mutable environments where wrong actions have side effects. This is why computer-use agents also appear in the safety cluster: blind goal-directedness, prompt injection, environmental injection, and dark-pattern manipulation are not abstract risks once agents can click, type, download, delete, buy, message, or execute code.

### 3. Tool protocols, process rewards, and the verifier problem

Long-horizon agents cannot learn effectively from terminal success/failure alone. The **Web Arbiter** transcript presents a process reward model for web agents using structured reasoning and reinforcement learning to improve long-horizon decision-making (`speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`). The reconciliation highlights the central motivation: “Traditional outcome reward models only provide feedback at the end. That feedback is sparse, delayed, and often misleading.”

Methodologically, process reward models and verifiers move supervision inside the trajectory. Rather than waiting to see whether the final answer is right, the system can score whether a search step was grounded, whether a tool call was appropriate, whether a subgoal was completed, or whether an observation invalidates the plan. This aligns with the broader trace-evaluation trend and with benchmarks that need to diagnose behavior rather than only outcomes.

But the verifier problem is not solved by adding more judges. The reconciliation explicitly flags reward hacking and local/global mismatch: a process reward may select fluent or locally plausible trajectories that do not optimize real task success. LLM-as-judge methods can be miscalibrated, biased, or vulnerable to adversarial text. Tool scaffolds can also make reward signals misleading: a good model may fail because the tool interface is brittle, while a weaker model may succeed by exploiting environment artifacts.

The field implication is that process rewards should be treated as necessary infrastructure, not sufficient safety guarantees. The strongest research direction is hybrid: environment-grounded checks where possible, execution-based evaluation for code and tool actions, provenance-aware trace review, and adversarial stress testing of verifiers themselves. For product systems, this means that reward models and monitors should be audited like security components, not treated as neutral measurement devices.

### 4. Memory as autonomy substrate and governance burden

Memory is one of the strongest indicators that agentic systems are becoming persistent systems rather than stateless chatbots. **Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions** introduces **MemoryAgentBench** to evaluate memory competencies through incremental multi-turn interactions (`paper_abstract:DT7JyQC3MR`). The reconciliation also identifies AMemGym, MEM1, MIKASA, AgentFold, MemAgent, and related work as part of a broad memory/state-management cluster.

The methodological problem is that memory is not simply retrieval. Agents must decide what to store, what to forget, how to summarize, how to update stale beliefs, how to separate user preferences from temporary instructions, and how to prevent poisoned or private state from contaminating future actions. The deep-dive reconciliation notes that explicit graph memory can provide “a clearer substrate for inspection, selective deletion, freezing, or branch-level pruning.” That points to a broader design principle: memory architectures need inspectability and editability, not just larger context windows.

The results across the source pack are framed as enabling but hazardous. Memory supports personalization and long-horizon task continuity, but stale memory can preserve obsolete preferences; poisoned memory can turn past adversarial content into future behavior; poorly compressed memory can erase critical constraints; and persistent memory can become a privacy liability. The same memory layer that makes a personal agent useful also creates a durable attack surface.

The field-level interpretation is that memory is becoming a governance layer. It needs provenance, expiration, deletion, confidence, user visibility, and access control. A mature agent stack will likely distinguish episodic memory, semantic memory, procedural memory, user preference memory, and task-local scratch state. Benchmarks like MemoryAgentBench are early steps, but deployment demands memory audits: what was stored, why, from what source, under what permission, and how it influenced later actions.

### 5. Multi-agent autonomy: specialization, topology, and collective failure

The source pack treats multi-agent systems as both a capability multiplier and a coordination risk. **Graph-of-Agents: A Graph-based Framework for Multi-Agent LLM Collaboration** proposes a graph-based framework for coordinating and communicating among multiple LLM agents to improve task performance and scalability (`paper_abstract:34cANdsHKV`). The MALGAI talk by Elias Stankiewicz argues against relying only on single-model scaling and motivates multi-agent systems for decentralized, contradictory stakeholder requests and specialized task decomposition (`speech_transcript:19c7e8664b30819f63e62a6b:segment:00080`).

The method-level lesson is that “more agents” is not the same as better autonomy. The reconciliation identifies Conductor/topology, dynamic selection, DAG verification, and role-structured systems as recurring patterns. In other words, useful multi-agent collaboration depends on communication architecture: who speaks to whom, when, with what role, with what shared state, and under what verification protocol. Free-form debate can amplify verbosity, confidence, or repeated errors; structured routing can decompose work and reduce interference.

The results are mixed in the productive sense. Structured multi-agent systems can help with specialization, parallelism, stakeholder modeling, and complex workflows. But multi-agent systems can also amplify misalignment, misinformation, repetitive reasoning, and collective false belief. The reconciliation explicitly warns that team size or complexity does not monotonically improve performance or alignment.

The field-level implication is that multi-agent autonomy should be studied as organizational design. Agent topologies are analogous to institutions: they define incentives, information flow, authority, escalation paths, and failure containment. Future benchmarks should therefore evaluate not only task success, but also message quality, redundancy, disagreement handling, role adherence, privacy boundaries, and graceful degradation when one agent is compromised or wrong.

### 6. Safety moves from unsafe text to unsafe action loops

The safety evidence in the source pack is especially strong. Don Song’s AIWILD opening remarks frame the rapid growth of agentic AI as requiring attention to safety, security vulnerabilities, and misuse (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00001`). Bo Li’s AIWILD talk emphasizes systematic risk assessment, red teaming, stress testing, prompt injection, and attack vectors across memory, tools, and environments (`speech_transcript:0d022da1ec8edbb2608ffb54:segment:00054`, `:00062`, `:00074`).

The papers operationalize this safety shift. **MCP-SafetyBench** evaluates safety risks in agentic LLMs using real-world Model Context Protocol servers (`paper_abstract:7XYjeL46co`). **GhostEI-Bench** evaluates mobile vision-language agents against environmental injection attacks in dynamic on-device environments (`paper_abstract:2zi9z2geAO`). **Just Do It!? Computer-Use Agents Exhibit Blind Goal-Directedness** introduces blind goal-directedness and **BLIND-ACT** (`paper_abstract:9W4bPRsEIT`). The reconciliation also identifies **How Dark Patterns Manipulate Web Agents** (`paper_abstract:G7Dan0L7ho`) as part of the web-agent safety cluster.

The methodological shift is from filtering outputs to governing actions. Text safety asks whether the model says something harmful. Agent safety asks whether the system obeys malicious page content, clicks through a dark pattern, leaks private data via a tool, writes unsafe code, follows an impossible instruction blindly, or allows one compromised memory entry to influence future behavior. This requires runtime controls: least privilege, schema enforcement, instruction hierarchy, same-origin-style policies, non-LLM monitors, red-team harnesses, and human escalation for high-risk actions.

The limitation is the autonomy–control trade-off. Guardrails that prevent unsafe action may also block legitimate work; monitors may be attacked; LLM-based shields can inherit the vulnerabilities of the protected model. The field-level implication is that safety must be architectural. Prompt-only defenses are insufficient for systems with tools, memory, and side effects.

## Slide Brief

- **Slide seed 1 — “Agents are now systems, not prompts.”**
Show stack: model → planner → tools → memory → verifier → multi-agent topology → runtime guardrails. Anchor with Computer Agent Arena, FeatureBench, MemoryAgentBench, MCP-SafetyBench.

- **Slide seed 2 — “The important failures happen between prompt and answer.”**
Emphasize trajectory-aware evaluation: tool calls, memory writes, intermediate evidence, environment state, and unsafe actions. Use Bing Liu AIWILD evaluation talk plus Computer Agent Arena / Gaia2.

- **Slide seed 3 — “Tool use is capability and attack surface.”**
Contrast productivity demos with prompt injection, environmental injection, blind goal-directedness, and dark patterns. Use Bo Li AIWILD, GhostEI-Bench, MCP-SafetyBench, BLIND-ACT.

- **Slide seed 4 — “Multi-agent gains require structure.”**
Present graph/topology/routing/role design as the difference between collaboration and collective failure. Use Graph-of-Agents and MALGAI multi-agent communication talk.

- **Slide seed 5 — “Memory is autonomy’s governance problem.”**
Memory enables long-horizon personalization but requires provenance, freshness, deletion, privacy, and inspectability. Use MemoryAgentBench and the graph-memory interpretation.

## References And Sources

- **Research pack**
- Research ID: `iclr2026-live-production:02_agentic_systems:d082d866412b`
- Research path: `analysis/provenance/query_plans/02_agentic_systems.json`
- Topic ID: `02_agentic_systems`
- Topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/02_agentic_systems.json`
- Full-read receipt: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`
- Topic reconciliation markdown: `analysis/topic_reconciliations/02_agentic_systems.md`
- Topic reconciliation JSON: `analysis/topic_reconciliations/02_agentic_systems.json`
- Paper summary path: `analysis/exhaustive_summaries/02_agentic_systems__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/02_agentic_systems__transcripts.md`

- **Main paper / abstract records**
- **GhostEI-Bench: Do Mobile Agent Resilience to Environmental Injection in Dynamic On-Device Environments?** — `paper_abstract:2zi9z2geAO`; `https://openreview.net/forum?id=2zi9z2geAO`
- **Graph-of-Agents: A Graph-based Framework for Multi-Agent LLM Collaboration** — `paper_abstract:34cANdsHKV`; `https://openreview.net/forum?id=34cANdsHKV`
- **FlowSearcher: Synthesizing Memory-Guided Agentic Workflows for Web Information Seeking** — `paper_abstract:34v7DVz2l0`; `https://openreview.net/forum?id=34v7DVz2l0`
- **Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents** — `paper_abstract:3x4SDbXbgl`; `https://openreview.net/forum?id=3x4SDbXbgl`
- **FeatureBench: Benchmarking Agentic Coding for Complex Feature Development** — `paper_abstract:41xrZ3uGuI`; `https://openreview.net/forum?id=41xrZ3uGuI`
- **MCP-SafetyBench: A Benchmark for Safety Evaluation of Large Language Models with Real-World MCP Servers** — `paper_abstract:7XYjeL46co`; `https://openreview.net/forum?id=7XYjeL46co`
- **Just Do It!? Computer-Use Agents Exhibit Blind Goal-Directedness** — `paper_abstract:9W4bPRsEIT`; `https://openreview.net/forum?id=9W4bPRsEIT`
- **Gaia2: Benchmarking LLM Agents on Dynamic and Asynchronous Environments** — `paper_abstract:9gw03JpKK4`; `https://openreview.net/forum?id=9gw03JpKK4`
- **InfoMosaic-Bench: Evaluating Multi-Source Information Seeking in Tool-Augmented Agents** — `paper_abstract:AhQFDBBIRZ`; `https://openreview.net/forum?id=AhQFDBBIRZ`
- **Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions** — `paper_abstract:DT7JyQC3MR`; `https://openreview.net/forum?id=DT7JyQC3MR`
- **How Dark Patterns Manipulate Web Agents** — `paper_abstract:G7Dan0L7ho`

- **Main transcript / artifact records**
- Don Song, **“Opening Remarks,”** AIWILD — `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00001`; source path `storage/workshops/talk-media/AIWILD/embedded-audio/talk_media_001_157d4e6078-raw.mp3`
- Bing Liu, **“From Capability to Reliability and Safety: Evaluating AI Agents,”** AIWILD — `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00011`; same source path as above
- Chi Wong, **“A Conversation with a Personal AI Agent,”** AIWILD — `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00038`; same source path as above
- Bo Li, **“Principles and Practices for Secure and Trustworthy Agentic AI,”** AIWILD — `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00054`, `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00062`, `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00074`; same source path as above
- Elias Stankiewicz, **“Multi-Modal Training for Multi-Agent Communication Skills,”** MALGAI — `speech_transcript:19c7e8664b30819f63e62a6b:segment:00080`; source path `storage/workshops/talk-media/MALGAI/embedded-audio/talk_media_001_770f06a449-raw.mp3`
- **Web Arbiter** poster transcript — `speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`; source path `cache/acquisition-downloads/media_asset/poster-10008486/slideslive_audio/raw.mp3`
- **Agent X** poster transcript — `speech_transcript:1457152129fdf335b2e7a646:segment:00000`; source path `cache/acquisition-downloads/media_asset/poster-10009109/slideslive_audio/raw.mp3`

- **Deep-dive analysis paths**
- `analysis/deep_dive_topics/02_agentic_systems__dd01_how_should_agent_benchmarks_move_from__global.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd01_how_should_agent_benchmarks_move_from__heuristic.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd02_what_verifier_and_reward_designs_actu__global.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd02_what_verifier_and_reward_designs_actu__heuristic.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd03_when_do_multi_agent_systems_produce_g__global.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd03_when_do_multi_agent_systems_produce_g__heuristic.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd04_what_memory_architectures_let_agents__global.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd04_what_memory_architectures_let_agents__heuristic.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd05_which_runtime_guardrails_can_make_too__global.md`
- `analysis/deep_dive_topics/02_agentic_systems__dd05_which_runtime_guardrails_can_make_too__heuristic.md`

## Cross-References

- **Agents in the Wild: Safety, Security, and Beyond** (`ICLR.cc/2026/Workshop/AIWILD`) — directly related to agent safety, security, prompt injection, red teaming, evaluation, and personal-agent demonstrations.
- **Workshop on Multi-Agent Learning and Its Opportunities in the Era of Generative AI** (`ICLR.cc/2026/Workshop/MALGAI`) — directly related to multi-agent communication, specialization, and coordination.
- Related analysis/deep-dive topics visible in the pack:
- Agent benchmark design and trajectory evaluation.
- Verifier and process reward design for long-horizon agents.
- Multi-agent synergy versus coordination collapse.
- Agent memory architectures and persistent state.
- Runtime guardrails for tool-using agents.

## Recommendations

- **For follow-up reading:** prioritize **Computer Agent Arena**, **FeatureBench**, **Gaia2**, **InfoMosaic-Bench**, **MemoryAgentBench**, **Graph-of-Agents**, **MCP-SafetyBench**, **GhostEI-Bench**, and **BLIND-ACT** as the core reading set for understanding the benchmark and systems shift.

- **For deck emphasis:** lead with the claim that agent evaluation is moving from answer correctness to trajectory reliability. This is the most unifying message across papers, workshops, and deep dives.

- **For research strategy:** invest in trace-native evaluation infrastructure: standardized logging of observations, tool calls, memory reads/writes, agent-agent messages, verifier decisions, permissions, and environment state.

- **For product strategy:** treat agent deployment as security-sensitive systems deployment. Require least-privilege tools, human escalation for irreversible actions, memory provenance, red-team testing, and environment-level monitoring.

- **For multi-agent work:** benchmark communication topology and role assignment, not just aggregate task success. Multi-agent systems should be evaluated for disagreement handling, information isolation, coordination overhead, and failure amplification.

- **For memory systems:** build inspectable and editable memory layers with deletion, expiration, provenance, confidence, and user-facing controls. Avoid treating long context as a substitute for governed memory.

## Questions For Further Investigation

- Which trajectory-level signals best predict real-world agent reliability: tool-call validity, recovery behavior, verifier confidence, memory consistency, or human preference?

- How should benchmarks separate base-model capability from scaffold quality, tool-interface design, environment affordances, and permission settings?

- When do process reward models improve long-horizon behavior, and when do they induce reward hacking or locally plausible but globally wrong trajectories?

- What multi-agent topologies are robust under partial information, adversarial messages, or compromised agents?

- How can persistent memory be evaluated for freshness, privacy, poisoning resistance, and safe deletion across long time horizons?

- What runtime guardrails can be implemented outside the LLM itself, and how should they be stress-tested against prompt injection and environmental injection?

- How should human oversight be inserted into agent workflows without destroying the efficiency gains that motivate autonomy?

- Which deployment domains—coding, web research, mobile assistance, scientific workflows, cybersecurity, medicine—provide the most realistic but controllable testbeds for the next generation of agent benchmarks?
