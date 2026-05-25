# Method / Theory Registry

Every major QA concept, ambiguity type, quality dimension, interview technique, and clarification rule must reference an entry in this registry or be marked as a local heuristic.

## NASA Good Requirement Guidance

- Category: requirements_quality
- Source Quality: A
- Primary Sources:
  - NASA Appendix C: How to Write a Good Requirement, https://www.nasa.gov/reference/appendix-c-how-to-write-a-good-requirement/
  - NASA Technical Requirements Definition, https://www.nasa.gov/reference/4-2-technical-requirements-definition/
- Short Definition: Official NASA guidance and checklist for writing requirements that are necessary, clear, complete, verifiable, and validatable.
- Good For: Hard quality gates for requirement clarity, verification readiness, necessity, and validation readiness.
- Not Good For: Replacing stakeholder discovery or domain-specific validation.
- Best-Fit Modes: framing, harness
- Related Techniques: requirements-elicitation, evaluation-rubric-design
- Related Artifacts: Problem Frame, Eval Design, Agent Task Spec
- QA Dimensions It Supports: clarity, completeness, verifiability, testability, traceability, necessity, validation readiness
- Ambiguity Types It Helps Detect: vagueness, scope ambiguity, reference ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Treating checklist conformance as proof that the requirement is correct for the business.
- Local Adaptation Note: Used as source grounding for QA dimensions, not copied as a NASA engineering process.

## INCOSE Guide to Writing Requirements

- Category: requirements_quality
- Source Quality: A
- Primary Sources:
  - INCOSE Guide to Writing Requirements characteristics section, https://www.incose.org/docs/default-source/working-groups/requirements-wg/shared_gtwr/gtwr_characteristics_section_4_050423.pdf
  - INCOSE Requirements Working Group, https://www.incose.org/communities/working-groups-initiatives/requirements
- Short Definition: Systems engineering guidance for requirement characteristics such as necessary, unambiguous, complete, singular, feasible, verifiable, correct, conforming, and consistent.
- Good For: Grounding quality dimensions and hard gates for structured requirement expressions.
- Not Good For: Authorizing implementation without project-specific evidence, approval, and eval.
- Best-Fit Modes: framing, harness
- Related Techniques: requirements-elicitation, evaluation-rubric-design
- Related Artifacts: Problem Frame, Eval Rubric, Agent Task Spec
- QA Dimensions It Supports: unambiguous, complete, singular, feasible, verifiable, correct, consistent
- Ambiguity Types It Helps Detect: lexical ambiguity, syntactic ambiguity, semantic ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using rules mechanically while ignoring stakeholder intent.
- Local Adaptation Note: Used for quality dimension vocabulary and gate criteria.

## ISO/IEC/IEEE 29148 Requirements Quality Concepts

- Category: requirements_quality
- Source Quality: A
- Primary Sources:
  - ISO/IEC/IEEE 29148:2018 overview, https://www.iso.org/standard/72089.html
- Short Definition: International requirements engineering standard covering requirement processes and quality characteristics.
- Good For: Authoritative source for requirement quality, lifecycle, verification, and validation concepts.
- Not Good For: Replacing access to the full standard or domain-specific compliance interpretation.
- Best-Fit Modes: framing, harness
- Related Techniques: requirements-elicitation, evaluation-rubric-design, evidence-mapping
- Related Artifacts: Problem Frame, Evidence Contract, Eval Design
- QA Dimensions It Supports: unambiguous, verifiable, complete, consistent, traceable, feasible
- Ambiguity Types It Helps Detect: unresolved term ambiguity, scope ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Citing the standard without defining the concrete check being used.
- Local Adaptation Note: Repository uses publicly available descriptions and related guidance; it does not reproduce the standard.

## Requirements Ambiguity Taxonomy

- Category: ambiguity_taxonomy
- Source Quality: B
- Primary Sources:
  - Ambiguity in Requirements Engineering: Towards a Unifying Framework, https://openportal.isti.cnr.it/data/2019/415919/2019_415919.postprint.pdf
  - Identifying and Classifying Ambiguity, https://www.cc.gatech.edu/~aianton/assets/2014_re14_ambiguity.pdf
  - Stanford Encyclopedia of Philosophy, Ambiguity, https://plato.stanford.edu/entries/ambiguity/index.html
