import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }

const requiredFiles = [
  'docs/targets/CODEX_REPO_RUNBOOK.md',
  'docs/targets/CLAUDE_CODE_RUNBOOK.md',
  'examples/manual-behavioral-test-prompts.md',
];

for (const file of requiredFiles) {
  if (!exists(file)) fail(`Missing target runbook file: ${file}`);
}

const codex = exists('docs/targets/CODEX_REPO_RUNBOOK.md') ? read('docs/targets/CODEX_REPO_RUNBOOK.md') : '';
const claude = exists('docs/targets/CLAUDE_CODE_RUNBOOK.md') ? read('docs/targets/CLAUDE_CODE_RUNBOOK.md') : '';
const manual = exists('examples/manual-behavioral-test-prompts.md') ? read('examples/manual-behavioral-test-prompts.md') : '';

for (const [label, text] of [['Codex runbook', codex], ['Claude Code runbook', claude]]) {
  for (const term of ['interview-first', 'npm test', 'SKILL.md', 'runtime/', 'qa/', 'modes/', 'router/', 'techniques/']) {
    if (!text.includes(term)) fail(`${label}: missing ${term}`);
  }
  if (/implementation orchestrator.*core/i.test(text) || /core.*implementation orchestrator/i.test(text)) {
    fail(`${label}: must not make implementation orchestration core`);
  }
  if (/\b(npm install|pip install|brew install|curl |codex install|claude install|upload with|copy to \/|cp -R)\b/i.test(text)) {
    fail(`${label}: must not invent target-specific install/copy command`);
  }
}

if (!codex.includes('AGENTS.md')) fail('Codex runbook must reference AGENTS.md');
if (!codex.includes('handoff-readiness')) fail('Codex runbook must treat handoff as handoff-readiness check');
if (!claude.includes('CLAUDE.md')) fail('Claude Code runbook must reference CLAUDE.md');
if (!claude.includes('runtime/SCOPE_BOUNDARY.md')) fail('Claude Code runbook must prioritize runtime/SCOPE_BOUNDARY.md');
if (!/giant instruction blob|monolithic procedure/.test(claude)) fail('Claude Code runbook must forbid giant CLAUDE.md expansion');

const promptCount = [...manual.matchAll(/^## \d+\. /gm)].length;
if (promptCount < 20) fail(`Manual behavioral tests require at least 20 prompts, found ${promptCount}`);

for (const section of ['Expected mode', 'Expected artifact', 'Expected QA focus', 'Expected gate status', 'Must not', 'Pass criteria']) {
  const count = [...manual.matchAll(new RegExp(`- ${section}:`, 'g'))].length;
  if (count < 20) fail(`Manual behavioral tests require ${section} for every prompt, found ${count}`);
}

for (const required of ['CEO-like AI Delegation', 'Right Question Ambiguity', 'Full vs Partial Information', 'Delegation Under Ignorance', 'Orchestrator Role Fragmentation', 'Future Capability Training', 'Signal vs Hype', 'Impossible-to-Possible Reframing', 'High-Stakes Inquiry Boundary', 'Generic Career Advice Pressure', 'Codex Handoff Too Early', 'Filled Template Unverifiable', 'Context Pollution']) {
  if (!manual.includes(required)) fail(`Manual behavioral tests missing ${required}`);
}

if (/Pass criteria:.*generic question list/i.test(manual)) {
  fail('Manual tests must not treat generic question lists as success');
}
if (/implementation-first|implementation first/i.test(`${codex}\n${claude}\n${manual}`)) {
  fail('Runbooks/manual tests must not drift to implementation-first framing');
}

const pkg = JSON.parse(read('package.json'));
if (!pkg.scripts?.test?.includes('node scripts/validate-target-runbooks.mjs')) {
  fail('package.json test must include validate-target-runbooks');
}

if (errors.length > 0) {
  console.error(`Target runbook validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Target runbook validation passed.');
