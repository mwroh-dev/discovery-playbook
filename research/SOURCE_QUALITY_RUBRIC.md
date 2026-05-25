# Source Quality Rubric

## A: Authoritative Standard / Official Engineering Guidance

Examples:

- NASA
- INCOSE
- ISO/IEC/IEEE 29148-related materials

Allowed use:

- Ground hard QA gates.
- Define requirement quality dimensions.
- Block execution when required fields are missing.

## B: Academic / Peer-Reviewed / Well-Cited Research

Examples:

- requirements ambiguity literature
- requirements smell papers
- Critical Incident Technique
- Critical Decision Method / Cognitive Task Analysis
- clarification question research

Allowed use:

- Ground taxonomy, detection categories, review methods, and gate-supporting checks.
- Block gates when paired with artifact-specific criteria.

## C: Recognized Professional Framework or Practitioner Method

Examples:

- Nielsen Norman Group / IxDF Contextual Inquiry
- Design Council Double Diamond
- Christensen Institute Jobs-to-be-Done
- Stanford d.school or IDEO Design Thinking

Allowed use:

- Guide process and discovery flow.
- Support transitions and artifact shaping.

Forbidden use:

- Do not alone authorize execution or approval.

## D: Local Heuristic / Adapted Practice

Examples:

- context hygiene
- source-of-truth cleanup
- active/completed split
- skill trigger review
- stale rule cleanup

Allowed use:

- Support cleanup and operational discipline.
- Warn about drift, stale context, or source conflict.

Forbidden use:

- D heuristics cannot be the sole basis for architecture, approval, stop condition, or production execution.
- Every adapted concept must be marked as adapted.

## Gate Rules

- A/B sources can ground hard QA gates.
- C sources can guide process, but should not alone authorize execution or approval.
- D heuristics can support cleanup and operational discipline, but cannot be sole basis for architecture, approval, stop condition, or production execution.
- Every adapted concept must be marked as adapted.
