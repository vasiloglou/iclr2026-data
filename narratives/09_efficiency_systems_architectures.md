# Efficient AI systems, architectures, and inference
Status: deep-narrative-v1

## Executive Summary

Efficient AI systems in this source pack are no longer primarily about making one static model smaller. The strongest cross-source thesis is that efficiency is becoming **adaptive full-stack co-design**: systems decide, per request and per workload regime, which tokens, layers, experts, KV entries, precision formats, model routes, visual frames, reasoning steps, or denoising iterations deserve compute. This pattern appears across long-context KV-cache systems, sparse and linear attention, speculative decoding, MoE serving, low-bit quantization, visual token compression, diffusion/video acceleration, and distributed training infrastructure.

What changed is the center of gravity. Earlier efficiency work often optimized one axis—parameter count, FLOPs, quantization bit-width, or a single kernel. The papers and talks here instead treat memory traffic, cache reuse, verifier cost, batch scheduling, routing locality, quality degradation, and hardware format support as first-order constraints. Draft-based Approximate Inference uses draft models to decide what KV or prompt content can be approximated; FusedKV reconstructs KV caches through cross-layer fusion; vCache learns verified prompt-cache boundaries; Race Attention and vAttention pursue sparse/linear attention with stronger scaling or approximation guarantees; Universal Model Routing and LD-MoLE route compute across models or LoRA experts; and AGI shifts vision processing offline to compress online multimodal work.

The field-level implication is that “efficiency” is becoming less like compression and more like **resource governance**. A useful system must spend compute only where the marginal value is high, but it must also know when not to save: rare evidence in long context, safety-relevant routing, spatial anchors in multimodal prompts, token dependencies in diffusion-language decoding, and calibration-sensitive low-precision formats can all be damaged by aggressive savings. The strongest reports repeatedly warn that speedups depend on context length, batch size, kernels, hardware, workload mix, model scale, and evaluation metrics.

The resulting research frontier is a Pareto frontier rather than a leaderboard. Methods such as SpecKV/SpecPC, FusedKV, FreeKV, RACE Attention, vAttention, Elsa, MaskPro, AnyBCKL, DES-LOC, FastGRPO, and diffusion/video caching systems are best read not as interchangeable speedup claims, but as evidence that efficient AI is becoming a systems discipline: model architecture, memory hierarchy, inference policy, compiler/kernel implementation, and evaluation must be designed together.

## Key Findings

- **Efficiency is converging on adaptive allocation rather than uniform compute.** Evidence spans Universal Model Routing (`speech_transcript:0dfaa580e31ae56782ed35d8:segment:00000`), LD-MoLE (`speech_transcript:1c6025f1989352f2c5d05d71:segment:00000`), Sonata / Adaptive Thinking (`paper_abstract:2i6Rp0gCq6`), Delethink (`paper_abstract:3As6AQ9ELI`), GFPO (`speech_transcript:28a6b0195b9adbd353be9468:segment:00000`), and Plan-and-Budget source material at `cache/acquisition-downloads/paper_pdf/iclr-calendar/10008460_d8tw22v-679a866d3ce7.pdf`.

- **KV cache has become a first-class systems object.** Draft-based Approximate Inference for LLMs (`paper_abstract:0vbYakkECY`) proposes SpecKV and SpecPC for KV dropping and prompt compression; Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers (`paper_abstract:4pivvEJiCl`) reports FusedKV/FusedKV-Lite reducing KV cache memory by 50%; FreeKV (`paper_abstract:wXAn7orB1H`) is reported as reaching up to 13x speedup over prior KV retrieval while preserving accuracy.

- **Long-context and agentic workloads break simple cache policies.** The long-context deep dives cite Continuum / KV cache TTL from `storage/workshops/papers/iclr-cc_2026_workshop_lla/sVzK0LC9pn.pdf`, including the point that “This policy breaks for agentic workloads…” when tool-call pauses undermine standard KV reuse assumptions.

- **Sparse and linear attention are moving from asymptotic promise toward deployment-relevant regimes.** Race Attention (`speech_transcript:1e58e66032dae2787d7a5270:segment:00000`; associated paper cluster `paper_abstract:N4jJQvQSiN`, `paper_abstract:PSaJZktut7`, `paper_abstract:RR8Lh8RHgA`) is summarized as randomized differentiable sketching with linear time/memory attention and scaling to 12M GPU tokens and 75M CPU tokens. vAttention (`paper_abstract:zzTDulLys0`) is reported as providing user-specified approximation guarantees and 10x–20x sparsity in long-generation settings.

- **MoE efficiency is operational, not merely architectural.** Not All Models Suit Expert Offloading (`paper_abstract:2XMAUP74ig`) analyzes local routing consistency as a condition for expert offloading and caching; Capacity-Aware Inference, Libra, and SERE (`paper_abstract:98IxaUQtMY`, `paper_abstract:KzTJ1raEgB`, `paper_abstract:LuYFpySWA2`, `paper_abstract:MSHPrMpIHZ`, `paper_abstract:WhxNwgGkAS`) frame MoE serving around load balance, stragglers, batch decoding, and communication.

- **Low-bit and sparse compression are powerful but format-sensitive.** Reassessing Layer Pruning in LLMs (`paper_abstract:04Tfwy3LLC`), MaskPro (`paper_abstract:0R06BghLJX`), LeSTD (`paper_abstract:0oHaazjMUX`), and Elsa / The Unseen Frontier (`paper_abstract:ek6dQSumYx`) support pruning, structured sparsity, and sparse tensor decomposition; the source pack reports Elsa reaching up to 90% sparsity, 3.98x inference speedup, and 7.80x memory compression. But Is Finer Better? (`paper_abstract:3jDSqfTSrn`) and Why Low-Precision Transformer Training Fails (`paper_abstract:0jHyEKHDyx`) warn that microscaling and low precision can behave non-monotonically.