- Short Definition: Classification of ambiguity into linguistic and pragmatic types rather than one generic unclear label.
- Good For: Naming the ambiguity type that a question or QA warning targets.
- Not Good For: Proving a requirement is wrong solely because ambiguity is suspected.
- Best-Fit Modes: framing, critique, harness
- Related Techniques: socratic-questioning, requirements-elicitation, assumption-mapping
- Related Artifacts: Problem Frame, Assumption Ledger, Weakness List
- QA Dimensions It Supports: ambiguity type, clarity, interpretation risk
- Ambiguity Types It Helps Detect: lexical ambiguity, syntactic ambiguity, semantic ambiguity, pragmatic ambiguity, scope ambiguity, reference ambiguity, vagueness, generality
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using ambiguity as a vague criticism without identifying the type or downstream risk.
- Local Adaptation Note: Collapsed into operational QA labels for this repository.

## Requirements Smells

- Category: requirement_smell
- Source Quality: B
- Primary Sources:
  - Femmer et al., Rapid quality assurance with Requirements Smells, https://www.sciencedirect.com/science/article/pii/S0164121216000789
  - arXiv version, https://arxiv.org/abs/1611.08847
- Short Definition: Detectable symptoms in natural-language requirements that can indicate quality defects and trigger review.
- Good For: Lightweight warnings for false clarity, non-verifiability, and review prioritization.
- Not Good For: Final proof that a requirement is invalid.
- Best-Fit Modes: framing, harness, critique
- Related Techniques: requirements-elicitation, evaluation-rubric-design
- Related Artifacts: Problem Frame, Eval Design
- QA Dimensions It Supports: false clarity, smell check, testability risk
- Ambiguity Types It Helps Detect: vagueness, reference ambiguity, open-ended ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating a smell hit as a defect without human review.
- Local Adaptation Note: Used as a warning layer, never as final proof.

## Subjective Language Smell

- Category: requirement_smell
- Source Quality: B
- Primary Sources:
  - Femmer et al., Rapid quality assurance with Requirements Smells, https://www.sciencedirect.com/science/article/pii/S0164121216000789
- Short Definition: Use of subjective descriptors that cannot be verified without criteria.
- Good For: Flagging terms such as intuitive, easy, robust, high-quality, user-friendly.
- Not Good For: Rejecting stakeholder goals before translating them into criteria.
- Best-Fit Modes: framing, harness
- Related Techniques: evaluation-rubric-design, requirements-elicitation
- Related Artifacts: Eval Rubric, Problem Frame
- QA Dimensions It Supports: verifiability, testability, rubric readiness
- Ambiguity Types It Helps Detect: vagueness
- Gate Impact: can_warn_only
- Misuse Risk: Deleting subjective goals instead of operationalizing them.
- Local Adaptation Note: Local smell list should remain configurable by domain.

## Vague Pronoun Smell

- Category: requirement_smell
- Source Quality: B
- Primary Sources:
  - Femmer et al., Rapid quality assurance with Requirements Smells, https://www.sciencedirect.com/science/article/pii/S0164121216000789
  - Naval Postgraduate School writing clarity, https://nps.edu/web/gwc/clarity
- Short Definition: Pronoun or referent whose antecedent is absent or unclear.
- Good For: Finding reference ambiguity in requirements and task specs.
- Not Good For: Replacing domain review for complex references.
- Best-Fit Modes: framing, harness
- Related Techniques: requirements-elicitation
- Related Artifacts: Problem Frame, Agent Task Spec
- QA Dimensions It Supports: reference clarity, traceability
- Ambiguity Types It Helps Detect: reference ambiguity
- Gate Impact: can_warn_only
- Misuse Risk: Treating every pronoun as a defect.
- Local Adaptation Note: Used only when the referent affects interpretation or execution.

## Ambiguous Adverb/Adjective Smell

- Category: requirement_smell
- Source Quality: B
- Primary Sources:
  - Femmer et al., Rapid quality assurance with Requirements Smells, https://www.sciencedirect.com/science/article/pii/S0164121216000789
