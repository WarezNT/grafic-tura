// Entry-ul comun al funcțiilor pure de calendar/sărbători.
// Bundle-ul rezultat este un script clasic (IIFE), ca să poată fi încărcat și din file://.
// Până la migrarea completă a codului legacy, funcțiile sunt expuse și ca globals — exact
// numele pe care le folosesc deja js/core.js, modulele, paginile și harness-ul de testare.
import * as dates from '../core/domain/dates.js';
import * as holidays from '../core/domain/holidays.js';
import * as validation from '../core/domain/validation.js';
import * as store from '../core/state/store.js';
import * as runtime from '../core/state/runtime.js';
import * as adopt from '../core/state/adopt.js';
import * as idbPlatform from '../core/platform/idb.js';
import * as storagePlatform from '../core/platform/storage.js';

const api = { ...dates, ...holidays, ...validation };
Object.assign(globalThis, api);

// Bridge-ul pentru starea mutabilă: harness-ul și tests/snapshot.js fac atât citiri, cât și
// reatribuiri (`state = ...`, `genCOCM = {}`, `genDay = ...`), deci simpla copiere pe window
// nu ajunge — avem nevoie de accesori get/set care ajung la modulele reale.
function defineAccessor(name, get, set) {
  Object.defineProperty(globalThis, name, {
    configurable: true,
    enumerable: true,
    get,
    set
  });
}
defineAccessor('state', store.getState, store.setState);
defineAccessor('genDay', runtime.getGenDay, runtime.setGenDay);
defineAccessor('genStats', runtime.getGenStats, runtime.setGenStats);
defineAccessor('genCOCM', runtime.getGenCOCM, runtime.setGenCOCM);
defineAccessor('genYear', runtime.getGenYear, runtime.setGenYear);
defineAccessor('genMonth', runtime.getGenMonth, runtime.setGenMonth);
defineAccessor('genDim', runtime.getGenDim, runtime.setGenDim);

globalThis.GT = Object.assign(globalThis.GT || {}, {
  dates, holidays, validation, store, runtime, adopt, domain: api,
  platform: {
    createIdb: idbPlatform.createIdb,
    createStorage: storagePlatform.createStorage,
    safeGetItem: storagePlatform.safeGetItem,
    safeSetItem: storagePlatform.safeSetItem,
    readJson: storagePlatform.readJson
  }
});
