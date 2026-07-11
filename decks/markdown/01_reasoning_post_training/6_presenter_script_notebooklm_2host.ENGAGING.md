# Structured Presenter Script (NotebookLM two-host, engaging draft)

### [SLIDE 1] sl_01_llm-reasoning-post-training-and-test-time
**DIALOGUE:**
- **Iapetus:** Okay, so the theme today is reasoning — how models actually get good at thinking — and there's this whole cluster map we're walking through.
- **Erinome:** Right. Three big territories: how we train reasoning after pretraining, the rewards we use to do it, and how we spend compute at test time. They're all tangled together.
- **Iapetus:** And the anchor evidence here is a paper called LaSeR — Reinforcement Learning with Last-Token Self-Rewarding.
- **Erinome:** Which is a cute name, but the point of putting it at the center is that it touches all three territories at once.
- **Iapetus:** So it's the gravitational pull of the whole map.
- **Erinome:** Think of this slide as the table of contents you didn't know you needed. Everything downstream is a variation on one question: what are we actually rewarding?
### [SLIDE 2] s-events
**DIALOGUE:**
- **Iapetus:** Before we dive into the papers, I want to look at the event layer first.
- **Erinome:** Exactly. The slide points to Nuha Zeri keynote; Workshop on Scaling Post-training for LLMs (SPOT); The 3rd Workshop on Test-Time Updates (TTU); Latent & Implicit Thinking - Going Beyond CoT Reasoning; and Multimodal Intelligence workshop.
- **Iapetus:** So these are not decorative references. They are the conference program telling us where the energy was.
- **Erinome:** Right, and then the paper layer gives us the mechanisms: LaSeR: Reinforcement Learning with Last-Token Self-Rewarding; FAPO: Flawed-Aware Policy Optimization for Efficient and Reliable Reasoning; and ATTS.
- **Iapetus:** So the events set the agenda, and the papers make it concrete.
- **Erinome:** That is the frame for the rest of the deck.

