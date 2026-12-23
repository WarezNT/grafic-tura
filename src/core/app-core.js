// ===========================================================================
// NUCLEU COMUN (toate modurile). Încărcat DUPĂ modes/<mod>.js, care definește constantele
// modului (STORAGE_KEY, APP_VERSION, SHIFT_NAMES ...) și funcțiile lui specifice.
// Modificările de aici se aplică tuturor modurilor — nu duplica în fișierele de mod.
// ===========================================================================
import { LOGO_B64 } from './logo.js';
import { installActionDelegation } from './ui/actions.js';
import { createPersistence } from './platform/persistence.js';
import {
  applyTheme,
  enterPrintTheme as enterThemePrintTheme,
  exitPrintTheme as exitThemePrintTheme,
  initTheme
} from './ui/theme.js';

// Construiește markup-ul paginii (antet, controale, modale, manual) din șablon + MODE.shell.
document.body.insertAdjacentHTML('afterbegin', buildShell());
// Markup-ul static, capturat O DATĂ aici, înainte de orice randare / mesaj / popup. Testul de
// instantanee (tests/snapshot.js) îl folosește ca amprentă: dacă ar citi DOM-ul viu, amprenta ar
// depinde de starea din profil (ultimul mesaj de status, butoane dezactivate, un changelog deschis).
window.__shellBootHtml = document.body.innerHTML;

// Temă selectabilă: initTheme() completoază selectorul din antet, aplică preferința salvată
// și leagă change/matchMedia/beforeprint/afterprint (o singură dată, în src/core/ui/theme.js).
// Se apelează DUPĂ captura `__shellBootHtml`, ca amprenta de shell să rămână markup-ul static
// (selectul încă gol), independent de tema din profil.
initTheme();

// Accesibilitate: modalele sunt <div>-uri fără rol. Le marcăm ca dialoguri și le închidem cu Escape.
// Fiecare overlay are deja onclick="if(event.target===this)closeX()" pe fundal, deci un click
// sintetic pe overlay refolosește exact logica de închidere a modului respectiv (fără duplicate).
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.setAttribute('role', 'dialog');
  m.setAttribute('aria-modal', 'true');
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = Array.from(document.querySelectorAll('.modal-overlay'))
    .filter(m => window.getComputedStyle(m).display !== 'none');
  if (!open.length) return;
  const top = open[open.length - 1];
  if (typeof top.click === 'function') top.click();
  if (window.getComputedStyle(top).display !== 'none') top.style.display = 'none';  // plasă de siguranță
});

export const COMMIT_COUNT = 170;

export const DB_VERSION = 1;

export const DB_STORE = 'state';

// Persistența IndexedDB stă în src/core/platform/idb.js. Păstrăm funcțiile globale
// openDB/dbGet/dbPut ca seam, fiindcă harness-ul le suprascrie după încărcare.
export const idbAdapter = globalThis.GT.platform.createIdb({
  indexedDB: globalThis.indexedDB,
  name: DB_NAME,
  version: DB_VERSION,
  store: DB_STORE
});

export let stateLoadCorrupted = false;

// Persistența este orchestrată în src/core/platform/persistence.js. Aici legăm dependențele
// reale ale nucleului; funcțiile rămân exportate cu aceleași nume pentru bridge/harness.
const persistence = createPersistence({
  getStorage: () => localStorage,
  getStorageKey: () => STORAGE_KEY,
  getMode: () => MODE,
  getState: () => globalThis.GT.store.getState(),
  setState: next => globalThis.GT.store.setState(next),
  getRuntime: () => ({
    genDay: globalThis.GT.runtime.getGenDay(),
    genStats: globalThis.GT.runtime.getGenStats(),
    genCOCM: globalThis.GT.runtime.getGenCOCM(),
    genYear: globalThis.GT.runtime.getGenYear(),
    genMonth: globalThis.GT.runtime.getGenMonth(),
    genDim: globalThis.GT.runtime.getGenDim()
  }),
  applyRuntime: s => {
    const rt = globalThis.GT.runtime;
    rt.setGenDay(s.genDay || 0);
    rt.setGenStats(s.genStats || null);
    rt.setGenCOCM(s.preservedCOCM || {});
    rt.setGenYear(s.genYear || 0);
    rt.setGenMonth(s.genMonth || 0);
    rt.setGenDim(s.genDim || 0);
  },
  seedInitialState: () => seedInitialState(),
  defaultState: () => defaultState(),
  adoptState: s => adoptState(s),
  markCorrupted: () => { stateLoadCorrupted = true; },
  isCorrupted: () => stateLoadCorrupted,
  dbGet: key => globalThis.dbGet(key),
  dbPut: (key, value) => globalThis.dbPut(key, value),
  setDbStatus: text => {
    const dbEl = document.getElementById('db-status');
    if (dbEl) dbEl.textContent = text;
  },
  callSaveState: () => (typeof globalThis.saveState === 'function' ? globalThis.saveState() : saveState())
});

// `state` este acum deţinut de src/core/state/store.js; în codul legacy rămâne accesibil
// prin accesoriul global definit în dist/domain.js (get/set către store).
globalThis.GT.store.setState(loadState());

export let savedFileHandle = null;

// Sesiunea de generare trăieşte în src/core/state/runtime.js; `gen*` rămân accesibili ca
// accesorii globale (get/set), pentru moduri, handlere inline şi harness.
globalThis.GT.runtime.initFromState(globalThis.GT.store.getState());

export function openDB() {
  return idbAdapter.openDB();
}

export function dbGet(key) {
  return idbAdapter.get(key);
}

export function dbPut(key, value) {
  return idbAdapter.put(key, value);
}

export function loadState() {
  return persistence.loadState();
}

// Starea unei instalări noi: goală + angajatul-exemplu dat de mod (dacă are). Deliberat SEPARAT de
// defaultState(), care e folosită și la recuperarea din date corupte: acolo nu trebuie inventat un
// om peste datele pierdute, ci pornit de la zero (bug găsit la audit — „Dispecer 1" apărea din senin).
export function seedInitialState() {
  const s = defaultState();
  const seed = typeof MODE.seedEmployee === 'function' ? MODE.seedEmployee() : null;
  if (seed) s.employees = [seed];
  return s;
}

export function closeAddEmployeeModal() {
  document.getElementById('add-emp-modal').style.display = 'none';
}

// Helper-ele de dată (daysInMonth, pad, dateKey, monthKey, isValidDateKey, getMonthName)
// vin din src/core/domain/dates.js, prin bundle-ul dist/domain.js încărcat înaintea acestui fișier.

// Dependențele specifice modului pentru funcțiile pure din src/core/domain/validation.js.
export function validationDeps() {
  return {
    maxShiftValue: SHIFT_NAMES.length - 1,
    parseShiftValue: raw => (typeof MODE.parseShiftValue === 'function' ? MODE.parseShiftValue(raw) : null),
    isWorkShift: v => MODE.isWorkShift(v),
    keepOnClear: MODE.keepOnClear || [],
    normalizeEmployee: e => { if (typeof MODE.normalizeEmployee === 'function') MODE.normalizeEmployee(e); }
  };
}

// O lună e „plină" dacă fiecare angajat are o intrare în fiecare zi. Se folosește la migrarea
// statelor vechi (fără marcaj de lună generată), nu la înghețarea propriu-zisă.
export function monthFullyFilled(s, year, month) {
  return globalThis.GT.domain.monthFullyFilled(s, year, month, validationDeps());
}

export function inferGeneratedMonths(s) {
  return globalThis.GT.domain.inferGeneratedMonths(s, validationDeps());
}

// Marcajele existente sunt autoritative (o lună rămâne înghețată și după ce adaugi un angajat).
// Pentru state-urile foarte vechi, fără marcaje, le deducem o singură dată din grafic.
export function sanitizeGeneratedMonths(g, s) {
  return globalThis.GT.domain.sanitizeGeneratedMonths(g, s, validationDeps());
}

export function markMonthGenerated(year, month) {
  if (!state.generatedMonths) state.generatedMonths = {};
  state.generatedMonths[monthKey(year, month)] = true;
}

export function unmarkMonthGenerated(year, month) {
  if (state.generatedMonths) delete state.generatedMonths[monthKey(year, month)];
}

export function isMonthGenerated(year, month) {
  return !!(state.generatedMonths && state.generatedMonths[monthKey(year, month)]);
}

// Valorile de concediu/absență care reduc norma. Modulele vechi folosesc CO=5/CM=6;
// DEDL are mai multe motive de absență, deci își declară propria listă în MODE.
export function modeCoValue() { return Number.isInteger(MODE.coValue) ? MODE.coValue : 5; }
export function modeCmValue() { return Number.isInteger(MODE.cmValue) ? MODE.cmValue : 6; }
export function modeNormLeaveValues() {
  return Array.isArray(MODE.normLeaveValues) ? MODE.normLeaveValues : [modeCoValue(), modeCmValue()];
}
export function modeSnapshotLeaveValues() {
  return Array.isArray(MODE.snapshotLeaveValues) ? MODE.snapshotLeaveValues : [5, 6];
}

// genCOCM / state.preservedCOCM (concediile păstrate pentru generare) vine și din fișiere/backup:
// se păstrează doar date valide, angajați existenți și valori de concediu cunoscute pentru mod.
export function sanitizePreservedCOCM(raw, employees) {
  const out = {};
  const allowed = modeSnapshotLeaveValues();
  const ids = new Set((employees || []).map(e => String(e.id)));
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const dk in raw) {
    if (!isValidDateKey(dk)) continue;
    const day = raw[dk];
    if (!day || typeof day !== 'object' || Array.isArray(day)) continue;
    const clean = {};
    for (const eid in day) {
      if (!ids.has(String(eid))) continue;
      const n = Number(day[eid]);
      if (Number.isInteger(n) && allowed.includes(n)) clean[String(eid)] = n;
    }
    if (Object.keys(clean).length) out[dk] = clean;
  }
  return out;
}
export function modeWeekendExtendValues() {
  return Array.isArray(MODE.weekendExtendValues) ? MODE.weekendExtendValues : [5, 6];
}

export function setShift(dateKey, empId, type) {
  if (!state.schedule[dateKey]) state.schedule[dateKey] = {};
  state.schedule[dateKey][String(empId)] = type;
  globalThis.saveState();
}

// Turele puse MANUAL (T1/T2/T3/T4/8h), spre deosebire de CO/CM/IL/EMP/Z/A, nu au cum sa fie
// recunoscute dupa valoare: aceeasi valoare poate veni si din generator. De aceea se tin separat,
// ca sa poata fi pastrate la regenerare (similar cu keepOnClear).
export function pinShift(dk, empId, v) {
  if (!state.pinned) state.pinned = {};
  const pin = MODE.isWorkShift(v) && !MODE.keepOnClear.includes(v);
    if (pin) {
      if (!state.pinned[dk]) state.pinned[dk] = {};
      state.pinned[dk][String(empId)] = v;
    } else if (state.pinned[dk]) {
      delete state.pinned[dk][String(empId)];
      if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
    }
    // genCOCM oglindește concediile/absențele curente: o valoare schimbată manual cu L (sau cu o tură)
    // nu mai trebuie restaurată la regenerare; o valoare de concediu nouă trebuie păstrată.
    if (modeSnapshotLeaveValues().includes(v)) {
      if (!genCOCM[dk]) genCOCM[dk] = {};
      genCOCM[dk][String(empId)] = v;
    } else if (genCOCM[dk]) {
      delete genCOCM[dk][String(empId)];
      if (!Object.keys(genCOCM[dk]).length) delete genCOCM[dk];
    }
  }

export function sanitizePinned(p) {
  return globalThis.GT.domain.sanitizePinned(p, validationDeps());
}

export function getShift(dateKey, empId) {
  if (!state.schedule[dateKey]) return null;
  const v = state.schedule[dateKey][String(empId)];
  return v !== undefined ? v : null;
}

export function prevMonth() {
  let m = state.currentMonth - 1, y = state.currentYear;
  if (m < 1) { m = 12; y--; }
  state.currentMonth = m; state.currentYear = y;
  document.getElementById('sel-month').value = m;
  document.getElementById('sel-year').value = y;
  render();
}

export function nextMonth() {
  let m = state.currentMonth + 1, y = state.currentYear;
  if (m > 12) { m = 1; y++; }
  state.currentMonth = m; state.currentYear = y;
  document.getElementById('sel-month').value = m;
  document.getElementById('sel-year').value = y;
  render();
}

// Variabilele gen* sunt deținute de src/core/state/runtime.js și expuse ca accesorii
// globale în dist/domain.js (get/set); nu le mai declara aici.

// genDay = următoarea zi de generat (1..genDim+1; genDim+1 = luna e completă).
// Butonul „← Ziua N” regenerează ultima zi deja generată (N = genDay-1, sau genDim când e completă).
function isGenerationComplete() {
  if (genDay > genDim) return true;
  if (genDay === genDim && state.schedule) {
    const lastDayData = state.schedule[dateKey(genYear, genMonth, genDim)];
    return !!lastDayData && Object.keys(lastDayData).length >= state.employees.length;
  }
  return false;
}

export function updateButtons() {
  const nextBtn = document.getElementById('btn-next-day');
  const prevBtn = document.getElementById('btn-prev-day');
  const allBtn = document.getElementById('btn-generate-all');
  if (!genStats || genDay === 0) { nextBtn.style.display = 'none'; prevBtn.style.display = 'none'; allBtn.style.display = 'none'; return; }
  const completed = isGenerationComplete();
  const prevNum = completed ? genDim : genDay - 1;
  if (completed) {
    nextBtn.style.display = 'none'; allBtn.style.display = 'none';
    prevBtn.style.display = prevNum >= 1 ? 'inline-block' : 'none';
    prevBtn.textContent = '← Ziua ' + prevNum;
  } else {
    nextBtn.style.display = 'inline-block';
    allBtn.style.display = genDay <= genDim ? 'inline-block' : 'none';
    const remain = genDim - genDay + 1;
    allBtn.textContent = 'Generare grafic totală (' + remain + ') →';
    nextBtn.textContent = 'Ziua ' + genDay + ' →';
    prevBtn.style.display = prevNum >= 1 ? 'inline-block' : 'none';
    prevBtn.textContent = '← Ziua ' + prevNum;
  }
}

let _deferredRenderDepth = 0;
export function beginDeferredRender() { _deferredRenderDepth++; }
export function endDeferredRender() { if (_deferredRenderDepth > 0) _deferredRenderDepth--; }

export function render() {
  if (_deferredRenderDepth > 0) return;
  const m = parseInt(document.getElementById('sel-month').value);
  const y = parseInt(document.getElementById('sel-year').value);
  state.currentMonth = m;
  state.currentYear = y;
  globalThis.saveStateSoon();     // fiecare randare salva, deși de obicei nu s-a schimbat nimic — vezi saveStateSoon

  document.getElementById('month-title').textContent = getMonthName(m) + ' ' + y;

  // Cache pentru getEmployeeStats pe durata randării: tabelul, cardurile și statisticile ar
  // parcurge altfel tot state.schedule de 3 ori pentru fiecare angajat (măsurat: 141 ms la 25
  // de oameni × 365 zile). În afara randării cache-ul e null, deci nimic nu rămâne învechit.
  _statsCache = new Map();
  try {
    renderTable();
    renderSummary();
    if (typeof renderVersionStatus === 'function') renderVersionStatus();
  } finally {
    _statsCache = null;
  }
}

export let modalEmpId = null;

export let _deleteConfirmTimer = null;

export function deleteConfirmStep() {
  const btn = document.getElementById('modal-btn-delete');
  if (btn.dataset.confirm !== '1') {
    btn.dataset.confirm = '1';
    btn.textContent = '⚠ Confirmă ștergerea';
    btn.style.background = 'var(--danger-hover)';
    btn.style.outline = '2px solid var(--danger-border)';
    clearTimeout(_deleteConfirmTimer);
    _deleteConfirmTimer = setTimeout(resetDeleteBtn, 3000);
  } else {
    clearTimeout(_deleteConfirmTimer);
    resetDeleteBtn();
    deleteModalEmployee();
  }
}

export function resetDeleteBtn() {
  const btn = document.getElementById('modal-btn-delete');
  if (!btn) return;
  btn.dataset.confirm = '0';
  btn.textContent = '🗑 Șterge';
  btn.style.background = '';
  btn.style.outline = '';
}

export function closeModal() {
  document.getElementById('emp-modal').style.display = 'none';
  modalEmpId = null;
  clearTimeout(_deleteConfirmTimer);
  resetDeleteBtn();
}

export function openHelp(mode) {
  document.getElementById('help-modal').style.display = 'flex';
  showHelpMode(mode || MODE.helpMode);
}

export function closeHelp() {
  document.getElementById('help-modal').style.display = 'none';
}

// Deschide manualul într-o pagină separată (aceeași structură, fără modal).
export function openManualPage() {
  const active = document.querySelector('#help-modal .help-mode.active');
  const key = (active && active.dataset.mode) || MODE.helpMode || Object.keys(MANUALS)[0];
  window.open('manual.html?mode=' + encodeURIComponent(key), '_blank', 'noopener');
}

// Manualul are câte un mod pentru fiecare intrare din MANUALS (exp, disp, dedl...), fiecare cu filele lui.
export function showHelpMode(mode) {
  Object.keys(MANUALS).forEach(m => {
    const wrap = document.getElementById('help-mode-' + m);
    if (wrap) wrap.style.display = m === mode ? 'flex' : 'none';
  });
  document.querySelectorAll('.help-mode').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  const first = document.querySelector('#help-mode-' + mode + ' .help-tab');
  if (first) showHelpTab(mode, 'start', first);
}

export function showHelpTab(mode, name, btn) {
  const wrap = document.getElementById('help-mode-' + mode);
  wrap.querySelectorAll('.help-tab-panel').forEach(el => el.style.display = 'none');
  wrap.querySelectorAll('.help-tab').forEach(el => el.classList.remove('active'));
  document.getElementById('help-' + mode + '-' + name).style.display = '';
  btn.classList.add('active');
}

// Listă informativă — sărbătorile legale ale lunii afișate curent, mereu vizibilă sub tabel
// (nu doar la hover pe coloană). Nu afectează alocarea echipajelor în niciun fel; se
// actualizează automat la orice navigare lună/an, pentru că renderTable() o apelează la fiecare
// randare, cu lista deja filtrată pe luna curentă.
export function renderHolidayList(monthHolidays, y, m) {
  const legendEl = document.getElementById('legend-holidays');
  const el = legendEl || document.getElementById('holiday-list');
  if (!el) return;
  if (!monthHolidays.length) {
    el.innerHTML = legendEl ? '<span class="legend-empty">Nicio zi liberă în luna afișată.</span>' : '';
    return;
  }
  const prefix = legendEl ? '' : '<span style="font-weight:700;color:var(--text-muted);margin-right:4px">🎉 Sărbători legale — ' + getMonthName(m) + ' ' + y + ':</span>';
  el.innerHTML = prefix
    + monthHolidays.map(h => '<span class="shift-pill" style="padding:2px 8px;font-size:11px;background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="' + escAttr(h.name) + '">'
      + parseInt(h.date.slice(-2), 10) + ' ' + getMonthName(m).slice(0, 3) + ' — ' + esc(h.name) + '</span>').join(' ');
}

// Sărbătorile legale, baza 2027–2030 și setările editabile stau în `src/core/domain/holidays.js`
// (încărcat înaintea nucleului): getLegalHolidays(y), getLegalHolidaysFor(emp,y),
// workingDays(y,m), workingDaysFor(emp,y,m).

// Un singur loc care decide culoarea/verdictul — folosit ȘI de tabel ȘI de sumar (înainte,
// tabelul folosea praguri ABSOLUTE fixe 150h/184h indiferent de luna afișată, iar sumarul compara
// cu norma reală a lunii ± 16h — aceeași valoare putea ieși „ok" verde în tabel și „warn" galben
// în sumar pt. o lună cu normă diferită de 184h, ex. Februarie; bug găsit la audit).
export function classifyHours(hours, effExpected) {
  if (effExpected === null) return 'unknown';
  if (hours === effExpected) return 'ok';
  if (hours > effExpected) return 'over';
  if (hours >= effExpected - 16) return 'warn';
  return 'under';
}

// Tabelul are stiluri doar pt. under/over/ok (td.hours.*) — 'warn' (aproape de normă) folosește
// tot stilul 'under', ca să nu introducem o paletă nouă doar pt. tabel; 'unknown' rămâne fără
// clasă suplimentară (neutru), în loc să pretindă fals "ok" (verde) când norma nu e cunoscută.
export function hoursCellClass(hours, expected, st) {
  const v = classifyHours(hours, effectiveExpected(expected, st));
  if (v === 'unknown') return 'hours';
  if (v === 'warn') return 'hours under';
  return 'hours ' + v;
}

export let summaryCardsOpen = true;

export let legendOpen = true;

export let summaryTableOpen = false;

export let summaryYearOpen = false;

export function toggleSummarySection(id) {
  const el = document.getElementById(id);
  const btn = document.getElementById(id + '-btn');
  const open = el.style.display !== 'none';
  el.style.display = open ? 'none' : '';
  btn.textContent = open ? '▶' : '▼';
  if (btn) btn.setAttribute('aria-expanded', String(open ? 'false' : 'true'));
  if (id === 'sum-cards') summaryCardsOpen = !open;
  if (id === 'sum-table') summaryTableOpen = !open;
  if (id === 'sum-year') summaryYearOpen = !open;
}

export let statusTimeout = null;

export function setStatus(msg, type) {
  const el = document.getElementById('status');
  if (!msg) { el.style.display = 'none'; return; }
  el.textContent = msg;
  el.className = 'status-msg ' + (type || 'info');
  el.style.display = 'block';
  clearTimeout(statusTimeout);
  statusTimeout = setTimeout(() => { el.style.display = 'none'; }, 4000);
}

export function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// esc() NU escapează ghilimele (verificat: textContent->innerHTML nu codifică " sau ' — sunt
// irelevante într-un nod de TEXT, dar critice într-o valoare de ATRIBUT). Pt. interpolare în
// interiorul unui atribut HTML (ex. data-*="..."), e nevoie de escAttr(), care adaugă și &quot;/
// &#39; peste esc() — altfel un `"` din date neîncrezute (ex. un câmp importat dintr-un JSON)
// rupe atributul (bug audit: XSS posibil în renderOverridesList prin cheile din crewOverrides).
export function escAttr(s) {
  return esc(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export async function saveFileWithPicker(data, suggestedName) {
  try {
    if ('showSaveFilePicker' in window) {
      const handle = await showSaveFilePicker({ suggestedName, types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] });
      const writable = await handle.createWritable();
      await writable.write(data);
      await writable.close();
      setStatus('Fișier salvat: ' + suggestedName, 'success');
      return handle;
    }
    throw new Error('fallback');
  } catch (e) {
    if (e.name === 'AbortError') return null;
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = suggestedName;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus('Fișier descărcat: ' + suggestedName, 'success');
    return null;
  }
}

export async function exportFullJSON() {
  state.preservedCOCM = genCOCM;
  state.genDay = genDay;
  state.genStats = genStats;
  state.genYear = genYear;
  state.genMonth = genMonth;
  state.genDim = genDim;
  const data = JSON.stringify({ type: 'full', version: 1, ...state }, null, 2);
  const suggestedName = 'grafic_ture_backup_full.json';
  if (savedFileHandle) {
    try {
      const writable = await savedFileHandle.createWritable();
      await writable.write(data);
      await writable.close();
      setStatus('Backup salvat în ' + savedFileHandle.name, 'success');
      return;
    } catch (e) { savedFileHandle = null; }
  }
  const handle = await globalThis.saveFileWithPicker(data, suggestedName);
  if (handle) savedFileHandle = handle;
}

export async function exportMonthJSON() {
  const year = parseInt(document.getElementById('sel-year').value);
  const month = parseInt(document.getElementById('sel-month').value);
  const prefix = year + '-' + pad(month);
  const monthSchedule = {};
  const monthCOCM = {};
  for (const dk in state.schedule) {
    if (dk.startsWith(prefix)) monthSchedule[dk] = state.schedule[dk];
  }
  for (const dk in genCOCM) {
    if (dk.startsWith(prefix)) monthCOCM[dk] = genCOCM[dk];
  }
  const monthPinned = {};
  for (const dk in (state.pinned || {})) {
    if (dk.startsWith(prefix)) monthPinned[dk] = state.pinned[dk];
  }
  const payload = {
    type: 'month', version: 1, year, month, module: MODE.id,
    employees: state.employees, config: state.config, org: getOrg(),
    schedule: monthSchedule, preservedCOCM: monthCOCM, pinned: monthPinned
  };
  // Al doilea grafic (ex. Consemn) există doar la modulele care îl definesc — pentru celelalte
  // fișierul rămâne identic cu înainte (testul de instantanee nu se schimbă).
  if (state.consemn) {
    const monthConsemn = {};
    for (const dk in state.consemn) { if (dk.startsWith(prefix)) monthConsemn[dk] = state.consemn[dk]; }
    payload.consemn = monthConsemn;
  }
  // „Alte ore” sunt tot date de lună (cheie YYYY-MM), deci intră în exportul lunii doar pentru
  // luna afișată. Modulele fără acest câmp nu schimbă formatul fișierului.
  if (state.extraHours) {
    const monthExtra = {};
    for (const mk in state.extraHours) { if (mk === prefix) monthExtra[mk] = state.extraHours[mk]; }
    payload.extraHours = monthExtra;
  }
  // `version` rămâne versiunea formatului (1); informația despre versiunea graficului merge separat.
  if (typeof versionInfoForMonth === 'function') payload.versionInfo = versionInfoForMonth(year, month);
  const data = JSON.stringify(payload, null, 2);
  const suggestedName = 'grafic_ture_' + year + '_' + pad(month) + '.json';
  await globalThis.saveFileWithPicker(data, suggestedName);
}

export async function loadJSON() {
  try {
    if ('showOpenFilePicker' in window) {
      // mode:'readwrite' — fără el, handle-ul e read-only, deci "Descarcă tot" nu poate scrie
      // înapoi în același fișier (createWritable() eșuează silențios, redeschide dialogul de
      // salvare de fiecare dată, chiar dacă userul a ales explicit fișierul respectiv la import).
      const [handle] = await showOpenFilePicker({ types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }], mode: 'readwrite' });
      savedFileHandle = handle;
      const file = await handle.getFile();
      const text = await file.text();
      applyJSON(text);
    } else {
      document.getElementById('import-file').click();
    }
  } catch (e) {
    if (e.name === 'AbortError') return;
    document.getElementById('import-file').click();
  }
}

export function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) { applyJSON(e.target.result); };
  reader.readAsText(file);
  event.target.value = '';
}

export function importEmployees() {
  document.getElementById('import-employees-file').click();
}

// Printarea / exportul PDF folosește mereu tema deschisă, indiferent de tema de pe ecran.
// Listener-ele `beforeprint`/`afterprint` sunt înregistrate O SINGURĂ DATĂ de initTheme()
// (src/core/ui/theme.js), care salvează tema curentă, forțează `classic-light` și o restaurează.
// Numele vechi rămân exportate ca aliasuri (pentru apeluri externe / consolă), fără listener-i
// proprii, ca să nu se mai lupte două mecanisme pe `data-theme`.
export function enterPrintTheme(options) {
  return enterThemePrintTheme(options);
}

export function exitPrintTheme(options) {
  return exitThemePrintTheme(options);
}

export function printSchedule() {
  window.print();
}

export function loadOrg() {
  try {
    const raw = localStorage.getItem(ORG_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e) {}
  return null;
}

export function saveOrg(org) {
  localStorage.setItem(ORG_KEY, JSON.stringify(org));
}

// ── Organizația: scheletul comun (citire, titlu, subtitlu, semnături, modal, salvare) ──
// Ce diferă între module stă exclusiv în MODE.org (câmpuri, texte, formular). Fiecare mod are
// propriul ORG_KEY (`graficTura_org` vs `graficTura_dispecer_org`) și propriul state, deci
// setările celor două aplicații rămân INDEPENDENTE — un mod nu poate scrie peste celălalt.
export function getOrg() {
  const stored = loadOrg() || state.org || {};
  const defaults = MODE.org.defaults();
  const org = Object.assign({}, defaults, stored);
  // Datele organizației pot veni din JSON/date vechi: câmpurile text trebuie să rămână string
  // (codul folosește .trim()/concatenare), altfel o valoare numerică poate rupe randarea.
  for (const k in defaults) {
    if (typeof defaults[k] === 'string' && typeof org[k] !== 'string') org[k] = org[k] == null ? '' : String(org[k]);
  }
  if (MODE.org.normalize) MODE.org.normalize(org);
  return org;
}

export function applyOrgToDOM() {
  const org = getOrg();
  const O = MODE.org;
  const subtitle = document.getElementById('org-subtitle');
  if (subtitle) subtitle.textContent = O.subtitle(org);
  document.title = O.title(org);
  // Semnăturile vin cu HTML deja escapat de mod (au nevoie de <br> și de etichete editabile).
  // Cele dezactivate se ascund complet, nu rămân cu „—".
  const sigs = new Map(O.signatures(org).map(s => [s.id, s]));
  (O.signatureIds || ['sig-sef', 'sig-resp', 'sig-aprobat']).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const box = el.closest('.signature-box') || el;
    const s = sigs.get(id);
    box.style.display = s ? '' : 'none';
    if (s) el.innerHTML = s.html;
  });
}

export function openOrgModal() {
  MODE.org.fillForm(getOrg());
  document.getElementById('org-modal').style.display = 'flex';
  const first = MODE.org.focusId ? document.getElementById(MODE.org.focusId) : null;
  if (first) setTimeout(() => first.focus(), 50);
}

export function saveOrgSettings() {
  const org = MODE.org.readForm(getOrg());
  saveOrg(org);
  state.org = org;
  globalThis.saveState();
  applyOrgToDOM();
  closeOrgModal();
  setStatus('Setări organizație salvate.', 'success');
}

export function closeOrgModal() {
  document.getElementById('org-modal').style.display = 'none';
}

export function showChangelog() {
  const log = CHANGELOG[APP_VERSION];
  if (!log) return;
  document.getElementById('cl-version').textContent = APP_VERSION;
  document.getElementById('cl-title').textContent = log.title;
  document.getElementById('cl-items').innerHTML = log.items.map(it =>
    '<li><span class="cl-icon">' + it.icon + '</span><span>' + it.text + '</span></li>'
  ).join('');
  document.getElementById('changelog-modal').style.display = 'flex';
}

export function closeChangelog() {
  document.getElementById('changelog-modal').style.display = 'none';
}

export function checkVersion() {
  const lastSeen = localStorage.getItem(VERSION_KEY);
  if (lastSeen !== APP_VERSION) {
    localStorage.setItem(VERSION_KEY, APP_VERSION);
    setTimeout(showChangelog, 600);
  }
}

export function toggleTbDropdown(id) {
  const el = document.getElementById(id);
  const wasOpen = el.classList.contains('open');
  closeTbDropdowns();
  if (!wasOpen) el.classList.add('open');
}

export function closeTbDropdowns() {
  document.querySelectorAll('.tb-dd').forEach(d => d.classList.remove('open'));
}

// Compatibilitate: butonul 🌙 din antet a fost înlocuit de selectorul `[data-theme-select]`.
// Păstrăm numele pentru apeluri externe (consolă / cod legacy); comută între variantele clasice
// și persistă preferința, ca orice schimbare din selectorul de temă.
export function toggleDarkMode() {
  const isDark = /-dark$/.test(document.documentElement.getAttribute('data-theme') || '');
  applyTheme(isDark ? 'classic-light' : 'classic-dark', { persist: true });
}

document.addEventListener('click', e => {
  if (!e.target.closest('.tb-dd-wrap')) closeTbDropdowns();
});

export async function initStateFromDB() {
  return persistence.initStateFromDB();
}

export async function saveState() {
  return persistence.saveState();
}

// Salvare amânată: render() rulează la fiecare editare de celulă și la fiecare navigare între luni,
// dar de obicei nu s-a schimbat nimic. O scriere imediată costă ~90 ms (localStorage + IndexedDB) la
// fiecare randare. Acțiunile care schimbă date (adăugare, ștergere, generare, import) cheamă în
// continuare saveState() direct; aici se coalesc doar salvările declanșate de randare.
export function saveStateSoon() {
  persistence.saveStateSoon();
}
// Dacă tabul se închide înainte să expire timerul, scriem imediat (localStorage e sincron).
export function flushSave() {
  persistence.flushSave();
}
window.addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') globalThis.flushSave(); });

export function addEmployee() {
  const inp = document.getElementById('new-emp');
  const name = inp.value.trim();
  if (!name) { setStatus('Introdu numele ' + MODE.words.employeeGen + '.', 'warn'); return; }
  const fields = MODE.readAddForm();
  const emp = Object.assign({ id: nextEmployeeId(), name }, fields);
  if (typeof MODE.normalizeEmployee === 'function') MODE.normalizeEmployee(emp);
  state.employees.push(emp);
  inp.value = '';
  MODE.afterAdd();
  inp.focus();
  resetModeCaches();
  globalThis.saveState();
  closeAddEmployeeModal();
  render();
  setStatus(MODE.addedMessage(name, fields), 'success');
}

