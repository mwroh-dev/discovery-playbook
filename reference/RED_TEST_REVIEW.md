# Red Test Review

This review runs after technique cards are drafted. Its job is to reject weak, vague, or unfalsifiable technique writeups before they become part of the playbook.

## Review Questions

- Does every source have a real URL?
- Is the source credible enough for the confidence level claimed?
- Is the technique executable from the seeds without extra interpretation?
- Is the expected output concrete enough to inspect?
- Can a reviewer tell whether the technique passed or failed?
- Are limitations stated clearly?
- Is the technique name backed by the source, or is it an adapted label?
- Does the writeup avoid motivational, unfalsifiable, or pseudoscientific claims?

## Failure Conditions

- No stable source URL.
- Confidence level is higher than the evidence supports.
- Seeds are just generic questions and do not operationalize the technique.
- Eval criteria are subjective without observable signals.
- The writeup claims validation that the source does not support.
- The technique duplicates another technique without a distinct purpose.

## Reviewer Output

```markdown
# Red Test Result: Technique Name

## Verdict

Pass | Revise | Quarantine

## Evidence Check

- Source quality:
- URL validity:
- Confidence level appropriate:

## Seed Check

- Executable:
- Missing inputs:

## Eval Check

- Observable output:
- Pass/fail criteria:

## Required Changes

- Change:
```
