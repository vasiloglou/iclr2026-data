# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_efficient-ai-becomes-adaptive-systems-desi
**DIALOGUE:**
- **Iapetus:** So when someone says 'efficient AI,' I picture a smaller model. Lighter, cheaper, done.
- **Erinome:** That's the instinct everyone walks in with. But the through-line of this whole deck — and you can see it in something like the Draft-based Approximate Inference work — is that efficiency stopped being about shrinking.
- **Iapetus:** Then what is it about?
- **Erinome:** Adaptive systems design. You stop asking 'how small is the model' and start asking 'how do I spend compute, per request, on the fly.'
- **Iapetus:** Ah, so it's less diet plan, more dynamic budgeting.
- **Erinome:** The model's the same size — the intelligence is in deciding where the effort goes.
- **Iapetus:** Okay, that reframes everything I expected to hear today.
- **Erinome:** It's the lens for the next twenty-five slides. Hold onto it.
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
- **Iapetus:** Okay, 'per-request compute allocation.' Make that concrete for me.
- **Erinome:** Picture a stack of dials: tokens, the KV cache, layers, experts, routes, reasoning steps. Each request walks up to a gate, and the gate decides which dials get real compute.
- **Iapetus:** So a trivial question doesn't get the full machinery?
- **Erinome:** Right. 'What's two plus two' shouldn't fire up deep reasoning and every expert. A hard proof might get all of it.
- **Iapetus:** It's like a hospital triage — not everyone gets the full battery of tests.
- **Erinome:** That's the analogy I'd use. The gate is the triage nurse, and it's looking at every resource axis at once.
- **Iapetus:** And the Draft-based idea is part of that gate.
- **Erinome:** It feeds the decision — a cheap forecast of what this request will actually need.
### [SLIDE 4] sl_03_the-kv-cache-became-a-first-class-object-t
**DIALOGUE:**
- **Iapetus:** Quick refresher — the KV cache is the model's short-term memory of the conversation, right?
- **Erinome:** Every token it's seen, stored so it doesn't recompute. And it used to be invisible plumbing. Now it's something you actively govern.
- **Iapetus:** Govern how?
- **Erinome:** The draft model looks ahead and drives two calls: which cache entries to drop, and how aggressively to compress the prompt — all against a retained-quality budget.
- **Iapetus:** So it's deciding what's safe to forget.
- **Erinome:** That's the move. Like a note-taker who knows which lines they can skip without losing the meeting.
- **Iapetus:** And the budget keeps it honest.
- **Erinome:** Right — drop too much and quality cracks, so the budget is the guardrail.
### [SLIDE 5] sl_04_routing-and-test-time-expert-rewiring-exte
**DIALOGUE:**
- **Iapetus:** So far we've governed memory. What else can we route?
- **Erinome:** The model itself. Cascadia does two-level routing: an outer cascade picks which model handles a request, and an inner mixture-of-experts router gets re-tuned at test time.
- **Iapetus:** Wait — re-tuned while it's running?
- **Erinome:** Yes. The expert routing isn't frozen at training. It adapts to the actual traffic.
- **Iapetus:** It's like a call center that reassigns who answers based on who's calling that hour.
- **Erinome:** And critically, it's co-designed with the serving stack — routing decisions know what the hardware can do.
- **Iapetus:** So routing isn't an afterthought bolted on top.
- **Erinome:** It's part of the allocation gate now — same philosophy, bigger lever.
### [SLIDE 6] sl_05_saving-compute-is-safe-only-where-marginal
**DIALOGUE:**
- **Iapetus:** Here's my worry — if we keep cutting, where do we stop?
- **Erinome:** Good instinct, and Adaptive Thinking — Sonata — maps exactly that. It plots methods on a 'safe to save' versus 'damaging to save' axis.
- **Iapetus:** So some savings are basically free and others are dangerous?
- **Erinome:** Right. Saving compute is only safe where the marginal value of that compute is low. Cut where the work was barely helping — fine. Cut where it was doing the heavy lifting — you break the answer.
- **Iapetus:** Like trimming a budget — skip the daily latte, don't skip rent.
- **Erinome:** Exactly that. And the trick is knowing which line item you're touching.
- **Iapetus:** So the map tells you which structure each method must protect.
- **Erinome:** That's the whole point — protect the high-value structure, trim the rest.
### [SLIDE 7] sl_06_why-long-context-makes-the-kv-cache-the-bi
**DIALOGUE:**
- **Iapetus:** Why does the KV cache keep coming back as the villain?
- **Erinome:** Because of long context. Work like Reconstructing KV Caches with Cross-Layer Fusion shows the cache memory growing with every token while latency climbs alongside it.
- **Iapetus:** So the longer the conversation, the heavier the memory it's dragging.
- **Erinome:** And there's an eviction-risk region — if you evict to save memory, you can lose rare evidence buried deep in the context.
- **Iapetus:** Like cleaning your desk and tossing the one receipt you actually needed.
- **Erinome:** That's the danger precisely. The rare, load-bearing fact is the easiest one to throw away.
- **Iapetus:** So the cache is the binding constraint — the thing everything else bumps into.
- **Erinome:** Right, which is why the next few slides are all about taming it.
### [SLIDE 8] sl_07_retrieve-and-compress-making-the-cache-che
**DIALOGUE:**
- **Iapetus:** Okay, so how do we tame it without losing that receipt?
- **Erinome:** First strategy: make the cache cheap to move. FreeKV builds a tiered pipeline — speculative retrieval, a hybrid CPU/GPU layout, then transform coding and quantization.
- **Iapetus:** Slow down — hybrid CPU/GPU layout?
- **Erinome:** Keep the hot, frequently-used cache on the fast GPU, push the cold stuff to cheaper CPU memory, and fetch it back when needed.
- **Iapetus:** So it's like keeping today's files on your desk and the archive in the basement.
- **Erinome:** And the quantization step shrinks each entry so moving it costs less.
- **Iapetus:** Speculative retrieval meaning — guess what you'll need before you need it?
- **Erinome:** Right, prefetch the likely entries so you're not waiting on the basement.
### [SLIDE 9] sl_08_reuse-the-cache-as-memory-not-just-as-a-bu
**DIALOGUE:**
- **Iapetus:** So we've been treating the cache as a buffer — temporary, throwaway.
- **Erinome:** Right, and Log-Augmented Generation flips that. It says: don't discard the cache, store it as retrievable memory you can come back to.
- **Iapetus:** Reuse the actual computed state instead of recomputing it?
- **Erinome:** The KV state flows into a memory store, with positional re-encoding so it slots into a new context correctly.
- **Iapetus:** Why does the re-encoding matter?
- **Erinome:** Because cached state knows its old position. Drop it into a new conversation and the positions are wrong unless you re-encode.
- **Iapetus:** So it's like saving your work so tomorrow you don't start from scratch — and even streaming video reuses it.
- **Erinome:** Yes, it branches into log-augmented reasoning and streaming video. The cache becomes durable memory.
### [SLIDE 10] sl_09_million-token-training-puts-cache-growth-o
**DIALOGUE:**
- **Iapetus:** We've been talking about inference. Does this haunt training too?
- **Erinome:** It does, and harder. Out of the Memory Barrier pushes context to four million tokens — and at that scale, cache growth lands right on the critical path.
- **Iapetus:** Four million tokens. That's, what, a stack of novels?
- **Erinome:** Several. To hold activation memory flat at that length, they use paged KV, offload tiers, and sparse attention.
- **Iapetus:** Flat — meaning the memory doesn't explode as context grows?
- **Erinome:** Normally memory balloons with length. The trick is keeping it roughly constant.
- **Iapetus:** Paged KV being the same desk-and-basement idea, but for training?
- **Erinome:** Same instinct, scaled up. Page it, tier it, and only attend sparsely so you don't carry everything at once.
### [SLIDE 11] sl_10_or-change-the-architecture-so-the-cache-st
**DIALOGUE:**
- **Iapetus:** What if instead of managing the growing cache, you just... didn't have one that grows?
- **Erinome:** That's the other camp. FlexLinearAttention is a bounded-state architecture — the state stays a fixed size no matter how long the context gets.
- **Iapetus:** So no basement needed because the desk never overflows.
- **Erinome:** Right. But there's a tradeoff. The comparison matrix scores these against retrieve-and-compress on complexity, recall, and stability.
- **Iapetus:** Let me guess — bounded state is cheaper but might forget more.
- **Erinome:** Exactly the tension. Fixed memory means something has to be summarized away, so fine-grained recall can suffer.
- **Iapetus:** So it's two philosophies — manage the mess, or refuse to make one.
- **Erinome:** And which wins depends on whether your task needs sharp recall or steady cost.
### [SLIDE 12] sl_11_test-time-compute-is-an-online-control-pro
**DIALOGUE:**
- **Iapetus:** We keep saying 'decide per request.' Is there a name for that kind of decision-making?
- **Erinome:** Yes — it's a control problem, online. CATS, Conformalized Adaptive Task-Time Scaling, frames a per-request controller that branches into three coupled axes: route, speculate, budget.
- **Iapetus:** Coupled meaning you can't tune one without moving the others?
- **Erinome:** Route harder, you change the speculation payoff, which changes your budget. They're entangled.
- **Iapetus:** And there's a quality check gating all of it?
- **Erinome:** Right — every decision passes through a quality-guarantee gate before it's allowed.
- **Iapetus:** So it's like a thermostat, but for three knobs at once.
- **Erinome:** A multi-variable thermostat that won't let the room get too cold. That's the controller.
### [SLIDE 13] sl_12_speculation-matures-into-cost-aware-policy
**DIALOGUE:**
- **Iapetus:** Speculation keeps coming up. Remind me what it is?
- **Erinome:** A small draft model guesses several tokens ahead, the big model verifies them in one shot. Cheaper, if the guesses are good.
- **Iapetus:** And this slide says speculation grew up?
- **Erinome:** Right. Bridging Draft Policy Misalignment — Group Tree Optimization — compares methods on what they optimize: draft alignment, tree cost, semantic acceptance, and actual reported speedup.
- **Iapetus:** Draft alignment meaning the little model thinks like the big one?
- **Erinome:** If the draft policy is misaligned, its guesses get rejected and you've wasted the work.
- **Iapetus:** So it's like an assistant who finishes your sentences — only useful if they guess right.
- **Erinome:** And the new wave makes that drafting cost-aware and policy-aligned, not just fast.
### [SLIDE 14] sl_13_reasoning-length-becomes-a-budget-you-can
**DIALOGUE:**
- **Iapetus:** Models that 'think longer' — can you actually control how long they think?
- **Erinome:** That's the new claim: reasoning length is a budget you can train and bound. DRPO and ARLCP cut length while tracking what it costs in accuracy.
- **Iapetus:** So they show how much you can trim before answers degrade?
- **Erinome:** Exactly — length reduction plotted against accuracy delta. You see the sweet spot where shorter reasoning barely hurts.
- **Iapetus:** And Delethink?
- **Erinome:** Delethink tackles the scaling side — its compute and memory grow far gentler than standard reasoning as chains get longer.
- **Iapetus:** So instead of letting a model ramble, you give it a word count.
- **Erinome:** A trainable word count, with a known accuracy cost. That's the discipline.
### [SLIDE 15] sl_14_saving-safely-guarantees-not-average-case
**DIALOGUE:**
- **Iapetus:** Most efficiency papers brag about average speedup. Why is that not enough?
- **Erinome:** Because average hides the disasters. CATS makes the case that you want guarantees, not average-case wins. It plots compute saved against guarantee strength.
- **Iapetus:** So fast-on-average might mean occasionally catastrophically wrong?
- **Erinome:** Exactly — and there's a risk zone marked where unguarded saving falls in. Great numbers most days, a quiet failure on the day that matters.
- **Iapetus:** Like a bridge that holds for the average truck.
- **Erinome:** And collapses for the heavy one. Averages are no comfort there.
- **Iapetus:** So conformalized means a real statistical promise?
- **Erinome:** A bounded probability of falling below quality. That's worth more than a flashy mean.
### [SLIDE 16] sl_15_moe-efficiency-is-operational-not-architec
**DIALOGUE:**
- **Iapetus:** Mixture-of-experts is supposed to be cheap — only a few experts fire per token, right?
- **Erinome:** Low active FLOPs, yes. But Capacity-Aware Inference says that promise is a lie in serving. The efficiency is operational, not architectural.
- **Iapetus:** Meaning the FLOP count looks great but the bill doesn't?
- **Erinome:** Right. You still pay across memory, routing, load balance, and communication. The cheap math doesn't survive contact with a real cluster.
- **Iapetus:** So it's like a car rated for amazing mileage that you only get on a closed track.
- **Erinome:** And in city traffic — real load — it guzzles. The map shows that gap explicitly.
- **Iapetus:** So you can't judge MoE on FLOPs alone.
- **Erinome:** You judge it on what it costs to actually serve.
### [SLIDE 17] sl_16_local-routing-consistency-decides-whether
**DIALOGUE:**
- **Iapetus:** One trick is offloading experts to cheaper memory. When does that actually help?
- **Erinome:** Only when routing is locally consistent. 'Not All Models Suit Expert Offloading' shows it: if nearby tokens keep hitting the same experts, offloading pays.
- **Iapetus:** And if they bounce around?
- **Erinome:** Then your cache hit-rate tanks and latency spikes — you're constantly fetching experts you just evicted.
- **Iapetus:** So it's like a kitchen. If every order needs the same three pans, great.
- **Erinome:** But if every dish needs a different exotic pan, you're forever running to storage.
- **Iapetus:** So the model's routing pattern decides whether the trick works at all.
- **Erinome:** Not all models suit it — that's literally the title's warning.
### [SLIDE 18] sl_17_cache-affinity-versus-load-balance-is-the
**DIALOGUE:**
- **Iapetus:** So if I want that cache to stay hot, I'd route tokens to the same few experts. Problem solved?
- **Erinome:** Tempting, but that's the core MoE tension. Cache affinity wants locality — same experts. Load balance wants spread — use them all evenly.
- **Iapetus:** And you can't have both?
- **Erinome:** They pull opposite ways. Favor affinity and a few experts get overloaded — stragglers. Favor balance and your offload cost climbs.
- **Iapetus:** Stragglers being the slow one everyone waits on?
- **Erinome:** Right — the whole batch waits on the busiest expert. Like a checkout line where one register has all the customers.
- **Iapetus:** Open more registers and you spread the crowd — but now staff sit idle.
- **Erinome:** That's the tradeoff in one image. There's no free lunch, just a dial to balance.
### [SLIDE 19] sl_18_scaling-laws-promise-leverage-super-expert
**DIALOGUE:**
- **Iapetus:** Scaling laws say more experts, more capability for the compute. That's the dream, right?
- **Erinome:** It's real leverage — the MoE Scaling Laws work shows the favorable curve. But there's a catch: super experts.
- **Iapetus:** Super experts?
- **Erinome:** A handful of experts the model leans on disproportionately. They carry outsized weight, and that makes the system fragile.
- **Iapetus:** Fragile how — lose one and things break?
- **Erinome:** Prune the wrong one and quality drops hard. So the leverage and the fragility live together.
- **Iapetus:** Like a team where two people secretly do half the work — efficient until one quits.
- **Erinome:** The fix is elbow-based pruning — cut at the curve's elbow, a safe operating point that keeps the load-bearing experts.
### [SLIDE 20] sl_19_low-precision-is-a-hardware-format-problem
**DIALOGUE:**
- **Iapetus:** Low precision — just use fewer bits and everything's faster, surely?
- **Erinome:** That's the myth this corrects. Metis frames low precision as a hardware-format problem, not generic shrinkage. FP4 and microscaling methods only fly if the chip supports that exact format.
- **Iapetus:** So fewer bits on paper doesn't mean faster in silicon?
- **Erinome:** Right. Without kernel support for the format, you get no real acceleration — sometimes you're slower.
- **Iapetus:** It's like having a high-speed rail ticket but no track that gauge.
- **Erinome:** And the matrix lines up each method against its target format, kernel support, and reported speedup.
- **Iapetus:** So the question isn't 'how few bits' but 'which format does my hardware love.'
- **Erinome:** Precisely — match the format to the chip, or the savings are imaginary.
### [SLIDE 21] sl_20_pruning-and-decomposition-only-pay-when-sp
**DIALOGUE:**
- **Iapetus:** Same trap with pruning? Cut weights, get speed?
- **Erinome:** Same trap. Elsa makes the point: pruning and decomposition only pay when the sparsity pattern meets kernels that can exploit it.
- **Iapetus:** So I can delete half the weights and gain nothing?
- **Erinome:** Easily. Unstructured sparsity looks great in a FLOP count but the hardware still slogs through it row by row.
- **Iapetus:** Whereas structured sparsity lines up with what the chip can skip.
- **Erinome:** Right — the map plots methods on structure versus realized speedup, and marks where kernel support gates the gain.
- **Iapetus:** So it's like a discount that only works at one store.
- **Erinome:** And if your hardware isn't that store, the coupon's worthless.
### [SLIDE 22] sl_21_protect-critical-structure-a-few-weights-d
**DIALOGUE:**
- **Iapetus:** When we compress for the edge, do all weights matter equally?
- **Erinome:** Not even close. The When Reasoning Meets Compression work shows a few weights decide most of the quality. So you score each component's sensitivity first.
- **Iapetus:** And protect the sensitive ones from heavy compression?
- **Erinome:** Protect the critical structure, then aggressively quantize and low-rank the rest in one unified pass.
- **Iapetus:** It's the Pareto thing — a small fraction carries most of the value.
- **Erinome:** Right. Crush everything uniformly and you crush the few weights that mattered.
- **Iapetus:** Like load-bearing walls — you can knock out partitions, not those.
- **Erinome:** And that's what makes edge deployment viable without wrecking reasoning.
### [SLIDE 23] sl_22_compression-can-silently-create-quality-an
**DIALOGUE:**
- **Iapetus:** Here's what worries me — can compression break things you don't notice?
- **Erinome:** Yes, and that's the alarm. BA-LoRA shows compression can silently create quality and safety risk — including catastrophic inheritance, where biases get amplified.
- **Iapetus:** Inherited from where?
- **Erinome:** From the base model. Compress carelessly and you can magnify its existing biases instead of preserving behavior.
- **Iapetus:** And 'silent' means the benchmark still looks fine?
- **Erinome:** Exactly the danger. Accuracy holds, but a safety-relevant failure mode creeps in unseen.
- **Iapetus:** Like renovating a house and quietly nicking a gas line.
- **Erinome:** Looks great on the walkthrough. The risk map links each compression op to its failure mode — and the defense that contains it.
### [SLIDE 24] sl_23_generative-acceleration-spans-frames-steps
**DIALOGUE:**
- **Iapetus:** We've been on text. What about image and video generation?
- **Erinome:** Same allocation game, more axes. Generative acceleration spans frames, steps, and quantization — and BLADE-style techniques let them compound.
- **Iapetus:** Compound meaning the speedups multiply?
- **Erinome:** Roughly. Skip redundant frames, cut diffusion steps, quantize the weights — stack them and the gains stack too, with retention rates tracked.
- **Iapetus:** Why frame selection?
- **Erinome:** In video, neighboring frames barely change — you don't regenerate every pixel each time.
- **Iapetus:** Like animators reusing a background and only redrawing the character.
- **Erinome:** Three savings layers — frames, steps, bits — composed into one stack.
### [SLIDE 25] sl_24_token-compression-must-preserve-dependency
**DIALOGUE:**
- **Iapetus:** Compressing tokens to go faster — what could go wrong?
- **Erinome:** Plenty, if you're dependency-blind. ParallelBench shows that drop tokens without respecting structure and quality collapses.
- **Iapetus:** Dependency meaning some tokens lean on others?
- **Erinome:** Right — in diffusion decoding and multimodal inputs, tokens reference each other. Cut a token others depend on and the meaning unravels.
- **Iapetus:** Whereas dependency-aware compression keeps the structure intact?
- **Erinome:** Exactly — it prunes only what nothing else relies on, and quality is retained.
- **Iapetus:** Like editing a paragraph — cut a sentence and a later 'this' points at nothing.
- **Erinome:** That dangling reference is the collapse. Aware compression won't make that cut.
### [SLIDE 26] sl_25_judge-gains-across-quality-hardware-and-sa
**DIALOGUE:**
- **Iapetus:** So how do we judge all these gains without fooling ourselves?
- **Erinome:** On multiple axes at once. Flog puts speedup, communication reduction, rare-cue preservation, and dependency-aware quality on competing axes — a Pareto view.
- **Iapetus:** Competing meaning improving one can cost another?
- **Erinome:** A method might scream on speedup but quietly drop rare cues — the buried evidence we worried about.
- **Iapetus:** So a single speedup number is basically a vanity metric.
- **Erinome:** Right. The Pareto frontier asks what you gave up to get there.
- **Iapetus:** Like judging a car on top speed alone — ignoring safety and mileage.
- **Erinome:** And this ties the whole deck together: gains are only real when you measure across quality, hardware, and safety together.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** That was a lot of ground — and it all kept circling one idea.
- **Erinome:** Spend compute where it matters, guarantee you didn't break anything, and measure on every axis. Allocation, not shrinkage.
- **Iapetus:** For anyone who wants to dig into a specific thread?
- **Erinome:** Every source we touched is on screen, and the full analysis report has the complete set with the details we glossed.
- **Iapetus:** So start wherever your bottleneck is — cache, routing, precision.
- **Erinome:** Thanks for thinking it through with us.
