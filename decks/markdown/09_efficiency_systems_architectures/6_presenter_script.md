# Structured Presenter Script

### [SLIDE 1] sl_01_efficient-ai-becomes-adaptive-systems-desi
**SAY:**
> Efficient AI becomes adaptive systems design. Efficient AI becomes adaptive systems design: the field frame and its anchor evidence. Draft-based Approximate Inference for LLMs is the source to keep in mind here.

### [SLIDE 2] s-events
**SAY:**
> Before we dive into the papers, look at the event layer on this slide: The 3rd Workshop on Test-Time Updates (TTU); Principled Design for Trustworthy; ReALM-GEN; Multimodal Intelligence workshop; and Agents in the Wild: Safety, Security, and Beyond. Those keynotes, workshops, panels, competitions, and oral sessions are not decorative; they show where the conference itself put attention. The paper layer gives us the mechanisms we will unpack, starting with Draft-based Approximate Inference for LLMs; Adaptive Thinking / Sonata; and Not All Models Suit Expert Offloading. So read this as the contract for the talk: the program events set the agenda, and the papers explain how that agenda becomes concrete.

### [SLIDE 3] sl_02_efficiency-is-now-per-request-compute-allo
**SAY:**
> Efficiency is now per-request compute allocation, not smaller. Efficiency is now per-request compute allocation, not smaller: A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate selecting which receive compute. Draft-based Approximate Inference for LLMs is the source to keep in mind here.

### [SLIDE 4] sl_03_the-kv-cache-became-a-first-class-object-t
**SAY:**
> The KV cache became a first-class object to govern per request. The KV cache became a first-class object to govern per request: Draft model lookahead feeding two governance decisions — KV cache dropping and prompt compression — against a retained-quality budget. Draft-based Approximate Inference for LLMs is the source to keep in mind here.

### [SLIDE 5] sl_04_routing-and-test-time-expert-rewiring-exte
**SAY:**
> Routing and test-time expert rewiring extend governance to model. Routing and test-time expert rewiring extend governance to model: Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned at test time. Cascadia is the source to keep in mind here.

### [SLIDE 6] sl_05_saving-compute-is-safe-only-where-marginal
**SAY:**
> Saving compute is safe only where marginal value is high. Saving compute is safe only where marginal value is high: A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. Adaptive Thinking / Sonata is the source to keep in mind here.

### [SLIDE 7] sl_06_why-long-context-makes-the-kv-cache-the-bi
**SAY:**
> Why long context makes the KV cache the binding constraint. Why long context makes the KV cache the binding constraint: Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost. Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers is the source to keep in mind here.

### [SLIDE 8] sl_07_retrieve-and-compress-making-the-cache-che
**SAY:**
> Retrieve and compress: making the cache cheap to move. Retrieve and compress: making the cache cheap to move: A tiered KV pipeline showing speculative retrieval, hybrid CPU/GPU layout, transform coding and quantization stages. FreeKV is the source to keep in mind here.

### [SLIDE 9] sl_08_reuse-the-cache-as-memory-not-just-as-a-bu
**SAY:**
> Reuse the cache as memory, not just as a buffer. Reuse the cache as memory, not just as a buffer: KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning and streaming video. Log-Augmented Generation is the source to keep in mind here.

### [SLIDE 10] sl_09_million-token-training-puts-cache-growth-o
**SAY:**
> Million-token training puts cache growth on the critical path. Million-token training puts cache growth on the critical path: Training memory pipeline showing paged KV, offload tiers, and sparse attention holding activation memory flat as context scales to 4M tokens. Out of the Memory Barrier is the source to keep in mind here.

### [SLIDE 11] sl_10_or-change-the-architecture-so-the-cache-st
**SAY:**
> Or change the architecture so the cache stops growing. Or change the architecture so the cache stops growing: Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall, and stability. FlexLinearAttention is the source to keep in mind here.

### [SLIDE 12] sl_11_test-time-compute-is-an-online-control-pro
**SAY:**
> Test-time compute is an online control problem. Test-time compute is an online control problem: A per-request controller branching into three coupled decision axes — route, speculate, budget — all gated by a quality-guarantee check. CATS: Conformalized Adaptive Task-Time Scaling is the source to keep in mind here.