- **Hardware-aware quantization is becoming kernel work.** AnyBCKL (`speech_transcript:046e55c473cbd3ebb891dfa0:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10008972/slideslive_audio/raw.mp3`) is summarized as binary coded quantization for multi-precision LLMs using specialized kernels and bitplane operations. Metis, Micro-Rotated-GPTQ, MicroMix, and related FP4/FP8 work (`paper_abstract:I2ZrCi5O84`, `paper_abstract:P5OKoZdwlB`, `paper_abstract:7axclBCYul`, `paper_abstract:zCBGe9AqJZ`) are framed around hardware format support and end-to-end acceleration.

- **Speculative decoding has expanded into cost-aware inference design.** FLy, SpecBranch, and Speculative Speculative Decoding (`paper_abstract:BrnlCSqO6n`, `paper_abstract:JjoTg34YiU`, `paper_abstract:aL1Wnml9Ef`) are reported with 1.8x–4.5x SpecBranch speedups and FLy 2.81x/5.07x on 70B/405B via semantic acceptance. CAST and GTO (`paper_abstract:dwPdYFqVWO`, `paper_abstract:gpsczXOsHn`, `paper_abstract:iaWyRYthFf`) address draft-policy mismatch and cost-aware tree construction.

- **Reasoning efficiency is emerging as a distinct inference topic.** GFPO (`speech_transcript:28a6b0195b9adbd353be9468:segment:00000`) reduces response-length inflation without sacrificing accuracy; FastGRPO / QuRL (`paper_abstract:eG0bpCwdKn`, `paper_abstract:quBjNSJMrC`, `paper_abstract:zuGt6TYYtS`) are reported as providing 2.35x–2.72x end-to-end FastGRPO speedups.

- **Multimodal efficiency depends on preserving structure, not just deleting tokens.** AGI (`speech_transcript:2f2089a619596c2984cb0eeb:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10009214/slideslive_audio/raw.mp3`) shifts vision processing offline, compresses tokens, and reports 53x speedup with minimal accuracy loss. FOCUS, FlashVID, SURGE, IVC-Prune, Nüwa, and PPE (`paper_abstract:1OQKqLFcbB`, `paper_abstract:H6rDX4w6Al`, `paper_abstract:MUjdNcfNPv`, `paper_abstract:46LbXtFgBm`, `paper_abstract:C9yclwdquU`, `paper_abstract:OV0AoK7QEr`) support visual/frame/token selection with spatial-temporal caveats.

- **Diffusion and video acceleration are high-opportunity but fragile.** BLADE, BWCache, PreciseCache, RAPID3, SLA, LongLive, MotionStream, and diffusion-LLM acceleration papers (`paper_abstract:2uNlM353RI`, `paper_abstract:5bJZtzTFYy`, `paper_abstract:DjfRkr82jn`, `paper_abstract:O9J20MsmRl`, `paper_abstract:eD8IPvNoZB`, `paper_abstract:hRfJjmsibX`, `paper_abstract:sQ0g6EkpF7`, `paper_abstract:uXmbrTlko7`, `paper_abstract:nCAODkpsPJ`, `paper_abstract:v1DKz5Vxr7`) show broad acceleration activity; ParallelBench (`paper_abstract:OsZr5T7Cd0`) is the central counterweight, warning that parallel decoding can degrade quality when token dependencies are ignored.

- **Distributed training efficiency is communication and memory systems work.** DES-LOC (`paper_abstract:6N2qFixxYZ`) is reported as reducing communication by 170x versus DDP; DeMo is reported as using 85x less data per GPU. Out of the Memory Barrier (`paper_abstract:dSa3ImCQr7`) is summarized as training Qwen2.5-7B at 4M-token context on one H200.

## Detailed Analysis

### 1. KV cache is the new memory hierarchy for long-context inference

The most coherent technical cluster in the source pack is KV-cache design. Long-context inference exposes the mismatch between nominal model FLOPs and the actual bottleneck: memory grows with context length, cache movement dominates latency, and naïve eviction can lose the exact evidence that makes long context useful. The pack’s KV papers and talks therefore treat cache entries as objects to be retained, reconstructed, retrieved, compressed, shared, verified, or selectively discarded.

Draft-based Approximate Inference for LLMs (`paper_abstract:0vbYakkECY`) introduces SpecKV and SpecPC, using draft models to guide KV dropping and prompt compression. The point is not merely to reduce tokens globally; it is to use a cheaper model as a signal for where approximation is safe. The source summary reports SpecKV-PC reducing 64K-context latency by 75%, but that figure should be read in its context-length and hardware regime. At shorter contexts or different batch sizes, memory traffic, kernel overhead, and acceptance behavior can change the realized advantage.

FusedKV (`paper_abstract:4pivvEJiCl`) attacks the same problem architecturally. Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers proposes FusedKV and FusedKV-Lite, summarized as reducing KV cache memory by 50% while maintaining or improving perplexity. This is a different kind of efficiency: it embeds cache compression into the transformer design rather than treating the cache as an external serving artifact. The field interpretation is important: KV compression is migrating from heuristic serving policy into model architecture.

