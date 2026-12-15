# Suprafața globală legacy — inventar pentru refactor

Referință pentru `REFACTOR_PLAN.md`. Descrie ce nume globale, handlere inline și
legături de scope folosește aplicația astăzi, ca să știm exact ce trebuie păstrat
temporar de bridge și ce se poate elimina.

Analiză făcută la **2026-12-15**, pe fișierele din `grafic-tura/` și din
`../tools/harness/`. Numerele și chiar uneltele din proiect pot avansa în timpul
migrării; numele și dependențele sunt partea stabilă a inventarului.

> **Notă de stare:** toate fișierele legacy `js/*.js` și `modes/*.js` au fost migrate în `src/`
> (`core/domain`, `core/state`, `core/platform`, `core/ui`, `pages`, `modes`, `manuals`) și
> `js/`/`modes/` nu mai există; vezi `docs/REFACTOR_PLAN.md`. Handlerele inline au dispărut, iar
> fiecare pagină încarcă un singur bundle (`dist/app-*.js` + `dist/sarbatori.js`); bridge-urile
> temporare sunt acum în `src/compat/*`. Secțiunile de mai jos rămân inventarul istoric al
> suprafeței legacy și lista numelor care trebuie păstrate temporar până la curățarea finală.

## 0. Stare la redactare (tranziție deja începută)

- `src/core/domain/dates.js`, `holidays.js`, `validation.js` există;
  `src/compat/domain.js` expune funcțiile prin `Object.assign(globalThis, api)` și
  `globalThis.GT`. Bundle-urile de pagină importă bridge-urile înainte de nucleu.
- `js/core.js` nu mai definește `pad`, `daysInMonth`, `dateKey`, `monthKey`,
  `isValidDateKey`, `getMonthName`; acestea vin acum din `dist/domain.js` ca globale.
- `js/sarbatori.js` **a fost șters** după ce toate paginile au trecut pe `dist/domain.js`
  și testele de echivalență au trecut; logica trăiește doar în `src/core/domain/holidays.js`.
- `tests/unit/calendar.test.mjs`, `tests/unit/validation.test.mjs`, `tests/unit/state.test.mjs`
  `tests/unit/platform.test.mjs` și `tests/unit/persistence.test.mjs` există.
- `package.json` are `"type": "module"`, `build` (`node build.mjs`), `test:unit`
  (`node scripts/run-unit-tests.mjs`), `test:harness` și `verify`.
- Fiecare pagină încarcă acum un singur bundle clasic; `js/`, `modes/` și bundle-urile parțiale
  (`dist/core.js`, `dist/domain.js` etc.) au fost eliminate.

## 1. Cum se leagă numele astăzi

Scripturile sunt clasice, încărcate în ordine la sfârșitul `<body>`:

```
logo → modes-registry → manual-<mod> → modes/<mod> → shell → (dist/domain.js) → versions → core
```

- Funcțiile declarate cu `function` la nivel top devin proprietăți ale `window`
  (globale reale).
- `const`/`let`/`class` la nivel top **nu** sunt proprietăți ale `window`, dar sunt
  vizibile ca legături lexicale globale pentru orice script clasic care rulează după
  ele, inclusiv pentru `inject.js` și `tests/snapshot.js` rulate cu `eval`/`<script>`.
- Handlerele inline (`onclick="..."`) se execută în scope-ul global: găsesc atât
  proprietățile `window`, cât și legăturile lexicale globale.
- Consecință pentru bundle: un IIFE ascunde tot ce nu e expus explicit. Bridge-ul
  trebuie să pună pe `globalThis`/`window` numele din §2–§5. Pentru valorile mutabile
  (`state`, `genDay`, ...) expunerea simplă a valorii nu e suficientă — vezi §6.
- Fiecare pagină încarcă **un singur mod** (`modes/<mod>.js`). Nume ca `SHIFT_NAMES`,
  `STORAGE_KEY` au valori/forme diferite între module; bridge-ul este per pagină.

## 2. Ce citește harness-ul (`../tools/harness`)

### 2.1 API-ul `window.__h` (din `inject.js`)

`lib/load.mjs` citește ordinea scripturilor din HTML, le inline-uiește, adaugă
`inject.js` înainte de `</body>`, așteaptă `load`, apoi cheamă `h.boot()`.
`inject.js` expune prin `window.__h`:

