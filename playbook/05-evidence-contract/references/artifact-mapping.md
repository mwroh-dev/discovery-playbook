# Artifact Mapping

## Source

- URL: https://docs.github.com/en/actions/concepts/security/artifact-attestations
- URL: https://openlineage.io/docs/
- URL: https://slsa.dev/spec/v1.1/provenance
- Type: GitHub docs, open standard docs, SLSA spec
- Author / Org: GitHub; OpenLineage; SLSA framework
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

Artifact mapping links outputs to the execution context that produced them.

## Key Ideas

- Artifact attestations bind outputs to workflow metadata.
- OpenLineage tracks dataset, job, and run entities.
- SLSA provenance identifies subjects, dependencies, and build definitions.

## Related Techniques

- Artifact Mapping
- Evidence Contract
- Source-of-Truth Map

## Raw Notes

- Treat logs, screenshots, JSON outputs, diffs, model responses, and signed bundles as different artifact classes.
- Each artifact should map to a claim and a review criterion.

## Follow-up Questions

- Which artifacts are authoritative outputs?
- Which artifacts need signatures or immutable storage?
