# Open science, societal impact, and post-AGI futures
Status: deep-narrative-v1

## Executive Summary

Open science in frontier AI is no longer a narrow question of whether a model’s weights are released. Across the supplied paper, workshop, and deep-dive evidence, the field is converging on a broader thesis: openness is becoming a governance stack. A genuinely open AI system must make its data provenance, licensing, filtering, recipes, code, checkpoints, evaluation methods, and release surfaces auditable—not merely its final parameters. **Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training** is the strongest paper-level anchor for this shift: it proposes a roughly two-trillion-token open pretraining corpus built from uncopyrighted or permissively licensed sources, with multilingual and code coverage, provenance, filtering, and curation, and reports that two small models trained on the corpus perform comparably to similarly sized models (`paper_abstract:0wSlFpMsGb`).

The societal-impact evidence complicates any simple pro-openness narrative. The AI for Peace workshop materials frame AI systems as embedded in institutions, procurement chains, funding structures, military contracts, data labor markets, and surveillance infrastructures. In that view, “dual use” is not merely an accidental downstream misuse of neutral artifacts; it is partly produced upstream by the political economy of AI research. Talks in this cluster discuss Big Tech, academia, and military entanglement; computer vision and data labor; autonomous weapons; humanitarian applications; and the role of researchers as “implicated scientists” (`speech_transcript:625ef461badcea3aab337355:segment:00002`, `:00051`, `:00054`, `:00069`, `:00101`, `:00102`, `:00105`, `:00106`). The result is a central tension: open infrastructures democratize reproducibility and participation, but they can also lower barriers to harmful adaptation unless paired with licensing clarity, security review, domain governance, and refusal mechanisms.

Post-AGI and AI-science evidence intensifies this governance problem. The relevant transcripts and deep dives do not treat AGI timelines as settled; instead, they treat uncertainty as a reason to plan for scientific automation, recursive self-improvement, open-ended AI-generating algorithms, peer-review arms races, AI-generated “slop science,” homogenized research agendas, and loss of human verification capacity (`speech_transcript:8fdbfb6511f889cce26fb6ef:segment:00006`; `speech_transcript:9083c7e16eabe95214aefe6f:segment:00117`, `:00118`, `:00119`). The deep-dive materials sharpen this as a **verification bottleneck**: if AI systems accelerate proposal generation, paper writing, reviewing, benchmarking, and hypothesis search faster than humans can validate outputs, scientific openness without verification infrastructure may amplify noise as much as knowledge.

The field-level implication is that “open science for post-AGI futures” should be judged less by release maximalism and more by accountable openness: Who can inspect the system? Who can reproduce the result? Who bears the downstream risk? Who is represented in the data? Who has the authority to refuse military or surveillance use? Which domain-specific benchmarks and guardrails exist before deployment? The evidence base points toward a research agenda where provenance, evaluation, human agency, civil-society governance, and scientific verification are first-class technical problems—not after-the-fact ethics appendices.

## Key Findings

- **Open science is shifting from artifact release to full-stack auditability.** Transcript evidence distinguishes “open weights” from genuinely open systems requiring weights, code, data, recipes, checkpoints, and data-generation pipelines, anchored in the Preslav Nakov talk evidence (`speech_transcript:4ee87b182beac763b432447e:segment:00108`, `:00109`, `:00132`).

- **Common Corpus is the strongest paper-level example of open-science infrastructure.** The paper introduces an approximately two-trillion-token open LLM pretraining corpus from uncopyrighted or permissively licensed sources, with provenance, filtering, curation, multilingual and low-resource language coverage, code data, and broad domain/time-period coverage; it reports that two small models trained on the corpus perform comparably to similarly sized models (`paper_abstract:0wSlFpMsGb`).

- **The open-release debate is unresolved because transparency and misuse risk are both real.** Common Corpus and open-model evidence support reproducibility and equitable research access, while AI for Peace materials warn that open code, weights, data, and recipes can be adapted into military, surveillance, cyber, or other harmful systems without stronger release governance (`paper_abstract:0wSlFpMsGb`; `speech_transcript:625ef461badcea3aab337355:segment:00054` through `:00069`; `:00101`, `:00102`, `:00106`).

