# Ambiguity Taxonomy

Every ambiguity finding must name a specific type. Do not use generic "unclear" as the final QA label.

## lexical ambiguity

- Definition: A word or phrase has multiple plausible meanings.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: same term used differently
- Symptoms In Artifacts: same label maps to different concepts
- Bad Example: The system should handle fast responses.
- Improved Example: The API should respond within 500 ms for 95% of read requests.
- Detection Heuristic: flag overloaded terms and undefined domain words
- Resolving Question: Which meaning of this term should govern the artifact?
- Related Modes: framing, harness
- Related Artifacts: Problem Frame, Agent Task Spec
- False Clarity Risk: A familiar word hides conflicting interpretations.

## syntactic ambiguity

- Definition: Sentence structure allows multiple parses.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: unclear modifier attachment
- Symptoms In Artifacts: requirement can be parsed two ways
- Bad Example: Notify users with errors and warnings disabled.
- Improved Example: When errors occur, notify users; warnings remain disabled.
- Detection Heuristic: flag modifier or clause attachment ambiguity
- Resolving Question: Which clause modifies which action or condition?
- Related Modes: framing, shaping
- Related Artifacts: Problem Frame, Input/Output Contract
- False Clarity Risk: Grammar looks polished but execution differs by parse.

## semantic ambiguity

- Definition: The statement is grammatically clear but meaning remains under-specified.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: clear sentence with unclear condition
- Symptoms In Artifacts: field names lack operational meaning
- Bad Example: Improve important cases.
- Improved Example: Improve cases marked P0 by the support rubric.
- Detection Heuristic: flag undefined terms whose meaning affects action
- Resolving Question: What operational definition determines this term?
- Related Modes: framing, harness
- Related Artifacts: Eval Design, Eval Rubric
- False Clarity Risk: Readers agree on syntax but not meaning.

## pragmatic ambiguity

- Definition: Meaning depends on unstated context, intent, or speaker assumption.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: assumes shared context
- Symptoms In Artifacts: artifact references local knowledge
- Bad Example: Make it work like before.
- Improved Example: Match the 2026-05-20 workflow documented in Source X.
- Detection Heuristic: flag unstated contextual dependencies
- Resolving Question: What context or prior state should this instruction depend on?
- Related Modes: shaping, context-hygiene
- Related Artifacts: Workflow / Trigger / Tool Map, Next-run Context Pack
- False Clarity Risk: The team thinks context is obvious.

## scopal ambiguity

- Definition: The range or extent of a condition, quantifier, or rule is unclear.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: all/any/every/only unclear
- Symptoms In Artifacts: rule applies to unknown subset
- Bad Example: All users can export approved records.
- Improved Example: Users with export permission can export records after approval.
- Detection Heuristic: flag quantifiers and conditions with unclear range
- Resolving Question: What exact set does this rule apply to?
- Related Modes: framing, approval
- Related Artifacts: Approval Matrix, Behavior Spec
- False Clarity Risk: Broad wording silently expands authority.

## reference ambiguity

- Definition: A pronoun, noun, source, or pointer has an unclear referent.
- Method / Theory Reference: Vague Pronoun Smell
- Symptoms In User Input: it/they/this without antecedent
- Symptoms In Artifacts: artifact links to vague source
- Bad Example: Send it after they approve.
- Improved Example: Send invoice PDF after finance approver approves in Slack thread X.
- Detection Heuristic: flag pronouns and broad nouns without antecedent
- Resolving Question: What exact object, actor, or source does this refer to?
- Related Modes: shaping, harness
- Related Artifacts: Agent Task Spec, Evidence Contract
- False Clarity Risk: Everyone thinks they know what it means.

## vagueness

- Definition: A term has blurred boundaries or no threshold.
- Method / Theory Reference: Requirements Smells
- Symptoms In User Input: easy, fast, robust, good
- Symptoms In Artifacts: rubric uses subjective labels
- Bad Example: Make onboarding easy.
- Improved Example: New users complete onboarding in under 5 minutes with no support ticket.
- Detection Heuristic: flag subjective adjectives/adverbs
- Resolving Question: What observable threshold resolves this vague term?
- Related Modes: framing, harness
- Related Artifacts: Eval Rubric, Problem Frame
- False Clarity Risk: Positive adjectives simulate criteria.

## generality

- Definition: The statement is too broad to guide action or evaluation.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: large abstract nouns
- Symptoms In Artifacts: artifact covers everything
- Bad Example: Improve the workflow.
- Improved Example: Reduce manual invoice review steps from 7 to 3.
- Detection Heuristic: flag broad nouns without scope
- Resolving Question: Which concrete workflow segment is in scope?
- Related Modes: exploration, framing
- Related Artifacts: Opportunity Map, Problem Frame
- False Clarity Risk: Broad statement appears strategic but cannot guide execution.

## scope ambiguity

