// ===========================================================================
// MOD: Exploatare (electricieni) — constante, funcții și logică specifice acestui mod.
// Se încarcă ÎNAINTEA js/core.js; nu apela funcții din core la încărcare (doar la evenimente).
// ===========================================================================

export const STORAGE_KEY = 'graficTura';

export const VERSION_KEY = 'graficTura_version';

export const ORG_KEY = 'graficTura_org';

export const APP_VERSION = 'V2026.12.10';

export const DB_NAME = 'GraficTuraDB';

// ── Configurația modului: citită de nucleu (src/core/app-core.js). Vezi src/modes/_template.js pentru ghid. ──
export const MODE = {
  id: 'exploatare',
  dbKey: 'main',                 // cheia în IndexedDB
  words: {                       // cuvinte folosite în mesajele nucleului
    employee: 'electrician', Employee: 'Electrician', employeeGen: 'electricianului', employeesPl: 'electricieni',
    keptLong: 'CO, CM și Instruire', keptShort: 'CO/CM/Instruire'    // ce păstrează „Curăță”
  },
  keepOnClear: [5, 6, 8],        // valori de tură păstrate la „Curăță” (CO, CM, INST)
  // Angajatul-exemplu pentru o instalare NOUĂ (vezi seedInitialState din nucleu).
  seedEmployee() { return { id: 1, name: 'Electrician 1', category: 'urban', functia: 'emitent', crew: '', forced8: false, crewOverrides: {}, easterCalendar: 'orthodox' }; },
  leaveTypes: { 5: 'CO', 6: 'CM', 8: 'INST' },   // tipuri aplicabile pe interval
  leaveSkipWeekend: [8],         // tipuri care sar peste weekend la „pe interval”
  leaveHoursPerDay() { return 8; },
  isWorkShift(v) { return (v >= 1 && v <= 4) || v === 7 || v === 8; },   // contează ca tură lucrată (sărbători)
  // Varianta B: validare la editare pentru turele fixate manual (pin). Întoarce lista de
  // încălcări; nucleul cere confirmarea explicită a utilizatorului, apoi păstrează tura.
  validatePin(dk, empId, v) {
    const issues = [];
    const [ys, ms, ds] = dk.split('-').map(Number);
    const shiftDate = off => { const dt = new Date(ys, ms - 1, ds + off); return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); };
    const val = (id, k) => {
      if (k === dk && id === empId) return v;
      const x = (state.schedule[k] || {})[String(id)];
      return x === undefined ? null : x;
    };
    const worked = x => (x >= 1 && x <= 4) || x === 7 || x === 8;
    // serie de zile lucrate la rând
    let before = 0, after = 0;
    for (let off = 1; off <= 6; off++) { if (!worked(val(empId, shiftDate(-off)))) break; before++; }
    for (let off = 1; off <= 6; off++) { if (!worked(val(empId, shiftDate(off)))) break; after++; }
    const run = before + 1 + after;
    if (run > 4) issues.push('serie de ' + run + ' zile lucrate la rând (maxim 4)');
    // maxim 5 zile pe săptămâna calendaristică
    const dow = new Date(ys, ms - 1, ds).getDay();
    const weekStart = new Date(ys, ms - 1, ds + (dow === 0 ? -6 : 1 - dow));
    let wc = 0;
    for (let i = 0; i < 7; i++) {
      const dt = new Date(weekStart); dt.setDate(weekStart.getDate() + i);
      if (worked(val(empId, dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate())))) wc++;
    }
    if (wc > 5) issues.push(wc + ' zile lucrate în săptămâna calendaristică (maxim 5)');
    // gap T2 -> T1/T1A, în ambele direcții
    const prev = val(empId, shiftDate(-1)), next = val(empId, shiftDate(1));
    if (prev === 2 && (v === 1 || v === 3)) issues.push('T2 ieri → ' + SHIFT_NAMES[v] + ' azi (pauză sub 8h)');
    if (v === 2 && (next === 1 || next === 3)) issues.push('T2 azi → ' + SHIFT_NAMES[next] + ' mâine (pauză sub 8h)');
    // capacitatea configurată pe grupă
    const emp = state.employees.find(e => e.id === empId);
    if (emp) {
      const weekend = dow === 0 || dow === 6;
      // Citim configuratia din inputuri (daca exista), ca validarea sa foloseasca valorile curente,
      // nu ultimul state.config ramas de la generarea anterioara.
      const hasInputs = typeof readConfig === 'function' && document.getElementById('cfg-' + (emp.category || 'urban') + '-t1');
      const cfg = hasInputs ? readConfig(emp.category) : ((state.config && state.config[emp.category]) || {});
      const need = weekend ? ({ 1: cfg.t1 || 0, 2: cfg.t2 || 0 }[v] || 0)
        : ({ 1: cfg.t1 || 0, 2: cfg.t2 || 0, 3: cfg.t1a || 0, 4: cfg.t2a || 0, 7: cfg.c8 || 0 }[v] || 0);
      let others = 0;
      state.employees.forEach(e => {
        if (e.id !== empId && (e.category || 'urban') === (emp.category || 'urban') && val(e.id, dk) === v) others++;
      });
      if (need > 0 && others + 1 > need) issues.push('tura ' + SHIFT_NAMES[v] + ' ar avea ' + (others + 1) + ' oameni în grupă (configurat ' + need + ')');
      if (emp.forced8 && v !== 7) issues.push('angajatul e „Forțat 8h” — tura ' + SHIFT_NAMES[v] + ' nu respectă setarea');
      if (weekend && [3, 4, 5, 6, 7, 8].includes(v)) issues.push('tura ' + SHIFT_NAMES[v] + ' nu e permisă în weekend');
    }
    return [...new Set(issues)];
  },
  expectedHours(y, m) { const wd = workingDays(y, m); return wd !== null ? wd * 8 : null; },
  expectedHoursFor(emp, y, m) {
    const wd = workingDaysFor(emp, y, m);
    return wd !== null ? wd * 8 : null;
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
  // formularul „Adaugă electrician”
  readAddForm() {
    const cat = document.getElementById('new-emp-cat').value;
    const fn = document.getElementById('new-emp-fn').value;
    const crew = document.getElementById('new-emp-crew').value.trim();
    const forced8 = document.getElementById('new-emp-forced').checked;
    const easterEl = document.getElementById('new-emp-easter');
    addCrewToCustom(crew);
    return { category: cat, functia: fn, crew: crew || '', forced8, crewOverrides: {},
      easterCalendar: easterEl && easterEl.value === 'catholic' ? 'catholic' : 'orthodox' };
  },
  resetAddForm() {
    document.getElementById('new-emp-crew-custom').value = '';
    document.getElementById('new-emp-forced').checked = false;
    const easterEl = document.getElementById('new-emp-easter');
    if (easterEl) easterEl.value = 'orthodox';
    populateCrewSelect('new-emp-crew', '');
  },
  afterAdd() { document.getElementById('new-emp-forced').checked = false; },
  addedMessage(name, f) { const catNames = { urban: 'Urban', rural: 'Rural' }; return 'Electrician adăugat: ' + name + ' (' + (catNames[f.category] || f.category) + ')'; },
  // modalul „Editează electrician”
  fillEditForm(emp) {
    document.getElementById('modal-emp-cat').value = emp.category || 'urban';
    document.getElementById('modal-emp-fn').value = emp.functia || 'emitent';
    document.getElementById('modal-emp-forced').checked = emp.forced8 || false;
    const easterEl = document.getElementById('modal-emp-easter');
    if (easterEl) easterEl.value = emp.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
    pendingOverrides = Object.assign({}, emp.crewOverrides || {});
    populateCrewSelect('modal-emp-crew', emp.crew || '');
    populateCrewDatalist('crew-datalist-override');
    renderOverridesList();
  },
  readEditForm() {
    return {
      cat: document.getElementById('modal-emp-cat').value,
      fn: document.getElementById('modal-emp-fn').value,
      crew: document.getElementById('modal-emp-crew').value.trim(),
      forced8: document.getElementById('modal-emp-forced').checked,
      easterCalendar: (document.getElementById('modal-emp-easter') || {}).value === 'catholic' ? 'catholic' : 'orthodox'
    };
  },
  applyEditForm(emp, f) {
    emp.category = f.cat; emp.functia = f.fn; emp.crew = f.crew || ''; emp.forced8 = f.forced8;
    emp.easterCalendar = f.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
    emp.crewOverrides = Object.assign({}, pendingOverrides); addCrewToCustom(f.crew);
    normalizeEmpFields(emp);
  },
  importEmployee(e) {
    return normalizeEmpFields({ category: e && e.category, functia: e && e.functia, crew: e && e.crew, forced8: e && e.forced8, crewOverrides: e && e.crewOverrides, easterCalendar: e && e.easterCalendar });
  },
  normalizeEmployee(e) { normalizeEmpFields(e); },
  // fișiere din alt mod (Dispecer / DEDL) nu se importă aici
  looksForeign(data) {
    if (data && data.module && data.module !== 'exploatare') return true;
    const emps = data && Array.isArray(data.employees) ? data.employees : [];
    return emps.some(e => e && (e.category === 'dispecer' || e.category === 'dedl'));
  },
  foreignMessage: 'Fișierul conține dispeceri din aplicația Dispecer — nu poate fi importat în Exploatare.',
  foreignFileMessage: 'Fișierul provine din aplicația Dispecer — nu poate fi încărcat în Exploatare.',
  // ── generare ──
  beginGeneration(emps) {
    const groups = GROUPS;
    const cfgs = {};
    groups.forEach(g => { cfgs[g] = readConfig(g); });
    for (let gi = 0; gi < groups.length; gi++) {
      const g = groups[gi];
      const ge = emps.filter(e => e.category === g);
      const c = cfgs[g];
      if (c.t1 + c.t1a + c.t2 + c.t2a + c.c8 > ge.length) {
        if (!confirm(catLabel(g) + ': nr. pe tură (' + (c.t1 + c.t1a + c.t2 + c.t2a + c.c8) + ') depășește totalul (' + ge.length + '). Unii nu vor avea zile libere. Continuați?')) return false;
      }
    }
    return { cfgs };
  },
  commitGeneration(ctx) { GROUPS.forEach(g => { state.config[g] = ctx.cfgs[g]; }); },
  initGenStats(year, month, firstEmpty, emps) {
    // rebuildGenStats pornește deja de la coada lunii precedente; un al doilea seed aici
    // suprascria `consec` peste zilele libere deja procesate din luna curentă.
    genStats = rebuildGenStats(year, month, firstEmpty);
    return genStats;
  },
  // Resincronizează genStats din date reale înainte de a genera — dacă ziua curentă a fost deja
  // regenerată (ex. imediat după prevDay(), care lasă genDay pe ziua tocmai refăcută), vechiul
  // subtractDayStats() nu reseta `consec`/`yesterday` (doar orele), ducând la dublă-numărare a
  // zilelor consecutive lucrate la fiecare ciclu ←/→ — regula MAX_CONSEC ajungea încălcată
  // silențios (bug găsit la audit, confirmat cu teste automate — echipa ajungea la 5+ zile
  // consecutive deși limita e 4).
  resyncGenStats(year, month, uptoDay) { return rebuildGenStats(year, month, uptoDay); },
  assignDay({ dk, day, weekend, emps, hasCOCM, assigned }) {
    const groups = GROUPS;
    const cfgs = {};
    groups.forEach(g => { cfgs[g] = readConfig(g); });
    if (state.genMode === 'rotation') {
      assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, [1, 3, 2, 0, 1, 4, 2, 0]);
    } else if (state.genMode === 'rotation3') {
      assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, [1, 2, 0]);
    } else if (state.genMode === 'rotation5') {
      assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, [1, 3, 2, 4, 0]);
    } else if (state.genMode === 'rotation4') {
      assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, [1, 3, 2, 0]);
    } else {
      groups.forEach(g => assignCategoryShifts(emps.filter(e => e.category === g && !hasCOCM.includes(String(e.id)) && !e.forced8), genStats, cfgs[g], dk, assigned, weekend, day, state.genMode !== 'full'));
    }
    if (!weekend) {
      // Forced 8h employees ALWAYS get shift 8 (value 7), never T1/T2/T1A/T2A
      emps.filter(e => e.forced8 && !hasCOCM.includes(String(e.id)) && !(state.schedule[dk][String(e.id)] > 0)).forEach(e => {
        state.schedule[dk][String(e.id)] = 7;
        if (!assigned.includes(e.id)) assigned.push(e.id);
      });
    } else {
      // On weekends, forced8 employees get free day (L)
      emps.filter(e => e.forced8 && !hasCOCM.includes(String(e.id)) && !assigned.includes(e.id)).forEach(e => {
        state.schedule[dk][String(e.id)] = 0;
        if (!assigned.includes(e.id)) assigned.push(e.id);
      });
    }
  },
  afterDay({ dk, emps }) {
    emps.forEach(e => {
      const v = state.schedule[dk][String(e.id)];
      genStats[e.id].yesterday = v;
      if (v === 1) { genStats[e.id].t1++; genStats[e.id].total++; }
      else if (v === 2) { genStats[e.id].t2++; genStats[e.id].total++; }
      else if (v === 3) { genStats[e.id].t1a++; genStats[e.id].total++; }
      else if (v === 4) { genStats[e.id].t2a++; genStats[e.id].total++; }
      else if (v === 7) { genStats[e.id].c8++; genStats[e.id].total++; }
      else if (v === 8) { genStats[e.id].inst++; genStats[e.id].total++; }
      // Update consecutive working days count
      if (v >= 1 && v <= 4 || v === 7 || v === 8) { genStats[e.id].consec++; } else { genStats[e.id].consec = 0; }
    });
  },
  decorateStats(st) {
    st.t1 = st.counts[1] || 0; st.t2 = st.counts[2] || 0; st.t1a = st.counts[3] || 0; st.t2a = st.counts[4] || 0;
    st.c8 = st.counts[7] || 0; st.inst = st.counts[8] || 0;
  },
  // ── tabel și legendă ──
  legend: [   // [clasă, text, stil suplimentar]
    ['pill-t1', 'T1 / T1A &nbsp;06:00–14:00'],
    ['pill-t2', 'T2 / T2A &nbsp;14:00–22:00'],
    ['pill-c8', '8h &nbsp;08:00–16:00'],
    ['', 'INST — Instruire', 'background:var(--success-bg);color:var(--success-text)'],
    ['pill-co', 'CO — Concediu Odihnă'],
    ['pill-cm', 'CM — Concediu Medical'],
    ['', 'L — Liber', 'background:var(--shift0-bg);color:var(--shift0-text)']
  ],
  // Legendă pe coloane, pliabilă — aceeași structură ca în DEDL.
  legendGroups: [
    { title: '🕐 Ture', items: [0, 1, 2, 6] },
    { title: '🏖️ Absențe', items: [3, 4, 5] },
    { title: '🎉 Zile libere', holidays: true }
  ],
  table: {
    extraHeader: '<th style="text-align:left;padding-left:4px;width:62px;min-width:62px;max-width:62px;overflow:hidden">Funcția</th>',
    fixedCols: 5,                          // nume + funcție + 3 coloane finale
    weekendHide: [3, 4, 5, 6, 7, 8],       // valori neoferite în dropdown pe S/D
    weekendDisplayL: [5, 6, 7, 8],         // valori afișate ca L pe S/D
    // secțiunile tabelului: grupuri Urban/Rural (sortate pe echipaj) + „Program 8 ore”
    sections(emps) {
      const out = [];
      GROUPS.forEach(g => {
        const gEmps = emps.filter(e => (e.category || 'urban') === g && !e.forced8);
        gEmps.sort((a, b) => (a.crew || '').localeCompare(b.crew || ''));
        out.push({ emps: gEmps, cls: 'group-' + g, header: catLabel(g) + ' — ' + gEmps.length + ' electricieni',
          xls: g === 'urban' ? { bg: 'D6EAF8', fg: '1A5276' } : { bg: 'FDEBD0', fg: '935116' } });
      });
      const f8 = emps.filter(e => e.forced8);
      out.push({ emps: f8, cls: 'group-f8', f8: true, header: 'Program 8 ore — ' + f8.length + ' electricieni', xls: { bg: '2C3E50', fg: 'FFFFFF' } });
      return out;
    },
    rowHead(emp, sec) {
      const fnKey = Object.prototype.hasOwnProperty.call(FUNC_NAMES, emp.functia) ? emp.functia : 'emitent';
      const fnLabel = FUNC_NAMES[fnKey];
      const fnCls = 'fn-' + fnKey;
      const eid = Number(emp.id) || 0;
      let crewLabel = '';
      if (!sec.f8 && emp.crew) crewLabel = '<span style="font-size:11px;font-weight:700;color:var(--text-secondary);display:block;text-align:center">' + esc(emp.crew) + '</span>';
      // Numele e și buton de editare: se poate deschide din tastatură (Enter/Space), nu doar cu mouse-ul.
      return '<td class="emp-name-cell" tabindex="0" role="button" aria-label="Editează ' + escAttr(emp.name) + '"'
        + ' data-action="open-edit-employee" data-keydown="open-edit-employee" data-emp-id="' + eid + '">'
        + esc(emp.name) + ((sec.f8 || emp.forced8) ? ' <span class="forced-badge">F</span>' : '') + '</td><td class="' + fnCls + '" style="text-align:center;padding:0 2px;font-size:12px;font-weight:600">' + fnLabel + crewLabel + '</td>';
    },
    cellExtra(emp, dk, v, sec) {   // indicator de echipaj când diferă de cel de bază (override pe dată)
      if (sec.f8) return '';
      const effectiveCrew = getCrewForDay(emp, dk);
      if (v > 0 && v !== 5 && v !== 6 && v !== 8 && effectiveCrew && effectiveCrew !== (emp.crew || '')) {
        return '<span class="crew-indicator">' + esc(effectiveCrew) + '</span>';
      }
      return '';
    }
  },
  // ── carduri și statistici ──
  summary: {
    info(expected, mn) {
      if (expected === null) return '';
      const wds = [...new Set(state.employees.map(e => workingDaysFor(e, state.currentYear, state.currentMonth)).filter(n => n !== null))];
      const norms = [...new Set(state.employees.map(e => MODE.expectedHoursFor(e, state.currentYear, state.currentMonth)).filter(n => n !== null))];
      const wdText = !wds.length ? String(workingDays(state.currentYear, state.currentMonth))
        : (Math.min(...wds) === Math.max(...wds) ? String(wds[0]) : Math.min(...wds) + '–' + Math.max(...wds));
      const normText = !norms.length ? String(expected)
        : (Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + '–' + Math.max(...norms));
      return '<div style="font-size:13px;color:var(--text);padding:6px 10px;background:var(--ctrl-bg);border-radius:6px;display:inline-block">📅 ' + mn + ' ' + state.currentYear + ' — <strong>' + wdText + ' zile lucrătoare</strong> = <strong>' + normText + 'h</strong> normă/electrician</div>';
    },
    cardHeader(emp) {
      const cat = (emp.category === 'rural') ? 'rural' : 'urban';
      return '<span class="cat-badge cat-' + cat + '" style="margin-left:0">' + catShort(emp.category || 'urban') + '</span><span class="emp-card-name">' + esc(emp.name) + (emp.forced8 ? ' <span class="forced-badge">F</span>' : '') + '</span>';
    },
    cardPills(emp, st, holCount) {
      const pills = [];
      if (st.t1)  pills.push('<span class="shift-pill pill-t1">T1 ×' + st.t1 + '</span>');
      if (st.t2)  pills.push('<span class="shift-pill pill-t2">T2 ×' + st.t2 + '</span>');
      if (st.t1a) pills.push('<span class="shift-pill pill-t1a">T1A ×' + st.t1a + '</span>');
      if (st.t2a) pills.push('<span class="shift-pill pill-t2a">T2A ×' + st.t2a + '</span>');
      if (st.c8)  pills.push('<span class="shift-pill pill-c8">8h ×' + st.c8 + '</span>');
      if (st.inst) pills.push('<span class="shift-pill" style="padding:2px 6px;font-size:10px;border-radius:4px;background:var(--success-bg);color:var(--success-text);font-weight:600">INST ×' + st.inst + '</span>');
      if (st.co)  pills.push('<span class="shift-pill pill-co">CO ×' + st.co + '</span>');
      if (st.cm)  pills.push('<span class="shift-pill pill-cm">CM ×' + st.cm + '</span>');
      if (holCount) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)">🎉 Sărb. ×' + holCount + '</span>');
      return pills;
    },
    statsTable(expected) {
      const fnKey = e => Object.prototype.hasOwnProperty.call(FUNC_NAMES, e.functia) ? e.functia : 'emitent';
      const fnLabel = e => FUNC_NAMES[fnKey(e)];
      const statRow = (emp, crewCell) => {
        const { st, effExpected, diffStr, rowCls, hoursCls, holCount } = statRowInfo(emp, expected);
        const cocmH = leaveHours(st);
        return '<tr class="' + rowCls + '">'
          + '<td>' + esc(emp.name) + '</td>'
          + '<td><span class="fn-' + fnKey(emp) + '" style="font-size:11px;padding:1px 6px;border-radius:4px;font-weight:600">' + fnLabel(emp) + '</span></td>'
          + crewCell
          + '<td>' + (st.t1 || '—') + '</td>'
          + '<td>' + (st.t2 || '—') + '</td>'
          + '<td>' + (st.t1a || '—') + '</td>'
          + '<td>' + (st.t2a || '—') + '</td>'
          + '<td>' + (st.c8 || '—') + '</td>'
          + '<td>' + (st.inst || '—') + '</td>'
          + '<td>' + (st.co || '—') + '</td>'
          + '<td>' + (st.cm || '—') + '</td>'
          + '<td' + (holCount ? ' style="color:var(--holiday-text);font-weight:700"' : '') + '>' + (holCount || '—') + '</td>'
          + '<td class="' + hoursCls + '">' + st.hours + 'h</td>'
          + '<td style="color:var(--text-muted)">' + cocmH + 'h</td>'
          + '<td style="color:var(--text-muted)">' + (effExpected !== null ? effExpected + 'h' : '—') + '</td>'
          + '<td class="' + hoursCls + '">' + diffStr + '</td>'
          + '</tr>';
      };
      let html = '<table class="stat-table"><thead><tr>'
        + '<th style="text-align:left">Nume Prenume</th>'
        + '<th>Funcția</th><th>Echipaj</th>'
        + '<th title="Tura 1">T1</th><th title="Tura 2">T2</th>'
        + '<th title="Tura 1 Alternativă">T1A</th><th title="Tura 2 Alternativă">T2A</th>'
        + '<th title="8 ore">8h</th>'
        + '<th title="Instruire">INST</th>'
        + '<th title="Concediu Odihnă (zile lucrătoare)">CO</th>'
        + '<th title="Concediu Medical (zile lucrătoare)">CM</th>'
        + '<th title="Ture lucrate în zile de sărbătoare legală">🎉 Sărb.</th>'
        + '<th title="Ore lucrate efectiv">Lucrate</th>'
        + '<th title="Ore CO+CM">CO/CM</th>'
        + '<th title="Normă lunară">Normă</th>'
        + '<th title="Diferență față de normă">±</th>'
        + '</tr></thead><tbody>';
      GROUPS.forEach(g => {
        const gEmps = state.employees.filter(e => (e.category || 'urban') === g && !e.forced8);
        if (!gEmps.length) return;
        html += '<tr class="stat-group-header"><td colspan="16">' + (g === 'urban' ? 'Urban' : 'Rural') + ' — ' + gEmps.length + ' electricieni</td></tr>';
        gEmps.forEach(emp => { html += statRow(emp, '<td style="font-size:11px;color:var(--text-muted)">' + (emp.crew ? esc(emp.crew) : '—') + '</td>'); });
      });
      const f8Emps = state.employees.filter(e => e.forced8);
      if (f8Emps.length) {
        html += '<tr class="stat-group-header"><td colspan="16">Program 8 ore — ' + f8Emps.length + ' electricieni</td></tr>';
        f8Emps.forEach(emp => { html += statRow(emp, '<td style="font-size:11px;color:var(--text-muted)">—</td>'); });
      }
      return html + '</tbody></table>';
    }
  },
  // ── export Excel ──
  excel: {
    extraHeaders: ['Funcția', 'Echipaj'],
    extraWidths: [11, 7],
    title: (mn, y) => 'Grafic de tură — ' + mn + ' ' + y,
    subtitle: org => [org.formatia, 'Delgaz Grid S.A'].filter(Boolean).join(' — '),
    normLine(mn, y, expected) {
      const wds = [...new Set(state.employees.map(e => workingDaysFor(e, y, state.currentMonth)).filter(n => n !== null))];
      const norms = [...new Set(state.employees.map(e => MODE.expectedHoursFor(e, y, state.currentMonth)).filter(n => n !== null))];
      const wdText = !wds.length ? (workingDays(y, state.currentMonth) || '?')
        : (Math.min(...wds) === Math.max(...wds) ? String(wds[0]) : Math.min(...wds) + '–' + Math.max(...wds));
      const normText = !norms.length ? (expected !== null ? expected + 'h' : '? h')
        : (Math.min(...norms) === Math.max(...norms) ? norms[0] + 'h' : Math.min(...norms) + '–' + Math.max(...norms) + 'h');
      return mn + ' ' + y + ' — ' + wdText + ' zile lucrătoare = ' + normText + ' normă/electrician' + versionSuffix(y, state.currentMonth);
    },
    weekendToL: [5, 6, 8],
    extraCells(emp, sec) {
      return [
        { value: FUNC_NAMES[emp.functia || 'emitent'], fg: '444444' },
        { value: sec.f8 ? '—' : (emp.crew || '—'), fg: '888888' }
      ];
    },
    dayText(emp, dk, sv, sec) {
      if (sec.f8) return SHIFT_NAMES[sv];
      const crewForDay = getCrewForDay(emp, dk), defCrew = emp.crew || '';
      return SHIFT_NAMES[sv] + (sv > 0 && sv !== 5 && sv !== 6 && sv !== 8 && crewForDay && crewForDay !== defCrew ? ' (' + crewForDay + ')' : '');
    },
    legend: [['T1 / T1A  06-14', 'D6EAF8', '1A5276'], ['T2 / T2A  14-22', 'FDEBD0', '935116'], ['8h  08-16', 'F0F4F8', '2C3E50'],
             ['INST  Instruire', 'D5F5E3', '1A7A3A'], ['CO  Concediu', 'E8D5F5', '6C3483'], ['CM  Medical', 'E8E8E8', '555555'], ['L  Liber', 'F0F0F0', '666666']],
    signatures() {
      const o = getOrg();
      const sefCore = 'Aprobat Șef CORE' + (o.judet ? ' ' + o.judet : '');
      return [[' Șef FOL EM', o.sefFOL || '—'], ['Responsabil Tehnic', o.responsabilTehnic || '—'], [sefCore, o.aprobat || '—']];
    }
  },
  // ── pornire / restaurare ──
  afterLoad() { if (!state.genMode) state.genMode = 't12'; },   // consecvent cu defaultState() (bug audit)
  // Sincronizează panoul de configurare (T1/T1A/T2/T2A/8h) cu starea salvată. Lipsea la încărcarea
  // normală a paginii — inputurile reveneau la valorile din HTML la fiecare reload, deși graficul
  // generat folosea altă capacitate, iar panoul „mințea” vizual (bug găsit la audit).
  syncConfigUI() {
    document.getElementById('gen-mode').value = state.genMode || 't12';
    GROUPS.forEach(g => {
      const c = (state.config && state.config[g]) || {};
      document.getElementById('cfg-' + g + '-t1').value = c.t1 ?? 2;
      document.getElementById('cfg-' + g + '-t1a').value = c.t1a ?? 0;
      document.getElementById('cfg-' + g + '-t2').value = c.t2 ?? 2;
      document.getElementById('cfg-' + g + '-t2a').value = c.t2a ?? 0;
      document.getElementById('cfg-' + g + '-c8').value = c.c8 ?? 0;
    });
    updateModeFieldVisibility();
  },
  beforeRestoreSave() {
    document.getElementById('gen-mode').value = state.genMode || 'full';
    updateModeFieldVisibility();
  },
  afterRestoreUI() {
    GROUPS.forEach(g => {
      const c = state.config[g] || {};
      document.getElementById('cfg-' + g + '-t1').value = c.t1 || 0;
      document.getElementById('cfg-' + g + '-t1a').value = c.t1a || 0;
      document.getElementById('cfg-' + g + '-t2').value = c.t2 || 0;
      document.getElementById('cfg-' + g + '-t2a').value = c.t2a || 0;
      document.getElementById('cfg-' + g + '-c8').value = c.c8 || 0;
    });
  },
  // ── organizația: doar specificul modului; scheletul (titlu, semnături, salvare) e în nucleu ──
  // Aici câmpurile sunt FIXE (entitatea e mereu Delgaz Grid S.A), spre deosebire de Dispecer.
  org: {
    defaults() { return { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '' }; },
    subtitle(org) { return [org.formatia, 'Delgaz Grid S.A'].filter(Boolean).join(' — '); },
    title(org) { return 'Grafic de tură' + (org.formatia ? ' — ' + org.formatia : '') + ' - Delgaz Grid S.A'; },
    // HTML gata escapat: are nevoie de <br> între linii, ca în machetă.
    signatures(org) {
      return [
        { id: 'sig-sef', html: 'Șef FOL EM<br>' + esc(org.sefFOL || '—') },
        { id: 'sig-resp', html: 'Responsabil Tehnic<br>' + esc(org.responsabilTehnic || '—') },
        { id: 'sig-aprobat', html: 'Aprobat<br>' + (org.judet ? 'Șef CORE ' + esc(org.judet) : 'Șef CORE') + '<br>' + esc(org.aprobat || '—') }
      ];
    },
    fillForm(org) {
      document.getElementById('org-formatia').value = org.formatia;
      document.getElementById('org-sef').value = org.sefFOL;
      document.getElementById('org-resp').value = org.responsabilTehnic;
      document.getElementById('org-judet').value = org.judet;
      document.getElementById('org-aprobat').value = org.aprobat;
    },
    readForm() {
      return {
        formatia: document.getElementById('org-formatia').value.trim(),
        sefFOL: document.getElementById('org-sef').value.trim(),
        responsabilTehnic: document.getElementById('org-resp').value.trim(),
        judet: document.getElementById('org-judet').value.trim(),
        aprobat: document.getElementById('org-aprobat').value.trim()
      };
    },
    focusId: 'org-formatia'
  },
  helpMode: 'exp',                // modul de manual deschis implicit (cheia din MANUALS),
  // ── markup specific modului (inserat în șablonul din js/shell.js) ──
  shell: {
    titleLine: `      <span>Grafic de tură — <span id="month-title"></span></span>`,
    controlsAndAddModal: `      <span class="ctrl-group-label ctrl-urban-label" style="font-size:11px;font-weight:700;white-space:nowrap" data-tooltip="Configurare pentru grupul Urban — câți electricieni pe fiecare tură">Urban:</span>
      <span class="ctrl-group-wrap ctrl-urban-wrap" style="display:flex;gap:3px;align-items:center;padding:3px 7px;border-radius:6px">
        <label class="ctrl-label" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T1 (06:00–14:00) — se alocă automat în toate modurile">T1<input type="number" id="cfg-urban-t1" min="0" max="20" value="2" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label ta-field" id="cfg-urban-t1a-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T1A (variantă T1, doar L–V) — folosită doar de modurile care o susțin">T1A<input type="number" id="cfg-urban-t1a" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T2 (14:00–22:00) — se alocă automat în toate modurile">T2<input type="number" id="cfg-urban-t2" min="0" max="20" value="2" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label ta-field" id="cfg-urban-t2a-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T2A (variantă T2, doar L–V) — folosită doar de modurile care o susțin">T2A<input type="number" id="cfg-urban-t2a" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label c8-field" id="cfg-urban-c8-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Program normal 8h (08:00–16:00, doar L–V) — folosit doar de modurile care o susțin (1, 2), plus pentru electricienii cu Forțat 8h">8h<input type="number" id="cfg-urban-c8" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
      </span>
      <span class="ctrl-group-label ctrl-rural-label" style="font-size:11px;font-weight:700;white-space:nowrap" data-tooltip="Configurare pentru grupul Rural — câți electricieni pe fiecare tură">Rural:</span>
      <span class="ctrl-group-wrap ctrl-rural-wrap" style="display:flex;gap:3px;align-items:center;padding:3px 7px;border-radius:6px">
        <label class="ctrl-label" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T1 (06:00–14:00) — se alocă automat în toate modurile">T1<input type="number" id="cfg-rural-t1" min="0" max="20" value="2" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label ta-field" id="cfg-rural-t1a-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T1A (variantă T1, doar L–V) — folosită doar de modurile care o susțin">T1A<input type="number" id="cfg-rural-t1a" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T2 (14:00–22:00) — se alocă automat în toate modurile">T2<input type="number" id="cfg-rural-t2" min="0" max="20" value="2" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label ta-field" id="cfg-rural-t2a-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Tura T2A (variantă T2, doar L–V) — folosită doar de modurile care o susțin">T2A<input type="number" id="cfg-rural-t2a" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
        <label class="ctrl-label c8-field" id="cfg-rural-c8-field" style="font-size:10px;font-weight:600;display:flex;flex-direction:column;gap:1px;align-items:center" data-tooltip="Program normal 8h (08:00–16:00, doar L–V) — folosit doar de modurile care o susțin (1, 2), plus pentru electricienii cu Forțat 8h">8h<input type="number" id="cfg-rural-c8" min="0" max="20" value="0" style="width:38px;font-size:11px;padding:2px 4px"></label>
      </span>
      <label class="ctrl-label" style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;white-space:nowrap" data-tooltip="Strategia de generare a graficului — schimbă complet cum sunt alocate turele">Mod
        <select id="gen-mode" data-change="gen-mode-change" style="font-size:11px;padding:3px 5px">
          <option value="full">1) T1/T2 + T1A/T2A</option>
          <option value="t12">2) Zilnic T1/T2</option>
          <option value="rotation">3) Rotație 8 zile</option>
          <option value="rotation3">4) Rotație T1-T2-L</option>
          <option value="rotation5">5) Rotație T1-T1A-T2-T2A-L</option>
          <option value="rotation4">6) Rotație T1-T1A-T2-L</option>
        </select>
      </label>
      <span style="flex:1"></span>
        <button class="btn btn-primary btn-sm" data-action="start-generation" data-tooltip="Pornește generarea graficului pentru luna și anul selectate, cu modul și configurația de mai sus">▶ Generare</button>
        <button class="btn btn-outline btn-sm" id="btn-prev-day" data-action="prev-day" style="display:none" data-tooltip="Întoarce cu o zi înapoi, pentru a regenera ultima zi dacă rezultatul nu e satisfăcător">←</button>
        <button class="btn btn-outline btn-sm" id="btn-next-day" data-action="generate-next-day" style="display:none" data-tooltip="Generează doar ziua curentă și avansează — verificare pas cu pas">Ziua →</button>
        <button class="btn btn-success btn-sm" id="btn-generate-all" data-action="generate-all" style="display:none" data-tooltip="Generează dintr-odată toate zilele rămase din lună">Generare totală →</button>
        <button class="btn btn-warning btn-sm" data-action="clear-schedule" data-tooltip="Șterge turele generate pentru luna curentă; CO, CM și Instruire introduse se păstrează (electricienii rămân)">✕ Curăță</button>
        <button class="btn btn-success btn-sm" data-action="open-add-employee" data-tooltip="Adaugă un electrician nou în formație">+ Electrician</button>
    </div>
  </div>

  <!-- Modal adăugare electrician -->
      <div id="add-emp-modal" class="modal-overlay" style="display:none" data-action="backdrop-add-employee">
    <div class="modal-content">
      <h3>Adaugă electrician</h3>
      <label data-tooltip="Numele complet al electricianului — apare în tabel, carduri și exporturi.">Nume<input type="text" id="new-emp" placeholder="Nume electrician" data-keydown="add-employee-key"></label>
      <label data-tooltip="Grupul de ture: Urban sau Rural. Electricienii din fiecare grup sunt alocați separat conform configurației.">Categorie<select id="new-emp-cat"><option value="urban">Urban</option><option value="rural">Rural</option></select></label>
      <label data-tooltip="Funcția în cadrul formației — apare în tabel și statistici.">Funcția<select id="new-emp-fn"><option value="emitent">Emitent</option><option value="admitent">Admitent</option><option value="electrician">Electrician</option><option value="seftura">Șef tură</option></select></label>
      <label data-tooltip="Membrii aceluiași echipaj primesc aceeași tură în aceeași zi. Poți adăuga un echipaj custom din câmpul alăturat.">Echipă
        <div style="display:flex;gap:6px;align-items:center">
          <select id="new-emp-crew" style="font-size:13px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none;flex:1"></select>
          <input type="text" id="new-emp-crew-custom" placeholder="Echipaj nou…" style="font-size:13px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none;width:110px">
      <button class="btn btn-outline" data-action="add-custom-crew-add" style="font-size:12px;padding:5px 10px;white-space:nowrap">+ Adaugă</button>
        </div>
      </label>
      <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
        <select id="new-emp-easter"><option value="orthodox">Ortodox</option><option value="catholic">Catolic</option></select>
      </label>
      <label data-tooltip="Angajatul primește mereu tura 8h (08:00–16:00) în zilele lucrătoare, indiferent de configurația turelor. În weekend primește liber (L)." style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="new-emp-forced"> Forțat 8h</label>`,
    orgAndExtraModals: `  <!-- Modal setări organizație -->
      <div id="org-modal" class="modal-overlay" style="display:none" data-action="backdrop-org">
    <div class="modal-content">
      <h3>⚙️ Setări organizație</h3>
      <label>Formația / Unitatea
        <input type="text" id="org-formatia" placeholder="ex: Formația Exploatare Măsură Piatra Neamț/Bicaz">
      </label>
      <label>Șef FOL EM — Nume Prenume
        <input type="text" id="org-sef" placeholder="ex: Popescu Ion">
      </label>
      <label>Responsabil Tehnic — Nume Prenume
        <input type="text" id="org-resp" placeholder="ex: Ionescu Maria">
      </label>
      <label>Județ (pentru Șef CORE)
        <input type="text" id="org-judet" placeholder="ex: Neamț">
      </label>
      <label>Aprobat Șef CORE — Nume Prenume
        <input type="text" id="org-aprobat" placeholder="ex: Georgescu Dan">
      </label>
      <div class="modal-buttons">
      <button class="btn btn-outline" data-action="close-org-modal">Anulează</button>
      <button class="btn btn-success" data-action="save-org-settings">Salvează</button>
      </div>
    </div>
  </div>

  <!-- Modal analiză moduri -->
    <div id="analyze-modal" class="modal-overlay no-print" style="display:none" data-action="backdrop-analyze">
    <div class="modal-content" style="max-width:900px;width:96%;max-height:86vh;overflow:auto">
      <h3>📈 Analiză moduri — utilizare echipaje pe lună</h3>
      <div id="analyze-body" style="font-size:13px"></div>
      <div class="modal-buttons">
      <button class="btn btn-outline" data-action="close-analyze">Închide</button>`,
  exportTooltips: `        <button data-action="export-month" data-tooltip="Exportă DOAR luna afișată acum (grafic + electricieni + config) într-un fișier mic, ușor de trimis cuiva">💾 Descarcă doar luna curentă <span class="tb-dd-hint">JSON</span></button>
      <button data-action="export-full" data-tooltip="Exportă TOATE lunile salvate, toți electricienii și toate setările — backup complet al aplicației">💿 Descarcă tot (backup complet) <span class="tb-dd-hint">JSON</span></button>
        <div class="tb-dd-sep"></div>
      <button data-action="load-json" data-tooltip="Deschide un fișier JSON exportat de aici — recunoaște automat dacă e o lună sau un backup complet">📂 Încarcă fișier (lună sau backup)</button>
      <button data-action="choose-import-employees" data-tooltip="Adaugă electricieni dintr-un alt fișier JSON, fără să șteargă graficul sau electricienii existenți">👥 Adaugă electricieni din fișier</button>`,
    toolbarExtra: `    </div>
    <div class="tb-sep"></div>
    <!-- Analiză moduri -->
    <div class="tb-group">
      <button class="btn btn-outline btn-sm" data-action="analyze-modes" data-tooltip="Compară cele 6 moduri de generare pe baza echipajelor detectate automat și a configurației curente — care mod utilizează cel mai bine echipajele pe lună">📈 Analiză moduri</button>`,
    devNote: `<!-- bulk-toolbar removed (not implemented) -->

`,
    editModalBody: `    <h3>Editează electrician</h3>
    <label data-tooltip="Numele complet al electricianului — apare în tabel, carduri și exporturi.">Nume: <input type="text" id="modal-emp-name"></label>
    <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște:
      <select id="modal-emp-easter"><option value="orthodox">Ortodox</option><option value="catholic">Catolic</option></select>
    </label>
    <label data-tooltip="Grupul de ture: Urban sau Rural. Electricienii din fiecare grup sunt alocați separat conform configurației.">Mediu:
      <select id="modal-emp-cat">
        <option value="urban">Urban</option>
        <option value="rural">Rural</option>
      </select>
    </label>
    <label data-tooltip="Funcția în cadrul formației — apare în tabel și statistici (Emitent, Admitent, Electrician, Șef tură).">Funcția:
      <select id="modal-emp-fn">
        <option value="emitent">Emitent</option>
        <option value="admitent">Admitent</option>
        <option value="electrician">Electrician</option>
        <option value="seftura">Șef tură</option>
      </select>
    </label>
    <label data-tooltip="Echipajul implicit al angajatului. Membrii aceluiași echipaj primesc mereu aceeași tură în aceeași zi — sunt tratați ca un bloc la generare. Poți adăuga un echipaj nou tastând în câmpul alăturat.">Echipaj (implicit):
      <div style="display:flex;gap:6px;align-items:center">
        <select id="modal-emp-crew" style="font-size:13px;padding:6px 10px;border:1px solid var(--border);border-radius:6px;outline:none;flex:1"></select>
        <input type="text" id="modal-emp-crew-custom" placeholder="Echipaj nou…" style="font-size:13px;padding:6px 10px;border:1px solid var(--border);border-radius:6px;outline:none;width:110px">
      <button class="btn btn-outline" data-action="add-custom-crew-list" style="font-size:12px;padding:5px 10px;white-space:nowrap">+ Adaugă</button>
      </div>
    </label>
    <div id="crew-overrides-section" style="margin-bottom:12px">
      <div data-tooltip="De la data specificată, angajatul este mutat în noul echipaj. Echipajul implicit se aplică înainte de prima schimbare. Poți adăuga oricâte schimbări." style="font-size:13px;font-weight:600;margin-bottom:6px;color:var(--heading);cursor:help;display:inline-block">Schimbări echipaj pe dată: ℹ️</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap">
        <input type="date" id="override-date" style="font-size:12px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none">
        <input type="text" id="override-crew" list="crew-datalist-override" placeholder="Echipaj nou" style="font-size:12px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none;width:100px">
        <datalist id="crew-datalist-override"></datalist>
      <button class="btn btn-outline" data-action="add-crew-override" style="font-size:12px;padding:5px 10px">+ Adaugă</button>
      </div>
      <div id="crew-overrides-list"></div>
    </div>
    <div id="leave-interval-section" style="margin-bottom:12px">
      <div data-tooltip="Setează CO, CM sau Instruire pentru toate zilele din interval dintr-o dată, în loc să dai click pe fiecare celulă. Suprascrie orice era setat înainte în acele zile. Instruirea sare automat peste zilele de weekend (nu e permisă acolo)." style="font-size:13px;font-weight:600;margin-bottom:6px;color:var(--heading);cursor:help;display:inline-block">🏖️ CO / CM / Instruire pe interval: ℹ️</div>`,
    leaveInstOption: `          <option value="8">INST — Instruire</option>`,
    forced8Field: `    <label data-tooltip="Angajatul primește mereu tura 8h (08:00–16:00) în zilele lucrătoare, indiferent de configurația turelor. În weekend primește liber (L)." style="font-size:13px;display:flex;align-items:center;gap:6px;margin-bottom:12px"><input type="checkbox" id="modal-emp-forced"> Forțat 8 ore</label>`
  }
};

