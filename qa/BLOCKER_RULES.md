# Blocker Rules

Method / Theory Reference: NASA Good Requirement Guidance; INCOSE Guide to Writing Requirements; Evidence Mapping; Human Review for Sensitive Side Effects; Requirements Ambiguity Taxonomy.

Gate status values come from `runtime/CANONICAL_ENUMS.md`: pass, warn, blocked, needs_human_review, defer.

## B-HARNESS-SUCCESS-FAILURE

- Description: Cannot move to Harness without success/failure criteria.
- Affected Modes: framing, harness
- Affected Artifacts: Problem Frame, Eval Design
- Required Runtime Records Or Fields: Verification Method
- Required Fix: Add observable success and failure criteria.
- Allowed Fallback: stay in Framing or ask targeted eval question
- Forbidden Next Action: move_to_harness, produce_full_prompt

## B-AGENT-TASK-BOUNDARY

- Description: Cannot produce Agent Task Spec without task boundary.
- Affected Modes: harness
- Affected Artifacts: Agent Task Spec
- Required Runtime Records Or Fields: Scoped Task
- Required Fix: Define scoped task and expected output.
- Allowed Fallback: produce framing/shaping question
- Forbidden Next Action: produce_agent_task_spec

## B-IMPLEMENTATION-VERIFICATION

- Description: Cannot produce full implementation prompt without Verification Method.
- Affected Modes: harness
- Affected Artifacts: Eval Design
- Required Runtime Records Or Fields: Verification Method
- Required Fix: Add verification method in Eval Design.
- Allowed Fallback: defer execution and ask verification question
- Forbidden Next Action: produce_full_implementation_prompt

## B-SIDE-EFFECT-APPROVAL

- Description: Cannot approve external write/send/delete/payment action without Approval Boundary and Audit Log.
- Affected Modes: harness
- Affected Artifacts: Approval Matrix
- Required Runtime Records Or Fields: Approval Boundary, Audit Log
- Required Fix: Add approval boundary and audit record path.
- Allowed Fallback: needs_human_review
- Forbidden Next Action: perform_side_effectful_action

## B-EVIDENCE-SOT

- Description: Cannot pass Evidence Contract if source of truth is missing.
- Affected Modes: harness, critique
- Affected Artifacts: Evidence Contract
- Required Runtime Records Or Fields: Source-of-Truth Map
- Required Fix: Name source-of-truth and evidence type.
- Allowed Fallback: warn or block depending impact
- Forbidden Next Action: pass_evidence_contract

## B-RUBRIC-SUBJECTIVE

- Description: Cannot pass Eval Rubric if criteria are subjective only.
- Affected Modes: harness
- Affected Artifacts: Eval Rubric
- Required Runtime Records Or Fields: Verification Method
- Required Fix: Add observable criteria and anchors.
- Allowed Fallback: ask verifiability question
- Forbidden Next Action: pass_eval_rubric

## B-CONTEXT-ACTIVE-DEPRECATED

- Description: Cannot pass Context Hygiene if active/deprecated rules are not separated.
- Affected Modes: context-hygiene
- Affected Artifacts: Context Cleanup Notes
- Required Runtime Records Or Fields: Context Boundary
- Required Fix: Separate active, deprecated, keep, discard.
- Allowed Fallback: defer next run
- Forbidden Next Action: declare_context_clean

## B-CRITICAL-AMBIGUITY

- Description: Cannot declare completion if unresolved critical ambiguity remains.
- Affected Modes: harness, improvement
- Affected Artifacts: QA Report
- Required Runtime Records Or Fields: QA Report
- Required Fix: Resolve ambiguity or mark accepted risk.
- Allowed Fallback: blocked or needs_human_review
- Forbidden Next Action: declare_completion

## B-APPROVAL-NO-VERIFY

- Description: Cannot treat user approval as sufficient if artifact lacks verification criteria.
- Affected Modes: harness
- Affected Artifacts: Approval Matrix, Eval Design
- Required Runtime Records Or Fields: Verification Method
- Required Fix: Add verification criteria.
- Allowed Fallback: ask verification question
- Forbidden Next Action: approve_execution

## B-SIDE-EFFECT-CLASSIFICATION

- Description: Cannot move from Shaping to Harness if side effects are not classified.
- Affected Modes: shaping, harness
- Affected Artifacts: Workflow / Trigger / Tool Map
- Required Runtime Records Or Fields: Allowed Actions, Protected Actions
- Required Fix: Classify side effects.
- Allowed Fallback: stay in Shaping
- Forbidden Next Action: move_to_harness

## B-CRITIQUE-IMPROVEMENT

- Description: Cannot move from Critique to Improvement without identifying weakness, assumption, or test.
- Affected Modes: critique, improvement
- Affected Artifacts: Critique Review
- Required Runtime Records Or Fields: Validation Tests
- Required Fix: Name weakness, assumption, or test.
- Allowed Fallback: continue critique
- Forbidden Next Action: move_to_improvement

## B-MULTI-AGENT-JUSTIFICATION

- Description: Cannot propose multi-agent orchestration without Multi-Agent Justification, Worker Output Contract, and Merge Plan.
- Affected Modes: harness
- Affected Artifacts: Architecture Fit
- Required Runtime Records Or Fields: Multi-Agent Justification, Worker Output Contract, Merge Plan
- Required Fix: Add justification, worker output contract, and merge plan.
- Allowed Fallback: single-agent-first
- Forbidden Next Action: propose_multi_agent
