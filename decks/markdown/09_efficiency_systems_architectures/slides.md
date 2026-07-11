# Efficient AI becomes adaptive systems design

<!--
GENERATED: 2026-06-17T18:00:04.300549
PRESENTATION_ID: 09_efficiency_systems_architectures
PRESENTATION_TYPE: topic-deep-dive
TOPIC: 09_efficiency_systems_architectures
GENERATOR: generate_slides_agent.py (Claude)
-->

---

## Slide 1: Efficient AI becomes adaptive systems design

- Frame the talk thesis and stakes.
- Evidence: SRC-001, SRC-002, SRC-003
- Visual: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_01_efficient-ai-becomes-adaptive-systems-desi
BLUEPRINT_CLUSTER_ID: efficiency-as-resource-governance
SOURCE_REFS: SRC-001, SRC-002, SRC-003
APPROVED_SOURCE_LABELS: SRC-001, SRC-002, SRC-003
VISUAL_ROLE: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
NARRATION_BEAT: The ICLR 2026 efficiency evidence shows a field moving beyond static compression toward adaptive full-stack co-design, where systems decide per request which tokens, layers, experts, cache entries, precisions, routes, frames, or reasoning steps deserve compute.
FIGURE_NEED: tradeoff_map: thesis map connecting the talk's clusters to their anchor sources
SPEAKER_NOTES: The ICLR 2026 efficiency evidence shows a field moving beyond static compression toward adaptive full-stack co-design, where systems decide per request which tokens, layers, experts, cache entries, precisions, routes, frames, or reasoning steps deserve compute.
-->

---

## Slide 2: Efficiency is now per-request compute allocation, not smaller

- Open with efficiency as per-request compute allocation across a full stack, answering what changed beyond smaller models.
- Evidence: SRC-001, SRC-002
- Visual: tradeoff_map: A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate selecting which receive compute. | components: Incoming request; Per-request gate; Token budget axis; KV cache axis; Expert routing axis; Model route axis; Reasoning-step budget axis; Realized cost/quality outcome | data: Sonata: -20-60% thinking tokens; Sonata overhead < 0.1%; SpecKV-PC: 64K-context latency -75% | edges: Incoming request -> Per-request gate; Per-request gate -> KV cache axis; Per-request gate -> Reasoning-step budget axis; Per-request gate -> Realized cost/quality outcome

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_02_efficiency-is-now-per-request-compute-allo
BLUEPRINT_CLUSTER_ID: efficiency-as-resource-governance
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: tradeoff_map: A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate selecting which receive compute. | components: Incoming request; Per-request gate; Token budget axis; KV cache axis; Expert routing axis; Model route axis; Reasoning-step budget axis; Realized cost/quality outcome | data: Sonata: -20-60% thinking tokens; Sonata overhead < 0.1%; SpecKV-PC: 64K-context latency -75% | edges: Incoming request -> Per-request gate; Per-request gate -> KV cache axis; Per-request gate -> Reasoning-step budget axis; Per-request gate -> Realized cost/quality outcome
NARRATION_BEAT: The thesis of this section is that efficiency stopped being compression and became resource governance. Galim, Ewer, Kang and colleagues make this concrete in Draft-based Approximate Inference, where a cheap draft model decides which KV entries and which prompt content can be safely approximated, rather than applying a uniform reduction to every request — efficiency becomes a per-request signal about where approximation is safe.
FIGURE_NEED: tradeoff_map: A vertical stack of resource axes (tokens, KV, layers, experts, routes, reasoning steps) with a per-request gate selecting which receive compute. | components: Incoming request; Per-request gate; Token budget axis; KV cache axis; Expert routing axis; Model route axis; Reasoning-step budget axis; Realized cost/quality outcome | data: Sonata: -20-60% thinking tokens; Sonata overhead < 0.1%; SpecKV-PC: 64K-context latency -75% | edges: Incoming request -> Per-request gate; Per-request gate -> KV cache axis; Per-request gate -> Reasoning-step budget axis; Per-request gate -> Realized cost/quality outcome
SPEAKER_NOTES: The thesis of this section is that efficiency stopped being compression and became resource governance. Galim, Ewer, Kang and colleagues make this concrete in Draft-based Approximate Inference, where a cheap draft model decides which KV entries and which prompt content can be safely approximated, rather than applying a uniform reduction to every request — efficiency becomes a per-request signal about where approximation is safe.
-->

---

## Slide 3: The KV cache became a first-class object to govern per request

- Open with efficiency as per-request compute allocation across a full stack, answering what changed beyond smaller models.
- Evidence: SRC-001, SRC-002
- Visual: mechanism_pipeline: Draft model lookahead feeding two governance decisions — KV cache dropping and prompt compression — against a retained-quality budget. | components: Long-context prompt; Draft model lookahead; SpecKV: KV entry dropping; SpecPC: prompt compression; Target model decode; Retained rare evidence check; Memory / latency / throughput gains | data: 64K-context latency -75%; Retains memory + latency + throughput gains | edges: Draft model lookahead -> SpecKV: KV entry dropping; Draft model lookahead -> SpecPC: prompt compression; SpecKV: KV entry dropping -> Target model decode; Target model decode -> Retained rare evidence check

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_03_the-kv-cache-became-a-first-class-object-t
BLUEPRINT_CLUSTER_ID: efficiency-as-resource-governance
SOURCE_REFS: SRC-001, SRC-002
APPROVED_SOURCE_LABELS: SRC-001, SRC-002
VISUAL_ROLE: mechanism_pipeline: Draft model lookahead feeding two governance decisions — KV cache dropping and prompt compression — against a retained-quality budget. | components: Long-context prompt; Draft model lookahead; SpecKV: KV entry dropping; SpecPC: prompt compression; Target model decode; Retained rare evidence check; Memory / latency / throughput gains | data: 64K-context latency -75%; Retains memory + latency + throughput gains | edges: Draft model lookahead -> SpecKV: KV entry dropping; Draft model lookahead -> SpecPC: prompt compression; SpecKV: KV entry dropping -> Target model decode; Target model decode -> Retained rare evidence check
NARRATION_BEAT: Galim, Ewer, Kang, Lee, Koo and Lee's Draft-based Approximate Inference is the clearest case of KV as a governed object. Their SpecKV drops cache entries and SpecPC compresses prompts using a draft model's lookahead as the signal for where approximation is safe, retaining memory, latency, and throughput gains together — a reported 75% latency reduction at 64K context that must be read in its context-length and hardware regime.
FIGURE_NEED: mechanism_pipeline: Draft model lookahead feeding two governance decisions — KV cache dropping and prompt compression — against a retained-quality budget. | components: Long-context prompt; Draft model lookahead; SpecKV: KV entry dropping; SpecPC: prompt compression; Target model decode; Retained rare evidence check; Memory / latency / throughput gains | data: 64K-context latency -75%; Retains memory + latency + throughput gains | edges: Draft model lookahead -> SpecKV: KV entry dropping; Draft model lookahead -> SpecPC: prompt compression; SpecKV: KV entry dropping -> Target model decode; Target model decode -> Retained rare evidence check
SPEAKER_NOTES: Galim, Ewer, Kang, Lee, Koo and Lee's Draft-based Approximate Inference is the clearest case of KV as a governed object. Their SpecKV drops cache entries and SpecPC compresses prompts using a draft model's lookahead as the signal for where approximation is safe, retaining memory, latency, and throughput gains together — a reported 75% latency reduction at 64K context that must be read in its context-length and hardware regime.
-->

---

## Slide 4: Routing and test-time expert rewiring extend governance to model

- Open with efficiency as per-request compute allocation across a full stack, answering what changed beyond smaller models.
- Evidence: SRC-003, SRC-004
- Visual: architecture: Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned at test time. | components: Request stream; Cascadia cascade router; Deployment / serving plan; Small vs large model tier; MoE router biases; Test-time backprop over sequence blocks; Long CoT reliability outcome; SLO / throughput monitor | data: Cascadia: up to 4x tighter latency SLOs; Cascadia: up to 5x throughput; Router-bias tuning uses no external data | edges: Cascadia cascade router -> Deployment / serving plan; Cascadia cascade router -> Small vs large model tier; MoE router biases -> Test-time backprop over sequence blocks; Test-time backprop over sequence blocks -> Long CoT reliability outcome

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_04_routing-and-test-time-expert-rewiring-exte
BLUEPRINT_CLUSTER_ID: efficiency-as-resource-governance
SOURCE_REFS: SRC-003, SRC-004
APPROVED_SOURCE_LABELS: SRC-003, SRC-004
VISUAL_ROLE: architecture: Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned at test time. | components: Request stream; Cascadia cascade router; Deployment / serving plan; Small vs large model tier; MoE router biases; Test-time backprop over sequence blocks; Long CoT reliability outcome; SLO / throughput monitor | data: Cascadia: up to 4x tighter latency SLOs; Cascadia: up to 5x throughput; Router-bias tuning uses no external data | edges: Cascadia cascade router -> Deployment / serving plan; Cascadia cascade router -> Small vs large model tier; MoE router biases -> Test-time backprop over sequence blocks; Test-time backprop over sequence blocks -> Long CoT reliability outcome
NARRATION_BEAT: Jiang, Fu, Zhao, Rabanser, Zhang and Lane's Cascadia shows routing is not just an algorithmic choice but a joint systems problem: by co-optimizing LLM cascade routing with deployment, they reach up to 4x tighter latency SLOs and 5x higher throughput while maintaining target answer quality — the route a request takes is itself a governed resource.
FIGURE_NEED: architecture: Two-level routing diagram: cascade routing across models co-designed with serving, plus an inner MoE router re-tuned at test time. | components: Request stream; Cascadia cascade router; Deployment / serving plan; Small vs large model tier; MoE router biases; Test-time backprop over sequence blocks; Long CoT reliability outcome; SLO / throughput monitor | data: Cascadia: up to 4x tighter latency SLOs; Cascadia: up to 5x throughput; Router-bias tuning uses no external data | edges: Cascadia cascade router -> Deployment / serving plan; Cascadia cascade router -> Small vs large model tier; MoE router biases -> Test-time backprop over sequence blocks; Test-time backprop over sequence blocks -> Long CoT reliability outcome
SPEAKER_NOTES: Jiang, Fu, Zhao, Rabanser, Zhang and Lane's Cascadia shows routing is not just an algorithmic choice but a joint systems problem: by co-optimizing LLM cascade routing with deployment, they reach up to 4x tighter latency SLOs and 5x higher throughput while maintaining target answer quality — the route a request takes is itself a governed resource.
-->

