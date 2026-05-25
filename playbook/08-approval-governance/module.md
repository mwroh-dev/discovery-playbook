# Approval & Governance Module

## Metadata

- Module ID: 08-approval-governance
- Primary Artifact: Approval Matrix
- Required Inputs:
  - Workflow / Trigger / Tool Map
  - Side-effect Classification
  - Evidence Contract for high-impact claims
- Optional Inputs:
  - Behavior Spec
  - Existing access controls
  - Compliance or audit requirements
- Produces:
  - Approval matrix
  - Checkpoint flow
  - Power envelope
  - Least-privilege role map
  - Must-stop rules
  - Rollback plan
  - Audit log schema
- Enables:
  - Safe harness execution
  - Audit review
  - Incident reconstruction
- Do Not Use When:
  - There are no mutating, external, costly, public, or permissioned actions
  - Approval responsibility is outside the project scope and explicitly deferred
- Common Misuse:
  - Asking for generic approval without action-specific boundaries
  - Logging risky actions without stop or rollback rules
- Minimum Viable Output:
  - One mutating action
  - Approval requirement
  - Approver
  - Rollback or explicit no-rollback note
- Strong Completion Signal:
  - A reviewer can decide whether a specific action is auto-run, approval-gated, or blocked

## Purpose

Define where automation must stop, where humans approve, what permissions are allowed, and how actions are audited or rolled back.

## When To Use

- The agent can change external state.
- Actions may be irreversible, public, costly, or regulated.
- Approval, audit, or rollback responsibility is unclear.

## Interview Flow

1. Define approval boundaries.
2. Add human-in-the-loop checkpoints.
3. Define the power envelope.
4. Apply least privilege.
5. Define must-stop conditions.
6. Write rollback plans.
7. Define audit log fields.

## Technique Sequence

- [Approval Boundary](./approval-boundary/technique.md)
- [Human-in-the-loop Checkpoint](./human-in-the-loop-checkpoint/technique.md)
- [Power Envelope](./power-envelope/technique.md)
- [Least Privilege](./least-privilege/technique.md)
- [Must-Stop-If](./must-stop-if/technique.md)
- [Rollback Plan](./rollback-plan/technique.md)
- [Audit Log](./audit-log/technique.md)

## Outputs

- `Approval Matrix`
- `Checkpoint Flow`
- `Power Envelope`
- `Least-Privilege Role Map`
- `Must-Stop Rules`
- `Rollback Plan`
- `Audit Log Schema`

## Gate

Proceed only if every mutating action has an approval, permission, stop, audit, and rollback decision.

## Stop / Escalate

- External sending, deletion, payment, or permission changes are automatic without approval.
- No rollback owner exists.
- Audit logs cannot reconstruct the action.

## Cleanup Rule

Keep current approval rules active. Move superseded permissions and rollback drafts to archived notes.
