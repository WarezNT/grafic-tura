import test from 'node:test';
import assert from 'node:assert/strict';
import { createIdb } from '../../src/core/platform/idb.js';
import { createStorage, safeGetItem, safeSetItem, readJson } from '../../src/core/platform/storage.js';

// ── Fake IndexedDB minimal ─────────────────────────────────────────────────
// Suportă: open (cu onupgradeneeded), objectStoreNames.contains/createObjectStore,
// transaction, objectStore.get/put, request.onsuccess/onerror, tx.oncomplete.
// Este sincron în interiorul microtask-urilor, ca evenimentele IDB reale să nu
// sosească înainte ca apelantul să apuce să atașeze handler-ele.
function createFakeIndexedDB(options = {}) {
  const autoComplete = options.autoComplete !== false;
  const databases = new Map();          // name -> { version, stores: Map }
  const createdStores = [];
  const pendingTransactions = [];
  let openCalls = 0;

  function makeDatabase(name, record, version) {
    return {
      name,
      version,
      objectStoreNames: {
        contains: storeName => record.stores.has(storeName)
      },
      createObjectStore(storeName) {
        createdStores.push(storeName);
        record.stores.set(storeName, new Map());
        return {};
      },
      transaction(storeName, mode) {
        if (!record.stores.has(storeName)) throw new Error('Object store inexistent: ' + storeName);
        const data = record.stores.get(storeName);
        const tx = {
          mode,
          oncomplete: null,
          onerror: null,
          error: null,
          _pending: [],
          complete() {
            for (const write of this._pending) write();
            this._pending = [];
            this.oncomplete && this.oncomplete({ target: this });
          },
          objectStore(requested) {
            if (requested !== storeName) throw new Error('Object store greșit: ' + requested);
            return {
              get(key) {
                const req = { result: undefined, error: undefined, onsuccess: null, onerror: null };
                queueMicrotask(() => {
                  req.result = data.has(key) ? data.get(key) : undefined;
                  req.onsuccess && req.onsuccess({ target: req });
                });
                return req;
              },
              put(value, key) {
                const req = { result: undefined, error: undefined, onsuccess: null, onerror: null };
                if (autoComplete) {
                  queueMicrotask(() => {
                    data.set(key, value);
                    tx.complete();
                  });
                } else {
                  tx._pending.push(() => data.set(key, value));
                  pendingTransactions.push(tx);
                }
                return req;
              }
            };
          }
        };
        return tx;
      }
    };
  }

  const indexedDB = {
    open(name, version) {
      openCalls++;
      const req = { result: undefined, error: undefined, onupgradeneeded: null, onsuccess: null, onerror: null };
      queueMicrotask(() => {
        if (options.failOpen) {
          req.error = new Error('open eșuat');
          req.onerror && req.onerror({ target: req });
          return;
        }
        let record = databases.get(name);
        const fresh = !record;
        if (!record) {
          record = { version: 0, stores: new Map() };
          databases.set(name, record);
        }
        const upgrade = fresh || version > record.version;
        record.version = version;
        req.result = makeDatabase(name, record, version);
        if (upgrade) req.onupgradeneeded && req.onupgradeneeded({ target: req });
        req.onsuccess && req.onsuccess({ target: req });
      });
      return req;
    }
  };

  return {
    indexedDB,
    databases,
    createdStores,
    pendingTransactions,
    get openCalls() { return openCalls; }
  };
}

function createFakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); }
  };
}

const tick = () => new Promise(resolve => setTimeout(resolve, 0));

// ── IndexedDB ──────────────────────────────────────────────────────────────

test('idb: get pe cheie lipsă → null; store-ul e creat la upgrade; conexiunea e reutilizată', async () => {
  const fake = createFakeIndexedDB();
  const idb = createIdb({ indexedDB: fake.indexedDB, name: 'TestDB', version: 1, store: 'state' });

  assert.equal(await idb.get('missing'), null);
  assert.equal(await idb.get('alt-missing'), null);
  assert.equal(fake.openCalls, 1, 'openDB trebuie cache-uit după prima deschidere');
  assert.deepEqual(fake.createdStores, ['state'], 'onupgradeneeded creează store-ul o singură dată');
});

test('idb: put + get → roundtrip pentru obiecte', async () => {
  const fake = createFakeIndexedDB();
  const idb = createIdb({ indexedDB: fake.indexedDB, name: 'RoundtripDB', version: 1, store: 'state' });
  const value = { employees: [{ id: 1, name: 'A' }], schedule: { '2026-12-01': { 1: 1 } } };

  assert.equal(await idb.put('main', value), undefined);
  assert.deepEqual(await idb.get('main'), value);
  assert.equal(await idb.get('other'), null);
  assert.equal(fake.openCalls, 1);
});

