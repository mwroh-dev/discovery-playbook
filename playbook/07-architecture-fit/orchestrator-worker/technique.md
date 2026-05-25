# Orchestrator-Worker

## Confidence

- Level: B
- Rationale: This is a standard official architecture pattern, but the card label is an adapted playbook synthesis. The procedure is executable when the control point and worker scopes are explicit.
- Evidence type: official agent architecture guidance.
- Known limitations: The orchestrator can become a bottleneck and workers can overstep if their scope is not bounded.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Ownership Map, Eval Design
- Should not be used for: Decentralized ownership without verification

## Use Case

Use when one control point needs to assign work, collect results, and validate outputs from smaller worker roles.

## Inputs

- Orchestrator responsibilities.
- Worker scopes and contracts.
- Escalation rules.
- Validation criteria for returned work.

## Seeds

- Which decisions stay with the orchestrator?
- What may a worker do without approval?
- What does the worker return?
- When must the worker escalate?
- Who owns the final integration decision?

## Procedure

1. Define the orchestrator's decision rights and review duties.
2. Define each worker's scope, input, and output contract.
3. Assign work from the orchestrator to a worker.
4. Validate, merge, retry, or escalate each worker result.
5. Record control decisions and failures in the final artifact.

## Outputs

- A control matrix or responsibility map with orchestrator and worker contracts.

## Eval

- Pass criteria: control is centralized, worker boundaries are explicit, and escalation is defined.
- Weak signal: workers are called "specialists" but can still make unbounded decisions.
- Failure signal: no one clearly owns the final integration or safety check.
- Reviewer questions: What happens if a worker returns something borderline? Who has the last word?

## Red Test

- Give a worker a borderline task. If it proceeds without escalation when the boundary should stop it, the pattern is too loose.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