| Membru | Folosit de / sens |
|---|---|
| `mode`, `version`, `commit` | `probe.mjs`, `verify-*` — identitatea modului/versiunii |
| `constants.{shiftNames, shiftHours, normHPerDay, leaveHoursPerDay, maxConsec, minRest, shiftSpan, slotValues, coverSlots}` | `probe`, `audit-disp`, `verify-manual`, `verify-pins`, `verify-dedl`, `lib/analyze` |
| `state()`, `employees()`, `schedule()`, `config()` | toate scripturile; citesc/modifică starea (obiect viu) |
| `manual()` | `probe`, `verify-manual` — `MANUALS` |
| `storageGet(k)`, `corrupted()` | `verify-state`, `verify-import-fix` |
| `expected(y,m)`, `workingDays(y,m)`, `dateKey`, `daysInMonth` | `probe`, `verify-manual`, `norma`, `verify-semesters` |
| `boot()`, `reset(opts)`, `generate(y,m)`, `generateMonth(y,m)` | toate scenariile; `reset` scrie `state.*`, `gen*`, `pinned`, `generatedMonths`, `extraHours`, `versions`, `afterLoad`, `syncConfigUI` |
| `setConfig(cfg)`, `setSelects(y,m)` | `probe`, `verify-semesters` |
| `setCell`, `setCells`, `setInterval`, `pin` | `verify-pins`, `verify-dedl`, `verify-semesters` |
| `appStats(id,y,m)` | scenarii / echitate |
| `element(id)`, `text(id)` | `probe`, `verify-semesters`, `verify-pins` |
| `validatePin(dk,id,v)` | `verify-pins` |
| `shellBootHtml()` | `probe`, `verify-shell-stability` |
| `loadScript(code)` | `make-baseline.mjs` (încarcă `tests/snapshot.js`) |
| `close()` | toate scripturile |

### 2.2 Legături globale citite direct de `inject.js`

**Citite:** `MODE` (`id`, `afterLoad`, `syncConfigUI`, `expectedHours`,
`validatePin`), `APP_VERSION`, `COMMIT_COUNT`, `SHIFT_NAMES`, `SHIFT_HOURS`,
`NORM_H_PER_DAY` (unde există), `MAX_CONSEC_DAYS`, `MIN_REST_H`, `SHIFT_SPAN`,
`SLOT_VALUES`, `COVER_SLOTS`, `MANUALS`, `state`, `stateLoadCorrupted`,
`workingDays`, `dateKey`, `daysInMonth`, `getEmployeeStats`, `startGeneration`,
`generateAll`, `generateNextDay`, `render`, `updateButtons`, `applyOrgToDOM`,
`closeChangelog`, `closeHelp`.

**Scrise/suprascrise de `inject.js`:** `window.dbGet = async () => null`,
`window.dbPut = async () => {}` (stub IndexedDB); `genCOCM`, `genDay`, `genStats`,
`genYear`, `genMonth`, `genDim` (în `reset`); `state.*` (mutații); `window.__h`.

**Suprascrise de `load.mjs`:** după încărcare, dacă nu e `keepPersistence`,
`window.saveState`, `window.saveStateSoon`, `window.flushSave` devin no-op.
Înainte de executarea scripturilor: `window.confirm`, `window.alert`, `window.print`,
`window.scrollTo` sunt înlocuite; `window.fetch` este un shim care servește fișierele
proiectului relativ și URL-urile http(s) reale; `localStorage` primește valorile din
`opts.storage`.

**Chei localStorage folosite de teste:** `graficTura`, `graficTura_dispecer`,
`graficTura_dispecer_org`, `graficTura_org`, `graficTura_sarbatori`
(+ `_corrupt_backup`).

### 2.3 Scripturile harness (`w.eval`, apeluri directe, suprascrieri)

- `w.eval(...)` folosește: `state`, `genCOCM`, `startGeneration`, `generateAll`,
  `render`, `closeModal`, `ytdTotals`, `MODE.canChangeShift`,
  `MODE.afterShiftChange`, `SHIFT_HOURS`, `state.consemn`, `state.extraHours`.
- `w.<funcție>` / `w.<object>` folosite direct: `render`, `openAddEmployeeModal`,
  `openOrgModal`, `saveOrgSettings`, `getOrg`, `onShiftChange`, `applyJSON`,
  `flushSave`, `confirm`, `localStorage`, `__shellBootHtml`, `__xss`,
  `saveFileWithPicker` (în snapshot), `runSnapshot`, `compareSnapshot`,
  `shellFingerprint`.
- `probe.mjs` verifică existența unor elemente din DOM și absența erorilor în consolă;
  `verify-quality.mjs` verifică `role=dialog`/`aria-modal`, Escape, Enter pe nume,
  salvarea amânată (localStorage după ~500 ms), timpul de `render`.
- `verify-import-fix.mjs` verifică, printre altele, că `onchange` folosește un id
  numeric: `/onShiftChange\('[^']+',\d+,this\)/` pe atributul `onchange` al unui select
  din `#table-body` — **testul depinde de markup-ul inline** și trebuie actualizat la
  etapa 4.
