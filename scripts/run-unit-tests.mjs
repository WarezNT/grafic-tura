// Rulează toate testele unitare din tests/unit/ într-un singur proces Node.
// (Fără `node --test`, ca să nu depindem de procese-copil cu pipe-uri; testele folosesc node:test.)
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = join(process.cwd(), 'tests', 'unit');
const files = readdirSync(dir).filter(f => f.endsWith('.test.mjs')).sort();
if (!files.length) {
  console.error('Nu există teste în tests/unit/.');
  process.exit(1);
}
for (const file of files) {
  await import(pathToFileURL(join(dir, file)).href);
}
