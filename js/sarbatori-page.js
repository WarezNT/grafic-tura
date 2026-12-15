// Pagina de setări sărbători. Folosește `js/sarbatori.js` (baza 2027–2030 + setările comune).
(function () {
  'use strict';

  let currentYear = 2027;
  let settings = loadHolidaySettings();

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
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
    clearTimeout(status._t);
    status._t = setTimeout(() => { el.style.display = 'none'; }, 3500);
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
        + '<td><input type="checkbox" class="base-check" data-date="' + esc(h.date) + '"' + (off ? '' : ' checked') + ' onchange="toggleBaseHoliday(this)"></td>'
        + '<td>' + dateText(h.date) + '</td>'
        + '<td>' + esc(h.name) + '</td>'
        + '<td>' + (off ? '<span class="badge badge-off">dezactivat</span>' : '<span class="badge badge-base">bază</span>') + '</td>'
        + '<td></td></tr>';
    });

    custom.forEach((h, i) => {
      html += '<tr class="custom">'
        + '<td><input type="checkbox" checked disabled title="Zilele custom sunt active cât timp există"></td>'
        + '<td><input type="date" value="' + esc(h.date) + '" onchange="editCustomDate(' + i + ',this.value)"></td>'
        + '<td><input type="text" value="' + esc(h.name || '') + '" maxlength="120" onchange="editCustomName(' + i + ',this.value)"></td>'
        + '<td><span class="badge badge-custom">custom</span></td>'
        + '<td><button class="del-btn" onclick="deleteCustomHoliday(' + i + ')" title="Șterge ziua adăugată">🗑</button></td></tr>';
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

  window.toggleBaseHoliday = function (cb) {
    ensureYear();
    const date = cb.dataset.date;
    const list = new Set(settings.disabled[String(currentYear)] || []);
    if (cb.checked) list.delete(date); else list.add(date);
    settings.disabled[String(currentYear)] = [...list];
    persist(cb.checked ? 'Ziua ' + dateText(date) + ' a fost reactivată.' : 'Ziua ' + dateText(date) + ' a fost dezactivată.');
    renderTable();
  };

  window.editCustomDate = function (i, value) {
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
  };

  window.editCustomName = function (i, value) {
    ensureYear();
    const list = settings.custom[String(currentYear)] || [];
    const item = list[i];
    if (!item) return;
    item.name = String(value || '').trim() || 'Sărbătoare';
    persist('Denumirea a fost actualizată.');
  };

  window.deleteCustomHoliday = function (i) {
    ensureYear();
    const list = settings.custom[String(currentYear)] || [];
    const item = list[i];
    if (!item) return;
    if (!confirm('Ștergi ziua „' + (item.name || item.date) + '” (' + dateText(item.date) + ')?')) return;
    list.splice(i, 1);
    settings.custom[String(currentYear)] = list;
    persist('Ziua a fost ștearsă.');
    renderTable();
  };

  window.addHoliday = function () {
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
  };

  window.saveHolidayPage = function () {
    persist('Setările au fost salvate. Se aplică tuturor modulelor.');
  };

  window.resetHolidayYear = function () {
    if (!confirm('Revii la lista de bază pentru anul ' + currentYear + '? Se șterg dezactivările și zilele custom din acest an.')) return;
    ensureYear();
    settings.disabled[String(currentYear)] = [];
    settings.custom[String(currentYear)] = [];
    persist('Anul ' + currentYear + ' a revenit la lista de bază.');
    render();
  };

  window.holidayYearChanged = function () {
    const v = parseInt($('sel-holiday-year').value, 10);
    if (v >= 2027 && v <= 2030) currentYear = v;
    render();
  };

  window.backToApp = function () {
    // Navigare completă (nu history.back), ca aplicația să reîncarce setările proaspete.
    const ref = document.referrer;
    window.location.href = ref && /^https?:/i.test(ref) ? ref : 'index.html';
  };

  // Logo (dacă js/logo.js e disponibil)
  const logoEl = $('header-logo');
  if (logoEl && typeof LOGO_B64 !== 'undefined') logoEl.src = 'data:image/png;base64,' + LOGO_B64;

  render();
})();
