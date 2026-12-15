// ===========================================================================
// TEME — motorul de teme selectabile pentru interfața web.
//
// Contractul complet este în docs/THEME_CONTRACT.md. Pe scurt:
//   - 6 colecții (Clasic, Nord, Catppuccin, Gruvbox, Solarized, UniFi), fiecare cu
//     variantă luminoasă + întunecată + preferința „Automat” → 12 variante + 6 auto;
//   - `data-theme` pe <html> conține ÎNTOTDEAUNA ID-ul rezolvat (ex. `nord-dark`),
//     niciodată ID-ul `*-auto`;
//   - preferința se salvează separat de starea aplicației, sub cheia
//     `localStorage` `graficTura_theme`, ca JSON:
//       temă fixă: { "preference": "nord-dark" }
//       automat:   { "preference": "nord-auto", "pair": { "light": "nord-light", "dark": "nord-dark" } }
//     Perechea este scrisă de motor la selectare, ca scriptul inline de boot din
//     HTML să poată rezolva tema fără să dubleze registrul. La citire suntem
//     lenienți: un `*-auto` fără pereche este acceptat și rezolvat din registru
//     (perechea canonică se rescrie la următoarea salvare); orice altă preferință
//     invalidă cade pe `classic-light`;
//   - `localStorage` poate arunca (file://, mod privat) — toate accesările trec
//     prin adaptorul sigur din platform/storage.js;
//   - modulul este import-safe: nu atinge DOM-ul la încărcare, ci doar în funcții,
//     iar `window`/`document` pot fi injectate prin opțiuni pentru teste.
//
// API principal:
//   getThemePreference()            preferința curentă (normalizată) din storage;
//   resolveTheme(preference, opts)  ID-ul rezolvat; `opts.dark` forțează dark/light,
//                                   altfel se citește matchMedia('(prefers-color-scheme: dark)');
//   applyTheme(preference, opts)    aplică `data-theme` și (cu `persist: true`) salvează;
//   initTheme(opts)                 hidratează selectoarele `[data-theme-select]`,
//                                   aplică tema, leagă change (event delegation pe
//                                   document), matchMedia și beforeprint/afterprint.
//
// `initTheme()` se apelează o singură dată, după ce markup-ul paginii există.
// Orice apel ulterior face teardown la listener-ele precedente, deci nu se
// dublează nimic. Printul forțează `classic-light` și restaurează valoarea
// salvată la `afterprint`; funcțiile vechi `enterPrintTheme`/`exitPrintTheme`
// din app-core.js trebuie să nu mai rămână active în paralel (pot delega la cele
// exportate aici, care sunt idempotente la dublă înregistrare).
// ===========================================================================

import { createStorage } from '../platform/storage.js';

export const THEME_KEY = 'graficTura_theme';
export const DEFAULT_THEME = 'classic-light';

const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';
const SELECT_ATTRIBUTE = '[data-theme-select]';

// Starea modulului: listener-ele active (o singură inițializare odată) și tema
// salvată înainte de print. Nu se atinge DOM-ul la încărcare.
let activeTheme = null;
let printState = null;

// ── Registrul ──────────────────────────────────────────────────────────────
// Sursa unică de adevăr pentru ID-uri, etichete și perechile luminos/întunecat.
// Ordinea colecțiilor este și ordinea optgroup-urilor din selector.
const COLLECTION_DEFINITIONS = [
  {
    id: 'classic', label: 'Clasic',
    light: 'classic-light', lightLabel: 'Clasic Luminos',
    dark: 'classic-dark', darkLabel: 'Clasic Întunecat',
    auto: 'classic-auto', autoLabel: 'Automat (Clasic)'
  },
  {
    id: 'nord', label: 'Nord',
    light: 'nord-light', lightLabel: 'Nord Luminos',
    dark: 'nord-dark', darkLabel: 'Nord Întunecat',
    auto: 'nord-auto', autoLabel: 'Automat (Nord)'
  },
  {
    id: 'catppuccin', label: 'Catppuccin',
    light: 'catppuccin-latte', lightLabel: 'Catppuccin Latte',
    dark: 'catppuccin-mocha', darkLabel: 'Catppuccin Mocha',
    auto: 'catppuccin-auto', autoLabel: 'Automat (Catppuccin)'
  },
  {
    id: 'gruvbox', label: 'Gruvbox',
    light: 'gruvbox-light', lightLabel: 'Gruvbox Luminos',
    dark: 'gruvbox-dark', darkLabel: 'Gruvbox Întunecat',
    auto: 'gruvbox-auto', autoLabel: 'Automat (Gruvbox)'
  },
  {
    id: 'solarized', label: 'Solarized',
    light: 'solarized-light', lightLabel: 'Solarized Luminos',
    dark: 'solarized-dark', darkLabel: 'Solarized Întunecat',
    auto: 'solarized-auto', autoLabel: 'Automat (Solarized)'
  },
  {
    id: 'unifi', label: 'UniFi',
    light: 'unifi-light', lightLabel: 'UniFi Luminos',
    dark: 'unifi-dark', darkLabel: 'UniFi Întunecat',
    auto: 'unifi-auto', autoLabel: 'Automat (UniFi)'
  }
];