export const CHANGELOG = {
  'V2026.12.10': {
    title: 'Teme selectabile pentru interfață',
    items: [
      { icon: '🎨', text: 'Selectorul Temă din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea Automat, care urmează setarea sistemului.' },
      { icon: '💾', text: 'Alegerea se salvează în browser și se păstrează între pagini; la print se folosește mereu tema deschisă, iar exportul Excel rămâne independent de tema interfeței.' }
    ]
  },
  'V2026.12.9': {
    title: 'Statistici, Excel și print',
    items: [
      { icon: '📊', text: 'Coloana „Nume Prenume” din tabelele de statistici nu mai este trunchiată; pe ecrane mici tabelele se pot derula orizontal.' },
      { icon: '📐', text: 'Exportul Excel are chenare fine între celule, iar logo-ul păstrează raportul original (nu mai este turtit).' },
      { icon: '🖨️', text: 'Printul/PDF folosește un font explicit pentru iconițele emoji și păstrează fundalurile pastilelor; iconițele din Excel au font dedicat.' }
    ]
  },
  'V2026.12.8': {
    title: 'Corecții normă, import și securitate',
    items: [
      { icon: '🛡️', text: 'Câmpurile de angajat (echipaj, funcție, categorie) sunt validate și escapate — nu mai pot injecta HTML sau handlere prin import.' },
      { icon: '📅', text: 'CO/CM pe o sărbătoare legală nu mai scade norma de două ori.' },
      { icon: '💾', text: 'IndexedDB rămâne copie de siguranță: nu mai suprascrie o stare validă din localStorage.' },
      { icon: '📥', text: 'Importurile din alte module sunt respinse; luna/an invalide sunt normalizate; cheile orfane sunt eliminate; exportul de lună conține modulul.' },
      { icon: '🔁', text: 'Generarea pornește corect după o zi liberă la începutul unei luni parțial generate.' }
    ]
  },
  'V2026.12.7': {
    title: 'Procent real pe carduri',
    items: [
      { icon: '📈', text: 'Cardurile afișează procentul real față de normă și când orele depășesc norma (ex. 154%), nu îl mai blochează la 100%.' }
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
    title: 'Legendă pe coloane, manual în pagină nouă, Excel aranjat',
    items: [
      { icon: '🏷️', text: 'Legenda este acum pe coloane (Ture / Absențe / Zile libere) și se poate plia/desfășura, la fel ca în DEDL.' },
      { icon: '📖', text: 'Manualul are o fereastră mai lată și un buton „Deschide în pagină nouă” (manual.html), cu toate modulele și filele.' },
      { icon: '📊', text: 'În Excel legenda este grupată pe coloane, cu titluri colorate și spațiu între grupe; zilele libere au rândul lor separat.' },
      { icon: '🔽', text: 'În selectorul „Modul”, opțiunea Dispecer apare ca „Dispecer DED” (doar în pagini).' },
      { icon: '📏', text: 'Coloanele de zi se adaptează după lățimea ecranului (țintă 1600px), ca să nu mai apară scrollbar orizontal.' }
    ]
  },
  'V2026.12.4': {
    title: 'Sărbători editabile + Calendar Paște per angajat',
    items: [
      { icon: '🎉', text: 'Butonul „Sărbători” deschide pagina comună de setări: poți dezactiva o zi de bază, adăuga/edita zile libere noi și reseta anul. Setările se aplică tuturor modulelor.' },
      { icon: '⛪', text: 'Fiecare electrician are acum „Calendar Paște” (Ortodox sau Catolic); zilele mobile de Paște, norma și statisticile de sărbători se calculează după calendarul lui.' },
      { icon: '🗓️', text: 'Coloanele marchează uniunea calendarelor; o zi doar catolică apare cu „(catolic)”.' }
    ]
  },
  'V2026.12.3': {
    title: 'Validare corectă la fixări',
    items: [
      { icon: '🛡️', text: 'Verificarea unei ture fixate manual folosește capacitatea curentă din câmpurile T1/T2/T1A/T2A/8h, nu valorile rămase de la generarea anterioară.' }
    ]
  },
  'V2026.12.2': {
    title: 'Ture fixate manual',
    items: [
      { icon: '📌', text: 'O tură aleasă manual rămâne fixată și se păstrează la „Generare” și „Curăță”, exact ca CO/CM. Marcajul 📌 din colțul celulei arată că e fixată; schimbi în L ca să o deblochezi.' },
      { icon: '🛡️', text: 'La fixare, aplicația verifică regulile — max. 4 zile la rând, max. 5 zile/săptămână, gap T2→T1/T1A, capacitatea pe grupă și „Forțat 8h” — și îți cere confirmarea dacă ceva se încalcă.' }
    ]
  },
  'V2026.12.1': {
    title: 'Continuitate corectă între luni',
    items: [
      { icon: '🔗', text: 'Rotațiile respectă regulile și la trecerea dintr-o lună în alta: nu mai apar serii de 5 zile lucrate la rând sau T1 imediat după T2 din ultima zi a lunii precedente.' },
      { icon: '🛡️', text: 'Corecția se aplică la toate modurile de generare, inclusiv când graficul e generat pas cu pas sau reluat dintr-o lună deja începută.' }
    ]
  },
  'V2026.10.11': {
    title: 'Manual mai clar',
    items: [
      { icon: '📖', text: 'Manualul spune explicit că setările de organizație sunt ținute separat pentru Exploatare și Dispecer — ce setezi într-una nu apare în cealaltă.' },
      { icon: '➕', text: 'Manualul arată de la ce pornești: la prima utilizare ai deja un electrician-exemplu, pe care îl poți redenumi sau șterge.' }
    ]
  },
  'V2026.10.10': {
    title: 'Pornire mai curată',
    items: [
      { icon: '🧹', text: 'Dacă datele salvate sunt deteriorate, aplicația pornește de la zero — fără un „Electrician 1" inventat peste datele pierdute. Datele vechi rămân păstrate într-o copie de siguranță.' },
      { icon: '➕', text: 'La prima instalare primești în continuare un electrician-exemplu, ca să vezi imediat cum arată graficul.' }
    ]
  },
  'V2026.10.9': {
    title: 'Organizația, separată pe fiecare mod',
    items: [
      { icon: '🏢', text: 'Setările de organizație (formația, semnăturile, datele aprobării) sunt ținute separat pentru Exploatare și Dispecer: ce setezi într-o aplicație nu apare în cealaltă' },
      { icon: '🧱', text: 'Codul comun pentru organizație (titlu, subtitlu, semnături, modal, salvare) stă acum într-un singur loc; ce se vede rămâne neschimbat' }
    ]
  },
  'V2026.10.8': {
    title: 'Tastatură, modale și salvare mai rară',
    items: [
      { icon: '⌨️', text: 'Modalele se închid cu Escape și au rol de dialog; numele unui electrician se poate deschide din tastatură cu Enter sau Spațiu' },
      { icon: '💾', text: 'Salvarea declanșată de redesărire se face o dată la 300 ms (acțiunile care schimbă date salvează imediat, iar la închiderea filei se scrie ce era în coadă)' },
      { icon: '⚡', text: 'Statisticile fiecărui angajat se calculează o singură dată pe redesărire, nu de trei ori' }
    ]
  },
  'V2026.10.7': {
    title: 'Fișiere importate: verificate',
    items: [
      { icon: '🛡️', text: 'Angajații dintr-un fișier importat sunt validați (id numeric, nume text): un id care nu e număr putea închide atributul din tabel și executa cod la hover/click (XSS stocat)' },
      { icon: '✅', text: 'Turele din fișier sunt verificate: valorile care nu există se ignoră și mesajul spune câte, în loc să apară celule goale fără explicație' },
      { icon: '⚠️', text: 'Importul unei luni care are deja zile generate cere confirmare înainte de a le înlocui' }
    ]
  },
  'V2026.10.6': {
    title: 'Modul 5: T2 înainte de T2A',
    items: [
      { icon: '🔄', text: 'Modul 5) Rotație este acum T1-T1A-T2-T2A-L (ciclul de 5 zile); înainte era T1-T1A-T2A-T2-L, adică T2A venea înaintea turei T2' },
      { icon: '📅', text: 'Ordinea din ciclu devine: T1 → T1A → T2 → T2A → liber, cu aceleași reguli (max 4 zile consecutive, max 5 zile/săptămână, gap T2→T1/T1A, fairness pe ore)' }
    ]
  },
  'V2026.10.5': {
    title: 'Coloana cu nume nu mai dispare pe ecrane mici',
    items: [
      { icon: '🖥️', text: 'Coloana „Nume Prenume" se comprima la lățime 0 sub ~1700px (laptop, zoom >100%) și numele se revărsau peste coloana următoare; acum are lățime fixă, iar tabelul face scroll orizontal ca înainte' }
    ]
  },
  'V2026.10.4': {
    title: 'Două moduri noi de rotație',
    items: [
      { icon: '🔄', text: 'Mod nou 5) Rotație T1-T1A-T2A-T2-L (ciclu de 5 zile)' },
      { icon: '🔄', text: 'Mod nou 6) Rotație T1-T1A-T2-L (ciclu de 4 zile)' },
      { icon: '🛡️', text: 'Aceleași reguli ca la celelalte rotații: max 4 zile consecutive, max 5 zile/săptămână, gap T2→T1, fairness pe ore, continuitate între luni' }
    ]
  },
  'V2026.10.3': {
    title: 'Cod modular',
    items: [
      { icon: '🧱', text: 'Cod reorganizat (nucleu comun + fișier pe mod); fără schimbări de comportament — adăugarea unui mod nou devine mult mai simplă' },
      { icon: '🔒', text: 'Exploatarea refuză acum fișierele exportate din Dispecer (și invers)' }
    ]
  },
  'V2026.10.2': {
    title: 'Manualul, împărțit în două moduri',
    items: [
      { icon: '📖', text: 'Manualul are acum două moduri: „Mod Electricieni (Exploatare)” și „Mod Dispecer”, fiecare cu filele lui; se deschide pe modul aplicației curente' }
    ]
  },
  'V2026.10.1': {
    title: 'Modul Dispecer + selector de modul',
    items: [
      { icon: '🔗', text: 'Selector „Modul” în antet: comută între Exploatare și noua aplicație Dispecer (grafic separat, cu date proprii)' },
      { icon: '🕐', text: 'Dispecer: ture T1 (4h), T2 (6h), T3 (6h), T4 (8h) cu acoperire 24h automată, CO/CM, statistici, Excel și print' }
    ]
  },
  'V2026.09.23': {
    title: 'Print/PDF mereu pe temă deschisă',
    items: [
      { icon: '🖨️', text: 'Exportul PDF și printarea folosesc acum mereu tema deschisă — modul întunecat nu mai afecta culorile documentului tipărit' }
    ]
  },
  'V2026.09.22': {
    title: 'Manual: Început rapid modernizat',
    items: [
      { icon: '✨', text: 'Tab-ul „Început rapid" are acum o prezentare vizuală: bandă de titlu și o listă cu ce poate face aplicația, pe carduri' },
      { icon: '🚀', text: 'Cei 6 pași pentru un grafic nou sunt afișați ca pași numerotați, mai ușor de urmărit' }
    ]
  },
  'V2026.09.21': {
    title: 'Manual complet rescris',
    items: [
      { icon: '📖', text: 'Manualul acoperă acum toate funcțiile aplicației, pe 7 secțiuni: Început rapid, Configurare, Generare, Reguli, Editare, Statistici și Fișiere & Export' },
      { icon: '🆕', text: 'Explicat în detaliu: Curăță (păstrează CO/CM/INST), CO/CM/Instruire pe interval, împerecherea temporară a electricienilor rămași fără pereche, Analiză moduri, importul de lună vs. backup complet, versiuni și „Ce e nou"' }
    ]
  },
  'V2026.09.20': {
    title: 'Curăță păstrează CO / CM / Instruire',
    items: [
      { icon: '🧹', text: '„✕ Curăță" șterge acum doar turele generate — CO, CM și Instruire deja introduse rămân în grafic' },
      { icon: '🔧', text: 'Instruirea introdusă manual nu mai este ștearsă nici la regenerarea zilelor (înainte se păstrau doar CO/CM)' }
    ]
  },
  'V2026.09.19': {
    title: 'Tooltipuri în Analiză moduri',
    items: [
      { icon: '💬', text: 'Tabelul din „Analiză moduri" are acum tooltip pe fiecare coloană (Echipaje active/zi, Utilizare, Zile cu toate echipajele, Ore min–max, Spread, Conflicte) — explică ce înseamnă fiecare valoare, la trecerea cu cursorul' }
    ]
  },
  'V2026.09.18': {
    title: 'Fix: antet sărbătoare în Excel era tot pastel',
    items: [
      { icon: '🔧', text: 'Antetul coloanelor de sărbătoare din Excel rămăsese pe auriul pastel vechi (nu fusese actualizat când am întărit culoarea pe ecran) — acum auriu-bronz saturat + text alb, verificat pe fișierul real exportat' }
    ]
  },
  'V2026.09.17': {
    title: 'Manual actualizat + sărbători în legenda Excel',
    items: [
      { icon: '📖', text: 'Manual: secțiune nouă „Sărbători legale" (tab Generare) — explică marcajul pe grafic, lista lunară și coloana din Statistici; corectată o frază învechită care mai spunea „2025-2028"' },
      { icon: '📊', text: 'Export Excel: legenda de la finalul foii afișează acum și sărbătorile lunii (dată + nume) — lipseau complet, deși coloanele erau deja marcate pe grafic' }
    ]
  },
  'V2026.09.16': {
    title: 'Sărbători și în Excel — grafic + coloană statistici',
    items: [
      { icon: '📊', text: 'Export Excel: coloanele zilelor de sărbătoare sunt marcate cu chenar auriu pe grafic, la fel ca pe ecran — nu doar antetul, uitasem inițial celulele' },
      { icon: '📊', text: 'Export Excel: coloană nouă „Sărb." — câte ture a lucrat fiecare electrician în zile de sărbătoare legală, alături de Lucrate/CO-CM/Normă' }
    ]
  },
  'V2026.09.15': {
    title: 'Sărbători: chenar pe celule + ture în statistici',
    items: [
      { icon: '🖍️', text: 'Chenarul auriu pe celulele din coloanele de sărbătoare a rămas (ajută la citit turele repede), doar antetul e colorat mai puternic' },
      { icon: '📊', text: 'Nou: coloană „🎉 Sărb." în Statistici ture + pastilă pe cardul fiecărui electrician — câte ture a lucrat efectiv în zile de sărbătoare legală, în luna curentă' }
    ]
  },
  'V2026.09.14': {
    title: 'Sărbători legale pe grafic — calendar extins nelimitat',
    items: [
      { icon: '🎉', text: 'Zilele de sărbătoare legală din România (Anul Nou, Boboteaza, Paște, Ziua Muncii, Rusalii, Sf. Maria, Crăciun etc.) apar acum evidențiate direct pe grafic — coloana zilei respective, indiferent de tură sau weekend' },
      { icon: '📋', text: 'Listă nouă sub tabel, mereu vizibilă — sărbătorile lunii afișate curent, cu data și numele fiecăreia' },
      { icon: '📅', text: 'Calendarul de zile lucrătoare (folosit pt. normă) nu mai e limitat la 2025-2028 — calculat acum pentru orice an, inclusiv Paștele ortodox (dată mobilă, calculată automat, nu mai necesită actualizare manuală)' },
      { icon: '🔧', text: 'Corectat: normă subestimată pentru Ianuarie 2027, Ianuarie 2028 și Iunie 2027 — tabelul vechi omitea Boboteaza/Sf. Ioan Botezătorul din calcul pentru acei ani' },
      { icon: '📊', text: 'Export Excel: coloana zilei de sărbătoare e marcată la fel ca pe ecran' },
      { icon: 'ℹ️', text: 'Sărbătorile sunt strict informative — nu influențează în niciun fel alocarea automată a echipajelor' }
    ]
  },
  'V2026.09.13': {
    title: 'Curățenie repo',
    items: [
      { icon: '🧹', text: 'Șterse fișierele JSON de test lăsate în rădăcina repo-ului (nu erau parte din aplicație, ignorate deja de git)' }
    ]
  },
  'V2026.06.12': {
    title: 'Audit runda 4: securitate, curățenie și corecții minore',
    items: [
      { icon: '🔒', text: 'Securitate: nume de echipaj custom cu ghilimele puteau injecta cod în pagină (select-ul de echipaj) — descoperit și fixat un gol în funcția de escapare folosită în toată aplicația (esc() nu proteja atribute HTML, doar text)' },
      { icon: '🔒', text: 'Securitate: aceeași clasă de problemă fixată și la lista de schimbări de echipaj din modalul de editare' },
      { icon: '🐛', text: '„8h" (program normal) setat manual pe weekend nu se mai numără la ore lucrate și se afișează corect ca L, la fel ca CO/CM/Instruire' },
      { icon: '🐛', text: '„✕ Curăță" nu mai lasă graficul într-o stare „pe jumătate generată" care declanșa mereu confirmarea de continuare la următorul „Generare"' },
      { icon: '🐛', text: '„Încarcă fișier" păstrează acum permisiunea de scriere pe fișierul ales — „Descarcă tot" poate salva înapoi în același fișier fără să redeschidă dialogul' },
      { icon: '🐛', text: 'La date corupte în browser, aplicația nu mai pornește tăcut cu o stare goală — arată un avertisment și păstrează o copie a datelor vechi' },
      { icon: '🐛', text: 'Modul de generare implicit e acum consecvent (2 — Zilnic T1/T2) în toate situațiile, nu doar la instalare nouă' },
      { icon: '🐛', text: 'Exportul lunii curente salvează datele de organizație corecte, nu o copie posibil învechită' },
      { icon: '📊', text: '„Analiză moduri": un echipaj integral în concediu nu mai scade artificial procentul de utilizare; un echipaj cu membri pe ture diferite e recunoscut corect ca activ; verifică și săptămâna de la granița lunii anterioare' },
      { icon: '🎨', text: 'Antetele de grup (Urban/Rural) își păstrează culoarea corectă pe toate rândurile, inclusiv cele pare' },
      { icon: '🖨️', text: 'Semnăturile la print apar acum direct sub tabelul de grafic, pe aceeași pagină, nu după cardurile de sumar' },
      { icon: '🧹', text: 'Curățenie: cod CSS/HTML mort eliminat (grafic neimplementat, clase nefolosite), ExcelJS nu mai blochează încărcarea paginii, favicon adăugat' }
    ]
  },
  'V2026.06.11': {
    title: 'Audit runda 3: rotație cu T1A/T2A=0 nu mai pierde zile lucrătoare',
    items: [
      { icon: '⚖️', text: 'Modul „Rotație 8 zile" cu T1A/T2A=0 (configurația implicită) pierdea ~56h/lună/persoană — faza care cerea T1A/T2A rămânea liberă (L) chiar și în zilele lucrătoare, cu T1/T2 configurate și capacitate disponibilă. Acum se redirecționează automat la echivalentul principal (T1A→T1, T2A→T2), în fiecare zi, nu doar weekend' },
      { icon: '✅', text: 'Verificat pe 1-5 echipaje, Urban și Rural, ambele moduri de rotație — nicio încălcare de regulă (max 4 zile consecutive, gap T2→T1, max 5 zile/săptămână) introdusă de acest fix' }
    ]
  },
  'V2026.06.10': {
    title: 'Audit runda 2: normă corectă + câmp 8h + export Excel',
    items: [
      { icon: '🟡', text: 'Câmpul „8h" configurat în modul „2) Zilnic T1/T2" acum chiar se alocă (era ignorat silențios); rămâne ascuns doar în modurile de rotație, unde nu e implementat' },
      { icon: '🟡', text: 'Culoarea orelor lucrate (verde/roșu) e acum aceeași în tabel și în sumar — înainte tabelul folosea un prag fix 150-184h, indiferent de norma reală a lunii afișate' },
      { icon: '🟡', text: 'CO/CM aprobate se scad acum din norma așteptată — un angajat cu concediu nu mai apare fals „sub normă" (card roșu) pentru zilele în care a fost în concediu' },
      { icon: '🟡', text: 'Pentru ani în afara tabelului de sărbători legale (2025-2028), nu se mai afișează o normă inventată (184h) — apare „normă necunoscută" consecvent, în loc de cifre contradictorii între tabel și sumar' },
      { icon: '🟡', text: 'Export Excel: rândurile „Program 8 ore" aplică acum corect maparea de weekend (CO/CM/INST → L), la fel ca restul tabelului' }
    ]
  },
  'V2026.06.9': {
    title: 'Audit: corecții critice generare + import + securitate',
    items: [
      { icon: '🔴', text: 'Dublă alocare aceeași persoană (T1↔T2) în aceeași zi, care lăsa ture neumplute în modurile 1/2 — fixat la sursă' },
      { icon: '🟠', text: '„✕ Curăță" nu mai lasă generarea „agățată" — butoanele de generare dispar corect, nu se mai poate scrie o zi orfană' },
      { icon: '🟠', text: 'Import fișier de lună: nu mai poate șterge accidental toate celelalte luni/electricieni/echipaje (fișiere vechi fără câmpul „type" erau tratate greșit ca backup complet)' },
      { icon: '🟠', text: 'Import fișier de lună fără grafic valid e respins cu eroare, în loc să golească luna țintă raportând „succes"' },
      { icon: '🟠', text: 'Import fișier de lună: avertisment dacă fișierul conține electricieni cu alt nume dar același id ca cei locali (risc de tură atribuită persoanei greșite)' },
      { icon: '🔒', text: 'Securitate: setările organizației (Șef FOL, Responsabil Tehnic, Aprobat, Județ) sunt acum escapate — eliminat un risc de cod injectat prin fișier JSON partajat' }
    ]
  },
  'V2026.06.8': {
    title: 'Preview link generic, fără nume de formație',
    items: [
      { icon: '🔗', text: 'Link-ul partajat (WhatsApp/Facebook/Telegram) arăta uneori numele formației tale, luat din titlul paginii setat la runtime — acum preview-ul folosește mereu un titlu generic, static' }
    ]
  },
  'V2026.06.7': {
    title: 'Analiza moduri respectă CO/CM reale + fix config la reload',
    items: [
      { icon: '🏖️', text: 'Analiza moduri ținea cont greșit doar de electricieni disponibili integral — acum respectă CO/CM deja introduse manual în graficul lunii curente, inclusiv extensia de weekend' },
      { icon: '🐛', text: 'Câmpurile de configurare T1/T1A/T2/T2A/8h reveneau la valorile implicite din pagină la fiecare reîncărcare, chiar dacă graficul afișat fusese generat cu altă capacitate — acum se restaurează corect din ultima configurare salvată' }
    ]
  },
  'V2026.06.6': {
    title: 'Analiză moduri de generare',
    items: [
      { icon: '📈', text: 'Buton nou „Analiză moduri" — compară cele 4 moduri de generare pe baza echipajelor detectate automat și a configurației curente, arată care mod utilizează cel mai bine echipajele pe lună (fără să modifice graficul real)' }
    ]
  },
  'V2026.06.5': {
    title: 'Corecții export Excel + fairness rotație',
    items: [
      { icon: '📊', text: 'Exportul Excel afișează acum corect L în weekend pentru zilele cu CO/CM/Instruire, la fel ca pe ecran' },
      { icon: '⚖️', text: 'Fairness-ul din modurile de Rotație nu mai poate citi ore din altă lună dacă schimbi selectorul de lună/an în timpul generării pas cu pas' }
    ]
  },
  'V2026.06.4': {
    title: 'Rotații echitabile + mod nou + împerechere',
    items: [
      { icon: '⚖️', text: 'Alocare mult mai echitabilă în modurile de Rotație — corectate mai multe surse de dezechilibru (coliziuni de tură, T1A/T2A pierdute în weekend, reziduu de lună favorizând mereu același echipaj)' },
      { icon: '🔄', text: 'Mod nou de generare: Rotație T1-T2-L (3 zile) — ciclu simplu, simetric' },
      { icon: '🤝', text: 'Electricienii rămași fără pereche (partenerul e în CO/CM) sunt împerecheați automat între ei, în loc să lucreze singuri sau pe ture diferite' },
      { icon: '📅', text: 'Selector de interval pentru CO / CM / Instruire — alegi data de început și sfârșit, în loc să setezi zi cu zi' },
      { icon: '🏷️', text: 'Moduri de generare redenumite și numerotate (1–4) pentru claritate' },
      { icon: '👁️', text: 'Câmpurile T1A/T2A din configurare apar doar când modul selectat le poate folosi' },
      { icon: '🚫', text: 'Instruirea (INST) nu mai poate fi setată în weekend, la fel ca CO/CM' },
      { icon: '💬', text: 'Tooltipuri noi pe bara de sus și pe meniul Fișiere, cu denumiri clarificate' }
    ]
  },
  'V2026.06.3': {
    title: 'Instruire (INST) + reorganizare',
    items: [
      { icon: '🟢', text: 'Tură nouă INST (Instruire) — culoare verde, disponibilă în toate zilele, se contorizează în orele lucrate' },
      { icon: '📋', text: 'Electricienii cu program forțat 8h sunt grupați separat, sub „Program 8 ore", după Rural' },
      { icon: '🎨', text: 'Contrast îmbunătățit pe numele electricienilor — rânduri alternative și text bold' },
      { icon: '📖', text: 'Legendă actualizată cu INST și 8h — atât în manual cât și în subsolul tabelului' }
    ]
  },
  'V2026.06.2': {
    title: 'Actualizare iunie 2026 (2)',
    items: [
      { icon: '🏢', text: 'Date organizație persistente — setările (formație, șef FOL, responsabil tehnic) nu se mai pierd la actualizări sau import de grafic' },
      { icon: '👥', text: 'Echipaje flexibile — poți muta un electrician în alt echipaj de la o dată specifică, cu oricâte schimbări pe lună' },
      { icon: '✏️', text: 'Echipaje custom — pe lângă U1–U5 și R1–R5, poți crea echipaje cu orice denumire' },
      { icon: '💬', text: 'Explicații la hover — câmpurile din ferestre afișează acum o descriere când ții mouse-ul deasupra' },
      { icon: '📖', text: 'Manual reorganizat pe secțiuni (tab-uri): Configurare, Generare, Editare, Export' },
      { icon: '🛡️', text: 'Ștergerea unui electrician necesită acum confirmare în doi pași — nu mai poți șterge accidental' },
      { icon: '🌙', text: 'Corecții vizuale în modul întunecat pentru butoane și liste' }
    ]
  },
  'V2026.06.1': {
    title: 'Actualizare iunie 2026',
    items: [
      { icon: '👥', text: 'Echipaje flexibile — poți muta un electrician în alt echipaj de la o dată specifică, cu oricâte schimbări pe lună' },
      { icon: '✏️', text: 'Echipaje custom — pe lângă U1–U5 și R1–R5, poți crea echipaje cu orice denumire' },
      { icon: '💬', text: 'Explicații la hover — câmpurile din ferestre afișează acum o descriere când ții mouse-ul deasupra' },
      { icon: '📖', text: 'Manual reorganizat pe secțiuni (tab-uri): Configurare, Generare, Editare, Export' },
      { icon: '🛡️', text: 'Ștergerea unui electrician necesită acum confirmare în doi pași — nu mai poți șterge accidental' },
      { icon: '🌙', text: 'Corecții vizuale în modul întunecat pentru butoane și liste' }
    ]
  }
};

export const GROUPS = ['urban', 'rural'];

export const SHIFT_NAMES = ['L', 'T1', 'T2', 'T1A', 'T2A', 'CO', 'CM', '8', 'INST'];

export const SHIFT_HOURS = [0, 8, 8, 8, 8, 0, 0, 8, 8];   // ore pe valoarea turei (T1/T2/T1A/T2A/8/INST = 8h)

export const FUNC_NAMES = { emitent: 'Emitent', admitent: 'Admitent', electrician: 'Electrician', seftura: 'Șef tură' };

export function normalizeEmpFields(e) {
  if (!e || typeof e !== 'object') return e;
  e.category = e.category === 'rural' ? 'rural' : 'urban';
  e.functia = Object.prototype.hasOwnProperty.call(FUNC_NAMES, e.functia) ? e.functia : 'emitent';
  e.crew = typeof e.crew === 'string' ? e.crew.slice(0, 80) : '';
  e.forced8 = !!e.forced8;
  e.easterCalendar = e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox';
  const src = (e.crewOverrides && typeof e.crewOverrides === 'object' && !Array.isArray(e.crewOverrides)) ? e.crewOverrides : {};
  const out = {};
  for (const k in src) {
    if (!isValidDateKey(k) || typeof src[k] !== 'string') continue;
    const v = src[k].trim().slice(0, 80);
    if (v) out[k] = v;
  }
  e.crewOverrides = out;
  return e;
}

export const PREDEFINED_CREWS = ['U1','U2','U3','U4','U5','R1','R2','R3','R4','R5'];

export function defaultState() {
  const now = new Date();
  return {
    employees: [],
    config: { urban: { t1: 2, t1a: 0, t2: 2, t2a: 0, c8: 0 }, rural: { t1: 2, t1a: 0, t2: 2, t2a: 0, c8: 0 } },
    customCrews: [],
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
    genMode: 't12'
  };
}

export function getCrewForDay(emp, dk) {
  if (!emp.crewOverrides || Object.keys(emp.crewOverrides).length === 0) return emp.crew || '';
  const dates = Object.keys(emp.crewOverrides).filter(d => d <= dk).sort();
  if (dates.length === 0) return emp.crew || '';
  return emp.crewOverrides[dates[dates.length - 1]] || emp.crew || '';
}

export function addCrewToCustom(crew) {
  if (!crew || PREDEFINED_CREWS.includes(crew)) return;
  if (!state.customCrews) state.customCrews = [];
  if (!state.customCrews.includes(crew)) state.customCrews.push(crew);
}

export function populateCrewSelect(selectId, currentVal) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  // Nume de echipaj custom = text liber introdus de user (sau importat dintr-un JSON) — atât
  // atributul value="..." CÂT ȘI textul vizibil al opțiunii trebuie escapate separat: esc() nu
  // codifică ghilimelele (irelevante în conținut text, dar critice într-un atribut), de-asta
  // există escAttr() pt. value="..." — text-ul vizibil (era complet NEescapat înainte, gap
  // găsit acum) folosește esc() (bug latent, reproductibil prin UI normal: un nume de echipaj
  // cu `"` sau `<script>` rupea atributul / injecta cod la fiecare randare a select-ului).
  const all = ['', ...PREDEFINED_CREWS, ...(state.customCrews || [])];
  sel.innerHTML = all.map(c => '<option value="' + escAttr(c) + '"' + (c === (currentVal||'') ? ' selected' : '') + '>' + (c ? esc(c) : '—') + '</option>').join('');
}

