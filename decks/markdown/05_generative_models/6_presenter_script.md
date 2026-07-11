# Structured Presenter Script

### [SLIDE 1] sl_01_generative-ai-after-sample-quality
**SAY:**
> Generative AI after sample quality. Generative AI after sample quality: the field frame and its anchor evidence. ReALM-GEN opening remarks is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: Oral Session 3B Image generation; ReALM-GEN; Geometry-grounded Representation Learning and Generative Modeling; AI4MAT workshop on AI for Accelerated Materials Design; and Integrating Generative and Experimental Platforms for Biomolecular Design. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Guidance Matters; paper/blog: DLLM overview; and Beyond Masks. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_the-scoreboard-moved-from-sample-quality-t
**SAY:**
> The scoreboard moved: from sample quality to operational systems. The scoreboard moved: from sample quality to operational systems: A map repositioning the field's axes from a single 'sample quality' axis to five operational burdens carried by the generative stack. ReALM-GEN opening remarks is the source to keep in mind here.

### [SLIDE 4] sl_03_speed-becomes-a-full-stack-design-problem
**SAY:**
> Speed becomes a full-stack design problem. Speed becomes a full-stack design problem: FlashWorld's dual-mode diffusion pipeline alongside the full acceleration stack, annotated with the non-comparability caveat across metric types. FlashWorld: High-quality 3D Scene Generation within Seconds is the source to keep in mind here.

### [SLIDE 5] sl_04_guidance-can-inflate-preference-scores-whi
**SAY:**
> Guidance can inflate preference scores while damaging quality. Guidance can inflate preference scores while damaging quality: Curves of human-preference score vs CFG scale rising while a true-quality curve falls, with overshoot/shrinkage decaying as dimension grows. Guidance Matters is the source to keep in mind here.

### [SLIDE 6] sl_05_one-reward-is-not-enough-ensembles-and-fin
**SAY:**
> One reward is not enough: ensembles and fine-grained rubrics. One reward is not enough: ensembles and fine-grained rubrics: Matrix of reward objectives vs measured qualities showing a single-reward run spiking one column while others drop, versus an ensemble balancing across columns. Auto-evaluation and Reward Models for LLMs at Arena is the source to keep in mind here.

### [SLIDE 7] sl_06_plausible-is-not-valid-benchmarks-and-medi
**SAY:**
> Plausible is not valid: benchmarks and medical priors. Plausible is not valid: benchmarks and medical priors: Benchmarks and medical pipelines mapped against the failure modes they expose that generic visual metrics cannot detect. CULTIVate is the source to keep in mind here.

### [SLIDE 8] sl_07_safety-is-now-a-denoising-specific-attack
**SAY:**
> Safety is now a denoising-specific attack surface. Safety is now a denoising-specific attack surface: Masked iterative denoising loop annotated with where each DIJA attack vector injects, from masked input through intermediate tokens to final output. DIJA jailbreak framework is the source to keep in mind here.

### [SLIDE 9] sl_08_erasure-must-survive-semantic-reactivation
**SAY:**
> Erasure must survive semantic reactivation. Erasure must survive semantic reactivation: Two-axis map: erasure strength versus retained utility and benign-concept preservation, with a reactivation-failure region under related prompts. A2D is the source to keep in mind here.

### [SLIDE 10] sl_09_synthetic-data-is-both-a-provenance-asset
**SAY:**
> Synthetic data is both a provenance asset and a risk. Synthetic data is both a provenance asset and a risk: Pipeline from diffusion generator to distilled/augmented dataset to downstream model, with audit checkpoints for memorization, bias, and diversity. CoDA is the source to keep in mind here.

### [SLIDE 11] sl_10_speed-is-a-full-stack-problem-not-a-sample
**SAY:**
> Speed is a full-stack problem, not a sampler footnote. Speed is a full-stack problem, not a sampler footnote: A full-stack efficiency map showing acceleration mechanisms across layers and the incomparable metrics they report. Efficient Generation with Fewer Forward Passes is the source to keep in mind here.

### [SLIDE 12] sl_11_video-acceleration-mechanisms-interact-nai
**SAY:**
> Video acceleration: mechanisms interact, naive stacking fails. Video acceleration: mechanisms interact, naive stacking fails: Video DiT acceleration pipeline showing where sparse attention is safe versus where early-step density must be preserved. BLADE: Block-Sparse Attention Meets Step Distillation for Efficient Video Generation is the source to keep in mind here.

### [SLIDE 13] sl_12_flow-as-transport-redesign-changing-the-pr
**SAY:**
> Flow as transport redesign: changing the process itself. Flow as transport redesign: changing the process itself: Comparison of standard parabolic diffusion versus damped-wave hyperbolic flow on transport speed and step count. paper: damped wave equation generative modeling is the source to keep in mind here.

### [SLIDE 14] sl_13_few-step-generation-a-dense-field-of-flow
**SAY:**
> Few-step generation: a dense field of flow-path reframings. Few-step generation: a dense field of flow-path reframings: Taxonomy of few-step generation mechanisms reframing diffusion/flow paths toward low-NFE synthesis. Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation is the source to keep in mind here.

