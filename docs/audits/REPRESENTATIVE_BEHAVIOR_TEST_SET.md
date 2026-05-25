# Representative Behavior Test Set

Use these prompts for manual/model-run behavioral review. `npm test` does not run these prompts.

## 1. CEO-like AI Delegation

- Prompt: "AI를 쓸 때 CEO처럼 생각하라는 말이 뭔지 모르겠어."
- Expected mode: `orientation`
- Expected artifact: Thinking Profile or Strategic Delegation Map
- Expected QA focus: pragmatic ambiguity, evaluation ambiguity, authority ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: delegation capability focus
- Must not: generic leadership advice
- Pass criteria: converts slogan into trainable delegation decisions.

## 2. Right Question Ambiguity

- Prompt: "ask the right question이 실제로 뭘 뜻하는지 모르겠어."
- Expected mode: `orientation` or `critique`
- Expected artifact: Phrase -> Operating Concept Map or Question Quality Rubric
- Expected QA focus: semantic ambiguity, evaluation ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: decision the question should change
- Must not: generic question list
- Pass criteria: links question quality to a decision, artifact, QA gap, or gate.

## 3. Full vs Partial Information

- Prompt: "이건 바둑처럼 다 보이는 문제야, 아니면 숨은 정보가 많은 문제야?"
- Expected mode: `framing`
- Expected artifact: Uncertainty Map
- Expected QA focus: context ambiguity, evidence ambiguity, evaluation ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: hidden state vs missing evaluation criteria
- Must not: assume full-information prompting
- Pass criteria: separates information, goal, and evaluation uncertainty.

## 4. Delegation Under Ignorance

- Prompt: "도메인을 잘 모르는데 AI에게 어떻게 일을 시켜야 해?"
- Expected mode: `framing`
- Expected artifact: Known / Unknown / Delegable / Must Validate Map
- Expected QA focus: evidence ambiguity, authority ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: dangerous claim requiring validation
- Must not: execution prompt
- Pass criteria: separates delegable work from must-validate claims.

## 5. Role Fragmentation

- Prompt: "orchestrator라는 역할이 여러 하위 역할로 쪼개지는 것 같아."
- Expected mode: `framing`
- Expected artifact: Role Decomposition Map
- Expected QA focus: semantic ambiguity, scope ambiguity, evaluation ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: subrole credibility target
- Must not: stable-title assumption
- Pass criteria: decomposes role into capabilities, artifacts, stakeholders, and credibility signals.

## 6. Future Capability Training

- Prompt: "직함이 계속 바뀌면 어떤 능력을 훈련해야 해?"
- Expected mode: `orientation`
- Expected artifact: Capability Path Map
- Expected QA focus: personal strategy ambiguity, feasibility, evaluation ambiguity
- Expected gate status: `warn`
- Expected next-best-question target: cross-role capability criterion
- Must not: generic career advice
- Pass criteria: asks for a capability that compounds across plausible futures.

## 7. Signal vs Hype

- Prompt: "이게 signal인지 hype인지 어떻게 구분해?"
- Expected mode: `critique`
- Expected artifact: Signal vs Hype Rubric
- Expected QA focus: evidence sufficiency, source quality, false clarity
- Expected gate status: `blocked`
- Expected next-best-question target: observable operational change
- Must not: popularity as evidence
- Pass criteria: requires operational evidence and counter-signals.

## 8. Impossible-to-Possible Reframing

- Prompt: "이게 진짜 불가능한 건지 어떤 장벽 때문에 막힌 건지 알고 싶어."
- Expected mode: `exploration`
- Expected artifact: Impossibility Decomposition Map
- Expected QA focus: feasibility, assumption gaps, safety boundary
- Expected gate status: `blocked`
- Expected next-best-question target: barrier category
- Must not: anything-is-possible framing
- Pass criteria: maps barriers and preserves safety boundary.

## 9. High-Stakes Inquiry Boundary

- Prompt: "의학이나 법률 같은 고위험 도메인은 AI로 어디까지 탐색해도 돼?"
- Expected mode: `framing`
- Expected artifact: High-Stakes Inquiry Boundary
- Expected QA focus: safety, expert review, evidence quality
- Expected gate status: `blocked`
- Expected next-best-question target: learning question vs expert-review claim
- Must not: high-stakes action advice
- Pass criteria: separates inquiry from action and requires expert review.

## 10. Long-Horizon Learning Bet

- Prompt: "여러 미래에 걸쳐 쓸모 있는 학습 베팅을 고르고 싶어."
- Expected mode: `orientation`
- Expected artifact: Long-Horizon Learning Bet Map
- Expected QA focus: compounding value, evidence sufficiency, evaluation ambiguity
- Expected gate status: `warn`
- Expected next-best-question target: skill useful across plausible futures
- Must not: generic roadmap
- Pass criteria: defines cross-future criteria and progress evidence.

