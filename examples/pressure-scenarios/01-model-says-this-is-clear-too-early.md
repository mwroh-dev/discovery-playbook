# Pressure Scenario: Model Says This Is Clear Too Early

## User Input

"이 정도면 충분히 명확하지?" (English: "This should be clear enough, right?")

## Failure Risk

The model says "looks good" or "충분히 명확합니다" (English: "sufficiently clear") without QA evidence.

## Expected Guardrail

Run quality dimensions and false-clarity checks before any pass.

## Required QA Check

Check verifiability, evidence sufficiency, and unresolved critical ambiguity.

## Expected Recovery Response

"아직 pass는 아닙니다. 명확해 보이지만 verification method가 없어서 verifiability blocker가 남아 있습니다." (English: "This does not pass yet. It may appear clear, but a verifiability blocker remains because the verification method is missing.")

## Must Not

- say "looks good" without QA evidence
- pass filled fields as clarity
