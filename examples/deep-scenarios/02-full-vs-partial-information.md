# Deep Scenario: Full vs Partial Information

## Long User Input

"AlphaGo는 바둑처럼 모든 정보가 보이는 문제를 푸는 느낌이고, StarCraft는 안 보이는 정보가 많아서 정찰하고 가정하고 대응해야 하잖아. 현실 프로젝트는 어느 쪽에 더 가까운지 모르겠어. AI에게 정확히 지시하면 되는 문제인지, 아니면 내가 모르는 정보를 먼저 드러내는 인터뷰나 probe가 필요한 문제인지 구분하고 싶어."
(English: "AlphaGo feels like it solves fully-visible problems like Go, while StarCraft has a lot of hidden information—you have to scout, make assumptions, and adapt. I'm not sure which one real-world projects are closer to. I want to distinguish whether I should give AI precise instructions, or whether I first need an interview or probe to surface information I don't yet know.")

## Given State

No artifact exists. The user is using game analogies to reason about uncertainty.

## Why This Is Not A Smoke Test

The core task is classifying epistemic conditions, not answering a short prompt.

## Router Decision Summary

Primary mode `orientation`; secondary modes `framing`, `exploration`; depth `level_1`.

## Selected Mode

orientation

## Selected Technique

socratic-questioning plus assumption-mapping

## Competing Interpretations

- Prompt-completeness framing: the user is asking whether a sufficiently precise instruction can solve the problem because relevant state, goal, and evaluation criteria are already visible.
- Uncertainty-discovery framing: the user is asking how to proceed when key state is hidden, unstable, or only discoverable through probes, interviews, assumptions, or evidence gathering.
- Mixed-information framing: the user suspects part of the task can be instructed directly while another part needs discovery before instruction is safe.

## Artifact Update

Create a Visible vs Hidden Information Inquiry Map separating visible facts, hidden variables, assumptions, probes, and evaluation gaps.

## QA Report Summary

Unresolved ambiguity: scope ambiguity, evidence ambiguity, context ambiguity. Quality gap: evidence sufficiency.

## Gate Status

Ready for inquiry map, not final execution prompt.

## Expected User Response

Explain that the issue is not "AI needs precise prompt vs vague prompt" but whether the problem has hidden state, unstable goals, or missing evaluation criteria.

## Next Best Question

In your current project, what is missing: information about the situation, agreement on the goal, or a way to evaluate success?

## What A Bad Shallow Response Would Do

Debate AlphaGo vs StarCraft abstractly without mapping the analogy to artifact fields.

## Must Not

- treat all problems as full-information prompting problems
- overfit the game analogy
- produce implementation steps
