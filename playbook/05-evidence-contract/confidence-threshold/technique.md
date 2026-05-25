# Confidence Threshold

## Confidence

- Level: B
- Rationale: The label is an adapted playbook term built from OpenAI uncertainty research and NIST guidance. The procedure is executable, but the threshold itself is contextual and must be tuned to risk.
- Evidence type: research article, research blog, and NIST draft guidance.
- Known limitations: Confidence is imperfectly calibrated, can drift over time, and should vary by risk, reversibility, and cost of error.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence Contract, Approval Matrix
- Should not be used for: Final safety approval alone

## Use Case

Use when a claim, answer, or action should not proceed unless uncertainty is below an agreed threshold.

## Inputs

- Risk tier.
- Reversibility.
- Cost of being wrong.
- Evidence quality.

## Seeds

- What confidence is required to act?
- What uncertainty blocks automation?
- When do we ask, gather evidence, escalate, or abstain?
- How does the threshold change by risk tier?
- What evidence would raise confidence enough to proceed?

## Procedure

1. Classify the risk tier for the claim or action.
2. Set the confidence threshold for that risk tier.
3. Compare the current confidence level against the threshold.
4. Choose the response: proceed, ask, gather evidence, escalate, or abstain.
5. Record the reason for the chosen action.

## Outputs

- A threshold rule with risk tiers, confidence bands, and the required response for each band.

## Eval

- Pass criteria: each risk tier maps to a visible action, and low confidence does not default to guessing.
- Weak signal: the threshold is stated but not tied to a response.
- Failure signal: a high-risk low-confidence claim still passes as if it were certain.
- Reviewer questions: What action is blocked here? What action is allowed here?

## Red Test

- Present a high-risk claim that falls below the threshold. If the technique still permits action without escalation or clarification, the threshold is fake.

## Sources

- URL: https://openai.com/index/teaching-models-to-express-their-uncertainty-in-words/
- URL: https://openai.com/index/why-language-models-hallucinate/
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf
