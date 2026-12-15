# Plan de refactor — Variant A (surse ES modules + bundle-uri statice)

Status: propunere de referință pentru etapele 0–5, redactată la 2026-12-15.
Nu modifică codul aplicației. Inventarul concret de nume/handlere este în
[`LEGACY_GLOBAL_SURFACE.md`](./LEGACY_GLOBAL_SURFACE.md).

**Progres la 2026-12-15 (după redactare):**
- **Stare generală:** migrarea la Variant A este funcțională și verificată — surse ESM în `src/`,
  5 bundle-uri clasice în `dist/` (unul per pagină), 62 de teste unitare, suita headless completă
  verde și baseline-uri fără diferențe. Bridge-urile din `src/compat/*` rămân un API temporar
  documentat; Etapa 5 este singura cu lucrări neîncheiate (fără impact asupra livrabilului).
- **Etapa 0 — DONE:** `package.json`, `build.mjs` (esbuild, bundle clasic IIFE), `src/entries/domain.js`,
  `dist/domain.js`, paginile încarcă bundle-ul; harness-ul jsdom trece neschimbat.
- **Etapa 1 — DONE:** `src/core/domain/dates.js` + `holidays.js`; `workingDays/getLegalHolidays`
  și helperii de dată sunt în bundle; `js/sarbatori.js` a fost șters; teste unitare calendar (11).
- **Etapa 2 — DONE:** `src/core/domain/validation.js`; `js/core.js` și `js/versions.js`
  delegă sanitizatoarele către funcțiile pure cu `validationDeps`; teste unitare validation (14).
- **Etapa 3 — PARȚIAL:** `src/core/state/store.js` (getState/setState), `runtime.js` (gen*),
  `adopt.js` (adoptState/nextEmployeeId/pruneEmployeeMaps/syncLastEmployeeId), `platform/idb.js`
  (adaptor IndexedDB), `platform/storage.js` (localStorage sigur) și `platform/persistence.js`
  (load/save/init DB + timer, cu dependențe injectate) există; nucleul păstrează wrapperele
  `loadState`/`saveState`/`saveStateSoon`/`flushSave`/`initStateFromDB` pentru bridge/harness.
  Rămân `defaultState` (rămâne în mod) și `applyJSON` (rămâne în nucleu).
- **Etapa 4 — DONE:** toate fișierele UI sunt module ES/bundle-uri (`src/core/ui/shell.js`,
  `src/core/ui/versions.js`, `src/pages/*`, `src/modes/*`, `src/core/app-core.js`), iar toate
  handlerele inline au fost mutate pe event delegation (`src/core/ui/actions.js` + listener unic
  în nucleu; `data-action`/`data-change`/`data-keydown`). Testele dependente de markup
  (`tests/snapshot.js`, `verify-import-fix.mjs`, `verify-pins.mjs`) au fost actualizate și
  baseline-urile regenerate o singură dată; diff-urile conțin doar chei de markup/acțiuni.
  Harness-ul are acum și `verify-delegation.mjs` (un bundle local per pagină, fără
  `type="module"`, DOM fără atribute `on*`, acțiuni delegate click/change/keydown).
- **Etapa 5 — PARȚIAL:** `js/` și `modes/` legacy au fost șterse din sursele runtime (șablonul
  mutat în `src/modes/_template.js`), toate modulele sunt în `src/`, fiecare pagină are **un
  singur bundle** (`dist/app-exploatare.js`, `app-dispecer.js`, `app-dedl.js`, `app-manual.js`,
  `sarbatori.js`), iar bridge-urile sunt în `src/compat/*`. Rămân: reducerea bridge-ului global,
  mutarea harness-ului pe API oficial și curățarea finală a documentației.

**Progres Etapa 4 (2026-12-15):** `js/sarbatori-page.js` → `src/pages/sarbatori-page.js` +
`dist/sarbatori.js` (9 handlere inline mutate pe event delegation); `js/manual-page.js` →
`src/pages/manual-page.js` + `dist/manual-page.js` (2 handlere mutate pe delegație);
`js/versions.js` → `src/core/ui/versions.js` + `dist/versions.js` (10 handlere din modalul de
versiuni mutate pe delegație); `js/core.js` → `src/core/app-core.js`; `js/shell.js` →
`src/core/ui/shell.js`; `js/modes-registry.js` + `js/manual-*.js` → `src/core/registry.js` +
`src/manuals/*` + `src/entries/registry*.js`; `modes/*.js` → `src/modes/*.js`; `js/logo.js` →
`src/core/logo.js`. `js/` și `modes/` nu mai există. Rămân handlerele inline din core/shell/modes
și unificarea bundle-urilor.

**Notă despre baseline-uri:** working tree-ul conține și fixurile funcționale/de securitate anterioare
refactorului (audit), cu baseline-urile regenerate ca atare. Refactorul în sine nu a produs diferențe
suplimentare: după rebuild, `make-baseline --verify` dă 0 diferențe față de baseline-urile actuale.

Surse analizate: `CLAUDE.md`, `README.md`, `package.json`, `build.mjs`,
`js/{core,sarbatori,versions,shell,modes-registry}.js`, `modes/*.js`,
`tests/snapshot.js`, `tests/baseline-*.json`, paginile HTML din rădăcină și
`../tools/harness/{lib/load.mjs,inject.js,verify-*.mjs,make-baseline.mjs}`.

## 1. Obiectiv

Transformăm aplicația dintr-o colecție de scripturi clasice care partajează un
singur scop global într-o aplicație cu **surse ES modules în `src/`**, construită
cu esbuild în **bundle-uri clasice (IIFE) în `dist/`**, fără schimbarea comportamentului
și fără a pierde testele headless existente.

Ținta finală:

- fiecare pagină (`index.html`, `dispecer.html`, `dedl.html`, `sarbatori.html`,
  `manual.html`) încarcă **un singur bundle clasic** din `dist/` (plus ExcelJS din CDN,
  ca acum);
- site-ul rămâne complet static, fără server, fără pas de build la runtime, și
  funcționează și deschis direct din `file://` sau de pe GitHub Pages;
- Node, npm și esbuild sunt **doar unelte de dezvoltare**; în browser nu ajunge
  niciun fel de cod Node/modul nativ;
- regulile comune există o singură dată; ce diferă între module stă în
  `src/modes/<mod>/` (config + reguli + fragmente UI);
- testele din `../tools/harness` și `tests/snapshot.js` rămân verzi pe tot parcursul
  migrării (cu excepția schimbărilor *intenționate* de markup din etapa 4, anunțate
  și regenerate controlat);
- bridge-ul global folosit pentru handlerele inline și pentru harness este explicit,
  inventariat și șters (sau redus la o API deliberată, minusculă) la etapa 5.

Non-obiectiv: rescrierea algoritmilor de generare, schimbarea regulilor de business,
schimbarea cheilor din storage, unificarea versiunilor celor trei module sau mutarea
aplicației la un framework UI. Acestea rămân în afara refactorului.

