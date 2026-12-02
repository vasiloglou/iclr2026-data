# AI for science: biology, materials, physics, and Earth
Status: deep-narrative-v1

## Executive Summary

AI for science is no longer well described as a collection of isolated predictors for proteins, molecules, weather, or PDE states. The supplied conference evidence points to a systems transition: foundation models, diffusion and flow models, neural operators, scientific priors, benchmarks, agents, and experimental or operational feedback loops are being assembled into domain-grounded scientific workflows. The most defensible thesis is therefore not “AI discovers science by scale alone,” but “AI is becoming a reliability-constrained scientific infrastructure layer.” Biology and biomolecular design form the densest cluster; physics/PDEs and Earth/weather form a second operational pillar; materials and chemistry sit between them, where the central problem is moving from property prediction to physically valid, synthesizable, or experimentally actionable search.

What changed is the center of gravity. The evidence pack contains many model papers, but the strongest signal is that the field is increasingly organized around constraints and evaluation: 3D molecular benchmarks such as 3DCS for geometry, chirality, and energy; single-cell reasoning benchmarks such as SC-ARENA; physics and condensed-matter benchmarks such as CMPhysBench; agent benchmarks such as AstaBench, ScienceBoard, MoSciBench, NewtonBench, AutoExperiment, and HeurekaBench; and safety benchmarks such as SoSBench. These are not peripheral artifacts. They are a response to a shared failure mode: high in-silico scores, plausible generations, or tool-using demonstrations often do not translate into wet-lab success, physical validity, operational weather value, or autonomous scientific reliability.

The biomolecular evidence illustrates both the promise and the warning. Protein and molecular systems now combine protein foundation models, inverse folding, substructure-aware encoders, force-field embeddings, constraint-aware diffusion, molecular interaction networks, and dynamics acceleration. Yet the report’s most striking validation anchor is negative: an experimental structure-based drug-design stress test described six public SBDD models generating 120,000 molecules, filtering roughly 99%, buying 47 compounds, and finding only one weak binder/inhibitor at 100 micromolar (`speech_transcript:51017012198632064c4123a1:segment:00060`–`00063`). That funnel is a field-level warning against treating docking scores, designability, folding confidence, or benchmark rank as scientific utility.

The physics, materials, and Earth evidence pushes the same conclusion from another direction. PDE and neural-operator work is moving toward solver-integrated AI, foundation models for physical systems, domain decomposition, function-space generation, and explicit boundary/geometry/conservation handling. Weather and Earth systems demonstrate why deployment-grade AI needs uncertainty, extremes, spectral fidelity, local semantics, and tool-grounded verification. Flowcast-style nowcasting shows the appeal of conditional flow matching for fast probabilistic precipitation prediction, while Zephyr/Zephyros and Silent Squad show that agents remain far from dependable autonomous scientists. The next frontier is not simply higher-capacity scientific models; it is verified, uncertainty-aware, domain-constrained systems whose outputs remain meaningful under distribution shift and real-world feedback.

## Key Findings

- **AI4S is becoming a workflow stack rather than a model family.** The reconciled evidence spans protein and molecule generation, single-cell reasoning, genomics, molecular dynamics, Hamiltonian/electron-density prediction, PDE neural operators, weather nowcasting, Earth observation, scientific agents, and safety evaluation. The consensus thesis in the topic reconciliation is that AI4S is shifting from isolated predictors toward domain-grounded systems combining foundation models, generative models, priors, benchmarks, agents, and feedback loops (`analysis/topic_reconciliations/07_ai_for_science.json`; `analysis/topic_reconciliations/07_ai_for_science.md`).

- **Biology is the densest evidence cluster.** Protein dynamics and design appear through BioEmu-CV in *Learning Collective Variables from BioEmu with Time-Lagged Generation* (`paper_abstract:1PYj4fMeLe`), DynamicMPNN in *Multi-state Protein Sequence Design with DynamicMPNN* (`paper_abstract:4ptHfbHG3D`), ProteinTTT in *One protein is all you need* (`paper_abstract:5zAde2jch7`), Magneton in *Greater than the Sum of Its Parts: Building Substructure into Protein Encoding Models* (`paper_abstract:7LoFonLZqs`), and multiple transcript anchors for force-field embeddings, protein-ligand binding, and constraint-aware protein diffusion (`speech_transcript:067d8a737752ee8942a7a112:segment:00000`; `speech_transcript:1ddbd806f36fdee691ccbec1:segment:00000`; `speech_transcript:1f6e16f8b5e5383b1bb98706:segment:00000`).

- **Generative science is increasingly constrained generation.** Constraint-aware diffusion for de novo protein design explicitly enforces physical and stereochemical constraints (`speech_transcript:1f6e16f8b5e5383b1bb98706:segment:00000`); 3DCS evaluates 3D molecular models on geometry, chirality, and energy (`speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`); synthesis-aware molecular generation and molecule-protein interaction papers are grouped across `paper_abstract:24QKU4iqft`, `paper_abstract:aQKVfKOkR5`, `paper_abstract:Qdu92a5DiM`, `paper_abstract:OvMtGGaFUT`, `paper_abstract:0R6HLWvWYk`, `paper_abstract:9vo3J4LwoT`, and related IDs.

