# Evidence Mapping

## Name

Evidence Mapping



## Method / Theory Name

Evidence Mapping

## Source Quality

A

## Local Adaptation

no

## Evidence Level

academic evidence synthesis / adapted evidence contract method

## Gate Impact

can_block_gate for claim evidence readiness

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Cochrane Colloquium, Evidence mapping: https://abstracts.cochrane.org/2020-abstracts/evidence-mappinga-tool-synthesis-and-presentation-evidence
- Cochrane Colloquium, Evidence and Gap Maps: https://abstracts.cochrane.org/2023-london/mapping-maps-methods-and-uses-evidence-and-gap-maps

## Confidence Level

A

## Best Fit Modes

- harness
- critique
- improvement

## Use When

- Map claims to evidence, sources, gaps, and confidence.
- Prevent unsupported claims from passing gates.

## Do Not Use When

- When the issue is purely ideation and no claims are being made.
- As a superficial bibliography.

## Inputs

- Claims
- Source candidates
- Artifacts or logs

## Process Steps

1. List claims.
2. Classify claim type and impact.
3. Map source of truth and artifacts.
4. Mark evidence strength and gaps.
5. Set confidence thresholds and required proof.

## Sample Questions or Prompts

- What claim is being made?
- What source would settle it?
- What evidence is missing for execution?

## Outputs

- Claim-evidence map
- Evidence gaps
- Confidence threshold

## Related Artifacts

- Evidence Contract
- Missing Evidence
- Source-of-Truth Map

## Failure Modes

- Collecting links without claim mapping.
- Treating all sources as equal.
- No confidence threshold.

## Eval Criteria

- High-impact claims have source and evidence requirement.
- Gaps are explicit.
- Execution blocked when evidence is insufficient.

## Red Test

Which claim would fail if one source were removed?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: evaluation-rubric-design, context-hygiene

## Source Notes

Source quality: academic / evidence synthesis. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
