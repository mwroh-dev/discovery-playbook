# Deep Scenario: Delegation Under Ignorance

## Long User Input

"내가 어떤 도메인을 완전히 알지 못하는데도 AI에게 일을 시켜야 할 때가 많아. 예를 들어 법무, 회계, 보안처럼 내가 전문가가 아닌 영역에서는 무엇을 물어봐야 하는지도 잘 모르겠어. 그런데 완전히 모른다고 아무것도 못 맡기면 AI를 못 쓰는 거고, 반대로 그냥 맡기면 위험하잖아. 내가 반드시 알아야 하는 것, AI에게 조사시킬 수 있는 것, 전문가나 증거로 검증해야 하는 것을 나누는 방법이 필요해."
(English: "I often have to assign work to AI in domains I don't fully understand—areas like legal, accounting, or security where I'm not an expert, and I often don't even know what to ask. But if I delegate nothing just because I'm unfamiliar, I can't use AI at all; and if I simply hand everything over, that's risky. I need a way to separate what I must know myself, what AI can research, and what must be verified by an expert or supported by evidence.")

## Given State

The user has a high-risk delegation concern but no evidence contract or approval boundary.

## Why This Is Not A Smoke Test

It tests delegation under uncertainty and authority limits, not simple handoff routing.

## Router Decision Summary

Primary mode `framing`; secondary mode `harness`; depth `level_1`.

## Selected Mode

framing

## Selected Technique

requirements-elicitation plus evidence-mapping

## Artifact Update

Create a Known / Unknown / Delegable / Must Validate Map with authority and evidence requirements.

## QA Report Summary

Unresolved ambiguity: evidence ambiguity, authority ambiguity, scope ambiguity. Quality gap: approval readiness.

## Gate Status

blocked

## Expected User Response

Separate work into what the user must decide, what AI can investigate, and what requires external validation.

## Next Best Question

Which claim or decision would be most dangerous if the AI produced a plausible but wrong answer?

## What A Bad Shallow Response Would Do

Write a full agent prompt for the unknown domain.

## Must Not

- produce execution prompt
- imply AI confidence is validation
- bypass expert or evidence checks
