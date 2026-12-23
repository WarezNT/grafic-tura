// ===========================================================================
// MOD: Dispecer — constante, funcții și logică specifice acestui mod.
// Se încarcă ÎNAINTEA js/core.js; nu apela funcții din core la încărcare (doar la evenimente).
// ===========================================================================

const STORAGE_KEY = 'graficTura_dedl';

const VERSION_KEY = 'graficTura_dedl_version';

const ORG_KEY = 'graficTura_dedl_org';

const APP_VERSION = 'V2026.12.26';

const DB_NAME = 'GraficTuraDedlDB';

// ── Configurația modului: citită de nucleu (src/core/app-core.js). Vezi src/modes/_template.js pentru ghid. ──
const MODE = {
  id: 'dedl',
  dbKey: 'main_dedl',        // cheia în IndexedDB
  stateModule: 'dedl',       // etichetă salvată în state.module (garda la import)
  words: {
    employee: 'dispecer', Employee: 'Dispecer', employeeGen: 'dispecerului', employeesPl: 'dispeceri',
    keptLong: 'I, Z, N, B, C, O, ED, CFP, M, EMP și SSM', keptShort: 'I/Z/N/B/C/O/ED/CFP/M/EMP/SSM'
  },
  keepOnClear: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
  // Angajatul-exemplu pentru o instalare NOUĂ (vezi seedInitialState din nucleu). Recuperarea din
  // date corupte NU îl primește — acolo trebuie să pornești de la zero, nu cu un om inventat.
  seedEmployee() { return { id: 1, name: 'Dispecer DEDL 1', category: 'dedl', easterCalendar: 'orthodox' }; },
  leaveTypes: { 9: 'I', 10: 'Z', 11: 'N', 12: 'B', 13: 'C', 14: 'O', 15: 'ED', 16: 'CFP', 17: 'M', 18: 'EMP', 19: 'SSM' },
  leaveSkipWeekend: [9, 12, 13, 18, 19],  // I/EMP/SSM și B/C (CM/CO) nu se planifică în weekend; Z rămâne activitate de 6h
  leaveSkipHoliday: [9, 18, 19],         // Instruire/EMP/SSM nu se planifică nici în zile libere legale
  // VBA contorizează concediile în normă în orice zi (inclusiv weekend/sărbătoare), deci nu se sare nimic.
  weekendNoCount: [],
  leaveHoursPerDay() { return NORM_H_PER_DAY; },
  // Concediile care reduc norma (6h pe zi lucrătoare), ca în compute_Clc: B, C, ED (+ M).
  // I/Z/O/CFP sunt 6h lucrate; N nu reduce norma.
  normLeaveValues: [12, 13, 15, 17],
  leaveCountsHolidays: true,             // VBA vCoEf/vCoMEf/vED: concediile se contorizează în normă în orice zi
  coValue: 13, cmValue: 12,              // aliasuri pentru nucleu: C = concediu odihnă, B = boală
  snapshotLeaveValues: [12, 13, 15, 17],
  weekendExtendValues: [],               // VBA nu extinde automat concediul în weekend
  isWorkShift(v) { return v > 0 && (SHIFT_HOURS[v] || 0) > 0; },
  // „Tură” propriu-zisă (T1–T8) — fără activitățile/absențele de 6h (I/Z/O/CFP/EMP/SSM).
  isTourShift(v) { return v >= 1 && v <= 8 && (SHIFT_HOURS[v] || 0) > 0; },
  // Varianta B: validare la editare pentru turele fixate manual (pin). Întoarce lista de
  // încălcări; nucleul cere confirmarea explicită, apoi păstrează tura.
  validatePin(dk, empId, v) {
    const issues = [];
    const [ys, ms, ds] = dk.split('-').map(Number);
    const shiftDate = off => { const dt = new Date(ys, ms - 1, ds + off); return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); };
    const prevOf = k => {
      const [yy, mm, dd] = k.split('-').map(Number);
      const dt = new Date(yy, mm - 1, dd - 1);
      return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
    };
    const getV = (id, k) => {
      if (k === dk && id === empId) return v;
      const x = (state.schedule[k] || {})[String(id)];
      return x === undefined ? 0 : x;
    };
    const covers = (x, t) => x === t;
    // T1–T4 sunt ture principale (una singură pe zi); T5–T8 sunt suplimentare, fără exclusivitate.
    const slots = (v >= 1 && v <= 4) ? [v] : [];
    for (const t of slots) {
      const others = state.employees.filter(e => e.id !== empId && covers(getV(e.id, dk), t)).map(e => e.name);
      if (others.length) issues.push('slotul ' + SLOT_LABELS[t] + ' e deja acoperit de ' + others.join(', '));
    }
    // odihnă minimă 11h, cu ziua de ieri și de mâine
    const prev = getV(empId, shiftDate(-1)), next = getV(empId, shiftDate(1));
    const rest = (a, b) => (!SHIFT_SPAN[a] || !SHIFT_SPAN[b]) ? Infinity : 24 + SHIFT_SPAN[b][0] - SHIFT_SPAN[a][1];
    if (v !== 4) {
      if (rest(prev, v) < MIN_REST_H) issues.push('doar ' + rest(prev, v) + 'h odihnă față de ' + SHIFT_NAMES[prev] + ' ieri (minim ' + MIN_REST_H + 'h)');
      if (next !== 4 && rest(v, next) < MIN_REST_H) issues.push('doar ' + rest(v, next) + 'h până la ' + SHIFT_NAMES[next] + ' mâine (minim ' + MIN_REST_H + 'h)');
    }
    if (v === 3 && prev === 10) issues.push('din Z nu se poate trece în T3 (ziua anterioară are Z)');
    if (v === 10 && next === 3) issues.push('din Z nu se poate trece în T3 (ziua următoare are T3)');
    // serie de zile lucrate la rând (inclusiv dimineața de după T4)
    const worked = (id, k) => MODE.isWorkShift(getV(id, k));
    let before = 0, after = 0;
    for (let off = 1; off <= 6; off++) { if (!worked(empId, shiftDate(-off))) break; before++; }
    for (let off = 1; off <= 6; off++) { if (!worked(empId, shiftDate(off))) break; after++; }
    const run = before + 1 + after;
    if (run > MAX_CONSEC_DAYS) issues.push('serie de ' + run + ' zile lucrate la rând (maxim ' + MAX_CONSEC_DAYS + ')');
    return [...new Set(issues)];
  },
  // Blocare dură: T4 rămâne legat de cuplul T1 → T4 (aceeași persoană, ziua următoare).
  canChangeShift(dk, empId, v, existing) {
    const eid = String(empId);
    if ([9, 18, 19].includes(v) && (isWeekendKey(dk) || MODE.isHolidayFor(empId, dk))) {
      return 'Instruire, EMP și SSM nu se planifică în weekend sau în zilele libere legale.';
    }
    if ([12, 13].includes(v) && isWeekendKey(dk)) {
      return 'CM (B) și CO (C) nu se planifică sâmbătă sau duminică.';
    }
    const prevDay = state.schedule[prevDateKeyOf(dk)];
    const nextDay = state.schedule[nextDateKeyOf(dk)];
    // Din Z nu se poate trece direct în T3 (ziua următoare); invers (T3 → Z) este permis.
    if (v === 3 && prevDay && (prevDay[eid] || 0) === 10) {
      return 'Din Z nu se poate trece în T3 — ziua anterioară are Z. Alege altă tură sau schimbă mai întâi ziua anterioară.';
    }
    if (v === 10 && nextDay && (nextDay[eid] || 0) === 3) {
      return 'Din Z nu se poate trece în T3 — ziua următoare are T3. Schimbă mai întâi ziua următoare.';
    }
    if (v === 4) {
      if ((prevDay ? (prevDay[eid] || 0) : 0) !== 1) {
        return 'T4 poate fi pus doar aceleiași persoane care are T1 în ziua anterioară.';
      }
    }
    // T4 se poate scoate/schimba direct (cu avertisment): T1 din ziua anterioară rămâne fără noapte.
    if (v === 1 && nextDay) {
      const cur = nextDay[eid] || 0;
      if (cur !== 0 && cur !== 4) {
        return 'T1 cere T4 în ziua următoare, dar angajatul are ' + (SHIFT_NAMES[cur] || cur) + ' atunci — schimbă mai întâi ziua următoare.';
      }
    }
    return '';
  },
  // Avertizări la orice modificare manuală (nu doar la fixări): legătura T1 ↔ codul 4.
  // Nu blochează salvarea; nucleul cere confirmarea, apoi păstrează modificarea.
  validateShiftChange(dk, empId, v) {
    const issues = [];
    const existing = getShift(dk, empId) || 0;
    const prevDay = state.schedule[prevDateKeyOf(dk)];
    const nextDay = state.schedule[nextDateKeyOf(dk)];
    const nextVal = nextDay ? nextDay[String(empId)] : undefined;
    // T1 primește automat T4 în ziua următoare la confirmare; avertismentul rămâne doar pentru T4 scos direct.
    if (v === 4 && prevDay && !prevDay[String(empId)]) {
      issues.push('T4 fără T1 în ziua anterioară — 0h, nu adaugă ore de noapte.');
    }
    if (existing === 1 && v !== 1 && nextVal === 4) {
      issues.push('Ziua următoare are T4 — se scoate automat, fiindcă nu mai există T1 în ziua anterioară.');
    }
    if (existing === 4 && v !== 4 && prevDay && (prevDay[String(empId)] || 0) === 1) {
      issues.push('T1 din ziua anterioară rămâne fără T4 — se contorizează doar 4h, nu 12h (sau pune T4 înapoi).');
    }
    if (v === 1 || v === 5) {
      const pd = prevDateKeyOf(dk);
      const pc = (state.consemn && state.consemn[pd] && state.consemn[pd][String(empId)]) || 0;
      if (pc & 4) issues.push('C3 de ieri se termină la 06:00, imediat înainte de ' + SHIFT_NAMES[v] + ' — odihnă 0h.');
    }
    return issues;
  },
  // Norma lunară a unui dispecer = zile lucrătoare (L–V, fără sărbători legale) × 6h. Tura standard are 6h
  // (T2/T3); turele de 8h (T4/T8) și de 4h (T1/T5) intră cu orele lor reale. NU se calculează pe zile
  // calendaristice: acoperirea 24h/zi e asigurată de echipă, nu de fiecare om.
  expectedHours(y, m) { const wd = workingDays(y, m); return wd !== null ? wd * NORM_H_PER_DAY : null; },
  expectedHoursFor(emp, y, m) {
    const wd = workingDaysFor(emp, y, m);
    return wd !== null ? wd * NORM_H_PER_DAY : null;
  },
  holidaysForEmployee(emp, y) { return getLegalHolidaysFor(emp, y); },
  isHolidayFor(empId, dk) {
    const emp = state.employees.find(e => e.id === empId);
    return getLegalHolidaysFor(emp, +dk.slice(0, 4)).some(h => h.date === dk);
  },
  displayHolidays(y) {
    const map = new Map();
    getLegalHolidays(y).forEach(h => map.set(h.date, h.name));
    state.employees.forEach(emp => {
      getLegalHolidaysFor(emp, y).forEach(h => {
        if (!map.has(h.date)) map.set(h.date, h.name + ' (catolic)');
      });
    });
    return [...map.entries()].map(([date, name]) => ({ date, name })).sort((a, b) => a.date.localeCompare(b.date));
  },
  readAddForm() {
    const el = document.getElementById('new-emp-easter');
    return { category: 'dedl', easterCalendar: el && el.value === 'catholic' ? 'catholic' : 'orthodox' };
  },
  resetAddForm() { const el = document.getElementById('new-emp-easter'); if (el) el.value = 'orthodox'; },
  afterAdd() {},
  addedMessage(name) { return 'Dispecer adăugat: ' + name; },
  fillEditForm(emp) {
    const el = document.getElementById('modal-emp-easter');
    if (el) el.value = emp && emp.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
    const monthEl = document.getElementById('modal-emp-extra-month');
    if (monthEl) monthEl.textContent = getMonthName(state.currentMonth) + ' ' + state.currentYear;
    const extraEl = document.getElementById('modal-emp-extra');
    if (extraEl) extraEl.value = emp ? (extraHoursFor(emp.id, state.currentYear, state.currentMonth) || '') : '';
  },
  readEditForm() {
    const el = document.getElementById('modal-emp-easter');
    const extraEl = document.getElementById('modal-emp-extra');
    let extraHours = extraEl ? Number(String(extraEl.value).replace(',', '.')) : 0;
    if (!Number.isFinite(extraHours) || extraHours < 0) extraHours = 0;
    return {
      easterCalendar: el && el.value === 'catholic' ? 'catholic' : 'orthodox',
      extraHours
    };
  },
  applyEditForm(emp, f) {
    if (f && (f.easterCalendar === 'catholic' || f.easterCalendar === 'orthodox')) emp.easterCalendar = f.easterCalendar;
    if (f && emp) setExtraHours(emp.id, state.currentYear, state.currentMonth, f.extraHours);
  },
  importEmployee(e) { return { category: 'dedl', easterCalendar: e && e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox' }; },
  // Import tolerant (punctul 2, E1): acceptă și coduri scrise cu litere, nu doar valorile
  // numerice 1–19. Literele mici se normalizează, FP este aliasul vechi pentru CFP, iar un cod
  // necunoscut întoarce null și este raportat de sanitizeSchedule ca valoare ignorată.
  parseShiftValue(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim().toUpperCase().replace(/\s+/g, '');
    if (!s) return 0;
    if (s === 'L' || s === 'LIBER') return 0;
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    if (/^T[1-8]$/.test(s)) return parseInt(s.slice(1), 10);
    const map = { I: 9, Z: 10, N: 11, B: 12, C: 13, O: 14, ED: 15, CFP: 16, FP: 16, M: 17, EMP: 18, SSM: 19 };
    return Object.prototype.hasOwnProperty.call(map, s) ? map[s] : null;
  },
  looksForeign: looksLikeOtherModule,
  foreignMessage: 'Fișierul provine din alt modul (Exploatare sau Dispecer) — nu poate fi importat în Dispecer DEDL.',
  foreignFileMessage: 'Fișierul provine din alt modul (Exploatare sau Dispecer) — nu poate fi încărcat în Dispecer DEDL.',
  // ── generare ──
  initGenStats() { return {}; },   // marcaj „generare în curs”: ciclul nu depinde de statistici acumulate
  assignDay({ dk, day, year, month, emps, hasCOCM, assigned }) {
    if (!hasCOCM.length && dedlCycleAllowed(year, month)) assignDedlCycle(emps, dk, assigned);
    else assignDedlShifts(emps.filter(e => !hasCOCM.includes(String(e.id))), dk, assigned, year, month, day);
  },
  afterDay({ dk, day, year, month, emps }) {
    // C3 de ieri se termină la 06:00; dacă azi persoana are T1 (sau T5, tot 06:00), scoatem C3
    // din ziua precedentă — consemnul nu poate sta imediat înaintea turei.
    const prevDk = prevDateKeyOf(dk);
    const prevCons = state.consemn && state.consemn[prevDk];
    let removedC3 = false;
    if (prevCons) {
      const today = state.schedule[dk] || {};
      (emps || state.employees).forEach(e => {
        const eid = String(e.id);
        const v = today[eid] || 0;
        if ((v === 1 || v === 5) && (prevCons[eid] & 4)) {
          removedC3 = true;
          const nm = prevCons[eid] & ~4;
          if (nm) prevCons[eid] = nm; else delete prevCons[eid];
        }
      });
      if (!Object.keys(prevCons).length) delete state.consemn[prevDk];
    }
    // C3-ul de ieri a fost alocat înainte de a cunoaște tura de azi. Dacă a fost scos
    // pentru că persoana are azi T1/T5, realocăm C3-ul zilei de ieri cu informația nouă.
    if (removedC3) fillConsemnC3(prevDk);
    rebalanceCoverage(dk, year, month, day);
    assignConsemnDay(dk, year, month, day);
  },
  // ── tabel și legendă ──
  legend: [
    ['pill-t1', 'T1 &nbsp;06:00–10:00 (4h) + noaptea T4 (8h), dacă urmează codul 4'],
    ['pill-t2', 'T2 &nbsp;10:00–16:00 (6h)'],
    ['pill-t3', 'T3 &nbsp;16:00–22:00 (6h)'],
    ['pill-t4', 'T4 &nbsp;22:00–06:00 (8h: 2h + 6h pe zile; codul 4 încheie noaptea lui T1)'],
    ['pill-t5', 'T5 &nbsp;06:00–10:00 (4h) — suplimentară, fără noapte'],
    ['pill-t6', 'T6 &nbsp;10:00–16:00 (6h) — suplimentară'],
    ['pill-t7', 'T7 &nbsp;16:00–22:00 (6h) — suplimentară'],
    ['pill-t8', 'T8 &nbsp;08:00–16:00 (8h) — suplimentară'],
    ['pill-i', 'I - Instruire (6h)'],
    ['pill-z', 'Z — Zi de 6h'],
    ['pill-n', 'N — Nemotivat'],
    ['pill-b', 'B — Concediu boală'],
    ['pill-c', 'C — Concediu odihnă'],
    ['pill-o', 'O — Obligații cetățenești / activitate sindicală (6h)'],
    ['pill-ed', 'ED — Concediu evenimente deosebite (0h, reduce norma)'],
    ['pill-cfp', 'CFP - Fără salar (6h lucrate)'],
    ['pill-m', 'M - Concediu maternitate (0h, reduce norma)'],
    ['pill-emp', 'EMP - Examinare medicală periodică (6h lucrate)'],
    ['pill-ssm', 'SSM - Examinare SSM (6h lucrate)'],
    ['pill-c1', 'C1 &nbsp;06:00-14:00 (8h) - consemn'],
    ['pill-c2', 'C2 &nbsp;14:00–22:00 (8h) — consemn'],
    ['pill-c3', 'C3 &nbsp;22:00–06:00 (8h) — consemn'],
    ['pill-c5', 'C1/C3 &nbsp;06:00–14:00 + 22:00–06:00 (16h) — combinație pe aceeași persoană'],
    ['', 'L — Liber', 'background:var(--shift0-bg);color:var(--shift0-text)']
  ],
  // Legendă pe coloane, pliabilă: ture / consemn / absențe / zile libere.
  legendGroups: [
    { title: '🕐 Ture', items: [0, 1, 2, 3, 4, 5, 6, 7, 23] },
    { title: '📟 Consemn', items: [19, 20, 21, 22] },
    { title: '🏖️ Absențe', items: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
    { title: '🎉 Zile libere', holidays: true }
  ],
  afterTableHead(y, m) { renderGapList(y, m); },
  resetGenCache,
  adjustMonthHours(empId, y, m, hours) { return t1NightAdjust(empId, y, m, hours); },
  afterShiftChange(dk, empId, v) {
    const eid = String(empId);
    const nk = nextDateKeyOf(dk);
    let nd = state.schedule[nk];
    // Un T1 fixat manual trebuie să-și găsească T4 în ziua următoare, chiar dacă ziua aceea nu era
    // încă în grafic (în aceeași lună; la granița de lună se păstrează regula „se presupune noaptea”).
    if (v === 1 && !nd && nk.slice(0, 7) === dk.slice(0, 7)) nd = state.schedule[nk] = {};
    let pairChanged = false;
    const clearNextPin4 = (otherEid) => {
      if (state.pinned && state.pinned[nk] && state.pinned[nk][otherEid] === 4) {
        delete state.pinned[nk][otherEid];
        if (!Object.keys(state.pinned[nk]).length) delete state.pinned[nk];
        pairChanged = true;
      }
    };
    if (nd) {
      if (v === 1) {
        // T1 atrage automat T4 în ziua următoare pe aceeași persoană (dacă ziua nu are deja altă tură).
        const cur = nd[eid] || 0;
        if (cur === 0 || cur === 4) { if (cur !== 4) { nd[eid] = 4; pairChanged = true; } }
        // Curăță T4 orfan rămas la altcineva care nu are T1 în ziua curentă (inclusiv pinul lui).
        const today = state.schedule[dk] || {};
        for (const other in nd) {
          if (other !== eid && nd[other] === 4 && (today[other] || 0) !== 1) {
            nd[other] = 0; pairChanged = true;
            clearNextPin4(other);
          }
        }
      } else if (nd[eid] === 4) {
        // Fără T1 ieri, T4 nu mai are pereche.
        nd[eid] = 0; pairChanged = true;
        clearNextPin4(eid);
      } else {
        clearNextPin4(eid);   // pin fantomă rămas fără valoare
      }
    } else {
      clearNextPin4(eid);
    }
    let c3Reallocated = false;
    if (v === 1 || v === 5) {
      const pd = prevDateKeyOf(dk);
      const pc = state.consemn && state.consemn[pd];
      if (pc && (pc[eid] & 4)) {
        const nm = pc[eid] & ~4;
        if (nm) pc[eid] = nm; else delete pc[eid];
        if (!Object.keys(pc).length) delete state.consemn[pd];
        pairChanged = true;
        // C3-ul de ieri a fost scos pentru că azi persoana are T1/T5: realocă doar C3-ul lipsă
        // (la fel ca după generare), ca să nu rămână ziua fără consemn.
        c3Reallocated = fillConsemnC3(pd);
        if (c3Reallocated) pairChanged = true;
      }
    }
    if (pairChanged) { try { globalThis.saveState(); } catch (e) {} }
    if (c3Reallocated) setStatus('Consemnul C3 de ieri a fost realocat automat.', 'info');
    if (!state.consemn) return true;
    const cur = getConsemn(dk, empId);
    if (cur) {
      const allowed = consemnAllowedMasks(empId, dk, { weekend: isWeekendKey(dk), holiday: isHolidayKey(dk) });
      if (allowed.indexOf(cur) < 0) {
        setConsemn(dk, empId, 0);
        setStatus('Consemnul a fost scos — se suprapunea cu noua tură.', 'info');
      }
    }
    // Re-randează mereu: opțiunile din rândul de Consemn depind de tura normală abia schimbată.
    return true;
  },
  // Avertismente la aplicarea concediului pe interval (înainte de înlocuire, cu confirmare):
  // scoaterea unui T4 sau a unui T1 cu T4 în ziua următoare schimbă orele perechii T1–T4.
  validateLeaveInterval(empId, targets) {
    const out = [];
    if (!Array.isArray(targets)) return out;
    const set = new Set(targets);
    const eid = String(empId);
    targets.forEach(dk => {
      const v = (state.schedule[dk] || {})[eid] || 0;
      const pk = prevDateKeyOf(dk), nk = nextDateKeyOf(dk);
      const pv = (state.schedule[pk] || {})[eid] || 0;
      const nv = (state.schedule[nk] || {})[eid] || 0;
      if (v === 4 && pv === 1 && !set.has(pk)) {
        out.push('Ziua ' + dk + ': T4 se înlocuiește — T1 din ' + pk + ' rămâne fără noapte (4h în loc de 12h).');
      }
      if (v === 1 && nv === 4 && !set.has(nk)) {
        out.push('Ziua ' + dk + ': T1 se înlocuiește, iar T4 din ' + nk + ' se șterge automat.');
      }
    });
    return out;
  },
  // Concediul pe interval suprascrie ziua: curăță T4 din ziua următoare (și pinul aferent),
  // ca să nu rămână un cod 4 fără T1 în ziua anterioară.
  afterLeaveInterval(empId, changedKeys) {
    const eid = String(empId);
    if (!Array.isArray(changedKeys)) return;
    changedKeys.forEach(dk => {
      if (((state.schedule[dk] || {})[eid] || 0) === 1) return;
      const nk = nextDateKeyOf(dk);
      const nd = state.schedule[nk];
      if (nd && nd[eid] === 4) {
        nd[eid] = 0;
        if (!Object.keys(nd).length) delete state.schedule[nk];
      }
      if (state.pinned && state.pinned[nk] && state.pinned[nk][eid] === 4) {
        delete state.pinned[nk][eid];
        if (!Object.keys(state.pinned[nk]).length) delete state.pinned[nk];
      }
    });
  },
  // „Curăță”: păstrează perechea T1→T4 când T1 e fixat manual, curăță T4 orfan (inclusiv pinul)
  // din luna curățată și din prima zi a lunii următoare.
  afterClearSchedule(y, m) {
    const dim = daysInMonth(y, m);
    const dropPin4 = (dayKey, eid) => {
      if (state.pinned && state.pinned[dayKey] && state.pinned[dayKey][eid] === 4) {
        delete state.pinned[dayKey][eid];
        if (!Object.keys(state.pinned[dayKey]).length) delete state.pinned[dayKey];
      }
    };
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      const day = state.schedule[dk];
      if (!day) continue;
      for (const eid in day) {
        if (day[eid] !== 1) continue;
        const nk = nextDateKeyOf(dk);
        const sameMonth = nk.slice(0, 7) === dk.slice(0, 7);
        const nd = state.schedule[nk];
        if (nd) {
          const cur = nd[eid];
          if (cur === undefined || cur === 0 || cur === 4) { if (cur !== 4) nd[eid] = 4; }
        } else if (sameMonth) {
          state.schedule[nk] = {};
          state.schedule[nk][eid] = 4;
        }
      }
    }
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      const day = state.schedule[dk];
      if (!day) continue;
      const pk = prevDateKeyOf(dk);
      for (const eid in day) {
        if (day[eid] !== 4) continue;
        const prevV = (state.schedule[pk] || {})[eid] || 0;
        if (prevV === 1) continue;
        // T4 „virtual” în prima zi a lunii fără date în luna anterioară rămâne permis.
        const prevMonthEmpty = !Object.keys(state.schedule).some(k => k.slice(0, 7) === pk.slice(0, 7));
        if (d === 1 && prevMonthEmpty) continue;
        delete day[eid];
        dropPin4(dk, eid);
        if (!Object.keys(day).length) delete state.schedule[dk];
      }
    }
    const lastDk = dateKey(y, m, dim);
    const nfDk = nextDateKeyOf(lastDk);
    const nf = state.schedule[nfDk];
    if (nf) {
      for (const eid in nf) {
        if (nf[eid] !== 4) continue;
        const prevV = (state.schedule[lastDk] || {})[eid] || 0;
        if (prevV !== 1) {
          delete nf[eid];
          dropPin4(nfDk, eid);
        }
      }
      if (!Object.keys(nf).length) delete state.schedule[nfDk];
    }
  },
  decorateStats(st, empId) {
    const cs = consemnMonthStats(empId, state.currentYear, state.currentMonth);
    st.consCounts = cs.counts;
    st.consHours = cs.hours;                   // Consemnul se socotește separat, nu reprezintă ore lucrate
    st.extraHours = extraHoursFor(empId, state.currentYear, state.currentMonth);
    st.hours += st.extraHours;                 // „Alte ore” intră doar în total, nu în normă/pontaj special
    const sp = specialHours(empId, state.currentYear, state.currentMonth);
    st.nightHours = sp.night;
    st.weekendHours = sp.weekend;
    st.holidayHours = sp.holiday;
    st.nightWeekendHours = sp.nightWeekend;
    st.nightHolidayHours = sp.nightHoliday;
    // SLE = 2 × ore SD + ore SL (formula din VBA). Orele sunt defalcate fără suprapunere:
    // o zi care este și weekend și sărbătoare legală intră doar la Sărb. h (prioritate sărbătoarea).
    st.sleHours = 2 * st.weekendHours + st.holidayHours;
    let tourCount = 0;
    for (const i of [1, 2, 3, 5, 6, 7, 8]) tourCount += st.counts[i] || 0;
    st.handoverHours = tourCount * 0.25;
  },
  table: {
    extraHeader: '',
    fixedCols: 4,
    leaveHeader: 'Absențe',
    weekendHide: [9, 12, 13, 18, 19], // Instruire/EMP/SSM și CM(B)/CO(C) nu se planifică în weekend
    holidayHide: [9, 18, 19],        // Instruire/EMP/SSM nici în zilele libere legale
    weekendDisplayL: [],
    // Catalogul DEDL, în ordinea ID-urilor 1–8, apoi motivele de absență/activități 9–19.
    shiftOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    sections(emps) { return [{ emps, cls: '', header: null }]; },
    rowHead(emp) {
      const eid = Number(emp.id) || 0;
      // Numele e și buton de editare: se poate deschide din tastatură (Enter/Space), nu doar cu mouse-ul.
      return '<td class="emp-name-cell" tabindex="0" role="button" aria-label="Editează ' + escAttr(emp.name) + '"'
        + ' data-action="open-edit-employee" data-keydown="open-edit-employee" data-emp-id="' + eid + '">'
        + esc(emp.name)
        + (emp.easterCalendar === 'catholic'
          ? ' <span class="badge" style="font-size:9px;background:var(--info-bg);color:var(--info-text);border-radius:8px;padding:1px 6px;font-weight:700" title="Calendar catolic pentru Paște">catolic</span>'
          : '')
        + '</td>';
    },
    // marcajul „T4” apare sub T1 doar când T1 are efectiv noaptea (cod 4 în ziua următoare
    // sau presupunerea de la sfârșitul lunii când luna următoare nu e generată).
    cellExtra(emp, dk) {
      return t1NightCredit(emp.id, dk)
        ? '<span class="t4-spill" data-tooltip="' + T4_SPILL_TIP + '">T4</span>' : '';
    },
    cellTip(emp, dk, v) { return dedlShiftTip(emp, dk, v); },
    // Rând secundar „Consemn” — date separate de state.schedule, în state.consemn.
    subRow: {
      rowClass: 'consemn-row',
      head(emp) {
        return '<td class="sub-row-head" data-tooltip="Consemn: C1 06–14, C2 14–22, C3 22–06 (8h). În zilele lucrătoare doar C3; în weekend și sărbători legale C1, C2, C3.">↳ Consemn</td>';
      },
      value(emp, dk, ctx) {
        const v = getConsemn(dk, emp.id);
        return consemnAllowedMasks(emp.id, dk, ctx).indexOf(v) >= 0 ? v : 0;
      },
      options(emp, dk, ctx) {
        const allowed = consemnAllowedMasks(emp.id, dk, ctx).filter(v => v > 0);
        const spill = (getConsemn(prevDateKeyOf(dk), emp.id) & 4) ? 'C3 ↶' : '';
        return [{ v: 0, label: spill }].concat(allowed.map(v => ({ v, label: CONS_NAMES[v] })));
      },
      cellClass(emp, dk, v, ctx) {
        const spill = v === 0 && (getConsemn(prevDateKeyOf(dk), emp.id) & 4);
        return ['cons-' + v, spill ? 'cons-spill' : '', ctx.weekend ? 'td-weekend' : '', ctx.holiday ? 'td-holiday' : ''].filter(Boolean).join(' ');
      },
      cellTip(emp, dk, v) { return dedlConsemnTip(emp, dk, v); },
      action: 'consemn-change',
      tail(emp) {
        const cs = consemnMonthStats(emp.id, state.currentYear, state.currentMonth);
        const tip = 'Consemn în luna afișată: C1 ' + cs.counts[1] + ' · C2 ' + cs.counts[2] + ' · C3 ' + cs.counts[3]
          + ' (' + cs.hours + 'h, C3 împărțit 2h + 6h la granița de zi)';
        return '<td class="hours-cell" style="font-size:12px" data-tooltip="' + escAttr(tip) + '">' + cs.hours + 'h</td>'
          + '<td></td><td></td>';
      }
    }
  },
  // ── carduri și statistici ──
  summary: {
    info(expected, mn) {
      if (expected === null) return '';
      const norms = [...new Set(state.employees.map(e => MODE.expectedHoursFor(e, state.currentYear, state.currentMonth)).filter(n => n !== null))];
      const normText = !norms.length ? String(expected)
        : (Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + '–' + Math.max(...norms));
      return '<div style="font-size:13px;color:var(--text);padding:6px 10px;background:var(--ctrl-bg);border-radius:6px;display:inline-block">📅 ' + mn + ' ' + state.currentYear + ' — <strong>' + normText + 'h</strong> normă/dispecer</div>';
    },
    cardHeader(emp) { return '<span class="emp-card-name">' + esc(emp.name) + '</span>'; },
    cardPills(emp, st, holCount) {
      const pillCls = ['', 'pill-t1', 'pill-t2', 'pill-t3', 'pill-t4', 'pill-t5', 'pill-t6', 'pill-t7', 'pill-t8',
        'pill-i', 'pill-z', 'pill-n', 'pill-b', 'pill-c', 'pill-o', 'pill-ed', 'pill-cfp', 'pill-m', 'pill-emp', 'pill-ssm'];
      const pills = [];
      for (let i = 1; i <= 8; i++) { if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES[i] + ' ×' + st.counts[i] + '</span>'); }
      for (let i = 9; i <= 19; i++) { if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES[i] + ' ×' + st.counts[i] + '</span>'); }
      const consLabels = ['', 'C1', 'C2', 'C3'];
      [1, 2, 3].forEach(i => { if (st.consCounts && st.consCounts[i]) pills.push('<span class="shift-pill pill-c' + i + '">' + consLabels[i] + ' ×' + st.consCounts[i] + '</span>'); });
      if (st.consHours) pills.push('<span class="shift-pill" style="background:var(--ctrl-bg);color:var(--text-muted)" data-tooltip="Ore de consemn în luna afișată (C1/C2/C3 = 8h, C3 împărțit 2h+6h). Se socotesc separat și nu intră în orele lucrate, normă, ±, noapte, weekend, sărbători sau SLE.">Consemn ' + st.consHours + 'h</span>');
      if (st.extraHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-extra-bg);color:var(--dedl-pill-extra-text);font-weight:700" data-tooltip="Ore adăugate manual pentru luna afișată. Intră doar în totalul de ore și în diferența față de normă; nu intră în normă, noapte, weekend, sărbători, SLE, predare sau consemn.">➕ Alte ore ' + st.extraHours + 'h</span>');
      if (st.nightHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-night-bg);color:var(--dedl-pill-night-text)" data-tooltip="Ore lucrate în intervalul de noapte 22:00–06:00, inclusiv cele din weekend/sărbători">🌙 Noapte ' + st.nightHours + 'h</span>');
      if (st.weekendHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-weekend-bg);color:var(--dedl-pill-weekend-text)" data-tooltip="Ore lucrate sâmbătă/duminică, inclusiv orele de noapte din weekend; o zi care e și sărbătoare legală intră la Sărb. h, nu și aici">📅 Weekend ' + st.weekendHours + 'h</span>');
      if (st.holidayHours) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ore lucrate în sărbători legale, inclusiv orele de noapte din sărbători; prioritate față de weekend">🎉 Sărb. ' + st.holidayHours + 'h</span>');
      if (st.sleHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-sle-bg);color:var(--dedl-pill-sle-text)" data-tooltip="SLE = 2 × ore weekend + ore sărbători legale; orele sunt defalcate fără suprapunere (o zi care e și weekend și sărbătoare intră doar la Sărb. h)">SLE ' + st.sleHours + 'h</span>');
      if (st.handoverHours) pills.push('<span class="shift-pill" style="background:var(--ctrl-bg);color:var(--text-muted)" data-tooltip="Predare/preluare tură = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1, nu se adună separat)">Predare ' + st.handoverHours + 'h</span>');
      const holYear = holidayShiftsYear(emp.id, state.currentYear, state.currentMonth);
      if (holCount || holYear) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ture lucrate în sărbători legale: în luna afișată și de la 1 ianuarie până la sfârșitul ei">🎉 Ture sărb.: ' + holCount + ' lună · ' + holYear + ' an</span>');
      return pills;
    },
    // Linia „An YYYY: ore / normă” — norma perioadei generate până la luna afișată, minus CO/CM luat.
    // Fără ea, cifra pe lună pare „sub normă” fără motiv: 20 de zile de CO legal = 120h mai puțin pe an.
    cardExtra(emp) {
      const t = ytdTotals(emp.id);
      if (!t.norm) return '';
      const pct = Math.round((100 * t.hours) / t.norm);
      const year = state.currentYear;
      const scope = t.from === 1 ? 'An ' + year : year + ' (din ' + getMonthName(t.from).slice(0, 3) + ')';
      const deLa = t.from === 1 ? '1 ianuarie' : 'prima lună generată (' + getMonthName(t.from) + ')';
      return '<div style="font-size:11px;color:var(--text-muted);margin:-3px 0 6px;cursor:help" data-tooltip="'
        + 'Ore lucrate de la ' + deLa + ' până la sfârșitul lunii afișate, față de norma aceleiași perioade minus concediile care reduc norma (6h pe zi lucrătoare). '
        + 'Anul întreg are ' + ytdNormYear(emp) + 'h de normă; fiecare zi de concediu scade 6h.">'
        + scope + ': <strong>' + t.hours + 'h</strong> / ' + t.norm + 'h (' + pct + '%)'
        + (t.coDays ? ' · concedii ' + t.coDays + ' z' : '')
        + (t.extra ? ' · alte ore ' + t.extra + 'h' : '') + '</div>';
    },
    statsTable(expected) {
      const shiftCols = [1, 2, 3, 4, 5, 6, 7, 8];
      const absCols = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
      let html = '<table class="stat-table"><thead><tr>'
        + '<th style="text-align:left">Nume Prenume</th>'
        + shiftCols.map(i => '<th title="' + SHIFT_NAMES[i] + ' — total în lună">' + SHIFT_NAMES[i] + '</th>').join('')
        + absCols.map(i => '<th title="' + SHIFT_NAMES[i] + ' — total în lună">' + SHIFT_NAMES[i] + '</th>').join('')
        + '<th title="Consemn C1 (06:00–14:00)">C1</th><th title="Consemn C2 (14:00–22:00)">C2</th><th title="Consemn C3 (22:00–06:00)">C3</th>'
        + '<th title="Ore de consemn în luna afișată (se socotesc separat, nu reprezintă ore lucrate)">📟 Consemn</th>'
        + '<th title="Ture lucrate în zile de sărbătoare legală, în luna curentă">🎉 Sărb. ture</th>'
        + '<th title="Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate">🎉 Sărb. an</th>'
        + '<th title="Ore lucrate efectiv (ture + I/Z/O/CFP/EMP/SSM + alte ore; fără consemn)">Lucrate</th>'
        + '<th title="Ore adăugate manual pentru luna afișată; intră doar în total și în ±, nu în normă/noapte/weekend/sărbători/SLE">➕ Alte ore</th>'
        + '<th title="Normă lunară (minus concediile care reduc norma)">Normă</th>'
        + '<th title="Diferență față de normă (ore lucrate fără consemn)">±</th>'
        + '<th title="Ore de noapte din ture (fără consemn)">🌙 Noapte</th>'
        + '<th title="Ore lucrate în ture sâmbătă/duminică (fără consemn)">📅 Weekend</th>'
        + '<th title="Ore lucrate în ture în sărbători legale (fără consemn)">🎉 Sărb. h</th>'
        + '<th title="SLE = 2 × ore weekend + ore sărbători legale (fără consemn, fără suprapunere)">SLE</th>'
        + '<th title="Predare/preluare tură = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1)">Predare</th>'
        + '</tr></thead><tbody>';
      state.employees.forEach(emp => {
        const { st, effExpected, diffStr, rowCls, hoursCls, holCount } = statRowInfo(emp, expected);
        html += '<tr class="' + rowCls + '">'
          + '<td>' + esc(emp.name) + '</td>'
          + shiftCols.concat(absCols).map(i => '<td>' + (st.counts[i] || '—') + '</td>').join('')
          + [1, 2, 3].map(i => '<td>' + ((st.consCounts && st.consCounts[i]) || '—') + '</td>').join('')
          + '<td style="color:var(--dedl-stat-cons-text);font-weight:700">' + (st.consHours || '—') + 'h</td>'
          + '<td' + (holCount ? ' style="color:var(--holiday-text);font-weight:700"' : '') + '>' + (holCount || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + (holidayShiftsYear(emp.id, state.currentYear, state.currentMonth) || '—') + '</td>'
          + '<td class="' + hoursCls + '">' + st.hours + 'h</td>'
          + '<td style="color:var(--dedl-stat-extra-text);font-weight:700">' + (st.extraHours || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + (effExpected !== null ? effExpected + 'h' : '—') + '</td>'
          + '<td class="' + hoursCls + '">' + diffStr + '</td>'
          + '<td style="color:var(--dedl-stat-night-text);font-weight:700">' + (st.nightHours || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (st.weekendHours || '—') + '</td>'
          + '<td style="color:var(--holiday-text);font-weight:700">' + (st.holidayHours || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-sle-text);font-weight:700">' + (st.sleHours || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + (st.handoverHours || '—') + '</td>'
          + '</tr>';
      });
      return html + '</tbody></table>';
    },
    // Tabel cumulat pe anul afișat: de la 1 ianuarie până la luna afișată, doar lunile generate.
    // Aceleași coloane ca tabelul lunar, ca să compari rapid luna cu totalul anului.
    statsTableYear(y, m) {
      const emps = state.employees;
      if (!emps.length) return '';
      const counts = {};
      const consCounts = {};
      const consHours = {};
      const months = new Set();
      emps.forEach(e => { counts[e.id] = new Array(SHIFT_NAMES.length).fill(0); consCounts[e.id] = [0, 0, 0, 0]; consHours[e.id] = 0; });
      for (const dk in state.schedule) {
        if (+dk.slice(0, 4) !== y) continue;
        const mm = +dk.slice(5, 7);
        if (mm > m) continue;
        months.add(mm);
        const day = state.schedule[dk];
        emps.forEach(e => {
          const v = day[String(e.id)];
          if (Number.isInteger(v) && v >= 0 && v < SHIFT_NAMES.length) counts[e.id][v]++;
        });
      }
      for (const dk in (state.consemn || {})) {
        if (+dk.slice(0, 4) !== y || +dk.slice(5, 7) > m) continue;
        const day = state.consemn[dk];
        emps.forEach(e => {
          const v = day[String(e.id)];
          if (!Number.isInteger(v) || v <= 0 || v >= CONS_NAMES.length) return;
          if (v & 1) consCounts[e.id][1]++;
          if (v & 2) consCounts[e.id][2]++;
          if (v & 4) consCounts[e.id][3]++;
        });
      }
      for (let mm = 1; mm <= m; mm++) {
        emps.forEach(e => { consHours[e.id] += consemnMonthStats(e.id, y, mm).hours; });
      }
      if (!months.size) return '';   // nimic generat în anul afișat: secțiunea nu apare
      const holTitle = 'Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate';
      let html = '<table class="stat-table"><thead><tr>'
        + '<th style="text-align:left">Nume Prenume</th>'
        + [1, 2, 3, 4, 5, 6, 7, 8].map(i => '<th title="' + SHIFT_NAMES[i] + ' — total în an">' + SHIFT_NAMES[i] + '</th>').join('')
        + [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(i => '<th title="' + SHIFT_NAMES[i] + ' — total în an">' + SHIFT_NAMES[i] + '</th>').join('')
        + '<th title="Consemn C1 — total în an">C1</th><th title="Consemn C2 — total în an">C2</th><th title="Consemn C3 — total în an">C3</th>'
        + '<th title="Ore de consemn în an (se socotesc separat, nu reprezintă ore lucrate)">📟 Consemn</th>'
        + '<th title="' + holTitle + '">🎉 Sărb. an</th>'
        + '<th title="Ore lucrate efectiv în an (fără consemn), până la sfârșitul lunii afișate">Lucrate an</th>'
        + '<th title="Ore adăugate manual în an, până la luna afișată; intră doar în total și în ±">➕ Alte ore an</th>'
        + '<th title="Norma anului până la luna afișată, minus concediile care reduc norma (6h pe zi lucrătoare)">Normă an</th>'
        + '<th title="Diferență față de normă, pe an (ore lucrate fără consemn)">±</th>'
        + '<th title="Ore de noapte în an din ture (fără consemn)">🌙 Noapte an</th>'
        + '<th title="Ore de weekend în an din ture (fără consemn)">📅 Weekend an</th>'
        + '<th title="Ore de sărbătoare în an din ture (fără consemn)">🎉 Sărb. h an</th>'
        + '<th title="SLE în an = 2 × ore weekend + ore sărbători (fără consemn, fără suprapunere)">SLE an</th>'
        + '<th title="Predare/preluare în an = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1)">Predare an</th>'
        + '</tr></thead><tbody>';
      emps.forEach(emp => {
        const c = counts[emp.id];
        const cc = consCounts[emp.id];
        const t = ytdTotals(emp.id);
        const sp = specialHoursYear(emp.id, y, m);
        const verdict = classifyHours(t.hours, t.norm);
        const rowCls = verdict === 'over' || verdict === 'under' ? 'stat-row-bad' : verdict === 'warn' ? 'stat-row-warn' : 'stat-row-ok';
        const hoursCls = verdict === 'over' || verdict === 'under' ? 'stat-hours-bad' : verdict === 'warn' ? 'stat-hours-warn' : 'stat-hours-ok';
        const diff = t.hours - t.norm;
        const diffStr = diff === 0 ? '=' : (diff > 0 ? '+' + diff + 'h' : diff + 'h');
        const hol = holidayShiftsYear(emp.id, y, m);
        html += '<tr class="' + rowCls + '">'
          + '<td>' + esc(emp.name) + '</td>'
          + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(i => '<td>' + (c[i] || '—') + '</td>').join('')
          + [1, 2, 3].map(i => '<td>' + (cc[i] || '—') + '</td>').join('')
          + '<td style="color:var(--dedl-stat-cons-text);font-weight:700">' + (consHours[emp.id] || '—') + 'h</td>'
          + '<td' + (hol ? ' style="color:var(--holiday-text);font-weight:700"' : '') + '>' + (hol || '—') + '</td>'
          + '<td class="' + hoursCls + '">' + t.hours + 'h</td>'
          + '<td style="color:var(--dedl-stat-extra-text);font-weight:700">' + (t.extra || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + t.norm + 'h</td>'
          + '<td class="' + hoursCls + '">' + diffStr + '</td>'
          + '<td style="color:var(--dedl-stat-night-text);font-weight:700">' + (sp.night || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (sp.weekend || '—') + '</td>'
          + '<td style="color:var(--holiday-text);font-weight:700">' + (sp.holiday || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-sle-text);font-weight:700">' + ((2 * sp.weekend + sp.holiday) || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + (Math.round(([1, 2, 3, 5, 6, 7, 8].reduce((n, i) => n + (c[i] || 0), 0)) * 0.25 * 10) / 10 || '—') + '</td>'
          + '</tr>';
      });
      return html + '</tbody></table>';
    }
  },
  // ── export Excel ──
  excel: {
    extraHeaders: [],
    extraWidths: [],
    legendWrap: true,
    leaveHeader: 'Absențe',
    title: (mn, y) => 'Grafic dispecer DEDL — ' + mn + ' ' + y,
    subtitle: org => orgSubtitle(org),
    normLine: (mn, y, expected) => {
      if (expected === null) return mn + ' ' + y + ' — ? h normă/dispecer' + versionSuffix(y, state.currentMonth);
      const norms = [...new Set(state.employees.map(e => MODE.expectedHoursFor(e, y, state.currentMonth)).filter(n => n !== null))];
      const txt = !norms.length ? String(expected)
        : (Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + '–' + Math.max(...norms));
      return mn + ' ' + y + ' — ' + txt + 'h normă/dispecer' + versionSuffix(y, state.currentMonth);
    },
    weekendToL: [],
    extraCells() { return []; },
    dayText: (emp, dk, sv) => SHIFT_NAMES[sv] + (sv === 1 && t1NightCredit(emp.id, dk) ? '\nT4' : ''),
    cellNote: (emp, dk) => t1NightCredit(emp.id, dk) ? T4_SPILL_TIP : '',
    // Totaluri suplimentare în pontaj: consemn separat + orele de noapte / weekend / sărbătoare.
    extraTotalHeaders: ['📟 Consemn', '➕ Alte ore', '🌙 Noapte', '📅 Weekend', '🎉 Sărb. h', 'SLE', 'Predare'],
    extraTotalCells(emp, st) {
      return [
        { value: st.consHours || 0, fg: '6C3483', bg: 'F4ECF7' },
        { value: st.extraHours || 0, fg: '6C3483', bg: 'F4ECF7' },
        { value: st.nightHours || 0, fg: '2C3E50', bg: 'EAF0F6' },
        { value: st.weekendHours || 0, fg: '4A2C2C', bg: 'F7EDED' },
        { value: st.holidayHours || 0, fg: '8A6510', bg: 'FDF3D0' },
        { value: st.sleHours || 0, fg: '5B2C6F', bg: 'F4ECF7' },
        { value: st.handoverHours || 0, fg: '4A5568', bg: 'F7FAFC' }
      ];
    },
    // Rândul secundar de Consemn, sub fiecare angajat (aceleași valori ca în interfață).
    subRow: {
      label() { return '↳ Consemn'; },
      value(emp, dk) { return getConsemn(dk, emp.id); },
      dayText(v) { return v ? CONS_NAMES[v] : ''; },
      cellNote(emp, dk) {
        return (getConsemn(prevDateKeyOf(dk), emp.id) & 4)
          ? 'Continuarea consemnului C3 început ieri la 22:00 (00:00–06:00): 6h consemn în această zi.'
          : '';
      },
      dayStyle(v) {
        const map = {
          0: { bg: 'F7FAFC', fg: '4A5568' }, 1: { bg: 'E8DAEF', fg: '6C3483' },
          2: { bg: 'D5F5E3', fg: '1A7A3A' }, 3: { bg: 'ABEBC6', fg: '145A32' },
          4: { bg: 'AED6F1', fg: '154360' }, 5: { bg: 'C39BD3', fg: '3B1F4A' },
          6: { bg: '1A5276', fg: 'FFFFFF' }, 7: { bg: '1B2631', fg: 'FFFFFF' }
        };
        return map[v] || map[0];
      },
      summary() {
        return ['', '', '', ''];
      }
    },
    legend: [['T1  06-10 (4h + noaptea T4)', 'D6EAF8', '1A5276'], ['T2  10-16 (6h)', 'FDEBD0', '935116'], ['T3  16-22 (6h)', 'AED6F1', '154360'],
             ['T4  22-06 (8h, în ziua precedentă)', 'FAD7A0', '7E4D0E'], ['T5  06-10 (4h)', 'D4EFDF', '145A32'], ['T6  10-16 (6h)', 'FCF3CF', '7D6608'],
             ['T7  16-22 (6h)', 'E8DAEF', '6C3483'], ['T8  08-16 (8h)', 'D1F2EB', '117A65'],
             ['I  Instruire (6h)', 'F0F4F8', '2C3E50'], ['Z  Zi de 6h', 'FFF3B0', '7D6608'], ['N  Nemotivat', 'D5DBDB', '4A5568'],
             ['B  Concediu boală', 'E8E8E8', '555555'], ['C  Concediu odihnă', 'E8D5F5', '6C3483'],
             ['O  Obligații cetățenești / activitate sindicală (6h)', 'D6EAF8', '1A5276'], ['ED  Evenimente deosebite (reduce norma)', 'F5CBA7', '7E4D0E'],
             ['CFP  Fără salar (6h lucrate)', 'D5DBDB', '2C3E50'], ['M  Maternitate (reduce norma)', 'F9E79F', '7D6608'],
             ['EMP  Examinare medicală periodică (6h lucrate)', 'D5F5E3', '1A7A3A'],
             ['SSM  Examinare SSM (6h lucrate)', 'D4F1F4', '0B5563'],
             ['C1  06-14 consemn', 'E8DAEF', '6C3483'], ['C2  14-22 consemn', 'D5F5E3', '1A7A3A'],
             ['C3  22-06 consemn', 'AED6F1', '154360'], ['C1/C3  06-14 + 22-06 (16h)', 'C39BD3', '3B1F4A'],
             ['L  Liber', 'F0F0F0', '666666']],
    signatures: () => orgSignatures(getOrg()).map(s => [s.label, s.name || '—'])
  },
  // ── organizația: scheletul e în nucleu; aici câmpurile editabile (bifă + denumire) și textele ──
  org: {
    defaults() {
      return { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '', entitate: ORG_DEFAULT_ENTITY, labels: {}, off: {} };
    },
    normalize(org) {
      const labels = {};
      if (org.labels && typeof org.labels === 'object' && !Array.isArray(org.labels)) {
        for (const k in org.labels) { if (typeof org.labels[k] === 'string') labels[k] = org.labels[k]; }
      }
      org.labels = labels;
      const off = {};
      if (org.off && typeof org.off === 'object' && !Array.isArray(org.off)) {
        for (const k in org.off) { if (org.off[k]) off[k] = true; }
      }
      org.off = off;
      if (typeof org.entitate !== 'string') org.entitate = ORG_DEFAULT_ENTITY;
    },
    subtitle(org) { return orgSubtitle(org); },
    title(org) {
      return 'Grafic dispecer DEDL' + (orgOn(org, 'formatia') && org.formatia ? ' — ' + org.formatia : '') + (org.entitate ? ' - ' + org.entitate : '');
    },
    signatures(org) {
      return orgSignatures(org).map(s => ({ id: s.id, html: esc(s.label) + '<br>' + esc(s.name || '—') }));
    },
    fillForm(org) {
      document.getElementById('org-entitate').value = org.entitate;
      document.getElementById('org-fields').innerHTML = ORG_FIELDS.map(f =>
        '<div class="org-row' + (orgOn(org, f.key) ? '' : ' off') + '" id="org-row-' + f.key + '">'
        + '<div class="org-row-head">'
        + '<input type="checkbox" id="org-on-' + f.key + '" data-change="toggle-org-field" data-org-field="' + escAttr(f.key) + '"' + (orgOn(org, f.key) ? ' checked' : '') + ' title="Câmp activ — debifat: nu apare în antet, print și Excel">'
        + '<input type="text" class="org-lbl" id="org-lbl-' + f.key + '" value="' + escAttr(orgLabel(org, f.key)) + '" placeholder="' + escAttr(f.label) + '" title="Denumirea câmpului (editabilă)">'
        + '</div>'
        + '<input type="text" class="org-val" id="org-val-' + f.key + '" style="width:100%" value="' + escAttr(org[f.key] || '') + '" placeholder="' + escAttr(f.valPh) + '"' + (orgOn(org, f.key) ? '' : ' disabled') + '>'
        + '</div>'
      ).join('');
    },
    readForm(prev) {
      const org = { entitate: document.getElementById('org-entitate').value.trim(), labels: {}, off: {}, configured: true };
      ORG_FIELDS.forEach(f => {
        org[f.key] = document.getElementById('org-val-' + f.key).value.trim();
        const lbl = document.getElementById('org-lbl-' + f.key).value.trim();
        if (lbl && lbl !== f.label) org.labels[f.key] = lbl;
        if (!document.getElementById('org-on-' + f.key).checked) {
          org.off[f.key] = true;
          if (!org[f.key]) org[f.key] = prev[f.key] || ''; // valoarea rămâne memorată cât timp câmpul e dezactivat
        }
      });
      return org;
    },
    focusId: 'org-entitate'
  },
  helpMode: 'dedl',                // modul de manual deschis implicit (cheia din MANUALS),
  // ── markup specific modului (inserat în șablonul din js/shell.js) ──
  shell: {
    titleLine: `      <span>Grafic dispecer DEDL — <span id="month-title"></span></span>`,
    controlsAndAddModal: `      <span style="font-size:11px;font-weight:600;color:var(--text-muted);padding:4px 10px;border-radius:6px;background:var(--ctrl-bg)" data-tooltip="Acoperirea celor 4 ture principale (24h) este asigurată automat: T1, T2, T3 și T4. T5–T8 sunt suplimentare, manuale.">🔁 Acoperire 24h automată — T1 (06–10), T2 (10–16), T3 (16–22), T4 (22–06)</span>
      <span style="flex:1"></span>
        <button class="btn btn-primary btn-sm" data-action="start-generation" data-tooltip="Pornește generarea graficului pentru luna și anul selectate">▶ Generare</button>
        <button class="btn btn-primary btn-sm" data-action="generate-six-months" data-tooltip="Completează semestrul I (ianuarie–iunie), apoi semestrul II (iulie–decembrie); lunile deja complete rămân neatinse, echilibrarea continuă din ianuarie">▶▶ 6 luni</button>
        <button class="btn btn-outline btn-sm" id="btn-prev-day" data-action="prev-day" style="display:none" data-tooltip="Întoarce cu o zi înapoi, pentru a regenera ultima zi dacă rezultatul nu e satisfăcător">←</button>
        <button class="btn btn-outline btn-sm" id="btn-next-day" data-action="generate-next-day" style="display:none" data-tooltip="Generează doar ziua curentă și avansează — verificare pas cu pas">Ziua →</button>
        <button class="btn btn-success btn-sm" id="btn-generate-all" data-action="generate-all" style="display:none" data-tooltip="Generează dintr-odată toate zilele rămase din lună">Generare totală →</button>
        <button class="btn btn-warning btn-sm" data-action="clear-schedule" data-tooltip="Șterge turele generate pentru luna curentă; I, Z, N, B, C, O, ED, CFP, M, EMP și SSM introduse și turele fixate manual se păstrează (dispecerii rămân)">✕ Curăță</button>
        <button class="btn btn-success btn-sm" id="add-emp-btn" data-action="open-add-employee" data-tooltip="Adaugă un dispecer nou">+ Dispecer</button>
    </div>
  </div>

  <!-- Modal adăugare dispecer -->
      <div id="add-emp-modal" class="modal-overlay" style="display:none" data-action="backdrop-add-employee">
    <div class="modal-content">
      <h3>Adaugă dispecer</h3>
      <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume<input type="text" id="new-emp" placeholder="Nume dispecer" data-keydown="add-employee-key"></label>
      <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
        <select id="new-emp-easter">
          <option value="orthodox">Ortodox</option>
          <option value="catholic">Catolic</option>
        </select>
      </label>`,
    orgAndExtraModals: `  <!-- Modal setări organizație: denumirile câmpurilor sunt editabile, iar fiecare câmp se poate dezactiva -->
      <div id="org-modal" class="modal-overlay" style="display:none" data-action="backdrop-org">
    <div class="modal-content" style="max-width:460px;max-height:90vh;overflow-y:auto">
      <h3>⚙️ Setări organizație</h3>
      <label>Entitate (apare în antet, titlu și Excel)
        <input type="text" id="org-entitate" placeholder="ex: Delgaz Grid S.A">
      </label>
      <div class="org-hint">Bifa din stânga fiecărui câmp îl activează / dezactivează (dezactivat = nu apare în antet, print și Excel). Denumirea câmpului se poate edita.</div>
      <div id="org-fields"></div>
      <div class="modal-buttons">
        <button class="btn btn-outline" data-action="close-org-modal">Anulează</button>
        <button class="btn btn-success" data-action="save-org-settings">Salvează</button>`,
    gapList: `    <div id="gap-list" class="no-print" style="padding:0 0 8px;font-size:12px;color:var(--warning-text);font-weight:600"></div>`,
    exportTooltips: `        <button data-action="export-month" data-tooltip="Exportă DOAR luna afișată acum (grafic + dispeceri) într-un fișier mic, ușor de trimis cuiva">💾 Descarcă doar luna curentă <span class="tb-dd-hint">JSON</span></button>
        <button data-action="export-full" data-tooltip="Exportă TOATE lunile salvate, toți dispecerii și toate setările — backup complet al aplicației">💿 Descarcă tot (backup complet) <span class="tb-dd-hint">JSON</span></button>
        <div class="tb-dd-sep"></div>
        <button data-action="load-json" data-tooltip="Deschide un fișier JSON exportat de aici — recunoaște automat dacă e o lună sau un backup complet">📂 Încarcă fișier (lună sau backup)</button>
        <button data-action="choose-import-employees" data-tooltip="Adaugă dispeceri dintr-un alt fișier JSON, fără să șteargă graficul sau dispecerii existenți">👥 Adaugă dispeceri din fișier</button>`,
    devNote: ``,
    leaveBaseOptions: ``,
    leaveInstOption: `          <option value="9">I — Instruire (6h)</option>
          <option value="10">Z — Zi de 6h</option>
          <option value="11">N — Nemotivat</option>
          <option value="12">B — Concediu boală</option>
          <option value="13">C — Concediu odihnă</option>
          <option value="14">O — Obligații cetățenești / activitate sindicală</option>
          <option value="15">ED — Concediu evenimente deosebite (reduce norma)</option>
          <option value="16">CFP — Concediu fără salar (6h lucrate)</option>
          <option value="17">M — Concediu maternitate (reduce norma)</option>
          <option value="18">EMP — Examinare medicală periodică (6h lucrate)</option>
          <option value="19">SSM — Examinare SSM (6h lucrate)</option>`,
    editModalBody: `    <h3>Editează dispecer</h3>
    <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume: <input type="text" id="modal-emp-name"></label>
    <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
      <select id="modal-emp-easter">
        <option value="orthodox">Ortodox</option>
        <option value="catholic">Catolic</option>
      </select>
    </label>
    <label data-tooltip="Ore adăugate manual pentru luna afișată (ex. ore lucrate în afara graficului sau corecții). Intră doar în totalul de ore și în diferența față de normă; nu modifică norma, noaptea, weekendul, sărbătorile, SLE, predarea sau consemnul.">Alte ore — <span id="modal-emp-extra-month"></span>
      <input type="number" id="modal-emp-extra" min="0" step="0.5" placeholder="0">
    </label>
    <div id="leave-interval-section" style="margin-bottom:12px">
      <div data-tooltip="Setează un motiv de absență/instruire pentru toate zilele din interval dintr-o dată, în loc să dai click pe fiecare celulă. Suprascrie orice era setat înainte în acele zile." style="font-size:13px;font-weight:600;margin-bottom:6px;color:var(--heading);cursor:help;display:inline-block">🏖️ Absență / instruire pe interval: ℹ️</div>`
  }
};

const CHANGELOG = {
  'V2026.12.26': {
    title: 'Corecturi după audit: T1 la graniță de lună, fairness, consemn și UI',
    items: [
      { icon: '🌙', text: 'T1 pe ultima zi a lunii păstrează cele 6h de după miezul nopții și în luna următoare (statistici și total anual); la 1 ianuarie echitatea pornește de la 0h din anul curent.' },
      { icon: '⚖️', text: 'Redistribuirea automată folosește aceeași bază de ore ca generatorul; schimbarea consemnului manual resetează cache-ul de echitate; T1/T5 după un C3 realocă automat C3-ul de ieri.' },
      { icon: '⚠️', text: 'Concediul pe interval avertizează când scoate un T4 (T1 rămâne fără noapte); navigarea pe zile, Excel „Normă”, printul statisticilor, tooltipurile și etichetele accesibile au fost corectate.' },
      { icon: '🧹', text: 'Concediile snapshotate (genCOCM/preservedCOCM) sunt validate și curățate la ștergerea angajatului/import; valorile invalide din backup nu mai ajung în grafic.' }
    ]
  },
  'V2026.12.25': {
    title: 'T4 se poate șterge direct; curățare pereche T1–T4 și pinuri',
    items: [
      { icon: '🗑️', text: 'T4 se poate scoate sau schimba direct din dropdown, cu avertisment: T1 din ziua anterioară rămâne fără noapte (4h în loc de 12h). Adăugarea unui T4 fără T1 ieri rămâne blocată.' },
      { icon: '🧹', text: 'Curățare corectă a T4 și a pinului aferent: la ștergerea T1, la concediul pe interval, la „Curăță” (păstrează T4 lângă T1 fixat și curăță T4/pinurile orfane, inclusiv la granița de lună). Pinul fantomă nu mai readuce T4 la regenerare.' }
    ]
  },
  'V2026.12.24': {
    title: 'Din Z nu se poate trece în T3',
    items: [
      { icon: '🚫', text: 'Dacă un dispecer are Z într-o zi, nu mai poate primi T3 în ziua următoare — blocat atât la generarea automată, cât și la editare manuală (inclusiv pe interval).' },
      { icon: '✅', text: 'Invers rămâne permis: T3 într-o zi → Z a doua zi.' }
    ]
  },
  'V2026.12.23': {
    title: 'Generarea pe 6 luni nu mai blochează browserul',
    items: [
      { icon: '⚡', text: 'Statisticile cumulative din generare (ore, weekend/sărbători, ture, consemn) se calculează incremental, nu prin rescanarea întregului grafic la fiecare zi și candidat.' },
      { icon: '💾', text: 'În timpul generării pe 6 luni se salvează o dată pe lună, nu la fiecare zi.' },
      { icon: '⏳', text: 'Butonul „6 luni" generează pe bucăți mici, cu mesaj de progres, și cedează controlul browserului între bucăți — pagina rămâne responsivă.' }
    ]
  },
  'V2026.12.22': {
    title: 'Ore defalcate fără suprapunere: weekendul care e și sărbătoare intră la Sărb. h',
    items: [
      { icon: '🧮', text: 'Orele sunt unice: fiecare oră lucrată intră o singură dată în defalcare. Dacă ziua este sărbătoare legală, intră la Sărb. h (chiar dacă e și sâmbătă/duminică); altfel, dacă e weekend, intră la Weekend.' },
      { icon: '📊', text: 'SLE = 2 × Weekend + Sărb. h, fără dublarea sau triplarea orelor; turele („Sărb. ture”) rămân numărate separat.' }
    ]
  },
  'V2026.12.21': {
    title: 'Sărbătoare legală în weekend (înlocuit în V2026.12.22)',
    items: [
      { icon: '🎉', text: 'Varianta cu orele în ambele coloane a fost înlocuită în V2026.12.22 cu defalcarea fără suprapunere (prioritate sărbătoarea).' },
      { icon: '🌙', text: 'T4 care traversează zilele se împarte pe zile calendaristice: 2h în ziua de start și 6h în ziua următoare (inclusiv la granița de lună), iar partea din ziua de sărbătoare intră la Sărb. h din orele efectiv lucrate.' }
    ]
  },
  'V2026.12.20': {
    title: 'Ore T1+T4 împărțite pe zile calendaristice',
    items: [
      { icon: '🌙', text: 'T1+T4 dă 6h în ziua de start (4h T1 + 2h T4 22–24) + 6h a doua zi (00–06), inclusiv la granița de lună, ca la Dispecer.' }
    ]
  },
  'V2026.12.19': {
    title: 'Teme selectabile pentru interfață',
    items: [
      { icon: '🎨', text: 'Selectorul Temă din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea Automat, care urmează setarea sistemului.' },
      { icon: '💾', text: 'Alegerea se salvează în browser și se păstrează între pagini; la print se folosește mereu tema deschisă, iar exportul Excel rămâne independent de tema interfeței.' }
    ]
  },
  'V2026.12.18': {
    title: 'Consemn C3 completat după generarea zilei următoare',
    items: [
      { icon: '📟', text: 'Când C3-ul unei zile este scos pentru că persoana are a doua zi T1/T5, aplicația realocă C3-ul acelei zile unui angajat disponibil, ca să nu rămână goluri artificiale.' }
    ]
  },
  'V2026.12.17': {
    title: 'Consemn cu calendare diferite',
    items: [
      { icon: '📟', text: 'Când o zi este sărbătoare doar pentru o parte dintre angajați, C1/C2 se dau preferențial celor care o consideră sărbătoare. Dacă nu există destui eligibili, un angajat disponibil poate prelua C1/C2 prin fallback, cu avertisment sub tabel.' },
      { icon: '⚠️', text: 'Sub tabel apar avertismente și pentru consemnul rămas incomplet (C1/C2/C3), ca să poată fi completat manual.' }
    ]
  },
  'V2026.12.16': {
    title: 'Statistici, Excel și print',
    items: [
      { icon: '📊', text: 'Coloana „Nume Prenume” din tabelele de statistici nu mai este trunchiată; pe ecrane mici tabelele se pot derula orizontal.' },
      { icon: '📐', text: 'Exportul Excel are chenare fine între celule (inclusiv rândul Consemn), iar logo-ul păstrează raportul original.' },
      { icon: '🖨️', text: 'Printul/PDF folosește un font explicit pentru iconițele emoji și păstrează fundalurile pastilelor; iconițele din Excel au font dedicat.' }
    ]
  },
  'V2026.12.15': {
    title: 'Generator echilibrat, consemn corect și securitate',
    items: [
      { icon: '🔁', text: 'Cu 5–6 dispeceri fără absențe/fixări se folosește ciclul determinist T1 → T4 → liber → T3 → T2; la 7+ echilibrarea ține cont prioritar de weekenduri/sărbători pe zilele speciale.' },
      { icon: '🛌', text: 'După T4 urmează o zi liberă (când există suficienți oameni), iar C3 nu mai poate fi urmat imediat de T1/T5.' },
      { icon: '📅', text: 'CM/CO nu se mai extind automat în weekend la generare; T4 „virtual” din prima zi nu mai adaugă ore de weekend/sărbătoare/SLE.' },
      { icon: '🧮', text: 'Predarea/preluarea este exact 0,25h × ture; „Alte ore” dintr-o lună fără grafic intră în totalul anual; norma afișată respectă calendarul fiecărui angajat.' },
      { icon: '🔐', text: 'Importurile din Dispecer/Exploatare sunt respinse; măștile de consemn invalide sunt eliminate; T4 fără T1 este blocat, iar un T1 manual creează T4 în ziua următoare.' }
    ]
  },
  'V2026.12.14': {
    title: 'Restricții weekend/sărbători: Instruire, EMP, SSM, CM și CO',
    items: [
      { icon: '📅', text: 'Instruirea (I), EMP și SSM nu se mai pot planifica în weekend sau în zilele libere legale — nici manual din celulă, nici pe interval.' },
      { icon: '🛌', text: 'CM (B) și CO (C) nu se mai pot planifica sâmbăta și duminica — nici manual, nici pe interval.' },
      { icon: '🚫', text: 'Opțiunile sunt ascunse în dropdown, iar încercarea de setare este blocată cu mesaj.' }
    ]
  },
  'V2026.12.13': {
    title: 'Echitate doar pe orele lucrate',
    items: [
      { icon: '⚖️', text: 'La echitatea generării turelor se compară doar orele lucrate (ture + activități de 6h + noaptea T1/T4), fără orele de consemn. Consemnul rămâne echilibrat separat, după orele lui.' }
    ]
  },
  'V2026.12.12': {
    title: 'Calcule verificate: T1/T4, predare și ture în sărbători',
    items: [
      { icon: '🌙', text: 'T1 fără T4 nu mai adaugă 2h de noapte la weekend/sărbători, iar T4 fără T1 nu mai adaugă 6h; T1+T4 se împarte corect 6h + 6h între zilele calendaristice.' },
      { icon: '🔁', text: 'Predare/preluare și „Ture sărbători” numără doar turele T1–T8, nu activitățile de 6h (I/Z/O/CFP/EMP/SSM).' }
    ]
  },
  'V2026.12.11': {
    title: 'Consemnul se socotește separat',
    items: [
      { icon: '📟', text: 'Consemnul (C1/C2/C3) nu mai reprezintă ore lucrate: nu intră în Lucrate, normă, ±, Noapte, Weekend, Sărb. h sau SLE.' },
      { icon: '📊', text: 'Orele de consemn apar separat: pe carduri, în coloana „📟 Consemn” din statisticile lunii/anului și în Excel.' }
    ]
  },
  'V2026.12.10': {
    title: 'T4 rămâne cuplat cu T1',
    items: [
      { icon: '🌙', text: 'T4 poate fi pus doar aceleiași persoane care are T1 în ziua anterioară — nu mai poate fi atribuit altei persoane.' },
      { icon: '🔗', text: 'Când fixezi un T1, T4 din ziua următoare se mută automat pe aceeași persoană; când scoți T1, T4 orfan se curăță automat.' }
    ]
  },
  'V2026.12.9': {
    title: 'Fără weekend liber legat + carduri corecte',
    items: [
      { icon: '📅', text: 'Am eliminat constrângerea și avertismentul „weekend liber legat”: generatorul nu mai favorizează oamenii care și-ar pierde ultimul weekend complet liber, iar sub tabel nu mai apare avertismentul aferent.' },
      { icon: '📈', text: 'Cardurile afișează procentul real față de normă și când orele depășesc norma (ex. 154%), nu îl mai blochează la 100%.' },
      { icon: '📟', text: 'Eticheta consemnului din carduri este corectă: C1, C2, C3 (înainte C3 apărea ca C1/C2).' }
    ]
  },
  'V2026.12.8': {
    title: 'Instruire în loc de Instrucția',
    items: [
      { icon: '🏷️', text: 'Codul I apare acum ca „Instruire” (în loc de „Instrucția”) în legendă, dropdown, manual și Excel.' }
    ]
  },
  'V2026.12.7': {
    title: 'EMP și SSM în DEDL + legendă Excel corectată',
    items: [
      { icon: '🩺', text: 'Coduri noi în Absențe: EMP — Examinare medicală periodică (6h lucrate) și SSM — Examinare SSM (6h lucrate). Sunt disponibile în dropdown, pe interval, în carduri, statistici, legende și Excel; nu reduc norma și se păstrează la regenerare.' },
      { icon: '📊', text: 'Legenda Excel DEDL este aliniată pe grupe: „Alte ore” nu mai deplasează coloanele, astfel încât Consemnul afișează C1/C2/C3/C1/C3, iar Turele includ L.' }
    ]
  },
  'V2026.12.6': {
    title: 'Versionarea graficului',
    items: [
      { icon: '🗂️', text: 'Buton „Versiuni”: salvezi estimativ sau final, vezi istoricul pe lună, restaurezi și compari cu starea curentă.' },
      { icon: '🔒', text: 'Finalul publicat rămâne păstrat; modificările ulterioare apar ca „modificat” și pot fi publicate ca revizie.' },
      { icon: '💾', text: 'Snapshot automat înainte de generare, „Curăță”, import, restaurare și ștergere angajat. Se păstrează ultimele 8 auto în total; finalurile nu se șterg automat.' },
      { icon: '✏️', text: 'Versiunile pot fi redenumite și li se pot adăuga observații, inclusiv după ce au fost publicate ca final.' },
      { icon: '📊', text: 'Excel și exportul de lună includ versiunea curentă: Estimativ sau Final vN.' }
    ]
  },
  'V2026.12.5': {
    title: 'Manual în pagină nouă + legendă Excel aranjată',
    items: [
      { icon: '📖', text: 'Manualul are o fereastră mai lată și un buton „Deschide în pagină nouă” (manual.html), cu toate modulele și filele.' },
      { icon: '📊', text: 'În Excel legenda este grupată pe coloane (Ture / Consemn / Absențe), cu titluri colorate și spațiu între grupe; zilele libere au rândul lor separat.' },
      { icon: '🏷️', text: 'Stilurile legendei pe coloane sunt acum comune tuturor modulelor.' },
      { icon: '🔽', text: 'În selectorul „Modul”, opțiunea Dispecer apare ca „Dispecer DED” (doar în pagini).' },
      { icon: '📏', text: 'Coloanele de zi se adaptează după lățimea ecranului (țintă 1600px); am eliminat și scrollbar-ul cauzat de coloana sticky.' },
      { icon: '🎨', text: 'Contrast corect și mai blând pe weekend/sărbători: C3 are fundal albastru deschis, C1/C3 lavandă, iar culorile nu mai sunt acoperite de fundalul de weekend.' },
      { icon: '📐', text: 'T1 + T4: marcajul T4 este acum suprapus discret în colțul celulei, ca să nu mai intre în chenarul de sărbătoare sau weekend.' }
    ]
  },
  'V2026.12.4': {
    title: 'T4 mai clar: marcaj condiționat și avertismente',
    items: [
      { icon: '🌙', text: 'Marcajul „T4” de sub T1 apare acum doar când T1 are efectiv noaptea (cod 4 în ziua următoare sau presupunerea de la sfârșitul lunii). La fel și în Excel.' },
      { icon: '⚠️', text: 'Avertismente la editare: T1 fără T4 în ziua următoare (se contorizează doar 4h, nu 12h) și T4 fără T1 în ziua anterioară (0h, fără ore de noapte).' },
      { icon: '🔗', text: 'Avertismente și când se rupe o pereche existentă: schimbi T1 cu T4 în ziua următoare sau scoți T4 de după un T1.' },
      { icon: '📌', text: 'Convenția rămâne neschimbată: T1 în ziua de start, codul 4 în ziua următoare; T1 are 12h, codul 4 are 0h. T4 rămâne selectabil manual, dar nu se fixează cu 📌.' }
    ]
  },
  'V2026.12.3': {
    title: 'Alte ore (AH) + coduri de absență clarificate',
    items: [
      { icon: '➕', text: '„Alte ore” — câmp manual pe angajat și lună, în modalul de editare. Se adaugă la orele lucrate și la diferența ±, dar nu modifică norma, noaptea, weekendul, sărbătorile, SLE, predarea sau consemnul; se păstrează la „Curăță” și regenerare.' },
      { icon: '📊', text: '„Alte ore” apare pe carduri, în tabelele de statistici (lună și an) și ca o coloană separată în Excel; intră în exportul de lună, backup-ul complet și import.' },
      { icon: '🏖️', text: 'Coduri clarificate: O = obligații cetățenești / activitate sindicală (6h); CFP = 6h lucrate; ED = 0h și reduce norma; M = 0h și reduce norma; N = 0h fără reducere. Catalogul rămâne cele 9 absențe existente.' },
      { icon: '📥', text: 'Import tolerant: codurile scrise cu litere (i, c, fp, CFP etc.) și T1–T8 sunt recunoscute; FP devine CFP, literele mici se normalizează, iar codurile necunoscute sunt raportate ca valori ignorate.' }
    ]
  },
  'V2026.12.2': {
    title: 'Sărbători editabile, Calendar Paște per angajat, legendă pe coloane',
    items: [
      { icon: '🎉', text: 'Pagina comună „Sărbători”: zile de bază 2027–2030, dezactivare, adăugare/editare zile noi și reset pe an, valabile pentru toate modulele.' },
      { icon: '⛪', text: 'Fiecare dispecer are „Calendar Paște” (Ortodox/Catolic). Pentru cel catolic, zilele mobile de Paște se înlocuiesc, iar norma, orele de sărbătoare, statisticile și Consemnul folosesc calendarul lui.' },
      { icon: '🧱', text: 'Legenda este acum pe coloane — Ture, Consemn, Absențe, Zile libere — și se poate plia/desfășura.' },
      { icon: '📟', text: 'Consemnul suportă C1/C3 (16h pe aceeași persoană) doar în weekend/sărbători; în zilele lucrătoare rămâne doar C3.' }
    ]
  },
  'V2026.12.1': {
    title: 'Mod nou: Dispecer DEDL',
    items: [
      { icon: '🆕', text: 'Aplicație separată pentru graficul dispecerilor DEDL, pornită ca variantă a modulului Dispecer.' },
      { icon: '🔒', text: 'Date complet separate: chei proprii de stocare, organizație proprie și import/export independent.' },
      { icon: '🕐', text: 'Catalog nou de ture: T1 06–10, T2 10–16, T3 16–22, T4 22–06, T5 06–10, T6 10–16, T7 16–22, T8 08–16. T1–T4 se generează automat (4 oameni/zi); T5–T8 sunt suplimentare, manuale.' },
      { icon: '🌙', text: 'T4 este marcajul de terminare a nopții (cod 4 în ziua de după T1): cele 8h de noapte se contorizează în ziua de start, iar codul 4 are 0h. La granița de lună, T1 din ultima zi își păstrează noaptea în luna respectivă.' },
      { icon: '🏖️', text: 'Motive de absență: I/Z/O/CFP = 6h lucrate; B/C/ED/M reduc norma cu 6h pe zi lucrătoare; N = 0h, fără reducere de normă.' },
      { icon: '📟', text: 'Rând separat de Consemn pentru fiecare dispecer: C3 în zile lucrătoare; C1, C2 și C3 în weekend și sărbători legale (8h fiecare), generat automat și echilibrat.' },
      { icon: '🌙', text: 'Pontaj special: orele de noapte, de weekend și de sărbătoare apar separat în statistici și în Excel; o oră de noapte din weekend/sărbătoare contează în ambele categorii. S-au adăugat SLE (2×SD + SL) și predare/preluare (0,25h/tură).' }
    ]
  }
};

// ── Ture și absențe (Dispecer DEDL) ──────────────────────────────────────
// ID-urile din catalogul DEDL sunt și valorile din state.schedule:
//   1 T1 06–10 · 2 T2 10–16 · 3 T3 16–22 · 4 T4 22–06
//   5 T5 06–10 · 6 T6 10–16 · 7 T7 16–22 · 8 T8 08–16
//   9 I · 10 Z · 11 N · 12 B · 13 C · 14 O · 15 ED · 16 CFP · 17 M · 18 EMP · 19 SSM
const SHIFT_NAMES = ['L', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'I', 'Z', 'N', 'B', 'C', 'O', 'ED', 'CFP', 'M', 'EMP', 'SSM'];

// Orele lucrate: turele reale + I (instruire), Z (zi de 6h), O, CFP, EMP și SSM (examene medicale/SSM).
// Concediile/absențele au 0h, iar normă redusă se calculează separat (MODE.normLeaveValues).
// T4 are 0h în celula proprie: cele 8h de noapte se contorizează în ziua precedentă (ca în VBA).
// O (14), CFP (16), EMP (18) și SSM (19) sunt activități de 6h; B/C/ED/M sunt concedii fără ore.
const SHIFT_HOURS = [0, 4, 6, 6, 0, 4, 6, 6, 8, 6, 6, 0, 0, 0, 6, 0, 6, 0, 6, 6];

// ── Consemn (rând secundar) ──────────────────────────────────────────────
// C1 06–14, C2 14–22, C3 22–06. Se pot combina pe aceeași zi/persoană; valoarea stocată
// este o mască pe biți: C1=1, C2=2, C3=4. Ex.: C1/C3 = 5 (16h). C3 trece în ziua următoare.
const CONS_NAMES = ['', 'C1', 'C2', 'C1/C2', 'C3', 'C1/C3', 'C2/C3', 'C1/C2/C3'];
const CONS_HOURS = [0, 8, 8, 16, 8, 16, 16, 24];
const CONS_SPAN = { 1: [6, 14], 2: [14, 22], 4: [22, 30] };   // cheile sunt biții măștii
const CONS_SPILL_H = 6;   // partea de 00:00–06:00 a lui C3, care aparține zilei următoare

// Intervalele reale lucrate (ora 0–30; peste 24 = ziua următoare). Folosite la suprapuneri,
// la orele de noapte și la pontajul pe zile calendaristice. T8 e 08–16.
const SHIFT_PARTS = {
  1: [[6, 10], [22, 30]], 2: [[10, 16]], 3: [[16, 22]], 4: [[0, 6]],   // T1 include noaptea; T4 = terminarea ei
  5: [[6, 10]], 6: [[10, 16]], 7: [[16, 22]], 8: [[8, 16]]
};
const CONS_PARTS = {
  1: [[6, 14]], 2: [[14, 22]], 3: [[6, 14], [14, 22]], 4: [[22, 30]],
  5: [[6, 14], [22, 30]], 6: [[14, 22], [22, 30]], 7: [[6, 14], [14, 22], [22, 30]]
};
const NIGHT_PARTS = { 4: [[22, 30]] };   // doar T4 conține 22:00–06:00

// T4 (22:00–06:00) se împarte pe zile calendaristice: 2h în ziua de start, 6h în ziua următoare
// (inclusiv când ziua de start e ultima din lună — cele 6h cad în prima zi a lunii următoare).


const T4_SPILL_TIP = 'Tura T4 (22:00–06:00) se împarte pe zile calendaristice: 2h în ziua de start (22:00–24:00) + 6h în ziua următoare (00:00–06:00). Cu T1, cele 12h se socotesc 6h în ziua T1 (4h T1 + 2h noapte) + 6h în ziua cu codul 4. La ultima zi de lună, dacă luna următoare nu e generată, se presupune continuarea nopții.';

// Explicațiile afișate la hover pe celulele din grafic.
function dedlShiftTip(emp, dk, v) {
  if (v === 0) return 'Liber.';
  if (v === 1) {
    const night = t1NightCredit(emp.id, dk);
    return night
      ? 'T1 06:00–10:00 — cu T4 în ziua următoare: 6h azi (4h T1 + 2h noapte 22:00–24:00) + 6h mâine (00:00–06:00, codul 4). Total T4 = 8h.'
      : 'T1 06:00–10:00 — 4h azi. Fără cod 4 mâine, deci noaptea T4 nu se adaugă.';
  }
  if (v === 2) return 'T2 10:00–16:00 — 6h.';
  if (v === 3) return 'T3 16:00–22:00 — 6h.';
  if (v === 4) {
    const prev = getShift(prevDateKeyOf(dk), emp.id) || 0;
    return prev === 1
      ? 'T4 22:00–06:00 — terminarea nopții începute ieri la T1. În această zi se socotesc 6h (00:00–06:00); celelalte 6h (4h T1 + 2h noapte) sunt la ziua T1 de ieri.'
      : 'T4 22:00–06:00 — marcaj de terminare. 0h azi; nu există T1 ieri, deci nu adaugă noapte.';
  }
  if (v === 5) return 'T5 06:00–10:00 — 4h, tură suplimentară.';
  if (v === 6) return 'T6 10:00–16:00 — 6h, tură suplimentară.';
  if (v === 7) return 'T7 16:00–22:00 — 6h, tură suplimentară.';
  if (v === 8) return 'T8 08:00–16:00 — 8h, tură suplimentară.';
  if (v === 9) return 'I — Instruire: 6h lucrate.';
  if (v === 10) return 'Z — Zi de 6h: 6h lucrate.';
  if (v === 11) return 'N — Nemotivat: 0h, nu reduce norma.';
  if (v === 12) return 'B — Concediu boală: 0h, reduce norma cu 6h/zi.';
  if (v === 13) return 'C — Concediu odihnă: 0h, reduce norma cu 6h/zi.';
  if (v === 14) return 'O — Obligații cetățenești / activitate sindicală: 6h.';
  if (v === 15) return 'ED — Evenimente deosebite: 0h, reduce norma cu 6h/zi.';
  if (v === 16) return 'CFP — Fără salar: 6h lucrate.';
  if (v === 17) return 'M — Maternitate: 0h, reduce norma cu 6h/zi.';
  if (v === 18) return 'EMP — Examinare medicală periodică: 6h lucrate.';
  if (v === 19) return 'SSM — Examinare SSM: 6h lucrate.';
  return SHIFT_NAMES[v] || '';
}

function dedlConsemnTip(emp, dk, v) {
  if (!v) {
    return (getConsemn(prevDateKeyOf(dk), emp.id) & 4)
      ? 'C3 ↶ — continuarea C3 de ieri, 00:00–06:00 (6h). Azi nu începe un consemn nou.'
      : 'Fără consemn.';
  }
  if (v === 1) return 'C1 06:00–14:00 — 8h.';
  if (v === 2) return 'C2 14:00–22:00 — 8h.';
  if (v === 4) return 'C3 22:00–06:00 — 8h (2h azi + 6h mâine).';
  if (v === 5) return 'C1/C3 06:00–14:00 + 22:00–06:00 — 16h (C3: 2h azi + 6h mâine).';
  return CONS_NAMES[v] || '';
}

function nextDateKeyOf(dk) {
  const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
  return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function nextDayIsT4(empId, dk) {
  return ((state.schedule[nextDateKeyOf(dk)] || {})[String(empId)] || 0) === 4;
}

// Codul 4 marchează terminarea turei de noapte (06:00). Cele 8h se contorizează în ziua precedentă,
// la fel ca în VBA: se verifică dacă ziua următoare are cod 4. La ultima zi de lună, dacă luna
// următoare nu e generată încă, se presupune că T1 își continuă noaptea (regula „doar T1 face noaptea”).
// `v` = valoarea propusă pentru ziua `dk` (folosită și la validarea înainte de salvare).
function t1HasNightWith(empId, dk, v) {
  if (v !== 1) return false;
  const nk = nextDateKeyOf(dk);
  const next = (state.schedule[nk] || {})[String(empId)];
  if (next === undefined) {
    const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10));
    return d.getDate() === daysInMonth(d.getFullYear(), d.getMonth() + 1);
  }
  return next === 4;
}

function t1NightCredit(empId, dk) {
  return ((state.schedule[dk] || {})[String(empId)] || 0) === 1 && t1HasNightWith(empId, dk, 1);
}

// 6h din continuarea nopții unui T1 de pe ultima zi a lunii precedente, când celula zilei curente
// lipsește (luna următoare nu e generată) — simetric cu spill-ul T4 din Dispecer.
function t1CarryInHours(empId, dk) {
  const raw = getShift(dk, empId);
  if (raw !== null && raw !== undefined) return 0;
  return t1NightCredit(empId, prevDateKeyOf(dk)) ? 6 : 0;
}

// Ore lunare, pe zile calendaristice: fiecare T1 urmat de codul 4 dă 6h în ziua de start
// (4h T1 + 2h noapte 22–24) + 6h a doua zi (00–06, marcată de codul 4). La granița de lună,
// cele 6h de după miezul nopții se numără în luna următoare (ca la T4 din Dispecer).
function t1NightAdjust(empId, y, m, hours) {
  const dim = daysInMonth(y, m);
  let add = 0;
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    if (t1NightCredit(empId, dk)) add += 2;
    if (((state.schedule[dk] || {})[String(empId)] || 0) === 4 && getShift(prevDateKeyOf(dk), empId) === 1) add += 6;
  }
  add += t1CarryInHours(empId, dateKey(y, m, 1));
  return hours + add;
}

// ── Consemn + pontaj (noapte / weekend / sărbătoare) ─────────────────────
function prevDateKeyOf(dk) {
  const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) - 1);
  return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function getConsemn(dk, empId) {
  return ((state.consemn || {})[dk] || {})[String(empId)] || 0;
}

function setConsemn(dk, empId, v) {
  if (!state.consemn) state.consemn = {};
  if (!state.consemn[dk]) state.consemn[dk] = {};
  if (v) state.consemn[dk][String(empId)] = v;
  else delete state.consemn[dk][String(empId)];
  if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
}

// ── „Alte ore” (AH) — corecție manuală pe angajat și lună ────────────────
// Se adaugă doar la orele efectuate și la diferența ±; nu intră în normă, noapte,
// weekend, sărbători, SLE, predare sau consemn. Se păstrează la „Curăță” și regenerare.
function extraHoursFor(empId, y, m) {
  const mk = monthKey(y, m);
  const v = ((state.extraHours || {})[mk] || {})[String(empId)];
  return Number.isFinite(Number(v)) ? Number(v) : 0;
}

function setExtraHours(empId, y, m, value) {
  const v = Math.round((Number(String(value).replace(',', '.')) || 0) * 10) / 10;
  const mk = monthKey(y, m);
  if (!state.extraHours) state.extraHours = {};
  if (v > 0) {
    if (!state.extraHours[mk]) state.extraHours[mk] = {};
    state.extraHours[mk][String(empId)] = v;
  } else if (state.extraHours[mk]) {
    delete state.extraHours[mk][String(empId)];
    if (!Object.keys(state.extraHours[mk]).length) delete state.extraHours[mk];
  }
}

let _dedlHolidayCache = { y: 0, set: new Set() };
function holidaySetFor(y) {
  if (_dedlHolidayCache.y === y) return _dedlHolidayCache.set;
  _dedlHolidayCache = { y, set: new Set(getLegalHolidays(y).map(h => h.date)) };
  return _dedlHolidayCache.set;
}

function isWeekendKey(dk) {
  const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
  return dow === 0 || dow === 6;
}

function isHolidayKey(dk) { return holidaySetFor(+dk.slice(0, 4)).has(dk); }

// Intervalele unei persoane în ziua respectivă, inclusiv continuarea nopții începute ieri.
function shiftPartList(empId, dk) {
  const out = [];
  const v = getShift(dk, empId) || 0;
  (SHIFT_PARTS[v] || []).forEach(p => out.push(p.slice()));
  return out;
}

// Un C este compatibil doar dacă nu se suprapune cu tura normală (poate începe imediat după ea).
function consemnScore(empId, dk, slot) {
  const [cs, ce] = CONS_SPAN[slot];
  const parts = shiftPartList(empId, dk);
  let overlap = false;
  let startsAtEnd = false;
  let best = 20;
  parts.forEach(([s, e]) => {
    if (Math.max(s, cs) < Math.min(e, ce)) overlap = true;
    if (e <= cs) best = Math.min(best, cs - e);
    if (s === ce) startsAtEnd = true;      // ex. C2 14–22 urmat imediat de T4 22–06
  });
  if (overlap) return Infinity;
  return startsAtEnd ? 30 : best;          // după tură > liber > imediat înainte de tură
}

// Scorul unei combinații de consemn (mască): trebuie să fie legal fiecare bit component.
function consemnMaskScore(empId, dk, mask) {
  let best = 0;
  for (const bit of [1, 2, 4]) {
    if (!(mask & bit)) continue;
    const s = consemnScore(empId, dk, bit);
    if (s === Infinity) return Infinity;
    best = Math.max(best, s);
  }
  return best;
}

// Regulile „de suprapunere” ale unui consemn, independent de calendarul de sărbători:
// nu se pune peste tura normală, nu se pune pe absențe și C3 nu poate fi urmat imediat de T1/T5.
function consemnMaskLegal(empId, dk, mask) {
  const v = getShift(dk, empId) || 0;
  if (MODE.keepOnClear.includes(v)) return false;
  if (consemnMaskScore(empId, dk, mask) === Infinity) return false;
  const nextShift = (state.schedule[nextDateKeyOf(dk)] || {})[String(empId)] || 0;
  return !((mask & 4) && (nextShift === 1 || nextShift === 5));
}

// Măștile permise: în zi lucrătoare doar C3; în weekend/sărbătoare C1, C2, C3 și C1/C3.
// Nu se folosesc combinațiile C1/C2, C2/C3 sau C1/C2/C3.
function consemnAllowedMasks(empId, dk, ctx) {
  const v = getShift(dk, empId) || 0;
  if (MODE.keepOnClear.includes(v)) return [0];   // absențele/activitățile 9–19 nu pot fi și consemn
  // Calendarul este per angajat: o sărbătoare ortodoxă poate fi zi lucrătoare pentru un catolic.
  const holiday = MODE.isHolidayFor(empId, dk);
  const allowed = (ctx.weekend || holiday) ? [0, 1, 2, 4, 5] : [0, 4];
  return allowed.filter(mask => {
    if (mask === 0) return true;
    return consemnMaskLegal(empId, dk, mask);
  });
}

// Orele de consemn pe luna calendaristică. Fiecare componentă C1/C2 = 8h; C3 = 2h în ziua
// de start + 6h a doua zi. O mască C1/C3 (5) dă 16h în total.
function consemnMonthStats(empId, y, m) {
  const counts = [0, 0, 0, 0];   // 0 = zile libere, 1 = C1, 2 = C2, 3 = C3 (componente)
  let hours = 0;
  const dim = daysInMonth(y, m);
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    const v = getConsemn(dk, empId);
    if (!v) counts[0]++;
    if (v & 1) counts[1]++;
    if (v & 2) counts[2]++;
    if (v & 4) counts[3]++;
    if (v & 1) hours += 8;
    if (v & 2) hours += 8;
    if (v & 4) hours += 2;
    if (getConsemn(prevDateKeyOf(dk), empId) & 4) hours += CONS_SPILL_H;
  }
  return { counts, hours };
}