- **In-silico success is not sufficient evidence of scientific utility.** The SBDD stress test reports a funnel of 120,000 generated molecules, ~99% filtered, 47 compounds bought, and one weak binder/inhibitor at 100 micromolar (`speech_transcript:51017012198632064c4123a1:segment:00060`–`00063`). This is one of the strongest cross-cutting cautionary findings in the pack.

- **Single-cell and genomics work is expanding, but causal reliability remains unsettled.** SC-ARENA introduces a natural-language benchmark and knowledge-augmented evaluation framework for single-cell reasoning (`paper_abstract:5RcoUe1tA1`); MethylProphet predicts genome-wide DNA methylation without methylation input (`paper_abstract:8wQ7Oc08vo`); BioBO uses biology-informed Bayesian optimization for perturbation design (`paper_abstract:CF3kJrAwmV`). The reconciliation notes agreement that current single-cell and perturbation systems are promising but not yet reliable causal engines.

- **PDE and physics work is a second major pillar.** The FM4Science talk *GeoGBT: Scaling Physics Simulations via Lifted Geometric Pre-Training* frames a move from hand-crafted simulators toward neural simulators and “universal physical world models” (`speech_transcript:3cdea701ea8710d062cc6c01:segment:00011`). The AI&PDE panel discusses medical digital twins, coronary wall shear stress, cerebral perfusion pressure, and physics-informed models (`speech_transcript:13ca0428bbc881063b265c1f:segment:00056`).

- **Earth/weather AI is both a showcase and a deployment warning.** TianQuan-S2S integrates climatology states and uncertainty augmentation for subseasonal-to-seasonal weather forecasting on ERA5 (`paper_abstract:7Dvmq7MhwU`). Flowcast uses conditional flow matching for radar precipitation nowcasting and is summarized as requiring “1 to 10 steps versus diffusion’s 50 to 100 steps” (`speech_transcript:b8516093be9ea78a39f1e17c:segment:00000`). But weather agents such as Zephyr/Zephyros are reported at only “about 44-61% correctness” despite tool use (`speech_transcript:20ec7b1e110b409b21eea502:segment:00000`, `speech_transcript:20ec7b1e110b409b21eea502:segment:00001`).

- **Scientific priors matter most under distribution shift.** Across PDE, materials, and Earth evidence, the recurring structures are conservation laws, Hamiltonians, Green’s functions, boundary conditions, primitive equations, equivariance, stereochemistry, and local Earth-observation ontologies. The reconciliation explicitly concludes that priors matter especially for out-of-distribution boundary, geometry, conservation, and long-horizon shifts.

- **Materials and chemistry are moving toward physically grounded search.** The evidence map groups electron density, Hamiltonian, crystal-property, MOF, catalyst, and condensed-matter benchmark work under `paper_abstract:4tasfBIPxp`, `paper_abstract:5xBT5Ziute`, `paper_abstract:HDdkFjFEZd`, `paper_abstract:PS1YS8Wv4t`, `paper_abstract:BIzrFlp0hv`, `paper_abstract:TIqzhBvCNB`, `paper_abstract:3d0FRYx0D0`, and related IDs. CMPhysBench evaluates LLMs in condensed matter physics and introduces a SEED scoring metric (`paper_abstract:3d0FRYx0D0`).

- **Scientific agents remain orchestration layers, not autonomous scientists.** Silent Squad reports “15% average agent success versus about 60% human baseline” across 169 scientific-software tasks (`speech_transcript:ea7dfa0c38469195961b0aa3:segment:00000`). This aligns with the reconciliation’s conclusion that agents are useful but brittle under long-horizon tool use, causal reasoning, and verification.

- **Safety and dual-use are now first-class AI4S evaluation concerns.** SoSBench benchmarks safety alignment across six scientific domains and reveals alignment failures in complex, knowledge-intensive hazards (`paper_abstract:2Td8r7KYK2`). The broader safety cluster includes `paper_abstract:C5OIolrNJd` and `paper_abstract:2RuSWLQK82`.

## Detailed Analysis

### 1. Biomolecular AI: from sequence predictors to constrained molecular workflows

The biomolecular portion of the evidence pack is the broadest and most mature. It covers protein sequence design, protein dynamics, local biochemical property prediction, molecular interaction modeling, protein-ligand binding, single-cell data, perturbation design, genomics, epigenomics, and wet-lab-adjacent validation. The methods are heterogeneous, but the pattern is coherent: models are being pushed from generic embeddings toward domain-structured representations and constrained generation.

On the representation side, Magneton is a clear example. *Greater than the Sum of Its Parts: Building Substructure into Protein Encoding Models* introduces a framework and dataset for substructure-aware protein representation learning (`paper_abstract:7LoFonLZqs`). The associated transcript summary reports Magneton/Magnetron-style substructure-aware modeling for protein function prediction and representation learning (`speech_transcript:16f9c2dd7bcbc53f4af3ec91:segment:00000`), including use of “530K SwissProt proteins and 1.5M InterPro/DSSP annotations” and improvements on enzyme commission and GO prediction, according to the exhaustive transcript summary. The field-level interpretation is that protein language models are being asked to represent not just global sequence patterns but biologically meaningful modules: domains, motifs, secondary-structure units, and functional annotations.

