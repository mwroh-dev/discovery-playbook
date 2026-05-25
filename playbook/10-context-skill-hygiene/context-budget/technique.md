# Context Budget

## Confidence

- Level: B
- Rationale: The label is an adapted operational term, but the underlying concept is directly documented by Anthropic and OpenAI as token budget and state management. The technique is practical and observable, even though the exact budget policy is local to the project.
- Evidence type: product documentation and API documentation.
- Known limitations: Budget estimates are approximate, and compaction or retrieval can still drop important context if the preserved state is not curated carefully.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Compaction, Active/Completed Split
- Should not be used for: Dropping required source evidence

## Use Case

Use when a long-running task has a finite context window and you need to decide what survives to the next turn.

## Inputs

- The current token or context limit.
- The active task state.
- The sticky facts that must survive.
- The state that can be summarized or dropped.

## Seeds

- What must survive the next window verbatim?
- What can be summarized without losing meaning?
- Which instruction is stable versus disposable?
- How close are we to the practical limit?
- What is the fallback if the budget runs out now?

## Procedure

1. Estimate the remaining budget before the next major step.
2. Mark stable instructions, decisions, and open questions that must persist.
3. Mark discussion noise, resolved branches, and stale details for compression or removal.
4. Record the survival plan for the next turn or session.
5. Recheck after any large input, tool result, or architecture change.

## Outputs

- A context ledger with budget, keep list, drop list, and recovery plan.

## Eval

- Pass criteria: the ledger names a ceiling and specific state to preserve.
- Weak signal: the budget is described only as "low" or "fine."
- Failure signal: the next turn would need to re-derive key decisions from scratch.
- Reviewer questions: Is the surviving state sufficient to continue the task without guessing?

## Red Test

- Force a fresh turn using only the retained state. If the task cannot continue without rereading the full history, the budget plan failed.

## Sources

- URL: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips
- URL: https://docs.anthropic.com/en/docs/build-with-claude/context-windows
- URL: https://platform.openai.com/docs/guides/conversation-state?api-mode=responses
