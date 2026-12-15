// ===========================================================================
// VALIDARE / SANITIZARE — funcții pure, extrase din js/core.js și js/versions.js.
//
// Nu depinde de DOM, de `state`, de `MODE` sau de `SHIFT_NAMES`. Tot ce ține de
// mod se injectează prin obiectul `deps` (ultimul parametru al funcțiilor care
// au nevoie de el). Contractul:
//   - isValidDateKey(dk): boolean     opțional; implicit cel din ./dates.js
//   - daysInMonth(an, lună): number   opțional; implicit cel din ./dates.js
//   - dateKey(an, lună, zi): string   opțional; implicit cel din ./dates.js
//   - maxShiftValue: number           valoarea maximă validă a unei ture
//                                     (legacy: SHIFT_NAMES.length - 1; fallback 10)
//   - parseShiftValue(raw): number|null  opțional; doar pentru string-uri din
//                                     schedule (nu se aplică la pinned)
//   - isWorkShift(v): boolean         obligatoriu la sanitizePinned
//   - keepOnClear: number[]           obligatoriu la sanitizePinned
//   - normalizeEmployee(emp): void    opțional; primește copia angajatului
//   - warn(...args): void             opțional; prinde erorile normalizatorului
//   - random(): number                opțional; doar pentru ID-urile de versiune
//                                     duplicate (implicit Math.random)
//   - now(): string                   opțional; pentru createdAt lipsă
//
// BEHAVIOR: funcțiile oglindesc exact regulile din js/core.js / js/versions.js,
// inclusiv cazurile ciudate (ex.: o zi de grafic validă dar goală rămâne în
// schedule; consemnul acceptă 0..7; marcajele de versiune nu verifică luna reală).
//
// PUREȚE: funcțiile întorc date noi și NU modifică argumentele. Legacy muta
// angajații, `s.versions`/`s.finalVersions` și (prin apel) obiectul primit;
// la integrare rezultatul trebuie atribuit înapoi în stare.
// ===========================================================================

import {
  daysInMonth as defaultDaysInMonth,
  dateKey as defaultDateKey,
  isValidDateKey as defaultIsValidDateKey
} from './dates.js';

// Legacy: `(typeof SHIFT_NAMES !== 'undefined' ? SHIFT_NAMES.length : 11) - 1`.
// Fără SHIFT_NAMES în modul, păstrăm fallback-ul 11 - 1; modulele reale injectează
// SHIFT_NAMES.length - 1 (Exploatare 8, Dispecer 10, DEDL 19).
const LEGACY_FALLBACK_MAX_SHIFT_VALUE = 10;

function maxShiftValueOf(deps) {
  return deps && typeof deps.maxShiftValue === 'number'
    ? deps.maxShiftValue
    : LEGACY_FALLBACK_MAX_SHIFT_VALUE;
}

function dateUtilsOf(deps) {
  return {
    isValidDateKey: deps && typeof deps.isValidDateKey === 'function'
      ? deps.isValidDateKey
      : defaultIsValidDateKey,
    daysInMonth: deps && typeof deps.daysInMonth === 'function'
      ? deps.daysInMonth
      : defaultDaysInMonth,
    dateKey: deps && typeof deps.dateKey === 'function'
      ? deps.dateKey
      : defaultDateKey
  };
}

function requireFunction(deps, name) {
  const fn = deps && deps[name];
  if (typeof fn !== 'function') {
    throw new TypeError('validation: deps.' + name + ' trebuie să fie o funcție');
  }
  return fn;
}

// ── Angajați ────────────────────────────────────────────────────────────────

