// Entry-ul bundle-ului de shell (dist/shell.js) — script clasic (IIFE), ca să meargă și pe
// file://. În pagini poate fi încărcat după dist/domain.js / dist/versions.js și înaintea
// js/core.js: modulul src/core/ui/shell.js nu atinge DOM-ul și nu citește MODE/MANUALS/APP_MODES
// la import (doar la apelul buildHelpModal()/buildShell()).
//
// Bridge temporar către numele globale pe care le folosesc încă js/core.js, js/manual-*.js și
// paginile (manual.html citează HELP_TABS), până la etapa de event delegation/curățare.
// Allowlist-ul este explicit; nu se adaugă nume noi.
import * as shell from '../core/ui/shell.js';

// Funcțiile declarate în modul (scriptul clasic le expunea ca globale).
const LEGACY_FUNCTIONS = [
  'shellFill',
  'buildHelpModal',
  'buildShell'
];

for (const name of LEGACY_FUNCTIONS) {
  Object.defineProperty(globalThis, name, {
    value: shell[name],
    configurable: true,
    enumerable: true,
    writable: true
  });
}

// Constantele erau `const` lexicale în scriptul clasic; rămân legate de modul (non-scrivibile).
Object.defineProperty(globalThis, 'SHELL_PRE', {
  value: shell.SHELL_PRE,
  configurable: true,
  enumerable: false,
  writable: false
});
Object.defineProperty(globalThis, 'SHELL_POST', {
  value: shell.SHELL_POST,
  configurable: true,
  enumerable: false,
  writable: false
});
Object.defineProperty(globalThis, 'HELP_TABS', {
  value: shell.HELP_TABS,
  configurable: true,
  enumerable: false,
  writable: false
});