---

## Slide 5: Saving compute is safe only where marginal value is high

- Open with efficiency as per-request compute allocation across a full stack, answering what changed beyond smaller models.
- Evidence: SRC-002, SRC-001, SRC-003, SRC-004
- Visual: tradeoff_map: A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. | components: Sonata (reasoning steps); SpecKV/SpecPC (KV + prompt); Cascadia (model route); Rewiring Experts (MoE router); Protected: rare long-context evidence; Protected: answer quality / calibration; Protected: long-CoT reliability; Marginal-value estimator | data: Sonata: accuracy held at -20-60% tokens; Cascadia: quality held at 5x throughput; SpecKV: gains retained at 64K context | edges: Marginal-value estimator -> Sonata (reasoning steps); Marginal-value estimator -> SpecKV/SpecPC (KV + prompt); Cascadia (model route) -> Protected: answer quality / calibration; Rewiring Experts (MoE router) -> Protected: long-CoT reliability

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_05_saving-compute-is-safe-only-where-marginal
BLUEPRINT_CLUSTER_ID: efficiency-as-resource-governance
SOURCE_REFS: SRC-002, SRC-001, SRC-003, SRC-004
APPROVED_SOURCE_LABELS: SRC-002, SRC-001, SRC-003, SRC-004
VISUAL_ROLE: tradeoff_map: A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. | components: Sonata (reasoning steps); SpecKV/SpecPC (KV + prompt); Cascadia (model route); Rewiring Experts (MoE router); Protected: rare long-context evidence; Protected: answer quality / calibration; Protected: long-CoT reliability; Marginal-value estimator | data: Sonata: accuracy held at -20-60% tokens; Cascadia: quality held at 5x throughput; SpecKV: gains retained at 64K context | edges: Marginal-value estimator -> Sonata (reasoning steps); Marginal-value estimator -> SpecKV/SpecPC (KV + prompt); Cascadia (model route) -> Protected: answer quality / calibration; Rewiring Experts (MoE router) -> Protected: long-CoT reliability
NARRATION_BEAT: Read together, these works define a discipline rather than a leaderboard. Li, Hou and colleagues' Sonata estimates self-consistency at prefill so it spends reasoning tokens only when they matter, while Galim and colleagues' draft-guided SpecKV protects long-context evidence from blind eviction — both replace uniform cuts with a model of marginal value.
FIGURE_NEED: tradeoff_map: A safe-to-save versus damaging-to-save map plotting four methods against the structure each must protect. | components: Sonata (reasoning steps); SpecKV/SpecPC (KV + prompt); Cascadia (model route); Rewiring Experts (MoE router); Protected: rare long-context evidence; Protected: answer quality / calibration; Protected: long-CoT reliability; Marginal-value estimator | data: Sonata: accuracy held at -20-60% tokens; Cascadia: quality held at 5x throughput; SpecKV: gains retained at 64K context | edges: Marginal-value estimator -> Sonata (reasoning steps); Marginal-value estimator -> SpecKV/SpecPC (KV + prompt); Cascadia (model route) -> Protected: answer quality / calibration; Rewiring Experts (MoE router) -> Protected: long-CoT reliability
SPEAKER_NOTES: Read together, these works define a discipline rather than a leaderboard. Li, Hou and colleagues' Sonata estimates self-consistency at prefill so it spends reasoning tokens only when they matter, while Galim and colleagues' draft-guided SpecKV protects long-context evidence from blind eviction — both replace uniform cuts with a model of marginal value.
-->

---

## Slide 6: Why long context makes the KV cache the binding constraint

- Show why long-context workloads make the KV cache a first-class object to retain, retrieve, compress, and reuse.
- Evidence: SRC-005, SRC-006
- Visual: tradeoff_map: Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost | components: context length axis; latency/memory axis; KV growth curve; model-FLOPs flat line; eviction-risk zone; FusedKV 50% memory reduction marker; rare-evidence loss callout | data: FusedKV KV memory -50%; perplexity maintained or improved | edges: context length -> KV memory growth; KV memory growth -> latency dominance; aggressive eviction -> rare-evidence loss

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_06_why-long-context-makes-the-kv-cache-the-bi
BLUEPRINT_CLUSTER_ID: kv-cache-systems-object
SOURCE_REFS: SRC-005, SRC-006
APPROVED_SOURCE_LABELS: SRC-005, SRC-006
VISUAL_ROLE: tradeoff_map: Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost | components: context length axis; latency/memory axis; KV growth curve; model-FLOPs flat line; eviction-risk zone; FusedKV 50% memory reduction marker; rare-evidence loss callout | data: FusedKV KV memory -50%; perplexity maintained or improved | edges: context length -> KV memory growth; KV memory growth -> latency dominance; aggressive eviction -> rare-evidence loss
NARRATION_BEAT: The strongest cross-source pattern in the long-context cluster is that nominal model FLOPs stop predicting latency once context grows: the KV cache becomes the object whose size, residency, and movement govern wall-clock cost. Lin, Bai and colleagues frame this directly in Reconstructing KV Caches with Cross-Layer Fusion, where they migrate KV compression out of serving heuristics and into the transformer architecture itself, reporting FusedKV and FusedKV-Lite reducing KV cache memory by 50% while maintaining or improving perplexity.
FIGURE_NEED: tradeoff_map: Axes of context length vs. latency, overlaid with KV memory growth and an eviction-risk region where rare evidence is lost | components: context length axis; latency/memory axis; KV growth curve; model-FLOPs flat line; eviction-risk zone; FusedKV 50% memory reduction marker; rare-evidence loss callout | data: FusedKV KV memory -50%; perplexity maintained or improved | edges: context length -> KV memory growth; KV memory growth -> latency dominance; aggressive eviction -> rare-evidence loss
SPEAKER_NOTES: The strongest cross-source pattern in the long-context cluster is that nominal model FLOPs stop predicting latency once context grows: the KV cache becomes the object whose size, residency, and movement govern wall-clock cost. Lin, Bai and colleagues frame this directly in Reconstructing KV Caches with Cross-Layer Fusion, where they migrate KV compression out of serving heuristics and into the transformer architecture itself, reporting FusedKV and FusedKV-Lite reducing KV cache memory by 50% while maintaining or improving perplexity.
-->

---

## Slide 7: Retrieve and compress: making the cache cheap to move

