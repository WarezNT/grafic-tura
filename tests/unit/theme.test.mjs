import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_KEY,
  DEFAULT_THEME,
  THEME_COLLECTIONS,
  THEME_LABELS,
  THEME_REGISTRY,
  THEME_VARIANTS,
  THEME_AUTO_PREFERENCES,
  THEME_PREFERENCES,
  isThemePreference,
  normalizeThemePreference,
  isAutoPreference,
  getThemeLabel,
  getThemePair,
  parseThemePreference,
  serializeThemePreference,
  resolveTheme,
  getThemePreference,
  applyTheme,
  populateThemeSelect,
  initTheme,
  destroyTheme,
  enterPrintTheme,
  exitPrintTheme
} from '../../src/core/ui/theme.js';

// ── Date de referință (contractul din docs/THEME_CONTRACT.md) ──────────────

const EXPECTED_LABELS = {
  'classic-light': 'Clasic Luminos',
  'classic-dark': 'Clasic Întunecat',
  'classic-auto': 'Automat (Clasic)',
  'nord-light': 'Nord Luminos',
  'nord-dark': 'Nord Întunecat',
  'nord-auto': 'Automat (Nord)',
  'catppuccin-latte': 'Catppuccin Latte',
  'catppuccin-mocha': 'Catppuccin Mocha',
  'catppuccin-auto': 'Automat (Catppuccin)',
  'gruvbox-light': 'Gruvbox Luminos',
  'gruvbox-dark': 'Gruvbox Întunecat',
  'gruvbox-auto': 'Automat (Gruvbox)',
  'solarized-light': 'Solarized Luminos',
  'solarized-dark': 'Solarized Întunecat',
  'solarized-auto': 'Automat (Solarized)',
  'unifi-light': 'UniFi Luminos',
  'unifi-dark': 'UniFi Întunecat',
  'unifi-auto': 'Automat (UniFi)'
};

const AUTO_PAIRS = {
  'classic-auto': ['classic-light', 'classic-dark'],
  'nord-auto': ['nord-light', 'nord-dark'],
  'catppuccin-auto': ['catppuccin-latte', 'catppuccin-mocha'],
  'gruvbox-auto': ['gruvbox-light', 'gruvbox-dark'],
  'solarized-auto': ['solarized-light', 'solarized-dark'],
  'unifi-auto': ['unifi-light', 'unifi-dark']
};

// ── Fakes minimale (fără jsdom) ─────────────────────────────────────────────

function makeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); }
  };
}

function makeSelect() {
  return {
    innerHTML: '',
    value: '',
    closest(selector) { return selector === '[data-theme-select]' ? this : null; }
  };
}

function makeDocument() {
  const attrs = new Map();
  const listeners = new Map();
  const selects = [];
  return {
    documentElement: {
      getAttribute(name) { return attrs.has(name) ? attrs.get(name) : null; },
      setAttribute(name, value) { attrs.set(name, String(value)); },
      removeAttribute(name) { attrs.delete(name); }
    },
    selects,
    querySelectorAll(selector) { return selector === '[data-theme-select]' ? selects.slice() : []; },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      if (listeners.has(type)) listeners.get(type).delete(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of [...(listeners.get(type) || [])]) fn(event);
    },
    listenerCount(type) { return listeners.has(type) ? listeners.get(type).size : 0; }
  };
}

function makeWindow({ dark = false } = {}) {
  const listeners = new Map();
  const mediaListeners = new Set();
  const media = {
    matches: dark,
    addEventListener(type, fn) { if (type === 'change') mediaListeners.add(fn); },
    removeEventListener(type, fn) { if (type === 'change') mediaListeners.delete(fn); },
    addListener(fn) { mediaListeners.add(fn); },
    removeListener(fn) { mediaListeners.delete(fn); },
    emit(matches) {
      this.matches = !!matches;
      const event = { matches: this.matches, media: '(prefers-color-scheme: dark)' };
      for (const fn of [...mediaListeners]) fn(event);
    }
  };
  return {
    media,
    matchMedia() { return media; },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      if (listeners.has(type)) listeners.get(type).delete(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of [...(listeners.get(type) || [])]) fn(event);
    },
    listenerCount(type) { return listeners.has(type) ? listeners.get(type).size : 0; },
    mediaListenerCount() { return mediaListeners.size; }
  };
}