### [SLIDE 3] sl_02_sparse-binary-rewards-under-credit-reasoni
**DIALOGUE:**
- **Iapetus:** So let's start with the reward problem. What's actually broken?
- **Erinome:** In RLVR — reinforcement learning with verifiable rewards — a model produces this whole long reasoning rollout, and at the end a verifier hands back exactly one bit. Right or wrong.
- **Iapetus:** Wait. The model writes a page of reasoning and gets graded with a single yes-or-no?
- **Erinome:** That's it. The LaSeR folks point out everything in between just vanishes. Partial credit, gone. A flawed answer that happened to land on the right number, indistinguishable from a flawless one.
- **Iapetus:** It's like grading an essay by checking only the last sentence.
- **Erinome:** A brilliant argument with one typo and a lucky guess both get the same mark.
- **Iapetus:** So the signal we train on is throwing away most of what we care about.
- **Erinome:** Which is why the next several papers are all trying to put that lost information back.
### [SLIDE 4] sl_03_flawed-positives-rlvr-rewards-guessing-and
**DIALOGUE:**
- **Iapetus:** You teased this — the lucky-guess problem. Does it have a name?
- **Erinome:** Flawed positives. The FAPO paper — Flawed-Aware Policy Optimization — names them directly. Two rollouts both pass the verifier, but one reasoned faithfully and one just jumped to the answer.
- **Iapetus:** And if both get rewarded, you're literally teaching the model that guessing works.
- **Erinome:** That's the trap. You reinforce the shortcut. Over time the model learns reasoning jumps are fine as long as it sticks the landing.
- **Iapetus:** So how do you tell them apart?
- **Erinome:** FAPO brings in a generative reward model that reads the process, not just the answer, and applies a penalty when the reasoning's broken — even if the final number's right.
- **Iapetus:** Like a math teacher docking points for skipping steps.
- **Erinome:** Exactly that. Correct answer, sloppy work, still loses marks. That's how you stop rewarding the fluke.
### [SLIDE 5] sl_04_hybrid-sparse-dense-rewards-as-a-credit-as
**DIALOGUE:**
- **Iapetus:** Okay, so penalize bad process. But that needs a denser signal than one bit.
- **Erinome:** Right, and that's the Hybrid Reinforcement paper — the 'when reward is sparse, better to be dense' one. They lay out the whole design space.
- **Iapetus:** What are the corners of that space?
- **Erinome:** On one end, verifier-only: super trustworthy, but sparse — one bit per rollout. On the other, reward-model-only: dense feedback everywhere, but you have to trust the model giving it.
- **Iapetus:** Trustworthy but quiet, versus chatty but possibly wrong.
- **Erinome:** Perfect framing. Their method, HERO, sits in between — they plot trustworthiness against gradient density and try to grab the best of both.
- **Iapetus:** So you keep the verifier as ground truth, but let a reward model fill in the gaps.
- **Erinome:** That's the credit-assignment fix in one sentence — dense where you can afford it, anchored where you can't.
### [SLIDE 6] sl_05_where-reward-lands-sparse-but-critical-tok
**DIALOGUE:**
- **Iapetus:** Here's a question I keep having: when RL improves reasoning, where does the improvement actually land?
- **Erinome:** Great question, and the answer is surprisingly concentrated. A token-level heatmap shows the gain rides on a tiny subset of critical tokens.
- **Iapetus:** Tiny how? Like the model rewrites everything but a few words do the work?
- **Erinome:** Basically. They run an ablation swapping tokens, and most of them don't matter. But touch the critical ones and the whole answer flips.
- **Iapetus:** So it's like editing a contract — change one clause and the entire meaning shifts, but the other ninety percent is boilerplate.
- **Erinome:** The reasoning hinges on a handful of pivot words — a 'therefore,' a sign, a choice of operation.
- **Iapetus:** Which means dense reward is partly wasted if it's not finding those pivots.
- **Erinome:** Right — the prize is figuring out which few tokens carry the load.
### [SLIDE 7] sl_06_reverse-kl-rlvr-drives-diversity-collapse
**DIALOGUE:**
- **Iapetus:** Earlier you mentioned diversity collapse. That sounds ominous. Unpack it.
- **Erinome:** It's from The Choice of Divergence paper. The culprit is a quiet technical default — reverse-KL, the divergence most RLVR setups use to keep the model close to its starting point.
- **Iapetus:** And that backfires?
- **Erinome:** Reverse-KL is mode-seeking. It chases one good mode and abandons the others. So the model gets confident and narrow — fewer ways to solve a problem.
- **Iapetus:** Like a chef who nails one dish and then forgets the whole rest of the menu.
- **Erinome:** Perfect. And it shows up as worse Pass@k — fewer distinct correct attempts — and worse out-of-domain retention. The model literally forgets.
- **Iapetus:** So the fix is a mass-covering divergence instead?
- **Erinome:** Right — one that spreads probability across modes, keeping the model broad instead of collapsing it onto a single trick.
### [SLIDE 8] sl_07_match-the-reward-distribution-don-t-just-m
**DIALOGUE:**
- **Iapetus:** So if collapse is the disease, is there a cure that's more than a band-aid?
- **Erinome:** FlowRL goes after the root. The usual move is maximize the scalar reward — just get the number up. FlowRL says match the whole reward distribution instead.
- **Iapetus:** Match the distribution? What's the difference in plain terms?
- **Erinome:** Maximizing says 'find the single best answer and pile all your weight there.' Matching says 'reproduce the full shape of what's rewarded' — including the several different good answers.
- **Iapetus:** So instead of betting everything on the favorite horse, you keep a balanced book.
- **Erinome:** Nicely put. And the payoff is trajectory diversity — the model holds onto multiple solution paths instead of funneling into one.
- **Iapetus:** Which directly fights the collapse from the last slide.
- **Erinome:** Exactly — same disease, treated at the objective level instead of patched afterward.
### [SLIDE 9] sl_08_stabilizing-and-cheapening-rlvr-with-off-p
**DIALOGUE:**
- **Iapetus:** RL is famously expensive and twitchy. Anyone making it cheaper?
- **Erinome:** CAPO does. The trick is off-policy reuse — you store old rollouts in a buffer and reuse them instead of generating fresh ones every single step.
- **Iapetus:** Wait, isn't stale data dangerous in RL? That's usually where things blow up.
- **Erinome:** It can be, yeah. So they add guardrails: they prioritize which old samples to reuse, use quantile baselines, and wrap it in trust regions.
- **Iapetus:** Trust regions being the seatbelt that stops the policy from lurching too far.
- **Erinome:** So you get the savings of reusing data without the usual instability.
- **Iapetus:** Like meal-prepping — cook once, eat several times, just don't let it spoil.
- **Erinome:** That's the whole pitch — cheaper and more stable, which for RLVR is a rare combo.
### [SLIDE 10] sl_09_does-rl-sharpen-latent-modes-or-compose-ge
**DIALOGUE:**
- **Iapetus:** Big philosophical one: does RL teach genuinely new skills, or just sharpen what's already there?
- **Erinome:** The paper with the great name — From f(x) and g(x) to f(g(x)) — says it depends on the base model's competence.
- **Iapetus:** Depends how?
- **Erinome:** At low base competence, RL just sharpens — it amplifies modes already there. But above a competence threshold, the model starts composing: it takes two separate skills and learns to compose them into a genuinely new capability.
- **Iapetus:** So like a kid who knows addition and knows grouping, and suddenly invents multiplication.
- **Erinome:** That's the exact flavor. Composition and transfer to new problems — but only once the building blocks are solid.
- **Iapetus:** So RL isn't magic; it's leverage on what's already in there.
- **Erinome:** Right, and that's why everyone obsesses over the base model before they ever start RL.
### [SLIDE 11] sl_10_what-transfers-and-how-to-select-models-be
**DIALOGUE:**
- **Iapetus:** That raises the practical question — can you predict which model will benefit before you burn the compute?
- **Erinome:** That's exactly the Breaking Barriers paper. They ask: do post-RL gains on math actually transfer to unseen domains?
- **Iapetus:** Let me guess — not always.
- **Erinome:** Not always. Some gains are domain-locked. But they find predictors — signals you can check beforehand — that tell you whether a model will transfer or just overfit to the benchmark.
- **Iapetus:** So it's like scouting an athlete — you want traits that generalize across sports, not someone who only wins on one specific field.
- **Erinome:** Perfect analogy. You're selecting for transfer, not for a single benchmark score.
- **Iapetus:** Which saves you from training a model that aces math and flops everywhere else.
- **Erinome:** Right — pick the right candidate up front, and RL pays off broadly.
### [SLIDE 12] sl_11_front-loading-reasoning-data-into-pretrain
**DIALOGUE:**
- **Iapetus:** Okay, zoom out further. When should reasoning data even enter the picture — pretraining or fine-tuning?
- **Erinome:** And the finding is front-loading wins. Inject reasoning data during pretraining, not late in SFT, and the gains are way more durable.
- **Iapetus:** Durable meaning they don't wash out later?
- **Erinome:** Late SFT gains are fragile and weirdly sensitive to data quality — a little noise and they crumble. Pretraining-baked reasoning sticks.
- **Iapetus:** So it's the difference between learning a language as a kid versus cramming it for a trip.
- **Erinome:** That's it. Early exposure becomes structural; late exposure stays surface-level.
- **Iapetus:** And they compared open recipes against proprietary ones?
- **Erinome:** They did — the timing effect holds either way, which is reassuring for anyone not sitting on a giant private dataset.
### [SLIDE 13] sl_12_self-play-co-evolution-to-cut-reliance-on
**DIALOGUE:**
- **Iapetus:** All of this needs labeled data, which is expensive. Any way around that?
- **Erinome:** R-Zero is the bold answer. It cuts human labels with self-play — a closed loop where the model trains itself.
- **Iapetus:** Trains itself how? That sounds like pulling on your own bootstraps.
- **Erinome:** Three roles from one base model. A challenger invents tasks, a solver tries to answer them, a verifier scores the result — and both networks co-evolve.
- **Iapetus:** So it's two players from the same brain, one writing harder and harder quizzes, the other learning to ace them.
- **Erinome:** Exactly — like AlphaGo's self-play, but for reasoning. The challenger keeps the difficulty right at the edge of the solver's ability.
- **Iapetus:** And no humans grading homework in the loop.
- **Erinome:** That's the dream — a curriculum that generates and grades itself.
### [SLIDE 14] sl_13_eliciting-latent-reasoning-without-full-rl
**DIALOGUE:**
- **Iapetus:** Here's a heretical thought — what if the reasoning is already in the model and we just need to coax it out?
- **Erinome:** That's COLD-Steer's whole bet. Instead of expensive RL post-training, you elicit the latent reasoning that's already in there.
- **Iapetus:** Elicit how, without retraining the thing?
- **Erinome:** Inference-time steering. Light-touch, label-light methods that nudge the model's internal state toward better reasoning while it runs.
- **Iapetus:** So it's less surgery, more steering wheel.
- **Erinome:** Good way to put it. They map these techniques against cost and control — how cheap they are versus how precisely you can guide them.
- **Iapetus:** And the trade is obvious — cheaper means less control?
- **Erinome:** Usually, yes. But for a lot of cases, a nudge at inference beats a full retraining bill.
### [SLIDE 15] sl_14_in-context-rl-improving-at-inference-from
**DIALOGUE:**
- **Iapetus:** Can a model actually get better during a single session, without any weight updates?
- **Erinome:** That's the claim in Reward Is Enough: LLMs Are In-Context Reinforcement Learners. It improves at inference from scalar rewards alone.
- **Iapetus:** Hold on — no gradient steps, no training? Just within the conversation?
- **Erinome:** Right. You feed the model a history of its past attempts and the reward each one got, and it conditions on that to produce a better next attempt.
- **Iapetus:** So it's learning from feedback the way you'd adjust at darts — throw, see where it lands, aim better next time.
- **Erinome:** Exactly, except the 'memory' is just the context window. The reward numbers are the only teacher.
- **Iapetus:** That's wild — RL with no training loop at all.
- **Erinome:** It reframes the context window as a tiny, disposable learning loop.
### [SLIDE 16] sl_15_reframing-test-time-compute-as-uncertainty
**DIALOGUE:**
- **Iapetus:** Let's shift to test-time compute. We throw more thinking at hard problems — but are we spending it well?
- **Erinome:** Often not. The Optimal Aggregation paper reframes test-time compute as uncertainty-driven allocation — spend where the model's unsure, not everywhere equally.
- **Iapetus:** So uniform voting — just sampling a bunch and taking the majority — is wasteful?
- **Erinome:** It treats every question the same. They compare it against raw PRM scoring and a calibrated blend of LLM and PRM signals.
- **Iapetus:** Calibrated meaning the confidence scores actually mean something?
- **Erinome:** And the blend wins — more accuracy per unit of compute, because it pours effort into the uncertain cases.
- **Iapetus:** Like a triage nurse — the easy cases get waved through, the hard ones get the specialists.
- **Erinome:** That's the whole reframe: compute is a budget, spend it where the doubt is.
### [SLIDE 17] sl_16_knowing-when-to-stop-early-exit-and-overth
**DIALOGUE:**
- **Iapetus:** Flip side of spending compute — can a model overthink?
- **Erinome:** Absolutely, and Dynamic Early Exit tackles it. The model learns a halting controller that stops reasoning once it's confident enough.
- **Iapetus:** Wait, models actually keep going past the point of being right?
- **Erinome:** All the time. They second-guess a correct answer, ramble, and sometimes talk themselves out of it. Extra tokens, sometimes worse results.
- **Iapetus:** So it's the student who has the answer, then keeps writing and erases the right one.
- **Erinome:** The controller learns to put the pen down. There's even an overthinking penalty that discourages the rambling.
- **Iapetus:** Which saves compute and accuracy at the same time.
- **Erinome:** Right — knowing when to stop is its own skill, and it's worth training explicitly.
### [SLIDE 18] sl_17_where-more-compute-fails-noisy-search-and
**DIALOGUE:**
- **Iapetus:** Is there a place where more compute just... stops helping entirely?
- **Erinome:** Yes, and SealQA maps it. Their benchmark raises the bar for search-augmented models, and the accuracy-versus-compute curve flattens — sometimes even declines.
- **Iapetus:** Declines? More effort, worse answers? How?
- **Erinome:** Noisy search. If the retrieved documents contradict each other, more reasoning just amplifies the confusion. You're thinking harder about garbage.
- **Iapetus:** Garbage in, more confident garbage out.
- **Erinome:** Pretty much. And there's a second failure: multimodal long chains-of-thought, where the model forgets the image partway through.
- **Iapetus:** Visual forgetting — it reasons so long it loses sight of what it was looking at.
- **Erinome:** Compute isn't a cure-all; sometimes it's pouring gas on the wrong fire.
### [SLIDE 19] sl_18_cheaper-compute-that-still-verifies-latent
**DIALOGUE:**
- **Iapetus:** If compute is the bottleneck, can we make the thinking itself cheaper?
- **Erinome:** That's the Nabla-Reasoner idea — reasoning via test-time gradient descent in latent space. Instead of generating tons of text, it optimizes a hidden representation directly.
- **Iapetus:** So the model thinks in math, not in words?
- **Erinome:** Basically. It does a little optimization loop in latent space, which is cheaper than spitting out a thousand tokens of visible reasoning.
- **Iapetus:** But then how do you know the cheap answer is actually right?
- **Erinome:** Good catch — that's the 'still verifies' part. There's a verification step on top, plus an accelerated decoding stack to keep it fast.
- **Iapetus:** So it's like solving in your head but still checking the work before you commit.
- **Erinome:** Exactly — cheaper thinking that doesn't skip the proofreading.
### [SLIDE 20] sl_19_beyond-verbal-cot-latent-reasoning-substra
**DIALOGUE:**
- **Iapetus:** We keep circling this idea of reasoning that isn't words. Is there a bigger map of it?
- **Erinome:** KaVa lays one out — it contrasts latent reasoning approaches by mechanism and by what each one replaces in the usual verbal chain-of-thought pipeline.
- **Iapetus:** So verbal chain-of-thought is the baseline everything's pushing against?
- **Erinome:** Right. Writing out 'first this, then that' is readable but slow and token-hungry. These methods swap pieces of that for compressed, internal representations.
- **Iapetus:** Like the difference between narrating every step aloud versus just... knowing.
- **Erinome:** The trade is interpretability for efficiency — you lose the readable trace, you gain speed.
- **Iapetus:** And different methods cut that deal at different points.
- **Erinome:** That's why the map matters — it tells you which part of the pipeline you're actually giving up.
### [SLIDE 21] sl_20_diffusion-and-parallel-substrates-for-reas
**DIALOGUE:**
- **Iapetus:** We've assumed models reason one token at a time, left to right. Does it have to be that way?
- **Erinome:** No, and that's where ESPO comes in, along with diffusion-based and parallel approaches. These are non-autoregressive — they don't march strictly word by word.
- **Iapetus:** Diffusion for reasoning? I thought that was an image thing.
- **Erinome:** It started there. The idea is you refine the whole answer at once, iteratively, instead of committing left-to-right. ESPO brings RL to that setting.
- **Iapetus:** And the parallel one?
- **Erinome:** Parallel-R1 — train it with SFT first, then RL, so it can think along several threads at once instead of a single chain.
- **Iapetus:** Like brainstorming on a whiteboard versus writing one careful sentence at a time.
- **Erinome:** Exactly — explore in parallel, then converge, rather than locking in every step as you go.
### [SLIDE 22] sl_21_grounding-reasoning-in-tools-code-executio
**DIALOGUE:**
- **Iapetus:** Models are bad at arithmetic but great at writing code. Can they just... use a calculator?
- **Erinome:** That's ReTool exactly — reinforcement learning for strategic tool use. The reasoning emits code, runs it, and feeds the actual result back into the trace.
- **Iapetus:** So instead of guessing what 17 times 43 is, it just computes it and reads the answer?
- **Erinome:** Right, and the RL part teaches it when to reach for the tool, not just how. Strategic, not reflexive.
- **Iapetus:** Because calling code for everything would be slow and silly.
- **Erinome:** It learns to grab the calculator for the gnarly step and reason normally for the rest.
- **Iapetus:** Grounding the reasoning in something that can't hallucinate.
- **Erinome:** That's the win — the code execution is a reality check the language alone can't give.
### [SLIDE 23] sl_22_agentic-search-and-long-context-reasoning
**DIALOGUE:**
- **Iapetus:** What happens when the problem doesn't fit in one shot — it needs searching and remembering across a lot of context?
- **Erinome:** That's the agentic territory. ASearcher builds a controller that drives tools and memory over many steps, hunting for the answer.
- **Iapetus:** And it doesn't just trust the first thing it finds?
- **Erinome:** No — and that's the key. LoongRL adds a plan-retrieve-reason-recheck loop. The recheck is the part I love: it goes back and verifies before committing.
- **Iapetus:** Like a detective who finds a clue, builds a theory, then double-checks the alibi before arresting anyone.
- **Erinome:** Perfect. And there's length transfer — train on shorter contexts, still handle much longer ones at test time.
- **Iapetus:** So it scales to long documents without being trained on giant ones.
- **Erinome:** Right — plan, gather, reason, and crucially, check yourself.
### [SLIDE 24] sl_23_chain-of-thought-is-an-interface-not-a-fai
**DIALOGUE:**
- **Iapetus:** Big uncomfortable question — when a model shows its reasoning, is that actually how it got the answer?
- **Erinome:** Often no. FaithCoT-Bench measures exactly this — instance-level faithfulness of chain-of-thought. The framing is that CoT is an interface, not a proof.
- **Iapetus:** Interface meaning... it's a story told for us, not the real computation?
- **Erinome:** Right. The explanation can look perfectly logical while the real reasoning happened somewhere else entirely.
- **Iapetus:** That's unsettling. We've been reading these traces like proofs.
- **Erinome:** And the benchmark shows detecting the unfaithful ones is genuinely hard — plus it messes with downstream calibration, since we trust confident-sounding explanations.
- **Iapetus:** Like a student who gets it right but writes a justification that has nothing to do with how they actually solved it.
- **Erinome:** Exactly — persuasive on the page, disconnected from the real work.
### [SLIDE 25] sl_24_contamination-resistant-generation-exposes
**DIALOGUE:**
- **Iapetus:** If we can't fully trust the reasoning, can we at least trust the benchmark scores?
- **Erinome:** Carefully. BeyondBench gets at contamination — the worry that models have just seen the test answers during training.
- **Iapetus:** So a high score might mean memorization, not reasoning.
- **Erinome:** Their fix is contamination-resistant generation — freshly generated problems the model couldn't have memorized. And the gap is brutal.
- **Iapetus:** Brutal how?
- **Erinome:** Apparent gains on static benchmarks largely evaporate on the dynamic ones. And as problem complexity climbs, accuracy just collapses.
- **Iapetus:** Like a student who aced the practice test because they'd already seen it, then froze on a fresh one.
- **Erinome:** Right — and removing tool access collapses it further, which tells you how much was real reasoning versus crutches.
### [SLIDE 26] sl_25_process-aware-evaluation-where-scale-and-r
**DIALOGUE:**
- **Iapetus:** Last big idea — is there a task where just scaling up flatly doesn't help?
- **Erinome:** Yes, and it's a sobering one. The systematic-reviews paper asks whether LLMs can match the conclusions of formal evidence synthesis — and the scaling axes barely move the needle.
- **Iapetus:** Which axes? More reasoning, bigger models, fine-tuning?
- **Erinome:** All three. Crank any of them and evidence-synthesis quality stays roughly flat. The bottleneck isn't horsepower.
- **Iapetus:** So what is it?
- **Erinome:** Overconfidence. The persistent failure region is the model stating firm conclusions the evidence doesn't actually support.
- **Iapetus:** Like an intern who reads three papers and confidently declares the debate settled.
- **Erinome:** Exactly — and that's a process problem, not a scale problem. You can't buy your way out of it with more compute.
### [SLIDE 27] s-resources
**DIALOGUE:**
- **Iapetus:** Okay, that was a real tour — from one stingy reward bit all the way to overconfident evidence synthesis.
- **Erinome:** And the through-line held the whole way: what we reward, what actually transfers, and whether we can even trust what we measure.
- **Iapetus:** If folks want to go deeper, everything's right here on screen.
- **Erinome:** Every paper we touched, plus the full analysis report with the complete set — go read the ones that snagged you.
- **Iapetus:** Thanks for thinking out loud with us.
- **Erinome:** Go reason responsibly. See you next time.
