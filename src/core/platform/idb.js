// ===========================================================================
// ADAPTOR IndexedDB — sursă comună pentru toate modulele (ES module, fără DOM).
// Păstrează exact semantica din js/core.js:
//   - openDB(): o singură conexiune, păstrată în cache; `onupgradeneeded` creează
//     store-ul dacă lipsește; eroarea de deschidere respinge promisiunea;
//   - get(key): tranzacție `readonly`, întoarce `null` pentru cheie lipsă;
//   - put(key, value): tranzacție `readwrite`, se rezolvă la `tx.oncomplete`.
// `indexedDB` este injectabil (teste Node cu un fake simplu); implicit
// `globalThis.indexedDB`. Modulul nu atinge DOM-ul și nu importă nimic.
// ===========================================================================

// Opțiuni:
//   indexedDB — implementarea (implicit `globalThis.indexedDB`)
//   name      — numele bazei (ex. `DB_NAME` din mod: GraficTuraDB, ...)
//   version   — versiunea bazei (implicit 1, ca `DB_VERSION`)
//   store     — numele object store-ului (implicit 'state', ca `DB_STORE`)
export function createIdb(options = {}) {
  const {
    indexedDB = globalThis.indexedDB,
    name,
    version = 1,
    store = 'state'
  } = options;

  let db = null;

  function openDB() {
    return new Promise((resolve, reject) => {
      if (db) return resolve(db);
      // În jsdom/Node fără IndexedDB, `indexedDB.open` ar arunca sincron; aici promisiunea
      // se respinge curat, la fel ca eroarea de deschidere din browser.
      if (!indexedDB || typeof indexedDB.open !== 'function') {
        reject(new Error('IndexedDB indisponibil'));
        return;
      }
      const req = indexedDB.open(name, version);
      req.onupgradeneeded = e => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(store)) d.createObjectStore(store);
      };
      req.onsuccess = e => { db = e.target.result; resolve(db); };
      req.onerror = e => reject(e.target.error);
    });
  }

  function get(key) {
    return openDB().then(d => new Promise((resolve, reject) => {
      const tx = d.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      // `|| null` păstrează comportamentul existent (și pentru valori stocate falsy).
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    }));
  }

  function put(key, value) {
    return openDB().then(d => new Promise((resolve, reject) => {
      const tx = d.transaction(store, 'readwrite');
      tx.objectStore(store).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    }));
  }

  return { openDB, get, put };
}
