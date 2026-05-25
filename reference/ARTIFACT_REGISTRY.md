# Artifact Registry

This registry defines the canonical artifacts produced by the source playbook. It is not a router. It is the source-level map of what each artifact requires and enables.

| Artifact | Produced By | Required Inputs | Required Fields | Used By | Completion Gate | Common Weak Version |
| --- | --- | --- | --- | --- | --- | --- |
| Problem Frame | 01 Problem Framing | Raw request, target user or stakeholder hypothesis | Frame statement, target user, scope, evidence, success criteria, failure condition | Reality Map, Eval Design, Evidence Contract, Failure Mode Review | One-sentence problem, one non-goal, one observable failure condition | A solution statement disguised as a problem |
| Reality Map | 02 Stakeholder & Reality Map | Problem Frame | Stakeholders, assumptions, domain gaps, proxy risks, critical incidents | Workflow Map, Eval Design, Approval Matrix | Users, approvers, operators, and affected parties identified or marked unknown | A list of requester opinions |
| Workflow / Trigger / Tool Map | 03 Workflow / Trigger / Tool Map | Problem Frame, Reality Map | Workflow steps, triggers, tools, side effects, handoffs | Evidence Contract, Architecture Fit, Approval Matrix | Start/end conditions and side effects classified | A process sketch with no permissions or side effects |
| Eval Design | 04 Success & Eval Design | Problem Frame, Reality Map, representative cases | Eval objective, golden cases, edge/adversarial cases, rubric, regression suite | Architecture Fit, Failure Mode Review, Harness Execution | At least one success case, one failure case, and a reviewable rubric | Subjective quality criteria with no cases |
| Evidence Contract | 05 Evidence Contract | Claim types, workflow outputs, source-of-truth candidates | Claim types, required evidence, trace map, artifacts, logs, confidence thresholds | Approval Matrix, Audit Log, Harness Execution | High-impact claims have evidence and source-of-truth | Trusting model output without evidence |
| Behavior Spec | 06 Behavior Spec & Authority | Organizational rules, user expectations, tool boundaries | Behavior defaults, instruction priority, hard/soft rules, uncertainty protocol | Architecture Fit, Approval Matrix, Context Hygiene | Conflicts, uncertainty, and bad-surprise actions have handling | A style guide with no authority model |
| Architecture Fit | 07 Architecture Fit | Problem Frame, Workflow Map, Eval Design, governance constraints | Baseline, architecture matrix, ownership, routing/handoff rules | Harness Execution, Failure Mode Review | Added complexity is justified and verification owner is explicit | Multi-agent design chosen for novelty |
| Approval Matrix | 08 Approval & Governance | Workflow Map, Side-effect Classification, Evidence Contract, Behavior Spec | Approval boundary, checkpoints, power envelope, least privilege, stop rules, rollback, audit schema | Harness Execution, Audit Review | Mutating actions have approval, permission, stop, audit, and rollback decisions | A list of approvers without action boundaries |
| Failure Mode Review | 09 Failure Mode & Red Team | Problem Frame, Eval Design, Evidence Contract, Approval Matrix | Premortem, counterfactual cases, spec gaming tests, injection tests, abuse cases, tripwires | Eval Design, Regression Suite, Approval Matrix | Severe failures have tests, mitigations, or accepted-risk decisions | A brainstormed risk list with no tests |
| Context / Skill Hygiene Rules | 10 Context / Skill Hygiene | Active modules, tools, skills, long-running context, completed outputs | Loading rules, routing rules, context budget, state split, cleanup rules, compaction notes | Long-running execution, skill/tool workflows, future router design | Active, archived, retained, discarded, and cleanup cadence explicit | A memory dump with no discard rules |
## Mode-Layer Artifacts

These artifacts are produced by the mode/router layer. They support conversational state selection and do not replace the canonical source artifacts above.

