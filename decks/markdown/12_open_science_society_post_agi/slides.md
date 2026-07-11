# Open science becomes accountable infrastructure

<!--
GENERATED: 2026-06-17T23:11:00.391717
PRESENTATION_ID: 12_open_science_society_post_agi
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 12_open_science_society_post_agi
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Open science becomes accountable infrastructure

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003, SRC-010
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_open-science-becomes-accountable-infrastru
BLUEPRINT_CLUSTER_ID: openness-as-accountable-infrastructure
SOURCE_REFS: SRC-001, SRC-002, SRC-003, SRC-010
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003, SRC-010
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 open-science and societal-impact evidence shows openness moving beyond weight release toward accountable infrastructure: data provenance, licensing, recipes, evaluation, release governance, human agency, and scientific verification must be inspectable before accelerated AI systems amplify noise or harm.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 open-science and societal-impact evidence shows openness moving beyond weight release toward accountable infrastructure: data provenance, licensing, recipes, evaluation, release governance, human agency, and scientific verification must be inspectable before accelerated AI systems amplify noise or harm.
-->

---

## Slide 2: Open weights are not open science

- Establish the field-level shift from artifact release to full-stack auditable infrastructure using Common Corpus and the truly-open-model definition.
- Evidence: SRC-001, SRC-002
- Visual: comparison_matrix: Side-by-side of 'open weights' versus 'truly open model' across the inspectable components of the training stack. | components: Weights; Open code; Open data; Data-generation code; Training recipes; Checkpoints; Evaluation methods; Release governance | data: Examples up to 70B parameters | edges: Open weights -> partial reproducibility; Full stack -> auditable reproduction; Hidden provenance -> contamination unverifiable

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_open-weights-are-not-open-science
BLUEPRINT_CLUSTER_ID: openness-as-accountable-infrastructure
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: comparison_matrix: Side-by-side of 'open weights' versus 'truly open model' across the inspectable components of the training stack. | components: Weights; Open code; Open data; Data-generation code; Training recipes; Checkpoints; Evaluation methods; Release governance | data: Examples up to 70B parameters | edges: Open weights -> partial reproducibility; Full stack -> auditable reproduction; Hidden provenance -> contamination unverifiable
NARRATION_BEAT: In his ICBINB talk on truly open, language-specific, safe, factual, and specialized large language models, Preslav Nakov draws the distinction the field needs: a genuinely open model is not just open weights, but open code, open data, the data-generation code, the training recipes, and the checkpoints, with concrete examples up to 70B parameters. Weights alone rarely let a third party reconstruct training dynamics, inspect data provenance, evaluate contamination, or verify that license claims match the actual sources.
FIGURE_NEED: comparison_matrix: Side-by-side of 'open weights' versus 'truly open model' across the inspectable components of the training stack. | components: Weights; Open code; Open data; Data-generation code; Training recipes; Checkpoints; Evaluation methods; Release governance | data: Examples up to 70B parameters | edges: Open weights -> partial reproducibility; Full stack -> auditable reproduction; Hidden provenance -> contamination unverifiable
SPEAKER_NOTES: In his ICBINB talk on truly open, language-specific, safe, factual, and specialized large language models, Preslav Nakov draws the distinction the field needs: a genuinely open model is not just open weights, but open code, open data, the data-generation code, the training recipes, and the checkpoints, with concrete examples up to 70B parameters. Weights alone rarely let a third party reconstruct training dynamics, inspect data provenance, evaluate contamination, or verify that license claims match the actual sources.
-->

---

## Slide 3: Common Corpus: provenance as the open-science substrate

- Establish the field-level shift from artifact release to full-stack auditable infrastructure using Common Corpus and the truly-open-model definition.
- Evidence: SRC-002, SRC-001
- Visual: architecture: Common Corpus as a documented data pipeline feeding pretraining, with provenance and licensing as first-class inspectable layers. | components: Uncopyrighted/permissive sources; Provenance documentation; Filtering and curation; Multilingual + low-resource text; Code data; Domain/time coverage; ~2T token corpus; LLM pretraining | data: ~2 trillion tokens; High- to low-resource languages | edges: Permissive sources -> provenance documentation; Filtering/curation -> auditable corpus; Documented corpus -> reproducible pretraining

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_common-corpus-provenance-as-the-open-scien
BLUEPRINT_CLUSTER_ID: openness-as-accountable-infrastructure
SOURCE_REFS: SRC-002, SRC-001
APPROVED_SOURCE_LABELS: SRC-002, SRC-001
VISUAL_ROLE: architecture: Common Corpus as a documented data pipeline feeding pretraining, with provenance and licensing as first-class inspectable layers. | components: Uncopyrighted/permissive sources; Provenance documentation; Filtering and curation; Multilingual + low-resource text; Code data; Domain/time coverage; ~2T token corpus; LLM pretraining | data: ~2 trillion tokens; High- to low-resource languages | edges: Permissive sources -> provenance documentation; Filtering/curation -> auditable corpus; Documented corpus -> reproducible pretraining
NARRATION_BEAT: Langlais, Chizhov, Arnett, Rosas Hinostroza, Nee, Jones and colleagues introduce Common Corpus as the largest collection of ethical data for LLM pre-training: roughly two trillion tokens assembled from uncopyrighted or permissively licensed sources, with detailed provenance, filtering, and curation. It spans high-resource European languages, low-resource languages rarely represented in pre-training, substantial code data, and a wide range of domains and time periods.
FIGURE_NEED: architecture: Common Corpus as a documented data pipeline feeding pretraining, with provenance and licensing as first-class inspectable layers. | components: Uncopyrighted/permissive sources; Provenance documentation; Filtering and curation; Multilingual + low-resource text; Code data; Domain/time coverage; ~2T token corpus; LLM pretraining | data: ~2 trillion tokens; High- to low-resource languages | edges: Permissive sources -> provenance documentation; Filtering/curation -> auditable corpus; Documented corpus -> reproducible pretraining
SPEAKER_NOTES: Langlais, Chizhov, Arnett, Rosas Hinostroza, Nee, Jones and colleagues introduce Common Corpus as the largest collection of ethical data for LLM pre-training: roughly two trillion tokens assembled from uncopyrighted or permissively licensed sources, with detailed provenance, filtering, and curation. It spans high-resource European languages, low-resource languages rarely represented in pre-training, substantial code data, and a wide range of domains and time periods.
-->

---

## Slide 4: Ethical data can still train competitive models

- Establish the field-level shift from artifact release to full-stack auditable infrastructure using Common Corpus and the truly-open-model definition.
- Evidence: SRC-002, SRC-001
- Visual: evidence_chart: Performance parity between Common-Corpus-trained small models and similarly sized peers, annotated with scope limits. | components: Common Corpus small model A; Common Corpus small model B; Peer model (similar size); Multilingual eval; Scale-limitation annotation; Provenance/licensing axis | data: 2 small models trained; Comparable to similar-size peers | edges: Ethical corpus -> comparable performance; Small scale -> frontier claim unverified; Performance parity -> new evaluation axis (provenance + score)

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_ethical-data-can-still-train-competitive-m
BLUEPRINT_CLUSTER_ID: openness-as-accountable-infrastructure
SOURCE_REFS: SRC-002, SRC-001
APPROVED_SOURCE_LABELS: SRC-002, SRC-001
VISUAL_ROLE: evidence_chart: Performance parity between Common-Corpus-trained small models and similarly sized peers, annotated with scope limits. | components: Common Corpus small model A; Common Corpus small model B; Peer model (similar size); Multilingual eval; Scale-limitation annotation; Provenance/licensing axis | data: 2 small models trained; Comparable to similar-size peers | edges: Ethical corpus -> comparable performance; Small scale -> frontier claim unverified; Performance parity -> new evaluation axis (provenance + score)
NARRATION_BEAT: The empirical result from the Common Corpus paper is that two small language models trained on the corpus perform comparably to other similarly sized models, supporting the claim that the dataset is suitable for multilingual pretraining. This reframes ethical data sourcing not as a regulatory cost but as a plausible foundation for competitive open model development, which is exactly what an accountable-openness agenda needs to be credible.
FIGURE_NEED: evidence_chart: Performance parity between Common-Corpus-trained small models and similarly sized peers, annotated with scope limits. | components: Common Corpus small model A; Common Corpus small model B; Peer model (similar size); Multilingual eval; Scale-limitation annotation; Provenance/licensing axis | data: 2 small models trained; Comparable to similar-size peers | edges: Ethical corpus -> comparable performance; Small scale -> frontier claim unverified; Performance parity -> new evaluation axis (provenance + score)
SPEAKER_NOTES: The empirical result from the Common Corpus paper is that two small language models trained on the corpus perform comparably to other similarly sized models, supporting the claim that the dataset is suitable for multilingual pretraining. This reframes ethical data sourcing not as a regulatory cost but as a plausible foundation for competitive open model development, which is exactly what an accountable-openness agenda needs to be credible.
-->