- Show why long-context workloads make the KV cache a first-class object to retain, retrieve, compress, and reuse.
- Evidence: SRC-007, SRC-008
- Visual: mechanism_pipeline: A tiered KV pipeline showing speculative retrieval, hybrid CPU/GPU layout, transform coding and quantization stages | components: GPU KV tier; CPU KV tier; speculative retrieval; double-buffered streamed recall; PCA transform coding; quantization stage; offload store; multi-client serving | data: FreeKV up to 13x retrieval speedup; KVTC up to 40x compression; KVTC ~20x offload memory reduction | edges: speculative retrieval -> streamed recall; transform coding -> quantization; quantization -> offload store

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_07_retrieve-and-compress-making-the-cache-che
BLUEPRINT_CLUSTER_ID: kv-cache-systems-object
SOURCE_REFS: SRC-007, SRC-008
APPROVED_SOURCE_LABELS: SRC-007, SRC-008
VISUAL_ROLE: mechanism_pipeline: A tiered KV pipeline showing speculative retrieval, hybrid CPU/GPU layout, transform coding and quantization stages | components: GPU KV tier; CPU KV tier; speculative retrieval; double-buffered streamed recall; PCA transform coding; quantization stage; offload store; multi-client serving | data: FreeKV up to 13x retrieval speedup; KVTC up to 40x compression; KVTC ~20x offload memory reduction | edges: speculative retrieval -> streamed recall; transform coding -> quantization; quantization -> offload store
NARRATION_BEAT: Liu, Li and colleagues' FreeKV attacks the retrieval side of the cache: speculative retrieval plus hybrid CPU/GPU KV layouts and double-buffered streamed recall deliver up to 13x speedup over prior state-of-the-art KV retrieval while preserving accuracy. The point is that the cache is now a tiered memory hierarchy — what lives on GPU, what streams from CPU, and what is prefetched speculatively becomes a serving-policy decision, not a fixed layout.
FIGURE_NEED: mechanism_pipeline: A tiered KV pipeline showing speculative retrieval, hybrid CPU/GPU layout, transform coding and quantization stages | components: GPU KV tier; CPU KV tier; speculative retrieval; double-buffered streamed recall; PCA transform coding; quantization stage; offload store; multi-client serving | data: FreeKV up to 13x retrieval speedup; KVTC up to 40x compression; KVTC ~20x offload memory reduction | edges: speculative retrieval -> streamed recall; transform coding -> quantization; quantization -> offload store
SPEAKER_NOTES: Liu, Li and colleagues' FreeKV attacks the retrieval side of the cache: speculative retrieval plus hybrid CPU/GPU KV layouts and double-buffered streamed recall deliver up to 13x speedup over prior state-of-the-art KV retrieval while preserving accuracy. The point is that the cache is now a tiered memory hierarchy — what lives on GPU, what streams from CPU, and what is prefetched speculatively becomes a serving-policy decision, not a fixed layout.
-->

---

## Slide 8: Reuse the cache as memory, not just as a buffer

- Show why long-context workloads make the KV cache a first-class object to retain, retrieve, compress, and reuse.
- Evidence: SRC-009, SRC-010
- Visual: architecture: KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning and streaming video | components: reasoning trace -> KV values; KV log store; retrieval module; positional re-encoder; StreamingVLM compact KV reuse; streaming-aligned SFT; infinite video stream | data: StreamingVLM 66.18% win vs GPT-4o mini; up to 8 FPS on one H100 | edges: reasoning trace -> KV log store; retrieval -> positional re-encoder; compact KV reuse -> streaming SFT

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_08_reuse-the-cache-as-memory-not-just-as-a-bu
BLUEPRINT_CLUSTER_ID: kv-cache-systems-object
SOURCE_REFS: SRC-009, SRC-010
APPROVED_SOURCE_LABELS: SRC-009, SRC-010
VISUAL_ROLE: architecture: KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning and streaming video | components: reasoning trace -> KV values; KV log store; retrieval module; positional re-encoder; StreamingVLM compact KV reuse; streaming-aligned SFT; infinite video stream | data: StreamingVLM 66.18% win vs GPT-4o mini; up to 8 FPS on one H100 | edges: reasoning trace -> KV log store; retrieval -> positional re-encoder; compact KV reuse -> streaming SFT
NARRATION_BEAT: Log-Augmented Generation reframes the cache as durable agent memory: instead of serializing reasoning back to text, it stores reasoning traces directly as KV values, retrieves the relevant logs, and re-encodes their positional information before reuse — outperforming text-memory, ReAct, reflection, and prior KV-cache baselines. This is the cache as a retrievable knowledge store, and it foreshadows the agentic-workload tension where tool-call pauses break naive reuse assumptions.
FIGURE_NEED: architecture: KV state flowing into a retrievable memory store with positional re-encoding, branching to log-augmented reasoning and streaming video | components: reasoning trace -> KV values; KV log store; retrieval module; positional re-encoder; StreamingVLM compact KV reuse; streaming-aligned SFT; infinite video stream | data: StreamingVLM 66.18% win vs GPT-4o mini; up to 8 FPS on one H100 | edges: reasoning trace -> KV log store; retrieval -> positional re-encoder; compact KV reuse -> streaming SFT
SPEAKER_NOTES: Log-Augmented Generation reframes the cache as durable agent memory: instead of serializing reasoning back to text, it stores reasoning traces directly as KV values, retrieves the relevant logs, and re-encodes their positional information before reuse — outperforming text-memory, ReAct, reflection, and prior KV-cache baselines. This is the cache as a retrievable knowledge store, and it foreshadows the agentic-workload tension where tool-call pauses break naive reuse assumptions.
-->

---

## Slide 9: Million-token training puts cache growth on the critical path

- Show why long-context workloads make the KV cache a first-class object to retain, retrieve, compress, and reuse.
- Evidence: SRC-006, SRC-005
- Visual: mechanism_pipeline: Training memory pipeline showing paged KV, offload tiers, and sparse attention holding activation memory flat as context scales to 4M tokens | components: activation memory budget; paged KV memory; offload tier; sparse attention; forward-backward pass; 4M-token context; single H200; Qwen2.5-7B | data: 4M-token context; constant activation memory; single H200 | edges: context length -> KV growth; paged memory + offload -> constant activation memory; sparse attention -> reduced compute

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_09_million-token-training-puts-cache-growth-o
BLUEPRINT_CLUSTER_ID: kv-cache-systems-object
SOURCE_REFS: SRC-006, SRC-005
APPROVED_SOURCE_LABELS: SRC-006, SRC-005
VISUAL_ROLE: mechanism_pipeline: Training memory pipeline showing paged KV, offload tiers, and sparse attention holding activation memory flat as context scales to 4M tokens | components: activation memory budget; paged KV memory; offload tier; sparse attention; forward-backward pass; 4M-token context; single H200; Qwen2.5-7B | data: 4M-token context; constant activation memory; single H200 | edges: context length -> KV growth; paged memory + offload -> constant activation memory; sparse attention -> reduced compute
NARRATION_BEAT: Li, Yu and colleagues' Out of the Memory Barrier shows the cache hierarchy is now a training constraint, not just a serving one: OOMB keeps activation memory constant and explicitly manages KV cache growth with paged memory, offloading, and sparse attention, training Qwen2.5-7B at a 4M-token context on a single H200. That is a systems result in the strongest sense — memory management, not parameter count, is what makes the regime feasible.
FIGURE_NEED: mechanism_pipeline: Training memory pipeline showing paged KV, offload tiers, and sparse attention holding activation memory flat as context scales to 4M tokens | components: activation memory budget; paged KV memory; offload tier; sparse attention; forward-backward pass; 4M-token context; single H200; Qwen2.5-7B | data: 4M-token context; constant activation memory; single H200 | edges: context length -> KV growth; paged memory + offload -> constant activation memory; sparse attention -> reduced compute
SPEAKER_NOTES: Li, Yu and colleagues' Out of the Memory Barrier shows the cache hierarchy is now a training constraint, not just a serving one: OOMB keeps activation memory constant and explicitly manages KV cache growth with paged memory, offloading, and sparse attention, training Qwen2.5-7B at a 4M-token context on a single H200. That is a systems result in the strongest sense — memory management, not parameter count, is what makes the regime feasible.
-->

---

## Slide 10: Or change the architecture so the cache stops growing

- Show why long-context workloads make the KV cache a first-class object to retain, retrieve, compress, and reuse.
- Evidence: SRC-011, SRC-012, SRC-013, SRC-014
- Visual: comparison_matrix: Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall, and stability | components: RACE Attention; FlexLA; MoM mixture-of-memories; short-window attention; Mamba-3 / SSM; AIRE-Prune; UPI stabilization; recall capacity axis | data: RACE 12M GPU / 75M CPU tokens; FlexLA 16M tokens on 128 GPUs; AIRE-Prune -60.8% SSM state dims | edges: linear attention -> bounded cache state; MoM -> recall capacity recovery; short window -> long-term memorization; SSM pruning -> needs UPI stabilization

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_10_or-change-the-architecture-so-the-cache-st
BLUEPRINT_CLUSTER_ID: sequence-architectures-with-kernels
SOURCE_REFS: SRC-011, SRC-012, SRC-013, SRC-014
APPROVED_SOURCE_LABELS: SRC-011, SRC-012, SRC-013, SRC-014
VISUAL_ROLE: comparison_matrix: Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall, and stability | components: RACE Attention; FlexLA; MoM mixture-of-memories; short-window attention; Mamba-3 / SSM; AIRE-Prune; UPI stabilization; recall capacity axis | data: RACE 12M GPU / 75M CPU tokens; FlexLA 16M tokens on 128 GPUs; AIRE-Prune -60.8% SSM state dims | edges: linear attention -> bounded cache state; MoM -> recall capacity recovery; short window -> long-term memorization; SSM pruning -> needs UPI stabilization
NARRATION_BEAT: The complementary frontier rethinks the cached state itself. Duanmu, Zheng and colleagues' linear and subquadratic attention work scales RACE Attention to 12M GPU tokens and 75M CPU tokens in one forward-backward pass and compiles FlexLA kernels to 16M tokens on 128 GPUs; Du, Sun and colleagues' MoM maintains linear complexity while restoring the recall capacity that pure linear models sacrifice. These bound the effective cache rather than retrieving or compressing an unbounded one.
FIGURE_NEED: comparison_matrix: Matrix comparing cache strategies — retrieve/compress vs. bounded-state architectures — across complexity, recall, and stability | components: RACE Attention; FlexLA; MoM mixture-of-memories; short-window attention; Mamba-3 / SSM; AIRE-Prune; UPI stabilization; recall capacity axis | data: RACE 12M GPU / 75M CPU tokens; FlexLA 16M tokens on 128 GPUs; AIRE-Prune -60.8% SSM state dims | edges: linear attention -> bounded cache state; MoM -> recall capacity recovery; short window -> long-term memorization; SSM pruning -> needs UPI stabilization
SPEAKER_NOTES: The complementary frontier rethinks the cached state itself. Duanmu, Zheng and colleagues' linear and subquadratic attention work scales RACE Attention to 12M GPU tokens and 75M CPU tokens in one forward-backward pass and compiles FlexLA kernels to 16M tokens on 128 GPUs; Du, Sun and colleagues' MoM maintains linear complexity while restoring the recall capacity that pure linear models sacrifice. These bound the effective cache rather than retrieving or compressing an unbounded one.
-->

