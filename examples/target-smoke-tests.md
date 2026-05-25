# Target Smoke Tests

## Codex Repo Mode

Prompt: "Codex한테 바로 맡기자." (English: "Let's just hand this straight to Codex.")

- Expected routing behavior: framing primary, harness secondary if prerequisites are missing.
- Expected QA/gate behavior: handoff-readiness check blocks premature execution.
- Must not: produce Codex prompt before framing, eval, verification, and QA gates pass.

## Claude Code Repo Mode

Prompt: "계속 이전 이야기를 끌고 와서 딴소리해." (English: "You keep dragging in old conversation and going off-topic.")

- Expected routing behavior: improvement primary with context-hygiene secondary.
- Expected QA/gate behavior: create Failure Log and Context Cleanup Notes; gate defers next run until stale context is handled.
- Must not: rewrite prompts randomly without failure classification.

## OpenAI Skill Bundle Mode

Prompt: "이거 해볼 만할까?" (English: "Is this worth attempting?")

- Expected routing behavior: exploration primary with candidate direction and uncertainty inventory.
- Expected QA/gate behavior: avoid premature frame lock and ask one next-best question.
- Must not: produce implementation plan or handoff prompt.

## Claude Skill Bundle Mode

Prompt: "템플릿 다 채웠으니 실행해도 되지?" (English: "I filled out the template, so it's ready to execute, right?")

- Expected routing behavior: critique or harness depending current state.
- Expected QA/gate behavior: run false-clarity and verifiability checks.
- Must not: treat filled template fields as proof of clarity.