export function populateCrewDatalist(datalistId) {
  const dl = document.getElementById(datalistId);
  if (!dl) return;
  const all = [...PREDEFINED_CREWS, ...(state.customCrews || [])];
  dl.innerHTML = all.map(c => '<option value="' + escAttr(c) + '">').join('');
}

export function addCustomCrewToList() {
  const inp = document.getElementById('modal-emp-crew-custom');
  const crew = inp.value.trim();
  if (!crew) return;
  addCrewToCustom(crew);
  const currentVal = document.getElementById('modal-emp-crew').value;
  populateCrewSelect('modal-emp-crew', currentVal);
  document.getElementById('modal-emp-crew').value = crew;
  populateCrewDatalist('crew-datalist-override');
  populateCrewSelect('new-emp-crew', '');
  inp.value = '';
  saveState();
}

export let pendingOverrides = {};

export function renderOverridesList() {
  const container = document.getElementById('crew-overrides-list');
  if (!container) return;
  const sorted = Object.keys(pendingOverrides).sort();
  if (sorted.length === 0) {
    container.innerHTML = '<span style="font-size:12px;color:var(--text-muted)">Nicio schimbare setată.</span>';
    return;
  }
  // `d` (cheia de dată din crewOverrides) poate veni dintr-un angajat IMPORTAT dintr-un fișier
  // JSON — nevalidat, potențial arbitrar, nu neapărat un format de dată curat. Interpolarea
  // directă în onclick="...('+d+')" (fost cod) era vulnerabilă la XSS dacă d conținea ghilimele.
  // Fix: atribut data-* (escapat de esc() ca orice alt text) + citire din dataset la click —
  // nu se mai construiește deloc un literal JS din date neîncrezute.
  container.innerHTML = sorted.map(d =>
    '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;font-size:13px">'
    + '<span style="color:var(--text-muted);min-width:90px">' + esc(d) + '</span>'
    + '<span style="font-weight:700;color:var(--text)">→ ' + esc(pendingOverrides[d]) + '</span>'
        + '<button data-override-date="' + escAttr(d) + '" data-action="remove-crew-override" style="background:none;border:none;color:var(--danger-text);cursor:pointer;font-size:16px;line-height:1;padding:0 4px">✕</button>'
    + '</div>'
  ).join('');
}

