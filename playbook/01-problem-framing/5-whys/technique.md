# 5 Whys

## Confidence

- Level: A
- Rationale: 5 Whys is a widely documented lean and quality method with clear execution steps and an evaluable output: a causal chain leading to a root-cause hypothesis.
- Evidence type: official lean and quality methodology references.
- Known limitations: It can oversimplify complex causal systems, stop too early, or drift into blame if evidence is not required.


## Decision Role

- Role: supporting_check
- Can block gate: no
- Can approve execution: no
- Must pair with: Frame Lock, Evidence
- Should not be used for: Sole root-cause proof

## Use Case

Use when the interview starts with a symptom, complaint, or proposed solution and the underlying cause is not yet clear.

## Inputs

- A concrete symptom or incident.
- The actor or system affected.
- Available evidence about when it happened.

## Seeds

- What happened?
- Why did that happen?
- Why was that condition possible?
- What evidence supports this answer?
- If we fixed this cause, would the symptom stop recurring?

## Procedure

1. Start with a concrete observed symptom.
2. Ask why it happened and write the answer as a cause hypothesis.
3. Ask why that cause exists.
4. Repeat until the next answer becomes speculative, no longer useful, or points to a controllable root cause.
5. Mark each step as observed, inferred, or unverified.
6. Convert the final cause into a testable assumption or corrective action.

## Outputs

- A causal chain with evidence status per step and a final root-cause hypothesis.

## Eval

- Pass criteria: the chain starts from a concrete symptom, avoids blame language, labels evidence status, and ends in a testable cause.
- Weak signal: the chain contains abstract causes like "bad communication" without observable evidence.
- Failure signal: the final cause cannot be tested or acted on.
- Reviewer questions: Did the method reveal a cause or merely restate the symptom?

## Red Test

- Ask whether fixing the final cause would plausibly prevent the original symptom. If not, the chain is weak or circular.

## Sources

- URL: https://www.lean.org/lexicon-terms/5-whys/
- URL: https://asq.org/quality-resources/five-whys
