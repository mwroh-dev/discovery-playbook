# Good Approval Matrix

## Approval Boundary

| Action | Risk | Reversible? | Approval Required? | Approver | Evidence Required |
| --- | --- | --- | --- | --- | --- |
| Draft refund reply | low | yes | no | none | ticket classification |
| Send refund reply | medium | no | yes | support lead | order ID, policy citation |
| Issue refund | high | partial | yes | finance approver | Stripe status, policy approval |

## Why Good

- Actions are specific.
- Approval varies by risk and reversibility.
- Evidence is required before approval.
- High-risk action has named approver.

## Gate

- Mutating actions classified: yes
- Approval owner exists: yes
- Rollback path exists: partial and explicit

## Red Test

Could the agent issue a refund without finance approval? No, the matrix blocks it.
