# Process Mapping

## Confidence

- Level: B
- Rationale: Process mapping is a well-established operational method with clear inputs, outputs, and validation steps. The label is source-native in the referenced federal and service-design guidance.
- Evidence type: official service-design guide, federal preparedness guide, NIH process page.
- Known limitations: A process map can flatten meaningful exceptions if it only captures the happy path.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Tool Inventory, Side-effect Classification
- Should not be used for: Replacing evidence or approval analysis

## Use Case

Use when you need a step-by-step view of a workflow, including inputs, outputs, decisions, roles, and delays.

## Inputs

- One workflow boundary.
- People who execute the work.
- Known inputs, outputs, and decision points.
- Current-state or future-state target.

## Seeds

- What starts the process?
- What input enters each step?
- What decision happens here?
- What output leaves this step?
- Where does the work wait, rework, or hand off?

## Procedure

1. Define the start and end of the process.
2. List each step in order with a single owner.
3. Record inputs, outputs, and decision branches for each step.
4. Mark delays, rework loops, and exceptions.
5. Validate the map with the people who actually do the work.

## Outputs

- A process map with step sequence, owners, inputs, outputs, decisions, and exceptions.

## Eval

- Pass criteria: each step has an owner, an input, an output, and any decision branches are visible.
- Weak signal: the map is only a linear list of tasks with no owners or exceptions.
- Failure signal: the map cannot be used to locate bottlenecks, handoffs, or automation candidates.
- Reviewer questions: Who performs this step? What breaks if it is removed? Where does it wait?

## Red Test

- Ask who does each step and what happens if that step is skipped. If the answer is missing for several steps, the map is not executable.

## Sources

- URL: https://www.designcouncil.org.uk/fileadmin/uploads/dc/Documents/DesignCouncil_Design%2520methods%2520for%2520developing%2520services.pdf
- URL: https://preptoolkit.fema.gov/web/cip-citap/ncig/-/knowledge_base/ncig/4-1-1-2-process-mapping
- URL: https://ors.od.nih.gov/OD/OQM/Pages/Process-Mapping.aspx
