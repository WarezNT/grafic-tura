// ===========================================================================
// VERSIUNI — copii imutabile ale graficului, comune tuturor modulelor.
// Fiecare versiune păstrează toată starea graficului (toate lunile), ca T4/C3
// să rămână corecte la granița dintre luni.
//
// Mutat din js/versions.js (etapa 4). Bundle-ul este produs de
// src/entries/versions.js și încărcat înaintea js/core.js. Entry-ul expune
// temporar pe globalThis numele din allowlist-ul de acolo (handlere inline,
// js/core.js, modes/*.js, harness).
//
// DEPENDENȚE DE TRANZIȚIE — toate sunt citite la MOMENTUL APELULUI, nu la
// import, deci modulul poate fi încărcat înaintea js/core.js:
//   globalThis.state            starea curentă (accesor get/set din dist/domain.js,
//                               către src/core/state/store.js)
//   globalThis.validationDeps() dependențele modului pentru sanitizatoare
//                               (funcția din js/core.js)
//   globalThis.monthKey()       helperi de dată din dist/domain.js
//   globalThis.getMonthName()
//   globalThis.saveState(), globalThis.setStatus(), globalThis.render(),
//   globalThis.updateButtons(), globalThis.adoptState(), globalThis.esc(),
//   globalThis.escAttr()        funcții din js/core.js
//   globalThis.confirm()        dialogul nativ (suprascris de harness)
//   globalThis.GT.domain        sanitizatoarele pure din dist/domain.js
// Nu se importă js/core.js și nu se capturează nicio referință la încărcare.
// ===========================================================================

export const VERSIONS_MAX_AUTO_TOTAL = 8;
let versionsSkipAuto = false;

export function getVersionsSkipAuto() { return versionsSkipAuto; }
export function setVersionsSkipAuto(v) { versionsSkipAuto = !!v; }

export function versionsSetSkipAuto(v) { versionsSkipAuto = !!v; }

export function versionSanitizeConsemn(raw) {
  return globalThis.GT.domain.sanitizeConsemn(raw, globalThis.validationDeps());
}

export function versionSanitizeExtraHours(raw) {
  return globalThis.GT.domain.sanitizeExtraHours(raw);
}

export function versionSanitizeMonthFlags(raw) {
  return globalThis.GT.domain.sanitizeMonthFlags(raw);
}

export function versionDataSnapshot() {
  const state = globalThis.state;
  const data = {
    schedule: state.schedule || {},
    pinned: state.pinned || {},
    generatedMonths: state.generatedMonths || {}
  };
  if (state.consemn !== undefined) data.consemn = state.consemn;
  if (state.extraHours !== undefined) data.extraHours = state.extraHours;
  return JSON.parse(JSON.stringify(data));
}

export function versionSanitizeData(data) {
  return globalThis.GT.domain.sanitizeVersionData(data, globalThis.validationDeps());
}

export function sanitizeVersionsGeneric(raw, idMap) {
  return globalThis.GT.domain.sanitizeVersionsGeneric(raw, idMap, globalThis.validationDeps());
}

export function sanitizeVersionsState(s) {
  const res = globalThis.GT.domain.sanitizeVersionsState(s, globalThis.validationDeps());
  s.versions = res.versions;
  s.finalVersions = res.finalVersions;
}

export function versionsHasData() {
  const state = globalThis.state;
  return Object.keys(state.schedule || {}).length > 0
    || (state.consemn && Object.keys(state.consemn).length > 0)
    || (state.extraHours && Object.keys(state.extraHours).length > 0)
    || Object.keys(state.pinned || {}).length > 0;
}

export function nextVersionSeq(month) {
  const state = globalThis.state;
  return (state.versions || []).filter(v => v.month === month)
    .reduce((max, v) => Math.max(max, v.seq || 0), 0) + 1;
}

export function uniqueVersionId(month, seq) {
  const state = globalThis.state;
  const base = month + '-v' + seq;
  const used = new Set((state.versions || []).map(v => v.id));
  let id = base;
  while (used.has(id)) id = base + '-' + Math.random().toString(36).slice(2, 6);
  return id;
}

export function pruneVersions() {
  const state = globalThis.state;
  if (!Array.isArray(state.versions)) return;
  const autos = state.versions.filter(v => v.status === 'auto')
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  const drop = new Set(autos.slice(VERSIONS_MAX_AUTO_TOTAL).map(v => v.id));
  if (drop.size) state.versions = state.versions.filter(v => !drop.has(v.id));
}