## 2. Constrângeri

| Constrângere | Consecință de proiectare |
|---|---|
| Static, fără server | HTML + JS + CSS servite ca fișiere; fără API, fără fetch pentru fișierele aplicației. |
| `file://` | **Nu** folosim `<script type="module">` (Chrome nu importă module ES de pe `file://`). Bundles sunt IIFE clasice, încărcate cu `<script src="dist/...">`. Toate căile sunt relative. |
| GitHub Pages (`/grafic-tura/`) | Fără căi absolute cu `/` la început; `dist/` trebuie **comis în git** (Pages publică direct din `main`, fără build pe server). Regula `*.json` din `.gitignore` și regula Jekyll pentru fișierele cu `_` rămân capcane active. |
| Node doar pe partea de dezvoltare | `package.json` + `package-lock.json` comise; `node_modules/` ignorat; `build.mjs` nu rulează în browser. `devDependencies` doar esbuild. |
| Fără schimbări de comportament | Baseline-urile `tests/baseline-{exploatare,dispecer,dedl}.json` (14/14/15 chei) sunt contractul: trebuie identice în etapele 0–3. |
| Handlere inline existente | Până la migrarea UI-ului la event delegation, funcțiile apelate din `onclick`/`onchange`/`onkeydown` trebuie să rămână găsibile din scope-ul global. |
| Harness extern, neversionat cu aplicația | Contractul lui actual (`window.__h` + nume globale) trebuie păstrat până la etapa 5. Excepție minimală: la etapa 4, când markup-ul de handlere se schimbă intenționat, se actualizează doar aserțiunile care depind de markup (ex. `verify-import-fix.mjs`); migrarea harness-ului pe API se face la etapa 5. |
| Ordinea scripturilor și `DOMContentLoaded` | Bundle-ul se execută sincron, la sfârșitul `<body>`, înainte de `DOMContentLoaded` (și înainte de `inject.js` din harness, care e injectat înainte de `</body>`). Orice soluție care introduce `async`/`defer`/import dinamic trebuie verificată în jsdom și `file://`. |

Notă `file://`: încărcarea scripturilor și funcționarea aplicației nu depind de server.
Persistarea (`localStorage`/IndexedDB) poate fi restricționată de browser în anumite
configurații pe `file://`; comportamentul actual (bannere, backup corupt) se păstrează,
nu se „repară” în acest refactor. Testul de acceptanță pe `file://` verifică pornirea
fără erori de script și funcțiile care nu depind de storage; testarea completă a
persistării rămâne pe `http://`.

## 3. Starea actuală, pe scurt (detalii în inventar)

> Notă de dată: analiza și acest plan au fost redactate la 2026-12-15, în timp ce
> migrarea era deja începută în paralel de alți agenți. La momentul redactării
> existau deja `src/core/domain/{dates,holidays,validation}.js`,
> `src/entries/domain.js`, `dist/domain.js` și `tests/unit/{calendar,validation}.test.mjs`;
> paginile încărcau `dist/domain.js` înaintea scripturilor legacy. Descrierea de
> mai jos este cea a **suprafeței legacy** pe care refactorul o înlocuiește treptat;
> fișierele `src/` pot avansa mai repede decât etapele din §6.

- **Nucleul** `js/core.js` are ~2.2k linii și ~130 de declarații top-level; folosește
  direct `MODE`, constantele modului (`STORAGE_KEY`, `APP_VERSION`, `SHIFT_NAMES`,
  `SHIFT_HOURS`, `MANUALS`, `APP_MODES`, `LOGO_B64`, `COMMIT_COUNT`), funcțiile
  modului (`defaultState`, `migrateState`) și DOM-ul. Cele două categorii de dependențe
  se suprapun pe funcții-cheie (`startGeneration`, `applyJSON`, `onShiftChange`,
  `getEmployeeStats`, `exportExcel`, `initStateFromDB` etc.).
- **Modurile** sunt fișiere mari (`modes/exploatare.js` ~1.8k linii,
  `modes/dispecer.js` ~1.3k, `modes/dedl.js` ~2k). `dispecer.js` și `dedl.js` au
  **47 de nume top-level comune**, iar 937 din cele 1273 de linii nenule ale lui
  `dispecer.js` apar și în `dedl.js` (măsurat 15.12.2026) — copie extinsă a motorului.
- **Sărbători/date**: `js/sarbatori.js` (baza 2027–2030, Paște, setări) avea propriile
  `_pad2/_daysInMonth/_dateKey/_validDate` care dublează `pad/daysInMonth/dateKey/isValidDateKey`.
  La momentul redactării, helperii de dată fuseseră deja mutați în
  `src/core/domain/dates.js` (și `js/core.js` nu îi mai definește), iar paginile
  încărcau `dist/domain.js`; `js/sarbatori.js` nu mai era referențiat de nicio
  pagină și a fost **șters** după confirmarea echivalenței.
  `workingDays` stă în `src/core/domain/holidays.js` (era în `sarbatori.js`), deși un
  comentariu vechi din `exploatare.js` spune că a fost mutat în core.
- **Harness-ul** nu importă nimic: încarcă pagina în jsdom cu toate scripturile inline,
  în ordine, apoi adaugă `inject.js`, care citește/scrie **legături lexicale globale**
  (`state`, `genDay`, `MODE`, `SHIFT_NAMES`, ...) — nu doar proprietăți ale `window`.
  Scripturile din harness mai apelează direct funcții globale (`render`, `applyJSON`,
  `getOrg`, ...) și `window.eval(...)`. `load.mjs` mai **suprascrie** funcții globale
  (`saveState`, `saveStateSoon`, `flushSave`, iar `inject.js` mai întâi `dbGet`/`dbPut`)
  ca să oprească persistarea; `tests/snapshot.js` suprascrie `window.saveFileWithPicker`.
- **Snapshot-ul** depinde atât de API-ul global, cât și de **markup**: hash-uiește
  `table-head`, `table-body`, `summary`, `legend`, `holiday-list`, `gap-list`,
  `signatures`, modalele deschise, shell-ul capturat la boot (`window.__shellBootHtml`)
  și citește atributul `onchange` al unui `<select>` ca să afle `dk` și `id`.
  De aceea orice schimbare de markup (inclusiv mutarea handlerelor inline în
  `data-action`) schimbă baseline-urile și necesită actualizarea testului.
- **Paginile** au ordini de scripturi aproape identice; `manual-dedl.js` se încarcă
  doar în `dedl.html`. `index.html`/`dispecer.html` au un mic script inline care
  schimbă eticheta din selectorul „Modul”.

## 4. Arhitectura țintă

