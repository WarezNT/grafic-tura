// Teste unitare pentru src/core/domain/validation.js (node:test, fără DOM).
// Se rulează din rădăcina proiectului: node --test tests/unit/validation.test.mjs

import test from 'node:test';
import assert from 'node:assert/strict';

import { dateKey, daysInMonth } from '../../src/core/domain/dates.js';
import {
  sanitizeEmployees,
  coerceShiftValue,
  invalidImportMessage,
  sanitizeSchedule,
  sanitizePinned,
  monthFullyFilled,
  inferGeneratedMonths,
  sanitizeGeneratedMonths,
  sanitizeConsemn,
  sanitizeExtraHours,
  sanitizeMonthFlags,
  sanitizeVersionData,
  sanitizeVersionsGeneric,
  sanitizeVersionsState
} from '../../src/core/domain/validation.js';

// Dependențele unui mod ipotetic: 0..10 valori de tură, ture „de lucru” 1..4,
// CO/CM (5,6) păstrate la curățare, parser tolerant ca la DEDL.
const baseDeps = {
  maxShiftValue: 10,
  parseShiftValue(raw) {
    if (typeof raw !== 'string') return null;
    const s = raw.trim().toUpperCase();
    if (s === 'L' || s === '') return 0;
    if (/^\d+$/.test(s)) return Number(s);
    if (/^T[1-9]$/.test(s)) return Number(s.slice(1));
    return null;
  },
  isWorkShift: v => [1, 2, 3, 4].includes(v),
  keepOnClear: [5, 6]
};

test('sanitizeEmployees: id-uri ostile/duplicate normalizate, nume tăiat, intrarea neatinsă', () => {
  const longName = 'x'.repeat(150);
  const input = [
    { id: '0" onmouseover="alert(1)', name: 'ostil' },
    { id: 2, name: 'Doi' },
    { id: 2, name: 'Doi duplicat' },
    { id: -5, name: 'Negativ' },
    { id: '7', name: 12345 },
    { id: 1.5, name: longName },
    { id: 3, name: 0 },
    null,
    'text',
    []
  ];

  const out = sanitizeEmployees(input, baseDeps);

  assert.equal(out.length, 7);
  assert.deepEqual(out.map(e => e.id), [8, 2, 9, 10, 7, 11, 3]);
  assert.ok(out.every(e => Number.isInteger(e.id) && e.id > 0));
  assert.equal(new Set(out.map(e => e.id)).size, out.length);
  assert.equal(out[0].name, 'ostil');
  assert.equal(out[2].name, 'Doi duplicat');
  assert.equal(out[4].name, '12345');
  assert.equal(out[5].name.length, 120);
  assert.equal(out[6].name, '0');

  // funcția e pură: nu mută obiectele primite
  assert.equal(input[0].id, '0" onmouseover="alert(1)');
  assert.equal(input[5].name.length, 150);
});

test('sanitizeEmployees: normalizeEmployee injectat; erorile normalizatorului nu pierd angajatul', () => {
  const input = [{ id: 1, name: 'A' }, { id: '1', name: 'B' }];
  const calls = [];
  const out = sanitizeEmployees(input, {
    ...baseDeps,
    normalizeEmployee(e) { calls.push(e); e.category = 'urban'; }
  });

  assert.equal(out.length, 2);
  assert.equal(out[0].id, 1);
  assert.equal(out[1].id, 2);
  assert.ok(out.every(e => e.category === 'urban'));
  assert.equal(calls.length, 2);
  assert.equal(input[0].category, undefined);

  const warnings = [];
  const out2 = sanitizeEmployees([{ id: 4, name: 'C' }], {
    ...baseDeps,
    normalizeEmployee: () => { throw new Error('boom'); },
    warn: (...args) => warnings.push(args)
  });
  assert.equal(out2.length, 1);
  assert.equal(out2[0].id, 4);
  assert.equal(out2[0].name, 'C');
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0][0], 'normalizeEmployee:');
});