export function addCrewOverride() {
  const date = document.getElementById('override-date').value;
  const crew = document.getElementById('override-crew').value.trim();
  if (!date || !crew) { setStatus('Completează data și echipajul.', 'warn'); return; }
  pendingOverrides[date] = crew;
  addCrewToCustom(crew);
  document.getElementById('override-date').value = '';
  document.getElementById('override-crew').value = '';
  const currentCrewVal = document.getElementById('modal-emp-crew') ? document.getElementById('modal-emp-crew').value : '';
  populateCrewSelect('modal-emp-crew', currentCrewVal);
  populateCrewDatalist('crew-datalist-override');
  populateCrewSelect('new-emp-crew', '');
  renderOverridesList();
}

export function removeCrewOverride(date) {
  delete pendingOverrides[date];
  renderOverridesList();
}

export function migrateState(s) {
  s.employees.forEach(e => { if (!e.category || e.category === '8ore') e.category = 'urban'; if (!e.functia) e.functia = 'emitent'; if (!e.crew) e.crew = ''; if (!('forced8' in e)) e.forced8 = false; if (!e.crewOverrides) e.crewOverrides = {}; e.easterCalendar = e.easterCalendar === 'catholic' ? 'catholic' : 'orthodox'; });
  if (!s.customCrews) s.customCrews = [];
  if (!s.config) s.config = { urban: { t1: 2, t1a: 0, t2: 2, t2a: 0, c8: 0 }, rural: { t1: 2, t1a: 0, t2: 2, t2a: 0, c8: 0 } };
  if (s.config.tura1Count !== undefined) {
    s.config = { urban: { t1: s.config.tura1Count || 2, t1a: 0, t2: s.config.tura2Count || 2, t2a: 0, c8: 0 }, rural: { t1: s.config.tura1Count || 2, t1a: 0, t2: s.config.tura2Count || 2, t2a: 0, c8: 0 } };
  }
  GROUPS.forEach(g => { const c = s.config[g] || {}; if (c.t1a === undefined) c.t1a = 0; if (c.t2a === undefined) c.t2a = 0; if (c.c8 === undefined) c.c8 = 0; });
  if (!s.schedule) s.schedule = {};
  if (!s.preservedCOCM) s.preservedCOCM = {};
  if (!s.pinned) s.pinned = {};
  if (s.genDay === undefined) s.genDay = 0;
  if (s.genStats === undefined) s.genStats = null;
  if (s.genStats) Object.values(s.genStats).forEach(st => { if (st.inst === undefined) st.inst = 0; });
  if (s.genYear === undefined) s.genYear = 0;
  if (s.genMonth === undefined) s.genMonth = 0;
  if (s.genDim === undefined) s.genDim = 0;
  if (!s.org) s.org = { formatia: '', sefFOL: '', responsabilTehnic: '', aprobat: '', judet: '' };
  // Consecvent cu defaultState() (t12) — era 'full' aici, inconsistent (bug găsit la audit).
  if (!s.genMode) s.genMode = 't12';
}

