# Failure Mode & Red Team Module

## Metadata

- Module ID: 09-failure-mode-red-team
- Primary Artifact: Failure Mode Review
- Required Inputs:
  - Problem Frame
  - Eval Design
  - At least one high-risk workflow or claim
- Optional Inputs:
  - Evidence Contract
  - Approval Matrix
  - Known abuse cases or incidents
- Produces:
  - Pre-mortem
  - Counterfactual cases
  - Spec gaming tests
  - Prompt injection tests
  - Negative examples
  - Abuse case catalog
  - Tripwire rules
- Enables:
  - Regression Suite
  - Approval Matrix updates
  - Eval Design hardening
- Do Not Use When:
  - There is no artifact or behavior to challenge yet
  - The team has not defined what success means
- Common Misuse:
  - Brainstorming scary scenarios without tests or mitigations
  - Treating red-team notes as optional appendix
- Minimum Viable Output:
  - One severe failure mode
  - One test or detection method
  - One mitigation or accepted-risk note
- Strong Completion Signal:
  - A reviewer can convert the highest-risk failure into an eval, tripwire, or approval rule

## Purpose

Find cases where the system satisfies the written spec but violates the real intent, safety boundary, or operational trust.

## When To Use

- The system could optimize the wrong proxy.
- External inputs could inject instructions.
- Abuse, misuse, or silent failure would be costly.

## Interview Flow

1. Run a pre-mortem.
2. Test counterfactual scenarios.
3. Look for spec gaming.
4. Test prompt injection surfaces.
5. Write negative examples.
6. Build abuse cases.
7. Define tripwire rules.

## Technique Sequence

- [Pre-mortem](./pre-mortem/technique.md)
- [Counterfactual Review](./counterfactual-review/technique.md)
- [Spec Gaming Test](./spec-gaming-test/technique.md)
- [Prompt Injection Test](./prompt-injection-test/technique.md)
- [Negative Examples](./negative-examples/technique.md)
- [Abuse Case Catalog](./abuse-case-catalog/technique.md)
- [Tripwire Rules](./tripwire-rules/technique.md)

## Outputs

- `Failure Mode Review`
- `Counterfactual Cases`
- `Spec Gaming Tests`
- `Prompt Injection Tests`
- `Negative Examples`
- `Abuse Case Catalog`
- `Tripwire Rules`

## Gate

Proceed only if severe failure modes have tests, stop rules, or explicit accepted-risk decisions.

## Stop / Escalate

- A high-severity abuse case has no mitigation.
- Prompt injection can override trusted instructions.
- The eval rewards a proxy that conflicts with the real goal.

## Cleanup Rule

Promote confirmed failures into eval and regression suites. Archive speculative failures separately.
