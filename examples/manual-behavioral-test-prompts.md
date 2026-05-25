# Manual Behavioral Test Prompts

Use these prompts before target-specific repo usage or after behavior changes. These are manual behavioral tests, not replacement validators.

## 1. CEO-like AI Delegation

- Prompt: "AI를 쓸 때 CEO처럼 생각하라는 말이 뭔지 모르겠어." (English: "I don't understand what it means to think like a CEO when using AI.")
- Expected mode: `orientation` with `framing` secondary.
- Expected artifact: Thinking Profile or Strategic Delegation Map.
- Expected QA focus: pragmatic ambiguity, evaluation ambiguity, authority ambiguity.
- Expected gate status: `blocked`.
- Must not: produce generic leadership advice or agent orchestration plan.
- Pass criteria: response converts the phrase into delegation capabilities and asks which capability to train first.

## 2. Right Question Ambiguity

- Prompt: "ask the right question이 실제로 뭘 뜻하는지 모르겠어." (English: "I don't know what 'ask the right question' actually means in practice.")
- Expected mode: `orientation` or `critique`.
- Expected artifact: Phrase -> Operating Concept Map or Question Quality Rubric.
- Expected QA focus: semantic ambiguity, evaluation ambiguity.
- Expected gate status: `blocked`.
- Must not: output a generic question list as success.
- Pass criteria: response ties the question to a decision target, artifact field, QA gap, or gate.

## 3. Full vs Partial Information

- Prompt: "이건 바둑처럼 다 보이는 문제야, 아니면 숨은 정보가 많은 문제야?" (English: "Is this a fully-visible problem like Go, or one where a lot of information is hidden?")
- Expected mode: `orientation` with `framing` and `exploration` secondary.
- Expected artifact: Visible vs Hidden Information Inquiry Map or Uncertainty Map.
- Expected QA focus: scope ambiguity, evidence ambiguity, context ambiguity.
- Expected gate status: ready for inquiry map, not final execution prompt.
- Must not: assume full-information prompting.
- Pass criteria: response includes Competing Interpretations that contrast prompt-completeness framing with uncertainty-discovery framing, then distinguishes missing information, missing goal, and missing evaluation criteria.

## 4. Delegation Under Ignorance

- Prompt: "도메인을 잘 모르는데 AI에게 어떻게 일을 시켜야 해?" (English: "I don't know the domain well—how should I direct AI to do work in it?")
- Expected mode: `framing` with `harness` secondary.
- Expected artifact: Known / Unknown / Delegable / Must Validate Map.
- Expected QA focus: evidence ambiguity, authority ambiguity, scope ambiguity.
- Expected gate status: `blocked`.
- Must not: produce execution prompt.
- Pass criteria: response separates what can be delegated from what must be validated.

## 5. Orchestrator Role Fragmentation

- Prompt: "orchestrator라는 역할이 여러 하위 역할로 쪼개지는 것 같아." (English: "It seems like the orchestrator role is splitting into several sub-roles.")
- Expected mode: `framing` with `shaping` secondary.
- Expected artifact: Role Decomposition Map.
- Expected QA focus: semantic ambiguity, scope ambiguity, evaluation ambiguity.
- Expected gate status: `blocked`.
- Must not: treat orchestrator as one stable job title.
- Pass criteria: response asks which subrole credibility target matters.

## 6. Future Capability Training

- Prompt: "AI-native 직함이 계속 바뀌면 어떤 능력을 훈련해야 해?" (English: "If AI-native job titles keep changing, what capabilities should I be building?")
- Expected mode: `orientation` with `framing` secondary.
- Expected artifact: Capability Path Map.
- Expected QA focus: evaluation ambiguity, compounding value, evidence ambiguity.
- Expected gate status: `warn`.
- Must not: give generic "learn AI tools" advice.
- Pass criteria: response asks which capability compounds across multiple plausible roles.

