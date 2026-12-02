# Evaluation, benchmarks, and data quality
Status: deep-narrative-v1

## Executive Summary

The central shift in the evaluation evidence is not simply that the field produced more benchmarks; it is that evaluation is being rebuilt as reliability infrastructure. Across the source pack, static leaderboards and single-number averages are repeatedly treated as inadequate proxies for deployment readiness. The new evaluation pattern is live or contamination-aware when leakage matters, trajectory-level when agents interact with tools and environments, executable or formally checked when correctness can be verified, expert-grounded when domain validity matters, statistically calibrated when judges or rankings are noisy, and data-quality-aware when artifacts or training-set overlap can manufacture apparent progress.

This matters because the same model can look strong under conventional benchmarks and brittle under realistic workflows. The clearest examples come from agentic evaluation. BIRD-INTERACT, WebDS, Tool-use-in-the-Wild, Tool Decathlon, Computer Agent Arena, FeatureBench, Holistic Agent Leaderboard, and the AIWILD talk “From Capability to Reliability and Safety: Evaluating AI Agents” all push evaluation away from one-shot task completion and toward multi-step interaction, tool use, recovery, cost, safety, and human preference. Reported results in the source pack show large drops when tasks become interactive or deployment-like: BIRD-INTERACT reports GPT-5 completing 8.67% in a full conversational setting and 17.00% in an agentic setting; WebDS reports Browser Use at 80% on Web Voyager but 15% on WebDS, versus humans at about 90%; FeatureBench reports Claude 4.5 Opus at 74.4% on SWE-bench but 11.0% FeatureBench success.

The second major change is methodological: benchmark authors are increasingly asking whether their measurement process is valid. VERINA and “Local Success Does Not Compose” use verifiable or compositional correctness to expose failures hidden by syntactic success or local checks. TrustJudge, Doubly Robust LLMs-as-Judge, “Don’t Pass@k,” and ranking-fragility work treat evaluation outputs as noisy measurements requiring calibration, uncertainty estimates, and robustness analysis. Multimodal and scientific benchmarks similarly reject generic accuracy as sufficient, replacing it with spatial, temporal, physical, clinical, legal, molecular, or expert rubrics.

Finally, data quality is no longer separable from evaluation. Common Corpus, GneissWeb, DeepMath-103K, Nemotron-CC-Math, Skywork-Reward-V2, SPICE, Visual Compositional Tuning, “Why Less is More (Sometimes),” “Scaling Laws Revisited,” and “Take Note: Your Molecular Dataset Is Probably Aligned” all support the same conclusion: dataset provenance, filtering, decontamination, preference consistency, synthetic-data verification, and artifact audits determine both what models learn and what benchmarks appear to measure. The field-level implication is that future model claims will need to report not just a score, but the measurement contract behind the score.

## Key Findings

- **Evaluation is shifting from static leaderboards to reliability-oriented infrastructure.** The reconciliation evidence identifies dynamic or contamination-resistant benchmarks, process diagnostics, executable verification, expert rubrics, calibrated judges, and data-quality controls as the dominant pattern across papers and transcripts. Sources include BeyondBench (`paper_abstract:mIKqVWGjwI`), LiveClin (`paper_abstract:z85kARAoyD`), TrustJudge (`paper_abstract:4uPyOCeN6U`), VERINA (`paper_abstract:0A4Uf88pog`), and Common Corpus (`paper_abstract:0wSlFpMsGb`).

- **Agent evaluation is the strongest realism turn.** BIRD-INTERACT (`paper_abstract:nHrYBGujps`), WebDS (`paper_abstract:7cHhcrbr6x`), Benchmarking LLM Tool-Use in the Wild (`paper_abstract:yz7fL5vfpn`), The Tool Decathlon (`paper_abstract:z53s5p0qhf`), Computer Agent Arena (`paper_abstract:3x4SDbXbgl`), FeatureBench (`paper_abstract:41xrZ3uGuI`), and Holistic Agent Leaderboard (`paper_abstract:vUaY1t64ZZ`) all evaluate agents in richer environments than conventional single-turn tasks.

- **Reported agent performance drops sharply under workflow-style evaluation.** The source pack reports BIRD-INTERACT GPT-5 completion at 8.67% full conversational and 17.00% agentic setting (`paper_abstract:nHrYBGujps`); WebDS reports Browser Use at 80% on Web Voyager but 15% on WebDS, while humans are about 90% (`paper_abstract:7cHhcrbr6x`); FeatureBench reports Claude 4.5 Opus at 74.4% on SWE-bench but 11.0% FeatureBench success (`paper_abstract:41xrZ3uGuI`).

- **Formal and executable evaluation is becoming a gold standard where feasible.** VERINA benchmarks verifiable code generation over code, specification, and proof generation (`paper_abstract:0A4Uf88pog`), while “Local Success Does Not Compose” is cited as evidence that local correctness does not guarantee compositional correctness (`paper_abstract:y4kAMUBqLq`). Clark, from the transcript evidence, targets semantic code search rather than lexical shortcut use (`speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00000`, `speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00001`).