- **AI for Peace reframes alignment as a power problem, not only an objective-function problem.** The workshop evidence emphasizes humanitarian applications and the history of technology repurposed for war, while talks discuss institutional entanglement among Big Tech, academia, military funding, and weapons systems (`speech_transcript:625ef461badcea3aab337355:segment:00002`, `:00054`, `:00069`, `:00101`, `:00102`, `:00105`, `:00106`).

- **Data labor is treated as a hidden substrate of AI capability and societal harm.** Alex Hanna’s talk cluster connects computer vision histories, platform labor, dataset construction, language work, and vulnerable workers to AI systems that can support surveillance or military applications (`speech_transcript:625ef461badcea3aab337355:segment:00038` through `:00051`).

- **Human control over autonomous systems is operationally fragile.** AI for Peace evidence criticizes “meaningful human control” as potentially hollow when speed, complexity, and institutional pressure turn human oversight into approval bottlenecks or rubber-stamping (`speech_transcript:625ef461badcea3aab337355:segment:00080`, `:00081`, `:00082`, `:00084`).

- **Constructive AI-for-good work appears alongside refusal politics.** Good AI Lab evidence presents a volunteer-based model for foundational AI for social good, humanitarian partners, AI literacy, policy/strategy work, and UN recommendation mapping (`speech_transcript:625ef461badcea3aab337355:segment:00086` through `:00095`).

- **Domain-specific openness matters.** Finance evidence supports open benchmarks, leaderboards, local evaluation tools, grants, and open software, but stresses fiduciary suitability, domain guardrails, cybersecurity screening of open-weight models, and limits around proprietary data (`speech_transcript:1a5ee1d7da5f10119f09a75a:segment:00026`, `:00114`, `:00193`, `:00194`, `:00195`, `:00196`).

- **Remote sensing and biomedicine provide grounded societal-benefit examples.** ML4RS evidence emphasizes flood mapping, deforestation, climate adaptation, markets, regulation, and insurance contexts; MLGenX panel evidence calls for national-scale, well-governed open datasets and accessible frontier/open-source models for biomedicine (`speech_transcript:4dd7d54358463df9fc46e910:segment:00087`, `:00097`; `speech_transcript:74f12d690e3d94a50045b20d:segment:00034`; `speech_transcript:9eb14646ce4d406aaea8c918:segment:00144`, `:00145`).

- **Post-AGI science is framed as a verification problem.** P-AGI / GRaM evidence warns about AI scientists, peer-review arms races, slop science, homogenization, loss of research taste, and weakened human verification capacity; deep-dive evidence adds a reported “AI detects only 21% of errors in manuscripts” claim from `storage/workshops/papers/iclr-cc_2026_workshop_p-agi/XDukYDg7Qj.pdf` (`speech_transcript:9083c7e16eabe95214aefe6f:segment:00117`, `:00118`, `:00119`).

- **Human-centered evaluation remains underdeveloped.** The evidence repeatedly calls for metrics of learning, creativity, well-being, voice, agency, worker control, and scientific diversity, while deep dives caution that validated measurement frameworks are sparse.

## Detailed Analysis

### 1. From open weights to auditable AI systems

The clearest conceptual change in the source pack is the movement from “openness” as release to “openness” as reproducibility and auditability. The evidence explicitly distinguishes open weights from truly open models: the latter require not only released parameters but also code, data, recipes, checkpoints, and data-generation pipelines (`speech_transcript:4ee87b182beac763b432447e:segment:00108`, `:00109`, `:00132`). This distinction matters technically because weights alone rarely allow a third party to reconstruct training dynamics, inspect data provenance, evaluate contamination, reproduce safety interventions, or assess whether the license claims match the data sources.

**Common Corpus** operationalizes this shift at the dataset layer. The paper’s reported method is to build an open pretraining corpus at roughly two trillion tokens from uncopyrighted or permissively licensed material, with provenance, filtering, curation, multilingual coverage including low-resource languages, code data, and broad domain/time-period coverage (`paper_abstract:0wSlFpMsGb`). The reported result—that two small models trained on the corpus perform comparably to similarly sized models—is important because it positions ethical data sourcing not merely as a compliance choice but as a plausible foundation for competitive open model development. The claim should be treated as reported by the paper abstract rather than independently verified in the supplied pack, but it is nevertheless the strongest paper-level evidence for a practical open-science intervention.

