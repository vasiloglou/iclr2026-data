# Structured Presenter Script

### [SLIDE 1] sl_01_evaluation-benchmarks-and-data-quality
**SAY:**
> Evaluation, benchmarks, and data quality. Evaluation, benchmarks, and data quality: the cluster map and its anchor evidence. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Fred Sala keynote: The Art and Science of Benchmarking Agents; Workshop on Scaling Post-training for LLMs (SPOT); Agents in the Wild: Safety, Security, and Beyond; CAO oral talk: DISCO; and RSI workshop talk: Evaluation and RL for Self-Improving. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Local Success Does Not Compose; Proof Flow poster; and Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_why-static-averages-no-longer-certify-depl
**SAY:**
> Why static averages no longer certify deployment readiness. Why static averages no longer certify deployment readiness: Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.

### [SLIDE 4] sl_03_failure-modes-that-a-single-number-cannot
**SAY:**
> Failure modes that a single number cannot represent. Failure modes that a single number cannot represent: Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. RSI workshop talk: Evaluation and RL for Self-Improving AI is the source to keep in mind here.

### [SLIDE 5] sl_04_designing-the-contract-dimensions-of-relia
**SAY:**
> Designing the contract: dimensions of reliability-oriented. Designing the contract: dimensions of reliability-oriented: Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring output. Fred Sala keynote: The Art and Science of Benchmarking Agents is the source to keep in mind here.

### [SLIDE 6] sl_05_static-benchmark-scores-collapse-under-rea
**SAY:**
> Static benchmark scores collapse under realistic agentic workflows. Static benchmark scores collapse under realistic agentic workflows: Paired bars contrasting each agent's static-benchmark score against its realistic-workflow score, with human baseline reference. WebDS: An End-to-End Benchmark for Web-based Data Science is the source to keep in mind here.

### [SLIDE 7] sl_06_in-the-wild-tool-use-exposes-a-robustness
**SAY:**
> In-the-wild tool use exposes a robustness floor near zero. In-the-wild tool use exposes a robustness floor near zero: A multi-step function-call chain over a hidden dependency DAG, highlighting where unknown-state errors propagate and where state reminders intervene. Benchmarking LLM Tool-Use in the Wild is the source to keep in mind here.

### [SLIDE 8] sl_07_human-centric-arenas-reverse-rankings-stat
**SAY:**
> Human-centric arenas reverse rankings static benchmarks produce. Human-centric arenas reverse rankings static benchmarks produce: A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories driving reversals. Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents is the source to keep in mind here.

### [SLIDE 9] sl_08_coordination-is-a-failure-surface-scores-c
**SAY:**
> Coordination is a failure surface scores cannot see. Coordination is a failure surface scores cannot see: Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. MALGAI talk: CooperaBench is the source to keep in mind here.

### [SLIDE 10] sl_09_trajectory-observability-is-the-missing-ev
**SAY:**
> Trajectory observability is the missing evaluation infrastructure. Trajectory observability is the missing evaluation infrastructure: Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface leaderboard score. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation is the source to keep in mind here.

### [SLIDE 11] sl_10_executable-verification-catches-what-answe
**SAY:**
> Executable verification catches what answer matching misses. Executable verification catches what answer matching misses: Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end verification. Local Success Does Not Compose: Benchmarking Large Language Models for Compositional Formal Verification is the source to keep in mind here.

### [SLIDE 12] sl_11_scoring-proofs-by-structure-syntax-and-sem
**SAY:**
> Scoring proofs by structure, syntax, and semantics jointly. Scoring proofs by structure, syntax, and semantics jointly: Proof Flow's three-stage pipeline feeding a DAG-enforced proof score with structure, syntax, and semantics components. Proof Flow poster is the source to keep in mind here.

### [SLIDE 13] sl_12_process-level-checks-reveal-pass-1-hides-r
**SAY:**
> Process-level checks reveal pass@1 hides reasoning gaps. Process-level checks reveal pass@1 hides reasoning gaps: Comparison of pass@1 against perfect reasoning rate across tasks, showing a persistent gap that answer-level metrics conceal. Dagmaf poster is the source to keep in mind here.

### [SLIDE 14] sl_13_accuracy-is-not-a-proxy-for-reasoning-fait
**SAY:**
> Accuracy is not a proxy for reasoning faithfulness. Accuracy is not a proxy for reasoning faithfulness: Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. RFEval: Benchmarking Reasoning Faithfulness under Counterfactual Reasoning Intervention in Large Reasoning Models is the source to keep in mind here.

