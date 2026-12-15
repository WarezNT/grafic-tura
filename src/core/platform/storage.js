// ===========================================================================
// ADAPTOR localStorage — fallback sigur, fără DOM (ES module).
// localStorage poate lipsi sau arunca (Node, origine opacă, file://, quota); funcțiile
// de aici nu propagă excepții:
//   - safeGetItem(key) → string | null;
//   - safeSetItem(key, value) → true dacă s-a scris, false altfel;
//   - readJson(key, fallback = null) → obiectul parsat sau `fallback` (inclusiv pentru
//     JSON rupt).
// NOTĂ: `readJson` ascunde diferența dintre „lipsește" și „JSON rupt". `loadState()` din
// core trebuie să păstreze detecția de corupere: citește raw-ul cu `safeGetItem`, apoi
// face singur `JSON.parse` în try/catch (și copiază raw-ul în `_corrupt_backup`).
// ===========================================================================

// Citit la fiecare apel, nu capturat la încărcarea modulului: accesul la global poate
// arunca, iar testele/harness-ul pot schimba `globalThis.localStorage` ulterior.
function resolveLocalStorage() {
  try {
    const s = globalThis.localStorage;
    if (!s || typeof s.getItem !== 'function' || typeof s.setItem !== 'function') return null;
    return s;
  } catch (e) {
    return null;
  }
}

// `localStorage` se poate injecta pentru teste:
//   - omis/undefined → se folosește globalThis.localStorage la fiecare apel;
//   - null            → adaptorul se comportă ca „fără storage";
//   - obiect          → acesta este folosit direct (poate arunca; excepțiile sunt prinse).
export function createStorage(options = {}) {
  const injected = options.localStorage;

  function storage() {
    return injected !== undefined ? injected : resolveLocalStorage();
  }

  function safeGetItem(key) {
    try {
      const s = storage();
      if (!s || typeof s.getItem !== 'function') return null;
      const value = s.getItem(key);
      return value === undefined ? null : value;
    } catch (e) {
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      const s = storage();
      if (!s || typeof s.setItem !== 'function') return false;
      s.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function readJson(key, fallback = null) {
    const raw = safeGetItem(key);
    if (raw === null) return fallback;
    try {
      const value = JSON.parse(raw);
      return value === undefined ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  return { safeGetItem, safeSetItem, readJson };
}

// Instanța implicită: folosește globalThis.localStorage, citit la fiecare apel.
const defaultStorage = createStorage();

export function safeGetItem(key) { return defaultStorage.safeGetItem(key); }
export function safeSetItem(key, value) { return defaultStorage.safeSetItem(key, value); }
export function readJson(key, fallback = null) { return defaultStorage.readJson(key, fallback); }