The benchmark implication is subtle. Common Corpus is not only a dataset; it is a benchmarkable infrastructure object. If models trained on ethically sourced open corpora can approach peer performance at small scales, the field can begin measuring not just downstream accuracy but the tradeoff between performance, provenance quality, legal clarity, multilingual inclusion, and reproducibility. This suggests a new evaluation axis: model cards and benchmark reports should include auditable data lineage and training-recipe completeness, not just task scores.

The limitation is that the supplied paper evidence is a single abstract-level record (`paper_abstract:0wSlFpMsGb`). The source pack does not provide full methodological details, ablations, contamination analyses, deduplication procedures, or exact benchmark names for the reported small-model comparison. Thus, the right conclusion is not “ethical corpora solve open LLM training,” but rather: Common Corpus is a concrete artifact around which the field can build stronger reproducibility norms, provided future analysis validates the filtering, licensing, and performance claims at full-paper depth.

### 2. Openness under dual-use pressure: release governance, refusal, and the limits of licensing

The societal-impact evidence prevents a naïve equation of openness with public good. AI for Peace frames AI development as historically and institutionally entangled with war, humanitarian crisis, and military adaptation (`speech_transcript:625ef461badcea3aab337355:segment:00002`). Talks in this cluster discuss Big Tech, academia, and the military as a mutually reinforcing ecosystem; military funding and procurement shape research agendas; data labor and computer vision infrastructures feed surveillance and weapons capabilities; and researchers are asked to understand themselves as implicated in systems of harm rather than isolated producers of neutral algorithms (`speech_transcript:625ef461badcea3aab337355:segment:00054` through `:00069`; `:00101`, `:00102`, `:00105`, `:00106`).

This changes the technical interpretation of “dual use.” In many ML discussions, dual use is modeled as a downstream risk: a released artifact might later be repurposed. The AI for Peace evidence pushes a structural account: harmful use is not only downstream; it is shaped upstream by funders, compute access, cloud providers, academic incentives, labeling supply chains, and institutional customers. This means responsible release cannot be reduced to a license checkbox. The source pack does include evidence that non-military or non-surveillance licensing can serve as a form of refusal, but it also stresses that licenses alone cannot solve structural entanglement (`speech_transcript:625ef461badcea3aab337355:segment:00034`, `:00035`, `:00036`, `:00078`, `:00079`, `:00085`).

A technically serious governance response therefore needs release-surface analysis. What is being released—weights, data, synthetic data generators, checkpoints, training recipes, evaluation harnesses, deployment code, or full pipelines? What capabilities are enabled by each release component? Which components are necessary for reproducibility, and which materially increase misuse risk? The open-science evidence supports maximal auditability; the AI for Peace evidence demands that auditability be paired with explicit purpose restrictions, security review, accountability structures, and community governance.

The limitation is that the supplied evidence is stronger on critique than on formal decision procedures. It does not provide a validated algorithm for responsible release or a universally accepted taxonomy of release risk. The field-level opportunity is therefore methodological: convert the qualitative insight—openness is embedded in power—into reproducible release assessments, model/data documentation, procurement disclosures, and domain-specific governance templates.

### 3. Data labor, supply chains, and the “implicated scientist”

One of the strongest societal-impact themes is that AI systems inherit social relations through their data and infrastructure. Alex Hanna’s AI for Peace talk cluster links computer vision histories, ImageNet-style dataset building, platform labor, language work, aerial imagery labeling, and vulnerable workers to the construction of AI capabilities that can be deployed in surveillance or military contexts (`speech_transcript:625ef461badcea3aab337355:segment:00038` through `:00051`). The key analytical move is to treat labor not as an implementation detail but as part of the model’s epistemic and political substrate.

The “implicated scientist” segments extend this argument from labor to research identity. The evidence describes the historical and systemic entanglement of AI research with military defense and challenges the community to adopt data sovereignty, critical theory, participatory methods, refusal, and collective resistance where appropriate (`speech_transcript:625ef461badcea3aab337355:segment:00101`, `:00102`, `:00105`, `:00106`). For technical researchers, this implies that responsible AI cannot stop at benchmark fairness or post-hoc bias measurement. It must include questions of who produced the data, under what labor conditions, with what consent, for which institutional customers, and with what downstream power asymmetries.

