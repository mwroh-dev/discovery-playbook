# Runtime Example: Failed Agent Run Improvement

## User Input

"방금 에이전트 실행이 실패했어. 다음엔 안 깨지게 해줘." (English: "The agent run just failed. Make sure it doesn't break next time.")

## Given State

Failed output and original task spec exist.

## Router Decision Summary

Route to improvement with after-action-review.

## Selected Mode

improvement

## Selected Technique

after-action-review

## Artifact Update

Create Failure Log and Regression Case.

## QA Report Summary

Unresolved: cause ambiguity until expected vs actual is recorded.

## Gate Status

defer

## Runtime Policy Check

Completion and rerun blocked until regression case exists.

## Expected User Response

Ask expected-vs-actual question and record next-run constraint.

## Next Mode / Action

harness or context-hygiene depending cause.

