import { fail, finish, modes, pathExists, read } from './mode-router-validation-common.mjs';

const requiredFields = ['id:', 'name:', 'purpose:', 'use_when:', 'do_not_use_when:', 'entry_signals:', 'negative_signals:', 'required_inputs:', 'optional_inputs:', 'primary_artifacts:', 'source_modules:', 'technique_families:', 'minimal_questions:', 'exit_gate:', 'common_misroutes:', 'next_modes:'];
const errors = [];

if (!pathExists('modes/_MODE_SCHEMA.md')) fail(errors, 'Missing modes/_MODE_SCHEMA.md');
if (!pathExists('reference/ARTIFACT_REGISTRY.md')) fail(errors, 'Missing reference/ARTIFACT_REGISTRY.md');

const registry = pathExists('reference/ARTIFACT_REGISTRY.md') ? read('reference/ARTIFACT_REGISTRY.md') : '';

for (const mode of modes) {
  const file = `modes/${mode}.md`;
  if (!pathExists(file)) {
    fail(errors, `Missing mode file: ${file}`);
    continue;
  }
  const text = read(file);
  for (const field of requiredFields) {
    if (!text.includes(field)) fail(errors, `${file}: missing field ${field}`);
  }
  const sourceSection = text.match(/source_modules:\n([\s\S]*?)\n\ntechnique_families:/);
  if (sourceSection) {
    for (const line of sourceSection[1].split('\n').filter((item) => item.trim().startsWith('- '))) {
      const source = line.replace(/^\s*-\s*/, '').trim();
      if (source.endsWith('.md') && !pathExists(source)) fail(errors, `${file}: referenced source module does not exist: ${source}`);
    }
  }
  const artifactSection = text.match(/primary_artifacts:\n([\s\S]*?)\n\nsource_modules:/);
  if (artifactSection) {
    for (const line of artifactSection[1].split('\n').filter((item) => item.trim().startsWith('- '))) {
      const artifact = line.replace(/^\s*-\s*/, '').trim();
      if (!registry.includes(artifact)) fail(errors, `${file}: primary artifact missing from ARTIFACT_REGISTRY.md: ${artifact}`);
    }
  }
}

finish(errors, 'Mode validation passed.');