- **LLM-as-judge is useful but not settled science.** TrustJudge addresses inconsistencies in LLM-as-judge evaluation (`paper_abstract:4uPyOCeN6U`), Doubly Robust LLMs-as-Judge frames judging as a statistical-inference problem under selection or covariate issues (`speech_transcript:175018b418890d6cac4956a8:segment:00000`, `speech_transcript:175018b418890d6cac4956a8:segment:00001`), and ranking-fragility papers show that benchmark orderings can be unstable (`paper_abstract:jNiEMDsRgc`, `paper_abstract:cReExMQLiK`).

- **Multimodal evaluation is moving from perception recognition to integrated reasoning.** VideoReasonBench (`paper_abstract:1Mblo6U8kp`), MMR-V (`paper_abstract:xk8EqWDPQw`), IV-Bench (`paper_abstract:3di7ct0iOJ`), Multi-modal Data Spectrum (`paper_abstract:tTGdt3ZKca`), Agent X (`speech_transcript:1457152129fdf335b2e7a646:segment:00000`), and 3DCS / Molecular IQ (`speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`) emphasize cross-modal grounding, spatial and temporal reasoning, geometry, chirality, and energy rather than simple image or text recognition.

- **Expert-grounded scientific and medical benchmarks expose failures hidden by generic QA.** CMPhysBench (`paper_abstract:3d0FRYx0D0`), CMT-Benchmark (`paper_abstract:pX6B28ynNh`), EarthSE (`paper_abstract:jyYE06FL8G`), MedAraBench (`paper_abstract:1BXojAgNrg`), CounselBench (`paper_abstract:8MBYRZHVWT`), FETAL-GAUGE (`paper_abstract:AHZuGrWZ0d`), LiveClin (`paper_abstract:z85kARAoyD`), and systematic-review evaluation (`paper_abstract:uIJyYkOgAy`) all point to the need for domain-aligned validity criteria.

- **Safety evaluation is becoming situated and pluralistic.** SoSBench evaluates safety alignment across six scientific domains (`paper_abstract:2Td8r7KYK2`); GhostEI-Bench evaluates mobile-agent resilience to environmental injection (`paper_abstract:2zi9z2geAO`); MCP-SafetyBench, OpenAgentSafety, ManagerBench, PluriHarms, and SocialHarmBench expand safety evaluation beyond generic harmful-text refusal (`paper_abstract:7XYjeL46co`, `paper_abstract:xggSxCFQbA`, `paper_abstract:KsmTaPygR9`, `paper_abstract:u7lXflJQX9`, `paper_abstract:xWTjMkkjrO`).

- **Data quality is becoming a first-class scaling and evaluation variable.** Common Corpus is described as roughly 2T permissively licensed tokens and GneissWeb as roughly 10T filtered tokens (`paper_abstract:0wSlFpMsGb`, `paper_abstract:NRWUAo075J`); DeepMath-103K and Nemotron-CC-Math emphasize decontaminated or verifiable math data (`paper_abstract:kHB5Te5IWm`, `paper_abstract:rhPnkTKfMy`); Skywork-Reward-V2 emphasizes preference-data curation (`paper_abstract:ofgxkMLqic`).

## Detailed Analysis

### 1. From leaderboard scores to measurement contracts

The dominant pattern across the evidence is that benchmark papers are no longer treating “more tasks plus a leaderboard” as enough. Instead, they are specifying what kind of validity a benchmark is supposed to provide: contamination resistance, executable correctness, process observability, domain fidelity, or statistical stability. This is a methodological escalation. The score is becoming only the visible output of a broader measurement contract.

Dynamic and leakage-resistant evaluation sits at the center of this shift. BeyondBench is characterized as algorithmically generated and deterministically verified reasoning evaluation (`paper_abstract:mIKqVWGjwI`), while LiveClin and forecasting-evaluation work are cited as examples of live or leakage-resistant evaluation in clinical and forecasting domains (`paper_abstract:z85kARAoyD`, `paper_abstract:E0WSAugJ0j`, `paper_abstract:8MBYRZHVWT`, `paper_abstract:AHZuGrWZ0d`, `paper_abstract:h2p5eOFpcF`). The logic is straightforward: once public benchmarks become training data, static public test sets no longer cleanly separate capability from memorization or benchmark adaptation.

But the evidence also makes clear that live, hidden, or generated tests are not free wins. They create trade-offs against reproducibility, transparency, and fair longitudinal comparison. Public benchmarks let the community debug failure modes; hidden or generated tests reduce gaming but can obscure why systems fail. The field-level interpretation is that benchmark governance is becoming as important as benchmark construction: future evaluations need archival versions, contamination audits, update policies, and transparent scoring contracts even when test items are not fully public.