test('coerceShiftValue: interval numeric + parser injectat doar pentru string-uri', () => {
  assert.equal(coerceShiftValue(0, 3, baseDeps), 0);
  assert.equal(coerceShiftValue(3, 3, baseDeps), 3);
  assert.equal(coerceShiftValue(4, 3, baseDeps), null);
  assert.equal(coerceShiftValue(-1, 3, baseDeps), null);
  assert.equal(coerceShiftValue(1.5, 3, baseDeps), null);
  assert.equal(coerceShiftValue('T1', 3, baseDeps), 1);
  assert.equal(coerceShiftValue('bad', 3, baseDeps), null);
  // fără parser, string-urile nu sunt acceptate
  assert.equal(coerceShiftValue('2', 3, {}), null);
  // parserul poate întoarce și o valoare în afara intervalului -> respinsă
  assert.equal(coerceShiftValue('T9', 3, baseDeps), null);
});

test('invalidImportMessage: singular/plural', () => {
  assert.equal(invalidImportMessage(1), '1 valoare/cod invalid a fost ignorat.');
  assert.equal(invalidImportMessage(3), '3 valori/coduri invalide au fost ignorate.');
});

test('sanitizeSchedule: date/valori invalide aruncate și numărate, ziua goală validă păstrată', () => {
  const schedule = {
    '2026-01-05': { '1': 0, '2': '2', '3': 'T1', '4': 99, '5': 'bad', '6': null, '7': true, '8': 2.5 },
    '2026-02-30': { '1': 1 },
    '2026-01-06': null,
    'not-a-date': { '1': 1 },
    '2026-01-07': {},
    '2026-01-08': { '1': 'T1', '2': -1, '3': 4 },
    '2026-01-09': []
  };
  const deps = { ...baseDeps, maxShiftValue: 3 };
  const { schedule: clean, dropped } = sanitizeSchedule(schedule, deps);

  assert.deepEqual(clean, {
    '2026-01-05': { '1': 0, '2': 2, '3': 1 },
    '2026-01-07': {},
    '2026-01-08': { '1': 1 }
  });
  assert.equal(dropped, 11);
  assert.equal(schedule['2026-01-05']['4'], 99);
  assert.equal(schedule['2026-01-05']['5'], 'bad');

  // Structuri complet invalide: nimic aruncat (nu există chei de numărat).
  assert.deepEqual(sanitizeSchedule(null, deps), { schedule: {}, dropped: 0 });
  assert.deepEqual(sanitizeSchedule([], deps), { schedule: {}, dropped: 0 });
});

test('sanitizePinned: păstrează doar ture de lucru integer, în interval, nu din keepOnClear', () => {
  const deps = { ...baseDeps, isWorkShift: v => [1, 2, 3, 4, 5].includes(v), keepOnClear: [5, 6] };
  const pinned = {
    '2026-01-05': { '1': 3, '2': 5, '3': 0, '4': 11, '5': '2', '6': 1.5, '7': 4 },
    '2026-02-30': { '1': 1 },
    '2026-01-06': [],
    '2026-01-07': {},
    '2026-01-08': { '1': 7 }
  };

  assert.deepEqual(sanitizePinned(pinned, deps), {
    '2026-01-05': { '1': 3, '7': 4 }
  });
  assert.deepEqual(sanitizePinned(null, deps), {});
  assert.deepEqual(sanitizePinned([], deps), {});
});

function fillMonth(state, year, month) {
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const day = {};
    for (const e of state.employees) day[String(e.id)] = 1;
    state.schedule[dateKey(year, month, d)] = day;
  }
}