- Definition: Boundary of included/excluded work is unclear.
- Method / Theory Reference: NASA Good Requirement Guidance
- Symptoms In User Input: unclear in/out of scope
- Symptoms In Artifacts: non-goals absent
- Bad Example: Build customer automation.
- Improved Example: Automate first-response triage; exclude refunds and account deletion.
- Detection Heuristic: flag missing non-goals and boundaries
- Resolving Question: What is explicitly out of scope for this artifact?
- Related Modes: framing, shaping
- Related Artifacts: Problem Frame, Non-goals
- False Clarity Risk: Scope expands after handoff.

## evaluation ambiguity

- Definition: Success, failure, or scoring criteria are unclear.
- Method / Theory Reference: INCOSE Guide to Writing Requirements
- Symptoms In User Input: asks if good without criteria
- Symptoms In Artifacts: eval rubric missing anchors
- Bad Example: This should be high quality.
- Improved Example: Pass if rubric score is 4+ on accuracy and evidence dimensions.
- Detection Heuristic: flag missing success/failure criteria
- Resolving Question: What observable criterion decides pass or fail?
- Related Modes: framing, harness
- Related Artifacts: Eval Design, Eval Rubric
- False Clarity Risk: A filled answer is mistaken for a good answer.

## evidence ambiguity

- Definition: Required proof or source-of-truth is unclear.
- Method / Theory Reference: Evidence Mapping
- Symptoms In User Input: claims without sources
- Symptoms In Artifacts: evidence contract missing source
- Bad Example: The data proves it.
- Improved Example: The billing DB record and audit log must support the claim.
- Detection Heuristic: flag claims with no source/evidence type
- Resolving Question: What source would settle this claim?
- Related Modes: harness, critique
- Related Artifacts: Evidence Contract, Source-of-Truth Map
- False Clarity Risk: Confident summary replaces evidence.

## authority ambiguity

- Definition: Decision authority or instruction priority is unclear.
- Method / Theory Reference: Approval Boundary
- Symptoms In User Input: who approves unclear
- Symptoms In Artifacts: policy conflict unresolved
- Bad Example: Do it if approved.
- Improved Example: Proceed only after named finance approver approves the payment action.
- Detection Heuristic: flag passive approval language
- Resolving Question: Who has authority to approve or block this action?
- Related Modes: harness, context-hygiene
- Related Artifacts: Approval Matrix, Behavior Spec
- False Clarity Risk: Approval is implied rather than recorded.

## ownership ambiguity

- Definition: Responsible actor or integration owner is unclear.
- Method / Theory Reference: Stakeholder Mapping
- Symptoms In User Input: no owner named
- Symptoms In Artifacts: task spec lacks integration owner
- Bad Example: Someone should review it.
- Improved Example: The implementation owner reviews diff and QA report before merge.
- Detection Heuristic: flag ownerless tasks
- Resolving Question: Who owns the next decision or integration?
- Related Modes: shaping, harness
- Related Artifacts: Agent Task Spec, Approval Matrix
- False Clarity Risk: Work moves forward with no accountable owner.

## temporal ambiguity

- Definition: Timing, order, cadence, or deadline is unclear.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Symptoms In User Input: soon, later, after, before ambiguous
- Symptoms In Artifacts: trigger lacks time condition
- Bad Example: Send the reminder later.
- Improved Example: Send reminder 24 hours after invoice due date.
- Detection Heuristic: flag vague time expressions
- Resolving Question: When exactly should this action occur?
- Related Modes: shaping
- Related Artifacts: Trigger Definition, Workflow / Trigger / Tool Map
- False Clarity Risk: Sequence seems obvious until automation executes.

## operational ambiguity

- Definition: Required workflow, tool action, or side effect is unclear.
- Method / Theory Reference: Requirements Elicitation
- Symptoms In User Input: action verbs hide steps
- Symptoms In Artifacts: tool/data map incomplete
- Bad Example: AI will handle triage.
- Improved Example: Agent reads ticket, classifies severity, drafts response, waits for approval.
- Detection Heuristic: flag automation verbs without workflow
- Resolving Question: What exact steps and side effects are included?
- Related Modes: shaping, harness
- Related Artifacts: Workflow / Trigger / Tool Map, Agent Task Spec
- False Clarity Risk: Automation phrase replaces work definition.

## context ambiguity

- Definition: Relevant context, memory, source, or stale instruction boundary is unclear.
- Method / Theory Reference: Context Hygiene / Source-of-Truth Management
- Symptoms In User Input: old context referenced
- Symptoms In Artifacts: active/deprecated split missing
- Bad Example: Use the previous rule.
- Improved Example: Use active rule v3; deprecated v2 must not affect this run.
- Detection Heuristic: flag references to prior context without active source
- Resolving Question: Which context is active and which is deprecated?
- Related Modes: context-hygiene, improvement
- Related Artifacts: Context Cleanup Notes, Next-run Context Pack
- False Clarity Risk: Old instructions silently steer execution.
