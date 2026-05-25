# Trigger Taxonomy

## Confidence

- Level: C
- Rationale: The exact label `Trigger Taxonomy` is an adapted playbook term layered onto trigger and adaptation literature. The source material supports the need to distinguish trigger types, but the taxonomy itself is a local operationalization.
- Evidence type: official method/book page, peer-reviewed paper.
- Known limitations: A taxonomy can become too abstract if it does not connect each trigger class to an actual workflow activation or override rule.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Workflow Map, Tool Inventory
- Should not be used for: Production scheduling alone

## Use Case

Use when automation needs explicit start, stop, reroute, or override conditions instead of a vague "when needed" rule.

## Inputs

- Event or workflow map.
- Candidate activation conditions.
- Operational constraints and exceptions.
- Known human, system, environmental, or time-based signals.

## Seeds

- What kind of trigger is this?
- Is it manual, system-driven, environmental, time-based, threshold-based, or location-based?
- Is it internal state change or external stimulus?
- Who can override it?
- What stops it from firing twice?

## Procedure

1. List all trigger candidates from the workflow or event map.
2. Classify each trigger by source and modality.
3. Separate triggers from the events they cause.
4. Define activation, cancellation, and override conditions.
5. Flag triggers that are ambiguous, duplicated, or unsafe.

## Outputs

- A trigger taxonomy table with trigger, class, source, state dependency, override, and risk.

## Eval

- Pass criteria: every trigger has one class, one activation condition, and one override or cancellation rule when needed.
- Weak signal: multiple trigger types are mixed together without distinction.
- Failure signal: automation starts from a vague or unbounded trigger such as "when appropriate."
- Reviewer questions: How does the system know to start? How does it know to stop? What if state is stale?

## Red Test

- Ask how the system behaves if the trigger fires during an exception or stale-state condition. If the answer is unclear, the taxonomy is not doing real work.

## Sources

- URL: https://www.eventstorming.com/book/
- URL: https://www.imse.iastate.edu/dorneich/files/2013/03/2012_HFES_FeighDorneichHayes.pdf
