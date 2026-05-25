# Event Storming

## Confidence

- Level: B
- Rationale: Event Storming is a source-native method with a clear collaborative procedure for surfacing domain events, commands, policies, and boundaries, though the exact workshop format is practitioner-driven rather than formal standardization.
- Evidence type: official method/book page, peer-reviewed paper.
- Known limitations: It can become a noisy workshop if the team does not distinguish events from commands and policies.


## Decision Role

- Role: exploration_seed
- Can block gate: no
- Can approve execution: no
- Must pair with: Trigger Taxonomy, Process Mapping
- Should not be used for: Final workflow truth without validation

## Use Case

Use when a complex workflow or domain needs to be understood as a sequence of meaningful events before automation or trigger design.

## Inputs

- Scope boundary for the domain or workflow.
- Domain participants with direct knowledge.
- A surface for sequencing events.
- Candidate business or operational triggers.

## Seeds

- What happened in the domain?
- What command caused that event?
- What policy changed what happened next?
- What external trigger started the chain?
- What is the next event after this one?

## Procedure

1. Capture domain events in chronological order.
2. Separate events, commands, policies, and actors with distinct labels.
3. Mark hotspots, exceptions, and handoffs that affect the workflow.
4. Identify where triggers start, stop, or reroute the flow.
5. Validate the event sequence with the people who know the domain best.

## Outputs

- An event stream map with events, commands, policies, actors, and candidate trigger points.

## Eval

- Pass criteria: the map uses past-tense domain events and clearly distinguishes commands from outcomes.
- Weak signal: the board is just a task list or UI click sequence.
- Failure signal: the team cannot tell which items are events, commands, or policies.
- Reviewer questions: Which event matters to the business? Which command is still manual? Where is the boundary?

## Red Test

- Remove the labels and ask the team to classify each sticky note. If they cannot separate events from commands and policies, the storming is superficial.

## Sources

- URL: https://www.eventstorming.com/book/
- URL: https://www.imse.iastate.edu/dorneich/files/2013/03/2012_HFES_FeighDorneichHayes.pdf