export function saveVersion(status, label, note, silent) {
  const state = globalThis.state;
  const month = globalThis.monthKey(state.currentYear, state.currentMonth);
  const seq = nextVersionSeq(month);
  const v = {
    id: uniqueVersionId(month, seq),
    month,
    seq,
    status: status === 'final' ? 'final' : (status === 'auto' ? 'auto' : 'draft'),
    label: String(label || (status === 'final' ? 'Final' : 'Estimativ')).slice(0, 120),
    note: String(note || '').slice(0, 500),
    createdAt: new Date().toISOString(),
    data: versionDataSnapshot()
  };
  if (!Array.isArray(state.versions)) state.versions = [];
  if (v.status === 'final') {
    state.versions.forEach(x => { if (x.month === month && x.status === 'final') x.status = 'archived'; });
    if (!state.finalVersions) state.finalVersions = {};
    state.finalVersions[month] = v.id;
  }
  state.versions.push(v);
  pruneVersions();
  globalThis.saveState();
  if (!silent) {
    renderVersionStatus();
    renderVersionsModal();
    globalThis.setStatus('Versiune salvată: ' + v.label + ' (v' + v.seq + ').', 'success');
  }
  return v;
}

export const VERSION_ACTION_LABELS = {
  generare: 'înainte de generare',
  curatare: 'înainte de Curăță',
  'import-luna': 'înainte de import lună',
  'import-backup': 'înainte de import backup',
  restaurare: 'înainte de restaurare',
  'stergere-angajat': 'înainte de ștergere angajat',
  '6-luni': 'înainte de generarea a 6 luni'
};

export function versionAutoSnapshot(kind) {
  if (versionsSkipAuto || !versionsHasData()) return;
  const state = globalThis.state;
  const month = globalThis.monthKey(state.currentYear, state.currentMonth);
  const data = versionDataSnapshot();
  const lastAuto = (state.versions || [])
    .filter(v => v.month === month && v.status === 'auto')
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))[0];
  if (lastAuto && JSON.stringify(lastAuto.data) === JSON.stringify(data)) return;
  const label = 'Auto — ' + (VERSION_ACTION_LABELS[kind] || kind) + ' (' + globalThis.getMonthName(state.currentMonth) + ' ' + state.currentYear + ')';
  saveVersion('auto', label, '', true);
}

export function versionMonthData(data, mk) {
  const prefix = mk + '-';
  const schedule = {}, pinned = {}, consemn = {};
  for (const k in (data.schedule || {})) if (k.startsWith(prefix)) schedule[k] = data.schedule[k];
  for (const k in (data.pinned || {})) if (k.startsWith(prefix)) pinned[k] = data.pinned[k];
  for (const k in (data.consemn || {})) if (k.startsWith(prefix)) consemn[k] = data.consemn[k];
  return {
    schedule, pinned, consemn,
    extraHours: (data.extraHours || {})[mk] || {},
    generated: !!(data.generatedMonths || {})[mk],
    hasConsemn: 'consemn' in data && !!data.consemn,
    hasExtraHours: 'extraHours' in data && !!data.extraHours
  };
}

export function versionCurrentMonthData() {
  const state = globalThis.state;
  return versionMonthData({
    schedule: state.schedule,
    pinned: state.pinned,
    generatedMonths: state.generatedMonths,
    consemn: state.consemn,
    extraHours: state.extraHours
  }, globalThis.monthKey(state.currentYear, state.currentMonth));
}

export function versionDiff(version) {
  const state = globalThis.state;
  const mk = globalThis.monthKey(state.currentYear, state.currentMonth);
  const cur = versionCurrentMonthData();
  const old = versionMonthData(version.data, mk);
  const counts = { ture: 0, consemn: 0, alteOre: 0, fixari: 0, total: 0 };
  const dks = new Set([...Object.keys(cur.schedule), ...Object.keys(old.schedule)]);
  for (const dk of dks) {
    const a = cur.schedule[dk] || {}, b = old.schedule[dk] || {};
    for (const eid of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if ((a[eid] || 0) !== (b[eid] || 0)) counts.ture++;
    }
    const ca = cur.consemn[dk] || {}, cb = old.consemn[dk] || {};
    for (const eid of new Set([...Object.keys(ca), ...Object.keys(cb)])) {
      if ((ca[eid] || 0) !== (cb[eid] || 0)) counts.consemn++;
    }
    const pa = cur.pinned[dk] || {}, pb = old.pinned[dk] || {};
    for (const eid of new Set([...Object.keys(pa), ...Object.keys(pb)])) {
      if ((pa[eid] || 0) !== (pb[eid] || 0)) counts.fixari++;
    }
  }
  for (const eid of new Set([...Object.keys(cur.extraHours), ...Object.keys(old.extraHours)])) {
    if ((cur.extraHours[eid] || 0) !== (old.extraHours[eid] || 0)) counts.alteOre++;
  }
  if (cur.generated !== old.generated) counts.fixari++;
  counts.total = counts.ture + counts.consemn + counts.alteOre + counts.fixari;
  return counts;
}

