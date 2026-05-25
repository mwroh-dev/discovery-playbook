# Critique

id: critique
name: Critique
purpose: Find weaknesses, assumptions, proxy risks, missing evidence, and failure modes in a direction or artifact.

use_when:
  - The user asks for cold review, red-team feedback, weakness analysis, or frontier-level scrutiny.
  - A direction or artifact needs stress testing.
  - The user asks whether a plan is defensible.

do_not_use_when:
  - No artifact or candidate direction exists and the user needs orientation first.
  - The user wants execution, not review.

entry_signals:
  - "냉정하게 봐줘"
  - "약점 찾아줘"
  - "레드팀 해줘"

negative_signals:
  - The user asks for broad ideation.
  - The user has no artifact and expects a full failure-mode review.
  - The issue is stale context rather than artifact quality.

required_inputs:
  - Artifact, plan, claim, or candidate direction

optional_inputs:
  - Problem Frame
  - Eval Design
  - Evidence Contract

primary_artifacts:
  - Weakness List
  - Counter-hypotheses
  - Missing Evidence
  - Validation Tests

source_modules:
  - playbook/02-stakeholder-reality-map/module.md
  - playbook/04-success-eval-design/module.md
  - playbook/09-failure-mode-red-team/module.md

technique_families:
  - Proxy detection
  - Counterfactual review
  - Spec gaming test
  - Negative examples

minimal_questions:
  - What artifact or claim should be reviewed?
  - What would be costly if wrong?
  - What evidence currently supports it?

exit_gate:
  - Weaknesses are tied to assumptions, evidence gaps, or tests rather than generic opinions.

common_misroutes:
  - Running full red-team without an artifact.
  - Confusing critique with negativity or preference.

next_modes:
  - improvement
  - framing
  - harness

## Hardening Requirements

Critique must identify the target being critiqued:

- claim
- method
- artifact
- evidence
- question list
- template completeness
- signal/hype claim

Critique must not pass a response merely because it sounds structured.
It must check:

- decision target
- evidence
- artifact impact
- QA gap
- gate effect

## Technique Protocol

- Default starting technique: red-team-review.
- Primary techniques: red-team-review, premortem, assumption-mapping.
- Supporting techniques: socratic-questioning, evidence-mapping.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Weakness List.
- Exit gate: Weaknesses are tied to evidence, assumptions, or tests.
- Common technique misuse: Performing a full red team when no target exists.

## QA Hook

- Artifact to QA: Critique Review
- Likely Ambiguity Types: evidence ambiguity, evaluation ambiguity, pragmatic ambiguity
- Quality Dimensions To Check: evidence sufficiency, risk visibility, traceability
- Requirement Smells To Check: generic negative feedback
- Gate-Blocking QA Failures: weakness not tied to evidence/assumption/test
- Next-Best-Question Policy: Ask for the target claim/artifact or the test that would prove the weakness.
- Min Quality Band For Transition: 3 for Improvement
