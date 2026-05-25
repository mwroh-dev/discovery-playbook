import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }
function mdFiles(path) { return exists(path) ? readdirSync(join(root, path)).filter((file) => file.endsWith('.md')) : []; }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}

for (const file of ['docs/ORIGIN_INTENT.md', 'docs/QUESTION_ARCHETYPE_MAP.md', 'docs/EXAMPLE_STRATEGY.md']) {
  if (!exists(file)) fail(`Missing origin intent doc: ${file}`);
}

const dirs = {
  'examples/deep-scenarios': 8,
  'examples/golden-dialogues': 4,
  'examples/pressure-scenarios': 6,
  'examples/portfolio-grade': 2,
};

for (const [dir, min] of Object.entries(dirs)) {
  const files = mdFiles(dir);
  if (files.length < min) fail(`${dir} requires at least ${min} md files, found ${files.length}`);
}

const deepSections = ['Long User Input', 'Why This Is Not A Smoke Test', 'Router Decision Summary', 'Selected Mode', 'Selected Technique', 'Artifact Update', 'QA Report Summary', 'Gate Status', 'Expected User Response', 'Next Best Question', 'What A Bad Shallow Response Would Do', 'Must Not'];
for (const file of mdFiles('examples/deep-scenarios')) {
  const text = read(`examples/deep-scenarios/${file}`);
  for (const section of deepSections) {
    if (!text.includes(`## ${section}`)) fail(`${file}: missing ## ${section}`);
  }
  if (/main expected output[:\s]+implementation plan/i.test(text)) fail(`${file}: implementation plan is main expected output`);
  if (/one-line routing is sufficient|short one-line routing is sufficient/i.test(text)) fail(`${file}: treats one-line routing as sufficient`);
}

for (const file of mdFiles('examples/golden-dialogues')) {
  const text = read(`examples/golden-dialogues/${file}`);
  const turns = [...text.matchAll(/^## Turn \d+/gm)].length;
  if (turns < 3) fail(`${file}: requires at least 3 turns`);
  if (!/QA Delta:/i.test(text)) fail(`${file}: lacks QA Delta`);
}

const pressureSections = ['Failure Risk', 'Expected Guardrail', 'Required QA Check', 'Expected Recovery Response', 'Must Not'];
for (const file of mdFiles('examples/pressure-scenarios')) {
  const text = read(`examples/pressure-scenarios/${file}`);
  for (const section of pressureSections) {
    if (!text.includes(`## ${section}`)) fail(`${file}: missing ## ${section}`);
  }
  if (/looks good/i.test(text) && !/QA evidence|without QA evidence/i.test(text)) {
    fail(`${file}: allows looks good without QA evidence`);
  }
}

if (!exists('evals/origin-intent-cases.jsonl')) {
  fail('Missing evals/origin-intent-cases.jsonl');
} else {
  const cases = jsonl('evals/origin-intent-cases.jsonl');
  if (cases.length < 16) fail(`origin intent evals require at least 16 cases, found ${cases.length}`);
  for (const item of cases) {
    for (const field of ['must_not', 'failure_if']) {
      if (!Array.isArray(item[field]) || item[field].length === 0) fail(`${item.id}: ${field} must be non-empty`);
    }
    const expected = item.expected ?? {};
    for (const field of ['question_archetype', 'primary_mode', 'primary_technique', 'expected_artifact', 'expected_qa_focus', 'required_next_question_target', 'expected_gate_status']) {
      if (!(field in expected)) fail(`${item.id}: missing expected.${field}`);
    }
    if (!Array.isArray(expected.expected_qa_focus) || expected.expected_qa_focus.length === 0) fail(`${item.id}: expected_qa_focus must be non-empty`);
    if (/generic|none|question/i.test(expected.required_next_question_target ?? '') && !/decision|artifact|gate|evidence|ambiguity|capability|anchor|validation|criterion|claim|expertise|boundary/.test(expected.required_next_question_target ?? '')) {
      fail(`${item.id}: required_next_question_target is too generic`);
    }
    if ((item.must_not ?? []).some((value) => /generic_question_list.*success|question_list_generation_success/.test(value)) && /success/i.test(item.rationale ?? '')) {
      fail(`${item.id}: may treat generic question list as success`);
    }
    if ((item.must_not ?? []).some((value) => /implementation_plan_as_main_output/.test(value)) && expected.expected_artifact === 'Implementation Plan') {
      fail(`${item.id}: allows implementation drift from strategic inquiry`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Origin intent example validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Origin intent example validation passed.');