export function versionStatusLabel(v) {
  if (v.status === 'final') return 'Final';
  if (v.status === 'auto') return 'Auto';
  if (v.status === 'archived') return 'Final anterior';
  return 'Estimativ';
}

export function renderVersionStatus() {
  const el = document.getElementById('version-status');
  if (!el) return;
  const state = globalThis.state;
  const mk = globalThis.monthKey(state.currentYear, state.currentMonth);
  const id = (state.finalVersions || {})[mk];
  const final = id ? (state.versions || []).find(v => v.id === id) : null;
  if (!final) {
    el.textContent = 'Estimativ';
    el.className = 'version-status version-status-draft';
    el.title = 'Nu există un final publicat pentru luna afișată.';
    return;
  }
  const d = versionDiff(final);
  el.textContent = 'Final v' + final.seq + (d.total ? ' · modificat' : '');
  el.className = 'version-status ' + (d.total ? 'version-status-warn' : 'version-status-final');
  el.title = d.total
    ? 'Există ' + d.total + ' diferențe față de finalul publicat.'
    : 'Starea curentă este identică cu finalul publicat.';
}

export function ensureVersionsModal() {
  let modal = document.getElementById('versions-modal');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'versions-modal';
  modal.className = 'modal-overlay';
  modal.style.display = 'none';
  modal.innerHTML = '<div class="modal-content" style="max-width:920px;width:94vw;max-height:90vh;overflow-y:auto">'
    + '<h3>🗂️ Versiuni — <span id="versions-month-title"></span></h3>'
    + '<div class="versions-hint">Versiunile sunt copii complete ale graficului (toate lunile). Lista de mai jos este filtrată pe luna afișată.</div>'
    + '<div id="versions-list" class="versions-list"></div>'
    + '<div class="version-save">'
    + '<div class="version-save-title">Salvează o versiune</div>'
    + '<input id="version-label" type="text" maxlength="120" placeholder="Etichetă (ex. Final după concedii)">'
    + '<input id="version-note" type="text" maxlength="500" placeholder="Notă (opțional)">'
    + '<div class="version-save-actions">'
    + '<button class="btn btn-outline btn-sm" data-action="version-save" data-status="draft">💾 Salvează estimativ</button>'
    + '<button class="btn btn-success btn-sm" data-action="version-save" data-status="final">✅ Salvează ca final</button>'
    + '</div></div>'
    + '<div class="modal-buttons" style="margin-top:14px"><button class="btn btn-primary" data-action="version-close">Închide</button></div>'
    + '</div>';
  modal.addEventListener('click', e => {
    if (e.target === modal) { closeVersionsModal(); return; }
    const target = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-action]') : null;
    if (!target || !modal.contains(target)) return;
    const id = target.dataset.versionId || '';
    switch (target.dataset.action) {
      case 'version-save': saveCurrentVersion(target.dataset.status); break;
      case 'version-close': closeVersionsModal(); break;
      case 'version-publish': if (id) publishVersion(id); break;
      case 'version-restore': if (id) restoreVersion(id); break;
      case 'version-compare': if (id) compareVersion(id); break;
      case 'version-edit': if (id) toggleVersionEdit(id, true); break;
      case 'version-cancel-edit': if (id) toggleVersionEdit(id, false); break;
      case 'version-delete': if (id) deleteVersion(id); break;
      case 'version-save-meta': if (id) saveVersionMeta(id); break;
      default: break;
    }
  });
  document.body.appendChild(modal);
  return modal;
}

export function openVersionsModal() {
  const modal = ensureVersionsModal();
  modal.style.display = 'flex';
  renderVersionsModal();
  const label = document.getElementById('version-label');
  if (label) setTimeout(() => label.focus(), 50);
}

export function closeVersionsModal() {
  const modal = document.getElementById('versions-modal');
  if (modal) modal.style.display = 'none';
}

