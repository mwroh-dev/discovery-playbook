# Quality Dimensions

Rules:

- A high score is invalid if critical blockers remain.
- Subjective model confidence must not count as quality evidence.
- A filled template does not prove clarity.

## Scoring Guidance

0 = absent
1 = vague / unusable
2 = partially grounded but not actionable
3 = usable for discussion but not execution
4 = ready for shaping or low-risk handoff
5 = execution-ready with evidence and verification method

## clarity

- Definition: The artifact can be understood in one intended way.
- Method / Theory Reference: NASA Good Requirement Guidance; INCOSE Guide to Writing Requirements
- Why It Matters: Prevents divergent interpretation.
- Pass Signal: Key terms and referents are defined.
- Fail Signal: Readers can interpret it multiple ways.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Problem Frame, Agent Task Spec
- Related Gates: framing, harness
- Example Of False Pass: The prose sounds polished but hides undefined terms.

## completeness

- Definition: Required fields and dependencies are present for the current gate.
- Method / Theory Reference: NASA Good Requirement Guidance; ISO/IEC/IEEE 29148 Requirements Quality Concepts
- Why It Matters: Prevents transition with missing artifact parts.
- Pass Signal: Required artifact fields are filled with usable content.
- Fail Signal: Critical required field is blank or placeholder.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Problem Frame, Eval Design
- Related Gates: shaping, harness
- Example Of False Pass: A template is filled but omits failure criteria.

## verifiability

- Definition: A claim or requirement can be checked by a defined method.
- Method / Theory Reference: NASA Good Requirement Guidance; INCOSE Guide to Writing Requirements
- Why It Matters: Prevents untestable execution.
- Pass Signal: Verification Method exists.
- Fail Signal: Only model confidence or taste judgment exists.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Eval Design, Agent Task Spec
- Related Gates: harness
- Example Of False Pass: Looks measurable but no verification path exists.

## testability

- Definition: A case, rubric, or command can evaluate pass/fail.
- Method / Theory Reference: Evaluation Rubric Design
- Why It Matters: Supports regression and completion claims.
- Pass Signal: Test case, rubric, or validation command is named.
- Fail Signal: No expected result exists.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Eval Rubric, Regression Case
- Related Gates: harness, improvement
- Example Of False Pass: Rubric criteria are subjective only.

## traceability

- Definition: Claims and decisions connect to source, evidence, or trace.
- Method / Theory Reference: Evidence Mapping
- Why It Matters: Supports audit and debugging.
- Pass Signal: Claim-evidence-source mapping exists.
- Fail Signal: Claim appears without source.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Evidence Contract
- Related Gates: harness, critique
- Example Of False Pass: References exist but do not support claims.

## feasibility

- Definition: The artifact can be executed within constraints.
- Method / Theory Reference: INCOSE Guide to Writing Requirements
- Why It Matters: Prevents impossible handoff.
- Pass Signal: Tools, owners, scope, and constraints are realistic.
- Fail Signal: Requires unavailable permissions or data.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Architecture Fit, Agent Task Spec
- Related Gates: harness
- Example Of False Pass: Plan is attractive but cannot run.

## singularity

- Definition: Each statement expresses one requirement or decision.
- Method / Theory Reference: INCOSE Guide to Writing Requirements
- Why It Matters: Prevents mixed requirements.
- Pass Signal: One actor/action/condition per requirement.
- Fail Signal: Multiple requirements are fused.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Problem Frame, Agent Task Spec
- Related Gates: framing, harness
- Example Of False Pass: A long sentence hides multiple gates.

## consistency

- Definition: Artifact does not contradict other artifacts or rules.
- Method / Theory Reference: ISO/IEC/IEEE 29148 Requirements Quality Concepts
- Why It Matters: Prevents conflicting execution.
- Pass Signal: Dependencies and policies align.
- Fail Signal: Approval says yes while stop condition says no.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Behavior Spec, Approval Matrix
- Related Gates: harness
- Example Of False Pass: Contradictions hide across layers.

## correctness

- Definition: Artifact matches the intended stakeholder reality and source evidence.
- Method / Theory Reference: Requirements Elicitation
- Why It Matters: Prevents solving the wrong problem.
- Pass Signal: Stakeholder/source validation exists.
- Fail Signal: Requester preference is treated as fact.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Reality Map, Problem Frame
- Related Gates: framing, shaping
- Example Of False Pass: Correct-looking artifact represents wrong stakeholder.

## necessity

- Definition: Each requirement or field is needed for the objective.
- Method / Theory Reference: NASA Good Requirement Guidance
- Why It Matters: Prevents scope bloat.
- Pass Signal: Requirement maps to objective or risk.
- Fail Signal: Nice-to-have is treated as mandatory.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Problem Frame, Agent Task Spec
- Related Gates: framing
- Example Of False Pass: Extra constraints look rigorous but slow execution.

## evidence sufficiency

- Definition: Evidence is strong enough for claim impact.
- Method / Theory Reference: Evidence Mapping
- Why It Matters: Prevents unsupported high-impact claims.
- Pass Signal: High-impact claims have source-of-truth and evidence type.
- Fail Signal: Claims rely on summary only.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Evidence Contract
- Related Gates: harness, critique
- Example Of False Pass: Many links but no claim mapping.

## ownership

- Definition: Responsible actor or approver is explicit.
- Method / Theory Reference: Stakeholder Mapping
- Why It Matters: Prevents orphaned decisions.
- Pass Signal: Owner/integration owner/approver named.
- Fail Signal: Someone/they/user owns it.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Approval Matrix, Agent Task Spec
- Related Gates: shaping, harness
- Example Of False Pass: Approval implied by team consensus.

## approval readiness

- Definition: Side-effecting actions have approval boundary and audit path.
- Method / Theory Reference: Human Review for Sensitive Side Effects
- Why It Matters: Prevents unsafe execution.
- Pass Signal: Approval Boundary and Audit Log are mapped.
- Fail Signal: User says approved with no record.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Approval Matrix
- Related Gates: harness
- Example Of False Pass: Human review is assumed but not encoded.

## risk visibility

- Definition: Failure modes, abuse risks, and stop conditions are visible.
- Method / Theory Reference: Premortem; Red Team Review
- Why It Matters: Prevents silent severe failure.
- Pass Signal: Failure Mode Review or Stop Conditions exist.
- Fail Signal: No failure condition exists.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Failure Mode Review, Stop Conditions
- Related Gates: critique, harness
- Example Of False Pass: Positive plan hides failure cost.

## context stability

- Definition: Active context, deprecated rules, and source-of-truth are separated.
- Method / Theory Reference: Context Hygiene / Source-of-Truth Management
- Why It Matters: Prevents stale instruction drift.
- Pass Signal: Active/deprecated/keep/discard are explicit.
- Fail Signal: All prior context remains active.
- Scoring Guidance: 0 = absent; 1 = vague / unusable; 2 = partially grounded but not actionable; 3 = usable for discussion but not execution; 4 = ready for shaping or low-risk handoff; 5 = execution-ready with evidence and verification method
- Related Artifacts: Context Cleanup Notes
- Related Gates: context-hygiene
- Example Of False Pass: More context feels safer but pollutes execution.