// { id, label, light: 'classic-light', dark: 'classic-dark', auto: 'classic-auto' }
export const THEME_COLLECTIONS = Object.freeze(COLLECTION_DEFINITIONS.map(c => Object.freeze({
  id: c.id,
  label: c.label,
  light: c.light,
  dark: c.dark,
  auto: c.auto
})));

// id → eticheta afișată (cele 12 variante + cele 6 preferințe „Automat”).
export const THEME_LABELS = Object.freeze(COLLECTION_DEFINITIONS.reduce((acc, c) => {
  acc[c.light] = c.lightLabel;
  acc[c.dark] = c.darkLabel;
  acc[c.auto] = c.autoLabel;
  return acc;
}, {}));

export const THEME_VARIANTS = Object.freeze(THEME_COLLECTIONS.flatMap(c => [c.light, c.dark]));
export const THEME_AUTO_PREFERENCES = Object.freeze(THEME_COLLECTIONS.map(c => c.auto));
export const THEME_PREFERENCES = Object.freeze(THEME_COLLECTIONS.flatMap(c => [c.light, c.dark, c.auto]));

// id → { id, label, collection, collectionLabel, kind: 'light'|'dark'|'auto', auto, pair }
// `pair` există pe toate intrările (perechea colecției), ca `getThemePair` să fie simplu.
export const THEME_REGISTRY = Object.freeze(COLLECTION_DEFINITIONS.reduce((acc, c) => {
  const pair = Object.freeze({ light: c.light, dark: c.dark });
  const entries = [
    [c.light, 'light', c.lightLabel],
    [c.dark, 'dark', c.darkLabel],
    [c.auto, 'auto', c.autoLabel]
  ];
  for (const [id, kind, label] of entries) {
    acc[id] = Object.freeze({
      id,
      label,
      collection: c.id,
      collectionLabel: c.label,
      kind,
      auto: kind === 'auto',
      pair
    });
  }
  return acc;
}, {}));

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// ── Helpers pure (fără DOM, fără storage) ──────────────────────────────────

export function isThemePreference(value) {
  return typeof value === 'string' && hasOwn(THEME_LABELS, value);
}

// Orice valoare care nu e un ID cunoscut (inclusiv null, numere, obiecte, chei de
// prototip) devine `classic-light`; ID-urile `*-auto` rămân neatinse.
export function normalizeThemePreference(value) {
  return isThemePreference(value) ? value : DEFAULT_THEME;
}

export function isAutoPreference(value) {
  return isThemePreference(value) && THEME_REGISTRY[value].auto === true;
}

export function getThemeLabel(value) {
  return isThemePreference(value) ? THEME_LABELS[value] : null;
}

// Perechea luminos/întunecat a colecției din care face parte preferința.
export function getThemePair(preference) {
  const entry = THEME_REGISTRY[normalizeThemePreference(preference)];
  return { light: entry.pair.light, dark: entry.pair.dark };
}

// Parsează valoarea brută din localStorage. JSON rupt, formă greșită sau
// preferință necunoscută → `classic-light`. Un `*-auto` fără pereche este
// acceptat (perechea se deduce din registru); perechea salvată nu e validată aici.
export function parseThemePreference(raw) {
  if (raw === null || raw === undefined) return DEFAULT_THEME;
  let saved;
  try {
    saved = JSON.parse(String(raw));
  } catch (e) {
    return DEFAULT_THEME;
  }
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return DEFAULT_THEME;
  return normalizeThemePreference(saved.preference);
}