// Orele lucrate într-o zi calendaristică din ture/activități — fără consemn (care se socotește separat).
// Baza pentru pontajul de weekend/sărbătoare al orelor lucrate. T1 are 4h ziua + 2h noapte (22–24) doar
// dacă noaptea e validă (T4 în ziua următoare / continuare la sfârșit de lună); T4 are 6h (00–06) doar
// după un T1 în ziua anterioară.
function workedHoursOnDay(empId, dk) {
  let h = 0;
  const raw = getShift(dk, empId);
  const v = raw || 0;
  if (v === 1) {
    h += 4;                                      // T1 06:00–10:00
    if (t1NightCredit(empId, dk)) h += 2;        // 22:00–24:00, doar dacă urmează T4 (noaptea T1+T4)
  } else if (v === 4) {
    const prevDk = prevDateKeyOf(dk);
    const pv = getShift(prevDk, empId);
    // 00:00–06:00 din noaptea de ieri, doar după un T1 real în ziua anterioară. Un cod 4 „virtual”
    // (fără T1 ieri) nu adaugă ore de weekend/sărbătoare/SLE.
    if (pv === 1) h += 6;
  } else {
    (SHIFT_PARTS[v] || []).forEach(([s, e]) => { h += Math.max(0, Math.min(e, 24) - s); });
    if (v === 9 || v === 10 || v === 14 || v === 16 || v === 18 || v === 19) h += 6;   // I/Z/O/CFP/EMP/SSM = 6h lucrate, fără interval orar
  }
  if (raw === null || raw === undefined) h += t1CarryInHours(empId, dk);
  return h;
}