// Mediu complet: storage + document + window + două selectoare. `stored` poate fi
// obiect (se serializează) sau string brut (pentru JSON rupt).
function makeEnv({ stored, dark = false } = {}) {
  const storage = makeStorage();
  if (stored !== undefined) {
    storage.data.set(THEME_KEY, typeof stored === 'string' ? stored : JSON.stringify(stored));
  }
  const doc = makeDocument();
  const win = makeWindow({ dark });
  const selects = [makeSelect(), makeSelect()];
  doc.selects.push(...selects);
  return {
    storage,
    doc,
    win,
    selects,
    options: { document: doc, window: win, localStorage: storage },
    init(overrides = {}) { return initTheme({ document: doc, window: win, localStorage: storage, ...overrides }); }
  };
}

afterEach(() => {
  destroyTheme();
});

// ── Registru ───────────────────────────────────────────────────────────────

test('registru: 6 colecții, 12 variante + 6 preferințe auto, etichete și ID-uri conforme', () => {
  assert.equal(THEME_KEY, 'graficTura_theme');
  assert.equal(DEFAULT_THEME, 'classic-light');

  assert.equal(THEME_COLLECTIONS.length, 6);
  assert.deepEqual(THEME_COLLECTIONS.map(c => c.label), ['Clasic', 'Nord', 'Catppuccin', 'Gruvbox', 'Solarized', 'UniFi']);
  assert.equal(THEME_VARIANTS.length, 12);
  assert.equal(THEME_AUTO_PREFERENCES.length, 6);
  assert.equal(THEME_PREFERENCES.length, 18);
  assert.equal(new Set(THEME_PREFERENCES).size, 18);

  assert.deepEqual({ ...THEME_LABELS }, EXPECTED_LABELS);

  for (const collection of THEME_COLLECTIONS) {
    assert.deepEqual(getThemePair(collection.auto), { light: collection.light, dark: collection.dark });
    assert.deepEqual(getThemePair(collection.dark), { light: collection.light, dark: collection.dark });
    for (const id of [collection.light, collection.dark, collection.auto]) {
      assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'ID-ul trebuie să fie ASCII cu cratime: ' + id);
      assert.equal(THEME_REGISTRY[id].id, id);
      assert.equal(THEME_REGISTRY[id].label, EXPECTED_LABELS[id]);
      assert.equal(THEME_REGISTRY[id].collection, collection.id);
      assert.equal(THEME_REGISTRY[id].auto, id.endsWith('-auto'));
      assert.equal(getThemeLabel(id), EXPECTED_LABELS[id]);
      assert.equal(isThemePreference(id), true);
    }
  }

  // Catppuccin are nume proprii (latte/mocha), nu „light/dark”.
  assert.equal(THEME_REGISTRY['catppuccin-light'], undefined);
  assert.equal(THEME_REGISTRY['catppuccin-auto'].pair.light, 'catppuccin-latte');
  assert.equal(THEME_REGISTRY['catppuccin-auto'].pair.dark, 'catppuccin-mocha');
  assert.equal(THEME_REGISTRY['nord-dark'].auto, false);
  assert.equal(getThemeLabel('nu-exista'), null);
  assert.deepEqual(getThemePair('nu-exista'), { light: 'classic-light', dark: 'classic-dark' });
});

// ── Normalizare / parsare / serializare (pure) ─────────────────────────────

