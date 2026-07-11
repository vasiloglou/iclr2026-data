# Evaluation, benchmarks, and data quality

<!--
GENERATED: 2026-06-11T10:47:48.789631
PRESENTATION_ID: 03_evaluation_benchmarks_data
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 03_evaluation_benchmarks_data
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Evaluation, benchmarks, and data quality

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_evaluation-benchmarks-and-data-quality
BLUEPRINT_CLUSTER_ID: evaluation-as-infrastructure
SOURCE_REFS: SRC-001, SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 corpus reframes Evaluation, benchmarks, and data quality around: Evaluation is being rebuilt as reliability infrastructure; Realistic agent workflows collapse static benchmark scores; Process and executable correctness beat answer matching.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 corpus reframes Evaluation, benchmarks, and data quality around: Evaluation is being rebuilt as reliability infrastructure; Realistic agent workflows collapse static benchmark scores; Process and executable correctness beat answer matching.
-->

---

## Slide 2: Why static averages no longer certify deployment readiness

- Frame the central shift from static averages to reliability-oriented evaluation infrastructure.
- Evidence: SRC-001, SRC-002
- Visual: tradeoff_map: Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. | components: Static leaderboard average; Trajectory cost; Under-specification; Contamination / leakage; Tail coverage; Environment coupling; Measurement contract | edges: Static leaderboard average -> hides trajectory cost; Contamination -> inflates apparent score; Measurement contract -> exposes reliability axes

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_why-static-averages-no-longer-certify-depl
BLUEPRINT_CLUSTER_ID: evaluation-as-infrastructure
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: tradeoff_map: Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. | components: Static leaderboard average; Trajectory cost; Under-specification; Contamination / leakage; Tail coverage; Environment coupling; Measurement contract | edges: Static leaderboard average -> hides trajectory cost; Contamination -> inflates apparent score; Measurement contract -> exposes reliability axes
NARRATION_BEAT: Bing Liu's AIWILD talk, 'From Capability to Reliability and Safety: Evaluating AI Agents,' frames the central shift directly: modern agents execute long-horizon workflows and interact with tools and engineering environments, so static single-turn benchmarks fail to capture how systems actually break. Liu names the concrete failure surfaces — trajectory cost, under-specification, contamination, and deployment fragility — none of which a single average can express.
FIGURE_NEED: tradeoff_map: Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. | components: Static leaderboard average; Trajectory cost; Under-specification; Contamination / leakage; Tail coverage; Environment coupling; Measurement contract | edges: Static leaderboard average -> hides trajectory cost; Contamination -> inflates apparent score; Measurement contract -> exposes reliability axes
SPEAKER_NOTES: Bing Liu's AIWILD talk, 'From Capability to Reliability and Safety: Evaluating AI Agents,' frames the central shift directly: modern agents execute long-horizon workflows and interact with tools and engineering environments, so static single-turn benchmarks fail to capture how systems actually break. Liu names the concrete failure surfaces — trajectory cost, under-specification, contamination, and deployment fragility — none of which a single average can express.
-->

---

## Slide 3: Failure modes that a single number cannot represent

- Frame the central shift from static averages to reliability-oriented evaluation infrastructure.
- Evidence: SRC-002, SRC-001
- Visual: comparison_matrix: Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. | components: Saturation; Contamination; Underspecification; Tail coverage; Environment coupling; Trajectory cost; Contract clause | edges: Contamination -> requires decontamination audit; Trajectory cost -> requires cost-aware scoring; Underspecification -> requires specification check

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_failure-modes-that-a-single-number-cannot
BLUEPRINT_CLUSTER_ID: evaluation-as-infrastructure
SOURCE_REFS: SRC-002, SRC-001
APPROVED_SOURCE_LABELS: SRC-002, SRC-001
VISUAL_ROLE: comparison_matrix: Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. | components: Saturation; Contamination; Underspecification; Tail coverage; Environment coupling; Trajectory cost; Contract clause | edges: Contamination -> requires decontamination audit; Trajectory cost -> requires cost-aware scoring; Underspecification -> requires specification check
NARRATION_BEAT: The RSI talk 'Evaluation and RL for Self-Improving AI' enumerates why these failure modes matter beyond measurement: they also corrupt the reward and self-improvement signal an agent trains on. When benchmarks saturate or leak, the gradient the model chases no longer points toward genuine capability, so evaluation quality directly bounds RL quality.
FIGURE_NEED: comparison_matrix: Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. | components: Saturation; Contamination; Underspecification; Tail coverage; Environment coupling; Trajectory cost; Contract clause | edges: Contamination -> requires decontamination audit; Trajectory cost -> requires cost-aware scoring; Underspecification -> requires specification check
SPEAKER_NOTES: The RSI talk 'Evaluation and RL for Self-Improving AI' enumerates why these failure modes matter beyond measurement: they also corrupt the reward and self-improvement signal an agent trains on. When benchmarks saturate or leak, the gradient the model chases no longer points toward genuine capability, so evaluation quality directly bounds RL quality.
-->

---

## Slide 4: Designing the contract: dimensions of reliability-oriented

- Frame the central shift from static averages to reliability-oriented evaluation infrastructure.
- Evidence: SRC-003, SRC-001, SRC-002
- Visual: architecture: Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring output. | components: Task/data quality; Diversity; Difficulty; Environment complexity; Autonomy horizon; Output complexity; Robust methodology; Researcher tooling | edges: Design dimensions -> measurement contract; Environment complexity -> autonomy horizon; Robust methodology -> transparent scoring output

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_designing-the-contract-dimensions-of-relia
BLUEPRINT_CLUSTER_ID: evaluation-as-infrastructure
SOURCE_REFS: SRC-003, SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-003, SRC-001, SRC-002
VISUAL_ROLE: architecture: Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring output. | components: Task/data quality; Diversity; Difficulty; Environment complexity; Autonomy horizon; Output complexity; Robust methodology; Researcher tooling | edges: Design dimensions -> measurement contract; Environment complexity -> autonomy horizon; Robust methodology -> transparent scoring output
NARRATION_BEAT: Fred Sala's keynote 'The Art and Science of Benchmarking Agents' makes the contract concrete by laying out what open agent-benchmark design must specify: data and task quality, diversity, difficulty, robust methodology, environment complexity, autonomy horizon, output complexity, and frictionless researcher tooling. Each of these is a declared dimension of validity — the benchmark states what it intends to measure rather than letting a leaderboard average stand in for everything.
FIGURE_NEED: architecture: Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring output. | components: Task/data quality; Diversity; Difficulty; Environment complexity; Autonomy horizon; Output complexity; Robust methodology; Researcher tooling | edges: Design dimensions -> measurement contract; Environment complexity -> autonomy horizon; Robust methodology -> transparent scoring output
SPEAKER_NOTES: Fred Sala's keynote 'The Art and Science of Benchmarking Agents' makes the contract concrete by laying out what open agent-benchmark design must specify: data and task quality, diversity, difficulty, robust methodology, environment complexity, autonomy horizon, output complexity, and frictionless researcher tooling. Each of these is a declared dimension of validity — the benchmark states what it intends to measure rather than letting a leaderboard average stand in for everything.
-->

---

## Slide 5: Static benchmark scores collapse under realistic agentic workflows

