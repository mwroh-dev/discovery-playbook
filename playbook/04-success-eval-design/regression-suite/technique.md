# Regression Suite

## Confidence

- Level: A
- Rationale: Regression suites are a formal software testing practice, and the sources support preserving previously successful behavior and known failures as permanent checks.
- Evidence type: engineering handbook guidance, official API documentation.
- Known limitations: A regression suite decays if old failures are not retained or if the suite stops growing with new incidents.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Cases, Failure Mode Review
- Should not be used for: Proving new capability alone

## Use Case

Use when previously fixed failures, critical workflows, or boundary behaviors must stay protected across future changes.

## Inputs

- Historical failures or incidents.
- Critical workflows or safety-sensitive paths.
- Current gold, edge, or adversarial cases worth retaining.
- Execution schedule or release gate.

## Seeds

- Which previous failure must never reappear?
- Which workflow is high value enough to keep permanently?
- Which case should run on every change versus nightly?
- Which case failed in production and now needs to live in the suite?
- What new test should be added because a recent bug was found?

## Procedure

1. Add every confirmed defect that previously escaped detection.
2. Keep high-risk, high-value, and boundary cases in the permanent set.
3. Organize the suite by execution tier, such as per-change, nightly, and release.
4. Retire only cases that are no longer relevant and have a clear replacement.
5. Update the suite whenever a new incident reveals a missed behavior.

## Outputs

- A tiered regression suite with permanent failures, critical workflows, and execution cadence.

## Eval

- Pass criteria: the suite contains at least one prior failure or critical workflow, each case has a retention reason, and execution tier is defined.
- Weak signal: the suite only contains fresh examples with no history or protection rationale.
- Failure signal: a known defect was fixed but not captured in the suite, so the same bug can recur unnoticed.
- Reviewer questions: What does this suite protect against that a green build would otherwise miss? Which cases are permanent?

## Red Test

- Reintroduce a previously fixed bug or remove a permanent case and rerun the suite. If nothing fails, the regression suite is not doing regression work.

## Sources

- URL: https://swehb.nasa.gov/display/SWEHBVD/SWE-191%2B-%2BSoftware%2BRegression%2BTesting
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