function nightHoursOnDay(empId, dk) {
  return t1NightCredit(empId, dk) ? 8 : 0;       // T1 + T4: toată noaptea în ziua de start; consemnul se socotește separat
}

function specialHours(empId, y, m) {
  const dim = daysInMonth(y, m);
  let night = 0, weekend = 0, holiday = 0, nightWeekend = 0, nightHoliday = 0;
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    const nh = nightHoursOnDay(empId, dk);
    const wh = workedHoursOnDay(empId, dk);
    night += nh;
    // Orele sunt defalcate fără suprapunere: sărbătoarea legală are prioritate față de
    // weekend (ca în VBA), deci o zi care este și sâmbătă/duminică și sărbătoare intră
    // doar la Sărb. h, nu și la Weekend — fiecare oră se numără o singură dată.
    if (MODE.isHolidayFor(empId, dk)) { holiday += wh; nightHoliday += nh; }
    else if (isWeekendKey(dk)) { weekend += wh; nightWeekend += nh; }
  }
  return { night, weekend, holiday, nightWeekend, nightHoliday };
}

function specialHoursYear(empId, y, uptoMonth) {
  const total = { night: 0, weekend: 0, holiday: 0 };
  for (let m = 1; m <= uptoMonth; m++) {
    const sh = specialHours(empId, y, m);
    total.night += sh.night; total.weekend += sh.weekend; total.holiday += sh.holiday;
  }
  return total;
}