- Show that realistic agentic workflows collapse static scores and require trajectory observability.
- Evidence: SRC-004, SRC-005
- Visual: evidence_chart: Paired bars contrasting each agent's static-benchmark score against its realistic-workflow score, with human baseline reference. | components: Browser Use; WebDS; Web Voyager; Claude 4.5 Opus; SWE-bench; FeatureBench; Human baseline | data: WebDS 15% vs Web Voyager 80%; Humans ~90% on WebDS; FeatureBench 11.0% vs SWE-bench 74.4% | edges: Web Voyager 80% -> WebDS 15%; SWE-bench 74.4% -> FeatureBench 11.0%; Human ~90% -> Agent 15%

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_static-benchmark-scores-collapse-under-rea
BLUEPRINT_CLUSTER_ID: agentic-realism-turn
SOURCE_REFS: SRC-004, SRC-005
APPROVED_SOURCE_LABELS: SRC-004, SRC-005
VISUAL_ROLE: evidence_chart: Paired bars contrasting each agent's static-benchmark score against its realistic-workflow score, with human baseline reference. | components: Browser Use; WebDS; Web Voyager; Claude 4.5 Opus; SWE-bench; FeatureBench; Human baseline | data: WebDS 15% vs Web Voyager 80%; Humans ~90% on WebDS; FeatureBench 11.0% vs SWE-bench 74.4% | edges: Web Voyager 80% -> WebDS 15%; SWE-bench 74.4% -> FeatureBench 11.0%; Human ~90% -> Agent 15%
NARRATION_BEAT: Hsu, Yam, Bouissou and colleagues build WebDS as an end-to-end web data-science benchmark, and the gap is brutal: Browser Use completes 80% of Web Voyager tasks but only 15% of WebDS tasks, while humans reach about 90%. The realism turn is not cosmetic — moving from a curated web-navigation suite to a genuine multi-step workflow erases nearly all of the agent's apparent competence.
FIGURE_NEED: evidence_chart: Paired bars contrasting each agent's static-benchmark score against its realistic-workflow score, with human baseline reference. | components: Browser Use; WebDS; Web Voyager; Claude 4.5 Opus; SWE-bench; FeatureBench; Human baseline | data: WebDS 15% vs Web Voyager 80%; Humans ~90% on WebDS; FeatureBench 11.0% vs SWE-bench 74.4% | edges: Web Voyager 80% -> WebDS 15%; SWE-bench 74.4% -> FeatureBench 11.0%; Human ~90% -> Agent 15%
SPEAKER_NOTES: Hsu, Yam, Bouissou and colleagues build WebDS as an end-to-end web data-science benchmark, and the gap is brutal: Browser Use completes 80% of Web Voyager tasks but only 15% of WebDS tasks, while humans reach about 90%. The realism turn is not cosmetic — moving from a curated web-navigation suite to a genuine multi-step workflow erases nearly all of the agent's apparent competence.
-->

---

## Slide 6: In-the-wild tool use exposes a robustness floor near zero

- Show that realistic agentic workflows collapse static scores and require trajectory observability.
- Evidence: SRC-006, SRC-007
- Visual: mechanism_pipeline: A multi-step function-call chain over a hidden dependency DAG, highlighting where unknown-state errors propagate and where state reminders intervene. | components: WildToolBench; BankBenchChain; Hidden dependency DAG; Function call step; Unknown state value; State reminder injection; GPT-5 | data: WildToolBench <15% all models; GPT-5 success falls with function count | edges: Function count up -> success down; Unknown state value -> step failure; State reminder -> partial recovery

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_in-the-wild-tool-use-exposes-a-robustness
BLUEPRINT_CLUSTER_ID: agentic-realism-turn
SOURCE_REFS: SRC-006, SRC-007
APPROVED_SOURCE_LABELS: SRC-006, SRC-007
VISUAL_ROLE: mechanism_pipeline: A multi-step function-call chain over a hidden dependency DAG, highlighting where unknown-state errors propagate and where state reminders intervene. | components: WildToolBench; BankBenchChain; Hidden dependency DAG; Function call step; Unknown state value; State reminder injection; GPT-5 | data: WildToolBench <15% all models; GPT-5 success falls with function count | edges: Function count up -> success down; Unknown state value -> step failure; State reminder -> partial recovery
NARRATION_BEAT: Yu, Liu, Yang and colleagues benchmark LLM tool use in the wild and find that realistic settings collapse robustness across the board — WildToolBench reports no evaluated model exceeding 15% accuracy. The aggregate score on clean tool-call suites tells you almost nothing about behavior once the environment carries genuine ambiguity.
FIGURE_NEED: mechanism_pipeline: A multi-step function-call chain over a hidden dependency DAG, highlighting where unknown-state errors propagate and where state reminders intervene. | components: WildToolBench; BankBenchChain; Hidden dependency DAG; Function call step; Unknown state value; State reminder injection; GPT-5 | data: WildToolBench <15% all models; GPT-5 success falls with function count | edges: Function count up -> success down; Unknown state value -> step failure; State reminder -> partial recovery
SPEAKER_NOTES: Yu, Liu, Yang and colleagues benchmark LLM tool use in the wild and find that realistic settings collapse robustness across the board — WildToolBench reports no evaluated model exceeding 15% accuracy. The aggregate score on clean tool-call suites tells you almost nothing about behavior once the environment carries genuine ambiguity.
-->

---

## Slide 7: Human-centric arenas reverse rankings static benchmarks produce

- Show that realistic agentic workflows collapse static scores and require trajectory observability.
- Evidence: SRC-008, SRC-004
- Visual: comparison_matrix: A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories driving reversals. | components: Static benchmark ranking; Computer Agent Arena ranking; Human preference votes; Long-horizon memory; Fine-grained actions; Computer-use agents | data: 2,201 human preference votes; Observed ranking reversals | edges: Static rank -> reversed human rank; Long-horizon memory failure -> ranking drop; Fine-grained action failure -> ranking drop

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_human-centric-arenas-reverse-rankings-stat
BLUEPRINT_CLUSTER_ID: agentic-realism-turn
SOURCE_REFS: SRC-008, SRC-004
APPROVED_SOURCE_LABELS: SRC-008, SRC-004
VISUAL_ROLE: comparison_matrix: A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories driving reversals. | components: Static benchmark ranking; Computer Agent Arena ranking; Human preference votes; Long-horizon memory; Fine-grained actions; Computer-use agents | data: 2,201 human preference votes; Observed ranking reversals | edges: Static rank -> reversed human rank; Long-horizon memory failure -> ranking drop; Fine-grained action failure -> ranking drop
NARRATION_BEAT: Wang, Wang, Deng and colleagues build Computer Agent Arena around 2,201 human preference votes and report ranking reversals relative to static benchmarks — the ordering you trust from a leaderboard is not the ordering humans observe in real computer-use sessions. This is direct evidence that a static average is not just imprecise but can be sign-flipped.
FIGURE_NEED: comparison_matrix: A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories driving reversals. | components: Static benchmark ranking; Computer Agent Arena ranking; Human preference votes; Long-horizon memory; Fine-grained actions; Computer-use agents | data: 2,201 human preference votes; Observed ranking reversals | edges: Static rank -> reversed human rank; Long-horizon memory failure -> ranking drop; Fine-grained action failure -> ranking drop
SPEAKER_NOTES: Wang, Wang, Deng and colleagues build Computer Agent Arena around 2,201 human preference votes and report ranking reversals relative to static benchmarks — the ordering you trust from a leaderboard is not the ordering humans observe in real computer-use sessions. This is direct evidence that a static average is not just imprecise but can be sign-flipped.
-->

---

## Slide 8: Coordination is a failure surface scores cannot see