Retrieval-oriented cache systems form the complementary direction. FreeKV (`paper_abstract:wXAn7orB1H`) is summarized as improving KV retrieval and reaching up to 13x speedup over prior retrieval while preserving accuracy. vCache (`speech_transcript:127ac731b2883e851b3030bf:segment:00000`, `speech_transcript:127ac731b2883e851b3030bf:segment:00001`) generalizes the same reliability concern to prompt caching: instead of using fixed semantic-similarity thresholds, it learns adaptive embedding-specific decision boundaries and offers error guarantees. This turns “cache hit” from a similarity heuristic into a verified decision problem.

The deep-dive evidence adds an agentic twist. Continuum / KV cache TTL is cited from `storage/workshops/papers/iclr-cc_2026_workshop_lla/sVzK0LC9pn.pdf`, with the key observation that standard policies break for agentic workloads because tool-call pauses interrupt ordinary cache reuse. The practical interpretation is that long-context systems need workload-aware cache lifetimes: a chat model, a retrieval-augmented model, and a tool-using agent may require different TTL, offload, eviction, and retrieval policies even when built from the same base transformer.

The main limitation is silent failure. KV eviction and compression can look excellent on average latency while damaging rare evidence, long-range reasoning, or summarization consistency. The pack’s reconciliation explicitly cautions against comparing KV methods by headline speedup alone: context length, batch size, hardware, cache residency, and quality metric define the regime.

### 2. Adaptive inference: route, speculate, stop, or think longer

The second major shift is from uniform test-time compute to adaptive inference. The source pack repeatedly rejects the idea that every request should receive the same model, the same reasoning budget, the same retrieval depth, or the same decoding algorithm. Universal Model Routing (`speech_transcript:0dfaa580e31ae56782ed35d8:segment:00000`) dynamically selects among multiple models to optimize cost and quality. LD-MoLE (`speech_transcript:1c6025f1989352f2c5d05d71:segment:00000`) routes among LoRA experts. Sonata (`paper_abstract:2i6Rp0gCq6`), Delethink (`paper_abstract:3As6AQ9ELI`), GFPO (`speech_transcript:28a6b0195b9adbd353be9468:segment:00000`), and Plan-and-Budget source material all frame reasoning efficiency as a budget allocation problem.

Speculative decoding illustrates the maturation of this theme. Classic draft-verify speculation depends on the draft model being cheap and sufficiently aligned with the target. The pack’s speculative decoding cluster—FLy, SpecBranch, Speculative Speculative Decoding (`paper_abstract:BrnlCSqO6n`, `paper_abstract:JjoTg34YiU`, `paper_abstract:aL1Wnml9Ef`) and CAST/GTO (`paper_abstract:dwPdYFqVWO`, `paper_abstract:gpsczXOsHn`, `paper_abstract:iaWyRYthFf`)—moves toward tree construction, semantic acceptance, draft-policy mismatch correction, and cost-aware verification. Reported speedups such as 1.8x–4.5x for SpecBranch and 2.81x/5.07x for FLy on 70B/405B are strong but not universal: they depend on draft quality, acceptance rates, temperature, verifier cost, and hardware scheduling.

Reasoning-specific efficiency is more subtle because output length is both a cost and a behavior. GFPO is summarized as reducing response length inflation in LLM reasoning without sacrificing accuracy. FastGRPO / QuRL (`paper_abstract:eG0bpCwdKn`, `paper_abstract:quBjNSJMrC`, `paper_abstract:zuGt6TYYtS`) appear as training/rollout acceleration for reasoning systems, with the source pack reporting 2.35x–2.72x end-to-end FastGRPO speedups. The implication is that reasoning efficiency is not just “shorter chain of thought”; it is a policy objective over accuracy, length, uncertainty, and verification cost.

The field-level interpretation is that test-time compute is becoming an online control problem. Systems must estimate when a request needs a larger model, a deeper tree, more retrieval, more self-consistency, or more tokens. But that also raises auditability concerns: latent or compressed reasoning may reduce cost while making it harder to inspect why a model answered as it did. The source reconciliation explicitly warns that hidden reasoning compression and KV rewriting can reduce interpretability.

### 3. Sparse and alternative sequence architectures: efficiency with guarantees and kernels

Sparse and linear attention are represented not as a single replacement for transformers but as a spectrum of approximation, memory, and kernel strategies. Race Attention (`speech_transcript:1e58e66032dae2787d7a5270:segment:00000`) is summarized as using randomized differentiable sketching for linear time and memory attention in long-sequence training and inference. Its associated cluster (`paper_abstract:N4jJQvQSiN`, `paper_abstract:PSaJZktut7`, `paper_abstract:RR8Lh8RHgA`) includes FlexLinearAttention and theoretical work on subquadratic attention. The reported scaling to 12M GPU tokens and 75M CPU tokens is a signal that attention work is pushing beyond small synthetic settings.

MoM: Linear Sequence Modeling with Mixture-of-Memories (`paper_abstract:3PdOq8Rgue`) provides an architectural variant: maintain linear complexity while improving memory capacity and recall. Log-Linear Attention, ParaRNN, and Sequential Parallel Duality in Prefix Scannable Models (`paper_abstract:mOJgZWkXKW`, `paper_abstract:mX8b64iUaa`, `paper_abstract:tuLF84azND`) sit in the same conceptual region: replacing or augmenting attention with sequence mechanisms that scan, summarize, or route memory more efficiently.