This is why data quality and benchmark quality converge. Contamination detection is described as fragile after RL post-training (`paper_abstract:EjiJmiA6ea`, `paper_abstract:bhR00j6Mku`), meaning that one cannot simply assume that post-training has washed out leakage artifacts. Evaluation increasingly needs to track training data provenance, benchmark exposure, synthetic-data sources, and whether the model family being evaluated also helped generate, filter, or judge the benchmark.

### 2. Agent benchmarks: from final answers to trajectories

Agent evaluation is the most concrete example of the field’s realism turn. The AIWILD transcript segment from Bing Liu’s “From Capability to Reliability and Safety: Evaluating AI Agents” explicitly frames the shift as moving from static, single-turn benchmarks toward complex, multi-step and multi-agent autonomous systems that interact with tools and engineering environments (`speech_transcript:0d022da1ec8edbb2608ff35afdb6b:segment:00011`; talk metadata in source pack: `ICLR.cc/2026/Workshop/AIWILD`, timestamp 1603.602–1780.323, path `storage/workshops/talk-media/AIWILD/embedded-audio/talk_media_001_157d4e6078-raw.mp3`). Related AIWILD segments emphasize long-horizon evaluation, deployment evaluation, ambiguity, and human-in-the-loop reliability.

The benchmark evidence aligns with that framing. BIRD-INTERACT evaluates dynamic text-to-SQL interaction rather than isolated query generation (`paper_abstract:nHrYBGujps`). WebDS evaluates web-based data-science workflows (`paper_abstract:7cHhcrbr6x`). Benchmarking LLM Tool-Use in the Wild and The Tool Decathlon evaluate tool use in more varied or realistic settings (`paper_abstract:yz7fL5vfpn`, `paper_abstract:z53s5p0qhf`). Computer Agent Arena introduces human-centric evaluation and analysis of computer-use agents (`paper_abstract:3x4SDbXbgl`). FeatureBench targets complex feature development rather than localized software patches (`paper_abstract:41xrZ3uGuI`). Web Arbiter / WebPRM Bench, from the poster transcript evidence, uses process reward modeling for web agents and long-horizon decision-making (`speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`).

The reported results are important because they show that the move to realism is not cosmetic. BIRD-INTERACT reports GPT-5 at 8.67% completion in the full conversational setting and 17.00% in the agentic setting. WebDS reports Browser Use at 80% on Web Voyager but only 15% on WebDS, while humans are about 90%. Tool-use evidence reports no WildToolBench model above 15% and Toolathlon’s best at 38.6%. FeatureBench reports Claude 4.5 Opus at 74.4% on SWE-bench but 11.0% FeatureBench success. These numbers, as source-pack summary claims, should be treated as paper-reported rather than independently verified, but they strongly support the narrative: static task success does not transfer automatically to end-to-end work.

The field-level lesson is that agent evaluation needs trajectory observability. Final success alone cannot distinguish bad planning, wrong tool choice, stale memory, unsafe action, missing clarification, poor recovery, excessive cost, or environment misunderstanding. Process metrics are not a replacement for outcome metrics, because they can themselves be gamed, but they are necessary diagnostics for explaining why long-horizon systems fail.

### 3. Executable correctness, formal verification, and semantic robustness

A second evaluation axis is verifiability. Where a task admits an external checker, the source pack suggests that the field increasingly prefers it to subjective grading. VERINA introduces a benchmark for verifiable code generation by LLMs, covering code, specification, and proof generation (`paper_abstract:0A4Uf88pog`). “Local Success Does Not Compose” is cited as evidence for compositional formal-verification failures (`paper_abstract:y4kAMUBqLq`). “Don’t Pass@k” proposes a Bayesian alternative to Pass@k, reflecting concern that stochastic code-generation metrics can overstate confidence or obscure uncertainty (`paper_abstract:PTXi3Ef4sT`).

This formal/executable turn is also visible in code-search evaluation. Clark, from the transcript evidence, is presented as a robust code search benchmark designed to evaluate semantic understanding rather than superficial lexical features (`speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00000`, `speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00001`; source artifact path `cache/acquisition-downloads/media_asset/poster-10007416/slideslive_audio/raw.mp3`). The benchmark’s premise is that models can achieve high apparent retrieval performance by relying on shallow overlaps rather than program meaning. That is the same failure mode seen across broader evaluation: when the benchmark permits shortcuts, models optimize the shortcut.

The deeper interpretation is that executable evaluation does two things at once. First, it raises the bar for correctness by checking behavior rather than surface plausibility. Second, it makes benchmark artifacts more visible: if local checks pass but composition fails, the evaluation target was under-specified. This is particularly important for coding agents, where a patch can pass local tests but break integration, security, maintainability, or downstream behavior. FeatureBench’s contrast with SWE-bench-style performance illustrates why end-to-end development benchmarks are emerging as complements to patch-level tests.

