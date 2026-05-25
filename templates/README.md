# Output Templates

These are the canonical fillable artifacts produced by the Discovery-to-Harness Playbook. Use the root-level templates first. The module-specific subfolders keep the same forms colocated with their module number.

## Canonical Templates

- [Problem Frame](./problem-frame.md)
- [Reality Map](./reality-map.md)
- [Workflow / Trigger / Tool Map](./workflow-trigger-tool-map.md)
- [Eval Design](./eval-design.md)
- [Evidence Contract](./evidence-contract.md)
- [Behavior Spec](./behavior-spec.md)
- [Architecture Fit](./architecture-fit.md)
- [Approval Matrix](./approval-matrix.md)
- [Failure Mode Review](./failure-mode-review.md)
- [Context / Skill Hygiene](./context-skill-hygiene.md)

## Required Quality Fields

Every template must include:

- `Gate`: explicit pass/fail checks before moving forward.
- `Red Test`: adversarial prompts that challenge whether the artifact is superficial, unsafe, or underspecified.
- Evidence or source fields where claims need grounding.
- Owner, reviewer, or approval fields where responsibility matters.

## Quality Rule

Each completed template should be reviewable against three layers:

- `module.md`: did the interview flow produce the expected artifact?
- `technique.md`: were the underlying techniques applied with appropriate confidence?
- `RED_TEST_REVIEW.md`: can the artifact survive adversarial review?

## Completion Gate

A template is complete only when:

- Required tables or fields are filled or explicitly marked not applicable.
- Claims are tied to evidence, assumptions, or source notes.
- Gate answers are explicit.
- Red-test prompts have been answered.

## Module Copies

- [01 Problem Frame](./01-problem-framing/problem-frame.md)
- [02 Reality Map](./02-stakeholder-reality-map/reality-map.md)
- [03 Workflow / Trigger / Tool Map](./03-workflow-trigger-tool-map/workflow-trigger-tool-map.md)
- [04 Eval Design](./04-success-eval-design/eval-design.md)
- [05 Evidence Contract](./05-evidence-contract/evidence-contract.md)
- [06 Behavior Spec & Authority](./06-behavior-spec-authority/behavior-spec.md)
- [07 Architecture Fit](./07-architecture-fit/architecture-fit.md)
- [08 Approval & Governance Matrix](./08-approval-governance/approval-governance.md)
- [09 Failure Mode Review](./09-failure-mode-red-team/failure-mode-review.md)
- [10 Context / Skill Hygiene Rules](./10-context-skill-hygiene/context-skill-hygiene.md)
