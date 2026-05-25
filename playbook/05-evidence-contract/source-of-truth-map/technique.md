# Source-of-Truth Map

## Confidence

- Level: B
- Rationale: The technique is an adapted playbook term, but the underlying conflict-resolution problem is directly supported by W3C PROV and SLSA provenance. The output is a deterministic source hierarchy that can be checked.
- Evidence type: formal standard and provenance spec.
- Known limitations: "Truth" can be domain-specific. A source can be authoritative for one field and only advisory for another.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence Contract
- Should not be used for: Ignoring conflict rules

## Use Case

Use when different systems, documents, or tools disagree about the same value.

## Inputs

- Data type or field list.
- Candidate sources.
- Freshness requirement.
- Conflict resolution policy.

## Seeds

- Which source wins on conflict?
- Which source is canonical?
- Which source is trusted but stale?
- What happens if the canonical source is unavailable?
- Which fields are platform-controlled versus user-controlled?

## Procedure

1. List each data type that needs a canonical source.
2. Assign the winning source for that data type.
3. Record fallback sources and freshness rules.
4. Record the conflict rule when sources disagree.
5. Mark any source that is trusted but not canonical.

## Outputs

- A source-of-truth table with data type, canonical source, fallback source, freshness rule, and conflict rule.

## Eval

- Pass criteria: each critical data type has a canonical source and a stated fallback or conflict rule.
- Weak signal: the map lists sources without saying which one wins.
- Failure signal: two conflicting values can both be treated as authoritative.
- Reviewer questions: Which source wins here? Which source is stale but still trusted?

## Red Test

- Introduce two conflicting sources and ask the reviewer to choose the canonical one from the map alone. If they cannot, the map is incomplete.

## Sources

- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
- URL: https://www.w3.org/TR/prov-o/
- URL: https://slsa.dev/spec/v1.1/provenance