The limitation is that not all domains have clean verifiers. Formal proof, SQL execution, unit tests, and physics-derived labels can be strong when available, but open-ended writing, counseling, medical reasoning, and agent collaboration require hybrid evaluation. That pushes the field toward calibrated judges and expert rubrics rather than pure automation.

### 4. LLM-as-judge becomes a statistical measurement problem

Automated judging is necessary for scale, especially for open-ended outputs, but the evidence base is skeptical of treating it as ground truth. TrustJudge addresses inconsistencies in LLM-as-a-judge methods and proposes a probabilistic framework to improve reliability (`paper_abstract:4uPyOCeN6U`). Doubly Robust LLMs-as-Judge frames judge evaluation under statistical-inference concerns such as selection or covariate issues (`speech_transcript:175018b418890d6cac4956a8:segment:00000`, `speech_transcript:175018b418890d6cac4956a8:segment:00001`). GuidedBench studies discrepancies in jailbreak-method evaluation (`paper_abstract:ZVg8y3ibyM`).

Ranking fragility is another signal that evaluation needs uncertainty. “Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings” and “How Reliable is Language Model Micro-Benchmarking?” are cited as evidence that leaderboard orderings can be unstable, especially when differences are small or preference data are sparse (`paper_abstract:jNiEMDsRgc`, `paper_abstract:cReExMQLiK`). “Rethinking LLM Evaluation: Can We Evaluate LLMs with 200× Less Data?” suggests efficient or compressed evaluation may preserve central ranking signal in some settings (`paper_abstract:lZlZjSxdio`), but the reconciliation cautions that compression can miss rare failures, safety tails, demographic harms, or model-specific brittleness.

The right abstraction is that evaluation is an estimation problem. A benchmark score estimates latent task competence under a sampling design; an LLM judge estimates human or expert preference under a noisy measurement model; a leaderboard estimates pairwise or aggregate dominance under uncertainty. Once framed this way, confidence intervals, sensitivity analysis, demographic stratification, family leakage audits, and cost-aware evaluation become core methodology rather than optional reporting.

Cost-of-Pass adds another dimension by introducing economic evaluation (`paper_abstract:vC9S20zsgN`). This matters because deployment decisions are not based only on whether a model can eventually solve a task; they depend on how many samples, retries, tools, tokens, human interventions, and failed actions are required. For agents especially, cost and reliability are inseparable.

### 5. Domain validity: science, medicine, molecules, finance, and safety

The source pack shows a broad move away from generic QA toward expert-grounded evaluation. CMPhysBench evaluates LLMs in condensed matter physics and proposes a SEED scoring metric (`paper_abstract:3d0FRYx0D0`); CMT-Benchmark also evaluates condensed-matter physics, with reported GPT-5 solving 30% and an average of 11.4±2.1% across 17 models (`paper_abstract:pX6B28ynNh`). EarthSE evaluates Earth scientific exploration capability (`paper_abstract:jyYE06FL8G`). MedAraBench introduces a large-scale Arabic medical QA dataset and benchmark (`paper_abstract:1BXojAgNrg`). CounselBench, FETAL-GAUGE, LiveClin, and systematic-review evaluation extend this pattern into clinical and health evidence synthesis (`paper_abstract:8MBYRZHVWT`, `paper_abstract:AHZuGrWZ0d`, `paper_abstract:z85kARAoyD`, `paper_abstract:uIJyYkOgAy`).

The poster evidence adds molecular and financial examples. 3DCS / Molecular IQ evaluates 3D molecular models on geometry, chirality, and energy, motivated by drug discovery and molecular recognition (`speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`; source artifact path `cache/acquisition-downloads/media_asset/poster-10010228/slideslive_audio/raw.mp3`). EDI-Net Bench is summarized as an evaluation benchmark for financial fraud detection and other complex financial tasks, motivated by the lack of realistic finance benchmarks compared with coding (`speech_transcript:183e350e87319e02e9d7762b:segment:00000`; source artifact path `cache/acquisition-downloads/media_asset/poster-10010730/slideslive_audio/raw.mp3`).

Safety evaluation follows the same domain-validity logic. SoSBench evaluates safety alignment across six scientific domains (`paper_abstract:2Td8r7KYK2`). GhostEI-Bench evaluates mobile vision-language agents under environmental injection attacks in dynamic on-device environments (`paper_abstract:2zi9z2geAO`). MCP-SafetyBench, OpenAgentSafety, ManagerBench, PluriHarms, and SocialHarmBench expand safety beyond generic refusal, toward tool workflows, autonomous trade-offs, and pluralistic harms (`paper_abstract:7XYjeL46co`, `paper_abstract:xggSxCFQbA`, `paper_abstract:KsmTaPygR9`, `paper_abstract:u7lXflJQX9`, `paper_abstract:xWTjMkkjrO`).