export function openAddEmployeeModal() {
  document.getElementById('new-emp').value = '';
  MODE.resetAddForm();
  document.getElementById('add-emp-modal').style.display = 'flex';
  setTimeout(() => document.getElementById('new-emp').focus(), 50);
}

export function openEditModal(id) {
  modalEmpId = id;
  const emp = state.employees.find(e => e.id === id);
  if (!emp) return;
  document.getElementById('modal-emp-name').value = emp.name;
  MODE.fillEditForm(emp);
  // Inputurile de dată pornesc goale -> calendarul browserului deschide pe luna curentă REALĂ
  // (azi), nu pe luna afișată în grafic, ceea ce confundă userul dacă navighează în alte luni.
  // Le pre-completăm cu prima zi a lunii selectate în grafic, ca să deschidă unde trebuie.
  const firstOfMonth = dateKey(state.currentYear, state.currentMonth, 1);
  document.getElementById('leave-from').value = firstOfMonth;
  document.getElementById('leave-to').value = firstOfMonth;
  document.getElementById('emp-modal').style.display = 'flex';
}

export function saveModalEmployee() {
  const name = document.getElementById('modal-emp-name').value.trim();
  if (!name) { setStatus('Numele nu poate fi gol.', 'warn'); return; }
  const form = MODE.readEditForm();
  const emp = state.employees.find(e => e.id === modalEmpId);
  if (emp) {
    emp.name = name; MODE.applyEditForm(emp, form);
    resetModeCaches();   // calendarul de sărbători / orele suplimentare pot schimba cache-urile de generare
    globalThis.saveState();
  }
  closeModal();
  render();
  setStatus(MODE.words.Employee + ' actualizat.', 'success');
}

export function deleteModalEmployee() {
  const emp = state.employees.find(e => e.id === modalEmpId);
  if (!emp) return;
  if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('stergere-angajat');
  state.employees = state.employees.filter(e => e.id !== modalEmpId);
  for (const dk in state.schedule) {
    delete state.schedule[dk][modalEmpId];
  }
  if (state.consemn) {
    for (const dk in state.consemn) {
      delete state.consemn[dk][String(modalEmpId)];
      if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
    }
  }
  // „Alte ore” sunt per angajat și lună: la ștergere nu trebuie să rămână urme.
  if (state.extraHours) {
    for (const mk in state.extraHours) {
      delete state.extraHours[mk][String(modalEmpId)];
      if (!Object.keys(state.extraHours[mk]).length) delete state.extraHours[mk];
    }
  }
  if (state.pinned) {
    for (const dk in state.pinned) {
      delete state.pinned[dk][String(modalEmpId)];
      if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
    }
  }
  // Concediile snapshotate pentru generare nu trebuie să readucă angajatul șters (genCOCM / preservedCOCM).
  const pruneEmpMap = obj => {
    if (!obj || typeof obj !== 'object') return;
    for (const dk in obj) {
      const day = obj[dk];
      if (!day || typeof day !== 'object') continue;
      delete day[String(modalEmpId)];
      if (!Object.keys(day).length) delete obj[dk];
    }
  };
  pruneEmpMap(genCOCM);
  if (state.preservedCOCM && state.preservedCOCM !== genCOCM) pruneEmpMap(state.preservedCOCM);
  resetModeCaches();
  closeModal();
  globalThis.saveState();
  render();
  setStatus(MODE.words.Employee + ' șters: ' + emp.name, 'info');
}

export function clearSchedule() {
  const m = state.currentMonth, y = state.currentYear;
  const prefix = y + '-' + pad(m);
  const keysToDelete = Object.keys(state.schedule).filter(k => k.startsWith(prefix + '-'));
  const consemnKeys = state.consemn ? Object.keys(state.consemn).filter(k => k.startsWith(prefix + '-')) : [];
  const mn = ['','Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'][m];
  let deletable = 0;
  keysToDelete.forEach(k => {
    const day = state.schedule[k];
    const pins = (state.pinned && state.pinned[k]) || {};
    for (const eid in day) {
      if (!MODE.keepOnClear.includes(day[eid]) && !(eid in pins)) deletable++;
    }
  });
  if (deletable === 0 && consemnKeys.length === 0) {
    unmarkMonthGenerated(y, m);
    state.genDay = 0; state.genStats = null; state.genYear = 0; state.genMonth = 0; state.genDim = 0;
    genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
    updateButtons();
    render();
    setStatus(keysToDelete.length ? 'Nu sunt ture generate de șters — rămân doar absențele și turele fixate manual.' : 'Nu sunt ture generate de șters în ' + mn + ' ' + y + '.', 'info');
    return;
  }
  if (!confirm('Ștergeți turele generate pentru ' + mn + ' ' + y + '? (' + MODE.words.keptLong + ' introduse și turele fixate manual se păstrează.)')) return;
  if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('curatare');
  keysToDelete.forEach(k => {
    const day = state.schedule[k];
    const pins = (state.pinned && state.pinned[k]) || {};
    for (const eid in day) {
      if (!MODE.keepOnClear.includes(day[eid]) && !(eid in pins)) delete day[eid];
    }
    if (Object.keys(day).length === 0) delete state.schedule[k];
  });
  if (state.consemn) consemnKeys.forEach(k => { delete state.consemn[k]; });
  // Cârlig de mod: păstrează/curăță perechile după ștergerea turelor lunii (ex. T1→T4).
  if (typeof MODE.afterClearSchedule === 'function') {
    try { MODE.afterClearSchedule(y, m); } catch (e) { console.warn('afterClearSchedule:', e); }
  }
  // Reset atât pe state.gen* CÂT ȘI pe variabilele de modul — saveState() de mai jos suprascrie
  // necondiționat state.gen* cu variabilele de modul, deci un reset doar pe state.* era anulat
  // instant (bug găsit la audit: după Curăță, butoanele de generare rămâneau active, iar un
  // "Ziua →" scria o zi orfană într-o lună altfel goală).
  unmarkMonthGenerated(y, m);
  state.genDay = 0; state.genStats = null; state.genYear = 0; state.genMonth = 0; state.genDim = 0;
  genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
  resetModeCaches();
  updateButtons();
  globalThis.saveState();
  render();
  setStatus('Ture generate ' + mn + ' ' + y + ' șterse (' + MODE.words.keptShort + ' și turele fixate manual păstrate).', 'info');
}

export function applyLeaveInterval() {
  const from = document.getElementById('leave-from').value;
  const to = document.getElementById('leave-to').value;
  const type = parseInt(document.getElementById('leave-type').value);
  if (!from || !to) { setStatus('Completează data de început și data de sfârșit.', 'warn'); return; }
  if (to < from) { setStatus('Data de sfârșit e înainte de data de început.', 'warn'); return; }
  if (modalEmpId === null) return;
  // 'T00:00:00' evită bug-ul de fus orar: new Date('YYYY-MM-DD') fără oră se interpretează ca
  // UTC miezul nopții, iar getDate()/getMonth() locale pot da o zi în minus/plus în funcție de fus.
  const start = new Date(from + 'T00:00:00');
  const end = new Date(to + 'T00:00:00');
  const empForLeave = state.employees.find(e => e.id === modalEmpId) || null;
  const skipHoliday = Array.isArray(MODE.leaveSkipHoliday) ? MODE.leaveSkipHoliday : [];
  const candidateKeys = [];
  let skippedWeekend = 0, skippedHoliday = 0, skippedRule = 0;
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    // Tipurile din MODE.leaveSkipWeekend (ex. INST) nu sunt permise în weekend (aceeași regulă ca la
    // selecția manuală pe celulă) — se sare peste acele zile, fără să atingă ce era deja acolo.
    // CO/CM pot acoperi și weekendul (se afișează ca L acolo, dar valoarea rămâne CO/CM, la fel ca
    // extensia automată de vineri).
    if (MODE.leaveSkipWeekend.includes(type) && (d.getDay() === 0 || d.getDay() === 6)) { skippedWeekend++; continue; }
    const dk = dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
    // Tipurile din MODE.leaveSkipHoliday (ex. DEDL: Instruire/EMP/SSM) nu se planifică nici în
    // zilele de sărbătoare legală ale angajatului.
    if (skipHoliday.includes(type) && empForLeave && isHolidayForEmployee(empForLeave, dk)) { skippedHoliday++; continue; }
    candidateKeys.push(dk);
  }
  // Din Z nu se poate trece direct în T3. Verificăm față de valoarea FINALĂ a zilei următoare:
  // dacă și ziua următoare primește Z în același interval, ea nu mai rămâne T3.
  const targetSet = new Set(candidateKeys);
  if (MODE.leaveTypes[type] === 'Z') {
    for (let i = candidateKeys.length - 1; i >= 0; i--) {
      const dk = candidateKeys[i];
      const nd = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
      const nextDk = dateKey(nd.getFullYear(), nd.getMonth() + 1, nd.getDate());
      const nextVal = targetSet.has(nextDk)
        ? type
        : (((state.schedule[nextDk] || {})[String(modalEmpId)] || 0));
      if (nextVal === 3) { skippedRule++; targetSet.delete(dk); }
    }
  }
  const targets = candidateKeys.filter(dk => targetSet.has(dk));
  const eidLeave = String(modalEmpId);
  const leaveWarnings = [];
  targets.forEach(dk => {
    if (state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], eidLeave)) {
      leaveWarnings.push('Ziua ' + dk + ': tura fixată manual (' + (SHIFT_NAMES[state.pinned[dk][eidLeave]] || state.pinned[dk][eidLeave]) + ') va fi înlocuită.');
    }
  });
  if (typeof MODE.validateLeaveInterval === 'function' && targets.length) {
    try {
      const extra = MODE.validateLeaveInterval(modalEmpId, targets) || [];
      extra.forEach(w => leaveWarnings.push(w));
    } catch (e) { console.warn('validateLeaveInterval:', e); }
  }
  if (leaveWarnings.length && !confirm('Atenție — aplicarea pe interval:\n• ' + leaveWarnings.join('\n• ') + '\n\nContinui?')) return;
  const changedKeys = [];
  let count = 0;
  targets.forEach(dk => {
    if (!state.schedule[dk]) state.schedule[dk] = {};
    state.schedule[dk][eidLeave] = type;
    changedKeys.push(dk);
    // Valoarea celulei a fost schimbată manual: marcajul de fixare vechi nu mai este valabil.
    if (state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], eidLeave)) {
      delete state.pinned[dk][eidLeave];
      if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
    }
    // Concediile/instruirea înlocuiesc și rândul secundar (ex. Consemn) — nu poți fi în CO/CM și consemn.
    if (state.consemn && MODE.leaveTypes[type] && state.consemn[dk]) {
      delete state.consemn[dk][eidLeave];
      if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
    }
    count++;
  });
  // Cârlig de mod: după aplicarea concediului pe interval, modulele pot repara perechile
  // dependente de ziua anterioară (ex. T1→T4 din ziua următoare).
  if (typeof MODE.afterLeaveInterval === 'function') {
    try { MODE.afterLeaveInterval(modalEmpId, changedKeys); } catch (e) { console.warn('afterLeaveInterval:', e); }
  }
  resetModeCaches();
  globalThis.saveState();
  render();
  document.getElementById('leave-from').value = '';
  document.getElementById('leave-to').value = '';
  const typeLabel = MODE.leaveTypes[type] || String(type);
  let msg = 'Setat ' + typeLabel + ' pentru ' + count + ' zile (' + from + ' → ' + to + ').';
  if (skippedWeekend > 0) msg += ' (' + skippedWeekend + ' zile de weekend sărite — ' + typeLabel + ' nu e permis acolo)';
  if (skippedHoliday > 0) msg += ' (' + skippedHoliday + ' zile de sărbătoare legală sărite — ' + typeLabel + ' nu e permis acolo)';
  if (skippedRule > 0) msg += ' (' + skippedRule + ' zile sărite — din Z nu se poate trece în T3)';
  setStatus(msg, 'success');
}

export function importEmployeesJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      let employees = [];
      if (Array.isArray(data)) employees = data;
      else if (data.employees && Array.isArray(data.employees)) employees = data.employees;
      else { setStatus('Format JSON invalid. Aștept array de ' + MODE.words.employeesPl + '.', 'err'); return; }
      if (MODE.looksForeign(Array.isArray(data) ? { employees } : data)) { setStatus(MODE.foreignMessage, 'err'); return; }
      const existingNames = new Set(state.employees.map(e => e.name.toLowerCase()));
      let added = 0;
      employees.forEach(emp => {
        if (!emp || typeof emp !== 'object' || typeof emp.name !== 'string' || !emp.name.trim()) return;
        const name = emp.name.trim().slice(0, 120);
        if (existingNames.has(name.toLowerCase())) return;
        state.employees.push(Object.assign({ id: nextEmployeeId(), name }, MODE.importEmployee(emp)));
        existingNames.add(name.toLowerCase());
        added++;
      });
      if (added > 0) {
        globalThis.saveState();
        render();
        setStatus('Importat ' + added + ' ' + MODE.words.employeesPl + ' noi.', 'success');
      } else {
        setStatus('Niciun ' + MODE.words.employee + ' nou de importat (toți există deja).', 'warn');
      }
    } catch (err) {
      setStatus('Eroare la parsarea JSON: ' + err.message, 'err');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

export const PIN_TIP = 'Tură fixată manual — se păstrează la regenerare. Schimbă valoarea ca să o deblochezi.';

export function setPinMark(td, pinned) {
  let mark = td.querySelector('.pin-mark');
  if (pinned && !mark) {
    mark = document.createElement('span');
    mark.className = 'pin-mark no-print';
    mark.textContent = '📌';
    mark.setAttribute('data-tooltip', PIN_TIP);
    td.appendChild(mark);
  } else if (!pinned && mark) {
    mark.remove();
  }
  td.classList.toggle('pinned-cell', pinned);
}

export function onShiftChange(dk, empId, sel) {
  const v = parseInt(sel.value);
  const existingRaw = getShift(dk, empId);
  const existing = existingRaw === null || existingRaw === undefined ? 0 : existingRaw;
  // Blocare dură opțională per mod (nu se poate confirma) — ex. DEDL: T4 doar după T1 aceeași persoană.
  if (typeof MODE.canChangeShift === 'function' && existing !== v) {
    let block = '';
    try { block = MODE.canChangeShift(dk, empId, v, existing) || ''; } catch (e) { console.warn('canChangeShift:', e); }
    if (block) {
      sel.value = existing;
      sel.parentElement.className = sel.parentElement.className.replace(/\bshift-\d+\b/, 'shift-' + existing);
      setStatus(block, 'warn');
      return;
    }
  }
  const msgs = [];
  if (existing !== v && existing !== 0 && v !== 0) {
    msgs.push('Angajatul are deja tura ' + SHIFT_NAMES[existing] + ' în această zi. Schimbi în ' + SHIFT_NAMES[v] + '?');
  }
  // Varianta B: o tură fixată manual e validată înainte; dacă încalcă regulile, utilizatorul
  // confirmă explicit că o păstrează oricum (nu e blocată silențios).
  const willPin = MODE.isWorkShift(v) && !MODE.keepOnClear.includes(v);
  if (willPin && typeof MODE.validatePin === 'function') {
    let issues = [];
    try { issues = MODE.validatePin(dk, empId, v) || []; } catch (e) { console.warn('validatePin:', e); }
    if (issues.length) msgs.push('Această fixare încalcă regulile:\n• ' + issues.join('\n• '));
  }
  // Avertizări care nu blochează (ex. DEDL: T1 fără cod 4 mâine, cod 4 fără T1 ieri).
  if (typeof MODE.validateShiftChange === 'function') {
    let warnings = [];
    try { warnings = MODE.validateShiftChange(dk, empId, v) || []; } catch (e) { console.warn('validateShiftChange:', e); }
    if (warnings.length) msgs.push('Atenționări:\n• ' + warnings.join('\n• '));
  }
  if (msgs.length && !confirm(msgs.join('\n\n') + '\n\nPăstrezi totuși tura?')) {
    sel.value = existing;
    sel.parentElement.className = sel.parentElement.className.replace(/\bshift-\d+\b/, 'shift-' + existing);
    return;
  }
  pinShift(dk, empId, v);
  setShift(dk, empId, v);
  resetModeCaches();
  // Cârlig de mod: după schimbarea turei, modul poate curăța un rând secundar incompatibil
  // și poate cere o re-randare (ex. opțiunile de Consemn depind de tura normală).
  const needRender = typeof MODE.afterShiftChange === 'function' && MODE.afterShiftChange(dk, empId, v, existing);
  resetModeCaches();
  const td = sel.parentElement;
  td.className = td.className.replace(/\bshift-\d+\b/, 'shift-' + v);
  setPinMark(td, willPin);
  const span = sel.parentElement.querySelector('.print-shift');
  if (span) { span.className = 'print-shift shift-' + v; span.textContent = shiftLabel(v); }
  const st = getEmployeeStats(empId);
  const row = sel.closest('tr');
  const cells = row.cells;
  const hourCell = cells[cells.length - 3];
  const cocmCell = cells[cells.length - 2];
  const emp = state.employees.find(e => e.id === empId);
  const expected = expectedHoursFor(emp, state.currentYear, state.currentMonth);
  hourCell.className = hoursCellClass(st.hours, expected, st) + ' hours-cell';
  hourCell.textContent = st.hours + 'h';
  cocmCell.textContent = leaveHours(st) + 'h';
  if (needRender) render();
  else renderSummary();
}

// Câte ture a lucrat efectiv un angajat în zile de sărbătoare legală, într-o lună — informativ,
// pentru statistici (cerere: oamenii trebuie să poată vedea câte ture au avut în sărbători).
export function holidayShiftsCount(empId, y, m) {
  const dim = daysInMonth(y, m);
  const prefix = y + '-' + pad(m);
  const emp = state.employees.find(e => e.id === empId);
  const holidaySet = new Set(holidaysForEmployee(emp, y).filter(h => h.date.startsWith(prefix)).map(h => h.date));
  if (holidaySet.size === 0) return 0;
  let count = 0;
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(y, m, d);
    if (!holidaySet.has(dk)) continue;
    const v = state.schedule[dk] ? state.schedule[dk][String(empId)] : undefined;
    const isTour = typeof MODE.isTourShiftAt === 'function'
      ? MODE.isTourShiftAt(empId, dk, v)
      : (typeof MODE.isTourShift === 'function' ? MODE.isTourShift(v) : MODE.isWorkShift(v));
    if (isTour) count++;
  }
  return count;
}

