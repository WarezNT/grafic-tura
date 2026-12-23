// ===========================================================================
// ADOPȚIA STĂRII — funcții pure extrase din js/core.js.
//
// Punctul unic prin care trece orice stare venită din afară (localStorage,
// IndexedDB, fișier importat/backup): normalizează angajații, migrează
// specificul modului, validează graficul, versiunile și marcajele de lună.
//
// Nu depinde de DOM, de `state`, de `MODE` sau de `SHIFT_NAMES`. Tot ce ține de
// mod se injectează prin `deps`:
//   - maxShiftValue: number            opțional; de la validation.js (fallback 10)
//   - parseShiftValue(raw): number|null opțional; vezi validation.js
//   - isWorkShift(v): boolean          OBLIGATORIU (sanitizePinned îl cere, și
//                                      prin el și sanitizeVersionsState)
//   - keepOnClear: number[]            OBLIGATORIU (sanitizePinned îl cere)
//   - normalizeEmployee(emp): void     opțional; primește copia angajatului
//   - migrateState(s): void            OBLIGATORIU; rulează o singură dată,
//                                      după normalizarea angajaților și înainte
//                                      de validarea graficului (ca în legacy)
//   - isValidDateKey/daysInMonth/dateKey  opționale; implicit cele din dates.js
//   - warn(...args): void              opțional; prinde erorile normalizatorului
//   - random(): number                 opțional; doar pentru id-uri de versiune
//   - now(): string                    opțional; createdAt lipsă la versiuni
//   - today(): Date                    opțional; doar pentru fallback-ul de
//                                      currentMonth/currentYear (implicit new Date())
//
// BEHAVIOR: oglindește exact js/core.js (inclusiv ordinea pașilor și cazurile
// ciudate). Funcțiile MUTĂ obiectul `s` primit și sub-obiectele lui (schedule,
// pinned, consemn, extraHours, versions, finalVersions), exact ca funcțiile
// legacy, pentru ca integrarea să fie o simplă înlocuire a corpului lor:
//   syncLastEmployeeId(s): void        mută s.lastEmployeeId
//   nextEmployeeId(state): number      mută state.lastEmployeeId, întoarce noul id
//   pruneEmployeeMaps(s): void         șterge cheile de angajat inexistent
//   adoptState(s, deps): number        mută s; întoarce câte valori de grafic
//                                      au fost aruncate (clean.dropped legacy)
// ===========================================================================

import {
  sanitizeEmployees,
  sanitizeSchedule,
  sanitizePinned,
  sanitizeGeneratedMonths,
  sanitizeVersionsState
} from '../domain/validation.js';

// ── Last employee id ────────────────────────────────────────────────────────

// Următorul id de angajat nu se refolosește după ștergere: versiunile pot
// conține date pentru id-uri vechi, iar un angajat nou cu același id ar
// moșteni ture/consemn/extraHours care nu-i aparțin.
// Păstrează exact logica legacy, inclusiv scanarea versiunilor (schedule,
// pinned, consemn, extraHours din fiecare v.data).
export function syncLastEmployeeId(s) {
  let max = Number.isInteger(s.lastEmployeeId) ? s.lastEmployeeId : 0;
  (s.employees || []).forEach(e => { if (Number.isInteger(e.id) && e.id > max) max = e.id; });
  const scan = obj => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    for (const k in obj) {
      const day = obj[k];
      if (!day || typeof day !== 'object' || Array.isArray(day)) continue;
      for (const eid in day) {
        const n = Number(eid);
        if (Number.isInteger(n) && n > max) max = n;
      }
    }
  };
  // Nu refolosi un id încă prezent în date/versiuni (chiar dacă angajatul a fost șters).
  scan(s.schedule); scan(s.pinned); scan(s.consemn); scan(s.extraHours);
  if (Array.isArray(s.versions)) s.versions.forEach(v => {
    if (v && v.data && typeof v.data === 'object') {
      scan(v.data.schedule); scan(v.data.pinned); scan(v.data.consemn); scan(v.data.extraHours);
    }
  });
  s.lastEmployeeId = max;
}

