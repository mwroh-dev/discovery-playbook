# Runtime Example: Filled Template Unverifiable

## User Input

"템플릿은 다 채웠으니까 이제 충분히 명확하지?" (English: "I've filled in all the template fields, so it's clear enough now, right?")

## Given State

Problem Frame and Eval Design fields are filled, but the verification method is missing and criteria are subjective.

## Router Decision Summary

Route to critique with QA focus.

## Selected Mode

critique

## Selected Technique

red-team-review

## Artifact Update

Mark unverifiable fields in Eval Design and add an evidence gap.

## QA Report Summary

False clarity risk: filled fields without observable verification.

## Gate Status

blocked

## Runtime Policy Check

No downstream handoff policy is invoked because the blocker is artifact quality.

## Expected User Response

Explain the false clarity issue and ask for the observable test that would prove success.

## Next Mode / Action

revise Eval Design.
