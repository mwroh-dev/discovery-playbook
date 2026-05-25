# Framing

id: framing
name: Framing
purpose: Separate symptom, cause, goal, non-goal, failure cost, assumptions, and decision criteria.

use_when:
  - The user is unsure whether they are solving the right problem.
  - Success or failure criteria are missing.
  - A solution-shaped request needs to be converted into a problem statement.

do_not_use_when:
  - The user is only brainstorming with no candidate direction to inspect.
  - A narrow implementation fix already has explicit acceptance criteria.

entry_signals:
  - "이게 맞는 문제인지 모르겠어"
  - "문제 정의부터 잡자"
  - "요구가 너무 모호해"

negative_signals:
  - The user requests broad ideation.
  - The artifact to critique is already complete.
  - The immediate blocker is stale context rather than problem ambiguity.

required_inputs:
  - Raw request or candidate direction
  - Target user or stakeholder hypothesis

optional_inputs:
  - Existing solution idea
  - Observed evidence
  - Prior failure

primary_artifacts:
  - Problem Frame
  - Non-goals
  - Assumption Ledger
  - Failure Conditions

source_modules:
  - playbook/01-problem-framing/module.md
  - playbook/02-stakeholder-reality-map/module.md

technique_families:
  - Frame lock
  - 5 Whys
  - Non-goals
  - Failure conditions

minimal_questions:
  - What observable change would prove this problem is solved?
  - Who experiences the pain directly?
  - What is explicitly out of scope?

exit_gate:
  - A reviewer can distinguish in-scope vs out-of-scope work and name one observable failure condition.

common_misroutes:
  - Treating the first proposed solution as the problem.
  - Asking too many workshop questions when one gate question is enough.

next_modes:
  - shaping
  - harness
  - critique

## Hardening Requirements

Framing must distinguish:

- prompt completeness problem
- uncertainty discovery problem
- unknown domain entry problem
- high-stakes boundary problem
- handoff-readiness problem

For each framing response, include:

- known / unknown / must validate
- blocker
- gate status

For high-stakes inquiry, require:

- learning-only claims
- expert-review claims
- prohibited action advice
- evidence quality requirement
- approval/safety boundary

## Technique Protocol

- Default starting technique: requirements-elicitation.
- Primary techniques: requirements-elicitation, socratic-questioning, jobs-to-be-done, assumption-mapping.
- Supporting techniques: five-whys, stakeholder-mapping.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Problem Frame.
- Exit gate: Problem, non-goals, failure condition, and success criteria are explicit.
- Common technique misuse: Treating the first solution as the problem.

## QA Hook

- Artifact to QA: Problem Frame
- Likely Ambiguity Types: scope ambiguity, evaluation ambiguity, evidence ambiguity, ownership ambiguity
- Quality Dimensions To Check: clarity, completeness, verifiability, traceability
- Requirement Smells To Check: implementation detail mixed into requirement, missing verification method
- Gate-Blocking QA Failures: no failure condition, no success criteria, solution embedded as problem, target stakeholder unclear
- Next-Best-Question Policy: Ask the question that removes the highest-impact blocker in problem/eval readiness.
- Min Quality Band For Transition: 3 for Shaping; 4 for Harness