### [SLIDE 13] sl_12_speculation-matures-into-cost-aware-policy
**SAY:**
> Speculation matures into cost-aware, policy-aligned drafting. Speculation matures into cost-aware, policy-aligned drafting: Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance, and reported speedup. Bridging Draft Policy Misalignment: Group Tree Optimization for Speculative Decoding is the source to keep in mind here.

### [SLIDE 14] sl_13_reasoning-length-becomes-a-budget-you-can
**SAY:**
> Reasoning length becomes a budget you can train and bound. Reasoning length becomes a budget you can train and bound: Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory scaling vs standard reasoning.

### [SLIDE 15] sl_14_saving-safely-guarantees-not-average-case
**SAY:**
> Saving safely: guarantees, not average-case speedups. Saving safely: guarantees, not average-case speedups: A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving falls into a risk zone. CATS: Conformalized Adaptive Task-Time Scaling is the source to keep in mind here.

### [SLIDE 16] sl_15_moe-efficiency-is-operational-not-architec
**SAY:**
> MoE efficiency is operational, not architectural. MoE efficiency is operational, not architectural: Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance, and communication axes. Capacity-Aware Inference is the source to keep in mind here.

### [SLIDE 17] sl_16_local-routing-consistency-decides-whether
**SAY:**
> Local routing consistency decides whether offloading pays. Local routing consistency decides whether offloading pays: Shows token stream routing to experts with high vs low local consistency and the resulting offload/cache hit-rate and latency outcome. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models is the source to keep in mind here.

### [SLIDE 18] sl_17_cache-affinity-versus-load-balance-is-the
**SAY:**
> Cache affinity versus load balance is the core MoE tension. Cache affinity versus load balance is the core MoE tension: Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting outcomes. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models is the source to keep in mind here.

### [SLIDE 19] sl_18_scaling-laws-promise-leverage-super-expert
**SAY:**
> Scaling laws promise leverage; super experts make it fragile. Scaling laws promise leverage; super experts make it fragile: Bar/curve view contrasting MoE scaling leverage against expert-fragility risk, with elbow-based pruning shown as a safe operating point. MoE Scaling Laws is the source to keep in mind here.

### [SLIDE 20] sl_19_low-precision-is-a-hardware-format-problem
**SAY:**
> Low precision is a hardware-format problem, not generic shrinkage. Low precision is a hardware-format problem, not generic shrinkage: Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. Metis is the source to keep in mind here.

### [SLIDE 21] sl_20_pruning-and-decomposition-only-pay-when-sp
**SAY:**
> Pruning and decomposition only pay when sparsity meets kernels. Pruning and decomposition only pay when sparsity meets kernels: Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. Elsa is the source to keep in mind here.

### [SLIDE 22] sl_21_protect-critical-structure-a-few-weights-d
**SAY:**
> Protect critical structure: a few weights decide quality. Protect critical structure: a few weights decide quality: Pipeline showing per-component sensitivity scoring, weight protection, and unified quantize+low-rank compression toward edge deployment. When Reasoning Meets Compression / LRM compression poster is the source to keep in mind here.

### [SLIDE 23] sl_22_compression-can-silently-create-quality-an
**SAY:**
> Compression can silently create quality and safety risk. Compression can silently create quality and safety risk: Risk map linking compression operations to silent failure modes and the defenses that contain them. BA-LoRA: Bias-Alleviating Low-Rank Adaptation to Mitigate Catastrophic Inheritance in Large Language Models is the source to keep in mind here.

### [SLIDE 24] sl_23_generative-acceleration-spans-frames-steps
**SAY:**
> Generative acceleration spans frames, steps, and quantization. Generative acceleration spans frames, steps, and quantization: A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated with reported speedups and retention rates.

### [SLIDE 25] sl_24_token-compression-must-preserve-dependency
**SAY:**
> Token compression must preserve dependency structure,. Token compression must preserve dependency structure,: A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across diffusion decoding and multim. ParallelBench is the source to keep in mind here.

### [SLIDE 26] sl_25_judge-gains-across-quality-hardware-and-sa
**SAY:**
> Judge gains across quality, hardware, and safety regimes. Judge gains across quality, hardware, and safety regimes: A multi-axis Pareto chart placing speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes for generative and dis. Flog is the source to keep in mind here.

### [SLIDE 27] s-resources
**SAY:**
> Sources & further reading. Prepared by Nikolaos Vasiloglou.
