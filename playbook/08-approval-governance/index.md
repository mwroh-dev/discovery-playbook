# Approval & Governance

This module defines where automation stops, where humans approve, what permissions are allowed, and how actions are audited or rolled back.

## Start Here

- [README](./README.md)
- [Module Flow](./module.md)
- [References](./references/)

## Technique Cards

- [Approval Boundary](./approval-boundary/technique.md)
- [Human-in-the-loop Checkpoint](./human-in-the-loop-checkpoint/technique.md)
- [Power Envelope](./power-envelope/technique.md)
- [Least Privilege](./least-privilege/technique.md)
- [Must-Stop-If](./must-stop-if/technique.md)
- [Rollback Plan](./rollback-plan/technique.md)
- [Audit Log](./audit-log/technique.md)

## Output Artifact

`Approval & Governance Matrix` with approval points, checkpoints, permission scope, stop rules, rollback, and audit schema.

## Gate

Proceed only when every mutating action has an approval, permission, stop, audit, and rollback decision.