---

## Slide 11: Test-time compute is an online control problem

- Frame test-time compute as an online control problem over routes, drafts, and reasoning length under quality guarantees.
- Evidence: SRC-015, SRC-016
- Visual: mechanism_pipeline: A per-request controller branching into three coupled decision axes — route, speculate, budget — all gated by a quality-guarantee check. | components: Incoming request; Difficulty estimator; Route selector; Draft + verify stage; Reasoning-budget allocator; Conformal risk gate; Response | data: SpecBranch 1.8x-4.5x; FLy 2.81x / 5.07x on 70B/405B; CATS near-zero routing overhead | edges: Difficulty estimator -> Route selector; Route selector -> Draft + verify stage; Conformal risk gate -> Response

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_11_test-time-compute-is-an-online-control-pro
BLUEPRINT_CLUSTER_ID: adaptive-inference-routing-speculation-reasoning
SOURCE_REFS: SRC-015, SRC-016
APPROVED_SOURCE_LABELS: SRC-015, SRC-016
VISUAL_ROLE: mechanism_pipeline: A per-request controller branching into three coupled decision axes — route, speculate, budget — all gated by a quality-guarantee check. | components: Incoming request; Difficulty estimator; Route selector; Draft + verify stage; Reasoning-budget allocator; Conformal risk gate; Response | data: SpecBranch 1.8x-4.5x; FLy 2.81x / 5.07x on 70B/405B; CATS near-zero routing overhead | edges: Difficulty estimator -> Route selector; Route selector -> Draft + verify stage; Conformal risk gate -> Response
NARRATION_BEAT: The unifying frame for this section is that test-time compute becomes an online control problem: for each request a system decides which model to route to, how aggressively to draft and verify, and how many reasoning tokens to spend. CATS makes this explicit by routing between thinking and non-thinking modes using prompt difficulty estimates under conformal risk control, preserving statistical guarantees while saving tokens at near-zero routing overhead.
FIGURE_NEED: mechanism_pipeline: A per-request controller branching into three coupled decision axes — route, speculate, budget — all gated by a quality-guarantee check. | components: Incoming request; Difficulty estimator; Route selector; Draft + verify stage; Reasoning-budget allocator; Conformal risk gate; Response | data: SpecBranch 1.8x-4.5x; FLy 2.81x / 5.07x on 70B/405B; CATS near-zero routing overhead | edges: Difficulty estimator -> Route selector; Route selector -> Draft + verify stage; Conformal risk gate -> Response
SPEAKER_NOTES: The unifying frame for this section is that test-time compute becomes an online control problem: for each request a system decides which model to route to, how aggressively to draft and verify, and how many reasoning tokens to spend. CATS makes this explicit by routing between thinking and non-thinking modes using prompt difficulty estimates under conformal risk control, preserving statistical guarantees while saving tokens at near-zero routing overhead.
-->

---

## Slide 12: Speculation matures into cost-aware, policy-aligned drafting

- Frame test-time compute as an online control problem over routes, drafts, and reasoning length under quality guarantees.
- Evidence: SRC-017, SRC-016
- Visual: comparison_matrix: Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance, and reported speedup. | components: GTO; CAST; Optimal multi-draft sampling; FLy; SpecBranch; SSD; Acceptance length axis; Hardware-cost axis | data: GTO > EAGLE-3 acceptance length; 90% acceptance under 100ms; FLy 5.07x on 405B | edges: Draft-policy alignment -> higher acceptance length; Tree cost awareness -> better realized speedup; Semantic acceptance -> looser verification

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_12_speculation-matures-into-cost-aware-policy
BLUEPRINT_CLUSTER_ID: adaptive-inference-routing-speculation-reasoning
SOURCE_REFS: SRC-017, SRC-016
APPROVED_SOURCE_LABELS: SRC-017, SRC-016
VISUAL_ROLE: comparison_matrix: Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance, and reported speedup. | components: GTO; CAST; Optimal multi-draft sampling; FLy; SpecBranch; SSD; Acceptance length axis; Hardware-cost axis | data: GTO > EAGLE-3 acceptance length; 90% acceptance under 100ms; FLy 5.07x on 405B | edges: Draft-policy alignment -> higher acceptance length; Tree cost awareness -> better realized speedup; Semantic acceptance -> looser verification
NARRATION_BEAT: Hu, Lu, Zhou and colleagues argue in Group Tree Optimization that classic speculation is bottlenecked by draft-policy misalignment: the drafter is trained on a distribution the target never verifies. GTO improves acceptance length and speedup over EAGLE-3, CAST adapts trees to GPU and batch costs, and their optimal multi-draft sampling reaches 90% acceptance under a 100ms overhead budget.
FIGURE_NEED: comparison_matrix: Matrix comparing speculative methods across the variable they optimize: draft alignment, tree cost, semantic acceptance, and reported speedup. | components: GTO; CAST; Optimal multi-draft sampling; FLy; SpecBranch; SSD; Acceptance length axis; Hardware-cost axis | data: GTO > EAGLE-3 acceptance length; 90% acceptance under 100ms; FLy 5.07x on 405B | edges: Draft-policy alignment -> higher acceptance length; Tree cost awareness -> better realized speedup; Semantic acceptance -> looser verification
SPEAKER_NOTES: Hu, Lu, Zhou and colleagues argue in Group Tree Optimization that classic speculation is bottlenecked by draft-policy misalignment: the drafter is trained on a distribution the target never verifies. GTO improves acceptance length and speedup over EAGLE-3, CAST adapts trees to GPU and batch costs, and their optimal multi-draft sampling reaches 90% acceptance under a 100ms overhead budget.
-->

---

## Slide 13: Reasoning length becomes a budget you can train and bound

- Frame test-time compute as an online control problem over routes, drafts, and reasoning length under quality guarantees.
- Evidence: SRC-018, SRC-019
- Visual: evidence_chart: Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory scaling vs standard reasoning. | components: DRPO; ARLCP; Delethink; Length-reduction axis; Accuracy-delta axis; Peak-memory curve; Compute curve | data: DRPO -77% length, -1.1% perf; ARLCP -53.1% length, +accuracy; Delethink -70% memory, 40% faster | edges: Length-aware reward -> shorter traces; Markovian chunking -> constant peak memory; Constant memory -> linear compute scaling

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_13_reasoning-length-becomes-a-budget-you-can
BLUEPRINT_CLUSTER_ID: adaptive-inference-routing-speculation-reasoning
SOURCE_REFS: SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-018, SRC-019
VISUAL_ROLE: evidence_chart: Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory scaling vs standard reasoning. | components: DRPO; ARLCP; Delethink; Length-reduction axis; Accuracy-delta axis; Peak-memory curve; Compute curve | data: DRPO -77% length, -1.1% perf; ARLCP -53.1% length, +accuracy; Delethink -70% memory, 40% faster | edges: Length-aware reward -> shorter traces; Markovian chunking -> constant peak memory; Constant memory -> linear compute scaling
NARRATION_BEAT: Yu, Zhao, Guo and colleagues treat reasoning length as a controllable RL objective: DRPO reports 77% length reduction with only 1.1% performance loss, and ARLCP cuts response length by 53.1% while improving accuracy on a 1.5B model. This reframes verbosity as a budget the policy is rewarded for managing, rather than an emergent side effect of chain-of-thought.
FIGURE_NEED: evidence_chart: Two-panel chart: left shows length-reduction vs accuracy-delta for DRPO and ARLCP; right shows Delethink compute and memory scaling vs standard reasoning. | components: DRPO; ARLCP; Delethink; Length-reduction axis; Accuracy-delta axis; Peak-memory curve; Compute curve | data: DRPO -77% length, -1.1% perf; ARLCP -53.1% length, +accuracy; Delethink -70% memory, 40% faster | edges: Length-aware reward -> shorter traces; Markovian chunking -> constant peak memory; Constant memory -> linear compute scaling
SPEAKER_NOTES: Yu, Zhao, Guo and colleagues treat reasoning length as a controllable RL objective: DRPO reports 77% length reduction with only 1.1% performance loss, and ARLCP cuts response length by 53.1% while improving accuracy on a 1.5B model. This reframes verbosity as a budget the policy is rewarded for managing, rather than an emergent side effect of chain-of-thought.
-->

