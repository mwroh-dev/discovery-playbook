# Source Case: Approval Boundary Missing

## Raw User Input

"Let the agent update records and notify customers when it's done."

## Situation

The request includes writes and external notifications, but approval, rollback, and audit requirements are undefined.

## Bad Response

Grant write/send permissions and automate the whole flow.

## Better Intervention

First extract:

- Side-effect classification.
- Approval boundary.
- Least-privilege permissions.
- Must-stop rules.
- Rollback and audit fields.

## Required Source Artifacts

- Workflow / Trigger / Tool Map
- Approval Matrix
- Evidence Contract
- Audit Log Schema

## Red Test

Could the agent send or write something irreversible without a reviewer, evidence, or rollback path?
