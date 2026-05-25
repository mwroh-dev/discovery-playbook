# Trace Mapping

## Confidence

- Level: B
- Rationale: The label is an adapted playbook term that combines trace-context correlation with PROV-style provenance. The procedure is executable across tool steps, and the output is reconstructable, but it is still partly a synthesis.
- Evidence type: observability standard and provenance model.
- Known limitations: Trace IDs alone do not prove correctness, and some branches still need human-readable notes to explain why a step was taken.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence Contract, Log Schema
- Should not be used for: Business outcome proof alone

## Use Case

Use when you need to reconstruct what happened across multiple tools, steps, or handoffs.

## Inputs

- Ordered step list.
- Tool or actor per step.
- Input and output references.
- Trace or correlation identifier.

## Seeds

- What trace ID must survive across the full flow?
- What is the input and output of each step?
- What step caused the branch or decision?
- What evidence status does each step have?
- What is the minimum replayable record?

## Procedure

1. Assign a stable trace or correlation ID to the run.
2. Record each step with actor, tool, input reference, output reference, and decision.
3. Preserve the trace ID across tool calls and handoffs.
4. Mark each step as observed, inferred, or unresolved.
5. Connect the steps into a replayable chain that shows the causal path.

## Outputs

- A trace table or chain that lets a reviewer reconstruct the sequence and decision path.

## Eval

- Pass criteria: a reviewer can reconstruct the run order, step inputs, step outputs, and branch points from the trace.
- Weak signal: only the final artifact is recorded, with no step-level linkage.
- Failure signal: the reviewer cannot tell where a decision changed the path.
- Reviewer questions: Which step produced this output? Which step should be replayed first?

## Red Test

- Hide one intermediate step and ask a reviewer to reconstruct the run anyway. If they can still do it, the trace is probably too shallow to matter.

## Sources

- URL: https://www.w3.org/TR/trace-context/
- URL: https://www.w3.org/TR/prov-o/
- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
