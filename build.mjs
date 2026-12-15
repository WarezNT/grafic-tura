// build.mjs — build static, fără server: fiecare entry din src/entries/ devine un bundle clasic
// (IIFE) în dist/. Bundle-urile folosesc script clasic intenționat, ca paginile să meargă și din
// file:// (modulele ES native nu pot fi importate de pe file:// în Chrome).
//
//   node build.mjs
//
// Nu folosim API-ul JS al esbuild (care pornește binarul cu pipe-uri); executăm binarul direct
// cu stdio moștenit, ca build-ul să meargă și în medii cu restricții pe pipe-uri.

import { spawnSync } from 'node:child_process';
import { readdirSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

function findEsbuildBinary() {
  if (process.env.ESBUILD_BINARY_PATH && existsSync(process.env.ESBUILD_BINARY_PATH)) {
    return process.env.ESBUILD_BINARY_PATH;
  }
  const map = {
    'win32-x64': '@esbuild/win32-x64/esbuild.exe',
    'win32-arm64': '@esbuild/win32-arm64/esbuild.exe',
    'linux-x64': '@esbuild/linux-x64/bin/esbuild',
    'linux-arm64': '@esbuild/linux-arm64/bin/esbuild',
    'darwin-x64': '@esbuild/darwin-x64/bin/esbuild',
    'darwin-arm64': '@esbuild/darwin-arm64/bin/esbuild'
  };
  const pkg = map[`${process.platform}-${process.arch}`];
  if (!pkg) throw new Error(`Platformă neacceptată pentru esbuild: ${process.platform}-${process.arch}`);
  // pachetul opțional e instalat lângă esbuild; require.resolve pe fișierul binar nu merge
  // pentru toate platformele, deci calculăm calea din package.json-ul părinte.
  const esbuildDir = dirname(require.resolve('esbuild/package.json'));
  const bin = resolve(esbuildDir, '..', pkg);
  if (!existsSync(bin)) {
    throw new Error(`Nu găsesc binarul esbuild (${bin}). Rulează \`npm install\`.`);
  }
  return bin;
}

const entriesDir = join(ROOT, 'src', 'entries');
if (!existsSync(entriesDir)) {
  console.error('Nu există src/entries/. Creează entry-urile aplicației.');
  process.exit(1);
}
const allEntries = readdirSync(entriesDir).filter(f => f.endsWith('.js')).sort();
// Opțional: `node build.mjs domain versions` construiește doar entry-urile numite.
// Fără argumente se construiesc toate (comportamentul folosit de `npm run build`).
const requested = process.argv.slice(2).map(a => a.replace(/^src\/entries\//, '').replace(/\.js$/, ''));
const entries = requested.length
  ? allEntries.filter(f => requested.includes(f.replace(/\.js$/, '')))
  : allEntries;
if (!entries.length) {
  console.error(requested.length
    ? `Nu găsesc entry-urile cerute: ${requested.join(', ')}`
    : 'src/entries/ nu conține niciun entry .js.');
  process.exit(1);
}

const outDir = join(ROOT, 'dist');
mkdirSync(outDir, { recursive: true });
const bin = findEsbuildBinary();
let failed = 0;
for (const file of entries) {
  const entry = join(entriesDir, file);
  const name = file.replace(/\.js$/, '');
  const outfile = join(outDir, `${name}.js`);
  console.log(`build ${file} -> dist/${name}.js`);
  const r = spawnSync(bin, [
    entry,
    '--bundle',
    '--format=iife',
    '--target=es2020',
    '--charset=utf8',
    `--outfile=${outfile}`,
    '--log-level=warning'
  ], { cwd: ROOT, stdio: 'inherit' });
  if (r.error) {
    console.error(r.error.message);
    failed++;
  } else if (r.status !== 0) {
    failed++;
  }
}
if (failed) {
  console.error(`Build eșuat (${failed} entry-uri).`);
  process.exit(1);
}
console.log(`OK — ${entries.length} bundle-uri scrise în dist/.`);