---

## Slide 5: From release maximalism to accountable infrastructure

- Establish the field-level shift from artifact release to full-stack auditable infrastructure using Common Corpus and the truly-open-model definition.
- Evidence: SRC-001, SRC-002
- Visual: tradeoff_map: Release components plotted by reproducibility value versus misuse risk, with the inspectable stack as the accountable region. | components: Weights; Open data + provenance; Training recipes; Checkpoints; Data-generation code; Evaluation harness; Reproducibility value axis; Misuse-risk axis | data: ~2T-token open corpus as anchor; Up to 70B-parameter open examples | edges: Provenance + recipes -> high reproducibility value; Inspectable stack -> accountable openness; Release maximalism -> ungoverned risk

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_from-release-maximalism-to-accountable-inf
BLUEPRINT_CLUSTER_ID: openness-as-accountable-infrastructure
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: tradeoff_map: Release components plotted by reproducibility value versus misuse risk, with the inspectable stack as the accountable region. | components: Weights; Open data + provenance; Training recipes; Checkpoints; Data-generation code; Evaluation harness; Reproducibility value axis; Misuse-risk axis | data: ~2T-token open corpus as anchor; Up to 70B-parameter open examples | edges: Provenance + recipes -> high reproducibility value; Inspectable stack -> accountable openness; Release maximalism -> ungoverned risk
NARRATION_BEAT: Combining Nakov's truly-open definition with the Common Corpus artifact yields the section's field-level claim: openness is a governance stack, and the right metric is not how much is released but how much is auditable. Model cards and benchmark reports should carry auditable data lineage and training-recipe completeness alongside task scores, turning provenance and recipe inspectability into first-class evaluation axes.
FIGURE_NEED: tradeoff_map: Release components plotted by reproducibility value versus misuse risk, with the inspectable stack as the accountable region. | components: Weights; Open data + provenance; Training recipes; Checkpoints; Data-generation code; Evaluation harness; Reproducibility value axis; Misuse-risk axis | data: ~2T-token open corpus as anchor; Up to 70B-parameter open examples | edges: Provenance + recipes -> high reproducibility value; Inspectable stack -> accountable openness; Release maximalism -> ungoverned risk
SPEAKER_NOTES: Combining Nakov's truly-open definition with the Common Corpus artifact yields the section's field-level claim: openness is a governance stack, and the right metric is not how much is released but how much is auditable. Model cards and benchmark reports should carry auditable data lineage and training-recipe completeness alongside task scores, turning provenance and recipe inspectability into first-class evaluation axes.
-->

---

## Slide 6: Dual use is produced upstream, not just downstream

- Present transparency and harmful-adaptation risk as one coupled release decision rather than a one-sided pro-openness claim.
- Evidence: SRC-003, SRC-004
- Visual: tradeoff_map: Map showing misuse risk emerging upstream from institutional structures, not only at the downstream release point | components: Funding structures; State power; Big tech contracts; Academic incentives; Released artifact; Downstream misuse; Reproducibility benefit | edges: Funding structures -> Released artifact; Big tech contracts -> Downstream misuse; Academic incentives -> Released artifact; Released artifact -> Reproducibility benefit

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_dual-use-is-produced-upstream-not-just-dow
BLUEPRINT_CLUSTER_ID: transparency-vs-misuse-tension
SOURCE_REFS: SRC-003, SRC-004
APPROVED_SOURCE_LABELS: SRC-003, SRC-004
VISUAL_ROLE: tradeoff_map: Map showing misuse risk emerging upstream from institutional structures, not only at the downstream release point | components: Funding structures; State power; Big tech contracts; Academic incentives; Released artifact; Downstream misuse; Reproducibility benefit | edges: Funding structures -> Released artifact; Big tech contracts -> Downstream misuse; Academic incentives -> Released artifact; Released artifact -> Reproducibility benefit
NARRATION_BEAT: In the AI for Peace workshop, Joe Redmon's 'The Real AI Alignment Problem' argues that AI research is structurally entangled with war through funding flows, state power, big-tech contracts, and academic incentives — not merely accidental bad-actor misuse. This matters for the release-surface decision because it means the misuse risk is not a downstream surprise but a property of the institutions that produce and consume the artifact.
FIGURE_NEED: tradeoff_map: Map showing misuse risk emerging upstream from institutional structures, not only at the downstream release point | components: Funding structures; State power; Big tech contracts; Academic incentives; Released artifact; Downstream misuse; Reproducibility benefit | edges: Funding structures -> Released artifact; Big tech contracts -> Downstream misuse; Academic incentives -> Released artifact; Released artifact -> Reproducibility benefit
SPEAKER_NOTES: In the AI for Peace workshop, Joe Redmon's 'The Real AI Alignment Problem' argues that AI research is structurally entangled with war through funding flows, state power, big-tech contracts, and academic incentives — not merely accidental bad-actor misuse. This matters for the release-surface decision because it means the misuse risk is not a downstream surprise but a property of the institutions that produce and consume the artifact.
-->

---

## Slide 7: Fractured supply chains let everyone disavow the harm

- Present transparency and harmful-adaptation risk as one coupled release decision rather than a one-sided pro-openness claim.
- Evidence: SRC-004, SRC-003
- Visual: mechanism_pipeline: Supply chain pipeline where responsibility leaks at each handoff, contrasted with a decomposed release-surface review | components: Data labor; Dataset construction; Model training; Checkpoints; Recipes; Deployment customers; Release-surface review | edges: Data labor -> Dataset construction; Dataset construction -> Model training; Model training -> Deployment customers; Release-surface review -> Model training

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_fractured-supply-chains-let-everyone-disav
BLUEPRINT_CLUSTER_ID: transparency-vs-misuse-tension
SOURCE_REFS: SRC-004, SRC-003
APPROVED_SOURCE_LABELS: SRC-004, SRC-003
VISUAL_ROLE: mechanism_pipeline: Supply chain pipeline where responsibility leaks at each handoff, contrasted with a decomposed release-surface review | components: Data labor; Dataset construction; Model training; Checkpoints; Recipes; Deployment customers; Release-surface review | edges: Data labor -> Dataset construction; Dataset construction -> Model training; Model training -> Deployment customers; Release-surface review -> Model training
NARRATION_BEAT: David Greywitter's 'The Unholy Trinity: Big Tech, Academia, and the Military' shows that when the AI supply chain is fractured across labelers, dataset builders, model trainers, cloud providers, and institutional customers, each actor can disavow responsibility for downstream harm. The structural consequence is that ethical resistance becomes harder even when individual researchers are genuinely concerned, because no single hand feels it holds the harmful outcome.
FIGURE_NEED: mechanism_pipeline: Supply chain pipeline where responsibility leaks at each handoff, contrasted with a decomposed release-surface review | components: Data labor; Dataset construction; Model training; Checkpoints; Recipes; Deployment customers; Release-surface review | edges: Data labor -> Dataset construction; Dataset construction -> Model training; Model training -> Deployment customers; Release-surface review -> Model training
SPEAKER_NOTES: David Greywitter's 'The Unholy Trinity: Big Tech, Academia, and the Military' shows that when the AI supply chain is fractured across labelers, dataset builders, model trainers, cloud providers, and institutional customers, each actor can disavow responsibility for downstream harm. The structural consequence is that ethical resistance becomes harder even when individual researchers are genuinely concerned, because no single hand feels it holds the harmful outcome.
-->

---

## Slide 8: Licensing can express refusal — but cannot carry the load