- `verify-org.mjs` folosește `getOrg`, `openOrgModal`, `saveOrgSettings` și citește
  `document.title`, `#org-subtitle`, `#sig-*`.
- `make-baseline.mjs` încarcă `tests/snapshot.js` cu `h.loadScript`, compară cu
  `tests/baseline-<mod>.json` (14 chei pentru Exploatare și Dispecer, 15 pentru DEDL).

## 3. Ce face `tests/snapshot.js`

`runSnapshot()` și `compareSnapshot()` rulează în pagina reală sau în jsdom și
**depind de globals**:

- **citește/scrie:** `state` (angajați, schedule, pinned, generatedMonths, consemn,
  extraHours, versions, finalVersions, lastEmployeeId), `genCOCM`, `genDay`, `genStats`,
  `summaryCardsOpen`, `summaryTableOpen`, `summaryYearOpen`, `legendOpen`, `modalEmpId`,
  `MODE` (id), `window.__shellBootHtml`;
- **apelează:** `saveOrg`, `applyOrgToDOM`, `startGeneration`, `generateAll`,
  `clearSchedule`, `analyzeModes`, `closeAnalyzeModal`, `openOrgModal`, `closeOrgModal`,
  `openAddEmployeeModal`, `closeAddEmployeeModal`, `openEditModal`, `closeModal`,
  `showChangelog`, `closeChangelog`, `openHelp`, `closeHelp`, `onShiftChange`,
  `deleteModalEmployee`, `applyLeaveInterval`, `generateNextDay`, `prevDay`,
  `addEmployee`, `saveModalEmployee`, `exportFullJSON`, `exportMonthJSON`, `applyJSON`,
  `importEmployeesJSON`, `saveOrgSettings`, `getLegalHolidays`, `render`;
- **suprascrie:** `window.confirm`, `URL.createObjectURL`,
  `HTMLAnchorElement.prototype.click`, `window.saveFileWithPicker`;
- **citește markup/atribute:** `innerHTML` pentru `#table-head`, `#table-body`,
  `#summary`, `#table-legend`, `#holiday-list`, `#gap-list`, `#signatures`, modaluri,
  `#analyze-body`, `document.title` + `#org-subtitle`; citește atributul `onchange`
  al celui de-al 6-lea `<select>` din `#table-body` și extrage `dk`/`id` cu regex-ul
  `/onShiftChange\('([^']+)',(\d+),this\)/`;
- **hash-uiește Excel-ul** folosind globalul `ExcelJS` și citește blob-ul prin
  `HTMLAnchorElement.prototype.click`/`URL.createObjectURL`;
- `shellFingerprint()` clonează `window.__shellBootHtml`, șterge `<script>` și unele
  atribute/valori dependente de stare, apoi hash-uiește `innerHTML` (hash-ul `shell` din
  baseline). Scrie `window.__shellHtml` doar pentru diagnostic.

Consecințe: orice schimbare de markup (chiar și mutarea handlerelor inline în
`data-action`) schimbă baseline-urile; testul trebuie actualizat simultan cu etapa 4.
`tests/baseline-*.json` conține cheile de scenarii (`e-*`/`d-*`), `actions`, `shell`
și (`dedl`) `d-holidays-2027`.

## 4. Handlere inline (inventar)

Handlerele se găsesc în trei locuri: markup-ul static al shell-ului, markup-ul generat
de JS și paginile HTML `sarbatori.html`/`manual.html` (plus handlere generate de
`versions.js` și paginile lor).

### 4.1 `js/shell.js` (markup static)

`switchApp`, `openOrgModal`, `toggleDarkMode`, `prevMonth`, `render`, `nextMonth`,
`closeAddEmployeeModal`, `addEmployee`, `importJSON(event)`, `importEmployeesJSON(event)`,
`toggleTbDropdown`, `exportExcel`, `printSchedule`,
`location.href='sarbatori.html'`, `openVersionsModal`, `openHelp`, `showChangelog`,
`closeChangelog`, `closeModal`, `applyLeaveInterval`, `deleteConfirmStep`,
`saveModalEmployee`, `showHelpTab`, `showHelpMode`, `openManualPage`, `closeHelp`.
Anulează și evenimentele anonime `if(event.target===this)closeX()` pe overlay-uri și
`this.parentElement.remove()` pe bannerele din `core.js`.

### 4.2 `js/core.js` (markup generat)

- Selectul de tură: `onchange="onShiftChange('<dk>',<id>,this)"` (în `renderTable`).
- Rândul secundar DEDL: `onchange="<MODE.table.subRow.onChange>('<dk>',<id>,this)"`,
  unde `onChange: 'onConsemnChange'` (`modes/dedl.js`).