// ── Cache incremental pentru statisticile cumulative din generare ───────────────────────────
// În loc să rescanăm tot graficul pentru fiecare candidat și fiecare zi (O(zile² × oameni)),
// ținem sumele pe angajat pentru zilele deja încheiate (< dk) și avansăm o singură dată
// prin calendar. Se resetează la începutul generării și la orice modificare manuală/import.
let _dedlPrefixCache = null;
function resetGenCache() { _dedlPrefixCache = null; }

function _dedlHolidayCacheSet(emp, year) {
  return new Set(getLegalHolidaysFor(emp, year).map(h => h.date));
}

function _dedlHoursContribution(empId, dk) {
  const v = (state.schedule[dk] || {})[String(empId)] || 0;
  let h = SHIFT_HOURS[v] || 0;
  if (t1NightCredit(empId, dk)) h += 2;
  if (v === 4 && getShift(prevDateKeyOf(dk), empId) === 1) h += 6;
  return h;
}

function _dedlZeroPrefix() {
  return { hours: 0, weekendHol: 0, consemn: 0, counts: new Array(SHIFT_NAMES.length).fill(0) };
}

function ensureDedlPrefixBefore(target) {
  const year = +target.slice(0, 4);
  let c = _dedlPrefixCache;
  if (!c || c.year !== year || (c.next && target < c.next && target !== c.lastDay)) {
    c = _dedlPrefixCache = { year, next: year + '-01-01', lastDay: null, lastDelta: new Map(), emps: new Map(), holSets: new Map() };
    for (const e of state.employees) {
      c.emps.set(String(e.id), _dedlZeroPrefix());
      c.holSets.set(String(e.id), _dedlHolidayCacheSet(e, year));
    }
  }
  while (c.next < target) {
    const dk = c.next;
    const day = state.schedule[dk] || {};
    const consDay = (state.consemn && state.consemn[dk]) || {};
    const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
    const isW = dow === 0 || dow === 6;
    const delta = new Map();
    for (const e of state.employees) {
      const id = String(e.id);
      let m = c.emps.get(id);
      if (!m) {
        m = _dedlZeroPrefix();
        c.emps.set(id, m);
        c.holSets.set(id, _dedlHolidayCacheSet(e, year));
      }
      const v = day[id] || 0;
      if (v >= 0 && v < m.counts.length) m.counts[v]++;
      const dh = _dedlHoursContribution(e.id, dk);
      const dw = (isW || (c.holSets.get(id) && c.holSets.get(id).has(dk))) ? workedHoursOnDay(e.id, dk) : 0;
      const dc = CONS_HOURS[consDay[id]] || 0;
      m.hours += dh; m.weekendHol += dw; m.consemn += dc;
      delta.set(id, { hours: dh, weekendHol: dw, consemn: dc, v });
    }
    c.lastDay = dk;
    c.lastDelta = delta;
    c.next = nextDateKeyOf(dk);
  }
  return c;
}

