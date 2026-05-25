# Golden Dialogue: From Agent Handoff Urge To Problem Frame

## Turn 1

- User Input: "이거 그냥 여러 에이전트에게 맡기면 되지 않을까?" (English: "Can't we just hand this off to multiple agents?")
- Runtime Interpretation: handoff urge before task boundary.
- Selected Mode: `shaping`
- Selected Technique: `semi-structured-interview`
- Artifact Delta: Workflow Map stub created.
- QA Delta: operational ambiguity and evaluation ambiguity added.
- Gate Status: `blocked`
- Next-Best Question: What workflow step is independent enough to be delegated without needing the whole context?

## Turn 2

- User Input: "자료 조사와 평가 기준 설계는 분리할 수 있을 것 같아." (English: "Research and evaluation criteria design seem like they can be separated.")
- Runtime Interpretation: candidate decomposition exists but eval burden is still unclear.
- Selected Mode: `shaping`
- Selected Technique: `requirements-elicitation`
- Artifact Delta: Workflow Map adds two candidate work units and dependency note.
- QA Delta: scope ambiguity decreases; evaluation ambiguity remains.
- Gate Status: `blocked`
- Next-Best Question: What acceptance criterion would let you judge the research output before using it downstream?

## Turn 3

- User Input: "각 조사 결과는 source URL과 claim, confidence가 있어야 해." (English: "Each research result must include a source URL, claim, and confidence level.")
- Runtime Interpretation: evidence requirement becomes explicit.
- Selected Mode: `harness`
- Selected Technique: `evidence-mapping`
- Artifact Delta: Evidence Contract stub created with source URL, claim, confidence fields.
- QA Delta: evidence ambiguity decreases; approval and merge criteria still unresolved.
- Gate Status: `warn`
- Next-Best Question: Who owns the final merge decision if research outputs conflict?