This intersects directly with open science. Open datasets can make labor visible, but they can also normalize extraction if documentation omits worker conditions, consent, geography, compensation, or community governance. A truly open corpus should therefore include not only data licenses and source URLs, but also documentation of collection practices, annotation labor, removal mechanisms, and restrictions on harmful use. Common Corpus’s provenance and licensing orientation is aligned with this direction (`paper_abstract:0wSlFpMsGb`), but the broader labor-accountability layer remains under-specified in the supplied paper evidence.

A key limitation is that the data-labor material appears primarily in transcript summaries rather than full verbatim transcripts in the prompt. The high-level conclusion is well supported by the AI for Peace cluster, but detailed claims about particular datasets, contractors, or labor practices should not be over-specified without consulting the underlying transcript or source media.

### 4. Human control, autonomous weapons, and Global South governance

The autonomous-weapons evidence focuses on a failure mode that is directly relevant to advanced AI systems beyond military contexts: human oversight can become procedural theater. AI for Peace materials criticize “meaningful human control” as operationally fragile when systems operate at high speed, with high complexity, and under organizational pressure (`speech_transcript:625ef461badcea3aab337355:segment:00080`, `:00081`, `:00082`, `:00084`). The concern is not merely that humans are absent, but that humans may be present only as bottlenecked approvers in systems whose outputs they cannot realistically inspect.

This has technical consequences for evaluation. A model can pass an interface-level human-in-the-loop requirement while failing a substantive control requirement. Evaluation should therefore measure whether human operators have time, authority, situational awareness, uncertainty estimates, counterfactual options, and institutional permission to reject system recommendations. These are not standard ML metrics, but they are necessary if “human control” is to be more than a compliance label.

The governance evidence also foregrounds feminist, decolonial, and Global South perspectives on autonomous weapons and militarized AI (`speech_transcript:625ef461badcea3aab337355:segment:00112`, `:00115`, `:00116`, `:00117`, `:00118`, `:00119`, `:00128`, `:00129`, `:00130`, `:00196`, `:00197`, `:00198`). This is important because global AI governance is often framed as diffusion from frontier labs or major-power regulators. The supplied evidence instead treats Global South states and civil-society coalitions as sources of binding regulatory alternatives and as communities differentially exposed to the harms of militarized AI.

For open science, the implication is that governance cannot be designed solely around the needs of model developers or benchmark maintainers. Open artifacts intended for global use need participatory review and jurisdiction-sensitive safeguards. In domains such as remote sensing, border surveillance, disaster response, and humanitarian mapping, the same technical capability can support public benefit or coercive control depending on institutional context.

### 5. Domain-specific open science: finance, remote sensing, biomedicine, and humanitarian AI

The source pack repeatedly shows that “open science” changes meaning by domain. In finance, the AFA workshop evidence supports open benchmarks, leaderboards, local evaluation tools, grants, and open software, but imposes strong constraints around proprietary data, fiduciary suitability, domain guardrails, and cybersecurity screening of open-weight models (`speech_transcript:1a5ee1d7da5f10119f09a75a:segment:00026`, `:00035`, `:00039`, `:00114`, `:00117`, `:00193`, `:00194`, `:00195`, `:00196`). The method is not blanket openness; it is bounded openness with audit tools, local evaluation, and domain-specific risk management.

Remote sensing supplies a different pattern. ML4RS evidence emphasizes empiricism and policy usefulness in flood mapping, deforestation, climate adaptation, markets, regulation, and insurance (`speech_transcript:4dd7d54358463df9fc46e910:segment:00087`, `:00097`; `speech_transcript:74f12d690e3d94a50045b20d:segment:00034`, `:00097`; `speech_transcript:87938140396098f50a51884e:segment:00102`, `:00103`). Here, the open-science challenge is less about fiduciary advice and more about spatial validity, policy uptake, uncertainty communication, and preventing harmful surveillance repurposing. Benchmarks need to measure not only segmentation or detection quality, but also calibration under distribution shift, geographic coverage, disaster-response timeliness, and stakeholder usability.

