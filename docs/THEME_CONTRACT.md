# Contract — teme selectabile pentru interfața web

Acest document fixează interfețele dintre modulele care lucrează în paralel la
sistemul de teme. Orice abatere trebuie discutată cu lead-ul înainte de a fi
implementată.

## 1. Colecții și ID-uri

12 variante selectabile, plus câte o preferință „Automat” pentru fiecare colecție
cu pereche luminos/întunecat:

| Colecție | Luminos | Întunecat | Automat |
|---|---|---|---|
| Clasic | `classic-light` | `classic-dark` | `classic-auto` |
| Nord | `nord-light` | `nord-dark` | `nord-auto` |
| Catppuccin | `catppuccin-latte` | `catppuccin-mocha` | `catppuccin-auto` |
| Gruvbox | `gruvbox-light` | `gruvbox-dark` | `gruvbox-auto` |
| Solarized | `solarized-light` | `solarized-dark` | `solarized-auto` |
| UniFi | `unifi-light` | `unifi-dark` | `unifi-auto` |

- `DEFAULT_THEME = 'classic-light'`.
- Etichete românești: „Clasic Luminos”, „Clasic Întunecat”, „Nord Luminos”,
  „Nord Întunecat”, „Catppuccin Latte”, „Catppuccin Mocha”, „Gruvbox Luminos”,
  „Gruvbox Întunecat”, „Solarized Luminos”, „Solarized Întunecat”,
  „UniFi Luminos”, „UniFi Întunecat”; pentru automat: „Automat (Clasic)” etc.
- ID-urile sunt ASCII, cu cratime; etichetele sunt cele afișate.
- `data-theme` pe `<html>` conține **ID-ul rezolvat** (de exemplu `nord-dark`),
  niciodată ID-ul „-auto”.
- Preferința selectată în dropdown poate fi un ID simplu sau un ID `*-auto`.

## 2. Persistență

Cheie unică `localStorage`: `graficTura_theme`. Nu face parte din `state`, din
backup-ul JSON, din import/export sau din IndexedDB.

Valoare JSON:

```json
{ "preference": "nord-dark" }
```

pentru o temă fixă, sau:

```json
{ "preference": "nord-auto", "pair": { "light": "nord-light", "dark": "nord-dark" } }
```

pentru „Automat”. Perechea este scrisă de motorul de teme la selectare, ca
scriptul inline de boot să poată rezolva tema fără să dubleze registrul.

