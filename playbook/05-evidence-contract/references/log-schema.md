# Log Schema

## Source

- URL: https://opentelemetry.io/docs/specs/semconv/general/logs/
- URL: https://www.w3.org/TR/trace-context/
- Type: observability spec, W3C recommendation
- Author / Org: OpenTelemetry; W3C
- Year: 2021, 2025 where available
- Original language: English

## Why Relevant

Log schema defines the audit trail needed to reproduce and review actions.

## Key Ideas

- Stable log fields support review and correlation.
- Original log preservation matters.
- Trace correlation links logs to broader execution context.

## Related Techniques

- Log Schema
- Trace Mapping
- Audit Log

## Raw Notes

- Required fields should include event time, actor, tool, input reference, output reference, trace ID, decision, and result.
- Sensitive fields need masking without destroying audit value.

## Follow-up Questions

- Which fields are mandatory for replay?
- How should sensitive fields be masked?
