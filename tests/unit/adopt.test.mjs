// Teste unitare pentru src/core/state/adopt.js (node:test, fără DOM).
// Se rulează din rădăcina proiectului: node tests/unit/adopt.test.mjs

import test from 'node:test';
import assert from 'node:assert/strict';

import { dateKey, daysInMonth } from '../../src/core/domain/dates.js';
import {
  adoptState,
  syncLastEmployeeId,
  pruneEmployeeMaps,
  nextEmployeeId
} from '../../src/core/state/adopt.js';

// Dependențele unui mod ipotetic: valori 0..10, ture de lucru 1..4, CO/CM (5,6)
// păstrate la curățare, parser tolerant de coduri scrise cu litere.
function makeDeps(overrides = {}) {
  return {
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
    keepOnClear: [5, 6],
    migrateState() {},
    ...overrides
  };
}

// ── Angajați / lastEmployeeId ───────────────────────────────────────────────

test('adoptState: id-uri invalide/duplicate normalizate, lastEmployeeId setat (inclusiv max din versiuni)', () => {
  const s = {
    employees: [
      { id: '0" onmouseover="alert(1)', name: 'Ostil' },
      { id: 2, name: 'Doi' },
      { id: 2, name: 'Doi duplicat' },
      { id: -5, name: 'Negativ' },
      { id: '7', name: 'Șapte' }
    ],
    lastEmployeeId: 1,
    schedule: {},
    pinned: {},
    versions: [{
      id: '2026-01-v1',
      month: '2026-01',
      seq: 1,
      status: 'draft',
      label: '',
      note: '',
      createdAt: '2026-01-01T00:00:00.000Z',
      data: {
        schedule: { '2026-01-05': { '25': 1 } },
        pinned: {},
        consemn: {},
        extraHours: {}
      }
    }],
    finalVersions: { '2026-01': '2026-01-v1' }
  };

  adoptState(s, makeDeps());

  assert.deepEqual(s.employees.map(e => e.id), [8, 2, 9, 10, 7]);
  assert.ok(s.employees.every(e => Number.isInteger(e.id) && e.id > 0));
  assert.equal(new Set(s.employees.map(e => e.id)).size, s.employees.length);
  assert.equal(s.employees[0].name, 'Ostil');
  // Max-ul din versiuni (25) contează chiar dacă niciun angajat nu are id-ul 25.
  assert.equal(s.lastEmployeeId, 25);
});

test('syncLastEmployeeId: scanează schedule/pinned/consemn/extraHours și versiunile, păstrează maximul existent', () => {
  const s = {
    employees: [{ id: 3 }],
    lastEmployeeId: 5,
    schedule: { '2026-01-01': { '7': 1 } },
    pinned: { '2026-01-02': { '11': 2 } },
    consemn: { '2026-01-03': { '13': 3 } },
    extraHours: { '2026-01': { '17': 2 } },
    versions: [{
      data: {
        schedule: { '2026-01-01': { '19': 1 } },
        pinned: { '2026-01-01': { '23': 1 } },
        consemn: { '2026-01-01': { '29': 1 } },
        extraHours: { '2026-01': { '31': 1 } }
      }
    }]
  };

  syncLastEmployeeId(s);
  assert.equal(s.lastEmployeeId, 31);

  // Cheile nenumerice / neîntregi se ignoră; o valoare mai mică nu scade maximul.
  const t = {
    employees: [],
    lastEmployeeId: 9,
    schedule: { '2026-01-01': { '2': 1, 'abc': 1, '4.5': 1, '-3': 1 } }
  };
  syncLastEmployeeId(t);
  assert.equal(t.lastEmployeeId, 9);
});

