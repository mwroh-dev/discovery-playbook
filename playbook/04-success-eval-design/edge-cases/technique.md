# Edge Cases

## Confidence

- Level: B
- Rationale: The label is a common testing term, and the supporting sources describe boundary-value analysis and evaluation coverage, but the exact card is an adapted synthesis rather than a single formal method.
- Evidence type: testing white paper, NIST program page, official API documentation.
- Known limitations: Edge coverage is only useful if the boundary is defined; otherwise the set becomes an arbitrary list of weird inputs.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Golden Cases, Regression Suite
- Should not be used for: Rejecting release without severity review

## Use Case

Use when the task has known boundaries, limits, or discrete categories and the eval needs to prove the system behaves correctly near those boundaries.

## Inputs

- Domain boundaries, limits, thresholds, or categories.
- Expected normal cases.
- Failure tolerance or safety limits.
- Any known data shape constraints.

## Seeds

- What is the boundary where this behavior changes?
- What is the smallest valid input?
- What is the largest valid input?
- What is just inside the boundary and what is just outside it?
- Which field or token is most likely to be truncated, omitted, or malformed?

## Procedure

1. Identify the boundary class: length, count, timing, format, permission, or semantic category.
2. Create cases just below, at, and just above the boundary.
3. Add malformed or ambiguous variants that stress parsing or classification.
4. Record the expected behavior for each boundary point.
5. Keep the set tied to a named boundary so it can be expanded later.

## Outputs

- An edge-case matrix with boundary type, test input, expected behavior, and boundary position.

## Eval

- Pass criteria: each case identifies a boundary, includes a near-boundary input, and states the expected result.
- Weak signal: cases are just odd examples with no boundary claim.
- Failure signal: the team can describe the boundary but not the exact expected behavior on either side of it.
- Reviewer questions: Is this case testing the boundary or just being unusual? Would the result change if the input moved one step across the threshold?

## Red Test

- Shift every edge case one unit away from the boundary. If the expected result does not change, the case was not truly an edge case.

## Sources

- URL: https://istqb.org/wp-content/uploads/2025/10/Boundary-Value-Analysis-white-paper.pdf
- URL: https://www.nist.gov/ai-test-evaluation-validation-and-verification-tevv
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
