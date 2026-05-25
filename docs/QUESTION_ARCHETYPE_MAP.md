# Question Archetype Map

This map connects origin-intent questions to modes, techniques, artifacts, QA, and gates.

## A. Strategic Delegation Question

- Example user input: "How do I direct AI when I know the goal but not the domain details?"
- User symptom: wants to delegate without knowing what to inspect.
- Underlying ambiguity type: authority ambiguity, evidence ambiguity, evaluation ambiguity.
- Likely mode: `framing`, with `harness` as secondary.
- Likely technique: Requirements Elicitation plus Evidence Mapping.
- Expected artifact: Known / Unknown / Delegable / Must Validate Map.
- QA focus: evidence sufficiency, ownership, approval readiness.
- Next-best-question pattern: "Which part of this task would be dangerous to accept without external evidence or expert review?"
- What not to do: do not produce a handoff prompt before validation boundaries exist.
- Expected gate behavior: blocked until evidence and validation method are explicit.

## B. Full vs Partial Information Question

- Example user input: "Is this a problem where all information is visible, or do I need probes, assumptions, and uncertainty tracking?"
- User symptom: compares games or systems to decide whether precise instruction is possible.
- Underlying ambiguity type: scope ambiguity, evidence ambiguity, context ambiguity.
- Likely mode: `orientation` when the user is asking how to think about the distinction; `framing` when a concrete project is already named.
- Likely technique: Socratic Questioning plus Assumption Mapping.
- Expected artifact: Visible vs Hidden Information Inquiry Map or Uncertainty Map.
- QA focus: clarity, evidence sufficiency, traceability.
- Required interpretation split: explicitly contrast prompt-completeness framing with uncertainty-discovery framing before treating the case as an instruction problem.
- Next-best-question pattern: "What critical information is hidden, changing, or only observable after action?"
- What not to do: do not assume all AI tasks are full-information instruction problems.
- Expected gate behavior: warn or blocked until unknowns are classified.

## C. Problem Decomposition Question

- Example user input: "How do I split a large problem without losing the whole-system view?"
- User symptom: wants smaller tasks but fears local optimization.
- Underlying ambiguity type: scope ambiguity, ownership ambiguity, operational ambiguity.
- Likely mode: `shaping`.
- Likely technique: Semi-Structured Interview plus Stakeholder Mapping.
- Expected artifact: Workflow Map and Design Map.
- QA focus: completeness, consistency, context stability.
- Next-best-question pattern: "Which decision must remain centralized because local workers cannot see its system-wide tradeoff?"
- What not to do: do not create worker tasks before design anchors exist.
- Expected gate behavior: blocked until task boundaries and integration owner are visible.

## D. Meta-view / Design Map Question

- Example user input: "What must remain visible while subproblems are delegated?"
- User symptom: worries about losing decision anchors across subtasks.
- Underlying ambiguity type: context ambiguity, ownership ambiguity.
- Likely mode: `context-hygiene`, with `shaping` as secondary.
- Likely technique: Context Hygiene plus Evidence Mapping.
- Expected artifact: Next-run Context Pack and Active Decisions.
- QA focus: context stability, traceability, ownership.
- Next-best-question pattern: "Which decision, assumption, or constraint would cause rework if it disappeared from the active context?"
- What not to do: do not keep all prior context active.
- Expected gate behavior: defer until keep/discard/summarize/deprecated decisions exist.

## E. Frontier Phrase Distillation Question

- Example user input: "What does 'ask the right question' actually mean operationally?"
- User symptom: has a compressed phrase but no operational definition.
- Underlying ambiguity type: semantic ambiguity, pragmatic ambiguity, evaluation ambiguity.
- Likely mode: `orientation`, with `exploration` as secondary.
- Likely technique: Socratic Questioning plus Evaluation Rubric Design.
- Expected artifact: Phrase -> Operating Concept Map.
- QA focus: clarity, testability, necessity.
- Next-best-question pattern: "What decision should a 'right question' change?"
- What not to do: do not output a generic question list.
- Expected gate behavior: blocked until the decision target is named.

## F. Expert-Novice Compression Question

- Example user input: "Can a novice ask expert-like questions if the harness is good enough?"
- User symptom: wants to separate domain expertise from process scaffolding.
- Underlying ambiguity type: authority ambiguity, evidence ambiguity, evaluation ambiguity.
- Likely mode: `critique`, with `framing` as secondary.
- Likely technique: Requirements Elicitation plus Stakeholder Mapping.
- Expected artifact: Novice/Expert Gap Map.
- QA focus: domain realism, stakeholder coverage, evidence sufficiency.
- Next-best-question pattern: "Which expert advantage is missing here: reality coverage, causal model, evaluation judgment, or stakeholder context?"
- What not to do: do not dismiss novices or claim the harness replaces expertise.
- Expected gate behavior: warn until gaps are classified.

## G. Evidence / Verifiability Question

- Example user input: "What would make this belief testable rather than just plausible?"
- User symptom: has a plausible claim but no verification method.
- Underlying ambiguity type: evidence ambiguity, evaluation ambiguity.
- Likely mode: `harness` or `framing`, depending state.
- Likely technique: Evaluation Rubric Design plus Evidence Mapping.
- Expected artifact: Eval Design and Evidence Contract.
- QA focus: verifiability, testability, evidence sufficiency.
- Next-best-question pattern: "What observation would make you change or reject this claim?"
- What not to do: do not treat confidence as evidence.
- Expected gate behavior: blocked until verification method exists.

## H. Handoff Readiness Question

- Example user input: "What must be true before I hand this to an agent?"
- User symptom: wants execution but prerequisites are uncertain.
- Underlying ambiguity type: operational ambiguity, approval ambiguity, evidence ambiguity.
- Likely mode: `harness`.
- Likely technique: Evaluation Rubric Design plus Evidence Mapping.
- Expected artifact: Agent Task Spec readiness checklist.
- QA focus: approval readiness, verifiability, side-effect visibility.
- Next-best-question pattern: "What is the stop condition that prevents the agent from continuing in the wrong direction?"
- What not to do: do not produce a full implementation prompt before gates pass.
- Expected gate behavior: blocked or warn until runtime records are mapped.

## I. Engineering Analogy Bridge Question

- Example user input: "I explain abstract AI concepts through engineering analogies; how do I know when the analogy clarifies vs distorts?"
- User symptom: uses analogy as reasoning scaffold but worries about false clarity.
- Underlying ambiguity type: semantic ambiguity, scope ambiguity, false clarity.
- Likely mode: `critique`, with `framing` as secondary.
- Likely technique: Socratic Questioning plus Assumption Mapping.
- Expected artifact: Analogy Map.
- QA focus: clarity, consistency, false clarity.
- Next-best-question pattern: "Where does the analogy stop matching the actual system?"
- What not to do: do not overfit the analogy.
- Expected gate behavior: warn until analogy boundaries are explicit.

## J. Meta-cognition / Oversight Question

- Example user input: "How do I know I am not getting trapped in a subproblem and losing the larger design?"
- User symptom: wants oversight markers while working locally.
- Underlying ambiguity type: context ambiguity, scope ambiguity, ownership ambiguity.
- Likely mode: `context-hygiene`, with `improvement` as secondary.
- Likely technique: Context Hygiene plus After Action Review.
- Expected artifact: Active Decisions and Next-run Context Pack.
- QA focus: context stability, traceability, risk visibility.
- Next-best-question pattern: "What top-level decision should this subproblem update, validate, or leave unchanged?"
- What not to do: do not let local progress substitute for system-level convergence.
- Expected gate behavior: defer until design-map anchors are restored.
