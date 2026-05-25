# Agent as Tool

## Confidence

- Level: C
- Rationale: This is an adapted playbook label for treating a specialist agent like a callable tool with a contract. The pattern is supported by official guidance, but the label is a synthesis rather than a named standard.
- Evidence type: official agent architecture guidance.
- Known limitations: The abstraction can hide latency, autonomy, and failure modes if the contract is not strict.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Orchestrator-Worker, Evidence Contract
- Should not be used for: Unreviewed subagent execution

## Use Case

Use when a main agent should call a specialist agent and consume a bounded result instead of running a free-form conversation.

## Inputs

- Call contract.
- Input schema.
- Return schema.
- Timeout and retry rule.

## Seeds

- What exact input does the specialist need?
- What exact output will the caller consume?
- What is the timeout?
- Which failures are retryable?
- What must be validated before use?

## Procedure

1. Define the specialist as a callable unit with a fixed contract.
2. Specify the input and output schema.
3. Call the specialist only when the request matches the contract.
4. Validate the returned output before using it.
5. Log latency, failure, and retry behavior.

## Outputs

- A callable specialist contract and a bounded result artifact.

## Eval

- Pass criteria: the caller treats the specialist output as an input artifact, not as an open-ended chat.
- Weak signal: the specialist is called, but its output is reinterpreted without validation.
- Failure signal: outputs are used without checking the contract.
- Reviewer questions: What breaks if the specialist changes format? What still needs human review?

## Red Test

- Change the specialist output format. If the caller still "understands" it without a contract break, the boundary is too fuzzy.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