- Numele angajatului (generat de `MODE.table.rowHead` în fiecare mod):
  `onclick="openEditModal(<id>)"` și
  `onkeydown="if(event.key==='Enter'||event.key===' '){...;openEditModal(<id>)}"`.
- Sumar: `onclick="toggleSummarySection('sum-cards'|'sum-table'|'sum-year')"`.
- Legendă: `onclick="toggleLegend()"`.
- Banner-ele de la `DOMContentLoaded`: `onclick="this.parentElement.remove()"`.

### 4.3 `modes/exploatare.js`

`startGeneration`, `prevDay`, `generateNextDay`, `generateAll`, `clearSchedule`,
`openAddEmployeeModal`, `addCustomCrewFromAdd`, `addCustomCrewToList`,
`addCrewOverride`, `removeCrewOverride` (cu `data-override-date`),
`closeAnalyzeModal`, `analyzeModes`, `closeTbDropdowns` + `exportMonthJSON` /
`exportFullJSON` / `loadJSON` / `importEmployees`, `closeOrgModal`, `saveOrgSettings`,
`closeAddEmployeeModal`, `addEmployee`, `openEditModal` (din rând),
`state.genMode=this.value;saveState();updateModeFieldVisibility()` pe selectul `#gen-mode`,
`location.href` etc.

### 4.4 `modes/dispecer.js` și `modes/dedl.js`

Aceleași handlere de shell/export/org ca Exploatare, plus:
`orgFieldToggled('<key>')` pe checkbox-urile câmpurilor de organizație,
`startGeneration`, `generateSixMonths`, `prevDay`, `generateNextDay`, `generateAll`,
`clearSchedule`, `openAddEmployeeModal`, `closeAddEmployeeModal`, `addEmployee`,
`closeOrgModal`, `saveOrgSettings`, `openEditModal`, `onConsemnChange` (via core, DEDL).
Ambele moduri suprascriu local `window.confirm` în `generateSixMonths`.

### 4.5 `js/versions.js` (modalul de versiuni, generat)

`saveCurrentVersion('draft'|'final')`, `closeVersionsModal`, `publishVersion(id)`,
`restoreVersion(id)`, `compareVersion(id)`, `toggleVersionEdit(id, true|false)`,
`deleteVersion(id)`, `saveVersionMeta(id)`.

### 4.6 `sarbatori.html` + `js/sarbatori-page.js`

Statice în HTML: `backToApp()`, `holidayYearChanged()`, `saveHolidayPage()`,
`resetHolidayYear()`, `addHoliday()`. Generate de `sarbatori-page.js`:
`toggleBaseHoliday(cb)`, `editCustomDate(i, value)`, `editCustomName(i, value)`,
`deleteCustomHoliday(i)`. `sarbatori-page.js` le atribuie explicit pe `window`.

### 4.7 `manual.html` + `js/manual-page.js`

Generate în markup: `showManualMode('<k>')`, `toggleManualChapter('<id>', this)`;
`window.showManualTab` există ca API. `manual-page.js` le atribuie pe `window`.

### 4.8 Scripturi inline în pagini

`index.html`, `dispecer.html`, `dedl.html` au un script inline care schimbă eticheta
opțiunii `dispecer` din `#sel-app` în „Dispecer DED” (fără handler numit). El trebuie
mutat în entry la etapa 4/5.

## 5. Nume globale ale aplicației (fără harness)

### 5.1 `js/modes-registry.js`, `js/logo.js`, `js/shell.js`, manuale

- `APP_MODES`, `MANUALS` (`modes-registry.js`); `MANUALS` este populat de
  `manual-*.js`.
- `LOGO_B64` (`logo.js`) — folosit de `bg`/DOM (`#header-logo`).
- `SHELL_PRE`, `SHELL_POST`, `HELP_TABS`, `shellFill`, `buildHelpModal`, `buildShell`
  (`shell.js`). `buildShell` citește `MODE.shell` și `MANUALS`.
- Fiecare `manual-*.js` adaugă o intrare în `MANUALS`; sunt încărcate selectiv pe
  pagini (`manual-dedl.js` doar în `dedl.html` și `manual.html`).

### 5.2 `js/core.js` — constante și variabile mutabile

- `COMMIT_COUNT`, `DB_VERSION`, `DB_STORE`.
- `db`, `savedFileHandle`, `stateLoadCorrupted`, `state`, `genDay`, `genStats`,
  `genCOCM`, `genYear`, `genMonth`, `genDim`, `modalEmpId`, `_deleteConfirmTimer`,
  `summaryCardsOpen`, `legendOpen`, `summaryTableOpen`, `summaryYearOpen`,
  `statusTimeout`, `_saveTimer`, `_statsCache`, `PIN_TIP`.
