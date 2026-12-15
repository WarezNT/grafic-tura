// Entry-ul bundle-ului de versiuni (dist/versions.js) — script clasic (IIFE), ca să meargă
// și pe file://. În pagini este încărcat după dist/domain.js și înaintea js/core.js.
//
// Modulul src/core/ui/versions.js nu citește starea sau funcțiile din nucleu la import (toate
// dependențele de tranziție sunt accesate la momentul apelului), deci entry-ul poate rula
// înaintea js/core.js. Aici se instalează doar bridge-ul temporar către numele globale pe care
// le folosesc încă js/core.js, modes/*.js, handlerele inline din shell/modalul de versiuni și
// harness-ul. Allowlist-ul este explicit; la etapa de event delegation/dispariție a bridge-ului
// se scot numele de handler.
import * as versions from '../core/ui/versions.js';

// Numele top-level din js/versions.js care trebuie să rămână vizibile ca globals. Sunt toate
// funcțiile declarate acolo (folosite deja de core/mode/handlere/teste sau păstrate ca suprafață
// compatibilă până la curățare) — niciun nume nou nu este adăugat.
const LEGACY_FUNCTIONS = [
  'versionsSetSkipAuto',
  'versionSanitizeConsemn',
  'versionSanitizeExtraHours',
  'versionSanitizeMonthFlags',
  'versionDataSnapshot',
  'versionSanitizeData',
  'sanitizeVersionsGeneric',
  'sanitizeVersionsState',
  'versionsHasData',
  'nextVersionSeq',
  'uniqueVersionId',
  'pruneVersions',
  'saveVersion',
  'versionAutoSnapshot',
  'versionMonthData',
  'versionCurrentMonthData',
  'versionDiff',
  'versionStatusLabel',
  'renderVersionStatus',
  'ensureVersionsModal',
  'openVersionsModal',
  'closeVersionsModal',
  'renderVersionsModal',
  'compareVersion',
  'toggleVersionEdit',
  'saveVersionMeta',
  'publishVersion',
  'restoreVersion',
  'deleteVersion',
  'saveCurrentVersion',
  'versionInfoForMonth',
  'versionSuffix'
];

for (const name of LEGACY_FUNCTIONS) {
  Object.defineProperty(globalThis, name, {
    value: versions[name],
    configurable: true,
    enumerable: true,
    writable: true
  });
}

// Constantele erau `const` lexicale în scriptul clasic; rămân legate de modul (non-scrivibile).
Object.defineProperty(globalThis, 'VERSIONS_MAX_AUTO_TOTAL', {
  value: versions.VERSIONS_MAX_AUTO_TOTAL,
  configurable: true,
  enumerable: false,
  writable: false
});
Object.defineProperty(globalThis, 'VERSION_ACTION_LABELS', {
  value: versions.VERSION_ACTION_LABELS,
  configurable: true,
  enumerable: false,
  writable: false
});

// Variable mutabilă: era `let versionsSkipAuto` lexical; accesul din afară (dacă există) trece
// prin accessorii modulului, ca citirea/scrierea să ajungă la aceeași implementare.
Object.defineProperty(globalThis, 'versionsSkipAuto', {
  configurable: true,
  enumerable: true,
  get: versions.getVersionsSkipAuto,
  set: versions.setVersionsSkipAuto
});