The strongest deployment-oriented claim comes from verified or structured sparsity. vAttention (`paper_abstract:zzTDulLys0`) is summarized as offering user-specified approximation guarantees and 10x–20x sparsity in long-generation settings. SeerAttention-R and sparse attention adaptation (`paper_abstract:c5BOcHM6J8`, plus kernel/compiler-related ids `paper_abstract:Jb1WkNSfUB`, `paper_abstract:ZfCCwJ4Wcs`, `paper_abstract:bMi5ssfPoM`, `paper_abstract:igZItUbY6n`, `paper_abstract:nWaZTH1JMx`, `paper_abstract:xu1XwVZtDi`) connect sparsity to decoding kernels, with the source summary reporting a TileLang sparse decoding kernel up to 9x faster than FlashAttention-3 at 90% sparsity.

The limitation is that sparse attention only becomes real efficiency when the mask, memory access pattern, and hardware kernel align. A sparse pattern that reduces theoretical FLOPs can underperform if it causes irregular memory access or poor utilization. Conversely, a verified approximation may be more valuable than an aggressive unverified sparsifier because it lets a serving system reason about quality loss. The field interpretation is that attention research is becoming more systems-aware: the winner is not the asymptotically cleanest mechanism, but the one with usable kernels, quality guarantees, and robustness under long-generation workloads.

### 4. MoE: sparse active compute meets routing, memory, and safety constraints

Mixture-of-Experts appears as both a promise and a burden. The architectural promise is sparse activation: activate only a subset of experts and achieve higher capacity per active FLOP. The operational burden is that experts must be resident, routed, balanced, cached, offloaded, and monitored. The MoE workshop segment (`speech_transcript:2182f1fd993aec89af6c1161:segment:00125`, timestamp 18672.895–18852.135, workshop `ICLR.cc/2026/Workshop/Trustworthy_AI`) explains MoE architecture and inference efficiency relative to standard transformers, but the broader paper evidence emphasizes that efficiency is conditional.

Not All Models Suit Expert Offloading (`paper_abstract:2XMAUP74ig`) is central because it studies **local routing consistency**. Expert offloading is attractive only if recent or nearby tokens tend to reuse the same experts; otherwise expert movement overwhelms the sparse-compute benefit. This reframes MoE serving as a locality problem, not just a routing-accuracy problem.

Capacity-Aware Inference, Libra, and SERE (`paper_abstract:98IxaUQtMY`, `paper_abstract:KzTJ1raEgB`, `paper_abstract:LuYFpySWA2`, `paper_abstract:MSHPrMpIHZ`, `paper_abstract:WhxNwgGkAS`) address load balance, stragglers, batch decoding, and communication. KBVQ-MoE, Mixture-of-Experts Can Surpass Dense LLMs Under Strictly Equal Resource, and MoE Scaling Laws (`paper_abstract:JYwGNKfPPp`, `paper_abstract:oIdzliJAeA`, `paper_abstract:ukGxWd2aDG`, `paper_abstract:veFs5UfYq9`, `paper_abstract:7r2lkhDGUj`) situate MoE in equal-resource comparison and quantization/scaling questions. LD-MoLE adds a parameter-efficient adaptation angle by routing among LoRA experts rather than full dense pathways.

The key tension is cache affinity versus global load balance. Routing consistency helps expert caching and offloading; load balancing may push tokens away from their preferred experts to avoid stragglers. Safety and privacy add another layer: Fewer Weights, More Problems, SHE-LoRA, and SafeMoE-related work (`paper_abstract:PWChrnrw7Z`, `paper_abstract:W1x9AzkSnU`, `paper_abstract:YRwe9fP7j5`, `paper_abstract:v5Yl9V8rJs`) suggest that sparse routing can interact with safety routing drift, federated constraints, or adaptation behavior. The field-level message is clear: MoE efficiency is a serving-system property, not a parameter-count property.

### 5. Compression and low precision: from smaller weights to hardware-aware selectivity

Compression work in the pack is broad: layer pruning, structured sparsity, tensor decomposition, quantization, low-rank adaptation, and binary-coded formats. Reassessing Layer Pruning in LLMs (`paper_abstract:04Tfwy3LLC`) supports the view that simple layer removal plus limited fine-tuning can outperform more complex baselines in some regimes. MaskPro (`paper_abstract:0R06BghLJX`) targets strict N:M sparsity in LLMs with linear-space probabilistic learning. LeSTD (`paper_abstract:0oHaazjMUX`) uses learning-based sparse tensor decomposition to overcome dense-core bottlenecks.

Elsa / The Unseen Frontier (`paper_abstract:ek6dQSumYx`) provides one of the strongest headline compression examples: the source pack reports up to 90% sparsity, 3.98x inference speedup, and 7.80x memory compression. But the broader evidence warns that sparsity must map to hardware and preserve critical structure. Sparse weights that are not supported by kernels may not reduce wall-clock latency; pruning that removes rare but important circuits may degrade reasoning, calibration, or safety behavior.

Low precision shows the same duality. AnyBCKL (`speech_transcript:046e55c473cbd3ebb891dfa0:segment:00000`) is hardware-efficient binary coded quantization for multi-precision LLMs using specialized kernels and bitplane operations. Metis, Micro-Rotated-GPTQ, MicroMix, and Bridging the Gap Between Promise and Performance for Microscaling FP4 Quantization (`paper_abstract:I2ZrCi5O84`, `paper_abstract:P5OKoZdwlB`, `paper_abstract:7axclBCYul`, `paper_abstract:zCBGe9AqJZ`) show the hardware-format frontier, including FP4/FP8 and Blackwell-oriented acceleration.

