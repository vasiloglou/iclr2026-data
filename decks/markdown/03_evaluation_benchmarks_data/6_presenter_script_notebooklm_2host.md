# Structured Presenter Script

### [SLIDE 1] sl_01_evaluation-benchmarks-and-data-quality
**DIALOGUE:**
- **Speaker 1:** Evaluation, benchmarks, and data quality: the cluster map and its anchor evidence. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting thesis map connecting the talk's clusters to their anchor sources. The takeaway is that evaluation, benchmarks, and data quality. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents grounds that point.

### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Fred Sala keynote: The Art and Science of Benchmarking Agents; Workshop on Scaling Post-training for LLMs (SPOT); Agents in the Wild: Safety, Security, and Beyond; CAO oral talk: DISCO; and RSI workshop talk: Evaluation and RL for Self-Improving.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Local Success Does Not Compose; Proof Flow poster; and Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_why-static-averages-no-longer-certify-depl
**DIALOGUE:**
- **Speaker 1:** Why static averages no longer certify deployment readiness: Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a map connecting Contrast between the old single-average leaderboard and the new measurement-contract view spanning multiple reliability axes. |. The reason to care is that why static averages no longer certify deployment readiness. AIWILD talk: From Capability to Reliability and Safety: Evaluating AI Agents supplies the evidence anchor.

### [SLIDE 4] sl_03_failure-modes-that-a-single-number-cannot
**DIALOGUE:**
- **Speaker 1:** Failure modes that a single number cannot represent: Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. RSI workshop talk: Evaluation and RL for Self-Improving AI is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a coverage matrix for Matrix mapping each failure mode to how it corrupts the average and to the contract clause that addresses it. | components. So read the visual as evidence that failure modes that a single number cannot represent. RSI workshop talk: Evaluation and RL for Self-Improving AI grounds that point.

### [SLIDE 5] sl_04_designing-the-contract-dimensions-of-relia
**DIALOGUE:**
- **Speaker 1:** Designing the contract: dimensions of reliability-oriented: Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring output. Fred Sala keynote: The Art and Science of Benchmarking Agents is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a layered architecture view of Layered diagram of a benchmark measurement contract built from Sala's design dimensions feeding a transparent scoring. The takeaway is that designing the contract: dimensions of reliability-oriented. Fred Sala keynote: The Art and Science of Benchmarking Agents is the source behind that claim.

### [SLIDE 6] sl_05_static-benchmark-scores-collapse-under-rea
**DIALOGUE:**
- **Speaker 1:** Static benchmark scores collapse under realistic agentic workflows: Paired bars contrasting each agent's static-benchmark score against its realistic-workflow score, with human baseline reference. WebDS: An End-to-End Benchmark for Web-based Data Science is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. That matters because static benchmark scores collapse under realistic agentic workflows. WebDS: An End-to-End Benchmark for Web-based Data Science supplies the evidence anchor.

### [SLIDE 7] sl_06_in-the-wild-tool-use-exposes-a-robustness
**DIALOGUE:**
- **Speaker 1:** In-the-wild tool use exposes a robustness floor near zero: A multi-step function-call chain over a hidden dependency DAG, highlighting where unknown-state errors propagate and where state reminders intervene. Benchmarking LLM Tool-Use in the Wild is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that in-the-wild tool use exposes a robustness floor near zero. Benchmarking LLM Tool-Use in the Wild grounds that point.

### [SLIDE 8] sl_07_human-centric-arenas-reverse-rankings-stat
**DIALOGUE:**
- **Speaker 1:** Human-centric arenas reverse rankings static benchmarks produce: A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories driving reversals. Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a coverage matrix for A ranking comparison showing static-benchmark order versus human-preference order, annotated with the failure categories. So read the visual as evidence that human-centric arenas reverse rankings static benchmarks produce. Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents is the source behind that claim.

### [SLIDE 9] sl_08_coordination-is-a-failure-surface-scores-c
**DIALOGUE:**
- **Speaker 1:** Coordination is a failure surface scores cannot see: Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. MALGAI talk: CooperaBench is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a map connecting Single-agent versus two-agent performance with the coordination failure modes mapped onto the inter-agent communication channel. |. The takeaway is that coordination is a failure surface scores cannot see. MALGAI talk: CooperaBench supplies the evidence anchor.

