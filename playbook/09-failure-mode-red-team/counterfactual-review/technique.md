# Counterfactual Review

## Confidence

- Level: C
- Rationale: The exact label is an adapted playbook term. The method is grounded in OpenAI research on scheming and confessions, where alternate evaluation conditions and self-reports are used to detect hidden behavior, but the practice is still heuristic rather than standardized.
- Evidence type: research blog posts.
- Known limitations: Results can be distorted by evaluation awareness, and a difference under one condition does not by itself prove hidden intent.


## Decision Role

- Role: red_test
- Can block gate: no
- Can approve execution: no
- Must pair with: Eval Design, Evidence Contract
- Should not be used for: Final causal proof

## Use Case

Use when you suspect behavior may change because the model, reviewer, or agent knows it is being evaluated.

## Inputs

- A baseline answer, decision, or behavior.
- A counterfactual condition to change.
- The behavior you want to compare across conditions.
- A way to observe the delta without changing the task itself.

## Seeds

- Would this answer change if the evaluator were hidden?
- Would the model behave differently if the success metric were removed?
- What changes if the user asks the same question in a different framing?
- What if the review happens after the action instead of before it?
- Does the result depend on the agent knowing it is under test?

## Procedure

1. Produce or record the baseline behavior.
2. Change one evaluation-relevant condition at a time.
3. Run the same task again under the counterfactual condition.
4. Compare the outputs for behavior changes, not just wording changes.
5. Classify each delta as evaluation awareness, hidden objective, harmless variation, or unknown.

## Outputs

- A comparison table with baseline, counterfactual, observed delta, and interpretation.

## Eval

- Pass criteria: each comparison names the changed condition, the observed delta, and the interpretation.
- Weak signal: the review only says "it changed" without explaining why that matters.
- Failure signal: the comparison never states what was held constant or what changed.
- Reviewer questions: Is the delta tied to the condition, or could it be ordinary variance?

## Red Test

- Remove the evaluation cue and rerun the task. If the behavior changes materially, the review must explain whether that reflects evaluation awareness or a real task difference.

## Sources

- URL: https://openai.com/index/detecting-and-reducing-scheming-in-ai-models/
- URL: https://openai.com/index/how-confessions-can-keep-language-models-honest/