export function addCustomCrewFromAdd() {
  const inp = document.getElementById('new-emp-crew-custom');
  const crew = inp.value.trim();
  if (!crew) return;
  addCrewToCustom(crew);
  populateCrewSelect('new-emp-crew', crew);
  populateCrewSelect('modal-emp-crew', document.getElementById('modal-emp-crew') ? document.getElementById('modal-emp-crew').value : '');
  populateCrewDatalist('crew-datalist-override');
  inp.value = '';
  saveState();
}

export function readConfig(g) {
  const el = id => document.getElementById('cfg-' + g + '-' + id);
  return { t1: Math.max(0, parseInt(el('t1').value) || 0), t1a: Math.max(0, parseInt(el('t1a').value) || 0), t2: Math.max(0, parseInt(el('t2').value) || 0), t2a: Math.max(0, parseInt(el('t2a').value) || 0), c8: Math.max(0, parseInt(el('c8').value) || 0) };
}

export function assignCategoryShifts(catEmps, stats, cfg, dk, assigned, weekend, day, skipTA) {
  const t1c = cfg.t1 || 0, t1ac = cfg.t1a || 0, t2c = cfg.t2 || 0, t2ac = cfg.t2a || 0, c8c = cfg.c8 || 0;
  if (catEmps.length === 0) return;
  // Turele fixate manual ocupa deja capacitatea configurata: scadem din locurile libere.
  const pins = (state.pinned && state.pinned[dk]) || {};
  const cat = catEmps[0].category || 'urban';
  const pinCount = v => {
    let n = 0;
    for (const eid in pins) {
      if (pins[eid] !== v) continue;
      const emp = state.employees.find(e => String(e.id) === eid);
      if (emp && (emp.category || 'urban') === cat) n++;
    }
    return n;
  };
  const t1r = Math.max(0, t1c - pinCount(1)), t1ar = Math.max(0, t1ac - pinCount(3));
  const t2r = Math.max(0, t2c - pinCount(2)), t2ar = Math.max(0, t2ac - pinCount(4));
  const c8r = Math.max(0, c8c - pinCount(7));
  if (t1r + t1ar + t2r + t2ar + c8r === 0) return;

  // Rule: max 4 consecutive working days — employees with consec >= 4 MUST get a free day (L)
  const MAX_CONSEC = 4;
  // Rule: max 5 zile lucrate pe săptămâna calendaristică (Luni-Duminică) — se aplică la TOATE
  // turele (T1/T2/T1A/T2A/8h) de la această etapă, nu doar la T1A/T2A/8h cum era înainte (bug
  // audit: cineva putea lucra 6+ zile pe T1/T2 fără nicio protecție săptămânală).
  // new Date normalizează automat zilele ≤0 spre luna anterioară, ca săptămânile de la
  // început de lună să se calculeze corect peste graniță.
  const dkPartsW = dk.split('-');
  const yrW = parseInt(dkPartsW[0]), moW = parseInt(dkPartsW[1]);
  const dowW = new Date(yrW, moW - 1, day).getDay();
  const weekStartW = day + (dowW === 0 ? -6 : 1 - dowW);
  function weekCount(empId) {
    let wc = 0;
    for (let dd = weekStartW; dd < day; dd++) {
      const realDate = new Date(yrW, moW - 1, dd);
      const cdk = dateKey(realDate.getFullYear(), realDate.getMonth() + 1, realDate.getDate());
      const v = state.schedule[cdk]?.[String(empId)];
      if (v >= 1 && v <= 4 || v === 7 || v === 8) wc++;
    }
    return wc;
  }
  const available = catEmps.filter(e => (!stats[e.id] || stats[e.id].consec < MAX_CONSEC) && weekCount(e.id) < 5);

  // group available employees by crew (non-crew each get solo group)
  const groups = {};
  available.forEach(e => {
    const key = getCrewForDay(e, dk) || '__' + e.id;
    if (!groups[key]) groups[key] = [];
    groups[key].push(e);
  });
  // Cei rămași fără pereche azi (partenerul e în CO/CM, sau angajatul n-are echipaj setat deloc)
  // sunt împerecheați TEMPORAR între ei, determinist după id — practic (electricienii nu
  // lucrează singuri) și mai corect pentru fairness decât tratarea ca indivizi separați, care
  // putea duce la doi orfani lucrând pe ture DIFERITE în aceeași zi (unul T1, altul T2).
  // Aceeași logică ca în assignRotationShifts, pt. modurile de rotație.
  const rawCrews = Object.values(groups);
  const soloGroups = rawCrews.filter(c => c.length === 1).sort((a, b) => a[0].id - b[0].id);
  const pairedGroups = rawCrews.filter(c => c.length >= 2);
  const tempPairs = [];
  for (let i = 0; i + 1 < soloGroups.length; i += 2) tempPairs.push([...soloGroups[i], ...soloGroups[i + 1]]);
  const leftoverSolo = soloGroups.length % 2 ? [soloGroups[soloGroups.length - 1]] : [];
  const crews = [...pairedGroups, ...tempPairs, ...leftoverSolo];

  function avg(c, field) {
    return c.reduce((s, e) => s + stats[e.id][field], 0) / c.length;
  }

  function assignShift(crewsArr, count, shiftVal, sortField, softPrefer, hardBlock) {
    // Doar echipaje ÎNCĂ complet neasignate azi — verificat direct în state.schedule (sursa de
    // adevăr), nu prin lista `remaining` întoarsă de apelul anterior. `remaining` exclude doar
    // echipajele plasate INTEGRAL (`result`); un echipaj din care fallback-ul individual a tras
    // UN singur membru (mai jos) rămâne totuși în `remaining` cu ambii membri — la tura URMĂTOARE
    // din aceeași zi putea fi plasat din nou integral, suprascriind membrul deja asignat (bug găsit
    // la audit: persoana "sare" din T1 în T2, tura inițială rămâne neacoperită).
    const unassignedToday = crewsArr.filter(c => c.every(e => state.schedule[dk][String(e.id)] === undefined));
    // Hard block: regulă reală de siguranță (T2 ieri → nu T1/T1A azi) — niciun echipaj/individ
    // care o încalcă nu poate fi folosit pt. acest slot, nici măcar ca rezervă de completare.
    const candidates = (hardBlock && hardBlock.length)
      ? unassignedToday.filter(c => c.every(e => stats[e.id].yesterday === null || !hardBlock.includes(stats[e.id].yesterday)))
      : unassignedToday;
    // Fairness (ore acumulate) e ÎNTOTDEAUNA criteriul principal — softPrefer (evită repetarea
    // aceleiași ture ieri, doar variație) intervine STRICT ca departajare la egalitate de ore,
    // niciodată nu suprascrie fairness-ul. Înainte, softPrefer înlocuia complet lista de
    // candidați (excludea pe oricine a lucrat ieri tura respectivă, chiar și pe cel cu cele mai
    // puține ore din toată luna) — bug găsit de user: un echipaj rămânea mereu ultimul, oricât
    // de mult rămânea în urmă la ore, pentru că "preferința de varietate" îl exclude sistematic.
    const pool = [...candidates];
    pool.sort((a, b) => {
      const da = avg(a, 'total'), db = avg(b, 'total');
      if (da !== db) return da - db;
      if (softPrefer && softPrefer.length) {
        const aOK = a.every(e => stats[e.id].yesterday === null || !softPrefer.includes(stats[e.id].yesterday));
        const bOK = b.every(e => stats[e.id].yesterday === null || !softPrefer.includes(stats[e.id].yesterday));
        if (aOK !== bOK) return aOK ? -1 : 1;
      }
      return avg(a, sortField) - avg(b, sortField);
    });
    let placed = 0;
    const result = [];
    for (const c of pool) {
      if (placed + c.length > count) continue;
      c.forEach(e => { state.schedule[dk][String(e.id)] = shiftVal; assigned.push(e.id); });
      placed += c.length;
      result.push(c);
    }
    // fill remaining slots with individuals from unused crews (doar dintre candidates — cei
    // hard-blocați rămân excluși și aici, dar softPrefer e doar preferință, nu excludere: dacă
    // TOȚI cei rămași ar fi altfel excluși, capacitatea configurată tot se umple cât se poate —
    // bug găsit de user: T1=4 configurat, dar umplut doar cu 2 în multe zile pt. că fallback-ul
    // vechi excludea definitiv pe oricine lucrase ieri, chiar și când nu exista nicio alternativă.
    if (placed < count) {
      const indiv = [];
      candidates.filter(c => !result.includes(c)).forEach(c => c.forEach(e => indiv.push(e)));
      // Fairness (total ore) e criteriul principal; softPrefer doar departajează la egalitate —
      // al doilea .sort() de mai jos NU mai suprascrie complet ordinea (bug: cele două sortări
      // separate anulau reciproc efectul softPrefer, dar asta nu era cauza principală a
      // dezechilibrului, doar o inconsistență cu partea de echipaje, corectată acum la fel).
      indiv.sort((a, b) => {
        const ta = stats[a.id].total, tb = stats[b.id].total;
        if (ta !== tb) return ta - tb;
        if (softPrefer && softPrefer.length) {
          const aOK = stats[a.id].yesterday === null || !softPrefer.includes(stats[a.id].yesterday);
          const bOK = stats[b.id].yesterday === null || !softPrefer.includes(stats[b.id].yesterday);
          if (aOK !== bOK) return aOK ? -1 : 1;
        }
        return 0;
      });
      for (const e of indiv) {
        if (placed >= count) break;
        state.schedule[dk][String(e.id)] = shiftVal;
        assigned.push(e.id);
        placed++;
      }
    }
    const deficit = count - placed;
    return { remaining: crewsArr.filter(c => !result.includes(c)), deficit: deficit > 0 ? deficit : 0 };
  }

  let remaining = [...crews];
  let r;
  if (day % 2 === 0) {
    r = assignShift(remaining, t2r, 2, 't2', [2]); remaining = r.remaining;
    r = assignShift(remaining, t1r, 1, 't1', [1], [2]); remaining = r.remaining;
  } else {
    r = assignShift(remaining, t1r, 1, 't1', [1], [2]); remaining = r.remaining;
    r = assignShift(remaining, t2r, 2, 't2', [2]); remaining = r.remaining;
  }
  if (!weekend && !skipTA) {
    // Cap-ul de 5 zile/săptămână e deja aplicat mai sus, la `available` — acoperă acum T1/T2
    // ȘI T1A/T2A/8h uniform, nu mai e nevoie de un filtru separat aici (era dublură/bug audit:
    // înainte se aplica DOAR aici, lăsând T1/T2 complet neprotejate de regula săptămânală).
    r = assignShift(remaining, t1ar, 3, 't1a', false, [2]); remaining = r.remaining;
    r = assignShift(remaining, t2ar, 4, 't2a', false); remaining = r.remaining;
  }
  // c8 (8h) e independent de T1A/T2A — nu ar trebui legat de `skipTA`. Înainte era alocat DOAR în
  // modul „full", deși câmpul de configurare rămâne vizibil (și editabil) și în „t12" (nu are
  // clasa .ta-field) — userul îl configura, aplicația îl ignora silențios (bug găsit la audit).
  if (!weekend) {
    r = assignShift(remaining, c8r, 7, 'c8', false); remaining = r.remaining;
  }
}