test('nextEmployeeId: max(lastEmployeeId, id-urile angajaților) + 1, fără scanarea versiunilor', () => {
  const s = { employees: [{ id: 1 }, { id: 5 }], lastEmployeeId: 2 };
  assert.equal(nextEmployeeId(s), 6);
  assert.equal(s.lastEmployeeId, 6);
  assert.equal(nextEmployeeId(s), 7);

  const t = { employees: [{ id: 4 }] };
  assert.equal(nextEmployeeId(t), 5);
  assert.equal(t.lastEmployeeId, 5);

  // Legacy nu scanează versiunile aici (o face syncLastEmployeeId la adoptare).
  const u = {
    employees: [{ id: 1 }],
    lastEmployeeId: 1,
    versions: [{ data: { schedule: { '2026-01-01': { '99': 1 } } } }]
  };
  assert.equal(nextEmployeeId(u), 2);
  assert.equal(u.lastEmployeeId, 2);
});

test('adoptState: migrateState e apelat exact o dată, după normalizarea angajaților', () => {
  const s = {
    employees: [{ id: 'x', name: 'A' }, { id: 1, name: 'B' }, { id: 1, name: 'C' }],
    schedule: {},
    currentMonth: 1,
    currentYear: 2026
  };
  const calls = [];
  adoptState(s, makeDeps({
    migrateState(st) {
      calls.push(st.employees.map(e => e.id));
      st.migrated = true;
    }
  }));
  assert.equal(calls.length, 1);
  assert.ok(s.employees.every(e => Number.isInteger(e.id) && e.id > 0));
  assert.equal(s.migrated, true);
});

test('adoptState: migrateState lipsă aruncă TypeError (nu ignoră migrarea în silențios)', () => {
  const s = { employees: [], schedule: {} };
  assert.throws(
    () => adoptState(s, { isWorkShift: () => true, keepOnClear: [] }),
    TypeError
  );
});

// ── currentMonth / currentYear ──────────────────────────────────────────────

test('adoptState: currentMonth/currentYear invalide se normalizează cu data injectată; cele valide rămân', () => {
  const deps = makeDeps({ today: () => new Date(2027, 4, 10) });

  const bad = { employees: [], schedule: {}, currentMonth: 13, currentYear: 1899 };
  adoptState(bad, deps);
  assert.equal(bad.currentMonth, 5);
  assert.equal(bad.currentYear, 2027);

  const bad2 = { employees: [], schedule: {}, currentMonth: 0, currentYear: 2100 };
  adoptState(bad2, deps);
  assert.equal(bad2.currentMonth, 5);
  assert.equal(bad2.currentYear, 2027);

  const bad3 = { employees: [], schedule: {}, currentMonth: 'x', currentYear: 2026.5 };
  adoptState(bad3, deps);
  assert.equal(bad3.currentMonth, 5);
  assert.equal(bad3.currentYear, 2027);

  const good = { employees: [], schedule: {}, currentMonth: 3, currentYear: 2024 };
  adoptState(good, deps);
  assert.equal(good.currentMonth, 3);
  assert.equal(good.currentYear, 2024);
});

// ── schedule / pinned / consemn / extraHours ────────────────────────────────

test('adoptState: cheile orfane se curăță din schedule/pinned/consemn/extraHours, valorile invalide se numără', () => {
  const s = {
    employees: [{ id: 1, name: 'A' }, { id: 2, name: 'B' }],
    currentMonth: 1,
    currentYear: 2026,
    schedule: {
      '2026-01-02': { '1': 1, '9': 2 },        // 9 = angajat inexistent
      '2026-13-01': { '1': 1 },                // cheie de dată invalidă -> dropped
      '2026-01-03': { '1': 99 },               // valoare de tură invalidă -> dropped
      '2026-01-04': 'nu e obiect'              // zi invalidă -> dropped
    },
    pinned: {
      '2026-01-02': { '1': 1, '2': 3, '9': 1 }, // 9 = orfan
      'data-nevalidă': { '1': 1 },              // dată invalidă -> ignorată
      '2026-01-05': { '1': 0 },                 // 0 nu e tură de lucru -> zi goală
      '2026-01-06': { '1': 5 },                 // 5 e în keepOnClear -> exclus
      '2026-01-07': { '1': '1' }                // pinned nu trece string-uri prin parser
    },
    consemn: {
      '2026-01-02': { '1': 3, '2': 1, '8': 1 }, // 8 = orfan
      'data-nevalidă': { '1': 1 }               // consemnul nu validează datele aici
    },
    extraHours: {
      '2026-01': { '1': 4, '2': 2, '7': 8 },    // 7 = orfan
      '2026-02': { '9': 1 }                     // lună cu doar orfani -> dispare
    }
  };

  const dropped = adoptState(s, makeDeps());

  assert.equal(dropped, 3);
  assert.deepEqual(s.schedule, { '2026-01-02': { '1': 1 } });
  assert.deepEqual(s.pinned, { '2026-01-02': { '1': 1, '2': 3 } });
  assert.deepEqual(s.consemn, {
    '2026-01-02': { '1': 3, '2': 1 },
    'data-nevalidă': { '1': 1 }
  });
  assert.deepEqual(s.extraHours, { '2026-01': { '1': 4, '2': 2 } });
});

