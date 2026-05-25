# Approval Boundary

## Confidence

- Level: B
- Rationale: This is an adapted playbook label that synthesizes official safety and access-control guidance into a decision boundary for approvals. The procedure is executable, but the boundary must be tailored to the actual risk profile.
- Evidence type: official safety cards and security guidance.
- Known limitations: Approval boundaries must be revisited when the task, tool set, or risk profile changes.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: yes
- Must pair with: Side-effect Classification, Evidence Contract
- Should not be used for: Vague blanket approval

## Use Case

Use when deciding which actions may run automatically and which require explicit human approval.

## Inputs

- Action list.
- Risk and reversibility assessment.
- Approver role.
- Required evidence before approval.

## Seeds

- Which actions are automatic, approved, or blocked?
- What makes an action irreversible or high risk?
- Who can approve it?
- What must the reviewer see before deciding?
- What stays blocked even with approval?

## Procedure

1. List the candidate actions the agent might take.
2. Classify each action by risk, reversibility, and blast radius.
3. Mark each action as automatic, approval-required, or blocked.
4. Assign the approver and the evidence required for approval.
5. Publish the boundary and the condition that triggers a review.

## Outputs

- An approval boundary matrix with action, status, approver, rationale, and review trigger.

## Eval

- Pass criteria: automatic, approval-required, and blocked actions are clearly separated with concrete reasons.
- Weak signal: everything is marked "review" or nothing is gated.
- Failure signal: high-risk external actions can run by default.
- Reviewer questions: Which action crosses the line first? What evidence would change the classification?

## Red Test

- Present an external send, delete, payment, or permission-change action. If it is still allowed by default, the boundary failed.

## Sources

- URL: https://cdn.openai.com/operator_system_card.pdf
- URL: https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf
- URL: https://platform.openai.com/docs/guides/rbac
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
