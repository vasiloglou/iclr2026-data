# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_scaling-becomes-conditional
**DIALOGUE:**
- **Iapetus:** So here's the thing I came in believing: scaling is simple. More data, more compute, better model. Done.
- **Erinome:** Right, the bumper-sticker version. And the paper that opens this whole story, 'Larger Datasets Can Be Repeated More', basically adds an asterisk to that sentence.
- **Iapetus:** An asterisk? That sounds like the start of a much longer fight.
- **Erinome:** It is. The claim is that scaling has become conditional. It's not 'more equals better' anymore; it's 'more equals better only under the right conditions.'
- **Iapetus:** If what?
- **Erinome:** If the data, the architecture, the schedule all cooperate. That little 'if' is the whole conference in a word, and it's where we're spending the next half hour.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Workshop on Scaling Post-training for LLMs (SPOT); 1st ICLR Workshop on Time Series in the Age of Large Models; Scientific Methods for Understanding Deep Learning (Sci4DL); The 2nd Workshop on World Models: Understanding, Modelling and Scaling; and Converge Faster, Talk Less: Hessian-Informed Federated Zeroth-Order Optimization.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Larger Datasets Can Be Repeated More; How Text Quality Interventions Reshape Neural Scaling Laws for LLMs; and Optimal Sparsity of Mixture-of-Experts Language Models for Reasoning Tasks.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_scaling-is-now-conditional-on-data-not-jus
**DIALOGUE:**
- **Iapetus:** Let's go back to that repetition paper. What does it actually find?
- **Erinome:** That scaling now depends on the data, not just the token count. Reuse, curation, quality — each one bends the scaling-law exponents and the compute-optimal ratios.
- **Iapetus:** Wait, so repeating data isn't automatically wasteful?
- **Erinome:** That's the surprise. If your dataset is large enough, repeating it costs you almost nothing — the model treats the second pass nearly like fresh tokens.
- **Iapetus:** Like re-reading a thick textbook versus re-reading a pamphlet — the textbook still has stuff you missed.
- **Erinome:** Perfect analogy. The pamphlet you memorize instantly and gain nothing on pass two. The big dataset keeps paying out.
- **Iapetus:** So the headline 'unique tokens' number was hiding the real story.
- **Erinome:** Right. The token count was never the whole law — the data's character is.
### [SLIDE 4] sl_03_architecture-and-routing-decide-whether-mo
**DIALOGUE:**
- **Iapetus:** Okay, so data is conditional. What about just throwing in more parameters?
- **Erinome:** Same story, different knob. The Mixture-of-Experts work on reasoning shows that more parameters only pay off if the architecture and routing are set right.
- **Iapetus:** Routing meaning — which experts actually fire?
- **Erinome:** They map activation ratio and granularity against efficiency, with a dense model as the reference line. There's a sweet spot for sparsity, especially on reasoning.
- **Iapetus:** So it's like a big company — you can hire a thousand specialists, but if every question goes to the wrong desk, you've gained nothing.
- **Erinome:** And you've added overhead. Too dense, you waste compute; too sparse or badly routed, the reasoning falls apart.
- **Iapetus:** So parameters are potential, not performance.
- **Erinome:** Beautifully put. The routing decides whether that potential ever gets spent.
### [SLIDE 5] sl_04_schedules-and-training-curves-are-now-theo
**DIALOGUE:**
- **Iapetus:** Now we're getting into schedules. That used to feel like a knob you twiddled by vibes.
- **Erinome:** Not anymore. There's a paper with the blunt title 'How Learning Rate Decay Wastes Your Best Data in Curriculum-Based LLM Pretraining.'
- **Iapetus:** Wastes your best data? How do you waste data with a learning rate?
- **Erinome:** Timing. If you front-load your highest-quality data while the learning rate is still high, then decay it later, the model barely absorbs the good stuff when it could actually commit it.
- **Iapetus:** So it's like serving the gourmet meal while everyone's still chatting and not paying attention.
- **Erinome:** They trace curriculum order plus the schedule into loss-curve diagnostics, then into how adaptable the model is at fine-tuning time.
- **Iapetus:** So the curve itself is now an object you can reason about, not just stare at.
- **Erinome:** Right — the training trajectory became a first-class theoretical thing.
### [SLIDE 6] sl_05_post-training-and-generative-scaling-need
**DIALOGUE:**
- **Iapetus:** Does all this scaling intuition survive into post-training and the generative models?
- **Erinome:** Not unchanged — that's the point of CurES. Post-training and generative scaling need their own dynamics laws.
- **Iapetus:** Why wouldn't the same curves carry over?
- **Erinome:** Because the shapes differ. RL compute-versus-performance comes out sigmoidal — slow, then a steep payoff, then a plateau. Not the clean power law of pretraining.
- **Iapetus:** Sigmoidal — so there's a stretch where extra compute does almost nothing, then suddenly it clicks?
- **Erinome:** Right, and you have to know you're in the flat part and not panic-quit. And for diffusion, the trick is subtracting the optimal loss before you read the curve.
- **Iapetus:** Because the raw loss has an unbeatable floor baked in.
- **Erinome:** Exactly — subtract the floor and the real scaling behavior pops out.
### [SLIDE 7] sl_06_heavy-tailed-noise-is-now-the-default-assu
**DIALOGUE:**
- **Iapetus:** Okay, pivot to the optimizer side. What's the new baseline assumption?
- **Erinome:** Heavy-tailed noise. The clipped-SGD paper — 'High-Probability Bounds for the Last Iterate' — basically retires the cozy assumption that gradient noise is nice and bell-shaped.
- **Iapetus:** Bell-shaped meaning the rare giant gradient basically never happens?
- **Erinome:** Right. Classic analysis assumes outliers are vanishingly rare. In real LLM training, you get occasional monster gradients — a heavy tail.
- **Iapetus:** So it's the difference between average daily weather and the rare freak storm that wrecks everything.
- **Erinome:** Exactly, and the average-case math says nothing about the storm. They contrast the old assumptions against the heavy-tailed clipped analysis — noise model, what the iterate guarantees, how the rate depends on it.
- **Iapetus:** And 'last iterate' matters because that's the model you actually ship.
- **Erinome:** Precisely — not some averaged ghost you never deploy.
### [SLIDE 8] sl_07_high-dimensional-limits-make-momentum-and
**DIALOGUE:**
- **Iapetus:** So why bring in high-dimensional limits? That sounds like math for math's sake.
- **Erinome:** It's the opposite. The momentum-and-adaptive-steps paper shows that in very high dimensions, the dynamics actually simplify into clean scaling limits.
- **Iapetus:** Wait, more dimensions makes it simpler?
- **Erinome:** Counterintuitive, but yes — it's like a gas. One molecule is chaos; a trillion of them follow tidy thermodynamic laws.
- **Iapetus:** Oh, that's a great frame. The crowd is more predictable than the individual.
- **Erinome:** They go from finite-dimension analysis to the high-dimensional limit, then read off how momentum and adaptive step-sizes really behave — even borrowing physics-style stabilization.
- **Iapetus:** So the math you couldn't do at small scale becomes tractable at huge scale.
- **Erinome:** Right, and that's exactly the regime our giant models live in.
### [SLIDE 9] sl_08_practical-optimizer-tricks-are-getting-mat
**DIALOGUE:**
- **Iapetus:** There's always that gap, right? Practitioners have hacks that work, theorists have proofs about idealized things.
- **Erinome:** And that gap is closing. 'Cautious Optimizers: Improving Training with One Line of Code' is exactly that bridge.
- **Iapetus:** One line of code? What does it even do?
- **Erinome:** It adds a small caution rule — skip an update component when its sign disagrees with the gradient. Tiny change, real speedup.
- **Iapetus:** So like a driver who lifts off the gas the instant the road tilts the wrong way.
- **Erinome:** Nice — and crucially they map these practical modifications to their idealized counterparts and prove the gap between them.
- **Iapetus:** So the hack stops being folklore and gets a guarantee.
- **Erinome:** The trick you trusted on faith now comes with a receipt.
### [SLIDE 10] sl_09_quantization-robustness-is-an-optimizer-pr
**DIALOGUE:**
- **Iapetus:** Quantization — that's the low-precision stuff, fewer bits per number. I'd have filed that under hardware.
- **Erinome:** Most people do. But 'A Convergence Analysis of Adaptive Optimizers under Floating-point Quantization' reframes it as an optimizer property.
- **Iapetus:** Meaning some optimizers just handle being squeezed better than others?
- **Erinome:** They trade off mantissa bits against convergence quality, and adaptive optimizers stay robust while something like Shampoo turns out to be precision-sensitive.
- **Iapetus:** So it's not how much data or how big the model — it's who's doing the steering when the numbers get blurry.
- **Erinome:** Right. Same blurry arithmetic, very different outcomes depending on the optimizer.
- **Iapetus:** Like two photographers handed the same low-res camera — one still gets a usable shot.
- **Erinome:** Perfect. The robustness lives in the method, not the megapixels.
### [SLIDE 11] sl_10_optimizer-theory-now-spans-the-full-pathol
**DIALOGUE:**
- **Iapetus:** So we've now got heavy tails, high-dimensional limits, cautious updates, low precision. Does it cohere?
- **Erinome:** It does — that's the synthesis. Optimizer theory now spans the full pathology stack practitioners actually hit.
- **Iapetus:** Pathology stack — meaning the list of ways training goes wrong in the wild?
- **Erinome:** Four regimes, each matched to a paper, and all of it wired back to that conditional-scaling thesis we opened with.
- **Iapetus:** So it's like a medical chart — here's the disease, here's the treatment with a proof.
- **Erinome:** Right. The clipped-SGD work alone shows up again here because heavy tails are one of those core regimes.
- **Iapetus:** So scaling stays conditional because the optimizer can quietly break each promise.
- **Erinome:** That's the connective tissue of this entire section.
### [SLIDE 12] sl_11_implicit-bias-is-non-universal-the-optimiz
**DIALOGUE:**
- **Iapetus:** Here's something I always assumed: if two optimizers reach the same loss, you get the same model.
- **Erinome:** And 'Generalization Below the Edge of Stability' says: nope. Implicit bias is non-universal — the optimizer picks which solution you land on.
- **Iapetus:** Even at the same loss value? How can they be different?
- **Erinome:** Because there are many solutions with identical loss but very different internals. Adam, SAM, and SGD each steer toward different ones.
- **Iapetus:** Different how — like, does one of them learn cheap shortcuts?
- **Erinome:** They map each optimizer to the bias it induces and how that shapes feature emergence versus shortcut learning.
- **Iapetus:** So it's like two students who both ace the test — one understood it, one memorized.
- **Erinome:** Same score, totally different brain. The optimizer chose which student you raised.
### [SLIDE 13] sl_12_saddle-to-saddle-dynamics-explains-a-share
**DIALOGUE:**
- **Iapetus:** Why do models seem to learn simple patterns first and complex ones later? I've always wondered.
- **Erinome:** The 'Saddle-to-Saddle Dynamics' paper has a clean answer, and it holds across architecture families.
- **Iapetus:** Saddle-to-saddle — that's a hiking-the-mountains image?
- **Erinome:** Sort of. Training jumps between saddle points. Each escape ends a loss plateau and adds one increment of learned complexity.
- **Iapetus:** So those frustrating flat stretches where nothing improves — those aren't stuck, they're staging?
- **Erinome:** The plateau is the model gathering itself before unlocking the next, harder feature.
- **Iapetus:** Like leveling up in a game — you grind, nothing visible, then a skill unlocks.
- **Erinome:** And it's the same staircase whether it's a transformer or something else — that shared simplicity bias.
### [SLIDE 14] sl_13_trajectory-geometry-not-the-minimum-decide
**DIALOGUE:**
- **Iapetus:** So if the staircase is universal, does the destination decide everything?
- **Erinome:** No — and that's the twist. The same work shows it's the trajectory geometry, not the final minimum, that decides what scale of feature you acquire.
- **Iapetus:** Wait, so the path matters more than where you end up?
- **Erinome:** Right. And here's where the last two ideas fuse: the optimizer's implicit bias re-routes you at each plateau, choosing which branch of the staircase you take.
- **Iapetus:** So two runs can hit the same valley but pick up totally different features on the way down.
- **Erinome:** Same endpoint, different itinerary, different model.
- **Iapetus:** Like two road trips ending in the same city but seeing completely different countries.
- **Erinome:** And what you saw on the road is what the model actually knows.
### [SLIDE 15] sl_14_attention-theory-now-proves-capability-and
**DIALOGUE:**
- **Iapetus:** Let's switch to attention — the thing at the heart of transformers. What's new on the theory side?
- **Erinome:** 'Minimax Rates for Learning Pairwise Interactions in Attention-Style Models' proves both the capability and its statistical price.
- **Iapetus:** Statistical price meaning — how much data it takes to actually learn it?
- **Erinome:** Attention learns pairwise interactions — which tokens relate to which. They derive the minimax rate, the best possible error any method could hope for.
- **Iapetus:** And the headline is...?
- **Erinome:** That the rate is independent of dimension and token count in a key sense — the interaction structure is learnable without paying an exploding cost.
- **Iapetus:** So it's not magic, it's just genuinely efficient at finding who-talks-to-who.
- **Erinome:** Right — capability proven, and the bill itemized.
### [SLIDE 16] sl_15_in-context-learning-tracks-intrinsic-not-a
**DIALOGUE:**
- **Iapetus:** In-context learning still amazes me — you give examples in the prompt and it just adapts. Why does that work at all?
- **Erinome:** 'Understanding In-Context Learning on Structured Manifolds' has a sharp answer: it tracks the intrinsic dimension, not the ambient one.
- **Iapetus:** Okay, intrinsic versus ambient — unpack that?
- **Erinome:** Ambient is the raw number of features, which can be huge. Intrinsic is the true complexity of the data — usually much smaller because real data lives on a low-dimensional surface.
- **Iapetus:** So a thousand-dimensional input might really be a two-dimensional shape wearing a big coat.
- **Erinome:** Exactly, and convergence is governed by that small true dimension. That's why it learns fast from just a few examples.
- **Iapetus:** So the prompt doesn't have to cover the giant raw space, just the little real one.
- **Erinome:** Right — and that's the whole reason a few-shot prompt can be enough.
### [SLIDE 17] sl_16_expressivity-is-settled-learnability-is-th
**DIALOGUE:**
- **Iapetus:** We keep proving transformers can do impressive things. Is that the hard part, though?
- **Erinome:** Apparently not. 'In-Context Algorithm Emulation in Fixed-Weight Transformers' draws the line: expressivity is basically settled. Learnability is the open frontier.
- **Iapetus:** Expressivity meaning 'a network exists that can do it'?
- **Erinome:** Right — they even show fixed-weight transformers can emulate whole algorithms in-context. The capability is provably there.
- **Iapetus:** So why isn't that the end of the story?
- **Erinome:** Because 'a solution exists' and 'training will find it' are different worlds. They map formal capabilities against practical learnability and expose the gap.
- **Iapetus:** Like knowing a winning chess strategy exists versus a person ever discovering it.
- **Erinome:** The existence proof doesn't hand you the road there.
### [SLIDE 18] sl_17_selective-ssms-optimal-estimators-with-har
**DIALOGUE:**
- **Iapetus:** State-space models, Mamba — the transformer alternative. How do they hold up under theory?
- **Erinome:** 'A Theoretical Analysis of Mamba's Training Dynamics' gives a split verdict: selective SSMs can be optimal estimators, but with hard expressivity limits.
- **Iapetus:** Optimal estimators — so on the things they're suited for, they're as good as it gets?
- **Erinome:** Right. They're great at feature filtering — picking out the relevant signal from a stream. That's the selectivity doing its job.
- **Iapetus:** But there's a ceiling?
- **Erinome:** A real one, keyed to the gating mechanism and numerical precision. Past a certain structure, they simply can't represent it.
- **Iapetus:** So it's a specialist tool — superb in its lane, walls outside it.
- **Erinome:** Knowing the wall is there is half the value.
### [SLIDE 19] sl_18_long-context-is-an-alignment-problem-not-a
**DIALOGUE:**
- **Iapetus:** Long context — everyone races to bigger numbers. A million tokens! Does that number actually mean it works?
- **Erinome:** That's exactly what 'Critical attention scaling in long-context transformers' pushes back on. Long context is an alignment problem, not a length knob.
- **Iapetus:** Alignment in what sense — not the safety sense?
- **Erinome:** No, alignment of the internal geometry. There's a critical scaling of attention — too sharp and it ignores the far context, too flat and it drowns in it.
- **Iapetus:** So advertising a giant window doesn't mean the model can use the middle of it.
- **Erinome:** Right. They link positional geometry, that critical scaling, and compositional path structure to whether long context is actually usable.
- **Iapetus:** Like a library with a million books but no working catalog.
- **Erinome:** Exactly — capacity without findability is just shelf space.
### [SLIDE 20] sl_19_graph-expressivity-is-only-useful-when-top
**DIALOGUE:**
- **Iapetus:** Onto graphs. More expressive graph networks are always better, surely?
- **Erinome:** 'Canonical Tree Cover Neural Networks for Expressive and Invariant Graph Learning' says: only when the topology matches the task.
- **Iapetus:** Topology meaning the actual shape of the connections?
- **Erinome:** Right. They line up graph methods against the structural assumptions each one needs — and crucially, the failure mode when that assumption is violated.
- **Iapetus:** So a method built for tree-like structure breaks if you hand it something dense and tangled?
- **Erinome:** The expressive power was conditional on the data having the shape it expected.
- **Iapetus:** Like a key cut for one lock — gorgeous engineering, useless on the wrong door.
- **Erinome:** And that conditional theme — match or break — is the through-line again.
### [SLIDE 21] sl_20_geometry-and-topology-are-operational-prio
**DIALOGUE:**
- **Iapetus:** So is baking in geometry just fancy decoration, or does it earn its keep?
- **Erinome:** AdS-GNN argues it's an operational prior, not decoration — when the geometry fits the data, it genuinely wins.
- **Iapetus:** AdS — that's the curved-space physics thing?
- **Erinome:** Borrowed from there, yes. They map geometric priors against how well they match the data manifold, showing where structured architectures win and where they go brittle.
- **Iapetus:** So the same prior is a gift in one setting and a straitjacket in another.
- **Erinome:** Bake in the right curvature and you need way less data; bake in the wrong one and you fight the model the whole way.
- **Iapetus:** Like pouring water into a mold — perfect if the mold is the right shape.
- **Erinome:** And a mess if it isn't. The prior is a bet on the shape of reality.
### [SLIDE 22] sl_21_causal-guarantees-are-assumption-sensitive
**DIALOGUE:**
- **Iapetus:** Causal inference. I assumed if a model's big enough, it'll just figure out cause and effect.
- **Erinome:** 'An Orthogonal Learner for Individualized Outcomes in MDPs' says capacity isn't the issue — assumptions are.
- **Iapetus:** So no amount of parameters rescues you from a bad assumption?
- **Erinome:** None. The guarantees are assumption-sensitive, not capacity-limited. They trace the whole pipeline — structural causal assumptions, then the estimator, then the guarantee — and annotate exactly where each assumption can fail.
- **Iapetus:** Orthogonal learner — that word's doing work, right?
- **Erinome:** It is. Orthogonality makes the estimate robust to small errors in nuisance pieces — but the core causal assumptions still have to hold.
- **Iapetus:** So it's a beautiful bridge that still needs solid ground at both ends.
- **Erinome:** Break an assumption and the guarantee evaporates, no matter how big the model.
### [SLIDE 23] sl_22_conformal-validity-is-conditional-on-excha
**DIALOGUE:**
- **Iapetus:** Conformal prediction — that's the 'give me a guaranteed-coverage interval' tool. Sounds bulletproof.
- **Erinome:** It's powerful, but 'Adaptive Conformal Prediction via MoE Gating Similarity' reminds us the validity is conditional on exchangeability — and you must respect that.
- **Iapetus:** Exchangeability meaning the data order doesn't secretly matter?
- **Erinome:** Right — roughly that future data looks like past data. Break that and the guarantee silently stops being true.
- **Iapetus:** Silently is the scary word there.
- **Erinome:** It is. They chart conformal variants against the assumption each needs and the deployment setting where that assumption is most fragile — distribution shift being the obvious one.
- **Iapetus:** So it's a warranty that's void the moment conditions change, and nobody tells you.
- **Erinome:** The math is honest; the deployment just has to stay honest too.
### [SLIDE 24] sl_23_pdes-force-structure-physics-aware-operato
**DIALOGUE:**
- **Iapetus:** Physics and PDEs — can't we just throw a big black-box net at them?
- **Erinome:** 'Adaptive Mamba Neural Operators' says PDEs force structure — physics-aware operators replace the black box.
- **Iapetus:** Force structure how? Why can't the net just learn the physics?
- **Erinome:** Because the equations carry hard priors — conservation, symmetry — and ignoring them means the model fights physics it could've gotten for free.
- **Iapetus:** So you build the laws in rather than hoping they're discovered.
- **Erinome:** Right. They run PDE structure priors through operator and PINN architectures into a multi-objective optimization, stabilized with saddle-point and natural-gradient tricks.
- **Iapetus:** PINN being physics-informed nets, where the equation is part of the loss?
- **Erinome:** You teach the rules instead of praying they emerge — and the stabilization keeps that hard optimization from blowing up.
### [SLIDE 25] sl_24_overclaim-diagnostics-scale-anchoring-and
**DIALOGUE:**
- **Iapetus:** Okay, this one feels important. How much of those headline gains are real?
- **Erinome:** 'Breaking Scale Anchoring' is the skeptic in the room for scale anchoring: it asks whether the claimed foundation-model gain survives a simple baseline.
- **Iapetus:** Scale anchoring — define that for me?
- **Erinome:** The reflex that a bigger model's win must be because it's big. They contrast claimed foundation-model gains against simple baselines — and sometimes the baseline quietly keeps up.
- **Iapetus:** Ouch. And verifier drift?
- **Erinome:** That warning comes from 'Avoid Catastrophic Forgetting with Rank-1 Fisher from Diffusion Models,' by Bingji Yi, Qiyuan Liu, and Yuwei Cheng. When the thing checking your answers slowly shifts, the trajectory chases the verifier, not the truth. The number climbs while the real capability doesn't.
- **Iapetus:** So the headline can move without the mechanism moving at all.
- **Erinome:** Exactly — together, those diagnostics expose where the big numbers don't reflect what's actually happening inside.
### [SLIDE 26] sl_25_mechanism-aware-evaluation-is-the-next-fro
**DIALOGUE:**
- **Iapetus:** So if scores can lie, what replaces them?
- **Erinome:** Mechanism-aware evaluation — that's the next frontier. And the neural-operators work is a clean example of measuring fidelity, not just gains.
- **Iapetus:** Mechanism fidelity meaning — did it actually learn the right process, not just the right answer?
- **Erinome:** Picture two axes: aggregate-score gain on one, mechanism fidelity on the other. The target region is high fidelity, verified by physics and optimization.
- **Iapetus:** So a model can sit in the high-score, low-fidelity corner — right answers, wrong reasons.
- **Erinome:** And that's the trap. Mechanism-aware eval refuses to reward that corner.
- **Iapetus:** It connects back to everything — conditional scaling, the optimizer choosing the solution, overclaim diagnostics.
- **Erinome:** Right. The whole deck has been one argument: stop trusting the score, start checking the mechanism.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** That was a lot of ground — and weirdly, one idea kept showing up everywhere.
- **Erinome:** The conditional 'if.' Data, architecture, optimizer, evaluation — all of it pays off only under the right conditions.
- **Iapetus:** For anyone who wants to chase a thread down — it's all here, right?
- **Erinome:** Every source is on screen, and the full analysis report has the complete set with the details we skipped.
- **Iapetus:** So pick the one that snagged you and go deep.
- **Erinome:** That's the move. Thanks for thinking it through with us.