test('pruneEmployeeMaps: șterge zilele care nu sunt obiecte și zilele rămase goale', () => {
  const s = {
    employees: [{ id: 1 }],
    schedule: { '2026-01-01': { '1': 1 }, '2026-01-02': 'x', '2026-01-03': { '5': 1 } },
    pinned: {},
    consemn: { '2026-01-01': { '1': 1, '6': 2 } },
    extraHours: { '2026-01': { '8': 1 } }
  };
  pruneEmployeeMaps(s);
  assert.deepEqual(s.schedule, { '2026-01-01': { '1': 1 } });
  assert.deepEqual(s.consemn, { '2026-01-01': { '1': 1 } });
  assert.deepEqual(s.extraHours, {});
});

// ── Versiuni ────────────────────────────────────────────────────────────────

test('adoptState: versions/finalVersions sanitizate (id regenerat, duplicat, remapare, data validată)', () => {
  const longLabel = 'x'.repeat(130);
  const s = {
    employees: [{ id: 1, name: 'A' }, { id: 2, name: 'B' }],
    currentMonth: 1,
    currentYear: 2026,
    schedule: {},
    versions: [
      {
        id: '2026-01-v1',
        month: '2026-01',
        seq: 1,
        status: 'final',
        label: longLabel,
        note: 'notă',
        createdAt: '2026-01-01T00:00:00.000Z',
        data: {
          schedule: { '2026-01-02': { '1': 1 }, '2026-01-03': { '1': 99 } },
          pinned: { '2026-01-02': { '1': 2, '2': 5 } },
          generatedMonths: { '2026-01': true },
          consemn: { '2026-01-02': { '1': 3 } },
          extraHours: { '2026-01': { '1': '2,5' } }
        }
      },
      {
        id: '2026-01-v1', // duplicat -> sufix aleator
        month: '2026-01',
        seq: 1,
        status: 'draft',
        label: 'duplicat',
        data: { schedule: {}, pinned: {}, generatedMonths: {} }
      },
      {
        id: 'ab',
        month: '2026-01',
        seq: 2,
        status: 'statut-inventat', // -> 'draft'
        label: '',
        data: { schedule: {}, pinned: {}, generatedMonths: {} }
      },
      {
        id: 'id invalid!', // -> '2026-02-v4'
        month: '2026-02',
        seq: 4,
        status: 'auto',
        label: '',
        data: { schedule: {}, pinned: {}, generatedMonths: {} }
      },
      { id: 'bad', month: 'nu-e-lună', seq: 1, data: {} }, // aruncată
      'text',
      null
    ],
    finalVersions: {
      '2026-01': '2026-01-v1',
      '2026-02': 'id invalid!',   // remapat la id-ul regenerat
      '2026-03': 'lipsește'       // șters
    }
  };

  adoptState(s, makeDeps({
    random: () => 0.5,
    now: () => '2026-01-01T00:00:00.000Z'
  }));

  assert.equal(s.versions.length, 4);
  assert.deepEqual(s.versions.map(v => v.id), [
    '2026-01-v1',
    '2026-01-v1-i',
    'ab',
    '2026-02-v4'
  ]);
  assert.equal(s.versions[0].status, 'final');
  assert.equal(s.versions[0].label.length, 120);
  assert.equal(s.versions[0].note, 'notă');
  assert.equal(s.versions[0].createdAt, '2026-01-01T00:00:00.000Z');
  assert.equal(s.versions[2].status, 'draft');
  assert.equal(s.versions[3].status, 'auto');

  // Datele versiunii trec prin sanitizatorii din domeniu. Ziua validă rămasă
  // goală (valoarea 99 aruncată) se păstrează ca {} — comportamentul legacy.
  assert.deepEqual(s.versions[0].data.schedule, {
    '2026-01-02': { '1': 1 },
    '2026-01-03': {}
  });
  assert.deepEqual(s.versions[0].data.pinned, { '2026-01-02': { '1': 2 } });
  assert.deepEqual(s.versions[0].data.generatedMonths, { '2026-01': true });
  assert.deepEqual(s.versions[0].data.consemn, { '2026-01-02': { '1': 3 } });
  assert.deepEqual(s.versions[0].data.extraHours, { '2026-01': { '1': 2.5 } });

  assert.deepEqual(s.finalVersions, {
    '2026-01': '2026-01-v1',
    '2026-02': '2026-02-v4'
  });
});