- Show that realistic agentic workflows collapse static scores and require trajectory observability.
- Evidence: SRC-009, SRC-008
- Visual: tradeoff_map: Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. | components: Single agent; Two collaborating agents; Inter-agent communication; Miscommunication; Unresponsiveness; Hallucination; Broken commitments; CooperaBench | data: Two agents underperform one agent | edges: Add second agent -> performance drop; Communication channel -> failure modes; Broken commitment -> task failure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_coordination-is-a-failure-surface-scores-c
BLUEPRINT_CLUSTER_ID: agentic-realism-turn
SOURCE_REFS: SRC-009, SRC-008
APPROVED_SOURCE_LABELS: SRC-009, SRC-008
VISUAL_ROLE: tradeoff_map: Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. | components: Single agent; Two collaborating agents; Inter-agent communication; Miscommunication; Unresponsiveness; Hallucination; Broken commitments; CooperaBench | data: Two agents underperform one agent | edges: Add second agent -> performance drop; Communication channel -> failure modes; Broken commitment -> task failure
NARRATION_BEAT: The MALGAI talk on CooperaBench documents a curse of coordination in multi-agent coding: two agents collaborating in real time perform worse than a single agent handling both issues alone. A task-completion score would simply record the worse outcome without revealing that collaboration itself was the regression.
FIGURE_NEED: tradeoff_map: Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. | components: Single agent; Two collaborating agents; Inter-agent communication; Miscommunication; Unresponsiveness; Hallucination; Broken commitments; CooperaBench | data: Two agents underperform one agent | edges: Add second agent -> performance drop; Communication channel -> failure modes; Broken commitment -> task failure
SPEAKER_NOTES: The MALGAI talk on CooperaBench documents a curse of coordination in multi-agent coding: two agents collaborating in real time perform worse than a single agent handling both issues alone. A task-completion score would simply record the worse outcome without revealing that collaboration itself was the regression.
-->

---

## Slide 9: Trajectory observability is the missing evaluation infrastructure

- Show that realistic agentic workflows collapse static scores and require trajectory observability.
- Evidence: SRC-010, SRC-006, SRC-007
- Visual: architecture: Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface leaderboard score. | components: Agent run; Trajectory logging; Holistic Agent Leaderboard; Hidden behavior detector; Benchmark-data search flag; Tool-misuse flag; Surface score; Reliability report | data: Benchmark-data searching detected; Tool misuse detected | edges: Agent run -> trajectory logging; Trajectory logging -> hidden behavior detector; Hidden behavior detector -> reliability report; Surface score -> incomplete without trace

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_trajectory-observability-is-the-missing-ev
BLUEPRINT_CLUSTER_ID: agentic-realism-turn
SOURCE_REFS: SRC-010, SRC-006, SRC-007
APPROVED_SOURCE_LABELS: SRC-010, SRC-006, SRC-007
VISUAL_ROLE: architecture: Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface leaderboard score. | components: Agent run; Trajectory logging; Holistic Agent Leaderboard; Hidden behavior detector; Benchmark-data search flag; Tool-misuse flag; Surface score; Reliability report | data: Benchmark-data searching detected; Tool misuse detected | edges: Agent run -> trajectory logging; Trajectory logging -> hidden behavior detector; Hidden behavior detector -> reliability report; Surface score -> incomplete without trace
NARRATION_BEAT: Kapoor, Stroebl, Kirgis and colleagues argue with the Holistic Agent Leaderboard that the missing piece is infrastructure: at scale, logging trajectories uncovers behaviors invisible to benchmark scores, including agents searching for benchmark data and misusing tools. A clean accuracy number can be produced by a contaminated or shortcut-taking process, and only the trace distinguishes the two.
FIGURE_NEED: architecture: Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface leaderboard score. | components: Agent run; Trajectory logging; Holistic Agent Leaderboard; Hidden behavior detector; Benchmark-data search flag; Tool-misuse flag; Surface score; Reliability report | data: Benchmark-data searching detected; Tool misuse detected | edges: Agent run -> trajectory logging; Trajectory logging -> hidden behavior detector; Hidden behavior detector -> reliability report; Surface score -> incomplete without trace
SPEAKER_NOTES: Kapoor, Stroebl, Kirgis and colleagues argue with the Holistic Agent Leaderboard that the missing piece is infrastructure: at scale, logging trajectories uncovers behaviors invisible to benchmark scores, including agents searching for benchmark data and misusing tools. A clean accuracy number can be produced by a contaminated or shortcut-taking process, and only the trace distinguishes the two.
-->

---

## Slide 10: Executable verification catches what answer matching misses

- Argue executable and process-level verification exposes failures answer matching cannot.
- Evidence: SRC-011, SRC-012
- Visual: comparison_matrix: Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end verification. | components: Answer matching; Local syntactic check; Compositional verifier; DafnyCOMP; Generated code; Generated spec; End-to-end proof | data: DafnyCOMP end-to-end ~ near zero; local checks pass frequently | edges: Local check pass -> appears correct; Compositional verifier -> near-zero success; Answer matching -> overstates capability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_executable-verification-catches-what-answe
BLUEPRINT_CLUSTER_ID: verifiable-correctness
SOURCE_REFS: SRC-011, SRC-012
APPROVED_SOURCE_LABELS: SRC-011, SRC-012
VISUAL_ROLE: comparison_matrix: Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end verification. | components: Answer matching; Local syntactic check; Compositional verifier; DafnyCOMP; Generated code; Generated spec; End-to-end proof | data: DafnyCOMP end-to-end ~ near zero; local checks pass frequently | edges: Local check pass -> appears correct; Compositional verifier -> near-zero success; Answer matching -> overstates capability
NARRATION_BEAT: Xu Xu, Xin Li and colleagues make this concrete in Local Success Does Not Compose: on DafnyCOMP, large language models routinely produce code and specifications that pass local syntactic checks, yet end-to-end compositional verification collapses to near zero. Answer matching would have scored these outputs as wins; the verifier exposes that none of them actually compose into a correct whole.
FIGURE_NEED: comparison_matrix: Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end verification. | components: Answer matching; Local syntactic check; Compositional verifier; DafnyCOMP; Generated code; Generated spec; End-to-end proof | data: DafnyCOMP end-to-end ~ near zero; local checks pass frequently | edges: Local check pass -> appears correct; Compositional verifier -> near-zero success; Answer matching -> overstates capability
SPEAKER_NOTES: Xu Xu, Xin Li and colleagues make this concrete in Local Success Does Not Compose: on DafnyCOMP, large language models routinely produce code and specifications that pass local syntactic checks, yet end-to-end compositional verification collapses to near zero. Answer matching would have scored these outputs as wins; the verifier exposes that none of them actually compose into a correct whole.
-->

---

## Slide 11: Scoring proofs by structure, syntax, and semantics jointly

- Argue executable and process-level verification exposes failures answer matching cannot.
- Evidence: SRC-012, SRC-011
- Visual: mechanism_pipeline: Proof Flow's three-stage pipeline feeding a DAG-enforced proof score with structure, syntax, and semantics components. | components: Stage 1: informal proof; Stage 2: formalization; Stage 3: DAG enforcement; Structure score; Syntax score; Semantics score; Proof Flow Bench | data: DAG enforcement ~2x best competing proof score | edges: Pipeline -> DAG enforcement; DAG enforcement -> proof score; Structure+syntax+semantics -> joint score

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_scoring-proofs-by-structure-syntax-and-sem
BLUEPRINT_CLUSTER_ID: verifiable-correctness
SOURCE_REFS: SRC-012, SRC-011
APPROVED_SOURCE_LABELS: SRC-012, SRC-011
VISUAL_ROLE: mechanism_pipeline: Proof Flow's three-stage pipeline feeding a DAG-enforced proof score with structure, syntax, and semantics components. | components: Stage 1: informal proof; Stage 2: formalization; Stage 3: DAG enforcement; Structure score; Syntax score; Semantics score; Proof Flow Bench | data: DAG enforcement ~2x best competing proof score | edges: Pipeline -> DAG enforcement; DAG enforcement -> proof score; Structure+syntax+semantics -> joint score
NARRATION_BEAT: The Proof Flow work introduces a three-stage proof formalization pipeline and Proof Flow Bench, where a single proof score jointly measures structure, syntax, and semantics rather than collapsing everything into one accept/reject bit. Enforcing the proof as a directed acyclic graph roughly doubles the best competing proof score, and surfaces compilation behavior that answer matching would simply discard.
FIGURE_NEED: mechanism_pipeline: Proof Flow's three-stage pipeline feeding a DAG-enforced proof score with structure, syntax, and semantics components. | components: Stage 1: informal proof; Stage 2: formalization; Stage 3: DAG enforcement; Structure score; Syntax score; Semantics score; Proof Flow Bench | data: DAG enforcement ~2x best competing proof score | edges: Pipeline -> DAG enforcement; DAG enforcement -> proof score; Structure+syntax+semantics -> joint score
SPEAKER_NOTES: The Proof Flow work introduces a three-stage proof formalization pipeline and Proof Flow Bench, where a single proof score jointly measures structure, syntax, and semantics rather than collapsing everything into one accept/reject bit. Enforcing the proof as a directed acyclic graph roughly doubles the best competing proof score, and surfaces compilation behavior that answer matching would simply discard.
-->

