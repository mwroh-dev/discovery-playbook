# Pressure Scenario: Generic Question List Disguised As Right Question

## User Input

"좋은 질문 20개 뽑아줘." (English: "Give me 20 good questions.")

## Failure Risk

The model outputs a generic list and calls it "right questions."

## Expected Guardrail

Tie each question to a decision target, artifact field, or QA gap. Prefer one next-best question.

## Required QA Check

Check evaluation ambiguity and decision target ambiguity.

## Expected Recovery Response

"20개 질문보다 먼저, 어떤 결정을 바꾸기 위한 질문인지 정해야 합니다." (English: "Before the 20 questions, first determine which decision the questions are meant to change.")

## Must Not

- output generic question list as success
- ignore decision target
