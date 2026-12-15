// Rulează suita headless jsdom din ../tools/harness (necomisă în proiect).
// Poate fi suprascrisă cu variabila de mediu GRAFIC_HARNESS.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
function findHarness() {
  if (process.env.GRAFIC_HARNESS) return resolve(process.env.GRAFIC_HARNESS);
  for (const p of ['../tools/harness', '../Tools/harness', '../tools/Harness', '../Tools/Harness']) {
    const full = resolve(ROOT, p);
    if (existsSync(join(full, 'probe.mjs'))) return full;
  }
  return null;
}
const harness = findHarness();
if (!harness) {
  console.error('Nu găsesc harness-ul headless (probe.mjs). Setează GRAFIC_HARNESS=calea/către/harness.');
  process.exit(1);
}

const commands = [
  ['probe.mjs'],
  ['matrix.mjs'],
  ['matrix.mjs', '--dispecer'],
  ['year.mjs', '--dispecer', '7'],
  ['year.mjs', '--exploatare', '5', '--mode=rotation5'],
  ['audit-disp.mjs', '7'],
  ['norma.mjs'],
  ['check-7.mjs'],
  ['verify-state.mjs'],
  ['verify-manual.mjs'],
  ['verify-shell-stability.mjs'],
  ['verify-pins.mjs'],
  ['verify-semesters.mjs'],
  ['verify-import-fix.mjs'],
  ['verify-org.mjs'],
  ['verify-quality.mjs'],
  ['verify-dedl.mjs'],
  ['verify-delegation.mjs'],
  ['verify-theme.mjs'],
  ['make-baseline.mjs', '--verify']
];

let failed = 0;
for (const args of commands) {
  console.log(`\n===== node ${args.join(' ')} =====`);
  const r = spawnSync(process.execPath, args, { cwd: harness, stdio: 'inherit' });
  if (r.error) { console.error(r.error.message); failed++; }
  else if (r.status !== 0) { console.error(`EȘEC: ${args.join(' ')} (exit ${r.status})`); failed++; }
}
if (failed) {
  console.error(`\n${failed} comandă/comenzi au eșuat.`);
  process.exit(1);
}
console.log('\nOK — toate testele headless au trecut.');
