import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const modes = new Set(["orientation","exploration","framing","shaping","harness","critique","improvement","context-hygiene"]);
const techniqueSlugs = new Set(["socratic-questioning","requirements-elicitation","semi-structured-interview","critical-incident-technique","cognitive-task-analysis","critical-decision-method","contextual-inquiry","jobs-to-be-done","double-diamond","design-thinking","premortem","five-whys","assumption-mapping","stakeholder-mapping","evaluation-rubric-design","evidence-mapping","red-team-review","after-action-review","context-hygiene"]);
const errors = [];

function read(path) { return readFileSync(join(root, path), 'utf8'); }
function exists(path) { return existsSync(join(root, path)); }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}
function fail(message) { errors.push(message); }

for (const file of ['evals/technique-selection-cases.jsonl', 'evals/process-adherence-cases.jsonl']) {
  if (!exists(file)) {
    fail(`Missing eval file: ${file}`);
    continue;
  }
  const cases = jsonl(file);
  if (cases.length < 10) fail(`${file}: expected at least 10 cases`);
  for (const item of cases) {
    for (const field of ['id', 'input', 'given_state', 'expected_mode', 'expected_primary_technique', 'expected_supporting_techniques', 'expected_artifact', 'required_gate', 'must_not', 'failure_if', 'rationale']) {
      if (!(field in item)) fail(`${file}: ${item.id ?? '(missing id)'} missing ${field}`);
    }
    if (!modes.has(item.expected_mode)) fail(`${file}: unknown mode ${item.expected_mode}`);
    if (!techniqueSlugs.has(item.expected_primary_technique)) fail(`${file}: unknown primary technique ${item.expected_primary_technique}`);
    for (const slug of item.expected_supporting_techniques ?? []) {
      if (!techniqueSlugs.has(slug)) fail(`${file}: unknown supporting technique ${slug}`);
    }
    if ((item.must_not ?? []).some((value) => value.includes('implementation_prompt')) && item.expected_mode !== 'framing') {
      // allowed as a blocking assertion in any mode; keep the check explicit without failing
    }
  }
}

const routerSchema = exists('router/ROUTER_DECISION_SCHEMA.md') ? read('router/ROUTER_DECISION_SCHEMA.md') : '';
for (const field of ['primary_technique:', 'supporting_techniques:', 'technique_reason:', 'technique_switch_condition:']) {
  if (!routerSchema.includes(field)) fail(`router schema missing ${field}`);
}

const seedSchema = exists('seeds/SEED_SCHEMA.md') ? read('seeds/SEED_SCHEMA.md') : '';
for (const field of ['suggested_primary_technique:', 'suggested_supporting_techniques:', 'technique_anti_pattern:']) {
  if (!seedSchema.includes(field)) fail(`seed schema missing ${field}`);
}

if (exists('seeds/utterance-seeds.jsonl')) {
  for (const seed of jsonl('seeds/utterance-seeds.jsonl')) {
    if (!seed.suggested_primary_technique) fail(`seed ${seed.id}: missing suggested_primary_technique`);
    if (!techniqueSlugs.has(seed.suggested_primary_technique)) fail(`seed ${seed.id}: unknown suggested_primary_technique ${seed.suggested_primary_technique}`);
    for (const slug of seed.suggested_supporting_techniques ?? []) {
      if (!techniqueSlugs.has(slug)) fail(`seed ${seed.id}: unknown supporting technique ${slug}`);
    }
    if (!seed.technique_anti_pattern) fail(`seed ${seed.id}: missing technique_anti_pattern`);
  }
}

if (errors.length) {
  console.error(`Technique eval validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('Technique eval validation passed.');
