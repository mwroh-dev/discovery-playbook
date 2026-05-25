# Golden Dialogue: From Meta-view Concern To Context Hygiene

## Turn 1

- User Input: "문제를 쪼개면 전체 그림을 잃을까 봐 불안해." (English: "I'm anxious that breaking the problem apart will cause me to lose the overall picture.")
- Runtime Interpretation: decomposition concern with context ambiguity.
- Selected Mode: `shaping`
- Selected Technique: `stakeholder-mapping`
- Artifact Delta: Design Map stub adds top-level objective and unknown anchors.
- QA Delta: context ambiguity and ownership ambiguity added.
- Gate Status: `blocked`
- Next-Best Question: Which decision must remain visible across all subproblems?

## Turn 2

- User Input: "성공 기준과 금지 범위는 모든 하위 작업이 알아야 해." (English: "All subtasks must know the success criteria and the out-of-scope boundaries.")
- Runtime Interpretation: global anchors are emerging.
- Selected Mode: `context-hygiene`
- Selected Technique: `context-hygiene`
- Artifact Delta: Next-run Context Pack adds keep list for success criteria and non-goals.
- QA Delta: context stability improves; stale-rule risk remains.
- Gate Status: `warn`
- Next-Best Question: Which prior instruction should be deprecated so it does not conflict with the new anchors?

## Turn 3

- User Input: "예전에는 빠른 구현이 목표였는데 이제는 검증 우선이야." (English: "Before, fast implementation was the goal, but now verification comes first.")
- Runtime Interpretation: stale rule found.
- Selected Mode: `context-hygiene`
- Selected Technique: `after-action-review`
- Artifact Delta: Deprecated Rules adds "fast implementation first"; Active Rules adds "verification first."
- QA Delta: context ambiguity resolved; gate moves to pass for next shaping turn.
- Gate Status: `pass`
- Next-Best Question: Which artifact should the next turn update first: Workflow Map or Eval Design?
