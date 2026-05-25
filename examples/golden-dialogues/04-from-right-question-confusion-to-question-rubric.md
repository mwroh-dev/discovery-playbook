# Golden Dialogue: From Right Question Confusion To Question Rubric

## Turn 1

- User Input: "right question이 그냥 좋은 질문 리스트인지 모르겠어." (English: "I don't know whether a right question is just a list of good questions.")
- Runtime Interpretation: phrase ambiguity and question-list trap.
- Selected Mode: `critique`
- Selected Technique: `socratic-questioning`
- Artifact Delta: Question Quality Rubric stub created.
- QA Delta: evaluation ambiguity added.
- Gate Status: `blocked`
- Next-Best Question: What decision should a right question change?

## Turn 2

- User Input: "문제를 계속할지, 접을지, 작게 바꿀지 결정하게 해야 해." (English: "It should help decide whether to continue the problem, abandon it, or scale it down.")
- Runtime Interpretation: decision target is explicit.
- Selected Mode: `framing`
- Selected Technique: `evaluation-rubric-design`
- Artifact Delta: Rubric adds decision target and possible actions.
- QA Delta: pragmatic ambiguity decreases; evidence gap remains.
- Gate Status: `blocked`
- Next-Best Question: What evidence would make you choose stop rather than continue?

## Turn 3

- User Input: "사용자가 실제로 이 문제로 돈이나 시간을 잃는 증거가 필요해." (English: "I need evidence that users are actually losing money or time because of this problem.")
- Runtime Interpretation: evidence criterion is named.
- Selected Mode: `framing`
- Selected Technique: `evidence-mapping`
- Artifact Delta: Rubric adds evidence requirement and source-of-truth candidate.
- QA Delta: verifiability improves from 2 to 4.
- Gate Status: `warn`
- Next-Best Question: Which source would be authoritative enough to count as evidence?