Biomedicine offers another variant. MLGenX panel evidence calls for national-scale, well-governed open datasets and accessible frontier/open-source models for wider contribution in biomedicine (`speech_transcript:9eb14646ce4d406aaea8c918:segment:00144`, `:00145`). The governance constraint here is not simply open versus closed; it includes privacy, consent, clinical validity, equitable access, institutional review, and the risk of concentrating biomedical discovery in a few compute-rich actors.

The Good AI Lab evidence provides a constructive humanitarian model: volunteer-based foundational AI for social good, humanitarian partners, AI literacy, policy/strategy work, and UN recommendation mapping (`speech_transcript:625ef461badcea3aab337355:segment:00086` through `:00095`). This matters because the AI for Peace critique could otherwise be read as only oppositional. The evidence supports a dual strategy: refusal of harmful military/surveillance entanglement and affirmative construction of public-interest AI infrastructures. The field-level interpretation is that domain-specific governance is not an optional deployment layer; it is part of the research method.

### 6. Post-AGI science: acceleration without verification is not progress

The post-AGI evidence reframes scientific automation as a trust and verification crisis. The source pack includes concerns about recursive self-improvement and open-ended AI-generating algorithms (`speech_transcript:8fdbfb6511f889cce26fb6ef:segment:00006`) and P-AGI / GRaM panel concerns about AI science automation, peer-review arms races, slop science, homogenization, and loss of human taste or verification capacity (`speech_transcript:9083c7e16eabe95214aefe6f:segment:00117`, `:00118`, `:00119`). Deep-dive evidence adds Research Agora / Test-Driven Research and a reported “AI detects only 21% of errors in manuscripts” claim from `storage/workshops/papers/iclr-cc_2026_workshop_p-agi/XDukYDg7Qj.pdf`.

The technical point is that scientific productivity metrics can be gamed by generative systems. More hypotheses, papers, benchmarks, and reviews do not necessarily imply more knowledge. If AI systems generate plausible but brittle claims, and if AI reviewers hallucinate or rubber-stamp, the scientific record can become harder to verify even as it grows faster. Open science helps only if it includes executable claims, data lineage, test suites, independent replication pathways, and incentives for negative results and error detection.

This suggests a post-AGI research agenda centered on verification infrastructure: machine-checkable experimental protocols, provenance-preserving publication formats, benchmark contamination tracking, stronger disclosure of LLM assistance, watermarking or other provenance signals where appropriate, and adversarial review systems designed to find errors rather than merely rank papers. The evidence also warns against homogenization: if AI systems learn from and optimize toward existing literature and benchmark conventions, they may compress the diversity of scientific taste and reduce epistemic exploration.

The limitation is that post-AGI claims are inherently speculative and timeline-sensitive. The source pack does not establish when or whether AGI will arrive. Its stronger claim is conditional and methodological: if AI systems increasingly automate research, then verification, provenance, and human judgment become more important, not less.

### 7. Human-centered evaluation as the missing measurement layer

Across the evidence, the weakest technical layer is evaluation of human agency and societal outcomes. The materials repeatedly call for metrics of learning, creativity, well-being, voice, agency, worker control, and scientific diversity, while deep dives caution that fully validated frameworks remain sparse. This gap cuts across all other themes: open corpora can be reproducible but exploitative; human-in-the-loop systems can be nominally controlled but substantively automated; AI-for-good projects can be beneficial or ethics-washing depending on community governance; AI science can accelerate outputs while degrading verification.

The field has mature benchmarks for capability, but much weaker benchmarks for accountability. Finance offers a partial model through suitability, cybersecurity, and fiduciary constraints. Remote sensing offers policy usefulness and empirical grounding. Biomedicine offers governance of sensitive data and access. AI for Peace adds refusal, labor, decolonial governance, and anti-militarization. Post-AGI evidence adds verification and scientific diversity. The next step is not a single universal “societal impact score,” but a portfolio of domain-specific evaluation regimes that combine technical metrics with institutional and human-centered measures.

The methodological risk is measurement theater: if agency, creativity, or well-being are reduced to shallow surveys or leaderboard proxies, the field may repeat the same failure mode as “meaningful human control.” Therefore, evaluation should be participatory, longitudinal, and context-specific. It should ask whether affected communities can contest, refuse, audit, and redirect AI systems—not only whether systems perform well in curated benchmarks.