- Short Definition: Modifiers that imply degree, frequency, or quality without measurable threshold.
- Good For: Finding unverifiable modifiers such as fast, reliable, frequent, minimal.
- Not Good For: Banning modifiers that are later defined by thresholds.
- Best-Fit Modes: framing, harness
- Related Techniques: evaluation-rubric-design
- Related Artifacts: Eval Rubric, Eval Design
- QA Dimensions It Supports: testability, verifiability
- Ambiguity Types It Helps Detect: vagueness, semantic ambiguity
- Gate Impact: can_warn_only
- Misuse Risk: Confusing a warning with a failed requirement.
- Local Adaptation Note: Requires domain threshold or rubric to resolve.

## Open-Ended Non-Verifiable Term Smell

- Category: requirement_smell
- Source Quality: B
- Primary Sources:
  - Femmer et al., Rapid quality assurance with Requirements Smells, https://www.sciencedirect.com/science/article/pii/S0164121216000789
  - INCOSE Guide to Writing Requirements characteristics section, https://www.incose.org/docs/default-source/working-groups/requirements-wg/shared_gtwr/gtwr_characteristics_section_4_050423.pdf
- Short Definition: Open-ended or non-bounded phrase that leaves completion or verification undefined.
- Good For: Detecting requirements that cannot be tested or closed.
- Not Good For: Rejecting exploratory notes that are not yet requirements.
- Best-Fit Modes: framing, harness
- Related Techniques: requirements-elicitation, evaluation-rubric-design
- Related Artifacts: Problem Frame, Eval Design
- QA Dimensions It Supports: completion readiness, verifiability
- Ambiguity Types It Helps Detect: open-ended ambiguity, scope ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Demanding precision before the artifact is intended to be gate-ready.
- Local Adaptation Note: Only gate-relevant after user asks for execution, approval, or durable spec.

## Clarification Question Generation

- Category: clarification_question
- Source Quality: B
- Primary Sources:
  - Microsoft Research, Generating Clarifying Questions for Information Retrieval, https://www.microsoft.com/en-us/research/publication/generating-clarifying-questions-for-information-retrieval/
  - Asking Clarifying Questions in Open-Domain Information-Seeking Conversations, https://arxiv.org/abs/1907.06554
  - CLAM: Selective Clarification for Ambiguous Questions, https://arxiv.org/abs/2212.07769
- Short Definition: Selecting or generating focused questions when user intent or required information is ambiguous.
- Good For: Next-best-question policy that targets a named ambiguity, quality dimension, or missing artifact field.
- Not Good For: Asking generic questions or delaying action when assumptions are safe.
- Best-Fit Modes: orientation, exploration, framing, shaping, harness, critique, improvement, context-hygiene
- Related Techniques: socratic-questioning, requirements-elicitation, semi-structured-interview
- Related Artifacts: Problem Frame, Workflow / Trigger / Tool Map
- QA Dimensions It Supports: uncertainty reduction, question target, convergence
- Ambiguity Types It Helps Detect: intent ambiguity, reference ambiguity, scope ambiguity
- Gate Impact: can_support_transition
- Misuse Risk: Asking many questions without naming the blocker.
- Local Adaptation Note: Questions must name the target ambiguity or quality dimension.

## Information Gain / Uncertainty Reduction for Clarification

- Category: clarification_question
- Source Quality: B
- Primary Sources:
  - Asking Clarifying Questions in Open-Domain Information-Seeking Conversations, https://arxiv.org/abs/1907.06554
  - Zero-shot Clarifying Question Generation for Conversational Search, https://arxiv.org/abs/2301.12660
- Short Definition: Prioritizing the question expected to reduce the most decision-relevant uncertainty.
- Good For: Choosing one or two high-leverage follow-up questions instead of broad interrogation.
- Not Good For: Mathematically claiming information gain without measurable alternatives.
- Best-Fit Modes: framing, harness, critique
- Related Techniques: requirements-elicitation, assumption-mapping
- Related Artifacts: Assumption Ledger, Problem Frame
- QA Dimensions It Supports: convergence, uncertainty reduction, decision relevance
- Ambiguity Types It Helps Detect: intent ambiguity, scope ambiguity
- Gate Impact: can_support_transition
- Misuse Risk: Optimizing for curiosity instead of gate progress.
- Local Adaptation Note: Operationalized as next question must target the blocker that changes routing/gate.

## Ambiguity Detection and Uncertainty Calibration

- Category: clarification_question
- Source Quality: B
- Primary Sources:
  - CLAM: Selective Clarification for Ambiguous Questions, https://arxiv.org/abs/2212.07769
  - AmbigQA, https://huggingface.co/papers/2004.10645