test('idb: put se rezolvă doar la tx.oncomplete', async () => {
  const fake = createFakeIndexedDB({ autoComplete: false });
  const idb = createIdb({ indexedDB: fake.indexedDB, name: 'TxDB', version: 1, store: 'state' });

  const promise = idb.put('k', { a: 1 });
  let settled = false;
  promise.then(() => { settled = true; });
  await tick();
  assert.equal(fake.pendingTransactions.length, 1);
  assert.equal(settled, false, 'put nu trebuie să se rezolve înainte de tx.oncomplete');

  fake.pendingTransactions[0].complete();
  await promise;
  assert.equal(settled, true);
  assert.deepEqual(await idb.get('k'), { a: 1 });
});

test('idb: upgrade la o versiune nouă nu recreează store-ul existent', async () => {
  const fake = createFakeIndexedDB();
  const v1 = createIdb({ indexedDB: fake.indexedDB, name: 'UpgradeDB', version: 1, store: 'state' });
  await v1.put('k', { v: 1 });

  const v2 = createIdb({ indexedDB: fake.indexedDB, name: 'UpgradeDB', version: 2, store: 'state' });
  assert.deepEqual(await v2.get('k'), { v: 1 });
  assert.deepEqual(fake.createdStores, ['state'], 'store-ul existent nu se recreează la upgrade');
});

test('idb: eroarea de deschidere respinge promisiunea, iar conexiunea nu se cache-uează', async () => {
  const fake = createFakeIndexedDB({ failOpen: true });
  const idb = createIdb({ indexedDB: fake.indexedDB, name: 'FailDB', version: 1, store: 'state' });

  await assert.rejects(() => idb.openDB(), /open eșuat/);
  await assert.rejects(() => idb.get('k'));
  assert.equal(fake.openCalls, 2);
});

test('idb: fără indexedDB disponibil, promisiunile se resping fără excepție sincronă', async () => {
  const idb = createIdb({ indexedDB: null, name: 'NoDB', version: 1, store: 'state' });
  await assert.rejects(() => idb.openDB(), /IndexedDB indisponibil/);
  await assert.rejects(() => idb.get('k'), /IndexedDB indisponibil/);
  await assert.rejects(() => idb.put('k', { a: 1 }), /IndexedDB indisponibil/);
});

// ── localStorage ───────────────────────────────────────────────────────────

test('storage: safeSetItem/safeGetItem/readJson cu storage injectat', () => {
  const fake = createFakeStorage();
  const storage = createStorage({ localStorage: fake });

  assert.equal(storage.safeGetItem('missing'), null);
  assert.equal(storage.safeSetItem('ok', '{"a":1}'), true);
  assert.equal(storage.safeGetItem('ok'), '{"a":1}');
  assert.deepEqual(storage.readJson('ok'), { a: 1 });
  assert.equal(storage.readJson('missing'), null);
  assert.deepEqual(storage.readJson('missing', { fallback: true }), { fallback: true });
});

test('storage: readJson pe JSON rupt → fallback, fără excepție', () => {
  const fake = createFakeStorage({ broken: '{nu e json', partial: '{"a":' });
  const storage = createStorage({ localStorage: fake });

  assert.equal(storage.readJson('broken'), null);
  assert.deepEqual(storage.readJson('broken', { safe: true }), { safe: true });
  assert.equal(storage.readJson('partial'), null);
});

test('storage: localStorage care aruncă nu propagă excepții', () => {
  const throwing = {
    getItem() { throw new Error('acces blocat'); },
    setItem() { throw new Error('quota depășită'); }
  };
  const storage = createStorage({ localStorage: throwing });

  assert.equal(storage.safeGetItem('k'), null);
  assert.equal(storage.safeSetItem('k', 'v'), false);
  assert.equal(storage.readJson('k'), null);
});

test('storage: fără storage (null) → fallback sigur', () => {
  const storage = createStorage({ localStorage: null });

  assert.equal(storage.safeGetItem('k'), null);
  assert.equal(storage.safeSetItem('k', 'v'), false);
  assert.equal(storage.readJson('k'), null);
  assert.deepEqual(storage.readJson('k', []), []);
});

test('storage: funcțiile exportate folosesc globalThis.localStorage la momentul apelului', () => {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const fake = createFakeStorage();
  try {
    Object.defineProperty(globalThis, 'localStorage', { value: fake, configurable: true, writable: true });
    assert.equal(safeSetItem('global-k', '{"x":1}'), true);
    assert.equal(safeGetItem('global-k'), '{"x":1}');
    assert.deepEqual(readJson('global-k'), { x: 1 });
  } finally {
    if (had) Object.defineProperty(globalThis, 'localStorage', had);
    else delete globalThis.localStorage;
  }
});
