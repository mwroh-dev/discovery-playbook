import { fail, finish, jsonl, modes, pathExists, read } from './mode-router-validation-common.mjs';

const errors = [];
const requiredFields = ['id', 'seed_type', 'applies_to', 'input_pattern', 'positive_signals', 'negative_signals', 'suggested_mode', 'suggested_depth', 'required_artifacts', 'common_misroute', 'notes'];
const requiredFiles = ['seeds/SEED_SCHEMA.md', 'seeds/utterance-seeds.jsonl', 'seeds/entry-signal-seeds.md', 'seeds/negative-signal-seeds.md', 'seeds/artifact-seeds.md', 'seeds/question-seeds.md', 'seeds/transition-seeds.md'];

for (const file of requiredFiles) {
  if (!pathExists(file)) fail(errors, `Missing seed file: ${file}`);
}

const counts = Object.fromEntries(modes.map((mode) => [mode, 0]));
if (pathExists('seeds/utterance-seeds.jsonl')) {
  for (const seed of jsonl('seeds/utterance-seeds.jsonl')) {
    for (const field of requiredFields) {
      if (!(field in seed)) fail(errors, `utterance seed ${seed.id ?? '(missing id)'} missing field ${field}`);
    }
    if (!modes.includes(seed.suggested_mode)) fail(errors, `utterance seed ${seed.id}: unknown suggested_mode ${seed.suggested_mode}`);
    if (seed.seed_type === 'utterance_seed' && counts[seed.suggested_mode] !== undefined) counts[seed.suggested_mode] += 1;
  }
}

for (const mode of modes) {
  if (counts[mode] < 8) fail(errors, `${mode}: requires at least 8 utterance seeds, found ${counts[mode]}`);
}

if (pathExists('seeds/negative-signal-seeds.md')) {
  const text = read('seeds/negative-signal-seeds.md');
  for (const mode of modes) {
    const count = (text.match(new RegExp(`mode_id: ${mode} \\| negative_signal:`, 'g')) ?? []).length;
    if (count < 3) fail(errors, `${mode}: requires at least 3 negative signal seeds, found ${count}`);
  }
}

const entrySignals = pathExists('seeds/entry-signal-seeds.md') ? read('seeds/entry-signal-seeds.md') : '';
const conflictCount = (entrySignals.match(/conflict_seed:/g) ?? []).length;
if (conflictCount < 5) fail(errors, `requires at least 5 conflict-oriented seeds, found ${conflictCount}`);

finish(errors, 'Seed validation passed.');
