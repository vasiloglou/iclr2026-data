# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_embodied-ai-becomes-a-control-stack
**DIALOGUE:**
- **Iapetus:** So if I'd asked you a year ago what embodied AI was, you'd have said... a robot with a brain?
- **Erinome:** Pretty much. One big model, pixels in, actions out. But the framing this year, anchored by the World Models and Artificial Curiosity keynote, is different. Embodied AI is becoming a control stack.
- **Iapetus:** A stack. Like layers.
- **Erinome:** Not one monolith doing everything, but distinct pieces — predict the world, decide an action, close the loop — wired together.
- **Iapetus:** Okay, so less single genius, more assembly line where each station has a job.
- **Erinome:** That's the whole talk in one image. And once you see it as a stack, you start asking which layer is actually failing — which is where the next half hour lives.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Using World Models to Evaluate and Improve Physical Agents; ReALM-GEN; Geometry-grounded Representation Learning and Generative Modeling; The 2nd Workshop on Foundation Models for Science; and Principled Design for Trustworthy.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: FALCON; Cosmos Policy; and paper/poster: Hybrid training for vision-language-action models.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_from-video-predictors-to-coupled-controlle
**DIALOGUE:**
- **Iapetus:** So where did this stack idea even come from?
- **Erinome:** It grew out of video predictors. You'd train a model to guess the next frame of video, like a really good imagination engine.
- **Iapetus:** Just predicting pixels. Pretty, but does it do anything?
- **Erinome:** That's the leap. A pure predictor dreams; it doesn't act. So people started coupling the predictor with a controller — the part that picks moves.
- **Iapetus:** Ah, so the dreamer and the doer get welded together.
- **Erinome:** And then that coupling fans out into distinct modules, each feeding the closed loop. The imagination engine stops being a toy and becomes one component in a working machine.
- **Iapetus:** So the video model graduated from artist to crew member.
- **Erinome:** Nicely put. That's the spine of everything that follows.
### [SLIDE 4] sl_03_robotics-foundation-policies-become-struct
**DIALOGUE:**
- **Iapetus:** Okay, so the policy itself — the brain that picks actions — what does it look like inside now?
- **Erinome:** The FALCON team shows it as a VLA stack. Vision-language-action, broken into stages.
- **Iapetus:** Stages meaning?
- **Erinome:** First grounding — connecting what it sees to what words mean. Then tokenization — chopping that into discrete units. Then an action head that turns tokens into motor commands.
- **Iapetus:** So it's like reading a recipe: understand the words, break it into steps, then actually cook.
- **Erinome:** And there's a hybrid training branch routed by a modality token, so different kinds of data take different paths through the model.
- **Iapetus:** A switch that says 'this is an image, send it left; this is text, send it right.'
- **Erinome:** Right. The foundation policy stops being a blob and becomes a labeled pipeline.
### [SLIDE 5] sl_04_open-infrastructure-makes-the-compound-sta
**DIALOGUE:**
- **Iapetus:** If these stacks are getting this layered, how does anyone reproduce someone else's results?
- **Erinome:** That's the gap LeRobot fills — the open source library for end-to-end robot learning. It's a vertical stack, top to bottom.
- **Iapetus:** Top to bottom how far?
- **Erinome:** From the actual hardware and datasets, up through the learning algorithms, all the way to a decoupled inference engine you run on the robot.
- **Iapetus:** So it's like a full kitchen — appliances, ingredients, recipes, and the line cook, all standardized.
- **Erinome:** And because inference is decoupled, you can swap the brain without rebuilding the body.
- **Iapetus:** So the compound stack becomes something you can actually rerun, not just admire in a paper.
- **Erinome:** That's the whole value. Shared substrate means the field can build on each other instead of from scratch.
### [SLIDE 6] sl_05_world-models-are-now-judged-by-closed-loop
**DIALOGUE:**
- **Iapetus:** Back to those world models — how do we even score whether one is good?
- **Erinome:** That standard just shifted. The Cosmos Policy work takes a pretrained video predictor, conditions it on actions and values, and runs policy rollouts off it.
- **Iapetus:** Rollouts meaning it plays out imagined futures?
- **Erinome:** Right. And then — here's the key — those imagined plans get ranked against real-world closed-loop success.
- **Iapetus:** So it's not 'does the video look realistic,' it's 'did following this plan actually work on the robot.'
- **Erinome:** A gorgeous, photorealistic prediction that leads to a failed grasp scores badly.
- **Iapetus:** Like a weather forecaster who's beautiful on camera but always wrong about the rain.
- **Erinome:** And we finally stopped grading them on the camera presence. Utility wins.
### [SLIDE 7] sl_06_action-conditioned-simulators-enable-cheap
**DIALOGUE:**
- **Iapetus:** If real-world testing is the bar, isn't that brutally expensive?
- **Erinome:** It is, and that's the angle in Foundation Models as Evaluators — from image compression all the way to robotic policies. The trick is one shared video foundation model that splits into two paths.
- **Iapetus:** Two paths for what?
- **Erinome:** At training time, an imagination path the policy learns inside. At evaluation time, a safety and out-of-distribution path that checks for weird situations.
- **Iapetus:** So the same engine teaches and then plays examiner.
- **Erinome:** Right — and crucially, you catch a dangerous edge case in simulation instead of on a real arm in a real lab.
- **Iapetus:** Like a flight simulator letting a pilot crash a thousand times for free.
- **Erinome:** That's it. Cheap evaluation and safety from the same model you trained with.
### [SLIDE 8] sl_07_self-supervised-latent-dynamics-support-ze
**DIALOGUE:**
- **Iapetus:** Do these world models always have to predict full video? That seems heavy.
- **Erinome:** Not anymore. Self-Supervised Representation Learning for World Modeling does it in latent space. Observations get mapped into V-JEPA2 features.
- **Iapetus:** Latent meaning... a compressed gist rather than every pixel?
- **Erinome:** Then a latent dynamics model rolls those gists forward, and you plan toward an image goal entirely in that compressed space.
- **Iapetus:** So instead of imagining every frame in HD, it imagines the idea of the scene.
- **Erinome:** And because it's self-supervised, it learns this from raw experience, no labels. That gives you zero-shot goal planning.
- **Iapetus:** Zero-shot — meaning you hand it a goal photo it's never trained on and it figures the path?
- **Erinome:** Right. Plan in the gist, not the pixels.
### [SLIDE 9] sl_08_physical-world-modeling-adds-tokens-pathwa
**DIALOGUE:**
- **Iapetus:** Okay, but a gist of a scene — does it actually understand the physics, or just the look?
- **Erinome:** Great tension. Unified 3D Scene Understanding through Physical World Modeling pushes into 3D, with multiple inference pathways and different token types.
- **Iapetus:** So richer than flat video.
- **Erinome:** Much. But they're honest about the limit — there's a whole class of counterfactual-intervention questions it still can't answer.
- **Iapetus:** Counterfactual meaning 'what if I'd pushed that block instead'?
- **Erinome:** Exactly that. It can describe the scene beautifully but struggles to reason about what would happen if you intervened differently.
- **Iapetus:** So it knows the room, but not the consequences of rearranging it.
- **Erinome:** And that gap — understanding versus 'what if' — is the frontier they're naming out loud.
### [SLIDE 10] sl_09_video-and-4d-models-become-the-substrate-o
**DIALOGUE:**
- **Iapetus:** There are so many world-model flavors now. Is there a way to organize them?
- **Erinome:** AdaViewPlanner offers a tradeoff map. One axis: how strongly the model couples prediction to action, value, and intervention. The other: pure visual plausibility.
- **Iapetus:** So top-right would be... gorgeous and useful?
- **Erinome:** And that corner's mostly empty. Most methods trade one for the other — stunning video that doesn't help control, or control-tight models that look rough.
- **Iapetus:** Like a sports car that's either fast or comfortable, rarely both.
- **Erinome:** Nice. But the headline is video and 4D models are now the substrate of embodied planning — the base layer everyone builds planning on.
- **Iapetus:** So the debate isn't whether to use them, just how to balance pretty against practical.
- **Erinome:** Precisely the live argument.
### [SLIDE 11] sl_10_vla-brittleness-exposes-the-limits-of-pixe
**DIALOGUE:**
- **Iapetus:** We've been bullish. Where do these pixels-to-actions policies actually break?
- **Erinome:** The DEMSET-based Action Space Design talk maps the brittleness directly. They line up failure modes against how you design the action space.
- **Iapetus:** Action space meaning the menu of moves the robot can make?
- **Erinome:** Right. And there's a stubborn tradeoff: robustness versus transfer. Make it rock-solid on one task and it transfers poorly elsewhere.
- **Iapetus:** So like a key cut perfectly for one lock that opens nothing else.
- **Erinome:** A pure pixels-in, actions-out policy is shockingly sensitive — small visual changes can wreck it.
- **Iapetus:** Which kind of explains why the whole field went stack-shaped.
- **Erinome:** That's the through-line. Brittleness here is the reason structure comes back next.
### [SLIDE 12] sl_11_intermediate-representations-add-structure
**DIALOGUE:**
- **Iapetus:** So how do you add structure back without losing the learning magic?
- **Erinome:** RoboInter's answer is intermediate representations. They split into a planner and an executor, with a whole suite of representations feeding the executor.
- **Iapetus:** Intermediate as in a middle layer between 'I see it' and 'I move'?
- **Erinome:** Exactly — things like object relations or sub-goals that sit between perception and motor commands, riding on a VLA backbone.
- **Iapetus:** So instead of jumping straight from photo to twitch, it writes itself a quick plan first.
- **Erinome:** And that plan is inspectable. If it fails, you can see whether the planner or the executor was wrong.
- **Iapetus:** Which is exactly the brittleness fix from the last slide.
- **Erinome:** Right — structure buys you both robustness and a place to look when things go sideways.
### [SLIDE 13] sl_12_foundation-policies-scale-across-embodimen
**DIALOGUE:**
- **Iapetus:** Does a policy trained on one robot ever work on a totally different one?
- **Erinome:** That's the bet in the Embodied Navigation Foundation Model — NavFoM. It ingests four different embodiment classes into one model.
- **Iapetus:** Four kinds of bodies — like a drone and a wheeled robot under one brain?
- **Erinome:** Exactly that span. And they test it across seven benchmarks to prove it isn't just memorizing one setup.
- **Iapetus:** So how does one brain handle such different bodies?
- **Erinome:** Grounding. It connects instructions to the world at a level above the specific motors, so the same understanding maps onto different hardware.
- **Iapetus:** Like a driver who can hop into a truck or a scooter because they understand 'roads,' not just one vehicle.
- **Erinome:** Perfect. Grounding is what lets the foundation policy scale across embodiments.
### [SLIDE 14] sl_13_rl-and-reconstructed-arenas-close-the-loop
**DIALOGUE:**
- **Iapetus:** Where does the hands-on dexterity come from, though? The fiddly stuff.
- **Erinome:** Emergent Dexterity Via Diverse Resets and Large-Scale Reinforcement Learning has a striking pipeline. It starts with diverse-reset RL.
- **Iapetus:** Diverse resets meaning you keep starting it from messy, varied positions?
- **Erinome:** Exactly — so it can't memorize one tidy start. Then they distill that into a cleaner policy, and rank it inside Robot Arena Infinity.
- **Iapetus:** Robot Arena Infinity — that's a reconstructed-scene world?
- **Erinome:** Real scenes rebuilt in simulation, where you can rank policies cheaply and at scale.
- **Iapetus:** So it's like a sports academy: drill from every awkward angle, then scrimmage in a rebuilt stadium.
- **Erinome:** And that loop — diverse practice plus reconstructed arenas — is how generalist dexterity emerges.
### [SLIDE 15] sl_14_partial-observability-is-the-unsolved-core
**DIALOGUE:**
- **Iapetus:** Okay, with all this progress, what's the part that still humbles everyone?
- **Erinome:** Partial observability — and ENACT makes it vivid. It evaluates embodied cognition with world modeling of egocentric interactions.
- **Iapetus:** Egocentric meaning first-person, only seeing what's in front of you?
- **Erinome:** Right. And they plot accuracy against how far ahead you reason. The multimodal models decay sharply over the horizon.
- **Iapetus:** While humans?
- **Erinome:** Stay near the ceiling. People track what's out of view almost effortlessly; the models lose the thread fast.
- **Iapetus:** Like the difference between someone who remembers where the keys went and someone who only knows what's currently on screen.
- **Erinome:** That's it. Reasoning about the unseen is the unsolved core.
### [SLIDE 16] sl_15_spatial-belief-and-active-exploration-are
**DIALOGUE:**
- **Iapetus:** So if you can't see everything, how do you navigate at all?
- **Erinome:** CitySeeker frames navigation as exactly that problem — an active-exploration loop. You hold a belief about where things are and update it as you move.
- **Iapetus:** Belief as in a best-guess map in your head?
- **Erinome:** Right, a guess you keep correcting. And it's active — you deliberately go look to reduce uncertainty, not just wait for info.
- **Iapetus:** Like wandering a new city: you have a rough mental map and you peek down a street to confirm it.
- **Erinome:** And the work shows precisely where current agents break — they fail to update the belief well, or don't explore to resolve doubt.
- **Iapetus:** So navigation isn't really about moving, it's about managing what you don't know.
- **Erinome:** That reframing is the whole point — belief plus exploration is the navigation.
### [SLIDE 17] sl_16_memory-becomes-a-first-class-architectural
**DIALOGUE:**
- **Iapetus:** If holding a belief matters this much, where does the agent actually keep it?
- **Erinome:** That's the shift here — memory becomes a first-class part of the architecture. The ELMUR-style stack bolts on an external memory bank.
- **Iapetus:** External, like a notebook the model writes to and reads from?
- **Erinome:** There's a retrieval policy that decides what to pull back, feeding a transformer backbone that picks actions, all under a POMDP.
- **Iapetus:** POMDP being the formal name for 'you can't see the whole state'?
- **Erinome:** Right — partial observability, formalized. And memory is how you survive it.
- **Iapetus:** So instead of cramming everything into the model's head, you give it a filing cabinet.
- **Erinome:** And deciding what to file and fetch becomes a real design problem, not an afterthought.
### [SLIDE 18] sl_17_composable-and-modifiable-spatial-memory-e
**DIALOGUE:**
- **Iapetus:** Can that memory be smarter than just one big log, though?
- **Erinome:** Yes — Building Spatial World Models from Sparse Transitional Episodic Memories composes memory across timescales using a product of experts.
- **Iapetus:** Product of experts — blending several specialists' opinions?
- **Erinome:** Right, short-term and long-term memories voting together, then feeding a diffusion world model. Plus there's S-Wing, a modifiable spatial memory bank.
- **Iapetus:** Modifiable as in you can edit the map after the fact?
- **Erinome:** Exactly — rearrange a room, update the memory, and the plan adapts without retraining.
- **Iapetus:** Like sticky notes on a map you can peel off and move when the furniture changes.
- **Erinome:** And composable plus modifiable memory is what makes flexible planning possible.
### [SLIDE 19] sl_18_offline-rl-is-mechanism-engineering-agains
**DIALOGUE:**
- **Iapetus:** What about learning purely from a fixed dataset, no live robot?
- **Erinome:** That's offline RL, and ADM-v2 treats it as mechanism engineering against one specific enemy: out-of-distribution action error.
- **Iapetus:** Out-of-distribution meaning the model wants to try a move it never saw in the data?
- **Erinome:** Right, and it wildly overestimates how good that unseen move is. So they build a support-aware critic that stays skeptical off the data.
- **Iapetus:** Support-aware as in 'do we even have evidence for this move'?
- **Erinome:** Plus a structured actor, and each module is labeled with the failure it suppresses.
- **Iapetus:** So it's less 'big model magic,' more 'here's the bug, here's the part that fixes it.'
- **Erinome:** That honesty is the point — named mechanisms for named failures.
### [SLIDE 20] sl_19_flow-and-diffusion-policies-are-dominant-a
**DIALOGUE:**
- **Iapetus:** I keep hearing 'diffusion policy' everywhere. Are they just winning?
- **Erinome:** Dominant, yes — but contested. Block-wise Adaptive Caching plots generative policies on two axes: expressiveness against inference latency.
- **Iapetus:** Expressiveness being how rich the behaviors are, latency being how slow it is to run?
- **Erinome:** Diffusion and flow policies are gloriously expressive but often too slow for real-time control.
- **Iapetus:** So the catch is they can imagine beautiful moves but can't decide fast enough.
- **Erinome:** And caching is the lever — it reuses computation to shove a method toward deployable without gutting the expressiveness.
- **Iapetus:** Like a chef prepping ingredients ahead so dinner still comes out fast.
- **Erinome:** That's it. The fight is expressiveness versus speed, and caching is one way to cheat it.
### [SLIDE 21] sl_20_where-do-generative-policy-wins-actually-c
**DIALOGUE:**
- **Iapetus:** But do we even know why diffusion policies win? Or just that they do?
- **Erinome:** That's the uncomfortable question Demystifying Robot Diffusion Policies asks. They take the candidate explanations and test each one.
- **Iapetus:** Candidates like 'it handles multiple valid actions' or 'the architecture is special'?
- **Erinome:** Exactly — a whole menu of proposed reasons. And the key column is: is this mechanism actually necessary for the observed gains?
- **Iapetus:** So some celebrated explanations might just be... along for the ride?
- **Erinome:** Right. Strip a supposed secret sauce out and performance barely moves — turns out it wasn't the source.
- **Iapetus:** Like crediting your lucky socks for a win you'd have gotten anyway.
- **Erinome:** And separating real mechanism from folklore is exactly the contribution.
### [SLIDE 22] sl_21_constraints-and-discrete-tokens-close-the
**DIALOGUE:**
- **Iapetus:** So how do these expressive policies actually become safe to deploy?
- **Erinome:** Hard Flow gives two parallel routes. One is constrained trajectory optimization — you bolt hard constraints onto a flow-matching model.
- **Iapetus:** Hard constraints meaning rules it absolutely cannot violate, like 'never exceed this torque'?
- **Erinome:** Exactly — guarantees, not suggestions. The other route is discrete-token masked refinement, building the plan token by token.
- **Iapetus:** And both roads lead to the same place?
- **Erinome:** Feasible, real-time control. Two different philosophies converging on plans that actually obey physics and ship.
- **Iapetus:** Like one chef following strict dietary rules and another assembling a dish piece by piece — both serve a safe meal.
- **Erinome:** And that's how the deployment gap finally closes.
### [SLIDE 23] sl_22_formal-structure-re-enters-learned-plannin
**DIALOGUE:**
- **Iapetus:** Are we quietly bringing old-school logic back into all this learning?
- **Erinome:** We are. Accelerated Learning with Linear Temporal Logic using Differentiable Simulation feeds formal modules into policy training.
- **Iapetus:** Linear temporal logic — that's writing rules about ordering, like 'always eventually reach the goal, never touch the hazard'?
- **Erinome:** And PDDL domains, the classic planning language. The trick is converting those specs into differentiable rewards.
- **Iapetus:** Differentiable so the learning can actually flow gradients through them?
- **Erinome:** Right — the symbolic rules become something the optimizer can push against, plus executable models for simulation.
- **Iapetus:** So logic isn't replacing learning, it's the scaffolding the learning climbs.
- **Erinome:** Scaffold is the exact word — formal structure guiding, not dictating.
### [SLIDE 24] sl_23_safety-spans-constraints-shielding-and-sim
**DIALOGUE:**
- **Iapetus:** When people say 'safe RL,' is that one thing or many?
- **Erinome:** Many — and BEAT maps the whole threat surface. Two axes: constraint enforcement versus adversarial robustness.
- **Iapetus:** So enforcing rules is one worry, and someone actively attacking is a totally different one?
- **Erinome:** They plot shielding, safe exploration, reward hacking, and — the unsettling one — simulator backdoors.
- **Iapetus:** Backdoors in the simulator? As in the training environment itself is poisoned?
- **Erinome:** Right — a hidden trigger planted in the sim that makes the policy misbehave on cue later.
- **Iapetus:** So it's not just 'be careful,' it's 'someone might sabotage the gym you train in.'
- **Erinome:** And seeing all those threats on one map is how you realize safety isn't a single fix.
### [SLIDE 25] sl_24_autonomous-driving-concentrates-the-planni
**DIALOGUE:**
- **Iapetus:** Is there one domain where all of this — planning, safety, world models — collides at once?
- **Erinome:** Autonomous driving, and AutoDrive-P3 shows the full stack. Perception at the bottom, then VLM and VLA reasoning, then diffusion planning, then world-model rollouts.
- **Iapetus:** So literally every theme from today, stacked in one car?
- **Erinome:** Every layer we've discussed, and it terminates in closed-loop safety evaluation — back to that real-world utility bar.
- **Iapetus:** Closed-loop meaning you don't just predict, you check whether the whole drive actually succeeded.
- **Erinome:** Right. Driving forces the modules to cooperate because the stakes are immediate and physical.
- **Iapetus:** It's the final exam where every subject shows up on one paper.
- **Erinome:** And that's why driving concentrates the planning, safety, and world-model story so sharply.
### [SLIDE 26] sl_25_bridge-drive-theoretically-consistent-diff
**DIALOGUE:**
- **Iapetus:** And is the diffusion planning inside that car actually solid, or just trendy?
- **Erinome:** Bridge-Drive tries to make it theoretically consistent. Standard diffusion planning starts from pure noise; Bridge-Drive builds an anchor-to-trajectory bridge instead.
- **Iapetus:** Bridge meaning a principled path from a sensible anchor straight to a plan, not denoising from scratch?
- **Erinome:** Exactly, and it pays off — strong Bench2Drive success numbers. But, and they're upfront about this, there are caveats.
- **Iapetus:** The word 'still' in the title kind of warns you.
- **Erinome:** Right. Out-of-distribution behavior and data cost are flagged honestly. Cleaner theory doesn't magically erase the hard parts.
- **Iapetus:** So it's progress with an asterisk, not a victory lap.
- **Erinome:** And that candor — strong results, named limits — is a good note to end the technical stretch on.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** Okay, that was a lot of ground — world models all the way to self-driving cars.
- **Erinome:** It was, and the whole arc held: predict the world, structure the policy, then make it safe. If anything snagged your curiosity, every source is right here on screen.
- **Iapetus:** And the full report has the complete set, not just the ones we lingered on?
- **Erinome:** All of it — papers, talks, the deeper analysis. Go follow the thread that grabbed you.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** See you in the next one.
