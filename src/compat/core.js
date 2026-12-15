// Entry-ul bundle-ului nucleului comun (dist/core.js) — script clasic (IIFE), ca să meargă
// și pe file://. În pagini este încărcat după dist/domain.js și dist/versions.js și înaintea
// scriptului inline al paginii.
//
// Toată logica stă în src/core/app-core.js. Aici se instalează bridge-ul temporar către numele
// globale pe care le folosesc încă js/shell.js, js/manual-*.js, modes/*.js, handlerele inline din
// markup, tests/snapshot.js și harness-ul (../tools/harness).
import * as core from '../core/app-core.js';

// Funcțiile și constantele de top-level erau, în scriptul clasic, legături globale (funcțiile
// chiar proprietăți ale window). Le expunem pe globalThis cu același nume. Proprietățile sunt
// writable/configurable intenționat: harness-ul suprascrie saveState/saveStateSoon/flushSave/
// dbGet/dbPut, tests/snapshot.js și verify-*.mjs suprascriu saveFileWithPicker, iar
// modes/exploatare.js înlocuiește temporar saveState în timpul analizei modurilor. app-core.js
// apelează aceste funcții prin globalThis tocmai ca înlocuirile din afară să fie respectate.
const mutable = core.legacyMutable || {};
for (const [name, value] of Object.entries(core)) {
  if (name === 'legacyMutable') continue;
  if (Object.prototype.hasOwnProperty.call(mutable, name)) continue;
  Object.defineProperty(globalThis, name, {
    value,
    configurable: true,
    enumerable: true,
    writable: true
  });
}

// Variabilele mutabile de top-level (au fost `let` lexicale globale) NU se copiază: se expun
// accesori get/set către legăturile reale din modul, ca scrierile din afară (ex.
// summaryCardsOpen/summaryTableOpen/summaryYearOpen/legendOpen și modalEmpId în
// tests/snapshot.js) să ajungă exact la variabilele citite de modul. stateLoadCorrupted este
// citit de harness (inject.js); restul sunt expuse pentru aceeași suprafață compatibilă.
for (const [name, accessor] of Object.entries(mutable)) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    enumerable: true,
    get: accessor.get,
    set: accessor.set
  });
}
