# Failure Mode & Red Team

This module finds cases where the system satisfies the written spec but violates the real intent, safety boundary, or operational trust.

## Start Here

- [README](./README.md)
- [Module Flow](./module.md)
- [References](./references/)

## Technique Cards

- [Pre-mortem](./pre-mortem/technique.md)
- [Counterfactual Review](./counterfactual-review/technique.md)
- [Spec Gaming Test](./spec-gaming-test/technique.md)
- [Prompt Injection Test](./prompt-injection-test/technique.md)
- [Negative Examples](./negative-examples/technique.md)
- [Abuse Case Catalog](./abuse-case-catalog/technique.md)
- [Tripwire Rules](./tripwire-rules/technique.md)

## Output Artifact

`Failure Mode Review` with failure scenarios, counterfactual cases, spec-gaming tests, injection tests, abuse cases, and tripwires.

## Gate

Proceed only when severe failure modes have tests, stop rules, or explicit accepted-risk decisions.
