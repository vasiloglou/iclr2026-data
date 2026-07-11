# Structured Presenter Script

### [SLIDE 1] sl_01_efficient-ai-becomes-adaptive-systems-desi
**DIALOGUE:**
- **Speaker 1:** Efficient AI becomes adaptive systems design: the field frame and its anchor evidence. Draft-based Approximate Inference for LLMs is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting thesis map connecting the talk's clusters to their anchor sources. The takeaway is that efficient AI becomes adaptive systems design. Draft-based Approximate Inference for LLMs grounds that point.

### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to The 3rd Workshop on Test-Time Updates (TTU); Principled Design for Trustworthy; ReALM-GEN; Multimodal Intelligence workshop; and Agents in the Wild: Safety, Security, and Beyond.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Draft-based Approximate Inference for LLMs; Adaptive Thinking / Sonata; and Not All Models Suit Expert Offloading.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_efficiency-is-now-per-request-compute-allo
**DIALOGUE:**
- **Speaker 1:** Efficiency is now per-request compute allocation, not smaller: A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate selecting which receive compute. Draft-based Approximate Inference for LLMs is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a layered architecture view of A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate. The reason to care is that efficiency is now per-request compute allocation, not smaller. Draft-based Approximate Inference for LLMs supplies the evidence anchor.

### [SLIDE 4] sl_03_the-kv-cache-became-a-first-class-object-t
**DIALOGUE:**
- **Speaker 1:** The KV cache became a first-class object to govern per request: Draft model lookahead feeding two governance decisions — KV cache dropping and prompt compression — against a retained-quality budget. Draft-based Approximate Inference for LLMs is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that the KV cache became a first-class object to govern per request. Draft-based Approximate Inference for LLMs grounds that point.

### [SLIDE 5] sl_04_routing-and-test-time-expert-rewiring-exte
**DIALOGUE:**
- **Speaker 1:** Routing and test-time expert rewiring extend governance to model: Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned at test time. Cascadia is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a layered architecture view of Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned. The takeaway is that routing and test-time expert rewiring extend governance to model.

### [SLIDE 6] sl_05_saving-compute-is-safe-only-where-marginal
**DIALOGUE:**
- **Speaker 1:** Saving compute is safe only where marginal value is high: A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. Adaptive Thinking / Sonata is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a map connecting A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. | components: Sonata. That matters because saving compute is safe only where marginal value is high. Adaptive Thinking / Sonata supplies the evidence anchor.

### [SLIDE 7] sl_06_why-long-context-makes-the-kv-cache-the-bi
**DIALOGUE:**
- **Speaker 1:** Why long context makes the KV cache the binding constraint: Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost. Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost |. The reason to care is that why long context makes the KV cache the binding constraint. Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers grounds that point.

### [SLIDE 8] sl_07_retrieve-and-compress-making-the-cache-che
**DIALOGUE:**
- **Speaker 1:** Retrieve and compress: making the cache cheap to move: A tiered KV pipeline showing speculative retrieval, hybrid CPU/GPU layout, transform coding and quantization stages. FreeKV is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that retrieve and compress: making the cache cheap to move.

### [SLIDE 9] sl_08_reuse-the-cache-as-memory-not-just-as-a-bu
**DIALOGUE:**
- **Speaker 1:** Reuse the cache as memory, not just as a buffer: KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning and streaming video. Log-Augmented Generation is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a layered architecture view of KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning. The takeaway is that reuse the cache as memory, not just as a buffer.

### [SLIDE 10] sl_09_million-token-training-puts-cache-growth-o
**DIALOGUE:**
- **Speaker 1:** Million-token training puts cache growth on the critical path: Training memory pipeline showing paged KV, offload tiers, and sparse attention holding activation memory flat as context scales to 4M tokens. Out of the Memory Barrier is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a source-grounded visual that maps named evidence to the slide takeaway. That matters because million-token training puts cache growth on the critical path. Out of the Memory Barrier grounds that point.

### [SLIDE 11] sl_10_or-change-the-architecture-so-the-cache-st
**DIALOGUE:**
- **Speaker 1:** Or change the architecture so the cache stops growing: Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall, and stability. FlexLinearAttention is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a coverage matrix for Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall,. The reason to care is that or change the architecture so the cache stops growing. FlexLinearAttention is the source behind that claim.

### [SLIDE 12] sl_11_test-time-compute-is-an-online-control-pro
**DIALOGUE:**
- **Speaker 1:** Test-time compute is an online control problem: A per-request controller branching into three coupled decision axes — route, speculate, budget — all gated by a quality-guarantee check. CATS: Conformalized Adaptive Task-Time Scaling is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a source-grounded visual that maps named evidence to the slide takeaway. So read the visual as evidence that test-time compute is an online control problem. CATS: Conformalized Adaptive Task-Time Scaling supplies the evidence anchor.

### [SLIDE 13] sl_12_speculation-matures-into-cost-aware-policy
**DIALOGUE:**
- **Speaker 1:** Speculation matures into cost-aware, policy-aligned drafting: Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance, and reported speedup. Bridging Draft Policy Misalignment: Group Tree Optimization for Speculative Decoding is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a coverage matrix for Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance,. The takeaway is that speculation matures into cost-aware, policy-aligned drafting. Bridging Draft Policy Misalignment: Group Tree Optimization for Speculative Decoding grounds that point.

### [SLIDE 14] sl_13_reasoning-length-becomes-a-budget-you-can
**DIALOGUE:**
- **Speaker 1:** Reasoning length becomes a budget you can train and bound: Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory scaling vs standard reasoning.
- **Speaker 2:** Visually, the frame uses evidence panels for Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory. That matters because reasoning length becomes a budget you can train and bound.

