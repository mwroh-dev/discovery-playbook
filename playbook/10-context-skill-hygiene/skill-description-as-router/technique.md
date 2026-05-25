# Skill Description as Router

## Confidence

- Level: C
- Rationale: The exact label is an adapted playbook term. Microsoft’s skill docs and Anthropic’s tool guidance support the idea that short descriptions route when to load deeper instructions, but the routing policy itself is still a design choice rather than a standard.
- Evidence type: product documentation and agent/tool guidance.
- Known limitations: A description that is too broad will trigger on everything; one that is too narrow will never load when it should.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Progressive Disclosure, Context Budget
- Should not be used for: Routing decision alone

## Use Case

Use when a skill, tool, or module should be discoverable from a short description before the full instructions are loaded.

## Inputs

- The skill’s actual domain.
- The trigger tasks that should select it.
- The adjacent tasks that should not select it.
- The full instructions that belong only after loading.

## Seeds

- Would this description make the right task load the skill?
- Which adjacent task should not match?
- What words should appear in the front door description?
- What should stay out of the description and live in the body?
- Does the description say when and why to use the skill?

## Procedure

1. Write a one-sentence description that names the domain and the trigger.
2. Add the narrowest possible "when to use" language.
3. Compare the description against three true-positive tasks and three false-positive tasks.
4. Tighten the wording until the intended tasks route cleanly and the adjacent ones do not.
5. Keep operational detail in the full skill body, not in the description.

## Outputs

- A routing-ready skill description plus a small set of positive and negative trigger checks.

## Eval

- Pass criteria: intended tasks match the description and adjacent tasks do not.
- Weak signal: the description is just a topic label with no routing intent.
- Failure signal: the description contains the full procedure or matches every adjacent task.
- Reviewer questions: Would a model know when to load this skill from the description alone?

## Red Test

- Give the description to a reviewer with adjacent tasks only. If they cannot tell which tasks should load the skill, the router is too vague.

## Sources

- URL: https://learn.microsoft.com/en-us/agent-framework/journey/adding-skills
- URL: https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use
