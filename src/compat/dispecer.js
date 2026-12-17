// Entry-ul bundle-ului modului Dispecer (dist/dispecer.js) — script clasic (IIFE), ca să meargă
// și pe file://. În dispecer.html este încărcat după dist/registry.js și înaintea dist/shell.js,
// dist/domain.js, dist/versions.js și dist/core.js: modulul nu citește starea sau funcțiile din
// nucleu la import (toate dependențele de tranziție sunt accesate la momentul apelului), deci
// entry-ul poate rula înaintea lor.
//
// Bridge temporar către numele globale pe care le folosesc încă js/core.js (dist/core.js),
// dist/shell.js, dist/versions.js, handlerele inline din markup, tests/snapshot.js și harness-ul
// (../tools/harness). Allowlist-ul este explicit; nu se adaugă nume noi.
import * as dispecer from '../modes/dispecer.js';

// Funcțiile declarate în mod (scriptul clasic le expunea ca proprietăți pe window, deci
// scriibile/configurabile). Ordinea și numele sunt exact cele declarate top-level în mod.
const LEGACY_FUNCTIONS = [
  'prevDayIsT4',
  't4SplitAdjust',
  'ytdNormYear',
  'ytdTotals',
  'cycleLength',
  'avgHoursPerDay',
  'defaultState',
  'migrateState',
  'weekendHolidayShifts',
  'assignDispecerShifts',
  'monthWeekends',
  'isWorkedDay',
  'hasFreeWeekend',
  'weekendUnsafe',
  'restBetween',
  'holidayShiftsYear',
  'dayContext',
  'rebalanceCoverage',
  'coverageGaps',
  'duplicateShifts',
  'restGaps',
  'renderGapList',
  'monthComplete',
  'generateSixMonths',
  'generateSixMonthsAsync',
  'looksLikeExploatare',
  'orgLabel',
  'orgOn',
  'orgSubtitle',
  'orgSignatures',
  'orgFieldToggled'
];

for (const name of LEGACY_FUNCTIONS) {
  Object.defineProperty(globalThis, name, {
    value: dispecer[name],
    configurable: true,
    enumerable: true,
    writable: true
  });
}

// Constantele erau `const` lexicale în scriptul clasic; rămân legate de modul (non-scriibile,
// necatalogate pe window). `hasT4` era tot `const` (funcție-săgeată), deci are același regim.
const LEGACY_CONSTANTS = [
  'STORAGE_KEY',
  'VERSION_KEY',
  'ORG_KEY',
  'APP_VERSION',
  'DB_NAME',
  'MODE',
  'CHANGELOG',
  'SHIFT_NAMES',
  'SHIFT_HOURS',
  'T4_SPILL_H',
  'T4_SPILL_TIP',
  'hasT4',
  'WEEKEND_HIDE',
  'MIN_CYCLE_LEN',
  'MIN_DAYOFF_LEN',
  'NORM_H_PER_DAY',
  'BLOCK_NEXT',
  'BLOCK_REMAINING',
  'BLOCK_HOURS',
  'COVER_SLOTS',
  'SLOT_VALUES',
  'SLOT_LABELS',
  'SHIFT_SPAN',
  'MIN_REST_H',
  'MAX_CONSEC_DAYS',
  'ORG_FIELDS',
  'ORG_DEFAULT_ENTITY'
];

for (const name of LEGACY_CONSTANTS) {
  Object.defineProperty(globalThis, name, {
    value: dispecer[name],
    configurable: true,
    enumerable: false,
    writable: false
  });
}
