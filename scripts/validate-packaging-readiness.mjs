import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }

const requiredFiles = [
  'docs/PACKAGING_READINESS.md',
  'docs/USAGE.md',
  'docs/INSTALLATION_NOTES.md',
  'docs/FINAL_CHECKLIST.md',
  'examples/packaging-smoke-test.md',
  'SKILL.md',
  'AGENTS.md',
  'CLAUDE.md',
];

for (const file of requiredFiles) {
  if (!exists(file)) fail(`Missing packaging readiness file: ${file}`);
}

const skill = exists('SKILL.md') ? read('SKILL.md') : '';
const agents = exists('AGENTS.md') ? read('AGENTS.md') : '';
const claude = exists('CLAUDE.md') ? read('CLAUDE.md') : '';
const pkg = exists('package.json') ? JSON.parse(read('package.json')) : {};

for (const term of ['runtime/RUNTIME_PROTOCOL.md', 'runtime/QA_INTEGRATION_PROTOCOL.md', 'qa/', 'modes/', 'router/', 'techniques/', 'templates/', 'seeds/', 'evals/']) {
  if (!skill.includes(term)) fail(`SKILL.md must reference ${term}`);
}

if (!/not primarily an implementation orchestrator/i.test(agents)) {
  fail('AGENTS.md must not make implementation orchestration the core use case');
}

if (claude.split('\n').length > 120) fail('CLAUDE.md must remain concise');

const testScript = pkg.scripts?.test ?? '';
if (!testScript.includes('node scripts/validate-playbook.mjs')) fail('package.json test is missing existing validators');
if (!testScript.includes('node scripts/validate-agent-entrypoints.mjs')) fail('package.json test is missing agent entrypoint validator');
if (!testScript.includes('node scripts/validate-packaging-readiness.mjs')) fail('package.json test must include packaging readiness validator');
if (!/npm test/.test(read('docs/PACKAGING_READINESS.md')) || !/npm test/.test(read('docs/INSTALLATION_NOTES.md'))) {
  fail('Packaging docs must identify npm test as the validation command');
}

if (!/This skill is not:[\s\S]*implementation orchestrator[\s\S]*generic prompt library[\s\S]*multi-agent execution framework[\s\S]*code-generation-first workflow/i.test(read('docs/PACKAGING_READINESS.md'))) {
  fail('PACKAGING_READINESS.md must list known non-goals');
}

if (!/Codex한테 바로 맡기자/.test(read('examples/packaging-smoke-test.md'))) {
  fail('Packaging smoke test must include Codex handoff prompt');
}

if (errors.length > 0) {
  console.error(`Packaging readiness validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Packaging readiness validation passed.');