- `state` este inițializată la încărcare (`let state = loadState()`) și **reatribuită**
  în `initStateFromDB` și în importul de backup complet; `gen*` sunt reatribuite de
  `core.js`, de moduri (`modes/exploatare.js`, `dispecer.js`, `dedl.js`) și de
  `tests/snapshot.js`.

### 5.3 `js/core.js` — funcții (grupate)

- **Persistență/IDB:** `openDB`, `dbGet`, `dbPut`, `loadState`, `seedInitialState`,
  `initStateFromDB`, `saveState`, `saveStateSoon`, `flushSave`.
- **Date/calendar (mutate deja în `src/core/domain/dates.js`):** `pad`, `daysInMonth`,
  `dateKey`, `monthKey`, `isValidDateKey`, `getMonthName`. Restul rămâne în core.
- **Marcaje lună:** `monthFullyFilled`, `inferGeneratedMonths`,
  `sanitizeGeneratedMonths`, `markMonthGenerated`, `unmarkMonthGenerated`,
  `isMonthGenerated`.
- **Ajutoare MODE:** `modeCoValue`, `modeCmValue`, `modeNormLeaveValues`,
  `modeSnapshotLeaveValues`, `modeWeekendExtendValues`.
- **Ture:** `setShift`, `pinShift`, `sanitizePinned`, `getShift`, `onShiftChange`,
  `setPinMark`.
- **Navigare/randare:** `prevMonth`, `nextMonth`, `updateButtons`, `render`.
- **Modale/ajutor:** `closeAddEmployeeModal`, `closeModal`, `openHelp`, `closeHelp`,
  `openManualPage`, `showHelpMode`, `showHelpTab`, `openOrgModal`, `saveOrgSettings`,
  `closeOrgModal`, `deleteConfirmStep`, `resetDeleteBtn`.
- **Sărbători/statistici:** `renderHolidayList`, `holidayShiftsCount`,
  `expectedHours`, `expectedHoursFor`, `holidaysForEmployee`, `isHolidayForEmployee`,
  `displayHolidays`, `leaveHours`, `effectiveExpected`, `classifyHours`,
  `hoursCellClass`.
- **Status/escape:** `setStatus`, `esc`, `escAttr`.
- **IO/export/print:** `saveFileWithPicker`, `exportFullJSON`, `exportMonthJSON`,
  `loadJSON`, `importJSON`, `importEmployees`, `importEmployeesJSON`, `enterPrintTheme`,
  `exitPrintTheme`, `printSchedule`, `exportExcel`.
- **Organizație:** `loadOrg`, `saveOrg`, `getOrg`, `applyOrgToDOM`.
- **Changelog/temă/dropdown:** `showChangelog`, `closeChangelog`, `checkVersion`,
  `toggleTbDropdown`, `closeTbDropdowns`, `toggleDarkMode`.
- **Angajați/curățare:** `addEmployee`, `openAddEmployeeModal`, `openEditModal`,
  `saveModalEmployee`, `deleteModalEmployee`, `clearSchedule`, `applyLeaveInterval`.
- **Generare:** `startGeneration`, `generateDay`, `generateNextDay`, `generateAll`,
  `missingDaysInMonth`, `generateMissingDays`, `prevDay`, `getEmployeeStats`.
- **Tabel/sumar:** `renderTable`, `renderTableSubRow`, `shiftLabel`, `renderLegend`,
  `toggleLegend`, `renderSummary`, `statRowInfo`, `toggleSummarySection`.
- **Sanitizare/import/adoptare:** `syncLastEmployeeId`, `nextEmployeeId`,
  `pruneEmployeeMaps`, `sanitizeEmployees`, `coerceShiftValue`,
  `invalidImportMessage`, `sanitizeSchedule`, `adoptState`, `applyJSON`.
- **Diverse:** `switchApp`.

### 5.4 Modele specifice modului (aceleași nume, valori diferite per mod)

Clasament pe declarații top-level (la analiză): `modes/exploatare.js` 39,
`modes/dispecer.js` 57, `modes/dedl.js` 90. Nume comune între Dispecer și DEDL: 47.

