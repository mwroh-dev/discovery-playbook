import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];
const techniqueDir = join(root, 'techniques');
const requiredTechniqueFiles = ["socratic-questioning.md","requirements-elicitation.md","semi-structured-interview.md","critical-incident-technique.md","cognitive-task-analysis.md","critical-decision-method.md","contextual-inquiry.md","jobs-to-be-done.md","double-diamond.md","design-thinking.md","premortem.md","five-whys.md","assumption-mapping.md","stakeholder-mapping.md","evaluation-rubric-design.md","evidence-mapping.md","red-team-review.md","after-action-review.md","context-hygiene.md"];
const techniqueSlugs = new Set(requiredTechniqueFiles.map((file) => file.replace(/\.md$/, '')));
const requiredSections = ['## Source Basis', '## Use When', '## Do Not Use When', '## Process Steps', '## Outputs', '## Eval Criteria', '## Red Test', '## Decision Role'];

function fail(message) { errors.push(message); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function exists(path) { return existsSync(join(root, path)); }

if (!exists('research/process-technique-ledger.md')) fail('Missing research/process-technique-ledger.md');
if (!existsSync(techniqueDir)) fail('Missing techniques/');

for (const file of requiredTechniqueFiles) {
  const path = `techniques/${file}`;
  if (!exists(path)) {
    fail(`Missing technique card: ${path}`);
    continue;
  }
  const text = read(path);
  for (const section of requiredSections) {
    if (!text.includes(section)) fail(`${path}: missing ${section}`);
  }
  if (/## Confidence Level\n\nC/.test(text) && /Can Approve Execution: yes/.test(text)) {
    fail(`${path}: C-level technique cannot approve execution`);
  }
  const pairLine = text.match(/- Must Pair With: (.+)/);
  if (pairLine) {
    for (const slug of pairLine[1].split(',').map((item) => item.trim()).filter(Boolean)) {
      if (!techniqueSlugs.has(slug)) fail(`${path}: Must Pair With references missing technique ${slug}`);
    }
  }
}

for (const mode of ["orientation","exploration","framing","shaping","harness","critique","improvement","context-hygiene"]) {
  const path = `modes/${mode}.md`;
  if (!exists(path)) fail(`Missing mode file: ${path}`);
  else if (!read(path).includes('## Technique Protocol')) fail(`${path}: missing Technique Protocol`);
}

if (errors.length) {
  console.error(`Technique layer validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('Technique layer validation passed.');
