// ===========================================================================
// PERSISTENȚĂ — orchestrarea localStorage + IndexedDB, cu dependențe injectate.
// Nu cunoaște direct `state`, `MODE` sau DOM-ul: nucleul îi dă getters/setters și
// callback-uri, ca să păstrăm exact aceleași puncte de override folosite de harness
// (saveState/saveStateSoon/flushSave/dbGet/dbPut) și de testele de pornire.
// ===========================================================================
export function createPersistence(deps) {
  const {
    getStorage,
    getStorageKey,
    getMode,
    getState,
    setState,
    getRuntime,
    applyRuntime,
    seedInitialState,
    defaultState,
    adoptState,
    markCorrupted,
    isCorrupted,
    dbGet,
    dbPut,
    setDbStatus,
    callSaveState,
    warn = (...args) => console.warn(...args)
  } = deps;

  let saveTimer = null;

  function rawStorage() {
    const storage = getStorage();
    if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
      throw new TypeError('localStorage indisponibil');
    }
    return storage;
  }

  function readRaw(key) {
    return rawStorage().getItem(key);
  }

  function writeRaw(key, value) {
    rawStorage().setItem(key, value);
  }

  function loadState() {
    try {
      const raw = readRaw(getStorageKey());
      // Nimic în storage = instalare nouă (nu date pierdute): primește un angajat-exemplu, ca
      // tabelul să nu fie complet gol la prima rulare.
      if (!raw) return seedInitialState();
      const s = JSON.parse(raw);
      if (s && s.employees && Array.isArray(s.employees)) {
        adoptState(s);          // validează angajații + graficul, apoi migrează
        return s;
      }
      // JSON valid dar formă neașteptată (fără employees[]) — tot corupt din perspectiva
      // aplicației, tratat la fel ca eșecul de parsare.
      throw new Error('shape invalid: missing employees[]');
    } catch (e) {
      warn('loadState: date corupte în localStorage, pornesc de la zero.', e);
      // Salvează raw-ul corupt sub o cheie separată — nu se pierde, doar nu se folosește direct.
      try {
        const raw = readRaw(getStorageKey());
        if (raw) writeRaw(getStorageKey() + '_corrupt_backup', raw);
      } catch (e2) {}
      markCorrupted();
    }
    return defaultState();
  }

  async function initStateFromDB() {
    try {
      // localStorage este sursa principală (documentată); IndexedDB e doar copia de siguranţă.
      // Dacă localStorage are o stare validă, NU o suprascriem cu o copie IndexedDB mai veche.
      const raw = readRaw(getStorageKey());
      if (raw && !isCorrupted()) return false;
      const saved = await dbGet(getMode().dbKey);
      if (saved && saved.employees && Array.isArray(saved.employees)) {
        adoptState(saved);
        setState(saved);
        applyRuntime(saved);
        return true;
      }
    } catch (e) { warn('IndexedDB load failed, using localStorage:', e); }
    return false;
  }

  async function saveState() {
    // O salvare explicită anulează una amânată (altfel s-ar scrie de două ori: o dată aici, o dată
    // la expirarea timerului din saveStateSoon — ex. addEmployee face saveState() + render()).
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    try {
      const mode = getMode();
      const state = getState();
      const rt = getRuntime();
      if (mode.stateModule) state.module = mode.stateModule;
      state.preservedCOCM = rt.genCOCM;
      state.genDay = rt.genDay;
      state.genStats = rt.genStats;
      state.genYear = rt.genYear;
      state.genMonth = rt.genMonth;
      state.genDim = rt.genDim;
      writeRaw(getStorageKey(), JSON.stringify(state));
      await dbPut(mode.dbKey, state);
      setDbStatus('💾 IndexedDB: salvat ' + new Date().toLocaleTimeString('ro'));
    } catch (e) {
      warn('IndexedDB save failed:', e);
      setDbStatus('💾 IndexedDB: eroare salvare');
    }
  }

  // Salvare amânată: render() rulează la fiecare editare de celulă și la fiecare navigare între
  // luni, dar de obicei nu s-a schimbat nimic. Acțiunile care schimbă date cheamă saveState()
  // direct; aici se coalesc doar salvările declanșate de randare.
  function saveStateSoon() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => { saveTimer = null; callSaveState(); }, 300);
  }

  // Dacă tabul se închide înainte să expire timerul, scriem imediat (localStorage e sincron).
  function flushSave() {
    if (!saveTimer) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    callSaveState();
  }

  return {
    loadState,
    initStateFromDB,
    saveState,
    saveStateSoon,
    flushSave,
    getSaveTimer: () => saveTimer,
    setSaveTimer: v => { saveTimer = v; }
  };
}
