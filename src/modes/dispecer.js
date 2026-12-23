// Sursa modulului Dispecer (ESM) — copiată din fosta sursă clasică modes/dispecer.js (ștearsă după integrare), fără schimbări de comportament.
// Bundle-ul dist/dispecer.js (script clasic IIFE) păstrează numele globale prin src/entries/dispecer.js.
// ===========================================================================
// MOD: Dispecer — constante, funcții și logică specifice acestui mod.
// Se încarcă ÎNAINTEA js/core.js; nu apela funcții din core la încărcare (doar la evenimente).
// ===========================================================================

export const STORAGE_KEY = 'graficTura_dispecer';

export const VERSION_KEY = 'graficTura_dispecer_version';

export const ORG_KEY = 'graficTura_dispecer_org';

export const APP_VERSION = 'V2026.12.21';

export const DB_NAME = 'GraficTuraDispecerDB';

// ── Configurația modului: citită de nucleu (src/core/app-core.js). Vezi src/modes/_template.js pentru ghid. ──
export const MODE = {
  id: 'dispecer',
  dbKey: 'main_dispecer',        // cheia în IndexedDB
  stateModule: 'dispecer',       // etichetă salvată în state.module (garda la import)
  words: {
    employee: 'dispecer', Employee: 'Dispecer', employeeGen: 'dispecerului', employeesPl: 'dispeceri',
    keptLong: 'CO, CM, IL, EMP, Z și A', keptShort: 'CO/CM/IL/EMP/Z/A'
  },
  keepOnClear: [5, 6, 7, 8, 9, 10],
  // Angajatul-exemplu pentru o instalare NOUĂ (vezi seedInitialState din nucleu). Recuperarea din
  // date corupte NU îl primește — acolo trebuie să pornești de la zero, nu cu un om inventat.
  seedEmployee() { return { id: 1, name: 'Dispecer 1', category: 'dispecer', easterCalendar: 'orthodox' }; },
  leaveTypes: { 5: 'CO', 6: 'CM', 7: 'IL', 8: 'EMP', 9: 'Z', 10: 'A' },
  leaveSkipWeekend: [7, 8, 9, 10],       // la „pe interval", IL/EMP/Z/A sar peste sâmbete/duminici
  weekendNoCount: [5, 6],                // doar CO/CM nu se contorizează în weekend; IL/EMP/Z/A da (6h)
  leaveHoursPerDay() { return NORM_H_PER_DAY; },
  isWorkShift(v) { return v > 0 && (SHIFT_HOURS[v] || 0) > 0; },
  isTourShift(v) { return v >= 1 && v <= 4; },
  // Tură propriu-zisă în ziua dk: continuarea T4 (4 după 1) nu este o tură nouă.
  isTourShiftAt(empId, dk, v) { return v >= 1 && v <= 4 && !isT4ContinuationAt(empId, dk, v); },
  // Varianta B: T1+T4 (1) pune automat T4 (4) în ziua următoare (marcaj de continuare, ocupă ziua);
  // la ștergerea/schimbarea T1+T4 se șterge automat T4-ul de continuare din ziua următoare.
  afterShiftChange(dk, empId, v, existing) {
    const eid = String(empId);
    const nk = nextDateKeyOf(dk);
    let pairChanged = false;
    const clearNextPin4 = () => {
      if (state.pinned && state.pinned[nk] && state.pinned[nk][eid] === 4) {
        delete state.pinned[nk][eid];
        if (!Object.keys(state.pinned[nk]).length) delete state.pinned[nk];
        pairChanged = true;
      }
    };
    if (existing === 1 && v !== 1) {
      const nd = state.schedule[nk];
      if (nd && nd[eid] === 4) { nd[eid] = 0; pairChanged = true; }
      clearNextPin4();
    }
    if (existing === 4 && v !== 4 && valueOn(empId, prevDateKeyOf(dk)) === 1) {
      // T4 de continuare șters direct: se scoate și T1+T4 din ziua anterioară (aceeași pereche).
      const pk = prevDateKeyOf(dk);
      const pd = state.schedule[pk];
      if (pd && pd[eid] === 1) { pd[eid] = 0; pairChanged = true; }
      if (state.pinned && state.pinned[pk] && state.pinned[pk][eid] === 1) {
        delete state.pinned[pk][eid];
        if (!Object.keys(state.pinned[pk]).length) delete state.pinned[pk];
        pairChanged = true;
      }
    }
    if (v === 1) {
      // T1+T4 pune automat T4 de continuare în ziua următoare (inclusiv când mutăm perechea direct pe T1).
      const nd = state.schedule[nk];
      const sameMonth = nk.slice(0, 7) === dk.slice(0, 7);
      if (nd) {
        const cur = nd[eid];
        if (cur === undefined || cur === 0 || cur === 4) {
          if (cur !== 4) { nd[eid] = 4; pairChanged = true; }
        }
      } else if (sameMonth) {
        state.schedule[nk] = {};
        state.schedule[nk][eid] = 4;
        pairChanged = true;
      }
    }
    if (pairChanged) { try { globalThis.saveState(); } catch (e) {} }
    return true;   // re-randează tabelul: T4 din ziua următoare se actualizează imediat
  },
  // Avertismente la aplicarea concediului pe interval (înainte de înlocuire, cu confirmare).
  validateLeaveInterval(empId, targets) {
    const out = [];
    if (!Array.isArray(targets)) return out;
    const eid = String(empId);
    const set = new Set(targets);
    targets.forEach(dk => {
      const v = valueOn(empId, dk);
      if (v === 1) {
        const nk = nextDateKeyOf(dk);
        const nd = state.schedule[nk];
        const pinned4 = state.pinned && state.pinned[nk] && state.pinned[nk][eid] === 4;
        const clears = nd && nd[eid] === 4 && !pinned4 && !set.has(nk);
        out.push('Ziua ' + dk + ': T1+T4 se înlocuiește' + (clears ? ', iar T4 de continuare din ' + nk + ' se șterge automat.' : '.'));
      } else if (v === 4 && valueOn(empId, prevDateKeyOf(dk)) === 1 && !set.has(prevDateKeyOf(dk))) {
        out.push('Ziua ' + dk + ': T4 de continuare se înlocuiește (T1+T4 din ' + prevDateKeyOf(dk) + ' rămâne fără celula T4).');
      }
    });
    return out;
  },
  // Concediul pe interval suprascrie ziua: curăță continuarea T4 rămasă nepinată în ziua următoare.
  afterLeaveInterval(empId, changedKeys) {
    const eid = String(empId);
    if (!Array.isArray(changedKeys)) return;
    changedKeys.forEach(dk => {
      if (valueOn(empId, dk) === 1) return;
      const nk = nextDateKeyOf(dk);
      const nd = state.schedule[nk];
      const pinned4 = state.pinned && state.pinned[nk] && state.pinned[nk][eid] === 4;
      if (nd && nd[eid] === 4 && !pinned4) nd[eid] = 0;
    });
  },
  // „Curăță”: păstrează T4 de continuare lângă T1+T4 fixat manual și curăță continuările orfane.
  afterClearSchedule(y, m) {
    const dim = daysInMonth(y, m);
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
    const lastDk = dateKey(y, m, dim);
    const nfDk = nextDateKeyOf(lastDk);
    const nf = state.schedule[nfDk];
    if (nf) {
      for (const eid in nf) {
        if (nf[eid] !== 4) continue;
        const pinned4 = state.pinned && state.pinned[nfDk] && state.pinned[nfDk][eid] === 4;
        const prevVal = (state.schedule[lastDk] || {})[eid] || 0;
        if (prevVal !== 1 && !pinned4) nf[eid] = 0;
      }
    }
  },
  validateShiftChange(dk, empId, v) {
    const issues = [];
    const eid = String(empId);
    const existing = valueOn(empId, dk);
    const nk = nextDateKeyOf(dk);
    const nd = state.schedule[nk];
    const curNext = nd ? (nd[eid] || 0) : undefined;
    if (v === 1 && nd && curNext !== 0 && curNext !== 4) {
      issues.push('Ziua următoare are ' + (SHIFT_NAMES[curNext] || curNext) + ' — T4 nu se poate pune automat acolo; schimbă mai întâi ziua următoare.');
    }
    if (existing === 1 && v !== 1 && curNext === 4) {
      issues.push('Ziua următoare are T4 (continuare) — se scoate automat.');
    }
    if (existing === 4 && v !== 4 && valueOn(empId, prevDateKeyOf(dk)) === 1) {
      issues.push('T4 este continuarea lui T1+T4 de ieri — se scoate și T1+T4 din ziua anterioară.');
    }
    return issues;
  },
  // Blocare dură: din Z nu se poate trece direct în T3 (ziua următoare); T3 → Z este permis.
  canChangeShift(dk, empId, v, existing) {
    const eid = String(empId);
    const [ys, ms, ds] = dk.split('-').map(Number);
    const dayKey = off => { const dt = new Date(ys, ms - 1, ds + off); return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); };
    const prevVal = (state.schedule[dayKey(-1)] || {})[eid] || 0;
    const nextVal = (state.schedule[dayKey(1)] || {})[eid] || 0;
    if (v === 3 && prevVal === 9) {
      return 'Din Z nu se poate trece în T3 — ziua anterioară are Z. Alege altă tură sau schimbă mai întâi ziua anterioară.';
    }
    if (v === 9 && nextVal === 3) {
      return 'Din Z nu se poate trece în T3 — ziua următoare are T3. Schimbă mai întâi ziua următoare.';
    }
    return '';
  },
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
    // 4 după 1 este continuarea T4 de ieri: nu acoperă slotul T4 de azi și nu e o tură nouă.
    const isContVal = (id, k, x) => x === 4 && getV(id, prevOf(k)) === 1;
    const coversAt = (id, k, x, t) => t === 1 ? x === 1 : t === 2 ? x === 2 : t === 3 ? x === 3
      : (x === 1 || (x === 4 && !isContVal(id, k, x)));
    // cel mult un dispecer pe tură (T1+T4 acoperă T1 și T4)
    const slots = [1, 2, 3, 4].filter(t => coversAt(empId, dk, v, t));
    for (const t of slots) {
      const others = state.employees.filter(e => e.id !== empId && coversAt(e.id, dk, getV(e.id, dk), t)).map(e => e.name);
      if (others.length) issues.push('slotul ' + SLOT_LABELS[t] + ' e deja acoperit de ' + others.join(', '));
    }
    // odihnă minimă 11h, cu ziua de ieri și de mâine (continuarea T4 e coada aceleiași ture)
    const prevDk = shiftDate(-1), nextDk = shiftDate(1);
    const prev = getV(empId, prevDk), next = getV(empId, nextDk);
    const restAt = (pk, a, ck, b) => {
      if (!a || !b) return Infinity;
      if (b === 4 && isContVal(empId, ck, b)) return Infinity;
      const spanA = (a === 4 && isContVal(empId, pk, a)) ? [0, 6] : SHIFT_SPAN[a];
      const spanB = SHIFT_SPAN[b];
      if (!spanA || !spanB) return Infinity;
      return 24 + spanB[0] - spanA[1];
    };
    const rPrev = restAt(prevDk, prev, dk, v);
    if (rPrev < MIN_REST_H) issues.push('doar ' + rPrev + 'h odihnă față de ' + SHIFT_NAMES[prev] + ' ieri (minim ' + MIN_REST_H + 'h)');
    const rNext = restAt(dk, v, nextDk, next);
    if (rNext < MIN_REST_H) issues.push('doar ' + rNext + 'h până la ' + SHIFT_NAMES[next] + ' mâine (minim ' + MIN_REST_H + 'h)');
    if (v === 3 && prev === 9) issues.push('din Z nu se poate trece în T3 (ziua anterioară are Z)');
    if (v === 9 && next === 3) issues.push('din Z nu se poate trece în T3 (ziua următoare are T3)');
    // serie de zile lucrate la rând (inclusiv continuarea/dimineața de după T4)
    const spillsInto = (id, k) => {
      const p = getV(id, prevOf(k));
      if (p === 1) return true;
      if (p === 4) return getV(id, prevOf(prevOf(k))) !== 1;
      return false;
    };
    const worked = (id, k) => {
      const x = getV(id, k);
      return (x >= 1 && x <= 4) || x >= 7 || spillsInto(id, k);
    };
    let before = 0, after = 0;
    for (let off = 1; off <= 6; off++) { if (!worked(empId, shiftDate(-off))) break; before++; }
    for (let off = 1; off <= 6; off++) { if (!worked(empId, shiftDate(off))) break; after++; }
    const run = before + 1 + after;
    if (run > MAX_CONSEC_DAYS) issues.push('serie de ' + run + ' zile lucrate la rând (maxim ' + MAX_CONSEC_DAYS + ')');
    // restul blocului care ar urma după valoarea fixată
    const projected = before + 1 + Math.max(after, BLOCK_REMAINING[v] || 0);
    if (projected > MAX_CONSEC_DAYS && run <= MAX_CONSEC_DAYS) {
      issues.push('blocul ar ajunge la ' + projected + ' zile lucrate la rând (maxim ' + MAX_CONSEC_DAYS + ')');
    }
    return [...new Set(issues)];
  },
  // Norma lunară a unui dispecer = zile lucrătoare (L–V, fără sărbători legale) × 6h. Tura standard are 6h
  // (T2/T3); T1+T4 = 12h = două ture. NU se calculează pe zile calendaristice: acoperirea 24h/zi e asigurată
  // de echipă, nu de fiecare om (vezi nota de la avgHoursPerDay și din DISPECER.md §5).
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
      getLegalHolidaysFor(emp, y).forEach(h => { if (!map.has(h.date)) map.set(h.date, h.name + ' (catolic)'); });
    });
    return [...map.entries()].map(([date, name]) => ({ date, name })).sort((a, b) => a.date.localeCompare(b.date));
  },
  readAddForm() {
    const el = document.getElementById('new-emp-easter');
    return { category: 'dispecer', easterCalendar: el && el.value === 'catholic' ? 'catholic' : 'orthodox' };
  },
  resetAddForm() { const el = document.getElementById('new-emp-easter'); if (el) el.value = 'orthodox'; },
  afterAdd() {},
  addedMessage(name) { return 'Dispecer adăugat: ' + name; },
  fillEditForm(emp) {
    const el = document.getElementById('modal-emp-easter');
    if (el) el.value = emp.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
  },
  readEditForm() {
    const el = document.getElementById('modal-emp-easter');
    return { easterCalendar: el && el.value === 'catholic' ? 'catholic' : 'orthodox' };
  },
  applyEditForm(emp, f) {
    if (f && (f.easterCalendar === 'catholic' || f.easterCalendar === 'orthodox')) emp.easterCalendar = f.easterCalendar;
  },
  importEmployee(e) { return { category: 'dispecer', easterCalendar: e && e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox' }; },
  looksForeign: looksLikeExploatare,
  foreignMessage: 'Fișierul conține electricieni din aplicația Exploatare — nu poate fi importat în Dispecer.',
  foreignFileMessage: 'Fișierul provine din aplicația Exploatare — nu poate fi încărcat în Dispecer.',
  // ── generare ──
  initGenStats() { return {}; },   // marcaj „generare în curs”: ciclul nu depinde de statistici acumulate
  assignDay({ dk, day, year, month, emps, hasCOCM, assigned }) {
    assignDispecerShifts(emps.filter(e => !hasCOCM.includes(String(e.id))), dk, assigned, year, month, day);
  },
  afterDay({ dk, day, year, month }) { rebalanceCoverage(dk, year, month, day); },
  // ── tabel și legendă ──
  legend: [
    ['pill-t1', 'T1+T4 &nbsp;06:00–10:00 + 22:00–06:00 (12h)'],
    ['pill-t2', 'T2 &nbsp;10:00–16:00 (6h)'],
    ['pill-t3', 'T3 &nbsp;16:00–22:00 (6h)'],
    ['pill-t4', 'T4 &nbsp;22:00–06:00 (8h) — manual sau continuare după T1+T4'],
    ['pill-co', 'CO — Concediu Odihnă'],
    ['pill-cm', 'CM — Concediu Medical'],
    ['pill-il', 'IL — Instruire lunară (6h)'],
    ['pill-emp', 'EMP — Examinare medicală periodică (6h)'],
    ['pill-z', 'Z — Program de zi 08–14 (6h)'],
    ['pill-a', 'A — Autorizare anuală (6h)'],
    ['', 'L — Liber', 'background:var(--shift0-bg);color:var(--shift0-text)']
  ],
  // Legendă pe coloane, pliabilă — aceeași structură ca în DEDL.
  legendGroups: [
    { title: '🕐 Ture', items: [0, 1, 2, 3, 10] },
    { title: '🏖️ Absențe', items: [4, 5, 6, 7, 8, 9] },
    { title: '🎉 Zile libere', holidays: true }
  ],
  afterTableHead(y, m) { renderGapList(y, m); },
  resetGenCache,
  adjustMonthHours(empId, y, m, hours) { return t4SplitAdjust(empId, y, m, hours); },
  decorateStats(st, empId) {
    // Continuările T4 (4 după 1) nu sunt ture T4 separate: nu se numără în coloana T4.
    let cont4 = 0;
    const prefix = state.currentYear + '-' + pad(state.currentMonth) + '-';
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      const v = state.schedule[dk][String(empId)] || 0;
      if (v === 4 && isT4ContinuationAt(empId, dk, v)) cont4++;
    }
    if (cont4) st.counts[4] = Math.max(0, (st.counts[4] || 0) - cont4);
    const sp = specialHours(empId, state.currentYear, state.currentMonth);
    st.nightHours = sp.night;
    st.weekendHours = sp.weekend;
    st.holidayHours = sp.holiday;
    st.nightWeekendHours = sp.nightWeekend;
    st.nightHolidayHours = sp.nightHoliday;
    // SLE = 2 × ore weekend + ore sărbători legale. Orele sunt defalcate fără suprapunere:
    // o zi care este și weekend și sărbătoare legală intră doar la Sărb. h (prioritate sărbătoarea).
    st.sleHours = 2 * sp.weekend + sp.holiday;
  },
  table: {
    // Etichetă compactă doar în celule/dropdown; legenda și statisticile păstrează „T1+T4”.
    shiftLabels: ['L', 'T1+4', 'T2', 'T3', 'T4', 'CO', 'CM', 'IL', 'EMP', 'Z', 'A'],
    extraHeader: '',
    fixedCols: 4,
    weekendHide: [5, 6],                   // CO/CM nu se oferă în dropdown pe S/D
    weekendDisplayL: [5, 6],               // și se afișează ca L
    sections(emps) { return [{ emps, cls: '', header: null }]; },
    rowHead(emp) {
      const eid = Number(emp.id) || 0;
      // Numele e și buton de editare: se poate deschide din tastatură (Enter/Space), nu doar cu mouse-ul.
      return '<td class="emp-name-cell" tabindex="0" role="button" aria-label="Editează ' + escAttr(emp.name) + '"'
        + ' data-action="open-edit-employee" data-keydown="open-edit-employee" data-emp-id="' + eid + '">'
        + esc(emp.name) + '</td>';
    },
    cellTip(emp, dk, v) {
      if (v === 4) {
        return isT4ContinuationAt(emp.id, dk, v)
          ? 'T4 de continuare (după T1+T4 de ieri): 0h proprii azi; se socotesc 6h din spill-ul de ieri. Nu e tură T4 nouă.'
          : 'T4 autonom (22:00–06:00): 8h — 2h azi + 6h mâine.';
      }
      if (prevDayIsT4(emp.id, dk)) return T4_SPILL_TIP;
      if ((v === 5 || v === 6) && isWeekendKey(dk)) return (SHIFT_NAMES[v] || 'CO/CM') + ' setat pentru această zi (afișat L în weekend) — se păstrează la generare.';
      if (v === 1) return 'T1+T4: 12h — 6h azi (4h T1 + 2h T4 22–24) + 6h mâine (00–06).';
      return '';
    },
    // ziua de după T4: cele 6h de la 00:00 la 06:00 aparțin acestei zile calendaristice — se vede „T4” sub celulă.
    // Dacă celula are deja valoarea T4 (continuare automată sau T4 manual), nu mai dublăm marcajul.
    cellExtra(emp, dk) {
      const v = valueOn(emp.id, dk);
      if (v === 4) return '';
      return prevDayIsT4(emp.id, dk) ? '<span class="t4-spill" data-tooltip="' + T4_SPILL_TIP + '">T4</span>' : '';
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
      const pillCls = ['', 'pill-t1', 'pill-t2', 'pill-t3', 'pill-t4', 'pill-co', 'pill-cm', 'pill-il', 'pill-emp', 'pill-z', 'pill-a'];
      const pills = [];
      for (let i = 1; i <= 4; i++) { if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES[i] + ' ×' + st.counts[i] + '</span>'); }
      if (st.co) pills.push('<span class="shift-pill pill-co">CO ×' + st.co + '</span>');
      if (st.cm) pills.push('<span class="shift-pill pill-cm">CM ×' + st.cm + '</span>');
      for (let i = 7; i <= 10; i++) { if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES[i] + ' ×' + st.counts[i] + '</span>'); }
      if (st.nightHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-night-bg);color:var(--dedl-pill-night-text)" data-tooltip="Ore lucrate în intervalul de noapte 22:00–06:00, pe zile calendaristice (2h în ziua de start + 6h a doua zi)">🌙 Noapte ' + st.nightHours + 'h</span>');
      if (st.weekendHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-weekend-bg);color:var(--dedl-pill-weekend-text)" data-tooltip="Ore lucrate efectiv sâmbătă/duminică; o zi care e și sărbătoare legală intră la Sărb. h, nu și aici">📅 Weekend ' + st.weekendHours + 'h</span>');
      if (st.holidayHours) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ore lucrate efectiv în sărbători legale (T4 se împarte 2h în ziua de start + 6h a doua zi; are prioritate față de weekend)">🎉 Sărb. ' + st.holidayHours + 'h</span>');
      if (st.sleHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-sle-bg);color:var(--dedl-pill-sle-text)" data-tooltip="SLE = 2 × ore weekend + ore sărbători legale; orele sunt defalcate fără suprapunere (o zi care e și weekend și sărbătoare intră doar la Sărb. h)">SLE ' + st.sleHours + 'h</span>');
      const holYear = holidayShiftsYear(emp.id, state.currentYear, state.currentMonth);
      if (holCount || holYear) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ture lucrate în sărbători legale: în luna afișată și de la 1 ianuarie până la sfârșitul ei">🎉 Sărb.: ' + holCount + ' lună · ' + holYear + ' an</span>');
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
        + 'Ore lucrate de la ' + deLa + ' până la sfârșitul lunii afișate, față de norma aceleiași perioade minus CO/CM (6h pe zi lucrătoare). '
        + 'Anul întreg are ' + ytdNormYear(emp) + 'h de normă; fiecare zi de CO sau CM scade 6h.">'
        + scope + ': <strong>' + t.hours + 'h</strong> / ' + t.norm + 'h (' + pct + '%)'
        + (t.coDays ? ' · CO/CM ' + t.coDays + ' z' : '') + '</div>';
    },
    statsTable(expected) {
      let html = '<table class="stat-table"><thead><tr>'
        + '<th style="text-align:left">Nume Prenume</th>'
        + '<th title="Tura 1 (06:00–10:00)">T1+T4</th><th title="Tura 2 (10:00–16:00)">T2</th>'
        + '<th title="Tura 3 (16:00–22:00)">T3</th><th title="Tura 4 (22:00–06:00)">T4</th>'
        + '<th title="Concediu Odihnă">CO</th><th title="Concediu Medical">CM</th>'
        + '<th title="Instruire lunară (6h)">IL</th><th title="Examinare medicală periodică (6h)">EMP</th>'
        + '<th title="Program de zi 08–14 (6h)">Z</th><th title="Autorizare anuală (6h)">A</th>'
        + '<th title="Ture lucrate în zile de sărbătoare legală, în luna curentă">🎉 Sărb.</th>'
        + '<th title="Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate">🎉 Sărb. an</th>'
        + '<th title="Ore lucrate efectiv">Lucrate</th>'
        + '<th title="Normă lunară">Normă</th>'
        + '<th title="Diferență față de normă">±</th>'
        + '<th title="Ore de noapte din ture (22:00–06:00, pe zile calendaristice)">🌙 Noapte</th>'
        + '<th title="Ore lucrate efectiv sâmbătă/duminică (fără zilele care sunt și sărbătoare legală)">📅 Weekend</th>'
        + '<th title="Ore lucrate efectiv în sărbători legale (T4 împărțit pe zile calendaristice); prioritate față de weekend">🎉 Sărb. h</th>'
        + '<th title="SLE = 2 × ore weekend + ore sărbători legale (fără suprapunere)">SLE</th>'
        + '</tr></thead><tbody>';
      state.employees.forEach(emp => {
        const { st, effExpected, diffStr, rowCls, hoursCls, holCount } = statRowInfo(emp, expected);
        html += '<tr class="' + rowCls + '">'
          + '<td>' + esc(emp.name) + '</td>'
          + '<td>' + (st.counts[1] || '—') + '</td>'
          + '<td>' + (st.counts[2] || '—') + '</td>'
          + '<td>' + (st.counts[3] || '—') + '</td>'
          + '<td>' + (st.counts[4] || '—') + '</td>'
          + '<td>' + (st.co || '—') + '</td>'
          + '<td>' + (st.cm || '—') + '</td>'
          + '<td>' + (st.counts[7] || '—') + '</td>'
          + '<td>' + (st.counts[8] || '—') + '</td>'
          + '<td>' + (st.counts[9] || '—') + '</td>'
          + '<td>' + (st.counts[10] || '—') + '</td>'
          + '<td' + (holCount ? ' style="color:var(--holiday-text);font-weight:700"' : '') + '>' + (holCount || '—') + '</td>'
          + '<td style="color:var(--text-muted)">' + (holidayShiftsYear(emp.id, state.currentYear, state.currentMonth) || '—') + '</td>'
          + '<td class="' + hoursCls + '">' + st.hours + 'h</td>'
          + '<td style="color:var(--text-muted)">' + (effExpected !== null ? effExpected + 'h' : '—') + '</td>'
          + '<td class="' + hoursCls + '">' + diffStr + '</td>'
          + '<td style="color:var(--dedl-stat-night-text);font-weight:700">' + (st.nightHours || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (st.weekendHours || '—') + '</td>'
          + '<td style="color:var(--holiday-text);font-weight:700">' + (st.holidayHours || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-sle-text);font-weight:700">' + (st.sleHours || '—') + '</td>'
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
      const months = new Set();
      emps.forEach(e => { counts[e.id] = new Array(SHIFT_NAMES.length).fill(0); });
      for (const dk in state.schedule) {
        if (+dk.slice(0, 4) !== y) continue;
        const mm = +dk.slice(5, 7);
        if (mm > m) continue;
        months.add(mm);
        const day = state.schedule[dk];
        const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
        const isWeekend = dow === 0 || dow === 6;
        emps.forEach(e => {
          const v = day[String(e.id)];
          if (Number.isInteger(v) && v >= 0 && v < SHIFT_NAMES.length) {
            // Aceleași reguli ca statisticile lunare: CO/CM în weekend nu se numără (se afișează ca L).
            if (isWeekend && (MODE.weekendNoCount ? MODE.weekendNoCount.includes(v) : v >= 5)) return;
            if (v === 4 && isT4ContinuationAt(e.id, dk, v)) return;   // continuarea T4 nu e tură T4 nouă
            counts[e.id][v]++;
          }
        });
      }
      if (!months.size) return '';   // nimic generat în anul afișat: secțiunea nu apare
      const holTitle = 'Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate';
      let html = '<table class="stat-table"><thead><tr>'
        + '<th style="text-align:left">Nume Prenume</th>'
        + '<th title="Tura 1 (06:00–10:00) — total în an">T1+T4</th><th title="Tura 2 (10:00–16:00) — total în an">T2</th>'
        + '<th title="Tura 3 (16:00–22:00) — total în an">T3</th><th title="Tura 4 (22:00–06:00) — total în an">T4</th>'
        + '<th title="Concediu Odihnă — total în an">CO</th><th title="Concediu Medical — total în an">CM</th>'
        + '<th title="Instruire lunară (6h) — total în an">IL</th><th title="Examinare medicală periodică (6h) — total în an">EMP</th>'
        + '<th title="Program de zi 08–14 (6h) — total în an">Z</th><th title="Autorizare anuală (6h) — total în an">A</th>'
        + '<th title="' + holTitle + '">🎉 Sărb. an</th>'
        + '<th title="Ore lucrate efectiv în an, până la sfârșitul lunii afișate">Lucrate an</th>'
        + '<th title="Norma anului până la luna afișată, minus CO/CM (6h pe zi lucrătoare)">Normă an</th>'
        + '<th title="Diferență față de normă, pe an">±</th>'
        + '<th title="Ore de noapte în an din ture">🌙 Noapte an</th>'
        + '<th title="Ore de weekend în an din ture (fără zilele care sunt și sărbătoare legală)">📅 Weekend an</th>'
        + '<th title="Ore de sărbătoare în an din ture (prioritate față de weekend)">🎉 Sărb. h an</th>'
        + '<th title="SLE în an = 2 × ore weekend + ore sărbători legale (fără suprapunere)">SLE an</th>'
        + '</tr></thead><tbody>';
      emps.forEach(emp => {
        const c = counts[emp.id];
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
          + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => '<td>' + (c[i] || '—') + '</td>').join('')
          + '<td' + (hol ? ' style="color:var(--holiday-text);font-weight:700"' : '') + '>' + (hol || '—') + '</td>'
          + '<td class="' + hoursCls + '">' + t.hours + 'h</td>'
          + '<td style="color:var(--text-muted)">' + t.norm + 'h</td>'
          + '<td class="' + hoursCls + '">' + diffStr + '</td>'
          + '<td style="color:var(--dedl-stat-night-text);font-weight:700">' + (sp.night || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (sp.weekend || '—') + '</td>'
          + '<td style="color:var(--holiday-text);font-weight:700">' + (sp.holiday || '—') + '</td>'
          + '<td style="color:var(--dedl-stat-sle-text);font-weight:700">' + ((2 * sp.weekend + sp.holiday) || '—') + '</td>'
          + '</tr>';
      });
      return html + '</tbody></table>';
    }
  },
  // ── export Excel ──
  excel: {
    extraHeaders: [],
    extraWidths: [],
    title: (mn, y) => 'Grafic dispecer — ' + mn + ' ' + y,
    subtitle: org => orgSubtitle(org),
    normLine: (mn, y, expected) => {
      if (expected === null) return mn + ' ' + y + ' — ? h normă/dispecer' + versionSuffix(y, state.currentMonth);
      const norms = [...new Set(state.employees.map(e => MODE.expectedHoursFor(e, y, state.currentMonth)).filter(n => n !== null))];
      const txt = !norms.length ? String(expected)
        : (Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + '–' + Math.max(...norms));
      return mn + ' ' + y + ' — ' + txt + 'h normă/dispecer' + versionSuffix(y, state.currentMonth);
    },
    weekendToL: [5, 6],
    extraCells() { return []; },
    extraTotalHeaders: ['🌙 Noapte', '📅 Weekend', '🎉 Sărb. h', 'SLE'],
    extraTotalCells(emp, st) {
      return [
        { value: st.nightHours || 0, fg: '2C3E50', bg: 'EAF0F6' },
        { value: st.weekendHours || 0, fg: '4A2C2C', bg: 'F7EDED' },
        { value: st.holidayHours || 0, fg: '8A6510', bg: 'FDF3D0' },
        { value: st.sleHours || 0, fg: '5B2C6F', bg: 'F4ECF7' }
      ];
    },
    dayText: (emp, dk, sv) => shiftLabel(sv) + (sv !== 4 && prevDayIsT4(emp.id, dk) ? '\nT4' : ''),
    cellNote: (emp, dk) => receivesT4FromPrevDay(emp.id, dk) ? T4_SPILL_TIP : '',   // comentariu pe celulă, ca sfatul din pagină
    legend: [['T1+T4  06-10 + 22-06 (12h)', 'D6EAF8', '1A5276'], ['T2  10-16 (6h)', 'FDEBD0', '935116'], ['T3  16-22 (6h)', 'AED6F1', '154360'],
             ['T4  22-06 (8h manual / continuare)', 'FAD7A0', '7E4D0E'], ['CO  Concediu', 'E8D5F5', '6C3483'], ['CM  Medical', 'E8E8E8', '555555'],
             ['IL  Instruire lunară', 'F0F4F8', '2C3E50'], ['EMP  Exam. medicală', 'D5F5E3', '1A7A3A'], ['Z  Program zi 08-14', 'FFF3B0', '7D6608'],
             ['A  Autorizare anuală', 'FADBD8', '922B21'], ['L  Liber', 'F0F0F0', '666666']],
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
      return 'Grafic dispecer' + (orgOn(org, 'formatia') && org.formatia ? ' — ' + org.formatia : '') + (org.entitate ? ' - ' + org.entitate : '');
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
  helpMode: 'disp',                // modul de manual deschis implicit (cheia din MANUALS),
  // ── markup specific modului (inserat în șablonul din js/shell.js) ──
  shell: {
    titleLine: `      <span>Grafic dispecer — <span id="month-title"></span></span>`,
    controlsAndAddModal: `      <span style="font-size:11px;font-weight:600;color:var(--text-muted);padding:4px 10px;border-radius:6px;background:var(--ctrl-bg)" data-tooltip="Acoperirea celor 4 ture (24h) este asigurată automat prin rotația T3→T2→T1+T4→liber.">🔁 Acoperire 24h automată — T1+T4 (06–10 și 22–06), T2 (10–16), T3 (16–22)</span>
      <span style="flex:1"></span>
        <button class="btn btn-primary btn-sm" data-action="start-generation" data-tooltip="Pornește generarea graficului pentru luna și anul selectate">▶ Generare</button>
        <button class="btn btn-primary btn-sm" data-action="generate-six-months" data-tooltip="Completează semestrul I (ianuarie–iunie), apoi semestrul II (iulie–decembrie); lunile deja complete rămân neatinse, echilibrarea continuă din ianuarie">▶▶ 6 luni</button>
        <button class="btn btn-outline btn-sm" id="btn-prev-day" data-action="prev-day" style="display:none" data-tooltip="Întoarce cu o zi înapoi, pentru a regenera ultima zi dacă rezultatul nu e satisfăcător">←</button>
        <button class="btn btn-outline btn-sm" id="btn-next-day" data-action="generate-next-day" style="display:none" data-tooltip="Generează doar ziua curentă și avansează — verificare pas cu pas">Ziua →</button>
        <button class="btn btn-success btn-sm" id="btn-generate-all" data-action="generate-all" style="display:none" data-tooltip="Generează dintr-odată toate zilele rămase din lună">Generare totală →</button>
        <button class="btn btn-warning btn-sm" data-action="clear-schedule" data-tooltip="Șterge turele generate pentru luna curentă; CO, CM, IL, EMP, Z și A introduse se păstrează (dispecerii rămân)">✕ Curăță</button>
        <button class="btn btn-success btn-sm" id="add-emp-btn" data-action="open-add-employee" data-tooltip="Adaugă un dispecer nou">+ Dispecer</button>
    </div>
  </div>

  <!-- Modal adăugare dispecer -->
      <div id="add-emp-modal" class="modal-overlay" style="display:none" data-action="backdrop-add-employee">
    <div class="modal-content">
      <h3>Adaugă dispecer</h3>
      <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume<input type="text" id="new-emp" placeholder="Nume dispecer" data-keydown="add-employee-key"></label>
      <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
        <select id="new-emp-easter"><option value="orthodox">Ortodox</option><option value="catholic">Catolic</option></select>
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
    leaveInstOption: `          <option value="7">IL — Instruire lunară</option>
          <option value="8">EMP — Examinare medicală periodică</option>
          <option value="9">Z — Program de zi 08–14</option>
          <option value="10">A — Autorizare anuală</option>`,
    editModalBody: `    <h3>Editează dispecer</h3>
    <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume: <input type="text" id="modal-emp-name"></label>
    <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște:
      <select id="modal-emp-easter"><option value="orthodox">Ortodox</option><option value="catholic">Catolic</option></select>
    </label>
    <div id="leave-interval-section" style="margin-bottom:12px">
      <div data-tooltip="Setează CO sau CM pentru toate zilele din interval dintr-o dată, în loc să dai click pe fiecare celulă. Suprascrie orice era setat înainte în acele zile." style="font-size:13px;font-weight:600;margin-bottom:6px;color:var(--heading);cursor:help;display:inline-block">🏖️ CO / CM pe interval: ℹ️</div>`
  }
};

export const CHANGELOG = {
  'V2026.12.21': {
    title: 'Corecturi după audit: navigare, Excel, statistici și accesibilitate',
    items: [
      { icon: '🧭', text: 'Navigarea „Ziua → / ← Ziua N”: după completare, „← Ziua 31” regenerează ultima zi, iar pasul înainte revine la ziua următoare; mesajul inițial indică butoanele reale.' },
      { icon: '📊', text: 'Excel: coloana „Normă” folosește norma efectivă (scăzută cu CO/CM), la fel ca statisticile; tabelul anual exclude CO/CM din weekend ca statistica lunară; totalul anual corect la început de an.' },
      { icon: '🛠️', text: 'Redistribuirea automată nu mai creează al doilea T4 când există un T4 autonom fixat; cache-urile se resetează la editarea angajatului; concediile snapshotate (genCOCM) sunt validate și curățate la ștergerea angajatului/import.' },
      { icon: '♿', text: 'Concediul pe interval cere confirmare când înlocuiește ture fixate/T1+T4; „Curăță” dă mesaj corect când nu are ce șterge; tooltipuri pe celule (T4, CO/CM ascuns în weekend, 📌), etichete accesibile și statistici vizibile la print.' }
    ]
  },
  'V2026.12.20': {
    title: 'T1+T4 pune automat T4 în ziua următoare; reparații T4',
    items: [
      { icon: '🔗', text: 'T1+T4 (valoarea 1) pune automat T4 (valoarea 4) în ziua următoare, ca marcaj de continuare care ocupă ziua; la ștergerea/schimbarea T1+T4 se șterge automat și T4 din ziua următoare (inclusiv pinul).' },
      { icon: '🧮', text: 'T4 de continuare (4 după 1) nu adaugă ore proprii — doar cele 6h din spill-ul de ieri — și nu se numără ca tură T4 nouă sau la acoperirea slotului T4; T4 ales manual fără T1+T4 ieri rămâne T4 autonom de 8h (2h azi + 6h mâine).' },
      { icon: '🛠️', text: 'Tabelul se re-randează imediat după editare (marcajul T4 nu mai rămâne agățat); redistribuirea automată nu mai atinge T4 (nu-l mai suprascrie cu T3); „Curăță” și concediul pe interval păstrează perechea T1+T4–T4 și curăță continuările orfane.' }
    ]
  },
  'V2026.12.19': {
    title: 'Fairness DED pe sărbători, weekend și T1+T4',
    items: [
      { icon: '⚖️', text: 'Acoperirea rămâne prioritatea absolută; echitatea se aplică apoi pe praguri ponderate: sărbători legale (12h) → weekend (12h) → număr T1+T4 → ore totale (24h), cu o poartă de toleranță pe orele totale care împiedică un criteriu rar să suprasolicite pe cineva.' },
      { icon: '🎉', text: 'Orele sunt cele efectiv lucrate pe zile calendaristice: T1+T4 dă 6h în ziua de start + 6h a doua zi, T4 singur 2h + 6h, iar sărbătoarea legală are prioritate față de weekend (fără dublare).' },
      { icon: '🛡️', text: 'Regula weekendului liber legat rămâne preferință la începerea blocurilor; redistribuirea automată după CO/CM folosește aceleași criterii de fairness după acoperire.' }
    ]
  },
  'V2026.12.18': {
    title: 'Din Z nu se poate trece în T3',
    items: [
      { icon: '🚫', text: 'Dacă un dispecer are Z într-o zi, nu mai poate primi T3 în ziua următoare — blocat atât la generarea automată, cât și la editare manuală (inclusiv pe interval).' },
      { icon: '✅', text: 'Invers rămâne permis: T3 într-o zi → Z a doua zi.' }
    ]
  },
  'V2026.12.17': {
    title: 'Generarea pe 6 luni nu mai blochează browserul',
    items: [
      { icon: '⚡', text: 'Statisticile cumulative din generare (ore, weekend/sărbători, ture) se calculează incremental, nu prin rescanarea întregului grafic la fiecare zi și candidat.' },
      { icon: '💾', text: 'În timpul generării pe 6 luni se salvează o dată pe lună, nu la fiecare zi; snapshot-urile auto sunt aliniate cu DEDL.' },
      { icon: '⏳', text: 'Butonul „6 luni" generează pe bucăți mici, cu mesaj de progres, și cedează controlul browserului între bucăți — pagina rămâne responsivă.' }
    ]
  },
  'V2026.12.16': {
    title: 'Ore defalcate fără suprapunere: weekendul care e și sărbătoare intră la Sărb. h',
    items: [
      { icon: '🧮', text: 'Orele sunt unice: fiecare oră lucrată intră o singură dată în defalcare. Dacă ziua este sărbătoare legală, intră la Sărb. h (chiar dacă e și sâmbătă/duminică); altfel, dacă e weekend, intră la Weekend.' },
      { icon: '📊', text: 'SLE = 2 × Weekend + Sărb. h, fără dublarea sau triplarea orelor; turele („Sărb.” / „Sărb. an”) rămân numărate separat.' }
    ]
  },
  'V2026.12.15': {
    title: 'Sărbătoare legală în weekend (înlocuit în V2026.12.16)',
    items: [
      { icon: '🎉', text: 'Varianta cu orele în ambele coloane a fost înlocuită în V2026.12.16 cu defalcarea fără suprapunere (prioritate sărbătoarea).' }
    ]
  },
  'V2026.12.14': {
    title: 'Pontaj special: orele de noapte, weekend și sărbători legale',
    items: [
      { icon: '🌙', text: 'Turele care trec de miezul nopții se împart pe zile calendaristice: T1+T4 dă 6h în ziua de start (4h T1 + 2h T4) + 6h a doua zi, iar T4 singur 2h + 6h.' },
      { icon: '🎉', text: 'Orele lucrate efectiv în sărbători legale apar acum în statistici, carduri și Excel (SL), împreună cu orele de weekend, noapte și SLE; orele sunt defalcate fără suprapunere.' },
      { icon: '📊', text: 'Coloanele „Sărb.” și „Sărb. an” rămân numărul de ture din sărbători; orele din „Sărb. h” sunt orele efectiv lucrate, nu ture × 6.' }
    ]
  },
  'V2026.12.13': {
    title: 'Teme selectabile pentru interfață',
    items: [
      { icon: '🎨', text: 'Selectorul Temă din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea Automat, care urmează setarea sistemului.' },
      { icon: '💾', text: 'Alegerea se salvează în browser și se păstrează între pagini; la print se folosește mereu tema deschisă, iar exportul Excel rămâne independent de tema interfeței.' }
    ]
  },
  'V2026.12.12': {
    title: 'Statistici, Excel și print',
    items: [
      { icon: '📊', text: 'Coloana „Nume Prenume” din tabelele de statistici nu mai este trunchiată; pe ecrane mici tabelele se pot derula orizontal.' },
      { icon: '📐', text: 'Exportul Excel are chenare fine între celule, iar logo-ul păstrează raportul original (nu mai este turtit).' },
      { icon: '🖨️', text: 'Printul/PDF folosește un font explicit pentru iconițele emoji și păstrează fundalurile pastilelor; iconițele din Excel au font dedicat.' }
    ]
  },
  'V2026.12.11': {
    title: 'Reguli consecvente, normă și securitate',
    items: [
      { icon: '🧮', text: 'IL/EMP/Z/A sunt numărate consecvent ca zile lucrate în seria de maximum 4 zile (generator și raport).' },
      { icon: '🎉', text: 'Sărbătorile lunii și cele pe an folosesc același criteriu; echitatea pe weekend/sărbători respectă calendarul Paște al fiecărui angajat.' },
      { icon: '📅', text: 'CO/CM pe o sărbătoare legală nu mai scade norma de două ori.' },
      { icon: '🛡️', text: 'Importurile din alte module sunt respinse; câmpurile nesigure și valorile invalide sunt curățate; exportul de lună conține modulul.' },
      { icon: '💾', text: 'IndexedDB rămâne copie de siguranță: nu mai suprascrie o stare validă din localStorage.' }
    ]
  },
  'V2026.12.10': {
    title: 'Procent real pe carduri',
    items: [
      { icon: '📈', text: 'Cardurile afișează procentul real față de normă și când orele depășesc norma (ex. 154%), nu îl mai blochează la 100%.' }
    ]
  },
  'V2026.12.9': {
    title: 'Versionarea graficului',
    items: [
      { icon: '🗂️', text: 'Buton „Versiuni”: salvezi estimativ sau final, vezi istoricul pe lună, restaurezi și compari cu starea curentă.' },
      { icon: '🔒', text: 'Finalul publicat rămâne păstrat; modificările ulterioare apar ca „modificat” și pot fi publicate ca revizie.' },
      { icon: '💾', text: 'Snapshot automat înainte de generare, „Curăță”, import, restaurare și ștergere angajat. Se păstrează ultimele 8 auto în total; finalurile nu se șterg automat.' },
      { icon: '✏️', text: 'Versiunile pot fi redenumite și li se pot adăuga observații, inclusiv după ce au fost publicate ca final.' },
      { icon: '📊', text: 'Excel și exportul de lună includ versiunea curentă: Estimativ sau Final vN.' }
    ]
  },
  'V2026.12.8': {
    title: 'Legendă pe coloane, manual în pagină nouă, Excel aranjat',
    items: [
      { icon: '🏷️', text: 'Legenda este acum pe coloane (Ture / Absențe / Zile libere) și se poate plia/desfășura, la fel ca în DEDL.' },
      { icon: '📖', text: 'Manualul are o fereastră mai lată și un buton „Deschide în pagină nouă” (manual.html), cu toate modulele și filele.' },
      { icon: '📊', text: 'În Excel legenda este grupată pe coloane, cu titluri colorate și spațiu între grupe; zilele libere au rândul lor separat.' },
      { icon: '🔽', text: 'În selectorul „Modul”, opțiunea Dispecer apare ca „Dispecer DED” (doar în pagini).' },
      { icon: '📏', text: 'Coloanele de zi se adaptează după lățimea ecranului (țintă 1600px), ca să nu mai apară scrollbar orizontal.' },
      { icon: '📐', text: 'T1+T4 este afișat compact ca „T1+4” în celule și în Excel, iar marcajul T4 de după noapte este suprapus în colț; am eliminat și scrollbar-ul cauzat de coloana sticky.' }
    ]
  },
  'V2026.12.7': {
    title: 'Sărbători editabile + Calendar Paște per angajat',
    items: [
      { icon: '🎉', text: 'Butonul „Sărbători” deschide pagina comună de setări: dezactivezi zile de bază, adaugi/editezi zile libere noi și resetezi anul; setările se aplică tuturor modulelor.' },
      { icon: '⛪', text: 'Fiecare dispecer are „Calendar Paște” (Ortodox/Catolic); zilele mobile de Paște, norma și statisticile de sărbători se calculează după calendarul lui.' },
      { icon: '🗓️', text: 'Coloanele marchează uniunea calendarelor, iar zilele doar catolice apar cu „(catolic)”.' }
    ]
  },
  'V2026.12.6': {
    title: 'Lunile parțiale, completate doar în zilele lipsă',
    items: [
      { icon: '🧩', text: 'Butonul „6 luni" completează acum doar zilele lipsă dintr-o lună deja începută; restul zilelor rămân neatinse. Ziua incompletă se regenerează integral, cu fixările 📌 și CO/CM păstrate.' }
    ]
  },
  'V2026.12.5': {
    title: 'Înghețare robustă la angajați noi',
    items: [
      { icon: '🧊', text: 'Dacă adaugi un dispecer după ce semestrul e generat, lunile deja încheiate rămân neatinse. Noul dispecer apare doar în lunile generate de acum înainte (sau după „Curăță" + „Generare" pe luna dorită).' },
      { icon: 'ℹ️', text: 'Când o lună e doar pe jumătate generată, confirmarea spune explicit că se completează de la prima zi lipsă și că restul lunii se regenerează.' }
    ]
  },
  'V2026.12.4': {
    title: '6 luni pe semestre calendaristice',
    items: [
      { icon: '▶▶', text: 'Butonul „6 luni" completează întâi semestrul I (ianuarie–iunie), apoi semestrul II (iulie–decembrie), indiferent de luna afișată; nu mai pornește de la luna curentă.' },
      { icon: '🧊', text: 'Lunile deja complete rămân neatinse: în martie, ianuarie și februarie nu se mai schimbă. Modificările într-o lună completă se fac manual sau cu „Curăță" + „Generare" pe luna respectivă.' },
      { icon: '⚖️', text: 'Echilibrarea continuă din ianuarie (ore + weekenduri/sărbători), deci semestrul II îi recuperează pe cei dezavantajați în primul semestru.' }
    ]
  },
  'V2026.12.3': {
    title: 'Avertismente pentru odihnă',
    items: [
      { icon: '⚠️', text: 'Sub tabel apare acum și avertismentul „Odihnă sub 11h între ture”, cu ziua, dispecerul, turele și orele — inclusiv când perechea vine dintr-o tură fixată manual (marcată „fixat manual”).' }
    ]
  },
  'V2026.12.2': {
    title: 'Ture fixate manual',
    items: [
      { icon: '📌', text: 'O tură aleasă manual rămâne fixată și se păstrează la „Generare” și „Curăță”, ca CO/CM. Marcajul 📌 din colțul celulei arată că e fixată; schimbi în L ca să o deblochezi.' },
      { icon: '🛡️', text: 'La fixare, aplicația verifică un singur dispecer pe tură, odihna de 11h, max. 4 zile la rând și restul blocului T3→T2→T1+T4; dacă ceva se încalcă, îți arată exact ce și cere confirmarea.' }
    ]
  },
  'V2026.12.1': {
    title: 'Statistici pe an, în tabel',
    items: [
      { icon: '📊', text: 'Sub „Statistici ture” apare acum și tabelul „Statistici ture — anul …”: aceleași coloane (T1+T4, T2, T3, T4, CO, CM, IL, EMP, Z, A, sărbători, ore, normă, diferență), dar însumate de la 1 ianuarie până la luna afișată.' },
      { icon: '🧮', text: 'Totalul pe an folosește doar lunile generate, iar norma anului scade automat CO/CM — ca să vezi dintr-o privire cum stă fiecare dispecer pe anul în curs.' }
    ]
  },
  'V2026.10.18': {
    title: 'Manual mai clar',
    items: [
      { icon: '📖', text: 'Manualul spune explicit că setările de organizație sunt ținute separat pentru Dispecer și Exploatare — ce setezi într-una nu apare în cealaltă.' },
      { icon: '➕', text: 'Manualul arată de la ce pornești: la prima utilizare ai deja un dispecer-exemplu, pe care îl poți redenumi sau șterge.' }
    ]
  },
  'V2026.10.17': {
    title: 'Pornire mai curată',
    items: [
      { icon: '🧹', text: 'Dacă datele salvate sunt deteriorate, aplicația pornește de la zero — fără un „Dispecer 1" inventat peste datele pierdute. Datele vechi rămân păstrate într-o copie de siguranță.' },
      { icon: '➕', text: 'La prima instalare primești în continuare un dispecer-exemplu, ca să vezi imediat cum arată graficul.' }
    ]
  },
  'V2026.10.16': {
    title: 'Organizația, separată pe fiecare mod',
    items: [
      { icon: '🏢', text: 'Setările de organizație (formația, semnăturile, entitatea) sunt ținute separat pentru Exploatare și Dispecer: ce setezi într-o aplicație nu apare în cealaltă' },
      { icon: '🧱', text: 'Codul comun pentru organizație (titlu, subtitlu, semnături, modal, salvare) stă acum într-un singur loc; fiecare mod păstrează doar câmpurile și textele lui — ce se vede rămâne neschimbat' }
    ]
  },
  'V2026.10.15': {
    title: 'Tastatură, modale și salvare mai rară',
    items: [
      { icon: '⌨️', text: 'Modalele se închid cu Escape și au rol de dialog (pentru cititoarele de ecran); numele unui dispecer se poate deschide din tastatură cu Enter sau Spațiu, nu doar cu mouse-ul' },
      { icon: '💾', text: 'Salvarea care însoțea fiecare redesărire se face acum o dată la 300 ms; acțiunile care schimbă date (adăugare, ștergere, generare, import) salvează în continuare imediat, iar la închiderea filei se scrie tot ce era în coadă' },
      { icon: '⚡', text: 'Statisticile fiecărui dispecer se calculează o singură dată pe redesărire, nu de trei ori (tabel, carduri, statistici)' }
    ]
  },
  'V2026.10.14': {
    title: 'Fișiere importate: verificate',
    items: [
      { icon: '🛡️', text: 'Angajații dintr-un fișier importat sunt validați: un id care nu e număr întreg (sau un nume care nu e text) putea rupe pagina și chiar executa cod la hover/click — acum se normalizează' },
      { icon: '✅', text: 'Turele din fișier sunt verificate: valorile care nu există („abc", 99, -5) se ignoră, iar mesajul spune câte au fost aruncate — înainte apăreau celule goale și ore 0, fără explicație' },
      { icon: '⚠️', text: 'Importul unei luni care are deja zile în grafic cere confirmare — înainte înlocuia luna definitiv, fără întrebare și fără posibilitatea de undo' }
    ]
  },
  'V2026.10.13': {
    title: 'Norma = zile lucrătoare × 6h',
    items: [
      { icon: '📏', text: 'Norma lunară se calculează acum ca pentru un dispecer în ture: zile lucrătoare (luni–vineri, fără sărbătorile legale) × 6h. Octombrie 2026 (22 zile) = 132h, ianuarie (18 zile, 5 sărbători) = 108h, anul 2026 = 1500h' },
      { icon: '🧮', text: 'CO/CM reduc norma cu 6h pe zi lucrătoare, iar coloana CO/CM arată aceleași ore — înainte se folosea media de 24h împărțită la numărul de dispeceri' },
      { icon: '📊', text: 'Se vede acum cât acoperă graficul din normă: cu 7 dispeceri orele programate ajung la ~82–85% (1250h din 1500h), cu 6 la ~100%, cu 5 peste normă' },
      { icon: '📅', text: 'Pe fiecare card apare și situația pe an: ore de la 1 ianuarie până la luna afișată, față de norma acelorași luni minus CO/CM luat (6h pe zi). Cu 20 de zile de CO legal norma anului scade de la 1500h la 1380h, iar graficul ajunge la ~88–92%' }
    ]
  },
  'V2026.10.12': {
    title: 'Zi liberă după tura de noapte',
    items: [
      { icon: '🛌', text: 'După T1+T4, dimineața 00:00–06:00 a zilei următoare nu mai e tratată ca „zi liberă”: nu se mai începe un bloc nou imediat după ea, așa că nimeni nu mai ajunge să lucreze 5–24 de zile la rând (regula e maximum 4)' },
      { icon: '⚖️', text: 'Orele se împart mai uniform, ca efect secundar: la 5 dispeceri diferența dintre cel mai încărcat și cel mai puțin încărcat a scăzut de la 48h la 6h pe lună și de la 30h la 6h pe an; la 7 dispeceri, de la 72h la 48h pe an' },
      { icon: '🚨', text: 'Când nu sunt 5 dispeceri disponibili (efectiv mic sau concedii suprapuse), acoperirea 24h rămâne prioritară — sub tabel apare o notă care spune cine a lucrat mai mult de 4 zile la rând și de ce' }
    ]
  },
  'V2026.10.11': {
    title: 'Coloana cu nume nu mai dispare pe ecrane mici',
    items: [
      { icon: '🖥️', text: 'Coloana cu numele dispecerilor se comprima la lățime 0 sub ~1700px (laptop, zoom >100%) și numele se revărsau peste coloana următoare; acum are lățime fixă, iar tabelul face scroll orizontal' }
    ]
  },
  'V2026.10.10': {
    title: 'IL/EMP/Z/A, weekend liber, generare 6 luni',
    items: [
      { icon: '🗓️', text: 'Zile noi în dropdown: IL (instruire lunară), EMP (examinare medicală periodică), Z (program de zi 08–14) și A (autorizare anuală) — fiecare contează 6h lucrate, nu acoperă ture și se păstrează la regenerare' },
      { icon: '🏷️', text: 'Tura T1 devine T1+T4: aceeași persoană face T1 (06–10) și T4 (22–06) în aceeași zi; blocul devine T3→T2→T1+T4 (3 zile), cu 3 dispeceri pe zi' },
      { icon: '🛌', text: 'Pe cât posibil, fiecare dispecer are cel puțin un weekend liber legat (sâmbătă + duminică) pe lună; dacă nu se poate (concedii, acoperire), apare avertisment sub tabel' },
      { icon: '🌙', text: 'T4 (22–06) se împarte pe zile calendaristice: 2h în ziua de start și 6h în ziua următoare (ziua de după T4 arată „T4” sub celulă, cu explicație la hover), cu trecere corectă peste granița dintre luni; T1+T4 = 6h în ziua de start + 6h a doua zi' },
      { icon: '▶▶', text: 'Buton nou „6 luni": generează dintr-odată 6 luni, începând cu luna afișată (lunile deja generate se păstrează)' }
    ]
  },
  'V2026.10.9': {
    title: 'Cod modular',
    items: [
      { icon: '🧱', text: 'Cod reorganizat (nucleu comun + fișier pe mod); fără schimbări de comportament — adăugarea unui mod nou devine mult mai simplă' },
      { icon: '🔒', text: 'Exploatarea refuză acum fișierele exportate din Dispecer (și invers)' }
    ]
  },
  'V2026.10.8': {
    title: 'Distribuție echitabilă, setări editabile, manual în două moduri',
    items: [
      { icon: '⚖️', text: 'Cine începe un bloc T3→T2→T1→T4 se alege echitabil (ore în an, apoi weekenduri și sărbători) — nu mai lucrează nimeni mereu aceleași zile ale săptămânii; la 7 dispeceri weekendurile au ajuns de la 0–104 la ~60 pentru fiecare' },
      { icon: '🔁', text: 'Mai puține zile cu ture neacoperite la concedii suprapuse (redistribuire pe blocuri)' },
      { icon: '✏️', text: 'Setări organizație: denumirile câmpurilor sunt editabile, fiecare câmp are bifă activ/inactiv, plus câmpul Entitate' },
      { icon: '📖', text: 'Manualul are două moduri: „Mod Electricieni (Exploatare)” și „Mod Dispecer”' }
    ]
  },
  'V2026.10.6': {
    title: 'Cel mult un dispecer pe tură + redistribuire la concedii',
    items: [
      { icon: '1️⃣', text: 'În fiecare zi, fiecare tură (T1–T4) are cel mult un dispecer — cu mai mult de 5 dispeceri, cei în plus au zile libere, nu dublează o tură' },
      { icon: '🧮', text: 'Norma lunară se calculează acum la 24h împărțite la numărul de dispeceri (minim 5); CO/CM reduc norma la fel' },
      { icon: '🔁', text: 'Când CO/CM lasă o tură neacoperită, aplicația caută lanțuri de mutări (cu 11h odihnă și max. 4 zile la rând) și ține orele din an cât mai uniforme' },
      { icon: '⚠️', text: 'Avertisment sub tabel pentru ture neacoperite și pentru ture cu mai mulți dispeceri introduse manual' },
      { icon: '🧹', text: 'Datele salvate mai vechi sunt curățate automat de câmpurile rămase din Exploatare' }
    ]
  },
  'V2026.10.4': {
    title: 'Sărbători legale: decizi tu',
    items: [
      { icon: '🧹', text: 'Scoasă raționalizarea/echilibrarea automată din sărbători (și comutatorul ei) — graficul rămâne exact pe ciclul fix' },
      { icon: '🎉', text: 'Pe carduri apare acum câte ture de sărbătoare legală a lucrat fiecare, în lună și în an, ca să poți decide manual' }
    ]
  },
  'V2026.10.3': {
    title: 'Sărbători legale: raționalizare și echilibrare',
    items: [
      { icon: '🎉', text: 'În sărbătorile legale lucrează doar minimul necesar (câte unul pe tură); ceilalți dispeceri au zi liberă' },
      { icon: '⚖️', text: 'Cine lucrează în sărbători se alege automat după orele acumulate în an (report între luni), ca orele să fie cât mai uniforme între dispeceri' },
      { icon: '🎚️', text: 'Comutator „Raționalizare sărbători” în bara de sus: activ = minim de personal în sărbători, oprit = ore perfect egale (toți lucrează după ciclu)' },
      { icon: '📊', text: 'Coloană nouă „Sărb. an” în Statistici; antetul „Dispeceri — N dispeceri” a fost scos din tabel și din Excel' }
    ]
  },
  'V2026.10.2': {
    title: 'Curățenie și corecturi Dispecer',
    items: [
      { icon: '🧹', text: 'Eliminate din aplicație restul funcțiilor din Exploatare (echipaje, Urban/Rural, analiză moduri) — fișier mai mic și mai simplu' },
      { icon: '🏷️', text: 'Titlul paginii și previzualizările de link spun acum „Grafic dispecer”; coloana „Funcția” (mereu „Electrician”) a dispărut din tabel' },
      { icon: '🔁', text: 'Redistribuire automată când CO/CM lasă o tură neacoperită (cu 11h odihnă și max. 4 zile la rând); ce rămâne gol apare ca avertisment sub tabel' },
      { icon: '🛡️', text: 'Fișierele exportate din aplicația Exploatare sunt refuzate la import, ca să nu strice graficul dispecerilor' },
      { icon: '🔢', text: 'Orele de CO/CM se afișează corect rotunjite (ex. 14,4h) și la fel în tabel, în Excel și după modificarea unei celule' }
    ]
  },
  'V2026.10.1': {
    title: 'Aplicația Dispecer',
    items: [
      { icon: '🆕', text: 'Aplicație nouă, separată, pentru graficul dispecerilor — ture de 4/6/6/8 ore (T1, T2, T3, T4)' },
      { icon: '🔄', text: 'Generare automată pe ciclul T3→T2→T1→T4→liber, cu acoperire 24h' },
      { icon: '🔗', text: 'Selector de modul în antet (Exploatare / Dispecer)' }
    ]
  }
};

// ── Ture (Dispecer) ──────────────────────────────────────────────────────
export const SHIFT_NAMES = ['L', 'T1+T4', 'T2', 'T3', 'T4', 'CO', 'CM', 'IL', 'EMP', 'Z', 'A'];

// T1+T4 = T1 (06–10, 4h) + T4 (22–06, 8h) în aceeași zi de start = 12h. T4 singur (valoarea 4) = 8h manual.
// Varianta B: T1+T4 (1) pune automat T4 (4) în ziua următoare ca marcaj de continuare (ocupă ziua);
// un 4 imediat după 1 este continuarea T4-ului de ieri (0h proprii azi, doar cele 6h din spill-ul de ieri),
// iar un 4 fără 1 în ziua anterioară rămâne T4 manual autonom (2h azi + 6h mâine).
// IL/EMP/Z/A (manuale) = 6h lucrate fiecare și NU acoperă nicio tură T1–T4.
export const SHIFT_HOURS = [0, 12, 6, 6, 8, 0, 0, 6, 6, 6, 6];

// T4 (22:00–06:00), inclusiv cel din T1+T4, se împarte pe zile calendaristice: 2h în ziua de start, 6h în ziua
// următoare (inclusiv când ziua de start e ultima din lună — cele 6h cad în prima zi a lunii următoare).
// Deci T1+T4 = 6h în ziua de start (4h T1 + 2h T4) + 6h în ziua următoare.
export const T4_SPILL_H = 6;

export const T4_SPILL_TIP = 'Continuarea turei T4 începute ieri la 22:00 (00:00–06:00): 6h lucrate în această zi';

export const hasT4 = v => v === 1 || v === 4;   // valoare cu componentă T4 (T1+T4 sau T4)

function nextDateKeyOf(dk) {
  const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
  return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function valueOn(empId, dk) {
  return (state.schedule[dk] || {})[String(empId)] || 0;
}

// T4 (valoarea 4) este „de continuare” dacă ziua anterioară are T1+T4 (valoarea 1).
function isT4ContinuationAt(empId, dk, v) {
  if (v !== 4) return false;
  return valueOn(empId, prevDateKeyOf(dk)) === 1;
}

function isT4Continuation(empId, dk) {
  return isT4ContinuationAt(empId, dk, valueOn(empId, dk));
}

// Valoarea de pe dk lasă 6h în ziua următoare (T1+T4 sau T4 autonom, nu continuarea).
function spillsIntoTomorrowAt(empId, dk, v) {
  if (v === 1) return true;
  if (v === 4) return !isT4ContinuationAt(empId, dk, v);
  return false;
}

function spillsIntoTomorrow(empId, dk) {
  return spillsIntoTomorrowAt(empId, dk, valueOn(empId, dk));
}

// Ziua dk primește 6h din T4-ul început ieri (T1+T4 sau T4 autonom de ieri, nu continuarea de ieri).
function receivesT4FromPrevDay(empId, dk) {
  const pk = prevDateKeyOf(dk);
  const pv = valueOn(empId, pk);
  if (pv === 1) return true;
  if (pv === 4) return valueOn(empId, prevDateKeyOf(pk)) !== 1;
  return false;
}

export function prevDayIsT4(empId, dk) {
  return receivesT4FromPrevDay(empId, dk);
}

// Ore lunare (y, m) ale unui dispecer: T4 de pe ultima zi a lunii dă doar 2h în această lună (cele 6h cad
// în luna următoare), iar un T4 început în ultima zi a lunii precedente aduce 6h în prima zi de acum.
// Marcajele de continuare (4 după 1) nu adaugă ore proprii: se scad cele 8h din SHIFT_HOURS[4].
export function t4SplitAdjust(empId, y, m, hours) {
  const at = (yy, mm, dd) => (state.schedule[dateKey(yy, mm, dd)] || {})[String(empId)] || 0;
  const dim = daysInMonth(y, m);
  const prev = new Date(y, m - 2, 1), pdim = daysInMonth(prev.getFullYear(), prev.getMonth() + 1);
  let adj = 0;
  const monthPrefix = y + '-' + pad(m) + '-';
  for (const dk in state.schedule) {
    if (!dk.startsWith(monthPrefix)) continue;
    const v = state.schedule[dk][String(empId)] || 0;
    if (v === 4 && isT4ContinuationAt(empId, dk, v)) adj -= SHIFT_HOURS[4];
  }
  const lastDk = dateKey(y, m, dim);
  if (spillsIntoTomorrowAt(empId, lastDk, at(y, m, dim))) adj -= T4_SPILL_H;
  const prevLastDk = dateKey(prev.getFullYear(), prev.getMonth() + 1, pdim);
  if (spillsIntoTomorrowAt(empId, prevLastDk, at(prev.getFullYear(), prev.getMonth() + 1, pdim))) adj += T4_SPILL_H;
  return hours + adj;
}

// ── Pontaj special (noapte / weekend / sărbători) — pe zile calendaristice ──────────────
function prevDateKeyOf(dk) {
  const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) - 1);
  return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function isWeekendKey(dk) {
  const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
  return dow === 0 || dow === 6;
}

// Orele efectiv lucrate într-o zi calendaristică (fără CO/CM): T1+T4 (12h) se împart
// 6h în ziua de start (4h T1 + 2h T4 22–24) + 6h a doua zi (00–06); T4 singur 2h + 6h;
// continuarea T4 (4 după 1) are 0h proprii și doar 6h din spill-ul de ieri.
// Restul turelor și activităților manuale de 6h intră cu orele lor reale în ziua proprie.
function workedHoursForValue(empId, dk, v) {
  let h = 0;
  if (v === 1) h += 6;           // T1+T4: 4h T1 + 2h T4 (22:00–24:00)
  else if (v === 4) { if (!isT4ContinuationAt(empId, dk, v)) h += 2; }   // T4 autonom: 22:00–24:00
  else if (v === 2 || v === 3 || v === 7 || v === 8 || v === 9 || v === 10) h += 6;
  if (receivesT4FromPrevDay(empId, dk)) h += 6;         // 00:00–06:00 din T4 început ieri
  return h;
}

function workedHoursOnDay(empId, dk) {
  const v = (state.schedule[dk] || {})[String(empId)] || 0;
  return workedHoursForValue(empId, dk, v);
}

function nightHoursOnDay(empId, dk) {
  let h = 0;
  const v = (state.schedule[dk] || {})[String(empId)] || 0;
  if (v === 1 || (v === 4 && !isT4ContinuationAt(empId, dk, v))) h += 2;   // 22:00–24:00
  if (receivesT4FromPrevDay(empId, dk)) h += 6;        // 00:00–06:00
  return h;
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

// Norma întregului an afișat (12 luni × zile lucrătoare × 6h) — 1500h pentru 2026.
// Memorată pe an: se cere pentru fiecare card la fiecare desenare, iar workingDays() nu e gratis.
export function ytdNormYear(emp) {
  let t = 0;
  for (let m = 1; m <= 12; m++) t += MODE.expectedHoursFor(emp, state.currentYear, m) || 0;
  return t;
}

// Situația pe an, de la PRIMA lună generată din an până la sfârșitul lunii afișate: ore lucrate + norma
// aceleiași perioade, minus CO/CM luat (6h pe zi lucrătoare). E cifra care răspunde la „cât mai are de
// lucrat anul ăsta" — cu 20 de zile de CO legal, norma anuală de 1500h scade la 1380h.
// Se iau doar lunile care au date: altfel, dacă e generată doar octombrie, s-ar compara orele unei luni cu
// norma a 10 luni și ar ieși un procent fals (9% în loc de 82%).
// Orele se însumează ca în getEmployeeStats: T4 din ultima zi a perioadei dă doar 2h aici (6h cad în luna
// următoare), la fel ca t4SplitAdjust.
export function ytdTotals(empId) {
  const y = state.currentYear, m = state.currentMonth;
  let hours = 0, coDays = 0, norm = 0;
  const emp = state.employees.find(e => e.id === empId);
  const months = new Set();
  for (const dk in state.schedule) {
    if (+dk.slice(0, 4) !== y) continue;
    const mm = +dk.slice(5, 7);
    if (mm > m) continue;
    months.add(mm);
    const v = state.schedule[dk][String(empId)] || 0;
    if (v === 4 && isT4ContinuationAt(empId, dk, v)) {
      // Marcaj de continuare: 0h proprii (spill-ul din ziua anterioară se socotește la începutul anului).
    } else {
      hours += SHIFT_HOURS[v] || 0;
    }
    if (v === 5 || v === 6) {
      const dow = new Date(y, mm - 1, +dk.slice(8, 10)).getDay();
      if (dow !== 0 && dow !== 6 && !isHolidayForEmployee(emp, dk)) coDays++;
    }
  }
  // Spill-ul din 31 decembrie anul precedent intră în orele anului (ca în t4SplitAdjust) doar dacă
  // ianuarie face parte din perioada afișată; altfel (ex. doar martie generat) ar umfla totalul.
  if (months.has(1) && receivesT4FromPrevDay(empId, y + '-01-01')) hours += T4_SPILL_H;
  if (spillsIntoTomorrow(empId, dateKey(y, m, daysInMonth(y, m)))) hours -= T4_SPILL_H;
  months.forEach(mm => { norm += MODE.expectedHoursFor(emp, y, mm) || 0; });
  norm -= coDays * NORM_H_PER_DAY;
  return { hours, norm, coDays, from: months.size ? Math.min(...months) : m, to: m, months: months.size };
}

export const WEEKEND_HIDE = [5, 6]; // CO/CM nu se oferă în dropdown pe S/D (se afișează ca L)

// Un bloc = T3 → T2 → T1+T4 (3 zile la rând) + dimineața de 6h a zilei următoare (00:00–06:00, când se
// termină T4), apoi o zi liberă ÎNTREAGĂ. Ziua cu 6h NU e zi liberă (vezi isWorkedDay: nu contează ca weekend
// liber), deci un bloc nou nu începe imediat după ea — altfel seria ajungea la 5–24 de zile lucrate la rând.
// În fiecare zi începe exact un bloc nou (T3), deci T1, T2, T3 și T4 au CEL MULT UN dispecer pe zi (T1 și T4
// la aceeași persoană), iar ceilalți sunt liberi. Cine începe blocul se alege echitabil pe praguri
// ponderate (sărbători 12h → weekend 12h → T1+T4 → ore totale 24h), nu un ciclu fix.
export const MIN_CYCLE_LEN = 4; // 4 dispeceri = acoperire completă a zilei (3 lucrează + 1 liber)
// 5 = minimul pentru acoperire completă ȘI zi liberă întreagă după T4 (ciclu: T3, T2, T1+T4, dimineața de 6h, liber).
// Sub 5 acoperirea rămâne prioritară (fallback în assignDispecerShifts + notă în renderGapList).
export const MIN_DAYOFF_LEN = 5;

export function cycleLength() { return Math.max(MIN_CYCLE_LEN, state.employees.length); }

// Ore medii pe zi ale unui dispecer = 24h împărțite la numărul de dispeceri (min. 4). ATENȚIE: nu e norma
// (norma = zile lucrătoare × 6h, vezi MODE.expectedHours). Se folosește doar ca „credit" de echitate când
// cineva e în CO/CM: câte ore ar fi lucrat în medie în acea zi dacă nu era în concediu.
export function avgHoursPerDay() { return 24 / cycleLength(); }

// Norma de lucru a dispecerului: 6h pentru fiecare zi lucrătoare (L–V, fără sărbători legale).
// Tura T1+T4 = 12h se socotește două ture de 6h, deci norma rămâne pe „ture standard".
export const NORM_H_PER_DAY = 6;

export function defaultState() {
  const now = new Date();
  return {
    module: 'dispecer',
    schedule: {},
    preservedCOCM: {},
    pinned: {},
    generatedMonths: {},
    versions: [],
    finalVersions: {},
    genDay: 0, genStats: null, genYear: 0, genMonth: 0, genDim: 0,
    currentMonth: now.getMonth() + 1,
    currentYear: now.getFullYear(),
    org: { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '' },
    employees: []
  };
}

export function migrateState(s) {
  s.module = 'dispecer';
  // Câmpuri rămase din vechea copie a Exploatării (config Urban/Rural, mod de generare, echipaje).
  ['config', 'genMode', 'customCrews', 'holidayBalance'].forEach(k => { delete s[k]; });
  s.employees.forEach(e => {
    e.category = 'dispecer';
    e.easterCalendar = e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
    ['functia', 'crew', 'forced8', 'crewOverrides'].forEach(k => { delete e[k]; });
  });
  if (!s.schedule) s.schedule = {};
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
export const BLOCK_NEXT = { 3: 2, 2: 1, 1: 0, 4: 0 };        // tura de azi, dat fiind că ieri a fost cheia

export const BLOCK_REMAINING = { 3: 2, 2: 1, 1: 0, 4: 0 };   // zile rămase în bloc după tura respectivă

export const BLOCK_HOURS = 24;                                // un bloc T3+T2+T1+T4 = 6+6+4+8 ore

// Sloturile de acoperire ale unei zile: T1 (06–10), T2, T3, T4 (22–06). Valorile care acoperă fiecare slot:
// T1+T4 (valoarea 1) acoperă T1 ȘI T4; T4 singur (valoarea 4, doar manual) acoperă doar T4.
export const COVER_SLOTS = [1, 2, 3];                        // ce alocă generatorul (T1 și T4 merg împreună)
export const SLOT_VALUES = { 1: [1], 2: [2], 3: [3], 4: [1, 4] };
export const SLOT_LABELS = ['', 'T1', 'T2', 'T3', 'T4'];

// ── Cache incremental pentru statisticile cumulative din generare ───────────────────────────
// În loc să rescanăm tot graficul pentru fiecare candidat și fiecare zi, ținem sumele pe angajat
// pentru zilele încheiate (< dk) și avansăm o singură dată prin calendar. Se resetează la
// începutul generării și la orice modificare manuală/import.
let _dispPrefixCache = null;
function resetGenCache() { _dispPrefixCache = null; }

function _dispNextDk(dk) {
  const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
  return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

function _dispHolidaySet(emp, year) {
  return new Set(getLegalHolidaysFor(emp, year).map(h => h.date));
}

function ensureDispPrefixBefore(target) {
  const year = +target.slice(0, 4);
  const avg = avgHoursPerDay();
  let c = _dispPrefixCache;
  if (!c || c.year !== year || c.avg !== avg || target < c.next) {
    c = _dispPrefixCache = { year, avg, next: year + '-01-01', emps: new Map(), holSets: new Map() };
    for (const e of state.employees) {
      c.emps.set(String(e.id), { hours: 0, weekendShifts: 0, holidayHours: 0, weekendHours: 0, t1t4Count: 0 });
      c.holSets.set(String(e.id), _dispHolidaySet(e, year));
    }
  }
  while (c.next < target) {
    const dk = c.next;
    const day = state.schedule[dk] || {};
    const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
    const isW = dow === 0 || dow === 6;
    for (const e of state.employees) {
      const id = String(e.id);
      let m = c.emps.get(id);
      if (!m) {
        m = { hours: 0, weekendShifts: 0, holidayHours: 0, weekendHours: 0, t1t4Count: 0 };
        c.emps.set(id, m);
        c.holSets.set(id, _dispHolidaySet(e, year));
      }
      const v = day[id] || 0;
      const cont4 = v === 4 && isT4ContinuationAt(e.id, dk, v);
      if (!cont4) {
        if ((v >= 1 && v <= 4) || v >= 7) m.hours += SHIFT_HOURS[v] || 0;
        else if (v === 5 || v === 6) {
          if (!isW && !(c.holSets.get(id) && c.holSets.get(id).has(dk))) m.hours += avg;
        }
      }
      if (v >= 1 && v <= 4 && !cont4 && (isW || (c.holSets.get(id) && c.holSets.get(id).has(dk)))) m.weekendShifts++;
      // Ore efective pe zi calendaristică pentru fairness: sărbătoarea legală are prioritate
      // față de weekend, iar T1+T4 dă 6h în ziua de start + 6h a doua zi (prin workedHoursOnDay).
      const wh = workedHoursOnDay(e.id, dk);
      const holSet = c.holSets.get(id);
      if (holSet && holSet.has(dk)) m.holidayHours += wh;
      else if (isW) m.weekendHours += wh;
      if (v === 1) m.t1t4Count++;
    }
    c.next = _dispNextDk(dk);
  }
  return c;
}

function dispPrefixData(empId, dk) {
  const c = ensureDispPrefixBefore(dk);
  const id = String(empId);
  let m = c.emps.get(id);
  if (!m) {
    m = { hours: 0, weekendShifts: 0, holidayHours: 0, weekendHours: 0, t1t4Count: 0 };
    c.emps.set(id, m);
    const emp = state.employees.find(e => e.id === empId);
    c.holSets.set(id, _dispHolidaySet(emp, c.year));
  }
  return m;
}

// Ture T1–T4 lucrate în sâmbete/duminici/sărbători legale, în același an, ÎNAINTE de `dk` (report între luni).
export function weekendHolidayShifts(empId, dk) {
  return dispPrefixData(empId, dk).weekendShifts;
}

// 1) continuă blocurile în curs (ieri T3 → azi T2 ș.a.m.d.); 2) alege, dintre cei odihniți, cine începe
// un bloc nou azi (T3). Fairness pe praguri ponderate (bucket-uri), din prefixul zilelor anterioare:
// sărbători legale /12h (7) > weekend /12h (6) > număr T1+T4 (4) > total ore /24h (2), apoi id.
// Poarta de ore totale (toleranță un bloc = BLOCK_HOURS) împiedică un criteriu rar să încarce la infinit.
// Weekendul liber legat rămâne preferință (dacă există candidat sigur, se alege dintre aceia).
// Nu începe un bloc cine are CO/CM în următoarele 2 zile (l-ar rupe).
export function assignDispecerShifts(emps, dk, assigned, year, month, day) {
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
  // Un 4 de continuare (după 1 ieri) nu acoperă slotul T4 de azi.
  const pinsToday = (state.pinned && state.pinned[dk]) || {};
  const pinCovers = (eid, v, t) => t === 1 ? v === 1 : t === 2 ? v === 2 : t === 3 ? v === 3
    : (v === 1 || (v === 4 && valueOn(eid, prevDateKeyOf(dk)) !== 1));
  const slotPinned = t => Object.keys(pinsToday).some(eid => pinCovers(eid, pinsToday[eid], t));
  // T1+T4 acopera doua sloturi: daca oricare e fixat, continuarea nu se mai scrie (altfel dublura).
  const slotTaken = v => {
    if (v === 1) return slotPinned(1) || slotPinned(4);
    if (v === 2) return slotPinned(2);
    if (v === 3) return slotPinned(3);
    return false;
  };
  emps.forEach(e => {
    const yVal = yesterday(e);
    const next = BLOCK_NEXT[yVal] || 0;
    if (next > 0 && !assigned.includes(e.id) && !slotTaken(next)) {
      today[String(e.id)] = next;
      assigned.push(e.id);
    } else if (yVal === 1 && !assigned.includes(e.id)) {
      // Varianta B: T1+T4 ieri → azi T4 (continuare), ca să ocupe ziua; nu acoperă slotul T4 de azi.
      today[String(e.id)] = 4;
      assigned.push(e.id);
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
  // liberă (vezi isWorkedDay), deci un bloc nou azi ar însemna 5+ zile lucrate la rând, nu 4.
  // Se preferă cineva cu ziua de ieri complet liberă; dacă nu există (sub 5 dispeceri, concedii),
  // acoperirea turei rămâne prioritară și se acceptă și continuarea imediată.
  const notT4Today = e => !hasT4(yesterday(e));
  const notZToday = e => yesterday(e) !== 9;   // din Z nu se poate trece în T3
  const realRest = e => notT4Today(e) && notZToday(e) && !prevDayIsT4(e.id, ctx.prevKey);
  let pool = emps.filter(e => !assigned.includes(e.id) && realRest(e));
  if (!pool.length) pool = emps.filter(e => !assigned.includes(e.id) && notT4Today(e) && notZToday(e));
  const rested = pool.filter(e => !leaveSoon(e));
  if (rested.length) pool = rested;
  if (!pool.length) return;
  // Poarta de ore totale (toleranță un bloc = BLOCK_HOURS): un criteriu rar (sărbători/weekend)
  // nu poate încărca la infinit un angajat în zilele normale, unde acele ore nu se acumulează.
  const hrs = {};
  pool.forEach(e => { hrs[e.id] = ctx.yearHours(e); });
  const minH = Math.min(...pool.map(e => hrs[e.id]));
  let near = pool.filter(e => hrs[e.id] <= minH + BLOCK_HOURS);
  // Weekend liber legat (sâmbătă + duminică) cel puțin o dată pe lună, „pe cât posibil": nu începe blocul
  // cine și-ar pierde astfel ultimul weekend liber posibil din lună, dacă există alternativă.
  const keepWeekend = near.filter(e => !weekendUnsafe(e, year, month, day));
  if (keepWeekend.length) near = keepWeekend;
  else {
    const anySafe = pool.filter(e => !weekendUnsafe(e, year, month, day));
    if (anySafe.length) near = anySafe;
  }
  const fb = {};
  near.forEach(e => {
    const p = dispPrefixData(e.id, dk);
    // Scor ponderat pe buckete: sărbători 12h > weekend 12h > T1+T4 (număr) > ore totale 24h.
    // Ponderile păstrează ordinea priorităților, dar un criteriu rar nu blochează la infinit restul.
    const hb = Math.floor(p.holidayHours / 12);
    const wb = Math.floor(p.weekendHours / 12);
    const tb = Math.floor(p.hours / 24);
    fb[e.id] = { score: 7 * hb + 6 * wb + 4 * p.t1t4Count + 2 * tb };
  });
  near.sort((a, b) => fb[a.id].score - fb[b.id].score || a.id - b.id);
  today[String(near[0].id)] = 3;
  assigned.push(near[0].id);
}

// ── Weekend liber legat (sâmbătă + duminică, ambele fără tură) — cel puțin unul pe dispecer pe lună ──
// Pe cât posibil: CO/CM, puțini dispeceri sau acoperirea obligatorie pot face regula imposibilă.
// Doar weekendurile complete din aceeași lună (sâmbăta și duminica din luna respectivă).
export function monthWeekends(year, month) {
  const out = [], dim = daysInMonth(year, month);
  for (let d = 1; d < dim; d++) {
    if (new Date(year, month - 1, d).getDay() === 6) out.push([dateKey(year, month, d), dateKey(year, month, d + 1)]);
  }
  return out;
}

// Zi lucrată (T1–T4, IL, EMP, Z, A, sau ziua în care se termină la 06:00 un T4 de ieri); CO/CM și L nu contează
// ca lucrate pentru weekendul liber.
export function isWorkedDay(empId, dk) {
  const v = (state.schedule[dk] || {})[String(empId)] || 0;
  return (v >= 1 && v <= 4) || v >= 7 || prevDayIsT4(empId, dk);
}

// Are `e` cel puțin un weekend complet liber în luna dată (după graficul existent)?
export function hasFreeWeekend(emp, year, month) {
  return monthWeekends(year, month).some(w => !isWorkedDay(emp.id, w[0]) && !isWorkedDay(emp.id, w[1]));
}

// Ar pierde `e` ultimul weekend liber posibil al lunii dacă ar începe azi un bloc (azi..azi+2, plus ziua
// azi+3 în care T4 se termină la 06:00)?
// Nu contează dacă are deja un weekend liber încheiat, sau dacă nu mai are niciunul posibil oricum.
export function weekendUnsafe(emp, year, month, day) {
  const dk = dateKey(year, month, day);
  const ws = monthWeekends(year, month);
  if (ws.some(w => w[1] < dk && !isWorkedDay(emp.id, w[0]) && !isWorkedDay(emp.id, w[1]))) return false; // deja satisfăcut
  const dayDate = new Date(year, month - 1, day);
  const block = new Set();
  for (let off = 0; off < 4; off++) { const d = new Date(dayDate); d.setDate(d.getDate() + off); block.add(dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate())); }
  const freeable = hit => ws.filter(w => w[1] >= dk && !isWorkedDay(emp.id, w[0]) && !isWorkedDay(emp.id, w[1]) && !(hit && (block.has(w[0]) || block.has(w[1]))));
  return freeable(false).length > 0 && freeable(true).length === 0;
}

// Orele de început/sfârșit ale turelor (față de miezul nopții zilei de start; T4 trece în ziua următoare).
// T1+T4 începe la 06:00 și se termină a doua zi la 06:00 (30); între T1 și T4 are 12h pauză.
export const SHIFT_SPAN = { 1: [6, 30], 2: [10, 16], 3: [16, 22], 4: [22, 30] };

export const MIN_REST_H = 11; // odihnă minimă între două ture consecutive

export const MAX_CONSEC_DAYS = 4; // maxim zile lucrate la rând (blocul T3→T2→T1+T4 are 3)

// Odihna dintre două ture din zile consecutive (prev ieri → cur azi). 0/CO/CM = fără constrângere.
export function restBetween(prev, cur) {
  if (!SHIFT_SPAN[prev] || !SHIFT_SPAN[cur]) return Infinity;
  return 24 + SHIFT_SPAN[cur][0] - SHIFT_SPAN[prev][1];
}

// Ca restBetween, dar ține cont de continuarea T4 (4 după 1): continuarea e coada aceleiași ture
// (fără pauză între T1+T4 și ea) și, ca zi precedentă, se termină la 06:00 în ziua ei ([0, 6]).
function restBetweenAt(empId, prevDk, prev, curDk, cur) {
  if (!prev || !cur) return Infinity;
  if (cur === 4 && isT4ContinuationAt(empId, curDk, cur)) return Infinity;
  const prevSpan = (prev === 4 && isT4ContinuationAt(empId, prevDk, prev)) ? [0, 6] : SHIFT_SPAN[prev];
  const curSpan = SHIFT_SPAN[cur];
  if (!prevSpan || !curSpan) return Infinity;
  return 24 + curSpan[0] - prevSpan[1];
}

// La fel, dar de la 1 ianuarie până la sfârșitul lunii `uptoMonth` (pt. coloana din statistici).
export function holidayShiftsYear(empId, y, uptoMonth) {
  let n = 0;
  const emp = state.employees.find(e => e.id === empId);
  getLegalHolidaysFor(emp, y).forEach(h => {
    if (parseInt(h.date.slice(5, 7), 10) > uptoMonth) return;
    const v = (state.schedule[h.date] || {})[String(empId)];
    if (v >= 1 && v <= 4 && !isT4ContinuationAt(empId, h.date, v)) n++;
  });
  return n;
}

// Context pentru o zi: chei de dată vecine, ore și zile consecutive acumulate până azi.
export function dayContext(year, month, day) {
  const dayDate = new Date(year, month - 1, day);
  const key = off => { const d = new Date(dayDate); d.setDate(d.getDate() + off); return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  return {
    key,
    prevKey: key(-1), nextKey: key(1),
    // Ore acumulate de la 1 ianuarie până ieri (report între luni): ture lucrate + credit CO/CM
    // pe zile lucrătoare (media ciclului). Folosit ca să alegem uniform cine preia / cine e liber.
    yearHours(e) {
      const dk = dateKey(year, month, day);
      return dispPrefixData(e.id, dk).hours;
    },
    runBefore(e) {
      let r = 0;
      for (let off = -1; off >= -MAX_CONSEC_DAYS; off--) {
        const k = key(off);
        const v = (state.schedule[k] || {})[String(e.id)] || 0;
        // zi lucrată = tură T1–T4 SAU dimineața de 6h de după un T4 (00:00–06:00 din aceeași zi)
    if ((v >= 1 && v <= 4) || v >= 7 || prevDayIsT4(e.id, k)) r++; else break;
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
      if (t === 3 && y === 9) return false;   // din Z nu se poate trece în T3
      return restBetweenAt(e.id, this.prevKey, y, dateKey(year, month, day), t) >= MIN_REST_H;
    }
  };
}

// Redistribuire automată: când CO/CM (sau prea puțini dispeceri) lasă o tură T1–T4 fără nimeni
// într-o zi, se caută cea mai bună reasignare a turelor zilei. Fiecare tură are cel mult UN dispecer.
// Se evaluează TOATE variantele legale (cel mult 4 ture × câțiva dispeceri) și se alege, în ordine:
//   1. cât mai multe ture T1–T4 acoperite (prioritatea absolută);
//   2. fairness ponderat pe praguri: sărbători legale 12h (7) > weekend 12h (6, fără dublarea
//      zilelor-sărbătoare) > T1+T4 (4) > ore totale 24h (2), ca sumă de pătrate pe angajați;
//   3. orele brute acumulate în an cât mai uniforme (sumă de pătrate);
//   4. cât mai puține schimbări față de alocarea inițială a zilei.
// Prefixul de dinainte de ziua curentă se ia din cache; pentru ziua curentă se adaugă doar partea
// calendaristică de azi a valorii finale (T1+T4 = 6h azi, T4 = 2h azi, restul 6h; spill-ul de 6h
// de mâine se numără în ziua următoare, în prefixul ei).
// Un dispecer poate prelua o tură doar dacă respectă odihna minimă (11h) față de ziua anterioară și
// seria lui (zile lucrate înainte + restul blocului) nu depășește zilele consecutive. CO/CM nu se ating. Ce nu se poate acoperi legal rămâne gol
// (afișat ca avertisment sub tabel — se corectează manual din dropdown).
export function rebalanceCoverage(dk, year, month, day) {
  const emps = state.employees;
  const today = state.schedule[dk];
  const val = e => today[String(e.id)] || 0;
  if (COVER_SLOTS.every(t => emps.filter(e => val(e) === t).length === 1)) return;
  const ctx = dayContext(year, month, day);
  // Turele fixate manual ramân pe loc: nu intra in redistribuire si nu li se dubleaza slotul.
  const pins = (state.pinned && state.pinned[dk]) || {};
  const isPinned = e => String(e.id) in pins;
  // Contextual: 4 după 1 (continuare) nu acoperă slotul T4 de azi; T4 autonom și T1+T4 îl acoperă.
  const pinCovers = (eid, v, t) => t === 1 ? v === 1 : t === 2 ? v === 2 : t === 3 ? v === 3
    : (v === 1 || (v === 4 && valueOn(eid, prevDateKeyOf(dk)) !== 1));
  const pinnedCovers = t => emps.some(e => isPinned(e) && pinCovers(String(e.id), pins[String(e.id)], t));
  // T1+T4 acoperă T1 ȘI T4: valoarea 1 nu se poate aloca dacă oricare dintre cele două sloturi e
  // deja acoperit de o fixare manuală (ex. T4 autonom fixat -> nu mai punem al doilea T4 prin 1).
  const slotTakenByPin = t => t === 1 ? (pinnedCovers(1) || pinnedCovers(4)) : pinnedCovers(t);
  // Turele T4 (autonome sau de continuare) nu se ating în redistribuire — doar T1–T3 sunt reasignate.
  const avail = emps.filter(e => (val(e) === 0 || (val(e) >= 1 && val(e) <= 3)) && !isPinned(e));
  const hrs = {}, fair = {};
  avail.forEach(e => {
    hrs[e.id] = ctx.yearHours(e);
    // Prefixul de dinainte de dk și statutul de sărbătoare sunt invariante în timpul evaluării.
    fair[e.id] = { base: dispPrefixData(e.id, dk), isHol: MODE.isHolidayFor(e.id, dk) };
  });
  const weekendDay = isWeekendKey(dk);
  const prevDay = state.schedule[ctx.prevKey] || {};
  const can = {}; // can[e.id][t]: poate `e` lucra tura t azi? (tura lui curentă — întotdeauna)
  avail.forEach(e => {
    can[e.id] = {};
    const prevZ = (prevDay[String(e.id)] || 0) === 9;
    COVER_SLOTS.forEach(t => {
      if (t === 3 && prevZ) { can[e.id][t] = false; return; }
      const blocked = slotTakenByPin(t);
      can[e.id][t] = !blocked && (val(e) === t || (ctx.restOk(e, t) && ctx.consecOk(e, t)));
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
    // Acoperirea se numără pe cele 4 sloturi fizice, contextual: valoarea 1 (T1+T4) acoperă T1 ȘI T4,
    // T4 autonom acoperă T4, iar 4 după 1 (continuare) nu acoperă niciun slot nou de azi.
    const finalValOf = e => (Object.prototype.hasOwnProperty.call(final, e.id) ? final[e.id] : val(e));
    const covered = [1, 2, 3, 4].filter(t => emps.some(e => pinCovers(String(e.id), finalValOf(e), t))).length;
    let holSq = 0, wkSq = 0, t14Sq = 0, tbSq = 0, sq = 0, changes = 0;
    avail.forEach(e => {
      const { base, isHol } = fair[e.id];
      const v = final[e.id];
      const todayH = workedHoursForValue(e.id, dk, v);
      const finalHoliday = base.holidayHours + (isHol ? todayH : 0);
      const finalWeekend = base.weekendHours + (!isHol && weekendDay ? todayH : 0);
      const finalT14 = base.t1t4Count + (v === 1 ? 1 : 0);
      const hb = Math.floor(finalHoliday / 12), wb = Math.floor(finalWeekend / 12);
      holSq += hb * hb;
      wkSq += wb * wb;
      t14Sq += finalT14 * finalT14;
      const h = hrs[e.id] + (SHIFT_HOURS[v] || 0);
      const tb = Math.floor(h / 24);
      tbSq += tb * tb;
      sq += h * h;
      if (v !== val(e)) changes++;
    });
    // Scor ponderat pe praguri (aceleași priorități ca la generare: 7 sărbători, 6 weekend,
    // 4 T1+T4, 2 ore totale), apoi orele brute și stabilitatea.
    const fairScore = 7 * holSq + 6 * wkSq + 4 * t14Sq + 2 * tbSq;
    const key = [4 - covered, fairScore, sq, changes];
    let better = !best;
    if (best) {
      for (let i = 0; i < key.length; i++) {
        if (key[i] !== best.key[i]) { better = key[i] < best.key[i]; break; }
      }
    }
    if (better) {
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
export function coverageGaps(year, month) {
  const gaps = [];
  const emps = state.employees;
  if (!emps.length) return gaps;
  const coversSlot = (eid, dk, v, t) => t === 1 ? v === 1 : t === 2 ? v === 2 : t === 3 ? v === 3
    : (v === 1 || (v === 4 && !isT4ContinuationAt(eid, dk, v)));
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const dk = dateKey(year, month, d);
    const day = state.schedule[dk];
    if (!day || Object.keys(day).length < emps.length) continue;
    const miss = [1, 2, 3, 4].filter(t => !emps.some(e => coversSlot(e.id, dk, day[String(e.id)] || 0, t)));
    if (miss.length) gaps.push({ day: d, shifts: miss.map(t => SLOT_LABELS[t]) });
  }
  return gaps;
}

// Ture cu mai mulți dispeceri în aceeași zi (regula: cel mult unul pe tură) — apar doar din editare manuală.
export function duplicateShifts(year, month) {
  const out = [];
  const coversSlot = (eid, dk, v, t) => t === 1 ? v === 1 : t === 2 ? v === 2 : t === 3 ? v === 3
    : (v === 1 || (v === 4 && !isT4ContinuationAt(eid, dk, v)));
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const dk = dateKey(year, month, d);
    const day = state.schedule[dk];
    if (!day) continue;
    const dup = [1, 2, 3, 4].filter(t => state.employees.filter(e => coversSlot(e.id, dk, day[String(e.id)] || 0, t)).length > 1);
    if (dup.length) out.push({ day: d, shifts: dup.map(t => SLOT_LABELS[t]) });
  }
  return out;
}

// Perechi de ture cu odihnă sub minim (11h). Generatorul le respectă, dar o tură fixată manual
// poate produce o pereche ilegală — o arătăm sub tabel, ca să nu fie nevoie de click pe fiecare celulă.
export function restGaps(year, month) {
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
      const prev = prevDay[String(e.id)] || 0;
      const rest = restBetweenAt(e.id, pk, prev, dk, cur);
      if (rest >= MIN_REST_H) return;
      const pinned = Object.prototype.hasOwnProperty.call(pinToday, String(e.id))
        || Object.prototype.hasOwnProperty.call(pinPrev, String(e.id));
      out.push({ day: d, name: e.name, from: prev, to: cur, rest, pinned });
    });
  }
  return out;
}

// Avertismente sub tabel: ture neacoperite (după redistribuirea automată) și ture cu mai mulți dispeceri.
export function renderGapList(y, m) {
  const el = document.getElementById('gap-list');
  if (!el) return;
  const gaps = coverageGaps(y, m);
  const dups = duplicateShifts(y, m);
  const lines = [];
  if (gaps.length) lines.push('⚠️ Ture neacoperite (nu se pot acoperi respectând odihna minimă de ' + MIN_REST_H + 'h): '
    + gaps.map(g => g.day + '.' + pad(m) + ' (' + g.shifts.join(', ') + ')').join(' • ') + ' — corectează manual din dropdown.');
  if (dups.length) lines.push('⚠️ Ture cu mai mulți dispeceri (regula: cel mult unul pe tură): '
    + dups.map(g => g.day + '.' + pad(m) + ' (' + g.shifts.join(', ') + ')').join(' • ') + '.');
  // Odihna < 11h — poate apărea din ture fixate manual; generatorul o respectă singur.
  const rests = restGaps(y, m);
  if (rests.length) lines.push('⚠️ Odihnă sub ' + MIN_REST_H + 'h între ture: '
    + rests.slice(0, 12).map(r => r.day + '.' + pad(m) + ' ' + r.name
      + ' (' + SHIFT_NAMES[r.from] + '→' + SHIFT_NAMES[r.to] + ', ' + r.rest + 'h'
      + (r.pinned ? ', fixat manual' : '') + ')').join(' • ')
    + (rests.length > 12 ? ' …' : '') + ' — corectează din dropdown.');
  // Weekend liber legat: doar pentru luni generate complet (toate zilele au intrări pentru toți dispecerii)
  const dim = daysInMonth(y, m);
  const complete = state.employees.length && Array.from({ length: dim }, (_, i) => state.schedule[dateKey(y, m, i + 1)])
    .every(day => day && Object.keys(day).length >= state.employees.length);
  if (complete && state.employees.length > 1) {
    const noWe = state.employees.filter(e => !hasFreeWeekend(e, y, m));
    if (noWe.length) lines.push('⚠️ Fără weekend liber legat (sâmbătă + duminică) în această lună: ' + noWe.map(e => e.name).join(', ') + ' — nu s-a putut din cauza concediilor/acoperirii; corectează manual dacă e nevoie.');
  }
  // Sub 5 dispeceri disponibili nu încape și zi liberă întreagă după T4: 24h/zi, cu 11h odihnă, cer 5 oameni
  // într-un ciclu de 5 zile (T3, T2, T1+T4, dimineața de 6h, liber). Aplicația ține acoperirea, deci seriile
  // depășesc 4 zile — consecință matematică, nu bug. Se detectează din grafic (nu din numărul de angajați),
  // ca să prindă și cazul „7 dispeceri, dar 3 în concediu" — acolo e cel mai probabil să apară.
  if (complete) {
    const pinAt = (eid, dk) => !!(state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], String(eid)));
    let worst = 0, worstPinned = false;
    const names = [];
    state.employees.forEach(e => {
      let run = 0, runPinned = false;
      for (let d = 1; d <= dim; d++) {
        const dk = dateKey(y, m, d);
        const v = (state.schedule[dk] || {})[String(e.id)] || 0;
        if ((v >= 1 && v <= 4) || v >= 7 || prevDayIsT4(e.id, dk)) {
          run++;
          if (pinAt(e.id, dk)) runPinned = true;
          if (run > worst) { worst = run; names.length = 0; worstPinned = runPinned; }
          if (run === worst && run > MAX_CONSEC_DAYS && !names.includes(e.name)) names.push(e.name);
        } else { run = 0; runPinned = false; }
      }
    });
    if (worst > MAX_CONSEC_DAYS) {
      if (worstPinned) {
        lines.push('⚠️ Serii de peste ' + MAX_CONSEC_DAYS + ' zile lucrate la rând (până la ' + worst + '), cu dimineața de 6h socotită, inclusiv ture fixate manual: '
          + names.join(', ') + ' — corectează fixările din dropdown dacă nu e acceptabil.');
      } else {
        lines.push('ℹ️ Serii de peste ' + MAX_CONSEC_DAYS + ' zile lucrate la rând (până la ' + worst + '), cu dimineața de 6h socotită: '
          + names.join(', ') + '. Așa se întâmplă când nu sunt ' + MIN_DAYOFF_LEN + ' dispeceri disponibili (concedii, efectiv mic) — acoperirea 24h are prioritate; corectează manual dacă nu e acceptabil.');
      }
    }
  }
  el.innerHTML = lines.map(esc).join('<br>');
}

// O lună e „completă" când a fost generată până la capăt (marcaj) sau, pentru statele vechi fără
// marcaj, când fiecare angajat are o intrare în fiecare zi. Marcajul e important: după ce adaugi
// un angajat, lunile vechi rămân înghețate — nu devin brusc „incomplete".
export function monthComplete(y, m) {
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
// Echilibrarea rămâne continuă din 1 ianuarie (prefix cache: sărbători/weekend/T1+T4/ore totale),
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

export function generateSixMonths() {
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
      globalThis.saveState();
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

// Varianta pentru butonul din interfață: generare pe bucăți mici, cu cedarea controlului
// browserului între bucăți și mesaj de progres — pagina rămâne responsivă.
export async function generateSixMonthsAsync() {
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
export function looksLikeExploatare(data) {
    if (data.module && data.module !== 'dispecer') return true;
    const emps = Array.isArray(data.employees) ? data.employees : [];
    if (emps.some(e => e && (e.category === 'urban' || e.category === 'rural' || e.category === '8ore' || e.category === 'dedl' || e.forced8 || e.crew))) return true;
  if (data.config && (data.config.urban || data.config.rural)) return true;
  return false;
}

// Câmpurile organizației. `sig` = apare ca semnătură (print/Excel). Denumirile (`labels`) sunt editabile
// de utilizator, iar fiecare câmp poate fi dezactivat (`off`) — dispecerii au alte entități/funcții.
export const ORG_FIELDS = [
  { key: 'formatia', label: 'Formația / Unitatea', valPh: 'ex: Formația Dispecerat Piatra Neamț' },
  { key: 'sefFOL', label: 'Șef FOL EM', valPh: 'Nume Prenume', sig: 'sig-sef' },
  { key: 'responsabilTehnic', label: 'Responsabil Tehnic', valPh: 'Nume Prenume', sig: 'sig-resp' },
  { key: 'judet', label: 'Județ (pentru Șef CORE)', valPh: 'ex: Neamț' },
  { key: 'aprobat', label: 'Aprobat Șef CORE', valPh: 'Nume Prenume', sig: 'sig-aprobat' }
];

export const ORG_DEFAULT_ENTITY = 'Delgaz Grid S.A';

// getOrg / applyOrgToDOM / openOrgModal / saveOrgSettings sunt în js/core.js (schelet comun);
// Dispecerul dă doar MODE.org (câmpuri editabile, entitate) și ajutoarele de dedesubt.

export function orgLabel(org, key) {
  const f = ORG_FIELDS.find(x => x.key === key);
  const v = (org.labels[key] || '').trim();
  return v || (f ? f.label : key);
}

export function orgOn(org, key) { return !org.off[key]; }

// „Formația — Entitatea” pentru subtitlu / Excel; câmpurile dezactivate sau goale se omit.
export function orgSubtitle(org) {
  return [orgOn(org, 'formatia') ? org.formatia : '', org.entitate].map(s => (s || '').trim()).filter(Boolean).join(' — ');
}

// Semnăturile active, în ordine: [{key, label, name}]; la „Aprobat” se adaugă județul (dacă e activ).
export function orgSignatures(org) {
  return ORG_FIELDS.filter(f => f.sig && orgOn(org, f.key)).map(f => {
    let label = orgLabel(org, f.key);
    if (f.key === 'aprobat' && orgOn(org, 'judet') && (org.judet || '').trim()) label += ' ' + org.judet.trim();
    return { key: f.key, id: f.sig, label, name: (org[f.key] || '').trim() };
  });
}

// ── Organizația: scheletul (titlu, subtitlu, semnături, modal, salvare) e în js/core.js;
// aici rămâne doar ce e specific dispecerilor — câmpuri editabile, cu bifă activ/inactiv, entitate.
export function orgFieldToggled(key) {
  const on = document.getElementById('org-on-' + key).checked;
  document.getElementById('org-val-' + key).disabled = !on;
  document.getElementById('org-row-' + key).classList.toggle('off', !on);
}
