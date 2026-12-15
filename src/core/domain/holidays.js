// ===========================================================================
// SĂRBĂTORI LEGALE — sursă comună pentru toate modulele (ES module).
// - bază verificată 2027–2030 (database) + calcul dinamic pentru ceilalți ani;
// - setări partajate în localStorage: zile dezactivate + zile adăugate/editate;
// - calendar per angajat: Paștele ortodox (implicit) sau catolic;
// - `getLegalHolidays(y)` rămâne API-ul folosit de module (prin bridge-ul global
//   din entry).
// ===========================================================================
import { daysInMonth, dateKey, pad } from './dates.js';

export const HOLIDAY_SETTINGS_KEY = 'graficTura_sarbatori';

export const FIXED_HOLIDAYS = [
  ['01-01', 'Anul Nou'], ['01-02', 'Anul Nou'], ['01-06', 'Boboteaza'],
  ['01-07', 'Sf. Ioan Botezătorul'], ['01-24', 'Unirea Principatelor Române'],
  ['05-01', 'Ziua Muncii'], ['06-01', 'Ziua Copilului'], ['08-15', 'Adormirea Maicii Domnului'],
  ['11-30', 'Sf. Andrei'], ['12-01', 'Ziua Națională'], ['12-25', 'Crăciunul'], ['12-26', 'Crăciunul']
];

// Numele zilelor mobile — folosite ca să înlocuim Paștele ortodox cu cel catolic
// pentru angajații cu calendar catolic, fără să atingem sărbătorile fixe.
export const MOVABLE_NAMES = new Set([
  'Vinerea Mare', 'Paștele', 'A doua zi de Paște',
  'Rusaliile', 'A doua zi de Rusalii'
]);

// Bază verificată pentru 2027–2030 (sursa: foaia `Sarbatori` + calendarul legal).
// Pentru alți ani se calculează dinamic (fixe + Paștele ortodox).
export const HOLIDAYS_DB = {
  2027: [
    ['2027-01-01', 'Anul Nou'], ['2027-01-02', 'Anul Nou'], ['2027-01-06', 'Boboteaza'],
    ['2027-01-07', 'Sf. Ioan Botezătorul'], ['2027-01-24', 'Unirea Principatelor Române'],
    ['2027-04-30', 'Vinerea Mare'], ['2027-05-01', 'Ziua Muncii'],
    ['2027-05-02', 'Paștele'], ['2027-05-03', 'A doua zi de Paște'],
    ['2027-06-01', 'Ziua Copilului'], ['2027-06-20', 'Rusaliile'],
    ['2027-06-21', 'A doua zi de Rusalii'], ['2027-08-15', 'Adormirea Maicii Domnului'],
    ['2027-11-30', 'Sf. Andrei'], ['2027-12-01', 'Ziua Națională'],
    ['2027-12-25', 'Crăciunul'], ['2027-12-26', 'Crăciunul']
  ],
  2028: [
    ['2028-01-01', 'Anul Nou'], ['2028-01-02', 'Anul Nou'], ['2028-01-06', 'Boboteaza'],
    ['2028-01-07', 'Sf. Ioan Botezătorul'], ['2028-01-24', 'Unirea Principatelor Române'],
    ['2028-04-14', 'Vinerea Mare'], ['2028-04-16', 'Paștele'],
    ['2028-04-17', 'A doua zi de Paște'], ['2028-05-01', 'Ziua Muncii'],
    ['2028-06-01', 'Ziua Copilului'], ['2028-06-04', 'Rusaliile'],
    ['2028-06-05', 'A doua zi de Rusalii'], ['2028-08-15', 'Adormirea Maicii Domnului'],
    ['2028-11-30', 'Sf. Andrei'], ['2028-12-01', 'Ziua Națională'],
    ['2028-12-25', 'Crăciunul'], ['2028-12-26', 'Crăciunul']
  ],
  2029: [
    ['2029-01-01', 'Anul Nou'], ['2029-01-02', 'Anul Nou'], ['2029-01-06', 'Boboteaza'],
    ['2029-01-07', 'Sf. Ioan Botezătorul'], ['2029-01-24', 'Unirea Principatelor Române'],
    ['2029-04-06', 'Vinerea Mare'], ['2029-04-08', 'Paștele'],
    ['2029-04-09', 'A doua zi de Paște'], ['2029-05-01', 'Ziua Muncii'],
    ['2029-05-27', 'Rusaliile'], ['2029-05-28', 'A doua zi de Rusalii'],
    ['2029-06-01', 'Ziua Copilului'], ['2029-08-15', 'Adormirea Maicii Domnului'],
    ['2029-11-30', 'Sf. Andrei'], ['2029-12-01', 'Ziua Națională'],
    ['2029-12-25', 'Crăciunul'], ['2029-12-26', 'Crăciunul']
  ],
  2030: [
    ['2030-01-01', 'Anul Nou'], ['2030-01-02', 'Anul Nou'], ['2030-01-06', 'Boboteaza'],
    ['2030-01-07', 'Sf. Ioan Botezătorul'], ['2030-01-24', 'Unirea Principatelor Române'],
    ['2030-04-26', 'Vinerea Mare'], ['2030-04-28', 'Paștele'],
    ['2030-04-29', 'A doua zi de Paște'], ['2030-05-01', 'Ziua Muncii'],
    ['2030-06-01', 'Ziua Copilului'], ['2030-06-16', 'Rusaliile'],
    ['2030-06-17', 'A doua zi de Rusalii'], ['2030-08-15', 'Adormirea Maicii Domnului'],
    ['2030-11-30', 'Sf. Andrei'], ['2030-12-01', 'Ziua Națională'],
    ['2030-12-25', 'Crăciunul'], ['2030-12-26', 'Crăciunul']
  ]
};