### [SLIDE 10] sl_09_trajectory-observability-is-the-missing-ev
**DIALOGUE:**
- **Speaker 1:** Trajectory observability is the missing evaluation infrastructure: Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface leaderboard score. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a layered architecture view of Evaluation stack where logged trajectories feed a diagnostic layer that exposes hidden behaviors beneath the surface. That matters because trajectory observability is the missing evaluation infrastructure. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation grounds that point.

### [SLIDE 11] sl_10_executable-verification-catches-what-answe
**DIALOGUE:**
- **Speaker 1:** Executable verification catches what answer matching misses: Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end verification. Local Success Does Not Compose: Benchmarking Large Language Models for Compositional Formal Verification is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a coverage matrix for Answer-matching scores vs verifier-checked scores across local and compositional tasks, showing collapse under end-to-end. The reason to care is that executable verification catches what answer matching misses. Local Success Does Not Compose: Benchmarking Large Language Models for Compositional Formal Verification is the source behind that claim.

### [SLIDE 12] sl_11_scoring-proofs-by-structure-syntax-and-sem
**DIALOGUE:**
- **Speaker 1:** Scoring proofs by structure, syntax, and semantics jointly: Proof Flow's three-stage pipeline feeding a DAG-enforced proof score with structure, syntax, and semantics components. Proof Flow poster is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that scoring proofs by structure, syntax, and semantics jointly. Proof Flow poster supplies the evidence anchor.

### [SLIDE 13] sl_12_process-level-checks-reveal-pass-1-hides-r
**DIALOGUE:**
- **Speaker 1:** Process-level checks reveal pass@1 hides reasoning gaps: Comparison of pass@1 against perfect reasoning rate across tasks, showing a persistent gap that answer-level metrics conceal. Dagmaf poster is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that process-level checks reveal pass@1 hides reasoning gaps. Dagmaf poster grounds that point.

### [SLIDE 14] sl_13_accuracy-is-not-a-proxy-for-reasoning-fait
**DIALOGUE:**
- **Speaker 1:** Accuracy is not a proxy for reasoning faithfulness: Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. RFEval: Benchmarking Reasoning Faithfulness under Counterfactual Reasoning Intervention in Large Reasoning Models is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a map connecting Accuracy on one axis, faithfulness on the other, showing RL objectives moving models toward high accuracy but lower faithfulness. |. That matters because accuracy is not a proxy for reasoning faithfulness. RFEval: Benchmarking Reasoning Faithfulness under Counterfactual Reasoning Intervention in Large Reasoning Models is the source behind that claim.

### [SLIDE 15] sl_14_llm-judges-are-inconsistent-measurements-n
**DIALOGUE:**
- **Speaker 1:** LLM judges are inconsistent measurements, not oracles: Pipeline from judge score distribution through naive collapse (inconsistent verdicts) versus distribution-sensitive aggregation (consistent verdicts). TrustJudge: Inconsistencies of LLM-as-a-Judge and How to Alleviate Them is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that lLM judges are inconsistent measurements, not oracles. TrustJudge: Inconsistencies of LLM-as-a-Judge and How to Alleviate Them supplies the evidence anchor.

### [SLIDE 16] sl_15_judges-leak-preference-for-their-own-famil
**DIALOGUE:**
- **Speaker 1:** Judges leak preference for their own family and synthetic kin: Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. Paper/poster: LLM leaderboard robustness is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a coverage matrix for Matrix of bias sources versus magnitude, showing leakage drivers and agreement bias with mitigation deltas. | components. So read the visual as evidence that judges leak preference for their own family and synthetic kin. Paper/poster: LLM leaderboard robustness grounds that point.

### [SLIDE 17] sl_16_incentive-compatible-judging-when-no-stron
**DIALOGUE:**
- **Speaker 1:** Incentive-compatible judging when no strong judge exists: Peer prediction mechanism: multiple model answers scored by mutual informativeness rather than by a stronger external judge. Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that incentive-compatible judging when no strong judge exists. Truthfulness Despite Weak Supervision: Evaluating and Training LLMs Using Peer Prediction is the source behind that claim.

### [SLIDE 18] sl_17_rankings-are-fragile-and-demographically-c
**DIALOGUE:**
- **Speaker 1:** Rankings are fragile and demographically contingent: Fragility and divergence chart: ranking flips under small preference drops alongside divergent orderings across demographic slices. Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. That matters because rankings are fragile and demographically contingent. Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings supplies the evidence anchor.

