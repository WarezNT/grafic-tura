// Pagina separată a manualului: reutilizează MANUALS (definite de js/manual-*.js) și HELP_TABS
// (definit în js/shell.js), fără să încarce aplicația sau starea acesteia.
(function () {
  const page = document.getElementById('manual-page');
  if (!page) return;
  const keys = Object.keys(MANUALS);
  if (!keys.length) {
    page.innerHTML = '<h1>📖 Manual de utilizare</h1><p>Manualele nu sunt disponibile.</p>';
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('mode');
  const initial = keys.includes(requested) ? requested : keys[0];

  const buttons = keys.map(k =>
    '<button class="help-mode' + (k === initial ? ' active' : '') + '" data-mode="' + k + '" onclick="showManualMode(\'' + k + '\')">' + MANUALS[k].label + '</button>'
  ).join('');

  const modes = keys.map(k => {
    const tabs = HELP_TABS.map(([tab, label], i) =>
      '<button class="help-tab' + (i === 0 ? ' active' : '') + '" onclick="showManualTab(\'' + k + '\',\'' + tab + '\',this)">' + label + '</button>'
    ).join('');
    return '<div id="manual-mode-' + k + '" class="help-mode-wrap" style="display:' + (k === initial ? 'flex' : 'none') + '">' +
      '<div class="help-tabs">' + tabs + '</div>' +
      '<div class="manual-body">' + MANUALS[k].panels + '</div>' +
      '</div>';
  }).join('');

  page.innerHTML =
    '<div class="manual-page-head">' +
      '<div><h1>📖 Manual de utilizare</h1><div class="manual-page-sub">Ghid detaliat pentru modurile aplicației</div></div>' +
      '<div class="manual-page-actions"><button class="btn btn-outline" onclick="history.back()">← Înapoi</button></div>' +
    '</div>' +
    '<div class="help-modes" id="manual-modes">' + buttons + '</div>' +
    modes;

  window.showManualMode = function (mode) {
    keys.forEach(k => {
      const wrap = document.getElementById('manual-mode-' + k);
      if (wrap) wrap.style.display = k === mode ? 'flex' : 'none';
    });
    page.querySelectorAll('#manual-modes .help-mode').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    try { history.replaceState(null, '', '?mode=' + encodeURIComponent(mode)); } catch (e) {}
  };

  window.showManualTab = function (mode, name, btn) {
    const wrap = document.getElementById('manual-mode-' + mode);
    if (!wrap) return;
    wrap.querySelectorAll('.help-tab-panel').forEach(el => { el.style.display = 'none'; });
    wrap.querySelectorAll('.help-tab').forEach(el => el.classList.remove('active'));
    const panel = document.getElementById('help-' + mode + '-' + name);
    if (panel) panel.style.display = '';
    if (btn) btn.classList.add('active');
  };
})();