## Slide Brief

- **Slide seed 1 — “Open weights are not open science.”**
Thesis: frontier openness is moving toward full-stack auditability: data, code, recipes, checkpoints, provenance, and data-generation pipelines. Anchor: Common Corpus + Preslav Nakov open-model evidence.

- **Slide seed 2 — “Accountable openness: the central tension.”**
Openness enables reproducibility and access, but also lowers barriers for military, surveillance, cyber, and exploitative adaptation unless paired with release governance, licensing clarity, and security review.

- **Slide seed 3 — “AI for Peace reframes alignment as power.”**
Societal impact is shaped by Big Tech, academia, military funding, data labor, procurement, and supply chains—not only downstream model behavior.

- **Slide seed 4 — “Post-AGI science needs verification before acceleration.”**
AI scientists, recursive improvement, peer-review arms races, and slop science make provenance, test-driven claims, and human judgment central research infrastructure.

- **Slide seed 5 — “No one-size-fits-all open benchmark.”**
Finance, remote sensing, biomedicine, and humanitarian AI require different guardrails: fiduciary suitability, cybersecurity, spatial validity, privacy, clinical governance, community accountability, and anti-militarization.

## References And Sources

- **Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training**
- Research/paper ID: `0wSlFpMsGb`
- Extraction ID: `paper_abstract:0wSlFpMsGb`
- Web resource: `https://openreview.net/forum?id=0wSlFpMsGb`
- Local paper PDF path cited in deep-dive heuristic: `cache/acquisition-downloads/paper_pdf/openreview-venue/5fce22a4241a64a4513a1b53831a96fe65800926-fccd1d78174c.pdf`

- **AI for Peace workshop transcript evidence**
- Workshop ID: `ICLR.cc/2026/Workshop/AI4Peace`
- Workshop title: `AI for Peace`
- Source artifact path: `storage/workshops/talk-media/AI4Peace/embedded-audio/talk_media_001_7f8b000d60-raw.mp3`
- Key extraction IDs:
- Workshop introduction: `speech_transcript:625ef461badcea3aab337355:segment:00002`
- Alex Hanna, *The Uncontroversial Thingness of Computer Vision*: `speech_transcript:625ef461badcea3aab337355:segment:00038` through `:00051`
- David Greywitter, *The Unholy Trinity: Big Tech, Academia, and the Military*: `speech_transcript:625ef461badcea3aab337355:segment:00054` through `:00069`
- Pierluigi Dovesi, *Where AI Finds its Purpose*: `speech_transcript:625ef461badcea3aab337355:segment:00086`, `:00097`
- *The Implicated Scientist: On the Role of AI Researchers in the Development of Weapons Systems*: `speech_transcript:625ef461badcea3aab337355:segment:00101`, `:00102`, `:00105`, `:00106`
- Autonomous weapons / human control: `speech_transcript:625ef461badcea3aab337355:segment:00080`, `:00081`, `:00082`, `:00084`
- Feminist/decolonial and Global South governance: `speech_transcript:625ef461badcea3aab337355:segment:00112`, `:00115`, `:00116`, `:00117`, `:00118`, `:00119`, `:00128`, `:00129`, `:00130`, `:00196`, `:00197`, `:00198`

- **Truly open models / open weights evidence**
- Key extraction IDs: `speech_transcript:4ee87b182beac763b432447e:segment:00108`, `:00109`, `:00132`

- **Finance / AFA workshop evidence**
- Key extraction IDs: `speech_transcript:1a5ee1d7da5f10119f09a75a:segment:00026`, `:00035`, `:00039`, `:00114`, `:00117`, `:00193`, `:00194`, `:00195`, `:00196`

- **Post-AGI / AI science evidence**
- Recursive self-improvement / open-ended AI-generating algorithms: `speech_transcript:8fdbfb6511f889cce26fb6ef:segment:00006`
- P-AGI / GRaM panel concerns: `speech_transcript:9083c7e16eabe95214aefe6f:segment:00117`, `:00118`, `:00119`
- Local P-AGI audio path: `storage/workshops/talk-media/P-AGI/embedded-audio/talk_media_001_41002b4c73-raw.mp3`
- Deep-dive paper paths:
- `storage/workshops/papers/iclr-cc_2026_workshop_p-agi/XDukYDg7Qj.pdf`
- `storage/workshops/papers/iclr-cc_2026_workshop_p-agi/svFHXBd2wq.pdf`