// Norma așteptată pt. o lună. `null` doar dacă anul e în afara intervalului 1900-2099 (gardă
// a algoritmului Paștelui — selectorul de an al aplicației merge 2020-2040, deci în practică
// nu se atinge). Înainte, consumatorii foloseau un fallback INVENTAT (184h) pt. anii în afara
// unui tabel hardcodat 2025-2028, afișat ca normă reală în carduri/sumar, în timp ce coloana
// „Normă" din tabel arăta corect „—" — aceeași informație, contradictorie în două locuri
// (găsit la audit). Acum practic mereu un număr real, calculat corect.
export function expectedHours(y, m) {
  return MODE.expectedHours(y, m);
}

// Norma pentru un angajat concret (permite calendar de sărbători diferit, ex. Paște catolic).
// Modulele fără hook folosesc norma globală — comportamentul vechi rămâne identic.
export function expectedHoursFor(emp, y, m) {
  return typeof MODE.expectedHoursFor === 'function' ? MODE.expectedHoursFor(emp, y, m) : MODE.expectedHours(y, m);
}

export function holidaysForEmployee(emp, y) {
  if (typeof MODE.holidaysForEmployee === 'function') return MODE.holidaysForEmployee(emp, y);
  return getLegalHolidays(y);
}

export function isHolidayForEmployee(emp, dk) {
  const y = +dk.slice(0, 4);
  return holidaysForEmployee(emp, y).some(h => h.date === dk);
}

// Sărbătorile afișate pe coloane/legende (poate include uniunea calendarelor per angajat).
export function displayHolidays(y) {
  return typeof MODE.displayHolidays === 'function' ? MODE.displayHolidays(y) : getLegalHolidays(y);
}

// Ore de concediu/absență ale unui angajat, la media pe zi a modului, rotunjite la 0,1h.
// `leaveDays` e calculat de nucleu din MODE.normLeaveValues; fallback pe co+cm pentru modulele vechi.
export function leaveHours(st) {
  const days = typeof st.leaveDays === 'number' ? st.leaveDays : (st.co + st.cm);
  return Math.round(days * MODE.leaveHoursPerDay() * 10) / 10;
}

// CO/CM aprobate reduc legitim norma așteptată — un angajat cu concediu nu ar trebui să apară
// „sub normă" doar pentru zilele în care a fost în concediu (bug găsit la audit: cineva cu 4 zile
// CO + restul lucrat corect apărea cu „-32h", card roșu, deși nu are nicio problemă reală).
export function effectiveExpected(expected, st) {
  const days = typeof st.leaveDays === 'number' ? st.leaveDays : (st.co + st.cm);
  return expected === null ? null : Math.max(0, Math.round((expected - days * MODE.leaveHoursPerDay()) * 10) / 10);
}

// Cache-uri incrementale de generare (per mod): se resetează când graficul e modificat
// manual/importat sau când începe o generare nouă, ca valorile să rămână mereu corecte.
export function resetModeCaches() {
  if (MODE && typeof MODE.resetGenCache === 'function') {
    try { MODE.resetGenCache(); } catch (e) { console.warn('resetGenCache:', e); }
  }
}

// Salvare amânată pe durata generării în masă (ex. 6 luni): generateDay nu mai scrie
// localStorage + IndexedDB pentru fiecare zi; se salvează o dată la finalul lunii / lotului.
let _bulkGenDepth = 0;
export function beginBulkGeneration() { _bulkGenDepth++; }
export function endBulkGeneration() { if (_bulkGenDepth > 0) _bulkGenDepth--; }
export function isBulkGeneration() { return _bulkGenDepth > 0; }

export function yieldToEventLoop() {
  return new Promise(resolve => setTimeout(resolve, 0));
}

export function startGeneration() {
  const year = parseInt(document.getElementById('sel-year').value);
  const month = parseInt(document.getElementById('sel-month').value);
  const emps = state.employees;
  if (emps.length === 0) { setStatus('Adaugă cel puțin un ' + MODE.words.employee + '.', 'warn'); return; }
  resetModeCaches();
  // cârlig de mod: validări înainte de pornire (ex. configurația per tură); `false` = anulat
  const genCtx = MODE.beginGeneration ? MODE.beginGeneration(emps) : {};
  if (genCtx === false) return;
  if (Object.keys(state.schedule).length > 0) {
    if (!confirm('Continuați generarea din următoarea zi liberă? (Zilele deja generate se păstrează.)')) return;
  }
  if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('generare');
  // Purifică genCOCM (date invalide, angajați inexistenți) și apoi pentru luna generată: o intrare
  // care nu mai corespunde graficului curent (angajat șters/lipsă din zi, valoare schimbată manual
  // în L/tură, sau ziua nu mai există) nu trebuie reînviată.
  const empIdsCOCM = new Set(state.employees.map(e => String(e.id)));
  const cleanCOCM = sanitizePreservedCOCM(genCOCM, state.employees);
  for (const dk in genCOCM) delete genCOCM[dk];
  for (const dk in cleanCOCM) genCOCM[dk] = cleanCOCM[dk];
  const monthPrefix = year + '-' + pad(month) + '-';
  for (const dk in genCOCM) {
    if (!dk.startsWith(monthPrefix)) continue;
    const day = state.schedule[dk];
    if (!day) { delete genCOCM[dk]; continue; }
    for (const eid in genCOCM[dk]) {
      if (!empIdsCOCM.has(eid) || !Object.prototype.hasOwnProperty.call(day, eid) ||
          !modeSnapshotLeaveValues().includes(day[eid])) delete genCOCM[dk][eid];
    }
    if (!Object.keys(genCOCM[dk]).length) delete genCOCM[dk];
  }
  // save CO/CM — merge with existing preserved CO
  for (const dk in state.schedule) {
    for (const eid in state.schedule[dk]) {
      const v = state.schedule[dk][eid];
      if (modeSnapshotLeaveValues().includes(v)) {
        if (!genCOCM[dk]) genCOCM[dk] = {};
        genCOCM[dk][eid] = v;
      }
    }
  }
  // preserve existing generated days — find first day not yet fully generated.
  // generateDay() always writes an entry (chiar și 0/L) pentru FIECARE electrician — deci o zi
  // deja generată are câte o intrare per electrician, indiferent dacă rezultatul a fost o zi cu
  // toată lumea pe L (capacitate 0, sau toți blocați de MAX_CONSEC/cap săptămânal). Verificarea
  // veche ("există vreo tură lucrată") trata greșit o astfel de zi ca negenerată și o rescria
  // silențios la fiecare click pe Generare (bug găsit la audit).
  const dim = daysInMonth(year, month);
  let firstEmpty = dim + 1;
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(year, month, d);
    const dayData = state.schedule[dk];
    if (!dayData || Object.keys(dayData).length < emps.length) {
      firstEmpty = d;
      break;
    }
  }
  // restore CO from genCOCM on days that have none yet — NU crea obiect gol pt. zile fără CO de
  // restaurat: umplea silențios toate cele ~30 zile ale lunii cu `{}`, ceea ce făcea ca
  // `Object.keys(state.schedule).length > 0` (mai sus) să fie mereu adevărat la orice click
  // ulterior pe „Generare", chiar dacă nimic nu fusese de fapt generat — confirmarea „Continuați
  // generarea?" apărea mereu, inutil (bug găsit la audit).
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(year, month, d);
    if (genCOCM[dk]) {
      if (!state.schedule[dk]) state.schedule[dk] = {};
      for (const eid in genCOCM[dk]) {
        if (!(eid in state.schedule[dk])) { state.schedule[dk][eid] = genCOCM[dk][eid]; }
      }
    }
  }
  // weekend extension: if a weekday has CO, adjacent Sat/Sun also get it
  for (let d = 1; d <= dim; d++) {
    const dk = dateKey(year, month, d);
    const dow = new Date(year, month - 1, d).getDay();
    if (dow === 6) {
      const fk = dateKey(year, month, d - 1);
      if (genCOCM[fk]) { for (const eid in genCOCM[fk]) { const v = genCOCM[fk][eid]; if (modeWeekendExtendValues().includes(v)) { if (!state.schedule[dk]) state.schedule[dk] = {}; if (!(eid in (state.schedule[dk]||{}))) state.schedule[dk][eid] = v; } } }
    } else if (dow === 0) {
      const fk = dateKey(year, month, d - 2);
      const mk = dateKey(year, month, d + 1);
      [fk, mk].forEach(k => { if (genCOCM[k]) { for (const eid in genCOCM[k]) { const v = genCOCM[k][eid]; if (modeWeekendExtendValues().includes(v)) { if (!state.schedule[dk]) state.schedule[dk] = {}; if (!(eid in (state.schedule[dk]||{}))) state.schedule[dk][eid] = v; } } } });
    }
  }
  state.currentMonth = month;
  state.currentYear = year;
  if (MODE.commitGeneration) MODE.commitGeneration(genCtx);
  genDim = dim;
  genStats = MODE.initGenStats(year, month, firstEmpty, emps);
  genDay = firstEmpty;
  genYear = year;
  genMonth = month;
  updateButtons();
  if (firstEmpty > dim) {
    markMonthGenerated(year, month);
    setStatus('Toate zilele sunt deja generate.', 'info');
  } else {
    const remain = genDim - firstEmpty + 1;
    setStatus('Generare pornită. Ziua ' + firstEmpty + '/' + genDim + '. Apasă „Ziua ' + firstEmpty + ' →" sau „Generare grafic totală (' + remain + ') →"', 'info');
  }
  render();
}

export function generateDay(day) {
  if (day < 1 || day > genDim) return;
  const year = genYear, month = genMonth;
  const dk = dateKey(year, month, day);
  // preserve CO/CM from both saved snapshot and any manual edits
  const preserved = {...(genCOCM[dk] || {})};
  if (state.schedule[dk]) {
    for (const eid in state.schedule[dk]) {
      const v = state.schedule[dk][eid];
      if (MODE.keepOnClear.includes(v) && !(eid in preserved)) preserved[eid] = v;
    }
  }
  // extend CO/CM to weekend days if adjacent weekday has CO
  const dt = new Date(year, month - 1, day);
  const weekend = dt.getDay() === 0 || dt.getDay() === 6;
  if (weekend) {
    const dow = dt.getDay();
    const adjKeys = [];
    if (dow === 6) adjKeys.push(dateKey(year, month, day - 1));
    else if (dow === 0) { adjKeys.push(dateKey(year, month, day - 2)); adjKeys.push(dateKey(year, month, day + 1)); }
    adjKeys.forEach(k => {
      if (genCOCM[k]) { for (const eid in genCOCM[k]) { const v1 = genCOCM[k][eid]; if (modeWeekendExtendValues().includes(v1) && !(eid in preserved)) preserved[eid] = v1; } }
      if (state.schedule && state.schedule[k]) { for (const eid in state.schedule[k]) { const v2 = state.schedule[k][eid]; if (modeWeekendExtendValues().includes(v2) && !(eid in preserved)) preserved[eid] = v2; } }
    });
  }
  // Turele fixate manual pentru ziua asta se restaureaza inainte de alocare, exact ca CO/CM.
  const pins = (state.pinned && state.pinned[dk]) || {};
  for (const eid in pins) preserved[eid] = pins[eid];
  state.schedule[dk] = {};
  for (const eid in preserved) state.schedule[dk][eid] = preserved[eid];
  const hasCOCM = Object.keys(preserved);
  const assigned = hasCOCM.map(Number);
  const emps = state.employees;
  const ctx = { dk, day, year, month, weekend, emps, hasCOCM, assigned };
  MODE.assignDay(ctx);                      // alocarea specifică modului
  emps.forEach(e => {
    if (!assigned.includes(e.id)) state.schedule[dk][String(e.id)] = 0;
  });
  if (MODE.afterDay) MODE.afterDay(ctx);   // ex. statistici de generare / redistribuire
  if (_bulkGenDepth === 0) globalThis.saveState();
}

export function generateNextDay() {
  if (genDay < 1 || genDay > genDim) return;
  const day = genDay;
  if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, day);   // vezi nota din MODE
  generateDay(day);
  genDay++;
  if (genDay > genDim) {
    genDay = genDim + 1;
    markMonthGenerated(genYear, genMonth);
    updateButtons();
    setStatus('Grafic generat complet pentru ' + getMonthName(genMonth) + ' ' + genYear + '.', 'success');
  } else {
    updateButtons();
    setStatus('Generată ziua ' + day + '/' + genDim + '. Apasă „Ziua ' + genDay + ' →"', 'info');
  }
  render();
}

export function generateAll() {
  if (!genStats || genDay < 1 || genDay > genDim) return;
  const from = genDay;
  document.getElementById('btn-next-day').style.display = 'none';
  document.getElementById('btn-generate-all').style.display = 'none';
  if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, from);
  beginBulkGeneration();
  try {
    for (let d = from; d <= genDim; d++) {
      generateDay(d);
      genDay = d + 1;
    }
  } finally {
    endBulkGeneration();
  }
  genDay = genDim + 1;
  markMonthGenerated(genYear, genMonth);
  updateButtons();
  setStatus('Generare grafic totală completă: zilele ' + from + '–' + genDim + ' generate.', 'success');
  render();
  if (!isBulkGeneration()) globalThis.saveState();
}

// Varianta asincronă (pentru butonul „6 luni"): cedează controlul browserului între bucăți,
// ca pagina să nu se blocheze, și raportează progresul.
export async function generateAllChunked(opts = {}) {
  if (!genStats || genDay < 1 || genDay > genDim) return;
  const from = genDay;
  const chunk = Math.max(1, opts.chunkDays || 5);
  const label = opts.label || '';
  document.getElementById('btn-next-day').style.display = 'none';
  document.getElementById('btn-generate-all').style.display = 'none';
  if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, from);
  beginBulkGeneration();
  try {
    for (let d = from; d <= genDim; d++) {
      generateDay(d);
      genDay = d + 1;
      if (d < genDim && ((d - from + 1) % chunk === 0)) {
        if (opts.onProgress) opts.onProgress(d, genDim, label);
        updateButtons();
        await yieldToEventLoop();
      }
    }
  } finally {
    endBulkGeneration();
  }
  genDay = genDim + 1;
  markMonthGenerated(genYear, genMonth);
  updateButtons();
  setStatus('Generare grafic totală completă: zilele ' + from + '–' + genDim + ' generate.', 'success');
  render();
  if (!isBulkGeneration()) globalThis.saveState();
}

export function missingDaysInMonth(year, month) {
  const n = state.employees.length;
  const dim = daysInMonth(year, month);
  const out = [];
  for (let d = 1; d <= dim; d++) {
    const day = state.schedule[dateKey(year, month, d)];
    if (!day || Object.keys(day).length < n) out.push(d);
  }
  return out;
}

