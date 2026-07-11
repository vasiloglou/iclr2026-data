# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_multimodal-intelligence-and-spatial-founda
**DIALOGUE:**
- **Iapetus:** So this whole session is built around one cluster of ideas, right?
- **Erinome:** It is. The ICLR 2026 Workshop on Multimodal Intelligence: Next Token Prediction and Beyond is basically our home base for the next half hour.
- **Iapetus:** And the headline is multimodal intelligence and spatial foundation models.
- **Erinome:** Right. Think of it as the question: can a model that reads images and video actually understand where things are in space, not just what they're called.
- **Iapetus:** Which sounds easy until you realize 'where' is way harder than 'what.'
- **Erinome:** That gap is the spine of everything we're about to walk through.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Mike Shaw - Multimodal Intelligence workshop; Oral Session 5B Video and scene generation; Memory-T1: Reinforcement Learning for Temporal Reasoning in Multi-session Agents; Geometry-grounded Representation Learning and Generative Modeling; and Principled Design for Trustworthy.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: How well does GPT-4o understand vision? benchmark; Geek 3D geometry benchmark; and GPT4Scene.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_from-caption-plus-answer-to-persistent-spa
**DIALOGUE:**
- **Iapetus:** Okay, first real shift. What changes here?
- **Erinome:** The old recipe was static: take an image, caption it, answer a question off the caption. Done.
- **Iapetus:** So the picture becomes a sentence, and the sentence becomes the answer.
- **Erinome:** Right, and you lose everything the sentence didn't bother to mention. The new path takes video, builds a persistent world state, selects evidence, then acts.
- **Iapetus:** Persistent meaning it remembers where stuff was?
- **Erinome:** It's the difference between describing a room from one snapshot versus keeping a running map as you walk through it.
- **Iapetus:** And once you have the map, you can actually do something with it.
- **Erinome:** That's the whole pivot — from answering about a picture to reasoning inside a world.
### [SLIDE 4] sl_03_semantic-generalists-geometric-specialists
**DIALOGUE:**
- **Iapetus:** So how big is the gap, really? Or am I imagining it?
- **Erinome:** You're not. The 'How well does GPT-4o understand vision?' benchmark splits tasks into semantic and geometric, and the split is brutal.
- **Iapetus:** Semantic being 'what's in the photo.'
- **Erinome:** Right — naming objects, describing scenes. There the big multimodal models hold their own against specialists.
- **Iapetus:** And geometric is the part it flubs?
- **Erinome:** Depth, surface normals — anything about 3D shape. There it falls well behind dedicated specialist models.
- **Iapetus:** So it's a brilliant art critic who can't tell which painting is closer to the wall.
- **Erinome:** That's the gap in one line. Generalist on meaning, amateur on geometry.
### [SLIDE 5] sl_04_3d-geometry-and-comprehensive-spatial-benc
**DIALOGUE:**
- **Iapetus:** Is this just GPT-4o, though? Or is everyone bad at geometry?
- **Erinome:** Everyone. The Geek 3D geometry benchmark lays models against a whole grid of spatial capabilities, and the deficits show up consistently.
- **Iapetus:** Consistently meaning no model quietly aces one corner?
- **Erinome:** Right. Across geometric and compositional spatial tasks, you see the same dip again and again.
- **Iapetus:** Compositional being, like, 'the cup is left of the book which is behind the lamp'?
- **Erinome:** Exactly — chaining spatial relations. That's where the whole grid lights up red.
- **Iapetus:** So it's not one model's blind spot, it's a field-wide blind spot.
- **Erinome:** That's the takeaway. The hole is structural, not a single team's bug.
- **Iapetus:** And the matrix matters because it separates the kinds of spatial failure instead of just saying models are weak at vision.
- **Erinome:** Right. Geek, OmniSpatial, and Ego3D-Bench are pointing at different axes, but together they say the same thing: the gap is not a single benchmark artifact.
### [SLIDE 6] sl_05_mental-models-from-limited-views-near-rand
**DIALOGUE:**
- **Iapetus:** What happens when you only show the model a couple of angles?
- **Erinome:** Disaster, mostly. MMSI-Bench feeds limited views and asks the model to build a mental model of the space. Without help, it's near-random.
- **Iapetus:** Near-random — as in coin-flip bad?
- **Erinome:** Close to it. But add a scaffold — map first, then reason, trained with supervised learning plus reinforcement — and the bars climb.
- **Iapetus:** Climb to human level?
- **Erinome:** No, that's the honest part. They rise toward humans but still land below.
- **Iapetus:** So it's like sketching a floor plan from two photos — possible, but you'll get the back corner wrong.
- **Erinome:** Right, and the scaffold is what stops you guessing entirely.
### [SLIDE 7] sl_06_map-reading-the-open-frontier-40-points-be
**DIALOGUE:**
- **Iapetus:** You said 'below humans' a lot. Put a number on the worst case.
- **Erinome:** Map reading. The Frida/3DOP map-reasoning benchmark puts the best models forty points below the human baseline.
- **Iapetus:** Forty points? That's not a gap, that's a canyon.
- **Erinome:** It is. And they break it down by failure category, so you can see where it collapses.
- **Iapetus:** Like reading a transit map and getting on the wrong line entirely.
- **Erinome:** That kind of thing — relating symbols to actual layout, following routes, scale. All shaky.
- **Iapetus:** So this is the open frontier they keep circling back to.
- **Erinome:** Exactly — it anchors the whole 'spatial bottleneck' thesis of the section.
### [SLIDE 8] sl_07_bev-maps-and-subspace-cues-make-video-evid
**DIALOGUE:**
- **Iapetus:** So how do people start fixing this? Just train harder?
- **Erinome:** No — they make the geometry explicit. GPT4Scene projects video into a bird's-eye-view map with object IDs.
- **Iapetus:** Bird's-eye meaning it flattens the scene into a top-down layout?
- **Erinome:** Right, like a game minimap. Suddenly the model has a clean board to reason over instead of raw frames.
- **Iapetus:** And the other approach — subspace cues?
- **Erinome:** That's VideoAnchor. It imposes structure over per-frame cues before feeding a video model, so the spatial signal isn't buried.
- **Iapetus:** So both are basically handing the model a cheat sheet about space.
- **Erinome:** Exactly — stop hoping it infers geometry, just show it.
### [SLIDE 9] sl_08_camera-geometry-as-a-prerequisite-not-meta
**DIALOGUE:**
- **Iapetus:** Where does the camera itself come in? Feels like an afterthought.
- **Erinome:** That's the old view, and this flips it. 'Thinking with Camera' treats camera geometry as a prerequisite, not metadata.
- **Iapetus:** Prerequisite meaning the model should know how it's looking, not just what it sees.
- **Erinome:** It fuses language tokens, image tokens, and explicit camera intrinsics and extrinsics into one model.
- **Iapetus:** Translate intrinsics and extrinsics for me.
- **Erinome:** Intrinsics — the lens, focal length. Extrinsics — where the camera sits and points in the world.
- **Iapetus:** And it feeds both understanding and image generation?
- **Erinome:** Both heads. Same camera knowledge for reading a scene and for creating one.
### [SLIDE 10] sl_09_gaussian-substrates-carry-spatially-disent
**DIALOGUE:**
- **Iapetus:** Okay, new word for me — Gaussian substrates. What?
- **Erinome:** TIGaussian. Think of a 3D scene built from millions of little fuzzy blobs — Gaussian splats — that together render a space.
- **Iapetus:** Fuzzy blobs as building blocks. And the twist?
- **Erinome:** They align text and image encoders into that 3D Gaussian field, but disentangled — spatial features kept cleanly separate.
- **Iapetus:** Disentangled meaning the 'where' doesn't smear into the 'what'?
- **Erinome:** So a downstream reasoner can pull out spatially-aware features directly.
- **Iapetus:** So the 3D representation isn't just pretty, it's queryable.
- **Erinome:** That's the value — the geometry carries meaning you can actually ask questions of.
### [SLIDE 11] sl_10_one-stack-maps-cameras-subspaces-and-gauss
**DIALOGUE:**
- **Iapetus:** We've got maps, cameras, subspaces, Gaussians. Is there a through-line, or just a pile?
- **Erinome:** There's a through-line, and GPT4Scene's framing makes it click — each method fills a specific gap in implicit VLM embeddings.
- **Iapetus:** Implicit embeddings being the model's fuzzy internal soup of features.
- **Erinome:** Right, where geometry's present but mushy. Maps add layout, cameras add viewpoint, subspaces add structure, Gaussians add 3D substance.
- **Iapetus:** So they're not competing — they're patching different holes.
- **Erinome:** Four explicit-structure methods, four distinct world-interface gaps.
- **Iapetus:** Like four tools in one belt instead of four rival hammers.
- **Erinome:** That's the cleanest way to hold all of it.
- **Iapetus:** That also explains why the stack looks busy: each layer is carrying a different kind of missing spatial evidence.
- **Erinome:** If you collapse them into one generic embedding, you lose the diagnostic value of knowing whether the failure came from layout, time, camera geometry, or 3D state.
### [SLIDE 12] sl_11_two-substrates-for-space-explicit-geometry
**DIALOGUE:**
- **Iapetus:** If I had to sort all this into two buckets, what are they?
- **Erinome:** Dens3R helps here. Two substrates for space: explicit geometry on one side, token-level spatial IDs on the other.
- **Iapetus:** Explicit geometry being actual coordinates and shapes.
- **Erinome:** Right — real 3D structure you can measure. The token side instead tags spatial info as discrete IDs inside the model.
- **Iapetus:** So one builds a physical model, the other plants labels in the language stream.
- **Erinome:** And there's a bridge column — ways to connect the two worlds.
- **Iapetus:** Because eventually the labels need to mean something geometric.
- **Erinome:** That bridge is where a lot of the interesting fights happen.
### [SLIDE 13] sl_12_spatial-ids-are-causal-not-just-correlatio
**DIALOGUE:**
- **Iapetus:** Those spatial IDs — are they actually doing work, or just along for the ride?
- **Erinome:** Great instinct. The 'Linear mechanisms for spatial-temporal reasoning in VLMs' work shows they're causal, not just correlational.
- **Iapetus:** How do you prove causal versus 'happens to be there'?
- **Erinome:** Intervention. They trace spatial info from image patches through merging layers into object tokens, then inject steered IDs and watch the answer change.
- **Iapetus:** So they nudge the spatial ID and the output moves accordingly.
- **Erinome:** Exactly — that's the smoking gun. The model genuinely relies on those tokens.
- **Iapetus:** Like flipping one switch and watching the right light go on.
- **Erinome:** Right, which means you can steer spatial reasoning, not just observe it.
### [SLIDE 14] sl_13_the-geometry-pole-unified-prediction-and-f
**DIALOGUE:**
- **Iapetus:** Back to the explicit-geometry side — what's the state of the art there?
- **Erinome:** Dens3R again, but now as a geometry engine. Feed it multiple views, and one unified predictor handles the lot.
- **Iapetus:** Unified meaning it doesn't bolt together five separate models?
- **Erinome:** Right, one predictor plus a streaming feed-forward reconstructor — no slow per-scene optimization.
- **Iapetus:** And what does it actually spit out?
- **Erinome:** Camera pose, point maps, and Gaussians — all in one pass.
- **Iapetus:** So it's like a 3D scanner that reconstructs as you film, not after.
- **Erinome:** Exactly — feed-forward means real-time-ish, not batch overnight.
### [SLIDE 15] sl_14_bridging-the-poles-decouple-2d-semantics-f
**DIALOGUE:**
- **Iapetus:** So now we bridge the two poles. How do you actually wire 2D meaning to 3D structure?
- **Erinome:** GeoPurify is the connector — it decouples 2D VLM semantics from 3D geometric priors so each stays clean.
- **Iapetus:** Decouple meaning the semantics don't corrupt the geometry?
- **Erinome:** Right, you fuse them without letting one drag the other off course.
- **Iapetus:** And where does FlashWorld land in this?
- **Erinome:** It marks a tension axis — photorealism versus physical correctness. Pretty isn't the same as physically right.
- **Iapetus:** Like a render that looks gorgeous but has shadows falling the wrong way.
- **Erinome:** Exactly that trade — and naming it is half the battle.
### [SLIDE 16] sl_15_long-video-is-evidence-selection-not-longe
**DIALOGUE:**
- **Iapetus:** Switching to video — long video. Just stuff more frames into the context window?
- **Erinome:** That's the brute-force instinct, and IV-Bench says it's wrong. Long video is evidence selection, not longer context.
- **Iapetus:** Selection meaning find the few frames that matter.
- **Erinome:** The pipeline runs a raw stream through evidence-selection stages to a grounded answer.
- **Iapetus:** Versus just ingesting the whole thing and hoping.
- **Erinome:** Right, and hoping fails — the needle drowns in the haystack.
- **Iapetus:** So it's a detective skimming for the one clue, not memorizing the case file.
- **Erinome:** That's the reframing — smarter looking beats bigger memory.
- **Iapetus:** So the lesson is not merely cheaper inference; it is better epistemology about which frames deserve belief.
- **Erinome:** Yes. IV-Bench makes the point that long-video intelligence is an evidence policy. The model has to decide what to keep before it can reason well.
### [SLIDE 17] sl_16_streaming-forces-the-hard-question-when-is
**DIALOGUE:**
- **Iapetus:** Streaming sounds even harder — you can't see the future frames.
- **Erinome:** Right, and the QIVD streaming audio-video benchmark makes that pain explicit: when is enough evidence enough to answer?
- **Iapetus:** So it's a timing call, not just an accuracy call.
- **Erinome:** Answer too early, you're premature and wrong. Wait too long, you're late and useless.
- **Iapetus:** Two different failure regions on the same timeline.
- **Erinome:** Right — there's a sweet spot where evidence has accumulated but you haven't dithered.
- **Iapetus:** Like a referee deciding when they've seen enough of the replay to call it.
- **Erinome:** Perfect — confident too soon or frozen too long, both lose.
### [SLIDE 18] sl_17_compression-s-hidden-cost-dropping-rare-de
**DIALOGUE:**
- **Iapetus:** If you're selecting evidence, you're compressing. What's the hidden cost?
- **Erinome:** FLoC nails it — if you compress to optimize average accuracy, you quietly drop the rare cues that decide hard cases.
- **Iapetus:** Because rare-but-decisive doesn't move the average much.
- **Erinome:** The average rewards keeping the common stuff. So the one frame that flips the answer gets tossed.
- **Iapetus:** And the fix?
- **Erinome:** Causal-value-aware retention — keep cues by how much they actually change the outcome, not how typical they are.
- **Iapetus:** Like an editor who keeps the one boring shot that's secretly the alibi.
- **Erinome:** Right — typical isn't the same as important.
### [SLIDE 19] sl_18_active-perception-surprise-driven-sampling
**DIALOGUE:**
- **Iapetus:** Can the model decide where to look next, instead of taking what it's given?
- **Erinome:** That's exactly the SPIKE poster — video LLMs meet Bayesian surprise. Active perception, surprise-driven sampling.
- **Iapetus:** Bayesian surprise meaning 'this frame didn't match my prediction'?
- **Erinome:** Right — when reality contradicts expectation, that's a signal to look harder there.
- **Iapetus:** So it loops — detect surprise, rescore hypotheses, sample more.
- **Erinome:** It tunes its own timestamps, frame rate, and resolution based on where the surprise lives.
- **Iapetus:** Like a reader skimming until a weird sentence makes them slow down.
- **Erinome:** Perfect — attention follows the unexpected, not the clock.
### [SLIDE 20] sl_19_longer-multimodal-reasoning-can-degrade-vi
**DIALOGUE:**
- **Iapetus:** Surely more reasoning is always better, though?
- **Erinome:** That's the assumption 'More Thought, Less Accuracy?' blows up. Past a point, longer reasoning degrades visual grounding.
- **Iapetus:** Wait — thinking more makes it worse at the picture?
- **Erinome:** Yeah. As the chain stretches, attention drifts off the visual tokens and the model starts reasoning about its own words.
- **Iapetus:** So it talks itself out of what it actually saw.
- **Erinome:** Exactly — there's an optimal chain length, and accuracy decays past it.
- **Iapetus:** Like overthinking a multiple-choice question till you erase the right answer.
- **Erinome:** That's it precisely — more thought, less grounding.
- **Iapetus:** That makes the RL section feel less like optimization trivia and more like a grounding problem.
- **Erinome:** Once reasoning can pull attention away from pixels, the reward has to protect perception, not just reward a fluent final answer.
### [SLIDE 21] sl_20_cold-start-data-and-visual-rewards-keep-rl
**DIALOGUE:**
- **Iapetus:** So how do you train these things with RL without them going feral?
- **Erinome:** MM-HELIX has a recipe. Cold-start data first, then visual perception rewards, then verifier-backed process supervision.
- **Iapetus:** Cold-start meaning don't throw it into pure RL on day one.
- **Erinome:** Right — seed it with solid examples so it isn't flailing. Then reward actual visual grounding, not just final answers.
- **Iapetus:** And the verifier gates updates?
- **Erinome:** Yes — it checks the reasoning steps before letting the policy change. Keeps RL honest.
- **Iapetus:** Like a coach who rewards good form, not just whether the shot went in.
- **Erinome:** Exactly — reward the process, and the outcome follows.
### [SLIDE 22] sl_21_attribution-aware-rl-updates-only-the-cons
**DIALOGUE:**
- **Iapetus:** When the reward comes in, the whole trace gets credit, right? Feels crude.
- **Erinome:** It is crude, and PAPO fixes it. Attribution-aware RL updates only the tokens that actually mattered.
- **Iapetus:** Versus spreading the reward evenly across every token.
- **Erinome:** Right — uniform trace-level reward credits the filler the same as the decisive step. That muddies learning.
- **Iapetus:** So token-level attribution finds the steps that drove the outcome.
- **Erinome:** Exactly, and rewards those — sharper credit assignment, better grounding.
- **Iapetus:** Like a bonus going to the people who closed the deal, not the whole building.
- **Erinome:** That's the move — pay the contribution, not the attendance.
### [SLIDE 23] sl_22_agentic-multimodal-tool-use-is-brittle-bel
**DIALOGUE:**
- **Iapetus:** Okay, agents. Give these models tools and let them act — how's that going?
- **Erinome:** Rough. The AgentX benchmark — 14 tools, 828 tasks — and goal accuracy sits below fifty percent.
- **Iapetus:** Below half? So they fail the task more often than they nail it.
- **Erinome:** Right, well under the human bar. And they break down the errors across categories.
- **Iapetus:** So it's not one big failure, it's death by a thousand small ones.
- **Erinome:** Exactly — pick the wrong tool, misread output, chain steps badly.
- **Iapetus:** Like a new intern with the right manuals who still botches the multi-step job.
- **Erinome:** That's the picture — capable in pieces, brittle in sequence.
### [SLIDE 24] sl_23_embodied-cognition-degrades-with-interacti
**DIALOGUE:**
- **Iapetus:** What about embodied stuff — acting in a physical environment over time?
- **Erinome:** ENACT tests exactly that, and the result stings: cognition degrades as interaction length grows.
- **Iapetus:** So the longer it acts, the worse it gets?
- **Erinome:** Right. They track forward prediction — guessing what happens next — and inverse matching — inferring the action from the result. Both curves diverge over time.
- **Iapetus:** Diverge meaning the model loses the plot the further it goes.
- **Erinome:** Exactly — errors compound, the world model drifts from reality.
- **Iapetus:** Like playing telephone with yourself across thirty moves.
- **Erinome:** That's it — each step's small error feeds the next.
- **Iapetus:** And ENACT is a useful stress test because compounding error is what real embodied systems actually face.
- **Erinome:** Right. A single-step score can look respectable while the multi-step world model is quietly drifting. Interaction length exposes that hidden instability.
### [SLIDE 25] sl_24_decouple-language-and-action-to-keep-both
**DIALOGUE:**
- **Iapetus:** Is there a fix for that compounding drift in embodied models?
- **Erinome:** InstructVLA has a clever structure — decouple language and action so neither wrecks the other.
- **Iapetus:** Decouple how, exactly?
- **Erinome:** Shared multimodal encoder up front, then a separate language head and a frozen action expert, connected through latent action tokens.
- **Iapetus:** Frozen meaning the action skills don't get scrambled when you teach it to talk?
- **Erinome:** Exactly — fine-tuning language doesn't corrupt the motor skills, and vice versa.
- **Iapetus:** Like keeping your hands trained even while your vocabulary grows.
- **Erinome:** Right — trained on hierarchical embodied data, you keep both abilities intact.

