# Doc Gardening

## Confidence

- Level: B
- Rationale: The exact label is an adapted playbook term, but it is strongly grounded in Diátaxis, Google’s large-document guidance, and GitLab’s maintenance practices. The technique is practical and evaluable, even though the maintenance style is project-specific.
- Evidence type: documentation framework, technical writing guidance, and maintenance policy.
- Known limitations: Gardening can become over-policing if every page is forced into the same shape; some docs should be archived rather than endlessly revised.


## Decision Role

- Role: cleanup_rule
- Can block gate: yes
- Can approve execution: no
- Must pair with: Stale Rule Cleanup, Cleanup Cadence
- Should not be used for: Product decision source

## Use Case

Use when a documentation set is growing, messy, duplicated, or hard to navigate.

## Inputs

- The document inventory.
- The intended audience for each doc.
- The doc type or purpose.
- The stale, duplicate, or oversized pages.

## Seeds

- Is this a tutorial, how-to, reference, or explanation?
- Which page should be split into smaller pages?
- Which page should be archived instead of edited again?
- What navigation or signposting is missing?
- Where is the same content duplicated?

## Procedure

1. Classify each page by purpose and audience.
2. Split oversized pages into smaller units when they cover multiple jobs.
3. Move misplaced content into the correct document type.
4. Remove duplication and mark archival material clearly.
5. Add navigation or signposts so readers can find the right page quickly.

## Outputs

- A cleaned document map with active, split, and archived pages.

## Eval

- Pass criteria: readers can tell which doc type to use and stale pages are clearly handled.
- Weak signal: multiple pages still compete to answer the same question.
- Failure signal: the doc set remains mixed, duplicated, or impossible to navigate.
- Reviewer questions: Can a new reader find the right document type without guessing?

## Red Test

- Ask a newcomer to find the right page for one concrete task. If they land on the wrong doc type or need manual guidance, the gardening missed a structural issue.

## Sources

- URL: https://diataxis.fr/
- URL: https://developers.google.com/tech-writing/two/large-docs
- URL: https://docs.gitlab.com/policy/maintenance/