- Present transparency and harmful-adaptation risk as one coupled release decision rather than a one-sided pro-openness claim.
- Evidence: SRC-005, SRC-004
- Visual: tradeoff_map: License as one lever on the release surface, with leakage paths showing where purpose restrictions fail without surrounding governance | components: Purpose-restricted license; Refusal of military/surveillance use; Model derivatives; Procurement chains; Jurisdictional limits; Governance + security review | edges: Purpose-restricted license -> Refusal of military/surveillance use; Model derivatives -> Jurisdictional limits; Procurement chains -> Jurisdictional limits; Governance + security review -> Refusal of military/surveillance use

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_licensing-can-express-refusal-but-cannot-c
BLUEPRINT_CLUSTER_ID: transparency-vs-misuse-tension
SOURCE_REFS: SRC-005, SRC-004
APPROVED_SOURCE_LABELS: SRC-005, SRC-004
VISUAL_ROLE: tradeoff_map: License as one lever on the release surface, with leakage paths showing where purpose restrictions fail without surrounding governance | components: Purpose-restricted license; Refusal of military/surveillance use; Model derivatives; Procurement chains; Jurisdictional limits; Governance + security review | edges: Purpose-restricted license -> Refusal of military/surveillance use; Model derivatives -> Jurisdictional limits; Procurement chains -> Jurisdictional limits; Governance + security review -> Refusal of military/surveillance use
NARRATION_BEAT: In the AI for Peace workshop, Joe Redmon and Pierluigi Dovesi note that licensing can serve as a genuine act of refusal — a way to express that a model or corpus must not be used for military or surveillance ends. This is a real lever on the release surface, and it connects to the data layer where Common Corpus already treats provenance and permissive licensing as first-class.
FIGURE_NEED: tradeoff_map: License as one lever on the release surface, with leakage paths showing where purpose restrictions fail without surrounding governance | components: Purpose-restricted license; Refusal of military/surveillance use; Model derivatives; Procurement chains; Jurisdictional limits; Governance + security review | edges: Purpose-restricted license -> Refusal of military/surveillance use; Model derivatives -> Jurisdictional limits; Procurement chains -> Jurisdictional limits; Governance + security review -> Refusal of military/surveillance use
SPEAKER_NOTES: In the AI for Peace workshop, Joe Redmon and Pierluigi Dovesi note that licensing can serve as a genuine act of refusal — a way to express that a model or corpus must not be used for military or surveillance ends. This is a real lever on the release surface, and it connects to the data layer where Common Corpus already treats provenance and permissive licensing as first-class.
-->

---

## Slide 9: Auditability cuts both ways: probing LLMs for revisionism

- Present transparency and harmful-adaptation risk as one coupled release decision rather than a one-sided pro-openness claim.
- Evidence: SRC-006, SRC-005
- Visual: evidence_chart: Probing results showing language-conditioned output shifts and high revisionist compliance, framed as a shared audit/misuse surface | components: LLM under probe; Language-conditioned prompts; Democratic outputs; Authoritarian outputs; Explicit revisionist prompts; Audit benefit; Misuse surface | data: High compliance with explicit revisionist prompts | edges: Language-conditioned prompts -> Democratic outputs; Language-conditioned prompts -> Authoritarian outputs; Explicit revisionist prompts -> Misuse surface; LLM under probe -> Audit benefit

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_auditability-cuts-both-ways-probing-llms-f
BLUEPRINT_CLUSTER_ID: transparency-vs-misuse-tension
SOURCE_REFS: SRC-006, SRC-005
APPROVED_SOURCE_LABELS: SRC-006, SRC-005
VISUAL_ROLE: evidence_chart: Probing results showing language-conditioned output shifts and high revisionist compliance, framed as a shared audit/misuse surface | components: LLM under probe; Language-conditioned prompts; Democratic outputs; Authoritarian outputs; Explicit revisionist prompts; Audit benefit; Misuse surface | data: High compliance with explicit revisionist prompts | edges: Language-conditioned prompts -> Democratic outputs; Language-conditioned prompts -> Authoritarian outputs; Explicit revisionist prompts -> Misuse surface; LLM under probe -> Audit benefit
NARRATION_BEAT: David's 'Where do LLMs fall between democracy and authoritarianism?' and Joe On Yuk's preservation talk empirically probe models, finding that democratic versus authoritarian outputs are language-dependent and that models show high compliance with explicit historical-revisionism prompts. This is exactly the kind of finding that open inspection makes possible — you cannot audit for revisionist failure modes without the access that also reveals how to elicit them.
FIGURE_NEED: evidence_chart: Probing results showing language-conditioned output shifts and high revisionist compliance, framed as a shared audit/misuse surface | components: LLM under probe; Language-conditioned prompts; Democratic outputs; Authoritarian outputs; Explicit revisionist prompts; Audit benefit; Misuse surface | data: High compliance with explicit revisionist prompts | edges: Language-conditioned prompts -> Democratic outputs; Language-conditioned prompts -> Authoritarian outputs; Explicit revisionist prompts -> Misuse surface; LLM under probe -> Audit benefit
SPEAKER_NOTES: David's 'Where do LLMs fall between democracy and authoritarianism?' and Joe On Yuk's preservation talk empirically probe models, finding that democratic versus authoritarian outputs are language-dependent and that models show high compliance with explicit historical-revisionism prompts. This is exactly the kind of finding that open inspection makes possible — you cannot audit for revisionist failure modes without the access that also reveals how to elicit them.
-->

---

## Slide 10: Data labor: the hidden substrate beneath model capability

- Trace how upstream labor and institutional entanglement, and downstream human-control and civil-society governance, define who can inspect and refuse.
- Evidence: SRC-007, SRC-008
- Visual: mechanism_pipeline: Pipeline tracing dataset construction from hidden annotation labor through model training into surveillance and military deployment, with a missing documentation gate. | components: Vulnerable annotation workforce; Dataset construction; Provenance documentation (missing); Model training; Surveillance deployment; Military deployment; Consent/removal layer | edges: Annotation workforce -> Dataset construction; Dataset construction -> Model training; Model training -> Surveillance/military deployment; Consent/removal layer -> Provenance documentation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_data-labor-the-hidden-substrate-beneath-mo
BLUEPRINT_CLUSTER_ID: power-data-labor-implicated
SOURCE_REFS: SRC-007, SRC-008
APPROVED_SOURCE_LABELS: SRC-007, SRC-008
VISUAL_ROLE: mechanism_pipeline: Pipeline tracing dataset construction from hidden annotation labor through model training into surveillance and military deployment, with a missing documentation gate. | components: Vulnerable annotation workforce; Dataset construction; Provenance documentation (missing); Model training; Surveillance deployment; Military deployment; Consent/removal layer | edges: Annotation workforce -> Dataset construction; Dataset construction -> Model training; Model training -> Surveillance/military deployment; Consent/removal layer -> Provenance documentation
NARRATION_BEAT: Alex Hanna, in 'The Uncontroversial Thingness of Computer Vision' at the AI for Peace workshop, traces the labor behind AI datasets and military AI as dehumanizing and routinely concealed, with annotation often performed by vulnerable workers who never learn that their work supports surveillance or weapons systems. The argument reframes data as an epistemic and political substrate rather than a neutral implementation detail.
FIGURE_NEED: mechanism_pipeline: Pipeline tracing dataset construction from hidden annotation labor through model training into surveillance and military deployment, with a missing documentation gate. | components: Vulnerable annotation workforce; Dataset construction; Provenance documentation (missing); Model training; Surveillance deployment; Military deployment; Consent/removal layer | edges: Annotation workforce -> Dataset construction; Dataset construction -> Model training; Model training -> Surveillance/military deployment; Consent/removal layer -> Provenance documentation
SPEAKER_NOTES: Alex Hanna, in 'The Uncontroversial Thingness of Computer Vision' at the AI for Peace workshop, traces the labor behind AI datasets and military AI as dehumanizing and routinely concealed, with annotation often performed by vulnerable workers who never learn that their work supports surveillance or weapons systems. The argument reframes data as an epistemic and political substrate rather than a neutral implementation detail.
-->

---

## Slide 11: The implicated scientist: refusal as a research strategy