// Completează DOAR zilele lipsă dintr-o lună deja începută; zilele complete rămân neatinse.
// O zi incompletă se regenerează integral (fixările 📌 și CO/CM/IL/EMP/Z/A se păstrează).
export function generateMissingDays(year, month) {
  resetModeCaches();
  const days = missingDaysInMonth(year, month);
  if (!days.length) { markMonthGenerated(year, month); return 0; }
  const prefix = monthKey(year, month) + '-';
  // CO/CM pentru zilele rămase: se reconstruiesc din grafic (nu din genCOCM rămas de altă dată),
  // ca weekendul să extindă corect concediile de vineri.
  for (const dk in genCOCM) { if (dk.startsWith(prefix)) delete genCOCM[dk]; }
  for (const dk in state.schedule) {
    if (!dk.startsWith(prefix)) continue;
    for (const eid in state.schedule[dk]) {
      const v = state.schedule[dk][eid];
      if (modeSnapshotLeaveValues().includes(v)) { if (!genCOCM[dk]) genCOCM[dk] = {}; genCOCM[dk][eid] = v; }
    }
  }
  const emps = state.employees;
  genYear = year; genMonth = month; genDim = daysInMonth(year, month); genDay = days[0];
  beginBulkGeneration();
  try {
    for (const day of days) {
      genStats = MODE.resyncGenStats
        ? MODE.resyncGenStats(year, month, day)
        : (MODE.initGenStats ? MODE.initGenStats(year, month, day, emps) : {});
      generateDay(day);
    }
  } finally {
    endBulkGeneration();
    genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
  }
  markMonthGenerated(year, month);
  if (!isBulkGeneration()) globalThis.saveState();
  return days.length;
}

export async function generateMissingDaysChunked(year, month, opts = {}) {
  resetModeCaches();
  const days = missingDaysInMonth(year, month);
  if (!days.length) { markMonthGenerated(year, month); return 0; }
  const prefix = monthKey(year, month) + '-';
  for (const dk in genCOCM) { if (dk.startsWith(prefix)) delete genCOCM[dk]; }
  for (const dk in state.schedule) {
    if (!dk.startsWith(prefix)) continue;
    for (const eid in state.schedule[dk]) {
      const v = state.schedule[dk][eid];
      if (modeSnapshotLeaveValues().includes(v)) { if (!genCOCM[dk]) genCOCM[dk] = {}; genCOCM[dk][eid] = v; }
    }
  }
  const emps = state.employees;
  const chunk = Math.max(1, opts.chunkDays || 5);
  const label = opts.label || '';
  genYear = year; genMonth = month; genDim = daysInMonth(year, month); genDay = days[0];
  beginBulkGeneration();
  try {
    for (let i = 0; i < days.length; i++) {
      const day = days[i];
      genStats = MODE.resyncGenStats
        ? MODE.resyncGenStats(year, month, day)
        : (MODE.initGenStats ? MODE.initGenStats(year, month, day, emps) : {});
      generateDay(day);
      if (i + 1 < days.length && (i + 1) % chunk === 0) {
        if (opts.onProgress) opts.onProgress(i + 1, days.length, label);
        await yieldToEventLoop();
      }
    }
  } finally {
    endBulkGeneration();
    genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
  }
  markMonthGenerated(year, month);
  if (!isBulkGeneration()) globalThis.saveState();
  return days.length;
}

export function prevDay() {
  if (genDay <= 1) return;
  const completed = isGenerationComplete();
  const day = completed ? genDim : genDay - 1;
  if (day < 1) return;
  if (completed && genDay <= genDim) genDay = genDim + 1;   // stare veche: luna completă, genDay = ultima zi
  if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, day);
  generateDay(day);
  updateButtons();
  setStatus('Regenerată ziua ' + day + '/' + genDim + '.', 'info');
  render();
}

// Cache pe durata unei randări (vezi render()). `null` = în afara randării, deci se calculează normal.
export let _statsCache = null;

export function getEmployeeStats(empId) {
  if (_statsCache) { const hit = _statsCache.get(empId); if (hit) return hit; }
  const counts = SHIFT_NAMES.map(() => 0);
  const prefix = state.currentYear + '-' + pad(state.currentMonth);
  for (const dk in state.schedule) {
    if (!dk.startsWith(prefix)) continue;
    const v = state.schedule[dk][String(empId)];
    if (v === null || v === undefined) continue;
    const parts = dk.split('-');
    const dow = new Date(+parts[0], +parts[1]-1, +parts[2]).getDay();
    const isWeekend = dow === 0 || dow === 6;
    if (isWeekend && (MODE.weekendNoCount ? MODE.weekendNoCount.includes(v) : v >= 5)) continue; // CO/CM nu se contorizează în weekend (MODE.weekendNoCount le poate restrânge)
    if (v >= 0 && v < counts.length) counts[v]++;
  }
  let hours = 0, worked = 0;
  for (let i = 0; i < counts.length; i++) { const h = SHIFT_HOURS[i] || 0; hours += counts[i] * h; if (h > 0) worked += counts[i]; }
  // cârlig de mod: ajustări de ore la graniță (ex. tura de noapte care trece în luna următoare)
  if (MODE.adjustMonthHours) hours = MODE.adjustMonthHours(empId, state.currentYear, state.currentMonth, hours);
  const co = counts[modeCoValue()] || 0, cm = counts[modeCmValue()] || 0;
  let leaveDays;
  if (MODE.leaveCountsHolidays) {
    // DEDL / VBA: concediile se contorizează în normă în orice zi.
    leaveDays = modeNormLeaveValues().reduce((n, v) => n + (counts[v] || 0), 0);
  } else {
    // Exploatare/Dispecer: norma exclude deja weekendul și sărbătorile legale; un CO/CM pe o
    // asemenea zi nu trebuie să mai scadă a doua oară norma.
    leaveDays = 0;
    const leaveVals = modeNormLeaveValues();
    const emp = state.employees.find(e => e.id === empId);
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      const v = state.schedule[dk][String(empId)];
      if (v === null || v === undefined || !leaveVals.includes(v)) continue;
      const parts = dk.split('-');
      const dow = new Date(+parts[0], +parts[1] - 1, +parts[2]).getDay();
      if (dow === 0 || dow === 6) continue;
      if (isHolidayForEmployee(emp, dk)) continue;
      leaveDays++;
    }
  }
  const st = { counts, co, cm, leaveDays, hours, worked, total: worked + co };
  if (MODE.decorateStats) MODE.decorateStats(st, empId);   // câmpuri denumite specifice modului
  if (_statsCache) _statsCache.set(empId, st);
  return st;
}

// Rând secundar generic (MODE.table.subRow): un rând suplimentar sub fiecare angajat, cu valori
// ținute în alt loc decât state.schedule (modulul decide prin hook-uri). Fără subRow, markup-ul
// modulelor existente rămâne identic.
export function renderTableSubRow(emp, sec, T, holidayByDay, y, m, dim) {
  const SR = T.subRow;
  const eid = Number(emp.id) || 0;
  let html = '<tr class="sub-row' + (SR.rowClass ? ' ' + SR.rowClass : '') + '">' + SR.head(emp, sec);
  for (let d = 1; d <= dim; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    const ctx = { weekend: dow === 0 || dow === 6, holiday: !!holidayByDay.get(d) };
    const dk = dateKey(y, m, d);
    const sv = Number(SR.value(emp, dk, ctx)) || 0;
    const opts = SR.options(emp, dk, ctx) || [];
    const cls = SR.cellClass ? SR.cellClass(emp, dk, sv, ctx) : '';
    const subTip = SR.cellTip ? SR.cellTip(emp, dk, sv, ctx) : '';
    const selLabel = emp.name + ' — ' + dk + (SR.action === 'consemn-change' ? ' — consemn' : '');
    html += '<td class="' + cls + '"' + (subTip ? ' title="' + escAttr(subTip) + '"' : '') + '><select aria-label="' + escAttr(selLabel) + '" data-change="' + (SR.action || 'subrow-change') + '" data-dk="' + dk + '" data-emp-id="' + eid + '">';
    for (const o of opts) {
      html += '<option value="' + o.v + '"' + (o.v === sv ? ' selected' : '') + '>' + esc(o.label) + '</option>';
    }
    const selOpt = opts.find(o => o.v === sv);
    html += '</select><span class="print-shift">' + esc(selOpt ? selOpt.label : String(sv)) + '</span>'
      + (SR.cellExtra ? SR.cellExtra(emp, dk, sv, ctx) : '') + '</td>';
  }
  html += (SR.tail ? SR.tail(emp, sec) : '<td></td><td></td><td></td>') + '</tr>';
  return html;
}

export function shiftLabel(v) {
  const T = MODE.table || {};
  return (Array.isArray(T.shiftLabels) && T.shiftLabels[v] != null) ? T.shiftLabels[v] : SHIFT_NAMES[v];
}

export function renderTable() {
  const thead = document.getElementById('table-head');
  const tbody = document.getElementById('table-body');
  const emptyEl = document.getElementById('empty-msg');
  const T = MODE.table;
  const m = state.currentMonth;
  const y = state.currentYear;
  const dim = daysInMonth(y, m);
  const emps = state.employees;
  const labels = Array.isArray(T.shiftLabels) ? T.shiftLabels : SHIFT_NAMES;
  const colspan = dim + T.fixedCols;
  // Sărbători legale ale lunii curente — Map<ziua, nume>, calculat o dată per randare, folosit
  // atât pentru marcajul pe coloane cât și pentru lista de sub tabel (renderHolidayList). Doar
  // informativ — nu influențează alocarea automată.
  const prefix = y + '-' + pad(m);
  const monthHolidays = displayHolidays(y).filter(h => h.date.startsWith(prefix));
  const holidayByDay = new Map(monthHolidays.map(h => [parseInt(h.date.slice(-2), 10), h.name]));

  let hhtml = '<tr><th scope="col" style="min-width:180px;white-space:nowrap">Nume Prenume</th>' + (T.extraHeader || '');
  for (let d = 1; d <= dim; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    const dayName = ['D','L','M','M','J','V','S'][dow];
    const holidayName = holidayByDay.get(d);
    const cls = ['day-col', dow === 0 || dow === 6 ? 'th-weekend' : '', holidayName ? 'th-holiday' : ''].filter(Boolean).join(' ');
    const tip = holidayName ? ' data-tooltip="' + escAttr(holidayName) + '"' : '';
    hhtml += '<th scope="col" class="' + cls + '"' + tip + '>' + d + '<br><small>' + dayName + '</small></th>';
  }
  hhtml += '<th scope="col" style="min-width:48px;width:48px">Lucrate</th><th scope="col" style="min-width:36px;width:36px;line-height:1.2">' + (T.leaveHeader || 'CO<br>CM') + '</th><th scope="col" style="min-width:44px;width:44px">Normă</th></tr>';
  thead.innerHTML = hhtml;

  renderLegend(monthHolidays, y, m);
  renderHolidayList(monthHolidays, y, m);
  if (MODE.afterTableHead) MODE.afterTableHead(y, m);   // ex. avertismente sub tabel
  if (emps.length === 0) {
    tbody.innerHTML = '';
    emptyEl.innerHTML = 'Adaugă ' + MODE.words.employeesPl + ' și generează graficul.';
    return;
  }
  emptyEl.innerHTML = '';

  let bhtml = '';
  T.sections(emps).forEach(sec => {
    if (sec.emps.length === 0) return;
    if (sec.header) bhtml += '<tr class="group-header ' + sec.cls + '"><td colspan="' + colspan + '">' + sec.header + '</td></tr>';
    sec.emps.forEach(emp => {
      const st = getEmployeeStats(emp.id);
      const empExpected = expectedHoursFor(emp, y, m);
      const cls = hoursCellClass(st.hours, empExpected, st);
      bhtml += '<tr>' + T.rowHead(emp, sec);
      for (let d = 1; d <= dim; d++) {
        const dow = new Date(y, m - 1, d).getDay();
        const dk = dateKey(y, m, d);
        let v = getShift(dk, emp.id);
        if (v === null || v === undefined) v = 0;
        const weekend = (dow === 0 || dow === 6);
        // Valorile din weekendDisplayL (CO/CM etc.) se afișează ca L în weekend; valoarea reală rămâne în state.
        const displayV = (weekend && T.weekendDisplayL.includes(v)) ? 0 : v;
        const isPinned = !!(state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], String(emp.id)));
        const tdCls = ['shift-' + displayV, weekend ? 'td-weekend' : '', holidayByDay.get(d) ? 'td-holiday' : '', isPinned ? 'pinned-cell' : ''].filter(Boolean).join(' ');
        // sfat opțional pe celulă (MODE.table.cellTip), afișat la hover — fără text vizibil în celulă.
        // Marcajul 📌 are pointer-events:none, deci explicația fixării se pune pe title-ul celulei.
        const tipParts = [];
        if (T.cellTip) { const tip = T.cellTip(emp, dk, v); if (tip) tipParts.push(tip); }
        if (isPinned) tipParts.push(PIN_TIP);
        const cellTip = tipParts.join(' · ');
        bhtml += '<td class="' + tdCls + '"' + (cellTip ? ' title="' + escAttr(cellTip) + '"' : '') + '><select aria-label="' + escAttr(emp.name + ' — ' + dk) + '" data-change="shift-change" data-dk="' + dk + '" data-emp-id="' + (Number(emp.id) || 0) + '">';
        const shiftOrder = Array.isArray(T.shiftOrder) ? T.shiftOrder : labels.map((_, i) => i);
        const holidayForEmp = isHolidayForEmployee(emp, dk);
        for (const si of shiftOrder) {
          if (si < 0 || si >= labels.length) continue;
          if (si !== displayV) {
            if (weekend && T.weekendHide.includes(si)) continue;
            if (holidayForEmp && Array.isArray(T.holidayHide) && T.holidayHide.includes(si)) continue;
          }
          bhtml += '<option value="' + si + '"' + (si === displayV ? ' selected' : '') + '>' + labels[si] + '</option>';
        }
        bhtml += '</select><span class="print-shift shift-' + displayV + '">' + labels[displayV] + '</span>'
          + (isPinned ? '<span class="pin-mark no-print" data-tooltip="' + escAttr(PIN_TIP) + '">📌</span>' : '')
          + (T.cellExtra ? T.cellExtra(emp, dk, v, sec) : '') + '</td>';
      }
      bhtml += '<td class="' + cls + ' hours-cell">' + st.hours + 'h</td>';
      bhtml += '<td class="hours" style="font-size:12px">' + leaveHours(st) + 'h</td>';
      bhtml += '<td class="hours" style="font-size:12px;color:var(--text-muted)">' + (empExpected !== null ? empExpected + 'h' : '—') + '</td></tr>';
      // Rând secundar opțional (ex. Consemn): un rând suplimentar sub fiecare angajat, cu propriul
      // dropdown și propriul spațiu de date — nu atinge graficul principal.
      if (T.subRow) bhtml += renderTableSubRow(emp, sec, T, holidayByDay, y, m, dim);
    });
  });
  tbody.innerHTML = bhtml;
}

export function renderLegend(monthHolidays, y, m) {
  const legendEl = document.getElementById('table-legend');
  if (!legendEl) return;
  const groups = MODE.legendGroups;
  if (!Array.isArray(groups)) {
    // Modulele vechi: legendă pe un rând, exact ca înainte.
    legendEl.innerHTML = '<span style="font-weight:700;color:var(--text-muted);margin-right:4px">Legendă:</span>'
      + MODE.legend.map(([cls, txt, style]) =>
        '<span class="shift-pill' + (cls ? ' ' + cls : '') + '" style="padding:2px 8px;font-size:11px' + (style ? ';' + style : '') + '">' + txt + '</span>'
      ).join(' ');
    return;
  }
  const pill = ([cls, txt, style]) =>
    '<span class="shift-pill' + (cls ? ' ' + cls : '') + '" style="padding:2px 8px;font-size:11px' + (style ? ';' + style : '') + '">' + txt + '</span>';
  let html = '<div class="legend-panel">'
    + '<button type="button" class="legend-toggle" data-action="toggle-legend" aria-expanded="' + (legendOpen ? 'true' : 'false') + '">'
    + '🏷️ Legendă <span style="font-size:11px">' + (legendOpen ? '▾' : '▸') + '</span></button>';
  if (legendOpen) {
    html += '<div class="legend-grid">';
    groups.forEach(g => {
      if (g.holidays && (!monthHolidays || !monthHolidays.length)) return;
      html += '<div class="legend-col"><div class="legend-col-title">' + esc(g.title) + '</div><div class="legend-items">';
      if (g.holidays) {
        html += '<div id="legend-holidays" class="legend-holidays"></div>';
      } else {
        (g.items || []).forEach(i => { if (MODE.legend[i]) html += pill(MODE.legend[i]); });
      }
      html += '</div></div>';
    });
    html += '</div>';
  }
  html += '</div>';
  legendEl.innerHTML = html;
}

