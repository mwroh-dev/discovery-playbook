# Usage

## What This Skill Does

This skill routes vague user thinking into the right interview or discovery mode, selects a fitting technique, produces or updates an artifact, runs QA, enforces gates, and asks one next-best question or gives the next action.

It is interview-first and stage-aware. It does not treat execution-related words as permission to generate implementation prompts.

## Typical Inputs

- "이거 해볼 만할까?"
- "이게 진짜 문제인지 모르겠어."
- "구조화해줘."
- "냉정하게 봐줘."
- "계속 딴소리해."
- "컨텍스트가 오염되는 것 같아."
- "Codex에게 넘길 수 있게 정리해줘."
- "full prompt 주세요."

## Expected Behavior

For each input, the skill should:

- infer mode
- select technique
- produce or update an artifact
- run QA
- enforce gate
- ask one next-best question or provide the next action

## Important Behavior

- Execution-related requests trigger handoff-readiness checks.
- Execution-related requests do not automatically produce implementation prompts.
- The skill blocks premature execution if framing, eval, verification, QA, or handoff gates are missing.
- Filled templates do not prove clarity.
- Model confidence is not evidence.
