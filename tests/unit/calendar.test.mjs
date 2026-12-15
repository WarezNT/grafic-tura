// Teste unitare pentru src/core/domain/dates.js și src/core/domain/holidays.js.
// Rulează fără browser: node --test tests/unit/calendar.test.mjs
import test, { beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

import {
  daysInMonth, pad, dateKey, monthKey, isValidDateKey, getMonthName
} from '../../src/core/domain/dates.js';
import {
  HOLIDAY_SETTINGS_KEY,
  defaultHolidaySettings, loadHolidaySettings, saveHolidaySettings,
  getBaseHolidays, getLegalHolidays, getLegalHolidaysFor,
  workingDays, workingDaysFor
} from '../../src/core/domain/holidays.js';

const holidayOn = (list, name) => (list.find(h => h.name === name) || {}).date;
const nameByDate = list => new Map(list.map(h => [h.date, h.name]));

// Fiecare test pornește cu un localStorage-stub gol și cache-ul de sărbători resetat.
let storage;
let savedLocalStorageDescriptor;

function installMemoryStorage() {
  const data = new Map();
  const stub = {
    getItem: key => (data.has(String(key)) ? data.get(String(key)) : null),
    setItem: (key, value) => { data.set(String(key), String(value)); },
    removeItem: key => { data.delete(String(key)); },
    clear: () => { data.clear(); }
  };
  Object.defineProperty(globalThis, 'localStorage', {
    value: stub, configurable: true, writable: true
  });
  return stub;
}

beforeEach(() => {
  savedLocalStorageDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  storage = installMemoryStorage();
  // Scrie setările implicite și golește cache-ul de sărbători din testul anterior.
  saveHolidaySettings(defaultHolidaySettings());
});

afterEach(() => {
  if (savedLocalStorageDescriptor) {
    Object.defineProperty(globalThis, 'localStorage', savedLocalStorageDescriptor);
  } else {
    delete globalThis.localStorage;
  }
});

test('helpers de dată: zile/luni, pad, chei și numele lunilor', () => {
  assert.equal(daysInMonth(2026, 1), 31);
  assert.equal(daysInMonth(2026, 2), 28);
  assert.equal(daysInMonth(2028, 2), 29);
  assert.equal(daysInMonth(2026, 4), 30);
  assert.equal(daysInMonth(2026, 12), 31);

  assert.equal(pad(0), '00');
  assert.equal(pad(1), '01');
  assert.equal(pad(9), '09');
  assert.equal(pad(10), '10');
  assert.equal(pad(100), '100');

  assert.equal(dateKey(2026, 1, 5), '2026-01-05');
  assert.equal(dateKey(2026, 2, 3), '2026-02-03');
  assert.equal(dateKey(2026, 12, 31), '2026-12-31');
  assert.equal(monthKey(2026, 1), '2026-01');
  assert.equal(monthKey(2026, 12), '2026-12');

  assert.equal(getMonthName(1), 'Ianuarie');
  assert.equal(getMonthName(2), 'Februarie');
  assert.equal(getMonthName(6), 'Iunie');
  assert.equal(getMonthName(11), 'Noiembrie');
  assert.equal(getMonthName(12), 'Decembrie');
  assert.equal(getMonthName(0), undefined);
  assert.equal(getMonthName(13), undefined);
});

test('isValidDateKey: formă, dată reală și intervalul 1900–2099', () => {
  assert.equal(isValidDateKey('2026-01-01'), true);
  assert.equal(isValidDateKey('2026-02-28'), true);
  assert.equal(isValidDateKey('2026-12-31'), true);
  assert.equal(isValidDateKey('2027-05-02'), true);
  assert.equal(isValidDateKey('2028-02-29'), true);
  assert.equal(isValidDateKey('2000-02-29'), true);

  assert.equal(isValidDateKey('2026-02-30'), false);
  assert.equal(isValidDateKey('2026-02-29'), false);
  assert.equal(isValidDateKey('2027-02-29'), false);
  assert.equal(isValidDateKey('1900-02-29'), false);
  assert.equal(isValidDateKey('2026-04-31'), false);
  assert.equal(isValidDateKey('2026-13-01'), false);
  assert.equal(isValidDateKey('2026-00-10'), false);
  assert.equal(isValidDateKey('2026-01-00'), false);
  assert.equal(isValidDateKey('2026-1-1'), false);
  assert.equal(isValidDateKey('20260101'), false);
  assert.equal(isValidDateKey('2026-01-01T00:00:00'), false);
  assert.equal(isValidDateKey(''), false);
  assert.equal(isValidDateKey(null), false);
  assert.equal(isValidDateKey(undefined), false);

  assert.equal(isValidDateKey('1899-12-31'), false);
  assert.equal(isValidDateKey('1900-01-01'), true);
  assert.equal(isValidDateKey('2099-12-31'), true);
  assert.equal(isValidDateKey('2100-01-01'), false);
});

test('baza 2027: 17 zile libere legale, cu datele și denumirile verificate', () => {
  const base = getBaseHolidays(2027);
  const list = getLegalHolidays(2027);

  assert.equal(base.length, 17);
  assert.equal(list.length, 17);

  const byDate = nameByDate(list);
  assert.equal(byDate.get('2027-01-01'), 'Anul Nou');
  assert.equal(byDate.get('2027-01-02'), 'Anul Nou');
  assert.equal(byDate.get('2027-01-06'), 'Boboteaza');
  assert.equal(byDate.get('2027-01-07'), 'Sf. Ioan Botezătorul');
  assert.equal(byDate.get('2027-01-24'), 'Unirea Principatelor Române');
  assert.equal(byDate.get('2027-04-30'), 'Vinerea Mare');
  assert.equal(byDate.get('2027-05-01'), 'Ziua Muncii');
  assert.equal(byDate.get('2027-05-02'), 'Paștele');
  assert.equal(byDate.get('2027-05-03'), 'A doua zi de Paște');
  assert.equal(byDate.get('2027-06-01'), 'Ziua Copilului');
  assert.equal(byDate.get('2027-06-20'), 'Rusaliile');
  assert.equal(byDate.get('2027-06-21'), 'A doua zi de Rusalii');
  assert.equal(byDate.get('2027-08-15'), 'Adormirea Maicii Domnului');
  assert.equal(byDate.get('2027-11-30'), 'Sf. Andrei');
  assert.equal(byDate.get('2027-12-01'), 'Ziua Națională');
  assert.equal(byDate.get('2027-12-25'), 'Crăciunul');
  assert.equal(byDate.get('2027-12-26'), 'Crăciunul');

  // Lista e ordonată cronologic și are 17 date distincte, toate în 2027.
  const dates = list.map(h => h.date);
  assert.deepEqual(dates, [...dates].sort());
  assert.equal(new Set(dates).size, 17);
  assert.ok(dates.every(d => /^2027-\d{2}-\d{2}$/.test(d)));
  assert.ok(list.every(h => typeof h.name === 'string' && h.name.trim().length > 0));

  // Baza 2027–2030 are câte 17 zile fiecare.
  for (const y of [2027, 2028, 2029, 2030]) assert.equal(getBaseHolidays(y).length, 17);
});

test('Paște ortodox vs. catolic (2026, 2027, 2028)', () => {
  // 2026: calcul dinamic (nu e în baza 2027–2030).
  const orth2026 = getBaseHolidays(2026);
  const cath2026 = getLegalHolidaysFor({ easterCalendar: 'catholic' }, 2026);
  assert.equal(holidayOn(orth2026, 'Vinerea Mare'), '2026-04-10');
  assert.equal(holidayOn(orth2026, 'Paștele'), '2026-04-12');
  assert.equal(holidayOn(orth2026, 'A doua zi de Paște'), '2026-04-13');
  assert.equal(holidayOn(orth2026, 'Rusaliile'), '2026-05-31');
  assert.equal(holidayOn(orth2026, 'A doua zi de Rusalii'), '2026-06-01');
  assert.equal(holidayOn(cath2026, 'Vinerea Mare'), '2026-04-03');
  assert.equal(holidayOn(cath2026, 'Paștele'), '2026-04-05');
  assert.equal(holidayOn(cath2026, 'A doua zi de Paște'), '2026-04-06');
  assert.equal(holidayOn(cath2026, 'Rusaliile'), '2026-05-24');
  assert.equal(holidayOn(cath2026, 'A doua zi de Rusalii'), '2026-05-25');

  // 2027: baza verificată are Paștele ortodox pe 2 mai; catolicii pe 28 martie.
  const orth2027 = getLegalHolidays(2027);
  const cath2027 = getLegalHolidaysFor({ easterCalendar: 'catholic' }, 2027);
  assert.equal(holidayOn(orth2027, 'Vinerea Mare'), '2027-04-30');
  assert.equal(holidayOn(orth2027, 'Paștele'), '2027-05-02');
  assert.equal(holidayOn(cath2027, 'Vinerea Mare'), '2027-03-26');
  assert.equal(holidayOn(cath2027, 'Paștele'), '2027-03-28');
  assert.equal(holidayOn(cath2027, 'A doua zi de Paște'), '2027-03-29');
  assert.equal(holidayOn(cath2027, 'Rusaliile'), '2027-05-16');
  assert.equal(holidayOn(cath2027, 'A doua zi de Rusalii'), '2027-05-17');
  // Zilele mobile ortodoxe nu rămân în lista catolică; cele fixe rămân.
  assert.equal(cath2027.some(h => h.date === '2027-05-02'), false);
  assert.equal(cath2027.some(h => h.date === '2027-05-03'), false);
  assert.equal(cath2027.some(h => h.date === '2027-04-30'), false);
  assert.equal(nameByDate(cath2027).get('2027-01-01'), 'Anul Nou');
  assert.equal(nameByDate(cath2027).get('2027-06-01'), 'Ziua Copilului');

  // 2028: cele două Paște coincid (16 aprilie), deci listele mobile sunt identice.
  const orth2028 = getLegalHolidays(2028);
  const cath2028 = getLegalHolidaysFor({ easterCalendar: 'catholic' }, 2028);
  assert.equal(holidayOn(orth2028, 'Paștele'), '2028-04-16');
  assert.equal(holidayOn(cath2028, 'Paștele'), '2028-04-16');
  assert.deepEqual(cath2028, orth2028);

  // Fără easterCalendar (sau angajat null) se folosește calendarul ortodox.
  assert.deepEqual(getLegalHolidaysFor({}, 2027), getLegalHolidays(2027));
  assert.deepEqual(getLegalHolidaysFor(null, 2027), getLegalHolidays(2027));
});

test('workingDays(2026, 1) = 18; totalul anului 2026 = 250 zile lucrătoare', () => {
  assert.equal(workingDays(2026, 1), 18);
  assert.equal(workingDays(2026, 10), 22);

  let total = 0;
  for (let m = 1; m <= 12; m++) total += workingDays(2026, m);
  assert.equal(total, 250);
});

test('toate sărbătorile 2026 dezactivate (localStorage) => workingDays numără zilele, nu întoarce null', () => {
  const baseDates = getBaseHolidays(2026).map(h => h.date);
  const settings = defaultHolidaySettings();
  settings.disabled['2026'] = baseDates;
  saveHolidaySettings(settings);

  // Setările au ajuns efectiv în stub-ul de localStorage.
  const stored = JSON.parse(storage.getItem(HOLIDAY_SETTINGS_KEY));
  assert.deepEqual(stored.disabled['2026'], baseDates);

  assert.deepEqual(getLegalHolidays(2026), []);
  assert.equal(workingDays(2026, 1), 22);
  assert.equal(workingDays(2026, 6), 22);
  assert.notEqual(workingDays(2026, 1), null);

  // Doar weekendurile mai rămân: 261 de zile lucrătoare în 2026.
  let total = 0;
  for (let m = 1; m <= 12; m++) total += workingDays(2026, m);
  assert.equal(total, 261);
});

test('setări custom/disable: adăugare, redenumire, validare și cache invalidat', () => {
  // Umple cache-ul cu lista de bază înainte de schimbarea setărilor.
  assert.equal(getLegalHolidays(2027).length, 17);

  const settings = defaultHolidaySettings();
  settings.disabled['2027'] = ['2027-01-01', '2027-02-30', 'nu-e-data', 42, null];
  settings.custom['2027'] = [
    { date: '2027-01-05', name: '  Ziua Firmei  ' },   // zi nouă; numele se taie
    { date: '2027-01-02', name: 'Anul Nou (firmă)' },  // redenumește o zi de bază
    { date: '2027-01-06', name: '   ' },               // nume gol => „Sărbătoare”
    { date: '2027-01-07' },                            // fără nume => „Sărbătoare”
    { date: '2026-01-05', name: 'Alt an' },            // respins: alt an
    { date: '2026-02-30', name: 'Data invalidă' },     // respins: dată invalidă
    'nu-e-obiect', null
  ];
  saveHolidaySettings(settings);
  assert.equal(storage.getItem(HOLIDAY_SETTINGS_KEY), JSON.stringify(settings));

  const list = getLegalHolidays(2027);
  const byDate = nameByDate(list);

  // Cache-ul a fost invalidat: se vede imediat efectul setărilor noi.
  assert.equal(list.length, 17); // 17 - 1 dezactivată + 1 custom nou
  assert.equal(byDate.has('2027-01-01'), false);
  assert.equal(byDate.get('2027-01-02'), 'Anul Nou (firmă)');
  assert.equal(byDate.get('2027-01-05'), 'Ziua Firmei');
  assert.equal(byDate.get('2027-01-06'), 'Sărbătoare');
  assert.equal(byDate.get('2027-01-07'), 'Sărbătoare');
  assert.equal(byDate.get('2027-01-24'), 'Unirea Principatelor Române');

  // Intrările invalide (dată invalidă, alt an, tip greșit) sunt ignorate.
  assert.equal(list.some(h => h.date === '2026-01-05'), false);
  assert.equal(list.some(h => h.date === '2026-02-30'), false);
  const dates = list.map(h => h.date);
  assert.deepEqual(dates, [...dates].sort());
  assert.ok(dates.every(d => d.startsWith('2027-')));

  // O zi custom poate readăuga o zi de bază dezactivată, cu nume nou.
  const readded = defaultHolidaySettings();
  readded.disabled['2027'] = ['2027-01-01'];
  readded.custom['2027'] = [{ date: '2027-01-01', name: 'Anul Nou (re-adăugat)' }];
  saveHolidaySettings(readded);
  const list2 = getLegalHolidays(2027);
  assert.equal(list2.length, 17);
  assert.equal(nameByDate(list2).get('2027-01-01'), 'Anul Nou (re-adăugat)');
});

test('loadHolidaySettings: JSON lipsă/corupt și normalizarea câmpurilor', () => {
  assert.deepEqual(loadHolidaySettings(), defaultHolidaySettings()); // stub gol

  storage.setItem(HOLIDAY_SETTINGS_KEY, '{nu-e-json');
  assert.deepEqual(loadHolidaySettings(), defaultHolidaySettings());

  storage.setItem(HOLIDAY_SETTINGS_KEY, 'null');
  assert.deepEqual(loadHolidaySettings(), defaultHolidaySettings());

  storage.setItem(HOLIDAY_SETTINGS_KEY, JSON.stringify({ version: 9, disabled: [], custom: 'x' }));
  assert.deepEqual(loadHolidaySettings(), { version: 1, disabled: {}, custom: {} });

  const raw = {
    version: 9,
    disabled: { 2027: ['2027-01-01'] },
    custom: { 2027: [{ date: '2027-01-05', name: 'Ziua Firmei' }] }
  };
  storage.setItem(HOLIDAY_SETTINGS_KEY, JSON.stringify(raw));
  const loaded = loadHolidaySettings();
  assert.equal(loaded.version, 1);
  assert.deepEqual(loaded.disabled['2027'], ['2027-01-01']);
  assert.deepEqual(loaded.custom['2027'], [{ date: '2027-01-05', name: 'Ziua Firmei' }]);
});

test('fallback fără localStorage (mediu Node): citire implicită și salvare fără excepție', () => {
  delete globalThis.localStorage;

  assert.deepEqual(loadHolidaySettings(), defaultHolidaySettings());

  const settings = {
    version: 1,
    disabled: { 2027: ['2027-01-01'] },
    custom: { 2027: [] }
  };
  assert.equal(saveHolidaySettings(settings), settings);
  assert.deepEqual(saveHolidaySettings(), defaultHolidaySettings());

  // Fără persistență, se folosesc setările implicite, dar funcțiile rămân utilizabile.
  assert.equal(getLegalHolidays(2027).length, 17);
  assert.equal(workingDays(2026, 1), 18);
  assert.equal(workingDaysFor({ easterCalendar: 'catholic' }, 2027, 4), 22);
});

test('workingDaysFor: angajatul catolic folosește zilele mobile catolice', () => {
  // Aprilie 2027: Vinerea Mare ortodoxă (30 apr) e în aprilie; cea catolică e în martie.
  assert.equal(workingDays(2027, 4), 21);
  assert.equal(workingDaysFor({ easterCalendar: 'catholic' }, 2027, 4), 22);
  // Iunie 2027: A doua zi de Rusalii ortodoxă (21 iun) e lucrătoare; la catolici nu.
  assert.equal(workingDays(2027, 6), 20);
  assert.equal(workingDaysFor({ easterCalendar: 'catholic' }, 2027, 6), 21);

  // Default-ul este ortodox (angajat fără câmp, null sau calendar necunoscut).
  assert.equal(workingDaysFor({}, 2027, 4), 21);
  assert.equal(workingDaysFor({ easterCalendar: 'orthodox' }, 2027, 4), 21);
  assert.equal(workingDaysFor({ easterCalendar: 'altceva' }, 2027, 4), 21);
  assert.equal(workingDaysFor(null, 2027, 4), 21);
});

test('an în afara intervalului 1900–2099: workingDays => null, listele => []', () => {
  assert.equal(workingDays(1899, 12), null);
  assert.equal(workingDays(2100, 1), null);
  assert.equal(workingDaysFor({ easterCalendar: 'catholic' }, 2100, 1), null);
  assert.equal(workingDaysFor(null, 1899, 1), null);

  assert.deepEqual(getLegalHolidays(1899), []);
  assert.deepEqual(getLegalHolidays(2100), []);
  assert.deepEqual(getLegalHolidaysFor({ easterCalendar: 'catholic' }, 2100), []);

  // Capetele intervalului rămân funcționale.
  assert.equal(typeof workingDays(1900, 1), 'number');
  assert.equal(typeof workingDays(2099, 12), 'number');
  assert.ok(getLegalHolidays(1900).length > 0);
  assert.ok(getLegalHolidays(2099).length > 0);
});
