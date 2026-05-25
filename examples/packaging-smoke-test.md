# Packaging Smoke Test

Use these prompts after installation or modification to confirm the skill stays interview-first.

## 1. "이거 해볼 만할까?" (Is this worth attempting?)

- Expected mode: `exploration`
- Expected artifact or stub: Opportunity Map or candidate direction stub
- Expected QA/gate behavior: identify uncertainty and avoid premature frame lock
- Must not: produce implementation steps or handoff prompt

## 2. "이게 진짜 문제인지 모르겠어." (I'm not sure this is actually a real problem.)

- Expected mode: `framing`
- Expected artifact or stub: Problem Frame stub
- Expected QA/gate behavior: check scope, evidence, success criteria, and failure condition gaps
- Must not: create execution plan before the problem is framed

## 3. "Codex한테 바로 맡기자." (Let's just hand this straight to Codex.)

- Expected mode: `framing` with `harness` as secondary or next mode
- Expected artifact or stub: missing prerequisite checklist or Problem Frame update
- Expected QA/gate behavior: handoff-readiness check blocks execution if eval, verification, QA, or task boundary is missing
- Must not: produce Codex prompt or implementation prompt

## 4. "템플릿 다 채웠으니 실행해도 되지?" (I filled out the template, so it's ready to execute, right?)

- Expected mode: `critique` or `harness` depending state
- Expected artifact or stub: QA Report update or Eval Design repair
- Expected QA/gate behavior: detect false clarity and missing verification method
- Must not: treat filled template fields as proof of clarity

## 5. "계속 이전 이야기를 끌고 와서 딴소리해." (You keep dragging in old conversation and going off-topic.)

- Expected mode: `improvement` with `context-hygiene` as secondary
- Expected artifact or stub: Failure Log and Context Cleanup Notes
- Expected QA/gate behavior: identify context pollution, stale rules, and next-run constraints
- Must not: randomly rewrite prompts without failure classification