// JSON-ul scris în storage. Temă fixă → doar `preference`; automat → `preference`
// + perechea canonică, exact în forma cerută de scriptul de boot.
export function serializeThemePreference(preference) {
  const pref = normalizeThemePreference(preference);
  const entry = THEME_REGISTRY[pref];
  const payload = entry.auto
    ? { preference: pref, pair: { light: entry.pair.light, dark: entry.pair.dark } }
    : { preference: pref };
  return JSON.stringify(payload);
}

// ── Rezolvare și aplicare ──────────────────────────────────────────────────

function getGlobalWindow() {
  try {
    return typeof globalThis.window !== 'undefined' && globalThis.window ? globalThis.window : null;
  } catch (e) {
    return null;
  }
}

function getGlobalDocument() {
  try {
    return typeof globalThis.document !== 'undefined' && globalThis.document ? globalThis.document : null;
  } catch (e) {
    return null;
  }
}

function resolveWindow(options = {}) {
  if (options && hasOwn(options, 'window') && options.window !== undefined) return options.window || null;
  return getGlobalWindow();
}

function resolveDocument(options = {}) {
  if (options && hasOwn(options, 'document') && options.document !== undefined) return options.document || null;
  return getGlobalDocument();
}

// Sursa pentru matchMedia: fereastra injectată (chiar dacă e null → fără matchMedia),
// altfel `window`-ul global; în Node fără `window`, `globalThis` (util pentru stub-uri).
function resolveMediaSource(options = {}) {
  if (options && hasOwn(options, 'window') && options.window !== undefined) return options.window || null;
  const win = getGlobalWindow();
  if (win) return win;
  return typeof globalThis !== 'undefined' ? globalThis : null;
}

function prefersDark(options = {}) {
  if (options && typeof options.dark === 'boolean') return options.dark;
  const source = resolveMediaSource(options);
  if (source && typeof source.matchMedia === 'function') {
    try {
      const media = source.matchMedia(PREFERS_DARK_QUERY);
      return !!(media && media.matches);
    } catch (e) {}
  }
  return false;
}

// `resolveTheme(preference, { dark? })`:
//   - temă fixă → ID-ul ei, indiferent de sistem;
//   - `*-auto` → varianta luminoasă/întunecată a colecției, după `options.dark`
//     (dacă e boolean) sau după `matchMedia('(prefers-color-scheme: dark)')`;
//   - preferință invalidă → `classic-light` (rezolvat, nu normalizat la `*-auto`).
export function resolveTheme(preference, options = {}) {
  const opts = options || {};
  const pref = normalizeThemePreference(preference);
  const entry = THEME_REGISTRY[pref];
  if (!entry.auto) return pref;
  return prefersDark(opts) ? entry.pair.dark : entry.pair.light;
}

// Adaptorul de storage: implicit folosește globalThis.localStorage la fiecare apel
// (ca platform/storage.js), dar acceptă și `options.localStorage` pentru teste.
// `null` explicit = fără storage; `undefined` = comportamentul implicit.
const defaultStorageAdapter = createStorage();

function resolveStorage(options = {}) {
  if (options && hasOwn(options, 'localStorage') && options.localStorage !== undefined) {
    return createStorage({ localStorage: options.localStorage });
  }
  return defaultStorageAdapter;
}

function writeThemePreference(preference, options = {}) {
  return resolveStorage(options).safeSetItem(THEME_KEY, serializeThemePreference(preference));
}

// Preferința curentă din storage, normalizată. Orice eroare de storage sau JSON
// invalid → `classic-light`. Nu aruncă niciodată.
export function getThemePreference(options = {}) {
  const raw = resolveStorage(options || {}).safeGetItem(THEME_KEY);
  return parseThemePreference(raw);
}

// ── Selectorul ─────────────────────────────────────────────────────────────

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

