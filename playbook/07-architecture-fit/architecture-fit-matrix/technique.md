# Architecture Fit Matrix

## Confidence

- Level: B
- Rationale: This is an adapted playbook label that synthesizes official agent-architecture guidance into a decision matrix. The procedure is executable and the output is inspectable, but the trade-offs are context-dependent.
- Evidence type: official agent architecture guidance.
- Known limitations: A matrix can oversimplify hybrid systems and does not replace a concrete decomposition of the work.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Single-Agent Baseline, Eval Design
- Should not be used for: Ignoring governance constraints

## Use Case

Use when deciding whether a problem should stay single-agent, use routing, chain steps, run parallel subtasks, or introduce orchestration.

## Inputs

- Problem statement.
- Candidate architecture patterns.
- Task dependencies and shared-state constraints.
- Latency, quality, and control requirements.

## Seeds

- What is the smallest architecture that can complete this task?
- Which steps are independent, sequential, or specialized?
- Where does validation need to happen?
- What state must be shared across steps or agents?
- What pattern fails first if the constraints tighten?

## Procedure

1. List the candidate patterns being considered.
2. Define the comparison criteria: independence, specialization, validation locus, coordination cost, and failure recovery.
3. Score each pattern against the same criteria using the task constraints.
4. Choose the lowest-complexity pattern that still satisfies the required constraints.
5. Record which patterns were rejected and why.

## Outputs

- An `Architecture Fit Matrix` with patterns, criteria, scores or notes, recommendation, and reject reasons.

## Eval

- Pass criteria: the matrix names the candidate patterns, uses shared criteria, and ends with one justified recommendation.
- Weak signal: the matrix is a prose comparison with no decision rule.
- Failure signal: the architecture is chosen before the task constraints are stated or without a reject reason.
- Reviewer questions: Why is this pattern better than the next simplest alternative? What would force a different choice?

## Red Test

- Change one constraint at a time, such as latency, shared state, or validation burden. If the recommendation never changes, the matrix is too generic.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
