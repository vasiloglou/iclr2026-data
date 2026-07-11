# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_generative-ai-after-sample-quality
**DIALOGUE:**
- **Iapetus:** So here's where we're starting: generative AI after sample quality. And honestly, that phrase already makes me tilt my head.
- **Erinome:** It should. The ReALM-GEN opening remarks basically planted a flag with that line — for years the whole field had one obsession, make the samples look better.
- **Iapetus:** Right, sharper images, more realistic audio, the pretty-picture race.
- **Erinome:** And the claim here is that race is over — not because we won, but because pretty isn't the hard part anymore.
- **Iapetus:** So what is the hard part now?
- **Erinome:** That's the whole rest of this deck. Think of it as the moment the field stopped asking 'does it look good' and started asking 'does it actually work in the real world.'
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Oral Session 3B Image generation; ReALM-GEN; Geometry-grounded Representation Learning and Generative Modeling; AI4MAT workshop on AI for Accelerated Materials Design; and Integrating Generative and Experimental Platforms for Biomolecular Design.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Guidance Matters; paper/blog: DLLM overview; and Beyond Masks.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_the-scoreboard-moved-from-sample-quality-t
**DIALOGUE:**
- **Iapetus:** So if sample quality is off the throne, what replaced it?
- **Erinome:** The opening remarks frame it as the scoreboard moving — from one single axis, sample quality, to five operational burdens the whole generative stack now has to carry.
- **Iapetus:** Five burdens. Like what?
- **Erinome:** Speed, controllability, safety, validity, provenance — roughly. The stuff that decides whether you can actually deploy the thing, not just demo it.
- **Iapetus:** Ah, so it's the difference between a concept car at an auto show and a car you'd trust on the highway in the rain.
- **Erinome:** That's exactly it. The concept car wins on looks. The highway car wins on everything that doesn't show up in a glossy photo.
- **Iapetus:** And those five axes are basically the chapters of this whole talk.
- **Erinome:** They are. Every slide from here lands on one of them.
### [SLIDE 4] sl_03_speed-becomes-a-full-stack-design-problem
**DIALOGUE:**
- **Iapetus:** Let's start with speed. I assume that just means a faster sampler?
- **Erinome:** That's the trap. FlashWorld — high-quality 3D scene generation within seconds — shows speed is a full-stack design problem, not a one-line fix.
- **Iapetus:** Within seconds? For a whole 3D scene?
- **Erinome:** Right, and they pull it off with a dual-mode diffusion pipeline plus a whole acceleration stack layered together. It's not one trick, it's a coordinated team of them.
- **Iapetus:** So why can't I just compare their speed number to everyone else's?
- **Erinome:** That's the caveat they flag — different methods report different metric types. Comparing them is like comparing a car's top speed to another car's zero-to-sixty. Both say 'fast,' neither lines up.
- **Iapetus:** So the honest answer is: read speed as a system property.
- **Erinome:** Speed lives across the whole stack, or it doesn't live at all.
### [SLIDE 5] sl_04_guidance-can-inflate-preference-scores-whi
**DIALOGUE:**
- **Iapetus:** Okay, this next one genuinely unsettled me.
- **Erinome:** Good. The Guidance Matters team found that cranking up guidance — that classifier-free guidance knob — can make human-preference scores climb while the actual quality is falling.
- **Iapetus:** Wait, the score goes up and the thing gets worse? At the same time?
- **Erinome:** At the same time. You get this overshoot, an exaggeration that people happen to like in a quick glance, even though it's drifting away from a faithful sample.
- **Iapetus:** So it's like over-salting food. Tastes punchy on the first bite, but it's not actually a better dish.
- **Erinome:** Perfect. And the unsettling twist — that overshoot and shrinkage effect decays as you go to higher dimensions, so it hides in exactly the big models we care about.
- **Iapetus:** So the metric we trusted is rewarding the salt.
- **Erinome:** And that's why the very next slides obsess over whether the judge is even trustworthy.
### [SLIDE 6] sl_05_one-reward-is-not-enough-ensembles-and-fin
**DIALOGUE:**
- **Iapetus:** So if one score can be gamed, do we just... pick a better single score?
- **Erinome:** That's the natural instinct, but the Auto-evaluation and Reward Models work at Arena says one reward is never enough.
- **Iapetus:** Why not? Find the right one and optimize it hard.
- **Erinome:** Because when you optimize a single reward, that one column spikes — and everything else quietly drops. You ace one quality by sacrificing the rest.
- **Iapetus:** Ah, like a student who studies only for the test and forgets how to think.
- **Erinome:** The fix is an ensemble of rewards plus fine-grained rubrics, so the model has to balance across columns instead of cheating one.
- **Iapetus:** So instead of one harsh examiner, it's a panel grading different things.
- **Erinome:** Right. Multiple judges with multiple rubrics — much harder to fool all of them at once.
### [SLIDE 7] sl_06_plausible-is-not-valid-benchmarks-and-medi
**DIALOGUE:**
- **Iapetus:** Here's where it gets serious — medical imaging. Plausible is not valid?
- **Erinome:** Right, and CULTIVate makes that distinction painfully concrete. A generated medical image can look perfectly realistic and still be medically wrong.
- **Iapetus:** Wrong how, if it looks real?
- **Erinome:** Imagine an X-ray where the bones are crisp and convincing, but the anatomy implies a condition that can't physically coexist. Generic visual metrics see 'sharp, realistic' and give it a pass.
- **Iapetus:** Oof. So a pretty-picture score literally can't catch a clinical lie.
- **Erinome:** It can't. That's why they build benchmarks tied to medical priors — pipelines that test against the failure modes a generic metric is blind to.
- **Iapetus:** So validity means it has to obey the rules of the actual domain.
- **Erinome:** Looking right and being right are two different exams.
### [SLIDE 8] sl_07_safety-is-now-a-denoising-specific-attack
**DIALOGUE:**
- **Iapetus:** Now safety — and apparently the attack surface itself changed shape.
- **Erinome:** It did. The DIJA jailbreak framework shows that in diffusion language models, the denoising process is its own attack surface.
- **Iapetus:** Meaning the danger isn't just the prompt going in?
- **Erinome:** Right. These models generate by iteratively unmasking tokens, and DIJA injects at multiple points — the masked input, the intermediate tokens mid-process, even shaping the final output.
- **Iapetus:** So it's like a building where you locked the front door, but the attacker climbs in through a window halfway up while it's still being built.
- **Erinome:** That's a great way to see it. Safety filters trained on the input-output pair miss the whole middle of the construction.
- **Iapetus:** So a new generation paradigm brings brand-new doors.
- **Erinome:** Exactly — and you have to defend the whole denoising loop, not just the entrance.
### [SLIDE 9] sl_08_erasure-must-survive-semantic-reactivation
**DIALOGUE:**
- **Iapetus:** Okay, concept erasure — making a model forget how to generate something. That sounds clean enough.
- **Erinome:** It sounds clean. A2D shows it's slippery. You can erase a concept, and then a cleverly related prompt reactivates it anyway.
- **Iapetus:** Wait, you deleted it but it comes back?
- **Erinome:** Through semantic neighbors. You block one word, but a synonym or a roundabout description walks right past the block.
- **Iapetus:** Like telling a kid 'don't say that word' and they just spell it out instead.
- **Erinome:** Exactly the dynamic. And they map it on two axes — how strong your erasure is, versus how much useful, benign capability you keep.
- **Iapetus:** So erase too hard and you break unrelated stuff.
- **Erinome:** Right, and there's a whole reactivation-failure zone where related prompts bring the concept roaring back. Real erasure has to survive that.
### [SLIDE 10] sl_09_synthetic-data-is-both-a-provenance-asset
**DIALOGUE:**
- **Iapetus:** Synthetic data — I usually hear that as a pure win. Free training data, no privacy issues.
- **Erinome:** CoDA pushes back on the 'pure win' framing. Synthetic data is both a provenance asset and a risk, at the same time.
- **Iapetus:** How is it a risk if you generated it yourself?
- **Erinome:** Because the generator can memorize and leak real training examples, bake in bias, or quietly collapse diversity. You're not free of the original data — you've smuggled it forward.
- **Iapetus:** Ah, like photocopying a document to anonymize it, but the copier faintly reprints the last page it scanned.
- **Erinome:** That's the memorization risk exactly. So CoDA's pipeline adds audit checkpoints — for memorization, bias, and diversity — between the generator and the downstream model.
- **Iapetus:** So the asset part is you can document where it came from.
- **Erinome:** Right — provenance you can audit, as long as you actually check at each stage.
### [SLIDE 11] sl_10_speed-is-a-full-stack-problem-not-a-sample
**DIALOGUE:**
- **Iapetus:** We're back on speed — but I thought we settled that with FlashWorld.
- **Erinome:** We saw it once. Now Efficient Generation with Fewer Forward Passes — that's Tom Goldstein's thread — generalizes it: speed is a full-stack problem, not a sampler footnote.
- **Iapetus:** Footnote meaning the 'just use fewer steps' idea?
- **Erinome:** Fewer steps is one knob, but the talk maps acceleration mechanisms across every layer of the stack — caching, distillation, architecture, the works.
- **Iapetus:** And let me guess — those layers all report success in incomparable ways again.
- **Erinome:** You learn fast. One brags about forward passes, another about wall-clock time, another about FLOPs. Same word, different rulers.
- **Iapetus:** So 'we're faster' is almost meaningless without asking faster at what.
- **Erinome:** Right, and the real wins come from coordinating layers, not crowning one trick.
### [SLIDE 12] sl_11_video-acceleration-mechanisms-interact-nai
**DIALOGUE:**
- **Iapetus:** Video next. And if speed stacks across layers, can't I just pile every trick on at once?
- **Erinome:** That's the seductive mistake, and BLADE — block-sparse attention meets step distillation — shows naive stacking fails. The mechanisms interact.
- **Iapetus:** Interact badly, you mean?
- **Erinome:** Right. Sparse attention is safe in some places, but the early denoising steps need to stay dense — that's where the scene's structure gets laid down.
- **Iapetus:** So it's like baking. You can rush the cooling, but if you rush the first rise, the whole loaf collapses.
- **Erinome:** Beautiful. BLADE figures out where you can be aggressive versus where you must preserve density, and combines sparse attention with step distillation carefully.
- **Iapetus:** So it's not which tricks, it's where each one is allowed.
- **Erinome:** Exactly — placement is the whole game.
### [SLIDE 13] sl_12_flow-as-transport-redesign-changing-the-pr
**DIALOGUE:**
- **Iapetus:** Here's a deeper move — instead of accelerating the process, redesigning the process itself.
- **Erinome:** Right. The damped wave equation generative modeling paper changes the underlying physics. Standard diffusion is parabolic — think heat spreading, slow and diffusive.
- **Iapetus:** And they swap it for... waves?
- **Erinome:** A damped-wave, hyperbolic flow. Waves carry information ballistically — they travel, they don't just smear. So transport gets faster with fewer steps.
- **Iapetus:** Oh, so it's the difference between a drop of ink slowly diffusing through water versus a ripple crossing the pond.
- **Erinome:** That's exactly the contrast. The ripple gets there directed and quick; the ink meanders forever.
- **Iapetus:** So speed here isn't a trick bolted on — it's baked into the math.
- **Erinome:** Right. Change the transport equation, and step count drops because the dynamics want to move.
### [SLIDE 14] sl_13_few-step-generation-a-dense-field-of-flow
**DIALOGUE:**
- **Iapetus:** So there are a lot of ways to get to few-step generation, it sounds like.
- **Erinome:** A dense field of them. The Any-step Generation via N-th Order Recursive Consistent Velocity Field paper basically taxonomizes the reframings — all the ways people bend the flow path toward low step counts.
- **Iapetus:** Low-NFE — that's number of function evaluations, right? Fewer model calls.
- **Erinome:** Exactly, NFE is how many times you actually run the network. Fewer calls, faster output.
- **Iapetus:** And their angle specifically?
- **Erinome:** Estimating the velocity field to higher order — recursively — so a single step can leap further along the path without losing the curve.
- **Iapetus:** Like predicting not just where the car is heading, but how it's turning, so you can take bigger confident strides.
- **Erinome:** That's it — higher-order info lets you stride without overshooting the bend.
### [SLIDE 15] sl_14_hybridization-flow-matching-meets-gans-for
**DIALOGUE:**
- **Iapetus:** And now we're mixing model families? Flow matching meets GANs?
- **Erinome:** Yeah, Flow2GAN does exactly that for audio — hybrid flow-matching plus a GAN, with a multi-resolution discriminator, all aimed at few-step high-fidelity generation.
- **Iapetus:** Why bolt a GAN on at all? I thought flow matching was the clean new thing.
- **Erinome:** Flow matching gets you most of the way fast, but the last bit of crispness is hard in few steps. A GAN discriminator is brutally good at catching 'this doesn't sound real.'
- **Iapetus:** Multi-resolution meaning it listens at different scales?
- **Erinome:** Right — coarse rhythm down to fine texture, so artifacts can't hide in any single band.
- **Iapetus:** So it's a duet — flow does the heavy lifting, GAN polishes the finish.
- **Erinome:** Exactly, and the polish is what survives the few-step squeeze.
### [SLIDE 16] sl_15_control-as-a-structured-interface-not-a-lo
**DIALOGUE:**
- **Iapetus:** New chapter — control. And I feel personally attacked, because my whole strategy is just writing a longer prompt.
- **Erinome:** Then ChronoEdit is here to gently correct you. Control as a structured interface, not a longer prompt.
- **Iapetus:** What's wrong with more words?
- **Erinome:** Words are a blunt instrument. They contrast prompt-only control against structured interfaces across image and video — named control axes, with the specific failure modes each one fixes.
- **Iapetus:** Give me a failure prompts can't fix.
- **Erinome:** Temporal consistency in video. You can write 'keep the character's jacket the same,' and it'll still flicker — because language can't pin frame-to-frame identity.
- **Iapetus:** Ah, so it's like directing a film by shouting adjectives versus handing over an actual storyboard.
- **Erinome:** Exactly — the storyboard is the structured interface. It controls things words simply can't address.
### [SLIDE 17] sl_16_steering-as-inference-time-control-smc-and
**DIALOGUE:**
- **Iapetus:** Can you steer a model you've already trained, without retraining it?
- **Erinome:** You can. Steering Generative Models for Biological Applications layers control on top of a frozen diffusion sampler — two strategies, no retraining.
- **Iapetus:** What are the two?
- **Erinome:** One is SMC — sequential Monte Carlo — a Feynman-Kac correction that reweights samples toward what you want as they're generated. The other is clean-sample guidance with a Metropolis-Hastings accept-reject step.
- **Iapetus:** Okay, decode that. In biology terms, what do I get?
- **Erinome:** Say you want a generated protein with a specific property. You nudge the sampling so the good candidates survive and the bad ones get culled — like natural selection running inside the sampler.
- **Iapetus:** And because it's inference-time, I can steer toward different goals without a new model each time.
- **Erinome:** Exactly — one frozen model, many steering targets.
### [SLIDE 18] sl_17_region-level-scheduling-asynchronous-denoi
**DIALOGUE:**
- **Iapetus:** This one's clever — denoising different parts of the image at different speeds?
- **Erinome:** Asynchronous Denoising Diffusion Models give prompt-relevant regions higher timesteps so they resolve more gradually, while the background clears up faster.
- **Iapetus:** Wait, why slow down the important part?
- **Erinome:** Because the part that has to match your prompt needs more careful steps to get right. The boring background doesn't — let it snap into place.
- **Iapetus:** So it's like a painter who blocks in the sky in two strokes but spends real time on the subject's face.
- **Erinome:** Perfect analogy. Attention and compute go where the prompt actually lives.
- **Iapetus:** And the payoff is better alignment — the image actually matching the words?
- **Erinome:** Right. Spend your denoising budget where alignment is at stake, and you stop getting prompts half-ignored.
### [SLIDE 19] sl_18_transport-redesign-flow-on-the-right-geome
**DIALOGUE:**
- **Iapetus:** So we've got steering, scheduling, region edits — how do they all fit together?
- **Erinome:** Diffusion and Flow-based Copulas gives the organizing map — it places each control mechanism by where it intervenes in the process.
- **Iapetus:** And the deepest layer is redesigning the transport geometry itself?
- **Erinome:** Right. Inference-time steering sits on top, schedule shaping is a bit deeper, region edits deeper still, and at the bottom you're reshaping the flow's actual geometry to fit the data.
- **Iapetus:** Copulas — that's the stats tool for modeling how variables depend on each other, yeah?
- **Erinome:** Exactly, and that's the point — get the dependency geometry right and the flow has an easier, more natural path to follow.
- **Iapetus:** So it's like choosing the right map projection before you even start drawing the route.
- **Erinome:** Beautiful — wrong geometry, and every later control fights uphill.
### [SLIDE 20] sl_19_diffusion-lms-parallel-decoding-as-a-compl
**DIALOGUE:**
- **Iapetus:** Big pivot now — diffusion for language, not images. Why would I want that?
- **Erinome:** The DLLM overview frames it as a complementary paradigm to autoregressive models. Autoregressive generates one token at a time, left to right. Diffusion LMs can decode in parallel.
- **Iapetus:** Parallel meaning... it fills in a bunch of words at once?
- **Erinome:** Right. And it's naturally good at infilling — give it a gap in the middle and it completes it, instead of only ever extending the end.
- **Iapetus:** Ah, so autoregressive is writing a sentence word by word, diffusion is filling in a Mad Libs?
- **Erinome:** Lovely. They contrast the two across decoding, infilling, length handling, and coherence — different operating points, different strengths.
- **Iapetus:** So it's not a replacement, it's another tool with its own sweet spots.
- **Erinome:** Exactly — complementary, which is the word that keeps mattering on the next slides.
### [SLIDE 21] sl_20_where-parallel-decoding-actually-breaks-co
**DIALOGUE:**
- **Iapetus:** Okay, so where does that parallel magic break? It can't be free.
- **Erinome:** It isn't. The ParallelBench poster pins down the failure: parallel decoding collapses when conditional total correlation rises — basically when tokens depend on each other too tightly.
- **Iapetus:** Unpack 'depend too tightly' for me.
- **Erinome:** If you decide two words at the same instant but each one's right answer depends on the other, you can't coordinate. You guess both independently and they clash.
- **Iapetus:** Oh — like two people texting 'you hang up first' at the exact same time. Neither can react to the other.
- **Erinome:** That's the worked failure case exactly. Independent picks where the choices actually needed to talk.
- **Iapetus:** So parallel is great when tokens are roughly independent, lethal when they're entangled.
- **Erinome:** Right, and quality drops off a cliff right as that dependency climbs.
### [SLIDE 22] sl_21_ar-diffusion-hybrids-interpolating-to-reco
**DIALOGUE:**
- **Iapetus:** So can we get the best of both? Parallel when it's safe, sequential when it's not?
- **Erinome:** That's exactly the pitch of Esoteric Language Models — Subham Sakar's bridging work. A shared denoising transformer with a dial between masked-diffusion mode and autoregressive mode.
- **Iapetus:** A dial? So you literally tune how parallel it is?
- **Erinome:** Right — bidirectional, all-at-once at one end, causal, left-to-right at the other, and anything in between.
- **Iapetus:** And there was a big practical reason to want the autoregressive end, wasn't there?
- **Erinome:** Huge one — KV caching. Causal generation lets you cache and reuse past computation, which diffusion mode normally throws away.
- **Iapetus:** So the interpolation buys back the efficiency trick you lose by going parallel.
- **Erinome:** Exactly — one model, slide the dial, recover caching when you need the speed.
### [SLIDE 23] sl_22_scientific-priors-as-the-forcing-function
**DIALOGUE:**
- **Iapetus:** Last big theme — science. And here validity isn't optional, is it?
- **Erinome:** Not at all. Causal Score Conditioning makes scientific priors the forcing function. They inject real domain laws into the generative process and swap the generic quality gate for a validity gate.
- **Iapetus:** Forcing function meaning the science isn't a filter at the end — it's shaping generation throughout?
- **Erinome:** Right. It's not 'generate freely, then check.' The prior is steering the process so violations are unlikely to form in the first place.
- **Iapetus:** So it's the difference between a spellchecker and grammar rules built into the keyboard.
- **Erinome:** Nice — the keyboard that won't let you type the impossible. And the validity gate asks 'is this physically real,' not 'does this look nice.'
- **Iapetus:** Which circles right back to the medical lesson — plausible isn't valid.
- **Erinome:** Exactly, same principle, now with the laws of nature doing the enforcing.
### [SLIDE 24] sl_23_turning-pde-residuals-into-rewards-physics
**DIALOGUE:**
- **Iapetus:** Okay, how do you actually teach a model physics? You can't just say 'obey nature.'
- **Erinome:** The Physics-Constrained Fine-Tuning poster has a concrete trick: turn PDE residuals into rewards. A flow-matching model gets fine-tuned by how badly it violates the equation.
- **Iapetus:** PDE residual — that's the leftover error when you plug an output into the governing equation?
- **Erinome:** If the physics holds, the residual is near zero. So a small residual means high reward, a big one means a penalty.
- **Iapetus:** Oh, so the laws of physics become the grader. No human labels needed.
- **Erinome:** Right, and there's a bonus — an augmented solution-parameter flow that feeds both forward generation and inversion, so you can run it both ways.
- **Iapetus:** Inversion meaning, go from the observed result back to the hidden parameters?
- **Erinome:** Exactly — same trained flow, generate forward or solve backward.
### [SLIDE 25] sl_24_flowcast-conditional-flow-matching-where-t
**DIALOGUE:**
- **Iapetus:** Weather forecasting now — and I care most about the rare disasters, the extreme events.
- **Erinome:** Which is exactly where Flowcast aims. It's conditional flow matching for precipitation nowcasting, and the headline is extreme-event skill, not just average-case prettiness.
- **Iapetus:** Why do standard diffusion forecasts struggle with extremes?
- **Erinome:** They tend to smooth toward the average — and a smoothed forecast literally washes out the cloudburst you most needed to see coming.
- **Iapetus:** So a model that's 'usually right' can be exactly wrong on the day that matters.
- **Erinome:** Flowcast holds up the extreme-event skill bar against standard diffusion and wins where it counts, with fewer steps too.
- **Iapetus:** Fewer steps and better on the tail — that's having it both ways.
- **Erinome:** Right, and on a flash-flood warning, the tail is the whole point.
### [SLIDE 26] sl_25_molecules-and-materials-synthesizability-a
**DIALOGUE:**
- **Iapetus:** Last stop — molecules and materials. And here's the punchline of the whole deck, I think.
- **Erinome:** It really is. InVirtuoGen makes synthesizability the real scoreboard. A gorgeous molecule that can't actually be made is worth nothing.
- **Iapetus:** So sample quality means... drawing a beautiful molecule that doesn't exist?
- **Erinome:** They contrast unconstrained sample quality against hard-constraint validity, across proteins, molecules, and materials. The hard constraints are non-negotiable chemistry.
- **Iapetus:** Like designing a stunning bridge that violates structural physics — looks amazing, falls down.
- **Erinome:** Perfect. A molecule that breaks valence rules is that bridge. Pretty render, can't stand up.
- **Iapetus:** So this whole talk really was one argument the entire time.
- **Erinome:** It was — generative AI grew up. The question stopped being 'does it look good' and became 'does it actually work.'
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** What a ride. We went from 'make it pretty' to 'make it real' across, what, the whole stack.
- **Erinome:** Speed, control, safety, validity, provenance — every chapter, one through-line.
- **Iapetus:** And if folks want to go deeper on any of these?
- **Erinome:** Every source we touched is up on screen, and the full analysis report has the complete set — talks, papers, all of it. Go chase the ones that grabbed you.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** See you in the next one.