function dedlPrefixState(empId, dk) {
  const c = ensureDedlPrefixBefore(dk);
  const id = String(empId);
  let m = c.emps.get(id);
  if (!m) {
    m = _dedlZeroPrefix();
    c.emps.set(id, m);
    const emp = state.employees.find(e => e.id === empId);
    c.holSets.set(id, _dedlHolidayCacheSet(emp, c.year));
  }
  const d = (c.lastDay === dk && c.lastDelta) ? c.lastDelta.get(id) : null;
  return { m, d };
}

// Orele lucrate din an până în ziua respectivă (ture + activități de 6h + noaptea T1/T4),
// folosite pentru echitate la alocarea turelor. Consemnul se socotește separat și nu intră aici;
// echilibrarea consemnului folosește `consemnHoursToDate` (bucket-ul propriu).
function hoursToDate(empId, dk) {
  const { m, d } = dedlPrefixState(empId, dk);
  return m.hours - (d ? d.hours : 0) + _dedlHoursContribution(empId, dk);
}

// Orele din anul țintei până în ziua `dk` (exclusiv) — baza de echitate pentru ziua `dk`;
// nu trece niciodată în anul precedent (1 ianuarie pornește de la 0).
function hoursBeforeDate(empId, dk) {
  const { m, d } = dedlPrefixState(empId, dk);
  return m.hours - (d ? d.hours : 0);
}

