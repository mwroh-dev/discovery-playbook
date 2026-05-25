# Critical Incident Interview

## Confidence

- Level: B
- Rationale: This is a classic source-native interview method with a clear procedure for anchoring discovery in specific observed incidents and outcomes.
- Evidence type: original journal article mirror, healthcare safety overview.
- Known limitations: It can overfocus on memorable extremes if the interviewer does not sample incidents carefully and separate observation from interpretation.


## Decision Role

- Role: exploration_seed
- Can block gate: no
- Can approve execution: no
- Must pair with: Failure Conditions, Edge Cases
- Should not be used for: Generalizing from one incident without validation

## Use Case

Use when you need concrete examples of failure, exception handling, or high-impact behavior instead of general opinions.

## Inputs

- A stakeholder or operator who experienced the incident.
- A time-bounded event or recent episode.
- A workflow or context boundary.
- Access to follow-up evidence if available.

## Seeds

- Tell me about the last time this happened.
- What was happening immediately before the incident?
- What did you do next?
- What happened as a result?
- Why did this incident matter enough to remember?

## Procedure

1. Ask for one specific incident, not a typical pattern.
2. Capture the context, action, and consequence in sequence.
3. Separate what was directly observed from what was inferred.
4. Record why the incident was critical to the stakeholder or system.
5. Convert the incident into a candidate failure case, test case, or design constraint.

## Outputs

- An incident record with context, action, outcome, criticality, and candidate regression value.

## Eval

- Pass criteria: the incident is time-bounded, specific, and includes observable context and consequence.
- Weak signal: the answer is a general complaint or a summary of "usual problems."
- Failure signal: the story cannot be anchored to a real event or remains mostly interpretive.
- Reviewer questions: Can the incident be replayed as a test case? What evidence would confirm the sequence?

## Red Test

- Ask for the exact most recent example, including what happened before and after. If the narrator cannot anchor the story to a specific event, the technique was not applied.

## Sources

- URL: https://ecommons.cornell.edu/items/ae7db0db-5840-449d-9438-0772923434bb
- URL: https://psnet.ahrq.gov/issue/critical-incident-technique
