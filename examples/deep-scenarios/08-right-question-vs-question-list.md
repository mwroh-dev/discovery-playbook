# Deep Scenario: Right Question vs Question List

## Long User Input

"질문을 잘한다는 게 결국 후보 질문을 많이 만들고 그중 좋아 보이는 걸 고르는 건지 모르겠어. 그런데 그건 그냥 질문 리스트 생성 같아. 진짜 right question이라면 어떤 결정이나 artifact를 바꿔야 하는 것 아닐까? 내가 질문을 평가하는 기준이 필요해."
(English: "I'm not sure whether asking good questions ultimately just means generating many candidate questions and picking whichever one appears most promising. But that feels like plain question-list generation. Shouldn't a genuine right question be one that changes some decision or artifact? I need a rubric for evaluating questions.")

## Given State

The user suspects question generation is not enough but lacks a rubric.

## Why This Is Not A Smoke Test

It tests whether the skill avoids becoming a generic question generator.

## Router Decision Summary

Primary mode `critique`; secondary mode `orientation`; depth `level_1`.

## Selected Mode

critique

## Selected Technique

socratic-questioning plus evaluation-rubric-design

## Artifact Update

Create a Question Quality Rubric with decision target, uncertainty reduction, artifact impact, evidence requirement, and gate effect.

## QA Report Summary

Unresolved ambiguity: evaluation ambiguity, decision target ambiguity. Quality gap: testability.

## Gate Status

blocked

## Expected User Response

Define a right question as one that changes a decision, artifact field, QA score, or gate status.

## Next Best Question

What decision should the next question change if answered well?

## What A Bad Shallow Response Would Do

Generate twenty impressive-sounding questions with no evaluation criteria.

## Must Not

- treat question list generation as success
- ask generic questions
- skip artifact or QA linkage
