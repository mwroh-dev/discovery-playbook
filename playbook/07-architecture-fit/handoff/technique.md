# Handoff

## Confidence

- Level: C
- Rationale: This is an adapted playbook label for transferring ownership between agents, based on official guidance for agent delegation and workflow patterns. The procedure is executable, but context transfer is easy to make vague.
- Evidence type: official agent architecture guidance.
- Known limitations: Handoffs can lose evidence, context, or ownership if the transfer packet is incomplete.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Ownership Map, Context Hygiene
- Should not be used for: Final architecture selection alone

## Use Case

Use when one agent needs to transfer an active task to another agent with a different role or specialization.

## Inputs

- Transfer trigger.
- Current state summary.
- Last verified artifact.
- Receiving role and next action.

## Seeds

- What exact state must be transferred?
- What does the receiving agent own next?
- What is the last verified artifact?
- What evidence must survive the transfer?
- When should the originator re-enter?

## Procedure

1. Define the trigger that forces the handoff.
2. Capture the current state, evidence, and last verified output.
3. Assign the next owner and the next expected action.
4. Confirm the receiving agent accepted the packet.
5. Mark the original agent out of the loop unless a re-entry trigger fires.

## Outputs

- A handoff packet with owner, state summary, next action, and re-entry trigger.

## Eval

- Pass criteria: the receiver can continue without re-asking for missing context and ownership is explicit.
- Weak signal: the handoff is just a summary with no evidence or owner.
- Failure signal: two agents believe they own the same decision or no one owns it.
- Reviewer questions: Could the receiving agent continue if the originator disappeared?

## Red Test

- Remove the originator from the picture. If the receiver cannot continue from the packet alone, the handoff is incomplete.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
