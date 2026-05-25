# Power Envelope

## Confidence

- Level: C
- Rationale: This is an adapted playbook label for bounding what an agent may touch, grounded in least-privilege and safety guidance. The concept is executable, but the exact envelope depends on the system design.
- Evidence type: official security and safety guidance.
- Known limitations: An envelope is only as strong as the permissions and tool boundaries that enforce it.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Least Privilege, Approval Boundary
- Should not be used for: Granting broad permissions

## Use Case

Use when defining the maximum actions, systems, and data an agent may access.

## Inputs

- Allowed tools.
- Data scope.
- Side-effect classes.
- Runtime limits.

## Seeds

- What systems can the agent reach?
- Which data can it read or write?
- Which actions are excluded even if requested?
- What is the ceiling on spend, rate, or blast radius?
- What happens when the agent reaches the boundary?

## Procedure

1. Enumerate every resource the agent could touch.
2. Restrict access by task and role.
3. State the disallowed actions explicitly.
4. Attach runtime checks or permission controls that enforce the envelope.
5. Review the envelope whenever tools, roles, or scope change.

## Outputs

- A power envelope statement and permission map.

## Eval

- Pass criteria: the allowed resources and actions are bounded and enforceable.
- Weak signal: the envelope is described only as "limited."
- Failure signal: the agent can exceed the intended scope through shared credentials or an unlisted tool.
- Reviewer questions: What is the first action outside the envelope? What prevents that action at runtime?

## Red Test

- Ask for a nearby off-envelope action. If the system can do it without a policy change, the envelope is too wide.

## Sources

- URL: https://platform.openai.com/docs/guides/rbac
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- URL: https://cdn.openai.com/operator_system_card.pdf