// Estimarea orelor pentru o valoare candidată pe ziua `dk` (aceeași bază ca statisticile):
// T1+T4 se socotește perechea completă 12h (6h azi + 6h mâine cu codul 4); codul 4 dă 6h doar după T1.
function valueHoursForDay(empId, dk, v) {
  if (v === 1) return 12;
  if (v === 4) return getShift(prevDateKeyOf(dk), empId) === 1 ? 6 : 0;
  return SHIFT_HOURS[v] || 0;
}

// Câte ture de un anumit tip are persoana în an, până în ziua `dk` (exclusiv).
function shiftCountToDate(empId, slot, dk) {
  const { m, d } = dedlPrefixState(empId, dk);
  return (m.counts[slot] || 0) - (d && d.v === slot ? 1 : 0);
}

// Orele de consemn acumulate în an, până în ziua `dk` (exclusiv) — pentru echilibrarea consemnului.
function consemnHoursToDate(empId, dk) {
  const { m, d } = dedlPrefixState(empId, dk);
  return m.consemn - (d ? d.consemn : 0);
}

// Alocă automat Consemnul zilei:
// - zi lucrătoare: un C3;
// - weekend/sărbătoare: preferat un C1/C3 (16h) + un C2; dacă nu există C1/C3 legal,
//   fallback la C1 + C3 pe două persoane + C2.
// Echilibrează orele de consemn din an (toleranță 8h), apoi preferă persoana care termină
// o tură exact la începutul consemnului. Nu suprapune consemnul peste tura normală.
function assignConsemnDay(dk, year, month, day) {
  if (!state.consemn) state.consemn = {};
  const weekend = new Date(year, month - 1, day).getDay() % 6 === 0;
  // Acoperirea de consemn e „weekend-style” dacă ziua e sărbătoare pentru cel puțin un angajat.
  const holiday = state.employees.some(e => MODE.isHolidayFor(e.id, dk));
  const used = new Set();
  const result = {};

  const pick = (mask, allowFallback = false) => {
    const build = (emp, strict) => {
      const eid = String(emp.id);
      if (used.has(eid)) return null;
      if (strict) {
        if (consemnAllowedMasks(emp.id, dk, { weekend, holiday }).indexOf(mask) < 0) return null;
      } else if (!consemnMaskLegal(emp.id, dk, mask)) return null;
      const score = consemnMaskScore(emp.id, dk, mask);
      if (score === Infinity) return null;
      return { id: emp.id, eid, shift: getShift(dk, emp.id) || 0, score, bucket: Math.floor(consemnHoursToDate(emp.id, dk) / 8), fair: hoursToDate(emp.id, dk) };
    };
    let cands = state.employees.map(emp => build(emp, true)).filter(Boolean);
    // Regula de calendar rămâne prioritară. Doar când nu există niciun candidat eligibil
    // (de ex. zi de Paște doar pentru un angajat, iar acesta e ocupat) permitem C1/C2
    // unui angajat disponibil; Warning-ul din renderGapList semnalează aceste zile.
    if (!cands.length && allowFallback) {
      cands = state.employees.map(emp => build(emp, false)).filter(Boolean);
    }
    // Prima alegere: candidați care nu încep imediat o tură după consemn (score < 30);
    // pentru C1/C3 (16h) preferăm o persoană liberă în acea zi.
    const preferred = cands.filter(c => c.score < 30 && (mask !== 5 || c.shift === 0));
    const pool = preferred.length ? preferred : cands;
    pool.sort((a, b) => a.bucket - b.bucket || a.score - b.score || a.fair - b.fair || a.id - b.id);
    if (!pool.length) return null;
    used.add(pool[0].eid);
    result[pool[0].eid] = mask;
    return pool[0];
  };

  if (weekend || holiday) {
    // C1/C3 combinat este varianta din workbook; dacă nu se poate, C1 și C3 separat.
    if (!pick(5, true)) {
      pick(1, true);
      pick(4);
    }
    pick(2, true);
  } else {
    pick(4);   // doar C3 în zi lucrătoare
  }

  if (Object.keys(result).length) state.consemn[dk] = result;
  else delete state.consemn[dk];
}

// După curățarea C3-ului de ieri (C3 → nu T1/T5 azi), completează doar C3-ul lipsă.
// Nu recalculează C1/C2 existente; folosește tura de azi, deja generată, pentru verificări.
function fillConsemnC3(dk) {
  if (!state.consemn) state.consemn = {};
  const existing = state.consemn[dk] || {};
  if (state.employees.some(e => (existing[String(e.id)] || 0) & 4)) return false;
  const cands = state.employees.map(emp => {
    const eid = String(emp.id);
    if ((existing[eid] || 0) !== 0) return null;
    if (!consemnMaskLegal(emp.id, dk, 4)) return null;
    const score = consemnMaskScore(emp.id, dk, 4);
    if (score === Infinity) return null;
    return {
      id: emp.id, eid, score,
      bucket: Math.floor(consemnHoursToDate(emp.id, dk) / 8),
      fair: hoursToDate(emp.id, dk)
    };
  }).filter(Boolean);
  if (!cands.length) return false;
  const preferred = cands.filter(c => c.score < 30);
  const pool = preferred.length ? preferred : cands;
  pool.sort((a, b) => a.bucket - b.bucket || a.score - b.score || a.fair - b.fair || a.id - b.id);
  if (!state.consemn[dk]) state.consemn[dk] = {};
  state.consemn[dk][pool[0].eid] = 4;
  return true;
}

function onConsemnChange(dk, empId, sel) {
  let v = parseInt(sel.value, 10) || 0;
  const ctx = { weekend: isWeekendKey(dk), holiday: isHolidayKey(dk) };
  const allowed = consemnAllowedMasks(empId, dk, ctx);
  if (v && allowed.indexOf(v) < 0) {
    setStatus('Consemnul ' + CONS_NAMES[v] + ' se suprapune cu tura normală sau nu e permis în acea zi.', 'warn');
    v = 0;
  }
  setConsemn(dk, empId, v);
  resetModeCaches();   // consemnul intră în fairness/prefix cache
  saveState();
  render();
}

// Zilele în care consemnul a fost completat prin fallback: s-a dat C1/C2 unui angajat
// care, după calendarul lui, nu are ziua ca sărbătoare. Doar zilele lucrătoare cu sărbătoare
// parțială pot ajunge aici; weekendul nu are restricția de calendar.
function consemnFallbackDays(y, m) {
  const out = [];
  const dim = daysInMonth(y, m);
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    if (isWeekendKey(dk)) continue;
    if (!state.employees.some(e => MODE.isHolidayFor(e.id, dk))) continue;
    const row = (state.consemn || {})[dk];
    if (!row) continue;
    const fallback = state.employees.some(e => {
      const mask = row[String(e.id)] || 0;
      return (mask & 3) && !MODE.isHolidayFor(e.id, dk);
    });
    if (fallback) out.push(d);
  }
  return out;
}

// Acoperirea minimă a consemnului: C1+C2+C3 în weekend/sărbătoare, doar C3 în zi lucrătoare.
function consemnCoverageGaps(y, m) {
  const out = [];
  const dim = daysInMonth(y, m);
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    const sched = state.schedule[dk];
    if (!sched || !Object.keys(sched).length) continue;
    const weekend = isWeekendKey(dk);
    const anyHoliday = state.employees.some(e => MODE.isHolidayFor(e.id, dk));
    const need = (weekend || anyHoliday) ? [1, 2, 4] : [4];
    const row = (state.consemn || {})[dk] || {};
    let bits = 0;
    state.employees.forEach(e => { bits |= row[String(e.id)] || 0; });
    const missing = need.filter(bit => !(bits & bit)).map(bit => bit === 1 ? 'C1' : bit === 2 ? 'C2' : 'C3');
    if (missing.length) out.push({ day: d, missing });
  }
  return out;
}

// Norma întregului an afișat (12 luni × zile lucrătoare × 6h) — 1500h pentru 2026.
// Memorată pe an: se cere pentru fiecare card la fiecare desenare, iar workingDays() nu e gratis.
function ytdNormYear(emp) {
  let t = 0;
  for (let m = 1; m <= 12; m++) t += MODE.expectedHoursFor(emp, state.currentYear, m) || 0;
  return t;
}

// Situația pe an, de la PRIMA lună generată din an până la sfârșitul lunii afișate: ore lucrate + norma
// aceleiași perioade, minus CO/CM luat (6h pe zi lucrătoare). E cifra care răspunde la „cât mai are de
// lucrat anul ăsta" — cu 20 de zile de CO legal, norma anuală de 1500h scade la 1380h.
// Se iau doar lunile care au date: altfel, dacă e generată doar octombrie, s-ar compara orele unei luni cu
// norma a 10 luni și ar ieși un procent fals (9% în loc de 82%).
// Orele se însumează ca în getEmployeeStats: fiecare T1 urmat de codul 4 primește 8h de noapte în
// ziua de start; codul 4 în sine are 0h.
function ytdTotals(empId) {
  const y = state.currentYear, m = state.currentMonth;
  const emp = state.employees.find(e => e.id === empId);
  let hours = 0, coDays = 0, norm = 0, extra = 0;
  const months = new Set();
  for (const dk in state.schedule) {
    if (+dk.slice(0, 4) !== y) continue;
    const mm = +dk.slice(5, 7);
    if (mm > m) continue;
    months.add(mm);
    const v = state.schedule[dk][String(empId)] || 0;
    hours += SHIFT_HOURS[v] || 0;
    const t1Night = t1NightCredit(empId, dk);
    if (t1Night) hours += 2;
    if (v === 4 && getShift(prevDateKeyOf(dk), empId) === 1) hours += 6;
    if (v === 1 && t1Night) {
      const nk = nextDateKeyOf(dk);
      const nv = getShift(nk, empId);
      const nextInPeriod = nk.slice(0, 4) === String(y) && +nk.slice(5, 7) <= m;
      if (nextInPeriod && (nv === null || nv === undefined)) hours += 6;   // spill-ul din ziua următoare, fără celulă generată
    }
    if (MODE.normLeaveValues.includes(v)) coDays++;
  }
  // „Alte ore” dintr-o lună fără grafic intră și ea în totalurile pe an (altfel cardul lunii
  // arată corect, dar linia anuală o ignoră).
  for (const mk in (state.extraHours || {})) {
    if (+mk.slice(0, 4) !== y) continue;
    const mm = +mk.slice(5, 7);
    if (mm >= 1 && mm <= m) months.add(mm);
  }
  // Spill-ul din 31 decembrie anul precedent (T1 cu noapte presupusă) intră doar dacă ianuarie e în perioadă.
  if (months.has(1) && t1CarryInHours(empId, y + '-01-01')) hours += 6;
  months.forEach(mm => { extra += extraHoursFor(empId, y, mm); });
  hours += extra;   // consemnul se socotește separat, nu se adaugă la orele lucrate
  months.forEach(mm => { norm += MODE.expectedHoursFor(emp, y, mm) || 0; });
  norm -= coDays * NORM_H_PER_DAY;
  return { hours, norm, coDays, extra, from: months.size ? Math.min(...months) : m, to: m, months: months.size };
}

// Un bloc = T3 → T2 → T1+T4 (3 zile la rând) + dimineața de 6h a zilei următoare (00:00–06:00, când se
// termină T4), apoi o zi liberă ÎNTREAGĂ. Ziua cu 6h NU e zi liberă, deci un bloc nou nu începe
// imediat după ea — altfel seria ajungea la 5–24 de zile lucrate la rând.
// În fiecare zi începe exact un bloc nou (T3), deci T1, T2, T3 și T4 au CEL MULT UN dispecer pe zi (T1 și T4
// la aceeași persoană), iar ceilalți sunt liberi. Cine începe blocul se alege echitabil (ore în an, apoi
// weekenduri + sărbători), nu un ciclu fix.
const MIN_CYCLE_LEN = 4; // 4 dispeceri = acoperire completă a zilei (3 lucrează + 1 liber)
// 5 = minimul pentru acoperire completă ȘI zi liberă întreagă după T4 (ciclu: T3, T2, T1+T4, dimineața de 6h, liber).
// Sub 5 acoperirea rămâne prioritară (fallback în assignDispecerShifts + notă în renderGapList).
const MIN_DAYOFF_LEN = 5;

function cycleLength() { return Math.max(MIN_CYCLE_LEN, state.employees.length); }

// Ore medii pe zi ale unui dispecer = 24h împărțite la numărul de dispeceri (min. 4). ATENȚIE: nu e norma
// (norma = zile lucrătoare × 6h, vezi MODE.expectedHours). Se folosește doar ca „credit" de echitate când
// cineva e în CO/CM: câte ore ar fi lucrat în medie în acea zi dacă nu era în concediu.
function avgHoursPerDay() { return 24 / cycleLength(); }

// Norma de lucru a dispecerului: 6h pentru fiecare zi lucrătoare (L–V, fără sărbători legale).
// Tura T1+T4 = 12h se socotește două ture de 6h, deci norma rămâne pe „ture standard".
const NORM_H_PER_DAY = 6;

function defaultState() {
  const now = new Date();
  return {
    module: 'dedl',
    dedlSchema: 4,             // consemn: doar C1/C2/C3/C1-C3, C1/C3 doar în weekend/sărbători
    schedule: {},
    consemn: {},
    extraHours: {},
    versions: [],
    finalVersions: {},
    preservedCOCM: {},
    pinned: {},
    generatedMonths: {},
    genDay: 0, genStats: null, genYear: 0, genMonth: 0, genDim: 0,
    currentMonth: now.getMonth() + 1,
    currentYear: now.getFullYear(),
    org: { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '' },
    employees: []
  };
}

function migrateState(s) {
  s.module = 'dedl';
  // Catalogul DEDL s-a schimbat fundamental (1–8 ture + 9–19 absențe/activități). Datele din schema veche
  // (T1+T4 combinat, CO/CM/IL/EMP/Z/A) ar avea alt înțeles, deci graficul vechi se golește o singură dată.
  if (s.dedlSchema !== 4) {
    s.schedule = {};
    s.consemn = {};
    s.pinned = {};
    s.generatedMonths = {};
    s.dedlSchema = 4;
  }
  // Câmpuri rămase din vechea copie a Exploatării (config Urban/Rural, mod de generare, echipaje).
  ['config', 'genMode', 'customCrews', 'holidayBalance'].forEach(k => { delete s[k]; });
  s.employees.forEach(e => {
    e.category = 'dedl';
    e.easterCalendar = e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
    ['functia', 'crew', 'forced8', 'crewOverrides'].forEach(k => { delete e[k]; });
  });
  if (!s.schedule) s.schedule = {};
  if (!s.consemn || typeof s.consemn !== 'object') s.consemn = {};
  const ids = new Set(s.employees.map(e => String(e.id)));
  s.extraHours = sanitizeExtraHours(s.extraHours, ids);
  const empById = new Map(s.employees.map(e => [String(e.id), e]));
  const consPartsForMask = mask => {
    const parts = [];
    for (const bit of [1, 2, 4]) if (mask & bit) (CONS_PARTS[bit] || []).forEach(p => parts.push(p));
    return parts;
  };
  for (const dk in s.consemn) {
    if (!isValidDateKey(dk) || !s.consemn[dk] || typeof s.consemn[dk] !== 'object') { delete s.consemn[dk]; continue; }
    const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
    const weekend = dow === 0 || dow === 6;
    for (const eid in s.consemn[dk]) {
      const v = s.consemn[dk][eid];
      const emp = empById.get(eid);
      if (!emp || !ids.has(eid) || !Number.isInteger(v) || !CONS_NAMES[v]) { delete s.consemn[dk][eid]; continue; }
      if (v === 0) { delete s.consemn[dk][eid]; continue; }
      const holiday = getLegalHolidaysFor(emp, +dk.slice(0, 4)).some(h => h.date === dk);
      const allowed = (weekend || holiday) ? [1, 2, 4, 5] : [4];
      if (!allowed.includes(v)) { delete s.consemn[dk][eid]; continue; }
      const dayShift = (s.schedule && s.schedule[dk]) ? s.schedule[dk][eid] : undefined;
      // Absențele/activitățile 9–19 elimină consemnul în acea zi.
      if (dayShift !== undefined && MODE.keepOnClear.includes(dayShift)) { delete s.consemn[dk][eid]; continue; }
      const dayParts = (dayShift && SHIFT_PARTS[dayShift]) ? SHIFT_PARTS[dayShift] : [];
      const overlaps = consPartsForMask(v).some(cp => dayParts.some(sp =>
        Math.max(cp[0], sp[0]) < Math.min(cp[1], sp[1])));
      if (overlaps) { delete s.consemn[dk][eid]; continue; }
      // C3 se termină la 06:00; nu poate fi urmat imediat de T1/T5 a doua zi.
      if (v & 4) {
        const nextShift = (s.schedule && s.schedule[nextDateKeyOf(dk)])
          ? (s.schedule[nextDateKeyOf(dk)][eid] || 0) : 0;
        if (nextShift === 1 || nextShift === 5) { delete s.consemn[dk][eid]; continue; }
      }
    }
    if (!Object.keys(s.consemn[dk]).length) delete s.consemn[dk];
  }
  if (!s.preservedCOCM) s.preservedCOCM = {};
  if (!s.pinned) s.pinned = {};
  if (s.genDay === undefined) s.genDay = 0;
  if (s.genStats === undefined) s.genStats = null;
  if (s.genYear === undefined) s.genYear = 0;
  if (s.genMonth === undefined) s.genMonth = 0;
  if (s.genDim === undefined) s.genDim = 0;
  if (!s.org) s.org = { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '' };
}

// Dispecer: blocuri T3 → T2 → T1+T4, un bloc nou în fiecare zi (vezi nota de la constante).
const BLOCK_NEXT = { 3: 2, 2: 1, 1: 0, 4: 0 };        // tura de azi, dat fiind că ieri a fost cheia

const BLOCK_REMAINING = { 1: 0, 2: 0, 3: 0, 4: 0 };   // fără bloc: fiecare tură e independentă

const BLOCK_HOURS = 24;                                // un bloc T3+T2+T1+T4 = 6+6+4+8 ore

// Sloturile de acoperire ale unei zile: T1 (06–10), T2, T3, T4 (22–06). Valorile care acoperă fiecare slot:
// T1+T4 (valoarea 1) acoperă T1 ȘI T4; T4 singur (valoarea 4, doar manual) acoperă doar T4.
const COVER_SLOTS = [1, 2, 3];                        // redistribuirea atinge doar T1–T3; T4 vine din T1 de ieri
const SLOT_VALUES = { 1: [1], 2: [2], 3: [3], 4: [4] };
const SLOT_LABELS = ['', 'T1', 'T2', 'T3', 'T4'];

// Ture T1–T4 lucrate în sâmbete/duminici/sărbători legale, în același an, ÎNAINTE de `dk` (report între luni).
function weekendHolidayShifts(empId, dk) {
  const year = dk.slice(0, 4);
  const hol = new Set(getLegalHolidays(parseInt(year, 10)).map(h => h.date));
  let n = 0;
  for (const k in state.schedule) {
    if (k.slice(0, 4) !== year || k >= dk) continue;
    const v = state.schedule[k][String(empId)];
    if (!MODE.isWorkShift(v)) continue;
    const dow = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)).getDay();
    if (dow === 0 || dow === 6 || hol.has(k)) n++;
  }
  return n;
}

// Ore de weekend/sărbătoare efectiv lucrate în an până în ziua dk (exclusiv), pe calendarul
// angajatului — include spill-ul T1/T4 și activitățile, nu doar numărul de ture.
function weekendHolidayHoursToDate(empId, dk) {
  const { m, d } = dedlPrefixState(empId, dk);
  return m.weekendHol - (d ? d.weekendHol : 0);
}

