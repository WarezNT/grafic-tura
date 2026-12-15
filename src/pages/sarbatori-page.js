// ===========================================================================
// Pagina de setări sărbători (sarbatori.html) — modul ES.
// Importă direct funcțiile din domeniu; nu se bazează pe globale din dist/domain.js.
// Toate handlerele sunt prin event delegation (data-action + data-*), un singur
// listener pe document pentru click și unul pentru change. Fără funcții pe window.
// ===========================================================================
import {
  loadHolidaySettings,
  saveHolidaySettings,
  getBaseHolidays,
  _movableHolidays,
  _validDate
} from '../core/domain/holidays.js';
import { LOGO_B64 } from '../core/logo.js';
import { initTheme } from '../core/ui/theme.js';

let currentYear = 2027;
let settings = null;
let statusTimer = 0;
let initialized = false;

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateText = dk => { const [y, m, d] = dk.split('-'); return d + '.' + m + '.' + y; };

function ensureYear() {
  const y = String(currentYear);
  if (!Array.isArray(settings.disabled[y])) settings.disabled[y] = [];
  if (!Array.isArray(settings.custom[y])) settings.custom[y] = [];
}

function status(msg, kind) {
  const el = $('holiday-status');
  el.textContent = msg;
  el.className = 'status-msg ' + (kind || 'info');
  el.style.display = '';
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { el.style.display = 'none'; }, 3500);
}

function persist(msg) {
  ensureYear();
  saveHolidaySettings(settings);
  if (msg) status(msg, 'success');
}

function movableInfo() {
  const orth = _movableHolidays(currentYear, 'orthodox');
  const cath = _movableHolidays(currentYear, 'catholic');
  const byName = (list, name) => (list.find(h => h.name === name) || {}).date || '—';
  return { orth, cath, byName };
}

function renderEaster() {
  const m = movableInfo();
  $('easter-info').innerHTML =
    '<div class="easter-block"><span class="easter-cal">Calendar ortodox</span>'
    + '<div><b>Vinerea Mare:</b> ' + dateText(m.byName(m.orth, 'Vinerea Mare')) + '</div>'
    + '<div><b>Paștele:</b> ' + dateText(m.byName(m.orth, 'Paștele')) + ' · <b>a doua zi:</b> ' + dateText(m.byName(m.orth, 'A doua zi de Paște')) + '</div>'
    + '<div><b>Rusaliile:</b> ' + dateText(m.byName(m.orth, 'Rusaliile')) + ' · <b>a doua zi:</b> ' + dateText(m.byName(m.orth, 'A doua zi de Rusalii')) + '</div>'
    + '</div>'
    + '<div class="easter-block"><span class="easter-cal">Calendar catolic</span>'
    + '<div><b>Vinerea Mare:</b> ' + dateText(m.byName(m.cath, 'Vinerea Mare')) + '</div>'
    + '<div><b>Paștele:</b> ' + dateText(m.byName(m.cath, 'Paștele')) + ' · <b>a doua zi:</b> ' + dateText(m.byName(m.cath, 'A doua zi de Paște')) + '</div>'
    + '<div><b>Rusaliile:</b> ' + dateText(m.byName(m.cath, 'Rusaliile')) + ' · <b>a doua zi:</b> ' + dateText(m.byName(m.cath, 'A doua zi de Rusalii')) + '</div>'
    + '</div>';
}

function renderTable() {
  ensureYear();
  const y = currentYear;
  const base = getBaseHolidays(y);
  const disabled = new Set(settings.disabled[String(y)] || []);
  const custom = settings.custom[String(y)] || [];
  let html = '<table class="holiday-table"><thead><tr>'
    + '<th style="width:34px">Activ</th><th style="width:110px">Data</th><th>Denumire</th><th style="width:80px">Tip</th><th style="width:44px"></th>'
    + '</tr></thead><tbody>';

  base.forEach(h => {
    const off = disabled.has(h.date);
    html += '<tr class="' + (off ? 'disabled' : '') + '">'
      + '<td><input type="checkbox" class="base-check" data-action="toggle-base-holiday" data-date="' + esc(h.date) + '"' + (off ? '' : ' checked') + '></td>'
      + '<td>' + dateText(h.date) + '</td>'
      + '<td>' + esc(h.name) + '</td>'
      + '<td>' + (off ? '<span class="badge badge-off">dezactivat</span>' : '<span class="badge badge-base">bază</span>') + '</td>'
      + '<td></td></tr>';
  });

  custom.forEach((h, i) => {
    html += '<tr class="custom">'
      + '<td><input type="checkbox" checked disabled title="Zilele custom sunt active cât timp există"></td>'
      + '<td><input type="date" value="' + esc(h.date) + '" data-action="edit-custom-date" data-index="' + i + '"></td>'
      + '<td><input type="text" value="' + esc(h.name || '') + '" maxlength="120" data-action="edit-custom-name" data-index="' + i + '"></td>'
      + '<td><span class="badge badge-custom">custom</span></td>'
      + '<td><button class="del-btn" data-action="delete-custom-holiday" data-index="' + i + '" title="Șterge ziua adăugată">🗑</button></td></tr>';
  });

  if (!base.length && !custom.length) html += '<tr><td colspan="5">Nu există zile pentru acest an.</td></tr>';
  html += '</tbody></table>';
  $('holiday-editor').innerHTML = html;
  $('holiday-year-label').textContent = String(y);
}