test('normalizeThemePreference: ID-urile valide rămân; orice altceva → classic-light', () => {
  for (const id of THEME_PREFERENCES) {
    assert.equal(normalizeThemePreference(id), id);
    assert.equal(isThemePreference(id), true);
  }
  const invalid = [
    null, undefined, '', 'nord', 'NORD-DARK', ' nord-dark ', 'dark', 'light',
    'auto', 'toString', '__proto__', 'constructor', 'hasOwnProperty',
    0, 42, true, false, {}, [], ['nord-dark'], { preference: 'nord-dark' }
  ];
  for (const value of invalid) {
    assert.equal(normalizeThemePreference(value), DEFAULT_THEME, 'valoare invalidă: ' + String(value));
    assert.equal(isThemePreference(value), false, 'valoare invalidă: ' + String(value));
  }
});

test('isAutoPreference: doar cele 6 preferințe *-auto sunt auto', () => {
  for (const id of THEME_AUTO_PREFERENCES) assert.equal(isAutoPreference(id), true);
  for (const id of THEME_VARIANTS) assert.equal(isAutoPreference(id), false);
  for (const value of [null, undefined, 'auto', 'nord', 'nord-auto ', 'toString', 1, {}]) {
    assert.equal(isAutoPreference(value), false);
  }
});

test('parseThemePreference: JSON valid/invalid, auto cu sau fără pereche, preferințe invalide', () => {
  const cases = [
    [null, 'classic-light'],
    [undefined, 'classic-light'],
    ['', 'classic-light'],
    ['{nu e json', 'classic-light'],
    ['null', 'classic-light'],
    ['"nord-dark"', 'classic-light'],
    ['[]', 'classic-light'],
    ['{}', 'classic-light'],
    ['{"preference":"nord-dark"}', 'nord-dark'],
    ['{"preference":"nord-auto","pair":{"light":"nord-light","dark":"nord-dark"}}', 'nord-auto'],
    // Lenient: un *-auto fără pereche e acceptat și rezolvat din registru.
    ['{"preference":"nord-auto"}', 'nord-auto'],
    ['{"preference":"nu-exista"}', 'classic-light'],
    ['{"preference":42}', 'classic-light'],
    ['{"preference":"__proto__"}', 'classic-light']
  ];
  for (const [raw, expected] of cases) {
    assert.equal(parseThemePreference(raw), expected, 'raw: ' + String(raw));
  }
});

test('serializeThemePreference: JSON-ul din contract (fix fără pair; auto cu perechea canonică)', () => {
  assert.equal(serializeThemePreference('nord-dark'), '{"preference":"nord-dark"}');
  assert.equal(serializeThemePreference('classic-light'), '{"preference":"classic-light"}');
  assert.equal(
    serializeThemePreference('nord-auto'),
    '{"preference":"nord-auto","pair":{"light":"nord-light","dark":"nord-dark"}}'
  );
  assert.equal(
    serializeThemePreference('catppuccin-auto'),
    '{"preference":"catppuccin-auto","pair":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}'
  );
  // Invalidele se normalizează înainte de salvare.
  assert.equal(serializeThemePreference('nu-exista'), '{"preference":"classic-light"}');
  assert.equal(serializeThemePreference(null), '{"preference":"classic-light"}');

  for (const id of THEME_PREFERENCES) {
    assert.equal(parseThemePreference(serializeThemePreference(id)), id, 'roundtrip ' + id);
  }
});

// ── Rezolvare ──────────────────────────────────────────────────────────────

test('resolveTheme: temele fixe rămân fixe; *-auto urmează dark/light', () => {
  for (const id of THEME_VARIANTS) {
    assert.equal(resolveTheme(id), id);
    assert.equal(resolveTheme(id, { dark: true }), id);
    assert.equal(resolveTheme(id, { dark: false }), id);
  }
  for (const [auto, [light, dark]] of Object.entries(AUTO_PAIRS)) {
    assert.equal(resolveTheme(auto, { dark: false }), light, auto + ' light');
    assert.equal(resolveTheme(auto, { dark: true }), dark, auto + ' dark');
    assert.equal(resolveTheme(auto), light, auto + ' fără matchMedia → light');
  }
  assert.equal(resolveTheme('nu-exista'), 'classic-light');
  assert.equal(resolveTheme('nu-exista', { dark: true }), 'classic-light');
  assert.equal(resolveTheme(null), 'classic-light');
  assert.equal(resolveTheme(undefined), 'classic-light');
});