```
grafic-tura/
├─ index.html / dispecer.html / dedl.html / sarbatori.html / manual.html
│    câte un <script src="dist/<pagina>.js"> (+ ExcelJS CDN pe paginile de aplicație)
├─ css/                         neschimbat
├─ src/
│  ├─ core/
│  │  ├─ state/                 starea aplicației, fără DOM
│  │  │  ├─ store.js            getState/setState, schimbare controlată
│  │  │  ├─ runtime.js          sesiunea de generare (genDay, genStats, genCOCM, genYear...)
│  │  │  ├─ defaults.js         starea implicită generică + compunerea cu modul
│  │  │  ├─ sanitize.js         sanitizare angajați/grafic/pini/versiuni/luni
│  │  │  ├─ migrate.js          migrarea datelor vechi
│  │  │  └─ versions.js         versiuni imutabile (selecție, comparație, publicare)
│  │  ├─ domain/                reguli pure, testabile cu node --test
│  │  │  ├─ dates.js            pad, chei YYYY-MM-DD, luni, săptămâni, zile lucrătoare
│  │  │  ├─ holidays.js         bază + Paște ortodox/catolic + override-uri (provider injectat)
│  │  │  ├─ norms.js            normă = zile lucrătoare × ore/zi, per angajat/calendar
│  │  │  ├─ shifts.js           cataloage de valori, ore, intervale, T4/C3 peste miezul nopții
│  │  │  ├─ rules.js            primitive: max consecutiv, max/săptămână, odihnă, gap
│  │  │  ├─ schedule.js         citire/scriere celule, pini, păstrare/curățare, interval
│  │  │  ├─ stats.js            agregări lună/an, echitate, spread
│  │  │  └─ validation.js       orchestrarea validării cu regulile modului
│  │  ├─ io/                    singurul loc cu efecte de I/O (prin platform)
│  │  │  ├─ storage.js          localStorage + IndexedDB (backup secundar)
│  │  │  ├─ backup.js           export/import JSON, garda între module, fuziune
│  │  │  ├─ excel.js            ExcelJS (CDN), generare workbook
│  │  │  ├─ print.js            temă print, beforeprint/afterprint
│  │  │  └─ files.js            picker/download (File System Access + fallback)
│  │  ├─ ui/                    DOM, fără logică de business
│  │  │  ├─ shell.js            șablon + sloturi MODE.shell
│  │  │  ├─ table.js            tabel, rânduri, selecturi
│  │  │  ├─ summary.js / legend.js
│  │  │  ├─ modals.js           angajat, organizație, ajutor, changelog, versiuni
│  │  │  ├─ handlers.js         event delegation (un singur listener per tip)
│  │  │  ├─ org.js / manual.js  aplicarea organizației, pagina manualului
│  │  │  └─ bootstrap.js        DOMContentLoaded, banere, loadState + render inițial
│  │  └─ platform/              adaptoare subțiri + cusături de test
│  │     ├─ env.js              document/window/confirm/platform, fără logică
│  │     ├─ storage-adapters.js localStorage/IndexedDB injectabile
│  │     └─ test-seams.js       override-uri IO pentru harness (până la etapa 5)
│  ├─ modes/
│  │  ├─ exploatare/
│  │  │  ├─ index.js            compune modul, fără DOM la import
│  │  │  ├─ config.js           id, chei, cuvinte, evenimente, cataloage
│  │  │  ├─ state.js            defaultState/migrateState specifice
│  │  │  ├─ rules.js            alocare, rotații, validare, statistici specifice
│  │  │  └─ ui.js               sloturi shell, tabel, sumar, legendă, Excel
│  │  ├─ dispecer/              idem
│  │  └─ dedl/                  idem; partea comună cu dispecer stă în
│  │                            `src/modes/shared/dispecer-family/` (nu copie)
│  ├─ entries/
│  │  ├─ exploatare.js          entry pentru index.html
│  │  ├─ dispecer.js            entry pentru dispecer.html
│  │  ├─ dedl.js                entry pentru dedl.html
│  │  ├─ sarbatori.js           entry pentru sarbatori.html (fără aplicație/stare)
│  │  └─ manual.js              entry pentru manual.html (doar manuale + shell)
│  │     (+ entry-uri parțiale temporare, ex. domain.js → dist/domain.js)
│  ├─ compat/                   TEMPORAR (etapele 0–4): bridge-ul global explicit
│  │  └─ legacy-globals.js
│  └─ legacy/                   opțional, doar dacă se mută fragmente; altfel js/ și
│                               modes/ rămân referința până la mutarea fiecărei părți
└─ dist/
   ├─ exploatare.js / dispecer.js / dedl.js / sarbatori.js / manual.js (final)
   └─ domain.js / validation.js / ... (parțiale, doar în tranziție; se elimină)
```

### 4.1 Reguli de dependență

1. `core/domain` și `core/state` sunt **pure**: fără `document`, `window`,
   `localStorage`, `indexedDB`, `fetch`, fără import din `io/`, `ui/`, `platform/` sau
   `modes/`. Primesc datele necesare ca argumente (ex. lista de sărbători, orele/zi).
   Excepție temporară doar cât timp codul vechi încă citește globals; se elimină la
   mutare.
2. `core/io` folosește `platform` și `domain/state`; nu cunoaște DOM-ul decât prin
   platformă.
3. `core/ui` folosește DOM-ul, dar nu cheamă direct `fetch`/storage; vorbește cu `io/state/domain`.
4. `modes/<mod>` importă `core/domain`, `core/state`, poate primi `ui` prin injecție;
   **nu** apelează funcții la import (regula actuală „modul nu apelează core la încărcare”
   rămâne valabilă). Fără DOM la import.
5. `platform` este singurul loc cu `window`/`document`/`navigator` în implementările
   de bază; oferă adaptoare injectabile pentru jsdom și viitorul harness.
6. În forma finală, fiecare `src/entries/<pagina>.js` este singurul loc care compune
   modul + nucleul și pornește aplicația. **Doar bridge-ul** (temporar) scrie nume pe
   `globalThis`. În etapele 0–4 pot exista și entry-uri de domeniu (ex.
   `src/entries/domain.js` → `dist/domain.js`), încărcate înaintea scripturilor legacy
   ca biblioteci care își expun funcțiile prin bridge.
7. Fără dependențe circulare între nucleu și moduri: modul se înregistrează/este
   injectat la entry; nucleul nu importă un mod concret. `APP_MODES`/`MANUALS` rămân
   registre de date, nu bus de funcții.

### 4.2 Contractul modului (despărțit)

Contractul `MODE` actual rămâne compatibil ca nume până la etapa 5, dar în țintă se
desparte în:

- **meta/config**: `id`, `dbKey`, `stateModule`, chei de storage, cuvinte UI, cataloage
  de ture (`SHIFT_NAMES`, `SHIFT_HOURS`), ore/zi, indicatori de weekend;
- **state**: `defaultState()`, `migrateState(s)`, sanitizări specifice;
- **domain/rules**: alocare, rotații, validări (`validatePin`, `canChangeShift`,
  `validateShiftChange`, `afterShiftChange`), statistici specifice;