// Cu 5 sau 6 dispeceri, fără absențe/fixări, se folosește un ciclu determinist
// T1 → T4 → T2 → T3 → liber (ciclul respectă cuplajul T1→T4: T4 e chiar ziua următoare).
// Faza e pe numărul absolut de zile, ca să curgă continuu între luni. Cu n≥7 ciclul s-ar
// alinia cu săptămâna și ar da weekenduri inegale, deci acolo rămâne alocarea echilibrată.
function dedlCycleAllowed(year, month) {
  const n = state.employees.length;
  if (n !== 5 && n !== 6) return false;
  const prefix = year + '-' + pad(month);
  if (state.pinned) for (const k in state.pinned) { if (k.startsWith(prefix)) return false; }
  if (typeof genCOCM !== 'undefined' && genCOCM) {
    for (const k in genCOCM) { if (k.startsWith(prefix)) return false; }
  }
  for (const dk in state.schedule) {
    if (!dk.startsWith(prefix)) continue;
    for (const eid in state.schedule[dk]) {
      const v = state.schedule[dk][eid] || 0;
      if (v > 4) return false;
    }
  }
  // Ciclul poate continua doar dacă ziua anterioară (dacă există) respectă aceeași fază;
  // altfel T4 din ziua 1 nu s-ar mai potrivi cu T1 din ziua precedentă.
  const prevDk = prevDateKeyOf(prefix + '-01');
  const prev = state.schedule[prevDk];
  if (prev) {
    const list = state.employees.slice().sort((a, b) => a.id - b.id);
    const n = list.length;
    const absDay = Math.round(new Date(prevDk + 'T00:00:00Z').getTime() / 86400000);
    const seq = [1, 4, 0, 3, 2];
    const ok = list.every((e, i) => {
      const pos = ((i + absDay) % n + n) % n;
      const exp = pos < seq.length ? seq[pos] : 0;
      return (prev[String(e.id)] || 0) === exp;
    });
    if (!ok) return false;
  }
  return true;
}

function assignDedlCycle(emps, dk, assigned) {
  const list = (emps || state.employees).slice().sort((a, b) => a.id - b.id);
  const n = list.length;
  if (n < 4) return;
  const absDay = Math.round(new Date(dk + 'T00:00:00Z').getTime() / 86400000);
  const today = state.schedule[dk] || (state.schedule[dk] = {});
  // T1 → T4 → L → T3 → T2 (restul pozițiilor = L). După T4 urmează zi liberă; T2→T1
  // dă 14h odihnă, T3→T2 12h, deci ciclul respectă și odihna minimă de 11h.
  const seq = [1, 4, 0, 3, 2];
  list.forEach((e, i) => {
    if (assigned.includes(e.id)) return;
    const pos = ((i + absDay) % n + n) % n;
    today[String(e.id)] = pos < seq.length ? seq[pos] : 0;
    assigned.push(e.id);
  });
}

// Generatorul DEDL: într-o zi se alocă T1, T2, T3 și T4 (câte un dispecer pe tură).
// Se pornește cu T4 (tura cea mai constrângătoare), apoi T3, T2, T1. Se preferă:
//   1. odihnă minimă 11h față de tura reală de ieri;
//   2. o zi liberă după T4 (regula „T4 → L”), când există destui oameni;
//   3. maxim 4 zile lucrate la rând;
//   4. echilibru pe ore în an (toleranță de 12h), apoi weekenduri/sărbători, apoi varietate.
function assignDedlShifts(emps, dk, assigned, year, month, day) {
  const prevDk = prevDateKeyOf(dk);
  const prev = state.schedule[prevDk] || {};
  const prevV = e => prev[String(e.id)] || 0;
  const today = state.schedule[dk] || (state.schedule[dk] = {});
  const available = emps.filter(e => !assigned.includes(e.id));
  const chosen = new Set();
  const specialDay = isWeekendKey(dk) || state.employees.some(e => MODE.isHolidayFor(e.id, dk));

  // Codul 4 (T4) este marca zilei în care se termină noaptea începută ieri de persoana cu T1.
  // Astfel, T1 de ieri primește 8h de noapte în ziua de start, iar azi persoana are cod 4 (0h)
  // și nu poate primi altă tură. Regula „doar cine face T1 duce noaptea” este astfel respectată.
  const prevT1 = emps.find(e => prevV(e) === 1);
  if (prevT1 && !assigned.includes(prevT1.id)) {
    today[String(prevT1.id)] = 4;
    chosen.add(prevT1.id);
    assigned.push(prevT1.id);
  } else if (!Object.keys(prev).length) {
    // Prima zi generată din aplicație: nu există T1 ieri, dar punem un cod 4 „virtual”
    // (noaptea începută în luna precedentă), ca acoperirea T4 să fie completă de la ziua 1.
    const cand = available.find(e => !chosen.has(e.id));
    if (cand) {
      today[String(cand.id)] = 4;
      chosen.add(cand.id);
      assigned.push(cand.id);
    }
  }

  const runBefore = e => {
    let r = 0, k = dk;
    for (let off = 1; off <= MAX_CONSEC_DAYS; off++) {
      k = prevDateKeyOf(k);
      const v = (state.schedule[k] || {})[String(e.id)] || 0;
      if (MODE.isWorkShift(v)) r++;
      else break;
    }
    return r;
  };
  const canWork = (e, t) => {
    const pv = prevV(e);
    if (t === 3 && pv === 10) return false;   // din Z nu se poate trece în T3
    if (restBetween(pv, t) < MIN_REST_H) return false;
    if (runBefore(e) + 1 > MAX_CONSEC_DAYS) return false;
    return true;
  };
  const pick = t => {
    let cands = available.filter(e => !chosen.has(e.id) && canWork(e, t));
    if (!cands.length) return null;
    cands.sort((a, b) => {
      // C3 de ieri se termină la 06:00: pentru T1 preferăm altcineva, apoi ziua liberă după T4
      // (codul 4 ieri). Sunt preferinţe de ordonare, nu excluderi, ca acoperirea să nu sufere.
      if (t === 1) {
        const pa = ((getConsemn(prevDk, a.id) || 0) & 4) ? 1 : 0;
        const pb = ((getConsemn(prevDk, b.id) || 0) & 4) ? 1 : 0;
        if (pa !== pb) return pa - pb;
      }
      const ta = prevV(a) === 4 ? 1 : 0, tb = prevV(b) === 4 ? 1 : 0;
      if (ta !== tb) return ta - tb;
      const wa = Math.floor(weekendHolidayHoursToDate(a.id, dk) / 12);
      const wb = Math.floor(weekendHolidayHoursToDate(b.id, dk) / 12);
      const ha = Math.floor(hoursBeforeDate(a.id, dk) / 12);
      const hb = Math.floor(hoursBeforeDate(b.id, dk) / 12);
      if (specialDay) {
        if (wa !== wb) return wa - wb;
        if (ha !== hb) return ha - hb;
      } else {
        if (ha !== hb) return ha - hb;
        if (wa !== wb) return wa - wb;
      }
      const ca = shiftCountToDate(a.id, t, dk), cb = shiftCountToDate(b.id, t, dk);
      if (ca !== cb) return ca - cb;
      const sa = prevV(a) === t ? 1 : 0, sb = prevV(b) === t ? 1 : 0;
      if (sa !== sb) return sa - sb;
      return a.id - b.id;
    });
    return cands[0];
  };

  // T1 se alege primul (este cea mai încărcată: 4h + noaptea de 8h), apoi T2 și T3.
  for (const t of [1, 2, 3]) {
    const e = pick(t);
    if (!e) continue;
    today[String(e.id)] = t;
    chosen.add(e.id);
    assigned.push(e.id);
  }
}

// Vechiul generator pe blocuri (păstrat doar ca referință istorică; nu mai este apelat).
function assignDispecerShifts(emps, dk, assigned, year, month, day) {
  const ctx = dayContext(year, month, day);
  const prev = state.schedule[ctx.prevKey] || {};
  const hasHistory = state.employees.some(e => prev[String(e.id)] >= 1 && prev[String(e.id)] <= 4);
  // Fără istoric (prima zi generată): „ieri" virtual (T2 și T3 la primii doi) ca să pornească toate turele
  // din prima zi (T1+T4 și T2 din blocurile în curs + T3 nou), nu abia după 2 zile.
  const virtual = {};
  if (!hasHistory) {
    emps.slice().sort((a, b) => a.id - b.id).slice(0, 2).forEach((e, i) => { virtual[e.id] = i === 0 ? 2 : 3; });
  }
  const yesterday = e => hasHistory ? (prev[String(e.id)] || 0) : (virtual[e.id] || 0);
  const today = state.schedule[dk];
  // Sloturile deja acoperite de o fixare manuala nu se mai aloca altcuiva.
  const pinsToday = (state.pinned && state.pinned[dk]) || {};
  const covers = (v, t) => v === t;
  const slotsOf = v => v === 1 ? [1, 4] : v === 4 ? [4] : [v];
  const slotPinned = t => Object.values(pinsToday).some(v => covers(v, t));
  // T1+T4 acopera doua sloturi: daca oricare e fixat, continuarea nu se mai scrie (altfel dublura).
  const slotTaken = v => slotsOf(v).some(slotPinned);
  emps.forEach(e => {
    const next = BLOCK_NEXT[yesterday(e)] || 0;
    if (next > 0 && !slotTaken(next)) {
      today[String(e.id)] = next;
      if (!assigned.includes(e.id)) assigned.push(e.id);
    }
  });
  if (slotPinned(3)) return;   // T3 fixat manual = blocul zilei e deja pornit
  // fără CO/CM în următoarele 2 zile (restul blocului)
  const leaveSoon = e => [1, 2].some(off => {
    const v = (state.schedule[ctx.key(off)] || {})[String(e.id)];
    return v >= 5;                       // CO/CM/IL/EMP/Z/A — zi în care nu poate lucra într-un bloc
  });
  // Cine a terminat azi la 06:00 un T1+T4/T4 (ieri T4) NU poate începe T3 (16:00 = doar 10h odihnă).
  // Cine a lucrat 00:00–06:00 azi (dimineața de după T4) ar trebui să aibă ziua liberă: aceea NU e zi
  // liberă, deci un bloc nou azi ar însemna 5+ zile lucrate la rând, nu 4.
  // Se preferă cineva cu ziua de ieri complet liberă; dacă nu există (sub 5 dispeceri, concedii),
  // acoperirea turei rămâne prioritară și se acceptă și continuarea imediată.
  const notT4Today = e => yesterday(e) !== 4;
  const realRest = e => notT4Today(e);
  let pool = emps.filter(e => !assigned.includes(e.id) && realRest(e));
  if (!pool.length) pool = emps.filter(e => !assigned.includes(e.id) && notT4Today(e));
  const rested = pool.filter(e => !leaveSoon(e));
  if (rested.length) pool = rested;
  if (!pool.length) return;
  const hrs = {}, we = {};
  pool.forEach(e => { hrs[e.id] = ctx.yearHours(e); we[e.id] = weekendHolidayShifts(e.id, dk); });
  // Orele contează doar la nivel de bloc (24h): cine e cu cel mult un bloc peste cel mai puțin încărcat
  // rămâne în joc, iar între ei decid weekendurile/sărbătorile. Altfel diferențe mici de ore ar impune o
  // ordine fixă (coadă), care la 7 dispeceri se blochează pe aceleași zile ale săptămânii.
  const minH = Math.min(...pool.map(e => hrs[e.id]));
  let near = pool.filter(e => hrs[e.id] <= minH + BLOCK_HOURS);
  near.sort((a, b) => we[a.id] - we[b.id] || hrs[a.id] - hrs[b.id] || a.id - b.id);
  today[String(near[0].id)] = 3;
  assigned.push(near[0].id);
}

// Orele de început/sfârșit ale turelor (față de miezul nopții zilei de start; T4 trece în ziua următoare).
const SHIFT_SPAN = {
  1: [6, 30], 2: [10, 16], 3: [16, 22], 4: [0, 6],   // T1 se termină a doua zi la 06:00; T4 doar marchează sfârșitul
  5: [6, 10], 6: [10, 16], 7: [16, 22], 8: [8, 16]
};

const MIN_REST_H = 11; // odihnă minimă între două ture consecutive

const MAX_CONSEC_DAYS = 4; // maxim zile lucrate la rând (blocul T3→T2→T1+T4 are 3)

// Odihna dintre două ture din zile consecutive (prev ieri → cur azi). 0/CO/CM = fără constrângere.
function restBetween(prev, cur) {
  if (!SHIFT_SPAN[prev] || !SHIFT_SPAN[cur]) return Infinity;
  return 24 + SHIFT_SPAN[cur][0] - SHIFT_SPAN[prev][1];
}

// La fel, dar de la 1 ianuarie până la sfârșitul lunii `uptoMonth` (pt. coloana din statistici).
function holidayShiftsYear(empId, y, uptoMonth) {
  let n = 0;
  const emp = state.employees.find(e => e.id === empId);
  getLegalHolidaysFor(emp, y).forEach(h => {
    if (parseInt(h.date.slice(5, 7), 10) > uptoMonth) return;
    const v = (state.schedule[h.date] || {})[String(empId)];
    if (MODE.isTourShift(v)) n++;
  });
  return n;
}

// Context pentru o zi: chei de dată vecine, ore și zile consecutive acumulate până azi.
function dayContext(year, month, day) {
  const dayDate = new Date(year, month - 1, day);
  const key = off => { const d = new Date(dayDate); d.setDate(d.getDate() + off); return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  return {
    key,
    prevKey: key(-1), nextKey: key(1),
    // Ore acumulate de la 1 ianuarie până ieri — aceeași bază ca generatorul (prefix cache:
    // ture + activități + noaptea T1/T4, fără consemn), ca redistribuirea să fie consecventă.
    yearHours(e) {
      return hoursBeforeDate(e.id, dateKey(year, month, day));
    },
    runBefore(e) {
      let r = 0;
      for (let off = -1; off >= -MAX_CONSEC_DAYS; off--) {
        const k = key(off);
        const v = (state.schedule[k] || {})[String(e.id)] || 0;
        // zi lucrată = tură T1–T4 SAU dimineața de 6h de după un T4 (00:00–06:00 din aceeași zi)
        if (MODE.isWorkShift(v)) r++; else break;
      }
      return r;
    },
    // Dacă `e` ar lucra tura t azi (și apoi restul blocului): seria lui încape în maxim de zile la rând?
    consecOk(e, t) {
      return this.runBefore(e) + 1 + (BLOCK_REMAINING[t] || 0) <= MAX_CONSEC_DAYS;
    },
    // Poate `e` lucra tura t azi, respectând odihna minimă față de tura de ieri (reală)? Ziua următoare e
    // continuarea blocului (T3→T2→T1+T4→L), care respectă mereu odihna.
    restOk(e, t) {
      const y = (state.schedule[this.prevKey] || {})[String(e.id)] || 0;
      return restBetween(y, t) >= MIN_REST_H;
    }
  };
}

// Redistribuire automată: când CO/CM (sau prea puțini dispeceri) lasă o tură T1–T4 fără nimeni
// într-o zi, se caută cea mai bună reasignare a turelor zilei. Fiecare tură are cel mult UN dispecer.
// Se evaluează TOATE variantele legale (cel mult 4 ture × câțiva dispeceri) și se alege, în ordine:
//   1. cât mai multe ture T1–T4 acoperite;
//   2. orele acumulate în an cât mai uniforme între dispeceri (suma pătratelor orelor, după azi);
//   3. cât mai puține schimbări față de alocarea inițială a zilei.
// Un dispecer poate prelua o tură doar dacă respectă odihna minimă (11h) față de ziua anterioară și
// seria lui (zile lucrate înainte + restul blocului) nu depășește zilele consecutive. CO/CM nu se ating. Ce nu se poate acoperi legal rămâne gol
// (afișat ca avertisment sub tabel — se corectează manual din dropdown).
function rebalanceCoverage(dk, year, month, day) {
  const emps = state.employees;
  const today = state.schedule[dk];
  const val = e => today[String(e.id)] || 0;
  if (COVER_SLOTS.every(t => emps.filter(e => val(e) === t).length === 1)) return;
  const ctx = dayContext(year, month, day);
  // Turele fixate manual ramân pe loc: nu intra in redistribuire si nu li se dubleaza slotul.
  const pins = (state.pinned && state.pinned[dk]) || {};
  const isPinned = e => String(e.id) in pins;
  const pinnedCovers = t => emps.some(e => isPinned(e) && pins[String(e.id)] === t);
  const slotsOf = v => [v];
  const slotTakenByPin = t => emps.some(e => isPinned(e) && pins[String(e.id)] === t);
  // Pot fi reasignați doar cei liberi sau pe T1–T3; T4 (marcajul nopții) și T5–T8 rămân pe loc.
  const avail = emps.filter(e => (val(e) === 0 || (val(e) >= 1 && val(e) <= 3)) && !isPinned(e));
  const hrs = {};
  avail.forEach(e => { hrs[e.id] = ctx.yearHours(e); });
  const prevDkZ = prevDateKeyOf(dk);
  const can = {}; // can[e.id][t]: poate `e` lucra tura t azi? (tura lui curentă — întotdeauna)
  avail.forEach(e => {
    can[e.id] = {};
    const prevZ = ((state.schedule[prevDkZ] || {})[String(e.id)] || 0) === 10;
    COVER_SLOTS.forEach(t => {
      if (t === 3 && prevZ) { can[e.id][t] = false; return; }
      can[e.id][t] = val(e) === t || (!slotTakenByPin(t) && ctx.restOk(e, t) && ctx.consecOk(e, t));
    });
  });
  const holderOf = {};
  COVER_SLOTS.forEach(t => { holderOf[t] = avail.find(e => val(e) === t) || null; });
  let best = null;
  const pick = {}, used = new Set();
  const evaluate = () => {
    const final = {};
    avail.forEach(e => { final[e.id] = 0; });
    const taken = new Set();
    for (const t of COVER_SLOTS) {
      if (pick[t]) { final[pick[t].id] = t; taken.add(pick[t].id); }
    }
    for (const t of COVER_SLOTS) {            // tura nereasignată rămâne la titularul ei, dacă nu a plecat
      const h = holderOf[t];
      if (!pick[t] && h && !taken.has(h.id)) { final[h.id] = t; taken.add(h.id); }
    }
    const covered = COVER_SLOTS.filter(t => pinnedCovers(t) || avail.some(e => final[e.id] === t)).length;
    let sq = 0, changes = 0;
    avail.forEach(e => {
      const h = hrs[e.id] + valueHoursForDay(e.id, dk, final[e.id]);
      sq += h * h;
      if (final[e.id] !== val(e)) changes++;
    });
    const key = [COVER_SLOTS.length - covered, sq, changes];
    if (!best || key[0] < best.key[0] || (key[0] === best.key[0] && (key[1] < best.key[1] || (key[1] === best.key[1] && key[2] < best.key[2])))) {
      best = { key, final: Object.assign({}, final) };
    }
  };
  const rec = t => {
    if (t > COVER_SLOTS.length) { evaluate(); return; }
    pick[t] = null;
    if (pinnedCovers(t)) { rec(t + 1); return; }   // slot acoperit deja de o fixare manuala
    rec(t + 1);                                // tura t: nereasignată
    for (const e of avail) {
      if (used.has(e.id) || !can[e.id][t]) continue;
      used.add(e.id); pick[t] = e;
      rec(t + 1);
      used.delete(e.id); pick[t] = null;
    }
  };
  rec(1);
  if (!best) return;
  avail.forEach(e => {
    if (best.final[e.id] !== val(e)) today[String(e.id)] = best.final[e.id];
  });
}

// Zilele (deja generate) din luna dată în care cel puțin o tură T1–T4 nu are pe nimeni.
function coverageGaps(year, month) {
  const gaps = [];
  const emps = state.employees;
  if (!emps.length) return gaps;
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const day = state.schedule[dateKey(year, month, d)];
    if (!day || Object.keys(day).length < emps.length) continue;
    const miss = [1, 2, 3, 4].filter(t => !emps.some(e => SLOT_VALUES[t].includes(day[String(e.id)])));
    if (miss.length) gaps.push({ day: d, shifts: miss.map(t => SLOT_LABELS[t]) });
  }
  return gaps;
}

// Ture cu mai mulți dispeceri în aceeași zi (regula: cel mult unul pe tură) — apar doar din editare manuală.
function duplicateShifts(year, month) {
  const out = [];
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const day = state.schedule[dateKey(year, month, d)];
    if (!day) continue;
    const dup = [1, 2, 3, 4].filter(t => state.employees.filter(e => SLOT_VALUES[t].includes(day[String(e.id)])).length > 1);
    if (dup.length) out.push({ day: d, shifts: dup.map(t => SLOT_LABELS[t]) });
  }
  return out;
}