test('monthFullyFilled / inferGeneratedMonths / sanitizeGeneratedMonths', () => {
  const state = {
    employees: [{ id: 1 }, { id: 2 }],
    schedule: {}
  };
  fillMonth(state, 2026, 1);
  fillMonth(state, 2026, 3);
  state.schedule['2026-02-01'] = { '1': 1, '2': 1 };   // februarie doar parțial

  assert.equal(monthFullyFilled(state, 2026, 1), true);
  assert.equal(monthFullyFilled(state, 2026, 2), false);
  assert.equal(monthFullyFilled({ employees: [], schedule: {} }, 2026, 1), false);

  assert.deepEqual(inferGeneratedMonths(state), { '2026-01': true, '2026-03': true });

  const flags = {
    '2026-01': true,
    '2026-02': true,    // păstrat: are date în schedule (marcaj autoritativ)
    '2026-04': true,    // fără date -> eliminat
    '2026-05': false,
    '2026-1': true,     // format invalid
    'bad': true
  };
  assert.deepEqual(sanitizeGeneratedMonths(flags, state), {
    '2026-01': true,
    '2026-02': true,
    '2026-03': true      // dedus din graficul plin, deși lipsea din marcaje
  });
});

test('sanitizeExtraHours: doar valori finite pozitive, rotunjite la 0,1; chei de lună valide', () => {
  const raw = {
    '2026-01': { '1': '2,5', '2': 0, '3': -3, '4': 'abc', '5': 'Infinity', '6': null, '7': '2.25', '8': true },
    '2026-02': { '1': '0' },
    '2026-13': { '1': 5 },
    '2026-1': { '1': 5 },
    'bad': { '1': 5 }
  };

  assert.deepEqual(sanitizeExtraHours(raw), {
    '2026-01': { '1': 2.5, '7': 2.3 }
  });
  assert.deepEqual(sanitizeExtraHours(null), {});
  assert.deepEqual(sanitizeExtraHours([]), {});
});

test('sanitizeConsemn: doar integer 0..7 pe date valide', () => {
  const raw = {
    '2026-01-05': { '1': 2, '2': 0, '3': 7, '4': 8, '5': -1, '6': '2', '7': 1.5 },
    '2026-02-30': { '1': 1 },
    '2026-01-06': null,
    'bad': { '1': 1 }
  };

  assert.deepEqual(sanitizeConsemn(raw), {
    '2026-01-05': { '1': 2, '2': 0, '3': 7 }
  });
});

test('sanitizeMonthFlags: doar chei YYYY-MM cu valoare truthy', () => {
  assert.deepEqual(sanitizeMonthFlags({
    '2026-01': true,
    '2026-02': 1,
    '2026-03': false,
    '2026-04': 'x',
    '2026-1': true,
    'bad': true
  }), {
    '2026-01': true,
    '2026-02': true,
    '2026-04': true
  });
});

test('sanitizeVersionData: curăță schedule/pinned/marcaje și păstrează cheile consemn/extraHours doar dacă există', () => {
  const clean = sanitizeVersionData({
    schedule: { '2026-01-05': { '1': 1, '2': 99 }, '2026-02-30': { '1': 1 } },
    pinned: { '2026-01-05': { '1': 1, '2': 5 } },
    generatedMonths: { '2026-01': true, 'bad': true }
  }, baseDeps);

  assert.deepEqual(clean, {
    schedule: { '2026-01-05': { '1': 1 } },
    pinned: { '2026-01-05': { '1': 1 } },
    generatedMonths: { '2026-01': true }
  });
  assert.equal('consemn' in clean, false);
  assert.equal('extraHours' in clean, false);
});

