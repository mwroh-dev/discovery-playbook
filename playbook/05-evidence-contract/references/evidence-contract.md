# Evidence Contract

## Source

- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
- URL: https://slsa.dev/spec/v1.1/provenance
- URL: https://docs.github.com/en/actions/concepts/security/artifact-attestations
- Type: W3C recommendation, SLSA spec, GitHub docs
- Author / Org: W3C; SLSA framework; GitHub
- Year: 2013, 2025, 2026 where available
- Original language: English

## Why Relevant

These sources formalize what counts as evidence for a claim, build result, or artifact.

## Key Ideas

- Provenance provides evidence about entities, activities, and agents.
- Signed attestations bind artifacts to production context.
- Build provenance links artifact, source, workflow, and dependencies.

## Related Techniques

- Evidence Contract
- Trace Mapping
- Artifact Mapping
- Source-of-Truth Map

## Raw Notes

- Define evidence requirements by claim type.
- Separate cryptographic evidence, system trace, artifact, and human approval.
- Do not allow high-risk execution from unsupported claims.

## Follow-up Questions

- Which claim types require cryptographic evidence?
- What minimum evidence is enough to unblock execution?