- **ui**: sloturile de shell, tabel/sumar/legendă/carduri, formulare și citirea lor;
- **io**: garda la import (`looksForeign`), coloane/format Excel, mesaje de fișier.

Pornirea se face explicit: entry-ul importă modul, creează contextul cu starea și
adaptoarele, înregistrează modulul, apoi boot-ează UI-ul. `MODE` poate rămâne o
fațadă temporară, asamblată din părțile de mai sus, cât timp harness-ul o citește
(`MODE.validatePin`, `MODE.afterLoad`, `MODE.syncConfigUI` etc.).

### 4.3 Build și încărcare

- `build.mjs` (deja existent, netrackat la momentul analizei) citește `src/entries/*.js`
  și produce `dist/<nume>.js` cu `--bundle --format=iife --target=es2020 --charset=utf8`,
  fără API-ul Node al esbuild (spawnSync cu `stdio: 'inherit'`, din cauza restricțiilor
  pe pipe-uri din medii Windows).
- **Tranziție (etapele 1–4)**: fiecare bucată migrată devine un bundle IIFE parțial
  (ex. `dist/domain.js`, `dist/validation.js`), încărcat cu `<script>` clasic înaintea
  scripturilor legacy care o consumă; funcțiile sunt expuse temporar pe `globalThis`
  prin bridge. Un bundle parțial nu conține reguli duplicate — codul mutat se șterge
  din scripturile legacy în aceeași schimbare. Ordinea din pagină trebuie păstrată
  (ex. `dist/domain.js` înaintea lui `js/versions.js` și `js/core.js`).
  Exemplul curent: `src/entries/domain.js` expune `Object.assign(globalThis, api)` și
  `globalThis.GT`; la maturizare, expunerea se mută într-o allowlist unică.
- **Forma finală (etapa 5)**: fiecare pagină încarcă un singur bundle:
  `<script src="dist/exploatare.js"></script>` etc.; bundle-urile parțiale și
  scripturile legacy din `js/`/`modes/` dispar. Eticheta manualului specifică paginii
  rămâne în entry, nu în HTML.
- `dist/` se comite; build-ul trebuie să fie determinist (aceeași intrare → aceiași
  octeți) și fără timestamp-uri. Minificarea nu este necesară; dacă se activează, se
  face după ce testele sunt verzi și se păstrează sursele.
- ExcelJS rămâne încărcat din CDN, cu `defer`, ca acum; restul aplicației nu are
  nevoie de rețea.

## 5. Strategia de compatibilitate (bridge și teste)

Bridge-ul este **reexport**, nu a doua implementare. El nu conține reguli și nu poate
fi folosit ca „cotă” de rezervă: orice mutare de cod șterge implementarea veche în
aceeași schimbare. Numele exacte care trebuie expuse sunt în
[`LEGACY_GLOBAL_SURFACE.md`](./LEGACY_GLOBAL_SURFACE.md).

### 5.1 Ce trebuie expus și cum

1. **Funcții și constante** (`render`, `startGeneration`, `getEmployeeStats`,
   `MODE`, `SHIFT_NAMES`, `workingDays`, ...): proprietăți pe `globalThis`/`window`
   (pentru handlere inline și pentru `w.eval`/`w.startGeneration()` din harness).
   În scripturile clasice, funcțiile erau și ele proprietăți ale `window`; const/let
   erau legături lexicale globale. Proprietatea pe `window` acoperă ambele căi, cu
   condiția ca citirile necalificate să nu fie captate la import.
2. **Valori mutabile** (`state`, `genDay`, `genStats`, `genCOCM`, `genYear`, `genMonth`,
   `genDim`, `stateLoadCorrupted`, `summaryCardsOpen`, `summaryTableOpen`,
   `summaryYearOpen`, `legendOpen`, `modalEmpId`, `versionsSkipAuto`, ...): **accesori**
   `Object.defineProperty(globalThis, nume, { get, set, configurable: true })` care
   citesc/scriu în store-ul real. `tests/snapshot.js` face `genCOCM = {}`, `genDay = 0`,
   `genStats = null`, `state.employees = ...`, iar `inject.js` face `genDay = 0` etc.;
   o simplă copie a valorii pe `window` ar rupe tăcut sincronizarea. De asemenea,
   `core.js` însuși reatribuie `state` (la `initStateFromDB` și la importul de backup),
   deci store-ul trebuie să ofere `get/set`, nu doar un obiect.
3. **Puncte de override pentru teste**: `load.mjs` suprascrie `saveState`, `saveStateSoon`,
   `flushSave`; `inject.js` suprascrie `dbGet`/`dbPut`; `tests/snapshot.js` suprascrie
   `window.saveFileWithPicker`. Într-un bundle IIFE, apelurile interne ar ocoli aceste
   suprascrieri. Până la etapa 5, apelurile interne către aceste funcții trec printr-un
   **seam** care apelează `globalThis.<nume>` dacă acesta diferă de implementarea
   proprie (wrapper), altfel implementarea proprie. În etapa 5, harness-ul primește
   opțiuni oficiale de injectare (ex. `loadApp(mode, { persistence: false, io: ... })`),
   iar seam-ul dispare.
4. **`window.confirm`**: rămâne citit din `globalThis.confirm` la momentul apelului
   (harness-ul îl suprascrie). `platform/env.js` oferă `confirm()`; nu capturăm referința
   la import.
5. **Manifestul de shell**: `window.__shellBootHtml` se setează exact în același punct
   (imediat după `buildShell()`, înainte de orice randare/status/popup), pentru că
   intrarea lui în hash-ul `shell` este contractuală. Se poate muta într-o API de test
   doar la etapa 5, odată cu `tests/snapshot.js` și harness-ul.
6. **Per pagină**: constantele care au același nume dar valori diferite între module
   (`SHIFT_NAMES`, `SHIFT_HOURS`, `NORM_H_PER_DAY`, `STORAGE_KEY`, ...) rămân per bundle
   de pagină. Nu se construiește un bundle unic pentru toate modulele care ar suprascrie
   un singur global.

### 5.2 Forma bridge-ului

```js
// src/compat/legacy-globals.js (schiță, nu cod final)
// Listă EXPLICITĂ (allowlist), nu enumerare automată a modulului.
export function installLegacyGlobals({ functions, accessors }) {
  for (const [name, fn] of Object.entries(functions)) {
    Object.defineProperty(globalThis, name, { value: fn, configurable: true, writable: true });
  }
  for (const [name, { get, set }] of Object.entries(accessors)) {
    Object.defineProperty(globalThis, name, { get, set, configurable: true });
  }
}
```

- Fiecare nume din allowlist are un **stadiu de eliminare** (vezi 5.4). Un test unitar
  sau de tip lint poate compara `Object.keys(window)`/valorile din manifest cu lista
  documentată, ca să prindă expunerile accidentale.
- Bridge-ul nu se importă în modulele de business. Doar entry-ul îl instalează la boot
  și (opțional) îl demontează în teste.