`localStorage` poate arunca (file://, mod privat); toate accesările sunt în
`try/catch`. Dacă nu există o preferință validă, se folosește `classic-light`.

## 3. Boot fără flash

Toate cele 5 pagini (`index.html`, `dispecer.html`, `dedl.html`, `manual.html`,
`sarbatori.html`) primesc în `<head>`, **înainte de linkurile CSS**, acest script
inline (sau un script echivalent care păstrează exact contractul; a nu se adăuga
un al doilea `<script src>` local, `verify-delegation` cere unul singur):

```html
<script>
(function () {
  var root = document.documentElement;
  try {
    var raw = localStorage.getItem('graficTura_theme');
    var saved = raw ? JSON.parse(raw) : null;
    var preference = saved && saved.preference;
    var id = preference;
    if (preference && /-auto$/.test(preference)) {
      id = saved.pair
        ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
          ? saved.pair.dark : saved.pair.light)
        : null;
    }
    root.setAttribute('data-theme', id || 'classic-light');
  } catch (e) {
    root.setAttribute('data-theme', 'classic-light');
  }
})();
</script>
```

Fiecare pagină are `css/themes.css` inclus **ultimul**, după CSS-ul modulului.
Pentru lipsa JS/CSS, `:root` din `css/themes.css` trebuie să fie paleta
`classic-light`.

## 4. Motorul de teme

Fișier nou: `src/core/ui/theme.js` (+ testele lui unitare). Exportă cel puțin:

- `THEME_COLLECTIONS` / datele de registru;
- `DEFAULT_THEME`, `THEME_KEY`;
- `getThemePreference()`, `resolveTheme(preference)`, `applyTheme(preference, { persist })`;
- `initTheme()`.

`initTheme()` se apelează după ce markup-ul paginii există:

- completează toate elementele `[data-theme-select]` cu opțiuni grupate pe colecții
  (`<optgroup>`), inclusiv opțiunea „Automat”;
- pune în select valoarea preferinței curente;
- aplică tema și salvează preferința la schimbare (event delegation pe `change`);
- ascultă `matchMedia('(prefers-color-scheme: dark)')` și recalculează doar când
  preferința curentă este `*-auto`;
- înregistrează `beforeprint`/`afterprint`: salvează `data-theme`, forțează
  `classic-light` și restaurează valoarea salvată. Funcțiile vechi
  `enterPrintTheme`/`exitPrintTheme` din `app-core.js` nu mai trebuie să rămână
  active în paralel;
- normalizează preferințe invalide la `classic-light`;
- nu atinge Excelul, starea, backupul sau alte date.

Markup-ul selectorului:

```html
<select data-theme-select class="theme-select no-print" aria-label="Temă interfață"></select>
```

Pe cele 3 pagini cu shell, selectorul ia locul butonului 🌙 din header.
Pe `manual.html` și `sarbatori.html` se adaugă un selector echivalent în antet,
iar `initTheme()` se apelează după randarea paginii.

## 5. CSS: tokeni

- `css/themes.css` este **singurul** loc cu valori de culoare pentru ecran
  (hex/rgb/hsl); componentele folosesc `var(--token)`.
- Se păstrează numele variabilelor existente din `css/app.css` unde se poate.
  Se adaugă tokeni semantici pentru: stări (succes/atenție/eroare/info),
  tooltip, overlay, badge-uri, funcții/categorii, turele 0–19, consemn, pill-uri
  de noapte/weekend/SLE/extra, statusuri de versiune, antet, focus, etc.
- Turele DEDL folosesc namespace propriu: `--dedl-shiftN-bg` / `--dedl-shiftN-text`
  (N = 1…19), `--dedl-cons-*`, `--dedl-sub-row-*`, `--dedl-pill-*`, `--dedl-stat-*`.
- Exploatare/Dispecer păstrează `--shift0/1/2` pentru sensurile comune (L/T1/T2) și
  folosesc tokeni semantici (nu numerici) pentru restul codurilor, ca să nu se
  ciocnească de semnificațiile DEDL.
- Nume comune pentru statusuri: `--success-*`, `--warning-*`, `--danger-*`,
  `--info-*`, `--status-*`; `--heading` pentru etichete, `--text-muted` pentru
  text secundar, `--warning-text` pentru avertismente.
- Nu se folosește `color-mix()` la runtime; valorile sunt explicite în
  `css/themes.css`.
- Printul rămâne paleta deschisă, independentă de temă; blocurile `@media print`
  existente nu se tematică.
- Excelul are paleta lui fixă și nu se atinge.

## 6. Fișiere / proprietari

| Zonă | Fișiere | Agent |
|---|---|---|
| Theme core | `src/core/ui/theme.js`, `tests/unit/theme.test.mjs` | Theme Core |
| CSS comun | `css/app.css`, `css/dispecer.css`, `css/manual.css`, `css/sarbatori.css` | CSS App |
| CSS DEDL + culori inline DEDL | `css/dedl.css`, culorile din `src/modes/dedl.js` | CSS DEDL |
| Culori inline Exploatare/Dispecer | `src/modes/exploatare.js`, `src/modes/dispecer.js`, `src/manuals/exploatare.js` | Inline Colors |
| Palete teme | `css/themes.css` (nou) | Palete |
| Runtime/pagini | `src/core/ui/shell.js`, `src/core/app-core.js`, `src/entries/app-*.js`, `src/pages/manual-page.js`, `src/pages/sarbatori-page.js`, toate cele 5 HTML-uri | Runtime |
| Verificare | harness/teste noi, loader, baseline-uri | Verificare |
| Integrare, versiuni, changelog, `COMMIT_COUNT`, `dist/`, commit/push | fișierele de versiune + `dist/` + baseline-uri | Lead |

Agents nu modifică fișierele altor agenți. `dist/` se construiește doar de lead
la final. `tests/baseline-*.json` se regenerează doar după integrare.

## 7. Criterii de acceptare

- Toate cele 5 pagini folosesc tema aleasă și o păstrează la reload/navigare.
- „Automat” urmează sistemul live; o temă fixă rămâne fixă.
- Printul iese mereu în paleta deschisă, iar pagina revine la tema aleasă.
- Excelul rămâne identic și independent de temă.
- Nu există culori de ecran hardcodate în afara `css/themes.css` și a codului
  de export Excel.
- `npm run verify` trece; baseline-urile se regenerează doar pentru schimbările
  reale de DOM/versiune.
- `VERIFY-DELEGATION` rămâne verde (un singur script local per pagină).
