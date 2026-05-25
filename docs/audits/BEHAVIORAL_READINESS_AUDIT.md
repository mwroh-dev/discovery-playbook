# Behavioral Readiness Audit

## Structural Readiness

Things currently proven by `npm test`:

- files exist
- schemas match
- validators pass
- examples are present
- eval cases are present
- entrypoints and target runbooks are present

## Coverage Readiness

Things partially proven:

- question archetypes are represented
- modes have examples
- artifacts are referenced
- QA dimensions appear in evals
- emerging capability and unknown domain scenarios are covered
- pressure scenarios include must-not behavior

## Behavioral Readiness

Behavioral readiness is not proven until actual model outputs are reviewed.

Behavioral readiness requires running representative prompts and checking:

- mode correctness
- technique fidelity
- artifact usefulness
- QA specificity
- gate correctness
- next-best-question quality
- non-genericness
- no implementation drift
- no false clarity
- privacy/high-stakes safety

npm test does not prove behavioral readiness.

`npm test` proves structural consistency and coverage presence.

## Current Status

- Structural readiness: ready.
- Coverage readiness: improved, with representative prompt sets and scenario layers.
- Behavioral readiness: pending manual/model-run review.