- `tests/snapshot.js` rulează fără modificări în etapele 0–3. Handler-ele inline își
  găsesc funcțiile pe `window`. În etapa 4 se migrează handlerele și se actualizează
  testul; în etapa 5 se mută harness-ul pe API-ul deliberat al aplicației.

### 5.3 Ce se elimină și când

| Etapă | Se elimină | Rămâne temporar |
|---|---|---|
| 0 | build-ul (`build.mjs`, `src/entries/`), primul bundle parțial încărcat din HTML; nu se schimbă încă scripturile legacy | tot bridge-ul, inclusiv toate numele din inventar |
| 1 | helperii de date/sărbători/normă duplicați în `core/sarbatori/mode`; `_pad2`, `_daysInMonth`, `_dateKey`, `_validDate`, `_workingDaysFor`; `js/sarbatori.js` după ce nu mai e referențiat de nicio pagină | nume globale (bridge) pentru harness/snapshot/handlere |
| 2 | `validatePin`/regulile duplicate între `dispecer` și `dedl`, copiile de date din ele, `expectedHours/expectedHoursFor` duplicate | `MODE.validatePin` rămâne fațadă; nume globale din bridge |
| 3 | globals `state`, `gen*` în codul intern (devine store + runtime); `defaultState`/`migrateState` generice duplicate | bridge-ul cu accesori; `window.__shellBootHtml` |
| 4 | toate atributele inline `onclick/onchange/onkeydown` și numele de handler din bridge; `window.confirm` inline, scripturile inline din HTML | nume necesare exclusiv testului (`state`, `gen*`, funcții apelate de snapshot/inject), până la 5 |
| 5 | `js/` și `modes/` legacy (după ce tot codul e în `src/`), `src/legacy/`, `src/compat/legacy-globals.js`; `window.__shellBootHtml` mutat în API de test; seam-urile de override și override-urile din harness | o API publică deliberată și minimă (dacă testele o cer), documentată |

## 6. Etape

Regula generală pentru toate etapele: **o singură schimbare de semnificație pe rând**.
O etapă care mută logica nu schimbă în același timp markup-ul, cheile de storage sau
mesajele utilizatorului. După fiecare etapă se rulează suita completă din §7.

### Etapa 0 — Build, entry-uri, bridge (fără schimbare de comportament)

**Obiectiv:** infrastructura de build și convenția de expunere temporară (bridge), fără
schimbarea comportamentului: `src/…` → bundle IIFE în `dist/`, încărcat ca script clasic,
cu exact aceleași nume globale de care depind handlerele inline și harness-ul.

**Muncă:**

1. Finalizează `build.mjs` (deja existent) cu intrarea `src/entries/*.js` → `dist/<nume>.js`
   (IIFE, ES2020, charset utf8) și păstrează `package.json`/`package-lock.json` comise.
2. Stabilește convenția de bundle parțial: un entry de domeniu importă modulele ES pure
   și expune prin bridge numele de care au nevoie scripturile legacy/harness-ul.
   Primul exemplu este `src/entries/domain.js` → `dist/domain.js` (deja în lucru).
3. Creează/centralizează bridge-ul: allowlist explicit din
   `LEGACY_GLOBAL_SURFACE.md`, accesori pentru valorile mutabile și seam pentru funcțiile
   suprascrise de harness. Expunerea ad-hoc `Object.assign(globalThis, api)` din entry-uri
   este acceptabilă temporar, dar trebuie inventariată și mutată în allowlist.
4. Paginile încarcă bundle-urile parțiale înaintea scripturilor legacy care le consumă
   (ordinea: logo → modes-registry → manual-* → `modes/<mod>` → shell →
   `dist/domain.js` → versions → core). Nu se trece încă la un singur bundle per pagină.
5. Verifică `file://` (deschidere directă în Chrome/Edge) și `http://`; verifică
   `window.__shellBootHtml` înainte/după.

**Criterii de acceptare:**

- `npm run build` trece; fiecare entry din `src/entries/` are un bundle în `dist/`;
  build determinist (două rulări consecutive dau aceiași octeți).
- Paginile care încarcă bundle-uri parțiale le încarcă înaintea consumatorilor lor;
  nu există `<script type="module">`.
- `node probe.mjs` verde; `matrix.mjs`, `matrix.mjs --dispecer`, `year.mjs` (ambele),
  `audit-disp.mjs`, `norma.mjs`, `check-7.mjs` verzi.
- Toate `verify-*.mjs` verzi; `make-baseline.mjs --verify` → 0 diferențe, inclusiv
  hash-ul `shell` și hash-urile Excel.
- Nu există două implementări ale aceleiași funcții (codul mutat se șterge din
  scripturile legacy în aceeași schimbare); sursa `<nume>.js` legacy rămasă este
  referință pentru părțile nemigrate, nu o copie a celei din `src/`.
- `dist/` este urmărit de git (`git ls-files dist`) și nu este exclus de `.gitignore`.

### Etapa 1 — Calendar, date, sărbători, normă

**Obiectiv:** o singură implementare pentru date/calendar/sărbători/normă, pură și
testabilă independent de DOM.

**Muncă:**

- Extrage din `core.js` și `sarbatori.js` în `src/core/domain/dates.js` și
  `holidays.js`: `pad`, `daysInMonth`, `dateKey`, `monthKey`, `isValidDateKey`,
  `getMonthName`, baza `HOLIDAYS_DB` 2027–2030, calculul Paștelui ortodox/catolic,
  `getBaseHolidays`, `getLegalHolidays`, `getLegalHolidaysFor`, `workingDays`,
  `workingDaysFor`, `_applyOverrides`, cache-ul de sărbători. Șterge copiile `_pad2`,
  `_daysInMonth`, `_dateKey`, `_validDate`, `_workingDaysFor`.
- Șterge `js/sarbatori.js` după ce toate paginile folosesc bundle-ul de domeniu și
  harness-ul e verde (la momentul analizei fișierul nu mai era încărcat de nicio pagină,
  deci era o a doua sursă, moartă, a aceleiași logici).
- Separă citirea setărilor din localStorage (rămâne în `io/` sau în platform, cu cheia
  `graficTura_sarbatori` și invalidarea cache-ului păstrată exact) de calculul pur:
  `holidays.js` primește setările printr-un provider; paginile `sarbatori.html` și
  aplicația folosesc același provider.
- Mută norma în `norms.js`: `expectedHours`/`expectedHoursFor` pentru cele trei module
  devin o singură funcție cu parametrul „ore/zi” și calendarul angajatului; modulo
  păstrează doar configurația (`NORM_H_PER_DAY`, `leaveHoursPerDay`) și eventualele
  particularități.
- Mută în `dates.js`/`shifts.js` matematica de graniță de lună/săptămână
  (`absDay`, normalizarea zilelor ≤ 0 ale săptămânii, `t4SplitAdjust`, `t1NightAdjust`,
  `nextDateKeyOf`/`prevDateKeyOf`, `weekCount`), cu teste unitare.
