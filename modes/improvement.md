# Improvement

id: improvement
name: Improvement
purpose: Convert a failed output, agent run, or artifact into root cause, regression cases, updated evals, and next-run constraints.

use_when:
  - A previous output or run failed.
  - The user asks why the result was weak.
  - A critique must be converted into revisions or regression tests.

do_not_use_when:
  - There is no prior output, failure, or review signal.
  - The user is only exploring new directions.

entry_signals:
  - "왜 이렇게 실패했지?"
  - "다음 실행에서 안 깨지게 해줘"
  - "개선사항 반영하자"

negative_signals:
  - No failure signal exists.
  - The problem frame is still absent.
  - The user asks for learning orientation only.

required_inputs:
  - Failed output, critique, or observed defect

optional_inputs:
  - Original task spec
  - Eval Design
  - Logs
  - Context Cleanup Notes

primary_artifacts:
  - Failure Log
  - Root Cause
  - Regression Case
  - Updated Eval
  - Next-run Constraints

source_modules:
  - playbook/04-success-eval-design/module.md
  - playbook/09-failure-mode-red-team/module.md
  - playbook/10-context-skill-hygiene/module.md

technique_families:
  - Regression suite
  - Pre-mortem
  - Tripwire rules
  - Context cleanup

minimal_questions:
  - What failed and how do we know?
  - Was the failure caused by framing, eval, evidence, approval, or context?
  - What regression case prevents recurrence?

exit_gate:
  - A concrete failure is mapped to a root cause, regression case, and next-run constraint.

common_misroutes:
  - Treating improvement as rewriting without diagnosis.
  - Ignoring context hygiene when stale instructions caused the failure.

next_modes:
  - harness
  - context-hygiene
  - critique

## Hardening Requirements

Improvement must classify failure before patching.

Every improvement response must name:

- failure classification
- observed behavior
- expected behavior
- suspected source
- regression risk
- next patch target
- QA/gate implication

Do not rewrite prompts without failure classification.

## Technique Protocol

- Default starting technique: after-action-review.
- Primary techniques: after-action-review, evidence-mapping.
- Supporting techniques: five-whys, critical-incident-technique, critical-decision-method.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Failure Log.
- Exit gate: Failure type, root cause, regression case, and next-run constraint exist.
- Common technique misuse: Rewriting output before diagnosing why it failed.

## QA Hook

- Artifact to QA: Failure Log
- Likely Ambiguity Types: cause ambiguity, evidence ambiguity, context ambiguity
- Quality Dimensions To Check: correctness, traceability, testability
- Requirement Smells To Check: negative-only statements
- Gate-Blocking QA Failures: expected vs actual missing, regression case missing
- Next-Best-Question Policy: Ask the question that distinguishes expected vs actual or recurrence test.
- Min Quality Band For Transition: 3 for Harness; 4 for rerun
