# Audit Log

## Confidence

- Level: A
- Rationale: Audit logging is a standard security control with clear official guidance and an inspectable record structure.
- Evidence type: official API docs and federal security controls.
- Known limitations: Logs must be protected, correlated, and retained long enough to support incident review.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: yes
- Must pair with: Log Schema, Evidence Contract
- Should not be used for: Replacing prevention with logging

## Use Case

Use when approvals, actions, and reversals need a reconstructable record.

## Inputs

- Required log fields.
- Retention period.
- Access policy.
- Correlation id and timestamp source.

## Seeds

- Which fields are mandatory?
- How are events correlated across steps?
- Who can read the logs?
- How long are they retained?
- What makes an entry immutable?

## Procedure

1. Define the mandatory fields for every logged event.
2. Emit records for approvals, actions, errors, and rollbacks.
3. Attach correlation ids and timestamps to connect the trail.
4. Protect the logs from unauthorized edits.
5. Verify that a reviewer can reconstruct an incident from the log trail.

## Outputs

- An audit-log schema and an example event trail.

## Eval

- Pass criteria: a reviewer can reconstruct the incident without guessing missing actor, action, target, or decision data.
- Weak signal: logs exist but omit key fields or cannot be correlated.
- Failure signal: logs are inaccessible, editable, or detached from the approval boundary.
- Reviewer questions: Can the log support incident reconstruction? Can it prove who approved what and when?

## Red Test

- Remove actor or timestamp from one critical event. If the incident can still be reconstructed, the log standard is too weak.

## Sources

- URL: https://platform.openai.com/docs/api-reference/audit-logs/object?lang=curl
- URL: https://csrc.nist.gov/Pubs/sp/800/53/r5/upd1/Final
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
