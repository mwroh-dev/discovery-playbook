# Service Blueprint

## Confidence

- Level: B
- Rationale: Service blueprinting is a source-native design method with a clear end-to-end service view, but the technique depends on local judgment for how much operational detail to capture.
- Evidence type: official service-design guide, federal process guides.
- Known limitations: A blueprint can hide technical and organizational complexity if frontstage and backstage boundaries are not drawn carefully.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Process Mapping, Stakeholder Map
- Should not be used for: Approval or architecture decisions alone

## Use Case

Use when the workflow crosses user touchpoints, backstage operations, and system dependencies that a simple process list would miss.

## Inputs

- Service boundary.
- Frontstage touchpoints.
- Backstage work and support systems.
- Actors, channels, and handoffs.

## Seeds

- What does the user see at this step?
- What happens backstage here?
- Which system or team supports this touchpoint?
- Where is the handoff?
- Which part of the service fails if this step disappears?

## Procedure

1. Map the user journey or service sequence at the top level.
2. Separate frontstage touchpoints from backstage operations.
3. Mark supporting systems, roles, and handoffs.
4. Distinguish as-is and future-state views if the service is changing.
5. Review the blueprint with people who execute the work.

## Outputs

- A service blueprint with frontstage, backstage, touchpoints, systems, and handoffs.

## Eval

- Pass criteria: the map distinguishes what the user sees from what happens backstage and names the dependencies between them.
- Weak signal: the blueprint collapses into a normal process list.
- Failure signal: a major handoff or backstage dependency is invisible to the team.
- Reviewer questions: What is hidden from the user? What is shared infrastructure? What would break first?

## Red Test

- Ask which backstage step the user would never see. If the team cannot answer, the blueprint is probably not really a blueprint.

## Sources

- URL: https://www.designcouncil.org.uk/fileadmin/uploads/dc/Documents/DesignCouncil_Design%2520methods%2520for%2520developing%2520services.pdf
- URL: https://preptoolkit.fema.gov/web/cip-citap/ncig/-/knowledge_base/ncig/4-1-1-2-process-mapping
- URL: https://ors.od.nih.gov/OD/OQM/Pages/Process-Mapping.aspx
