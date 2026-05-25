# Parallelization

## Confidence

- Level: B
- Rationale: Parallel execution is a standard official architecture pattern, but the playbook label is an adapted synthesis for interview use. The procedure is executable when the subtasks are independent.
- Evidence type: official agent architecture guidance.
- Known limitations: Parallelization adds merge and conflict cost, and it fails when tasks share mutable state.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Workflow Map, Integration Plan
- Should not be used for: Shared-state work without conflict controls

## Use Case

Use when the work can be split into independent subtasks that can run at the same time and then be merged.

## Inputs

- Independent subtask list.
- Merge rule.
- Conflict policy.
- Deadline or latency target.

## Seeds

- Which subtasks do not depend on each other?
- What can run without shared mutable state?
- What is the merge criterion?
- What happens if two subtasks disagree?
- What is the final aggregation artifact?

## Procedure

1. Split the work into independent units.
2. Define the output expected from each unit.
3. Run the units concurrently.
4. Merge the outputs using the explicit conflict policy.
5. Verify the merged artifact against the original requirement.

## Outputs

- A parallel task plan and a merged result with conflict handling notes.

## Eval

- Pass criteria: each unit can run without waiting on the others and the merge rule is explicit.
- Weak signal: tasks are called parallel even though they block each other.
- Failure signal: shared-state conflicts appear with no merge policy.
- Reviewer questions: What would still be possible if one subtask were delayed? Where does integration happen?

## Red Test

- Delay one subtask. If the rest of the workflow stalls, the task was not truly parallelizable.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