- Adaugă `tests/unit/` (`npm run test:unit`, care rulează `scripts/run-unit-tests.mjs`) pentru:
  Paște ortodox/catolic pe ani cunoscuți, baza 2027–2030 vs. calcul, weekend-uri,
  override-uri (dezactivare + custom + redenumire), `workingDays` pe ambele calendare,
  granițe de lună/an, serii săptămânale.

**Criterii de acceptare:**

- Nu mai există decât o implementare a fiecărei funcții de date/sărbători/normă;
  `js/sarbatori.js` a fost șters (sau nu mai e sursă de adevăr) și nu mai are helperii
  duplicați.
- `tests/unit` verde; hash-ul `d-holidays-2027` și bază 2027–2030 neschimbate.
- Baseline-urile identice; `verify-manual.mjs`, `verify-dedl.mjs`, `verify-state.mjs`
  verzi; `probe`, `matrix`, `year`, `audit`, `norma` verzi.
- `holidays.js` nu importă `localStorage`/`document`; se poate testa în Node fără DOM.

### Etapa 2 — Validare (reguli)

**Obiectiv:** validarea este decisă în funcții pure, parametrizate de mod, fără copii
și fără citire directă din DOM.

**Muncă:**

- Punctul de plecare existent: `src/core/domain/validation.js` (sanitizarea angajaților/
  graficului/pinilor/versiunilor, parametrizată prin `deps`) și testele din
  `tests/unit/validation.test.mjs`; trebuie integrate în `core.js`/`versions.js` și
  eliminate funcțiile vechi, nu lăsate în paralel.
- Extrage primitivele comune în `src/core/domain/rules.js`: zile lucrate, serii
  consecutive, cap săptămânal, rest între ture, gap T2→T1/T1A, verificări de capacitate,
  blocuri. Parametri: valoarea funcției `isWorked`, turele/span-urile, limitele.
- Mută în `src/modes/<mod>/rules.js` regulile specifice: `validatePin`,
  `canChangeShift`, `validateShiftChange` din moduri. `exploatare` păstrează regulile
  ei (5 zile/săptămână, gap T2→T1/T1A, `forced8`, weekend), `dispecer`/`dedl` partea
  lor comună în `src/modes/shared/dispecer-family/`, cu diferențele DEDL configurate
  (consemn, T4, zile speciale), nu copiate.
- Elimină copiile de calcul de dată din `validatePin` (`shiftDate`, `prevOf`, etc.) și
  folosește `dates.js`; `validatePin` din Exploatare nu mai citește direct inputurile
  `cfg-*`: primește configurația curentă printr-un provider (UI-ul îl pregătește din
  DOM), păstrând comportamentul de dinainte (validare pe valorile curente).
- Păstrează **exact** textele mesajelor (harness-ul verifică `/T2 ieri/`, `/configurat 2/`,
  `/slotul T2/`, `/odihnă/`, `/blocul ar ajunge/`, `/serie de 5/`, `/Forțat 8h/` etc.).

**Criterii de acceptare:**

- `verify-pins.mjs`, `verify-dedl.mjs`, `verify-semesters.mjs`, `verify-state.mjs` verzi;
  baseline-uri identice; `matrix`, `year`, `audit-disp`, `check-7` verzi.
- Teste unitare pentru fiecare primitivă (inclusiv granițe de lună și valori invalide)
  și pentru fiecare regulă de mod.
- Nu există regulă de business duplicată între `modes/dispecer` și `modes/dedl`;
  diferențele sunt exclusiv date/configurații documentate.

### Etapa 3 — Stare și persistență

**Obiectiv:** starea are un singur proprietar, mutațiile sunt controlate, iar storage-ul
este izolat în `io`/`platform`.

**Muncă:**

- `src/core/state/store.js`: `getState()`, `setState(next)`, eventual abonare; elimină
  reatribuirile directe `state = ...` din cod; bridge-ul expune accesori către store.
- `runtime.js`: sesiunea de generare (`genDay`, `genStats`, `genCOCM`, `genYear`,
  `genMonth`, `genDim`) cu funcții de citire/scriere în loc de `let`-uri globale
  partajate între core și moduri; modurile primesc/returnează contextul de generare.
- `defaults.js`: starea implicită generică; fiecare mod își păstrează
  `defaultState()/migrateState(s)` specifice în `src/modes/<mod>/state.js`, dar partea
  comună (schedule, preservedCOCM, gen*, currentYear/Month, org) este o singură dată.
- `sanitize.js`/`migrate.js`: mută `sanitizeEmployees`, `sanitizeSchedule`,
  `sanitizePinned`, `sanitizeGeneratedMonths`, `adoptState`, migrările de versiuni din
  `versions.js`; păstrează regulile (id-uri pozitive, valori de tură valide,
  backup `_corrupt_backup`, 3 căi de pornire).
- `io/storage.js` + `platform`: localStorage principal, IndexedDB backup secundar,
  fallback-uri; cheile și serializarea rămân **identice**; `saveStateSoon`/`flushSave`
  păstrează timing-ul testat (inclusiv pagina ascunsă / `pagehide`).
- `applyJSON`/import: separă parsarea/fuziunea de UI; păstrează detecția
  month/full/legacy, confirmările și mesajele.

**Criterii de acceptare:**

- `verify-state.mjs` 26/26; `verify-import-fix.mjs` 11/11 (până la verificările de
  markup care se schimbă intenționat doar în etapa 4); `verify-org.mjs` 16/16;
  `verify-quality.mjs` (inclusiv salvare amânată) verde; `verify-dedl.mjs` verde.
- Hash-urile `actions.exportFull`, `actions.exportMonth`, `actions.importFull`,
  `actions.importMonth` și `shell` din baseline identice.
- `state` nu mai apare ca `let` global partajat; gen* nu se mai scriu din moduri direct;
  bridge-ul le expune prin accesori până la etapa 5.

### Etapa 4 — IO/UI și handlere inline

**Obiectiv:** UI-ul nu mai depinde de nume globale; IO-ul trece prin platformă; toate
handlerele inline devin event delegation.

**Muncă:**

- Mută `shell.js`, renderul de tabel/sumar/legendă/carduri, modalele, ajutorul,
  changelog-ul, versiunile, organizația în `src/core/ui/`; fiecare mod dă doar
  fragmentele lui (`ui.js`). `manual.js`/`sarbatori.js` intră și ele în această separare.
- Șabloanele nu mai conțin `onclick/onchange/onkeydown`: se folosesc `data-action`,
  `data-emp-id`, `data-dk`, `data-key` etc.; un `handlers.js` cu delegație pe `document`
  tratează click/change/keydown. Păstrează accesibilitatea actuală (role=dialog,
  Escape, Enter/Space pe numele angajatului, `tabindex`, `aria-label`) și sanitizarea
  (id-uri numerice; nimic din date nu ajunge în cod executabil).