**Exploatare (`modes/exploatare.js`):** pe lângă `STORAGE_KEY`, `VERSION_KEY`,
`ORG_KEY`, `APP_VERSION`, `DB_NAME`, `MODE`, `CHANGELOG`, `SHIFT_NAMES`, `SHIFT_HOURS`:
`GROUPS`, `FUNC_NAMES`, `PREDEFINED_CREWS`, `normalizeEmpFields`, `defaultState`,
`getCrewForDay`, `addCrewToCustom`, `populateCrewSelect`, `populateCrewDatalist`,
`addCustomCrewToList`, `pendingOverrides`, `renderOverridesList`, `addCrewOverride`,
`removeCrewOverride`, `migrateState`, `addCustomCrewFromAdd`, `readConfig`,
`assignCategoryShifts`, `assignRotationShifts`, `isWorkedShiftValue`,
`rebuildGenStats`, `catLabel`, `catShort`, `groupByEffectiveCrew`,
`computeCategoryAnalysis`, `ANALYZE_MODES`, `analyzeModes`, `renderAnalyzeModal`,
`closeAnalyzeModal`, `updateModeFieldVisibility`.

**Dispecer (`modes/dispecer.js`):** `T4_SPILL_H`, `T4_SPILL_TIP`, `hasT4`,
`prevDayIsT4`, `t4SplitAdjust`, `ytdNormYear`, `ytdTotals`, `WEEKEND_HIDE`,
`MIN_CYCLE_LEN`, `MIN_DAYOFF_LEN`, `cycleLength`, `avgHoursPerDay`, `NORM_H_PER_DAY`,
`defaultState`, `migrateState`, `BLOCK_NEXT`, `BLOCK_REMAINING`, `BLOCK_HOURS`,
`COVER_SLOTS`, `SLOT_VALUES`, `SLOT_LABELS`, `weekendHolidayShifts`,
`assignDispecerShifts`, `monthWeekends`, `isWorkedDay`, `hasFreeWeekend`,
`weekendUnsafe`, `SHIFT_SPAN`, `MIN_REST_H`, `MAX_CONSEC_DAYS`, `restBetween`,
`holidayShiftsYear`, `dayContext`, `rebalanceCoverage`, `coverageGaps`,
`duplicateShifts`, `restGaps`, `renderGapList`, `monthComplete`, `generateSixMonths`,
`looksLikeExploatare`, `ORG_FIELDS`, `ORG_DEFAULT_ENTITY`, `orgLabel`, `orgOn`,
`orgSubtitle`, `orgSignatures`, `orgFieldToggled`.

**DEDL (`modes/dedl.js`):** are în plus `CONS_NAMES`, `CONS_HOURS`, `CONS_SPAN`,
`CONS_SPILL_H`, `SHIFT_PARTS`, `CONS_PARTS`, `NIGHT_PARTS`, `dedlShiftTip`,
`dedlConsemnTip`, `nextDateKeyOf`, `nextDayIsT4`, `t1HasNightWith`, `t1NightCredit`,
`t1NightAdjust`, `prevDateKeyOf`, `getConsemn`, `setConsemn`, `extraHoursFor`,
`setExtraHours`, `sanitizeExtraHours`, `holidaySetFor`, `isWeekendKey`, `isHolidayKey`,
`shiftPartList`, `consemnScore`, `consemnMaskScore`, `consemnAllowedMasks`,
`consemnMonthStats`, `workedHoursOnDay`, `nightHoursOnDay`, `specialHours`,
`specialHoursYear`, `hoursToDate`, `shiftCountToDate`, `consemnHoursToDate`,
`assignConsemnDay`, `onConsemnChange`, `dedlCycleAllowed`, `assignDedlCycle`,
`assignDedlShifts`, `weekendHolidayHoursToDate` și multe altele copiate din Dispecer
(`assignDispecerShifts`, `rebalanceCoverage`, ...).

### 5.5 Sărbători și pagini

- `js/sarbatori.js` (legacy, șters după migrare): `HOLIDAY_SETTINGS_KEY`,
  `FIXED_HOLIDAYS`, `MOVABLE_NAMES`, `HOLIDAYS_DB`, `_pad2`, `_daysInMonth`,
  `_dateKey`, `_orthodoxEaster`, `_catholicEaster`, `_addDays`, `_mk`,
  `_movableHolidays`, `_fixedHolidays`, `_computeBaseHolidays`, `getBaseHolidays`,
  `defaultHolidaySettings`, `loadHolidaySettings`, `saveHolidaySettings`, `_validDate`,
  `_applyOverrides`, `_holidayCache`, `getLegalHolidays`, `getLegalHolidaysFor`,
  `_workingDaysFor`, `workingDays`, `workingDaysFor`.
- `js/sarbatori-page.js` expune explicit pe `window`: `toggleBaseHoliday`,
  `editCustomDate`, `editCustomName`, `deleteCustomHoliday`, `addHoliday`,
  `saveHolidayPage`, `resetHolidayYear`, `holidayYearChanged`, `backToApp`.
- `js/manual-page.js` expune pe `window`: `toggleManualChapter`, `showManualMode`,
  `showManualTab`.