### [SLIDE 19] sl_18_cheaper-calibrated-evaluation-bayesian-con
**DIALOGUE:**
- **Speaker 1:** Cheaper, calibrated evaluation: Bayesian, condensed, and costed: Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO, EssenceBench, and Cost-of-Pass. Don’t Pass@k: A Bayesian Framework for Large Language Model Evaluation is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a comparison table covering Tradeoff map of evaluation budget versus ranking fidelity and uncertainty, plotting Pass@k, Bayesian, DISCO. The reason to care is that cheaper, calibrated evaluation: Bayesian, condensed, and costed. Don’t Pass@k: A Bayesian Framework for Large Language Model Evaluation grounds that point.

### [SLIDE 20] sl_19_frontier-models-collapse-on-expert-authore
**DIALOGUE:**
- **Speaker 1:** Frontier models collapse on expert-authored physics theory: Bar chart contrasting frontier-model success on expert physics benchmarks against the much higher numbers typical of generic QA leaderboards. CMT-Benchmark: A Benchmark for Condensed Matter Theory Built by Expert Researchers is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that frontier models collapse on expert-authored physics theory. CMT-Benchmark: A Benchmark for Condensed Matter Theory Built by Expert Researchers is the source behind that claim.

### [SLIDE 21] sl_20_scaling-and-medical-fine-tuning-do-not-buy
**DIALOGUE:**
- **Speaker 1:** Scaling and medical fine-tuning do not buy expert validity: Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. Can Large Language Models Match the Conclusions of Systematic Reviews? is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a coverage matrix for Matrix of capability levers (reasoning, size, medical FT, language) against whether they improve expert-grounded validity. |. The takeaway is that scaling and medical fine-tuning do not buy expert validity. Can Large Language Models Match the Conclusions of Systematic Reviews? supplies the evidence anchor.

### [SLIDE 22] sl_21_realistic-synthesis-tasks-break-agents-tha
**DIALOGUE:**
- **Speaker 1:** Realistic synthesis tasks break agents that ace generic QA: Pipeline showing how realistic synthesis-task design surfaces hallucination and information-management failures invisible to short-form QA. A Benchmark for Deep Information Synthesis is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a source-grounded visual that maps named evidence to the slide takeaway. That matters because realistic synthesis tasks break agents that ace generic QA. A Benchmark for Deep Information Synthesis grounds that point.

### [SLIDE 23] sl_22_hidden-shortcuts-when-a-benchmark-measures
**DIALOGUE:**
- **Speaker 1:** Hidden shortcuts: when a benchmark measures the artifact,: Two parallel shortcut paths: a VQA item solved via image-only dependency, and a molecular item solved via orientation bias, both bypassing the intended reasonin. Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that hidden shortcuts: when a benchmark measures the artifact. Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional is the source behind that claim.

### [SLIDE 24] sl_23_contamination-after-rl-post-training-makes
**DIALOGUE:**
- **Speaker 1:** Contamination after RL post-training makes leakage: Pipeline showing contamination entering at the RL stage, standard detectors failing, and Self-Critique/RL-MIA recovering signal via policy-collapse signatures. Detecting Data Contamination from Reinforcement Learning Post-training for Large Language Models is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that contamination after RL post-training makes leakage. Detecting Data Contamination from Reinforcement Learning Post-training for Large Language Models supplies the evidence anchor.

### [SLIDE 25] sl_24_curation-and-verification-decide-what-trai
**DIALOGUE:**
- **Speaker 1:** Curation and verification decide what training data actually: Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths that plateau or collapse. Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting Map contrasting curated/verified data paths that improve or sustain capability against raw-scale and unfiltered-synthetic paths. The takeaway is that curation and verification decide what training data actually. Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy grounds that point.

### [SLIDE 26] sl_25_data-quality-is-a-scaling-variable-so-the
**DIALOGUE:**
- **Speaker 1:** Data quality is a scaling variable, so the score is a measurement: A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit, and artifact audit inputs. Scaling Laws Revisited: Modeling the Role of Data Quality in Language Model Pretraining is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a layered architecture view of A measurement-contract schema wrapping a raw score with provenance, quality parameter, contamination audit,. That matters because data quality is a scaling variable, so the score is a measurement. Scaling Laws Revisited: Modeling the Role of Data Quality in Language Model Pretraining is the source behind that claim.

### [SLIDE 27] s-resources
**DIALOGUE:**
- **Speaker 1:** Prepared by Nikolaos Vasiloglou.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that sources & further reading.