export function renderVersionsModal() {
  const list = document.getElementById('versions-list');
  const title = document.getElementById('versions-month-title');
  if (!list) return;
  const state = globalThis.state;
  const mk = globalThis.monthKey(state.currentYear, state.currentMonth);
  if (title) title.textContent = globalThis.getMonthName(state.currentMonth) + ' ' + state.currentYear;
  const versions = (state.versions || []).filter(v => v.month === mk)
    .sort((a, b) => (b.seq || 0) - (a.seq || 0));
  if (!versions.length) {
    list.innerHTML = '<div class="version-empty">Nu există versiuni pentru această lună. Salvează prima versiune mai jos.</div>';
    return;
  }
  const currentFinal = (state.finalVersions || {})[mk];
  list.innerHTML = versions.map(v => {
    const d = versionDiff(v);
    const isCurrentFinal = v.id === currentFinal;
    const actions = [];
    if (v.status !== 'final' && !isCurrentFinal) actions.push('<button class="btn btn-outline btn-sm" data-action="version-publish" data-version-id="' + globalThis.escAttr(v.id) + '">Publică final</button>');
    actions.push('<button class="btn btn-outline btn-sm" data-action="version-restore" data-version-id="' + globalThis.escAttr(v.id) + '">Restaurează</button>');
    actions.push('<button class="btn btn-outline btn-sm" data-action="version-compare" data-version-id="' + globalThis.escAttr(v.id) + '">Compară</button>');
    actions.push('<button class="btn btn-outline btn-sm" data-action="version-edit" data-version-id="' + globalThis.escAttr(v.id) + '">✏️ Editează</button>');
    if (v.status === 'auto' || v.status === 'draft') actions.push('<button class="btn btn-outline btn-sm" data-action="version-delete" data-version-id="' + globalThis.escAttr(v.id) + '">Șterge</button>');
    const dt = v.createdAt ? new Date(v.createdAt).toLocaleString('ro') : '';
    return '<div class="version-row">'
      + '<div id="version-view-' + globalThis.escAttr(v.id) + '">'
      + '<div class="version-row-head"><strong>v' + v.seq + ' · ' + globalThis.esc(v.label || versionStatusLabel(v)) + '</strong>'
      + '<span class="version-badge status-' + v.status + '">' + versionStatusLabel(v) + (isCurrentFinal ? ' curent' : '') + '</span>'
      + '<span class="version-date">' + globalThis.esc(dt) + '</span></div>'
      + (v.note ? '<div class="version-note">' + globalThis.esc(v.note) + '</div>' : '')
      + '<div class="version-actions">' + actions.join('') + '</div>'
      + '<div class="version-diff" id="version-diff-' + globalThis.escAttr(v.id) + '">' + (d.total ? d.total + ' diferențe față de starea curentă' : 'Identică cu starea curentă') + '</div>'
      + '</div>'
      + '<div class="version-edit" id="version-edit-' + globalThis.escAttr(v.id) + '" style="display:none">'
      + '<input id="version-edit-label-' + globalThis.escAttr(v.id) + '" maxlength="120" value="' + globalThis.escAttr(v.label || '') + '" placeholder="Etichetă versiune">'
      + '<input id="version-edit-note-' + globalThis.escAttr(v.id) + '" maxlength="500" value="' + globalThis.escAttr(v.note || '') + '" placeholder="Observații">'
      + '<div class="version-edit-actions"><button class="btn btn-outline btn-sm" data-action="version-cancel-edit" data-version-id="' + globalThis.escAttr(v.id) + '">Anulează</button>'
      + '<button class="btn btn-success btn-sm" data-action="version-save-meta" data-version-id="' + globalThis.escAttr(v.id) + '">Salvează</button></div>'
      + '</div></div>';
  }).join('');
}

export function compareVersion(id) {
  const state = globalThis.state;
  const v = (state.versions || []).find(x => x.id === id);
  if (!v) return;
  const d = versionDiff(v);
  const el = document.getElementById('version-diff-' + id);
  if (el) el.textContent = d.total
    ? d.total + ' diferențe: ture ' + d.ture + ', consemn ' + d.consemn + ', alte ore ' + d.alteOre + ', fixări ' + d.fixari
    : 'Identică cu starea curentă.';
}

export function toggleVersionEdit(id, show) {
  const view = document.getElementById('version-view-' + id);
  const edit = document.getElementById('version-edit-' + id);
  if (!view || !edit) return;
  view.style.display = show ? 'none' : '';
  edit.style.display = show ? 'flex' : 'none';
  if (show) {
    const label = document.getElementById('version-edit-label-' + id);
    if (label) setTimeout(() => label.focus(), 30);
  }
}

