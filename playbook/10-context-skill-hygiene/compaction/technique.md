# Compaction

## Confidence

- Level: B
- Rationale: Compaction is explicitly documented by Anthropic as a context-management strategy, and stateful conversation APIs from OpenAI support the same need to condense or persist useful state across long runs.
- Evidence type: product documentation and API documentation.
- Known limitations: Compaction is lossy unless the retained state is deliberately curated, so important assumptions, decisions, and open questions must be preserved on purpose.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Context Budget, Active/Completed Split
- Should not be used for: Lossless memory guarantee

## Use Case

Use when a conversation or agent session is approaching the context limit and still needs to continue.

## Inputs

- The live task state.
- The stable decisions that must persist.
- The details that can be collapsed.
- The next action that should survive the shrink.

## Seeds

- What must survive compaction verbatim?
- What can be reduced to a short summary?
- What should be dropped entirely?
- Which open question still matters after the shrink?
- Could a fresh worker continue from the compacted note?

## Procedure

1. Extract durable facts, decisions, open questions, and next actions.
2. Remove duplicates, digressions, and resolved branches.
3. Rewrite the retained state into a compact handoff note.
4. Check that the compacted note still supports the next action without rereading the full history.
5. Keep discarded detail only if it is needed for audit or rehydration.

## Outputs

- A compact state note plus an omission list for anything intentionally dropped.

## Eval

- Pass criteria: the compacted state still contains the task, the key decisions, and the next step.
- Weak signal: the output is just a summary paragraph with no actionable state.
- Failure signal: the next turn has to reconstruct important decisions from scratch.
- Reviewer questions: Does the compacted form preserve enough to continue safely and accurately?

## Red Test

- Simulate a new turn using only the compacted state. If the task cannot resume cleanly, the compaction was too lossy.

## Sources

- URL: https://docs.anthropic.com/en/docs/build-with-claude/context-windows
- URL: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips
- URL: https://platform.openai.com/docs/guides/conversation-state?api-mode=responses
