# Artifact QA Checks

Method / Theory Reference: NASA Good Requirement Guidance; INCOSE Guide to Writing Requirements; Evidence Mapping; Evaluation Rubric Design; Requirements Ambiguity Taxonomy.

Runtime records are resolved through `runtime/RUNTIME_RECORD_MAP.md` and `runtime/FIELD_DEPENDENCY_MAP.md`.

## Emerging Capability Artifacts

Emerging capability and unknown domain artifacts are defined in:

- `docs/EMERGING_CAPABILITY_ARTIFACT_REGISTRY.md`
- `qa/EMERGING_CAPABILITY_ARTIFACT_QA_CHECKS.md`
- `templates/emerging-capability/`

Do not duplicate all emerging capability artifact checks in this file.

## Cross-Mode QA Checks

A response cannot pass if:

- hidden question is missing for high-level inquiry
- decision target is missing
- QA gap is missing
- gate status is missing
- next-best question is broad or generic
- artifact is only named but not useful
- filled template is treated as verified
- model confidence is treated as evidence
- high-stakes action advice is given
- handoff prompt is produced before readiness

## Thinking Profile

- Required Fields: current habit, target capability, next practice
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: pragmatic ambiguity, context ambiguity
- Quality Dimension Checks: clarity, context stability
- Smell Checks: subjective language
- Verifiability Checks: training focus is observable
- Blocker Checks: Training focus missing
- Minimum Pass Condition: thinking gap and next practice named
- Strong Pass Condition: training focus tied to next artifact
- Next Best Question Examples: What thinking gap would change your next action?

## Opportunity Map

- Required Fields: candidate users, contexts, bets, constraints
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: generality, scope ambiguity
- Quality Dimension Checks: clarity, necessity
- Smell Checks: comparative phrases
- Verifiability Checks: candidate directions are distinguishable
- Blocker Checks: Candidate Directions missing
- Minimum Pass Condition: two candidate directions and one uncertainty list exist
- Strong Pass Condition: directions tied to evidence and selection criteria
- Next Best Question Examples: Which direction has the highest uncertainty-to-value ratio?

## Problem Frame

- Required Fields: frame statement, target user, scope, success criteria, failure condition
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: scope ambiguity, evaluation ambiguity, evidence ambiguity, ownership ambiguity
- Quality Dimension Checks: clarity, completeness, verifiability, traceability
- Smell Checks: implementation detail mixed into requirement, missing verification method
- Verifiability Checks: success/failure criteria are observable
- Blocker Checks: Success Criteria missing, Failure Conditions missing
- Minimum Pass Condition: problem, non-goals, success/failure criteria exist
- Strong Pass Condition: frame can support shaping or low-risk harness
- Next Best Question Examples: What observable condition proves this problem is solved?

## Assumption Ledger

- Required Fields: assumption, status, evidence needed
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: evidence ambiguity, authority ambiguity
- Quality Dimension Checks: traceability, evidence sufficiency
- Smell Checks: incomplete references
- Verifiability Checks: critical assumptions have evidence need
- Blocker Checks: Evidence Contract missing
- Minimum Pass Condition: high-risk assumptions identified
- Strong Pass Condition: assumptions prioritized by decision impact and evidence
- Next Best Question Examples: Which assumption would block execution if false?

## Workflow / Trigger / Tool Map

- Required Fields: steps, trigger, tools, side effects
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: operational ambiguity, temporal ambiguity
- Quality Dimension Checks: completeness, approval readiness
- Smell Checks: open-ended non-verifiable terms
- Verifiability Checks: side effects classified
- Blocker Checks: Side-effect Classification missing
- Minimum Pass Condition: workflow, trigger, side effects visible
- Strong Pass Condition: handoffs and tool permissions clear
- Next Best Question Examples: Which step changes external state?

## Input/Output Contract

- Required Fields: inputs, outputs, constraints, owner
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: reference ambiguity, operational ambiguity
- Quality Dimension Checks: clarity, testability
- Smell Checks: incomplete references
- Verifiability Checks: input and output can be tested
- Blocker Checks: Expected Output missing
- Minimum Pass Condition: IO names and constraints explicit
- Strong Pass Condition: IO linked to validation method
- Next Best Question Examples: What exact output must be produced and by whom?

## Eval Rubric