test('adoptState: versions/finalVersions cu forme invalide se inițializează la [] / {}', () => {
  const s = {
    employees: [],
    currentMonth: 1,
    currentYear: 2026,
    schedule: {},
    versions: 'nu e listă',
    finalVersions: ['x']
  };
  adoptState(s, makeDeps());
  assert.deepEqual(s.versions, []);
  assert.deepEqual(s.finalVersions, {});
});

// ── generatedMonths ─────────────────────────────────────────────────────────

test('adoptState: generatedMonths păstrează marcajele cu date, dedupe lunile pline și ignoră restul', () => {
  const s = {
    employees: [{ id: 1, name: 'A' }, { id: 2, name: 'B' }],
    currentMonth: 1,
    currentYear: 2026,
    schedule: { '2026-01-05': { '1': 1, '2': 2 } },
    generatedMonths: {
      '2026-01': true,   // marcaj cu date -> păstrat
      '2026-02': true,   // marcaj fără date -> scos
      '2026-13': true,   // lună inexistentă -> scos
      'xyz': true,       // formă invalidă -> scos
      '2026-04': false   // fals -> scos
    }
  };
  // Martie 2026, plină pentru ambii angajați, fără marcaj -> dedusă.
  const dim = daysInMonth(2026, 3);
  for (let d = 1; d <= dim; d++) {
    s.schedule[dateKey(2026, 3, d)] = { '1': 1, '2': 2 };
  }

  adoptState(s, makeDeps());

  assert.deepEqual(s.generatedMonths, { '2026-01': true, '2026-03': true });
});

// ── Indepedență de globale ──────────────────────────────────────────────────

test('funcțiile nu depind de globale (state, MODE, SHIFT_NAMES)', () => {
  assert.equal(typeof globalThis.state, 'undefined');
  assert.equal(typeof globalThis.MODE, 'undefined');
  assert.equal(typeof globalThis.SHIFT_NAMES, 'undefined');

  // Orice acces la aceste globale ar arunca; funcțiile trebuie să meargă doar cu deps.
  const poison = new Proxy({}, {
    get() { throw new Error('acces la globală interzis'); },
    has() { throw new Error('acces la globală interzis'); }
  });
  globalThis.state = poison;
  globalThis.MODE = poison;
  globalThis.SHIFT_NAMES = poison;
  try {
    const s = {
      employees: [{ id: 1, name: 'A' }],
      currentMonth: 1,
      currentYear: 2026,
      schedule: { '2026-01-02': { '1': 1 } }
    };
    assert.doesNotThrow(() => adoptState(s, makeDeps()));
    assert.deepEqual(s.schedule, { '2026-01-02': { '1': 1 } });
    assert.equal(typeof nextEmployeeId({ employees: [], lastEmployeeId: 0 }), 'number');
  } finally {
    delete globalThis.state;
    delete globalThis.MODE;
    delete globalThis.SHIFT_NAMES;
  }
  assert.equal(typeof globalThis.state, 'undefined');
});
