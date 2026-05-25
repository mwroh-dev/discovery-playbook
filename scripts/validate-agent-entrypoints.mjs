import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}
function lineCount(text) { return text.split('\n').length; }

const requiredFiles = [
  'AGENTS.md',
  'CLAUDE.md',
  'SKILL.md',
  'docs/agent-instructions/ENTRYPOINT_STRATEGY.md',
];

for (const file of requiredFiles) {
  if (!exists(file)) fail(`Missing entrypoint file: ${file}`);
}

const agents = exists('AGENTS.md') ? read('AGENTS.md') : '';
const claude = exists('CLAUDE.md') ? read('CLAUDE.md') : '';
const skill = exists('SKILL.md') ? read('SKILL.md') : '';
const entrypointText = [agents, claude, skill].join('\n');

for (const term of ['Project Purpose', 'Repository Map', 'npm test', 'interview-first', 'QA', 'Do Not']) {
  if (!agents.includes(term)) fail(`AGENTS.md must mention ${term}`);
}

for (const term of ['AGENTS.md', 'SKILL.md', 'runtime/SCOPE_BOUNDARY.md', 'npm test', 'Do not create final packaging unless explicitly requested']) {
  if (!claude.includes(term)) fail(`CLAUDE.md must mention ${term}`);
}

for (const term of ['route first', 'Interview-first', 'QA-gated', 'Artifact-first', 'Handoff Boundary', 'runtime/RUNTIME_PROTOCOL.md']) {
  if (!skill.toLowerCase().includes(term.toLowerCase())) fail(`SKILL.md must mention ${term}`);
}

if (lineCount(skill) > 250) fail(`SKILL.md exceeds 250 lines (${lineCount(skill)})`);
if (lineCount(agents) > 200) fail(`AGENTS.md exceeds 200 lines (${lineCount(agents)})`);
if (lineCount(claude) > 120) fail(`CLAUDE.md exceeds 120 lines (${lineCount(claude)})`);

if (!exists('evals/agent-entrypoint-cases.jsonl')) {
  fail('Missing evals/agent-entrypoint-cases.jsonl');
} else {
  const cases = jsonl('evals/agent-entrypoint-cases.jsonl');
  if (cases.length < 12) fail(`agent-entrypoint evals require at least 12 cases, found ${cases.length}`);
  for (const item of cases) {
    for (const field of ['id', 'input', 'expected_entrypoint_behavior', 'required_files_to_consult', 'must_not', 'failure_if', 'rationale']) {
      if (!(field in item)) fail(`${item.id ?? '(missing id)'}: missing ${field}`);
    }
    if (!Array.isArray(item.must_not) || item.must_not.length === 0) fail(`${item.id}: must_not must be non-empty`);
  }
}

const forbiddenPositiveRules = [
  /always start at module 01/gi,
  /start at module 01 by default/gi,
  /run all modules by default/gi,
  /implementation orchestrator.*core use case/gi,
  /core use case.*implementation orchestrator/gi,
];

for (const pattern of forbiddenPositiveRules) {
  const matches = [...entrypointText.matchAll(pattern)];
  for (const match of matches) {
    const prefix = entrypointText.slice(Math.max(0, match.index - 30), match.index).toLowerCase();
    if (!prefix.includes('do not') && !prefix.includes('must not') && !prefix.includes('not ')) {
      fail(`Entrypoint files contain forbidden positive rule: ${match[0]}`);
    }
  }
}

if (!/not primarily an implementation orchestrator/i.test(agents)) fail('AGENTS.md must state the repo is not primarily an implementation orchestrator');
if (!/not treat this repo as:\n\n- an implementation orchestrator/i.test(claude)) fail('CLAUDE.md must reject implementation-orchestrator framing');
if (!/not a code-generation-first workflow or implementation orchestrator/i.test(skill)) fail('SKILL.md must reject implementation-orchestrator framing');

if (errors.length > 0) {
  console.error(`Agent entrypoint validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Agent entrypoint validation passed.');
