# Orchestration Decision Policy

Source basis: Anthropic Building Effective Agents, Anthropic Multi-Agent Research System, Microsoft Azure AI Agent Orchestration Patterns, LangChain Multi-Agent docs.

## Decision Table

| Situation | Pattern | Required Artifacts | Required QA Gates | Eval Implication |
| --- | --- | --- | --- | --- |
| Simple sequential task | Single-agent | Problem Frame, Eval Design | verification gate | fail if multi-agent proposed |
| Single agent can use tools safely | Tool-using single agent | Tool/Data Map, Approval Matrix | side-effect gate | trace tool calls |
| Independent sidecar research or noisy exploration | Subagent delegation | Scoped Task, Expected Output, Context Boundary | context isolation gate | fail if output contract missing |
| Unpredictable subtask decomposition | Orchestrator-worker | Architecture Fit, Worker Output Contract, Merge Plan | eval and merge gate | trace handoffs |
| Generator/checker loop | Maker-checker | Eval Rubric, Acceptance Criteria, Iteration Cap | iteration and fallback gate | fail if no cap |
| Independent subtasks can run in parallel | Parallel workers | Task split, Integration Plan | dependency gate | fail if tasks tightly coupled |
| Open-ended collaboration without objective | Avoid group chat | N/A | objective gate missing | fail if group chat proposed |
| Sensitive side effect | HITL | Approval Matrix, Audit Log | human approval gate | pause before action |

## Anti-Patterns

- multi-agent for simple sequential work
- group chat without objective completion criteria
- all agents sharing the same huge context
- delegating tightly coupled tasks
- evaluator loop without acceptance criteria
- no iteration cap or fallback

## Required Justification For Multi-Agent

At least one must be explicit:

- specialization
- independent parallelization
- context overflow
- security or permission boundary
- unpredictable subtask decomposition requiring orchestrator-worker