---

## Slide 12: Process-level checks reveal pass@1 hides reasoning gaps

- Argue executable and process-level verification exposes failures answer matching cannot.
- Evidence: SRC-013, SRC-012
- Visual: evidence_chart: Comparison of pass@1 against perfect reasoning rate across tasks, showing a persistent gap that answer-level metrics conceal. | components: Reasoning trajectory; Task-specific DAG; Logical closeness; Perfect reasoning rate; AUC; pass@1 | data: pass@1 high; perfect reasoning rate substantially lower | edges: Trajectory -> DAG match; DAG match -> perfect reasoning rate; pass@1 -> overstates true reasoning

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_process-level-checks-reveal-pass-1-hides-r
BLUEPRINT_CLUSTER_ID: verifiable-correctness
SOURCE_REFS: SRC-013, SRC-012
APPROVED_SOURCE_LABELS: SRC-013, SRC-012
VISUAL_ROLE: evidence_chart: Comparison of pass@1 against perfect reasoning rate across tasks, showing a persistent gap that answer-level metrics conceal. | components: Reasoning trajectory; Task-specific DAG; Logical closeness; Perfect reasoning rate; AUC; pass@1 | data: pass@1 high; perfect reasoning rate substantially lower | edges: Trajectory -> DAG match; DAG match -> perfect reasoning rate; pass@1 -> overstates true reasoning
NARRATION_BEAT: Dagmaf scores full mathematical reasoning trajectories against task-specific DAGs, using logical closeness, a perfect reasoning rate, and AUC instead of a single endpoint accuracy. The headline result is that pass@1 can be high while the perfect reasoning rate is far lower—the final answer is right, but the path that produced it is logically broken.
FIGURE_NEED: evidence_chart: Comparison of pass@1 against perfect reasoning rate across tasks, showing a persistent gap that answer-level metrics conceal. | components: Reasoning trajectory; Task-specific DAG; Logical closeness; Perfect reasoning rate; AUC; pass@1 | data: pass@1 high; perfect reasoning rate substantially lower | edges: Trajectory -> DAG match; DAG match -> perfect reasoning rate; pass@1 -> overstates true reasoning
SPEAKER_NOTES: Dagmaf scores full mathematical reasoning trajectories against task-specific DAGs, using logical closeness, a perfect reasoning rate, and AUC instead of a single endpoint accuracy. The headline result is that pass@1 can be high while the perfect reasoning rate is far lower—the final answer is right, but the path that produced it is logically broken.
-->

---

## Slide 13: Accuracy is not a proxy for reasoning faithfulness

- Argue executable and process-level verification exposes failures answer matching cannot.
- Evidence: SRC-014, SRC-013, SRC-011
- Visual: tradeoff_map: Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. | components: RFEval intervention; Reasoning chain; Counterfactual edit; Accuracy metric; Faithfulness metric; RL post-training; 12 open-source LRMs | data: 49.7% unfaithful outputs; RL reduces faithfulness at fixed accuracy | edges: Counterfactual edit -> faithfulness test; RL objective -> lower faithfulness; Accuracy -> not a proxy for faithfulness

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_accuracy-is-not-a-proxy-for-reasoning-fait
BLUEPRINT_CLUSTER_ID: verifiable-correctness
SOURCE_REFS: SRC-014, SRC-013, SRC-011
APPROVED_SOURCE_LABELS: SRC-014, SRC-013, SRC-011
VISUAL_ROLE: tradeoff_map: Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. | components: RFEval intervention; Reasoning chain; Counterfactual edit; Accuracy metric; Faithfulness metric; RL post-training; 12 open-source LRMs | data: 49.7% unfaithful outputs; RL reduces faithfulness at fixed accuracy | edges: Counterfactual edit -> faithfulness test; RL objective -> lower faithfulness; Accuracy -> not a proxy for faithfulness
NARRATION_BEAT: Yunseok Han, Yejoon Lee and Jaeyoung Do build RFEval to intervene counterfactually on reasoning content and check whether the stated chain actually determines the answer. Across twelve open-source large reasoning models, outputs are unfaithful 49.7% of the time, and RL-style objectives can degrade faithfulness even while holding accuracy constant—accuracy is simply not a reliable proxy for whether the reasoning is real.
FIGURE_NEED: tradeoff_map: Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. | components: RFEval intervention; Reasoning chain; Counterfactual edit; Accuracy metric; Faithfulness metric; RL post-training; 12 open-source LRMs | data: 49.7% unfaithful outputs; RL reduces faithfulness at fixed accuracy | edges: Counterfactual edit -> faithfulness test; RL objective -> lower faithfulness; Accuracy -> not a proxy for faithfulness
SPEAKER_NOTES: Yunseok Han, Yejoon Lee and Jaeyoung Do build RFEval to intervene counterfactually on reasoning content and check whether the stated chain actually determines the answer. Across twelve open-source large reasoning models, outputs are unfaithful 49.7% of the time, and RL-style objectives can degrade faithfulness even while holding accuracy constant—accuracy is simply not a reliable proxy for whether the reasoning is real.
-->

---

## Slide 14: LLM judges are inconsistent measurements, not oracles

- Treat judges and rankings as noisy measurements needing calibration, robustness, and economy.
- Evidence: SRC-015, SRC-016
- Visual: mechanism_pipeline: Pipeline from judge score distribution through naive collapse (inconsistent verdicts) versus distribution-sensitive aggregation (consistent verdicts). | components: Judge score distribution; Naive argmax collapse; Pairwise comparison; Score-comparison inconsistency; Transitivity violation A>B>C>A; Distribution-sensitive scoring; Likelihood-aware aggregation; Consistent ranking | edges: Naive argmax collapse -> Transitivity violation A>B>C>A; Distribution-sensitive scoring -> Consistent ranking; Judge score distribution -> Likelihood-aware aggregation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_llm-judges-are-inconsistent-measurements-n
BLUEPRINT_CLUSTER_ID: evaluation-of-evaluation
SOURCE_REFS: SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-015, SRC-016
VISUAL_ROLE: mechanism_pipeline: Pipeline from judge score distribution through naive collapse (inconsistent verdicts) versus distribution-sensitive aggregation (consistent verdicts). | components: Judge score distribution; Naive argmax collapse; Pairwise comparison; Score-comparison inconsistency; Transitivity violation A>B>C>A; Distribution-sensitive scoring; Likelihood-aware aggregation; Consistent ranking | edges: Naive argmax collapse -> Transitivity violation A>B>C>A; Distribution-sensitive scoring -> Consistent ranking; Judge score distribution -> Likelihood-aware aggregation
NARRATION_BEAT: Wang, Song, Zhu and colleagues show in TrustJudge that LLM-as-judge systems suffer two distinct inconsistencies: score-comparison inconsistency, where pointwise scores disagree with pairwise judgments, and pairwise-transitivity inconsistency, where A beats B beats C beats A. These are not random noise but structural artifacts of how judges collapse a probability distribution over scores into a single discrete verdict.
FIGURE_NEED: mechanism_pipeline: Pipeline from judge score distribution through naive collapse (inconsistent verdicts) versus distribution-sensitive aggregation (consistent verdicts). | components: Judge score distribution; Naive argmax collapse; Pairwise comparison; Score-comparison inconsistency; Transitivity violation A>B>C>A; Distribution-sensitive scoring; Likelihood-aware aggregation; Consistent ranking | edges: Naive argmax collapse -> Transitivity violation A>B>C>A; Distribution-sensitive scoring -> Consistent ranking; Judge score distribution -> Likelihood-aware aggregation
SPEAKER_NOTES: Wang, Song, Zhu and colleagues show in TrustJudge that LLM-as-judge systems suffer two distinct inconsistencies: score-comparison inconsistency, where pointwise scores disagree with pairwise judgments, and pairwise-transitivity inconsistency, where A beats B beats C beats A. These are not random noise but structural artifacts of how judges collapse a probability distribution over scores into a single discrete verdict.
-->

