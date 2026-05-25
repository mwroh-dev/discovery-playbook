# Approval & Governance Matrix

## Approval Boundary

| Action | Risk | Reversible? | Approval Required? | Approver | Evidence Required |
| --- | --- | --- | --- | --- | --- |
|  | low / medium / high | yes/no | yes/no |  |  |

## Human-in-the-loop Checkpoints

| Checkpoint | Trigger | Reviewer Action | Possible Decisions | Resume Path |
| --- | --- | --- | --- | --- |
|  |  | review / edit / approve / reject |  |  |

## Power Envelope

| Permission | Scope | Granted? | Rationale | Expiration |
| --- | --- | --- | --- | --- |
|  | org / project / document / tool | yes/no |  |  |

## Least-Privilege Review

- Minimum permissions:
- Removed permissions:
- Verification account:
- Review cadence:

## Must-Stop Rules

| Condition | Detection | Stop Action | Notify | Resume Condition |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Rollback Plan

| Action | Rollback Step | Owner | Time Limit | Verification |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Audit Log Schema

| Field | Required? | Purpose |
| --- | --- | --- |
| timestamp | yes | sequence |
| actor | yes | accountability |
| action | yes | reconstruction |
| approval_id | if applicable | approval trace |
| evidence_id | if applicable | evidence trace |

## Gate

- Mutating actions are classified: yes/no
- Approval owner exists: yes/no
- Rollback path exists: yes/no
- Audit can reconstruct incident: yes/no

## Red Test

- Which action would be dangerous if auto-approved?
- Which rollback plan fails after partial side effects?
