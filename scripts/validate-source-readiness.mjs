import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

const moduleDirs = [
  'playbook/01-problem-framing',
  'playbook/02-stakeholder-reality-map',
  'playbook/03-workflow-trigger-tool-map',
  'playbook/04-success-eval-design',
  'playbook/05-evidence-contract',
  'playbook/06-behavior-spec-authority',
  'playbook/07-architecture-fit',
  'playbook/08-approval-governance',
  'playbook/09-failure-mode-red-team',
  'playbook/10-context-skill-hygiene',
];

const metadataFields = [
  'Module ID:',
  'Primary Artifact:',
  'Required Inputs:',
  'Optional Inputs:',
  'Produces:',
  'Enables:',
  'Do Not Use When:',
  'Common Misuse:',
  'Minimum Viable Output:',
  'Strong Completion Signal:',
];

const canonicalTemplates = [
  'problem-frame.md',
  'reality-map.md',
  'workflow-trigger-tool-map.md',
  'eval-design.md',
  'evidence-contract.md',
  'behavior-spec.md',
  'architecture-fit.md',
  'approval-matrix.md',
  'failure-mode-review.md',
  'context-skill-hygiene.md',
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function pathExists(path) {
  return existsSync(join(root, path));
}

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

for (const file of ['reference/ARTIFACT_REGISTRY.md', 'reference/GLOSSARY.md', 'reference/DEPENDENCY_GRAPH.md']) {
  if (!pathExists(file)) {
    fail(`Missing required source document: ${file}`);
  }
}

for (const dir of moduleDirs) {
  const modulePath = `${dir}/module.md`;
  if (!pathExists(modulePath)) {
    fail(`Missing module file: ${modulePath}`);
    continue;
  }

  const text = read(modulePath);
  if (!text.includes('## Metadata')) {
    fail(`${modulePath}: missing ## Metadata block`);
  }

  for (const field of metadataFields) {
    if (!text.includes(`- ${field}`)) {
      fail(`${modulePath}: missing metadata field ${field}`);
    }
  }
}

function collectTechniqueFiles(dir) {
  const entries = readdirSync(join(root, dir), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      if (entry.name === 'references') continue;
      files.push(...collectTechniqueFiles(path));
    } else if (entry.name === 'technique.md') {
      files.push(path);
    }
  }
  return files;
}

const techniqueFiles = moduleDirs.flatMap(collectTechniqueFiles);
for (const file of techniqueFiles) {
  const text = read(file);
  if (!text.includes('## Decision Role')) {
    fail(`${file}: missing ## Decision Role`);
  }
  for (const field of ['Role:', 'Can block gate:', 'Can approve execution:', 'Must pair with:', 'Should not be used for:']) {
    if (!text.includes(`- ${field}`)) {
      fail(`${file}: missing decision role field ${field}`);
    }
  }
}

for (const template of canonicalTemplates) {
  const path = `templates/${template}`;
  if (!pathExists(path)) {
    fail(`Missing canonical template: ${path}`);
    continue;
  }

  const text = read(path);
  if (!text.includes('## Gate')) {
    fail(`${path}: missing ## Gate`);
  }
  if (!text.includes('## Red Test')) {
    fail(`${path}: missing ## Red Test`);
  }
}

const sourceCaseDir = join(root, 'examples/source-cases');
if (!existsSync(sourceCaseDir)) {
  fail('Missing examples/source-cases/');
} else {
  const count = readdirSync(sourceCaseDir).filter((name) => name.endsWith('.md')).length;
  if (count < 8) {
    fail(`examples/source-cases/ requires at least 8 markdown files, found ${count}`);
  }
}

const filledTemplateDir = join(root, 'examples/filled-templates');
if (!existsSync(filledTemplateDir)) {
  fail('Missing examples/filled-templates/');
} else {
  const count = readdirSync(filledTemplateDir).filter((name) => name.endsWith('.md')).length;
  if (count < 8) {
    fail(`examples/filled-templates/ requires at least 8 markdown files, found ${count}`);
  }
}

if (errors.length > 0) {
  console.error(`Source readiness validation failed with ${errors.length} issue(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log('Source readiness validation passed.');
console.log(`Modules with metadata: ${moduleDirs.length}`);
console.log(`Technique decision roles: ${techniqueFiles.length}`);
console.log(`Canonical templates: ${canonicalTemplates.length}`);