export function _orthodoxEaster(y) {
  const a = y % 4, b = y % 7, c = y % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  const dt = new Date(y, month - 1, day);
  dt.setDate(dt.getDate() + 13);   // calendar iulian -> gregorian (1900–2099)
  return dt;
}

// Paștele catolic (algoritmul Meeus/Jones/Butcher, calendar gregorian).
export function _catholicEaster(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}

function _addDays(dt, n) { const r = new Date(dt); r.setDate(r.getDate() + n); return r; }
function _mk(dt, y) { return { date: dateKey(y, dt.getMonth() + 1, dt.getDate()), name: '' }; }

export function _movableHolidays(y, calendar) {
  const easter = calendar === 'catholic' ? _catholicEaster(y) : _orthodoxEaster(y);
  return [
    Object.assign(_mk(_addDays(easter, -2), y), { name: 'Vinerea Mare' }),
    Object.assign(_mk(easter, y), { name: 'Paștele' }),
    Object.assign(_mk(_addDays(easter, 1), y), { name: 'A doua zi de Paște' }),
    Object.assign(_mk(_addDays(easter, 49), y), { name: 'Rusaliile' }),
    Object.assign(_mk(_addDays(easter, 50), y), { name: 'A doua zi de Rusalii' })
  ];
}

function _fixedHolidays(y) {
  return FIXED_HOLIDAYS.map(([md, name]) => ({ date: y + '-' + md, name }));
}

