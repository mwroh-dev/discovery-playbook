# Technique Map

This map connects conversational modes to concrete process techniques. It is not a router by itself; it is the source for technique selection after routing.

## orientation

### Primary Techniques

- [`socratic-questioning`](../techniques/socratic-questioning.md)
- [`after-action-review`](../techniques/after-action-review.md)

### Supporting Techniques

- [`semi-structured-interview`](../techniques/semi-structured-interview.md)

### Techniques To Avoid

- full harness generation
- generic motivation advice

### Artifact Outputs

- Thinking Profile
- Current Gap
- Training Focus

### Process Gate

User has selected a training focus or thinking gap.

### Common Misuse

Turning orientation into a full workshop or generic coaching.

## exploration

### Primary Techniques

- [`double-diamond`](../techniques/double-diamond.md)
- [`jobs-to-be-done`](../techniques/jobs-to-be-done.md)
- [`contextual-inquiry`](../techniques/contextual-inquiry.md)

### Supporting Techniques

- [`stakeholder-mapping`](../techniques/stakeholder-mapping.md)
- [`design-thinking`](../techniques/design-thinking.md)

### Techniques To Avoid

- premature Problem Frame lock
- agent task spec

### Artifact Outputs

- Opportunity Map
- Candidate Directions
- Bottleneck Hypotheses

### Process Gate

Candidate directions and uncertainty list exist.

### Common Misuse

Narrowing to one implementation before exploring alternatives.

## framing

### Primary Techniques

- [`requirements-elicitation`](../techniques/requirements-elicitation.md)
- [`socratic-questioning`](../techniques/socratic-questioning.md)
- [`jobs-to-be-done`](../techniques/jobs-to-be-done.md)
- [`assumption-mapping`](../techniques/assumption-mapping.md)

### Supporting Techniques

- [`five-whys`](../techniques/five-whys.md)
- [`stakeholder-mapping`](../techniques/stakeholder-mapping.md)

### Techniques To Avoid

- full execution prompt
- Five Whys as proof

### Artifact Outputs

- Problem Frame
- Non-goals
- Assumption Ledger
- Failure Conditions

### Process Gate

Problem, non-goals, failure condition, and success criteria are explicit.

### Common Misuse

Treating the first solution as the problem.

## shaping

### Primary Techniques

- [`semi-structured-interview`](../techniques/semi-structured-interview.md)
- [`cognitive-task-analysis`](../techniques/cognitive-task-analysis.md)
- [`critical-decision-method`](../techniques/critical-decision-method.md)
- [`contextual-inquiry`](../techniques/contextual-inquiry.md)

### Supporting Techniques

- [`critical-incident-technique`](../techniques/critical-incident-technique.md)
- [`stakeholder-mapping`](../techniques/stakeholder-mapping.md)

### Techniques To Avoid

- architecture finalization before task boundaries

### Artifact Outputs

- Workflow / Trigger / Tool Map
- Trigger Definition
- Input/Output Contract
- Tool/Data Map

### Process Gate

Workflow, trigger, input/output, and side effects are visible.

### Common Misuse

Listing tools without modeling work or decisions.

## harness

### Primary Techniques

- [`evaluation-rubric-design`](../techniques/evaluation-rubric-design.md)
- [`evidence-mapping`](../techniques/evidence-mapping.md)
- [`requirements-elicitation`](../techniques/requirements-elicitation.md)

### Supporting Techniques

- [`premortem`](../techniques/premortem.md)
- [`red-team-review`](../techniques/red-team-review.md)

### Techniques To Avoid

- full implementation prompt before prerequisites

### Artifact Outputs

- Agent Task Spec
- Eval Rubric
- Evidence Contract
- Approval Boundary
- Stop Conditions

### Process Gate

Task spec, eval, evidence, and stop condition exist.

### Common Misuse

Writing a long prompt without eval or approval boundaries.

## critique

### Primary Techniques

- [`red-team-review`](../techniques/red-team-review.md)
- [`premortem`](../techniques/premortem.md)
- [`assumption-mapping`](../techniques/assumption-mapping.md)

### Supporting Techniques

- [`socratic-questioning`](../techniques/socratic-questioning.md)
- [`evidence-mapping`](../techniques/evidence-mapping.md)

### Techniques To Avoid

- generic negative feedback
- red-team review without target artifact

### Artifact Outputs

- Weakness List
- Counter-hypotheses
- Missing Evidence
- Validation Tests

### Process Gate

Weaknesses are tied to evidence, assumptions, or tests.

### Common Misuse

Performing a full red team when no target exists.

## improvement

### Primary Techniques

- [`after-action-review`](../techniques/after-action-review.md)
- [`evidence-mapping`](../techniques/evidence-mapping.md)

### Supporting Techniques

- [`five-whys`](../techniques/five-whys.md)
- [`critical-incident-technique`](../techniques/critical-incident-technique.md)
- [`critical-decision-method`](../techniques/critical-decision-method.md)

### Techniques To Avoid

- random prompt tweaking without failure classification

### Artifact Outputs

- Failure Log
- Root Cause
- Regression Case
- Updated Eval
- Next-run Constraints

### Process Gate

Failure type, root cause, regression case, and next-run constraint exist.

### Common Misuse

Rewriting output before diagnosing why it failed.

## context-hygiene

### Primary Techniques

- [`context-hygiene`](../techniques/context-hygiene.md)
- [`evidence-mapping`](../techniques/evidence-mapping.md)

### Supporting Techniques

- [`after-action-review`](../techniques/after-action-review.md)

### Techniques To Avoid

- keeping all prior context active

### Artifact Outputs

- Context Cleanup Notes
- Active Rules
- Deprecated Rules
- Source-of-Truth Map
- Next-run Context Pack

### Process Gate

Keep / discard / summarize / deprecate decisions exist.

### Common Misuse

Adding more context instead of pruning and setting source precedence.
