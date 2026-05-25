import { exists, finish, markdownFiles, registryArtifacts, runtimeRecords } from './runtime-normalization-common.mjs';

const errors = [];
const artifacts = registryArtifacts();
const runtime = runtimeRecords();
const templates = new Set(markdownFiles('templates').map((file) => file.replace(/\.md$/, '').toLowerCase()));

function slug(name) {
  return name.toLowerCase().replace(/ \/ /g, '-').replace(/[ /]+/g, '-');
}

const canonicalSourceArtifacts = [
  'Problem Frame',
  'Reality Map',
  'Workflow / Trigger / Tool Map',
  'Eval Design',
  'Evidence Contract',
  'Behavior Spec',
  'Architecture Fit',
  'Approval Matrix',
  'Failure Mode Review',
  'Context / Skill Hygiene Rules',
];

for (const artifact of canonicalSourceArtifacts) {
  const candidate = slug(artifact).replace('context-skill-hygiene-rules', 'context-skill-hygiene');
  if (!templates.has(candidate)) errors.push(`${artifact}: missing canonical template`);
}

for (const record of runtime) {
  if (record.representation === 'canonical_artifact') {
    if (!artifacts.has(record.name)) errors.push(`${record.name}: canonical runtime artifact not registered`);
    if (!templates.has(slug(record.name))) errors.push(`${record.name}: canonical runtime artifact needs template`);
  }
  if (record.representation === 'runtime_only_record' && record.template === 'yes' && !templates.has(slug(record.name))) {
    errors.push(`${record.name}: runtime-only record marked template required but template missing`);
  }
  if (record.representation === 'future_qa_artifact' && record.template === 'yes') {
    errors.push(`${record.name}: future QA artifact should not require template before QA layer`);
  }
}

if (!exists('runtime/FIELD_DEPENDENCY_MAP.md')) errors.push('Missing runtime/FIELD_DEPENDENCY_MAP.md');

finish(errors, 'Template coverage validation');