### [SLIDE 15] sl_14_saving-safely-guarantees-not-average-case
**DIALOGUE:**
- **Speaker 1:** Saving safely: guarantees, not average-case speedups: A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving falls into a risk zone. CATS: Conformalized Adaptive Task-Time Scaling is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a map connecting A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving. The reason to care is that saving safely: guarantees, not average-case speedups. CATS: Conformalized Adaptive Task-Time Scaling supplies the evidence anchor.

### [SLIDE 16] sl_15_moe-efficiency-is-operational-not-architec
**DIALOGUE:**
- **Speaker 1:** MoE efficiency is operational, not architectural: Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance, and communication axes. Capacity-Aware Inference is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a map connecting Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance,. So read the visual as evidence that moE efficiency is operational, not architectural. Capacity-Aware Inference grounds that point.

### [SLIDE 17] sl_16_local-routing-consistency-decides-whether
**DIALOGUE:**
- **Speaker 1:** Local routing consistency decides whether offloading pays: Shows token stream routing to experts with high vs low local consistency and the resulting offload/cache hit-rate and latency outcome. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a source-grounded visual that maps named evidence to the slide takeaway. The takeaway is that local routing consistency decides whether offloading pays. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models is the source behind that claim.

### [SLIDE 18] sl_17_cache-affinity-versus-load-balance-is-the
**DIALOGUE:**
- **Speaker 1:** Cache affinity versus load balance is the core MoE tension: Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting outcomes. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models is the source to keep in mind here.
- **Speaker 2:** The figure turns the claim into a map connecting Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting. That matters because cache affinity versus load balance is the core MoE tension. Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models supplies the evidence anchor.

### [SLIDE 19] sl_18_scaling-laws-promise-leverage-super-expert
**DIALOGUE:**
- **Speaker 1:** Scaling laws promise leverage; super experts make it fragile: Bar/curve view contrasting MoE scaling leverage against expert-fragility risk, with elbow-based pruning shown as a safe operating point. MoE Scaling Laws is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that scaling laws promise leverage; super experts make it fragile. MoE Scaling Laws grounds that point.

### [SLIDE 20] sl_19_low-precision-is-a-hardware-format-problem
**DIALOGUE:**
- **Speaker 1:** Low precision is a hardware-format problem, not generic shrinkage: Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. Metis is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a coverage matrix for Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. |. So read the visual as evidence that low precision is a hardware-format problem, not generic shrinkage.

### [SLIDE 21] sl_20_pruning-and-decomposition-only-pay-when-sp
**DIALOGUE:**
- **Speaker 1:** Pruning and decomposition only pay when sparsity meets kernels: Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. Elsa is the source to keep in mind here.
- **Speaker 2:** The evidence is laid out as a map connecting Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. |. The takeaway is that pruning and decomposition only pay when sparsity meets kernels.

### [SLIDE 22] sl_21_protect-critical-structure-a-few-weights-d
**DIALOGUE:**
- **Speaker 1:** Protect critical structure: a few weights decide quality: Pipeline showing per-component sensitivity scoring, weight protection, and unified quantize+low-rank compression toward edge deployment. When Reasoning Meets Compression / LRM compression poster is the source to keep in mind here.
- **Speaker 2:** Here the main visual centers a source-grounded visual that maps named evidence to the slide takeaway. That matters because protect critical structure: a few weights decide quality. When Reasoning Meets Compression / LRM compression poster grounds that point.

### [SLIDE 23] sl_22_compression-can-silently-create-quality-an
**DIALOGUE:**
- **Speaker 1:** Compression can silently create quality and safety risk: Risk map linking compression operations to silent failure modes and the defenses that contain them. BA-LoRA: Bias-Alleviating Low-Rank Adaptation to Mitigate Catastrophic Inheritance in Large Language Models is the source to keep in mind here.
- **Speaker 2:** On screen, the visual structure is a map connecting Risk map linking compression operations to silent failure modes and the defenses that contain them. | components: statistical. The reason to care is that compression can silently create quality and safety risk. BA-LoRA: Bias-Alleviating Low-Rank Adaptation to Mitigate Catastrophic Inheritance in Large Language Models is the source behind that claim.

### [SLIDE 24] sl_23_generative-acceleration-spans-frames-steps
**DIALOGUE:**
- **Speaker 1:** Generative acceleration spans frames, steps, and quantization: A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated with reported speedups and retention rates.
- **Speaker 2:** The figure turns the claim into a layered architecture view of A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated. So read the visual as evidence that generative acceleration spans frames, steps, and quantization.

### [SLIDE 25] sl_24_token-compression-must-preserve-dependency
**DIALOGUE:**
- **Speaker 1:** Token compression must preserve dependency structure,: A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across diffusion decoding and multim. ParallelBench is the source to keep in mind here.
- **Speaker 2:** The figure is organized as a map connecting A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across. The takeaway is that token compression must preserve dependency structure.

### [SLIDE 26] sl_25_judge-gains-across-quality-hardware-and-sa
**DIALOGUE:**
- **Speaker 1:** Judge gains across quality, hardware, and safety regimes: A multi-axis Pareto chart placing speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes for generative and dis. Flog is the source to keep in mind here.
- **Speaker 2:** Visually, the frame uses a source-grounded visual that maps named evidence to the slide takeaway. That matters because judge gains across quality, hardware, and safety regimes.

### [SLIDE 27] s-resources
**DIALOGUE:**
- **Speaker 1:** Prepared by Nikolaos Vasiloglou.
- **Speaker 2:** The evidence is laid out as a source-grounded visual that maps named evidence to the slide takeaway. The reason to care is that sources & further reading.