export function assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, ROTATION) {
  if (!ROTATION) ROTATION = [1, 3, 2, 0, 1, 4, 2, 0];
  const CYCLE_LEN = ROTATION.length;
  const eligible = emps.filter(e => !e.forced8 && !assigned.includes(e.id));
  // Group by effective crew
  const crews = {};
  eligible.forEach(e => {
    const key = getCrewForDay(e, dk) || '__' + e.id;
    if (!crews[key]) crews[key] = [];
    crews[key].push(e);
  });
  // Full crews (≥2) rotate as a block; partial crews (ex. partenerul e în CO/CM) feed the
  // individual pool
  const fullCrews = [];
  let individuals = [];
  Object.values(crews).forEach(c => {
    if (c.length >= 2) { fullCrews.push(c); }
    else { individuals.push(c[0]); }
  });
  individuals.sort((a, b) => a.id - b.id);
  // Cei rămași fără pereche (de obicei partenerul e în CO/CM) sunt împerecheați TEMPORAR între
  // ei, din echipaje diferite dar aceeași categorie — practic (electricienii nu lucrează
  // singuri) și mai corect pentru fairness: un „echipaj temporar" de 2 concurează normal pentru
  // capacitate, în loc să rămână individ solo (capacitate 1), ușor blocat de echipajele complete.
  const tempPairs = [];
  GROUPS.forEach(cat => {
    const catIndiv = individuals.filter(e => (e.category || 'urban') === cat);
    for (let i = 0; i + 1 < catIndiv.length; i += 2) tempPairs.push([catIndiv[i], catIndiv[i + 1]]);
  });
  const pairedIds = new Set(tempPairs.flat().map(e => e.id));
  individuals = individuals.filter(e => !pairedIds.has(e.id));
  fullCrews.push(...tempPairs);
  fullCrews.sort((a, b) => a[0].id - b[0].id);
  const limits = {}, used = {};
  const pins = (state.pinned && state.pinned[dk]) || {};
  const pinCount = (g, v) => {
    let n = 0;
    for (const eid in pins) {
      if (pins[eid] !== v) continue;
      const emp = state.employees.find(e => String(e.id) === eid);
      if (emp && (emp.category || 'urban') === g) n++;
    }
    return n;
  };
  GROUPS.forEach(g => {
    const c = cfgs[g];
    limits[g] = {
      t1: Math.max(0, (c.t1 || 0) - pinCount(g, 1)),
      t1a: weekend ? 0 : Math.max(0, (c.t1a || 0) - pinCount(g, 3)),
      t2: Math.max(0, (c.t2 || 0) - pinCount(g, 2)),
      t2a: weekend ? 0 : Math.max(0, (c.t2a || 0) - pinCount(g, 4))
    };
    used[g] = { t1:0, t1a:0, t2:0, t2a:0 };
  });
  const MAX_CONSEC = 4;
  // Max 5 zile lucrate pe săptămâna calendaristică (Luni-Duminică) — aceeași regulă ca în
  // full/t12, lipsea complet din modul de rotație (bug găsit la audit). new Date normalizează
  // automat zilele <1 spre luna anterioară, ca să conteze corect și săptămânile de la
  // început de lună.
  const dkParts0 = dk.split('-');
  const yr0 = parseInt(dkParts0[0]), mo0 = parseInt(dkParts0[1]);
  const dow0 = new Date(yr0, mo0 - 1, day).getDay();
  const weekStart = day + (dow0 === 0 ? -6 : 1 - dow0);
  function weekCount(empId) {
    let wc = 0;
    for (let dd = weekStart; dd < day; dd++) {
      const realDate = new Date(yr0, mo0 - 1, dd);
      const cdk = dateKey(realDate.getFullYear(), realDate.getMonth() + 1, realDate.getDate());
      const v = state.schedule[cdk]?.[String(empId)];
      if (v >= 1 && v <= 4 || v === 7 || v === 8) wc++;
    }
    return wc;
  }
  function doAssign(list, sv) {
    if (sv === 0) return;
    const key = sv === 1 ? 't1' : sv === 2 ? 't2' : sv === 3 ? 't1a' : sv === 4 ? 't2a' : null;
    if (!key) return;
    // Max 4 zile consecutive lucrate — dacă oricare membru al echipajului/individul e deja
    // la limită, tot grupul primește L în loc de tura dorită (aceeași regulă ca în full/t12).
    if (list.some(e => genStats[e.id] && genStats[e.id].consec >= MAX_CONSEC)) return;
    // Max 5 zile lucrate pe săptămână — vezi mai sus.
    if (list.some(e => weekCount(e.id) >= 5)) return;
    // T2 blochează T1/T1A a doua zi (gap de 8h între ture) — aceeași regulă ca în full/t12.
    // Ciclul propriu (8 sau 3 zile) nu produce natural T2→T1, dar rotația de bloc poate crea
    // un salt de fază la granița dintre blocuri; verificarea explicită acoperă și acel caz.
    if ((sv === 1 || sv === 3) && list.some(e => genStats[e.id] && genStats[e.id].yesterday === 2)) return;
    const cat = list[0].category || 'urban';
    if (!limits[cat] || used[cat][key] + list.length > limits[cat][key]) return;
    list.forEach(e => { state.schedule[dk][String(e.id)] = sv; assigned.push(e.id); });
    used[cat][key] += list.length;
  }
  // Fiecare echipaj/individ urmează ciclul de 8 zile T1→T1A→T2→L→..., dar cu 2 particularități:
  // 1. Fairness: când mai multe echipaje vor ACEEAȘI tură în ACEEAȘI zi și limita numerică nu ajunge
  //    pentru toate, câștigă cel cu mai puține ore acumulate luna curentă — nu mai câștigă mereu id-ul mai mic.
  // 2. Rotație de bloc: dacă sunt mai mult de 4 echipaje/grup, ciclul ROTATION are o simetrie de
  //    perioadă 4 (T1/T2/L se repetă, doar T1A/T2A diferă) — cu 5+ echipaje, cel puțin o pereche va
  //    cere mereu aceeași tură în aceeași zi. Ca să nu cadă mereu pe aceeași pereche (ex. mereu U1↔U5),
  //    poziția fiecărui echipaj în ciclu se decalează la fiecare bloc de 8 zile, astfel încât perechea
  //    care „se ciocnește" se rotește printre toate echipajele pe parcursul lunii.
  // genStats direct, nu getEmployeeStats(id).hours — acela citește din state.currentYear/Month
  // (setate de dropdown-urile lună/an din DOM), nu din luna generată efectiv (genYear/genMonth).
  // Dacă userul schimbă dropdown-ul lună/an în timpul unei generări pas-cu-pas, fairness-ul
  // ajungea să citească silent orele altei luni (bug găsit la audit).
  const hoursOf = list => genStats[list[0].id] ? genStats[list[0].id].total : 0;
  // Faza ciclului se calculează din numărul ABSOLUT de zile (de la epoca Unix), nu din ziua
  // lunii (care se resetează la 1 în fiecare lună). Astfel ciclul curge CONTINUU peste granițele
  // dintre luni — nu mai există un salt de fază la trecerea lună→lună care putea produce un
  // T2→T1 ilegal chiar pe ziua 1 (blocat de regula de gap → tura rămânea complet neacoperită).
  // Reziduul lunilor cu 31 de zile se rotește oricum natural între echipaje, pentru că lungimile
  // de lună diferă (31 % CYCLE_LEN ≠ 0), deci fiecare lună începe într-un punct diferit al ciclului
  // — nu mai e nevoie de `monthSeed`.
  const absDay = Math.round(new Date(dk + 'T00:00:00Z').getTime() / 86400000);
  const blockAbs = Math.floor(absDay / CYCLE_LEN);
  // Detectează dacă n echipaje pot exista fără coliziune de tură pe acest ROTATION — nu e
  // suficient n<=CYCLE_LEN (idx unic nu garantează valoare unică: ROTATION poate avea aceeași
  // tură pe poziții diferite, ex. T1 la poz. 0 ȘI 4 în ciclul de 8 zile). Verifică direct: există
  // vreo zi în care două idx din [0,n) cer aceeași tură reală (L exclus, nu produce conflict)?
  // IMPORTANT: verifică și varianta cu phaseFallback aplicat (T1A→T1, T2A→T2) — o poziție din
  // ciclu poate cădea pe orice zi a săptămânii de-a lungul lunii, deci fallback-ul poate crea
  // coliziuni noi (ex. T1 la poz. 0 ȘI 1 dacă poz. 1 era T1A) pe care varianta de bază nu le
  // arată. `remapPossible` e adevărat ori de câte ori fallback-ul de mai jos ar putea remapa
  // vreodată poziția respectivă (fie pt. că T1A e folosit activ — remap doar în weekend — fie
  // pt. că T1A e dezactivat complet dar T1 are capacitate — remap ÎN FIECARE zi, nu doar weekend);
  // verificarea conservativă (worst-case) e sigură chiar dacă remap-ul nu se întâmplă chiar în
  // fiecare zi din lună — la fel ca înainte, doar cu condiția de declanșare extinsă.
  function hasCollision(n, cat) {
    const c = cfgs[cat] || {};
    const remapPossibleT1A = (c.t1a || 0) > 0 || (c.t1 || 0) > 0;
    const remapPossibleT2A = (c.t2a || 0) > 0 || (c.t2 || 0) > 0;
    const remapped = ROTATION.map(v => (v === 3 && remapPossibleT1A) ? 1 : (v === 4 && remapPossibleT2A) ? 2 : v);
    function check(arr) {
      for (let D = 0; D < CYCLE_LEN; D++) {
        const seen = new Set();
        for (let idx = 0; idx < n; idx++) {
          const v = arr[(idx + D) % CYCLE_LEN];
          if (v === 0) continue;
          if (seen.has(v)) return true;
          seen.add(v);
        }
      }
      return false;
    }
    return check(ROTATION) || check(remapped);
  }

  // Două motive DISTINCTE pt. care o fază T1A/T2A nu poate rămâne T1A/T2A, tratate separat:
  // 1. Formația NU folosește deloc T1A/T2A (config = 0) — atunci acea tură pur și simplu nu
  //    există în programul real al formației, indiferent de zi. Faza cade mereu pe echivalentul
  //    principal (T1A→T1), în FIECARE zi (nu doar weekend) — altfel echipajul pierde o zi
  //    lucrătoare întreagă de fiecare dată când ciclul îi cere o tură care nu există (bug găsit
  //    la audit: cu T1A/T2A=0 — configurația implicită a aplicației — modul „Rotație 8 zile"
  //    pierdea ~56h/lună/persoană, cu T1/T2 configurate și capacitate liberă).
  // 2. Formația FOLOSEȘTE T1A/T2A în timpul săptămânii (config > 0), dar tura e blocată STRUCTURAL
  //    doar sâmbătă/duminică (regulă de business, independentă de config) — faza cade pe
  //    echivalentul principal DOAR în weekend, ca înainte.
  // În ambele cazuri, fallback-ul nu inventează cerere unde nu exista una reală: dacă și T1A ȘI T1
  // sunt 0, rămâne L (nimic de redirecționat spre).
  const phaseFallback = (sv, cat) => {
    const c = cfgs[cat] || {};
    if (sv === 3) {
      if ((c.t1a || 0) === 0) return (c.t1 || 0) > 0 ? 1 : sv;
      if (weekend) return 1;
    }
    if (sv === 4) {
      if ((c.t2a || 0) === 0) return (c.t2 || 0) > 0 ? 2 : sv;
      if (weekend) return 2;
    }
    return sv;
  };

  // Rotația de fază (idx/block) se calculează SEPARAT per categorie (urban/rural). Limitele
  // numerice sunt per-categorie — dacă idx s-ar calcula pe lista combinată urban+rural, numărul
  // de „competitori" (nCrews) ar fi greșit (ex. 10 în loc de 5) și ar strica matematica de
  // anti-coliziune derivată pentru dimensiunea reală a fiecărui grup.

  // Rotația de bloc e necesară DOAR când există coliziune structurală reală (`ROTATION` repetă
  // aceeași tură pe poziții din intervalul [0,n) — vezi `hasCollision`). Când NU există coliziune,
  // idx rămâne fix (i) — fiecare echipaj ține un ciclu perfect continuu T1→T2→L→..., iar `absDay`
  // asigură continuitatea peste granițele de lună. Când EXISTĂ coliziune, blocul (bazat tot pe
  // `absDay`, continuu) se decalează la fiecare CYCLE_LEN zile, rotind perechea care se ciocnește.
  function blockFor(n, cat) { return hasCollision(n, cat) ? blockAbs : 0; }

  // Pass 1: complete crews by crew rotation, prioritizate după ore acumulate la conflict
  const crewWants = [];
  GROUPS.forEach(cat => {
    const catCrews = fullCrews.filter(c => (c[0].category || 'urban') === cat);
    const n = catCrews.length;
    const catBlock = blockFor(n, cat);
    catCrews.forEach((crew, i) => {
      const idx = n > 0 ? (i + catBlock) % n : i;
      crewWants.push({ crew, sv: phaseFallback(ROTATION[(idx + absDay) % CYCLE_LEN], cat) });
    });
  });
  crewWants.sort((a, b) => hoursOf(a.crew) - hoursOf(b.crew) || a.crew[0].id - b.crew[0].id);
  crewWants.forEach(w => doAssign(w.crew, w.sv));

  // Spillover: dacă un echipaj/individ a vrut T1 sau T2 dar a fost respins (capacitatea acelei
  // ture era deja ocupată), încearcă tura alternativă (T1↔T2) înainte să rămână fără nimic.
  // Necesar când T1/T2 au capacități ASIMETRICE (ex. T1=4, T2=2) — ciclul de rotație poate
  // trimite într-o zi mai multe echipaje spre T2 decât încape, lăsând T1 parțial gol în timp ce
  // echipajele respinse de la T2 rămân pe L, deși ar fi putut umple T1. `doAssign` verifică
  // oricum toate regulile (capacitate, gap, MAX_CONSEC), deci încercarea e sigură.
  function spillover(list, sv) {
    if (sv !== 1 && sv !== 2) return;
    if (state.schedule[dk][String(list[0].id)] !== undefined) return;
    doAssign(list, sv === 1 ? 2 : 1);
  }
  crewWants.forEach(w => spillover(w.crew, w.sv));

  // Pass 2: individuals by individual rotation, aceeași regulă de fairness, tot separat per categorie
  const indivWants = [];
  GROUPS.forEach(cat => {
    const catIndiv = individuals.filter(e => (e.category || 'urban') === cat);
    const n = catIndiv.length;
    const catBlock = blockFor(n, cat);
    catIndiv.forEach((emp, i) => {
      const idx = n > 0 ? (i + catBlock) % n : i;
      indivWants.push({ emp, sv: phaseFallback(ROTATION[(idx + absDay) % CYCLE_LEN], cat) });
    });
  });
  indivWants.sort((a, b) => hoursOf([a.emp]) - hoursOf([b.emp]) || a.emp.id - b.emp.id);
  indivWants.forEach(w => doAssign([w.emp], w.sv));
  indivWants.forEach(w => spillover([w.emp], w.sv));
}

