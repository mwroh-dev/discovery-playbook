# Tool Inventory

## Confidence

- Level: B
- Rationale: The exact label `Tool Inventory` is an adapted playbook term, but it is grounded in a federal inventory schema for systems and in workflow decomposition practice. The output is concrete and inspectable.
- Evidence type: federal records inventory guide, official service-design guide.
- Known limitations: A tool inventory can become a naming list unless it captures purpose, ownership, access, and workflow role.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Side-effect Classification, Approval Matrix
- Should not be used for: Granting permissions alone

## Use Case

Use when a workflow depends on multiple systems, tools, or services and you need to know who owns them and what they do.

## Inputs

- Candidate systems or tools.
- Owners or administrators.
- Known inputs and outputs.
- Access or retention constraints.

## Seeds

- What is the system name?
- What is its purpose?
- What inputs does it take and what outputs does it produce?
- Who owns it or administers it?
- Who can access it, and under what constraints?

## Procedure

1. List every tool or system touched by the workflow.
2. Record purpose, owner, access, inputs, outputs, and dependencies.
3. Note whether the tool is source of truth, support, or downstream consumer.
4. Mark missing ownership or unclear access as gaps.
5. Validate the inventory against the actual workflow and maintenance reality.

## Outputs

- A tool inventory with system, purpose, owner, access, inputs, outputs, dependencies, and disposition.

## Eval

- Pass criteria: every tool has a purpose, owner, and role in the workflow.
- Weak signal: the inventory is just a list of product names.
- Failure signal: a critical tool is missing, or no one can say who owns access or maintenance.
- Reviewer questions: Which tool is the system of record? Who gets paged if it fails? What data does it hold?

## Red Test

- Ask who owns each tool and what process breaks if it goes down. If the team cannot answer, the inventory is incomplete.

## Sources

- URL: https://www.archives.gov/records-mgmt/scheduling/inventory-systems
- URL: https://www.rfc-editor.org/rfc/rfc9110.html
