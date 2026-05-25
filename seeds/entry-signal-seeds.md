# Entry Signal Seeds

## orientation

- mode_id: orientation | signal: "어떻게 사고해야 해?"
- mode_id: orientation | signal: "프론티어식으로 보려면?"
- mode_id: orientation | signal: "무슨 역량을 길러야 해?"

## exploration

- mode_id: exploration | signal: "이거 해볼 만할까?"
- mode_id: exploration | signal: "아이디어를 넓혀줘"
- mode_id: exploration | signal: "어떤 방향이 가능하지?"

## framing

- mode_id: framing | signal: "이게 맞는 문제인지 모르겠어"
- mode_id: framing | signal: "문제 정의부터 잡자"
- mode_id: framing | signal: "요구가 너무 모호해"

## shaping

- mode_id: shaping | signal: "구조화해줘"
- mode_id: shaping | signal: "워크플로우로 바꿔줘"
- mode_id: shaping | signal: "입출력과 경계를 잡아줘"

## harness

- mode_id: harness | signal: "Codex한테 맡기려면?"
- mode_id: harness | signal: "에이전트 실행 명세로 만들어줘"
- mode_id: harness | signal: "자동화할 수 있게 써줘"

## critique

- mode_id: critique | signal: "냉정하게 봐줘"
- mode_id: critique | signal: "약점 찾아줘"
- mode_id: critique | signal: "레드팀 해줘"

## improvement

- mode_id: improvement | signal: "왜 이렇게 실패했지?"
- mode_id: improvement | signal: "다음 실행에서 안 깨지게 해줘"
- mode_id: improvement | signal: "개선사항 반영하자"

## context-hygiene

- mode_id: context-hygiene | signal: "컨텍스트가 오염되는 것 같아"
- mode_id: context-hygiene | signal: "계속 딴소리해"
- mode_id: context-hygiene | signal: "이전 지시를 끌고 와"

## Conflict-oriented Seeds

- conflict_seed: harness_before_frame | signal: agent handoff requested while problem frame is missing
- conflict_seed: critique_before_artifact | signal: critique requested without a concrete artifact
- conflict_seed: improvement_with_stale_context | signal: failed output plus stale instruction or drift
- conflict_seed: architecture_too_early | signal: multi-agent keyword before task structure and eval burden
- conflict_seed: exploration_vs_framing | signal: user asks to explore possibilities before choosing one problem
