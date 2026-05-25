# Architecture Fit Module

## Metadata

- Module ID: 07-architecture-fit
- Primary Artifact: Architecture Fit
- Required Inputs:
  - Problem Frame
  - Workflow / Trigger / Tool Map
  - Eval Design or evaluation burden
- Optional Inputs:
  - Approval Matrix
  - Tool constraints
  - Latency or cost targets
- Produces:
  - Single-agent baseline result
  - Architecture fit matrix
  - Routing/chaining/parallelization decision
  - Ownership and verification responsibility
- Enables:
  - Harness Execution
  - Failure Mode Review
  - Implementation planning
- Do Not Use When:
  - The problem and workflow are not yet understood
  - Multi-agent architecture is being chosen for novelty
- Common Misuse:
  - Skipping the single-agent baseline
  - Adding agents without verification ownership
- Minimum Viable Output:
  - Baseline result
  - Candidate comparison
  - Selected architecture
  - Verification owner
- Strong Completion Signal:
  - A reviewer can explain why each rejected architecture was rejected

## Purpose

Choose the simplest agent or workflow architecture that fits the problem, evaluation burden, and governance constraints.

## When To Use

- The solution may involve routing, chaining, multiple agents, or evaluators.
- The work may be decomposable or parallelizable.
- A single agent may be enough but has not been tested.

## Interview Flow

1. Test the single-agent baseline.
2. Compare architecture candidates.
3. Add routing only for distinct input classes.
4. Add chaining only for staged work.
5. Add parallelization only for independent work.
6. Add orchestrator-worker or handoff only when ownership requires it.
7. Add evaluator-optimizer only when criteria are clear.

## Technique Sequence

- [Single-Agent Baseline](./single-agent-baseline/technique.md)
- [Architecture Fit Matrix](./architecture-fit-matrix/technique.md)
- [Routing](./routing/technique.md)
- [Prompt Chaining](./prompt-chaining/technique.md)
- [Parallelization](./parallelization/technique.md)
- [Orchestrator-Worker](./orchestrator-worker/technique.md)
- [Handoff](./handoff/technique.md)
- [Agent-as-Tool](./agent-as-tool/technique.md)
- [Evaluator-Optimizer](./evaluator-optimizer/technique.md)

## Outputs

- `Single-Agent Baseline Result`
- `Architecture Fit Matrix`
- `Routing / Chaining / Parallelization Decision`
- `Ownership and Evaluation Responsibility`

## Gate

Proceed only if the architecture choice is justified by task structure, quality, latency, risk, or ownership.

## Stop / Escalate

- Multi-agent design is chosen before a baseline.
- Parallel tasks share state without a conflict plan.
- No component owns final verification.

## Cleanup Rule

Keep rejected architectures with rejection reasons. Remove speculative architecture branches from active context.