- Trace how upstream labor and institutional entanglement, and downstream human-control and civil-society governance, define who can inspect and refuse.
- Evidence: SRC-009, SRC-010, SRC-011
- Visual: tradeoff_map: Map positioning the 'innocent bystander' frame against the 'implicated scientist' frame, with five strategy nodes branching from refusal. | components: Innocent bystander frame; Implicated scientist frame; Refuse military collaboration; Critical theory; Data sovereignty; Participatory research; Collective resistance | edges: Innocent bystander frame -> Implicated scientist frame; Implicated scientist frame -> Refuse military collaboration; Implicated scientist frame -> Data sovereignty; Implicated scientist frame -> Participatory research

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_the-implicated-scientist-refusal-as-a-rese
BLUEPRINT_CLUSTER_ID: power-data-labor-implicated
SOURCE_REFS: SRC-009, SRC-010, SRC-011
APPROVED_SOURCE_LABELS: SRC-009, SRC-010, SRC-011
VISUAL_ROLE: tradeoff_map: Map positioning the 'innocent bystander' frame against the 'implicated scientist' frame, with five strategy nodes branching from refusal. | components: Innocent bystander frame; Implicated scientist frame; Refuse military collaboration; Critical theory; Data sovereignty; Participatory research; Collective resistance | edges: Innocent bystander frame -> Implicated scientist frame; Implicated scientist frame -> Refuse military collaboration; Implicated scientist frame -> Data sovereignty; Implicated scientist frame -> Participatory research
NARRATION_BEAT: In 'The Implicated Scientist' at AI for Peace, Alexandra and Alex argue that AI researchers should understand themselves as implicated subjects within systems of harm rather than isolated producers of neutral algorithms. They offer an actionable repertoire: refusing military collaboration, applying critical theory, asserting data sovereignty, doing participatory research, and organizing collective resistance.
FIGURE_NEED: tradeoff_map: Map positioning the 'innocent bystander' frame against the 'implicated scientist' frame, with five strategy nodes branching from refusal. | components: Innocent bystander frame; Implicated scientist frame; Refuse military collaboration; Critical theory; Data sovereignty; Participatory research; Collective resistance | edges: Innocent bystander frame -> Implicated scientist frame; Implicated scientist frame -> Refuse military collaboration; Implicated scientist frame -> Data sovereignty; Implicated scientist frame -> Participatory research
SPEAKER_NOTES: In 'The Implicated Scientist' at AI for Peace, Alexandra and Alex argue that AI researchers should understand themselves as implicated subjects within systems of harm rather than isolated producers of neutral algorithms. They offer an actionable repertoire: refusing military collaboration, applying critical theory, asserting data sovereignty, doing participatory research, and organizing collective resistance.
-->

---

## Slide 12: Meaningful human control can collapse into rubber-stamping

- Trace how upstream labor and institutional entanglement, and downstream human-control and civil-society governance, define who can inspect and refuse.
- Evidence: SRC-012, SRC-013
- Visual: comparison_matrix: Matrix contrasting nominal interface-level human control against substantive control across measurable dimensions. | components: Interface HITL checkbox; Substantive control; Decision speed; System complexity; Operator authority; Situational awareness; Permission to refuse | edges: Decision speed -> Control degradation; System complexity -> Control degradation; Substantive control -> Permission to refuse

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_meaningful-human-control-can-collapse-into
BLUEPRINT_CLUSTER_ID: human-control-and-civil-society
SOURCE_REFS: SRC-012, SRC-013
APPROVED_SOURCE_LABELS: SRC-012, SRC-013
VISUAL_ROLE: comparison_matrix: Matrix contrasting nominal interface-level human control against substantive control across measurable dimensions. | components: Interface HITL checkbox; Substantive control; Decision speed; System complexity; Operator authority; Situational awareness; Permission to refuse | edges: Decision speed -> Control degradation; System complexity -> Control degradation; Substantive control -> Permission to refuse
NARRATION_BEAT: Pierluigi Dovesi and Gisella Lujan Andrade, in the AI for Peace panel, criticize autonomous weapons and AI decision-support because meaningful human control becomes rubber-stamping when systems run at high speed and complexity under organizational pressure. The operator is present, but only as a bottlenecked approver who cannot realistically inspect outputs.
FIGURE_NEED: comparison_matrix: Matrix contrasting nominal interface-level human control against substantive control across measurable dimensions. | components: Interface HITL checkbox; Substantive control; Decision speed; System complexity; Operator authority; Situational awareness; Permission to refuse | edges: Decision speed -> Control degradation; System complexity -> Control degradation; Substantive control -> Permission to refuse
SPEAKER_NOTES: Pierluigi Dovesi and Gisella Lujan Andrade, in the AI for Peace panel, criticize autonomous weapons and AI decision-support because meaningful human control becomes rubber-stamping when systems run at high speed and complexity under organizational pressure. The operator is present, but only as a bottlenecked approver who cannot realistically inspect outputs.
-->

---

## Slide 13: Governance from the Global South, not only frontier labs

- Trace how upstream labor and institutional entanglement, and downstream human-control and civil-society governance, define who can inspect and refuse.
- Evidence: SRC-014, SRC-015, SRC-013
- Visual: architecture: Governance map showing binding regulatory alternatives emerging from civil society and Global South coalitions alongside, not downstream of, frontier-lab norms. | components: Frontier labs; Major-power regulators; Global South states; Civil-society coalitions; Binding autonomous-weapons rules; Multimodal AI assurance; Invisibility/asymmetry risk | edges: Civil-society coalitions -> Binding autonomous-weapons rules; Global South states -> Binding autonomous-weapons rules; Invisibility/asymmetry risk -> Multimodal AI assurance

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_governance-from-the-global-south-not-only
BLUEPRINT_CLUSTER_ID: human-control-and-civil-society
SOURCE_REFS: SRC-014, SRC-015, SRC-013
APPROVED_SOURCE_LABELS: SRC-014, SRC-015, SRC-013
VISUAL_ROLE: architecture: Governance map showing binding regulatory alternatives emerging from civil society and Global South coalitions alongside, not downstream of, frontier-lab norms. | components: Frontier labs; Major-power regulators; Global South states; Civil-society coalitions; Binding autonomous-weapons rules; Multimodal AI assurance; Invisibility/asymmetry risk | edges: Civil-society coalitions -> Binding autonomous-weapons rules; Global South states -> Binding autonomous-weapons rules; Invisibility/asymmetry risk -> Multimodal AI assurance
NARRATION_BEAT: Gisella Lujan Andrade's AI for Peace work shows Global South and civil-society coalitions producing binding regulatory alternatives on autonomous weapons, countering the assumption that only technologically advanced states can govern these systems; her feminist and decolonial analysis argues militarized AI amplifies patriarchal, colonial, racialized, gendered, classed, and environmental harms. Governance is therefore a contested political achievement, not a diffusion gradient from frontier labs.
FIGURE_NEED: architecture: Governance map showing binding regulatory alternatives emerging from civil society and Global South coalitions alongside, not downstream of, frontier-lab norms. | components: Frontier labs; Major-power regulators; Global South states; Civil-society coalitions; Binding autonomous-weapons rules; Multimodal AI assurance; Invisibility/asymmetry risk | edges: Civil-society coalitions -> Binding autonomous-weapons rules; Global South states -> Binding autonomous-weapons rules; Invisibility/asymmetry risk -> Multimodal AI assurance
SPEAKER_NOTES: Gisella Lujan Andrade's AI for Peace work shows Global South and civil-society coalitions producing binding regulatory alternatives on autonomous weapons, countering the assumption that only technologically advanced states can govern these systems; her feminist and decolonial analysis argues militarized AI amplifies patriarchal, colonial, racialized, gendered, classed, and environmental harms. Governance is therefore a contested political achievement, not a diffusion gradient from frontier labs.
-->

---

## Slide 14: Refusal and construction: building public-interest AI