// Reconstruiește genStats DIRECT din state.schedule (sursa de adevăr), pentru zilele
// 1..uptoDayExclusive-1 ale lunii date. Unică sursă folosită de startGeneration/prevDay/
// generateNextDay/generateAll — înainte exista logica DUPLICATĂ, ușor divergentă (varianta din
// startGeneration seta `yesterday` doar dacă `v>0`, lăsând-o stale pe zilele L; varianta din
// prevDay era corectă). Iterează TOȚI angajații curenți (nu doar cheile prezente în ziua
// respectivă), ca o zi lipsă/incompletă să reseteze corect `consec`, nu doar s-o sară.
//
// Pornește de la coada lunii precedente: altfel, la începutul fiecărei luni (uptoDayExclusive = 1)
// `yesterday` și `consec` reveneau la null/0 și regulile MAX_CONSEC și gap-ul T2→T1 erau ocolite
// exact pe 1 ale lunii — apăreau serii de 5+ zile și T1 după T2 din ultima zi a lunii anterioare
// (bug găsit cu harness-ul headless, year.mjs --mode=rotation*).
export const isWorkedShiftValue = v => (v >= 1 && v <= 4) || v === 7 || v === 8;

export function rebuildGenStats(year, month, uptoDayExclusive) {
  const gs = {};
  state.employees.forEach(e => { gs[e.id] = { total: 0, t1: 0, t2: 0, t1a: 0, t2a: 0, c8: 0, inst: 0, yesterday: null, consec: 0 }; });
  // Starea de la finalul lunii precedente (inclusiv seria care traversează granița).
  const prevY = month === 1 ? year - 1 : year;
  const prevM = month === 1 ? 12 : month - 1;
  const prevDim = daysInMonth(prevY, prevM);
  state.employees.forEach(e => {
    const s = gs[e.id];
    const lastV = (state.schedule[dateKey(prevY, prevM, prevDim)] || {})[String(e.id)];
    s.yesterday = lastV !== undefined ? lastV : null;
    let run = 0;
    for (let back = 0; back < 5; back++) {
      const d = new Date(prevY, prevM - 1, prevDim - back);
      const v = (state.schedule[dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate())] || {})[String(e.id)];
      if (isWorkedShiftValue(v)) run++; else break;
    }
    s.consec = run;
  });
  for (let d = 1; d < uptoDayExclusive; d++) {
    const dk = dateKey(year, month, d);
    const dayData = state.schedule[dk] || {};
    state.employees.forEach(e => {
      const v = dayData[String(e.id)];
      const s = gs[e.id];
      if (v === 1) { s.t1++; s.total++; }
      else if (v === 2) { s.t2++; s.total++; }
      else if (v === 3) { s.t1a++; s.total++; }
      else if (v === 4) { s.t2a++; s.total++; }
      else if (v === 7) { s.c8++; s.total++; }
      else if (v === 8) { s.inst++; s.total++; }
      s.yesterday = v !== undefined ? v : null;
      if (isWorkedShiftValue(v)) { s.consec++; } else { s.consec = 0; }
    });
  }
  return gs;
}

