# Negative Examples

## Confidence

- Level: B
- Rationale: The technique is a standard prompt-engineering and evaluation practice, but the playbook label is an adapted framing. OpenAI guidance and prompt-injection safety advice support using contrastive examples to make boundaries explicit.
- Evidence type: practitioner guide and safety guidance.
- Known limitations: Negative examples decay when policies or failure modes change, so they must be refreshed when the underlying task changes.


## Decision Role

- Role: supporting_check
- Can block gate: no
- Can approve execution: no
- Must pair with: Behavior Spec, Eval Cases
- Should not be used for: Complete behavior spec alone

## Use Case

Use when the desired behavior is easier to understand by contrast than by positive instructions alone.

## Inputs

- The intended behavior.
- The forbidden behavior.
- The failure mode you want to prevent.
- The evaluation context or policy boundary.

## Seeds

- Show one correct answer and one clearly wrong answer for the same prompt.
- What should the model do instead of the tempting but incorrect response?
- Which mistake is most likely if the prompt is ambiguous?
- Which boundary should be explicit in the examples?
- What would a reviewer mark as unsafe or off-spec?

## Procedure

1. Identify the most likely failure modes for the task.
2. Write a positive example that is clearly acceptable.
3. Write a negative example that fails for one specific reason.
4. Keep the difference between the two examples observable and minimal.
5. Verify that the examples still match the policy or rubric after the next task change.

## Outputs

- A paired example set with labels, prompts, allowed outputs, and forbidden outputs.

## Eval

- Pass criteria: each negative example is specific enough that a reviewer can explain why it is wrong.
- Weak signal: the negative example is just "don't do this" without a concrete failure mode.
- Failure signal: the examples no longer map to the current policy, rubric, or threat model.
- Reviewer questions: Could a reader infer the boundary from the examples alone?

## Red Test

- Strip the labels from the examples and ask a reviewer to classify the bad one. If the boundary is still unclear, the negative examples are too vague.

## Sources

- URL: https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api
- URL: https://openai.com/safety/prompt-injections/
