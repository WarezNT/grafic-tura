// Pagina separată a manualului: layout wiki, reutilizează MANUALS (js/manual-*.js) și HELP_TABS
// (js/shell.js), fără să încarce aplicația sau starea acesteia.
(function () {
  const page = document.getElementById('manual-page');
  if (!page) return;
  const keys = Object.keys(MANUALS);
  if (!keys.length) {
    page.innerHTML = '<div class="m-top"><h1>📖 Manual de utilizare</h1></div><div class="m-wrap"><main class="m-main"><p>Manualele nu sunt disponibile.</p></main></div>';
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('mode');
  let currentMode = keys.includes(requested) ? requested : keys[0];
  const pageHref = k => ({ exp: 'index.html', disp: 'dispecer.html', dedl: 'dedl.html' })[k] || 'index.html';
  const labelOf = tab => {
    const found = (typeof HELP_TABS !== 'undefined' ? HELP_TABS : []).find(([k]) => k === tab);
    return found ? found[1] : tab;
  };

  const buttons = keys.map(k =>
    '<button class="help-mode' + (k === currentMode ? ' active' : '') + '" data-mode="' + k + '" onclick="showManualMode(\'' + k + '\')">' + MANUALS[k].label + '</button>'
  ).join('');

  page.innerHTML =
    '<header class="m-top">' +
      '<a class="back" id="manual-back" href="' + pageHref(currentMode) + '">← Aplicația</a>' +
      '<div class="m-top-title"><h1>📖 Manual de utilizare</h1><span class="m-sub">Grafic de tură · ghid detaliat</span></div>' +
      '<span class="meta">Funcționează offline · datele rămân în browser</span>' +
    '</header>' +
    '<div class="m-wrap">' +
      '<nav class="m-toc" aria-label="Cuprins">' +
        '<strong>Module</strong>' +
        '<div id="manual-modes" class="m-modes">' + buttons + '</div>' +
        '<div class="m-toc-sep"></div>' +
        '<strong>Cuprins</strong>' +
        '<div id="manual-toc"></div>' +
      '</nav>' +
      '<main class="m-main" id="manual-main"></main>' +
    '</div>' +
    '<a class="m-backtop" href="#manual-page">↑ Sus</a>';

  const main = document.getElementById('manual-main');
  const tocByMode = {};

  keys.forEach(k => {
    const wrap = document.createElement('div');
    wrap.id = 'manual-mode-' + k;
    wrap.className = 'help-mode-wrap m-mode-content';
    wrap.style.display = k === currentMode ? 'flex' : 'none';

    const tmp = document.createElement('div');
    tmp.innerHTML = MANUALS[k].panels;
    let toc = '';
    const tabKeys = (typeof HELP_TABS !== 'undefined' ? HELP_TABS : []).map(([tab]) => tab);
    const panels = [...tmp.querySelectorAll('.help-tab-panel')];
    const ordered = tabKeys.map((tab, idx) => ({
      tab: tab,
      label: labelOf(tab),
      panel: tmp.querySelector('#help-' + k + '-' + tab) || panels[idx]
    }));
    // Include și eventualele panouri fără corespondent în HELP_TABS.
    panels.forEach(p => {
      if (!ordered.some(o => o.panel === p)) {
        const tab = String(p.id || '').replace('help-' + k + '-', '') || ('panel' + ordered.length);
        ordered.push({ tab: tab, label: tab, panel: p });
      }
    });
    ordered.forEach(({ tab, label, panel }) => {
      if (!panel) return;
      const sec = document.createElement('section');
      sec.className = 'm-section';
      sec.id = 'sec-' + k + '-' + tab;
      const h2 = document.createElement('h2');
      h2.className = 'm-section-title';
      h2.textContent = label;
      sec.appendChild(h2);
      panel.style.display = 'block';
      let sub = '';
      panel.querySelectorAll('.help-section-title').forEach((st, i) => {
        const sid = 'sec-' + k + '-' + tab + '-' + i;
        st.id = sid;
        sub += '<a class="sub" href="#' + sid + '">' + st.textContent + '</a>';
      });
      sec.appendChild(panel);
      wrap.appendChild(sec);
      const cid = k + '-' + tab;
      toc += '<div class="m-toc-chapter">' +
        '<div class="m-toc-row">' +
          '<a href="#sec-' + k + '-' + tab + '">' + label + '</a>' +
          (sub ? '<button type="button" class="m-toc-toggle" aria-expanded="true" aria-label="Pliază sau desfășoară subcapitolele" onclick="toggleManualChapter(\'' + cid + '\', this)">▾</button>' : '') +
        '</div>' +
        (sub ? '<div class="m-toc-sub" id="m-toc-sub-' + cid + '">' + sub + '</div>' : '') +
      '</div>';
    });

    const foot = document.createElement('p');
    foot.className = 'm-footer-link';
    foot.innerHTML = '<a class="back" href="' + pageHref(k) + '">Deschide aplicația →</a>';
    wrap.appendChild(foot);
    tocByMode[k] = toc;
    main.appendChild(wrap);
  });

  function updateToc(mode) {
    const toc = document.getElementById('manual-toc');
    if (toc) toc.innerHTML = tocByMode[mode] || '';
    const back = document.getElementById('manual-back');
    if (back) back.setAttribute('href', pageHref(mode));
  }
  updateToc(currentMode);

  window.toggleManualChapter = function (id, btn) {
    const sub = document.getElementById('m-toc-sub-' + id);
    if (!sub) return;
    const collapsed = sub.classList.toggle('collapsed');
    if (btn) {
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.textContent = collapsed ? '▸' : '▾';
    }
  };

  window.showManualMode = function (mode) {
    if (!MANUALS[mode]) return;
    currentMode = mode;
    keys.forEach(k => {
      const wrap = document.getElementById('manual-mode-' + k);
      if (wrap) wrap.style.display = k === mode ? 'flex' : 'none';
    });
    page.querySelectorAll('#manual-modes .help-mode').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    updateToc(mode);
    try { history.replaceState(null, '', '?mode=' + encodeURIComponent(mode)); } catch (e) {}
    const mainEl = document.getElementById('manual-main');
    if (mainEl && typeof mainEl.scrollIntoView === 'function') mainEl.scrollIntoView({ block: 'start' });
  };

  // Compatibilitate cu vechiul apel (butoane/taburi): comută modul și derulează la secțiune.
  window.showManualTab = function (mode, name) {
    window.showManualMode(mode);
    const el = document.getElementById('sec-' + mode + '-' + name);
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'start' });
  };
})();
