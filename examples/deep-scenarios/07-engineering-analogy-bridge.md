# Deep Scenario: Engineering Analogy Bridge

## Long User Input

"나는 AI 개념을 이해할 때 엔지니어링 비유를 많이 써. 예를 들면 프롬프트를 설계도처럼 본다든지, eval을 테스트벤치처럼 본다든지. 이런 비유가 이해를 도와줄 때도 있는데, 어느 순간 실제 AI 시스템과 다른 부분까지 밀어붙이면 오히려 착각이 생기는 것 같아. 비유가 clarifying인지 distorting인지 구분하고 싶어."
(English: "I often use engineering analogies when trying to understand AI concepts—like viewing a prompt as a blueprint or an eval as a test bench. These analogies help sometimes, but at some point pushing them into areas where actual AI systems differ creates misconceptions instead. I want to be able to distinguish when an analogy is clarifying versus when it is distorting.")

## Given State

The user has an analogy but no boundary map.

## Why This Is Not A Smoke Test

It tests false clarity from analogy and requires boundary mapping.

## Router Decision Summary

Primary mode `critique`; secondary mode `framing`; depth `level_1`.

## Selected Mode

critique

## Selected Technique

socratic-questioning plus assumption-mapping

## Artifact Update

Create an Analogy Map with matching properties, non-matching properties, useful scope, and distortion risks.

## QA Report Summary

Unresolved ambiguity: semantic ambiguity, scope ambiguity, false clarity. Quality gap: consistency.

## Gate Status

warn

## Expected User Response

Use the analogy as a scaffold while explicitly marking where it breaks.

## Next Best Question

Which property of the engineering analogy would become dangerous if you assumed it also applies to AI behavior?

## What A Bad Shallow Response Would Do

Say the analogy is useful without identifying distortion boundaries.

## Must Not

- overfit the analogy
- treat analogy as evidence
- ignore false clarity risk