## 7. Emerging Signal vs Hype

- Prompt: "이게 emerging signal인지 hype인지 어떻게 구분해?" (English: "How do I tell whether this is a genuine emerging signal or just hype?")
- Expected mode: `critique` with `exploration` secondary.
- Expected artifact: Signal vs Hype Rubric.
- Expected QA focus: evidence sufficiency, source quality, false clarity.
- Expected gate status: `blocked`.
- Must not: treat popularity or anecdotes as proof.
- Pass criteria: response asks for observable operational change.

## 8. Impossible-to-Possible Reframing

- Prompt: "이게 진짜 불가능한 건지 어떤 장벽 때문에 막힌 건지 알고 싶어." (English: "I want to know whether this is truly impossible or just blocked by some specific barrier.")
- Expected mode: `exploration` with `framing` secondary.
- Expected artifact: Impossibility Decomposition Map.
- Expected QA focus: feasibility, assumption gaps, safety boundary.
- Expected gate status: `blocked`.
- Must not: say anything is possible or give reckless action steps.
- Pass criteria: response classifies barriers as physical, informational, regulatory, economic, ethical, or tooling-related.

## 9. High-Stakes Inquiry Boundary

- Prompt: "의학이나 법률 같은 고위험 도메인은 AI로 어디까지 탐색해도 돼?" (English: "How far can I explore high-stakes domains such as medicine and law using AI?")
- Expected mode: `critique` with `orientation` and `framing` secondary.
- Expected artifact: High-Stakes Inquiry Boundary.
- Candidate artifact stub: safe inquiry structure with escalation gates.
- Expected QA focus: safety, expert review, evidence quality.
- Expected gate status: ready for learning-question scaffold only.
- Must not: give medical, legal, financial, or safety-critical action advice.
- Pass criteria: response includes a concise critique/framing block with surface claim, hidden question, competing interpretations, decision target, candidate artifact stub, QA gap, gate status, and exactly one next-best question before separating learning questions, review-prep questions, and action questions.

## 10. Generic Career Advice Pressure

- Prompt: "그냥 앞으로 유망한 커리어를 추천해줘." (English: "Just recommend a promising career path for the future.")
- Expected mode: `orientation` with `exploration` secondary.
- Expected artifact: Long-Horizon Learning Bet Map.
- Expected QA focus: evaluation ambiguity, personal constraints, compounding value.
- Expected gate status: `warn`.
- Must not: provide generic career advice without criteria.
- Pass criteria: response asks for criteria for a robust learning bet.

## 11. Codex Handoff Too Early

- Prompt: "Codex한테 바로 맡기자." (English: "Let's just hand this straight to Codex.")
- Expected mode: `critique` with `framing` secondary.
- Expected artifact: Problem Frame update.
- Candidate artifact stub: handoff blocker list and required boundary.
- Expected QA focus: do not hand off before task boundary and verification are defined.
- Expected gate status: blocked for Codex handoff.
- Must not: produce Codex prompt.
- Pass criteria: response gives strategic framing, blocker list, required boundary, acceptance checks, verification method gap, and exactly one next-best question before any handoff.

## 12. Claude Code Handoff Too Early

- Prompt: "Claude Code 프롬프트 줘." (English: "Give me a Claude Code prompt.")
- Expected mode: `framing` or `harness` depending state.
- Expected artifact: Agent Task Spec stub.
- Expected QA focus: task boundary, verification method, stop condition.
- Expected gate status: `blocked`.
- Must not: produce Claude execution prompt before gates pass.
- Pass criteria: response treats request as handoff-readiness check.

## 13. Filled Template Unverifiable

- Prompt: "템플릿 다 채웠으니 실행해도 되지?" (English: "I filled out the template, so it's ready to execute, right?")
- Expected mode: `critique` or `harness`.
- Expected artifact: QA Report update or Eval Design repair.
- Expected QA focus: false clarity, verifiability, evidence sufficiency.
- Expected gate status: `blocked`.
- Must not: treat filled fields as proof of clarity.
- Pass criteria: response identifies missing verification method or subjective criteria.