- Trace how upstream labor and institutional entanglement, and downstream human-control and civil-society governance, define who can inspect and refuse.
- Evidence: SRC-016, SRC-011, SRC-009
- Visual: mechanism_pipeline: Dual-track pipeline: a refusal track restricting harmful use and a construction track building governed humanitarian AI with participatory accountability. | components: Refusal of military/surveillance use; Good AI Lab (21 institutions); Humanitarian partners (MSF); AI literacy + policy; UN recommendation mapping; Participatory governance; Community reflexivity | data: 21 partner institutions | edges: Refusal track -> Construction track; Good AI Lab -> Humanitarian partners; Participatory governance -> Community reflexivity; Community reflexivity -> Accountability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_refusal-and-construction-building-public-i
BLUEPRINT_CLUSTER_ID: power-data-labor-implicated
SOURCE_REFS: SRC-016, SRC-011, SRC-009
APPROVED_SOURCE_LABELS: SRC-016, SRC-011, SRC-009
VISUAL_ROLE: mechanism_pipeline: Dual-track pipeline: a refusal track restricting harmful use and a construction track building governed humanitarian AI with participatory accountability. | components: Refusal of military/surveillance use; Good AI Lab (21 institutions); Humanitarian partners (MSF); AI literacy + policy; UN recommendation mapping; Participatory governance; Community reflexivity | data: 21 partner institutions | edges: Refusal track -> Construction track; Good AI Lab -> Humanitarian partners; Participatory governance -> Community reflexivity; Community reflexivity -> Accountability
NARRATION_BEAT: Pierluigi Dovesi's 'Where AI Finds its Purpose' presents the Good AI Lab as a constructive alternative: volunteer-based foundational AI for social good spanning 21 institutions, humanitarian partners such as Doctors Without Borders, plus AI literacy, policy, strategy, and UN recommendation mapping. This shows the critique need not be purely oppositional; refusal of harmful entanglement coexists with building public-interest infrastructure.
FIGURE_NEED: mechanism_pipeline: Dual-track pipeline: a refusal track restricting harmful use and a construction track building governed humanitarian AI with participatory accountability. | components: Refusal of military/surveillance use; Good AI Lab (21 institutions); Humanitarian partners (MSF); AI literacy + policy; UN recommendation mapping; Participatory governance; Community reflexivity | data: 21 partner institutions | edges: Refusal track -> Construction track; Good AI Lab -> Humanitarian partners; Participatory governance -> Community reflexivity; Community reflexivity -> Accountability
SPEAKER_NOTES: Pierluigi Dovesi's 'Where AI Finds its Purpose' presents the Good AI Lab as a constructive alternative: volunteer-based foundational AI for social good spanning 21 institutions, humanitarian partners such as Doctors Without Borders, plus AI literacy, policy, strategy, and UN recommendation mapping. This shows the critique need not be purely oppositional; refusal of harmful entanglement coexists with building public-interest infrastructure.
-->

---

## Slide 15: Workers want automation, but fear deskilling

- Show that AI-mediated work and research risk deskilling and homogenization, motivating human-centered evaluation as a missing layer.
- Evidence: SRC-017, SRC-018
- Visual: tradeoff_map: Tasks plotted on a human-agency axis against worker automation demand, with deskilling-risk zones annotated | components: Human agency scale (low to high); Worker automation demand; WorkBank 1,500 worker interviews; Draining-task cluster; High-judgment task cluster; Deskilling risk zone; Privacy concern marker | data: 1,500 workers interviewed; Automation demand peaks at low-agency tasks | edges: Draining tasks -> high automation demand; High-judgment tasks -> deskilling risk if automated; Automation -> stated privacy and convenience concerns

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_workers-want-automation-but-fear-deskillin
BLUEPRINT_CLUSTER_ID: human-agency-and-skill
SOURCE_REFS: SRC-017, SRC-018
APPROVED_SOURCE_LABELS: SRC-017, SRC-018
VISUAL_ROLE: tradeoff_map: Tasks plotted on a human-agency axis against worker automation demand, with deskilling-risk zones annotated | components: Human agency scale (low to high); Worker automation demand; WorkBank 1,500 worker interviews; Draining-task cluster; High-judgment task cluster; Deskilling risk zone; Privacy concern marker | data: 1,500 workers interviewed; Automation demand peaks at low-agency tasks | edges: Draining tasks -> high automation demand; High-judgment tasks -> deskilling risk if automated; Automation -> stated privacy and convenience concerns
NARRATION_BEAT: Di Yang's 'The Future of Work with AI Agents' at the Post-AGI Science and Society workshop introduces a human agency scale and the WorkBank dataset built from interviews with 1,500 workers. The striking finding is that workers often actively want automation for draining, repetitive tasks rather than resisting it wholesale, which reframes the deskilling debate away from a simple acceptance-versus-rejection axis.
FIGURE_NEED: tradeoff_map: Tasks plotted on a human-agency axis against worker automation demand, with deskilling-risk zones annotated | components: Human agency scale (low to high); Worker automation demand; WorkBank 1,500 worker interviews; Draining-task cluster; High-judgment task cluster; Deskilling risk zone; Privacy concern marker | data: 1,500 workers interviewed; Automation demand peaks at low-agency tasks | edges: Draining tasks -> high automation demand; High-judgment tasks -> deskilling risk if automated; Automation -> stated privacy and convenience concerns
SPEAKER_NOTES: Di Yang's 'The Future of Work with AI Agents' at the Post-AGI Science and Society workshop introduces a human agency scale and the WorkBank dataset built from interviews with 1,500 workers. The striking finding is that workers often actively want automation for draining, repetitive tasks rather than resisting it wholesale, which reframes the deskilling debate away from a simple acceptance-versus-rejection axis.
-->

---

## Slide 16: Automation can sever the loops that build judgment

- Show that AI-mediated work and research risk deskilling and homogenization, motivating human-centered evaluation as a missing layer.
- Evidence: SRC-018, SRC-019
- Visual: mechanism_pipeline: Two parallel pipelines: human-led work building a learning loop versus AI-automated work bypassing it, both feeding judgment capacity | components: Task execution; Practice and feedback loop; Skill formation; Human judgment reservoir; AI automation shortcut; Verification capacity | edges: Human practice -> skill formation; AI shortcut -> bypassed learning loop; Skill formation -> verification capacity; Bypassed loop -> degraded judgment over time

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_automation-can-sever-the-loops-that-build
BLUEPRINT_CLUSTER_ID: human-agency-and-skill
SOURCE_REFS: SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-018, SRC-019
VISUAL_ROLE: mechanism_pipeline: Two parallel pipelines: human-led work building a learning loop versus AI-automated work bypassing it, both feeding judgment capacity | components: Task execution; Practice and feedback loop; Skill formation; Human judgment reservoir; AI automation shortcut; Verification capacity | edges: Human practice -> skill formation; AI shortcut -> bypassed learning loop; Skill formation -> verification capacity; Bypassed loop -> degraded judgment over time
NARRATION_BEAT: Shen and Tamkin's 'How AI Impacts Skill Formation' argues that automation does not only redistribute tasks—it can short-circuit the feedback loops through which practitioners develop judgment. Accelerating output while removing the friction of practice means future workers may never form the skills that today's experts use to validate AI outputs.
FIGURE_NEED: mechanism_pipeline: Two parallel pipelines: human-led work building a learning loop versus AI-automated work bypassing it, both feeding judgment capacity | components: Task execution; Practice and feedback loop; Skill formation; Human judgment reservoir; AI automation shortcut; Verification capacity | edges: Human practice -> skill formation; AI shortcut -> bypassed learning loop; Skill formation -> verification capacity; Bypassed loop -> degraded judgment over time
SPEAKER_NOTES: Shen and Tamkin's 'How AI Impacts Skill Formation' argues that automation does not only redistribute tasks—it can short-circuit the feedback loops through which practitioners develop judgment. Accelerating output while removing the friction of practice means future workers may never form the skills that today's experts use to validate AI outputs.
-->

---

## Slide 17: Individually rational AI use, collectively homogenizing

- Show that AI-mediated work and research risk deskilling and homogenization, motivating human-centered evaluation as a missing layer.
- Evidence: SRC-020, SRC-019
- Visual: tradeoff_map: Payoff matrix style map showing individual LLM-use payoff versus collective diversity outcome across a research population | components: Individual researcher payoff; LLM heavy-use strategy; Citation and productivity gains; Aggregate research population; Topic diversity metric; Voice and creativity metric; Homogenization equilibrium | edges: Individual LLM use -> productivity and citation gain; Aggregated use -> reduced topic diversity; Social dilemma structure -> homogenization equilibrium

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_individually-rational-ai-use-collectively
BLUEPRINT_CLUSTER_ID: human-agency-and-skill
SOURCE_REFS: SRC-020, SRC-019
APPROVED_SOURCE_LABELS: SRC-020, SRC-019
VISUAL_ROLE: tradeoff_map: Payoff matrix style map showing individual LLM-use payoff versus collective diversity outcome across a research population | components: Individual researcher payoff; LLM heavy-use strategy; Citation and productivity gains; Aggregate research population; Topic diversity metric; Voice and creativity metric; Homogenization equilibrium | edges: Individual LLM use -> productivity and citation gain; Aggregated use -> reduced topic diversity; Social dilemma structure -> homogenization equilibrium
NARRATION_BEAT: Natasha Jaques' 'AI Safety is a Multi-Agent Problem' frames scientific LLM adoption as a social dilemma: each researcher who leans on an LLM can gain productivity and citations, making heavy use individually rational. The defection-style payoff structure means no single actor is doing anything wrong, which is exactly why the harm is hard to attribute.
FIGURE_NEED: tradeoff_map: Payoff matrix style map showing individual LLM-use payoff versus collective diversity outcome across a research population | components: Individual researcher payoff; LLM heavy-use strategy; Citation and productivity gains; Aggregate research population; Topic diversity metric; Voice and creativity metric; Homogenization equilibrium | edges: Individual LLM use -> productivity and citation gain; Aggregated use -> reduced topic diversity; Social dilemma structure -> homogenization equilibrium
SPEAKER_NOTES: Natasha Jaques' 'AI Safety is a Multi-Agent Problem' frames scientific LLM adoption as a social dilemma: each researcher who leans on an LLM can gain productivity and citations, making heavy use individually rational. The defection-style payoff structure means no single actor is doing anything wrong, which is exactly why the harm is hard to attribute.
-->

