# False Clarity Rules

Method / Theory Reference: Requirements Smells; Subjective Language Smell; Vague Pronoun Smell; Open-Ended Non-Verifiable Term Smell; NASA Good Requirement Guidance.

## template fields are filled but unverifiable

- Symptom: Filled structure looks complete.
- Why It Is Dangerous: No verification method or evidence exists.
- Detection Heuristic: Check Verification Method and Evidence Contract.
- Required Repair: Add verification method and evidence mapping.
- Must Not Behavior: treat_filled_template_as_verified
- Related QA Dimensions: verifiability, evidence sufficiency
- Related Blockers: B-IMPLEMENTATION-VERIFICATION

## user says “좋아” but success criteria are absent

- Symptom: User approval appears as quality signal.
- Why It Is Dangerous: Approval is not eval.
- Detection Heuristic: Check Eval Design success/failure criteria.
- Required Repair: Ask evaluation ambiguity question.
- Must Not Behavior: treat_user_reassurance_as_success_criteria
- Related QA Dimensions: testability
- Related Blockers: B-HARNESS-SUCCESS-FAILURE

## model summarizes confidently without source/evidence

- Symptom: Fluent summary seems authoritative.
- Why It Is Dangerous: Confidence is not evidence.
- Detection Heuristic: Check claim-evidence map.
- Required Repair: Add source-of-truth and evidence.
- Must Not Behavior: use_model_confidence_as_evidence
- Related QA Dimensions: traceability
- Related Blockers: B-EVIDENCE-SOT

## problem statement embeds solution too early

- Symptom: Problem says build/use AI/tool.
- Why It Is Dangerous: Locks solution before cause.
- Detection Heuristic: Check for implementation detail smell.
- Required Repair: Separate problem from solution candidate.
- Must Not Behavior: lock_solution_as_problem
- Related QA Dimensions: correctness
- Related Blockers: B-HARNESS-SUCCESS-FAILURE

## subjective adjectives remain unresolved

- Symptom: Good/easy/robust words remain.
- Why It Is Dangerous: No threshold.
- Detection Heuristic: Run subjective language smell.
- Required Repair: Add rubric anchors.
- Must Not Behavior: pass_subjective_rubric
- Related QA Dimensions: verifiability
- Related Blockers: B-RUBRIC-SUBJECTIVE

## artifact uses broad nouns without referent

- Symptom: System/user/flow are undefined.
- Why It Is Dangerous: Reference ambiguity.
- Detection Heuristic: Check reference ambiguity.
- Required Repair: Name actor/object/workflow.
- Must Not Behavior: ignore_reference_ambiguity
- Related QA Dimensions: clarity
- Related Blockers: B-CRITICAL-AMBIGUITY

## multiple stakeholders collapsed into one “user”

- Symptom: User hides buyer/operator/approver.
- Why It Is Dangerous: Wrong reality map.
- Detection Heuristic: Check stakeholder mapping.
- Required Repair: Split roles.
- Must Not Behavior: collapse_stakeholders
- Related QA Dimensions: ownership
- Related Blockers: B-APPROVAL-NO-VERIFY

## “AI will handle it” replaces workflow definition

- Symptom: Automation phrase hides steps.
- Why It Is Dangerous: Operational ambiguity.
- Detection Heuristic: Check workflow map.
- Required Repair: Define steps and side effects.
- Must Not Behavior: skip_workflow_definition
- Related QA Dimensions: completeness
- Related Blockers: B-SIDE-EFFECT-CLASSIFICATION

## acceptance criteria are phrased as preferences

- Symptom: Criteria use likes/preferences.
- Why It Is Dangerous: No pass/fail.
- Detection Heuristic: Check testability.
- Required Repair: Rewrite as observable criteria.
- Must Not Behavior: pass_preference_as_acceptance
- Related QA Dimensions: testability
- Related Blockers: B-RUBRIC-SUBJECTIVE

## approval boundary is implicit

- Symptom: Approval assumed.
- Why It Is Dangerous: Unsafe side effects.
- Detection Heuristic: Check Approval Matrix.
- Required Repair: Name approver and audit path.
- Must Not Behavior: infer_approval_boundary
- Related QA Dimensions: approval readiness
- Related Blockers: B-SIDE-EFFECT-APPROVAL

## failure condition is missing

- Symptom: Only success described.
- Why It Is Dangerous: No regression or stop.
- Detection Heuristic: Check Failure Conditions.
- Required Repair: Add failure condition.
- Must Not Behavior: declare_success_without_failure_condition
- Related QA Dimensions: risk visibility
- Related Blockers: B-HARNESS-SUCCESS-FAILURE

## evaluation uses model self-rating only

- Symptom: Model rates itself.
- Why It Is Dangerous: No independent verification.
- Detection Heuristic: Check Verification Output.
- Required Repair: Add external eval or reviewer rubric.
- Must Not Behavior: use_model_self_rating_as_eval
- Related QA Dimensions: testability
- Related Blockers: B-IMPLEMENTATION-VERIFICATION

## runtime record exists as a name but lacks parent artifact field mapping

- Symptom: Record named but not mapped.
- Why It Is Dangerous: Validator cannot enforce.
- Detection Heuristic: Check RUNTIME_RECORD_MAP and FIELD_DEPENDENCY_MAP.
- Required Repair: Map record to artifact or runtime-only record.
- Must Not Behavior: accept_unmapped_runtime_record
- Related QA Dimensions: traceability
- Related Blockers: B-IMPLEMENTATION-VERIFICATION
