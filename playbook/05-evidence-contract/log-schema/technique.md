# Log Schema

## Confidence

- Level: A
- Rationale: Stable log fields and trace context are defined by observability standards, so this is a directly executable technique rather than a loose heuristic. The schema can be checked against actual logs.
- Evidence type: observability spec and W3C recommendation.
- Known limitations: Logging can be too sparse or too redacted to support replay, and logs alone do not prove intent or correctness.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Trace Mapping, Audit Log
- Should not be used for: Privacy decisions alone

## Use Case

Use when actions need a consistent audit trail that can support replay, review, or incident analysis.

## Inputs

- Event types.
- Mandatory log fields.
- Masking or redaction rules.
- Retention requirements.

## Seeds

- Which fields are mandatory?
- How is the trace or correlation ID stored?
- Which fields must be masked?
- What fields are required to replay the action?
- Which event closes the loop?

## Procedure

1. Define the mandatory fields for every log event.
2. Define optional fields that improve review without being required.
3. Define correlation fields that link logs across steps.
4. Define masking rules for sensitive data.
5. Validate the schema against a sample run.

## Outputs

- A log schema with required fields, optional fields, correlation fields, and masking rules.

## Eval

- Pass criteria: a reviewer can replay the action path from the logs and identify actor, tool, decision, and output references.
- Weak signal: the schema records timestamps and messages but not the fields needed for replay.
- Failure signal: a reviewer cannot reconstruct the action without asking for external memory.
- Reviewer questions: What field links this event to the next one? Which field is safe to redact?

## Red Test

- Ask someone to replay a three-step action using only logs that follow the schema. If they cannot identify the actor, decision, and output per step, the schema is too weak.

## Sources

- URL: https://opentelemetry.io/docs/specs/semconv/general/logs/
- URL: https://www.w3.org/TR/trace-context/