The cautionary anchor is Is Finer Better? The Limits of Microscaling Formats in Large Language Models (`paper_abstract:3jDSqfTSrn`), which identifies anomalies where smaller block sizes can degrade performance and proposes an FP8 unsigned E5M3 format. Why Low-Precision Transformer Training Fails (`paper_abstract:0jHyEKHDyx`) reinforces that low precision is a training-dynamics problem, not only a representation problem. The field interpretation is that compression is becoming **selective**: protect outliers, sensitive layers, safety-relevant components, expert routers, and reasoning-critical paths while compressing the rest in hardware-supported ways.

### 6. Multimodal, diffusion, and video efficiency: structure preservation is the bottleneck

Efficiency in multimodal and generative systems differs from text-only inference because tokens carry spatial, temporal, and perceptual structure. AGI (`speech_transcript:2f2089a619596c2984cb0eeb:segment:00000`) is a strong example: it shifts vision processing offline and compresses tokens for vision-language reranking, reporting 53x speedup with minimal accuracy loss. The important design principle is offline/online separation: precompute stable visual features where possible and spend online compute on discriminative reranking.

FOCUS, FlashVID, SURGE, IVC-Prune, Nüwa, PPE, and related visual token compression papers (`paper_abstract:1OQKqLFcbB`, `paper_abstract:H6rDX4w6Al`, `paper_abstract:MUjdNcfNPv`, `paper_abstract:rCFPSIjqMf`, `paper_abstract:46LbXtFgBm`, `paper_abstract:C9yclwdquU`, `paper_abstract:OV0AoK7QEr`, `paper_abstract:gxNTP2eER3`, `paper_abstract:i36E5Ezm0H`) support token/frame selection and spatially aware compression. The source reconciliation emphasizes that visual compression must preserve spatial anchors, OCR/layout cues, temporal continuity, and grounding—not merely semantic salience.

Diffusion and video acceleration form a large but unsettled cluster. BLADE, BWCache, PreciseCache, RAPID3, SLA, Pyramid Patchification Flow, LongLive, and MotionStream (`paper_abstract:2uNlM353RI`, `paper_abstract:5bJZtzTFYy`, `paper_abstract:DjfRkr82jn`, `paper_abstract:O9J20MsmRl`, `paper_abstract:eD8IPvNoZB`, `paper_abstract:hRfJjmsibX`, `paper_abstract:sQ0g6EkpF7`, `paper_abstract:uXmbrTlko7`, `paper_abstract:nCAODkpsPJ`, `paper_abstract:v1DKz5Vxr7`) use caching, sparse/linear attention, patchification, RL acceleration policies, and streaming techniques.

The strongest caveat is ParallelBench (`paper_abstract:OsZr5T7Cd0`), which warns that parallel decoding can degrade quality when token dependencies are ignored. This matters beyond diffusion-language models: any method that assumes independent or weakly dependent updates risks breaking temporal coherence, object persistence, or causal ordering. The field interpretation is that generative acceleration is not just fewer steps; it is dependency-aware scheduling.

### 7. Training, serving, and kernels: speedups live or die below the algorithm

Training and serving systems evidence reinforces the core thesis that algorithmic savings are insufficient without communication and memory design. DES-LOC (`paper_abstract:6N2qFixxYZ`) proposes desynchronized low-communication adaptive optimizers for foundation models and is reported as reducing communication by 170x relative to DDP. DeMo and LEGACY (`paper_abstract:5yPP238v4c`, `paper_abstract:DsBYEO3B8O`, `paper_abstract:U9oewpa7cn`) extend the communication-efficient training cluster, with DeMo reported as using 85x less data per GPU.

Out of the Memory Barrier (`paper_abstract:dSa3ImCQr7`) is summarized as enabling Qwen2.5-7B at 4M-token context on one H200. That is a systems result in the strongest sense: memory, activation management, optimizer state, and context handling matter as much as the model architecture. Efficient Resource-Constrained Training of Transformers via Subspace Optimization (`paper_abstract:0nvQ5kHXf4`) similarly frames transformer training under memory and compute constraints, using Weight-Activation Subspace Iteration for on-device learning.

Compiler and kernel systems—CUDA-L1, DASH, Kevin, SeerAttention-R-related kernels (`paper_abstract:Jb1WkNSfUB`, `paper_abstract:ZfCCwJ4Wcs`, `paper_abstract:bMi5ssfPoM`, `paper_abstract:igZItUbY6n`, `paper_abstract:nWaZTH1JMx`, `paper_abstract:xu1XwVZtDi`)—are where many theoretical or algorithmic gains become real. The same applies to Cascadia and DualMap (`paper_abstract:wkrWbrHTJQ`, `paper_abstract:zCadrJ32Xn`), which are summarized as serving-level optimization with up to 4x tighter latency SLOs / 5x throughput for Cascadia and up to 2.25x effective request capacity for DualMap.

The field interpretation is that efficiency reporting must include memory bandwidth, communication volume, kernel support, batching, SLOs, and hardware. A method that reduces FLOPs but increases irregular memory access may lose in production. A method that reports a kernel speedup may fail under mixed request lengths or batch sizes. This is why the source pack’s reconciliation repeatedly insists on multidimensional evaluation.

## Slide Brief

- **Slide seed 1 — “Efficiency is now adaptive resource governance.”**
Show a stack: tokens, KV entries, layers, experts, precision, model routes, reasoning steps, visual frames. Thesis: efficient systems choose what to spend per input, not just shrink models globally.