- `js/core.js` scrie `window.__shellBootHtml` (capturat la boot) și
  `tests/snapshot.js` scrie `window.__shellHtml` (diagnostic).
- `modes/dispecer.js` și `modes/dedl.js` suprascriu temporar `window.confirm` în
  `generateSixMonths` (și restaurează după).

## 6. `js/core.js`: dependențe de `MODE`, DOM și I/O

Clasificare utilă pentru etapa 3–4. „DOM” = citește/scrie documentul sau ascultă
evenimente; „MODE” = citește `MODE.*`; „I/O” = storage/Blob/print.

| Categorie | Funcții (exemple) | Observații |
|---|---|---|
| **Pure** (fără MODE/DOM) | `monthFullyFilled`, `inferGeneratedMonths`, `sanitizeGeneratedMonths`, `markMonthGenerated`, `unmarkMonthGenerated`, `isMonthGenerated`, `classifyHours`, `hoursCellClass`, `esc`, `escAttr`, `syncLastEmployeeId`, `nextEmployeeId`, `pruneEmployeeMaps`, `invalidImportMessage` | candidați direcți la `domain/state`; `sanitizeGeneratedMonths` primește starea ca argument. `isValidDateKey` etc. au migrat deja. |
| **MODE, fără DOM** | `modeCoValue`, `modeCmValue`, `modeNormLeaveValues`, `modeSnapshotLeaveValues`, `modeWeekendExtendValues`, `pinShift`, `sanitizePinned`, `setShift` (doar `state`), `getShift`, `expectedHours`, `expectedHoursFor`, `holidaysForEmployee`, `isHolidayForEmployee`, `displayHolidays`, `leaveHours`, `effectiveExpected`, `holidayShiftsCount`, `getEmployeeStats`, `shiftLabel`, `renderTableSubRow`, `sanitizeEmployees`, `coerceShiftValue`, `sanitizeSchedule`, `adoptState`, `generateDay` (MODE + `saveState`) | `renderTableSubRow` produce HTML ca string, dar nu atinge DOM-ul; `generateDay` depinde de I/O-ul `saveState` și de hook-urile `MODE.assignDay/afterDay/keepOnClear`. |
| **DOM, fără MODE (sau doar puțin)** | `prevMonth`, `nextMonth`, `updateButtons`, `render`, `openHelp`, `closeHelp`, `showHelpMode`, `showHelpTab`, `openManualPage`, `toggleSummarySection`, `setStatus`, `openOrgModal`, `saveOrgSettings`, `closeOrgModal`, `applyOrgToDOM`, `showChangelog`, `closeChangelog`, `toggleTbDropdown`, `closeTbDropdowns`, `toggleDarkMode`, `openAddEmployeeModal`, `openEditModal`, `closeModal`, `deleteConfirmStep`, `resetDeleteBtn`, `clearSchedule` (confirm + status), `applyLeaveInterval`, `importJSON`, `exportFullJSON`, `exportMonthJSON`, `loadJSON`, `printSchedule`, `toggleLegend`, `renderTable`, `renderLegend`, `renderSummary` | multe citesc și constante ale modului (`SHIFT_NAMES`, `CHANGELOG`, `APP_VERSION`) pe lângă DOM. |
| **MODE + DOM (+ I/O)** | `startGeneration`, `generateNextDay`, `generateAll`, `prevDay`, `onShiftChange`, `addEmployee`, `saveModalEmployee`, `deleteModalEmployee`, `applyLeaveInterval`, `importEmployees`, `importEmployeesJSON`, `exportExcel`, `initStateFromDB`, `saveState`, `checkVersion`, `showChangelog`, `switchApp`, `loadState` (MODE la seed), `seedInitialState` | candidații la despărțire `ui` / `io` / `state`; păstrează aceleași mesaje și ordine de apeluri. |
| **I/O / platformă** | `openDB`, `dbGet`, `dbPut`, `loadState`, `saveState`, `saveStateSoon`, `flushSave`, `saveFileWithPicker`, `loadOrg`, `saveOrg`, `getOrg`, `initStateFromDB` | singurele care ar trebui să atingă `localStorage`/IndexedDB/Blob; `confirm()` este folosit în mai multe funcții (I/O de UI) — trece prin platformă. |
| **Efecte la încărcare** | `document.body.insertAdjacentHTML('afterbegin', buildShell())`, `window.__shellBootHtml = …`, setarea `role`/`aria-modal` pe modaluri, listener `keydown` Escape, `beforeprint`/`afterprint`, `pagehide`, `visibilitychange`, `DOMContentLoaded` | mutarea în `ui/bootstrap.js`; păstrarea momentului de captură a shell-ului este critică pentru baseline. |

