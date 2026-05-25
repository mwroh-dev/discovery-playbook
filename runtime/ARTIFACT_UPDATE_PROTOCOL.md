# Artifact Update Protocol

Artifacts are updated at the smallest depth that changes the decision.

## Level 0: Artifact Stub

- Use for quick scan.
- Captures only minimum decision-changing fields.
- Must include open assumptions.
- Do not create full artifact when stub is enough.
- High-level strategic inquiries start here with a reflection scaffold, not a complete artifact.
- For abstract inputs, capture compressed phrase, hidden question, competing interpretations, decision target, current ambiguity, candidate artifact, gate status, and next-best question.

## Level 1: Working Artifact

- Use for working session.
- Includes required fields, missing fields, gate, and blockers.
- QA report must identify unresolved ambiguity and next question.

## Level 2: Complete Artifact

- Use for execution/harness handoff.
- Includes evidence, eval, approval, stop condition, QA report, and runtime readiness checks.
- Do not mark complete unless QA gate passes.

## Required Update Metadata

Every artifact update must state:

- changed fields
- unresolved fields
- QA status
- next question or next gate

## Rules

- Do not treat filled fields as verified.
- Do not mark artifact complete unless QA gate passes.
- Do not add fields unrelated to the current gate.
- Do not produce a complete artifact for high-level strategic inquiry until the user selects a concrete decision target or practice context.
