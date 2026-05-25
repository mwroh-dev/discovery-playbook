# Five Whys

## Name

Five Whys



## Method / Theory Name

Five Whys

## Source Quality

C

## Local Adaptation

yes

## Evidence Level

professional heuristic

## Gate Impact

can_warn_only; cannot block alone

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Lean Enterprise Institute, 5 Whys: https://www.lean.org/lexicon-terms/5-whys/
- Toyota Production System official overview: https://global.toyota/en/company/vision-and-philosophy/production-system/
- ASQ, Five Whys and Five Hows: https://asq.org/quality-resources/five-whys

## Confidence Level

C

## Best Fit Modes

- framing
- improvement

## Use When

- Explore a possible causal chain from symptom toward cause.
- Generate candidate root-cause hypotheses.

## Do Not Use When

- As proof of root cause.
- Complex socio-technical failures with multiple interacting causes unless paired with stronger methods.

## Inputs

- Observed problem or failure

## Process Steps

1. State the observable problem.
2. Ask why based on evidence.
3. Repeat until a plausible actionable cause appears.
4. Check for branching causes.
5. Validate with evidence or another method.

## Sample Questions or Prompts

- Why did this observable failure happen?
- What evidence supports that answer?
- What other cause could explain the same symptom?

## Outputs

- Causal hypothesis chain
- Validation needs

## Related Artifacts

- Failure Log
- Root Cause
- Assumption Ledger

## Failure Modes

- Single-cause bias.
- Arbitrary stopping at five.
- Speculation without evidence.

## Eval Criteria

- Each why is evidence-linked or marked assumption.
- Multiple causes are allowed.
- Final cause is not treated as proof.

## Red Test

Would a different reviewer produce a different chain? If yes, what evidence decides?

## Decision Role

- Role: supporting_check
- Can Block Gate: no
- Can Approve Execution: no
- Must Pair With: after-action-review, evidence-mapping

## Source Notes

Source quality: professional / heuristic. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