| Artifact | Produced By | Required Inputs | Required Fields | Used By | Completion Gate | Common Weak Version |
| --- | --- | --- | --- | --- | --- | --- |
| Thinking Profile | Orientation Mode | Learning or reasoning question | Current habit, target capability, next practice | Exploration, Framing | Training focus is explicit | Generic advice |
| Current Gap | Orientation Mode | User self-assessment or observed confusion | Gap, evidence, consequence | Training Focus | Gap is tied to a concrete next action | Vague weakness label |
| Training Focus | Orientation Mode | Thinking Profile, Current Gap | Practice target, trigger, feedback loop | Exploration, Framing | User knows what to practice next | Abstract mindset |
| Opportunity Map | Exploration Mode | Idea or opportunity statement | Candidate users, contexts, bets, constraints | Framing | At least two directions are comparable | Idea list with no selection criteria |
| Candidate Directions | Exploration Mode | Opportunity Map | Direction, user, value hypothesis, risk | Framing, Critique | Direction can be selected or rejected | Unranked brainstorm |
| Bottleneck Hypotheses | Exploration Mode | Opportunity Map | Bottleneck, evidence needed, test | Framing | Bottleneck can be validated | Speculative diagnosis |
| Non-goals | Framing Mode | Problem Frame | Out-of-scope areas, rationale | Shaping, Harness | Scope boundary prevents expansion | Arbitrary exclusions |
| Assumption Ledger | Framing Mode | Problem Frame, Reality Map | Assumption, status, evidence needed | Critique, Eval Design | Critical assumptions are visible | Hidden premises |
| Failure Conditions | Framing Mode | Problem Frame | Failure signal, cost, detection method | Eval Design, Critique | Failure is observable | Generic risk |
| Trigger Definition | Shaping Mode | Workflow Map | Trigger type, actor, event, condition | Harness | Start condition is unambiguous | "When needed" |
| Input/Output Contract | Shaping Mode | Workflow Map | Inputs, outputs, constraints, owner | Harness | IO can be tested | Loose requirement list |
| Tool/Data Map | Shaping Mode | Workflow Map | Tool, data, access, side effect | Approval Matrix | Side effects and access are visible | Tool inventory only |
| Agent Task Spec | Harness Mode | Problem Frame, Eval Design, Workflow Map | Objective, constraints, steps, evidence, stop rules | Agent execution | Agent can execute and stop safely | Long prompt with no gates |
| Eval Rubric | Harness Mode | Eval Design | Criteria, scoring, examples, failure threshold | Critique, Improvement | Reviewer can score output consistently | Taste-based checklist |
| Approval Boundary | Harness Mode | Approval Matrix | Action, approver, checkpoint, rollback | Execution | Side effects have explicit approval | Approver name only |
| Stop Conditions | Harness Mode | Approval Matrix, Failure Mode Review | Stop signal, owner, recovery | Execution, Critique | Agent knows when not to continue | Generic caution |
| Weakness List | Critique Mode | Artifact or claim | Weakness, impact, evidence gap | Improvement | Weaknesses are actionable | Harsh opinion list |
| Counter-hypotheses | Critique Mode | Claim or plan | Alternative explanation, evidence needed | Framing, Eval Design | Competing explanation can be tested | Contrarian speculation |
| Missing Evidence | Critique Mode | Claim or artifact | Claim, missing source, consequence | Evidence Contract | Evidence gap can be closed or accepted | "Need more data" |
| Validation Tests | Critique Mode | Weakness List | Test, expected result, failure signal | Improvement | Test can falsify or support claim | Generic QA idea |
| Failure Log | Improvement Mode | Failed output or run | Failure, evidence, impact, owner | Root Cause | Failure is concrete and reproducible | Complaint list |
| Root Cause | Improvement Mode | Failure Log | Cause class, evidence, uncertainty | Regression Case | Cause is linked to prevention | Blame statement |
| Regression Case | Improvement Mode | Root Cause | Input, expected behavior, must-not | Updated Eval | Recurrence can be detected | Reminder without test |
| Updated Eval | Improvement Mode | Regression Case | New case, rubric change, threshold | Harness | Eval prevents known failure | Added note only |
| Next-run Constraints | Improvement Mode | Root Cause, Updated Eval | Constraint, trigger, enforcement | Harness | Next run changes behavior | Wish list |
| Context Cleanup Notes | Context Hygiene Mode | Drift or stale rule problem | Keep, discard, summarize, source of truth | Next-run Context Pack | Active and stale context are separated | Memory dump |
| Active Rules | Context Hygiene Mode | Current objective | Rule, scope, source, expiry | Next run | Only relevant rules remain active | All prior rules |
| Deprecated Rules | Context Hygiene Mode | Prior context | Rule, reason, replacement | Next run | Stale rules are explicitly retired | Silent deletion |
| Source-of-Truth Map | Context Hygiene Mode | Current documents, APIs, databases, logs, or owners | Source, scope, owner, freshness, conflict rule | Evidence Contract, Next-run Context Pack | Conflicting sources have an explicit precedence rule | A list of links with no authority |
| Next-run Context Pack | Context Hygiene Mode | Cleanup Notes | Objective, active rules, source links, exclusions | Harness, Improvement | New run can start cleanly | Overloaded summary |