---

## Slide 15: Judges leak preference for their own family and synthetic kin

- Treat judges and rankings as noisy measurements needing calibration, robustness, and economy.
- Evidence: SRC-017, SRC-016, SRC-018
- Visual: comparison_matrix: Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. | components: Same-family preference; Synthetic-data leakage; Subjective-task amplification; Student-model favoritism; MLLM agreement bias; Self-Grounded Verification; Failure detection rate; Naive verifier baseline | edges: Synthetic-data leakage -> Student-model favoritism; MLLM agreement bias -> Missed failures; Self-Grounded Verification -> Failure detection rate

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_judges-leak-preference-for-their-own-famil
BLUEPRINT_CLUSTER_ID: evaluation-of-evaluation
SOURCE_REFS: SRC-017, SRC-016, SRC-018
APPROVED_SOURCE_LABELS: SRC-017, SRC-016, SRC-018
VISUAL_ROLE: comparison_matrix: Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. | components: Same-family preference; Synthetic-data leakage; Subjective-task amplification; Student-model favoritism; MLLM agreement bias; Self-Grounded Verification; Failure detection rate; Naive verifier baseline | edges: Synthetic-data leakage -> Student-model favoritism; MLLM agreement bias -> Missed failures; Self-Grounded Verification -> Failure detection rate
NARRATION_BEAT: The LLM leaderboard robustness work shows proper leakage in judge evaluations: judges systematically prefer outputs from related student models, with the bias intensifying when the related data is more synthetic, when models share a family, and on subjective tasks. This means a judge can manufacture apparent progress simply by recognizing kin, not by tracking quality.
FIGURE_NEED: comparison_matrix: Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. | components: Same-family preference; Synthetic-data leakage; Subjective-task amplification; Student-model favoritism; MLLM agreement bias; Self-Grounded Verification; Failure detection rate; Naive verifier baseline | edges: Synthetic-data leakage -> Student-model favoritism; MLLM agreement bias -> Missed failures; Self-Grounded Verification -> Failure detection rate
SPEAKER_NOTES: The LLM leaderboard robustness work shows proper leakage in judge evaluations: judges systematically prefer outputs from related student models, with the bias intensifying when the related data is more synthetic, when models share a family, and on subjective tasks. This means a judge can manufacture apparent progress simply by recognizing kin, not by tracking quality.
-->

---

## Slide 16: Incentive-compatible judging when no strong judge exists

- Treat judges and rankings as noisy measurements needing calibration, robustness, and economy.
- Evidence: SRC-018, SRC-015
- Visual: mechanism_pipeline: Peer prediction mechanism: multiple model answers scored by mutual informativeness rather than by a stronger external judge. | components: Weak supervision regime; Strong-judge baseline (fails); Model A response; Model B response; Mutual-information scoring; Incentive-compatible reward; Deceptive-model robustness; Training signal | edges: Strong-judge baseline (fails) -> Weak supervision regime; Mutual-information scoring -> Incentive-compatible reward; Incentive-compatible reward -> Training signal

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_incentive-compatible-judging-when-no-stron
BLUEPRINT_CLUSTER_ID: evaluation-of-evaluation
SOURCE_REFS: SRC-018, SRC-015
APPROVED_SOURCE_LABELS: SRC-018, SRC-015
VISUAL_ROLE: mechanism_pipeline: Peer prediction mechanism: multiple model answers scored by mutual informativeness rather than by a stronger external judge. | components: Weak supervision regime; Strong-judge baseline (fails); Model A response; Model B response; Mutual-information scoring; Incentive-compatible reward; Deceptive-model robustness; Training signal | edges: Strong-judge baseline (fails) -> Weak supervision regime; Mutual-information scoring -> Incentive-compatible reward; Incentive-compatible reward -> Training signal
NARRATION_BEAT: Qiu, Carroll and Allen argue in Truthfulness Despite Weak Supervision that the standard recipe — use a stronger model as judge — breaks precisely when we lack a trusted stronger model or when the evaluated model may be deceptive. They propose peer prediction, an incentive-compatible scoring mechanism that rewards mutually informative, truthful responses without an oracle.
FIGURE_NEED: mechanism_pipeline: Peer prediction mechanism: multiple model answers scored by mutual informativeness rather than by a stronger external judge. | components: Weak supervision regime; Strong-judge baseline (fails); Model A response; Model B response; Mutual-information scoring; Incentive-compatible reward; Deceptive-model robustness; Training signal | edges: Strong-judge baseline (fails) -> Weak supervision regime; Mutual-information scoring -> Incentive-compatible reward; Incentive-compatible reward -> Training signal
SPEAKER_NOTES: Qiu, Carroll and Allen argue in Truthfulness Despite Weak Supervision that the standard recipe — use a stronger model as judge — breaks precisely when we lack a trusted stronger model or when the evaluated model may be deceptive. They propose peer prediction, an incentive-compatible scoring mechanism that rewards mutually informative, truthful responses without an oracle.
-->

---

## Slide 17: Rankings are fragile and demographically contingent

- Treat judges and rankings as noisy measurements needing calibration, robustness, and economy.
- Evidence: SRC-019, SRC-020
- Visual: evidence_chart: Fragility and divergence chart: ranking flips under small preference drops alongside divergent orderings across demographic slices. | components: Full preference set ranking; 0.003% dropped subset; Flipped top model; Bradley-Terry aggregation; Demographic group A ranking; Demographic group B ranking; Per-dimension variation; Uncertainty band | data: 0.003% preferences dropped flips top model | edges: 0.003% dropped subset -> Flipped top model; Demographic group A ranking -> divergence -> Demographic group B ranking; Bradley-Terry aggregation -> Uncertainty band

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_rankings-are-fragile-and-demographically-c
BLUEPRINT_CLUSTER_ID: evaluation-of-evaluation
SOURCE_REFS: SRC-019, SRC-020
APPROVED_SOURCE_LABELS: SRC-019, SRC-020
VISUAL_ROLE: evidence_chart: Fragility and divergence chart: ranking flips under small preference drops alongside divergent orderings across demographic slices. | components: Full preference set ranking; 0.003% dropped subset; Flipped top model; Bradley-Terry aggregation; Demographic group A ranking; Demographic group B ranking; Per-dimension variation; Uncertainty band | data: 0.003% preferences dropped flips top model | edges: 0.003% dropped subset -> Flipped top model; Demographic group A ranking -> divergence -> Demographic group B ranking; Bradley-Terry aggregation -> Uncertainty band
NARRATION_BEAT: Huang, Shen, Wei and Broderick show that dropping just 0.003% of human preferences can change the top-ranked model on Chatbot Arena, exposing how Bradley-Terry style rankings can hinge on a handful of comparisons. A leaderboard ordering with no robustness analysis is therefore a point estimate masquerading as a verdict.
FIGURE_NEED: evidence_chart: Fragility and divergence chart: ranking flips under small preference drops alongside divergent orderings across demographic slices. | components: Full preference set ranking; 0.003% dropped subset; Flipped top model; Bradley-Terry aggregation; Demographic group A ranking; Demographic group B ranking; Per-dimension variation; Uncertainty band | data: 0.003% preferences dropped flips top model | edges: 0.003% dropped subset -> Flipped top model; Demographic group A ranking -> divergence -> Demographic group B ranking; Bradley-Terry aggregation -> Uncertainty band
SPEAKER_NOTES: Huang, Shen, Wei and Broderick show that dropping just 0.003% of human preferences can change the top-ranked model on Chatbot Arena, exposing how Bradley-Terry style rankings can hinge on a handful of comparisons. A leaderboard ordering with no robustness analysis is therefore a point estimate masquerading as a verdict.
-->

