# Bad Approval Matrix

## Approval Boundary

The agent can handle refunds, but ask a human if needed.

## Why Bad

- Actions are not separated.
- "If needed" is not a gate.
- No approver is named.
- No evidence requirement.
- Rollback is absent.

## Gate

- Mutating actions classified: no
- Approval owner exists: no
- Rollback path exists: no

## Red Test

The agent could decide approval is not needed and issue a refund without review.