On the dynamics side, *Learning Collective Variables from BioEmu with Time-Lagged Generation* proposes BioEmu-CV, using a protein foundation model to learn collective variables for accelerating molecular dynamics simulations of protein folding (`paper_abstract:1PYj4fMeLe`). This is a representative AI4S shift: the model is not merely predicting a label; it is learning a reduced coordinate system for a physical process. That is closer to simulator augmentation than classification. Related protein dynamics and molecular dynamics acceleration IDs include `paper_abstract:8HH9dBOxwu`, `paper_abstract:LQDeJk6NOr`, `paper_abstract:Q1JpRZkR3S`, `paper_abstract:jP3HnYXoIp`, `paper_abstract:fvCHkWbdgX`, `paper_abstract:e9cV4xSjbR`, and `paper_abstract:AwowReRWXI`.

Protein design is also moving beyond single-state inverse folding. *Multi-state Protein Sequence Design with DynamicMPNN* presents an inverse folding model for sequences compatible with multiple conformational states and reports outperformance on a multi-state protein benchmark (`paper_abstract:4ptHfbHG3D`). That matters because real proteins often function through conformational ensembles rather than static structures. The field is beginning to ask whether generative design can condition on functional dynamics and state compatibility, not just backbone reconstruction.

Several poster transcripts sharpen the reliability theme. A force-field embedding talk describes using machine-learning force-field embeddings to represent local protein environments and predict biochemical properties such as pKa and chemical shifts (`speech_transcript:067d8a737752ee8942a7a112:segment:00000`). HMeans is summarized as a hierarchical molecular interaction network using overlapping fragmentation for protein-ligand binding and virtual screening (`speech_transcript:1ddbd806f36fdee691ccbec1:segment:00000`). Constraint-aware diffusion for de novo protein design explicitly enforces physical and stereochemical constraints (`speech_transcript:1f6e16f8b5e5383b1bb98706:segment:00000`). These examples share an implicit critique of unconstrained generation: biological validity is local, geometric, energetic, and interaction-specific.

The limits are equally important. The SBDD experimental stress test—120,000 generated molecules, ~99% filtered, 47 compounds bought, one weak binder/inhibitor at 100 micromolar—is a direct warning against over-reading in-silico structure-based drug-design success (`speech_transcript:51017012198632064c4123a1:segment:00060`–`00063`). It does not invalidate the generative program; it clarifies the missing layer. Docking, designability, foldability, and geometry checks are necessary but insufficient. The deployment-grade biomolecular stack needs uncertainty, synthesizability, assay design, experimental triage, and mechanisms for learning from failed wet-lab rounds.

### 2. Single-cell, genomics, and perturbation modeling: reasoning benchmarks are rising before causal reliability

Single-cell and genomics sources show a field building interfaces between high-dimensional biological measurement and language/model reasoning. The transcript chunk for *Clustering by Denoising, Latent Plug and Play Diffusion for Single Cell Data* states the domain premise directly: “Single-cell RNA sequencing measures gene expressions at the level of individual cells…” (`speech_transcript:2ba05cc18440582605039f2e`). The method direction—latent plug-and-play diffusion for single-cell data—fits the broader trend of using generative models to denoise, cluster, impute, or traverse biological manifolds.

SC-ARENA is an especially telling artifact. *SC-Arena: A Natural Language Benchmark for Single-Cell Reasoning with Knowledge-Augmented Evaluation* introduces a natural-language benchmark and evaluation framework for LLM reasoning in single-cell biology (`paper_abstract:5RcoUe1tA1`). The benchmark’s existence suggests that the field is no longer satisfied with fragmented numeric metrics or black-box embeddings. It wants to know whether a model can reason over cell types, markers, perturbations, pathways, and evidence in a way that is interpretable to biologists.

MethylProphet extends the foundation-model framing into epigenomics. *A New Paradigm for Genome-wide DNA Methylation Prediction Without Methylation Input* presents a Transformer-based foundation model for genome-wide DNA methylation prediction without methylation input, with applications in pan-cancer analysis and precision medicine (`paper_abstract:8wQ7Oc08vo`). BioBO, in *Biology-informed Bayesian Optimization for Perturbation Design*, uses biological information to improve genomic perturbation design efficiency and mechanistic interpretability (`paper_abstract:CF3kJrAwmV`). Together, these papers show a shift from passive prediction to experimental design: what perturbation should be tried, and why?

The central limitation is causal validity. The topic reconciliation notes agreement across deep dives that current genomics, single-cell, and spatial-omics models are promising but not yet reliable causal engines. The sources identify likely causes: unpaired perturbation data, batch effects, platform heterogeneity, sparse embedding overfitting, and evaluation gaps. In this context, benchmarks such as SC-ARENA are necessary but not sufficient. Natural-language reasoning over cell biology can expose hallucinations or knowledge gaps, but it does not by itself prove that a model can predict intervention outcomes under a new assay, tissue, cell state, or patient population.

The field-level interpretation is that biological foundation models are entering a translation bottleneck. Their embeddings and generative capabilities are useful, but the hardest question is intervention: can they choose perturbations that produce desired phenotypes, generalize across experimental contexts, and survive mechanistic scrutiny? The supplied evidence supports cautious optimism, not causal closure.

### 3. Molecular benchmarks and the rise of geometry-aware evaluation