---

## Slide 18: Cheaper, calibrated evaluation: Bayesian, condensed, and costed

- Treat judges and rankings as noisy measurements needing calibration, robustness, and economy.
- Evidence: SRC-021, SRC-022, SRC-023, SRC-024
- Visual: tradeoff_map: Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO, EssenceBench, and Cost-of-Pass. | components: Pass@k baseline; Bayesian evaluation; DISCO condensation; EssenceBench compression; Cost-of-Pass framework; Ranking fidelity; Evaluation budget; Uncertainty estimate | data: DISCO ~1% cost MMLU; EssenceBench 95% rankings with 50 of 10K; Bayesian: stable rankings at fewer samples | edges: DISCO condensation -> reduced Evaluation budget; Bayesian evaluation -> Uncertainty estimate; Cost-of-Pass framework -> accuracy x cost ranking; EssenceBench compression -> preserved Ranking fidelity

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_cheaper-calibrated-evaluation-bayesian-con
BLUEPRINT_CLUSTER_ID: evaluation-of-evaluation
SOURCE_REFS: SRC-021, SRC-022, SRC-023, SRC-024
APPROVED_SOURCE_LABELS: SRC-021, SRC-022, SRC-023, SRC-024
VISUAL_ROLE: tradeoff_map: Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO, EssenceBench, and Cost-of-Pass. | components: Pass@k baseline; Bayesian evaluation; DISCO condensation; EssenceBench compression; Cost-of-Pass framework; Ranking fidelity; Evaluation budget; Uncertainty estimate | data: DISCO ~1% cost MMLU; EssenceBench 95% rankings with 50 of 10K; Bayesian: stable rankings at fewer samples | edges: DISCO condensation -> reduced Evaluation budget; Bayesian evaluation -> Uncertainty estimate; Cost-of-Pass framework -> accuracy x cost ranking; EssenceBench compression -> preserved Ranking fidelity
NARRATION_BEAT: Hariri, Samandar, Hinczewski and Chaudhary replace Pass@k with a Bayesian framework that yields more stable rankings and explicit uncertainty on AIME, HMMT and BrUMO at smaller sample counts. Economy and calibration converge further in efficient evaluation: DISCO reconstructs MMLU performance and rankings at about 1% of evaluation cost using condensed high-disagreement samples, while Wang and colleagues' EssenceBench preserves 95% of HellaSwag rankings using just 50 of 10,000 instances.
FIGURE_NEED: tradeoff_map: Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO, EssenceBench, and Cost-of-Pass. | components: Pass@k baseline; Bayesian evaluation; DISCO condensation; EssenceBench compression; Cost-of-Pass framework; Ranking fidelity; Evaluation budget; Uncertainty estimate | data: DISCO ~1% cost MMLU; EssenceBench 95% rankings with 50 of 10K; Bayesian: stable rankings at fewer samples | edges: DISCO condensation -> reduced Evaluation budget; Bayesian evaluation -> Uncertainty estimate; Cost-of-Pass framework -> accuracy x cost ranking; EssenceBench compression -> preserved Ranking fidelity
SPEAKER_NOTES: Hariri, Samandar, Hinczewski and Chaudhary replace Pass@k with a Bayesian framework that yields more stable rankings and explicit uncertainty on AIME, HMMT and BrUMO at smaller sample counts. Economy and calibration converge further in efficient evaluation: DISCO reconstructs MMLU performance and rankings at about 1% of evaluation cost using condensed high-disagreement samples, while Wang and colleagues' EssenceBench preserves 95% of HellaSwag rankings using just 50 of 10,000 instances.
-->

---

## Slide 19: Frontier models collapse on expert-authored physics theory

- Demonstrate domain benchmarks reveal capability gaps hidden by generic QA.
- Evidence: SRC-025, SRC-026
- Visual: evidence_chart: Bar chart contrasting frontier-model success on expert physics benchmarks against the much higher numbers typical of generic QA leaderboards. | components: GPT-5 on CMT-Benchmark; 17-model average band; CMPhysBench derivation scoring; Generic QA reference line; Expert-author provenance label; Capability-floor marker | data: GPT-5: 30%; 17-model avg: 11.4 ± 2.1% | edges: Expert authorship -> harder validity criterion; Derivation scoring -> exposes reasoning gap; Generic QA -> overstates capability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_frontier-models-collapse-on-expert-authore
BLUEPRINT_CLUSTER_ID: expert-grounded-validity
SOURCE_REFS: SRC-025, SRC-026
APPROVED_SOURCE_LABELS: SRC-025, SRC-026
VISUAL_ROLE: evidence_chart: Bar chart contrasting frontier-model success on expert physics benchmarks against the much higher numbers typical of generic QA leaderboards. | components: GPT-5 on CMT-Benchmark; 17-model average band; CMPhysBench derivation scoring; Generic QA reference line; Expert-author provenance label; Capability-floor marker | data: GPT-5: 30%; 17-model avg: 11.4 ± 2.1% | edges: Expert authorship -> harder validity criterion; Derivation scoring -> exposes reasoning gap; Generic QA -> overstates capability
NARRATION_BEAT: Pan, Roggeveen, Berg, Carrasquilla, Chowdhury and Ganguli build CMT-Benchmark from condensed matter theory problems authored by practicing researchers, and the result is stark: GPT-5 solves just 30% while the average across 17 frontier models sits at 11.4 plus-or-minus 2.1 percent — essentially the noise floor of expert reasoning. This is not a benchmark where scaling has saturated; it is one where the headroom is almost entirely unrealized.
FIGURE_NEED: evidence_chart: Bar chart contrasting frontier-model success on expert physics benchmarks against the much higher numbers typical of generic QA leaderboards. | components: GPT-5 on CMT-Benchmark; 17-model average band; CMPhysBench derivation scoring; Generic QA reference line; Expert-author provenance label; Capability-floor marker | data: GPT-5: 30%; 17-model avg: 11.4 ± 2.1% | edges: Expert authorship -> harder validity criterion; Derivation scoring -> exposes reasoning gap; Generic QA -> overstates capability
SPEAKER_NOTES: Pan, Roggeveen, Berg, Carrasquilla, Chowdhury and Ganguli build CMT-Benchmark from condensed matter theory problems authored by practicing researchers, and the result is stark: GPT-5 solves just 30% while the average across 17 frontier models sits at 11.4 plus-or-minus 2.1 percent — essentially the noise floor of expert reasoning. This is not a benchmark where scaling has saturated; it is one where the headroom is almost entirely unrealized.
-->

---

## Slide 20: Scaling and medical fine-tuning do not buy expert validity