- Short Definition: Detecting when input has multiple plausible interpretations and deciding whether to clarify or answer.
- Good For: Avoiding overconfident answers to under-specified requests.
- Not Good For: Refusing all ambiguous input; some ambiguity can be handled with stated assumptions.
- Best-Fit Modes: framing, harness, critique
- Related Techniques: socratic-questioning, requirements-elicitation
- Related Artifacts: Problem Frame, Evidence Contract
- QA Dimensions It Supports: calibration, ambiguity detection
- Ambiguity Types It Helps Detect: lexical ambiguity, semantic ambiguity, pragmatic ambiguity
- Gate Impact: can_support_transition
- Misuse Risk: Asking clarification for trivial ambiguity that does not affect the decision.
- Local Adaptation Note: Clarify only when ambiguity changes artifact, gate, or safety boundary.

## Requirements Elicitation Follow-Up Question Generation

- Category: clarification_question
- Source Quality: B
- Primary Sources:
  - Requirements Elicitation Follow-Up Question Generation, https://arxiv.org/abs/2507.02858
  - CoLab record, https://colab.ws/articles/10.1109%2Fre63999.2025.00021
- Short Definition: Generating follow-up questions during requirements elicitation based on conversation context and interviewer mistakes.
- Good For: Mode-specific follow-up question policy for elicitation sessions.
- Not Good For: Replacing trained elicitation with generic generated questions.
- Best-Fit Modes: framing, shaping
- Related Techniques: requirements-elicitation, semi-structured-interview
- Related Artifacts: Problem Frame, Workflow / Trigger / Tool Map
- QA Dimensions It Supports: question relevance, missing field completion
- Ambiguity Types It Helps Detect: missing stakeholder, missing constraint, scope ambiguity
- Gate Impact: can_support_transition
- Misuse Risk: Questions not tied to an artifact field or blocker.
- Local Adaptation Note: Used as support for artifact-targeted follow-up questions.

## Socratic Questioning

- Category: interview_method
- Source Quality: B
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Clarifies claims, assumptions, evidence, alternatives, and consequences.
- Good For: Clarifies claims, assumptions, evidence, alternatives, and consequences.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: socratic-questioning
- Related Artifacts: Problem Frame, Assumption Ledger
- QA Dimensions It Supports: claim clarity, assumption visibility
- Ambiguity Types It Helps Detect: pragmatic ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Requirements Elicitation

- Category: interview_method
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Systematic identification, analysis, and validation of stakeholder needs and requirement sources.
- Good For: Systematic identification, analysis, and validation of stakeholder needs and requirement sources.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: requirements-elicitation
- Related Artifacts: Problem Frame, Workflow / Trigger / Tool Map
- QA Dimensions It Supports: completeness, validation readiness
- Ambiguity Types It Helps Detect: scope ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Semi-Structured Interview

- Category: interview_method
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Guided qualitative interview with prepared questions and adaptive probes.
- Good For: Guided qualitative interview with prepared questions and adaptive probes.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: semi-structured-interview
- Related Artifacts: Reality Map, Workflow / Trigger / Tool Map
- QA Dimensions It Supports: source coverage
- Ambiguity Types It Helps Detect: pragmatic ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Critical Incident Technique

- Category: interview_method
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Elicits concrete incidents that reveal effective or ineffective behavior.
- Good For: Elicits concrete incidents that reveal effective or ineffective behavior.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: critical-incident-technique
- Related Artifacts: Failure Mode Review, Regression Case
- QA Dimensions It Supports: incident evidence
- Ambiguity Types It Helps Detect: context ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Cognitive Task Analysis

- Category: cognitive_task_analysis
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Uncovers cognitive demands, cues, strategies, and decision requirements in expert work.
- Good For: Uncovers cognitive demands, cues, strategies, and decision requirements in expert work.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: cognitive-task-analysis
- Related Artifacts: Workflow / Trigger / Tool Map
- QA Dimensions It Supports: decision visibility
- Ambiguity Types It Helps Detect: pragmatic ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Critical Decision Method

- Category: cognitive_task_analysis
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Incident-based CTA method for probing expert decisions and cues.
- Good For: Incident-based CTA method for probing expert decisions and cues.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: critical-decision-method
- Related Artifacts: Decision timeline, Root Cause
- QA Dimensions It Supports: decision traceability
- Ambiguity Types It Helps Detect: context ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Contextual Inquiry