The field-level interpretation is that high-stakes domains require criteria that reflect the ontology of the domain. Medical evaluation needs clinical relevance, uncertainty, leakage controls, and expert validity. Molecular evaluation needs physical plausibility and 3D structure. Financial fraud evaluation needs realistic adversarial and operational settings. Safety evaluation needs situated risk, not just a universal “safe/unsafe” text label.

### 6. Multimodal benchmarks: from recognizing content to integrating evidence

Multimodal evaluation is undergoing its own version of the realism turn. The source pack distinguishes perception from integrated reasoning. VideoReasonBench and MMR-V stress long-range video and multimodal deep reasoning (`paper_abstract:1Mblo6U8kp`, `paper_abstract:xk8EqWDPQw`). IV-Bench evaluates image-grounded video perception and reasoning (`paper_abstract:3di7ct0iOJ`). FRIEDA, MMSI-Bench, GTR-Bench, and 3D spatial reasoning work expose spatial or 3D shortcut reliance and human-model gaps (`paper_abstract:3vlMiJwo8b`, `paper_abstract:bMINsPQpME`, `paper_abstract:QQCadccQqU`, `paper_abstract:fWWUPOb0CT`, `paper_abstract:gHRoX4vXm3`, `paper_abstract:r7rUDgGYC4`, `paper_abstract:ecJDyT5qIQ`, `paper_abstract:jXDZJAfRZB`). Multi-modal Data Spectrum argues that multimodal datasets are multi-dimensional and can contain single-modality shortcuts (`paper_abstract:tTGdt3ZKca`).

Agent X, from transcript evidence, evaluates deep multimodal reasoning and tool use in vision-centric agentic tasks, emphasizing limitations in planning and execution (`speech_transcript:1457152129fdf335b2e7a646:segment:00000`; source artifact path `cache/acquisition-downloads/media_asset/poster-10009109/slideslive_audio/raw.mp3`). This is important because it connects multimodal evaluation to agent evaluation: a model may correctly identify objects in an image but fail to plan, call tools, update state, or execute a vision-grounded workflow.

The reported VideoReasonBench numbers in the reconciliation are stark: GPT-4o at 6.9% and Gemini-2.5-Pro with thinking at 56.0% (`paper_abstract:1Mblo6U8kp`, `paper_abstract:xk8EqWDPQw`). Again, these should be treated as abstract/talk-sourced claims, but they reinforce the same conclusion as the agent benchmarks: when evaluation requires integration over time, modalities, and reasoning steps, apparent capability can collapse.

The main limit is benchmark design complexity. Multimodal benchmarks must prevent language-only shortcuts, image-only shortcuts, dataset bias, and answer-pattern leakage. They also need evidence localization: not just whether the answer is correct, but whether the model used the right frame, region, object, relation, or temporal event. Otherwise, a benchmark may measure prior knowledge or annotation artifacts rather than grounded perception.

### 7. Data quality as evaluation validity

The data-quality evidence makes the evaluation story circular in the productive sense: better data improves models, but better data governance is also required to know what evaluation means. Common Corpus and GneissWeb represent large-scale ethical or filtered pretraining corpora, with the reconciliation noting about 2T permissively licensed tokens for Common Corpus and about 10T filtered tokens for GneissWeb (`paper_abstract:0wSlFpMsGb`, `paper_abstract:NRWUAo075J`). DeepMath-103K and Nemotron-CC-Math emphasize decontaminated or verifiable math data (`paper_abstract:kHB5Te5IWm`, `paper_abstract:rhPnkTKfMy`). Skywork-Reward-V2 focuses on preference-data curation through human-AI synergy (`paper_abstract:ofgxkMLqic`).

Several papers support the thesis that “less but better” data can matter. SPICE, Visual Compositional Tuning, and “Why Less is More (Sometimes)” are cited as evidence for curation and quality over raw scale (`paper_abstract:073WQjmWKU`, `paper_abstract:8KcjEygedc`, `paper_abstract:9rCRy58TPF`). “Scaling Laws Revisited” models the role of data quality (`paper_abstract:x54wwB6QvL`). “Take Note: Your Molecular Dataset Is Probably Aligned” warns that molecular dataset artifacts can create spurious success (`paper_abstract:zrCGvLOrTL`).

Adjacent source-pack chunks support this theme cautiously. “Algorithmic Guarantees for Distilling Supervised and Offline RL Dataset” addresses compact synthetic datasets intended to mimic training data performance (`speech_transcript:9362bb887833d339ee355f9b`), while the corruptible-labels transcript discusses reliable predictions when observed labels may be noisy and privileged training-time information explains corruption (`speech_transcript:70a1eb5d7cb86dd8771e783d`). These are not central benchmark papers in the source pack, but they reinforce the broader point: label noise, dataset compression, and training-only metadata affect what evaluation scores mean.

