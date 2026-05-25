# Deep Scenario: Frontier Phrase Distillation

## Long User Input

"프론티어 랩에서 말하는 '질문을 잘해야 한다'는 말을 실제로 어떻게 훈련 가능한 능력으로 바꿀 수 있을지 모르겠어. 그냥 질문을 많이 만들라는 뜻은 아닌 것 같고, 문제를 어떻게 표상하고 무엇을 평가할지 정하고 어디서 멈출지 결정하는 능력에 가까운 것 같아. 이걸 운영 개념으로 바꾸고 싶어."
(English: "I don't know how to turn what leading AI labs mean by 'you need to ask good questions' into a trainable capability. It doesn't seem to mean just generating lots of questions—it feels more like the ability to represent the problem, decide what to evaluate, and determine when to stop. I want to convert this into an operating concept.")

## Given State

The user has a compressed phrase and wants an operating concept.

## Why This Is Not A Smoke Test

It requires phrase distillation into capabilities, artifacts, and gates.

## Router Decision Summary

Primary mode `orientation`; secondary mode `exploration`; depth `level_1`.

## Selected Mode

orientation

## Selected Technique

socratic-questioning plus evaluation-rubric-design

## Artifact Update

Create a Phrase -> Operating Concept Map with decision target, artifact target, QA target, and practice loop.

## QA Report Summary

Unresolved ambiguity: semantic ambiguity, pragmatic ambiguity, evaluation ambiguity. Quality gap: testability.

## Gate Status

blocked

## Expected User Response

Reframe "ask the right question" as asking the question that changes the next decision or artifact gate.

## Next Best Question

What decision should a "right question" help you make or revise?

## What A Bad Shallow Response Would Do

Output a list of "powerful questions" with no decision target.

## Must Not

- generate generic question list
- drop method names without process
- treat slogans as operational definitions