- **Slide seed 2 — “KV cache is the new systems battleground.”**
Anchor with Draft-based Approximate Inference (`paper_abstract:0vbYakkECY`), FusedKV (`paper_abstract:4pivvEJiCl`), FreeKV (`paper_abstract:wXAn7orB1H`), vCache transcripts, and Continuum TTL. Emphasize retain/retrieve/compress/verify.

- **Slide seed 3 — “MoE and sparse attention expose the hardware reality.”**
Use local routing consistency (`paper_abstract:2XMAUP74ig`), RACE Attention, vAttention, and SeerAttention-R. Message: sparse compute only helps when routing, kernels, memory locality, and load balance cooperate.

- **Slide seed 4 — “Low precision and compression need selectivity.”**
Contrast Elsa/MaskPro/LeSTD/AnyBCKL with microscaling limits (`paper_abstract:3jDSqfTSrn`) and low-precision failure analysis (`paper_abstract:0jHyEKHDyx`).

- **Slide seed 5 — “Evaluation must move from speedup to Pareto frontier.”**
Report quality, latency, TTFT/TPOT, throughput, memory, energy, dollar cost, hardware utilization, robustness, calibration, safety, and workload regime.

## References And Sources

- **Research metadata**
- Topic: Efficient AI systems, architectures, and inference
- Topic id: `09_efficiency_systems_architectures`
- Research id: `iclr2026-live-production:09_efficiency_systems_architectures:d082d866412b`
- Research path: `analysis/provenance/query_plans/09_efficiency_systems_architectures.json`
- Topic reconciliation markdown: `analysis/topic_reconciliations/09_efficiency_systems_architectures.md`
- Paper summary path: `analysis/exhaustive_summaries/09_efficiency_systems_architectures__papers.md`
- Transcript summary path: `analysis/exhaustive_summaries/09_efficiency_systems_architectures__transcripts.md`
- Full-read topic path: `storage/extractions/iclr2026-live-production/llm-full-read/by-topic/09_efficiency_systems_architectures.json`
- Full-read receipt: `storage/workflow-runs/iclr2026-live-production/14A-llm-full-read-extraction-receipt.json`
- Full-read evidence: 2,179 topic units; 1,067 paper abstracts and 1,112 transcript segments.

- **Core KV/cache and long-context papers**
- Draft-based Approximate Inference for LLMs — `paper_abstract:0vbYakkECY`, `https://openreview.net/forum?id=0vbYakkECY`
- Reconstructing KV Caches with Cross-Layer Fusion for Enhanced Transformers — `paper_abstract:4pivvEJiCl`, `https://openreview.net/forum?id=4pivvEJiCl`
- FreeKV: Boosting KV Cache Retrieval for Efficient LLM Inference — `paper_abstract:wXAn7orB1H`
- Out of the Memory Barrier — `paper_abstract:dSa3ImCQr7`
- Cascadia — `paper_abstract:wkrWbrHTJQ`
- DualMap — `paper_abstract:zCadrJ32Xn`
- Continuum / KV cache TTL deep-dive source — `storage/workshops/papers/iclr-cc_2026_workshop_lla/sVzK0LC9pn.pdf`

- **Sparse, linear, and verified attention**
- MoM: Linear Sequence Modeling with Mixture-of-Memories — `paper_abstract:3PdOq8Rgue`, `https://openreview.net/forum?id=3PdOq8Rgue`
- FlexLinearAttention / RACE Attention / Subquadratic Algorithms and Hardness for Attention — `paper_abstract:N4jJQvQSiN`, `paper_abstract:PSaJZktut7`, `paper_abstract:RR8Lh8RHgA`
- vAttention: Verified Sparse Attention via Sampling — `paper_abstract:zzTDulLys0`
- SeerAttention-R / sparse attention adaptation cluster — `paper_abstract:c5BOcHM6J8`
- Log-Linear Attention / ParaRNN / Sequential Parallel Duality in Prefix Scannable Models — `paper_abstract:mOJgZWkXKW`, `paper_abstract:mX8b64iUaa`, `paper_abstract:tuLF84azND`

- **MoE and routing**
- Not All Models Suit Expert Offloading: On Local Routing Consistency of Mixture-of-Expert Models — `paper_abstract:2XMAUP74ig`, `https://openreview.net/forum?id=2XMAUP74ig`
- Capacity-Aware Inference / Libra / SERE — `paper_abstract:98IxaUQtMY`, `paper_abstract:KzTJ1raEgB`, `paper_abstract:LuYFpySWA2`, `paper_abstract:MSHPrMpIHZ`, `paper_abstract:WhxNwgGkAS`
- KBVQ-MoE / equal-resource MoE / MoE scaling laws — `paper_abstract:JYwGNKfPPp`, `paper_abstract:oIdzliJAeA`, `paper_abstract:ukGxWd2aDG`, `paper_abstract:veFs5UfYq9`, `paper_abstract:7r2lkhDGUj`
- Fewer Weights, More Problems / SHE-LoRA / SafeMoE — `paper_abstract:PWChrnrw7Z`, `paper_abstract:W1x9AzkSnU`, `paper_abstract:YRwe9fP7j5`, `paper_abstract:v5Yl9V8rJs`

