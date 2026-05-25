# Source-of-Truth Map

## Source

- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
- URL: https://www.w3.org/TR/prov-o/
- URL: https://slsa.dev/spec/v1.1/provenance
- Type: W3C recommendations, SLSA spec
- Author / Org: W3C; SLSA framework
- Year: 2013, 2025 where available
- Original language: English

## Why Relevant

Source-of-truth mapping defines which system wins when sources conflict.

## Key Ideas

- Provenance supports trust judgments.
- PROV can link primary sources, revisions, and derived entities.
- SLSA distinguishes external inputs, internal parameters, and resolved dependencies.

## Related Techniques

- Source-of-Truth Map
- Evidence Contract
- Trace Mapping

## Raw Notes

- Map each data type to a canonical source.
- Record conflict resolution priority.
- Separate platform-controlled inputs from user-controlled inputs.

## Follow-up Questions

- For each data type, which source wins on conflict?
- Which sources are trusted but stale?