export function toggleLegend() {
  legendOpen = !legendOpen;
  render();
}

export function renderSummary() {
  const container = document.getElementById('summary');
  if (state.employees.length === 0) { container.innerHTML = ''; return; }
  const expected = expectedHours(state.currentYear, state.currentMonth);
  const mn = getMonthName(state.currentMonth);
  const sectionStyle = 'display:flex;align-items:center;gap:8px;margin:14px 0 6px;cursor:pointer;user-select:none';
  const btnStyle = 'background:none;border:none;font-size:12px;cursor:pointer;color:var(--text-muted);padding:2px 6px;border-radius:4px;border:1px solid var(--border)';
  let html = MODE.summary.info(expected, mn);   // linia „📅 luna — normă” (specifică modului)
  // Secțiunea Carduri
  const cardsOpen = summaryCardsOpen;
  html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-cards">'
    + '<button id="sum-cards-btn" aria-expanded="' + (cardsOpen ? 'true' : 'false') + '" aria-controls="sum-cards" style="' + btnStyle + '">' + (cardsOpen ? '▼' : '▶') + '</button>'
    + '<span style="font-size:14px;font-weight:700;color:var(--heading)">Carduri ' + MODE.words.employeesPl + '</span>'
    + '</div>';
  html += '<div id="sum-cards" style="display:' + (cardsOpen ? '' : 'none') + '">';
  html += '<div class="summary-grid">';
  state.employees.forEach(emp => {
    const st = getEmployeeStats(emp.id);
    const effExpected = effectiveExpected(expectedHoursFor(emp, state.currentYear, state.currentMonth), st);
    const verdict = classifyHours(st.hours, effExpected);
    const pct = effExpected !== null ? Math.round((st.hours / effExpected) * 100) : null;
    let cardCls = 'emp-card';
    if (verdict === 'warn') cardCls += ' warn';
    else if (verdict === 'over' || verdict === 'under') cardCls += ' bad';
    const holCount = holidayShiftsCount(emp.id, state.currentYear, state.currentMonth);
    const pills = MODE.summary.cardPills(emp, st, holCount);
    html += '<div class="' + cardCls + '">'
      + '<div class="emp-card-header">' + MODE.summary.cardHeader(emp) + '</div>'
      + '<div class="emp-card-hours"><strong>' + st.hours + 'h</strong>' + (effExpected !== null ? ' / ' + effExpected + 'h (' + pct + '%)' : ' — normă necunoscută') + '</div>'
      + (MODE.summary.cardExtra ? MODE.summary.cardExtra(emp, st) : '')
      + '<div class="shift-pills">' + (pills.length ? pills.join('') : '<span style="color:var(--empty);font-size:11px">—</span>') + '</div>'
      + '</div>';
  });
  html += '</div></div>'; // închide summary-grid + sum-cards

  // Tabel statistici detaliate (coloanele sunt specifice modului)
  const tableOpen = summaryTableOpen;
  html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-table">'
    + '<button id="sum-table-btn" aria-expanded="' + (tableOpen ? 'true' : 'false') + '" aria-controls="sum-table" style="' + btnStyle + '">' + (tableOpen ? '▼' : '▶') + '</button>'
    + '<span style="font-size:14px;font-weight:700;color:var(--heading)">Statistici ture — ' + mn + ' ' + state.currentYear + '</span>'
    + '</div>';
  html += '<div id="sum-table" style="display:' + (tableOpen ? '' : 'none') + '">';
  html += MODE.summary.statsTable(expected);
  html += '</div>'; // închide sum-table

  // Tabel statistici pe anul în curs (opțional: doar modurile care definesc statsTableYear).
  // Aceleași coloane ca tabelul lunar, dar însumate de la 1 ianuarie până la luna afișată.
  if (typeof MODE.summary.statsTableYear === 'function') {
    const yearHtml = MODE.summary.statsTableYear(state.currentYear, state.currentMonth);
    if (yearHtml) {
      const yearOpen = summaryYearOpen;
      const scope = state.currentMonth === 1 ? mn.slice(0, 3) : 'Ian–' + mn.slice(0, 3);
      html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-year">'
        + '<button id="sum-year-btn" aria-expanded="' + (yearOpen ? 'true' : 'false') + '" aria-controls="sum-year" style="' + btnStyle + '">' + (yearOpen ? '▼' : '▶') + '</button>'
        + '<span style="font-size:14px;font-weight:700;color:var(--heading)">Statistici ture — anul ' + state.currentYear + ' (' + scope + ')</span>'
        + '</div>';
      html += '<div id="sum-year" style="display:' + (yearOpen ? '' : 'none') + '">' + yearHtml + '</div>';
    }
  }

  container.innerHTML = html;
}

// Calcule comune pentru un rând din tabelul de statistici (verdict, diferență, clase).
export function statRowInfo(emp, expected) {
  const st = getEmployeeStats(emp.id);
  // effExpected scade orele de CO/CM din normă (bug audit: un angajat cu concediu aprobat
  // apărea "-32h" roșu, deși nu are nicio problemă reală) — un singur helper (classifyHours),
  // aceleași reguli ca în tabel și în carduri. Norma se calculează per angajat (calendar sărbători).
  const empExpected = expectedHoursFor(emp, state.currentYear, state.currentMonth);
  const effExpected = effectiveExpected(empExpected, st);
  const diff = effExpected !== null ? st.hours - effExpected : null;
  const diffStr = diff === null ? '—' : (diff === 0 ? '=' : (diff > 0 ? '+' + diff + 'h' : diff + 'h'));
  const verdict = classifyHours(st.hours, effExpected);
  const rowCls = verdict === 'over' || verdict === 'under' ? 'stat-row-bad' : verdict === 'warn' ? 'stat-row-warn' : 'stat-row-ok';
  const hoursCls = verdict === 'over' || verdict === 'under' ? 'stat-hours-bad' : verdict === 'warn' ? 'stat-hours-warn' : 'stat-hours-ok';
  const holCount = holidayShiftsCount(emp.id, state.currentYear, state.currentMonth);
  return { st, effExpected, diffStr, rowCls, hoursCls, holCount };
}

export function exportExcel() {
  if (typeof ExcelJS === 'undefined') { setStatus('Biblioteca Excel nu este disponibilă.', 'err'); return; }
  const X = MODE.excel;
  const emps = state.employees;
  const m = state.currentMonth, y = state.currentYear;
  const dim = daysInMonth(y, m);
  const mn = getMonthName(m);
  if (emps.length === 0) { setStatus('Niciun ' + MODE.words.employee + ' de exportat.', 'warn'); return; }
  const expected = expectedHours(y, m);
  const DAY_NAMES = ['D','L','M','M','J','V','S'];
  const shiftFill = {
    0:{bg:'F0F0F0',fg:'666666'}, 1:{bg:'D6EAF8',fg:'1A5276'}, 2:{bg:'FDEBD0',fg:'935116'},
    3:{bg:'AED6F1',fg:'154360'}, 4:{bg:'FAD7A0',fg:'7E4D0E'}, 5:{bg:'E8D5F5',fg:'6C3483'},
    6:{bg:'E8E8E8',fg:'555555'}, 7:{bg:'F0F4F8',fg:'2C3E50'}, 8:{bg:'D5F5E3',fg:'1A7A3A'},
    9:{bg:'FFF3B0',fg:'7D6608'}, 10:{bg:'FADBD8',fg:'922B21'},
    11:{bg:'D5DBDB',fg:'4A5568'}, 12:{bg:'E8E8E8',fg:'555555'}, 13:{bg:'E8D5F5',fg:'6C3483'},
    14:{bg:'D6EAF8',fg:'1A5276'}, 15:{bg:'F5CBA7',fg:'7E4D0E'}, 16:{bg:'D5DBDB',fg:'2C3E50'},
    17:{bg:'F9E79F',fg:'7D6608'}, 18:{bg:'D5F5E3',fg:'1A7A3A'},
    19:{bg:'D4F1F4',fg:'0B5563'}
  };
  const argb = c => 'FF' + c;
  const fill = bg => ({ type:'pattern', pattern:'solid', fgColor:{ argb: argb(bg) } });
  const fnt = (fg, bold, sz, italic) => ({ color:{ argb: argb(fg) }, bold:!!bold, size: sz||10, italic:!!italic });
  const aln = (h, v, wrap) => ({ horizontal: h||'center', vertical: v||'middle', wrapText:!!wrap });
  // Iconițele din Excel sunt emoji. Le păstrăm, dar setăm explicit fontul Segoe UI Emoji pe
  // runul respectiv: altfel unele imprimante/convertoare PDF nu găsesc gliful și îl lasă gol.
  const EMOJI_SPLIT = /([\u{1F000}-\u{1FAFF}\u2600-\u27BF]\uFE0F?)/gu;
  const EMOJI_TEST = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u;
  const withIconFont = (value, baseFont) => {
    if (typeof value !== 'string' || !EMOJI_TEST.test(value)) return value;
    return { richText: value.split(EMOJI_SPLIT).filter(Boolean).map(text => ({
      text,
      font: EMOJI_TEST.test(text) ? Object.assign({}, baseFont, { name:'Segoe UI Emoji' }) : baseFont
    })) };
  };
  // Chenare fine între celulele tabelului: fără ele, culorile deschise ale turelor se
  // contopesc la print/PDF și coloanele nu se mai delimitează clar.
  const gridLine = { style:'thin', color:{ argb:'FF8C8C8C' } };
  const gridBorder = { top:gridLine, left:gridLine, bottom:gridLine, right:gridLine };
  const nExtra = X.extraHeaders.length;          // coloane fixe după nume (ex. Funcția, Echipaj)
  const firstDay = 1 + nExtra, lastDay = firstDay + dim - 1;
  const colLucrate = lastDay + 1, colCOCM = lastDay + 2, colHoliday = lastDay + 3, colNorma = lastDay + 4;
  const extraTotalHeaders = X.extraTotalHeaders || [];   // coloane de totaluri suplimentare (ex. ore noapte/weekend)
  const colExtraTotal0 = colNorma + 1;
  const totalCols = colNorma + 1 + extraTotalHeaders.length;
  (async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(mn + ' ' + y, { pageSetup:{ paperSize:13, orientation:'landscape', fitToPage:true, fitToWidth:1, fitToHeight:0 } });
    ws.getColumn(1).width = 22;
    X.extraWidths.forEach((w, i) => { ws.getColumn(2 + i).width = w; });
    for (let d = 1; d <= dim; d++) ws.getColumn(firstDay + d).width = 4.5;
    ws.getColumn(colLucrate+1).width = 9; ws.getColumn(colCOCM+1).width = 7; ws.getColumn(colHoliday+1).width = 7; ws.getColumn(colNorma+1).width = 7;
    extraTotalHeaders.forEach((h, i) => { ws.getColumn(colExtraTotal0 + i + 1).width = 8; });
    // Logo
    const logoId = wb.addImage({ base64: LOGO_B64, extension: 'png' });
    // Sursa are 1200×630; păstrăm raportul de aspect (160×84) ca să nu o turtim.
    ws.addImage(logoId, { tl:{ col:0, row:0 }, ext:{ width:160, height:84 } });
    ws.getRow(1).height = 60;
    // Title
    const tc = ws.getCell(1, firstDay + 1); tc.value = X.title(mn, y);
    tc.font = fnt('2C3E50', true, 16); tc.alignment = aln('left','middle');
    ws.mergeCells(1, firstDay + 1, 1, totalCols);
    // Subtitle
    ws.getRow(2).height = 16;
    const org = getOrg();
    const sc = ws.getCell(2, firstDay + 1); sc.value = X.subtitle(org);
    sc.font = fnt('7F8C8D', false, 10, true); sc.alignment = aln('left','middle');
    ws.mergeCells(2, firstDay + 1, 2, totalCols);
    // Norm
    ws.getRow(3).height = 14;
    const nc0 = ws.getCell(3, 1); nc0.value = X.normLine(mn, y, expected);
    nc0.font = fnt('555555', false, 9); nc0.alignment = aln('left','middle');
    ws.mergeCells(3, 1, 3, totalCols);
    ws.getRow(4).height = 6;
    // Headers
    const HDR = 5; ws.getRow(HDR).height = 28;
    // Antetul de sărbătoare folosea auriul pastel vechi (FDF3D0), rămas neactualizat când am
    // întărit culoarea pe web/print (era prea „spălăcit" — feedback direct pe fișierul real
    // exportat). Acum fundal auriu-bronz saturat + text alb, ca weekend-ul (4A2C2C+alb).
    const setHdr = (r, c, v, wknd, holiday) => {
      const cl = ws.getCell(r, c);
      const hf = fnt('FFFFFF', true, 9);
      cl.value = withIconFont(v, hf); cl.font = hf;
      cl.fill = fill(holiday ? '8A6510' : (wknd ? '4A2C2C' : '2C3E50'));
      cl.alignment = aln('center','middle', true);
    };
    setHdr(HDR, 1, 'Nume Prenume');
    X.extraHeaders.forEach((h, i) => setHdr(HDR, 2 + i, h));
    const yearHolidays = new Set(displayHolidays(y).map(h => h.date));
    for (let d = 1; d <= dim; d++) {
      const dow = new Date(y, m-1, d).getDay();
      setHdr(HDR, firstDay + d, d + '\n' + DAY_NAMES[dow], dow===0||dow===6, yearHolidays.has(dateKey(y,m,d)));
    }
    setHdr(HDR, colLucrate+1, 'Lucrate'); setHdr(HDR, colCOCM+1, X.leaveHeader || 'CO/CM'); setHdr(HDR, colHoliday+1, 'Sărb.'); setHdr(HDR, colNorma+1, 'Normă');
    extraTotalHeaders.forEach((h, i) => setHdr(HDR, colExtraTotal0 + i + 1, h));
    // Rows
    let R = HDR + 1;
    const groupRows = new Set();
    MODE.table.sections(emps).forEach(sec => {
      if (!sec.emps.length) return;
      if (sec.header) {            // rând de grup (ex. Urban / Rural / Program 8 ore)
        groupRows.add(R);
        ws.getRow(R).height = 16;
        for (let c = 1; c <= totalCols; c++) {
          const cell = ws.getCell(R, c);
          cell.fill = fill(sec.xls.bg); cell.font = fnt(sec.xls.fg, true, 9);
          cell.alignment = aln(c===1?'left':'center','middle');
          if (c === 1) cell.value = sec.header;
        }
        ws.mergeCells(R, 1, R, totalCols); R++;
      }
      sec.emps.forEach(emp => {
        const st = getEmployeeStats(emp.id);
        const empExpected = expectedHoursFor(emp, y, m);
        const effExpected = effectiveExpected(empExpected, st);
        const diff = effExpected !== null ? st.hours - effExpected : 0;
        const hBg = effExpected===null?'F8F9FB':diff===0?'E8F8F0':diff>0?'FDE8E8':diff>=-16?'FFF8E1':'FDE8E8';
        const hFg = effExpected===null?'555555':diff===0?'1A7A3A':diff>0?'C0392B':diff>=-16?'B7770D':'C0392B';
        ws.getRow(R).height = 15;
        const c1=ws.getCell(R,1); c1.value=emp.name; c1.font=fnt('1A1A2E',true,9); c1.fill=fill('FFFFFF'); c1.alignment=aln('left','middle');
        X.extraCells(emp, sec).forEach((spec, i) => {
          const cx = ws.getCell(R, 2 + i); cx.value = spec.value; cx.font = fnt(spec.fg, false, 8); cx.fill = fill('F8F9FB'); cx.alignment = aln('center','middle');
        });
        for (let d = 1; d <= dim; d++) {
          const dow = new Date(y,m-1,d).getDay(), isW = dow===0||dow===6;
          const dk = dateKey(y,m,d);
          const v = getShift(dk, emp.id), rawSv = v!==null?v:0;
          // CO/CM/INST în weekend se afișează ca L (aceeași regulă ca în grafic)
          const sv = (isW && X.weekendToL.includes(rawSv)) ? 0 : rawSv;
          const ss = shiftFill[sv], bg = isW&&sv===0?'FCE4E4':ss.bg, fg = isW&&sv===0?'999999':ss.fg;
          const dc = ws.getCell(R, firstDay+d);
          dc.value = X.dayText(emp, dk, sv, sec); dc.font=fnt(fg,true,8); dc.fill=fill(bg);
          if (X.cellNote) { const nt = X.cellNote(emp, dk, sv); if (nt) dc.note = nt; }   // comentariu Excel (echivalentul sfatului din pagină)
          // text pe două rânduri (ex. marcajul „+6h” de după T4): celula se împachetează, rândul se înalță
          const twoLines = typeof dc.value === 'string' && dc.value.includes('\n');
          dc.alignment = aln('center','middle', twoLines);
          if (twoLines) ws.getRow(R).height = 24;
          // Chenar auriu pe celulele din zilele de sărbătoare — mirror al td.td-holiday din grafic
          if (yearHolidays.has(dk)) { const hb = { style:'thick', color:{argb:'FFD4A017'} }; dc.border = { top:hb, bottom:hb, left:hb, right:hb }; }
        }
        const lc=ws.getCell(R,colLucrate+1); lc.value=st.hours; lc.font=fnt(hFg,true,9); lc.fill=fill(hBg); lc.alignment=aln('center','middle');
        const cc=ws.getCell(R,colCOCM+1); cc.value=leaveHours(st); cc.font=fnt('6C3483',false,9); cc.fill=fill('F5EEF8'); cc.alignment=aln('center','middle');
        const holCount1 = holidayShiftsCount(emp.id, y, m);
        const hcc=ws.getCell(R,colHoliday+1); hcc.value=holCount1||0; hcc.font=fnt(holCount1?'8A6510':'AAAAAA', !!holCount1, 9); hcc.fill=fill(holCount1?'FDF3D0':'F8F9FB'); hcc.alignment=aln('center','middle');
        const nc=ws.getCell(R,colNorma+1); nc.value=effExpected!==null?effExpected:'-'; nc.font=fnt('7F8C8D',false,9); nc.fill=fill('F8F9FB'); nc.alignment=aln('center','middle');
        if (X.extraTotalCells) {
          X.extraTotalCells(emp, st).forEach((spec, i) => {
            const ex = ws.getCell(R, colExtraTotal0 + i + 1);
            ex.value = spec.value; ex.font = fnt(spec.fg || '2C3E50', false, 9);
            ex.fill = fill(spec.bg || 'F8F9FB'); ex.alignment = aln('center','middle');
          });
        }
        // Rând secundar opțional (ex. Consemn) — același model ca MODE.table.subRow.
        const SRX = X.subRow;
        if (SRX) {
          R++;
          ws.getRow(R).height = 15;
          const sx1 = ws.getCell(R, 1); sx1.value = SRX.label(emp); sx1.font = fnt('4A5568', true, 9); sx1.fill = fill('F7FAFC'); sx1.alignment = aln('left','middle');
          for (let d = 1; d <= dim; d++) {
            const dow = new Date(y,m-1,d).getDay(), isW = dow===0||dow===6;
            const dk = dateKey(y,m,d);
            const cv = SRX.value(emp, dk);
            const stl = SRX.dayStyle ? SRX.dayStyle(cv, isW) : { bg:'F7FAFC', fg:'4A5568' };
            const dc = ws.getCell(R, firstDay+d);
            dc.value = SRX.dayText(cv); dc.font = fnt(stl.fg, true, 8); dc.fill = fill(isW && !cv ? 'FCE4E4' : stl.bg);
            dc.alignment = aln('center','middle');
            if (SRX.cellNote) { const nt = SRX.cellNote(emp, dk); if (nt) dc.note = nt; }
          }
          const sxTail = SRX.summary ? SRX.summary(emp, st) : ['','','',''];
          [colLucrate, colCOCM, colHoliday, colNorma].forEach((cc, i) => {
            const cell = ws.getCell(R, cc + 1);
            cell.value = sxTail[i] === undefined ? '' : sxTail[i];
            cell.font = fnt('4A5568', false, 9); cell.fill = fill('F7FAFC'); cell.alignment = aln('center','middle');
          });
        }
        R++;
      });
    });
    // Chenare pe tot tabelul (header + angajați + rânduri secundare). Rândurile de grup
    // sunt fuzionate pe toată lățimea și rămân fără grilă interioară.
    for (let rr = HDR; rr < R; rr++) {
      if (groupRows.has(rr)) continue;
      for (let cc = 1; cc <= totalCols; cc++) {
        const cell = ws.getCell(rr, cc);
        const old = cell.border || {};
        cell.border = {
          top: old.top || gridBorder.top,
          left: old.left || gridBorder.left,
          bottom: old.bottom || gridBorder.bottom,
          right: old.right || gridBorder.right
        };
      }
    }
    R++;
    ws.getRow(R).height = 22;
    var lc=ws.getCell(R,1); lc.value='Legendă:'; lc.font=fnt('2C3E50',true,10);
    ws.mergeCells(R,1,R,2);
    var li = X.legend;
    // Legendă pe coloane, ca în interfață: fiecare grupă (Ture / Consemn / Absențe) are un titlu
    // și itemii stivuiți sub el. Modulele fără `legendGroups` păstrează vechiul layout.
    var legendGroups = Array.isArray(MODE.legendGroups) ? MODE.legendGroups : null;
    var activeGroups = legendGroups ? legendGroups.map(function(g) {
      return { title: g.title, items: (g.items || []).map(function(i) { return li[i]; }).filter(Boolean) };
    }).filter(function(g) { return g.items.length; }) : [];
    if (activeGroups.length) {
      var groupCols = Math.max(3, Math.min(6, Math.floor((totalCols - 3) / activeGroups.length)));
      var groupStep = groupCols + 1;   // o coloană liberă între grupe
      var maxItems = 0;
      ws.getRow(R + 1).height = 18;
      activeGroups.forEach(function(g, gi) {
        var c0 = 3 + gi * groupStep;
        var titleBg = g.title.indexOf('Consemn') >= 0 ? '6C3483'
          : g.title.indexOf('Absen') >= 0 ? '1A7A3A'
          : g.title.indexOf('Zile') >= 0 ? '8A6510' : '1A5276';
        ws.mergeCells(R + 1, c0, R + 1, c0 + groupCols - 1);
        var tc = ws.getCell(R + 1, c0);
        const gf = fnt('FFFFFF', true, 9);
        tc.value = withIconFont(g.title, gf); tc.font = gf; tc.fill = fill(titleBg); tc.alignment = aln('center','middle');
        maxItems = Math.max(maxItems, g.items.length);
        g.items.forEach(function(item, ii) {
          var rr = R + 2 + ii;
          ws.getRow(rr).height = 30;
          ws.mergeCells(rr, c0, rr, c0 + groupCols - 1);
          var cw = ws.getCell(rr, c0);
          const lf = fnt(item[2], true, 9);
          cw.value = withIconFont(item[0], lf); cw.font = lf; cw.fill = fill(item[1]);
          cw.alignment = aln('center','middle', true);
        });
      });
      R += maxItems + 1;   // titlul grupelor + cei mai mulți itemi
    } else if (X.legendWrap) {
      var legendPerRow = Math.max(1, Math.floor((totalCols - 2) / 3));
      li.forEach(function(item, idx) {
        var rr = R + Math.floor(idx / legendPerRow);
        var ci = 3 + (idx % legendPerRow) * 3;
        ws.mergeCells(rr, ci, rr, ci + 2);
        var cw = ws.getCell(rr, ci);
        const lf = fnt(item[2], true, 9);
        cw.value = withIconFont(item[0], lf); cw.font = lf; cw.fill = fill(item[1]); cw.alignment = aln('center','middle');
      });
      R += Math.ceil(li.length / legendPerRow) - 1;
    } else {
      for(var i=0,ci=3;i<li.length;i++,ci+=3){ws.mergeCells(R,ci,R,ci+2);var cw=ws.getCell(R,ci);var lf=fnt(li[i][2],true,9);cw.value=withIconFont(li[i][0],lf);cw.font=lf;cw.fill=fill(li[i][1]);cw.alignment=aln('center','middle');}
    }
    // Sărbătorile legale ale lunii — lipseau complet din legenda Excel (bug raportat: „zilele
    // nu apar în legendă"), deși coloanele respective erau deja marcate pe grafic (chenar auriu).
    const monthHolidaysXls = displayHolidays(y).filter(h => h.date.startsWith(y+'-'+pad(m)));
    if (monthHolidaysXls.length) {
      R++;
      ws.getRow(R).height = 18;
      const hl = ws.getCell(R, 1);
      const hlf = fnt('8A6510', true, 9);
      hl.value = withIconFont('🎉 Zile libere ' + mn + ':', hlf); hl.font = hlf;
      ws.mergeCells(R, 1, R, 2);
      const hv = ws.getCell(R, 3); hv.value = monthHolidaysXls.map(h => parseInt(h.date.slice(-2),10) + ' — ' + h.name).join('   •   ');
      hv.font = fnt('8A6510', false, 9); hv.fill = fill('FDF3D0'); hv.alignment = aln('left', 'middle', true);
      ws.mergeCells(R, 3, R, totalCols);
    }
    R += 2;
    const sigs = X.signatures();     // [[denumire, nume], ...] — doar cele active
    const step = sigs.length ? Math.floor(totalCols / sigs.length) : 0;
    sigs.forEach((sig,i) => {
      const c = 1 + i*step;
      const r1=ws.getCell(R,c); r1.value=sig[0]; r1.font=fnt('2C3E50',true,9); r1.alignment=aln('center','middle');
      ws.mergeCells(R,c,R,c+step-1);
      const r2=ws.getCell(R+1,c); r2.value=sig[1]; r2.font=fnt('555555',false,9); r2.alignment=aln('center','middle');
      ws.mergeCells(R+1,c,R+1,c+step-1);
    });
    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download='grafic_ture_'+y+'_'+pad(m)+'.xlsx';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    setStatus('Excel generat cu logo și stiluri.', 'success');
  })().catch(e => setStatus('Eroare Excel: ' + e.message, 'err'));
}

