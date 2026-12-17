// Entry-ul bundle-ului modului DEDL (dist/dedl.js) — script clasic (IIFE), ca să meargă și pe
// file://. În dedl.html este încărcat după dist/registry-dedl.js și înaintea dist/shell.js,
// dist/domain.js, dist/versions.js și dist/core.js (aceeași poziție ca vechiul modes/dedl.js).
//
// Toată logica stă în src/modes/dedl.js (modul ES). Fișierul de mod nu apelează funcții din
// nucleu la import (doar la evenimente), deci bundle-ul poate rula înaintea dist/core.js.
// Aici se instalează bridge-ul temporar către numele globale folosite încă de core, shell,
// versiuni, tests/snapshot.js și harness-ul (../tools/harness). Allowlist-ul este explicit:
// toate declarațiile top-level din modul, mai puțin `_dedlHolidayCache` (rămâne internă).
import * as dedl from '../modes/dedl.js';

// Funcțiile declarate top-level erau, în scriptul clasic, legături globale (proprietăți ale
// window). Le expunem pe globalThis cu același nume. Proprietățile sunt writable/configurable
// intenționat: harness-ul și handler-ele din markup le accesează ca globale.
const LEGACY_FUNCTIONS = [
  'dedlShiftTip',
  'dedlConsemnTip',
  'nextDateKeyOf',
  'nextDayIsT4',
  't1HasNightWith',
  't1NightCredit',
  't1NightAdjust',
  'prevDateKeyOf',
  'getConsemn',
  'setConsemn',
  'extraHoursFor',
  'setExtraHours',
  'holidaySetFor',
  'isWeekendKey',
  'isHolidayKey',
  'shiftPartList',
  'consemnScore',
  'consemnMaskScore',
  'consemnAllowedMasks',
  'consemnMonthStats',
  'workedHoursOnDay',
  'nightHoursOnDay',
  'specialHours',
  'specialHoursYear',
  'hoursToDate',
  'shiftCountToDate',
  'consemnHoursToDate',
  'assignConsemnDay',
  'onConsemnChange',
  'ytdNormYear',
  'ytdTotals',
  'cycleLength',
  'avgHoursPerDay',
  'defaultState',
  'migrateState',
  'weekendHolidayShifts',
  'weekendHolidayHoursToDate',
  'dedlCycleAllowed',
  'assignDedlCycle',
  'assignDedlShifts',
  'assignDispecerShifts',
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
  'looksLikeOtherModule',
  'orgLabel',
  'orgOn',
  'orgSubtitle',
  'orgSignatures',
  'orgFieldToggled'
];

for (const name of LEGACY_FUNCTIONS) {
  Object.defineProperty(globalThis, name, {
    value: dedl[name],
    configurable: true,
    enumerable: true,
    writable: true
  });
}

// Constantele erau `const` lexicale în scriptul clasic; rămân legate de modul (non-scrivibile).
// Nu sunt enumerabile, ca să nu schimbe suprafața window-ului față de scriptul clasic.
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
  'CONS_NAMES',
  'CONS_HOURS',
  'CONS_SPAN',
  'CONS_SPILL_H',
  'SHIFT_PARTS',
  'CONS_PARTS',
  'NIGHT_PARTS',
  'T4_SPILL_TIP',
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
    value: dedl[name],
    configurable: true,
    enumerable: false,
    writable: false
  });
}