### [SLIDE 26] sl_25_deployment-gates-domain-native-validation
**DIALOGUE:**
- **Iapetus:** Last big idea — what stands between a demo and real deployment?
- **Erinome:** Gates. Two axes: domain-native validation and the leap from pixels to actions.
- **Iapetus:** Domain-native meaning a generic benchmark won't cut it for medicine?
- **Erinome:** Right. FETAL-GAUGE tests vision-language models on fetal ultrasound — a domain where generic vision scores tell you almost nothing.
- **Iapetus:** Because a wrong call there isn't a leaderboard point, it's a person.
- **Erinome:** And the pixels-to-actions axis is the safety question — when the model's output drives a real action.
- **Iapetus:** With the fairness framing from earlier sitting right alongside it.
- **Erinome:** Right — AFAA frames that, and medical, geospatial, scientific each need their own gate.
- **Iapetus:** So the closing move is sober: spatial intelligence is not production-ready just because it looks impressive in a demo.
- **Erinome:** The deployment gate has to ask whether the model is grounded enough for the domain, the action, and the people affected by that action.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** Okay, that was a lot of ground — and honestly the spatial gap is the thread I'm walking away with.
- **Erinome:** Same. Everything looped back to it — geometry, evidence selection, deployment safety.
- **Iapetus:** And if folks want to dig deeper?
- **Erinome:** Every source we touched is right here on screen, and the full analysis report has the complete set, links and all.
- **Iapetus:** So go chase the ones that snagged you.
- **Erinome:** Thanks for thinking it through with us.