### [SLIDE 15] sl_14_llm-judges-are-inconsistent-measurements-n
**SAY:**
> LLM judges are inconsistent measurements, not oracles. LLM judges are inconsistent measurements, not oracles: Pipeline from judge score distribution through naive collapse (inconsistent verdicts) versus distribution-sensitive aggregation (consistent verdicts). TrustJudge: Inconsistencies of LLM-as-a-Judge and How to Alleviate Them is the source to keep in mind here.

### [SLIDE 16] sl_15_judges-leak-preference-for-their-own-famil
**SAY:**
> Judges leak preference for their own family and synthetic kin. Judges leak preference for their own family and synthetic kin: Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. Paper/poster: LLM leaderboard robustness is the source to keep in mind here.

### [SLIDE 17] sl_16_incentive-compatible-judging-when-no-stron
**SAY:**
> Incentive-compatible judging when no strong judge exists. Incentive-compatible judging when no strong judge exists: Peer prediction mechanism: multiple model answers scored by mutual informativeness rather than by a stronger external judge. Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction is the source to keep in mind here.

### [SLIDE 18] sl_17_rankings-are-fragile-and-demographically-c
**SAY:**
> Rankings are fragile and demographically contingent. Rankings are fragile and demographically contingent: Fragility and divergence chart: ranking flips under small preference drops alongside divergent orderings across demographic slices. Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings is the source to keep in mind here.

### [SLIDE 19] sl_18_cheaper-calibrated-evaluation-bayesian-con
**SAY:**
> Cheaper, calibrated evaluation: Bayesian, condensed, and costed. Cheaper, calibrated evaluation: Bayesian, condensed, and costed: Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO, EssenceBench, and Cost-of-Pass. Don’t Pass@k: A Bayesian Framework for Large Language Model Evaluation is the source to keep in mind here.

### [SLIDE 20] sl_19_frontier-models-collapse-on-expert-authore
**SAY:**
> Frontier models collapse on expert-authored physics theory. Frontier models collapse on expert-authored physics theory: Bar chart contrasting frontier-model success on expert physics benchmarks against the much higher numbers typical of generic QA leaderboards. CMT-Benchmark: A Benchmark for Condensed Matter Theory Built by Expert Researchers is the source to keep in mind here.

### [SLIDE 21] sl_20_scaling-and-medical-fine-tuning-do-not-buy
**SAY:**
> Scaling and medical fine-tuning do not buy expert validity. Scaling and medical fine-tuning do not buy expert validity: Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. Can Large Language Models Match the Conclusions of Systematic Reviews? is the source to keep in mind here.

### [SLIDE 22] sl_21_realistic-synthesis-tasks-break-agents-tha
**SAY:**
> Realistic synthesis tasks break agents that ace generic QA. Realistic synthesis tasks break agents that ace generic QA: Pipeline showing how realistic synthesis-task design surfaces hallucination and information-management failures invisible to short-form QA. A Benchmark for Deep Information Synthesis is the source to keep in mind here.

### [SLIDE 23] sl_22_hidden-shortcuts-when-a-benchmark-measures
**SAY:**
> Hidden shortcuts: when a benchmark measures the artifact,. Hidden shortcuts: when a benchmark measures the artifact,: Two parallel shortcut paths: a VQA item solved via image-only dependency, and a molecular item solved via orientation bias, both bypassing the intended reasonin. Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional is the source to keep in mind here.

### [SLIDE 24] sl_23_contamination-after-rl-post-training-makes
**SAY:**
> Contamination after RL post-training makes leakage. Contamination after RL post-training makes leakage: Pipeline showing contamination entering at the RL stage, standard detectors failing, and Self-Critique/RL-MIA recovering signal via policy-collapse signatures. Detecting Data Contamination from Reinforcement Learning Post-training for Large Language Models is the source to keep in mind here.

### [SLIDE 25] sl_24_curation-and-verification-decide-what-trai
**SAY:**
> Curation and verification decide what training data actually. Curation and verification decide what training data actually: Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths that plateau or collapse. Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy is the source to keep in mind here.

### [SLIDE 26] sl_25_data-quality-is-a-scaling-variable-so-the
**SAY:**
> Data quality is a scaling variable, so the score is a measurement. Data quality is a scaling variable, so the score is a measurement: A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit, and artifact audit inputs. Scaling Laws Revisited: Modeling the Role of Data Quality in Language Model Pretraining is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
