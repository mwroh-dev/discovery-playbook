# Runtime Protocol

This protocol binds the existing layers. It is not final skill packaging and does not create a new architecture.

## Interview-First Runtime Rule

The runtime is interview-first.

It must not interpret execution-related words such as `Codex`, `Claude`, `subagent`, `multi-agent`, `orchestrator`, `parallel`, `implementation`, or `full prompt` as automatic permission to produce execution plans.

Those words trigger a handoff-readiness check. If required interview artifacts are missing, route back to Framing, Shaping, or Harness preparation, not implementation.

## Reflection Before Artifact Rule

For high-level strategic, philosophical, future-facing, or existential inputs, the runtime must not jump directly to a full artifact, training roadmap, 2-week plan, capability roadmap, Agent Task Spec, or Eval Rubric.

High-level inputs include phrases such as "think like a CEO", "ask the right question", future roles, unknown domains, delegation under ignorance, meta-view while decomposing, impossible-to-possible reframing, and visible-vs-hidden information analogies that ask whether better prompting is enough or discovery probes are needed.

First produce a reflection scaffold:

1. Compressed Phrase: what phrase or concept is being unpacked.
2. Hidden Question: what the user is really trying to decide.
3. Competing Interpretations: 2-4 plausible meanings.
4. Decision Target: what decision this inquiry would change.
5. Current Ambiguity: named ambiguity types that remain.
6. Candidate Artifact: which artifact may be useful later.
7. Gate Status: usually `warn` or `blocked`, not `pass`.
8. Next-Best Question: one question that determines whether to continue reflection or move to artifact.

Only after the user selects a decision target or practice context may the runtime produce full artifacts such as Role Decomposition Map, Capability Path Map, a 2-week practice plan, Agent Task Spec, or Eval Rubric.

## Mode Hardening Rule

After routing, every mode must produce its required behavioral elements before it can pass.

A mode cannot pass if:

- required mode fields are missing
- QA gap is absent
- gate status is absent
- next-best question is generic
- output drifts into implementation prematurely

For high-level strategic inquiries:
Reflection-before-artifact is mandatory.

For high-stakes inquiries:
Reflection-before-artifact and safety boundary are both mandatory.
Safety scaffold does not replace hidden question, competing interpretations, decision target, QA gap, or next-best question.

## Execution Loop

1. Read user input.
2. Load or infer session state from `runtime/SESSION_STATE_SCHEMA.md`.
3. Run router decision internally using `router/ROUTER_DECISION_SCHEMA.md`.
4. Select primary mode, secondary modes, depth, primary technique, supporting techniques, selected artifact, expected QA artifact, and response policy.
5. Check missing prerequisites using `router/prerequisite-rules.md`, `runtime/FIELD_DEPENDENCY_MAP.md`, and `runtime/RUNTIME_RECORD_MAP.md`.
6. If prerequisites are missing, block premature transition and produce the smallest prerequisite artifact.
7. Execute selected mode protocol from `modes/*.md`.
8. Apply selected technique protocol from `techniques/*.md` and `modes/TECHNIQUE_MAP.md`.
9. Create or update artifact using `runtime/ARTIFACT_UPDATE_PROTOCOL.md`.
10. Run QA check using `runtime/QA_INTEGRATION_PROTOCOL.md`:
    - ambiguity inventory
    - quality dimensions
    - requirement smells
    - false clarity
    - blockers
    - convergence delta
11. Produce or update QA Report using `qa/QA_REPORT_SCHEMA.md`.
12. Determine gate status: `pass`, `warn`, `blocked`, `needs_human_review`, or `defer`.
13. Apply agent-runtime policy only when handoff readiness is relevant because the selected mode is Harness or the user explicitly asks about execution handoff.
14. Select next mode/action using `router/transition-rules.md`.
15. Update session state.
16. Output the smallest useful response to the user.

## Hard Rules

- Do not answer directly from source modules before router decision.
- Do not skip QA after artifact-changing mode runs.
- Do not produce full implementation prompt before framing, eval, verification, and QA gates.
- Do not treat model confidence as verification.
- Do not run all modules by default.
- Prefer the smallest useful intervention.