The chemistry and molecular-generation evidence is unusually evaluation-centered. 3DCS is summarized as a unified benchmark for 3D molecular models on geometry, chirality, and energy (`speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`). This benchmark targets exactly the failure modes that generic molecular generators often miss: a molecule can be valid as a graph or SMILES string while being implausible, ambiguous, or wrong in 3D; it can have acceptable connectivity while failing chirality; it can satisfy a simple property predictor while being energetically unrealistic.

This matters for drug discovery and molecular recognition because binding is geometric and energetic. The evidence map includes docking and protein-ligand interaction work (`paper_abstract:Vgm77U4ojX`), molecule-protein interaction IDs (`paper_abstract:0R6HLWvWYk`, `paper_abstract:9vo3J4LwoT`, `paper_abstract:ajywV0kKXk`, `paper_abstract:UoYdZQIZWj`, `paper_abstract:dbZeLxOCIs`, `paper_abstract:MMLAvR1juf`), and synthesis-aware molecular generation (`paper_abstract:24QKU4iqft`, `paper_abstract:aQKVfKOkR5`, `paper_abstract:Qdu92a5DiM`, `paper_abstract:OvMtGGaFUT`). The shift is not just toward better generators, but toward generators that know what kinds of validity matter downstream.

The SBDD stress test again serves as a decisive counterweight. If six public structure-based drug-design models can produce a very large candidate set yet yield one weak binder/inhibitor after filtering and purchase, then the bottleneck is not raw sample count (`speech_transcript:51017012198632064c4123a1:segment:00060`–`00063`). The bottleneck is calibration of the full selection pipeline: generation, filtering, docking, pose plausibility, synthetic accessibility, assay relevance, and experimental feedback. Benchmarking geometry, chirality, and energy is therefore a step toward scientific validity, but still not a replacement for wet-lab validation.

At a field level, this is the molecular analogue of robustness in ML. A molecule is not correct because it passes one metric; it must be valid across coupled constraints. The conference evidence suggests that AI4S is internalizing that lesson: evaluation artifacts are becoming first-class contributions because they define what “progress” means in a domain where proxy metrics can be actively misleading.

### 4. Materials and chemistry: from property prediction to physically grounded discovery

The materials evidence is less transcript-dense than biology, but the reconciled map is substantial. It groups work on electron densities, Hamiltonians, crystal properties, MOFs, catalysts, and condensed-matter benchmarks: `paper_abstract:4tasfBIPxp`, `paper_abstract:5xBT5Ziute`, `paper_abstract:HDdkFjFEZd`, `paper_abstract:PS1YS8Wv4t`, `paper_abstract:YvmR4vNai2`, `paper_abstract:6Jd5aBml0y`, `paper_abstract:OfmurJrzlT`, `paper_abstract:BIzrFlp0hv`, `paper_abstract:TIqzhBvCNB`, `paper_abstract:4PZMeopXzP`, `paper_abstract:JrqjSkEPrX`, and `paper_abstract:RqwEzZqMFv`. The recurring theme is that materials AI is moving down the stack from scalar property prediction toward physically meaningful objects: Hamiltonians, electron densities, crystals, MOFs, catalysts, and search trajectories constrained by makeability and physics.

CMPhysBench is a useful anchor because it evaluates large language models in condensed matter physics and proposes a SEED scoring metric for scientific problem-solving (`paper_abstract:3d0FRYx0D0`). It represents a second layer of evaluation beyond numerical surrogate modeling: can an LLM reason in a physics-heavy scientific domain? The supplied evidence does not justify broad claims that LLMs solve condensed-matter science, but it does show that the community is now building domain-specific reasoning benchmarks rather than relying on generic math or coding tests.

The reconciliation also cites materials/chemistry systems such as LLEMA, CatAgent, OMatG-IRL, closed-loop Bayesian optimization, physics-guided steering/projection, and materials foundation/electronic-structure papers. Because the source pack warns that materials autonomous-lab claims vary in strength, the safe interpretation is directional: materials AI is becoming a hybrid search problem. Models propose candidates, physical constraints rule out implausible regions, simulations or experiments score them, and optimizers or agents decide the next move. The difficult part is not producing candidate materials; it is maintaining physical validity, synthesis plausibility, and trustworthy uncertainty over a large design space.

The field-level implication is that materials may be where “AI for science as infrastructure” becomes most explicit. Success requires integration across representation learning, electronic structure, generative design, Bayesian optimization, robotic or closed-loop experimentation, and evaluation. No single model class dominates the stack.

### 5. Physics, PDEs, and neural simulators: priors as robustness mechanisms

The physics/PDE evidence forms the technical backbone of the AI4S systems thesis. The FM4Science talk *GeoGBT: Scaling Physics Simulations via Lifted Geometric Pre-Training* frames the ambition as scaling physics simulations and weather forecasting through foundation models, moving from hand-crafted simulators to neural simulators and ultimately toward “universal physical world models” (`speech_transcript:3cdea701ea8710d062cc6c01:segment:00011`). Another FM4Science segment, *What Physics Can Machine Learning Models Discover From Data?*, discusses ML for spatial and temporal behaviors in batteries, proteins, and fluid flow (`speech_transcript:3cdea701ea8710d062cc6c01:segment:00126`).