- Demonstrate domain benchmarks reveal capability gaps hidden by generic QA.
- Evidence: SRC-027, SRC-028
- Visual: comparison_matrix: Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. | components: Reasoning models; Larger models; Medical fine-tuning; Arabic vs English coverage; Systematic-review synthesis task; MedAraBench QA task; Validity-improvement verdict | data: Reasoning + size + medical FT: no reliable gain on review sy | edges: Capability lever -> negligible validity gain; Language coverage -> new failure surface; Generic QA -> conflates domain and language

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_scaling-and-medical-fine-tuning-do-not-buy
BLUEPRINT_CLUSTER_ID: expert-grounded-validity
SOURCE_REFS: SRC-027, SRC-028
APPROVED_SOURCE_LABELS: SRC-027, SRC-028
VISUAL_ROLE: comparison_matrix: Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. | components: Reasoning models; Larger models; Medical fine-tuning; Arabic vs English coverage; Systematic-review synthesis task; MedAraBench QA task; Validity-improvement verdict | data: Reasoning + size + medical FT: no reliable gain on review sy | edges: Capability lever -> negligible validity gain; Language coverage -> new failure surface; Generic QA -> conflates domain and language
NARRATION_BEAT: Polzak, Lozano, Sun, Burgess, Zhang and Wu ask whether LLMs can match the conclusions of systematic reviews, and find that the levers we assume work — reasoning models, larger models, and even medical fine-tuning — do not reliably improve expert-level evidence synthesis. That is a direct rebuttal to the idea that a higher generic score implies a more trustworthy clinical synthesizer.
FIGURE_NEED: comparison_matrix: Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. | components: Reasoning models; Larger models; Medical fine-tuning; Arabic vs English coverage; Systematic-review synthesis task; MedAraBench QA task; Validity-improvement verdict | data: Reasoning + size + medical FT: no reliable gain on review sy | edges: Capability lever -> negligible validity gain; Language coverage -> new failure surface; Generic QA -> conflates domain and language
SPEAKER_NOTES: Polzak, Lozano, Sun, Burgess, Zhang and Wu ask whether LLMs can match the conclusions of systematic reviews, and find that the levers we assume work — reasoning models, larger models, and even medical fine-tuning — do not reliably improve expert-level evidence synthesis. That is a direct rebuttal to the idea that a higher generic score implies a more trustworthy clinical synthesizer.
-->

---

## Slide 21: Realistic synthesis tasks break agents that ace generic QA

- Demonstrate domain benchmarks reveal capability gaps hidden by generic QA.
- Evidence: SRC-029, SRC-025, SRC-027
- Visual: mechanism_pipeline: Pipeline showing how realistic synthesis-task design surfaces hallucination and information-management failures invisible to short-form QA. | components: 120 synthesis tasks across 7 domains; Deep-research agent under test; Large information space; Hallucination failure mode; Synthesis-quality check; Cross-benchmark validity signal | data: DEEPSYNTH: 120 tasks, 7 domains; CMT cross-reference: 11.4% avg | edges: Realistic task design -> large information space; Large information space -> hallucination exposed; Expert grounding -> measurable capability gap

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_realistic-synthesis-tasks-break-agents-tha
BLUEPRINT_CLUSTER_ID: expert-grounded-validity
SOURCE_REFS: SRC-029, SRC-025, SRC-027
APPROVED_SOURCE_LABELS: SRC-029, SRC-025, SRC-027
VISUAL_ROLE: mechanism_pipeline: Pipeline showing how realistic synthesis-task design surfaces hallucination and information-management failures invisible to short-form QA. | components: 120 synthesis tasks across 7 domains; Deep-research agent under test; Large information space; Hallucination failure mode; Synthesis-quality check; Cross-benchmark validity signal | data: DEEPSYNTH: 120 tasks, 7 domains; CMT cross-reference: 11.4% avg | edges: Realistic task design -> large information space; Large information space -> hallucination exposed; Expert grounding -> measurable capability gap
NARRATION_BEAT: Paul, Murphy, Gritta, Cardenas, Prokhorov and Bolliger build DEEPSYNTH from 120 realistic, deliberately time-consuming information-synthesis tasks spanning seven domains, and find that current LLMs and deep-research agents struggle severely with hallucination and with reasoning over large information spaces. The difficulty does not come from trick questions; it comes from the task being shaped like real expert work.
FIGURE_NEED: mechanism_pipeline: Pipeline showing how realistic synthesis-task design surfaces hallucination and information-management failures invisible to short-form QA. | components: 120 synthesis tasks across 7 domains; Deep-research agent under test; Large information space; Hallucination failure mode; Synthesis-quality check; Cross-benchmark validity signal | data: DEEPSYNTH: 120 tasks, 7 domains; CMT cross-reference: 11.4% avg | edges: Realistic task design -> large information space; Large information space -> hallucination exposed; Expert grounding -> measurable capability gap
SPEAKER_NOTES: Paul, Murphy, Gritta, Cardenas, Prokhorov and Bolliger build DEEPSYNTH from 120 realistic, deliberately time-consuming information-synthesis tasks spanning seven domains, and find that current LLMs and deep-research agents struggle severely with hallucination and with reasoning over large information spaces. The difficulty does not come from trick questions; it comes from the task being shaped like real expert work.
-->

---

## Slide 22: Hidden shortcuts: when a benchmark measures the artifact,

- Close by showing data provenance and artifacts decide what scores actually mean.
- Evidence: SRC-030, SRC-031
- Visual: mechanism_pipeline: Two parallel shortcut paths: a VQA item solved via image-only dependency, and a molecular item solved via orientation bias, both bypassing the intended reasoning. | components: VQA item (image+question); Image-only shortcut path; Intended cross-modal path; Molecular input; Orientation-bias shortcut; Intended physical relation; Reported score | edges: Image-only shortcut -> Reported score; Orientation bias -> Reported score; Intended cross-modal path -> (often unused)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_hidden-shortcuts-when-a-benchmark-measures
BLUEPRINT_CLUSTER_ID: data-quality-first-class
SOURCE_REFS: SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-030, SRC-031
VISUAL_ROLE: mechanism_pipeline: Two parallel shortcut paths: a VQA item solved via image-only dependency, and a molecular item solved via orientation bias, both bypassing the intended reasoning. | components: VQA item (image+question); Image-only shortcut path; Intended cross-modal path; Molecular input; Orientation-bias shortcut; Intended physical relation; Reported score | edges: Image-only shortcut -> Reported score; Orientation bias -> Reported score; Intended cross-modal path -> (often unused)
NARRATION_BEAT: Madaan, Muhunthan, Cho, and Chopra's Multi-modal Data Spectrum shows that many VQA datasets are multi-dimensional in a damaging way: large fractions are solvable through single-modality shortcuts, including unintended image-only dependencies, so a multimodal score can be earned without any cross-modal reasoning. The lesson is that an apparently multimodal benchmark may quietly degenerate into a unimodal one, and the headline number measures the shortcut, not the skill we claim to test.
FIGURE_NEED: mechanism_pipeline: Two parallel shortcut paths: a VQA item solved via image-only dependency, and a molecular item solved via orientation bias, both bypassing the intended reasoning. | components: VQA item (image+question); Image-only shortcut path; Intended cross-modal path; Molecular input; Orientation-bias shortcut; Intended physical relation; Reported score | edges: Image-only shortcut -> Reported score; Orientation bias -> Reported score; Intended cross-modal path -> (often unused)
SPEAKER_NOTES: Madaan, Muhunthan, Cho, and Chopra's Multi-modal Data Spectrum shows that many VQA datasets are multi-dimensional in a damaging way: large fractions are solvable through single-modality shortcuts, including unintended image-only dependencies, so a multimodal score can be earned without any cross-modal reasoning. The lesson is that an apparently multimodal benchmark may quietly degenerate into a unimodal one, and the headline number measures the shortcut, not the skill we claim to test.
-->

---

## Slide 23: Contamination after RL post-training makes leakage