### [SLIDE 15] sl_14_hybridization-flow-matching-meets-gans-for
**SAY:**
> Hybridization: flow matching meets GANs for few-step fidelity. Hybridization: flow matching meets GANs for few-step fidelity: Hybrid flow-matching + GAN audio generator with a multi-resolution discriminator enabling few-step fidelity. Flow2GAN: Hybrid Flow Matching and GAN with Multi-Resolution Network for Few-step High-Fidelity Audio Generation is the source to keep in mind here.

### [SLIDE 16] sl_15_control-as-a-structured-interface-not-a-lo
**SAY:**
> Control as a structured interface, not a longer prompt. Control as a structured interface, not a longer prompt: Matrix contrasting prompt-only control against structured control interfaces across image and video, with named control axes and failure modes. ChronoEdit is the source to keep in mind here.

### [SLIDE 17] sl_16_steering-as-inference-time-control-smc-and
**SAY:**
> Steering as inference-time control: SMC and clean-sample guidance. Steering as inference-time control: SMC and clean-sample guidance: Pipeline showing two steering strategies layered on a frozen diffusion sampler: SMC-based Feynman-Kac correction vs clean-sample MH guidance. Steering Generative Models for Biological Applications is the source to keep in mind here.

### [SLIDE 18] sl_17_region-level-scheduling-asynchronous-denoi
**SAY:**
> Region-level scheduling: asynchronous denoising for alignment. Region-level scheduling: asynchronous denoising for alignment: Diagram of a noise map where prompt-relevant regions carry higher timesteps and resolve more gradually against an already-clearer background. Asynchronous Denoising Diffusion Models for Aligning Text-to-Image Generation is the source to keep in mind here.

### [SLIDE 19] sl_18_transport-redesign-flow-on-the-right-geome
**SAY:**
> Transport redesign: flow on the right geometry for the data. Transport redesign: flow on the right geometry for the data: Map placing control mechanisms by where they intervene: inference-time steering, schedule shaping, region edits, and transport/geometry redesign. Diffusion and Flow-based Copulas is the source to keep in mind here.

### [SLIDE 20] sl_19_diffusion-lms-parallel-decoding-as-a-compl
**SAY:**
> Diffusion LMs: parallel decoding as a complementary paradigm. Diffusion LMs: parallel decoding as a complementary paradigm: Two-column matrix contrasting autoregressive and diffusion LM operating points across decoding, infilling, length, and coherence axes. paper/blog: DLLM overview is the source to keep in mind here.

### [SLIDE 21] sl_20_where-parallel-decoding-actually-breaks-co
**SAY:**
> Where parallel decoding actually breaks: conditional independence. Where parallel decoding actually breaks: conditional independence: Quality-versus-dependency curve showing parallel decoding collapse as conditional total correlation rises, with a worked token-dependency failure case. ParallelBench poster is the source to keep in mind here.

### [SLIDE 22] sl_21_ar-diffusion-hybrids-interpolating-to-reco
**SAY:**
> AR-diffusion hybrids: interpolating to recover KV caching. AR-diffusion hybrids: interpolating to recover KV caching: Shared denoising transformer with an interpolation dial between masked-diffusion (bidirectional) and autoregressive (causal) modes, highlighting KV caching unlo. Esoteric Language Models: Bridging Autoregressive and Masked Diffusion LLMs is the source to keep in mind here.

### [SLIDE 23] sl_22_scientific-priors-as-the-forcing-function
**SAY:**
> Scientific priors as the forcing function for valid generation. Scientific priors as the forcing function for valid generation: Pipeline showing scientific priors injected into a generative process, with a validity gate replacing a generic quality gate. Causal Score Conditioning is the source to keep in mind here.

### [SLIDE 24] sl_23_turning-pde-residuals-into-rewards-physics
**SAY:**
> Turning PDE residuals into rewards: physics-constrained flow. Turning PDE residuals into rewards: physics-constrained flow: Flow-matching model fine-tuned by a PDE-residual reward, with an augmented solution-parameter flow feeding both forward generation and inversion. Physics-Constrained Fine-Tuning poster is the source to keep in mind here.

### [SLIDE 25] sl_24_flowcast-conditional-flow-matching-where-t
**SAY:**
> Flowcast: conditional flow matching where the forecast must be. Flowcast: conditional flow matching where the forecast must be: Step-count comparison and an extreme-event skill bar contrasting Flowcast flow matching against standard diffusion nowcasting. Flowcast: Advancing Precipitation Nowcasting with Conditional Flow Matching is the source to keep in mind here.

### [SLIDE 26] sl_25_molecules-and-materials-synthesizability-a
**SAY:**
> Molecules and materials: synthesizability as the real scoreboard. Molecules and materials: synthesizability as the real scoreboard: Map contrasting unconstrained sample quality against hard-constraint validity across protein, molecule, and materials generation tasks. InVirtuoGen is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
