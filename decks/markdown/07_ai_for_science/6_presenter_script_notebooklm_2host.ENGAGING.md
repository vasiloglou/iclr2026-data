# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_ai-for-science-after-demo-benchmarks
**DIALOGUE:**
- **Iapetus:** So the whole theme this year is AI for science, but with a twist I didn't expect.
- **Erinome:** Right. The framing the Lila and AI Science Factories team set up is: we're past the demo-benchmark era.
- **Iapetus:** Demo-benchmark meaning the splashy 'look, it can do the thing' chart?
- **Erinome:** The party trick. The question now is whether any of it holds up when nature gets a vote.
- **Iapetus:** Ah, so the bar moves from 'impressive' to 'actually true.'
- **Erinome:** That's the thesis for the whole deck. Hold onto it — everything else is testing it.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to ReALM-GEN; Integrating Generative and Experimental Platforms for Biomolecular Design; Geometry-grounded Representation Learning and Generative Modeling; Panel: The Core Ingredients for Meaningful Biological Representations; and AI4MAT workshop on AI for Accelerated Materials Design.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Lila and AI Science Factories; AstaBench; and GeneBreaker.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_from-isolated-predictors-to-a-reliability
**DIALOGUE:**
- **Iapetus:** Back to that Lila framing — what does the new picture actually look like?
- **Erinome:** It's a stack. Models and benchmarks feed into an external validator, and crucially, the validator feeds back into the models.
- **Iapetus:** Wait, why is that feedback arrow the big deal?
- **Erinome:** Because without it you've got isolated predictors — each one confident, none of them checked against reality.
- **Iapetus:** Like a weather app that never finds out if it rained.
- **Erinome:** Reliability isn't a property of one model — it's a property of the loop. That's the architectural shift.
- **Iapetus:** So the whole stack gets constrained by whether validation passes.
- **Erinome:** Right, and that constraint is the point. It disciplines everything upstream.
### [SLIDE 4] sl_03_discovery-as-verification-nature-is-the-va
**DIALOGUE:**
- **Iapetus:** And this is where 'nature gets a vote' becomes literal, right?
- **Erinome:** Completely. The loop is: a reasoning model proposes, a lab-as-software runs it through robotics, nature verifies, and results feed back as self-play data.
- **Iapetus:** Self-play — like AlphaGo playing itself, but the opponent is reality?
- **Erinome:** That's a great way to put it. The model can't bluff, because the wet lab either confirms the result or it doesn't.
- **Iapetus:** So the metric isn't the judge anymore.
- **Erinome:** Right — nature is the validator, not the metric. The number you optimized is no longer allowed to grade its own homework.
- **Iapetus:** That reframes discovery as basically a verification problem.
- **Erinome:** Which is exactly the title's claim, and it's a much harder, much more honest game.
### [SLIDE 5] sl_04_realistic-scientific-work-is-still-hard-fo
**DIALOGUE:**
- **Iapetus:** Okay, but how well do today's agents actually do real science?
- **Erinome:** That's exactly what AstaBench measures, and the honest answer is: still hard.
- **Iapetus:** Hard in what way? They write code fine.
- **Erinome:** Right, but AstaBench maps benchmarks onto distinct capability dimensions — long-horizon planning, code, workflows, experimentation, verification. Agents shine on some and faceplant on others.
- **Iapetus:** So it's not one skill, it's a whole stack of them.
- **Erinome:** And the killers are the long-horizon ones — holding a plan together across many steps, then verifying your own work.
- **Iapetus:** Like a grad student who's brilliant for an afternoon but loses the thread over a month.
- **Erinome:** That's the gap exactly. Real research is the month, not the afternoon.
### [SLIDE 6] sl_05_overused-vocabulary-obscures-the-real-repr
**DIALOGUE:**
- **Iapetus:** There was a panel on biological representations that got a little spicy, I heard.
- **Erinome:** It did. The Core Ingredients panel basically called out the field's vocabulary — words like 'meaningful' and 'foundation' doing way too much work.
- **Iapetus:** What's wrong with calling a representation meaningful?
- **Erinome:** Nothing, until it becomes a label you slap on instead of stating the actual constraint — what data, what modeling assumption, what biology it encodes.
- **Iapetus:** So the buzzword hides the engineering decision.
- **Erinome:** Right. On one side, fuzzy framings; on the other, the concrete data and modeling constraints that actually make a representation work.
- **Iapetus:** Like saying a dish is 'authentic' instead of naming the ingredients.
- **Erinome:** Exactly — and the ingredients are where the real argument lives.
### [SLIDE 7] sl_06_the-sbdd-funnel-120-000-molecules-one-weak
**DIALOGUE:**
- **Iapetus:** Okay, this number stopped me cold: 120,000 molecules, one weak binder?
- **Erinome:** That's the headline from the Experimental Assessments of Structure-Based Drug Design work. They ran the full funnel, generation all the way to the wet lab.
- **Iapetus:** And after all that, basically one hit that barely works?
- **Erinome:** One weak binder. Each stage of the funnel sheds candidates, and by the time reality weighs in, the attrition is brutal.
- **Iapetus:** So the generative model looked productive on paper.
- **Erinome:** Wildly productive — 120,000 designs. The lab just didn't agree with almost any of them.
- **Iapetus:** It's the open-ocean test from the opener, isn't it?
- **Erinome:** It absolutely is. The calm pool said genius; the ocean said try again.
### [SLIDE 8] sl_07_bioimaging-benchmarks-reward-shortcuts-not
**DIALOGUE:**
- **Iapetus:** This next one feels like a gut-punch to benchmarking itself.
- **Erinome:** It is. The Pitfalls of Representation Learning for Bioimaging paper put trivial encoders up against the supposedly meaningful ones.
- **Iapetus:** Trivial as in, dumb baselines?
- **Erinome:** Basically, yeah. And their scores nearly overlapped with the fancy biology-aware models.
- **Iapetus:** So the benchmark can't tell smart from dumb?
- **Erinome:** That's the punchline. If a shortcut encoder ties the real one, the benchmark is rewarding the shortcut, not the biology.
- **Iapetus:** Like a reading test you can ace by pattern-matching keywords.
- **Erinome:** Exactly the teacher's-pet move — and it means the leaderboard was measuring the wrong thing.
### [SLIDE 9] sl_08_when-the-metric-choice-flips-the-conclusio
**DIALOGUE:**
- **Iapetus:** Now this one's subtle and kind of scary — the metric itself flips the answer?
- **Erinome:** Yeah. The Perturbation Discrimination Score paper shows that changing the distance metric or scaling reorders which models look best.
- **Iapetus:** Wait, so the same models, same data, different ranking?
- **Erinome:** Different ranking. And it's not just biology — they show the same confound reshuffles remote-sensing foundation-model tables too.
- **Iapetus:** So whoever picks the metric kind of picks the winner.
- **Erinome:** That's the danger. A 'recipe confound' — some incidental choice in the pipeline — can drive the whole conclusion.
- **Iapetus:** Like ranking sprinters but quietly changing where the finish line is.
- **Erinome:** Exactly, and nobody notices because the leaderboard still looks authoritative.
### [SLIDE 10] sl_09_foundation-model-hype-meets-modest-gated-g
**DIALOGUE:**
- **Iapetus:** So is the foundation-model hype just... wrong?
- **Erinome:** Not wrong — gated. The DNA methylation paper predicts genome-wide methylation without methylation input, and it's strong, but they ran controlled baselines.
- **Iapetus:** And the baselines did how?
- **Erinome:** Matched or beat the foundation model in several domains. The gains are real but modest, and only in specific regimes.
- **Iapetus:** So 'foundation model' isn't a magic word here either.
- **Erinome:** Right. Domain by domain, the honest claim is: sometimes better, often even — rarely a blowout.
- **Iapetus:** Like a fancy blender that only beats a whisk on certain recipes.
- **Erinome:** Exactly — useful, but you have to know which recipe before you brag.
### [SLIDE 11] sl_10_protein-representations-move-from-sequence
**DIALOGUE:**
- **Iapetus:** Let's pivot to something more constructive — proteins.
- **Erinome:** Good, because here's real progress. The Greater than the Sum of Its Parts work moves protein encoding from raw sequence to substructure.
- **Iapetus:** Substructure meaning what, exactly?
- **Erinome:** They contrast three strategies against what biology they capture — functional modules, local geometry, and instance-specific quirks of a given protein.
- **Iapetus:** So instead of reading a protein as one long string of letters...
- **Erinome:** You read it as meaningful chunks with shape. Like reading words and phrases instead of spelling letter by letter.
- **Iapetus:** And that chunking is where the biology actually lives.
- **Erinome:** Exactly — function comes from structure, so encoding structure is the unlock.
### [SLIDE 12] sl_11_protein-dynamics-and-large-complex-predict
**DIALOGUE:**
- **Iapetus:** Proteins aren't static, though — they move. Does anything tackle that?
- **Erinome:** ATOM does. It's a pretrained neural operator for multitask molecular dynamics, taking you from sequence to actual dynamics and large-complex structure.
- **Iapetus:** Dynamics being the wiggling and folding over time?
- **Erinome:** Right, the motion, not just the frozen snapshot. And big complexes used to be computationally hopeless.
- **Iapetus:** So what makes it tractable now?
- **Erinome:** Efficiency interventions baked into the pipeline — they highlight exactly where the cost gets cut so the simulation scales.
- **Iapetus:** Like going from a frame-by-frame flipbook to a smooth, affordable movie.
- **Erinome:** That's it — and the movie is what biology actually does.
### [SLIDE 13] sl_12_generative-molecular-design-becomes-constr
**DIALOGUE:**
- **Iapetus:** Remember that 120,000-molecule funnel disaster? Does anyone fix the generation side?
- **Erinome:** Yes — this is the antidote. A genetic algorithm for navigating synthesizable molecular spaces.
- **Iapetus:** Synthesizable, meaning you can actually make the thing in a lab?
- **Erinome:** Instead of dreaming up beautiful molecules nobody can build, it constrains generation to ones you can actually synthesize.
- **Iapetus:** So it couples synthesis-awareness with what else?
- **Erinome:** Fragment screening and structural priors — so the search stays grounded in real chemistry from the start.
- **Iapetus:** Like a recipe generator that only uses ingredients in your kitchen.
- **Erinome:** Right, and that constraint is exactly what kills the brutal funnel attrition.
### [SLIDE 14] sl_13_docking-and-binding-evaluation-become-vali
**DIALOGUE:**
- **Iapetus:** There's a title here I love: 'AI Defeats Physics-based Methods.' Bold.
- **Erinome:** That's PoseX, on protein-ligand cross-docking. And yes, the ML approach beats classic physics-based docking.
- **Iapetus:** But you're going to add a 'however,' aren't you?
- **Erinome:** Of course. The real lesson is that docking and binding evaluation have to become validation-aware.
- **Iapetus:** Meaning the win only counts under rigorous testing?
- **Erinome:** Right. They treat affinity rigor and biology-informed experimental design as two halves of one validation loop.
- **Iapetus:** So beating physics is great, but only if the benchmark isn't fooling you — which we just learned it can.
- **Erinome:** The headline is real, but it's earned through careful validation, not declared.
### [SLIDE 15] sl_14_single-cell-and-neuroscience-reasoning-ben
**DIALOGUE:**
- **Iapetus:** Now we hit single-cell and neuroscience — and reasoning benchmarks showing up early.
- **Erinome:** Right. SC-Arena is a natural-language benchmark for single-cell reasoning with knowledge-augmented evaluation.
- **Iapetus:** So you ask the model to reason about cells in plain English?
- **Erinome:** Essentially, and it grades the reasoning, not just the answer. But there's a tension on the axes here.
- **Iapetus:** What's the tension?
- **Erinome:** Reasoning and agentic ability is climbing fast — but causal, cross-domain reliability is lagging behind it.
- **Iapetus:** So it sounds smart before it's actually trustworthy.
- **Erinome:** Exactly — fluency arrives before reliability, and that gap is the thing to watch.
### [SLIDE 16] sl_15_from-energies-to-operators-learning-the-ob
**DIALOGUE:**
- **Iapetus:** Big gear-shift now — into physics and chemistry at the electronic level.
- **Erinome:** Yeah. The Function-Centric Graph Neural Network paper makes a lovely point: stop predicting just energies, predict the objects physics actually computes.
- **Iapetus:** Wait, isn't energy the thing everyone wants?
- **Erinome:** It's one scalar at the top of a whole stack. Below it sit Hamiltonians, electron densities, even TDDFT wavefunctions — far richer objects.
- **Iapetus:** So predicting only energy throws away most of the physics?
- **Erinome:** Right. Learn the density or the operator and you get something that generalizes, not just one number.
- **Iapetus:** Like learning the recipe instead of memorizing the final taste score.
- **Erinome:** Perfect analogy — the recipe transfers; the score doesn't.
### [SLIDE 17] sl_16_hamiltonian-pretraining-as-transferable-el
**DIALOGUE:**
- **Iapetus:** And there's a pretraining angle to this too, right?
- **Erinome:** Yes — HELM, Hamiltonian-trained electronic structure learning. It pretrains on Hamiltonian-matrix supervision instead of energy and force labels.
- **Iapetus:** Why does supervising on the matrix matter more?
- **Erinome:** Because the Hamiltonian encodes the full quantum structure. Feed that into element embeddings and the model generalizes across chemistry it hasn't seen.
- **Iapetus:** So it's a transferable prior, not a one-off fit.
- **Erinome:** Energy-and-force pretraining teaches the symptom; Hamiltonian pretraining teaches the underlying law.
- **Iapetus:** Like learning grammar instead of memorizing sentences.
- **Erinome:** Right, and grammar lets you speak sentences you've never heard.
### [SLIDE 18] sl_17_neural-operators-in-function-space-beat-re
**DIALOGUE:**
- **Iapetus:** PDEs next — and a swipe at PINNs, which were the hot thing not long ago.
- **Erinome:** Right. The AI for PDEs Beyond PINNs talk argues function-space neural operators beat residual-loss PINNs out of distribution.
- **Iapetus:** Remind me what a PINN actually does.
- **Erinome:** It bakes the physics equation into the loss as a residual you minimize. Elegant, but it tends to overfit one geometry, one resolution.
- **Iapetus:** And the neural operator?
- **Erinome:** Learns a mapping between whole functions, so it survives changes in geometry, resolution, and the dreaded out-of-distribution case.
- **Iapetus:** So one memorizes a specific room, the other learns to navigate any room.
- **Erinome:** Exactly, and OOD survival is where the difference becomes brutal.
### [SLIDE 19] sl_18_reasoning-benchmarks-and-agentic-search-ex
**DIALOGUE:**
- **Iapetus:** And how do we even measure physics reasoning in these models?
- **Erinome:** CMPhysBench does it for condensed matter physics — hard, prior-heavy problems for large language models.
- **Iapetus:** Prior-heavy meaning you need real physics intuition, not just pattern-matching?
- **Erinome:** And mapping benchmarks and agentic search systems against physical-prior strength versus OOD reliability exposes a gap.
- **Iapetus:** Let me guess — strong on familiar problems, shaky off-distribution?
- **Erinome:** You've got it. The prior gap: models lean on memorized physics and stumble when the problem leaves the training distribution.
- **Iapetus:** So agentic search papers over it until the question gets genuinely novel.
- **Erinome:** Right — and that's the seam these benchmarks are built to find.
### [SLIDE 20] sl_19_a-certificate-of-trust-task-aware-ood-for
**DIALOGUE:**
- **Iapetus:** So if OOD is the villain everywhere, can we at least detect it?
- **Erinome:** That's the pitch of Towards a Certificate of Trust — task-aware OOD detection for scientific AI.
- **Iapetus:** Task-aware, as opposed to generic 'this input looks weird'?
- **Erinome:** Right. It feeds both the input and the model's prediction into a diffusion model over their joint distribution.
- **Iapetus:** And the joint likelihood becomes the trust signal?
- **Erinome:** Exactly — a reliability certificate you can compare against the true error. Low joint likelihood, don't trust the answer.
- **Iapetus:** Like a check-engine light that knows the road you're driving, not just the engine.
- **Erinome:** Beautiful — it flags 'this prediction, on this input, is off the map.'
### [SLIDE 21] sl_20_zero-shot-super-resolution-is-ood-inferenc
**DIALOGUE:**
- **Iapetus:** Okay, this title is a little spicy: 'The False Promise of Zero-Shot Super Resolution.'
- **Erinome:** It earns the spice. The claim is that zero-shot super-resolution in ML operators isn't free — it's OOD inference in disguise.
- **Iapetus:** Wait, isn't the whole pitch that you train low-res and just ask for high-res?
- **Erinome:** That's the dream. But the spectral support of your training resolution doesn't cover the deployment resolution.
- **Iapetus:** So there's a frequency band the model literally never saw.
- **Erinome:** Right — that's the aliasing zone, and that's where zero-shot quietly fails.
- **Iapetus:** So what closes the gap?
- **Erinome:** Multi-resolution training. Show it the frequencies up front instead of hoping for a miracle.
### [SLIDE 22] sl_21_spectral-fidelity-and-rollout-routing-for
**DIALOGUE:**
- **Iapetus:** This is Maxine's talk from the intro, finally — weather forecasting.
- **Erinome:** Right, Sparse Attention to the Details. The problem: standard ML weather models optimize mean error and blur out the extremes.
- **Iapetus:** And extremes are exactly what we care about — storms, heat waves.
- **Erinome:** So Mosaic restores spectral fidelity, keeping the sharp high-frequency structure a mean-error loss smooths away.
- **Iapetus:** And there was a second piece, ARROW?
- **Erinome:** Adaptive rollout — it routes how the forecast steps forward in time, cutting ensemble cost without losing the extremes.
- **Iapetus:** So it's both sharper and cheaper to run operationally.
- **Erinome:** Exactly — and 'operational' is the magic word. This has to run every day, not just win a benchmark.
### [SLIDE 23] sl_22_floods-and-agents-local-semantics-over-uni
**DIALOGUE:**
- **Iapetus:** Floods now — and a blunt question in the title: are foundation models there yet?
- **Erinome:** And the honest answer is: not as a universal solution. Mapping Floods with Machine Learning lays out the whole EO stack.
- **Iapetus:** EO being Earth observation — satellites and sensors?
- **Erinome:** Right, sensor multimodality up through foundation models up to agentic tool use. But the gate at the top is local semantics.
- **Iapetus:** Local semantics meaning a flood looks different in Bangladesh than in Iowa?
- **Erinome:** A universal label misses that, so they keep a human in the loop to validate.
- **Iapetus:** So the win isn't one giant model — it's local meaning plus a human check.
- **Erinome:** That's the whole point: local semantics over universal labels.
### [SLIDE 24] sl_23_dual-use-is-a-technical-eval-surface-not-a
**DIALOGUE:**
- **Iapetus:** Now the deck takes a darker turn — into safety.
- **Erinome:** It does. GeneBreaker shows jailbreak attacks against DNA language models, guided toward pathogenicity.
- **Iapetus:** Wait — so the same model that helps design beneficial DNA can be steered toward harmful sequences?
- **Erinome:** A benign capability path forks into a pathogenicity-guided path that slips right past the alignment.
- **Iapetus:** So dual-use isn't some abstract policy worry — it's a concrete attack.
- **Erinome:** That's the whole reframing: dual-use is a technical eval surface, not a footnote you bury in a policy section.
- **Iapetus:** Meaning you have to red-team the model, not just write a disclaimer.
- **Erinome:** Right — if a guided prompt bypasses your safety, that's a measurable failure, not a hypothetical.
### [SLIDE 25] sl_24_safety-alignment-lags-scientific-capabilit
**DIALOGUE:**
- **Iapetus:** And the worry is that this gap is widening, not closing?
- **Erinome:** Right. Plot scientific capability against safety-alignment coverage, and the gap grows as models push into knowledge-intensive hazard regions.
- **Iapetus:** Hazard regions meaning the genuinely dangerous corners of biology?
- **Erinome:** Exactly — the more powerful and specialized the model gets, the thinner the safety coverage out there.
- **Iapetus:** So capability is sprinting ahead and alignment is jogging behind.
- **Erinome:** And the gap is biggest precisely where the stakes are highest. That's the uncomfortable shape.
- **Iapetus:** It echoes the single-cell slide — fluency before reliability, now capability before safety.
- **Erinome:** Same pattern, much higher stakes. Safety alignment is lagging exactly under distribution shift.
### [SLIDE 26] sl_25_the-road-ahead-reliability-constrained-sci
**DIALOGUE:**
- **Iapetus:** So how do we land this? What's the road ahead?
- **Erinome:** It pulls everything together: reliability-constrained scientific infrastructure, with a validation-and-safety gate spanning every layer.
- **Iapetus:** Every layer meaning from raw data all the way to deployment?
- **Erinome:** Right — data, models, benchmarks, deployment, with one horizontal gate cutting across all of it.
- **Iapetus:** So validation and safety aren't a final checkpoint, they're woven through.
- **Erinome:** Not a bouncer at the door — more like building codes enforced at every floor.
- **Iapetus:** Which closes the loop back to nature-as-validator from the very start.
- **Erinome:** It does. The whole deck was one argument: capability is cheap now, trustworthy capability is the real work.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** That was a lot of ground — and surprisingly coherent for a whole conference.
- **Erinome:** One thread, really: stop trusting the metric, start trusting the validator. Everything on screen here is where you go deeper.
- **Iapetus:** And the full report has the complete set, not just what we name-dropped?
- **Erinome:** All of it — every paper, every talk. Wander into whichever one snagged you.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** And use the report as a map, not a verdict.
- **Iapetus:** So the homework is to follow the sources, then ask which claims survive experiment, baseline, and deployment pressure.
- **Erinome:** Exactly. Trust the loop: source, test, validate, then update the story.
- **Erinome:** Go check whether nature agrees with you. See you next time.