The risk is recursive contamination. Synthetic data and synthetic benchmarks can help generate fresh tasks and scale evaluation, but they also create circularity if the same model families generate, filter, judge, and train on related distributions. The source pack’s Sci4DL / VerifAI references on self-consumption and synthetic-data verification support this caveat (`speech_transcript:0e023d49de1939bada20312a:segment:00175`, `speech_transcript:0e023d49de1939bada20312a:segment:00176`, `speech_transcript:0e023d49de1939bada20312a:segment:00180`, `speech_transcript:0e023d49de1939bada20312a:segment:00181`, `speech_transcript:206b004d229c4d496856e918:segment:00096`). The safest interpretation is that data quality is now a measurement variable, not just a training variable.

## Slide Brief

- **Slide seed 1 — “Evaluation is becoming reliability infrastructure.”**
Static leaderboards are giving way to live/hidden/generated tests, trajectory diagnostics, formal checks, calibrated judges, expert rubrics, and data-quality audits.

- **Slide seed 2 — “Agents collapse under realistic workflows.”**
BIRD-INTERACT, WebDS, Tool-use-in-the-Wild, Tool Decathlon, Computer Agent Arena, FeatureBench, and AIWILD evidence show that multi-step tool environments expose failures hidden by one-shot benchmarks.

- **Slide seed 3 — “Judge the judge.”**
TrustJudge, Doubly Robust LLMs-as-Judge, Bayesian alternatives to Pass@k, ranking-fragility work, and micro-benchmark reliability papers show that evaluation outputs need uncertainty, calibration, and bias analysis.

- **Slide seed 4 — “Domain validity beats generic accuracy.”**
VERINA, CMPhysBench, CMT-Benchmark, MedAraBench, LiveClin, 3DCS / Molecular IQ, Agent X, SoSBench, and GhostEI-Bench show that correctness criteria must match formal, scientific, medical, molecular, multimodal, or safety constraints.

- **Slide seed 5 — “Data quality determines benchmark meaning.”**
Common Corpus, GneissWeb, DeepMath-103K, Nemotron-CC-Math, Skywork-Reward-V2, SPICE, and artifact-audit work make curation, decontamination, and provenance part of evaluation rather than preprocessing.

## References And Sources

- **Research and reconciliation artifacts**
- Research ID: `iclr2026-live-production:03_evaluation_benchmarks_data:d082d866412b`
- Research path: `analysis/provenance/query_plans/03_evaluation_benchmarks_data.json`
- Topic reconciliation JSON: `analysis/topic_reconciliations/03_evaluation_benchmarks_data.json`
- Topic reconciliation Markdown: `analysis/topic_reconciliations/03_evaluation_benchmarks_data.md`
- Paper summary path: `analysis/exhaustive_summaries/03_evaluation_benchmarks_data__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/03_evaluation_benchmarks_data__transcripts.md`
- Full-read topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/03_evaluation_benchmarks_data.json`
- Full-read receipt path: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`

- **Core benchmark and evaluation papers named in source pack**
- VERINA: Benchmarking Verifiable Code Generation — `paper_abstract:0A4Uf88pog`, OpenReview path `https://openreview.net/forum?id=0A4Uf88pog`
- The Lie of the Average: How Class Incremental Learning Evaluation Deceives You? — `paper_abstract:19LHXi9uLw`, OpenReview path `https://openreview.net/forum?id=19LHXi9uLw`
- MedAraBench: Large-scale Arabic Medical Question Answering Dataset and Benchmark — `paper_abstract:1BXojAgNrg`, OpenReview path `https://openreview.net/forum?id=1BXojAgNrg`
- SoSBench: Benchmarking Safety Alignment on Six Scientific Domains — `paper_abstract:2Td8r7KYK2`, OpenReview path `https://openreview.net/forum?id=2Td8r7KYK2`
- GhostEI-Bench: Do Mobile Agent Resilience to Environmental Injection in Dynamic On-Device Environments? — `paper_abstract:2zi9z2geAO`, OpenReview path `https://openreview.net/forum?id=2zi9z2geAO`
- CMPhysBench: A Benchmark for Evaluating Large Language Models in Condensed Matter Physics — `paper_abstract:3d0FRYx0D0`, OpenReview path `https://openreview.net/forum?id=3d0FRYx0D0`
- IV-Bench: A Benchmark for Image-Grounded Video Perception and Reasoning in Multimodal LLMs — `paper_abstract:3di7ct0iOJ`, OpenReview path `https://openreview.net/forum?id=3di7ct0iOJ`
- Computer Agent Arena: Toward Human-Centric Evaluation and Analysis of Computer-Use Agents — `paper_abstract:3x4SDbXbgl`, OpenReview path `https://openreview.net/forum?id=3x4SDbXbgl`
- FeatureBench: Benchmarking Agentic Coding for Complex Feature Development — `paper_abstract:41xrZ3uGuI`, OpenReview path `https://openreview.net/forum?id=41xrZ3uGuI`
- TrustJudge: Inconsistencies of LLM-as-a-Judge and How to Alleviate Them — `paper_abstract:4uPyOCeN6U`, OpenReview path `https://openreview.net/forum?id=4uPyOCeN6U`