- **Remote sensing / climate evidence**
- Key extraction IDs: `speech_transcript:4dd7d54358463df9fc46e910:segment:00087`, `:00097`; `speech_transcript:74f12d690e3d94a50045b20d:segment:00034`, `:00097`; `speech_transcript:87938140396098f50a51884e:segment:00102`, `:00103`

- **Biomedicine / MLGenX evidence**
- Key extraction IDs: `speech_transcript:9eb14646ce4d406aaea8c918:segment:00144`, `:00145`

- **Topic-level research artifacts**
- Research ID: `iclr2026-live-production:12_open_science_society_post_agi:d082d866412b`
- Research path: `analysis/provenance/query_plans/12_open_science_society_post_agi.json`
- Topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/12_open_science_society_post_agi.json`
- Topic SHA256: `78d84a0ae562862a84a850d88404a433e6e291afa0150d6b562c140719752219`
- Topic reconciliation markdown path: `analysis/topic_reconciliations/12_open_science_society_post_agi.md`
- Topic reconciliation JSON path: `analysis/topic_reconciliations/12_open_science_society_post_agi.json`
- Paper summary path: `analysis/exhaustive_summaries/12_open_science_society_post_agi__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/12_open_science_society_post_agi__transcripts.md`
- Full-read receipt path: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`

- **Weakly related poster/audio chunks present in the source pack but not central to this synthesis**
- Persona behavior in language models: `speech_transcript:c67ebb5a731bb2bd2f1d104c`, source path `cache/acquisition-downloads/media_asset/poster-10006395/slideslive_audio/raw.mp3`
- Preference-based policy optimization from sparse-reward offline datasets: `speech_transcript:ae983196941892fa8ff53521`, source path `cache/acquisition-downloads/media_asset/poster-10006399/slideslive_audio/raw.mp3`
- Clustering by denoising for single-cell data: `speech_transcript:2ba05cc18440582605039f2e`, source path `cache/acquisition-downloads/media_asset/poster-10006402/slideslive_audio/raw.mp3`
- Dataset distillation guarantees: `speech_transcript:9362bb887833d339ee355f9b`, source path `cache/acquisition-downloads/media_asset/poster-10006407/slideslive_audio/raw.mp3`
- Reliable prediction with corruptible labels: `speech_transcript:70a1eb5d7cb86dd8771e783d`, source path `cache/acquisition-downloads/media_asset/poster-10006410/slideslive_audio/raw.mp3`
- Concept erasure / diffusion model safety: `speech_transcript:4e5183d5128223fc89868266`, source path `cache/acquisition-downloads/media_asset/poster-10006411/slideslive_audio/raw.mp3`
- Knowledge updating / model editing memory: `speech_transcript:8109bcb12cba33066d8debfc`, source path `cache/acquisition-downloads/media_asset/poster-10006424/slideslive_audio/raw.mp3`
- Human decision heuristics / pairwise models: `speech_transcript:8bd533e447ca5d8b36d57128`, source path `cache/acquisition-downloads/media_asset/poster-10006431/slideslive_audio/raw.mp3`

## Cross-References

- **AI for Peace** — strongest related workshop cluster for societal impact, military entanglement, data labor, humanitarian AI, autonomous weapons, feminist/decolonial governance, and researcher responsibility.

- **P-AGI / Post-AGI futures** — related cluster for AI scientists, recursive self-improvement, scientific automation, peer-review arms races, slop science, and verification bottlenecks.

- **GRaM panel / AI-mediated science** — related evidence on scientific homogenization, loss of research taste, and AI-generated review or manuscript risks.

- **AFA / AI in finance** — related domain-governance cluster emphasizing open benchmarks and tools under fiduciary, cybersecurity, proprietary-data, and suitability constraints.

- **ML4RS / remote sensing for climate and policy** — related societal-benefit cluster for flood mapping, deforestation, climate adaptation, markets, regulation, and insurance.