function _computeBaseHolidays(y) {
  return _fixedHolidays(y).concat(_movableHolidays(y, 'orthodox'))
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Lista de bază (fără setări): din baza 2027–2030 sau calculată.
export function getBaseHolidays(y) {
  const db = HOLIDAYS_DB[y];
  if (db) return db.map(([date, name]) => ({ date, name }));
  return _computeBaseHolidays(y);
}

export function defaultHolidaySettings() {
  return { version: 1, disabled: {}, custom: {} };
}

// `globalThis.localStorage` e citit doar aici (și la salvare), cu fallback sigur
// când mediul nu are localStorage (ex. Node, testele unitare).
export function loadHolidaySettings() {
  try {
    const storage = globalThis.localStorage;
    if (!storage || typeof storage.getItem !== 'function') return defaultHolidaySettings();
    const raw = storage.getItem(HOLIDAY_SETTINGS_KEY);
    if (!raw) return defaultHolidaySettings();
    const s = JSON.parse(raw);
    if (!s || typeof s !== 'object') return defaultHolidaySettings();
    if (!s.disabled || typeof s.disabled !== 'object' || Array.isArray(s.disabled)) s.disabled = {};
    if (!s.custom || typeof s.custom !== 'object' || Array.isArray(s.custom)) s.custom = {};
    s.version = 1;
    return s;
  } catch (e) {
    return defaultHolidaySettings();
  }
}

export function saveHolidaySettings(settings) {
  const s = settings || defaultHolidaySettings();
  let storage = null;
  try {
    storage = globalThis.localStorage;
  } catch (e) {
    storage = null;   // accesul la localStorage poate arunca (ex. origine opacă)
  }
  if (storage && typeof storage.setItem === 'function') {
    storage.setItem(HOLIDAY_SETTINGS_KEY, JSON.stringify(s));
  }
  // Cache-urile locale se invalidează; aplicațiile reîncarcă pagina la întoarcere.
  _holidayCache = {};
  return s;
}

// Validare pentru datele din setări: formă + dată reală, fără limita 1900–2099
// (păstrată identică cu js/sarbatori.js; intervalul e impus de getLegalHolidays).
export function _validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8, 10);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
}

function _applyOverrides(list, y) {
  const s = loadHolidaySettings();
  const disList = Array.isArray(s.disabled[y]) ? s.disabled[y] : [];
  const custList = Array.isArray(s.custom[y]) ? s.custom[y] : [];
  const disabled = new Set(disList.filter(d => typeof d === 'string' && _validDate(d)));
  const custom = custList.filter(h => h && typeof h === 'object' && typeof h.date === 'string' && _validDate(h.date) && h.date.slice(0, 4) === String(y));
  const byDate = new Map();
  list.forEach(h => { if (!disabled.has(h.date)) byDate.set(h.date, { date: h.date, name: h.name }); });
  // O zi custom poate readăuga o zi de bază dezactivată și îi poate schimba numele.
  custom.forEach(h => byDate.set(h.date, { date: h.date, name: String(h.name || 'Sărbătoare').trim() || 'Sărbătoare' }));
  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

let _holidayCache = {};

// Lista globală (ortodoxă + setări), folosită de toate modulele.
export function getLegalHolidays(y) {
  if (!(y >= 1900 && y <= 2099)) return [];
  if (_holidayCache[y]) return _holidayCache[y];
  const list = _applyOverrides(getBaseHolidays(y), y);
  _holidayCache[y] = list;
  return list;
}

// Lista pentru un angajat: catolicii au zilele mobile de Paște catolice.
export function getLegalHolidaysFor(emp, y) {
  if (!(y >= 1900 && y <= 2099)) return [];
  const calendar = emp && emp.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
  if (calendar === 'orthodox') return getLegalHolidays(y);
  const fixed = getBaseHolidays(y).filter(h => !MOVABLE_NAMES.has(h.name));
  return _applyOverrides(fixed.concat(_movableHolidays(y, 'catholic')), y);
}

function _workingDaysFor(emp, y, m) {
  if (!(y >= 1900 && y <= 2099)) return null;
  const dim = daysInMonth(y, m);
  const prefix = y + '-' + pad(m);
  const holidays = emp ? getLegalHolidaysFor(emp, y) : getLegalHolidays(y);
  const holidaySet = new Set(holidays.filter(h => h.date.startsWith(prefix)).map(h => h.date));
  let wd = 0;
  for (let d = 1; d <= dim; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    if (dow === 0 || dow === 6) continue;
    if (holidaySet.has(dateKey(y, m, d))) continue;
    wd++;
  }
  return wd;
}

export function workingDays(y, m) { return _workingDaysFor(null, y, m); }
export function workingDaysFor(emp, y, m) { return _workingDaysFor(emp, y, m); }