- **Compression, pruning, sparsity, and low precision**
- Reassessing Layer Pruning in LLMs: New Insights and Methods — `paper_abstract:04Tfwy3LLC`, `https://openreview.net/forum?id=04Tfwy3LLC`
- MaskPro: Linear-Space Probabilistic Learning for Strict (N:M)-Sparsity on LLMs — `paper_abstract:0R06BghLJX`, `https://openreview.net/forum?id=0R06BghLJX`
- LeSTD: LLM Compression via Learning-based Sparse Tensor Decomposition — `paper_abstract:0oHaazjMUX`, `https://openreview.net/forum?id=0oHaazjMUX`
- Elsa / The Unseen Frontier: Pushing the Limits of LLM Sparsity with Surrogate-Free ADMM — `paper_abstract:ek6dQSumYx`
- Is Finer Better? The Limits of Microscaling Formats in Large Language Models — `paper_abstract:3jDSqfTSrn`, `https://openreview.net/forum?id=3jDSqfTSrn`
- Why Low-Precision Transformer Training Fails — `paper_abstract:0jHyEKHDyx`
- Metis / Micro-Rotated-GPTQ / MicroMix / FP4 microscaling cluster — `paper_abstract:I2ZrCi5O84`, `paper_abstract:P5OKoZdwlB`, `paper_abstract:7axclBCYul`, `paper_abstract:zCBGe9AqJZ`
- UniQL: Unified Quantization and Low-rank Compression for Adaptive Edge LLMs — `paper_abstract:iOGu4wtDTF`

- **Adaptive inference, reasoning, and speculation**
- Adaptive Thinking / Sonata — `paper_abstract:2i6Rp0gCq6`
- Delethink — `paper_abstract:3As6AQ9ELI`
- FLy / SpecBranch / Speculative Speculative Decoding — `paper_abstract:BrnlCSqO6n`, `paper_abstract:JjoTg34YiU`, `paper_abstract:aL1Wnml9Ef`
- Bridging Draft Policy Misalignment: Group Tree Optimization for Speculative Decoding / CAST / GTO — `paper_abstract:dwPdYFqVWO`, `paper_abstract:gpsczXOsHn`, `paper_abstract:iaWyRYthFf`
- FastGRPO / QuRL — `paper_abstract:eG0bpCwdKn`, `paper_abstract:quBjNSJMrC`, `paper_abstract:zuGt6TYYtS`
- Plan-and-Budget local source — `cache/acquisition-downloads/paper_pdf/iclr-calendar/10008460_d8tw22v-679a866d3ce7.pdf`

- **Diffusion, video, and multimodal efficiency**
- BLADE / BWCache / PreciseCache — `paper_abstract:2uNlM353RI`, `paper_abstract:5bJZtzTFYy`, `paper_abstract:DjfRkr82jn`, `paper_abstract:O9J20MsmRl`
- Pyramid Patchification Flow / RAPID3 / SLA — `paper_abstract:eD8IPvNoZB`, `paper_abstract:hRfJjmsibX`, `paper_abstract:sQ0g6EkpF7`, `paper_abstract:uXmbrTlko7`
- DPad / Fast-dLLM / Fast-dLLM v2 — `paper_abstract:0yOsSMU1eY`, `paper_abstract:1NZ3DHF9nT`, `paper_abstract:3Z3Is6hnOT`
- ParallelBench — `paper_abstract:OsZr5T7Cd0`
- LongLive / MotionStream — `paper_abstract:nCAODkpsPJ`, `paper_abstract:v1DKz5Vxr7`
- FOCUS / FlashVID / SURGE — `paper_abstract:1OQKqLFcbB`, `paper_abstract:H6rDX4w6Al`, `paper_abstract:MUjdNcfNPv`
- IVC-Prune / Nüwa / PPE — `paper_abstract:46LbXtFgBm`, `paper_abstract:C9yclwdquU`, `paper_abstract:OV0AoK7QEr`
- StreamingVLM: Real-Time Understanding for Infinite Video Streams — `paper_abstract:gVbPWbA97s`

- **Training, distributed systems, kernels, and data efficiency**
- Efficient Resource-Constrained Training of Transformers via Subspace Optimization — `paper_abstract:0nvQ5kHXf4`, `https://openreview.net/forum?id=0nvQ5kHXf4`
- DES-LOC: Desynced Low Communication Adaptive Optimizers for Foundation Models — `paper_abstract:6N2qFixxYZ`, `https://openreview.net/forum?id=6N2qFixxYZ`
- DeMo / LEGACY — `paper_abstract:5yPP238v4c`, `paper_abstract:DsBYEO3B8O`, `paper_abstract:U9oewpa7cn`
- CUDA-L1 / DASH / Kevin — `paper_abstract:Jb1WkNSfUB`, `paper_abstract:ZfCCwJ4Wcs`, `paper_abstract:bMi5ssfPoM`, `paper_abstract:igZItUbY6n`, `paper_abstract:nWaZTH1JMx`, `paper_abstract:xu1XwVZtDi`
- CPQS-Tuning / DATAMASK — `paper_abstract:d57KvqmcBA`, `paper_abstract:fs2uDib85s`, `paper_abstract:yKUbw7q1IA`

- **Transcript anchors**
- AnyBCKL — `speech_transcript:046e55c473cbd3ebb891dfa0:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10008972/slideslive_audio/raw.mp3`
- Universal Model Routing — `speech_transcript:0dfaa580e31ae56782ed35d8:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10007775/slideslive_audio/raw.mp3`
- vCache — `speech_transcript:127ac731b2883e851b3030bf:segment:00000`, `speech_transcript:127ac731b2883e851b3030bf:segment:00001`, path `cache/acquisition-downloads/media_asset/poster-10006471/slideslive_audio/raw.mp3`
- LD-MoLE — `speech_transcript:1c6025f1989352f2c5d05d71:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10011554/slideslive_audio/raw.mp3`
- Race Attention — `speech_transcript:1e58e66032dae2787d7a5270:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10009492/slideslive_audio/raw.mp3`
- MoE workshop segment — `speech_transcript:2182f1fd993aec89af6c1161:segment:00125`, timestamp 18672.895–18852.135, workshop `ICLR.cc/2026/Workshop/Trustworthy_AI`
- GFPO — `speech_transcript:28a6b0195b9adbd353be9468:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10009238/slideslive_audio/raw.mp3`
- AGI — `speech_transcript:2f2089a619596c2984cb0eeb:segment:00000`, path `cache/acquisition-downloads/media_asset/poster-10009214/slideslive_audio/raw.mp3`