- Category: interview_method
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Observes and interviews users in the real context of work.
- Good For: Observes and interviews users in the real context of work.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: contextual-inquiry
- Related Artifacts: Reality Map, Tool/Data Map
- QA Dimensions It Supports: context validity
- Ambiguity Types It Helps Detect: pragmatic ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Jobs-to-be-Done

- Category: design_method
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Frames customer motivation as progress sought in a situation.
- Good For: Frames customer motivation as progress sought in a situation.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: jobs-to-be-done
- Related Artifacts: Opportunity Map, Problem Frame
- QA Dimensions It Supports: motivation clarity
- Ambiguity Types It Helps Detect: solution bias
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Double Diamond

- Category: design_method
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Divergence/convergence framework for discovery and delivery.
- Good For: Divergence/convergence framework for discovery and delivery.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: double-diamond
- Related Artifacts: Opportunity Map
- QA Dimensions It Supports: convergence phase clarity
- Ambiguity Types It Helps Detect: premature convergence
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Design Thinking

- Category: design_method
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Human-centered iterative design approach.
- Good For: Human-centered iterative design approach.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: design-thinking
- Related Artifacts: Candidate Directions, Validation Tests
- QA Dimensions It Supports: human context
- Ambiguity Types It Helps Detect: solution bias
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Premortem

- Category: risk_review
- Source Quality: B
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Assumes future failure to surface risks before execution.
- Good For: Assumes future failure to surface risks before execution.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: premortem
- Related Artifacts: Failure Mode Review, Stop Conditions
- QA Dimensions It Supports: failure anticipation
- Ambiguity Types It Helps Detect: risk ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Five Whys

- Category: risk_review
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Iterative why questioning to generate causal hypotheses.
- Good For: Iterative why questioning to generate causal hypotheses.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: five-whys
- Related Artifacts: Root Cause
- QA Dimensions It Supports: causal hypothesis
- Ambiguity Types It Helps Detect: cause ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Assumption Mapping

- Category: risk_review
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Maps assumptions by importance and evidence to prioritize tests.
- Good For: Maps assumptions by importance and evidence to prioritize tests.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: assumption-mapping
- Related Artifacts: Assumption Ledger
- QA Dimensions It Supports: evidence gap
- Ambiguity Types It Helps Detect: false certainty
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Stakeholder Mapping

- Category: interview_method
- Source Quality: C
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Maps users, approvers, operators, affected parties, and influence gaps.
- Good For: Maps users, approvers, operators, affected parties, and influence gaps.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: stakeholder-mapping
- Related Artifacts: Reality Map, Approval Matrix
- QA Dimensions It Supports: stakeholder coverage
- Ambiguity Types It Helps Detect: stakeholder ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Evaluation Rubric Design

- Category: requirements_quality
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Defines observable criteria, levels, anchors, and thresholds for evaluation.
- Good For: Defines observable criteria, levels, anchors, and thresholds for evaluation.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: evaluation-rubric-design
- Related Artifacts: Eval Rubric
- QA Dimensions It Supports: testability, calibration
- Ambiguity Types It Helps Detect: quality vagueness
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Evidence Mapping

- Category: requirements_quality
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Maps claims to evidence, sources, gaps, and confidence thresholds.
- Good For: Maps claims to evidence, sources, gaps, and confidence thresholds.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: evidence-mapping
- Related Artifacts: Evidence Contract
- QA Dimensions It Supports: traceability, confidence
- Ambiguity Types It Helps Detect: source ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Red Team Review

- Category: risk_review
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Stress-tests a target artifact/system using adversarial or failure-oriented perspectives.
- Good For: Stress-tests a target artifact/system using adversarial or failure-oriented perspectives.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: red-team-review
- Related Artifacts: Failure Mode Review
- QA Dimensions It Supports: abuse risk
- Ambiguity Types It Helps Detect: threat ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## After Action Review