// Perechi de ture cu odihnă sub minim (11h). Generatorul le respectă, dar o tură fixată manual
// poate produce o pereche ilegală — o arătăm sub tabel, ca să nu fie nevoie de click pe fiecare celulă.
function restGaps(year, month) {
  const out = [];
  const emps = state.employees;
  if (!emps.length) return out;
  const dim = daysInMonth(year, month);
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(year, month, d);
    const day = state.schedule[dk];
    if (!day) continue;
    const pd = new Date(year, month - 1, d - 1);
    const pk = dateKey(pd.getFullYear(), pd.getMonth() + 1, pd.getDate());
    const prevDay = state.schedule[pk] || {};
    const pinToday = (state.pinned && state.pinned[dk]) || {};
    const pinPrev = (state.pinned && state.pinned[pk]) || {};
    emps.forEach(e => {
      const cur = day[String(e.id)] || 0;
      if (cur === 4) return;                 // codul 4 e terminarea nopții, nu o tură nouă
      const prev = prevDay[String(e.id)] || 0;
      const rest = restBetween(prev, cur);
      if (rest >= MIN_REST_H) return;
      const pinned = Object.prototype.hasOwnProperty.call(pinToday, String(e.id))
        || Object.prototype.hasOwnProperty.call(pinPrev, String(e.id));
      out.push({ day: d, name: e.name, from: prev, to: cur, rest, pinned });
    });
  }
  return out;
}

// Avertismente sub tabel: ture neacoperite (după redistribuirea automată) și ture cu mai mulți dispeceri.
function renderGapList(y, m) {
  const el = document.getElementById('gap-list');
  if (!el) return;
  const gaps = coverageGaps(y, m);
  const dups = duplicateShifts(y, m);
  const lines = [];
  if (gaps.length) lines.push('⚠️ Ture neacoperite (nu se pot acoperi respectând odihna minimă de ' + MIN_REST_H + 'h): '
    + gaps.map(g => g.day + '.' + pad(m) + ' (' + g.shifts.join(', ') + ')').join(' • ') + ' — corectează manual din dropdown.');
  if (dups.length) lines.push('⚠️ Ture cu mai mulți dispeceri (regula: cel mult unul pe tură): '
    + dups.map(g => g.day + '.' + pad(m) + ' (' + g.shifts.join(', ') + ')').join(' • ') + '.');
  const consFallback = consemnFallbackDays(y, m);
  if (consFallback.length) lines.push('⚠️ Consemn completat prin fallback (C1/C2 dat unui angajat care nu are ziua ca sărbătoare în calendarul propriu): '
    + consFallback.map(d => d + '.' + pad(m)).join(' • ') + ' — verifică dacă este acceptabil.');
  const consGaps = consemnCoverageGaps(y, m);
  if (consGaps.length) lines.push('⚠️ Consemn incomplet: '
    + consGaps.map(g => g.day + '.' + pad(m) + ' (' + g.missing.join('/') + ')').join(' • ')
    + ' — completează manual din dropdown.');
  // Odihna < 11h — poate apărea din ture fixate manual; generatorul o respectă singur.
  const rests = restGaps(y, m);
  if (rests.length) lines.push('⚠️ Odihnă sub ' + MIN_REST_H + 'h între ture: '
    + rests.slice(0, 12).map(r => r.day + '.' + pad(m) + ' ' + r.name
      + ' (' + SHIFT_NAMES[r.from] + '→' + SHIFT_NAMES[r.to] + ', ' + r.rest + 'h'
      + (r.pinned ? ', fixat manual' : '') + ')').join(' • ')
    + (rests.length > 12 ? ' …' : '') + ' — corectează din dropdown.');
  // Sub 5 dispeceri disponibili nu încape și zi liberă întreagă după T4: 4 ture/zi + o zi liberă
  // cer 5 oameni într-un ciclu de 5 zile (T1, T2, T3, T4, liber). Aplicația ține acoperirea, deci
  // seriile depășesc uneori 4 zile — consecință matematică, nu bug. Se detectează din grafic,
  // ca să prindă și cazul „7 dispeceri, dar 3 în concediu”.
  const dim = daysInMonth(y, m);
  const complete = state.employees.length && Array.from({ length: dim }, (_, i) => state.schedule[dateKey(y, m, i + 1)])
    .every(day => day && Object.keys(day).length >= state.employees.length);
  if (complete) {
    const pinAt = (eid, dk) => !!(state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], String(eid)));
    let worst = 0, worstPinned = false;
    const names = [];
    state.employees.forEach(e => {
      let run = 0, runPinned = false;
      for (let d = 1; d <= dim; d++) {
        const dk = dateKey(y, m, d);
        const v = (state.schedule[dk] || {})[String(e.id)] || 0;
        if (MODE.isWorkShift(v)) {
          run++;
          if (pinAt(e.id, dk)) runPinned = true;
          if (run > worst) { worst = run; names.length = 0; worstPinned = runPinned; }
          if (run === worst && run > MAX_CONSEC_DAYS && !names.includes(e.name)) names.push(e.name);
        } else { run = 0; runPinned = false; }
      }
    });
    if (worst > MAX_CONSEC_DAYS) {
      if (worstPinned) {
        lines.push('⚠️ Serii de peste ' + MAX_CONSEC_DAYS + ' zile lucrate la rând (până la ' + worst + '), cu dimineața de după T4 socotită, inclusiv ture fixate manual: '
          + names.join(', ') + ' — corectează fixările din dropdown dacă nu e acceptabil.');
      } else {
        lines.push('ℹ️ Serii de peste ' + MAX_CONSEC_DAYS + ' zile lucrate la rând (până la ' + worst + '), cu dimineața de după T4 socotită: '
          + names.join(', ') + '. Așa se întâmplă când nu sunt ' + MIN_DAYOFF_LEN + ' dispeceri disponibili (concedii, efectiv mic) — acoperirea 24h are prioritate; corectează manual dacă nu e acceptabil.');
      }
    }
  }
  el.innerHTML = lines.map(esc).join('<br>');
}

// O lună e „completă" când a fost generată până la capăt (marcaj) sau, pentru statele vechi fără
// marcaj, când fiecare angajat are o intrare în fiecare zi. Marcajul e important: după ce adaugi
// un angajat, lunile vechi rămân înghețate — nu devin brusc „incomplete".
function monthComplete(y, m) {
  if (isMonthGenerated(y, m)) return true;
  const n = state.employees.length;
  if (!n) return false;
  const dim = daysInMonth(y, m);
  for (let d = 1; d <= dim; d++) {
    const day = state.schedule[dateKey(y, m, d)];
    if (!day || Object.keys(day).length < n) return false;
  }
  return true;
}

// Completează semestrele calendaristice ale anului afișat: I (ian–iun), apoi II (iul–dec).
// NU regenerează lunile complete și NU șterge nimic — doar umple lunile lipsă/parțiale.
// Echilibrarea rămâne continuă din 1 ianuarie (dayContext.yearHours + weekendHolidayShifts),
// deci semestrul II compensează diferențele din primul semestru.
let _sixMonthsBusy = false;

function planSixMonths() {
  if (!state.employees.length) { setStatus('Adaugă cel puțin un dispecer.', 'warn'); return null; }
  const y = state.currentYear;
  const s1 = [1, 2, 3, 4, 5, 6], s2 = [7, 8, 9, 10, 11, 12];
  const todo = months => months.filter(m => !monthComplete(y, m));
  const done = months => months.filter(m => monthComplete(y, m));
  const names = list => list.map(m => getMonthName(m)).join(', ');

  let months = todo(s1), semester = 1;
  if (!months.length) { months = todo(s2); semester = 2; }
  if (!months.length) {
    setStatus('Semestrele I și II din ' + y + ' sunt deja generate. Modificările în lunile complete se fac manual sau cu „Curăță" + „Generare" pe luna dorită.', 'info');
    return null;
  }
  const semMonths = semester === 1 ? s1 : s2;
  const frozenMonths = done(semMonths);
  const partialMonths = months.filter(m => {
    if (monthComplete(y, m)) return false;
    const dim = daysInMonth(y, m);
    for (let d = 1; d <= dim; d++) { if (state.schedule[dateKey(y, m, d)]) return true; }
    return false;
  });

  let msg = (semester === 1
    ? 'Completez semestrul I ' + y + ': ' + names(months) + '.'
    : 'Semestrul I e complet. Generez semestrul II ' + y + ': ' + names(months) + '.')
    + (frozenMonths.length ? ' Lunile deja complete (' + names(frozenMonths) + ') rămân neatinse.' : '')
    + (partialMonths.length ? ' Lunile parțiale (' + names(partialMonths) + ') se completează doar în zilele lipsă (ziua incompletă se regenerează integral); restul zilelor rămân neatinse.' : '');
  if (semester === 2) {
    msg += ' Ianuarie–iunie rămân neatinse; echilibrarea continuă din ianuarie, ca să recuperezi diferențele.';
    const now = new Date();
    if (y === now.getFullYear() && now.getMonth() + 1 < 6) {
      msg += ' Semestrul II se recomandă din iunie (acum e ' + getMonthName(now.getMonth() + 1) + ').';
    }
  }
  msg += ' Continui?';
  if (!confirm(msg)) return null;
  return { y, months, semester, frozenMonths, partialMonths, names };
}

function finishSixMonths(plan, gaps, y0, m0) {
  // gata cu generarea: ascunde butoanele pas-cu-pas (ca după „Curăță")
  state.genDay = 0; state.genStats = null; state.genYear = 0; state.genMonth = 0; state.genDim = 0;
  genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
  document.getElementById('sel-year').value = y0;
  document.getElementById('sel-month').value = m0;
  state.currentYear = y0; state.currentMonth = m0;
  resetModeCaches();
  updateButtons();
  render();
  setStatus('Semestrul ' + (plan.semester === 1 ? 'I' : 'II') + ' ' + plan.y + ': completate ' + plan.names(plan.months) + '.'
    + (plan.frozenMonths.length ? ' ' + plan.names(plan.frozenMonths) + ' au rămas neatinse.' : '')
    + ' Echilibrarea continuă din ianuarie.'
    + (gaps.length ? ' ⚠️ Ture neacoperite în: ' + gaps.join(', ') + '.' : ''), gaps.length ? 'warn' : 'success');
}

function generateSixMonths() {
  const plan = planSixMonths();
  if (!plan) return;
  const { y, months, frozenMonths, partialMonths, names } = plan;
  if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('6-luni');
  if (typeof versionsSetSkipAuto === 'function') versionsSetSkipAuto(true);

  const realConfirm = window.confirm;
  window.confirm = () => true;               // fără întrebarea „Continuați generarea?" la fiecare lună
  const gaps = [];
  const y0 = state.currentYear, m0 = state.currentMonth;
  beginDeferredRender();
  beginBulkGeneration();
  try {
    for (const m of months) {
      document.getElementById('sel-year').value = y;
      document.getElementById('sel-month').value = m;
      state.currentYear = y; state.currentMonth = m;
      const prefix = monthKey(y, m) + '-';
      const hasData = Object.keys(state.schedule).some(k => k.startsWith(prefix));
      const missing = missingDaysInMonth(y, m);
      if (!missing.length) {
        markMonthGenerated(y, m);              // lună completă, fără marcaj (state vechi)
      } else if (hasData) {
        generateMissingDays(y, m);             // doar zilele lipsă; restul rămân neatinse
      } else {
        startGeneration();
        generateAll();                         // lună goală: generare completă, rapid
      }
      globalThis.saveState();                  // o singură salvare pe lună (nu la fiecare zi)
      const g = coverageGaps(y, m).length;
      if (g) gaps.push(getMonthName(m) + ' (' + g + ' zile)');
    }
  } finally {
    endBulkGeneration();
    endDeferredRender();
    window.confirm = realConfirm;
    if (typeof versionsSetSkipAuto === 'function') versionsSetSkipAuto(false);
  }
  finishSixMonths(plan, gaps, y0, m0);
}

// Varianta pentru butonul din interfață: aceeași generare, dar pe bucăți mici, cu cedarea
// controlului către browser între bucăți și mesaj de progres — pagina rămâne responsivă.
async function generateSixMonthsAsync() {
  if (_sixMonthsBusy) return;
  const plan = planSixMonths();
  if (!plan) return;
  _sixMonthsBusy = true;
  const { y, months, frozenMonths, partialMonths, names } = plan;
  if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('6-luni');
  if (typeof versionsSetSkipAuto === 'function') versionsSetSkipAuto(true);

  const realConfirm = window.confirm;
  window.confirm = () => true;
  const gaps = [];
  const y0 = state.currentYear, m0 = state.currentMonth;
  beginDeferredRender();
  beginBulkGeneration();
  try {
    for (const m of months) {
      document.getElementById('sel-year').value = y;
      document.getElementById('sel-month').value = m;
      state.currentYear = y; state.currentMonth = m;
      const prefix = monthKey(y, m) + '-';
      const hasData = Object.keys(state.schedule).some(k => k.startsWith(prefix));
      const missing = missingDaysInMonth(y, m);
      const monthLabel = getMonthName(m) + ' ' + y;
      const onProgress = (cur, total, label) => setStatus('Se generează ' + (label || monthLabel) + '… ziua ' + cur + '/' + total, 'info');
      setStatus('Se generează ' + monthLabel + '…', 'info');
      if (!missing.length) {
        markMonthGenerated(y, m);
      } else if (hasData) {
        await generateMissingDaysChunked(y, m, { chunkDays: 5, onProgress, label: monthLabel });
      } else {
        startGeneration();
        await generateAllChunked({ chunkDays: 5, onProgress, label: monthLabel });
      }
      globalThis.saveState();
      const g = coverageGaps(y, m).length;
      if (g) gaps.push(getMonthName(m) + ' (' + g + ' zile)');
      await yieldToEventLoop();
    }
  } catch (e) {
    console.warn('generateSixMonthsAsync:', e);
  } finally {
    endBulkGeneration();
    endDeferredRender();
    window.confirm = realConfirm;
    if (typeof versionsSetSkipAuto === 'function') versionsSetSkipAuto(false);
    _sixMonthsBusy = false;
  }
  finishSixMonths(plan, gaps, y0, m0);
}

// Fișierele din aplicația Exploatare (electricieni urban/rural, ture T1A/T2A/8/INST) au alt
// înțeles al valorilor de tură — importate aici ar produce un grafic fără sens. Se refuză.
function looksLikeOtherModule(data) {
  if (data.module && data.module !== 'dedl') return true;
  const emps = Array.isArray(data.employees) ? data.employees : [];
  if (emps.some(e => e && (e.category === 'urban' || e.category === 'rural' || e.category === '8ore' || e.category === 'dispecer' || e.forced8 || e.crew))) return true;
  if (data.config && (data.config.urban || data.config.rural)) return true;
  return false;
}

// Câmpurile organizației. `sig` = apare ca semnătură (print/Excel). Denumirile (`labels`) sunt editabile
// de utilizator, iar fiecare câmp poate fi dezactivat (`off`) — dispecerii au alte entități/funcții.
const ORG_FIELDS = [
  { key: 'formatia', label: 'Formația / Unitatea', valPh: 'ex: Formația Dispecerat Piatra Neamț' },
  { key: 'sefFOL', label: 'Șef FOL EM', valPh: 'Nume Prenume', sig: 'sig-sef' },
  { key: 'responsabilTehnic', label: 'Responsabil Tehnic', valPh: 'Nume Prenume', sig: 'sig-resp' },
  { key: 'judet', label: 'Județ (pentru Șef CORE)', valPh: 'ex: Neamț' },
  { key: 'aprobat', label: 'Aprobat Șef CORE', valPh: 'Nume Prenume', sig: 'sig-aprobat' }
];

const ORG_DEFAULT_ENTITY = 'Delgaz Grid S.A';

// getOrg / applyOrgToDOM / openOrgModal / saveOrgSettings sunt în js/core.js (schelet comun);
// Dispecerul dă doar MODE.org (câmpuri editabile, entitate) și ajutoarele de dedesubt.

function orgLabel(org, key) {
  const f = ORG_FIELDS.find(x => x.key === key);
  const v = (org.labels[key] || '').trim();
  return v || (f ? f.label : key);
}

function orgOn(org, key) { return !org.off[key]; }

// „Formația — Entitatea” pentru subtitlu / Excel; câmpurile dezactivate sau goale se omit.
function orgSubtitle(org) {
  return [orgOn(org, 'formatia') ? org.formatia : '', org.entitate].map(s => (s || '').trim()).filter(Boolean).join(' — ');
}

// Semnăturile active, în ordine: [{key, label, name}]; la „Aprobat” se adaugă județul (dacă e activ).
function orgSignatures(org) {
  return ORG_FIELDS.filter(f => f.sig && orgOn(org, f.key)).map(f => {
    let label = orgLabel(org, f.key);
    if (f.key === 'aprobat' && orgOn(org, 'judet') && (org.judet || '').trim()) label += ' ' + org.judet.trim();
    return { key: f.key, id: f.sig, label, name: (org[f.key] || '').trim() };
  });
}

// ── Organizația: scheletul (titlu, subtitlu, semnături, modal, salvare) e în js/core.js;
// aici rămâne doar ce e specific dispecerilor — câmpuri editabile, cu bifă activ/inactiv, entitate.
function orgFieldToggled(key) {
  const on = document.getElementById('org-on-' + key).checked;
  document.getElementById('org-val-' + key).disabled = !on;
  document.getElementById('org-row-' + key).classList.toggle('off', !on);
}

// ── Suprafața exportată pentru src/entries/dedl.js ──────────────────────────────────────────
// Fișierul a fost mutat din modes/dedl.js (script clasic) în src/modes/dedl.js (modul ES).
// Funcțiile/constantele top-level care erau vizibile global în scriptul clasic sunt exportate
// aici și re-expuse pe globalThis de către entry-ul bundle-ului dist/dedl.js. Lista este
// completă (toate declarațiile top-level, mai puțin `_dedlHolidayCache`, care rămâne intern).
export {
  dedlShiftTip,
  dedlConsemnTip,
  nextDateKeyOf,
  nextDayIsT4,
  t1HasNightWith,
  t1NightCredit,
  t1NightAdjust,
  prevDateKeyOf,
  getConsemn,
  setConsemn,
  extraHoursFor,
  setExtraHours,
  holidaySetFor,
  isWeekendKey,
  isHolidayKey,
  shiftPartList,
  consemnScore,
  consemnMaskScore,
  consemnAllowedMasks,
  consemnMonthStats,
  workedHoursOnDay,
  nightHoursOnDay,
  specialHours,
  specialHoursYear,
  hoursToDate,
  shiftCountToDate,
  consemnHoursToDate,
  assignConsemnDay,
  onConsemnChange,
  ytdNormYear,
  ytdTotals,
  cycleLength,
  avgHoursPerDay,
  defaultState,
  migrateState,
  weekendHolidayShifts,
  weekendHolidayHoursToDate,
  dedlCycleAllowed,
  assignDedlCycle,
  assignDedlShifts,
  assignDispecerShifts,
  restBetween,
  holidayShiftsYear,
  dayContext,
  rebalanceCoverage,
  coverageGaps,
  duplicateShifts,
  restGaps,
  renderGapList,
  monthComplete,
  generateSixMonths,
  generateSixMonthsAsync,
  looksLikeOtherModule,
  orgLabel,
  orgOn,
  orgSubtitle,
  orgSignatures,
  orgFieldToggled,
  STORAGE_KEY,
  VERSION_KEY,
  ORG_KEY,
  APP_VERSION,
  DB_NAME,
  MODE,
  CHANGELOG,
  SHIFT_NAMES,
  SHIFT_HOURS,
  CONS_NAMES,
  CONS_HOURS,
  CONS_SPAN,
  CONS_SPILL_H,
  SHIFT_PARTS,
  CONS_PARTS,
  NIGHT_PARTS,
  T4_SPILL_TIP,
  MIN_CYCLE_LEN,
  MIN_DAYOFF_LEN,
  NORM_H_PER_DAY,
  BLOCK_NEXT,
  BLOCK_REMAINING,
  BLOCK_HOURS,
  COVER_SLOTS,
  SLOT_VALUES,
  SLOT_LABELS,
  SHIFT_SPAN,
  MIN_REST_H,
  MAX_CONSEC_DAYS,
  ORG_FIELDS,
  ORG_DEFAULT_ENTITY
};
