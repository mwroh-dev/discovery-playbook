# Least Privilege

## Confidence

- Level: A
- Rationale: Least privilege is a standard security principle with clear official guidance and an enforceable procedure.
- Evidence type: official security guidance and federal controls.
- Known limitations: Permissions must be revisited when task scope changes and may need temporary elevation.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: yes
- Must pair with: Power Envelope, Audit Log
- Should not be used for: Denying required access without workflow check

## Use Case

Use when assigning permissions to agents, tools, or humans.

## Inputs

- Required actions.
- Permission scope.
- Duration.
- Escalation path.

## Seeds

- Which permission is minimally necessary?
- Can read-only replace write access?
- Can project scope replace org scope?
- Can this privilege be temporary?
- What must be logged?

## Procedure

1. Identify the exact actions needed to complete the task.
2. Grant only the minimum scope and duration required.
3. Deny everything else by default.
4. Require escalation for exceptions.
5. Review permissions when the role or task changes.

## Outputs

- A least-privilege permission set with scope and expiry.

## Eval

- Pass criteria: the granted permissions are the minimum needed to finish the task.
- Weak signal: permissions are broad defaults with only informal caution.
- Failure signal: credentials or roles exceed task needs without justification.
- Reviewer questions: What permission can be removed without breaking the task? What is the smallest scope that still works?

## Red Test

- Remove one granted permission at a time. If the task still works, the original set was too broad.

## Sources

- URL: https://platform.openai.com/docs/guides/rbac
- URL: https://csrc.nist.gov/Pubs/sp/800/53/r5/upd1/Final
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
