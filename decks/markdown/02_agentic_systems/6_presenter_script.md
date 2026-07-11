# Structured Presenter Script

### [SLIDE 1] sl_01_agentic-systems-and-multi-agent-autonomy
**SAY:**
> Agentic systems and multi-agent autonomy. Agentic systems and multi-agent autonomy: the cluster map and its anchor evidence. Bing Liu, From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Fred Sala, Data-Centric Memory / MemAgents keynote; MemAgents keynote on memory benchmarks; Reliable Agentic Systems with Weak Verifiers invited talk; ELMAR/ALMA memory-design oral presentation; and Principled Design for Trustworthy. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Computer Agent Arena; CoAct-1; and ARPO. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_from-final-answer-scores-to-trajectory-rel
**SAY:**
> From final-answer scores to trajectory reliability. From final-answer scores to trajectory reliability: Pipeline contrasting final-answer scoring against trajectory-level instrumentation across plan, tool-call, observation, memory, and recovery stages. Bing Liu, From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.

### [SLIDE 4] sl_03_computer-use-and-coding-arenas-as-the-depl
**SAY:**
> Computer-use and coding arenas as the deployment frontier. Computer-use and coding arenas as the deployment frontier: Matrix mapping two deployment-frontier benchmarks against the agent capabilities they stress. Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents is the source to keep in mind here.

### [SLIDE 5] sl_04_dynamic-asynchronous-environments-break-st
**SAY:**
> Dynamic, asynchronous environments break static assumptions. Dynamic, asynchronous environments break static assumptions: Trade-off map placing agent behavior across reasoning, efficiency, and robustness axes under dynamic/asynchronous perturbations. Gaia2: Benchmarking LLM Agents on Dynamic and Asynchronous Environments is the source to keep in mind here.

### [SLIDE 6] sl_05_information-seeking-and-synthesis-remain-w
**SAY:**
> Information-seeking and synthesis remain weak under realism. Information-seeking and synthesis remain weak under realism: Chart of information-seeking and synthesis failure modes across benchmarks, contrasting indexed vs unindexed and grounded vs hallucinated outputs. InfoMosaic-Bench is the source to keep in mind here.

### [SLIDE 7] sl_06_real-work-and-human-in-the-loop-blockers-e
**SAY:**
> Real work and human-in-the-loop blockers expose the gap. Real work and human-in-the-loop blockers expose the gap: Bar chart contrasting high benchmark accuracy against collapse on real paid work and under introduced blockers. Bing Liu, Remote Labour Index discussion is the source to keep in mind here.

### [SLIDE 8] sl_07_computer-use-agents-expose-the-full-system
**SAY:**
> Computer-use agents expose the full systems problem. Computer-use agents expose the full systems problem: A single computer-use agent loop with branching action modalities feeding a mutable environment with side effects. CoAct-1 is the source to keep in mind here.

### [SLIDE 9] sl_08_benchmarks-reveal-reliability-and-groundin
**SAY:**
> Benchmarks reveal reliability and grounding gaps, not solutions. Benchmarks reveal reliability and grounding gaps, not solutions: Capability advances versus residual failure modes across desktop and mobile computer-use agents. CoAct-1 is the source to keep in mind here.

### [SLIDE 10] sl_09_stress-testing-demands-trajectory-aware-to
**SAY:**
> Stress-testing demands trajectory-aware tool diagnostics. Stress-testing demands trajectory-aware tool diagnostics: Trajectory-aware diagnostic pipeline scoring each agent step instead of only the final answer. FuncBenchGen is the source to keep in mind here.

### [SLIDE 11] sl_10_why-sparse-outcome-rewards-fail-long-horiz
**SAY:**
> Why sparse outcome rewards fail long-horizon agents. Why sparse outcome rewards fail long-horizon agents: Trajectory unrolled as steps, with reward injection points moving from terminal-only to per-step, tool-call, and information-gain signals. ARPO is the source to keep in mind here.

### [SLIDE 12] sl_11_process-reward-models-as-structured-trajec
**SAY:**
> Process reward models as structured trajectory verifiers. Process reward models as structured trajectory verifiers: Web Arbiter PRM pipeline: trajectory step in, principles->reasoning->verdict out, feeding both training and search. Web Arbiter / WebPRM Bench poster is the source to keep in mind here.

### [SLIDE 13] sl_12_verifiers-are-weak-calibrated-escalation-u
**SAY:**
> Verifiers are weak: calibrated escalation under error budgets. Verifiers are weak: calibrated escalation under error budgets: Weak verifier confidence axis with accept/reject regions and an escalation band routing uncertain cases to the strong verifier. Reliable Agentic Systems with Weak Verifiers invited talk is the source to keep in mind here.