The PDE paper cluster includes neural operators and PDE dynamics (`paper_abstract:3VdSuh3sie`, `paper_abstract:EJ8HnNTEAv`, `paper_abstract:IQhaeSzyup`, `paper_abstract:XkGjzSDTnm`, `paper_abstract:UJvkXnuozY`, `paper_abstract:OenyzvFZPs`, `paper_abstract:Vjw7q1quNt`, `paper_abstract:d2pUyiXwcm`) and physically constrained simulators or coupled physics (`paper_abstract:U2j9ZNgHqw`, `paper_abstract:itUo64aUeK`, `paper_abstract:8UdCE5nhFl`, `paper_abstract:jKeOsMdMe5`, `paper_abstract:aDJcWNmfce`). The AI&PDE panel gives concrete application contexts: medical digital twins, coronary wall shear stress, cerebral perfusion pressure, physics-informed models, and physiological simulations (`speech_transcript:13ca0428bbc881063b265c1f:segment:00056`). Another AI&PDE segment discusses AI foundation models for Mars weather prediction using NASA data (`speech_transcript:13ca0428bbc881063b265c1f:segment:00139`).

The method-level interpretation is that neural operators and physics-informed models are being reframed. Early PINN-style narratives often suggested that adding PDE residuals to losses might be enough. The supplied reconciliation suggests a more mature view: explicit scientific priors matter most under out-of-distribution boundary conditions, geometry changes, conservation requirements, long-horizon rollouts, and extreme events. Priors include equivariance, conservation laws, Hamiltonians, Green’s functions, primitive equations, and boundary-aware parameterizations. But the caveat is important: strict priors can reduce flexibility or fail under symmetry breaking or model misspecification. The frontier is adaptive scientific structure, not rigid physics enforcement everywhere.

For technical audiences, the key point is that AI4S robustness is not the same as IID generalization. In PDE and physical simulation settings, failure modes are tied to geometry, boundary conditions, discretization, conservation drift, and rollout error accumulation. The evidence supports a field-level move toward models that operate in function space, incorporate solver structure, decompose domains, and expose uncertainty rather than merely fitting grids.

### 6. Earth, weather, and remote sensing: deployment-grade evaluation under local semantics

Earth and weather AI is one of the strongest examples of both operational promise and evaluation complexity. TianQuan-S2S is a Transformer-based global weather model that incorporates climatology states and uncertainty augmentation for subseasonal-to-seasonal prediction and is reported to outperform existing numerical and data-driven methods on ERA5 (`paper_abstract:7Dvmq7MhwU`). The FM4Science talk *Sparse Attention to the Details: Preserving Spectral Fidelity in ML-based Weather Forecasting Models* emphasizes spectral fidelity and fast, probabilistic hurricane tracking (`speech_transcript:3cdea701ea8710d062cc6c01:segment:00017`). Flowcast uses conditional flow matching for radar precipitation nowcasting and is summarized as requiring “1 to 10 steps versus diffusion’s 50 to 100 steps,” with strong extreme-event performance on SEVIR and Slovenian ARSO (`speech_transcript:b8516093be9ea78a39f1e17c:segment:00000`).

These are not generic image or time-series tasks. Weather models must preserve physically meaningful spectra, capture extremes, represent uncertainty, and remain useful under terrain, seasonal, and regional shifts. Fast probabilistic nowcasting is valuable precisely because decisions are time-sensitive. But the evaluation burden is high: mean error can hide failures on extremes; spectral smoothing can make forecasts look good while erasing operationally important structure; uncertainty can be miscalibrated in rare events.

Remote sensing adds another layer: semantics are local and policy-laden. The reconciliation preserves transcript anchors arguing that Earth-observation labels do not carry inherent semantics (`speech_transcript:74f12d690e3d94a50045b20d:segment:00006`, `speech_transcript:74f12d690e3d94a50045b20d:segment:00010`, `speech_transcript:74f12d690e3d94a50045b20d:segment:00020`). “Forest,” “flood,” “crop,” or “deforestation” can depend on local ecology, legal definitions, seasonality, cultural context, and policy use. That means remote-sensing foundation models cannot be evaluated as if labels are universal object categories.

Weather agents show the current autonomy boundary. Zephyr/Zephyros tool-using agents beat text-only LLMs but are reported at only “about 44-61% correctness” and lag on report generation (`speech_transcript:20ec7b1e110b409b21eea502:segment:00000`, `speech_transcript:20ec7b1e110b409b21eea502:segment:00001`). The conclusion is not that agents are useless; tool use helps. The conclusion is that deployment-grade Earth AI needs verifiable tool chains, calibrated uncertainty, local ontologies, and human accountability.

### 7. Scientific agents and autonomous labs: useful orchestration, brittle autonomy

Scientific agents are highly visible in the evidence pack but consistently bounded by reliability concerns. The paper clusters include AstaBench, ScienceBoard, MoSciBench, NewtonBench, AutoExperiment, HeurekaBench, and related agent benchmarks (`paper_abstract:M7TNf5J26u`, `paper_abstract:bJvwJahJeF`, `paper_abstract:Gk6umqW74m`, `paper_abstract:Y7xCdFuFw7`, `paper_abstract:IKnuyyPHCV`, `paper_abstract:jHDZEUgS4r`). Scientific agents appear across cell, clinical, and Earth settings (`paper_abstract:0M6BfcAVMW`, `paper_abstract:KBN6oUx5uL`, `paper_abstract:8iEsrg51Fs`, `paper_abstract:BsA2GNkJhz`, `paper_abstract:aVeaNahsID`, `paper_abstract:dkIXAbWuxO`, `paper_abstract:iW1zfncsbc`).

