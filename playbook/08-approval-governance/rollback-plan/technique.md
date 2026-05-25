# Rollback Plan

## Confidence

- Level: B
- Rationale: Rollback planning is a standard operational control with clear official guidance and a concrete execution path.
- Evidence type: official safety and security guidance.
- Known limitations: Rollback only works for changes that are actually reversible or partially reversible.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Side-effect Classification, Approval Boundary
- Should not be used for: Claiming reversibility without test

## Use Case

Use when actions may need to be reverted after partial execution or failure.

## Inputs

- Rollback scope.
- Reversible artifacts.
- Checkpointed state.
- Owner of the revert action.

## Seeds

- What exactly can be rolled back?
- What cannot be rolled back?
- Which state is captured before mutation?
- What is the order of revert steps?
- What user work must be preserved?

## Procedure

1. Snapshot the relevant state before making changes.
2. Mark which steps are reversible and which are not.
3. Define the exact revert commands or manual steps.
4. Test the rollback on a representative case.
5. Record the residual risk if full rollback is impossible.

## Outputs

- A rollback procedure with scope, trigger, and residual-risk notes.

## Eval

- Pass criteria: the rollback can be executed from the document and distinguishes full, partial, and impossible revert paths.
- Weak signal: the plan says only "restore previous state."
- Failure signal: rollback would delete user work or cannot be performed by the operator.
- Reviewer questions: Which step is hardest to undo? What remains after rollback?

## Red Test

- Ask how to undo the second of three steps. If the answer is hand-wavy, the plan is weak.

## Sources

- URL: https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf
- URL: https://cdn.openai.com/operator_system_card.pdf
- URL: https://csrc.nist.gov/Pubs/sp/800/53/r5/upd1/Final