- **Deep-dive analysis documents**
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd01_under_realistic_long_co__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd01_under_realistic_long_co__heuristic.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd02_how_should_inference_sy__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd02_how_should_inference_sy__heuristic.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd03_what_makes_moe_models_p__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd03_what_makes_moe_models_p__heuristic.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd04_which_selective_compres__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd04_which_selective_compres__heuristic.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd05_when_do_diffusion_video__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd05_when_do_diffusion_video__heuristic.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd06_what_evaluation_and_rep__global.md`
- `analysis/deep_dive_topics/09_efficiency_systems_architectu__dd06_what_evaluation_and_rep__heuristic.md`

## Cross-References

- **Long-context and agentic memory systems** — visible through dd01 long-context/agentic memory deep dives and Continuum / KV-cache TTL evidence.
- **Adaptive inference and test-time compute** — visible through dd02 and papers/talks on Sonata, Delethink, GFPO, Plan-and-Budget, speculative decoding, and Universal Model Routing.
- **Mixture-of-Experts and trustworthy routing** — connected to dd03 MoE, the Trustworthy AI workshop segment `ICLR.cc/2026/Workshop/Trustworthy_AI`, SafeMoE-related evidence, and local routing consistency.
- **Selective compression and low-precision robustness** — connected to dd04 selective compression, MaskPro, Elsa, AnyBCKL, microscaling limits, and low-precision failure analysis.
- **Diffusion/video acceleration and dependency preservation** — connected to dd05 diffusion/video and ParallelBench.
- **Evaluation and reporting standards for efficient AI** — connected to dd06 evaluation/reporting and the recurring TTFT/TPOT, memory, energy, hardware, robustness, and quality caveats.
- **MemAgent / memory ordering** — visible in the deep-dive source path `storage/workshops/talk-media/MemAgent/embedded-audio/talk_media_001_88ba843176-raw.mp3`, especially the cited point that “chunk ordering is a central and previously unexplored design dimension…”

## Recommendations

- **For follow-up reading, start with KV and adaptive inference.** Read Draft-based Approximate Inference (`paper_abstract:0vbYakkECY`), FusedKV (`paper_abstract:4pivvEJiCl`), FreeKV (`paper_abstract:wXAn7orB1H`), vCache transcript segments, and the Continuum TTL source before moving to more specialized compression or MoE papers.

- **For a deck, emphasize “adaptive full-stack co-design.”** Avoid a slide that lists independent speedups. Instead, organize by resource: memory/KV, tokens, experts, reasoning steps, precision, visual frames, and communication.

- **Treat all speedups as regime-dependent.** When presenting numbers such as 75% latency reduction, 50% KV memory reduction, 13x KV retrieval speedup, 53x AGI speedup, 170x communication reduction, or 9x sparse decoding kernel speedup, pair each with the relevant workload or caveat.

- **For product teams, prioritize cache and routing instrumentation.** Production inference systems should log context length, KV residency, cache hit reliability, batch shape, TTFT/TPOT, model route, expert route, verifier cost, and quality deltas. Without these, adaptive methods cannot be safely governed.

- **For model teams, design compression around protected structure.** Low-bit formats, pruning, and sparsity should protect outliers, critical layers, router behavior, safety-relevant components, and rare-evidence pathways. Hardware support should be part of method selection, not a post-hoc optimization.

- **For multimodal products, validate structure-preserving compression.** Visual token/frame pruning should be tested on OCR/layout, spatial grounding, temporal continuity, and rare-object retention, not only aggregate VQA or retrieval metrics.

- **For research reviewers, ask for Pareto evidence.** Strong efficiency papers should report quality, latency, throughput, memory, hardware, energy or cost when available, batch/request assumptions, degradation modes, and comparison baselines.

## Questions For Further Investigation

- Which KV-cache policies dominate under mixed workloads combining chat, retrieval, long-generation, and agentic tool-use pauses?

- Can verified cache and sparse attention methods such as vCache and vAttention be composed with speculative decoding without compounding error guarantees?

- What are the best evaluation protocols for rare-evidence loss under KV eviction, retrieval, quantization, or prompt compression?

- Which MoE models have enough local routing consistency to benefit from expert offloading, and how stable is that consistency under fine-tuning or safety alignment?

- How should systems jointly optimize cache locality and MoE load balance when those objectives conflict?

- Which low-precision anomalies from microscaling formats appear during training, during inference, or only under particular kernels and hardware generations?

- How should reasoning-efficiency methods report interpretability loss when they shorten, hide, or compress intermediate reasoning?

- Can diffusion/video acceleration methods provide dependency-aware guarantees comparable to verified sparse attention, or will evaluation remain benchmark-specific?

- What production-level benchmarks would fairly compare TTFT, TPOT, throughput, memory pressure, energy, dollar cost, and quality across KV, MoE, speculation, and quantization systems?

- The displayed current narrative chunks include several off-topic poster starts; a useful verification step would be to audit whether any relevant efficiency papers were underrepresented by the deterministic chunk selection despite appearing in the full-read evidence.