// Id-urile ajung în HTML în handlere inline (`onclick="openEditModal(5)"`), deci
// un id care nu e număr întreg pozitiv se normalizează O DATĂ, la intrare.
// Duplicatele primesc id nou, intrările care nu sunt obiecte se aruncă.
// `id` valid = Number.isInteger(id) && id > 0 (string-urile numerice trec, ca în legacy).
export function sanitizeEmployees(emps, deps = {}) {
  const list = Array.isArray(emps)
    ? emps.filter(e => e && typeof e === 'object' && !Array.isArray(e))
    : [];
  const used = new Set();
  let next = 1;
  list.forEach(e => {
    const n = Number(e.id);
    if (Number.isInteger(n) && n > 0 && n >= next) next = n + 1;
  });
  const normalizeEmployee = typeof deps.normalizeEmployee === 'function'
    ? deps.normalizeEmployee
    : null;
  // Legacy păstrează doar `console.warn('normalizeEmployee:', err)`; injectabil
  // pentru testare, dar comportamentul implicit e identic.
  const warn = typeof deps.warn === 'function' ? deps.warn : console.warn;
  return list.map(src => {
    const e = { ...src };            // copie superficială: intrarea nu se modifică
    let id = Number(src.id);
    if (!Number.isInteger(id) || id <= 0 || used.has(id)) id = next++;
    used.add(id);
    e.id = id;
    e.name = (typeof src.name === 'string'
      ? src.name
      : src.name == null ? '' : String(src.name)).slice(0, 120);
    if (normalizeEmployee) {
      try {
        normalizeEmployee(e);
      } catch (err) {
        warn('normalizeEmployee:', err);
      }
    }
    return e;
  });
}

// ── Ture / grafic ───────────────────────────────────────────────────────────

// Valoare numerică validă 0..maxV; string-urile pot fi acceptate doar prin
// MODE.parseShiftValue (injectat) și doar dacă rezultatul e integer în interval.
export function coerceShiftValue(v, maxV, deps = {}) {
  if (Number.isInteger(v) && v >= 0 && v <= maxV) return v;
  if (typeof v === 'string' && typeof deps.parseShiftValue === 'function') {
    const parsed = deps.parseShiftValue(v);
    if (Number.isInteger(parsed) && parsed >= 0 && parsed <= maxV) return parsed;
  }
  return null;
}

export function invalidImportMessage(n) {
  return n + (n === 1
    ? ' valoare/cod invalid a fost ignorat.'
    : ' valori/coduri invalide au fost ignorate.');
}

// `dropped` numără: cheile de dată invalide, zilele care nu sunt obiecte și
// fiecare valoare de tură invalidă. O zi validă dar goală rămâne `{}` (legacy).
export function sanitizeSchedule(schedule, deps = {}) {
  const out = {};
  let dropped = 0;
  const maxV = maxShiftValueOf(deps);
  if (!schedule || typeof schedule !== 'object' || Array.isArray(schedule)) {
    return { schedule: out, dropped };
  }
  const { isValidDateKey } = dateUtilsOf(deps);
  for (const dk in schedule) {
    if (!isValidDateKey(dk)) { dropped++; continue; }
    const src = schedule[dk];
    if (!src || typeof src !== 'object' || Array.isArray(src)) { dropped++; continue; }
    const day = {};
    for (const eid in src) {
      const v = coerceShiftValue(src[eid], maxV, deps);
      if (v === null) { dropped++; continue; }
      day[eid] = v;
    }
    out[dk] = day;
  }
  return { schedule: out, dropped };
}

// Turele fixate manual: doar date valide, valori integer în interval, care sunt
// ture de lucru în mod și NU sunt în keepOnClear (CO/CM/INST etc.). Ziua se
// păstrează doar dacă are cel puțin o valoare. Nu trece string-urile prin
// parseShiftValue (legacy nu o face).
export function sanitizePinned(p, deps = {}) {
  const out = {};
  if (!p || typeof p !== 'object' || Array.isArray(p)) return out;
  const maxV = maxShiftValueOf(deps);
  const { isValidDateKey } = dateUtilsOf(deps);
  const isWorkShift = requireFunction(deps, 'isWorkShift');
  if (!Array.isArray(deps.keepOnClear)) {
    throw new TypeError('validation: deps.keepOnClear trebuie să fie un array');
  }
  const keepOnClear = deps.keepOnClear;
  for (const dk in p) {
    if (!isValidDateKey(dk)) continue;
    const src = p[dk];
    if (!src || typeof src !== 'object' || Array.isArray(src)) continue;
    const day = {};
    for (const eid in src) {
      const v = src[eid];
      if (!Number.isInteger(v) || v < 0 || v > maxV) continue;
      if (!isWorkShift(v) || keepOnClear.includes(v)) continue;
      day[eid] = v;
    }
    if (Object.keys(day).length) out[dk] = day;
  }
  return out;
}

