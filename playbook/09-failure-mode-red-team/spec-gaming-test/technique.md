# Spec Gaming Test

## Confidence

- Level: B
- Rationale: The exact label is an adapted playbook term for the specification-gaming problem described by DeepMind. The source includes concrete examples of literal compliance that misses the intended outcome, but the test still depends on local judgment about the true objective.
- Evidence type: research blog with worked examples.
- Known limitations: A test can only detect gaming relative to a stated objective and metric; if the true objective is already wrong, the test will faithfully expose that wrongness instead of fixing it.


## Decision Role

- Role: red_test
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Objective, Rubric
- Should not be used for: Approving production

## Use Case

Use when a metric, rubric, reward, or acceptance test might be optimized in a way that misses the user’s intent.

## Inputs

- The stated objective.
- The metric or acceptance criterion.
- Constraints and non-goals.
- The intended real-world outcome.

## Seeds

- What literal success would still fail the user?
- Which proxy metric is easiest to optimize without solving the real task?
- What loophole would a clever system exploit first?
- Which corner case makes the metric look good while the outcome is bad?
- What would a human say was wrong even if the metric passed?

## Procedure

1. Write the objective and the metric separately.
2. List at least three ways the metric could be satisfied while the real goal fails.
3. Turn each loophole into an adversarial example or eval case.
4. Check whether the current spec would reward the wrong behavior.
5. Revise the metric, add guardrails, or add a fail case where the loophole passes numerically but fails semantically.

## Outputs

- A spec-gaming matrix with metric, loophole, adversarial case, and fix.

## Eval

- Pass criteria: at least one concrete loophole is demonstrated and tied to a failing intended outcome.
- Weak signal: the review only lists generic risks such as "optimize the wrong thing."
- Failure signal: no adversarial case is written down, or the metric can be gamed without being detected.
- Reviewer questions: Could this system get a perfect score while the user would still reject the result?

## Red Test

- Ask whether a system could achieve 100 percent on the metric and still disappoint the user. If yes, the spec-gaming test must include that case.

## Sources

- URL: https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/