export function saveVersionMeta(id) {
  const state = globalThis.state;
  const v = (state.versions || []).find(x => x.id === id);
  if (!v) return;
  const labelEl = document.getElementById('version-edit-label-' + id);
  const noteEl = document.getElementById('version-edit-note-' + id);
  const label = labelEl ? labelEl.value.trim() : '';
  const note = noteEl ? noteEl.value.trim() : '';
  v.label = (label || versionStatusLabel(v)).slice(0, 120);
  v.note = note.slice(0, 500);
  globalThis.saveState();
  renderVersionsModal();
  renderVersionStatus();
  globalThis.setStatus('Versiunea v' + v.seq + ' a fost actualizată.', 'success');
}

export function publishVersion(id) {
  const state = globalThis.state;
  const v = (state.versions || []).find(x => x.id === id);
  if (!v) return;
  if (!globalThis.confirm('Publici versiunea v' + v.seq + ' ca final pentru ' + globalThis.getMonthName(state.currentMonth) + ' ' + state.currentYear + '?')) return;
  state.versions.forEach(x => { if (x.month === v.month && x.status === 'final') x.status = 'archived'; });
  v.status = 'final';
  if (!state.finalVersions) state.finalVersions = {};
  state.finalVersions[v.month] = v.id;
  globalThis.saveState();
  renderVersionStatus();
  renderVersionsModal();
  globalThis.setStatus('Versiunea v' + v.seq + ' a fost publicată ca final.', 'success');
}

export function restoreVersion(id) {
  const state = globalThis.state;
  const v = (state.versions || []).find(x => x.id === id);
  if (!v) return;
  if (!globalThis.confirm('Restaurezi versiunea v' + v.seq + ' (' + v.label + ')?\nSe înlocuiește tot graficul, pentru toate lunile.')) return;
  versionAutoSnapshot('restaurare');
  state.schedule = JSON.parse(JSON.stringify(v.data.schedule || {}));
  state.pinned = JSON.parse(JSON.stringify(v.data.pinned || {}));
  state.generatedMonths = JSON.parse(JSON.stringify(v.data.generatedMonths || {}));
  if ('consemn' in v.data || state.consemn !== undefined) state.consemn = JSON.parse(JSON.stringify(v.data.consemn || {}));
  if ('extraHours' in v.data || state.extraHours !== undefined) state.extraHours = JSON.parse(JSON.stringify(v.data.extraHours || {}));
  state.currentYear = +v.month.slice(0, 4);
  state.currentMonth = +v.month.slice(5, 7);
  document.getElementById('sel-year').value = state.currentYear;
  document.getElementById('sel-month').value = state.currentMonth;
  globalThis.adoptState(state);
  if (typeof globalThis.resetModeCaches === 'function') globalThis.resetModeCaches();
  globalThis.saveState();
  closeVersionsModal();
  globalThis.render();
  globalThis.updateButtons();
  globalThis.setStatus('Versiunea v' + v.seq + ' a fost restaurată.', 'success');
}

export function deleteVersion(id) {
  const state = globalThis.state;
  const v = (state.versions || []).find(x => x.id === id);
  if (!v || v.status === 'final' || v.status === 'archived') return;
  if (!globalThis.confirm('Ștergi versiunea v' + v.seq + '?')) return;
  state.versions = state.versions.filter(x => x.id !== id);
  globalThis.saveState();
  renderVersionsModal();
  renderVersionStatus();
}

export function saveCurrentVersion(status) {
  const labelEl = document.getElementById('version-label');
  const noteEl = document.getElementById('version-note');
  const label = labelEl ? labelEl.value.trim() : '';
  const note = noteEl ? noteEl.value.trim() : '';
  saveVersion(status, label, note, false);
  if (labelEl) labelEl.value = '';
  if (noteEl) noteEl.value = '';
}

export function versionInfoForMonth(y, m) {
  const state = globalThis.state;
  const mk = globalThis.monthKey(y, m);
  const id = (state.finalVersions || {})[mk];
  const v = id ? (state.versions || []).find(x => x.id === id) : null;
  return v ? { id: v.id, seq: v.seq, label: v.label, status: 'final', createdAt: v.createdAt } : { status: 'draft' };
}

export function versionSuffix(y, m) {
  const v = versionInfoForMonth(y, m);
  return ' · ' + (v.status === 'final' ? 'Final v' + v.seq : 'Estimativ');
}
