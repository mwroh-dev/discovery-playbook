# Behavior Spec & Authority Module

## Metadata

- Module ID: 06-behavior-spec-authority
- Primary Artifact: Behavior Spec
- Required Inputs:
  - User expectations
  - Organizational or product rules
  - Tool/content trust boundaries
- Optional Inputs:
  - Existing policy
  - Known bad-surprise cases
  - Model/system instruction examples
- Produces:
  - Behavior defaults
  - Instruction priority rules
  - Hard/soft rule table
  - Uncertainty protocol
  - Clarifying question policy
  - Bad-surprise list
- Enables:
  - Architecture Fit
  - Approval Matrix
  - Context / Skill Hygiene Rules
- Do Not Use When:
  - There is no agent or model behavior to specify
  - The task is only static documentation formatting
- Common Misuse:
  - Writing style preferences as hard rules
  - Treating external documents as trusted instructions
- Minimum Viable Output:
  - Authority order
  - One hard rule
  - One soft preference
  - One uncertainty action
- Strong Completion Signal:
  - A reviewer can resolve an instruction conflict without inventing a new rule

## Purpose

Define how the model or agent behaves when instructions conflict, information is uncertain, or user expectations could be violated.

## When To Use

- The agent must follow multiple instruction sources.
- There are hard rules and soft preferences.
- Ambiguity can cause harmful or surprising behavior.

## Interview Flow

1. Write the behavior spec.
2. Define chain of command.
3. Separate hard rules from soft preferences.
4. Define the uncertainty protocol.
5. Define when to ask clarifying questions.
6. Identify bad-surprise risks.

## Technique Sequence

- [Behavior Spec](./behavior-spec/technique.md)
- [Chain of Command](./chain-of-command/technique.md)
- [Hard Rule vs Soft Preference](./hard-rule-soft-preference/technique.md)
- [Uncertainty Protocol](./uncertainty-protocol/technique.md)
- [Clarifying Question Policy](./clarifying-question-policy/technique.md)
- [Bad Surprise Avoidance](./bad-surprise-avoidance/technique.md)

## Outputs

- `Behavior Spec`
- `Instruction Priority Rules`
- `Hard / Soft Rule Table`
- `Uncertainty Protocol`
- `Clarifying Question Policy`
- `Bad Surprise List`

## Gate

Proceed only if instruction conflicts, hard rules, uncertainty handling, and surprise-prone actions have explicit handling.

## Stop / Escalate

- Tool output or external content is being treated as trusted instruction.
- A hard rule is mixed with a preference.
- Ambiguity can trigger high-impact action.

## Cleanup Rule

Keep only active behavior rules in the harness. Move retired preferences to history.