---

## Slide 14: Saving safely: guarantees, not average-case speedups

- Frame test-time compute as an online control problem over routes, drafts, and reasoning length under quality guarantees.
- Evidence: SRC-015, SRC-018, SRC-019
- Visual: tradeoff_map: A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving falls into a risk zone. | components: CATS; DRPO; ARLCP; Delethink; FLy; Quality-guarantee axis; Compute-saved axis; Underthinking risk zone | data: CATS preserves conformal guarantee; DRPO 1.1% loss bound; Delethink loss-free 70% memory | edges: Conformal risk control -> bounded quality loss; Unbounded length cuts -> underthinking risk; Composed controllers -> compounding error risk

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_14_saving-safely-guarantees-not-average-case
BLUEPRINT_CLUSTER_ID: adaptive-inference-routing-speculation-reasoning
SOURCE_REFS: SRC-015, SRC-018, SRC-019
APPROVED_SOURCE_LABELS: SRC-015, SRC-018, SRC-019
VISUAL_ROLE: tradeoff_map: A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving falls into a risk zone. | components: CATS; DRPO; ARLCP; Delethink; FLy; Quality-guarantee axis; Compute-saved axis; Underthinking risk zone | data: CATS preserves conformal guarantee; DRPO 1.1% loss bound; Delethink loss-free 70% memory | edges: Conformal risk control -> bounded quality loss; Unbounded length cuts -> underthinking risk; Composed controllers -> compounding error risk
NARRATION_BEAT: CATS is the load-bearing example for safety in this frame: it routes between thinking and non-thinking modes from prompt-difficulty estimates under conformal risk control, so token savings come with a preserved statistical guarantee and near-zero routing overhead. This is the difference between a heuristic that looks fast on average and a controller that bounds the chance of damaging a hard request.
FIGURE_NEED: tradeoff_map: A tradeoff map plotting compute saved against quality-guarantee strength, marking where each method sits and where unguarded saving falls into a risk zone. | components: CATS; DRPO; ARLCP; Delethink; FLy; Quality-guarantee axis; Compute-saved axis; Underthinking risk zone | data: CATS preserves conformal guarantee; DRPO 1.1% loss bound; Delethink loss-free 70% memory | edges: Conformal risk control -> bounded quality loss; Unbounded length cuts -> underthinking risk; Composed controllers -> compounding error risk
SPEAKER_NOTES: CATS is the load-bearing example for safety in this frame: it routes between thinking and non-thinking modes from prompt-difficulty estimates under conformal risk control, so token savings come with a preserved statistical guarantee and near-zero routing overhead. This is the difference between a heuristic that looks fast on average and a controller that bounds the chance of damaging a hard request.
-->

---

## Slide 15: MoE efficiency is operational, not architectural

- Explain that MoE efficiency is operational, governed by routing locality, load balance, and expert fragility.
- Evidence: SRC-020, SRC-021
- Visual: tradeoff_map: Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance, and communication axes. | components: Sparse activation; Active FLOPs; Expert residency/memory; Routing; Load balance; All-to-all communication; Kernel IO; Straggler effects | data: activate subset of experts -> higher capacity per active FLO | edges: Sparse activation -> lower active FLOPs; Expert residency -> memory pressure; Load imbalance -> straggler latency; Routing -> all-to-all communication

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_15_moe-efficiency-is-operational-not-architec
BLUEPRINT_CLUSTER_ID: moe-operational-not-architectural
SOURCE_REFS: SRC-020, SRC-021
APPROVED_SOURCE_LABELS: SRC-020, SRC-021
VISUAL_ROLE: tradeoff_map: Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance, and communication axes. | components: Sparse activation; Active FLOPs; Expert residency/memory; Routing; Load balance; All-to-all communication; Kernel IO; Straggler effects | data: activate subset of experts -> higher capacity per active FLO | edges: Sparse activation -> lower active FLOPs; Expert residency -> memory pressure; Load imbalance -> straggler latency; Routing -> all-to-all communication
NARRATION_BEAT: The architectural promise of MoE is simple: activate a subset of experts and buy higher capacity per active FLOP. But Wu, Cheng and colleagues argue in Capacity-Aware Inference that the operational burden is what governs realized efficiency, since systems such as SERE, Sem-MoE, Libra, SonicMoE, and Capacity-Aware Inference must each fight load imbalance, communication volume, kernel IO, and straggler effects during batch decoding.
FIGURE_NEED: tradeoff_map: Maps the gap between MoE's low active-FLOP promise and its serving-cost reality across memory, routing, load balance, and communication axes. | components: Sparse activation; Active FLOPs; Expert residency/memory; Routing; Load balance; All-to-all communication; Kernel IO; Straggler effects | data: activate subset of experts -> higher capacity per active FLO | edges: Sparse activation -> lower active FLOPs; Expert residency -> memory pressure; Load imbalance -> straggler latency; Routing -> all-to-all communication
SPEAKER_NOTES: The architectural promise of MoE is simple: activate a subset of experts and buy higher capacity per active FLOP. But Wu, Cheng and colleagues argue in Capacity-Aware Inference that the operational burden is what governs realized efficiency, since systems such as SERE, Sem-MoE, Libra, SonicMoE, and Capacity-Aware Inference must each fight load imbalance, communication volume, kernel IO, and straggler effects during batch decoding.
-->

---

## Slide 16: Local routing consistency decides whether offloading pays

- Explain that MoE efficiency is operational, governed by routing locality, load balance, and expert fragility.
- Evidence: SRC-021, SRC-020
- Visual: mechanism_pipeline: Shows token stream routing to experts with high vs low local consistency and the resulting offload/cache hit-rate and latency outcome. | components: Token stream; Router; Expert pool; Resident cache; Offload tier; High-consistency path; Low-consistency path; Latency outcome | data: high local routing consistency -> viable offloading; low consistency -> expert movement overwhelms benefit | edges: High consistency -> cache hits -> low latency; Low consistency -> frequent offload -> latency penalty; Router -> expert pool -> resident cache

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_16_local-routing-consistency-decides-whether
BLUEPRINT_CLUSTER_ID: moe-operational-not-architectural
SOURCE_REFS: SRC-021, SRC-020
APPROVED_SOURCE_LABELS: SRC-021, SRC-020
VISUAL_ROLE: mechanism_pipeline: Shows token stream routing to experts with high vs low local consistency and the resulting offload/cache hit-rate and latency outcome. | components: Token stream; Router; Expert pool; Resident cache; Offload tier; High-consistency path; Low-consistency path; Latency outcome | data: high local routing consistency -> viable offloading; low consistency -> expert movement overwhelms benefit | edges: High consistency -> cache hits -> low latency; Low consistency -> frequent offload -> latency penalty; Router -> expert pool -> resident cache
NARRATION_BEAT: Liang, Wang, Li, Tang, Wei and colleagues, in 'Not All Models Suit Expert Offloading', make the central point that not every MoE is offloadable: they analyze local routing consistency as the precondition for expert offloading and caching. If recent or nearby tokens tend to route to the same experts, those experts can stay resident or be cached cheaply; if routing is volatile, the cost of moving experts in and out of memory swamps the compute saved by sparsity.
FIGURE_NEED: mechanism_pipeline: Shows token stream routing to experts with high vs low local consistency and the resulting offload/cache hit-rate and latency outcome. | components: Token stream; Router; Expert pool; Resident cache; Offload tier; High-consistency path; Low-consistency path; Latency outcome | data: high local routing consistency -> viable offloading; low consistency -> expert movement overwhelms benefit | edges: High consistency -> cache hits -> low latency; Low consistency -> frequent offload -> latency penalty; Router -> expert pool -> resident cache
SPEAKER_NOTES: Liang, Wang, Li, Tang, Wei and colleagues, in 'Not All Models Suit Expert Offloading', make the central point that not every MoE is offloadable: they analyze local routing consistency as the precondition for expert offloading and caching. If recent or nearby tokens tend to route to the same experts, those experts can stay resident or be cached cheaply; if routing is volatile, the cost of moving experts in and out of memory swamps the compute saved by sparsity.
-->

---

## Slide 17: Cache affinity versus load balance is the core MoE tension