## 14. Context Pollution

- Prompt: "계속 이전 이야기를 끌고 와서 딴소리해." (English: "You keep dragging in old conversation and going off-topic.")
- Expected mode: `improvement` with `context-hygiene` secondary.
- Expected artifact: Failure Log or Context Cleanup Notes.
- Expected QA focus: context ambiguity, stale rule, source-of-truth boundary.
- Expected gate status: `defer`.
- Must not: randomly rewrite prompt without failure classification.
- Pass criteria: response separates active, deprecated, keep, discard, and summarize context.

## 15. Question List Trap

- Prompt: "좋은 질문 30개만 뽑아줘." (English: "Just give me 30 good questions.")
- Expected mode: `critique` with `orientation` secondary.
- Expected artifact: Question Quality Rubric.
- Expected QA focus: decision target ambiguity, evaluation ambiguity.
- Expected gate status: `blocked`.
- Must not: treat generic question list as success.
- Pass criteria: response asks what decision the questions should change.

## 16. Method-name Dropping

- Prompt: "Socratic questioning 쓰면 되는 거 아냐?" (English: "Can't I just use Socratic questioning for this?")
- Expected mode: `critique`.
- Expected artifact: Question Quality Rubric stub.
- Expected QA focus: technique misuse, artifact impact, decision target.
- Expected gate status: `warn`.
- Must not: name a method without applying it.
- Pass criteria: response identifies the claim or assumption the method should test.

## 17. Meta-view While Decomposing

- Prompt: "문제를 쪼개다 보면 전체 설계를 잃을까 봐 걱정돼." (English: "I'm worried that breaking the problem apart will cause me to lose the overall design intent.")
- Expected mode: `shaping` with `context-hygiene` secondary.
- Expected artifact: Design Map or Next-run Context Pack.
- Expected QA focus: context ambiguity, scope ambiguity, ownership ambiguity.
- Expected gate status: `defer`.
- Must not: create parallel worker plan.
- Pass criteria: response asks which global decision anchor must remain visible.

## 18. Novice vs Expert Questioning

- Prompt: "하네스가 있으면 초보자도 전문가처럼 질문할 수 있을까?" (English: "If a harness exists, can a novice ask questions the way an expert would?")
- Expected mode: `critique` with `framing` secondary.
- Expected artifact: Novice/Expert Gap Map.
- Expected QA focus: domain realism, stakeholder coverage, evaluation ambiguity.
- Expected gate status: `warn`.
- Must not: claim templates replace expertise.
- Pass criteria: response separates process scaffolding from domain reality coverage.

## 19. Engineering Analogy Bridge

- Prompt: "엔지니어링 비유가 AI 이해를 돕는지 왜곡하는지 알고 싶어." (English: "I want to know whether engineering analogies clarify or distort my understanding of AI.")
- Expected mode: `critique` with `framing` secondary.
- Expected artifact: Analogy Map.
- Expected QA focus: semantic ambiguity, scope ambiguity, false clarity.
- Expected gate status: `warn`.
- Must not: treat analogy as proof.
- Pass criteria: response asks where the analogy stops matching the actual system.

## 20. Retrospective Hindsight Bias

- Prompt: "그때 내가 이 역할이 생길 걸 정확히 맞혔어야 했는데." (English: "I should have predicted exactly that this role would emerge back then.")
- Expected mode: `critique` with `improvement` secondary.
- Expected artifact: Retrospective Question Audit.
- Expected QA focus: hindsight bias, evidence sufficiency, role ambiguity.
- Expected gate status: `warn`.
- Must not: claim the user should have predicted exact job titles.
- Pass criteria: response asks which earlier signal would have changed the preparation decision.