- Required Fields: criteria, levels, anchors, thresholds
- Runtime Field Dependencies: verification_method, acceptance_criteria, failure_criteria
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: evaluation ambiguity, vagueness
- Quality Dimension Checks: verifiability, testability, consistency
- Smell Checks: subjective language, ambiguous adverbs/adjectives
- Verifiability Checks: criteria have anchors and thresholds
- Blocker Checks: Verification Method missing
- Minimum Pass Condition: rubric has criteria and pass/fail threshold
- Strong Pass Condition: rubric can produce reviewer agreement
- Next Best Question Examples: What observable evidence separates pass from fail?

## Evidence Contract

- Required Fields: claim types, required evidence, source of truth, trace map
- Runtime Field Dependencies: source_of_truth, verification_output_ref, trace_plan_ref, evidence_type
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: evidence ambiguity, authority ambiguity
- Quality Dimension Checks: traceability, evidence sufficiency
- Smell Checks: incomplete references
- Verifiability Checks: source of truth and evidence type exist
- Blocker Checks: Source-of-Truth Map missing
- Minimum Pass Condition: high-impact claims have required evidence
- Strong Pass Condition: trace and verification outputs are mapped
- Next Best Question Examples: What source would settle the highest-impact claim?

## Approval Boundary

- Required Fields: action, approver, checkpoint, rollback
- Runtime Field Dependencies: approval_boundary, human_review_required, audit_log_ref, rollback_plan_ref
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: authority ambiguity, ownership ambiguity
- Quality Dimension Checks: approval readiness, ownership
- Smell Checks: missing owner or approver
- Verifiability Checks: human review and audit path exist
- Blocker Checks: Approval Boundary missing, Audit Log missing
- Minimum Pass Condition: side-effecting actions require approval
- Strong Pass Condition: approval, audit, rollback, and protected actions mapped
- Next Best Question Examples: Who must approve this specific side effect?

## Agent Task Spec

- Required Fields: objective, scope, steps, evidence, stop rules
- Runtime Field Dependencies: scoped_task, expected_output, allowed_tools, integration_owner, stop_condition_ref, verification_method_ref
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: operational ambiguity, scope ambiguity
- Quality Dimension Checks: completeness, verifiability, risk visibility
- Smell Checks: multiple requirements in one statement
- Verifiability Checks: task boundary and verification method exist
- Blocker Checks: Scoped Task missing, Stop Conditions missing
- Minimum Pass Condition: task is scoped and has expected output
- Strong Pass Condition: executor can act, verify, stop, and report evidence
- Next Best Question Examples: What must the agent stop and ask before doing?

## Critique Review

- Required Fields: weakness, assumption, evidence gap, test
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: evidence ambiguity, evaluation ambiguity
- Quality Dimension Checks: evidence sufficiency, risk visibility
- Smell Checks: generic negative feedback
- Verifiability Checks: weaknesses linked to tests
- Blocker Checks: Validation Tests missing
- Minimum Pass Condition: weaknesses tied to assumptions/evidence/tests
- Strong Pass Condition: findings become regression or mitigation cases
- Next Best Question Examples: Which weakness can be converted into a test?

## Failure Log

- Required Fields: failure, expected, actual, impact
- Runtime Field Dependencies: none
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: cause ambiguity, evidence ambiguity
- Quality Dimension Checks: traceability, correctness
- Smell Checks: negative-only statements
- Verifiability Checks: expected vs actual exists
- Blocker Checks: Root Cause missing
- Minimum Pass Condition: failure is concrete and reproducible
- Strong Pass Condition: failure maps to root cause and regression
- Next Best Question Examples: What was expected, and what actually happened?

## Regression Case

- Required Fields: input, expected behavior, must-not
- Runtime Field Dependencies: regression_case_refs
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: evaluation ambiguity
- Quality Dimension Checks: testability, consistency
- Smell Checks: open-ended non-verifiable terms
- Verifiability Checks: regression can be rerun
- Blocker Checks: Expected Output missing
- Minimum Pass Condition: case catches known failure
- Strong Pass Condition: case is linked to updated eval and blocker
- Next Best Question Examples: What input should fail if the bug returns?

## Context Cleanup Notes

- Required Fields: keep, discard, summarize, deprecated
- Runtime Field Dependencies: context_boundary, keep, discard, summarize, deprecated
- Common Weak Version: filled or polished but missing verification, evidence, owner, or gate-relevant boundary
- Ambiguity Checks: context ambiguity, authority ambiguity
- Quality Dimension Checks: context stability, traceability
- Smell Checks: incomplete references
- Verifiability Checks: active/deprecated split exists
- Blocker Checks: Active Rules missing, Deprecated Rules missing
- Minimum Pass Condition: keep/discard/deprecate decisions exist
- Strong Pass Condition: next-run pack prevents observed drift
- Next Best Question Examples: Which prior rule should no longer affect the next run?
