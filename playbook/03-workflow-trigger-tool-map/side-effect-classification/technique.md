# Side-effect Classification

## Confidence

- Level: C
- Rationale: The exact label `Side-effect Classification` is an adapted playbook term built from HTTP safety and idempotence semantics. The underlying vocabulary is strong, but the local classification scheme adds extra labels such as reversibility and externality.
- Evidence type: IETF standard, federal inventory guide.
- Known limitations: Safe and idempotent do not automatically mean low-risk in practice; classification must still consider access, rollback, and external impact.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Approval Matrix, Rollback Plan
- Should not be used for: Approving risky actions alone

## Use Case

Use when tool actions may mutate state, create external effects, or behave differently on retry.

## Inputs

- Inventory of tool actions.
- System boundaries.
- Known permissions and approvals.
- Retry, rollback, or audit requirements.

## Seeds

- Is the action read-only, mutating, or unsafe?
- Is the action idempotent?
- What state changes if it runs once or twice?
- Is the side effect reversible?
- Is the effect internal or external?

## Procedure

1. List each tool action separately.
2. Classify the action by safety, idempotence, reversibility, and externality.
3. Note retry behavior and any required approval.
4. Mark actions with irreversible or externally visible effects.
5. Use the classification to separate low-risk automation from gated operations.

## Outputs

- A classification table with action, safety, idempotence, reversibility, externality, retry behavior, and approval requirement.

## Eval

- Pass criteria: every action has a classification and the retry or undo implications are visible.
- Weak signal: all actions are labeled only as "safe" or "unsafe" with no detail.
- Failure signal: an unsafe or irreversible action is treated as read-only or retry-safe.
- Reviewer questions: What happens if the action is retried? What happens if it partially completes? Who absorbs the impact?

## Red Test

- Ask what happens if the action is run twice or interrupted halfway through. If the classification does not change, it is too coarse.

## Sources

- URL: https://www.rfc-editor.org/rfc/rfc9110.html
- URL: https://www.archives.gov/records-mgmt/scheduling/inventory-systems