// ── Validarea datelor care intră din afară (fișier importat, backup, restaurare din storage) ──
// Următorul id de angajat nu se refoloseşte după ştergere: versiunile pot conţine date pentru id-uri
// vechi, iar un angajat nou cu acelaşi id ar moşteni ture/consemn/extraHours care nu-i aparţin.
export function syncLastEmployeeId(s) {
  return globalThis.GT.adopt.syncLastEmployeeId(s);
}

export function nextEmployeeId() {
  return globalThis.GT.adopt.nextEmployeeId(state);
}

// Elimină cheile care indică angajaţi inexistenţi (import corupt/alte module). Altfel cheile orfane
// pot masca zile incomplete (verificările de completitudine numără Object.keys) sau pot moşteni date.
export function pruneEmployeeMaps(s) {
  return globalThis.GT.adopt.pruneEmployeeMaps(s);
}

// Id-urile ajung în HTML în handlere inline (`onclick="openEditModal(5)"`), deci un id care nu e
// număr întreg poate închide atributul și poate executa cod (XSS stocat — dovedit cu un fișier de
// lună care avea id `0" onmouseover="..."`). Se normalizează la număr întreg pozitiv O SINGURĂ DATĂ,
// la fiecare intrare de date; duplicatele primesc id nou, intrările care nu sunt obiecte se aruncă.
export function sanitizeEmployees(emps) {
  return globalThis.GT.domain.sanitizeEmployees(emps, validationDeps());
}

// Turele din fișiere ajung direct în grafic și în statistici: se acceptă doar zile „YYYY-MM-DD" și
// valori de tură existente în modul curent (0..SHIFT_NAMES.length-1). Modulele pot oferi
// MODE.parseShiftValue pentru a accepta și coduri scrise cu litere (ex. DEDL: „i", „c", „FP", „T1").
// Restul se ignoră și se raportează — înainte, un „abc" sau un 99 ajungea în celulă, se afișa gol
// și conta 0h, fără nicio urmă.
export function coerceShiftValue(v, maxV) {
  return globalThis.GT.domain.coerceShiftValue(v, maxV, validationDeps());
}

export function invalidImportMessage(n) {
  return globalThis.GT.domain.invalidImportMessage(n);
}

export function sanitizeSchedule(schedule) {
  return globalThis.GT.domain.sanitizeSchedule(schedule, validationDeps());
}

// Punctul unic prin care trece orice stare venită din afară: angajați validați ÎNTÂI (migrateState
// al modului iteră peste ei), apoi migrarea specifică modului, apoi graficul. Întoarce câte valori
// au fost aruncate, ca apelantul să poată spune ce s-a întâmplat.
export function adoptState(s) {
  const dropped = globalThis.GT.adopt.adoptState(s, {
    ...validationDeps(),
    migrateState: s => migrateState(s)
  });
  s.preservedCOCM = sanitizePreservedCOCM(s.preservedCOCM, s.employees);
  try {
    if (globalThis.GT && globalThis.GT.runtime && typeof globalThis.GT.runtime.setGenCOCM === 'function') {
      globalThis.GT.runtime.setGenCOCM(s.preservedCOCM);
    }
  } catch (e) {}
  return dropped;
}