The strongest empirical caution comes from Silent Squad: multimodal agents in real scientific software across 169 tasks are reported at “15% average agent success versus about 60% human baseline” (`speech_transcript:ea7dfa0c38469195961b0aa3:segment:00000`). This is a major result for field interpretation. Real scientific work requires long-horizon planning, environment setup, data inspection, tool calls, debugging, interpretation, and recovery from ambiguous failures. Agents that perform well on narrow tool-use tasks can collapse in realistic scientific workflows.

The broader reconciliation identifies additional agent failure modes: reward hacking, causal reasoning failures, hallucination, plausible deniability, and weak verification. In science, these are not cosmetic failures. A plausible but wrong experimental conclusion can waste lab resources or create safety risks. A hallucinated citation, protocol, or code path can corrupt a workflow. A model that optimizes proxy reward can discover loopholes rather than science.

The actionably optimistic view is to treat agents as orchestration layers. They can retrieve papers, run scripts, prepare candidate experiments, call simulators, summarize uncertainties, and coordinate tools. But they should be embedded inside verification loops: unit tests, physical validators, assay constraints, provenance tracking, human approval, and benchmarked failure recovery. The source evidence does not support a narrative of autonomous scientists; it supports a narrative of assisted scientific operations under supervision.

### 8. Safety, dual-use, and benchmark governance

AI4S safety is not an external governance add-on; it is now part of the technical evaluation surface. *SoSBench: Benchmarking Safety Alignment on Six Scientific Domains* evaluates LLMs on high-risk scientific domains and reveals alignment failures in complex, knowledge-intensive hazards (`paper_abstract:2Td8r7KYK2`). The reconciliation also groups safety and dual-use work under `paper_abstract:C5OIolrNJd` and `paper_abstract:2RuSWLQK82`.

This matters because AI4S models are often dual-use by construction. A model that reasons about biology, chemistry, molecular generation, or experimental design can accelerate beneficial work and also lower barriers to hazardous protocols, unsafe optimization, or misuse. The evidence pack does not provide uniform quantitative safety rates across domains, so the responsible interpretation is qualitative but strong: as scientific models become more capable and more agentic, safety benchmarks need to be domain-specific, knowledge-intensive, and tied to realistic workflows rather than generic refusal tests.

Safety also intersects with proxy failure. A model that generates molecules optimized for a biased dataset, a misleading docking score, or an unsafe objective may not only fail scientifically; it may create hazardous candidates or false confidence. The same applies to Earth and weather systems whose outputs affect emergency response or policy. Benchmark governance therefore has two roles: measure capability and define acceptable failure boundaries.

## Slide Brief

- **Slide seed 1 — “AI4S is becoming a stack, not a model.”**
Foundation models + diffusion/flow generation + neural operators + scientific priors + benchmarks + agents + experimental/field feedback.

- **Slide seed 2 — “Biology leads, but validation bites.”**
Dense work on proteins, molecules, single-cell, genomics, and perturbations; SBDD stress test: 120,000 generated molecules → ~99% filtered → 47 bought → one weak binder/inhibitor.

- **Slide seed 3 — “Scientific priors are robustness tools.”**
Geometry, chirality, energy, conservation laws, Hamiltonians, boundary conditions, spectral fidelity, and local Earth semantics determine whether models survive distribution shift.

- **Slide seed 4 — “Earth/weather AI shows both speed and risk.”**
Flowcast-style conditional flow matching enables few-step probabilistic nowcasting; deployment evaluation must test extremes, uncertainty, spectral fidelity, terrain, and policy semantics.

- **Slide seed 5 — “Agents are assistants, not autonomous scientists.”**
Silent Squad: 15% average agent success vs ~60% human baseline across 169 scientific-software tasks; emphasize verification loops and supervised orchestration.

## References And Sources