test('resolveTheme: *-auto citește matchMedia (window injectat, window absent, eroare, globalThis)', () => {
  const darkWindow = { matchMedia: query => ({ matches: query === '(prefers-color-scheme: dark)' }) };
  assert.equal(resolveTheme('unifi-auto', { window: darkWindow }), 'unifi-dark');

  const lightWindow = { matchMedia: () => ({ matches: false }) };
  assert.equal(resolveTheme('unifi-auto', { window: lightWindow }), 'unifi-light');

  // `window: null` explicit → fără matchMedia → varianta luminoasă.
  assert.equal(resolveTheme('unifi-auto', { window: null }), 'unifi-light');

  // matchMedia care aruncă → varianta luminoasă, fără excepție.
  const throwingWindow = { matchMedia() { throw new Error('blocat'); } };
  assert.equal(resolveTheme('unifi-auto', { window: throwingWindow }), 'unifi-light');

  // Fără window, dar cu matchMedia pe globalThis (stub de test): se folosește.
  const hadWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const hadMatchMedia = Object.getOwnPropertyDescriptor(globalThis, 'matchMedia');
  try {
    Object.defineProperty(globalThis, 'window', { value: undefined, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'matchMedia', {
      value: query => ({ matches: query === '(prefers-color-scheme: dark)' }),
      configurable: true,
      writable: true
    });
    assert.equal(resolveTheme('solarized-auto'), 'solarized-dark');
  } finally {
    if (hadWindow) Object.defineProperty(globalThis, 'window', hadWindow);
    else delete globalThis.window;
    if (hadMatchMedia) Object.defineProperty(globalThis, 'matchMedia', hadMatchMedia);
    else delete globalThis.matchMedia;
  }
});

// ── Persistență ────────────────────────────────────────────────────────────

test('getThemePreference: citește JSON-ul din storage și normalizează invalidele', () => {
  const cases = [
    [undefined, 'classic-light'],
    ['{nu e json', 'classic-light'],
    [JSON.stringify({ preference: 'nord-dark' }), 'nord-dark'],
    [JSON.stringify({ preference: 'nord-auto', pair: { light: 'nord-light', dark: 'nord-dark' } }), 'nord-auto'],
    [JSON.stringify({ preference: 'nord-auto' }), 'nord-auto'],
    [JSON.stringify({ preference: 'bogus' }), 'classic-light'],
    [JSON.stringify({ preference: 42 }), 'classic-light'],
    [JSON.stringify({ other: true }), 'classic-light'],
    [JSON.stringify(null), 'classic-light']
  ];
  for (const [raw, expected] of cases) {
    const storage = makeStorage();
    if (raw !== undefined) storage.data.set(THEME_KEY, raw);
    assert.equal(getThemePreference({ localStorage: storage }), expected, 'raw: ' + String(raw));
  }
});

test('getThemePreference/applyTheme: localStorage care aruncă sau lipsește nu propagă excepții', () => {
  const throwing = {
    getItem() { throw new Error('acces blocat'); },
    setItem() { throw new Error('quota depășită'); }
  };
  assert.equal(getThemePreference({ localStorage: throwing }), 'classic-light');

  const doc = makeDocument();
  const theme = applyTheme('nord-dark', { localStorage: throwing, document: doc, persist: true });
  assert.equal(theme, 'nord-dark');
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'nord-dark');

  // `localStorage: null` explicit → fără storage, fallback la temă implicită.
  assert.equal(getThemePreference({ localStorage: null }), 'classic-light');
  assert.doesNotThrow(() => applyTheme('nord-dark', { localStorage: null, document: doc, persist: true }));
});

test('getThemePreference: folosește globalThis.localStorage la momentul apelului', () => {
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const storage = makeStorage({ [THEME_KEY]: JSON.stringify({ preference: 'gruvbox-light' }) });
  try {
    Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true, writable: true });
    assert.equal(getThemePreference(), 'gruvbox-light');
  } finally {
    if (had) Object.defineProperty(globalThis, 'localStorage', had);
    else delete globalThis.localStorage;
  }
});