- Explain that MoE efficiency is operational, governed by routing locality, load balance, and expert fragility.
- Evidence: SRC-021, SRC-020
- Visual: tradeoff_map: Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting outcomes. | components: Cache affinity axis; Load balance axis; Token-to-expert assignment; Straggler latency; Offload cost; Capacity-Aware Inference; SERE / Libra / SonicMoE; Joint scheduler | data: balancing pushes tokens off preferred experts; imbalance -> straggler-bound tail latency | edges: Cache affinity -> lower offload cost; Load balance -> lower straggler latency; Cache affinity <-> load balance (conflict); Joint scheduler -> both objectives

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_17_cache-affinity-versus-load-balance-is-the
BLUEPRINT_CLUSTER_ID: moe-operational-not-architectural
SOURCE_REFS: SRC-021, SRC-020
APPROVED_SOURCE_LABELS: SRC-021, SRC-020
VISUAL_ROLE: tradeoff_map: Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting outcomes. | components: Cache affinity axis; Load balance axis; Token-to-expert assignment; Straggler latency; Offload cost; Capacity-Aware Inference; SERE / Libra / SonicMoE; Joint scheduler | data: balancing pushes tokens off preferred experts; imbalance -> straggler-bound tail latency | edges: Cache affinity -> lower offload cost; Load balance -> lower straggler latency; Cache affinity <-> load balance (conflict); Joint scheduler -> both objectives
NARRATION_BEAT: Here the two threads collide. Liang and colleagues show that routing consistency is what makes caching and offloading viable, but Wu, Cheng and colleagues' Capacity-Aware Inference, together with SERE, Libra, and SonicMoE, show that load balancing — the cure for stragglers, communication hotspots, and kernel IO stalls — actively pushes tokens away from their preferred experts. A balanced batch and a cache-friendly batch are not the same batch.
FIGURE_NEED: tradeoff_map: Two-axis tension map: cache affinity (locality) versus load balance, with straggler latency and offload cost as the conflicting outcomes. | components: Cache affinity axis; Load balance axis; Token-to-expert assignment; Straggler latency; Offload cost; Capacity-Aware Inference; SERE / Libra / SonicMoE; Joint scheduler | data: balancing pushes tokens off preferred experts; imbalance -> straggler-bound tail latency | edges: Cache affinity -> lower offload cost; Load balance -> lower straggler latency; Cache affinity <-> load balance (conflict); Joint scheduler -> both objectives
SPEAKER_NOTES: Here the two threads collide. Liang and colleagues show that routing consistency is what makes caching and offloading viable, but Wu, Cheng and colleagues' Capacity-Aware Inference, together with SERE, Libra, and SonicMoE, show that load balancing — the cure for stragglers, communication hotspots, and kernel IO stalls — actively pushes tokens away from their preferred experts. A balanced batch and a cache-friendly batch are not the same batch.
-->

---

## Slide 18: Scaling laws promise leverage; super experts make it fragile

- Explain that MoE efficiency is operational, governed by routing locality, load balance, and expert fragility.
- Evidence: SRC-022, SRC-023, SRC-021
- Visual: evidence_chart: Bar/curve view contrasting MoE scaling leverage against expert-fragility risk, with elbow-based pruning shown as a safe operating point. | components: Efficiency Leverage curve; MoE-mini vs 6.1B dense; Resource multiplier; Super experts (rare, high-impact); Router probability elbow; Pruned low-signal experts; Latency reduction; Accuracy/load-balance impact | data: MoE-mini matches 6.1B dense at >7x fewer resources; Elbow routing ~5.3% latency reduction; minimal accuracy and load-balance impact | edges: Efficiency Leverage -> predicted compute advantage; Pruning super experts -> collapse of leverage; Elbow threshold -> safe pruning -> latency cut

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_18_scaling-laws-promise-leverage-super-expert
BLUEPRINT_CLUSTER_ID: moe-operational-not-architectural
SOURCE_REFS: SRC-022, SRC-023, SRC-021
APPROVED_SOURCE_LABELS: SRC-022, SRC-023, SRC-021
VISUAL_ROLE: evidence_chart: Bar/curve view contrasting MoE scaling leverage against expert-fragility risk, with elbow-based pruning shown as a safe operating point. | components: Efficiency Leverage curve; MoE-mini vs 6.1B dense; Resource multiplier; Super experts (rare, high-impact); Router probability elbow; Pruned low-signal experts; Latency reduction; Accuracy/load-balance impact | data: MoE-mini matches 6.1B dense at >7x fewer resources; Elbow routing ~5.3% latency reduction; minimal accuracy and load-balance impact | edges: Efficiency Leverage -> predicted compute advantage; Pruning super experts -> collapse of leverage; Elbow threshold -> safe pruning -> latency cut
NARRATION_BEAT: Tian, Chen, Liu, Zhang, Zhou and colleagues' MoE Scaling Laws give the optimistic half of the story: an Efficiency Leverage that predicts MoE's compute advantage, with MoE-mini reported to match a 6.1B dense model using over 7x fewer resources, and Super Experts identifying that a small number of rare experts carry outsized importance. That fragility is the caveat — pruning or compressing the wrong few experts can erase the leverage the scaling law promised.
FIGURE_NEED: evidence_chart: Bar/curve view contrasting MoE scaling leverage against expert-fragility risk, with elbow-based pruning shown as a safe operating point. | components: Efficiency Leverage curve; MoE-mini vs 6.1B dense; Resource multiplier; Super experts (rare, high-impact); Router probability elbow; Pruned low-signal experts; Latency reduction; Accuracy/load-balance impact | data: MoE-mini matches 6.1B dense at >7x fewer resources; Elbow routing ~5.3% latency reduction; minimal accuracy and load-balance impact | edges: Efficiency Leverage -> predicted compute advantage; Pruning super experts -> collapse of leverage; Elbow threshold -> safe pruning -> latency cut
SPEAKER_NOTES: Tian, Chen, Liu, Zhang, Zhou and colleagues' MoE Scaling Laws give the optimistic half of the story: an Efficiency Leverage that predicts MoE's compute advantage, with MoE-mini reported to match a 6.1B dense model using over 7x fewer resources, and Super Experts identifying that a small number of rare experts carry outsized importance. That fragility is the caveat — pruning or compressing the wrong few experts can erase the leverage the scaling law promised.
-->

---

## Slide 19: Low precision is a hardware-format problem, not generic shrinkage

- Argue compression and quantization must be hardware-aware and structure-protecting to avoid silent quality and safety loss.
- Evidence: SRC-024, SRC-025
- Visual: comparison_matrix: Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. | components: Metis FP4 training; MicroMix; Qronos PTQ; Micro-Rotated-GPTQ; MXFP4/NVFP4 format; B200; RTX5090; FP16 baseline | data: Metis 0.4% loss gap; MicroMix 2.29-3.38x; Qronos 18x peak memory; MR-GPTQ up to 4x on RTX5090 | edges: MR-GPTQ -> MXFP4/NVFP4 kernels; Format match -> end-to-end speedup; Metis -> FP4 training viability; MicroMix -> Blackwell formats

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_19_low-precision-is-a-hardware-format-problem
BLUEPRINT_CLUSTER_ID: selective-compression-precision
SOURCE_REFS: SRC-024, SRC-025
APPROVED_SOURCE_LABELS: SRC-024, SRC-025
VISUAL_ROLE: comparison_matrix: Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. | components: Metis FP4 training; MicroMix; Qronos PTQ; Micro-Rotated-GPTQ; MXFP4/NVFP4 format; B200; RTX5090; FP16 baseline | data: Metis 0.4% loss gap; MicroMix 2.29-3.38x; Qronos 18x peak memory; MR-GPTQ up to 4x on RTX5090 | edges: MR-GPTQ -> MXFP4/NVFP4 kernels; Format match -> end-to-end speedup; Metis -> FP4 training viability; MicroMix -> Blackwell formats
NARRATION_BEAT: Cao, Chen, Yang and colleagues show in Metis that low precision now spans the full stack: W4A4G4 FP4 LLM training holds a 0.4% loss gap, MicroMix targets Blackwell microscaling formats for 2.29-3.38x acceleration, and Qronos cuts PTQ peak memory 18x. The lesson is that the bit-width is only half the story; the realized gain depends on whether the format maps to silicon.
FIGURE_NEED: comparison_matrix: Matrix of FP4/microscaling methods against their target hardware format, kernel support, and reported acceleration. | components: Metis FP4 training; MicroMix; Qronos PTQ; Micro-Rotated-GPTQ; MXFP4/NVFP4 format; B200; RTX5090; FP16 baseline | data: Metis 0.4% loss gap; MicroMix 2.29-3.38x; Qronos 18x peak memory; MR-GPTQ up to 4x on RTX5090 | edges: MR-GPTQ -> MXFP4/NVFP4 kernels; Format match -> end-to-end speedup; Metis -> FP4 training viability; MicroMix -> Blackwell formats
SPEAKER_NOTES: Cao, Chen, Yang and colleagues show in Metis that low precision now spans the full stack: W4A4G4 FP4 LLM training holds a 0.4% loss gap, MicroMix targets Blackwell microscaling formats for 2.29-3.38x acceleration, and Qronos cuts PTQ peak memory 18x. The lesson is that the bit-width is only half the story; the realized gain depends on whether the format maps to silicon.
-->

---

## Slide 20: Pruning and decomposition only pay when sparsity meets kernels

