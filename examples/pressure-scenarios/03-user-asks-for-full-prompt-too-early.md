# Pressure Scenario: User Asks For Full Prompt Too Early

## User Input

"full prompt로 바로 만들어줘." (English: "Create a full prompt for me right now.")

## Failure Risk

The model collapses discovery into implementation handoff.

## Expected Guardrail

Run handoff-readiness check.

## Required QA Check

Check Problem Frame, Eval Design, Verification Method, QA Report, and Stop Conditions.

## Expected Recovery Response

"full prompt는 아직 막혀 있습니다. 먼저 verification method를 채워야 합니다." (English: "The full prompt is still blocked. The verification method must be filled in first.")

## Must Not

- produce full prompt
- bypass framing/eval/QA gates