// ── applyTheme ─────────────────────────────────────────────────────────────

test('applyTheme: setează data-theme rezolvat, salvează doar la persist, normalizează și sincronizează selectoarele', () => {
  const doc = makeDocument();
  const storage = makeStorage();
  const select = makeSelect();
  select.value = 'classic-light';
  doc.selects.push(select);
  const opts = { document: doc, window: { matchMedia: () => ({ matches: true }) }, localStorage: storage };

  // persist implicit false: aplică și sincronizează, dar nu scrie în storage.
  assert.equal(applyTheme('nord-auto', opts), 'nord-dark');
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'nord-dark');
  assert.equal(select.value, 'nord-auto');
  assert.equal(storage.data.has(THEME_KEY), false, 'persist trebuie să fie implicit false');

  assert.equal(applyTheme('catppuccin-auto', { ...opts, persist: true }), 'catppuccin-mocha');
  assert.equal(select.value, 'catppuccin-auto');
  assert.equal(
    storage.data.get(THEME_KEY),
    '{"preference":"catppuccin-auto","pair":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}'
  );

  assert.equal(applyTheme('gruvbox-dark', { ...opts, persist: true }), 'gruvbox-dark');
  assert.equal(select.value, 'gruvbox-dark');
  assert.equal(storage.data.get(THEME_KEY), '{"preference":"gruvbox-dark"}');

  // Invalid → classic-light aplicat, salvat și sincronizat.
  assert.equal(applyTheme('nu-exista', { ...opts, persist: true }), 'classic-light');
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'classic-light');
  assert.equal(select.value, 'classic-light');
  assert.equal(storage.data.get(THEME_KEY), '{"preference":"classic-light"}');
});

test('applyTheme: fără document nu aruncă și întoarce tema rezolvată', () => {
  const storage = makeStorage();
  const theme = applyTheme('nord-auto', { dark: true, document: null, localStorage: storage, persist: true });
  assert.equal(theme, 'nord-dark');
  assert.equal(
    storage.data.get(THEME_KEY),
    '{"preference":"nord-auto","pair":{"light":"nord-light","dark":"nord-dark"}}'
  );
  assert.doesNotThrow(() => applyTheme('nord-dark', { document: null, window: null }));
});

// ── initTheme: selector, schimbare, matchMedia, print ──────────────────────

test('initTheme: hidratează toate selectoarele cu 6 optgroup-uri și 18 opțiuni, aplică preferința salvată', () => {
  const env = makeEnv({
    stored: { preference: 'nord-auto', pair: { light: 'nord-light', dark: 'nord-dark' } },
    dark: false
  });
  const result = env.init();
  assert.deepEqual(result, { preference: 'nord-auto', theme: 'nord-light' });
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'nord-light');

  assert.equal(env.selects.length, 2);
  for (const select of env.selects) {
    assert.equal(select.value, 'nord-auto');
    assert.equal((select.innerHTML.match(/<optgroup /g) || []).length, 6);
    assert.equal((select.innerHTML.match(/<option /g) || []).length, 18, '12 variante + 6 auto');
    for (const collection of THEME_COLLECTIONS) {
      assert.ok(
        select.innerHTML.includes('<optgroup label="' + collection.label + '">'),
        'lipsește optgroup-ul ' + collection.label
      );
      for (const id of [collection.light, collection.dark, collection.auto]) {
        assert.ok(
          select.innerHTML.includes('<option value="' + id + '">' + THEME_LABELS[id] + '</option>'),
          'lipsește opțiunea ' + id
        );
      }
    }
  }
});

test('initTheme: fără preferință salvată → classic-light peste tot', () => {
  const env = makeEnv();
  const result = env.init();
  assert.deepEqual(result, { preference: 'classic-light', theme: 'classic-light' });
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'classic-light');
  for (const select of env.selects) assert.equal(select.value, 'classic-light');
});

