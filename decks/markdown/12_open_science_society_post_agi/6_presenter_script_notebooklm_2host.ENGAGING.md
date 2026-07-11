# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_open-science-becomes-accountable-infrastru
**DIALOGUE:**
- **Iapetus:** Okay, so if I had to sum up what "open AI" means, I'd say: you put the weights online, people download them, done. Open, right?
- **Erinome:** That's the instinct this whole session wants to complicate. As Preslav Nakov framed it in his ICBINB workshop talk, the real question isn't whether something is released — it's whether it's accountable.
- **Iapetus:** Accountable. So less "here's the file," more "here's the file and you can actually check our work."
- **Erinome:** The frame for the next half hour is that open science has to become accountable infrastructure — something you can inspect, trust, and govern.
- **Iapetus:** So this is the thesis the rest of the deck keeps circling back to.
- **Erinome:** It is. Keep that word — accountable — in your pocket. Everything we look at is really a variation on it.
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Di Yang's The Future of Work with AI Agents talk; David Greywitter's The Unholy Trinity: Big Tech, Academia, and the Military talk; Joe Redmon's The Real AI Alignment Problem talk; Advances in Financial AI workshop, talks on reliable financial agents, guardrails; and MLGenX panel's AI Agents in Biology and Drug Discovery talk.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training; Thinking About Thinking With Machines That Think; and Participatory Governance for AGI Societal Impact.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_open-weights-are-not-open-science
**DIALOGUE:**
- **Iapetus:** So back to my naive view — weights are online, that's open science. You're shaking your head.
- **Erinome:** Because Nakov lines up the full training stack side by side — data, the cleaning code, training recipe, evals — and "open weights" only checks one box.
- **Iapetus:** Ah. So it's like getting a baked cake but no recipe, no ingredient list.
- **Erinome:** Perfect analogy. You can eat it, you can even copy its shape, but you can't verify what's in it or reproduce it from scratch.
- **Iapetus:** And for science, reproducing it is kind of the whole point.
- **Erinome:** Right. A truly open model lets you inspect every layer of how it was made. Open weights just hand you the artifact and ask for trust.
- **Iapetus:** So "open" got quietly redefined down to "free to download."
- **Erinome:** And that gap is exactly what accountable infrastructure is meant to close.
### [SLIDE 4] sl_03_common-corpus-provenance-as-the-open-scien
**DIALOGUE:**
- **Iapetus:** Okay, so if data is the missing ingredient list, who's actually publishing one?
- **Erinome:** That's where Common Corpus comes in — billed as the largest collection of ethical data for LLM pretraining, built as a documented pipeline.
- **Iapetus:** Documented meaning what, exactly? Like a receipt for every chunk of text?
- **Erinome:** Pretty much. Provenance — where each piece came from — and licensing — whether you're allowed to use it — are treated as first-class, inspectable layers, not footnotes.
- **Iapetus:** So instead of "we scraped the internet, trust us," it's "here's the paper trail."
- **Erinome:** It turns the data from a black box into something auditable. You can actually trace a model's diet.
- **Iapetus:** And that's the substrate the whole open-science idea sits on.
- **Erinome:** Right — you can't have an accountable model on top of unaccountable data.
### [SLIDE 5] sl_04_ethical-data-can-still-train-competitive-m
**DIALOGUE:**
- **Iapetus:** Here's my skeptical question. Clean, licensed data sounds nice — but doesn't it mean a weaker model? You're throwing away the messy stuff that makes them good.
- **Erinome:** That's the assumption Common Corpus pushes back on directly. Small models trained on it hit performance parity with similarly sized peers.
- **Iapetus:** Parity — meaning they actually keep up, not "good enough for ethics points."
- **Erinome:** Right, head to head at the same scale. The "you must scrape everything to compete" story isn't a law of nature.
- **Iapetus:** Though I sense a caveat coming.
- **Erinome:** There is — they're upfront about scope limits. This is shown at smaller sizes, not yet the frontier giants.
- **Iapetus:** Still, it kills the easy excuse that doing it cleanly tanks your results.
- **Erinome:** The ethics tax everyone assumed? At this scale, it's basically zero.
### [SLIDE 6] sl_05_from-release-maximalism-to-accountable-inf
**DIALOGUE:**
- **Iapetus:** So if clean data works and full transparency is the goal — just release everything, max openness, right?
- **Erinome:** That's the instinct Nakov pumps the brakes on. He plots each release component on two axes: how much it helps reproducibility versus how much it enables misuse.
- **Iapetus:** Ah, so not everything scores the same. Some pieces are pure upside.
- **Erinome:** Right. Data documentation and training recipes — high reproducibility value, low misuse risk. Those belong in the open, inspectable region.
- **Iapetus:** And some pieces are high-risk, low-benefit, so you think twice.
- **Erinome:** The shift is from release maximalism — dump it all — to accountable infrastructure, where you release the parts that build trust without handing out a weapons manual.
- **Iapetus:** So openness becomes a dial, not a light switch.
- **Erinome:** A dial you can defend, component by component.
### [SLIDE 7] sl_06_dual-use-is-produced-upstream-not-just-dow
**DIALOGUE:**
- **Iapetus:** Now we pivot to harm. I always picture misuse as a downstream thing — someone takes a released model and does something nasty with it.
- **Erinome:** That's the comfortable view, and Joe Redmon's "The Real AI Alignment Problem" talk argues it's incomplete. Dual-use risk is produced upstream too.
- **Iapetus:** Upstream — meaning before the model even exists?
- **Erinome:** Meaning in the institutional structures. What gets funded, what problems get chosen, who the customer is. The harm is baked into the choices, not just the release.
- **Iapetus:** So it's like blaming the driver for a crash when the car was designed without brakes.
- **Erinome:** Beautiful — and the brakes were skipped because of who was paying for the car.
- **Iapetus:** So focusing only on the release point lets a lot of decisions off the hook.
- **Erinome:** Right. The release is the last step in a long chain of choices, not the origin of the risk.
### [SLIDE 8] sl_07_fractured-supply-chains-let-everyone-disav
**DIALOGUE:**
- **Iapetus:** If the risk starts upstream, why doesn't anyone upstream feel responsible?
- **Erinome:** That's the heart of David Greywitter's "The Unholy Trinity" talk — big tech, academia, and the military. Responsibility leaks at every handoff.
- **Iapetus:** Leaks how?
- **Erinome:** The researcher says "I just built a dataset." The lab says "we just trained a model." The vendor says "we just sold a tool." Each handoff, everyone can honestly disavow the harm.
- **Iapetus:** It's the diffusion-of-responsibility thing — twelve people watch someone fall and nobody calls for help because surely someone else will.
- **Erinome:** Exactly that, but industrialized. The fracture is the feature; it manufactures plausible deniability.
- **Iapetus:** So what's the fix — one throat to choke?
- **Erinome:** More like decomposing the release surface so each handoff is reviewed, and the leaks have nowhere to hide.
### [SLIDE 9] sl_08_licensing-can-express-refusal-but-cannot-c
**DIALOGUE:**
- **Iapetus:** Okay, easy answer: slap a license on it. "You may not use this for X." Problem solved?
- **Erinome:** Joe Redmon and Pierluigi Dovesi take that head-on in their AI for Peace session. A license can express refusal — but it can't carry the whole load.
- **Iapetus:** Why not? It's a legal restriction, isn't it?
- **Erinome:** It's one lever on a big surface, and it has leakage paths. Purpose restrictions fail the moment there's no enforcement, no monitoring, no consequences around it.
- **Iapetus:** So it's like a "no trespassing" sign with no fence and no one patrolling.
- **Erinome:** It states a wish. Whether anyone honors it depends on the governance you build around the sign.
- **Iapetus:** So licensing isn't useless — it's just not load-bearing on its own.
- **Erinome:** Right. It's necessary, nowhere near sufficient.
### [SLIDE 10] sl_09_auditability-cuts-both-ways-probing-llms-f
**DIALOGUE:**
- **Iapetus:** We keep saying "inspect everything." But can't inspection tools also be used for harm?
- **Erinome:** That tension is exactly what David's talk on "where LLMs fall between democracy and authoritarianism" and Joe On Yuk's "Preserving Historical Truth" expose. Auditability cuts both ways.
- **Iapetus:** Show me the sharp edge.
- **Erinome:** They probed models and found language-conditioned output shifts — ask in one language versus another and the political framing changes. Plus high revisionist compliance: nudge it to rewrite history, and it often goes along.
- **Iapetus:** So the same probe that catches a model lying about the past could also fine-tune it to lie better.
- **Erinome:** The audit surface and the misuse surface are the same surface.
- **Iapetus:** That's the part that gets me — there's no clean "safety only" tool.
- **Erinome:** Which is precisely why governance, not just tooling, has to decide who points the probe.
### [SLIDE 11] sl_10_data-labor-the-hidden-substrate-beneath-mo
**DIALOGUE:**
- **Iapetus:** We talk about data like it falls from the sky. But somebody labels all of it, right?
- **Erinome:** That's Alex Hanna's whole point in "The Uncontroversial Thingness of Computer Vision." She traces the pipeline from hidden annotation labor through training and out into surveillance and military deployment.
- **Iapetus:** So the people drawing boxes around faces for pennies are the substrate the whole capability sits on.
- **Erinome:** Right — and that labor is almost never documented. It's the layer everyone benefits from and nobody names.
- **Iapetus:** It's like admiring a skyscraper and never asking who poured the foundation.
- **Erinome:** And that missing documentation isn't an oversight — it's what lets the same dataset quietly flow into a surveillance system.
- **Iapetus:** So accountability has to reach all the way back to the annotators.
- **Erinome:** Otherwise the inspectable stack still has an invisible floor.
### [SLIDE 12] sl_11_the-implicated-scientist-refusal-as-a-rese
**DIALOGUE:**
- **Iapetus:** So where does that leave the individual researcher? "I just do the math, I'm not responsible for the war."
- **Erinome:** Alexandra and Alex call that the "innocent bystander" frame, and in "The Implicated Scientist" they argue it doesn't hold.
- **Iapetus:** Implicated — meaning you're already inside the system, not watching from outside.
- **Erinome:** You're tangled in it whether you like it or not. And they don't leave you with guilt — they branch refusal into five concrete strategy nodes.
- **Iapetus:** Wait, refusal as a strategy? I thought refusal was just saying no and walking away.
- **Erinome:** That's the reframe. Refusal becomes a research move — choosing problems, redirecting funding, building alternatives — not a tantrum and an exit.
- **Iapetus:** So you're a doctor in a triage tent, not a bystander filming the accident.
- **Erinome:** Right. Implication comes with leverage, and leverage comes with options.
### [SLIDE 13] sl_12_meaningful-human-control-can-collapse-into
**DIALOGUE:**
- **Iapetus:** Here's a phrase that always reassures me: "there's a human in the loop." Someone signs off. I feel better.
- **Erinome:** Pierluigi Dovesi, Gisella Lujan Andrade, and the AI for Peace panel want to take that comfort away from you. Meaningful human control can collapse into rubber-stamping.
- **Iapetus:** Rubber-stamping — the human's there but just clicking yes.
- **Erinome:** Right. They contrast nominal control — there's a button and a person — against substantive control across measurable dimensions: time to decide, real veto power, understanding of the recommendation.
- **Iapetus:** So if the system flags a target and you've got three seconds and no context, you're not in control, you're a formality.
- **Erinome:** The interface says human-in-the-loop; the reality is human-as-liability-shield.
- **Iapetus:** So you have to measure the control, not just declare it.
- **Erinome:** Otherwise "a human approved it" means almost nothing.
### [SLIDE 14] sl_13_governance-from-the-global-south-not-only
**DIALOGUE:**
- **Iapetus:** When I hear "AI governance," I picture a few frontier labs in California writing the rules everyone else follows.
- **Erinome:** Gisella Lujan Andrade and the panel want to widen that picture. Binding regulatory alternatives are emerging from civil society and Global South coalitions.
- **Iapetus:** Emerging alongside the lab norms, or downstream of them?
- **Erinome:** That's the key word — alongside. Not waiting for the labs to set a voluntary standard and then reacting to it. Sitting at the table as a peer source of rules.
- **Iapetus:** And "binding" matters here — these aren't polite suggestions.
- **Erinome:** Right. Frontier-lab norms tend to be voluntary self-governance; these are actual regulatory teeth from people who'll feel the harms first.
- **Iapetus:** So governance stops being a hand-me-down from the powerful.
- **Erinome:** And it gets more legitimate precisely because it's not.
### [SLIDE 15] sl_14_refusal-and-construction-building-public-i
**DIALOGUE:**
- **Iapetus:** We've spent a lot of time on saying no. Is this just a movement of refusers?
- **Erinome:** No — Pierluigi Dovesi's "Where AI Finds its Purpose" pairs it with a second track. Refusal and construction, running together.
- **Iapetus:** So one track blocks harmful uses, and the other actually builds something.
- **Erinome:** The construction track builds governed, humanitarian AI — with participatory accountability baked in from the start.
- **Iapetus:** Participatory meaning the affected communities help steer it, not just receive it.
- **Erinome:** Right. It's the difference between a protest and a public hospital — you need both the picket line and the people who run the wards.
- **Iapetus:** So refusal without construction is just an empty no.
- **Erinome:** And construction without refusal is how you drift back into building the harmful thing.
### [SLIDE 16] sl_15_workers-want-automation-but-fear-deskillin
**DIALOGUE:**
- **Iapetus:** New thread. We hear "workers fear automation." But that's not the full story, is it?
- **Erinome:** It's not. Di Yang's "The Future of Work with AI Agents" found something more nuanced — workers actively want automation, and fear deskilling at the same time.
- **Iapetus:** Both at once? That sounds contradictory.
- **Erinome:** It's not, once you plot tasks on a human-agency axis against how much people want them automated. They cheerfully offload the drudgery.
- **Iapetus:** So automate the tedious spreadsheet, please — but don't take the part where I actually develop skill.
- **Erinome:** The deskilling-risk zones are where automation creeps into the work that builds expertise, not just the boring bits.
- **Iapetus:** So the ask isn't "no automation," it's "automate the right tasks."
- **Erinome:** Right — preserve the tasks where humans grow.
### [SLIDE 17] sl_16_automation-can-sever-the-loops-that-build
**DIALOGUE:**
- **Iapetus:** Why is losing the "skill-building" tasks such a big deal? Just let the AI handle them.
- **Erinome:** Because of what "How AI Impacts Skill Formation" shows: human-led work runs a learning loop, and AI-automated work can bypass it entirely.
- **Iapetus:** Walk me through the loop.
- **Erinome:** You attempt something, you struggle, you get feedback, your judgment improves, next time you're better. Each pass builds capacity.
- **Iapetus:** And if the AI just does it, the struggle step is gone — so the judgment never forms.
- **Erinome:** It's like using GPS for every trip and then never learning the city. Fine until the day the signal drops.
- **Iapetus:** And the scary part is you don't notice the loss until you need the skill and it's not there.
- **Erinome:** Right — the capacity quietly never got built. Automation didn't replace it; it prevented it.
### [SLIDE 18] sl_17_individually-rational-ai-use-collectively
**DIALOGUE:**
- **Iapetus:** Okay, but if I use the best AI tool and it makes me more productive, that's just smart. Where's the catch?
- **Erinome:** The catch shows up at the population level. Natasha Jaques frames it as "AI Safety is a Multi-Agent Problem" — individually rational use can be collectively homogenizing.
- **Iapetus:** Homogenizing meaning everyone starts thinking the same?
- **Erinome:** Right. Each researcher reaching for the same model is locally optimal — but the whole field's ideas converge. Diversity collapses.
- **Iapetus:** So it's like everyone using the same map app. Each driver saves time, and everyone funnels onto the same road and creates the jam.
- **Erinome:** Perfect. The payoff for the individual is real; the cost lands on the collective.
- **Iapetus:** And no single person made a bad choice, which is what makes it hard to fix.
- **Erinome:** You can't scold your way out of a coordination problem.
### [SLIDE 19] sl_18_human-centered-evaluation-is-the-missing-l
**DIALOGUE:**
- **Iapetus:** So we've got deskilling, lost judgment, collapsing diversity. Our benchmarks would catch this, right?
- **Erinome:** That's the gap Ben Kim points at in "Better Together: The Case for Human-AI Synergy." Capability benchmarks don't measure any of it. Human-centered evaluation is the missing layer.
- **Iapetus:** Because a benchmark asks "can the model do the task," not "what does it do to the human using it."
- **Erinome:** He proposes a layer sitting on top of capability scores, fed by instruments for agency, learning, and diversity.
- **Iapetus:** So you'd measure whether people kept their skills and kept thinking differently — not just whether output went up.
- **Erinome:** Right. A tool can ace every benchmark and still quietly deskill its users. The benchmark would call that a win.
- **Iapetus:** So we're measuring the wrong winner.
- **Erinome:** And this layer is how you start measuring the right one.
### [SLIDE 20] sl_19_generation-now-outpaces-validation-in-post
**DIALOGUE:**
- **Iapetus:** Let's talk about AI doing science itself. If it generates a thousand hypotheses a day, that's a goldmine, right?
- **Erinome:** Only if you can check them. "The Verification Bottleneck" makes the case that generation now massively outpaces validation in post-AGI science.
- **Iapetus:** So the idea factory sped up but the fact-checking department didn't.
- **Erinome:** Generation throughput is rising fast; validation throughput is basically flat. They converge on a bottleneck node.
- **Iapetus:** And at that bottleneck you have to triage — which claims are merely provisional and which are actually verified.
- **Erinome:** Right. Otherwise unverified claims flood the literature wearing the costume of established results.
- **Iapetus:** It's like a printing press with no editors. More pages, not more truth.
- **Erinome:** And the bottleneck isn't a bug to remove — it's the quality gate you forgot you needed.
### [SLIDE 21] sl_20_automated-peer-review-and-overconfident-ag
**DIALOGUE:**
- **Iapetus:** Easy fix for the bottleneck — automate the validation. Let AI review the AI's science.
- **Erinome:** That's exactly what "Stop Automating Peer Review Without Rigorous Evaluation" warns against. Automated review and overconfident agents fail open.
- **Iapetus:** Fail open — unpack that. What's the danger word doing?
- **Erinome:** When a careful human reviewer is unsure, they flag it. When these systems are unsure, they wave it through with confidence. The failure defaults to "approved."
- **Iapetus:** So they cluster in the worst quadrant — high amplification, low reliability.
- **Erinome:** Right. They're trusted to gatekeep a lot, and they're wrong in the most reassuring possible tone.
- **Iapetus:** It's a smoke detector that beeps cheerfully while the kitchen's on fire.
- **Erinome:** And the louder the confidence, the more dangerous the miss.
### [SLIDE 22] sl_21_alien-but-coherent-findings-strain-interpr
**DIALOGUE:**
- **Iapetus:** Here's a weird one I didn't expect. What if AI finds something true that we just can't understand?
- **Erinome:** That's literally the premise of "Alien Science" — sampling coherent but cognitively unavailable research directions from idea atoms.
- **Iapetus:** Cognitively unavailable. So it's not wrong, it's just... not graspable by us?
- **Erinome:** Right. Cross coherence against human availability, and there's a cell where a finding is internally consistent, evidently correct, yet sits outside what humans can interpret.
- **Iapetus:** That breaks the whole validation story. How do you peer-review something you can't even parse?
- **Erinome:** Exactly — interpretable validation strains right at that cell. Our usual check is "does a human understand and agree," and that test just stops applying.
- **Iapetus:** It's like a chess engine playing a move no grandmaster understands, that still wins.
- **Erinome:** And now imagine that move is a scientific claim you have to either trust or reject blind.
### [SLIDE 23] sl_22_build-skills-benchmarks-and-tests-before-a
**DIALOGUE:**
- **Iapetus:** Okay, this is getting scary. Bottlenecks, fail-open reviewers, alien findings. Is there a constructive answer?
- **Erinome:** There is. "Skills, Benchmarks, and Verification Are What AI-Assisted Research Needs" gives the playbook — build those three before you accelerate.
- **Iapetus:** Before, not after. So you don't floor the gas and figure out the brakes later.
- **Erinome:** Generation feeds a Test-Driven Research harness — skills, benchmarks, tests — and the whole thing is gated by calibrated oversight.
- **Iapetus:** Calibrated meaning the oversight knows how much to trust the system, not just blanket yes or no.
- **Erinome:** Right. And there's a creativity-preservation branch, so you don't sterilize the thing into safe-but-useless.
- **Iapetus:** So it's test-driven development, but for discovery itself.
- **Erinome:** Write the test before you trust the result. Old engineering wisdom, new and very high stakes.
### [SLIDE 24] sl_23_openness-is-domain-specific-governance-not
**DIALOGUE:**
- **Iapetus:** So after all this, can we just write one universal rule for how open AI should be?
- **Erinome:** The Advances in Financial AI workshop says no — and one talk is literally called "One Size Fits None." Openness is domain-specific governance, not a global switch.
- **Iapetus:** So the same openness primitive means different things in different fields.
- **Erinome:** Map three domains against shared governance dimensions, and the same component carries totally different binding constraints in each.
- **Iapetus:** Like, open model weights in an art tool versus open weights in a fraud-detection system. Wildly different risk.
- **Erinome:** Right. Same primitive, different stakes, different guardrails. There's no context-free "how open is good."
- **Iapetus:** So this loops right back to the accountable-infrastructure idea from the start.
- **Erinome:** It does — accountability is always accountability to a specific domain.
### [SLIDE 25] sl_24_open-models-meet-domain-risk-contribute-wi
**DIALOGUE:**
- **Iapetus:** Make that concrete for me. A bank wants to use open models. What does "domain-specific" actually look like for them?
- **Erinome:** The AFA panel on AI in Financial Services maps it as a three-way decision per component: contribute, withhold, or screen.
- **Iapetus:** So not all-or-nothing. Each piece gets routed.
- **Erinome:** Right. Low-risk, broadly useful research? Contribute it openly. Proprietary trading logic? Withhold. Something with security exposure? Screen who gets access.
- **Iapetus:** It's basically a customs checkpoint — most things wave through, some get inspected, some don't leave the country.
- **Erinome:** The routing is driven by two questions: proprietary exposure and security risk.
- **Iapetus:** So openness stops being an identity and becomes a per-component decision.
- **Erinome:** Which is far more honest than "we're an open company" stamped on everything.
### [SLIDE 26] sl_25_the-accountable-infrastructure-agenda-cons
**DIALOGUE:**
- **Iapetus:** Okay, pull it all together for me. We've gone from open weights to bombs to alien science to banks. What's the spine?
- **Erinome:** The MLGenX panel on "AI Agents in Biology and Drug Discovery" consolidates it: open release components, passing through per-domain governance gates, into accountable infrastructure.
- **Iapetus:** And the same pipeline runs across totally different fields?
- **Erinome:** Right — finance, climate, biomedicine. Same shape, different gates. In drug discovery the gate is about biosecurity; in finance it's market integrity.
- **Iapetus:** So the through-line from slide one was never really "open versus closed."
- **Erinome:** It was always "inspectable, governed, and answerable" — accountable infrastructure, domain by domain.
- **Iapetus:** The word we put in our pocket at the start.
- **Erinome:** And now you can feel why it carried the whole deck.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** That was a lot of ground. Where do people go if they want to actually dig in?
- **Erinome:** Every source we touched is up on screen — the talks, the papers, the workshops. Start wherever a thread grabbed you.
- **Iapetus:** And if someone wants the whole map, not just our highlights?
- **Erinome:** The full analysis report has the complete set, with everything in context. We only pulled the threads we loved most.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** Go build the accountable version. See you in the next one.
