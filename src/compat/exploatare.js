// Entry-ul bundle-ului modului Exploatare (dist/exploatare.js) — script clasic (IIFE), ca să
// meargă și pe file://. În pagini este încărcat după dist/registry.js și înaintea dist/shell.js,
// exact ca vechiul modes/exploatare.js.
//
// Toată logica stă în src/modes/exploatare.js. Aici se instalează bridge-ul temporar către numele
// globale pe care le folosesc încă src/core/*, tests/snapshot.js, handlerele inline din markup
// și harness-ul (../tools/harness).
import * as exploatare from '../modes/exploatare.js';

const mutable = exploatare.legacyMutable || {};

// Numele top-level din vechiul modes/exploatare.js (funcții, constante, obiecte) erau legături
// globale în scriptul clasic. Le expunem pe globalThis cu același nume. Proprietățile sunt
// writable/configurable intenționat, ca la core.js, ca înlocuirile din afară să fie respectate.
for (const [name, value] of Object.entries(exploatare)) {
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
// accesori get/set către legăturile reale din modul, ca citirile/scrierile din afară să ajungă
// exact la variabilele folosite de modul (aici: pendingOverrides).
for (const [name, accessor] of Object.entries(mutable)) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    enumerable: true,
    get: accessor.get,
    set: accessor.set
  });
}
