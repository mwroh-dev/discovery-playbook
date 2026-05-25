# Outcome Mapping

## Confidence

- Level: B
- Rationale: The label is an adapted playbook term that combines metrics, lineage, and evaluation reporting. The procedure is executable, but outcome evidence is often indirect and needs judgment.
- Evidence type: observability spec, open standard docs, and NIST guidance.
- Known limitations: Outcome signals are often lagging, confounded, or only proxy evidence. Artifact completion should not be confused with actual success.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Design, Evidence Contract
- Should not be used for: Causal proof without validation

## Use Case

Use when outputs must be linked to downstream system or business outcomes instead of only to artifact completion.

## Inputs

- Output class.
- Downstream metric or outcome signal.
- Observation window.
- Direct or proxy evidence label.

## Seeds

- Which downstream metric proves success for this output class?
- Is this signal direct evidence or proxy evidence?
- What time window matters?
- What outcome would disconfirm the output?
- How will uncertainty be reported?

## Procedure

1. Define the output class that needs an outcome check.
2. Select the downstream metric or signal that represents success.
3. Mark whether the signal is direct evidence or proxy evidence.
4. Set the time window and threshold for observing the outcome.
5. Record any uncertainty, lag, or confounding factor.

## Outputs

- An outcome map with output class, downstream metric, time window, evidence strength, and threshold.

## Eval

- Pass criteria: each output class has a measurable downstream signal and a declared evidence strength.
- Weak signal: the map only states that an output was produced, not that it changed the target outcome.
- Failure signal: the output passes review even when the downstream metric fails.
- Reviewer questions: Is this outcome direct or proxy? What would falsify the claim?

## Red Test

- Show a case where the artifact passes review but the downstream metric fails. If the map cannot detect that mismatch, it is not doing real work.

## Sources

- URL: https://opentelemetry.io/docs/specs/otel/metrics/data-model/
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf
- URL: https://openlineage.io/docs/