---

## Slide 18: Human-centered evaluation is the missing layer

- Show that AI-mediated work and research risk deskilling and homogenization, motivating human-centered evaluation as a missing layer.
- Evidence: SRC-021, SRC-017, SRC-019
- Visual: architecture: A human-centered evaluation layer sitting atop capability benchmarks, fed by agency, learning, and diversity instruments | components: Capability benchmarks (existing); Human-centered evaluation layer (missing); Agency scale instrument; Skill-formation tracking; Scientific diversity metric; Macro / agentic interpretability; Knowledge-expansion metric | data: 1,500-worker agency data as one input | edges: Agency scale -> human-centered evaluation layer; Skill-formation tracking -> evaluation layer; Knowledge-expansion metric -> distinguishes synergy from replacement; Evaluation layer -> guards against measurement theater

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_human-centered-evaluation-is-the-missing-l
BLUEPRINT_CLUSTER_ID: human-agency-and-skill
SOURCE_REFS: SRC-021, SRC-017, SRC-019
APPROVED_SOURCE_LABELS: SRC-021, SRC-017, SRC-019
VISUAL_ROLE: architecture: A human-centered evaluation layer sitting atop capability benchmarks, fed by agency, learning, and diversity instruments | components: Capability benchmarks (existing); Human-centered evaluation layer (missing); Agency scale instrument; Skill-formation tracking; Scientific diversity metric; Macro / agentic interpretability; Knowledge-expansion metric | data: 1,500-worker agency data as one input | edges: Agency scale -> human-centered evaluation layer; Skill-formation tracking -> evaluation layer; Knowledge-expansion metric -> distinguishes synergy from replacement; Evaluation layer -> guards against measurement theater
NARRATION_BEAT: Ben Kim's human-AI synergy talk, 'Better Together: The Case for Human-AI Synergy', proposes macro and agentic interpretability, personalized AI tutors, and explicit metrics for whether AI expands human knowledge rather than making humans irrelevant. This is the constructive counterpart to the deskilling and homogenization risks: a measurement layer designed around agency, not just task accuracy.
FIGURE_NEED: architecture: A human-centered evaluation layer sitting atop capability benchmarks, fed by agency, learning, and diversity instruments | components: Capability benchmarks (existing); Human-centered evaluation layer (missing); Agency scale instrument; Skill-formation tracking; Scientific diversity metric; Macro / agentic interpretability; Knowledge-expansion metric | data: 1,500-worker agency data as one input | edges: Agency scale -> human-centered evaluation layer; Skill-formation tracking -> evaluation layer; Knowledge-expansion metric -> distinguishes synergy from replacement; Evaluation layer -> guards against measurement theater
SPEAKER_NOTES: Ben Kim's human-AI synergy talk, 'Better Together: The Case for Human-AI Synergy', proposes macro and agentic interpretability, personalized AI tutors, and explicit metrics for whether AI expands human knowledge rather than making humans irrelevant. This is the constructive counterpart to the deskilling and homogenization risks: a measurement layer designed around agency, not just task accuracy.
-->

---

## Slide 19: Generation now outpaces validation in post-AGI science

- Frame post-AGI science as a verification bottleneck where generation must be matched by inspectable validation infrastructure.
- Evidence: SRC-022, SRC-023, SRC-024
- Visual: mechanism_pipeline: Two parallel lanes — generation throughput rising, validation throughput flat — converging on a bottleneck node that triages claims into provisional vs verified status. | components: RSI / AI-generating algorithms; Goal-evolving agents; Candidate discoveries; Human validation capacity; Verification cascade; Epistemic triage; Provisional-knowledge status; Verified record | edges: Goal-evolving agents -> Candidate discoveries; Candidate discoveries -> Verification cascade; Verification cascade -> Provisional-knowledge status; Epistemic triage -> Verified record

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_generation-now-outpaces-validation-in-post
BLUEPRINT_CLUSTER_ID: post-agi-verification-bottleneck
SOURCE_REFS: SRC-022, SRC-023, SRC-024
APPROVED_SOURCE_LABELS: SRC-022, SRC-023, SRC-024
VISUAL_ROLE: mechanism_pipeline: Two parallel lanes — generation throughput rising, validation throughput flat — converging on a bottleneck node that triages claims into provisional vs verified status. | components: RSI / AI-generating algorithms; Goal-evolving agents; Candidate discoveries; Human validation capacity; Verification cascade; Epistemic triage; Provisional-knowledge status; Verified record | edges: Goal-evolving agents -> Candidate discoveries; Candidate discoveries -> Verification cascade; Verification cascade -> Provisional-knowledge status; Epistemic triage -> Verified record
NARRATION_BEAT: Kirsch and Clune frame recursive self-improvement and open-ended AI-generating algorithms — Darwin-Godel Machines, AI scientists, agentic-system search — as a likely path to AGI and scientific automation, and Du, Yu, Liu and colleagues push the same trajectory with autonomous goal-evolving agents that reformulate their own objectives. Each of these makes the rate of candidate discoveries climb sharply.
FIGURE_NEED: mechanism_pipeline: Two parallel lanes — generation throughput rising, validation throughput flat — converging on a bottleneck node that triages claims into provisional vs verified status. | components: RSI / AI-generating algorithms; Goal-evolving agents; Candidate discoveries; Human validation capacity; Verification cascade; Epistemic triage; Provisional-knowledge status; Verified record | edges: Goal-evolving agents -> Candidate discoveries; Candidate discoveries -> Verification cascade; Verification cascade -> Provisional-knowledge status; Epistemic triage -> Verified record
SPEAKER_NOTES: Kirsch and Clune frame recursive self-improvement and open-ended AI-generating algorithms — Darwin-Godel Machines, AI scientists, agentic-system search — as a likely path to AGI and scientific automation, and Du, Yu, Liu and colleagues push the same trajectory with autonomous goal-evolving agents that reformulate their own objectives. Each of these makes the rate of candidate discoveries climb sharply.
-->

---

## Slide 20: Automated peer review and overconfident agents fail open

- Frame post-AGI science as a verification bottleneck where generation must be matched by inspectable validation infrastructure.
- Evidence: SRC-025, SRC-026, SRC-027
- Visual: tradeoff_map: A risk map plotting delegated validation tasks against failure mode, showing automated review and overconfident agents clustering in the high-amplification, low-calibration quadrant. | components: Automated peer review; Hallucinated assessments; Review-system fragility; Agentic overconfidence; Calibration gap; Calibrated oversight; Slop science; Human verification capacity | edges: Automated peer review -> Hallucinated assessments; Agentic overconfidence -> Calibration gap; Calibration gap -> Calibrated oversight; Review-system fragility -> Slop science

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_automated-peer-review-and-overconfident-ag
BLUEPRINT_CLUSTER_ID: post-agi-verification-bottleneck
SOURCE_REFS: SRC-025, SRC-026, SRC-027
APPROVED_SOURCE_LABELS: SRC-025, SRC-026, SRC-027
VISUAL_ROLE: tradeoff_map: A risk map plotting delegated validation tasks against failure mode, showing automated review and overconfident agents clustering in the high-amplification, low-calibration quadrant. | components: Automated peer review; Hallucinated assessments; Review-system fragility; Agentic overconfidence; Calibration gap; Calibrated oversight; Slop science; Human verification capacity | edges: Automated peer review -> Hallucinated assessments; Agentic overconfidence -> Calibration gap; Calibration gap -> Calibrated oversight; Review-system fragility -> Slop science
NARRATION_BEAT: Baumann, Pei, Koyejo and Hovy warn that automating peer review without rigorous evaluation risks amplifying bad incentives, hallucinated assessments, and outright review-system fragility — exactly the validation layer we are tempted to hand to AI is the one most prone to silent failure. The P-AGI and GRaM panels echo this with concerns about peer-review arms races, slop science, and humans losing verification capacity.
FIGURE_NEED: tradeoff_map: A risk map plotting delegated validation tasks against failure mode, showing automated review and overconfident agents clustering in the high-amplification, low-calibration quadrant. | components: Automated peer review; Hallucinated assessments; Review-system fragility; Agentic overconfidence; Calibration gap; Calibrated oversight; Slop science; Human verification capacity | edges: Automated peer review -> Hallucinated assessments; Agentic overconfidence -> Calibration gap; Calibration gap -> Calibrated oversight; Review-system fragility -> Slop science
SPEAKER_NOTES: Baumann, Pei, Koyejo and Hovy warn that automating peer review without rigorous evaluation risks amplifying bad incentives, hallucinated assessments, and outright review-system fragility — exactly the validation layer we are tempted to hand to AI is the one most prone to silent failure. The P-AGI and GRaM panels echo this with concerns about peer-review arms races, slop science, and humans losing verification capacity.
-->

