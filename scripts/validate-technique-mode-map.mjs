import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const modes = ["orientation","exploration","framing","shaping","harness","critique","improvement","context-hygiene"];
const techniqueSlugs = new Set(["socratic-questioning","requirements-elicitation","semi-structured-interview","critical-incident-technique","cognitive-task-analysis","critical-decision-method","contextual-inquiry","jobs-to-be-done","double-diamond","design-thinking","premortem","five-whys","assumption-mapping","stakeholder-mapping","evaluation-rubric-design","evidence-mapping","red-team-review","after-action-review","context-hygiene"]);
const errors = [];

function read(path) { return readFileSync(join(root, path), 'utf8'); }
function exists(path) { return existsSync(join(root, path)); }
function fail(message) { errors.push(message); }

if (!exists('modes/TECHNIQUE_MAP.md')) fail('Missing modes/TECHNIQUE_MAP.md');
const map = exists('modes/TECHNIQUE_MAP.md') ? read('modes/TECHNIQUE_MAP.md') : '';

for (const mode of modes) {
  const section = map.match(new RegExp(`## ${mode}\\n([\\s\\S]*?)(?=\\n## |$)`));
  if (!section) {
    fail(`TECHNIQUE_MAP missing mode ${mode}`);
    continue;
  }
  const text = section[1];
  const primary = [...text.matchAll(/\.\.\/techniques\/([a-z0-9-]+)\.md/g)].map((match) => match[1]);
  const primaryBlock = text.match(/### Primary Techniques\n\n([\s\S]*?)\n\n### Supporting Techniques/);
  const primaryOnly = primaryBlock ? [...primaryBlock[1].matchAll(/\.\.\/techniques\/([a-z0-9-]+)\.md/g)].map((match) => match[1]) : [];
  if (primaryOnly.length < 2) fail(`${mode}: requires at least 2 primary techniques`);
  if (primaryOnly.length === 1 && primaryOnly[0] === 'socratic-questioning') fail(`${mode}: must not use only generic questioning`);
  for (const slug of primary) {
    if (!techniqueSlugs.has(slug)) fail(`TECHNIQUE_MAP references missing technique: ${slug}`);
  }
}

if (errors.length) {
  console.error(`Technique mode map validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('Technique mode map validation passed.');