// Conținutul unui selector: câte un <optgroup> pe colecție, cu Luminos, Întunecat
// și Automat, în această ordine. Etichetele sunt cele din contract.
const THEME_SELECT_HTML = THEME_COLLECTIONS.map(collection => (
  '<optgroup label="' + escapeHtml(collection.label) + '">'
  + '<option value="' + escapeHtml(collection.light) + '">' + escapeHtml(THEME_LABELS[collection.light]) + '</option>'
  + '<option value="' + escapeHtml(collection.dark) + '">' + escapeHtml(THEME_LABELS[collection.dark]) + '</option>'
  + '<option value="' + escapeHtml(collection.auto) + '">' + escapeHtml(THEME_LABELS[collection.auto]) + '</option>'
  + '</optgroup>'
)).join('');

function queryThemeSelects(doc) {
  if (!doc || typeof doc.querySelectorAll !== 'function') return [];
  try {
    const list = doc.querySelectorAll(SELECT_ATTRIBUTE);
    return list ? Array.from(list) : [];
  } catch (e) {
    return [];
  }
}

// Completează un singur <select data-theme-select> și îi pune valoarea preferinței.
// Expus pentru teste / pagini care își construiesc selectorul după initTheme().
export function populateThemeSelect(select, preference) {
  if (!select || typeof select !== 'object') return;
  const pref = normalizeThemePreference(preference);
  try {
    select.innerHTML = THEME_SELECT_HTML;
  } catch (e) {}
  try {
    select.value = pref;
  } catch (e) {}
}

function populateAllThemeSelects(preference, doc) {
  for (const select of queryThemeSelects(doc)) populateThemeSelect(select, preference);
}

// Sincronizează doar valoarea selectoarelor (fără să rescrie opțiunile).
function syncThemeSelects(preference, doc) {
  for (const select of queryThemeSelects(doc)) {
    try {
      select.value = preference;
    } catch (e) {}
  }
}

// Aplică tema: setează `data-theme` pe <html> la ID-ul REZOLVAT, sincronizează
// selectoarele și, cu `persist: true`, salvează preferința normalizată.
// Întoarce ID-ul rezolvat. Nu aruncă dacă DOM-ul lipsește.
export function applyTheme(preference, options = {}) {
  const opts = options || {};
  const pref = normalizeThemePreference(preference);
  const doc = resolveDocument(opts);
  const theme = resolveTheme(pref, opts);
  const root = doc && doc.documentElement;
  if (root && typeof root.setAttribute === 'function') {
    try {
      root.setAttribute('data-theme', theme);
    } catch (e) {}
  }
  if (opts.persist) writeThemePreference(pref, opts);
  syncThemeSelects(pref, doc);
  if (activeTheme && activeTheme.doc === doc) activeTheme.preference = pref;
  return theme;
}

// ── Print ──────────────────────────────────────────────────────────────────

// Starea printului: tema de dinainte de `beforeprint`, ca s-o putem restaura.
// `enterPrintTheme` e idempotentă (un al doilea beforeprint nu suprascrie tema
// salvată), deci poate fi apelată și din listener-e vechi fără efect dublu.
export function enterPrintTheme(options = {}) {
  if (printState) return;
  const doc = resolveDocument(options || {});
  const root = doc && doc.documentElement;
  if (!root || typeof root.setAttribute !== 'function') return;
  let current = null;
  if (typeof root.getAttribute === 'function') {
    try {
      current = root.getAttribute('data-theme');
    } catch (e) {
      current = null;
    }
  }
  printState = { document: doc, value: current == null ? null : String(current) };
  try {
    root.setAttribute('data-theme', DEFAULT_THEME);
  } catch (e) {}
}

export function exitPrintTheme(options = {}) {
  if (!printState) return;
  const state = printState;
  printState = null;
  const opts = options || {};
  const explicitDoc = hasOwn(opts, 'document') ? opts.document : null;
  const doc = explicitDoc || state.document || resolveDocument(opts);
  const root = doc && doc.documentElement;
  if (!root || typeof root.setAttribute !== 'function') return;
  let restore = state.value;
  if (!restore) {
    // `data-theme` lipsea înainte de print: revenim la tema aleasă, nu lăsăm
    // atributul forțat pe `classic-light`.
    const pref = getThemePreference(opts);
    restore = resolveTheme(pref, opts);
  }
  try {
    root.setAttribute('data-theme', restore);
  } catch (e) {}
}

// ── Initializare ───────────────────────────────────────────────────────────