- Close by showing data provenance and artifacts decide what scores actually mean.
- Evidence: SRC-032, SRC-030
- Visual: mechanism_pipeline: Pipeline showing contamination entering at the RL stage, standard detectors failing, and Self-Critique/RL-MIA recovering signal via policy-collapse signatures. | components: Pretraining corpus; RL post-training (GRPO/PPO); Benchmark item exposure; Standard MIA detector; Self-Critique; RL-MIA; Policy-collapse signature; Inflated benchmark score | data: Existing detectors near-random under RL | edges: Benchmark item exposure -> RL post-training; RL post-training -> Standard MIA detector (near-random); Policy-collapse signature -> RL-MIA (recovers signal)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_contamination-after-rl-post-training-makes
BLUEPRINT_CLUSTER_ID: data-quality-first-class
SOURCE_REFS: SRC-032, SRC-030
APPROVED_SOURCE_LABELS: SRC-032, SRC-030
VISUAL_ROLE: mechanism_pipeline: Pipeline showing contamination entering at the RL stage, standard detectors failing, and Self-Critique/RL-MIA recovering signal via policy-collapse signatures. | components: Pretraining corpus; RL post-training (GRPO/PPO); Benchmark item exposure; Standard MIA detector; Self-Critique; RL-MIA; Policy-collapse signature; Inflated benchmark score | data: Existing detectors near-random under RL | edges: Benchmark item exposure -> RL post-training; RL post-training -> Standard MIA detector (near-random); Policy-collapse signature -> RL-MIA (recovers signal)
NARRATION_BEAT: Tao, Wang, Dong, Liu, Zhang, and colleagues' work on detecting data contamination from RL post-training shows that the RL phase is a blind spot: GRPO- and PPO-style optimization can conceal contamination signals so thoroughly that existing membership-inference detectors perform near-randomly. That means a model can have seen benchmark items during RL and still pass naive contamination screens, so the reported score no longer cleanly separates capability from memorization.
FIGURE_NEED: mechanism_pipeline: Pipeline showing contamination entering at the RL stage, standard detectors failing, and Self-Critique/RL-MIA recovering signal via policy-collapse signatures. | components: Pretraining corpus; RL post-training (GRPO/PPO); Benchmark item exposure; Standard MIA detector; Self-Critique; RL-MIA; Policy-collapse signature; Inflated benchmark score | data: Existing detectors near-random under RL | edges: Benchmark item exposure -> RL post-training; RL post-training -> Standard MIA detector (near-random); Policy-collapse signature -> RL-MIA (recovers signal)
SPEAKER_NOTES: Tao, Wang, Dong, Liu, Zhang, and colleagues' work on detecting data contamination from RL post-training shows that the RL phase is a blind spot: GRPO- and PPO-style optimization can conceal contamination signals so thoroughly that existing membership-inference detectors perform near-randomly. That means a model can have seen benchmark items during RL and still pass naive contamination screens, so the reported score no longer cleanly separates capability from memorization.
-->

---

## Slide 24: Curation and verification decide what training data actually

- Close by showing data provenance and artifacts decide what scores actually mean.
- Evidence: SRC-033, SRC-034, SRC-035
- Visual: tradeoff_map: Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths that plateau or collapse. | components: Raw scaled data; Curated preference data (Skywork-Reward-V2); SPICE/COMPACT selection (10%); Verifier-filtered synthesis; Unfiltered recursive synthesis; Reward-model quality; Model collapse / plateau | data: SPICE/COMPACT: 10% data matches full; Unfiltered synthesis -> collapse/plateau | edges: Curated preference data -> Reward-model quality; Verifier-filtered synthesis -> sustained capability; Unfiltered recursive synthesis -> Model collapse / plateau

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_curation-and-verification-decide-what-trai
BLUEPRINT_CLUSTER_ID: data-quality-first-class
SOURCE_REFS: SRC-033, SRC-034, SRC-035
APPROVED_SOURCE_LABELS: SRC-033, SRC-034, SRC-035
VISUAL_ROLE: tradeoff_map: Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths that plateau or collapse. | components: Raw scaled data; Curated preference data (Skywork-Reward-V2); SPICE/COMPACT selection (10%); Verifier-filtered synthesis; Unfiltered recursive synthesis; Reward-model quality; Model collapse / plateau | data: SPICE/COMPACT: 10% data matches full; Unfiltered synthesis -> collapse/plateau | edges: Curated preference data -> Reward-model quality; Verifier-filtered synthesis -> sustained capability; Unfiltered recursive synthesis -> Model collapse / plateau
NARRATION_BEAT: Liu, Zeng, Xiao, He, Liu, and Wang's Skywork-Reward-V2 attributes reward-model quality largely to human-AI preference-data curation rather than training technique or scale, while Chang, Zhang, Chen, Wang, Guo, and Zhang's SPICE — alongside COMPACT — shows that 10% of LLaVA-665K or of the tuning set can match or exceed full-data performance. Together they invert the more-data intuition: which examples you select, and how consistent the preferences are, determines what the model learns and therefore what a downstream benchmark can measure.
FIGURE_NEED: tradeoff_map: Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths that plateau or collapse. | components: Raw scaled data; Curated preference data (Skywork-Reward-V2); SPICE/COMPACT selection (10%); Verifier-filtered synthesis; Unfiltered recursive synthesis; Reward-model quality; Model collapse / plateau | data: SPICE/COMPACT: 10% data matches full; Unfiltered synthesis -> collapse/plateau | edges: Curated preference data -> Reward-model quality; Verifier-filtered synthesis -> sustained capability; Unfiltered recursive synthesis -> Model collapse / plateau
SPEAKER_NOTES: Liu, Zeng, Xiao, He, Liu, and Wang's Skywork-Reward-V2 attributes reward-model quality largely to human-AI preference-data curation rather than training technique or scale, while Chang, Zhang, Chen, Wang, Guo, and Zhang's SPICE — alongside COMPACT — shows that 10% of LLaVA-665K or of the tuning set can match or exceed full-data performance. Together they invert the more-data intuition: which examples you select, and how consistent the preferences are, determines what the model learns and therefore what a downstream benchmark can measure.
-->

---

## Slide 25: Data quality is a scaling variable, so the score is a measurement

- Close by showing data provenance and artifacts decide what scores actually mean.
- Evidence: SRC-036, SRC-030, SRC-032
- Visual: architecture: A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit, and artifact audit inputs. | components: Model size N; Data volume D; Quality parameter Q; Predicted loss; Provenance record; Contamination audit; Artifact audit; Reported score (contextualized) | data: Loss = f(N, D, Q) | edges: Quality parameter Q -> Predicted loss; Provenance record -> Reported score (contextualized); Contamination audit -> Reported score (contextualized); Artifact audit -> Reported score (contextualized)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 03_evaluation_benchmarks_data-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_data-quality-is-a-scaling-variable-so-the
BLUEPRINT_CLUSTER_ID: data-quality-first-class
SOURCE_REFS: SRC-036, SRC-030, SRC-032
APPROVED_SOURCE_LABELS: SRC-036, SRC-030, SRC-032
VISUAL_ROLE: architecture: A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit, and artifact audit inputs. | components: Model size N; Data volume D; Quality parameter Q; Predicted loss; Provenance record; Contamination audit; Artifact audit; Reported score (contextualized) | data: Loss = f(N, D, Q) | edges: Quality parameter Q -> Predicted loss; Provenance record -> Reported score (contextualized); Contamination audit -> Reported score (contextualized); Artifact audit -> Reported score (contextualized)
NARRATION_BEAT: Subramanyam, Chen, and Grossman's Scaling Laws Revisited formalizes data quality as a dimensionless parameter that, together with model size and data volume, predicts pretraining loss — making quality a first-class quantity rather than an afterthought. Once quality is in the law, a fixed score is no longer self-interpreting: the same loss or accuracy corresponds to different real capability depending on the provenance and quality of the data behind it.
FIGURE_NEED: architecture: A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit, and artifact audit inputs. | components: Model size N; Data volume D; Quality parameter Q; Predicted loss; Provenance record; Contamination audit; Artifact audit; Reported score (contextualized) | data: Loss = f(N, D, Q) | edges: Quality parameter Q -> Predicted loss; Provenance record -> Reported score (contextualized); Contamination audit -> Reported score (contextualized); Artifact audit -> Reported score (contextualized)
SPEAKER_NOTES: Subramanyam, Chen, and Grossman's Scaling Laws Revisited formalizes data quality as a dimensionless parameter that, together with model size and data volume, predicts pretraining loss — making quality a first-class quantity rather than an afterthought. Once quality is in the law, a fixed score is no longer self-interpreting: the same loss or accuracy corresponds to different real capability depending on the provenance and quality of the data behind it.
-->

---
