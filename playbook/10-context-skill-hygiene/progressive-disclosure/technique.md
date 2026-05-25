# Progressive Disclosure

## Confidence

- Level: B
- Rationale: This is a standard documentation and skills design principle with direct support from Microsoft, Anthropic, and Google guidance. The label is not controversial, but the implementation still depends on audience and context.
- Evidence type: product documentation and technical writing guidance.
- Known limitations: If too much is hidden behind the next layer, novices get stuck; if too much is shown up front, the reader or agent overloads.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Context Budget, Skill Routing
- Should not be used for: Hiding required evidence

## Use Case

Use when the front door should stay short while deeper instructions, references, or examples remain available on demand.

## Inputs

- The primary user or agent audience.
- The minimum information needed to act.
- The detail that can be deferred.
- The trigger for loading the next layer.

## Seeds

- What must be visible in the first screen or first prompt turn?
- What can wait until the reader asks a follow-up?
- Which details belong in examples or references instead of the front matter?
- What prerequisite should be stated before the deep section starts?
- What can be safely omitted from the overview?

## Procedure

1. Write the shortest version that still lets the reader or agent start correctly.
2. Move examples, edge cases, and deep explanation into later sections or linked resources.
3. Add a clear trigger for when to load the next layer.
4. Keep prerequisite information close to the step that needs it.
5. Verify that the short version remains useful without the hidden detail.

## Outputs

- A layered document or skill entry with a short front door and deeper follow-on material.

## Eval

- Pass criteria: the overview works on its own, and deeper content is clearly separated.
- Weak signal: important prerequisites only appear in a later section.
- Failure signal: the first layer is so thin that a reader cannot act without reading everything.
- Reviewer questions: Can the reader stop after the first layer and still know what to do next?

## Red Test

- Ask a novice to use only the front door. If they need the deeper section to identify purpose, prerequisites, or next action, the disclosure is not progressive enough.

## Sources

- URL: https://learn.microsoft.com/en-us/agent-framework/journey/adding-skills
- URL: https://developers.google.com/tech-writing/two/large-docs