export function applyJSON(text) {
  resetModeCaches();
  try {
    const data = JSON.parse(text);
    if (MODE.looksForeign(data)) { setStatus(MODE.foreignFileMessage, 'err'); return; }
    // Detecția de tip nu se poate baza STRICT pe data.type==='month' — fișiere vechi legitime
    // (dinainte de introducerea câmpului type, ex. exporturi cu {employees,config,schedule,
    // currentMonth,currentYear}) nu au deloc type și cădeau pe ramura "backup complet" (state =
    // data), ștergând toate celelalte luni + org (bug găsit la audit). Doar
    // backup-urile REALE (exportFullJSON) au genStats/genDay ca chei top-level — exportMonthJSON
    // nu le include niciodată — deci prezența lor e semnalul de încredere pt. "backup complet".
    const looksLikeFullBackup = data.type === 'full' || 'genStats' in data || 'genDay' in data;
    const looksLikeMonth = data.type === 'month' || (!looksLikeFullBackup && data.schedule && typeof data.schedule === 'object' && Array.isArray(data.employees));
    if (looksLikeMonth) {
      // Suportă și numele vechi de câmpuri (currentYear/currentMonth) din fișierele legacy fără type.
      const year = parseInt(data.year ?? data.currentYear, 10);
      const month = parseInt(data.month ?? data.currentMonth, 10);
      if (!(year >= 1900 && year <= 2099) || !(month >= 1 && month <= 12)) { setStatus('Fișier invalid — lipsește luna/anul sau nu sunt valide.', 'err'); return; }
      // Fără schedule valid, ștergerea de mai jos ar goli luna țintă și tot ar raporta succes
      // (bug găsit la audit: for...in undefined nu aruncă eroare, doar nu adaugă nimic).
      if (!data.schedule || typeof data.schedule !== 'object') { setStatus('Fișier invalid — lipsește graficul (schedule).', 'err'); return; }
      // Valorile trec prin aceeași validare ca la restaurare: „abc", 99 sau -5 se ignoră și se raportează.
      const clean = sanitizeSchedule(data.schedule);
      if (!Object.keys(clean.schedule).length) { setStatus('Fișier invalid — nu conține nicio zi de grafic validă.', 'err'); return; }
      const fileEmps = Array.isArray(data.employees) ? sanitizeEmployees(data.employees) : null;
      // Coliziune de id: dacă fișierul are un angajat cu ACELAȘI id dar NUME diferit față de
      // cineva local, turele din fișier i s-ar aplica silențios persoanei greșite (bug găsit la
      // audit — id-urile pornesc de la 1 în orice instalare nouă, coliziunea e foarte plauzibilă
      // exact în fluxul publicitar al aplicației: "trimite doar luna curentă cuiva").
      if (fileEmps) {
        const localById = new Map(state.employees.map(e => [e.id, e.name]));
        const conflicts = fileEmps.filter(e => localById.has(e.id) && localById.get(e.id) !== e.name).map(e => e.name + ' (local: ' + localById.get(e.id) + ')');
        if (conflicts.length && !confirm('Fișierul conține ' + MODE.words.employeesPl + ' cu alt nume dar același id ca cei locali:\n' + conflicts.join(', ') + '\nTurele lor din fișier ar putea ajunge pe persoana greșită. Continuați?')) return;
      }
      // Month-save: overwrite only schedule for the specified year+month
      const prefix = year + '-' + pad(month);
      const existingDays = Object.keys(state.schedule).filter(k => k.startsWith(prefix)).length;
      // Un import de lună înlocuiește tot ce e în luna aia și nu există undo — cere confirmare.
      if (existingDays && !confirm('Luna ' + getMonthName(month) + ' ' + year + ' are deja ' + existingDays + ' zile în grafic. Importul le înlocuiește definitiv. Continui?')) return;
      if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('import-luna');
      for (const dk in state.schedule) {
        if (dk.startsWith(prefix)) delete state.schedule[dk];
      }
      for (const dk in clean.schedule) {
        state.schedule[dk] = clean.schedule[dk];
      }
      // Lunar: înlocuiește COCM-ul snapshotat pentru luna asta (nu păstra valori vechi/nesanitizate).
      for (const dk in genCOCM) { if (dk.startsWith(prefix)) delete genCOCM[dk]; }
      const fileCOCM = sanitizePreservedCOCM(data.preservedCOCM, state.employees.concat(fileEmps || []));
      for (const dk in fileCOCM) {
        if (dk.startsWith(prefix)) genCOCM[dk] = fileCOCM[dk];
      }
      state.preservedCOCM = genCOCM;
      // Fixarile manuale ale lunii se inlocuiesc (fisier nou) sau raman goale (fisier vechi).
      if (!state.pinned) state.pinned = {};
      for (const dk in state.pinned) { if (dk.startsWith(prefix)) delete state.pinned[dk]; }
      if (data.pinned) {
        const p = sanitizePinned(data.pinned);
        for (const dk in p) { if (dk.startsWith(prefix)) state.pinned[dk] = p[dk]; }
      }
      // Al doilea grafic (Consemn) — luna importată îl înlocuiește integral; fișierele vechi,
      // fără câmpul consemn, lasă luna fără consemn (nu păstrează valori din graficul anterior).
      if (state.consemn) {
        for (const dk in state.consemn) { if (dk.startsWith(prefix)) delete state.consemn[dk]; }
        if (data.consemn && typeof data.consemn === 'object') {
          for (const dk in data.consemn) {
            if (!dk.startsWith(prefix) || !isValidDateKey(dk)) continue;
            const src = data.consemn[dk];
            if (!src || typeof src !== 'object') continue;
            state.consemn[dk] = Object.assign({}, src);
          }
        }
      }
      // „Alte ore” — luna importată le înlocuiește integral, ca și consemnul. Un fișier vechi,
      // fără câmpul extraHours, lasă luna fără alte ore (nu păstrează corecții vechi).
      if (state.extraHours) {
        delete state.extraHours[prefix];
        const srcExtra = data.extraHours && data.extraHours[prefix];
        if (srcExtra && typeof srcExtra === 'object' && !Array.isArray(srcExtra)) {
          const cleanExtra = {};
          for (const eid in srcExtra) {
            const v = Number(String(srcExtra[eid]).replace(',', '.'));
            if (Number.isFinite(v) && v > 0) cleanExtra[String(eid)] = Math.round(v * 10) / 10;
          }
          if (Object.keys(cleanExtra).length) state.extraHours[prefix] = cleanExtra;
        }
      }
      // MERGE electricienii (adaugă după id pe cei lipsă din state curent), NU înlocui lista —
      // altfel un import de lună mai veche ștergea silențios orice angajat adăugat de atunci
      // (electricienii/config-ul sunt setări GLOBALE, nu specifice unei luni — un fișier de lună
      // nu ar trebui să le poată suprascrie complet; bug găsit la audit).
      if (fileEmps) {
        const existingIds = new Set(state.employees.map(e => e.id));
        fileEmps.forEach(emp => { if (!existingIds.has(emp.id)) state.employees.push(emp); });
      }
      // config NU se atinge la import de lună — e o setare curentă, nu ține de luna importată.
      // org lives in ORG_KEY — only migrate from file if ORG_KEY is empty
      if (data.org && data.org.sefFOL && !loadOrg()) saveOrg(data.org);
      state.currentMonth = month;
      state.currentYear = year;
      document.getElementById('sel-month').value = month;
      document.getElementById('sel-year').value = year;
      genDay = 0; genStats = null; genYear = 0; genMonth = 0; genDim = 0;
      adoptState(state);
      // Luna importată înlocuiește tot: marcajul de „lună generată" se recalculează.
      if (monthFullyFilled(state, year, month)) markMonthGenerated(year, month);
      else unmarkMonthGenerated(year, month);
      globalThis.saveState();
      render();
      updateButtons();
      setStatus('Luna ' + getMonthName(month) + ' ' + year + ' încărcată din fișier.'
        + (clean.dropped ? ' ' + invalidImportMessage(clean.dropped) : ''),
        clean.dropped ? 'warn' : 'success');
      return;
    }
    // Full backup (data.type==='full' sau conține genStats/genDay top-level)
    if (!data.employees || !Array.isArray(data.employees)) {
      setStatus('Fișier JSON invalid.', 'err');
      return;
    }
    if (typeof versionAutoSnapshot === 'function') versionAutoSnapshot('import-backup');
    const previousVersions = Array.isArray(state.versions) ? state.versions.slice() : null;
    state = data;
    // Păstrează snapshot-ul auto făcut înainte de import, ca backup-ul încărcat să nu șteargă
    // singura cale de revenire la starea anterioară.
    if (Array.isArray(previousVersions) && Array.isArray(state.versions)) {
      const auto = previousVersions.filter(v => v && v.status === 'auto').slice(-1)[0];
      if (auto) state.versions.unshift(auto);
    } else if (Array.isArray(previousVersions) && !Array.isArray(state.versions)) {
      state.versions = previousVersions;
    }
    genCOCM = data.preservedCOCM || {};
    genDay = data.genDay || 0; genStats = data.genStats || null; genYear = data.genYear || 0; genMonth = data.genMonth || 0; genDim = data.genDim || 0;
    // Validează angajații și graficul din backup înainte de migrare (un backup stricat nu mai
    // poate lăsa starea pe jumătate: intrările invalide se aruncă, restul se normalizează).
    const droppedFull = adoptState(state);
    // org lives in ORG_KEY — only migrate from file if ORG_KEY is empty
    if (data.org && data.org.sefFOL && !loadOrg()) saveOrg(data.org);
    if (MODE.beforeRestoreSave) MODE.beforeRestoreSave();
    globalThis.saveState();
    document.getElementById('sel-month').value = state.currentMonth || 1;
    document.getElementById('sel-year').value = state.currentYear || new Date().getFullYear();
    if (MODE.afterRestoreUI) MODE.afterRestoreUI();
    render();
    updateButtons();
    setStatus('Baza de date restaurată din fișier.'
      + (droppedFull ? ' ' + invalidImportMessage(droppedFull) : ''),
      droppedFull ? 'warn' : 'success');
  } catch (err) {
    setStatus('Eroare la citirea fișierului.', 'err');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const logoEl = document.getElementById('header-logo');
  if (logoEl) logoEl.src = 'data:image/png;base64,' + LOGO_B64;
  const vBadge = document.getElementById('app-version-badge');
  if (vBadge) vBadge.textContent = APP_VERSION;
  const cBadge = document.getElementById('commit-badge');
  if (cBadge) cBadge.textContent = '#' + COMMIT_COUNT;
  if (typeof ExcelJS === 'undefined') {
    const banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--warning-bg);color:var(--warning-text);border:1px solid var(--warning-border);border-radius:8px;padding:12px 20px;font-size:13px;font-weight:500;box-shadow:var(--shadow-modal);max-width:480px;text-align:center;line-height:1.5';
    banner.innerHTML = '⚠️ <strong>Fără conexiune la internet</strong><br>Exportul în Excel nu va funcționa în această sesiune. Toate celelalte funcții sunt disponibile offline.<br><button data-action="dismiss-banner" style="margin-top:8px;border:none;background:var(--warning);color:var(--on-accent);padding:4px 14px;border-radius:6px;cursor:pointer;font-size:12px">OK</button>';
    document.body.appendChild(banner);
  }
  if (stateLoadCorrupted) {
    const banner2 = document.createElement('div');
    banner2.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--danger-bg);color:var(--danger-text);border:1px solid var(--danger-border);border-radius:8px;padding:12px 20px;font-size:13px;font-weight:500;box-shadow:var(--shadow-modal);max-width:480px;text-align:center;line-height:1.5';
    banner2.innerHTML = '⚠️ <strong>Date corupte găsite la pornire</strong><br>S-a pornit cu o stare nouă, goală. Datele vechi (corupte) au fost păstrate sub o cheie separată în browser, pentru cazul în care vrei să le recuperezi manual.<br><button data-action="dismiss-banner" style="margin-top:8px;border:none;background:var(--danger);color:var(--on-accent);padding:4px 14px;border-radius:6px;cursor:pointer;font-size:12px">OK</button>';
    document.body.appendChild(banner2);
  }
  const now = new Date();
  document.getElementById('sel-year').value = state.currentYear || now.getFullYear();
  document.getElementById('sel-month').value = state.currentMonth || (now.getMonth() + 1);
  const dbEl = document.getElementById('db-status');
  if (dbEl) dbEl.textContent = '💾 IndexedDB: inițializare...';
  initStateFromDB().then(loaded => {
    if (loaded) {
      document.getElementById('sel-year').value = state.currentYear;
      document.getElementById('sel-month').value = state.currentMonth;
    }
    if (MODE.afterLoad) MODE.afterLoad(loaded);
    // migrate org from state to dedicated ORG_KEY if not yet migrated
    if (!loadOrg() && state.org && state.org.sefFOL) saveOrg(state.org);
    if (MODE.syncConfigUI) MODE.syncConfigUI();
    applyOrgToDOM();
    render();
    updateButtons();
    if (dbEl) dbEl.textContent = loaded ? '💾 IndexedDB: date încărcate' : '💾 IndexedDB: date noi';
    checkVersion();
    const org = getOrg();
    if (!org.configured && !org.sefFOL && !org.responsabilTehnic && !org.aprobat) openOrgModal();
  }).catch(e => {
    if (MODE.syncConfigUI) MODE.syncConfigUI();
    render();
    updateButtons();
    applyOrgToDOM();
    if (dbEl) dbEl.textContent = '💾 IndexedDB: eroare';
  });
});

// Selectorul „Modul” din antet: deschide pagina modului ales (vezi APP_MODES din js/modes-registry.js).
export function switchApp(v) {
  const target = APP_MODES.find(m => m.id === v);
  if (target && target.id !== MODE.id) window.location.href = target.page;
}

// ── Event delegation: toate handlerele inline din shell/core/moduri ──────────
// Markup-ul nu mai conține cod în atribute: doar data-action / data-change / data-keydown.
const ACTION_HANDLERS = {
  'switch-app': el => globalThis.switchApp(el.value),
  'render': () => globalThis.render(),
  'open-org-modal': () => globalThis.openOrgModal(),
  'close-org-modal': () => globalThis.closeOrgModal(),
  'save-org-settings': () => globalThis.saveOrgSettings(),
  'prev-month': () => globalThis.prevMonth(),
  'next-month': () => globalThis.nextMonth(),
  'close-add-employee': () => globalThis.closeAddEmployeeModal(),
  'open-add-employee': () => globalThis.openAddEmployeeModal(),
  'add-employee': () => globalThis.addEmployee(),
  'add-employee-key': (el, e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    globalThis.addEmployee();
  },
  'import-json': (el, e) => globalThis.importJSON(e),
  'import-employees-json': (el, e) => globalThis.importEmployeesJSON(e),
  'toggle-menu': el => globalThis.toggleTbDropdown(el.dataset.menu),
  'export-excel': () => globalThis.exportExcel(),
  'print-schedule': () => globalThis.printSchedule(),
  'open-holidays': () => { globalThis.location.href = 'sarbatori.html'; },
  'open-versions-modal': () => globalThis.openVersionsModal(),
  'open-help': () => globalThis.openHelp(),
  'close-help': () => globalThis.closeHelp(),
  'show-changelog': (el, e) => {
    if (e && e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    if (e && e.type === 'keydown') e.preventDefault();
    globalThis.showChangelog();
  },
  'close-changelog': () => globalThis.closeChangelog(),
  'apply-leave-interval': () => globalThis.applyLeaveInterval(),
  'delete-confirm-step': () => globalThis.deleteConfirmStep(),
  'close-modal': () => globalThis.closeModal(),
  'save-modal-employee': () => globalThis.saveModalEmployee(),
  'help-tab': el => globalThis.showHelpTab(el.dataset.helpMode, el.dataset.helpTab, el),
  'help-mode': el => globalThis.showHelpMode(el.dataset.helpMode),
  'open-manual-page': () => globalThis.openManualPage(),
  'backdrop-changelog': (el, e) => { if (e.target === el) globalThis.closeChangelog(); },
  'backdrop-emp': (el, e) => { if (e.target === el) globalThis.closeModal(); },
  'backdrop-add-employee': (el, e) => { if (e.target === el) globalThis.closeAddEmployeeModal(); },
  'backdrop-org': (el, e) => { if (e.target === el) globalThis.closeOrgModal(); },
  'backdrop-analyze': (el, e) => { if (e.target === el) globalThis.closeAnalyzeModal(); },
  'backdrop-help': (el, e) => { if (e.target === el) globalThis.closeHelp(); },
  'shift-change': el => globalThis.onShiftChange(el.dataset.dk, Number(el.dataset.empId), el),
  'consemn-change': el => globalThis.onConsemnChange(el.dataset.dk, Number(el.dataset.empId), el),
  'toggle-legend': () => globalThis.toggleLegend(),
  'toggle-summary': el => globalThis.toggleSummarySection(el.dataset.summary),
  'dismiss-banner': el => { if (el.parentElement) el.parentElement.remove(); },
  'open-edit-employee': (el, e) => {
    if (e.type === 'keydown') {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
    }
    globalThis.openEditModal(Number(el.dataset.empId));
  },
  'gen-mode-change': el => {
    globalThis.state.genMode = el.value;
    globalThis.saveState();
    if (typeof globalThis.updateModeFieldVisibility === 'function') globalThis.updateModeFieldVisibility();
  },
  'start-generation': () => globalThis.startGeneration(),
  'generate-six-months': () => {
    const fn = typeof globalThis.generateSixMonthsAsync === 'function'
      ? globalThis.generateSixMonthsAsync
      : globalThis.generateSixMonths;
    return fn ? fn() : undefined;
  },
  'prev-day': () => globalThis.prevDay(),
  'generate-next-day': () => globalThis.generateNextDay(),
  'generate-all': () => globalThis.generateAll(),
  'clear-schedule': () => globalThis.clearSchedule(),
  'add-custom-crew-add': () => globalThis.addCustomCrewFromAdd(),
  'add-custom-crew-list': () => globalThis.addCustomCrewToList(),
  'add-crew-override': () => globalThis.addCrewOverride(),
  'remove-crew-override': el => globalThis.removeCrewOverride(el.dataset.overrideDate),
  'export-month': () => { globalThis.closeTbDropdowns(); globalThis.exportMonthJSON(); },
  'export-full': () => { globalThis.closeTbDropdowns(); globalThis.exportFullJSON(); },
  'load-json': () => { globalThis.closeTbDropdowns(); globalThis.loadJSON(); },
  'choose-import-employees': () => { globalThis.closeTbDropdowns(); globalThis.importEmployees(); },
  'analyze-modes': () => globalThis.analyzeModes(),
  'close-analyze': () => globalThis.closeAnalyzeModal(),
  'toggle-org-field': el => globalThis.orgFieldToggled(el.dataset.orgField)
};
installActionDelegation(ACTION_HANDLERS);


// ── Bridge temporar: variabilele mutabile de top-level ────────────────────────
// În js/core.js erau let lexicale globale, deci puteau fi citite/scrise direct din alte
// scripturi și teste (summary*Open/legendOpen/modalEmpId în tests/snapshot.js,
// stateLoadCorrupted în harness, etc.). Legăturile trăiesc acum aici, în modul; entry-ul
// src/entries/core.js instalează accesori get/set pe globalThis către ele (nu copii).
export const legacyMutable = {
  stateLoadCorrupted: {
    get: () => stateLoadCorrupted,
    set: v => { stateLoadCorrupted = v; }
  },
  savedFileHandle: {
    get: () => savedFileHandle,
    set: v => { savedFileHandle = v; }
  },
  modalEmpId: {
    get: () => modalEmpId,
    set: v => { modalEmpId = v; }
  },
  _deleteConfirmTimer: {
    get: () => _deleteConfirmTimer,
    set: v => { _deleteConfirmTimer = v; }
  },
  summaryCardsOpen: {
    get: () => summaryCardsOpen,
    set: v => { summaryCardsOpen = v; }
  },
  legendOpen: {
    get: () => legendOpen,
    set: v => { legendOpen = v; }
  },
  summaryTableOpen: {
    get: () => summaryTableOpen,
    set: v => { summaryTableOpen = v; }
  },
  summaryYearOpen: {
    get: () => summaryYearOpen,
    set: v => { summaryYearOpen = v; }
  },
  statusTimeout: {
    get: () => statusTimeout,
    set: v => { statusTimeout = v; }
  },
  _saveTimer: {
    get: () => persistence.getSaveTimer(),
    set: v => { persistence.setSaveTimer(v); }
  },
  _statsCache: {
    get: () => _statsCache,
    set: v => { _statsCache = v; }
  }
};
