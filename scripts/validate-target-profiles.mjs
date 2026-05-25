import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }

const targetFiles = [
  'docs/targets/TARGET_PROFILE_OVERVIEW.md',
  'docs/targets/CODEX_PROFILE.md',
  'docs/targets/CLAUDE_CODE_PROFILE.md',
  'docs/targets/OPENAI_SKILL_BUNDLE_PROFILE.md',
  'docs/targets/CLAUDE_SKILL_BUNDLE_PROFILE.md',
  'docs/targets/TARGET_FILE_MATRIX.md',
  'examples/target-smoke-tests.md',
];

for (const file of targetFiles) {
  if (!exists(file)) fail(`Missing target profile file: ${file}`);
}

const profiles = targetFiles.filter((file) => file.startsWith('docs/targets/') && file.endsWith('.md'));
for (const file of profiles) {
  const text = exists(file) ? read(file) : '';
  if (!/interview-first/i.test(text)) fail(`${file}: must mention interview-first`);
  if (!/npm test/i.test(text)) fail(`${file}: must mention npm test`);
  if (/implementation orchestrator.*core use case/i.test(text) || /core use case.*implementation orchestrator/i.test(text)) {
    fail(`${file}: must not make implementation orchestration the core use case`);
  }
  if (/\b(npm install|pip install|curl |brew install|claude install|codex install|upload with|run this command)\b/i.test(text)) {
    fail(`${file}: must not invent platform-specific install commands`);
  }
}

const codex = exists('docs/targets/CODEX_PROFILE.md') ? read('docs/targets/CODEX_PROFILE.md') : '';
const claudeCode = exists('docs/targets/CLAUDE_CODE_PROFILE.md') ? read('docs/targets/CLAUDE_CODE_PROFILE.md') : '';
const openaiBundle = exists('docs/targets/OPENAI_SKILL_BUNDLE_PROFILE.md') ? read('docs/targets/OPENAI_SKILL_BUNDLE_PROFILE.md') : '';
const claudeBundle = exists('docs/targets/CLAUDE_SKILL_BUNDLE_PROFILE.md') ? read('docs/targets/CLAUDE_SKILL_BUNDLE_PROFILE.md') : '';

if (!codex.includes('AGENTS.md')) fail('Codex profile must reference AGENTS.md');
if (!claudeCode.includes('CLAUDE.md')) fail('Claude Code profile must reference CLAUDE.md');
for (const [label, text] of [['OpenAI skill bundle', openaiBundle], ['Claude skill bundle', claudeBundle]]) {
  if (!text.includes('SKILL.md')) fail(`${label} profile must reference SKILL.md`);
  if (/AGENTS\.md[\s\S]{0,80}core skill entrypoint/i.test(text) && !/not the core skill entrypoint/i.test(text)) {
    fail(`${label} profile must not claim AGENTS.md is the primary skill entrypoint`);
  }
  if (/CLAUDE\.md[\s\S]{0,80}core skill entrypoint/i.test(text) && !/not the core skill entrypoint/i.test(text)) {
    fail(`${label} profile must not claim CLAUDE.md is the primary skill entrypoint`);
  }
}

if (errors.length > 0) {
  console.error(`Target profile validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Target profile validation passed.');