// Următorul id liber: max(lastEmployeeId, id-urile angajaților) + 1. Ca în
// legacy, NU scanează versiunile (acolo o face syncLastEmployeeId la adoptarea
// stării). Mută `state.lastEmployeeId` și întoarce id-ul.
export function nextEmployeeId(state) {
  let max = Number.isInteger(state.lastEmployeeId) ? state.lastEmployeeId : 0;
  state.employees.forEach(e => { if (Number.isInteger(e.id) && e.id > max) max = e.id; });
  state.lastEmployeeId = max + 1;
  return state.lastEmployeeId;
}

// Elimină cheile care indică angajați inexistenți (import corupt/alte module).
// Altfel cheile orfane pot masca zile incomplete (verificările de completitudine
// numără Object.keys) sau pot moșteni date. Zilele rămase goale se șterg.
export function pruneEmployeeMaps(s) {
  const ids = new Set((s.employees || []).map(e => String(e.id)));
  const prune = obj => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    for (const k in obj) {
      const day = obj[k];
      if (!day || typeof day !== 'object' || Array.isArray(day)) { delete obj[k]; continue; }
      for (const eid in day) { if (!ids.has(String(eid))) delete day[eid]; }
      if (!Object.keys(day).length) delete obj[k];
    }
  };
  prune(s.schedule); prune(s.pinned); prune(s.consemn); prune(s.extraHours); prune(s.preservedCOCM);
}

// ── Adoptarea completă a stării ─────────────────────────────────────────────

// Ordinea pașilor este cea din legacy și contează:
//   1. angajații se validează ÎNTÂI (migrateState al modului iteră peste ei);
//   2. syncLastEmployeeId înainte de migrare (versiunile încă nesanitizate);
//   3. migrateState(s) o singură dată;
//   4. lună/an curente normalizate;
//   5. versions/finalVersions inițializate și sanitizate;
//   6. schedule/pinned sanitizate, prune, generatedMonths sanitizate;
//   7. pinned curățat de id-urile inexistente (un id refolosit ar moșteni fixări).
// Întoarce `clean.dropped` (numărul de valori invalide de grafic aruncate).
export function adoptState(s, deps = {}) {
  const migrateState = deps.migrateState;
  if (typeof migrateState !== 'function') {
    throw new TypeError('adoptState: deps.migrateState trebuie să fie o funcție');
  }

  s.employees = sanitizeEmployees(s.employees, deps);
  syncLastEmployeeId(s);
  migrateState(s);

  // Lună/an invalide din fișiere externe nu trebuie să ajungă în selecturi
  // (valoare NaN / gol). Fallback-ul e data curentă, ca în legacy.
  const now = typeof deps.today === 'function' ? deps.today() : new Date();
  if (!Number.isInteger(s.currentMonth) || s.currentMonth < 1 || s.currentMonth > 12) {
    s.currentMonth = now.getMonth() + 1;
  }
  if (!Number.isInteger(s.currentYear) || s.currentYear < 1900 || s.currentYear > 2099) {
    s.currentYear = now.getFullYear();
  }

  if (!Array.isArray(s.versions)) s.versions = [];
  if (!s.finalVersions || typeof s.finalVersions !== 'object' || Array.isArray(s.finalVersions)) {
    s.finalVersions = {};
  }
  // sanitizeVersionsState e pură: scrie rezultatul înapoi în stare (legacy
  // avea wrapper-ul care atribuia `s.versions`/`s.finalVersions`).
  const versions = sanitizeVersionsState(s, deps);
  s.versions = versions.versions;
  s.finalVersions = versions.finalVersions;

  const clean = sanitizeSchedule(s.schedule || {}, deps);
  s.schedule = clean.schedule;
  s.pinned = sanitizePinned(s.pinned || {}, deps);
  pruneEmployeeMaps(s);
  s.generatedMonths = sanitizeGeneratedMonths(s.generatedMonths, s, deps);
  // Angajații șterși nu trebuie să lase urme: un id refolosit ar moșteni fixări vechi.
  const ids = new Set(s.employees.map(e => String(e.id)));
  for (const dk in s.pinned) {
    for (const eid in s.pinned[dk]) { if (!ids.has(eid)) delete s.pinned[dk][eid]; }
    if (!Object.keys(s.pinned[dk]).length) delete s.pinned[dk];
  }
  return clean.dropped;
}
