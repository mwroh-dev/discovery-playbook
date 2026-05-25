import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }

const audit = 'docs/audits/BEHAVIORAL_READINESS_AUDIT.md';
const rubric = 'docs/audits/MANUAL_BEHAVIOR_REVIEW_RUBRIC.md';
const set = 'docs/audits/REPRESENTATIVE_BEHAVIOR_TEST_SET.md';

for (const file of [audit, rubric, set]) {
  if (!exists(file)) fail(`Missing behavioral readiness doc: ${file}`);
}

if (exists(audit) && !/npm test does not prove behavioral readiness/i.test(read(audit))) {
  fail('Behavioral audit must state npm test does not prove behavioral readiness');
}

if (exists(rubric)) {
  const text = read(rubric);
  if (!/0 = failed/i.test(text) || !/3 = strong/i.test(text)) fail('Rubric must define score 0-3');
  if (!/Pass Threshold/i.test(text)) fail('Rubric must include pass threshold');
}

if (exists(set)) {
  const text = read(set);
  const promptCount = [...text.matchAll(/^## \d+\. /gm)].length;
  if (promptCount < 20) fail(`Representative behavior set requires at least 20 prompts, found ${promptCount}`);
  for (const section of ['Expected mode', 'Expected artifact', 'Expected QA focus', 'Expected gate status', 'Expected next-best-question target', 'Must not', 'Pass criteria']) {
    const count = [...text.matchAll(new RegExp(`- ${section}:`, 'g'))].length;
    if (count < 20) fail(`Representative behavior set requires ${section} for every prompt, found ${count}`);
  }
}

if (errors.length > 0) {
  console.error(`Behavioral readiness docs validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Behavioral readiness docs validation passed.');