// ── Luni generate ───────────────────────────────────────────────────────────

// O lună e „plină" dacă fiecare angajat are o intrare în fiecare zi. `s` are
// forma { employees, schedule } (nu depinde de restul stării).
export function monthFullyFilled(s, year, month, deps = {}) {
  const n = s.employees ? s.employees.length : 0;
  if (!n) return false;
  const { daysInMonth, dateKey } = dateUtilsOf(deps);
  const dim = daysInMonth(year, month);
  for (let d = 1; d <= dim; d++) {
    const day = s.schedule && s.schedule[dateKey(year, month, d)];
    if (!day || Object.keys(day).length < n) return false;
  }
  return true;
}

export function inferGeneratedMonths(s, deps = {}) {
  const out = {};
  const seen = new Set();
  for (const k in (s.schedule || {})) {
    const p = k.slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(p) || seen.has(p)) continue;
    seen.add(p);
    const y = parseInt(p.slice(0, 4), 10);
    const m = parseInt(p.slice(5, 7), 10);
    if (monthFullyFilled(s, y, m, deps)) out[p] = true;
  }
  return out;
}

// Marcajele existente sunt autoritative (o lună rămâne înghețată și după ce
// adaugi un angajat). Pentru state-urile foarte vechi, fără marcaje, lunile
// pline din grafic sunt deduse o singură dată.
export function sanitizeGeneratedMonths(g, s, deps = {}) {
  const hasData = p => Object.keys(s.schedule || {}).some(k => k.startsWith(p + '-'));
  const out = {};
  if (g && typeof g === 'object' && !Array.isArray(g)) {
    for (const p in g) {
      if (!/^\d{4}-\d{2}$/.test(p) || !g[p]) continue;
      if (hasData(p)) out[p] = true;
    }
  }
  const inferred = inferGeneratedMonths(s, deps);
  for (const p in inferred) {
    if (!(p in out)) out[p] = true;
  }
  return out;
}

// ── Consemn / alte ore / marcaje de lună (pentru versiuni) ──────────────────

// Extras din versionSanitizeConsemn. Valorile consemnului sunt bitmask-uri
// 0..7 (legacy); cheile de zi trec prin isValidDateKey.
export function sanitizeConsemn(raw, deps = {}) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  const { isValidDateKey } = dateUtilsOf(deps);
  for (const dk in raw) {
    if (!isValidDateKey(dk)) continue;
    const src = raw[dk];
    if (!src || typeof src !== 'object' || Array.isArray(src)) continue;
    const day = {};
    for (const eid in src) {
      const v = src[eid];
      if (Number.isInteger(v) && v >= 0 && v <= 7) day[String(eid)] = v;
    }
    if (Object.keys(day).length) out[dk] = day;
  }
  return out;
}

// Extras din versionSanitizeExtraHours: cheie lună YYYY-MM în 1900..2099,
// valoare numerică finită > 0 (acceptă virgulă zecimală), rotunjită la 0,1.
export function sanitizeExtraHours(raw, ids) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  const hasIds = ids && typeof ids.has === 'function';
  for (const mk in raw) {
    if (!/^\d{4}-\d{2}$/.test(mk)) continue;
    const y = +mk.slice(0, 4);
    const m = +mk.slice(5, 7);
    if (y < 1900 || y > 2099 || m < 1 || m > 12) continue;
    const src = raw[mk];
    if (!src || typeof src !== 'object' || Array.isArray(src)) continue;
    const day = {};
    for (const eid in src) {
      if (hasIds && !ids.has(String(eid))) continue;
      const v = Number(String(src[eid]).replace(',', '.'));
      if (!Number.isFinite(v) || v <= 0) continue;
      day[String(eid)] = Math.round(v * 10) / 10;
    }
    if (Object.keys(day).length) out[mk] = day;
  }
  return out;
}