test('sanitizeVersionsState: ID-uri ostile regenerate, duplicate unice, finalVersions remapat', () => {
  const hostile = '<img src=x onerror=alert(1)>';
  const raw = {
    versions: [
      {
        id: hostile,
        month: '2026-01',
        seq: 2,
        status: 'final',
        label: 'Final',
        note: 'notă',
        createdAt: '2026-01-10T00:00:00.000Z',
        data: {
          schedule: { '2026-01-05': { '1': 1, '2': 99 }, '2026-02-30': { '1': 1 } },
          pinned: { '2026-01-05': { '1': 1, '2': 5 } },
          generatedMonths: { '2026-01': true },
          consemn: { '2026-01-05': { '1': 2, '2': 9 } },
          extraHours: { '2026-01': { '1': '2,5', '2': '-1' } }
        }
      },
      { id: '2026-01-v2', month: '2026-01', seq: 2, status: 'draft', createdAt: '2026-01-11T00:00:00.000Z', data: {} },
      { id: 'id-bun', month: '2026-02', seq: 'x', status: 'necunoscut', createdAt: '2026-01-12T00:00:00.000Z', data: {} },
      { id: 'luna-invalida', month: '2026-1', seq: 1, data: {} },
      null,
      'text'
    ],
    finalVersions: { '2026-01': hostile, '2026-02': 'id-bun', '2026-03': 'lipsa' }
  };
  const deps = { ...baseDeps, random: () => 0.5 };

  const out = sanitizeVersionsState(raw, deps);

  assert.equal(out.versions.length, 3);
  assert.equal(out.versions[0].id, '2026-01-v2');
  assert.equal(out.versions[0].status, 'final');
  assert.equal(out.versions[1].id, '2026-01-v2-i');
  assert.notEqual(out.versions[0].id, out.versions[1].id);
  assert.equal(out.versions[2].id, 'id-bun');
  assert.equal(out.versions[2].status, 'draft');
  assert.equal(out.versions[2].seq, 3);

  assert.deepEqual(out.versions[0].data, {
    schedule: { '2026-01-05': { '1': 1 } },
    pinned: { '2026-01-05': { '1': 1 } },
    generatedMonths: { '2026-01': true },
    consemn: { '2026-01-05': { '1': 2 } },
    extraHours: { '2026-01': { '1': 2.5 } }
  });

  assert.deepEqual(out.finalVersions, {
    '2026-01': '2026-01-v2',
    '2026-02': 'id-bun'
  });

  // intrarea nu e modificată
  assert.equal(raw.versions[0].id, hostile);
  assert.equal(raw.finalVersions['2026-01'], hostile);
});

test('sanitizeVersionsGeneric: idMap primește primul id vechi -> id regenerat', () => {
  const idMap = new Map();
  const hostile = 'x" onclick="boom()';
  const versions = sanitizeVersionsGeneric([
    { id: hostile, month: '2026-01', seq: 4, createdAt: '2026-01-01T00:00:00.000Z', data: {} },
    { id: hostile, month: '2026-01', seq: 4, createdAt: '2026-01-02T00:00:00.000Z', data: {} }
  ], idMap, { ...baseDeps, random: () => 0.5 });

  assert.equal(versions.length, 2);
  assert.equal(versions[0].id, '2026-01-v4');
  assert.equal(versions[1].id, '2026-01-v4-i');
  assert.equal(idMap.get(hostile), '2026-01-v4');
  assert.equal(idMap.size, 1);
});

test('sanitizeVersionsState: versiuni/finalVersions invalide se curăță la gol', () => {
  assert.deepEqual(sanitizeVersionsState({ versions: 'x', finalVersions: [] }, baseDeps), {
    versions: [],
    finalVersions: {}
  });
  assert.deepEqual(sanitizeVersionsState({ versions: [], finalVersions: null }, baseDeps), {
    versions: [],
    finalVersions: {}
  });
});

test('sanitizeExtraHours: filtrează opțional după id-urile angajaților (DEDL)', () => {
  const raw = { '2026-12': { 1: '2,5', 99: 7, 2: 0, 3: 'x' } };
  assert.deepEqual(sanitizeExtraHours(raw), { '2026-12': { 1: 2.5, 99: 7 } });
  assert.deepEqual(sanitizeExtraHours(raw, new Set(['1', '2'])), { '2026-12': { 1: 2.5 } });
  assert.deepEqual(sanitizeExtraHours(raw, new Set()), {});
  assert.deepEqual(sanitizeExtraHours(null, new Set(['1'])), {});
});
