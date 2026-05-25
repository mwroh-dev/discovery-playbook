# Architecture Fit Reference Pack

## Source

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
- URL: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-prompts
- Type: official guidance PDFs, official docs
- Author / Org: OpenAI; Anthropic
- Year: 2026 where available
- Original language: English

## Why Relevant

These sources cover architecture patterns for single agents, workflows, routing, parallelization, orchestrator-worker systems, handoffs, agents-as-tools, and evaluator-optimizer loops.

## Key Ideas

- Start with one agent where possible.
- Add tools before adding agents.
- Use sequential workflows for fixed subtasks.
- Use routing when inputs fall into distinct categories.
- Use parallelization for independent subtasks.
- Use supervisor or manager patterns when one control point is needed.
- Use evaluator-optimizer loops when criteria are clear and iteration improves output.

## Related Techniques

- Architecture Fit Matrix
- Single-Agent Baseline
- Routing
- Prompt Chaining
- Parallelization
- Orchestrator-Worker
- Handoff
- Agent-as-Tool
- Evaluator-Optimizer

## Raw Notes

- More agents should be justified by measurable quality, latency, specialization, or control benefits.
- Sequential workflows trade latency for traceability and accuracy.
- Parallelization can improve speed or confidence but creates integration work.
- Skills or better tools may remove the need for extra agents.

## Follow-up Questions

- What is the minimum viable architecture for each playbook scenario?
- Which patterns are justified by measurable gains?
- Where do skills or tools eliminate the need for extra agents?
