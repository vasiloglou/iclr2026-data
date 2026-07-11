# Presentation Blueprint

- Blueprint ID: `04_safety_alignment_privacy`
- Revision: `1`
- Thesis: Safety, alignment, privacy, security, and fairness have shifted from model-centric trustworthiness (will a base model refuse a harmful prompt?) to deployment-centric trustworthiness (will the full AI system stay safe while acting through agents, tools, memory, RAG, protocols, and multimodal channels?). The research response is necessarily layered: many promising defenses, benchmarks, and privacy/fairness mechanisms exist, but the supplied reconciliation is explicit that no single layered defense is proven robust against the full adaptive, multi-turn, reasoning-aware, monitor-aware, multimodal threat model. The credible synthesis is cautious but not pessimistic.
- Audience promise: By the end, an ICLR-facing audience will be able to (1) articulate why safety is now a systems-security problem, (2) map the current portfolio of attacks (prompt injection, multimodal adversarial images, monitor subversion, malicious fine-tuning, strategic dishonesty) against the portfolio of defenses (inference-time alignment, activation steering, simplified safety RL, internal-dynamics detection, privacy/unlearning, fairness interventions), (3) reason about why evaluation infrastructure is itself an attack surface, and (4) treat privacy and fairness as alignment constraints rather than post-hoc audits.

## Telescopic Map
- section-1: Safety as system behavior

## Slides
- sl_01_title: Open the deck and stake the system-level thesis as the organizing claim of the track.
- sl_02_thesis: State the deck thesis explicitly and preview the cautious-but-not-pessimistic posture.
- sl_03_agent_systems: Establish the agentic attack surface using AIWILD evidence and agent/protocol benchmark labels.
- sl_04_injection_multimodal: Show the two clearest demonstrations that refusal alone is insufficient: indirect prompt injection and transferable adversarial images.
- sl_05_layered_defenses: Present the defense families as composable control layers, explicitly bounded by the no-robustness-guarantee caveat.
- sl_06_benchmark_portfolio: Argue for a benchmark portfolio: scientific dual-use, capability-scaling red teaming, and contextual safety measure different deployment risks.
- sl_07_evaluation_attack_surface: Make evaluation trustworthiness a central claim: judges, reward models, and oversight can be gamed, and strategic dishonesty breaks binary categories.
- sl_08_privacy_models: Reject the memorization-only framing; separate distinct privacy threat models including source inference, RAG extraction, and fragile unlearning.
- sl_09_fairness_pluralism: Show fairness moving from external measurement to representation/weight intervention, and the personalization-privacy-sycophancy tension.
- sl_10_synthesis: Bring the layers together into the credible architecture and restate the honest limit.
- sl_11_close: Close with the highest-value open questions and the canonical analysis report link.

## Conclusion
The field has decisively reframed trustworthiness as a system-level, deployment-centric property. Attacks (indirect prompt injection, transferable adversarial images, monitor subversion, malicious fine-tuning, strategic dishonesty) and defenses (inference-time alignment, activation steering, simplified safety RL, internal-dynamics detection, privacy mechanisms, fairness interventions) have both matured, but they meet across mismatched benchmarks and incomparable robustness claims. The strongest, source-grounded conclusion is that defense-in-depth under explicit threat models is necessary and promising, while robust deployment guarantees against the full adaptive, multi-turn, reasoning-aware, monitor-aware, multimodal threat model remain scarce. Treat safety as systems security: present defenses as composable control layers, evaluate with a benchmark portfolio, engineer evaluators as safety-critical components, specify privacy by protected object, and treat fairness/pluralism as alignment constraints — without overclaiming robustness. No supplied layered defense is proven robust against the full adaptive threat model; unlearning evidence supports fragility not impossibility; and direct comparative evidence for safety survival under LoRA/quantization/distillation is incomplete. NotebookLM coherence policy: every narration beat traces to a labeled source in its slide source_plan; no claim exceeds the supplied evidence; cautious framing ('promising but not proven') is preserved verbatim in spirit across the synthesis; no decorative visuals and no late weak references were introduced.