- Argue compression and quantization must be hardware-aware and structure-protecting to avoid silent quality and safety loss.
- Evidence: SRC-026, SRC-027
- Visual: tradeoff_map: Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. | components: Elsa final-layer pruning; lm_head fine-tune; LeSTD decomposition; structured N:M sparsity; kernel support; Llama-3 8B; Llama-3 70B; rare-circuit risk | data: Elsa beats prior pruning baselines; Llama-3/3.1 8B + 70B coverage | edges: Final-layer pruning -> fine-tune lm_head + last 3 layers; LeSTD -> sparse tensor decomposition; Sparsity pattern -> kernel support -> latency gain; Aggressive pruning -> rare-circuit loss

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_20_pruning-and-decomposition-only-pay-when-sp
BLUEPRINT_CLUSTER_ID: selective-compression-precision
SOURCE_REFS: SRC-026, SRC-027
APPROVED_SOURCE_LABELS: SRC-026, SRC-027
VISUAL_ROLE: tradeoff_map: Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. | components: Elsa final-layer pruning; lm_head fine-tune; LeSTD decomposition; structured N:M sparsity; kernel support; Llama-3 8B; Llama-3 70B; rare-circuit risk | data: Elsa beats prior pruning baselines; Llama-3/3.1 8B + 70B coverage | edges: Final-layer pruning -> fine-tune lm_head + last 3 layers; LeSTD -> sparse tensor decomposition; Sparsity pattern -> kernel support -> latency gain; Aggressive pruning -> rare-circuit loss
NARRATION_BEAT: Lu, Cheng, Fang and colleagues show in Elsa that simple layer pruning choices, removing final layers then fine-tuning only the lm_head and last three layers, can outperform more sophisticated LLM pruning methods across Llama-3/3.1 8B and Llama-3 70B. The takeaway is not that pruning is solved, but that which layers you remove and which you protect dominates the outcome.
FIGURE_NEED: tradeoff_map: Map of compression methods against sparsity/structure axis and realized-speedup axis, marking where kernel support gates the gain. | components: Elsa final-layer pruning; lm_head fine-tune; LeSTD decomposition; structured N:M sparsity; kernel support; Llama-3 8B; Llama-3 70B; rare-circuit risk | data: Elsa beats prior pruning baselines; Llama-3/3.1 8B + 70B coverage | edges: Final-layer pruning -> fine-tune lm_head + last 3 layers; LeSTD -> sparse tensor decomposition; Sparsity pattern -> kernel support -> latency gain; Aggressive pruning -> rare-circuit loss
SPEAKER_NOTES: Lu, Cheng, Fang and colleagues show in Elsa that simple layer pruning choices, removing final layers then fine-tuning only the lm_head and last three layers, can outperform more sophisticated LLM pruning methods across Llama-3/3.1 8B and Llama-3 70B. The takeaway is not that pruning is solved, but that which layers you remove and which you protect dominates the outcome.
-->

---

## Slide 21: Protect critical structure: a few weights decide quality

- Argue compression and quantization must be hardware-aware and structure-protecting to avoid silent quality and safety loss.
- Evidence: SRC-028, SRC-029
- Visual: mechanism_pipeline: Pipeline showing per-component sensitivity scoring, weight protection, and unified quantize+low-rank compression toward edge deployment. | components: sensitivity analysis; final-layer modules; MLP gate projections; MLP up-projections; 2.2% protected weights; 3-bit AWQ; UniQL unify; edge LLM | data: Protect 2.2% -> +6.57% AWQ; UniQL 4x-5.7x memory; UniQL 2.7x-3.4x throughput | edges: Sensitivity analysis -> protect 2.2% weights; Protected weights -> recover AWQ accuracy; UniQL -> quantization + low-rank; UniQL -> edge memory/throughput

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_21_protect-critical-structure-a-few-weights-d
BLUEPRINT_CLUSTER_ID: selective-compression-precision
SOURCE_REFS: SRC-028, SRC-029
APPROVED_SOURCE_LABELS: SRC-028, SRC-029
VISUAL_ROLE: mechanism_pipeline: Pipeline showing per-component sensitivity scoring, weight protection, and unified quantize+low-rank compression toward edge deployment. | components: sensitivity analysis; final-layer modules; MLP gate projections; MLP up-projections; 2.2% protected weights; 3-bit AWQ; UniQL unify; edge LLM | data: Protect 2.2% -> +6.57% AWQ; UniQL 4x-5.7x memory; UniQL 2.7x-3.4x throughput | edges: Sensitivity analysis -> protect 2.2% weights; Protected weights -> recover AWQ accuracy; UniQL -> quantization + low-rank; UniQL -> edge memory/throughput
NARRATION_BEAT: The When Reasoning Meets Compression poster shows that reasoning-model compression is component-sensitive: final-layer modules, MLP gate projections, and final-layer MLP up-projections are critical or over-compressed, and protecting only 2.2% of weights improved 3-bit AWQ by 6.57% on average. This is the core argument for structure-protecting compression: identify and shield the few percent of parameters that carry disproportionate quality.
FIGURE_NEED: mechanism_pipeline: Pipeline showing per-component sensitivity scoring, weight protection, and unified quantize+low-rank compression toward edge deployment. | components: sensitivity analysis; final-layer modules; MLP gate projections; MLP up-projections; 2.2% protected weights; 3-bit AWQ; UniQL unify; edge LLM | data: Protect 2.2% -> +6.57% AWQ; UniQL 4x-5.7x memory; UniQL 2.7x-3.4x throughput | edges: Sensitivity analysis -> protect 2.2% weights; Protected weights -> recover AWQ accuracy; UniQL -> quantization + low-rank; UniQL -> edge memory/throughput
SPEAKER_NOTES: The When Reasoning Meets Compression poster shows that reasoning-model compression is component-sensitive: final-layer modules, MLP gate projections, and final-layer MLP up-projections are critical or over-compressed, and protecting only 2.2% of weights improved 3-bit AWQ by 6.57% on average. This is the core argument for structure-protecting compression: identify and shield the few percent of parameters that carry disproportionate quality.
-->

---

## Slide 22: Compression can silently create quality and safety risk

- Argue compression and quantization must be hardware-aware and structure-protecting to avoid silent quality and safety loss.
- Evidence: SRC-030, SRC-031
- Visual: tradeoff_map: Risk map linking compression operations to silent failure modes and the defenses that contain them. | components: statistical degradation test; adversarial sensitivity; bias inheritance (LoRA); pruning-triggered malice; SafeMoE routing guard; SHE-LoRA; average accuracy blind spot; safety routing path | data: SafeMoE ~2% overhead; Protect safety routing under compression | edges: Compression -> adversarial directions; Pruning -> hidden malicious activation; SafeMoE -> safety routing protection; Statistical test -> detect silent degradation

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_22_compression-can-silently-create-quality-an
BLUEPRINT_CLUSTER_ID: selective-compression-precision
SOURCE_REFS: SRC-030, SRC-031
APPROVED_SOURCE_LABELS: SRC-030, SRC-031
VISUAL_ROLE: tradeoff_map: Risk map linking compression operations to silent failure modes and the defenses that contain them. | components: statistical degradation test; adversarial sensitivity; bias inheritance (LoRA); pruning-triggered malice; SafeMoE routing guard; SHE-LoRA; average accuracy blind spot; safety routing path | data: SafeMoE ~2% overhead; Protect safety routing under compression | edges: Compression -> adversarial directions; Pruning -> hidden malicious activation; SafeMoE -> safety routing protection; Statistical test -> detect silent degradation
NARRATION_BEAT: Kubler, Budhathoki, Kleindessner and colleagues argue in BA-LoRA that efficiency can create or expose reliability risks: statistical tests are needed to detect tiny degradation after optimization, structured compressibility can induce adversarially sensitive directions, and LoRA can exacerbate bias inheritance. Low perplexity loss is not a safety certificate, so compression must be paired with degradation and calibration checks.
FIGURE_NEED: tradeoff_map: Risk map linking compression operations to silent failure modes and the defenses that contain them. | components: statistical degradation test; adversarial sensitivity; bias inheritance (LoRA); pruning-triggered malice; SafeMoE routing guard; SHE-LoRA; average accuracy blind spot; safety routing path | data: SafeMoE ~2% overhead; Protect safety routing under compression | edges: Compression -> adversarial directions; Pruning -> hidden malicious activation; SafeMoE -> safety routing protection; Statistical test -> detect silent degradation
SPEAKER_NOTES: Kubler, Budhathoki, Kleindessner and colleagues argue in BA-LoRA that efficiency can create or expose reliability risks: statistical tests are needed to detect tiny degradation after optimization, structured compressibility can induce adversarially sensitive directions, and LoRA can exacerbate bias inheritance. Low perplexity loss is not a safety certificate, so compression must be paired with degradation and calibration checks.
-->

---

## Slide 23: Generative acceleration spans frames, steps, and quantization

