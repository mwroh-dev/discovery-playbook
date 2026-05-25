# Cleanup Cadence

## Confidence

- Level: C
- Rationale: The exact label is an adapted playbook term. The underlying practice is supported by GitLab maintenance policy, documentation testing, and document-lifecycle guidance, but the optimal cadence is local and workload dependent.
- Evidence type: maintenance policy and documentation lifecycle guidance.
- Known limitations: A cadence that is too slow lets stale content accumulate; one that is too aggressive wastes effort and can churn good material.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Doc Gardening, Stale Rule Cleanup
- Should not be used for: One-time cleanup proof

## Use Case

Use when cleanup should happen on a recurring schedule or trigger instead of as an ad hoc reaction.

## Inputs

- The doc or rule class.
- The owner or backup owner.
- The desired review interval.
- The trigger events that force an earlier review.

## Seeds

- How often should this be rechecked?
- What event forces an immediate cleanup?
- Who owns the next review?
- What evidence says the page or rule is still current?
- What is the fallback if the owner is absent?

## Procedure

1. Group content by how often it changes and how risky stale content would be.
2. Assign a review interval or trigger for each group.
3. Assign a human or automated owner for the check.
4. Record the cleanup checklist and the acceptance criteria.
5. Revisit the cadence after each cycle and tighten or relax it based on observed drift.

## Outputs

- A maintenance cadence with owners, triggers, and review dates.

## Eval

- Pass criteria: each active page or rule has a review date or a concrete trigger.
- Weak signal: cleanup is described as a general intention without scheduling.
- Failure signal: stale content can persist indefinitely because nobody owns the review cycle.
- Reviewer questions: If the owner disappears for a month, does the cadence still work?

## Red Test

- Check a known stale page or rule against the schedule. If there is no next review or trigger, the cadence is not real.

## Sources

- URL: https://docs.gitlab.com/policy/maintenance/
- URL: https://docs.gitlab.com/development/documentation/testing/
- URL: https://learn.microsoft.com/en-us/agent-framework/journey/adding-skills