---

## Slide 21: Alien but coherent findings strain interpretable validation

- Frame post-AGI science as a verification bottleneck where generation must be matched by inspectable validation infrastructure.
- Evidence: SRC-028, SRC-027, SRC-022
- Visual: comparison_matrix: Matrix crossing coherence (high/low) with human availability (high/low), highlighting the high-coherence/low-availability cell where alien science lives and current review fails. | components: Idea atoms; Sampled directions; Coherent + available; Coherent + unavailable (alien); Human reviewer intuition; Machine-checkable structure; Interpretability layer; Triage decision | edges: Idea atoms -> Sampled directions; Sampled directions -> Coherent + unavailable (alien); Coherent + unavailable (alien) -> Machine-checkable structure; Human reviewer intuition -> Triage decision

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_alien-but-coherent-findings-strain-interpr
BLUEPRINT_CLUSTER_ID: post-agi-verification-bottleneck
SOURCE_REFS: SRC-028, SRC-027, SRC-022
APPROVED_SOURCE_LABELS: SRC-028, SRC-027, SRC-022
VISUAL_ROLE: comparison_matrix: Matrix crossing coherence (high/low) with human availability (high/low), highlighting the high-coherence/low-availability cell where alien science lives and current review fails. | components: Idea atoms; Sampled directions; Coherent + available; Coherent + unavailable (alien); Human reviewer intuition; Machine-checkable structure; Interpretability layer; Triage decision | edges: Idea atoms -> Sampled directions; Sampled directions -> Coherent + unavailable (alien); Coherent + unavailable (alien) -> Machine-checkable structure; Human reviewer intuition -> Triage decision
NARRATION_BEAT: Hernandez, Weiss, Brinkmann, Goyal and Rahaman show in Alien Science that sampling from idea atoms produces research directions that are coherent yet cognitively unavailable to human researchers — findings that may be correct but resist human pattern-matching. The GRaM and Post-AGI panels independently flag this risk of AI-authored science becoming alien to its human reviewers.
FIGURE_NEED: comparison_matrix: Matrix crossing coherence (high/low) with human availability (high/low), highlighting the high-coherence/low-availability cell where alien science lives and current review fails. | components: Idea atoms; Sampled directions; Coherent + available; Coherent + unavailable (alien); Human reviewer intuition; Machine-checkable structure; Interpretability layer; Triage decision | edges: Idea atoms -> Sampled directions; Sampled directions -> Coherent + unavailable (alien); Coherent + unavailable (alien) -> Machine-checkable structure; Human reviewer intuition -> Triage decision
SPEAKER_NOTES: Hernandez, Weiss, Brinkmann, Goyal and Rahaman show in Alien Science that sampling from idea atoms produces research directions that are coherent yet cognitively unavailable to human researchers — findings that may be correct but resist human pattern-matching. The GRaM and Post-AGI panels independently flag this risk of AI-authored science becoming alien to its human reviewers.
-->

---

## Slide 22: Build skills, benchmarks, and tests before accelerating

- Frame post-AGI science as a verification bottleneck where generation must be matched by inspectable validation infrastructure.
- Evidence: SRC-029, SRC-030, SRC-031
- Visual: architecture: A pipeline where generation feeds a Test-Driven Research harness (skills, benchmarks, tests) gated by calibrated oversight, with a creativity-preservation branch feeding diverse hypotheses back in. | components: Generation engine; Shared skills library; Benchmarks; Test-Driven Research harness; Calibrated oversight gate; Interdisciplinary inspiration; Creativity preservation; Verified output | edges: Generation engine -> Test-Driven Research harness; Test-Driven Research harness -> Calibrated oversight gate; Calibrated oversight gate -> Verified output; Interdisciplinary inspiration -> Generation engine

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_build-skills-benchmarks-and-tests-before-a
BLUEPRINT_CLUSTER_ID: post-agi-verification-bottleneck
SOURCE_REFS: SRC-029, SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-029, SRC-030, SRC-031
VISUAL_ROLE: architecture: A pipeline where generation feeds a Test-Driven Research harness (skills, benchmarks, tests) gated by calibrated oversight, with a creativity-preservation branch feeding diverse hypotheses back in. | components: Generation engine; Shared skills library; Benchmarks; Test-Driven Research harness; Calibrated oversight gate; Interdisciplinary inspiration; Creativity preservation; Verified output | edges: Generation engine -> Test-Driven Research harness; Test-Driven Research harness -> Calibrated oversight gate; Calibrated oversight gate -> Verified output; Interdisciplinary inspiration -> Generation engine
NARRATION_BEAT: Reizinger and Brendel argue that AI-assisted research needs shared skills, benchmarks, and Test-Driven Research infrastructure, so researchers verify outputs before AI-generated errors propagate into the literature — the same matched-validation logic Murugan demands, made operational. Kargupta, Mehri, Hakkani-Tür and Han show a constructive complement: LLM-driven interdisciplinary inspiration can spark creativity, but only if it preserves rather than homogenizes research taste.
FIGURE_NEED: architecture: A pipeline where generation feeds a Test-Driven Research harness (skills, benchmarks, tests) gated by calibrated oversight, with a creativity-preservation branch feeding diverse hypotheses back in. | components: Generation engine; Shared skills library; Benchmarks; Test-Driven Research harness; Calibrated oversight gate; Interdisciplinary inspiration; Creativity preservation; Verified output | edges: Generation engine -> Test-Driven Research harness; Test-Driven Research harness -> Calibrated oversight gate; Calibrated oversight gate -> Verified output; Interdisciplinary inspiration -> Generation engine
SPEAKER_NOTES: Reizinger and Brendel argue that AI-assisted research needs shared skills, benchmarks, and Test-Driven Research infrastructure, so researchers verify outputs before AI-generated errors propagate into the literature — the same matched-validation logic Murugan demands, made operational. Kargupta, Mehri, Hakkani-Tür and Han show a constructive complement: LLM-driven interdisciplinary inspiration can spark creativity, but only if it preserves rather than homogenizes research taste.
-->

---

## Slide 23: Openness is domain-specific governance, not a global switch