function render() {
  $('sel-holiday-year').value = String(currentYear);
  renderEaster();
  renderTable();
}

function toggleBaseHoliday(cb) {
  ensureYear();
  const date = cb.dataset.date;
  const list = new Set(settings.disabled[String(currentYear)] || []);
  if (cb.checked) list.delete(date); else list.add(date);
  settings.disabled[String(currentYear)] = [...list];
  persist(cb.checked ? 'Ziua ' + dateText(date) + ' a fost reactivată.' : 'Ziua ' + dateText(date) + ' a fost dezactivată.');
  renderTable();
}

function editCustomDate(i, value) {
  ensureYear();
  const list = settings.custom[String(currentYear)] || [];
  const item = list[i];
  if (!item) return;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !_validDate(value) || String(value).slice(0, 4) !== String(currentYear)) {
    status('Data trebuie să fie validă și în anul ' + currentYear + '.', 'warn');
    renderTable();
    return;
  }
  item.date = value;
  persist('Data a fost actualizată.');
  renderTable();
}

function editCustomName(i, value) {
  ensureYear();
  const list = settings.custom[String(currentYear)] || [];
  const item = list[i];
  if (!item) return;
  item.name = String(value || '').trim() || 'Sărbătoare';
  persist('Denumirea a fost actualizată.');
}

function deleteCustomHoliday(i) {
  ensureYear();
  const list = settings.custom[String(currentYear)] || [];
  const item = list[i];
  if (!item) return;
  if (!confirm('Ștergi ziua „' + (item.name || item.date) + '” (' + dateText(item.date) + ')?')) return;
  list.splice(i, 1);
  settings.custom[String(currentYear)] = list;
  persist('Ziua a fost ștearsă.');
  renderTable();
}

function addHoliday() {
  ensureYear();
  const date = $('new-holiday-date').value;
  const name = $('new-holiday-name').value.trim();
  if (!date || !_validDate(date)) { status('Alege o dată validă.', 'warn'); return; }
  if (String(date).slice(0, 4) !== String(currentYear)) { status('Data trebuie să fie în anul ' + currentYear + '.', 'warn'); return; }
  if (!name) { status('Scrie o denumire pentru ziua liberă.', 'warn'); return; }
  const list = settings.custom[String(currentYear)] || [];
  list.push({ date, name });
  settings.custom[String(currentYear)] = list;
  $('new-holiday-date').value = '';
  $('new-holiday-name').value = '';
  persist('Ziua ' + dateText(date) + ' a fost adăugată.');
  renderTable();
}

function saveHolidayPage() {
  persist('Setările au fost salvate. Se aplică tuturor modulelor.');
}

function resetHolidayYear() {
  if (!confirm('Revii la lista de bază pentru anul ' + currentYear + '? Se șterg dezactivările și zilele custom din acest an.')) return;
  ensureYear();
  settings.disabled[String(currentYear)] = [];
  settings.custom[String(currentYear)] = [];
  persist('Anul ' + currentYear + ' a revenit la lista de bază.');
  render();
}

function holidayYearChanged() {
  const v = parseInt($('sel-holiday-year').value, 10);
  if (v >= 2027 && v <= 2030) currentYear = v;
  render();
}

function backToApp() {
  // Navigare completă (nu history.back), ca aplicația să reîncarce setările proaspete.
  const ref = document.referrer;
  window.location.href = ref && /^https?:/i.test(ref) ? ref : 'index.html';
}

// Acțiunile click/change declanșate prin atribute `data-action` (fără handlere inline).
const clickActions = {
  'back-to-app': backToApp,
  'save-holiday-page': saveHolidayPage,
  'reset-holiday-year': resetHolidayYear,
  'add-holiday': addHoliday,
  'delete-custom-holiday': el => deleteCustomHoliday(Number(el.dataset.index))
};

const changeActions = {
  'holiday-year-change': holidayYearChanged,
  'toggle-base-holiday': el => toggleBaseHoliday(el),
  'edit-custom-date': el => editCustomDate(Number(el.dataset.index), el.value),
  'edit-custom-name': el => editCustomName(Number(el.dataset.index), el.value)
};

function actionElement(event) {
  const target = event.target;
  return target && typeof target.closest === 'function' ? target.closest('[data-action]') : null;
}

function onClick(event) {
  const el = actionElement(event);
  if (!el) return;
  const fn = clickActions[el.getAttribute('data-action')];
  if (fn) fn(el);
}

function onChange(event) {
  const el = actionElement(event);
  if (!el) return;
  const fn = changeActions[el.getAttribute('data-action')];
  if (fn) fn(el);
}

export function initSarbatoriPage() {
  if (initialized) return;
  initialized = true;

  settings = loadHolidaySettings();

  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);

  const logoEl = $('header-logo');
  if (logoEl) logoEl.src = 'data:image/png;base64,' + LOGO_B64;

  render();

  // După randare: selectorul `[data-theme-select]` din antetul static primește opțiunile,
  // tema salvată se aplică, iar printul revine la tema deschisă (gestionate de theme.js).
  initTheme();
}
