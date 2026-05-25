# Outcome Mapping

## Source

- URL: https://opentelemetry.io/docs/specs/otel/metrics/data-model/
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf
- URL: https://openlineage.io/docs/
- Type: observability spec, NIST draft, open standard docs
- Author / Org: OpenTelemetry; NIST; OpenLineage
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

Outcome mapping ties artifacts and traces to observed business or system outcomes.

## Key Ideas

- Metrics can be linked to traces through exemplars.
- Evaluation reports should include uncertainty and qualified claims.
- Lineage metadata connects operational outputs to downstream effects.

## Related Techniques

- Outcome Mapping
- Trace Mapping
- Confidence Threshold

## Raw Notes

- Define downstream metrics by output class.
- Record whether an observed outcome is direct evidence or weak proxy evidence.
- Do not confuse artifact completion with business success.

## Follow-up Questions

- Which downstream metric proves success for each output class?
- What outcome signals can replace manual review?