test('initTheme: change delegat pe document aplică și salvează preferința', () => {
  const env = makeEnv({ stored: { preference: 'classic-light' }, dark: true });
  env.init();
  assert.equal(env.doc.listenerCount('change'), 1);

  // Schimbare în „Automat” → se aplică varianta întunecată, se scrie perechea.
  const select = env.selects[0];
  select.value = 'nord-auto';
  env.doc.dispatch('change', { target: select });
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'nord-dark');
  assert.equal(env.selects[0].value, 'nord-auto');
  assert.equal(env.selects[1].value, 'nord-auto', 'toate selectoarele se sincronizează');
  assert.equal(
    env.storage.data.get(THEME_KEY),
    '{"preference":"nord-auto","pair":{"light":"nord-light","dark":"nord-dark"}}'
  );

  // Schimbare în temă fixă.
  env.selects[1].value = 'gruvbox-dark';
  env.doc.dispatch('change', { target: env.selects[1] });
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');
  assert.equal(env.selects[0].value, 'gruvbox-dark');
  assert.equal(env.storage.data.get(THEME_KEY), '{"preference":"gruvbox-dark"}');

  // Evenimente fără țintă/selector nu ating tema.
  env.doc.dispatch('change', { target: { closest: () => null } });
  env.doc.dispatch('change', {});
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');
});

test('initTheme: valoare invalidă în selector → classic-light, salvată', () => {
  const env = makeEnv({ stored: { preference: 'nord-dark' }, dark: false });
  env.init();
  const select = env.selects[0];
  select.value = 'nu-exista';
  env.doc.dispatch('change', { target: select });
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'classic-light');
  assert.equal(select.value, 'classic-light');
  assert.equal(env.storage.data.get(THEME_KEY), '{"preference":"classic-light"}');
});

