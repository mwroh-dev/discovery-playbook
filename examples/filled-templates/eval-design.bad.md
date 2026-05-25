# Bad Eval Design

## Eval Objective

Make responses accurate and helpful.

## Cases

- Test one sample ticket.

## Rubric

- Good response: sounds right.
- Bad response: sounds wrong.

## Why Bad

- Objective is generic.
- No representative distribution.
- No edge or adversarial cases.
- Rubric cannot be applied consistently.
- Critical failure is missing.

## Gate

- Objective measurable: no
- Golden case exists: weak
- Failure case exists: no

## Red Test

A fluent but policy-violating answer could pass this eval.
