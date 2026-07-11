# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_evaluation-benchmarks-and-data-quality
**DIALOGUE:**
- **Iapetus:** So if I had to sum up this whole track in one breath, what's the throughline?
- **Erinome:** Honestly? It's that we've been trusting our scores way more than our scores deserve. The AIWILD talk — From Capability to Reliability and Safety — basically opens by saying: capability isn't the question anymore.
- **Iapetus:** Wait, capability isn't the question? Isn't that the whole game?
- **Erinome:** It was. But the cluster of work here is about evaluation, benchmarks, and data quality — the plumbing underneath the number. And the plumbing turns out to be leaky.
- **Iapetus:** Leaky how, like the number's just wrong?
- **Erinome:** Worse — it can be confidently wrong. A model aces the leaderboard and falls apart the second it touches the real world.
- **Iapetus:** Okay, so this is a 'trust, but verify the verifier' kind of deck.
- **Erinome:** That's the whole arc we're about to walk through.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Fred Sala keynote: The Art and Science of Benchmarking Agents; Workshop on Scaling Post-training for LLMs (SPOT); Agents in the Wild: Safety, Security, and Beyond; CAO oral talk: DISCO; and RSI workshop talk: Evaluation and RL for Self-Improving.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Local Success Does Not Compose; Proof Flow poster; and Multi-modal Data Spectrum: Multi-modal Datasets are Multi-dimensional.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_why-static-averages-no-longer-certify-depl
**DIALOGUE:**
- **Iapetus:** Okay, first real stop. What's wrong with a good old single-average leaderboard?
- **Erinome:** The AIWILD talk frames it as the difference between a grade and a contract. One average says 'this model is 87% good.' Good at what? Under what conditions?
- **Iapetus:** Right, 87% feels meaningful until you ask what it's averaging over.
- **Erinome:** It blends the easy cases and the catastrophic ones into one cozy number. The new view is a measurement contract — multiple reliability axes you certify separately.
- **Iapetus:** Like a car spec sheet instead of a single star rating? Brakes, mileage, crash safety — all listed.
- **Erinome:** That's the analogy I'd use. You'd never buy a car rated 'four stars overall' with no idea if the four stars came from the cup holders or the airbags.
- **Iapetus:** And deployment is the moment you find out which it was.
- **Erinome:** Which is exactly why a static average can't certify readiness anymore.
### [SLIDE 4] sl_03_failure-modes-that-a-single-number-cannot
**DIALOGUE:**
- **Iapetus:** So if the average is blending things, can we actually name what's getting blended away?
- **Erinome:** That's exactly what the RSI workshop talk — Evaluation and RL for Self-Improving AI — does. It maps each failure mode to how it corrupts the average, and to which contract clause would catch it.
- **Iapetus:** Give me a concrete failure mode.
- **Erinome:** Say a model fails rarely but catastrophically — leaks a secret one time in a thousand. Average that and the failure basically vanishes.
- **Iapetus:** One in a thousand sounds like rounding error, but if that one is a data breach, it's the whole story.
- **Erinome:** Right, and a single number physically cannot represent 'rare but lethal.' You need a tail-risk clause, not a mean.
- **Iapetus:** So the matrix is basically a list of 'here's what your average is lying to you about.'
- **Erinome:** And next to each lie, the specific clause that exposes it. That's the design discipline.
### [SLIDE 5] sl_04_designing-the-contract-dimensions-of-relia
**DIALOGUE:**
- **Iapetus:** Okay, contracts sound great in theory. But who decides what goes in one?
- **Erinome:** That's where Fred Sala's keynote — The Art and Science of Benchmarking Agents — comes in. He lays out the design dimensions you build the contract from, feeding into a scoring output that's actually transparent.
- **Iapetus:** Transparent meaning I can see why the score is what it is?
- **Erinome:** Right — you can trace the final number back through each dimension instead of getting one opaque digit.
- **Iapetus:** So it's like a nutrition label. Not just 'calories: 200,' but the breakdown of fat, sugar, protein.
- **Erinome:** Perfect framing. And the 'art' part of his title is that picking dimensions is a judgment call, not a formula.
- **Iapetus:** Which means two reasonable people could build different contracts.
- **Erinome:** They could — but at least the disagreement is now visible and arguable, instead of hidden inside one average.
### [SLIDE 6] sl_05_static-benchmark-scores-collapse-under-rea
**DIALOGUE:**
- **Iapetus:** Alright, let's get empirical. Does the score actually fall apart in practice, or is this all theory?
- **Erinome:** It falls apart hard. WebDS — An End-to-End Benchmark for Web-based Data Science — puts each agent's static score right next to its score on a realistic, full-workflow task.
- **Iapetus:** And the gap?
- **Erinome:** Big enough to be embarrassing. Agents that look strong in isolation crater when they have to chain the whole pipeline end to end, with a human baseline sitting comfortably above them.
- **Iapetus:** So it's like someone who aces flashcard quizzes but can't write the actual essay.
- **Erinome:** That's it exactly. The flashcards test recall; the essay tests doing the thing. Static benchmarks are the flashcards.
- **Iapetus:** And data science is brutal for this — one wrong join and everything downstream is garbage.
- **Erinome:** Right, errors compound. That's what the realistic workflow exposes and the average never could.
### [SLIDE 7] sl_06_in-the-wild-tool-use-exposes-a-robustness
**DIALOGUE:**
- **Iapetus:** Okay but surely tool use is more robust — these models call APIs all day.
- **Erinome:** You'd think. Benchmarking LLM Tool-Use in the Wild traces a multi-step chain of function calls over a hidden dependency graph, and finds a robustness floor sitting near zero.
- **Iapetus:** Near zero? On tool use specifically?
- **Erinome:** On the realistic, long chains. The problem is unknown state — the model doesn't know what some earlier call actually changed, so it acts on a stale picture and the error propagates downstream.
- **Iapetus:** Oh, like cooking from a recipe where step three secretly already used the eggs, but nobody told you.
- **Erinome:** Exactly, and you keep building on the wrong assumption. The fix they show is injecting state reminders mid-chain.
- **Iapetus:** So just telling the model 'hey, here's where things actually stand' rescues it?
- **Erinome:** Substantially, yeah. Which tells you the failure was about observability, not raw reasoning.
### [SLIDE 8] sl_07_human-centric-arenas-reverse-rankings-stat
**DIALOGUE:**
- **Iapetus:** Here's what I want to know — do these gaps actually change who wins?
- **Erinome:** They flip the leaderboard. Computer Agent Arena — Toward Human-Centric Evaluation of Computer-Use Agents — puts static-benchmark ranking next to human-preference ranking, and the order reverses.
- **Iapetus:** Reverses, as in the benchmark champ loses to the human-preferred one?
- **Erinome:** In several cases, yeah. And they annotate why — the failure categories driving each reversal.
- **Iapetus:** So a model could top the chart and still feel awful to actually use.
- **Erinome:** Right. It's the difference between a restaurant with great Yelp keywords and one people actually go back to.
- **Iapetus:** Ha — gaming the review versus earning the repeat visit.
- **Erinome:** And humans notice the things the static score systematically ignores. That's why the rankings diverge.
### [SLIDE 9] sl_08_coordination-is-a-failure-surface-scores-c
**DIALOGUE:**
- **Iapetus:** What about when you put two agents together? Does coordination just work?
- **Erinome:** Not remotely. The MALGAI talk on CooperaBench compares single-agent performance to two-agent, and maps the coordination failures right onto the communication channel between them.
- **Iapetus:** So two competent agents can be worse than one?
- **Erinome:** Frequently. Each is individually fine, but they step on each other, duplicate work, or assume the other handled something.
- **Iapetus:** Oh, that's the group project where everyone thought someone else did the slides.
- **Erinome:** And no single-agent score can ever see that, because the failure lives in the channel between them, not inside either one.
- **Iapetus:** So coordination is its own axis entirely.
- **Erinome:** A whole failure surface, invisible until you actually pair them up and watch the handoffs break.
### [SLIDE 10] sl_09_trajectory-observability-is-the-missing-ev
**DIALOGUE:**
- **Iapetus:** So we keep finding hidden failures. Is there infrastructure to actually catch them?
- **Erinome:** That's the pitch of the Holistic Agent Leaderboard — The Missing Infrastructure for AI Agent Evaluation. Log the full trajectory, then run a diagnostic layer over it underneath the surface score.
- **Iapetus:** Trajectory meaning the whole step-by-step of what the agent did?
- **Erinome:** Every action, every tool call, every decision point. The final score is just the surface; the diagnostics live in the logs.
- **Iapetus:** Like a flight recorder. The crash report tells you it crashed; the black box tells you why.
- **Erinome:** Exactly that. A leaderboard gives you the crash; trajectory observability gives you the black box.
- **Iapetus:** And without the box, you're just guessing at causes.
- **Erinome:** Which is the argument — that the logging layer is the missing piece the whole field skipped.
### [SLIDE 11] sl_10_executable-verification-catches-what-answe
**DIALOGUE:**
- **Iapetus:** Let's talk grading. We usually check if the answer matches. What's wrong with that?
- **Erinome:** Answer matching is shallow. 'Local Success Does Not Compose' — that compositional formal verification benchmark — puts answer-matching scores next to verifier-checked scores, and watches the verified ones collapse.
- **Iapetus:** Collapse where, specifically?
- **Erinome:** On the compositional tasks. Each small step looks right, the answer matches, but when you actually run end-to-end verification, the pieces don't fit together.
- **Iapetus:** So local success that doesn't compose — hence the title. Like every individual Lego brick is fine but the bridge falls down.
- **Erinome:** Beautiful analogy. Answer matching inspects each brick; executable verification has to bear weight across the whole span.
- **Iapetus:** And only the weight-bearing test catches the real problem.
- **Erinome:** Which is exactly what answer matching keeps missing.
### [SLIDE 12] sl_11_scoring-proofs-by-structure-syntax-and-sem
**DIALOGUE:**
- **Iapetus:** If answer matching is too shallow for proofs, what does deeper grading even look like?
- **Erinome:** The Proof Flow poster shows one version. A three-stage pipeline that scores a proof on structure, syntax, and semantics jointly, with the whole thing enforced over a dependency graph.
- **Iapetus:** Break those three apart for me.
- **Erinome:** Structure is whether the argument's shape holds together. Syntax is whether each step is well-formed. Semantics is whether the steps actually mean what they claim.
- **Iapetus:** So you could be syntactically perfect and semantically nonsense — grammatically flawless gibberish.
- **Erinome:** Exactly, and a single score would let that slide. Splitting the three is what catches the well-dressed nonsense.
- **Iapetus:** And the dependency graph keeps you from cheating with steps out of order.
- **Erinome:** Right — it enforces that the logic flows in a valid direction, not just that the pieces exist.
### [SLIDE 13] sl_12_process-level-checks-reveal-pass-1-hides-r
**DIALOGUE:**
- **Iapetus:** What about pass@1 — the model gets the right answer on the first try. That's solid, right?
- **Erinome:** It feels solid. But the Dagmaf poster compares pass@1 against what they call perfect reasoning rate, and there's a persistent gap between them.
- **Iapetus:** So it got the answer right but the reasoning was wrong?
- **Erinome:** Right answer, broken path. The model stumbled into the correct result through faulty logic, and pass@1 happily rewards it.
- **Iapetus:** That's the kid who gets the math answer right because two errors canceled out.
- **Erinome:** Perfect — two sign errors that cancel. The answer's correct, the understanding is zero, and the answer-level metric can't tell the difference.
- **Iapetus:** And that gap doesn't shrink as models scale?
- **Erinome:** It persists, which is the unsettling part — you can't average your way out of it.
### [SLIDE 14] sl_13_accuracy-is-not-a-proxy-for-reasoning-fait
**DIALOGUE:**
- **Iapetus:** Okay, related worry — if a model is accurate, is its stated reasoning at least honest?
- **Erinome:** Not necessarily. RFEval — Benchmarking Reasoning Faithfulness under Counterfactual Intervention — plots accuracy against faithfulness, and finds RL objectives pushing models toward high accuracy but lower faithfulness.
- **Iapetus:** Wait, training for accuracy makes the reasoning less honest?
- **Erinome:** That's the tension. The model learns to produce convincing-sounding chains that don't actually reflect how it reached the answer.
- **Iapetus:** So the explanation is a story it tells after the fact, not the real cause.
- **Erinome:** Right — and the counterfactual test is clever: change something that should change the reasoning, and check if the stated reasoning actually responds.
- **Iapetus:** Like a witness whose story stays identical even when you change the facts.
- **Erinome:** That's exactly the red flag. Accuracy and faithfulness are just two different axes.
### [SLIDE 15] sl_14_llm-judges-are-inconsistent-measurements-n
**DIALOGUE:**
- **Iapetus:** A lot of this leans on LLMs grading LLMs. How much can we trust the judge?
- **Erinome:** Less than you'd hope. TrustJudge — Inconsistencies of LLM-as-a-Judge — shows the judge's verdicts flip depending on how you collapse its score distribution into a single call.
- **Iapetus:** Wait, the same judge gives different verdicts on the same thing?
- **Erinome:** Depending on the aggregation, yes. Naive collapse produces inconsistent verdicts; a distribution-sensitive aggregation keeps them consistent.
- **Iapetus:** So it's not that the judge is dumb, it's that we're throwing away information when we squash its uncertainty.
- **Erinome:** The judge has a distribution of opinions and we crush it to one number badly.
- **Iapetus:** Like averaging a panel of judges by only listening to whoever spoke loudest.
- **Erinome:** And then wondering why the verdict changes every time. Treat the judge as a measurement, not an oracle.
### [SLIDE 16] sl_15_judges-leak-preference-for-their-own-famil
**DIALOGUE:**
- **Iapetus:** Inconsistent is bad enough. Is the judge also biased toward certain answers?
- **Erinome:** It is. The work on LLM leaderboard robustness maps bias sources against their magnitude, and a big one is judges favoring their own model family — and synthetic text that looks like their own.
- **Iapetus:** So a judge basically gives bonus points to writing that sounds like itself?
- **Erinome:** Pretty much. There's a self-recognition leak and a general agreement bias — it nods along to familiar phrasing.
- **Iapetus:** That's a teacher who unconsciously grades the essays that sound like their own writing higher.
- **Erinome:** And they quantify mitigation deltas — how much you can claw back once you know the leak is there.
- **Iapetus:** So it's not hopeless, just dangerous if you ignore it.
- **Erinome:** Right. Naming the bias is what lets you correct for it.
### [SLIDE 17] sl_16_incentive-compatible-judging-when-no-stron
**DIALOGUE:**
- **Iapetus:** Okay, but what if you genuinely don't have a stronger judge to appeal to? You're stuck, right?
- **Erinome:** Not necessarily. 'Truthfulness Despite Weak Supervision' uses peer prediction — score multiple model answers by how informative they are about each other, instead of by some superior external judge.
- **Iapetus:** Wait, the models grade each other? Doesn't that just pool their mistakes?
- **Erinome:** The clever bit is it rewards mutual informativeness, not agreement. Honest signal tends to be predictable in a way coordinated lying isn't.
- **Iapetus:** So it's incentive-compatible — telling the truth is the best move even with no answer key.
- **Erinome:** It's like a mechanism that pays people more for honest survey answers because honesty correlates across respondents.
- **Iapetus:** And lies don't correlate the same way.
- **Erinome:** Right, so the math quietly favors truth without ever needing a ground-truth oracle.
### [SLIDE 18] sl_17_rankings-are-fragile-and-demographically-c
**DIALOGUE:**
- **Iapetus:** Let's zoom out to the leaderboard itself. How stable is the final ranking, really?
- **Erinome:** Alarmingly fragile. 'Dropping Just a Handful of Preferences Can Change Top LLM Rankings' shows that removing a tiny number of preference votes can flip who's on top.
- **Iapetus:** A handful? Out of how many?
- **Erinome:** Out of enormous datasets. A few influential votes carry the whole ordering, which means it was never as robust as the rank suggested.
- **Iapetus:** That's an election decided by three people in one precinct.
- **Erinome:** And it gets thornier — they also show the ranking diverges across demographic slices. Different groups order the models differently.
- **Iapetus:** So there isn't one true ranking, there's whose preferences you happened to sample.
- **Erinome:** The leaderboard isn't a fact of nature; it's contingent on who showed up.
### [SLIDE 19] sl_18_cheaper-calibrated-evaluation-bayesian-con
**DIALOGUE:**
- **Iapetus:** Fixing all this sounds expensive. Do we have to run a million evals to get trustworthy numbers?
- **Erinome:** That's the worry the Bayesian framework paper — 'Don't Pass@k' — takes on. It maps evaluation budget against ranking fidelity and uncertainty across methods like Pass@k, Bayesian approaches, DISCO, EssenceBench, and Cost-of-Pass.
- **Iapetus:** So it's a value-for-money chart for evaluation itself.
- **Erinome:** Essentially. The point is you can get calibrated, uncertainty-aware scores without burning a fortune in compute — if you pick the right method for your budget.
- **Iapetus:** Calibrated meaning the score comes with honest error bars, not false precision.
- **Erinome:** Right. Pass@k gives you a confident point estimate; Bayesian gives you a number plus how sure you should be.
- **Iapetus:** Like a poll that reports the margin of error instead of pretending it's exact.
- **Erinome:** And often for less total cost, which is the part that makes it adoptable.
### [SLIDE 20] sl_19_frontier-models-collapse-on-expert-authore
**DIALOGUE:**
- **Iapetus:** We hear 'frontier models passed the bar exam.' So they're basically expert-level now?
- **Erinome:** On generic QA, the numbers look great. But CMT-Benchmark — condensed matter theory, built by actual expert researchers — tells a very different story.
- **Iapetus:** How different?
- **Erinome:** Frontier-model success craters compared to those breezy QA leaderboard numbers. When real physicists write the questions, the models fall off a cliff.
- **Iapetus:** So the high scores were partly about the benchmark being easy, not the model being expert.
- **Erinome:** Generic QA has a lot of recallable, well-trodden material. Expert-authored theory doesn't reward memorization.
- **Iapetus:** It's the difference between a pub quiz and an oral exam with your thesis committee.
- **Erinome:** And the committee is where the illusion of expertise quietly dies.
### [SLIDE 21] sl_20_scaling-and-medical-fine-tuning-do-not-buy
**DIALOGUE:**
- **Iapetus:** Surely the fix is obvious though — bigger model, fine-tune it on medical data, done?
- **Erinome:** You'd think, but 'Can LLMs Match the Conclusions of Systematic Reviews?' tests exactly those levers — reasoning, size, medical fine-tuning, language — against expert-grounded validity.
- **Iapetus:** And the levers don't pull?
- **Erinome:** Mostly not. Cranking size and adding medical fine-tuning doesn't reliably buy you the validity an actual systematic review demands.
- **Iapetus:** So matching a real medical review is harder than just sounding medical.
- **Erinome:** Way harder. A systematic review weighs conflicting studies and reaches a careful conclusion — that's judgment, not vocabulary.
- **Iapetus:** Like hiring someone who's memorized every medical term but can't actually synthesize the evidence.
- **Erinome:** And no amount of scale automatically hands you that synthesis.
### [SLIDE 22] sl_21_realistic-synthesis-tasks-break-agents-tha
**DIALOGUE:**
- **Iapetus:** So short answers flatter models. What happens when the task is actually open-ended synthesis?
- **Erinome:** They break. A Benchmark for Deep Information Synthesis is designed so that realistic synthesis surfaces failures invisible to short-form QA — hallucination and information-management breakdowns.
- **Iapetus:** Information management meaning... keeping track of everything it's pulled together?
- **Erinome:** Right — juggling many sources, not contradicting itself, not inventing a citation to fill a gap. Short QA never stresses that.
- **Iapetus:** Because short QA is one fact in, one fact out — no juggling.
- **Erinome:** The moment you ask for a synthesized report, the model has to hold many balls in the air, and that's where it drops them.
- **Iapetus:** Like a student who nails flashcards but their term paper is full of made-up sources.
- **Erinome:** And generic QA gave that student an A. The synthesis task is what exposes it.
### [SLIDE 23] sl_22_hidden-shortcuts-when-a-benchmark-measures
**DIALOGUE:**
- **Iapetus:** Here's a sneaky one. Can a model pass a benchmark without doing the reasoning at all?
- **Erinome:** Constantly. The Multi-modal Data Spectrum work — datasets are multi-dimensional — shows two shortcut paths. A visual-question item solved from the image alone, and a molecular item solved by orientation bias.
- **Iapetus:** Wait, image alone? Without even reading the question?
- **Erinome:** Right — the answer correlates with the picture, so the model skips the actual reasoning the task was meant to test.
- **Iapetus:** And the molecule one — it's keying off which way the molecule's drawn?
- **Erinome:** An orientation artifact, not the chemistry. Both paths bypass the intended reasoning entirely.
- **Iapetus:** So the benchmark thinks it's measuring chemistry but it's measuring how the picture was rotated.
- **Erinome:** Measuring the artifact, not the skill. That's the trap — the score's real, the meaning's fake.
### [SLIDE 24] sl_23_contamination-after-rl-post-training-makes
**DIALOGUE:**
- **Iapetus:** What about plain old test data leaking into training? We can detect that, right?
- **Erinome:** Sometimes — but 'Detecting Data Contamination from RL Post-training' shows leakage entering at the RL stage, and the standard detectors just miss it.
- **Iapetus:** Why does the RL stage hide it better?
- **Erinome:** Because contamination there doesn't leave the usual memorization fingerprints the old detectors look for. It slips past quietly.
- **Iapetus:** So the cheating moved to a room with no cameras.
- **Erinome:** Nice — and their fix, Self-Critique and RL-MIA, installs new cameras. They recover the signal through policy-collapse signatures.
- **Iapetus:** Policy collapse meaning the model gets suspiciously rigid on the leaked items?
- **Erinome:** Exactly — it stops exploring and snaps to the memorized answer, and that telltale snap is the giveaway.
### [SLIDE 25] sl_24_curation-and-verification-decide-what-trai
**DIALOGUE:**
- **Iapetus:** We've been all about evaluation. But doesn't a lot of this start way upstream, with the training data?
- **Erinome:** It does, and Skywork-Reward-V2 — scaling preference data curation via human-AI synergy — makes the case directly. Curated, verified data paths sustain or improve capability; raw-scale and unfiltered synthetic paths plateau or outright collapse.
- **Iapetus:** So more data isn't automatically better data.
- **Erinome:** Right. Dump in unfiltered synthetic text and you can actively degrade the model, not just fail to help it.
- **Iapetus:** That's the difference between eating more food and eating better food.
- **Erinome:** Perfect — calories versus nutrition. And the human-AI synergy part is how they curate at scale without grading every single example by hand.
- **Iapetus:** So humans set the standard, the AI helps enforce it broadly.
- **Erinome:** And the verified path is what keeps quality from quietly collapsing.
### [SLIDE 26] sl_25_data-quality-is-a-scaling-variable-so-the
**DIALOGUE:**
- **Iapetus:** Okay, bring it home for me. How does all this fit into one picture?
- **Erinome:** 'Scaling Laws Revisited' lands it: data quality isn't a footnote, it's a scaling variable, sitting right alongside model size and compute in how pretraining actually plays out.
- **Iapetus:** So quality belongs in the scaling law itself, not off to the side.
- **Erinome:** And the closing move ties the whole deck together: wrap any raw score in a measurement contract — provenance, a quality parameter, a contamination audit, an artifact audit.
- **Iapetus:** So we end where we started — the score is a measurement, not a verdict.
- **Erinome:** Right. A naked number tells you almost nothing; the same number with its provenance and audits attached is something you can actually trust.
- **Iapetus:** Like a lab result that's meaningless without the methodology page.
- **Erinome:** And that's the thesis of this entire track in one line.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** That was a lot of ground — and I genuinely trust scores less now, in a good way.
- **Erinome:** That's the right takeaway. And everything we touched is up on screen — every talk, every paper, every poster.
- **Iapetus:** So if one of these grabbed you, go straight to the source.
- **Erinome:** And the full analysis report has the complete set, with all the detail we couldn't fit.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** Go read a contract, not just a number. See you next time.