- Mute handler-ele din: shell (`switchApp`, `openOrgModal`, `toggleDarkMode`,
  `prevMonth/nextMonth/render`, modale, toolbar, export/import, ajutor, changelog),
  tabel (`onShiftChange`), rând secundar DEDL (`onConsemnChange`), numele angajatului
  (`openEditModal` + tastatură), checkbox-urile organizației (`orgFieldToggled`),
  butoanele de mod (`startGeneration`, `generateSixMonths`, `prevDay`,
  `generateNextDay`, `generateAll`, `clearSchedule`, `openAddEmployeeModal`,
  `analyzeModes`, echipaje/pini), modalul de versiuni, pagina `sarbatori.html`
  (`backToApp`, `holidayYearChanged`, `saveHolidayPage`, `resetHolidayYear`, `addHoliday`
  + cele generate) și pagina manualului (`showManualMode`, `toggleManualChapter`,
  `showManualTab`).
- IO: fișiere (picker/download), print, Excel, organizația, setările de sărbători;
  păstrează comportamentul pe `file://` (fără `fetch`), fallback-urile de descărcare și
  mesajele.
- **Actualizări de test, strict necesare:**
  - `tests/snapshot.js`: verificarea celulei care parsează atributul `onchange` se
    înlocuiește cu setarea valorii + `dispatchEvent(new Event('change', { bubbles: true }))`;
    la fel pentru rândul secundar (`onConsemnChange`). Handler-ele directe rămân până
    la etapa 5, dacă snapshot-ul le mai folosește.
  - `verify-import-fix.mjs`: verificarea „onchange folosește id numeric” se înlocuiește
    cu verificarea că nu există atribute inline `on*` și că `data-emp-id` este numeric;
    verificarea de hover/XSS rămâne.
  - `verify-quality.mjs`: confirmă că Enter/Space și Escape funcționează prin delegație.
  - Baseline-urile **se regenerează o singură dată**, după ce toate testele funcționale
    sunt verzi, și se verifică diffs-urile: trebuie să apară doar chei de markup
    (`shell`, tabele, modale) — nu `sched`/`actions`/Excel. Orice altă diferență este
    un bug, nu se acceptă.
- După migrare, scoate din bridge toate numele de handler; rămân doar cele necesare
  testelor până la etapa 5.

**Criterii de acceptare:**

- `grep -R "onclick=\|onchange=\|onkeydown="` pe HTML și pe sursele de UI → 0 rezultate
  (în afară de comentarii/documentație).
- Toate testele din §7 verzi, cu baseline-urile noi (`make-baseline --verify` → 0);
  `verify-quality` (Escape/Enter), `verify-pins`, `verify-dedl`, `verify-semesters`,
  `verify-import-fix`, `verify-org` verzi.
- Testare manuală pe `file://` și pe `http://`: generare, schimbare celulă, CO pe
  interval, adăugare/editare/ștergere angajat, organizație, versiuni (salvare,
  comparare, publicare, restaurare), ajutor/manual, setări sărbători, print, export
  JSON/Excel.
- Bridge-ul nu mai expune numele de handler; lista din
  `LEGACY_GLOBAL_SURFACE.md` se actualizează la finalul etapei.

### Etapa 5 — Build final, curățare harness și documentație

**Obiectiv:** eliminarea completă a schelei temporare; documentația și harness-ul
reflectă arhitectura finală.

**Muncă:**

- Șterge `js/` și `modes/` (sursele legacy rămase), `src/legacy/`, bundle-urile parțiale
  din `dist/` și scripturile inline din pagini; reduci `src/compat/legacy-globals.js` la
  zero sau la o API deliberată, minusculă, documentată. Paginile încarcă un singur
  bundle fiecare.
- Actualizează harness-ul:
  - `inject.js` nu mai citește/scrie legături globale necalificate: folosește API-ul
    aplicației expus explicit (de ex. un singur obiect `window.<API>`), cu metodele
    actuale din `__h` (`reset`, `generate`, `state`, `appStats`, `workingDays`,
    `validatePin`, `shellBootHtml`, ...); `loadApp` poate expune opțiuni oficiale
    pentru persistare/IO în loc de suprascrieri.
  - `lib/load.mjs`: încărcare fără override-uri de funcții globale; păstrează
    compatibilitatea cu `GRAFIC_DIR`, cache-ul ExcelJS și erorile jsdom.
  - `tests/snapshot.js`: trece pe API (funcții/test helpers), nu pe nume globale și nu
    pe `window.__shellBootHtml`; păstrează hash-urile și cheile baseline.
  - `make-baseline.mjs`: trece pe API dacă e nevoie; baseline-urile finale comise.
- Actualizează `CLAUDE.md`, `README.md`, `../tools/harness/README.md` și acest plan:
  arhitectura `src/`/`dist/`, comanda `npm run build`, regula „Node doar dev”, `dist/`
  comis, convenția `data-action`/event delegation, cum se adaugă un mod, ce nume
  globale mai există (dacă există). Șterge referințele la vechile fișiere `js/`/`modes/`
  sau le înlocuiește cu locațiile noi.
- Verifică publicarea GitHub Pages: `dist/` în repo, căi relative, cache; după push,
  `check-deploy.mjs` / `poll-site.mjs` (fără a face push în acest refactor).

**Criterii de acceptare:**

- `grep` pe `window`/`globalThis` în `src/` arată doar `platform/`, entry-urile și
  (dacă mai există) API-ul public documentat; niciun `legacy` rămas.
- Suita completă din §7 este verde; `make-baseline.mjs --verify` → 0; toate
  baseline-urile noi comise.
- Aplicația pornește din `file://` și de pe GitHub Pages; ExcelJS din CDN funcționează
  când există rețea.
- `npm run build` curat, fără fișiere generate în `src/`; `git status` curat după commit.
- Documentația nu mai descrie „fără build step” și nimic nu mai încarcă scripturi din
  `js/`/`modes/`.

## 7. Verificare (aceeași listă la fiecare etapă)

```powershell
cd C:\Users\OMFG\Documents\PJ\grafic-tura
npm run build
cd ..\tools\harness
node probe.mjs
node matrix.mjs
node matrix.mjs --dispecer
node year.mjs --dispecer 7
node year.mjs --exploatare 5 --mode=rotation5
node audit-disp.mjs 7
node norma.mjs
node check-7.mjs
node verify-state.mjs
node verify-manual.mjs
node verify-shell-stability.mjs
node verify-pins.mjs
node verify-semesters.mjs
node verify-import-fix.mjs
node verify-dedl.mjs
node verify-org.mjs
node verify-quality.mjs
node make-baseline.mjs --verify
```

În plus, după fiecare etapă: deschidere directă `file:///.../grafic-tura/index.html`
(fără server) și verificarea că nu apar erori în consolă (cu excepția avertizărilor
cunoscute de storage pe `file://`), respectiv `http://` pentru testarea completă.

## 8. Riscuri și prevenție