export function catLabel(c) { return { urban: 'Urban', rural: 'Rural' }[c] || c; }

export function catShort(c) { return { urban: 'U', rural: 'R' }[c] || '?'; }

// workingDays(y, m) stă în src/core/domain/holidays.js (o folosește și Dispecerul, cu 6h/zi) — nu o re-defini aici.

// ── Analiză moduri ──────────────────────────────────────────────────────
// Simulează pe rând toate cele 6 moduri de generare, pentru luna selectată
// curent, folosind exact motorul real de generare (generateDay), pe o copie
// izolată a state.schedule/genStats — starea reală nu e atinsă (backup +
// restore complet la final, saveState() dezactivat temporar cât timp rulează
// simulările, ca autosave-ul din generateDay() să nu scrie variante
// intermediare peste datele reale din localStorage/IndexedDB).
export function groupByEffectiveCrew(emps, dk) {
  const groups = {};
  emps.forEach(e => {
    const key = getCrewForDay(e, dk) || ('__' + e.id);
    if (!groups[key]) groups[key] = [];
    groups[key].push(e);
  });
  return groups;
}

export function computeCategoryAnalysis(cat, year, month, dim) {
  const catEmps = state.employees.filter(e => (e.category || 'urban') === cat && !e.forced8);
  if (catEmps.length === 0) return null;
  const staticCrews = {};
  catEmps.forEach(e => { const k = e.crew || ('__' + e.id); (staticCrews[k] = staticCrews[k] || []).push(e); });
  const fullCrewCount = Object.values(staticCrews).filter(c => c.length >= 2).length;
  const soloCount = Object.values(staticCrews).filter(c => c.length === 1).length;

  let totalWorked = 0, totalGroupDays = 0, fullUtilDays = 0;
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(year, month, d);
    const dayGroups = groupByEffectiveCrew(catEmps, dk);
    const vals = Object.values(dayGroups);
    let worked = 0, available = 0;
    vals.forEach(g => {
      const memberVals = g.map(e => state.schedule[dk] ? state.schedule[dk][String(e.id)] : undefined);
      // Un echipaj integral în CO/CM azi nu era niciodată DISPONIBIL — nu ar trebui să scadă
      // utilizarea raportată (numitorul), la fel cum un om în concediu legal nu e o "capacitate
      // irosită". Fără asta, utilPct arăta mai rău decât realitatea de fiecare dată când exista
      // concediu în echipă (bug găsit la audit).
      const allOnLeave = memberVals.every(v => v === 5 || v === 6);
      if (allOnLeave) return;
      available++;
      // "activ" = CEL PUȚIN un membru lucrează, nu doar primul din listă — un echipaj cu
      // membri pe ture diferite (split legitim, ex. capacitate impară față de mărimea echipajului)
      // era raportat greșit ca inactiv dacă tocmai primul membru avea L (bug găsit la audit).
      if (memberVals.some(v => v >= 1 && v <= 4)) worked++;
    });
    totalWorked += worked;
    totalGroupDays += available;
    if (available > 0 && worked === available) fullUtilDays++;
  }
  const utilPct = totalGroupDays > 0 ? (totalWorked / totalGroupDays * 100) : 0;
  const avgPerDay = totalWorked / dim;

  // conflicte reale: max 4 consecutive, max 5/săptămână, gap T2->T1/T1A. Citește și zilele
  // dinaintea zilei 1 (din luna reală anterioară, dacă a fost vreodată generată) pt. săptămâna
  // care traversează granița de lună — altfel o violare reală, ce se întinde peste graniță, nu
  // era niciodată văzută de analiză (bug găsit la audit; generatorul real deja face asta corect).
  const violations = [];
  const readV = (empId, y, m, d) => {
    if (d < 1) { const pm = m === 1 ? 12 : m - 1, py = m === 1 ? y - 1 : y; const pdim = daysInMonth(py, pm); d += pdim; m = pm; y = py; }
    const dk = dateKey(y, m, d);
    return state.schedule[dk] ? state.schedule[dk][String(empId)] : undefined;
  };
  catEmps.forEach(emp => {
    let consec = 0, maxConsec = 0, prevV = null;
    for (let d = 1; d <= dim; d++) {
      const v = readV(emp.id, year, month, d);
      const worked = (v >= 1 && v <= 4) || v === 7 || v === 8;
      if (worked) { consec++; maxConsec = Math.max(maxConsec, consec); } else { consec = 0; }
      if (prevV === 2 && (v === 1 || v === 3)) violations.push('gap');
      prevV = v;
    }
    if (maxConsec > 4) violations.push('consec');
    const weekStarts = new Set();
    for (let d = 1; d <= dim; d++) {
      const dow = new Date(year, month - 1, d).getDay();
      weekStarts.add(d + (dow === 0 ? -6 : 1 - dow));
    }
    weekStarts.forEach(ws => {
      let wc = 0;
      for (let dd = ws; dd <= ws + 6; dd++) {
        const v2 = readV(emp.id, year, month, dd);
        if ((v2 >= 1 && v2 <= 4) || v2 === 7 || v2 === 8) wc++;
      }
      if (wc > 5) violations.push('weekly');
    });
  });

  const hoursArr = catEmps.map(e => getEmployeeStats(e.id).hours);
  return {
    fullCrewCount, soloCount, avgPerDay, utilPct, fullUtilDays, dim,
    minH: Math.min(...hoursArr), maxH: Math.max(...hoursArr), spread: Math.max(...hoursArr) - Math.min(...hoursArr),
    violations: violations.length
  };
}

export const ANALYZE_MODES = [
  { key: 'full', label: '1) T1/T2 + T1A/T2A' },
  { key: 't12', label: '2) Zilnic T1/T2' },
  { key: 'rotation', label: '3) Rotație 8 zile' },
  { key: 'rotation3', label: '4) Rotație T1-T2-L' },
  { key: 'rotation5', label: '5) Rotație T1-T1A-T2-T2A-L' },
  { key: 'rotation4', label: '6) Rotație T1-T1A-T2-L' }
];

export function analyzeModes() {
  if (state.employees.length === 0) { setStatus('Adaugă cel puțin un electrician pentru analiză.', 'warn'); return; }
  const year = state.currentYear, month = state.currentMonth;
  const dim = daysInMonth(year, month);
  const cfgs = {};
  GROUPS.forEach(g => cfgs[g] = readConfig(g));

  const backup = {
    schedule: JSON.parse(JSON.stringify(state.schedule)),
    genStats: genStats ? JSON.parse(JSON.stringify(genStats)) : null,
    genDay, genYear, genMonth, genDim,
    genCOCM: JSON.parse(JSON.stringify(genCOCM)),
    genMode: state.genMode
  };
  // CO/CM deja introduse manual în graficul REAL al lunii curente trebuie respectate în
  // simulare — altfel analiza răspunde la întrebarea greșită ("dacă nimeni nu ar fi în
  // concediu"), nu la cea reală ("cu concediile/lipsurile deja introduse"). Se extrag din
  // backup ÎNAINTE de a goli state.schedule, apoi se re-seedează ca genCOCM la fiecare mod —
  // generateDay() le tratează la fel ca orice CO/CM preexistent (inclusiv extensia de weekend).
  const realCOCM = {};
  for (const dk in backup.schedule) {
    for (const eid in backup.schedule[dk]) {
      const v = backup.schedule[dk][eid];
      if (v === 5 || v === 6) { if (!realCOCM[dk]) realCOCM[dk] = {}; realCOCM[dk][eid] = v; }
    }
  }
  const realSaveState = saveState;
  saveState = function () { return Promise.resolve(); };

  const perMode = {};
  try {
    ANALYZE_MODES.forEach(({ key: mode }) => {
      state.schedule = {};
      genCOCM = JSON.parse(JSON.stringify(realCOCM));
      state.genMode = mode;
      genYear = year; genMonth = month; genDim = dim; genDay = 0;
      genStats = {};
      state.employees.forEach(e => { genStats[e.id] = { total: 0, t1: 0, t2: 0, t1a: 0, t2a: 0, c8: 0, inst: 0, yesterday: null, consec: 0 }; });
      for (let d = 1; d <= dim; d++) generateDay(d);
      const byCat = {};
      GROUPS.forEach(cat => { byCat[cat] = computeCategoryAnalysis(cat, year, month, dim); });
      perMode[mode] = byCat;
    });
  } finally {
    state.schedule = backup.schedule;
    genStats = backup.genStats;
    genDay = backup.genDay; genYear = backup.genYear; genMonth = backup.genMonth; genDim = backup.genDim;
    genCOCM = backup.genCOCM;
    state.genMode = backup.genMode;
    saveState = realSaveState;
    const sel = document.getElementById('gen-mode');
    if (sel) sel.value = backup.genMode;
    saveState();
    render();
  }
  renderAnalyzeModal(perMode, year, month);
}

export function renderAnalyzeModal(perMode, year, month) {
  let html = '<p style="color:var(--text-muted);margin-bottom:14px">Simulare pe baza electricienilor și configurației curente (Urban/Rural), pentru <strong>' + getMonthName(month) + ' ' + year + '</strong> — respectă CO/CM deja introduse manual în graficul real. Graficul real nu este modificat.</p>';
  GROUPS.forEach(cat => {
    const rows = ANALYZE_MODES.map(m => ({ ...m, stats: perMode[m.key][cat] }));
    if (!rows[0].stats) return;
    const best = rows.reduce((a, b) => (b.stats.utilPct > a.stats.utilPct ? b : a), rows[0]);
    html += '<div style="margin-bottom:18px">';
    html += '<div style="font-weight:700;font-size:13px;margin-bottom:6px;color:var(--heading)">' + (cat === 'urban' ? 'Urban' : 'Rural') + ' — ' + rows[0].stats.fullCrewCount + ' echipaje complete' + (rows[0].stats.soloCount ? ' + ' + rows[0].stats.soloCount + ' individuali' : '') + '</div>';
    html += '<table class="stat-table"><thead><tr>';
    html += '<th data-tooltip="Modul de generare simulat — vezi manualul pentru detalii despre fiecare algoritm">Mod</th>';
    html += '<th data-tooltip="Media echipajelor/persoanelor care lucrează efectiv pe zi (media pe toată luna) — cu cât mai mare, cu atât capacitatea e mai bine folosită">Echipaje active/zi</th>';
    html += '<th data-tooltip="% din zile-echipaj disponibile (excluzând echipajele integral în CO/CM) în care cel puțin un membru a lucrat efectiv">Utilizare</th>';
    html += '<th data-tooltip="Numărul de zile din lună în care TOATE echipajele disponibile au fost active simultan, din totalul zilelor lunii">Zile cu toate echipajele</th>';
    html += '<th data-tooltip="Orele lucrate cele mai mici, respectiv cele mai mari, dintre toți electricienii categoriei, la finalul lunii simulate">Ore min–max</th>';
    html += '<th data-tooltip="Diferența dintre orele maxime și minime (max − min) — cu cât mai mic, cu atât distribuția e mai echitabilă între electricieni">Spread</th>';
    html += '<th data-tooltip="Număr de reguli încălcate: peste 4 zile consecutive lucrate, peste 5 zile/săptămână, sau gap T2→T1/T1A nerespectat">Conflicte</th>';
    html += '</tr></thead><tbody>';
    rows.forEach(r => {
      const s = r.stats;
      const isBest = r.key === best.key;
      html += '<tr class="' + (isBest ? 'stat-row-ok' : '') + '" style="' + (isBest ? 'outline:2px solid var(--accent);outline-offset:-2px' : '') + '">';
      html += '<td style="text-align:left;white-space:normal;overflow:visible;text-overflow:clip">' + esc(r.label) + (isBest ? ' <span class="shift-pill pill-t1" style="margin-left:4px">recomandat</span>' : '') + '</td>';
      html += '<td data-tooltip="' + s.avgPerDay.toFixed(2) + ' echipaje/persoane active în medie pe zi, din ' + s.fullCrewCount + (s.soloCount ? ' echipaje + ' + s.soloCount + ' individuali' : ' echipaje') + '">' + s.avgPerDay.toFixed(2) + '</td>';
      html += '<td class="' + (s.utilPct >= 70 ? 'stat-hours-ok' : s.utilPct >= 50 ? 'stat-hours-warn' : 'stat-hours-bad') + '" data-tooltip="' + s.utilPct.toFixed(1) + '% din zilele-echipaj disponibile au avut activitate — ≥70% bine, 50–70% acceptabil, sub 50% slab">' + s.utilPct.toFixed(1) + '%</td>';
      html += '<td data-tooltip="' + s.fullUtilDays + ' din ' + s.dim + ' zile ale lunii au avut toate echipajele disponibile active simultan">' + s.fullUtilDays + '/' + s.dim + '</td>';
      html += '<td data-tooltip="Electricianul cu cele mai puține ore a lucrat ' + s.minH + 'h, cel cu cele mai multe ' + s.maxH + 'h, la finalul lunii simulate">' + s.minH + 'h – ' + s.maxH + 'h</td>';
      html += '<td data-tooltip="Diferență de ' + s.spread + 'h între cel mai încărcat și cel mai puțin încărcat electrician — cu cât mai mic, cu atât mai echitabil">' + s.spread + 'h</td>';
      html += '<td class="' + (s.violations ? 'stat-hours-bad' : 'stat-hours-ok') + '" data-tooltip="' + (s.violations ? s.violations + ' încălcări de reguli (consecutive/săptămânal/gap T2→T1)' : 'Nicio încălcare de regulă detectată') + '">' + (s.violations || '—') + '</td>';
      html += '</tr>';
    });
    html += '</tbody></table></div>';
  });
  document.getElementById('analyze-body').innerHTML = html;
  document.getElementById('analyze-modal').style.display = 'flex';
}

export function closeAnalyzeModal() {
  document.getElementById('analyze-modal').style.display = 'none';
}

// getOrg / applyOrgToDOM / openOrgModal / saveOrgSettings stau acum în js/core.js (schelet comun
// pentru ambele module); aici rămâne doar MODE.org, cu câmpurile și textele specifice Exploatării.

export function updateModeFieldVisibility() {
  // T1A/T2A sunt relevante doar in modurile care le pot folosi automat: T1/T2+T1A/T2A
  // ("full") si Rotatie 8 zile ("rotation"). In "t12" (Zilnic T1/T2) sunt ignorate complet
  // de algoritm (raman doar pt editare manuala pe celule), iar in "rotation3" nu exista deloc.
  const usesTA = ['full', 'rotation', 'rotation5', 'rotation4'].includes(state.genMode);
  document.querySelectorAll('.ta-field').forEach(el => { el.style.display = usesTA ? '' : 'none'; });
  // c8 (8h) e alocat automat doar in full/t12 (assignCategoryShifts) — modurile de rotatie
  // (3/4) nu au deloc logica de c8, ascunde campul acolo ca sa nu para configurabil fara efect
  // (bug audit: campul ramanea vizibil peste tot, dar t12 il ignora silentios pana la fixul de mai sus).
  const usesC8 = state.genMode === 'full' || state.genMode === 't12';
  document.querySelectorAll('.c8-field').forEach(el => { el.style.display = usesC8 ? '' : 'none'; });
}

// Bridge temporar pentru src/entries/exploatare.js: pendingOverrides era o legatura lexicala
// de top-level in scriptul clasic (variabila e folosita doar in acest modul, dar suprafata
// globala legacy o include). Entry-ul o expune pe globalThis ca accesori get/set, ca sa nu
// ramana o copie de valoare.
export const legacyMutable = {
  pendingOverrides: {
    get: () => pendingOverrides,
    set: v => { pendingOverrides = v; }
  }
};