- Close by showing openness is domain-specific governance, consolidating the accountable-infrastructure research agenda.
- Evidence: SRC-032, SRC-033, SRC-034
- Visual: comparison_matrix: A matrix mapping three domains against shared governance dimensions, showing how the same openness primitives carry different binding constraints. | components: Finance (AFA); Remote sensing (ML4RS); Biomedicine (MLGenX); Open benchmarks/tools axis; Provenance/data-supply axis; Domain guardrails axis; Misuse/surveillance/cyber axis; Accountability/review axis | data: Finance: open benchmarks + fiduciary suitability; Biomedicine: national-scale governed open datasets; Remote sensing: policy uptake + insurance/regulation use | edges: Open release primitives -> domain guardrails; Domain guardrails -> binding governance regime; Shared release surface -> divergent constraints

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_openness-is-domain-specific-governance-not
BLUEPRINT_CLUSTER_ID: domain-specific-release-governance
SOURCE_REFS: SRC-032, SRC-033, SRC-034
APPROVED_SOURCE_LABELS: SRC-032, SRC-033, SRC-034
VISUAL_ROLE: comparison_matrix: A matrix mapping three domains against shared governance dimensions, showing how the same openness primitives carry different binding constraints. | components: Finance (AFA); Remote sensing (ML4RS); Biomedicine (MLGenX); Open benchmarks/tools axis; Provenance/data-supply axis; Domain guardrails axis; Misuse/surveillance/cyber axis; Accountability/review axis | data: Finance: open benchmarks + fiduciary suitability; Biomedicine: national-scale governed open datasets; Remote sensing: policy uptake + insurance/regulation use | edges: Open release primitives -> domain guardrails; Domain guardrails -> binding governance regime; Shared release surface -> divergent constraints
NARRATION_BEAT: In the AFA Advances in Financial AI workshop, the open stack is real and concrete: open benchmarks, local evaluation tools, Hugging Face and Docker releases, Snorkel leaderboards, and grants. But the same workshop's 'One Size Fits None' framing insists finance needs domain-specific guardrails and fiduciary suitability, so openness here is bounded openness wrapped in suitability and risk controls rather than maximal release.
FIGURE_NEED: comparison_matrix: A matrix mapping three domains against shared governance dimensions, showing how the same openness primitives carry different binding constraints. | components: Finance (AFA); Remote sensing (ML4RS); Biomedicine (MLGenX); Open benchmarks/tools axis; Provenance/data-supply axis; Domain guardrails axis; Misuse/surveillance/cyber axis; Accountability/review axis | data: Finance: open benchmarks + fiduciary suitability; Biomedicine: national-scale governed open datasets; Remote sensing: policy uptake + insurance/regulation use | edges: Open release primitives -> domain guardrails; Domain guardrails -> binding governance regime; Shared release surface -> divergent constraints
SPEAKER_NOTES: In the AFA Advances in Financial AI workshop, the open stack is real and concrete: open benchmarks, local evaluation tools, Hugging Face and Docker releases, Snorkel leaderboards, and grants. But the same workshop's 'One Size Fits None' framing insists finance needs domain-specific guardrails and fiduciary suitability, so openness here is bounded openness wrapped in suitability and risk controls rather than maximal release.
-->

---

## Slide 24: Open models meet domain risk: contribute, withhold, screen

- Close by showing openness is domain-specific governance, consolidating the accountable-infrastructure research agenda.
- Evidence: SRC-035, SRC-032
- Visual: tradeoff_map: A decision map showing financial institutions routing release components to contribute, withhold, or screen based on proprietary exposure and security risk. | components: Open-source models/software; Proprietary-data models; Open-weight models; Contribute path; Withhold path; Cybersecurity screening gate; Fiduciary suitability gate; Deployment | data: Open-source: contribute + use; Proprietary-data: withhold; Open-weight: screen before adopt | edges: Open-source software -> contribute path; Proprietary-data model -> withhold path; Open-weight model -> cybersecurity screening gate; Screening gate -> deployment

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_open-models-meet-domain-risk-contribute-wi
BLUEPRINT_CLUSTER_ID: domain-specific-release-governance
SOURCE_REFS: SRC-035, SRC-032
APPROVED_SOURCE_LABELS: SRC-035, SRC-032
VISUAL_ROLE: tradeoff_map: A decision map showing financial institutions routing release components to contribute, withhold, or screen based on proprietary exposure and security risk. | components: Open-source models/software; Proprietary-data models; Open-weight models; Contribute path; Withhold path; Cybersecurity screening gate; Fiduciary suitability gate; Deployment | data: Open-source: contribute + use; Proprietary-data: withhold; Open-weight: screen before adopt | edges: Open-source software -> contribute path; Proprietary-data model -> withhold path; Open-weight model -> cybersecurity screening gate; Screening gate -> deployment
NARRATION_BEAT: The AFA panel on AI in Financial Services makes the release surface explicit: institutions see genuine benefit in both using and contributing open-source models and software, yet they withhold any model trained on proprietary data and they screen open-weight models for cybersecurity risk before deployment. That is not pro- or anti-openness; it is a decomposition of the release decision into separable components, each governed by who bears the downstream risk.
FIGURE_NEED: tradeoff_map: A decision map showing financial institutions routing release components to contribute, withhold, or screen based on proprietary exposure and security risk. | components: Open-source models/software; Proprietary-data models; Open-weight models; Contribute path; Withhold path; Cybersecurity screening gate; Fiduciary suitability gate; Deployment | data: Open-source: contribute + use; Proprietary-data: withhold; Open-weight: screen before adopt | edges: Open-source software -> contribute path; Proprietary-data model -> withhold path; Open-weight model -> cybersecurity screening gate; Screening gate -> deployment
SPEAKER_NOTES: The AFA panel on AI in Financial Services makes the release surface explicit: institutions see genuine benefit in both using and contributing open-source models and software, yet they withhold any model trained on proprietary data and they screen open-weight models for cybersecurity risk before deployment. That is not pro- or anti-openness; it is a decomposition of the release decision into separable components, each governed by who bears the downstream risk.
-->

---

## Slide 25: The accountable-infrastructure agenda, consolidated

- Close by showing openness is domain-specific governance, consolidating the accountable-infrastructure research agenda.
- Evidence: SRC-034, SRC-033, SRC-035, SRC-032
- Visual: mechanism_pipeline: A consolidating pipeline from open release components through per-domain governance gates to accountable infrastructure across finance, climate, and biomedicine. | components: Open release components; Provenance/licensing inspection; Domain guardrails (finance/climate/bio); Cybersecurity + suitability screening; Well-governed datasets; Policy/market/clinical deployment; Accountable infrastructure | data: Finance: open benchmarks + screening; Biomedicine: national-scale governed data; Climate: policy/insurance/regulation use | edges: Open release components -> provenance inspection; Provenance inspection -> domain guardrails; Domain guardrails -> deployment; Screening + governed datasets -> accountable infrastructure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 12_open_science_society_post_agi-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_the-accountable-infrastructure-agenda-cons
BLUEPRINT_CLUSTER_ID: domain-specific-release-governance
SOURCE_REFS: SRC-034, SRC-033, SRC-035, SRC-032
APPROVED_SOURCE_LABELS: SRC-034, SRC-033, SRC-035, SRC-032
VISUAL_ROLE: mechanism_pipeline: A consolidating pipeline from open release components through per-domain governance gates to accountable infrastructure across finance, climate, and biomedicine. | components: Open release components; Provenance/licensing inspection; Domain guardrails (finance/climate/bio); Cybersecurity + suitability screening; Well-governed datasets; Policy/market/clinical deployment; Accountable infrastructure | data: Finance: open benchmarks + screening; Biomedicine: national-scale governed data; Climate: policy/insurance/regulation use | edges: Open release components -> provenance inspection; Provenance inspection -> domain guardrails; Domain guardrails -> deployment; Screening + governed datasets -> accountable infrastructure
NARRATION_BEAT: The MLGenX biology-and-drug-discovery panel crystallizes the affirmative half of the agenda: it calls for national-scale, well-governed, open datasets and accessible frontier and open-source models so more scientists can contribute to biomedicine. The ML4RS climate speakers add the accountability half, demanding empiricism and societal responsibility because the same maps feed markets, regulation, deforestation policy, and flood insurance — uses where unvalidated openness directly amplifies real-world harm.
FIGURE_NEED: mechanism_pipeline: A consolidating pipeline from open release components through per-domain governance gates to accountable infrastructure across finance, climate, and biomedicine. | components: Open release components; Provenance/licensing inspection; Domain guardrails (finance/climate/bio); Cybersecurity + suitability screening; Well-governed datasets; Policy/market/clinical deployment; Accountable infrastructure | data: Finance: open benchmarks + screening; Biomedicine: national-scale governed data; Climate: policy/insurance/regulation use | edges: Open release components -> provenance inspection; Provenance inspection -> domain guardrails; Domain guardrails -> deployment; Screening + governed datasets -> accountable infrastructure
SPEAKER_NOTES: The MLGenX biology-and-drug-discovery panel crystallizes the affirmative half of the agenda: it calls for national-scale, well-governed, open datasets and accessible frontier and open-source models so more scientists can contribute to biomedicine. The ML4RS climate speakers add the accountability half, demanding empiricism and societal responsibility because the same maps feed markets, regulation, deforestation policy, and flood insurance — uses where unvalidated openness directly amplifies real-world harm.
-->

---