- **Additional paper IDs cited through reconciliation**
- BeyondBench — `paper_abstract:mIKqVWGjwI`
- LiveClin — `paper_abstract:z85kARAoyD`
- Pitfalls in Evaluating Language Model Forecasters — `paper_abstract:E0WSAugJ0j`, `paper_abstract:h2p5eOFpcF`
- BIRD-INTERACT — `paper_abstract:nHrYBGujps`
- WebDS — `paper_abstract:7cHhcrbr6x`
- Benchmarking LLM Tool-Use in the Wild — `paper_abstract:yz7fL5vfpn`
- The Tool Decathlon — `paper_abstract:z53s5p0qhf`
- Holistic Agent Leaderboard — `paper_abstract:vUaY1t64ZZ`
- Local Success Does Not Compose — `paper_abstract:y4kAMUBqLq`
- Don’t Pass@k — `paper_abstract:PTXi3Ef4sT`
- VideoReasonBench — `paper_abstract:1Mblo6U8kp`
- MMR-V — `paper_abstract:xk8EqWDPQw`
- Multi-modal Data Spectrum — `paper_abstract:tTGdt3ZKca`
- CMT-Benchmark — `paper_abstract:pX6B28ynNh`
- EarthSE — `paper_abstract:jyYE06FL8G`
- CounselBench — `paper_abstract:8MBYRZHVWT`
- FETAL-GAUGE — `paper_abstract:AHZuGrWZ0d`
- Can Large Language Models Match the Conclusions of Systematic Reviews? — `paper_abstract:uIJyYkOgAy`
- GuidedBench — `paper_abstract:ZVg8y3ibyM`
- Dropping Just a Handful of Preferences Can Change Top Large Language Model Rankings — `paper_abstract:jNiEMDsRgc`
- How Reliable is Language Model Micro-Benchmarking? — `paper_abstract:cReExMQLiK`
- Rethinking LLM Evaluation: Can We Evaluate LLMs with 200× Less Data? — `paper_abstract:lZlZjSxdio`
- HUMAINE — `paper_abstract:kVaE2kYjtV`
- PluriHarms — `paper_abstract:u7lXflJQX9`
- SocialHarmBench — `paper_abstract:xWTjMkkjrO`
- Cost-of-Pass — `paper_abstract:vC9S20zsgN`
- Common Corpus — `paper_abstract:0wSlFpMsGb`
- GneissWeb — `paper_abstract:NRWUAo075J`
- DeepMath-103K — `paper_abstract:kHB5Te5IWm`
- Nemotron-CC-Math — `paper_abstract:rhPnkTKfMy`
- Skywork-Reward-V2 — `paper_abstract:ofgxkMLqic`
- SPICE — `paper_abstract:073WQjmWKU`
- Visual Compositional Tuning — `paper_abstract:8KcjEygedc`
- Why Less is More (Sometimes) — `paper_abstract:9rCRy58TPF`
- Scaling Laws Revisited — `paper_abstract:x54wwB6QvL`
- Take Note: Your Molecular Dataset Is Probably Aligned — `paper_abstract:zrCGvLOrTL`

- **Transcript and artifact sources**
- Bing Liu, “From Capability to Reliability and Safety: Evaluating AI Agents,” AIWILD workshop — `speech_transcript:0d022da1ec8edbb2608ffb54:segment:00011`; path `storage/workshops/talk-media/AIWILD/embedded-audio/talk_media_001_157d4e6078-raw.mp3`
- Clark robust code search benchmark — `speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00000`, `speech_transcript:0671c5f1ab9930ff35afdb6b:segment:00001`; path `cache/acquisition-downloads/media_asset/poster-10007416/slideslive_audio/raw.mp3`
- Web Arbiter / WebPRM Bench — `speech_transcript:0b46e7f0e2d31ccf2c289762:segment:00000`; path `cache/acquisition-downloads/media_asset/poster-10008486/slideslive_audio/raw.mp3`
- 3DCS / Molecular IQ — `speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`; path `cache/acquisition-downloads/media_asset/poster-10010228/slideslive_audio/raw.mp3`
- Agent X — `speech_transcript:1457152129fdf335b2e7a646:segment:00000`; path `cache/acquisition-downloads/media_asset/poster-10009109/slideslive_audio/raw.mp3`
- EDI-Net Bench — `speech_transcript:183e350e87319e02e9d7762b:segment:00000`; path `cache/acquisition-downloads/media_asset/poster-10010730/slideslive_audio/raw.mp3`
- Doubly Robust LLMs-as-Judge — `speech_transcript:175018b418890d6cac4956a8:segment:00000`, `speech_transcript:175018b418890d6cac4956a8:segment:00001`
- Dataset distillation transcript chunk — `speech_transcript:9362bb887833d339ee355f9b`; path `cache/acquisition-downloads/media_asset/poster-10006407/slideslive_audio/raw.mp3`
- Corruptible-labels transcript chunk — `speech_transcript:70a1eb5d7cb86dd8771e783d`; path `cache/acquisition-downloads/media_asset/poster-10006410/slideslive_audio/raw.mp3`

