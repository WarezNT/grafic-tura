import test from 'node:test';
import assert from 'node:assert/strict';
import { createPersistence } from '../../src/core/platform/persistence.js';

function makeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); }
  };
}

function makePersistence(overrides = {}) {
  const storage = overrides.storage || makeStorage();
  let state = overrides.state || { employees: [], marker: 'initial' };
  let runtime = overrides.runtime || {
    genDay: 1, genStats: null, genCOCM: {}, genYear: 2026, genMonth: 10, genDim: 31
  };
  const logs = [];
  const statuses = [];
  let corrupted = false;
  let timer = null;
  const mode = overrides.mode || { dbKey: 'main', stateModule: 'test' };
  const defaults = overrides.defaults || { employees: [], marker: 'default' };
  const deps = {
    getStorage: overrides.getStorage || (() => storage),
    getStorageKey: () => 'graficTura_test',
    getMode: () => mode,
    getState: () => state,
    setState: next => { state = next; },
    getRuntime: () => runtime,
    applyRuntime: next => {
      runtime = {
        genDay: next.genDay || 0,
        genStats: next.genStats || null,
        genCOCM: next.preservedCOCM || {},
        genYear: next.genYear || 0,
        genMonth: next.genMonth || 0,
        genDim: next.genDim || 0
      };
    },
    seedInitialState: overrides.seedInitialState || (() => ({ employees: [{ id: 1, name: 'Seed' }], marker: 'seed' })),
    defaultState: () => defaults,
    adoptState: overrides.adoptState || (s => s),
    markCorrupted: () => { corrupted = true; },
    isCorrupted: () => corrupted,
    dbGet: overrides.dbGet || (async () => null),
    dbPut: overrides.dbPut || (async (key, value) => { logs.push(['put', key, value]); }),
    setDbStatus: status => statuses.push(status),
    callSaveState: overrides.callSaveState || (() => { savedCalls++; }),
    warn: (...args) => logs.push(['warn', ...args])
  };
  let savedCalls = 0;
  const persistence = createPersistence(deps);
  return {
    persistence,
    storage,
    get state() { return state; },
    get runtime() { return runtime; },
    get corrupted() { return corrupted; },
    logs,
    statuses,
    get savedCalls() { return savedCalls; }
  };
}

test('loadState: fără date → starea de instalare nouă (seed)', () => {
  const h = makePersistence();
  const loaded = h.persistence.loadState();
  assert.equal(loaded.marker, 'seed');
  assert.equal(loaded.employees[0].name, 'Seed');
  assert.equal(h.corrupted, false);
});

test('loadState: JSON valid cu employees[] → adoptă și întoarce starea', () => {
  const storage = makeStorage({ graficTura_test: JSON.stringify({ employees: [{ id: 7 }], marker: 'saved' }) });
  let adopted = null;
  const h = makePersistence({ storage, adoptState: s => { adopted = s; } });
  const loaded = h.persistence.loadState();
  assert.equal(loaded.marker, 'saved');
  assert.equal(adopted.marker, 'saved');
  assert.equal(h.corrupted, false);
});

test('loadState: JSON rupt → defaultState + backup corupt + flag', () => {
  const storage = makeStorage({ graficTura_test: '{nu e json' });
  const h = makePersistence({ storage });
  const loaded = h.persistence.loadState();
  assert.equal(loaded.marker, 'default');
  assert.equal(storage.data.get('graficTura_test_corrupt_backup'), '{nu e json');
  assert.equal(h.corrupted, true);
});

test('loadState: JSON valid fără employees[] → tratat ca corupt', () => {
  const storage = makeStorage({ graficTura_test: JSON.stringify({ altceva: true }) });
  const h = makePersistence({ storage });
  const loaded = h.persistence.loadState();
  assert.equal(loaded.marker, 'default');
  assert.equal(h.corrupted, true);
});

test('loadState: eroare la citirea storage-ului → defaultState, fără excepție', () => {
  const h = makePersistence({ getStorage: () => { throw new Error('blocked'); } });
  const loaded = h.persistence.loadState();
  assert.equal(loaded.marker, 'default');
  assert.equal(h.corrupted, true);
});

test('saveState: scrie JSON-ul cu câmpurile de runtime și cheia modului', async () => {
  const h = makePersistence();
  h.runtime.genCOCM = { '2026-10-01': { 1: 5 } };
  h.runtime.genDay = 4;
  await h.persistence.saveState();
  const saved = JSON.parse(h.storage.data.get('graficTura_test'));
  assert.equal(saved.marker, 'initial');
  assert.equal(saved.module, 'test');
  assert.equal(saved.genDay, 4);
  assert.deepEqual(saved.preservedCOCM, { '2026-10-01': { 1: 5 } });
  assert.equal(h.logs[0][0], 'put');
  assert.match(h.statuses[0], /IndexedDB: salvat/);
});

test('saveState: eroare dbPut → status de eroare, fără excepție', async () => {
  const h = makePersistence({ dbPut: async () => { throw new Error('idb down'); } });
  await h.persistence.saveState();
  assert.match(h.statuses[0], /eroare salvare/);
  assert.ok(h.logs.some(l => l[0] === 'warn' && String(l[1]).includes('IndexedDB save failed')));
});

test('initStateFromDB: sare peste IndexedDB când localStorage are deja date valide', async () => {
  const storage = makeStorage({ graficTura_test: JSON.stringify({ employees: [] }) });
  let calls = 0;
  const h = makePersistence({ storage, dbGet: async () => { calls++; return { employees: [{ id: 2 }], marker: 'db' }; } });
  const loaded = await h.persistence.initStateFromDB();
  assert.equal(loaded, false);
  assert.equal(calls, 0);
});

test('initStateFromDB: preia starea din DB când localStorage lipsește', async () => {
  const h = makePersistence({
    dbGet: async () => ({ employees: [{ id: 2 }], marker: 'db', genDay: 3, preservedCOCM: { x: 1 } })
  });
  const loaded = await h.persistence.initStateFromDB();
  assert.equal(loaded, true);
  assert.equal(h.state.marker, 'db');
  assert.equal(h.runtime.genDay, 3);
  assert.deepEqual(h.runtime.genCOCM, { x: 1 });
});

test('saveStateSoon/flushSave: coalescă salvarea și apelează callback-ul o singură dată', () => {
  const h = makePersistence();
  h.persistence.saveStateSoon();
  h.persistence.saveStateSoon();
  assert.ok(h.persistence.getSaveTimer());
  h.persistence.flushSave();
  assert.equal(h.savedCalls, 1);
  assert.equal(h.persistence.getSaveTimer(), null);
});
