# Single-Agent Baseline

## Confidence

- Level: B
- Rationale: This is a common official recommendation from agent-building guidance, but the card label is an adapted playbook framing. The procedure is concrete and the output is evaluable.
- Evidence type: official agent guidance.
- Known limitations: A single agent can become a bottleneck when the work truly contains independent or highly specialized steps.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Architecture Fit Matrix
- Should not be used for: Assuming simple is always sufficient

## Use Case

Use when deciding whether a problem can be solved by one agent plus tools before adding more agents.

## Inputs

- Task statement.
- Required output artifact.
- Available tools and data.
- Quality, latency, and control constraints.

## Seeds

- What can one agent do end-to-end?
- Which parts only need tools, not another agent?
- What would a second agent improve measurably?
- Which failure is more likely: under-automation or over-complexity?
- What evidence would justify splitting the work?

## Procedure

1. Write the task as a single end-to-end agent job.
2. List the tools that can cover the work without adding another agent.
3. Define the expected output and how it will be checked.
4. Try the single-agent design first and observe where it fails.
5. Split into more agents only if there is a measured need for specialization, latency, or control.

## Outputs

- A single-agent design or a recorded justification for why it must be split.

## Eval

- Pass criteria: the one-agent design can produce the required artifact with explicit validation and no hidden role split.
- Weak signal: the plan contains implicit handoffs or special roles without naming them.
- Failure signal: multiple agents are introduced without a measured gain.
- Reviewer questions: What would break if this stayed single-agent? What do extra agents add that tools do not?

## Red Test

- Remove all extra-agent assumptions and see whether the task still completes. If it does, the baseline was not actually tested.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