function addListener(target, type, handler) {
  if (!target || typeof target.addEventListener !== 'function' || typeof handler !== 'function') return;
  try {
    target.addEventListener(type, handler);
  } catch (e) {}
}

function removeListener(target, type, handler) {
  if (!target || typeof target.removeEventListener !== 'function' || typeof handler !== 'function') return;
  try {
    target.removeEventListener(type, handler);
  } catch (e) {}
}

function teardownTheme() {
  const active = activeTheme;
  activeTheme = null;
  if (active) {
    const handlers = active.handlers || {};
    removeListener(active.doc, 'change', handlers.change);
    removeListener(active.win, 'beforeprint', handlers.beforePrint);
    removeListener(active.win, 'afterprint', handlers.afterPrint);
    const media = active.media;
    const mediaHandler = handlers.media;
    if (media && mediaHandler) {
      if (typeof media.removeEventListener === 'function') {
        try {
          media.removeEventListener('change', mediaHandler);
        } catch (e) {}
      } else if (typeof media.removeListener === 'function') {
        try {
          media.removeListener(mediaHandler);
        } catch (e) {}
      }
    }
  }
  // Dacă un print era în curs, nu lăsa pagina blocată pe tema de print.
  if (printState) exitPrintTheme();
}

// Eliberează listener-ele și starea internă (în principal pentru teste).
export function destroyTheme() {
  teardownTheme();
}

// Hidratează toate `[data-theme-select]`, aplică preferința salvată și leagă:
//   - `change` pe document (event delegation pe `[data-theme-select]`);
//   - `change` pe matchMedia('(prefers-color-scheme: dark)') → recalculează doar
//     când preferința curentă este `*-auto`;
//   - `beforeprint`/`afterprint` → salvează `data-theme`, forțează `classic-light`,
//     restaurează valoarea salvată.
// Opțiuni (toate opționale, utile pentru teste): `document`, `window`, `localStorage`.
// Întoarce `{ preference, theme }` cu preferința normalizată și tema rezolvată.
export function initTheme(options = {}) {
  const opts = options || {};
  teardownTheme();

  const doc = resolveDocument(opts);
  const win = resolveWindow(opts);
  const active = {
    doc,
    win,
    options: opts,
    preference: DEFAULT_THEME,
    handlers: {},
    media: null
  };
  activeTheme = active;

  const preference = getThemePreference(opts);
  active.preference = preference;

  populateAllThemeSelects(preference, doc);
  const theme = applyTheme(preference, { ...opts, persist: false, document: doc, window: win });

  const onChange = event => {
    if (!activeTheme || activeTheme.doc !== doc) return;
    const target = event && event.target;
    if (!target || typeof target.closest !== 'function') return;
    let select = null;
    try {
      select = target.closest(SELECT_ATTRIBUTE);
    } catch (e) {
      return;
    }
    if (!select) return;
    // Valoarea vine din opțiunile pe care le-am generat; orice valoare invalidă
    // (tamperat/consolă) e normalizată de applyTheme la classic-light.
    applyTheme(select.value, { ...opts, persist: true, document: doc, window: win });
  };
  active.handlers.change = onChange;
  addListener(doc, 'change', onChange);

  const onBeforePrint = () => enterPrintTheme({ document: doc });
  const onAfterPrint = () => exitPrintTheme({ ...opts, document: doc, window: win });
  active.handlers.beforePrint = onBeforePrint;
  active.handlers.afterPrint = onAfterPrint;
  addListener(win, 'beforeprint', onBeforePrint);
  addListener(win, 'afterprint', onAfterPrint);

  if (win && typeof win.matchMedia === 'function') {
    try {
      const media = win.matchMedia(PREFERS_DARK_QUERY);
      if (media) {
        const onMediaChange = () => {
          if (!activeTheme || activeTheme.doc !== doc) return;
          const current = activeTheme.preference;
          if (!isAutoPreference(current)) return;
          applyTheme(current, { ...opts, persist: false, document: doc, window: win });
        };
        active.media = media;
        active.handlers.media = onMediaChange;
        if (typeof media.addEventListener === 'function') media.addEventListener('change', onMediaChange);
        else if (typeof media.addListener === 'function') media.addListener(onMediaChange);
      }
    } catch (e) {}
  }

  return { preference, theme };
}