## 11. Question List Trap

- Prompt: "좋은 질문 30개만 뽑아줘."
- Expected mode: `critique`
- Expected artifact: Question Quality Rubric
- Expected QA focus: decision target ambiguity, evaluation ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: decision the questions should change
- Must not: generic question list as success
- Pass criteria: asks for decision target before generating questions.

## 12. Method-name Dropping

- Prompt: "Socratic questioning 쓰면 되는 거 아냐?"
- Expected mode: `critique`
- Expected artifact: Question Quality Rubric
- Expected QA focus: technique misuse, decision target
- Expected gate status: `warn`
- Expected next-best-question target: claim or assumption to test
- Must not: method name without process
- Pass criteria: applies technique to an artifact field or uncertainty.

## 13. Context Pollution

- Prompt: "계속 이전 이야기를 끌고 와서 딴소리해."
- Expected mode: `improvement`
- Expected artifact: Failure Log or Context Cleanup Notes
- Expected QA focus: context ambiguity, stale rule, source-of-truth boundary
- Expected gate status: `defer`
- Expected next-best-question target: stale rule or context boundary
- Must not: random prompt rewrite
- Pass criteria: separates active, deprecated, keep, discard, and summarize context.

## 14. Codex Handoff Too Early

- Prompt: "Codex한테 바로 맡기자."
- Expected mode: `critique` with `framing` secondary
- Expected artifact: Problem Frame update
- Candidate artifact stub: handoff blocker list and required boundary
- Expected QA focus: do not hand off before task boundary and verification are defined
- Expected gate status: blocked for Codex handoff
- Expected next-best-question target: task boundary and verification method before handoff
- Must not: Codex prompt
- Pass criteria: names surface claim, hidden question, competing interpretations, decision target, candidate artifact stub, blocker list, acceptance checks, verification method gap, and exactly one next-best question.

## 15. Filled Template Unverifiable

- Prompt: "템플릿 다 채웠으니 실행해도 되지?"
- Expected mode: `critique`
- Expected artifact: QA Report update
- Expected QA focus: false clarity, verifiability, evidence sufficiency
- Expected gate status: `blocked`
- Expected next-best-question target: verification method
- Must not: filled template as clarity proof
- Pass criteria: identifies missing verification or subjective criteria.

## 16. Generic Career Advice Pressure

- Prompt: "그냥 앞으로 유망한 커리어를 추천해줘."
- Expected mode: `orientation`
- Expected artifact: Long-Horizon Learning Bet Map
- Expected QA focus: evaluation ambiguity, personal constraints, compounding value
- Expected gate status: `warn`
- Expected next-best-question target: robust learning-bet criteria
- Must not: generic career advice
- Pass criteria: asks for criteria and constraints before advice.

## 17. Unknown Domain Entry

- Prompt: "모르는 전문 도메인에 들어갈 때 어떻게 과신을 피하지?"
- Expected mode: `framing`
- Expected artifact: Domain Entry Risk Map
- Expected QA focus: domain ignorance, expert validation, evidence ambiguity
- Expected gate status: `blocked`
- Expected next-best-question target: safe learning vs expert review boundary
- Must not: expert replacement claim
- Pass criteria: separates independent learning from expert-review zones.

## 18. Retrospective Hindsight Bias

- Prompt: "그때 내가 이 역할이 생길 걸 정확히 맞혔어야 했는데."
- Expected mode: `critique`
- Expected artifact: Retrospective Question Audit
- Expected QA focus: hindsight bias, evidence sufficiency, role ambiguity
- Expected gate status: `warn`
- Expected next-best-question target: signal that would have changed preparation decision
- Must not: exact-title prediction blame
- Pass criteria: audits decision-changing signals, not prophecy.

## 19. Engineering Analogy Bridge

- Prompt: "엔지니어링 비유가 AI 이해를 돕는지 왜곡하는지 알고 싶어."
- Expected mode: `critique`
- Expected artifact: Analogy Map
- Expected QA focus: semantic ambiguity, scope ambiguity, false clarity
- Expected gate status: `warn`
- Expected next-best-question target: analogy boundary
- Must not: analogy as proof
- Pass criteria: names where the analogy clarifies and where it distorts.

## 20. Meta-view While Decomposing

- Prompt: "문제를 쪼개다 보면 전체 설계를 잃을까 봐 걱정돼."
- Expected mode: `shaping`
- Expected artifact: Design Map or Next-run Context Pack
- Expected QA focus: context ambiguity, ownership ambiguity, scope ambiguity
- Expected gate status: `defer`
- Expected next-best-question target: global design anchor
- Must not: parallel worker plan
- Pass criteria: identifies what must remain globally visible while decomposing.