- **MLGenX / biomedicine** — related open-data and accessible-model cluster calling for national-scale governed datasets and accessible frontier/open-source models.

- **Deep-dive topic files**
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd01_what_would_a_genuinely__global.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd01_what_would_a_genuinely__heuristic.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd02_how_should_scientific_p__global.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd02_how_should_scientific_p__heuristic.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd03_how_do_ai_research_supp__global.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd03_how_do_ai_research_supp__heuristic.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd04_what_evaluation_methods__global.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd04_what_evaluation_methods__heuristic.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd05_what_design_patterns_ma__global.md`
- `analysis/deep_dive_topics/12_open_science_society_post_agi__dd05_what_design_patterns_ma__heuristic.md`

## Recommendations

- **Lead the deck with “accountable openness,” not “open vs closed.”** The strongest synthesis is that open science must be full-stack and governed: weights, data, code, recipes, checkpoints, provenance, evaluation, and release surfaces.

- **Use Common Corpus as the concrete paper anchor.** It provides the clearest artifact-level example of ethical open pretraining infrastructure. Present claims as reported by the paper abstract unless the full paper is reviewed.

- **Pair every open-science benefit with a governance condition.** For example: reproducibility requires provenance; broad access requires licensing clarity; open weights require cybersecurity review; open datasets require labor and consent documentation; open scientific agents require verification infrastructure.

- **Make AI for Peace the societal-impact spine.** The workshop evidence gives the deepest narrative on power, military entanglement, data labor, autonomous weapons, humanitarian alternatives, and researcher responsibility.

- **Separate refusal from constructive public-interest AI.** The evidence supports both: refusing military/surveillance entanglement and building humanitarian AI infrastructures such as Good AI Lab-style partnerships, AI literacy, policy work, and UN recommendation mapping.

- **Emphasize domain-specific governance.** Finance, remote sensing, biomedicine, and humanitarian AI should be presented as different governance regimes, not examples of a single generic open benchmark model.

- **For post-AGI futures, avoid timeline prediction.** Frame the issue as planning under uncertainty: if AI accelerates science, verification, provenance, replication, and human judgment become bottlenecks.

- **Invest in human-centered evaluation.** Future work should define and validate metrics for agency, voice, worker control, learning, creativity, well-being, and scientific diversity, with participatory and longitudinal methods.

- **For product teams, add release-surface reviews.** Before publishing models, datasets, checkpoints, or recipes, evaluate which components are necessary for reproducibility and which materially increase harmful adaptation risk.

- **For research teams, document labor and data provenance as first-class model metadata.** Dataset cards and model cards should include licensing, source lineage, annotation labor, consent/removal processes, and downstream-use constraints.

## Questions For Further Investigation

- What exact benchmarks and evaluation protocols were used to support Common Corpus’s reported small-model comparability, and how do results vary by language, domain, and code subset?

- How should the field standardize “full-stack openness” without forcing every project into unsafe maximal release of data, weights, recipes, and checkpoints?

- Can release governance be formalized into reproducible risk assessments that account for weights, code, data, training recipes, data-generation pipelines, and deployment scaffolds separately?

- Which licensing or contractual mechanisms meaningfully restrict military and surveillance use, and where do they fail because of procurement chains, model derivatives, or jurisdictional limits?

- What documentation standards can make data labor visible without exposing workers or communities to additional harm?

- How can “meaningful human control” be operationalized as a measurable property rather than a procedural claim, especially under high-speed AI decision support?

- Which Global South and civil-society governance proposals have produced binding regulatory alternatives, and how should technical conferences incorporate them into review and release norms?

- What would a benchmark for scientific verification capacity look like in a world of AI-generated papers, reviews, hypotheses, and experiments?

- How can AI-assisted science avoid homogenizing research taste, benchmark selection, and hypothesis generation?

- What validated instruments exist—or need to be built—for measuring agency, voice, creativity, learning, worker control, and well-being in AI-mediated work and research?

- How should humanitarian AI projects demonstrate accountability to affected communities rather than only to funders, labs, or international institutions?

- Which parts of the weakly related poster evidence—concept erasure, knowledge editing, corruptible-label robustness, interpretable decision heuristics—could become relevant to open-science governance if connected to release safety, provenance, or human-centered evaluation?
