# Active/Completed Split

## Confidence

- Level: C
- Rationale: The exact label is an adapted playbook term. It is supported by documentation and agent-state guidance that distinguish durable conversation state from work-in-progress, but the split itself is a local operating convention rather than a formal standard.
- Evidence type: product documentation and state-management guidance.
- Known limitations: Completed notes can become stale if they are not clearly separated from live instructions, and active notes can become bloated if the split is not maintained.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Context Budget, Stale Rule Cleanup
- Should not be used for: Deleting audit history

## Use Case

Use when current work needs to stay distinct from finished outputs, archived notes, or prior-turn summaries.

## Inputs

- The active task state.
- Completed decisions or deliverables.
- Any notes that should be archived instead of acted on.
- The next agent or human who will continue the work.

## Seeds

- What is still active right now?
- What is finished and can be frozen?
- Which note should never be treated as a live instruction again?
- What should the next turn inherit versus ignore?
- What should move to archive after this step?

## Procedure

1. Write an active section that contains only live decisions, open questions, and next actions.
2. Move finished outputs to a completed or archived section.
3. Mark the completed material as non-actionable so it is not mistaken for live state.
4. Remove duplication between the active and completed sections.
5. At the next handoff, load only the active section unless the completed section is explicitly needed for context.

## Outputs

- A split state note with active work, completed material, and archive references.

## Eval

- Pass criteria: a reader can identify the current work without using the completed section.
- Weak signal: the same instructions are repeated in both sections.
- Failure signal: a stale completed note is still being treated as a live instruction.
- Reviewer questions: If the completed section vanished, would the next turn still know what to do?

## Red Test

- Ask a new worker to continue from the active section only. If they need the completed section to act, the split is not clean enough.

## Sources

- URL: https://docs.cline.bot/getting-started/understanding-context-management
- URL: https://platform.openai.com/docs/guides/conversation-state?api-mode=responses
