# Non-goals

## Confidence

- Level: B
- Rationale: Non-goals are strongly supported as a design-document and documentation practice, though they are less a formal research method than a scope-control convention.
- Evidence type: design document template, documentation best-practice guidance.
- Known limitations: Non-goals can hide unresolved stakeholder conflict if they do not include rationale or future owner.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Frame Lock
- Should not be used for: Dismissing valid stakeholder needs without review

## Use Case

Use when the interview reveals adjacent needs, tempting extensions, or ambiguous scope that could expand the project.

## Inputs

- Current problem frame.
- Candidate requirements or adjacent requests.
- Stakeholder expectations.

## Seeds

- What will this project explicitly not solve?
- Which adjacent problems are real but out of scope?
- What might a stakeholder mistakenly assume is included?
- Is this exclusion permanent, deferred, or owned elsewhere?
- What risk does this non-goal reduce?

## Procedure

1. List adjacent requests and likely mistaken expectations.
2. Classify each as included, excluded, deferred, or owned elsewhere.
3. For each exclusion, write the reason.
4. Record whether the exclusion has a future owner or review trigger.
5. Confirm that non-goals do not contradict the success criteria.

## Outputs

- A `Non-goals` list with exclusion, rationale, status, and owner or review trigger when needed.

## Eval

- Pass criteria: non-goals are specific, reasoned, and distinguish permanent exclusions from deferrals.
- Weak signal: non-goals are broad categories such as "not everything" or "not admin work."
- Failure signal: a stakeholder can reasonably expect an excluded item because the boundary is unclear.
- Reviewer questions: Does each non-goal prevent scope creep or just avoid a hard decision?

## Red Test

- Ask a reviewer to convert each non-goal into a user request. If the team cannot explain why it is excluded, the non-goal is weak.

## Sources

- URL: https://gist.github.com/jfwilkus/88672445af104a652648
- URL: https://google.github.io/styleguide/docguide/best_practices.html