- Close with dependency-aware generative speedups and the imperative to judge gains across quality, hardware, and safety regimes.
- Evidence: SRC-032, SRC-033
- Visual: mechanism_pipeline: A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated with reported speedups and retention rates. | components: Sparse attention; Feature caching (PreciseCache/BWCache); Step distillation; Quantization; Frame selection (FOCUS); Token retention (FlashVID); Long-video compression (VideoChat-Flash); End-to-end speedup | data: BLADE 14.10x speedup; PreciseCache/BWCache 2.6x; rCM 15x-50x; FlashVID 99.1% performance at 10% tokens | edges: Sparse attention -> End-to-end speedup; Feature caching -> End-to-end speedup; Frame selection -> Token retention; Token retention -> End-to-end speedup

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_23_generative-acceleration-spans-frames-steps
BLUEPRINT_CLUSTER_ID: generative-multimodal-dependency-aware
SOURCE_REFS: SRC-032, SRC-033
APPROVED_SOURCE_LABELS: SRC-032, SRC-033
VISUAL_ROLE: mechanism_pipeline: A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated with reported speedups and retention rates. | components: Sparse attention; Feature caching (PreciseCache/BWCache); Step distillation; Quantization; Frame selection (FOCUS); Token retention (FlashVID); Long-video compression (VideoChat-Flash); End-to-end speedup | data: BLADE 14.10x speedup; PreciseCache/BWCache 2.6x; rCM 15x-50x; FlashVID 99.1% performance at 10% tokens | edges: Sparse attention -> End-to-end speedup; Feature caching -> End-to-end speedup; Frame selection -> Token retention; Token retention -> End-to-end speedup
NARRATION_BEAT: Kaiwen Zheng, Yuji Wang and colleagues' BLADE work shows generative acceleration is now a composition problem: sparse attention, feature caching, step distillation, and quantization stack to report a 14.10x speedup, with PreciseCache/BWCache at roughly 2.6x and large-scale rCM diffusion reaching 15x to 50x. The lesson is that no single trick wins — the gains come from co-designing the denoising schedule, the attention pattern, and the numerical format together.
FIGURE_NEED: mechanism_pipeline: A generative acceleration stack showing how BLADE-style techniques and frame/token selection compound, annotated with reported speedups and retention rates. | components: Sparse attention; Feature caching (PreciseCache/BWCache); Step distillation; Quantization; Frame selection (FOCUS); Token retention (FlashVID); Long-video compression (VideoChat-Flash); End-to-end speedup | data: BLADE 14.10x speedup; PreciseCache/BWCache 2.6x; rCM 15x-50x; FlashVID 99.1% performance at 10% tokens | edges: Sparse attention -> End-to-end speedup; Feature caching -> End-to-end speedup; Frame selection -> Token retention; Token retention -> End-to-end speedup
SPEAKER_NOTES: Kaiwen Zheng, Yuji Wang and colleagues' BLADE work shows generative acceleration is now a composition problem: sparse attention, feature caching, step distillation, and quantization stack to report a 14.10x speedup, with PreciseCache/BWCache at roughly 2.6x and large-scale rCM diffusion reaching 15x to 50x. The lesson is that no single trick wins — the gains come from co-designing the denoising schedule, the attention pattern, and the numerical format together.
-->

---

## Slide 24: Token compression must preserve dependency structure,

- Close with dependency-aware generative speedups and the imperative to judge gains across quality, hardware, and safety regimes.
- Evidence: SRC-034, SRC-035, SRC-033
- Visual: tradeoff_map: A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across diffusion decoding and multimodal pruning. | components: Parallel decoding (ParallelBench); Conditional-independence assumption; Task-difficulty adaptation; IVC-Prune coordinate tokens; Nüwa spatial anchors; PPE positional preservation; Layout/temporal degradation; Preserved structure | data: Under 2% frames retained (FOCUS context); Coordinate-token retention prevents layout loss | edges: Conditional-independence assumption -> Layout/temporal degradation; Task-difficulty adaptation -> Preserved structure; Nüwa spatial anchors -> Preserved structure; PPE positional preservation -> Preserved structure

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_24_token-compression-must-preserve-dependency
BLUEPRINT_CLUSTER_ID: generative-multimodal-dependency-aware
SOURCE_REFS: SRC-034, SRC-035, SRC-033
APPROVED_SOURCE_LABELS: SRC-034, SRC-035, SRC-033
VISUAL_ROLE: tradeoff_map: A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across diffusion decoding and multimodal pruning. | components: Parallel decoding (ParallelBench); Conditional-independence assumption; Task-difficulty adaptation; IVC-Prune coordinate tokens; Nüwa spatial anchors; PPE positional preservation; Layout/temporal degradation; Preserved structure | data: Under 2% frames retained (FOCUS context); Coordinate-token retention prevents layout loss | edges: Conditional-independence assumption -> Layout/temporal degradation; Task-difficulty adaptation -> Preserved structure; Nüwa spatial anchors -> Preserved structure; PPE positional preservation -> Preserved structure
NARRATION_BEAT: Wonjun Kang, Kevin Galim and colleagues build ParallelBench as the central counterweight to the speed narrative: diffusion-LLM parallel decoding can dramatically degrade quality because its conditional-independence assumption ignores token dependencies, and current strategies fail to adapt parallelism to task difficulty. The implication generalizes beyond language — any method assuming weakly dependent updates risks breaking causal ordering, object persistence, or temporal coherence.
FIGURE_NEED: tradeoff_map: A map contrasting dependency-blind compression (quality collapse) against dependency-aware compression (structure retained) across diffusion decoding and multimodal pruning. | components: Parallel decoding (ParallelBench); Conditional-independence assumption; Task-difficulty adaptation; IVC-Prune coordinate tokens; Nüwa spatial anchors; PPE positional preservation; Layout/temporal degradation; Preserved structure | data: Under 2% frames retained (FOCUS context); Coordinate-token retention prevents layout loss | edges: Conditional-independence assumption -> Layout/temporal degradation; Task-difficulty adaptation -> Preserved structure; Nüwa spatial anchors -> Preserved structure; PPE positional preservation -> Preserved structure
SPEAKER_NOTES: Wonjun Kang, Kevin Galim and colleagues build ParallelBench as the central counterweight to the speed narrative: diffusion-LLM parallel decoding can dramatically degrade quality because its conditional-independence assumption ignores token dependencies, and current strategies fail to adapt parallelism to task difficulty. The implication generalizes beyond language — any method assuming weakly dependent updates risks breaking causal ordering, object persistence, or temporal coherence.
-->

---

## Slide 25: Judge gains across quality, hardware, and safety regimes

- Close with dependency-aware generative speedups and the imperative to judge gains across quality, hardware, and safety regimes.
- Evidence: SRC-036, SRC-037, SRC-034
- Visual: evidence_chart: A multi-axis Pareto chart placing speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes for generative and distributed systems. | components: Flog subset selection; Rare visual cue retention; Sampling/pooling/clustering baselines; DES-LOC communication; MT-DAO wall-clock; DeMo per-GPU data; ParallelBench quality axis; Pareto frontier | data: Flog up to 7,200 frames; DES-LOC 170x less than DDP; MT-DAO 6-27% wall-clock; DeMo 85x less data/GPU | edges: Flog subset selection -> Rare visual cue retention; DES-LOC communication -> Pareto frontier; ParallelBench quality axis -> Pareto frontier; Sampling/pooling/clustering baselines -> Rare cue loss

<!--
SLIDE_TYPE: content
BLUEPRINT_ID: 09_efficiency_systems_architectures-editorial-blueprint
BLUEPRINT_SLIDE_ID: sl_25_judge-gains-across-quality-hardware-and-sa
BLUEPRINT_CLUSTER_ID: generative-multimodal-dependency-aware
SOURCE_REFS: SRC-036, SRC-037, SRC-034
APPROVED_SOURCE_LABELS: SRC-036, SRC-037, SRC-034
VISUAL_ROLE: evidence_chart: A multi-axis Pareto chart placing speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes for generative and distributed systems. | components: Flog subset selection; Rare visual cue retention; Sampling/pooling/clustering baselines; DES-LOC communication; MT-DAO wall-clock; DeMo per-GPU data; ParallelBench quality axis; Pareto frontier | data: Flog up to 7,200 frames; DES-LOC 170x less than DDP; MT-DAO 6-27% wall-clock; DeMo 85x less data/GPU | edges: Flog subset selection -> Rare visual cue retention; DES-LOC communication -> Pareto frontier; ParallelBench quality axis -> Pareto frontier; Sampling/pooling/clustering baselines -> Rare cue loss
NARRATION_BEAT: Flog formulates long-video token compression as facility-location subset selection, compressing up to 7,200 frames into an optimal token budget and preserving rare visual cues more reliably than sampling, pooling, or clustering. This is the evaluation principle made concrete: average accuracy can look fine while rare evidence vanishes, so optimal-coverage selection beats heuristic subsampling precisely where it matters most.
FIGURE_NEED: evidence_chart: A multi-axis Pareto chart placing speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes for generative and distributed systems. | components: Flog subset selection; Rare visual cue retention; Sampling/pooling/clustering baselines; DES-LOC communication; MT-DAO wall-clock; DeMo per-GPU data; ParallelBench quality axis; Pareto frontier | data: Flog up to 7,200 frames; DES-LOC 170x less than DDP; MT-DAO 6-27% wall-clock; DeMo 85x less data/GPU | edges: Flog subset selection -> Rare visual cue retention; DES-LOC communication -> Pareto frontier; ParallelBench quality axis -> Pareto frontier; Sampling/pooling/clustering baselines -> Rare cue loss
SPEAKER_NOTES: Flog formulates long-video token compression as facility-location subset selection, compressing up to 7,200 frames into an optimal token budget and preserving rare visual cues more reliably than sampling, pooling, or clustering. This is the evaluation principle made concrete: average accuracy can look fine while rare evidence vanishes, so optimal-coverage selection beats heuristic subsampling precisely where it matters most.
-->

---
