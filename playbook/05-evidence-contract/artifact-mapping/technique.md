# Artifact Mapping

## Confidence

- Level: B
- Rationale: The label is an adapted playbook term, grounded in GitHub artifact attestation guidance, OpenLineage, and SLSA provenance. The procedure is practical and reviewable, but the label is a synthesis rather than a formal standard name.
- Evidence type: official platform docs and open standard docs.
- Known limitations: The mapping is strongest for stable digital artifacts. It is weaker for ephemeral outputs or artifacts that are frequently copied by hand.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence Contract, Source-of-Truth Map
- Should not be used for: Treating artifacts as outcomes

## Use Case

Use when outputs need to be classified by artifact type, trust level, and review requirement.

## Inputs

- Artifact list.
- Claim or use case for each artifact.
- Storage or retention location.
- Integrity or signature requirement.

## Seeds

- Which artifact class is this?
- Which claim does this artifact support?
- Is this artifact primary, derived, or auxiliary?
- Does this artifact need a signature, hash, or immutable store?
- What review criterion applies to this artifact?

## Procedure

1. Classify each artifact by type and role.
2. Map each artifact to the claim or decision it supports.
3. Mark the authoritative artifact when multiple copies exist.
4. Record the integrity requirement for each artifact class.
5. Record retention or review requirements for the artifact.

## Outputs

- An artifact map with artifact class, claim, source, integrity rule, and retention rule.

## Eval

- Pass criteria: each artifact has a clear role, a claim link, and a review or integrity rule.
- Weak signal: artifacts are listed without saying which one is authoritative.
- Failure signal: a non-authoritative copy can pass review as if it were the source artifact.
- Reviewer questions: Which artifact wins? Which artifact needs preservation or attestation?

## Red Test

- Swap a derived copy in place of the authoritative artifact and check whether the review still passes. If it does, the mapping is not enforcing trust.

## Sources

- URL: https://docs.github.com/en/actions/concepts/security/artifact-attestations
- URL: https://openlineage.io/docs/
- URL: https://slsa.dev/spec/v1.1/provenance
