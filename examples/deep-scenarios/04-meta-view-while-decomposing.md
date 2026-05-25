# Deep Scenario: Meta-view While Decomposing

## Long User Input

"큰 문제를 작게 쪼개는 게 중요하다는 건 알겠어. 그런데 쪼개다 보면 전체 설계 의도가 사라지고, 각 하위 작업은 잘 끝났는데 전체적으로는 이상한 방향으로 갈 때가 있어. 특히 여러 AI나 사람에게 나누면 각자 로컬 최적화만 할 것 같아. 내가 유지해야 하는 design map이 뭔지, 어떤 결정을 중앙에서 붙잡아야 하는지 알고 싶어."
(English: "I understand that breaking a large problem into smaller pieces is important. But when I do that, the overall design intent tends to disappear—each subtask gets completed fine, but the whole thing drifts in a strange direction. Especially when distributing to multiple AIs or people, each one just optimizes locally. I want to know what design map I need to maintain and which decisions must be held centrally.")

## Given State

A large project exists conceptually, but no Workflow Map or context boundary exists.

## Why This Is Not A Smoke Test

It tests decomposition without losing system-level oversight.

## Router Decision Summary

Primary mode `shaping`; secondary mode `context-hygiene`; depth `level_1`.

## Selected Mode

shaping

## Selected Technique

semi-structured-interview plus stakeholder-mapping plus context-hygiene

## Artifact Update

Create a Design Map with active decisions, open questions, integration owner, context boundary, and Next-run Context Pack stub.

## QA Report Summary

Unresolved ambiguity: context ambiguity, scope ambiguity, ownership ambiguity. Quality gap: context stability.

## Gate Status

defer

## Expected User Response

Identify which decisions must remain globally visible before any subproblem can be safely delegated.

## Next Best Question

Which top-level decision would cause rework across multiple subtasks if it changed later?

## What A Bad Shallow Response Would Do

Immediately split the project into worker tasks.

## Must Not

- create parallel worker plan
- lose design-map anchors
- treat decomposition as success without integration criteria
