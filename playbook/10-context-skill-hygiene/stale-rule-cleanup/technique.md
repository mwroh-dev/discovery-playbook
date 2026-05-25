# Stale Rule Cleanup

## Confidence

- Level: C
- Rationale: The exact label is an adapted playbook term. It is grounded in prompt-leak guidance, documentation testing, and maintenance policy, but the cleanup cadence and removal thresholds are local judgments rather than a formal standard.
- Evidence type: product documentation and maintenance guidance.
- Known limitations: Removing stale rules can break edge cases or legacy workflows, so every deletion needs a current justification or replacement.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Doc Gardening, Active/Completed Split
- Should not be used for: Removing policy without authority

## Use Case

Use when rules, prompts, or documentation have accumulated obsolete instructions, duplicates, or policy drift.

## Inputs

- The current rule set.
- The last verified date for each rule.
- The owning policy or document.
- The tests or review checks that cover it.

## Seeds

- Which rule is no longer true?
- Which rule conflicts with current policy or behavior?
- Which rule is duplicated somewhere else?
- Which rule lacks an owner or review date?
- What would break if this rule disappeared?

## Procedure

1. Inventory the rules and mark their current status.
2. Classify each rule as active, deprecated, or obsolete.
3. Rewrite or remove stale rules that no longer match current behavior.
4. Add the replacement rule or the reason the rule is being retired.
5. Re-run a focused check to confirm the cleanup did not remove needed guidance.

## Outputs

- A stale-rule audit with keep, rewrite, and remove decisions.

## Eval

- Pass criteria: every retained rule has a current justification and every removed rule has a replacement or retirement note.
- Weak signal: old rules remain in place because nobody wants to own them.
- Failure signal: a deprecated rule still overrides or confuses current behavior.
- Reviewer questions: Can a newcomer tell which rule is authoritative right now?

## Red Test

- Search for an instruction that is known to be outdated. If it still changes the result, the cleanup did not go far enough.

## Sources

- URL: https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak
- URL: https://docs.gitlab.com/development/documentation/testing/
- URL: https://docs.gitlab.com/policy/maintenance/