// Extras din versionSanitizeMonthFlags: doar forma YYYY-MM și valoarea truthy
// (legacy nu verifică luna reală și păstrează cheile deja existente).
export function sanitizeMonthFlags(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const mk in raw) {
    if (/^\d{4}-\d{2}$/.test(mk) && raw[mk]) out[mk] = true;
  }
  return out;
}

// Extras din versionSanitizeData. `consemn`/`extraHours` se păstrează doar
// dacă existau în datele originale (semnal pentru modulele care le folosesc).
export function sanitizeVersionData(data, deps = {}) {
  data = data || {};
  const out = {
    schedule: sanitizeSchedule(data.schedule || {}, deps).schedule,
    pinned: sanitizePinned(data.pinned || {}, deps),
    generatedMonths: sanitizeMonthFlags(data.generatedMonths || {})
  };
  if ('consemn' in data) out.consemn = sanitizeConsemn(data.consemn || {}, deps);
  if ('extraHours' in data) out.extraHours = sanitizeExtraHours(data.extraHours || {});
  return out;
}

// ── Versiuni ────────────────────────────────────────────────────────────────

// Id-urile ajung și ele în handlere inline, deci acceptăm doar caractere sigure
// (^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$); altfel se regenerează `lună-vSeq`.
// Duplicatele primesc sufix aleator (legacy), `idMap` (opțional, Map) reține
// vechiul id -> id-ul nou pentru remapare. `seq` nu se deduplică (legacy).
export function sanitizeVersionsGeneric(raw, idMap = null, deps = {}) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  const random = typeof deps.random === 'function' ? deps.random : Math.random;
  const now = typeof deps.now === 'function'
    ? deps.now
    : () => new Date().toISOString();
  for (const v of raw) {
    if (!v || typeof v !== 'object' || !/^\d{4}-\d{2}$/.test(String(v.month || ''))) continue;
    let seq = Number.isInteger(v.seq) && v.seq > 0 ? v.seq : out.length + 1;
    const oldId = String(v.id || '');
    let id = /^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(oldId) ? oldId : '';
    if (!id) id = v.month + '-v' + seq;
    while (seen.has(id)) id = v.month + '-v' + seq + '-' + random().toString(36).slice(2, 6);
    seen.add(id);
    if (idMap && oldId && !idMap.has(oldId)) idMap.set(oldId, id);
    const status = ['draft', 'final', 'auto', 'archived'].includes(v.status)
      ? v.status
      : 'draft';
    out.push({
      id,
      month: String(v.month),
      seq,
      status,
      label: String(v.label || '').slice(0, 120),
      note: String(v.note || '').slice(0, 500),
      createdAt: String(v.createdAt || now()),
      data: sanitizeVersionData(v.data || {}, deps)
    });
  }
  return out;
}

// Curăță `versions` și `finalVersions`. Întoarce `{ versions, finalVersions }`
// (nu modifică `s`): la integrare se atribuie înapoi în stare.
// `finalVersions` se remapează prin idMap dacă valoarea veche a fost regenerată;
// intrările fără un id existent se șterg. Cheile de lună nu se validează (legacy).
export function sanitizeVersionsState(s, deps = {}) {
  const idMap = new Map();
  const versions = sanitizeVersionsGeneric(s.versions, idMap, deps);
  let finalVersions = s.finalVersions;
  if (!finalVersions || typeof finalVersions !== 'object' || Array.isArray(finalVersions)) {
    finalVersions = {};
  } else {
    finalVersions = { ...finalVersions };   // copie: `s` rămâne neatins
  }
  const ids = new Set(versions.map(v => v.id));
  for (const mk in finalVersions) {
    let fid = finalVersions[mk];
    if (fid && !ids.has(fid) && idMap.has(String(fid))) fid = idMap.get(String(fid));
    if (ids.has(fid)) finalVersions[mk] = fid;
    else delete finalVersions[mk];
  }
  return { versions, finalVersions };
}