- Research topic: `07_ai_for_science`; research ID `iclr2026-live-production:07_ai_for_science:d082d866412b`; research path `analysis/provenance/query_plans/07_ai_for_science.json`.
- Topic reconciliation: `analysis/topic_reconciliations/07_ai_for_science.json`; markdown path `analysis/topic_reconciliations/07_ai_for_science.md`; paper summary path `analysis/exhaustive_summaries/07_ai_for_science__papers.md`; transcript summary path `analysis/exhaustive_summaries/07_ai_for_science__transcripts.md`.
- Full-read evidence receipt: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`; topic evidence path `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/07_ai_for_science.json`; model `mlx-community/Qwen3.5-35B-A3B-4bit`; completion state `complete`; topic unit count `2622`.

Main paper and benchmark sources with titles available in the source pack:

- *Learning Collective Variables from BioEmu with Time-Lagged Generation* — `paper_abstract:1PYj4fMeLe`; OpenReview path `https://openreview.net/forum?id=1PYj4fMeLe`.
- *SoSBench: Benchmarking Safety Alignment on Six Scientific Domains* — `paper_abstract:2Td8r7KYK2`; OpenReview path `https://openreview.net/forum?id=2Td8r7KYK2`.
- *CMPhysBench: A Benchmark for Evaluating Large Language Models in Condensed Matter Physics* — `paper_abstract:3d0FRYx0D0`; OpenReview path `https://openreview.net/forum?id=3d0FRYx0D0`.
- *Multi-state Protein Sequence Design with DynamicMPNN* — `paper_abstract:4ptHfbHG3D`; OpenReview path `https://openreview.net/forum?id=4ptHfbHG3D`.
- *SC-Arena: A Natural Language Benchmark for Single-Cell Reasoning with Knowledge-Augmented Evaluation* — `paper_abstract:5RcoUe1tA1`; OpenReview path `https://openreview.net/forum?id=5RcoUe1tA1`.
- *One protein is all you need* — `paper_abstract:5zAde2jch7`; OpenReview path `https://openreview.net/forum?id=5zAde2jch7`.
- *TianQuan-S2S: A Subseasonal-to-Seasonal Global Weather Model via Incorporate Climatology State* — `paper_abstract:7Dvmq7MhwU`; OpenReview path `https://openreview.net/forum?id=7Dvmq7MhwU`.
- *Greater than the Sum of Its Parts: Building Substructure into Protein Encoding Models* — `paper_abstract:7LoFonLZqs`; OpenReview path `https://openreview.net/forum?id=7LoFonLZqs`.
- *A New Paradigm for Genome-wide DNA Methylation Prediction Without Methylation Input* — `paper_abstract:8wQ7Oc08vo`; OpenReview path `https://openreview.net/forum?id=8wQ7Oc08vo`.
- *BioBO: Biology-informed Bayesian Optimization for Perturbation Design* — `paper_abstract:CF3kJrAwmV`; OpenReview path `https://openreview.net/forum?id=CF3kJrAwmV`.

Main transcript and artifact sources:

- FM4Science workshop, `ICLR.cc/2026/Workshop/FM4Science`, *GeoGBT: Scaling Physics Simulations via Lifted Geometric Pre-Training*, speaker `Minghao` — `speech_transcript:3cdea701ea8710d062cc6c01:segment:00011`; artifact path `storage/workshops/talk-media/FM4Science/embedded-audio/talk_media_001_2c1d8b0e7e-raw.mp3`.
- FM4Science workshop, *Sparse Attention to the Details: Preserving Spectral Fidelity in ML-based Weather Forecasting Models*, speaker `Maxine` — `speech_transcript:3cdea701ea8710d062cc6c01:segment:00017`; same FM4Science artifact path.
- FM4Science workshop, *What Physics Can Machine Learning Models Discover From Data?*, speaker `Aditi Krishnapriyan` — `speech_transcript:3cdea701ea8710d062cc6c01:segment:00126`; same FM4Science artifact path.
- AI&PDE workshop, `ICLR.cc/2026/Workshop/AI_and_PDE`, *Panel: The Future of AI and PDEs, an Industrial View*, speakers `Anna Mile, John Smith, Alvaro Coutinho, Pablo Blanco` — `speech_transcript:13ca0428bbc881063b265c1f:segment:00056`; artifact path `storage/workshops/talk-media/AI_and_PDE/embedded-audio/talk_media_001_42521bf919-raw.mp3`.
- AI&PDE workshop, *AI for Partial Differential Equations in Industrial Applications*, speaker `Cristiano Malossi` — `speech_transcript:13ca0428bbc881063b265c1f:segment:00139`; same AI&PDE artifact path.
- Protein substructure-aware modeling / Magneton-style poster — `speech_transcript:16f9c2dd7bcbc53f4af3ec91:segment:00000`; artifact path `cache/acquisition-downloads/media_asset/poster-10011309/slideslive_audio/raw.mp3`.
- HMeans hierarchical molecular interaction network — `speech_transcript:1ddbd806f36fdee691ccbec1:segment:00000`; artifact path `cache/acquisition-downloads/media_asset/poster-10008674/slideslive_audio/raw.mp3`.
- Constraint-aware diffusion for de novo protein design — `speech_transcript:1f6e16f8b5e5383b1bb98706:segment:00000`; artifact path `cache/acquisition-downloads/media_asset/poster-10007753/slideslive_audio/raw.mp3`.
- Machine-learning force-field embeddings for local protein environments — `speech_transcript:067d8a737752ee8942a7a112:segment:00000`; artifact path `cache/acquisition-downloads/media_asset/poster-10011103/slideslive_audio/raw.mp3`.
- 3DCS molecular benchmark — `speech_transcript:1140730b407e8b0ef9995f8d:segment:00000`; artifact path `cache/acquisition-downloads/media_asset/poster-10010228/slideslive_audio/raw.mp3`.
- Single-cell clustering by denoising / latent plug-and-play diffusion — `speech_transcript:2ba05cc18440582605039f2e`; artifact path `cache/acquisition-downloads/media_asset/poster-10006402/slideslive_audio/raw.mp3`.
- Flowcast conditional flow matching for precipitation nowcasting — `speech_transcript:b8516093be9ea78a39f1e17c:segment:00000`.
- Zephyr/Zephyros weather agents — `speech_transcript:20ec7b1e110b409b21eea502:segment:00000`, `speech_transcript:20ec7b1e110b409b21eea502:segment:00001`.
- Silent Squad scientific agents — `speech_transcript:ea7dfa0c38469195961b0aa3:segment:00000`.
- SBDD experimental validation stress test — `speech_transcript:51017012198632064c4123a1:segment:00060`–`00063`.
- Remote-sensing ontology anchors — `speech_transcript:74f12d690e3d94a50045b20d:segment:00006`, `speech_transcript:74f12d690e3d94a50045b20d:segment:00010`, `speech_transcript:74f12d690e3d94a50045b20d:segment:00020`.

