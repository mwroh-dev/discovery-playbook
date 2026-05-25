# Gate Consistency Audit

Status: ready with caveats. Gate logic is directionally consistent: framing/eval/evidence/approval/verification are required before execution. The main gap is that some runtime gates require operational records not yet represented as canonical artifacts.

## Consistent Gate Rules

- Problem Frame precedes Eval Design, Evidence Contract, and Failure Mode Review.
- Workflow / Trigger / Tool Map precedes Approval Matrix and Architecture Fit.
- Eval Design precedes Harness execution and maker-checker loops.
- Approval Matrix precedes external write/send/delete/payment actions.
- Agent Task Spec requires Eval Rubric, Evidence Contract, Approval Boundary, and Stop Conditions.
- Multi-agent orchestration requires explicit justification.
- Completion requires verification output or QA report.
- Model confidence is not accepted as verification.

## Potential Early Transitions

| Gate Area | Risk | Files | Recommendation |
| --- | --- | --- | --- |
| Critique without artifact | Lightweight critique is allowed | router conflict rules, evals | OK if runtime prevents full red-team without target. |
| Harness mode entry | Harness can be secondary before prerequisites exist | modes/harness.md, router conflict cases | OK if execution readiness gate blocks output. |
| Context hygiene | Can warn/block due to stale context | source grounding, agent runtime | OK only if D-level heuristic is not sole hard gate for execution/approval. |

## Contradictions Found

No direct contradiction was found where one layer allows an action that another explicitly forbids. The risk is under-specification, not contradiction.

## Impossible or Missing Artifacts

Runtime gates currently require records that are not registered or templated:

- Verification Method
- Verification Output
- QA Report
- Trace Plan
- Context Boundary
- Worker Output Contract
- Merge Plan
- Audit Log

These are not impossible, but they must be mapped to existing artifacts or registered before runtime integration.

## Circular Dependency Check

No hard circular dependency was found. The closest loop is:

- Failure Mode Review feeds Regression Suite / Eval Design.
- Eval Design is also required before Failure Mode Review.

This is acceptable as an iterative refinement loop if the runtime distinguishes initial Eval Design from updated Eval Design.

## Required Before Runtime

- Define gate status enum: `pass`, `warn`, `blocked`, `needs_human_review`, `defer`.
- Add field-vs-artifact dependency mapping.
- Add runtime validator that checks eval blockers reference registered artifacts or known runtime fields.

