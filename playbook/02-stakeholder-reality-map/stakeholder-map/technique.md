# Stakeholder Map

## Confidence

- Level: B
- Rationale: Stakeholder mapping is a well-established design practice with clear steps and an inspectable output. The label is source-native in the referenced guides.
- Evidence type: university design guide, design practice article.
- Known limitations: A map can become too coarse if it treats roles as static or ignores invisible but influential stakeholders.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Problem Frame
- Should not be used for: Approving execution or replacing direct interviews

## Use Case

Use when the requester is not necessarily the only user, approver, operator, or affected party.

## Inputs

- Initial request or problem frame.
- Known actors, approvers, operators, and beneficiaries.
- Context about where the request came from.
- Known failure costs or complaints.

## Seeds

- Who uses this?
- Who approves or blocks it?
- Who maintains it?
- Who is affected when it fails?
- Who is missing from the request process?

## Procedure

1. List all people or groups touched by the system or workflow.
2. Classify each stakeholder by role: user, approver, blocker, operator, beneficiary, or affected non-user.
3. Mark influence, visibility, and failure exposure.
4. Identify missing stakeholders that should be interviewed.
5. Use the map to drive coverage for later discovery or evaluation.

## Outputs

- A stakeholder map with roles, influence, visibility, and failure exposure.

## Eval

- Pass criteria: the map includes at least one direct user and one non-user stakeholder with a real role in approval, operation, or failure cost.
- Weak signal: the map only names the requester or a single generic "user" bucket.
- Failure signal: interview coverage misses a blocker, operator, or harmed stakeholder.
- Reviewer questions: Who can veto this? Who feels the failure first? Who keeps the system running?

## Red Test

- Remove the requester from the map and ask who else still matters. If the answer is unclear, the map is too shallow.

## Sources

- URL: https://imagine.jhu.edu/resources/stakeholder-mapping/
- URL: https://dschool.stanford.edu/stories/integrative-design-a-practice-to-tackle-complex-challenges