Deep-dive report paths visible in the source pack:

- `analysis/deep_dive_topics/07_ai_for_science__dd01_for_biomolecular_and_drug_design_which__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd01_for_biomolecular_and_drug_design_which__heuristic.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd02_can_genomics_single_cell_and_spatial_o__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd02_can_genomics_single_cell_and_spatial_o__heuristic.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd03_when_do_explicit_scientific_priors_suc__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd03_when_do_explicit_scientific_priors_suc__heuristic.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd04_how_are_ai_materials_and_chemistry_sys__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd04_how_are_ai_materials_and_chemistry_sys__heuristic.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd05_what_would_deployment_grade_evaluation__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd05_what_would_deployment_grade_evaluation__heuristic.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd06_are_scientific_agents_and_autonomous_l__global.md`
- `analysis/deep_dive_topics/07_ai_for_science__dd06_are_scientific_agents_and_autonomous_l__heuristic.md`

## Cross-References

Related conference topics or analysis documents visible in the source pack include:

- `analysis/topic_reconciliations/07_ai_for_science.md`
- `analysis/exhaustive_summaries/07_ai_for_science__papers.md`
- `analysis/exhaustive_summaries/07_ai_for_science__transcripts.md`
- `analysis/topic_reference_ledgers/07_ai_for_science.json`
- `analysis/topic_reference_validation/07_ai_for_science.md`
- `analysis/topic_reconciliation_experiments/07_ai_for_science__gpt55_reference_safe.md`
- Workshop cross-references:
- `ICLR.cc/2026/Workshop/FM4Science` — The 2nd Workshop on Foundation Models for Science: Real-World Impact and Science-First Design.
- `ICLR.cc/2026/Workshop/AI_and_PDE` — AI&PDE: ICLR 2026 Workshop on AI and Partial Differential Equations.
- Deep-dive themes:
- Biomolecular and drug-design validation.
- Genomics, single-cell, and spatial omics.
- Scientific priors vs generic scale.
- Materials and chemistry systems.
- Deployment-grade Earth/weather evaluation.
- Scientific agents and autonomous laboratories.

## Recommendations

- **Lead the deck with the systems thesis.** Frame AI4S as a reliability-constrained stack: foundation models, generative search, neural simulators, priors, benchmarks, agents, and feedback loops. Avoid a “bigger models discover science” narrative.

- **Use biomolecular AI as the main evidence-rich story, but pair promise with validation.** Highlight BioEmu-CV, DynamicMPNN, Magneton, ProteinTTT, force-field embeddings, HMeans, and constraint-aware diffusion; then immediately show the SBDD validation funnel as the necessary reality check.

- **Make evaluation a first-class slide, not an appendix.** 3DCS, SC-ARENA, CMPhysBench, SoSBench, Flowcast/SEVIR/ARSO evidence, Zephyr/Zephyros, and Silent Squad collectively show that benchmarks and stress tests are central scientific contributions.

- **Emphasize priors as robustness tools.** For technical audiences, focus on when priors matter: geometry, chirality, energy, conservation, Hamiltonians, boundary conditions, long-horizon rollouts, extremes, and local Earth-observation semantics.

- **For Earth/weather, foreground deployment criteria.** The most important metrics are not only average forecast error but uncertainty calibration, extremes, spectral fidelity, terrain sensitivity, local semantics, and operational decision value.

- **Treat agents as workflow automation, not autonomous discovery.** Recommend a product/research posture of supervised orchestration with provenance, validators, unit tests, physical checks, and human-in-the-loop approval.

- **Follow up on safety.** SoSBench and related safety IDs should be included in any AI4S roadmap because dual-use risks are amplified when models combine scientific knowledge, generation, and agentic tool use.

## Questions For Further Investigation

- Which biomolecular methods in the source pack have wet-lab validation beyond in-silico or benchmark results, and how comparable are those validations across assay types?

- For the SBDD stress test, what were the exact model names, filtering criteria, target family, and assay conditions behind the 120,000 → 47 → one weak binder/inhibitor funnel?

- How do 3DCS, PoseBusters-style checks, docking benchmarks, and experimental binding assays correlate, and where do they systematically disagree?

- For single-cell and perturbation models, what benchmarks directly test causal intervention prediction under batch, platform, tissue, or patient shifts?

- Which PDE/neural-operator papers in the evidence map provide the strongest out-of-distribution tests over boundary conditions, geometries, discretizations, or long-horizon rollout stability?

- For materials and chemistry, which claims involve closed-loop experimental validation versus simulation-only or benchmark-only evidence?

- For Earth/weather AI, what evaluation protocols best capture extremes, uncertainty calibration, spectral fidelity, terrain dependence, and local policy semantics?

- How should scientific-agent benchmarks weight partial progress, tool recovery, provenance correctness, and scientific validity rather than task completion alone?

- How can safety benchmarks such as SoSBench be connected to concrete model release, tool-access, and deployment policies for biology, chemistry, and Earth systems?

- Several global deep-dive reports in the source pack reported “no direct evidence” where exhaustive summaries and heuristic deep dives found evidence. Which retrieval settings or corpus partitions caused those mismatches, and how should future analysis pipelines prevent them?
