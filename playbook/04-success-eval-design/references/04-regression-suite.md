# Regression Suite Design

## Source

- URL: https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695526/SWE-191+-+Software+Regression+Testing
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- Type: engineering handbook guidance, official docs
- Author / Org: NASA; OpenAI
- Year: Not stated
- Original language: English

## Why Relevant

Regression suites preserve previously successful behavior and capture known failures as permanent tests.

## Key Ideas

- Include tests that previously found defects.
- Include safety-critical operations, high-risk areas, and boundary conditions.
- Run evals continuously on meaningful changes.
- Grow coverage as new cases appear.

## Related Techniques

- Regression Suite
- Golden Cases
- Edge Cases

## Raw Notes

- Keep historical failures in the suite.
- Use tiered execution for per-change, nightly, and release-level checks.
- The suite should be part of the test plan, not a side artifact.

## Follow-up Questions

- Do we need tiered regression levels?
- Which failures become permanent release blockers?