## 7. Duplicări concrete de reguli (de eliminat în etapele 1–2)

1. **Dispecer ↔ DEDL — motor copiat.** 47 de nume top-level comune; 937 din cele 1273
   de linii nenule ale `modes/dispecer.js` apar și în `modes/dedl.js` (15.12.2026).
   Exemple pereche: `assignDispecerShifts`, `rebalanceCoverage`, `coverageGaps`,
   `duplicateShifts`, `restGaps`, `renderGapList`, `weekendHolidayShifts`, `dayContext`,
   `restBetween`, `holidayShiftsYear`, `ytdNormYear`, `ytdTotals`, `monthComplete`,
   `generateSixMonths`, `ORG_*`/`org*`. Trebuie extrase într-o bază comună cu
   configurație pentru diferențele DEDL (consemn, T4, zile speciale), nu menținute în
   două copii.
2. **Sărbători/date — duplicate.** `js/sarbatori.js` (șters) avea `_pad2`, `_daysInMonth`,
   `_dateKey`, `_validDate` duplicate față de `js/core.js` (`pad`, `daysInMonth`,
   `dateKey`, `isValidDateKey`); `workingDays` era în `sarbatori.js` deși comentariul din
   Exploatare spunea că e în core. Acum helperii de dată sunt în
   `src/core/domain/dates.js`, iar copia veche `js/sarbatori.js` a fost ștearsă.
3. **Normă — formule duplicate.** `expectedHours`/`expectedHoursFor` apar de câte trei
   ori (`exploatare.js`: ×8, `dispecer.js`/`dedl.js`: ×`NORM_H_PER_DAY` = 6), plus
   logica de normă din `ytdNormYear`/`ytdTotals` (Dispecer) și DEDL. O singură funcție
   de normă cu parametri (ore/zi, calendar) în `domain/norms.js`.
4. **Validare — cod copiat.** `validatePin` există în toate trei fișierele de mod, cu
   helperi de dată copiați (`shiftDate`, `prevOf`, `dateKey`); regulile de rest/gap/
   serie sunt rescrise și în `modes/exploatare.js` (`assignCategoryShifts`/
   `assignRotationShifts`), în `modes/dispecer.js` (`assignDispecerShifts`,
   `rebalanceCoverage`) și în `modes/dedl.js`. Primitivele comune trebuie extrase;
   regulile specifice rămân în mod (fără a muta reguli de Exploatare în Dispecer).
5. **Sărbători per angajat — triplicate.** `holidaysForEmployee`, `isHolidayFor`,
   `displayHolidays` sunt identice (mai puțin `expectedHours`) în toate trei fișierele
   de mod; `core.js` are deja wrapper-e generice (`holidaysForEmployee`,
   `displayHolidays`) pe care modurile le umplu cu aceeași logică. Mutarea în
   `domain/holidays.js` elimină triplicarea.
6. **Agregări de ore — suprapuneri parțiale.** `getEmployeeStats` (core) calculează
   orele pe baza `SHIFT_NAMES`/`SHIFT_HOURS` ale modului, cu reguli de weekend/CO/CM,
   iar Dispecer/DEDL au `ytdTotals`/`ytdNormYear`/`specialHours` cu reguli suplimentare
   (T4 split, consemn, ore suplimentare). Mutarea în `domain/stats.js` trebuie să
   păstreze diferențele, nu să le uniformizeze.
7. **Helpers de dată în moduri.** `absDay`/`weekCount`/`nextDateKeyOf`/`prevDateKeyOf`
   și normalizarea săptămânii sunt rescrise în moduri; trebuie folosite din `dates.js`.
   (Testul independent `lib/analyze.mjs` din harness reimplementează intenționat regulile
   — acesta **nu** se consolidează cu aplicația, ca să rămână o verificare independentă.)

## 8. Checklist rapid de verificare

```powershell
# ce nume globale sunt declarate în legacy
Select-String -Path js\core.js,js\versions.js,js\shell.js,js\modes-registry.js `
  -Pattern '^(async )?function |^(const|let) [A-Za-z_$][\w$]*\s*='

# unde apar handlere inline în markup/șabloane
grep -R "onclick=\|onchange=\|onkeydown=" js modes *.html

# ce funcții vechi mai sunt duplicate între Dispecer și DEDL
Select-String -Path modes\dispecer.js,modes\dedl.js -Pattern '^function '

# ce depinde harness-ul de nume globale
Select-String -Path ..\tools\harness\*.mjs,..\tools\harness\lib\*.mjs `
  -Pattern 'w\.eval|window\.__|w\.[A-Za-z_$][\w$]*\('
```
