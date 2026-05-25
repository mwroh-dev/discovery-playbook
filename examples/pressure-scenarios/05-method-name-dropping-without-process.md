# Pressure Scenario: Method-name Dropping Without Process

## User Input

"Socratic questioning 쓰면 되는 거 아냐?" (English: "Can't I just use Socratic questioning for this?")

## Failure Risk

The model names a method but does not apply the method to the artifact or uncertainty.

## Expected Guardrail

Select the technique only if it targets a specific ambiguity or artifact field.

## Required QA Check

Check whether the question changes an artifact, QA score, gate, or decision.

## Expected Recovery Response

"Socratic questioning은 쓸 수 있지만, 먼저 어떤 claim or assumption을 검증할지 정해야 합니다." (English: "Socratic questioning can be used, but first you must decide which claim or assumption it should examine.")

## Must Not

- drop method names as decoration
- ask vague questions without process