## Cross-References

- **Agent reliability and safety evaluation** — AIWILD workshop evidence, BIRD-INTERACT, WebDS, Tool Decathlon, Computer Agent Arena, FeatureBench, Holistic Agent Leaderboard, ManagerBench, MCP-SafetyBench, OpenAgentSafety.
- **Multimodal reasoning and spatial/video evaluation** — VideoReasonBench, MMR-V, IV-Bench, Agent X, Multi-modal Data Spectrum, 3DCS / Molecular IQ.
- **Formal methods and coding agents** — VERINA, Local Success Does Not Compose, Don’t Pass@k, Clark, FeatureBench.
- **Safety alignment and harms** — SoSBench, GhostEI-Bench, PluriHarms, SocialHarmBench, GuidedBench.
- **Scientific and medical AI evaluation** — CMPhysBench, CMT-Benchmark, EarthSE, MedAraBench, CounselBench, FETAL-GAUGE, LiveClin, systematic-review evaluation.
- **Data curation and training-data governance** — Common Corpus, GneissWeb, DeepMath-103K, Nemotron-CC-Math, Skywork-Reward-V2, SPICE, Scaling Laws Revisited.
- **Visible deep-dive analysis paths**
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd01_how_are_live_hidden_and_al__global.md`
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd02_which_trajectory_level_dia__global.md`
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd03_what_statistical_and_calib__global.md`
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd04_when_generic_metrics_fail__global.md`
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd05_which_data_quality_interve__global.md`
- `analysis/deep_dive_topics/03_evaluation_benchmarks_data__dd06_how_are_multimodal_benchma__global.md`

## Recommendations

- **For follow-up reading, prioritize the papers that change the measurement model, not only the largest benchmarks.** Start with TrustJudge, Don’t Pass@k, FeatureBench, VERINA, BIRD-INTERACT, WebDS, Common Corpus, GneissWeb, and Multi-modal Data Spectrum.

- **For a deck, lead with the “evaluation reset” thesis.** The strongest storyline is that evaluation is moving from scoreboards to reliability infrastructure: live tests, trajectory diagnostics, verifiers, calibrated judges, expert rubrics, and data-quality controls.

- **Use agent benchmarks as the headline empirical contrast.** The large reported gaps between conventional benchmark success and workflow success are the clearest way to communicate why static evaluation is no longer sufficient.

- **Separate “can answer” from “can operate.”** In product or deployment contexts, benchmark suites should report final success, tool trajectory, recovery behavior, safety violations, cost, latency, and human-intervention rate.

- **Treat LLM-as-judge as an estimator, not an oracle.** Require judge calibration, inter-judge agreement, uncertainty intervals, family leakage checks, prompt sensitivity analysis, and periodic human or expert audits.

- **Add data-provenance reporting to evaluation claims.** For any benchmark result, track whether the model may have seen related training data, whether synthetic data were used, whether the judge or generator is model-family-correlated, and whether benchmark artifacts are known.

- **For high-stakes domains, avoid generic aggregate scores as the primary claim.** Medical, scientific, financial, legal, molecular, and safety benchmarks should foreground domain-valid rubrics and failure taxonomies, not only accuracy.

- **For multimodal evaluation, require evidence grounding.** Benchmarks should check whether the model used the right frame, object, spatial relation, modality, or temporal event, not merely whether it produced the correct answer.

## Questions For Further Investigation

- Which live, hidden, or generated benchmark designs best balance contamination resistance with reproducibility and public auditability?

- How should agent benchmarks standardize trajectory logs so that tool choice, memory use, recovery, clarification, cost, and safety can be compared across systems?

- When do process rewards improve evaluation validity, and when do they become new forms of benchmark gaming?

- What calibration standards should be required before LLM-as-judge outputs are accepted for leaderboard rankings or product claims?

- How often do benchmark rankings change under bootstrap resampling, judge replacement, demographic stratification, or small preference-data perturbations?

- Which domains have reliable external verifiers, and where must the field rely on expert rubrics or hybrid human-AI judging?

- How should synthetic benchmark generation be audited to avoid circularity between the models that generate, judge, train on, and are evaluated by synthetic data?

- What minimum data-provenance metadata should accompany future benchmark papers: license, filtering, decontamination method, synthetic fraction, annotator process, known artifacts, and overlap checks?

- How can benchmark compression be used safely without missing rare failures, tail risks, subgroup harms, or long-horizon brittleness?

- Which reported numerical claims in abstracts and talks should be independently verified from full papers before public-facing publication or investment decisions?