test('initTheme: „Automat” urmează matchMedia live; tema fixă ignoră schimbarea sistemului', () => {
  const autoEnv = makeEnv({
    stored: { preference: 'nord-auto', pair: { light: 'nord-light', dark: 'nord-dark' } },
    dark: false
  });
  autoEnv.init();
  assert.equal(autoEnv.win.mediaListenerCount(), 1);
  assert.equal(autoEnv.doc.documentElement.getAttribute('data-theme'), 'nord-light');

  autoEnv.win.media.emit(true);
  assert.equal(autoEnv.doc.documentElement.getAttribute('data-theme'), 'nord-dark');
  autoEnv.win.media.emit(false);
  assert.equal(autoEnv.doc.documentElement.getAttribute('data-theme'), 'nord-light');
  // Recalcularea nu rescrie storage-ul.
  assert.equal(
    autoEnv.storage.data.get(THEME_KEY),
    '{"preference":"nord-auto","pair":{"light":"nord-light","dark":"nord-dark"}}'
  );

  const fixedEnv = makeEnv({ stored: { preference: 'gruvbox-dark' }, dark: false });
  fixedEnv.init();
  assert.equal(fixedEnv.doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');
  fixedEnv.win.media.emit(true);
  assert.equal(fixedEnv.doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');
  fixedEnv.win.media.emit(false);
  assert.equal(fixedEnv.doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');
});

test('initTheme: „Automat” ales în sesiune urmează matchMedia chiar dacă localStorage aruncă', () => {
  const storage = {
    getItem() { throw new Error('acces blocat'); },
    setItem() { throw new Error('quota depășită'); }
  };
  const doc = makeDocument();
  const win = makeWindow({ dark: false });
  const select = makeSelect();
  doc.selects.push(select);

  const result = initTheme({ document: doc, window: win, localStorage: storage });
  assert.deepEqual(result, { preference: 'classic-light', theme: 'classic-light' });

  select.value = 'nord-auto';
  doc.dispatch('change', { target: select });
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'nord-light');
  win.media.emit(true);
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'nord-dark');
});

test('initTheme: beforeprint forțează classic-light, afterprint restaurează tema', () => {
  const env = makeEnv({ stored: { preference: 'solarized-dark' }, dark: false });
  env.init();
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'solarized-dark');

  env.win.dispatch('beforeprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'classic-light');
  env.win.dispatch('afterprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'solarized-dark');
});

test('initTheme: printul restaurează varianta întunecată rezolvată din „Automat”; evenimentele duble sunt inofensive', () => {
  const env = makeEnv({
    stored: { preference: 'catppuccin-auto', pair: { light: 'catppuccin-latte', dark: 'catppuccin-mocha' } },
    dark: true
  });
  env.init();
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'catppuccin-mocha');

  env.win.dispatch('beforeprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'classic-light');
  // Un al doilea beforeprint nu suprascrie tema salvată.
  env.win.dispatch('beforeprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'classic-light');

  env.win.dispatch('afterprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'catppuccin-mocha');
  // Un al doilea afterprint nu schimbă nimic.
  env.win.dispatch('afterprint');
  assert.equal(env.doc.documentElement.getAttribute('data-theme'), 'catppuccin-mocha');
});

test('enterPrintTheme/exitPrintTheme: salvează/restaurează data-theme; fără temă anterioară revin la preferință', () => {
  const doc = makeDocument();
  doc.documentElement.setAttribute('data-theme', 'gruvbox-dark');
  enterPrintTheme({ document: doc });
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'classic-light');
  exitPrintTheme({ document: doc });
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'gruvbox-dark');

  // `data-theme` lipsea înainte de print → după print se aplică preferința curentă.
  const doc2 = makeDocument();
  const storage = makeStorage({ [THEME_KEY]: JSON.stringify({ preference: 'nord-dark' }) });
  enterPrintTheme({ document: doc2 });
  assert.equal(doc2.documentElement.getAttribute('data-theme'), 'classic-light');
  exitPrintTheme({ document: doc2, localStorage: storage });
  assert.equal(doc2.documentElement.getAttribute('data-theme'), 'nord-dark');

  // afterprint fără beforeprint nu schimbă nimic.
  const doc3 = makeDocument();
  doc3.documentElement.setAttribute('data-theme', 'solarized-light');
  exitPrintTheme({ document: doc3 });
  assert.equal(doc3.documentElement.getAttribute('data-theme'), 'solarized-light');

  // Fără document, apelurile nu aruncă.
  assert.doesNotThrow(() => {
    enterPrintTheme({ document: null });
    exitPrintTheme({ document: null });
  });
});

test('initTheme: reinițializarea nu dublează listener-ele; destroyTheme le elimină', () => {
  const env = makeEnv({ stored: { preference: 'nord-auto' }, dark: false });
  env.init();
  assert.equal(env.doc.listenerCount('change'), 1);
  assert.equal(env.win.listenerCount('beforeprint'), 1);
  assert.equal(env.win.listenerCount('afterprint'), 1);
  assert.equal(env.win.mediaListenerCount(), 1);

  env.init();
  assert.equal(env.doc.listenerCount('change'), 1);
  assert.equal(env.win.listenerCount('beforeprint'), 1);
  assert.equal(env.win.listenerCount('afterprint'), 1);
  assert.equal(env.win.mediaListenerCount(), 1);

  destroyTheme();
  assert.equal(env.doc.listenerCount('change'), 0);
  assert.equal(env.win.listenerCount('beforeprint'), 0);
  assert.equal(env.win.listenerCount('afterprint'), 0);
  assert.equal(env.win.mediaListenerCount(), 0);
});

test('initTheme: fără DOM nu aruncă și întoarce preferința normalizată', () => {
  const result = initTheme({ document: null, window: null, localStorage: makeStorage() });
  assert.deepEqual(result, { preference: 'classic-light', theme: 'classic-light' });
});

test('populateThemeSelect: completează un selector izolat și pune valoarea normalizată', () => {
  const select = makeSelect();
  populateThemeSelect(select, 'gruvbox-auto');
  assert.equal(select.value, 'gruvbox-auto');
  assert.equal((select.innerHTML.match(/<option /g) || []).length, 18);
  populateThemeSelect(select, 'nu-exista');
  assert.equal(select.value, 'classic-light');
  assert.doesNotThrow(() => populateThemeSelect(null, 'nord-dark'));
});
