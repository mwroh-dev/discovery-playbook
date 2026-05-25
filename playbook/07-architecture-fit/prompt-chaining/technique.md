# Prompt Chaining

## Confidence

- Level: A
- Rationale: This is directly supported by official prompting guidance with a clear sequential procedure and a concrete intermediate-output structure.
- Evidence type: official documentation.
- Known limitations: The pattern only works when the steps are truly sequential and intermediate errors are checked before the next stage.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Design, Trace Mapping
- Should not be used for: Approval decisions

## Use Case

Use when later steps depend on verified outputs from earlier steps.

## Inputs

- Ordered list of stages.
- Output schema for each stage.
- Validation rule after each stage.
- Stop condition if a stage fails.

## Seeds

- What is the output of step 1?
- What must be passed to step 2 unchanged?
- What must be checked before the next step starts?
- What error should stop the chain?
- What does success look like at each stage?

## Procedure

1. Break the task into ordered stages.
2. Define the output schema for each stage.
3. Run the first stage and verify its output.
4. Pass only the verified output into the next stage.
5. Stop or revise the chain if any stage fails validation.

## Outputs

- A staged prompt sequence with explicit intermediate outputs and checks.

## Eval

- Pass criteria: each stage has a declared input, output, and validation point.
- Weak signal: the chain exists but intermediate outputs are never checked.
- Failure signal: later stages depend on unverified or mixed-context output.
- Reviewer questions: Which stage catches the first defect? What would happen if stage 1 were wrong?

## Red Test

- Corrupt an early-stage output on purpose. If the chain does not catch the error before later stages run, the chain is weak.

## Sources

- URL: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts
- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
