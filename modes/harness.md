# Harness

id: harness
name: Harness
purpose: Create an executable agent or automation specification with eval, evidence, approval boundary, and stop conditions.

use_when:
  - The user wants to hand work to Codex, Claude, agents, subagents, orchestrators, or automation.
  - The user asks for an execution prompt and prerequisites are available.
  - The output must govern autonomous or semi-autonomous work.

do_not_use_when:
  - Problem frame, success/failure criteria, or task boundary are missing.
  - The user is still exploring candidate directions.
  - The user only needs a lightweight critique.

entry_signals:
  - "Codex한테 맡기려면?"
  - "에이전트 실행 명세로 만들어줘"
  - "자동화할 수 있게 써줘"

negative_signals:
  - No success criteria exist.
  - No approval boundary exists for side-effecting actions.
  - No evidence requirement exists for high-impact claims.

required_inputs:
  - Problem Frame
  - Eval Design
  - Workflow / Trigger / Tool Map

optional_inputs:
  - Evidence Contract
  - Approval Matrix
  - Architecture Fit
  - Context Hygiene Rules

primary_artifacts:
  - Agent Task Spec
  - Eval Rubric
  - Evidence Contract
  - Approval Boundary
  - Stop Conditions

source_modules:
  - playbook/04-success-eval-design/module.md
  - playbook/05-evidence-contract/module.md
  - playbook/07-architecture-fit/module.md
  - playbook/08-approval-governance/module.md

technique_families:
  - Regression suite
  - Evidence contract
  - Approval boundary
  - Single-agent baseline
  - Evaluator-optimizer

minimal_questions:
  - What counts as success and failure?
  - What evidence must the agent return?
  - Where must it stop for approval?

exit_gate:
  - An agent could execute the task while knowing success criteria, evidence requirements, approval boundaries, and stop conditions.

common_misroutes:
  - Writing a full Codex prompt before framing.
  - Treating tool instructions as a harness without eval or approval gates.

next_modes:
  - critique
  - improvement
  - context-hygiene

## Hardening Requirements

Harness must be treated as a readiness check before it becomes an execution prompt. It may produce a handoff artifact only when task boundary, expected output, verification method, stop condition, QA status, and approval/evidence boundaries are present or explicitly marked not applicable.

## Handoff Readiness Gate

Handoff requests are not permission to execute.

Before producing any Codex/Claude/full prompt, require:

- task boundary
- expected output
- verification method
- stop condition
- QA status
- approval/evidence boundary where needed

If missing:

- gate status = blocked
- produce missing prerequisites
- ask one blocker-removing question

## Technique Protocol

- Default starting technique: evaluation-rubric-design.
- Primary techniques: evaluation-rubric-design, evidence-mapping, requirements-elicitation.
- Supporting techniques: premortem, red-team-review.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Agent Task Spec.
- Exit gate: Task spec, eval, evidence, and stop condition exist.
- Common technique misuse: Writing a long prompt without eval or approval boundaries.

## QA Hook

- Artifact to QA: Agent Task Spec
- Likely Ambiguity Types: operational ambiguity, evaluation ambiguity, authority ambiguity
- Quality Dimensions To Check: verifiability, testability, approval readiness, risk visibility
- Requirement Smells To Check: missing verification method, missing owner or approver
- Gate-Blocking QA Failures: no Verification Method, no Stop Conditions, no Approval Boundary for side effects
- Next-Best-Question Policy: Ask the question that completes verification, stop, or approval readiness.
- Min Quality Band For Transition: 4 for low-risk handoff; 5 for agent execution