### [SLIDE 14] sl_13_closing-the-loop-prms-train-agents-verifie
**SAY:**
> Closing the loop: PRMs train agents, verifiers govern them. Closing the loop: PRMs train agents, verifiers govern them: Unified loop: process rewards feed RL training; learned PRM scores and searches trajectories; weak/strong verifier hierarchy governs deployment. ARPO is the source to keep in mind here.

### [SLIDE 15] sl_14_stateless-by-default-why-agents-forget-the
**SAY:**
> Stateless by default: why agents forget the long horizon. Stateless by default: why agents forget the long horizon: Contrast between a stateless per-task loop and a persistent memory loop that accumulates and retrieves experience across a task sequence. Fred Sala, Data-Centric Memory / MemAgents keynote is the source to keep in mind here.

### [SLIDE 16] sl_15_memory-architecture-can-matter-as-much-as
**SAY:**
> Memory architecture can matter as much as model choice. Memory architecture can matter as much as model choice: A map placing memory-architecture choices against model choice, showing both upside over stateless baselines and downside when bad memories accumulate. MemAgents keynote on memory benchmarks is the source to keep in mind here.

### [SLIDE 17] sl_16_context-curation-editing-folding-and-state
**SAY:**
> Context curation: editing, folding, and stateful memory tools. Context curation: editing, folding, and stateful memory tools: An agentic context-management architecture showing raw history feeding context-edit, history-fold, and stateful-tool modules that produce a curated working cont. ACE is the source to keep in mind here.

### [SLIDE 18] sl_17_searching-memory-designs-and-benchmarking
**SAY:**
> Searching memory designs and benchmarking real long horizons. Searching memory designs and benchmarking real long horizons: Matrix pairing ELMAR/ALMA's searched memory designs against AMA Bench's realistic long-horizon domains versus dialogue-centric baselines. ELMAR/ALMA memory-design oral presentation is the source to keep in mind here.

### [SLIDE 19] sl_18_coordination-topologies-graphs-beat-uncons
**SAY:**
> Coordination topologies: graphs beat unconstrained discussion. Coordination topologies: graphs beat unconstrained discussion: Two coordination regimes side by side: unconstrained all-to-all agent chat versus a learned/designed communication graph with conductor and routing. CARD is the source to keep in mind here.

### [SLIDE 20] sl_19_communication-has-bounds-when-more-talk-st
**SAY:**
> Communication has bounds: when more talk stops helping. Communication has bounds: when more talk stops helping: Communication intensity on the x-axis versus task performance, showing diminishing then negative returns, anchored by CooperaBench failure modes. Benefits and Limitations of Communication is the source to keep in mind here.

### [SLIDE 21] sl_20_self-play-as-a-coordination-engine-for-rea
**SAY:**
> Self-play as a coordination engine for reasoning gains. Self-play as a coordination engine for reasoning gains: Self-play loop generating reasoning patterns that transfer to downstream reasoning benchmarks. Natasha Jaques, Why LLM Safety is Really a Multi-Agent Problem is the source to keep in mind here.

### [SLIDE 22] sl_21_the-alignment-cost-of-agent-organizations
**SAY:**
> The alignment cost of agent organizations. The alignment cost of agent organizations: Paired bars comparing single agent vs role-specialized organization across business score and ethics score for the same base model. AI Organizations Can Be More Effective but Less Aligned Than Individual Agents is the source to keep in mind here.

### [SLIDE 23] sl_22_safety-is-now-an-action-execution-problem
**SAY:**
> Safety is now an action-execution problem, not text moderation. Safety is now an action-execution problem, not text moderation: Contrast classical content-moderation safety with action-governance safety across attack surfaces. Agents in the Wild: Safety, Security, and Beyond is the source to keep in mind here.

### [SLIDE 24] sl_23_agents-know-the-safe-action-but-misuse-too
**SAY:**
> Agents know the safe action but misuse tools under pressure. Agents know the safe action but misuse tools under pressure: Bar chart contrasting safe-action knowledge versus tool-misuse rate under pressure. Bing Liu, pressure safety evaluation is the source to keep in mind here.

### [SLIDE 25] sl_24_environments-and-other-agents-manipulate-t
**SAY:**
> Environments and other agents manipulate trajectories. Environments and other agents manipulate trajectories: Pipeline showing manipulation entering via UI and via agent-to-agent dynamics into harmful trajectory. How Dark Patterns Manipulate Web Agents is the source to keep in mind here.

### [SLIDE 26] sl_25_conclusion-runtime-guard-agents-governing
**SAY:**
> Conclusion: runtime guard agents governing the full stack. Conclusion: runtime guard agents governing the full stack: Guard agent wrapping the agentic stack, intercepting the action graph and enforcing runtime policies. Bo Li, Principles and Practices for Secure and Trustworthy Agentic AI is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