- Category: retrospective
- Source Quality: A
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Compares expected vs actual results and converts lessons into next-run changes.
- Good For: Compares expected vs actual results and converts lessons into next-run changes.
- Not Good For: Generic use without artifact, gate, or evidence target.
- Best-Fit Modes: see technique map
- Related Techniques: after-action-review
- Related Artifacts: Failure Log, Next-run Constraints
- QA Dimensions It Supports: learning trace
- Ambiguity Types It Helps Detect: failure ambiguity
- Gate Impact: can_block_gate, can_support_transition
- Misuse Risk: Using method label without following process.
- Local Adaptation Note: Operationalized for this repository.

## Source-of-Truth Management

- Category: context_hygiene
- Source Quality: D
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Local operational practice for declaring authoritative sources and conflict rules.
- Good For: Local operational practice for declaring authoritative sources and conflict rules.
- Not Good For: Sole basis for architecture, approval, stop condition, or production execution.
- Best-Fit Modes: see technique map
- Related Techniques: context-hygiene
- Related Artifacts: Source-of-Truth Map
- QA Dimensions It Supports: authority clarity
- Ambiguity Types It Helps Detect: source ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating adapted cleanup practice as authoritative standard.
- Local Adaptation Note: Local heuristic; must be marked as adapted and paired with stronger source when gate impact matters.

## Context Hygiene

- Category: context_hygiene
- Source Quality: D
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Local adapted practice for pruning stale context and producing a next-run context pack.
- Good For: Local adapted practice for pruning stale context and producing a next-run context pack.
- Not Good For: Sole basis for architecture, approval, stop condition, or production execution.
- Best-Fit Modes: see technique map
- Related Techniques: context-hygiene
- Related Artifacts: Context Cleanup Notes
- QA Dimensions It Supports: context freshness
- Ambiguity Types It Helps Detect: stale context
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating adapted cleanup practice as authoritative standard.
- Local Adaptation Note: Local heuristic; must be marked as adapted and paired with stronger source when gate impact matters.

## Context Hygiene / Source-of-Truth Management

- Category: context_hygiene
- Source Quality: D
- Primary Sources:
  - See research/process-technique-ledger.md and techniques/context-hygiene.md.
- Short Definition: Local adapted practice that combines context pruning with explicit source-of-truth precedence for long-running agent work.
- Good For: Cleanup support, stale-rule detection, and next-run context packing.
- Not Good For: Sole basis for architecture, approval, stop condition, or production execution.
- Best-Fit Modes: context-hygiene, improvement
- Related Techniques: context-hygiene, evidence-mapping, after-action-review
- Related Artifacts: Context Cleanup Notes, Source-of-Truth Map, Next-run Context Pack
- QA Dimensions It Supports: context freshness, source authority, retained/discarded boundary
- Ambiguity Types It Helps Detect: source ambiguity, stale context, instruction conflict
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating cleanup as a substitute for requirement, eval, evidence, or approval gates.
- Local Adaptation Note: Local heuristic; must be marked as adapted and paired with stronger source when gate impact matters.

## Active/Completed Split

- Category: local_heuristic
- Source Quality: D
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Local heuristic separating active instructions from completed history.
- Good For: Local heuristic separating active instructions from completed history.
- Not Good For: Sole basis for architecture, approval, stop condition, or production execution.
- Best-Fit Modes: see technique map
- Related Techniques: context-hygiene
- Related Artifacts: Active Rules, Deprecated Rules
- QA Dimensions It Supports: state clarity
- Ambiguity Types It Helps Detect: context ambiguity
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating adapted cleanup practice as authoritative standard.
- Local Adaptation Note: Local heuristic; must be marked as adapted and paired with stronger source when gate impact matters.

## Stale Rule Cleanup

- Category: local_heuristic
- Source Quality: D
- Primary Sources:
  - See research/process-technique-ledger.md and corresponding technique card.
- Short Definition: Local heuristic for retiring outdated instructions or rules.
- Good For: Local heuristic for retiring outdated instructions or rules.
- Not Good For: Sole basis for architecture, approval, stop condition, or production execution.
- Best-Fit Modes: see technique map
- Related Techniques: context-hygiene
- Related Artifacts: Deprecated Rules
- QA Dimensions It Supports: rule freshness
- Ambiguity Types It Helps Detect: stale instruction
- Gate Impact: can_warn_only, can_support_transition
- Misuse Risk: Treating adapted cleanup practice as authoritative standard.
- Local Adaptation Note: Local heuristic; must be marked as adapted and paired with stronger source when gate impact matters.
