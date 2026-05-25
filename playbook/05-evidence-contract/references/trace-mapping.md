# Trace Mapping

## Source

- URL: https://www.w3.org/TR/trace-context/
- URL: https://www.w3.org/TR/prov-o/
- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
- Type: W3C recommendations
- Author / Org: W3C
- Year: 2013, 2021 where available
- Original language: English

## Why Relevant

Trace mapping connects step-by-step execution to a reconstructable record.

## Key Ideas

- Trace context correlates work across systems.
- PROV models entities, activities, agents, derivations, and influence.
- Step IDs and causal links make later review possible.

## Related Techniques

- Trace Mapping
- Log Schema
- Outcome Mapping

## Raw Notes

- Preserve trace IDs across tool calls.
- Record input, output, tool, decision, and next step per stage.
- Decide whether the harness needs causal links or only end-to-end IDs.

## Follow-up Questions

- What step IDs must survive across tools?
- Which traces need to be human-readable?