| Risc | De ce e real | Prevenție |
|---|---|---|
| **Sursă duală** (veche + nouă) | Două implementări ale aceleiași reguli diverg în timpul migrării; baseline-urile pot rămâne verzi pe vechea sursă. | O regulă este mutată și vechea copie ștearsă în aceeași schimbare; bridge-ul doar reexportă. Grep de nume duplicate + test unitar/comparație la fiecare etapă. |
| **Teste dependente de globale / lexicale** | `inject.js` și snapshot citesc nume din scope-ul global și suprascriu funcții; un bundle IIFE le ascunde. | Bridge explicit cu accesori pentru mutabile și wrapper pentru funcțiile suprascrise; testarea suitei complete la fiecare pas; `__shellBootHtml` setat în același punct. |
| **Snapshot rupt de event delegation** | Testul citește atributul `onchange` și hash-uiește markup-ul; `verify-import-fix` verifică `onchange`; baseline-urile includ shell-ul și modalele. | Schimbările de markup doar la etapa 4; actualizează testele de handler odată cu delegarea; regenerează baseline-urile o singură dată, după testele funcționale, și verifică diff-urile așteptate. |
| **Duplicarea `sarbatori.js` / a helperilor de date** | Deja există `_pad2/_dateKey/...` în `sarbatori.js` și `pad/dateKey/...` în `core.js`; `workingDays` e în fișierul greșit față de comentarii; bază + Paște + setări sunt ușor de copiat. | Etapa 1 mută totul în `domain/dates.js` + `holidays.js`, șterge copiile, păstrează baza 2027–2030 și hash-ul `d-holidays-2027`; test unitar de echivalență bază vs. calcul. |
| **Duplicarea motorului Dispecer/DEDL** | 47 nume comune, 937/1273 linii comune; o corectură în Dispecer trebuie făcută în două locuri, iar diferențele DEDL se pierd. | Etapa 2 extrage familia comună cu configurație pentru DEDL (consemn, T4, zile speciale), nu copiază; păstrează mesajele și testele `verify-dedl`/`check-7`/`audit-disp`. |
| **Globale mutabile nesincronizate** | `core.js` reatribuie `state`; modurile scriu `genDay`, `genStats`, `genCOCM`, `genYear`; snapshot/inject le scriu ele însele. Exporturile ES nu partajează asignări între module. | Store + runtime cu `get/set`; bridge cu getter/setter; interzice importul de `let` reatribuit; testează `reset`-urile din snapshot și `loadApp({storage})`. |
| **Cicluri de import / ordinea de boot** | Nucleul folosește `MODE`, `state`, constantele modului; modul folosește funcții din nucleu. ESM evaluează importurile înaintea corpului entry-ului. | Entry injectează modulul/contextul; nucleul nu importă modul concret; fără apeluri din nucleu la nivelul modulului; testarea jsdom și `file://` după fiecare etapă. |
| **`file://` și fără server** | Modulele ES native nu merg pe `file://`; `fetch` local eșuează; localStorage/IndexedDB pot fi blocate de browser. | Doar IIFE; fără fetch pentru resursele aplicației; căi relative; verificarea explicită a pornirii pe `file://`; păstrarea bannerelor existente de storage corupt. |
| **GitHub Pages** | Deploy direct din `main`, fără build; `*.json` din `.gitignore` ar putea exclude `package.json`/baseline-uri; Jekyll ignoră `_`. | `dist/` comis; `package.json`/`package-lock.json`/baseline-uri deja exceptate; fișiere fără `_`; verificare cu `git check-ignore` și `check-deploy`. |
| **Override-uri de IO din harness** | `load.mjs`/`inject.js`/snapshot suprascriu `saveState`, `saveStateSoon`, `flushSave`, `dbGet`, `dbPut`, `saveFileWithPicker`; în bundle apelurile interne le ocolesc → scrieri nedorite sau pierderea stării în teste. | Seam temporar care apelează `globalThis.<name>` dacă e suprascris; în etapa 5 harness-ul trece pe injectare oficială și seam-ul dispare. |
| **Regenerarea prematură a baseline-urilor** | Ascunde regresii reale. | Interzisă în etapele 0–3; în etapa 4 doar după suita funcțională verde; verificarea diffs-urilor (nu `sched`, `actions`, Excel). |
| **API-ul harness-ului extern** | Harness-ul nu e în repo și e folosit din afara aplicației; schimbările bruște îl sparg. | Contractul actual rămâne stabil până la etapa 5; capitulul de migrare a harness-ului se face doar atunci, cu toate scripturile verzi; `GRAFIC_DIR` păstrat. |
| **Performanță / cache** | `_statsCache` și cache-ul de sărbători depind de momentul invalidării; verificările de performanță din `verify-quality` (render ~ms). | Mută cache-urile împreună cu invalidarea lor; păstrează testul de render; măsoară după fiecare extragere. |
| **Compatibilitatea datelor** | Cheile de storage, forma JSON, migrările și `state.module` sunt contract cu utilizatorii; importurile vechi trebuie să meargă. | Nu schimba chei/forma; păstrează 3 căile de pornire și backup-ul `_corrupt_backup`; `verify-state`, `verify-import-fix`, hash-urile export/import din baseline. |
| **Expuneri globale accidentale** | Un import uitat sau un script inline rămas poate depinde în tăcere de un global. | Bridge doar cu allowlist; test/lint care compară suprafața globală cu manifestul; grep la fiecare etapă; ștergerea numelor din bridge odată cu handler-ele. |

## 9. Ordine, dependențe, decizii deschise

- Ordinea recomandată este strict 0 → 1 → 2 → 3 → 4 → 5. Etapele 1–2 pot fi
  pregătite în paralel pe hârtie, dar **nu** se mergează înainte de a fi verzi ambele
  pe aceeași bază de cod; etapa 2 depinde de primitivele din etapa 1, iar etapa 4
  depinde de separarea stării/IO din etapa 3.
- Abordarea deja începută și recomandată: migrare incrementală prin bundle-uri parțiale
  (domenii întâi), încărcate înaintea scripturilor legacy care le consumă, cu expunere
  temporară pe `globalThis`. Nu se face o conversie „big bang” a tuturor fișierelor:
  aceasta ar risca cicluri `core ↔ mode` și sincronizarea `state`/`gen*` dintr-o
  singură schimbare. Singura condiție: fiecare bucată mutată se șterge din sursa
  legacy în același pas, ca să nu apară sursă duală.
- Decizie de confirmat la etapa 5: numele și forma API-ului public de test (un singur
  obiect, ex. `window.GraficTura`), folosit de harness și snapshot. Orice alt nume
  global rămas trebuie justificat în `LEGACY_GLOBAL_SURFACE.md`.
- Nu se schimbă în acest refactor: regulile de business, textele mesajelor, cheile de
  storage, structura JSON exportată, versiunile independente ale modulelor,
  `COMMIT_COUNT`/hook-urile, tema print, ExcelJS din CDN, numărul de chei din baseline.
