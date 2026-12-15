# Harta handler-elor inline — pregătire Etapa 4

> **Notă de stare (actualizată după Etapa 4):** pagina `sarbatori` (9 handlere), pagina `manual`
> (2 handlere) și modalul de versiuni (10 handlere) au fost migrate la ESM + event delegation.
> Toate sursele sunt acum în `src/`, iar `js/` și `modes/` legacy au fost șterse. Tabelele și
> numerele de linie de mai jos descriu sursele dinainte de aceste mutări și rămân harta de lucru
> pentru handlerele rămase în `src/core/app-core.js`, `src/core/ui/shell.js` și `src/modes/*`;
> verifică numele în `src/` înainte de a le folosi.

Document de lucru pentru mutarea UI-ului și trecerea la event delegation. Completează
[`LEGACY_GLOBAL_SURFACE.md`](./LEGACY_GLOBAL_SURFACE.md) (inventarul general) și
[`REFACTOR_PLAN.md`](./REFACTOR_PLAN.md) (etapa 4). **Nu schimbă codul aplicației.**

- Data redactării: **2026-12-15**.
- Surse verificate: `js/shell.js`, `js/core.js`, `js/versions.js`, `js/sarbatori-page.js`,
  `js/manual-page.js`, `modes/exploatare.js`, `modes/dispecer.js`, `modes/dedl.js`,
  `modes/_template.js`, `index.html`, `dispecer.html`, `dedl.html`, `sarbatori.html`,
  `manual.html`, `tests/snapshot.js`, `../tools/harness/{verify-import-fix,verify-quality,verify-pins}.mjs`,
  `../tools/harness/inject.js`, `../tools/harness/make-baseline.mjs`.
- Numerele de linie se referă la arborele de lucru la momentul redactării. `js/core.js`
  s-a schimbat în timpul documentării (alt proces de refactor); liniile lui au fost
  recalculate la final. Dacă fișierul se mai modifică, identificarea se face după
  expresia din coloană, nu doar după linie.
- În surse **nu există încă** niciun `data-action` sau `data-emp-id`; acestea sunt ținta
  etapei 4. Singurele `data-*` folosite ca payload/date azi sunt: `data-mode` (butoanele
  de manual), `data-date` (checkbox-urile de sărbători), `data-override-date` (lista de
  schimbări de echipaj), `data-tooltip` (ajutor vizual) și `data-confirm` (starea
  butonului de ștergere).

## 1. Rezumat

### 1.1 Câte handler-e sunt

**122 de atribute inline** (`onclick`, `onchange`, `onkeydown`) în sursele încărcate ale
aplicației, repartizate astfel:

| Fișier | Atribute inline | Observații |
|---|---:|---|
| `js/shell.js` | 30 | șablonul static al shell-ului + `buildHelpModal()` |
| `js/core.js` | 8 | tabel, legendă, sumar, bannere runtime |
| `js/versions.js` | 10 | modalul de versiuni, creat la cerere |
| `modes/exploatare.js` | 25 | fragmente `MODE.shell`, rânduri, modal editare, analiză |
| `modes/dispecer.js` | 19 | fragmente `MODE.shell`, rânduri, câmpuri organizație |
| `modes/dedl.js` | 19 | aceleași zone ca Dispecer + câmpuri organizație |
| `js/sarbatori-page.js` | 4 | tabelul generat al sărbătorilor |
| `sarbatori.html` | 5 | butoane/select statice ale paginii |
| `js/manual-page.js` | 2 | pagina separată a manualului |
| **Total aplicație** | **122** | |

În plus, mai există **2 atribute** în `modes/_template.js` (liniile 97–98), șablon
neîncărcat de nicio pagină; trebuie actualizate ca exemplu, dar nu intră în totalul de 122.
`manual.html`, `index.html`, `dispecer.html`, `dedl.html` nu au handlere inline; paginile
de aplicație au doar un mic script inline care schimbă eticheta opțiunii `dispecer` în
„Dispecer DED” (fără funcție de handler).

Un „handler” din acest document = o **ocurență de atribut inline în șablon/sursă**.
În DOM numărul este mult mai mare pentru că șabloanele se repetă: de exemplu, fiecare
celulă de zi are un `<select>`, fiecare mod de manual are 7 taburi, iar în DEDL fiecare
angajat are două rânduri de selecturi (tură + Consemn). Într-o verificare jsdom
orientativă, după render cu 12 angajați / 30 de zile (Exploatare), 7 / 30 (Dispecer) și
7 / 30 (DEDL), în DOM existau 442 / 287 / 505 atribute inline, din care 360 / 210 / 420
erau `onchange` pe selecturile din tabel (DEDL are 2 × 7 × 30 = 420, tură + Consemn).

### 1.2 Zonele

| Zonă | Atribute | Unde stau |
|---|---:|---|
| Shell / toolbar | 46 | `js/shell.js`, fragmentele `MODE.shell` din cele trei moduri |
| Tabel / grafic | 4 | `renderLegend` / `renderSummary` din `js/core.js` |
| Celule + rând secundar DEDL | 8 | `renderTable`/`renderTableSubRow` + `rowHead` din moduri |
| Modale (adăugare, editare, analiză) | 19 | `js/shell.js` + fragmentele modurilor |
| Versiuni | 11 | 1 declanșator în shell + 10 în `js/versions.js` |
| Ajutor / changelog | 9 | `js/shell.js` (changelog + help modal generat la boot) |
| Organizație | 12 | shell + `MODE.org` + `fillForm` (bifele) |
| Pagina `sarbatori.html` | 9 | HTML static + `js/sarbatori-page.js` |
| Pagina manualului | 2 | `manual.html` / `js/manual-page.js` |
| Bannere runtime | 2 | `js/core.js` (`DOMContentLoaded`) |
| **Total** | **122** | |

### 1.3 Alte legături de evenimente (nu sunt inline)

Deja există delegație/listeners programatici; migrarea trebuie să coexiste cu ei:

- `js/core.js:21` — `document` `keydown` pentru `Escape`: închide modalul de sus apelând
  `top.click()`. Comentariul de la `js/core.js:14–16` presupune explicit handlerele inline
  de pe overlay-uri.
- `js/core.js:582`, `js/core.js:584` — `beforeprint` / `afterprint`.
- `js/core.js:700` — `document` `click` care închide dropdown-urile `.tb-dd` când click-ul
  nu e în `.tb-dd-wrap`.
- `js/core.js:765`, `js/core.js:766` — `pagehide` / `visibilitychange` pentru `flushSave`.
- `js/core.js:2059` — `DOMContentLoaded` (logo, badge-uri, bannere, `initStateFromDB`).
- `js/versions.js:230` — `addEventListener('click')` pe overlay-ul modalului de versiuni
  (poate fi mutat pe delegația generală, vezi §7).

`js/core.js:12` fixează `window.__shellBootHtml = document.body.innerHTML` imediat după
`buildShell()` și înainte de orice randare, mesaj sau popup. Acest punct este contractual
pentru snapshot și nu trebuie mutat fără actualizarea testului.

## 2. Convenții de citire

- **static** = șablon shell/HTML sau fragment `MODE.shell` inserat la boot; nu depinde de
  datele utilizatorului.
- **dinamic** = generat la render, la deschiderea unui modal sau ca listă din starea
  aplicației (tabel, rânduri, versiuni, câmpuri organizație, tabelul de sărbători).
- „Funcție/efect” = funcția globală apelată azi din `onclick`/`onchange`/`onkeydown`
  (sau efectul inline, pentru expresiile compuse).
- „Ce trebuie în `data-*`” = datele care trebuie să ajungă în atributul `data-*` țintă
  în locul argumentelor din expresia JS. „—” = nu e nevoie de payload; valoarea vine din
  elementul însuși (select, input, checkbox, fișier) sau din context.

## 3. Handler-ele, pe zone

### 3.1 Shell / toolbar (46)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/shell.js:18` | `onchange` | `switchApp(this.value)` | `switchApp(value)` | — (valoarea `#sel-app`) | static |
| `js/shell.js:23` | `onclick` | `toggleDarkMode()` | `toggleDarkMode()` | — | static |
| `js/shell.js:28` | `onclick` | `prevMonth()` | `prevMonth()` | — | static |
| `js/shell.js:30` | `onchange` | `render()` | `render()` (citește `#sel-month`/`#sel-year`) | — (valoarea selectului) | static |
| `js/shell.js:38` | `onchange` | `render()` | `render()` (citește `#sel-month`/`#sel-year`) | — (valoarea inputului) | static |
| `js/shell.js:40` | `onclick` | `nextMonth()` | `nextMonth()` | — | static |
| `js/shell.js:86` | `onchange` | `importJSON(event)` | `importJSON(event)` | — (fișierul vine din `event.target.files`) | static |
| `js/shell.js:87` | `onchange` | `importEmployeesJSON(event)` | `importEmployeesJSON(event)` | — (fișierul vine din `event.target.files`) | static |
| `js/shell.js:91` | `onclick` | `toggleTbDropdown('dd-fisiere')` | `toggleTbDropdown(id)` | `data-target="dd-fisiere"` | static |
| `js/shell.js:99` | `onclick` | `exportExcel()` | `exportExcel()` | — | static |
| `js/shell.js:100` | `onclick` | `printSchedule()` | `printSchedule()` | — | static |
| `js/shell.js:106` | `onclick` | `location.href='sarbatori.html'` | navigare (nu funcție globală) | `data-href="sarbatori.html"` sau link `<a href>` | static |
| `modes/exploatare.js:493` | `onchange` | `state.genMode=this.value;saveState();updateModeFieldVisibility()` | efect compus: setează `genMode`, salvează, actualizează vizibilitatea câmpurilor | — (valoarea `#gen-mode`) | static (fragment shell) |
| `modes/exploatare.js:503` | `onclick` | `startGeneration()` | `startGeneration()` | — | static |
| `modes/exploatare.js:504` | `onclick` | `prevDay()` | `prevDay()` | — | static |
| `modes/exploatare.js:505` | `onclick` | `generateNextDay()` | `generateNextDay()` | — | static |
| `modes/exploatare.js:506` | `onclick` | `generateAll()` | `generateAll()` | — | static |
| `modes/exploatare.js:507` | `onclick` | `clearSchedule()` | `clearSchedule()` | — | static |
| `modes/exploatare.js:508` | `onclick` | `openAddEmployeeModal()` | `openAddEmployeeModal()` | — | static |
| `modes/exploatare.js:563` | `onclick` | `closeTbDropdowns();exportMonthJSON()` | `closeTbDropdowns()` + `exportMonthJSON()` | — | static |
| `modes/exploatare.js:564` | `onclick` | `closeTbDropdowns();exportFullJSON()` | `closeTbDropdowns()` + `exportFullJSON()` | — | static |
| `modes/exploatare.js:566` | `onclick` | `closeTbDropdowns();loadJSON()` | `closeTbDropdowns()` + `loadJSON()` | — | static |
| `modes/exploatare.js:567` | `onclick` | `closeTbDropdowns();importEmployees()` | `closeTbDropdowns()` + `importEmployees()` | — | static |
| `modes/exploatare.js:572` | `onclick` | `analyzeModes()` | `analyzeModes()` | — | static |
| `modes/dispecer.js:381` | `onclick` | `startGeneration()` | `startGeneration()` | — | static |
| `modes/dispecer.js:382` | `onclick` | `generateSixMonths()` | `generateSixMonths()` | — | static |
| `modes/dispecer.js:383` | `onclick` | `prevDay()` | `prevDay()` | — | static |
| `modes/dispecer.js:384` | `onclick` | `generateNextDay()` | `generateNextDay()` | — | static |
| `modes/dispecer.js:385` | `onclick` | `generateAll()` | `generateAll()` | — | static |
| `modes/dispecer.js:386` | `onclick` | `clearSchedule()` | `clearSchedule()` | — | static |
| `modes/dispecer.js:387` | `onclick` | `openAddEmployeeModal()` | `openAddEmployeeModal()` | — | static |
| `modes/dispecer.js:412` | `onclick` | `closeTbDropdowns();exportMonthJSON()` | `closeTbDropdowns()` + `exportMonthJSON()` | — | static |
| `modes/dispecer.js:413` | `onclick` | `closeTbDropdowns();exportFullJSON()` | `closeTbDropdowns()` + `exportFullJSON()` | — | static |
| `modes/dispecer.js:415` | `onclick` | `closeTbDropdowns();loadJSON()` | `closeTbDropdowns()` + `loadJSON()` | — | static |
| `modes/dispecer.js:416` | `onclick` | `closeTbDropdowns();importEmployees()` | `closeTbDropdowns()` + `importEmployees()` | — | static |
| `modes/dedl.js:688` | `onclick` | `startGeneration()` | `startGeneration()` | — | static |
| `modes/dedl.js:689` | `onclick` | `generateSixMonths()` | `generateSixMonths()` | — | static |
| `modes/dedl.js:690` | `onclick` | `prevDay()` | `prevDay()` | — | static |
| `modes/dedl.js:691` | `onclick` | `generateNextDay()` | `generateNextDay()` | — | static |
| `modes/dedl.js:692` | `onclick` | `generateAll()` | `generateAll()` | — | static |
| `modes/dedl.js:693` | `onclick` | `clearSchedule()` | `clearSchedule()` | — | static |
| `modes/dedl.js:694` | `onclick` | `openAddEmployeeModal()` | `openAddEmployeeModal()` | — | static |
| `modes/dedl.js:722` | `onclick` | `closeTbDropdowns();exportMonthJSON()` | `closeTbDropdowns()` + `exportMonthJSON()` | — | static |
| `modes/dedl.js:723` | `onclick` | `closeTbDropdowns();exportFullJSON()` | `closeTbDropdowns()` + `exportFullJSON()` | — | static |
| `modes/dedl.js:725` | `onclick` | `closeTbDropdowns();loadJSON()` | `closeTbDropdowns()` + `loadJSON()` | — | static |
| `modes/dedl.js:726` | `onclick` | `closeTbDropdowns();importEmployees()` | `closeTbDropdowns()` + `importEmployees()` | — | static |

Notă: `openOrgModal`, `openVersionsModal`, `openHelp` și `showChangelog` sunt și ele
declanșatoare din header/toolbar, dar sunt grupate la zonele lor funcționale (§3.5–3.7)
pentru ca toate acțiunile unei zone să stea împreună. `toggle-dark` și navigarea pentru
Sărbători sunt în `js/shell.js` (toate cele trei pagini de aplicație).

### 3.2 Tabel / grafic (4)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/core.js:1515` | `onclick` | `toggleLegend()` | `toggleLegend()` | — | dinamic (`renderLegend`) |
| `js/core.js:1550` | `onclick` | `toggleSummarySection('sum-cards')` | `toggleSummarySection(id)` | `data-section="sum-cards"` | dinamic (`renderSummary`) |
| `js/core.js:1577` | `onclick` | `toggleSummarySection('sum-table')` | `toggleSummarySection(id)` | `data-section="sum-table"` | dinamic (`renderSummary`) |
| `js/core.js:1592` | `onclick` | `toggleSummarySection('sum-year')` | `toggleSummarySection(id)` | `data-section="sum-year"` | dinamic (`renderSummary`, doar dacă modul are `statsTableYear`) |

Butonul interior (`#sum-cards-btn`, `#sum-table-btn`, `#sum-year-btn`) nu are handler
propriu; click-ul pe el trebuie să găsească wrapper-ul cu `data-action` prin
`closest('[data-action]')`.

### 3.3 Celule + rând secundar DEDL (8)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/core.js:1396` | `onchange` | `onConsemnChange('<dk>',<eid>,this)` — generat prin `SR.onChange`; pentru DEDL `SR.onChange = 'onConsemnChange'` (`modes/dedl.js:378`) | `onConsemnChange(dk, empId, sel)` | `data-dk="<YYYY-MM-DD>"`, `data-emp-id="<numeric>"` | dinamic (`renderTableSubRow`) |
| `js/core.js:1474` | `onchange` | `onShiftChange('<dk>',<eid>,this)` | `onShiftChange(dk, empId, sel)` | `data-dk="<YYYY-MM-DD>"`, `data-emp-id="<numeric>"` | dinamic (`renderTable`) |
| `modes/exploatare.js:278` | `onclick` | `openEditModal(<eid>)` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`MODE.table.rowHead`) |
| `modes/exploatare.js:279` | `onkeydown` | `if(event.key==='Enter'\|\|event.key===' '){event.preventDefault();openEditModal(<eid>)}` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`rowHead`) |
| `modes/dispecer.js:164` | `onclick` | `openEditModal(<eid>)` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`rowHead`) |
| `modes/dispecer.js:165` | `onkeydown` | `if(event.key==='Enter'\|\|event.key===' '){event.preventDefault();openEditModal(<eid>)}` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`rowHead`) |
| `modes/dedl.js:343` | `onclick` | `openEditModal(<eid>)` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`rowHead`) |
| `modes/dedl.js:344` | `onkeydown` | `if(event.key==='Enter'\|\|event.key===' '){event.preventDefault();openEditModal(<eid>)}` | `openEditModal(id)` | `data-emp-id="<numeric>"` | dinamic (`rowHead`) |

Detalii importante:

- `eid` este calculat ca `Number(emp.id) || 0`; id-urile vin sanitizate la intrarea datelor
  (`sanitizeEmployees`), deci `data-emp-id` trebuie să fie numeric și escapabil ca atribut.
- `rowHead` păstrează `tabindex="0"`, `role="button"` și `aria-label="Editează <nume>"`;
  testul `verify-quality` depinde de ele.
- Pe selectul principal și pe cel de Consemn, `sel` trebuie să rămână elementul trimis lui
  `onShiftChange`/`onConsemnChange`: funcțiile citesc `sel.value`, `sel.parentElement` și
  `sel.closest('tr')`.
- `MODE.table.subRow.onChange` este azi un **nume de funcție**; pentru delegație e de
  preferat să devină identificator de acțiune (de ex. `action: 'consemn-change'`) sau să
  fie mapat explicit la `onConsemnChange`, fără a pierde suportul generic pentru alte
  `subRow`-uri viitoare.
- `data-dk` se generează din `dateKey` (șir de dată controlat); `data-emp-id` din id-ul
  numeric. Nicio valoare din aceste atribute nu trebuie interpretată ca JavaScript.

### 3.4 Modale — adăugare, editare, analiză moduri (19)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/shell.js:44` | `onclick` | `closeAddEmployeeModal()` | `closeAddEmployeeModal()` | — | static |
| `js/shell.js:45` | `onclick` | `addEmployee()` | `addEmployee()` | — | static |
| `js/shell.js:138` | `onclick` | `if(event.target===this)closeModal()` | `closeModal()` doar când click-ul e pe overlay | `data-action="backdrop-close"`, `data-modal="emp"` | static |
| `js/shell.js:149` | `onclick` | `applyLeaveInterval()` | `applyLeaveInterval()` | — | static |
| `js/shell.js:154` | `onclick` | `deleteConfirmStep()` | `deleteConfirmStep()` | — (butonul păstrează `data-confirm` de stare) | static |
| `js/shell.js:155` | `onclick` | `closeModal()` | `closeModal()` | — | static |
| `js/shell.js:156` | `onclick` | `saveModalEmployee()` | `saveModalEmployee()` | — | static |
| `modes/exploatare.js:513` | `onclick` | `if(event.target===this)closeAddEmployeeModal()` | `closeAddEmployeeModal()` | `data-action="backdrop-close"`, `data-modal="add-emp"` | static |
| `modes/exploatare.js:516` | `onkeydown` | `if(event.key==='Enter')addEmployee()` | `addEmployee()` | `data-action="add-employee-enter"` pe `#new-emp` (fără payload) | static |
| `modes/exploatare.js:523` | `onclick` | `addCustomCrewFromAdd()` | `addCustomCrewFromAdd()` | — | static |
| `modes/exploatare.js:557` | `onclick` | `if(event.target===this)closeAnalyzeModal()` | `closeAnalyzeModal()` | `data-action="backdrop-close"`, `data-modal="analyze"` | static |
| `modes/exploatare.js:562` | `onclick` | `closeAnalyzeModal()` | `closeAnalyzeModal()` | — | static |
| `modes/exploatare.js:599` | `onclick` | `addCustomCrewToList()` | `addCustomCrewToList()` | — | static |
| `modes/exploatare.js:608` | `onclick` | `addCrewOverride()` | `addCrewOverride()` | — | static |
| `modes/exploatare.js:1071` | `onclick` | `removeCrewOverride(this.dataset.overrideDate)` | `removeCrewOverride(date)` | există deja `data-override-date="<data>"`; se poate păstra numele sau se poate redenumi în `data-date` | dinamic (`renderOverridesList`) |
| `modes/dispecer.js:392` | `onclick` | `if(event.target===this)closeAddEmployeeModal()` | `closeAddEmployeeModal()` | `data-action="backdrop-close"`, `data-modal="add-emp"` | static |
| `modes/dispecer.js:395` | `onkeydown` | `if(event.key==='Enter')addEmployee()` | `addEmployee()` | `data-action="add-employee-enter"` pe `#new-emp` (fără payload) | static |
| `modes/dedl.js:699` | `onclick` | `if(event.target===this)closeAddEmployeeModal()` | `closeAddEmployeeModal()` | `data-action="backdrop-close"`, `data-modal="add-emp"` | static |
| `modes/dedl.js:702` | `onkeydown` | `if(event.key==='Enter')addEmployee()` | `addEmployee()` | `data-action="add-employee-enter"` pe `#new-emp` (fără payload) | static |

`#new-emp` este în modalul de adăugare; pe modalul de editare nu există handler de
tastatură, doar butoanele din shell. `closeModal()`/`closeAddEmployeeModal()`/
`closeAnalyzeModal()` se apasă și din butoane, nu doar din backdrop.

### 3.5 Versiuni (11)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/shell.js:107` | `onclick` | `openVersionsModal()` | `openVersionsModal()` | — | static (declanșator toolbar) |
| `js/versions.js:225` | `onclick` | `saveCurrentVersion('draft')` | `saveCurrentVersion(status)` | `data-status="draft"` | dinamic (modal creat la cerere) |
| `js/versions.js:226` | `onclick` | `saveCurrentVersion('final')` | `saveCurrentVersion(status)` | `data-status="final"` | dinamic |
| `js/versions.js:228` | `onclick` | `closeVersionsModal()` | `closeVersionsModal()` | — | dinamic |
| `js/versions.js:265` | `onclick` | `publishVersion('<id>')` | `publishVersion(id)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:266` | `onclick` | `restoreVersion('<id>')` | `restoreVersion(id)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:267` | `onclick` | `compareVersion('<id>')` | `compareVersion(id)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:268` | `onclick` | `toggleVersionEdit('<id>', true)` | `toggleVersionEdit(id, true)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:269` | `onclick` | `deleteVersion('<id>')` | `deleteVersion(id)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:283` | `onclick` | `toggleVersionEdit('<id>', false)` | `toggleVersionEdit(id, false)` | `data-version-id="<id>"` | dinamic |
| `js/versions.js:284` | `onclick` | `saveVersionMeta('<id>')` | `saveVersionMeta(id)` | `data-version-id="<id>"` | dinamic |

`id-ul` versiunii vine din `state.versions` (date importabile) și este deja escapat cu
`escAttr` la construirea markup-ului; în delegație trebuie doar citit din `dataset`, niciodată
reconstruit într-un șir de cod. `ensureVersionsModal()` creează modalul la prima
deschidere, deci nu face parte din `__shellBootHtml`.

### 3.6 Ajutor / changelog (9)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/shell.js:109` | `onclick` | `openHelp()` | `openHelp()` | — | static |
| `js/shell.js:110` | `onclick` | `showChangelog()` | `showChangelog()` | — | static (`span#app-version-badge`) |
| `js/shell.js:119` | `onclick` | `if(event.target===this)closeChangelog()` | `closeChangelog()` | `data-action="backdrop-close"`, `data-modal="changelog"` | static |
| `js/shell.js:131` | `onclick` | `closeChangelog()` | `closeChangelog()` | — | static |
| `js/shell.js:185` | `onclick` | `showHelpTab('<key>','<tab>',this)` | `showHelpTab(mode, tab, btn)` | `data-mode="<key>"`, `data-tab="<tab>"`; butonul se află cu `closest('.help-tab')` | dinamic (`buildHelpModal`) |
| `js/shell.js:195` | `onclick` | `showHelpMode('<key>')` | `showHelpMode(mode)` | `data-mode="<key>"` (există deja pe buton) | dinamic (`buildHelpModal`) |
| `js/shell.js:197` | `onclick` | `if(event.target===this)closeHelp()` | `closeHelp()` | `data-action="backdrop-close"`, `data-modal="help"` | dinamic (`buildHelpModal`) |
| `js/shell.js:203` | `onclick` | `openManualPage()` | `openManualPage()` | — | dinamic (`buildHelpModal`) |
| `js/shell.js:204` | `onclick` | `closeHelp()` | `closeHelp()` | — | dinamic (`buildHelpModal`) |

`buildHelpModal()` este apelat de `buildShell()` la boot. Butoanele de tab sunt generate
pentru fiecare combinație mod × tab din `HELP_TABS` (7 taburi), deci în DOM apar 14 taburi
pentru 2 manuale și 21 pentru 3. `showHelpTab` are nevoie de `btn` ca să marcheze tabul
activ; nu se poate înlocui cu doar `mode`/`tab` fără a găsi butonul.

### 3.7 Organizație (12)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/shell.js:22` | `onclick` | `openOrgModal()` | `openOrgModal()` | — | static (buton header) |
| `modes/exploatare.js:531` | `onclick` | `if(event.target===this)closeOrgModal()` | `closeOrgModal()` | `data-action="backdrop-close"`, `data-modal="org"` | static |
| `modes/exploatare.js:550` | `onclick` | `closeOrgModal()` | `closeOrgModal()` | — | static |
| `modes/exploatare.js:551` | `onclick` | `saveOrgSettings()` | `saveOrgSettings()` | — | static |
| `modes/dispecer.js:353` | `onchange` | `orgFieldToggled('<key>')` | `orgFieldToggled(key)` | `data-org-field="<key>"` | dinamic (`MODE.org.fillForm`) |
| `modes/dispecer.js:400` | `onclick` | `if(event.target===this)closeOrgModal()` | `closeOrgModal()` | `data-action="backdrop-close"`, `data-modal="org"` | static |
| `modes/dispecer.js:409` | `onclick` | `closeOrgModal()` | `closeOrgModal()` | — | static |
| `modes/dispecer.js:410` | `onclick` | `saveOrgSettings()` | `saveOrgSettings()` | — | static |
| `modes/dedl.js:660` | `onchange` | `orgFieldToggled('<key>')` | `orgFieldToggled(key)` | `data-org-field="<key>"` | dinamic (`MODE.org.fillForm`) |
| `modes/dedl.js:710` | `onclick` | `if(event.target===this)closeOrgModal()` | `closeOrgModal()` | `data-action="backdrop-close"`, `data-modal="org"` | static |
| `modes/dedl.js:719` | `onclick` | `closeOrgModal()` | `closeOrgModal()` | — | static |
| `modes/dedl.js:720` | `onclick` | `saveOrgSettings()` | `saveOrgSettings()` | — | static |

`orgFieldToggled(key)` citește în continuare `document.getElementById('org-on-' + key).checked`
și modifică `org-val-<key>`/`org-row-<key>`; id-urile pot rămâne (le folosesc și testele
`verify-org` pentru câmpurile `org-val-*`). Exploatarea nu are bife de câmpuri (are câmpuri
fixe), de aceea nu apare `orgFieldToggled` acolo.

### 3.8 Pagina `sarbatori.html` (9)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `sarbatori.html:19` | `onclick` | `backToApp()` | `backToApp()` | — | static (HTML) |
| `sarbatori.html:25` | `onchange` | `holidayYearChanged()` | `holidayYearChanged()` (citește `#sel-holiday-year`) | — | static (HTML) |
| `sarbatori.html:33` | `onclick` | `saveHolidayPage()` | `saveHolidayPage()` | — | static (HTML) |
| `sarbatori.html:34` | `onclick` | `resetHolidayYear()` | `resetHolidayYear()` | — | static (HTML) |
| `sarbatori.html:56` | `onclick` | `addHoliday()` | `addHoliday()` (citește inputurile de dată/nume) | — | static (HTML) |
| `js/sarbatori-page.js:69` | `onchange` | `toggleBaseHoliday(this)` | `toggleBaseHoliday(checkbox)` | există deja `data-date="<data>"`; starea vine din `checkbox.checked` | dinamic |
| `js/sarbatori-page.js:79` | `onchange` | `editCustomDate(<i>,this.value)` | `editCustomDate(i, value)` | `data-index="<i>"` | dinamic |
| `js/sarbatori-page.js:80` | `onchange` | `editCustomName(<i>,this.value)` | `editCustomName(i, value)` | `data-index="<i>"` | dinamic |
| `js/sarbatori-page.js:82` | `onclick` | `deleteCustomHoliday(<i>)` | `deleteCustomHoliday(i)` | `data-index="<i>"` | dinamic |

Pagina nu încarcă `js/core.js` și nici shell-ul; dacă delegația nu e locală, trebuie să
încarce modulul/bundle-ul de handlere. `sarbatori-page.js` expune azi funcțiile explicit pe
`window`; după migrare pot rămâne interne (niciun harness nu le apelează direct).

### 3.9 Pagina manualului (2)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/manual-page.js:21` | `onclick` | `showManualMode('<k>')` | `showManualMode(mode)` | `data-mode="<k>"` (există deja) | dinamic (pagina construită în JS) |
| `js/manual-page.js:90` | `onclick` | `toggleManualChapter('<cid>', this)` | `toggleManualChapter(id, btn)` | `data-chapter-id="<cid>"`; butonul se află cu `closest('.m-toc-toggle')` | dinamic |

`manual.html` încarcă `js/modes-registry.js`, manualele, `js/shell.js` (pentru `HELP_TABS`)
și `js/manual-page.js`, dar nu `js/core.js`. `showManualTab` există ca API pe `window`, dar
nu are handler inline. La fel ca la sărbători, e nevoie de delegație locală sau de includerea
modulului de handlere în această pagină.

### 3.10 Bannere runtime (2) și șablonul neîncărcat (2)

| Fișier:linie | Atribut | Expresie azi | Funcție / efect | Ce trebuie în `data-*` | Tip |
|---|---|---|---|---|---|
| `js/core.js:2069` | `onclick` | `this.parentElement.remove()` | închide banner-ul „Fără conexiune la internet” | —; se poate folosi `data-action="dismiss-banner"` și eliminarea părințelui | dinamic (`DOMContentLoaded`, doar fără ExcelJS) |
| `js/core.js:2075` | `onclick` | `this.parentElement.remove()` | închide banner-ul „Date corupte găsite la pornire” | — | dinamic (`DOMContentLoaded`, doar cu stare coruptă) |

Bannerele sunt inserate după capturarea `window.__shellBootHtml`, deci nu intră în hash-ul
`shell`; nici baseline-urile jsdom nu le produc (ExcelJS e disponibil, starea e validă).

În `modes/_template.js:97–98` există aceleași două handlere ca la `rowHead`
(`openEditModal(<eid>)` + `onkeydown`); fișierul nu e încărcat, dar trebuie aliniat la
noua convenție ca să nu se copieze modelul vechi într-un mod nou.

## 4. Acțiuni propuse (`data-action` + payload `data-*`)

Numele de mai jos sunt o propunere de contract; importantă e separarea
acțiune–payload–handler, nu ortografia. Delegația are hărți separate pe eveniment
(`click`, `change`, `keydown`): o acțiune se execută doar în harta evenimentului ei, deci
aceeași valoare `data-action` poate apărea în două hărți doar când comportamentul e identic
(ex. `open-edit-employee` pe click și pe Enter/Space). Toate atributele `data-*` de tip
text se escapează cu `escAttr`; id-urile și indexurile se validează ca întregi.

### 4.1 Click fără payload

| `data-action` | Funcție / efect propus |
|---|---|
| `open-org` | `openOrgModal()` |
| `toggle-dark` | `toggleDarkMode()` |
| `prev-month` | `prevMonth()` |
| `next-month` | `nextMonth()` |
| `toggle-legend` | `toggleLegend()` |
| `export-excel` | `exportExcel()` |
| `print-pdf` | `printSchedule()` |
| `open-versions` | `openVersionsModal()` |
| `open-help` | `openHelp()` |
| `show-changelog` | `showChangelog()` |
| `open-add-employee` | `openAddEmployeeModal()` |
| `close-add-employee` | `closeAddEmployeeModal()` |
| `add-employee` | `addEmployee()` (butoanele „Adaugă”; Enter pe input are acțiune separată, §4.4) |
| `start-generation` | `startGeneration()` |
| `generate-six-months` | `generateSixMonths()` |
| `prev-day` | `prevDay()` |
| `generate-next-day` | `generateNextDay()` |
| `generate-all` | `generateAll()` |
| `clear-schedule` | `clearSchedule()` |
| `analyze-modes` | `analyzeModes()` |
| `close-modal` | `closeModal()` |
| `save-employee` | `saveModalEmployee()` |
| `delete-employee-step` | `deleteConfirmStep()` |
| `apply-leave-interval` | `applyLeaveInterval()` |
| `add-custom-crew-from-add` | `addCustomCrewFromAdd()` |
| `add-custom-crew-to-list` | `addCustomCrewToList()` |
| `add-crew-override` | `addCrewOverride()` |
| `close-org` | `closeOrgModal()` |
| `save-org` | `saveOrgSettings()` |
| `close-analyze` | `closeAnalyzeModal()` |
| `close-changelog` | `closeChangelog()` |
| `close-help` | `closeHelp()` |
| `open-manual-page` | `openManualPage()` |
| `close-versions` | `closeVersionsModal()` |
| `export-month-json` | `closeTbDropdowns(); exportMonthJSON()` |
| `export-full-json` | `closeTbDropdowns(); exportFullJSON()` |
| `load-json` | `closeTbDropdowns(); loadJSON()` |
| `import-employees` | `closeTbDropdowns(); importEmployees()` (butonul care declanșează inputul ascuns) |
| `back-to-app` | `backToApp()` (pagina sărbători) |
| `save-holiday-page` | `saveHolidayPage()` |
| `reset-holiday-year` | `resetHolidayYear()` |
| `add-holiday` | `addHoliday()` |
| `dismiss-banner` | elimină banner-ul (părintele butonului sau `closest('[data-banner]')`) |

### 4.2 Click cu payload

| `data-action` | Payload necesar | Funcție / efect |
|---|---|---|
| `toggle-files` | `data-target="dd-fisiere"` | `toggleTbDropdown(target)` |
| `nav-sarbatori` | `data-href="sarbatori.html"` (constantă statică; alternativ `<a href>`) | navigare |
| `toggle-summary` | `data-section="sum-cards" \| "sum-table" \| "sum-year"` | `toggleSummarySection(section)` |
| `open-edit-employee` | `data-emp-id="<numeric>"` | `openEditModal(id)`; și pe `keydown` Enter/Space, §4.4 |
| `remove-crew-override` | `data-date="<data>"` (azi `data-override-date`; se poate păstra numele) | `removeCrewOverride(date)` |
| `backdrop-close` | `data-modal="changelog" \| "emp" \| "help" \| "org" \| "add-emp" \| "analyze" \| "versions"` | se execută **doar** dacă `event.target === elementul cu data-action`; închide modalul corespunzător |
| `help-mode` | `data-mode="<key>"` | `showHelpMode(mode)` |
| `help-tab` | `data-mode="<key>"`, `data-tab="<tab>"` | `showHelpTab(mode, tab, butonul help-tab)` |
| `save-version` | `data-status="draft" \| "final"` | `saveCurrentVersion(status)` |
| `publish-version` | `data-version-id="<id>"` | `publishVersion(id)` |
| `restore-version` | `data-version-id="<id>"` | `restoreVersion(id)` |
| `compare-version` | `data-version-id="<id>"` | `compareVersion(id)` |
| `edit-version` | `data-version-id="<id>"` | `toggleVersionEdit(id, true)` |
| `cancel-edit-version` | `data-version-id="<id>"` | `toggleVersionEdit(id, false)` |
| `delete-version` | `data-version-id="<id>"` | `deleteVersion(id)` |
| `save-version-meta` | `data-version-id="<id>"` | `saveVersionMeta(id)` |
| `delete-custom-holiday` | `data-index="<i>"` | `deleteCustomHoliday(i)` |
| `show-manual-mode` | `data-mode="<k>"` | `showManualMode(mode)` |
| `toggle-manual-chapter` | `data-chapter-id="<cid>"` | `toggleManualChapter(id, butonul .m-toc-toggle)` |

Observații de securitate: `data-version-id` poate veni din JSON importat — sanitizarea
existentă (`sanitizeVersionsState`) trebuie păstrată, iar valoarea se citește doar din
`dataset`; `data-date` din lista de override-uri poate veni din JSON importat și trebuie
escapat cu `escAttr`; `data-index` este un întreg generat de cod; `data-href` este o
constantă statică (nu se construiește din date).

### 4.3 `change`

| `data-action` | Element | Payload | Funcție / efect |
|---|---|---|---|
| `switch-app` | `#sel-app` | — (`select.value`) | `switchApp(value)` |
| `render-month` | `#sel-month`, `#sel-year` | — (valorile din DOM) | `render()` |
| `import-json` | `#import-file` | — (`event.target.files`) | `importJSON(event)` |
| `import-employees-json` | `#import-employees-file` | — (`event.target.files`) | `importEmployeesJSON(event)` |
| `set-gen-mode` | `#gen-mode` | — (`select.value`) | `state.genMode = value; saveState(); updateModeFieldVisibility()` |
| `shift-change` | `<select>` din celula de tură | `data-dk`, `data-emp-id` | `onShiftChange(dk, empId, select)` |
| `consemn-change` | `<select>` din rândul Consemn (DEDL) | `data-dk`, `data-emp-id` | `onConsemnChange(dk, empId, select)` |
| `org-field-toggle` | checkbox din `#org-fields` | `data-org-field="<key>"` | `orgFieldToggled(key)` (citește `checked`) |
| `holiday-year-change` | `#sel-holiday-year` | — | `holidayYearChanged()` |
| `toggle-base-holiday` | checkbox `.base-check` | `data-date="<data>"` (există) | `toggleBaseHoliday(checkbox)` |
| `edit-custom-date` | input `type=date` din rând custom | `data-index="<i>"` | `editCustomDate(i, target.value)` |
| `edit-custom-name` | input `type=text` din rând custom | `data-index="<i>"` | `editCustomName(i, target.value)` |

`importJSON`/`importEmployeesJSON` primesc în continuare `event` (snapshot apelează direct
`importEmployeesJSON(evt)` cu un obiect sintetic). Nu schimba semnătura fără actualizarea
testului.

### 4.4 `keydown`

| `data-action` | Element | Payload | Comportament |
|---|---|---|---|
| `open-edit-employee` | `.emp-name-cell` (`td`) | `data-emp-id="<numeric>"` | doar `Enter`/`Space`: `preventDefault()` + `openEditModal(id)`; restul tastelor se ignoră. Click-ul folosește aceeași acțiune. |
| `add-employee-enter` | `#new-emp` | — | doar `Enter`: `addEmployee()`; butoanele „Adaugă” folosesc `add-employee` pe `click`. |

`Escape` rămâne un caz special global (nu are `data-action`): listener-ul din `core.js`
sau noul `handlers.js` găsește modalul de sus și fie îl închide direct, fie declanșează
`data-action="backdrop-close"` pe overlay. Dacă se păstrează `top.click()`, overlay-ul
trebuie să aibă în continuare `data-action="backdrop-close"` și handler-ul de click trebuie
să răspundă la click-ul sintetic (`event.target === overlay`).

## 5. Ce rămâne în bridge pentru teste până la Etapa 5

Bridge-ul trebuie să păstreze pe `window`/`globalThis` funcțiile pe care testele le
apelează **direct** (nu doar prin UI). După migrarea la delegație, acestea pot deveni
interne, dar nu înainte de actualizarea testelor respective.

| Funcție | Apel direct în teste / harness | Observație |
|---|---|---|
| `onShiftChange` | `tests/snapshot.js:192`; `verify-quality.mjs:72`; `verify-pins.mjs:70,118` | păstrează semnătura `(dk, empId, sel)`; testele pot trece pe `dispatchEvent(change)` |
| `onConsemnChange` | niciun apel direct azi | ținta `SR.onChange` din DEDL; de păstrat temporar dacă se adaugă test pe rândul secundar, altfel poate deveni intern |
| `openEditModal` | `tests/snapshot.js:74,178,187,197` | numit și din `rowHead` |
| `openAddEmployeeModal` | `tests/snapshot.js:73,171,176`; `verify-quality.mjs:39` | |
| `closeAddEmployeeModal` | `tests/snapshot.js:73` | |
| `closeModal` | `tests/snapshot.js:74,184,187,197`; `verify-quality.mjs:60` (prin `w.eval`) | |
| `openOrgModal` | `tests/snapshot.js:72,219`; `verify-org.mjs:25,55` | |
| `closeOrgModal` | `tests/snapshot.js:72` | |
| `saveOrgSettings` | `tests/snapshot.js:220`; `verify-org.mjs:31,62` | |
| `openVersionsModal` | `verify-import-fix.mjs:129` | modalul de versiuni e deschis direct în testul de id ostil |
| `showChangelog` | `tests/snapshot.js:75` | |
| `closeChangelog` | `tests/snapshot.js:75`; `inject.js:172` | `inject.js` o apelează la `boot` |
| `openHelp` | `tests/snapshot.js:76` | |
| `closeHelp` | `tests/snapshot.js:76`; `inject.js:173` | |
| `analyzeModes` | `tests/snapshot.js:117` | doar Exploatare |
| `closeAnalyzeModal` | `tests/snapshot.js:117` | |
| `applyLeaveInterval` | `tests/snapshot.js:182,184,187,197` | |
| `saveModalEmployee` | `tests/snapshot.js:180` | |
| `deleteModalEmployee` | `tests/snapshot.js:195` | nu e handler inline, dar e acțiunea modalului; o cere snapshot |
| `addEmployee` | `tests/snapshot.js:173,176` | |
| `generateNextDay` | `tests/snapshot.js:201` | |
| `prevDay` | `tests/snapshot.js:201` | |
| `clearSchedule` | `tests/snapshot.js:115,141,199`; `verify-pins.mjs:60,109`; `verify-semesters.mjs:110` | |
| `generateSixMonths` | `verify-semesters.mjs:109,115` | |
| `startGeneration` | `tests/snapshot.js:40`; multe harness | helperul `gen()` și testele |
| `generateAll` | `tests/snapshot.js:40`; multe harness | |
| `exportExcel` | `tests/snapshot.js:56` | snapshot îl apelează direct pentru hash-ul xlsx |
| `importEmployeesJSON` | `tests/snapshot.js:214–217` | primit ca `event` sintetic; păstrează semnătura |
| `render` | `tests/snapshot.js:29,167,189`; harness | funcție de randare; rămâne conform inventarului |
| `applyJSON` | `tests/snapshot.js:211–213`; `verify-import-fix`; `verify-pins` | nu e handler inline, dar e apelat direct |
| `saveOrg`, `getOrg`, `applyOrgToDOM` | snapshot, `verify-org` | |
| `exportMonthJSON`, `exportFullJSON` | snapshot, `verify-pins`, `verify-import-fix` | |
| `saveFileWithPicker`, `flushSave` | snapshot / `verify-quality` | puncte de override/salvare |
| `getLegalHolidays`, `getEmployeeStats`, `workingDays`, `dateKey`, `daysInMonth` | snapshot / harness | deja în inventarul general |
| `window.__shellBootHtml` | `tests/snapshot.js:236`; `verify-shell-stability.mjs`; `inject.js` | capturat la `js/core.js:12` |
| `summaryCardsOpen`, `summaryTableOpen`, `summaryYearOpen`, `legendOpen` | `tests/snapshot.js:28` | legături lexicale citite/scrise de snapshot; la mutarea UI-ului în module trebuie expuse ca accesori sau testul actualizat |
| `state`, `genDay`, `genStats`, `genCOCM`, `genYear`, `genMonth`, `genDim` | snapshot, `inject.js` | deja cu accesori în bridge (Etapa 3) |

Pe lângă acestea, testele mai folosesc direct API-urile ne-handler deja documentate în
`LEGACY_GLOBAL_SURFACE.md` §2–§3 (`MODE`, constantele de ture, `MANUALS`, etc.); ele rămân
în bridge până la Etapa 5.

Funcțiile care **nu** sunt cerute direct de teste pot fi internalizate la finalul etapei 4
(după ce apelurile interne trec prin module): `switchApp`, `toggleDarkMode`, `prevMonth`,
`nextMonth`, `showHelpMode`, `showHelpTab`, `openManualPage`, `toggleLegend`,
`toggleSummarySection`, `orgFieldToggled`, `deleteConfirmStep`, `resetDeleteBtn`,
`toggleTbDropdown`, `closeTbDropdowns`, `printSchedule`, `loadJSON`, `importEmployees`,
`importJSON`, `closeVersionsModal`, `showManualMode`, `toggleManualChapter`,
`addCustomCrewFromAdd`, `addCustomCrewToList`, `addCrewOverride`, `removeCrewOverride`,
plus funcțiile paginii `sarbatori.html`. Excepție: dacă un test nou (de ex. pe rândul
Consemn) le apelează direct, rămân până la mutarea testului.

## 6. Dependențe de markup în teste

### 6.1 `tests/snapshot.js`

`runSnapshot()` și `shellFingerprint()` hash-uiesc markup, deci **orice** atribut de handler
sau `data-*` nou intră în baseline:

- `snapUI()` (`tests/snapshot.js:25–39`) hash-uiește `innerHTML` pentru `#table-head`,
  `#table-body`, `#summary`, `#table-legend`, `#holiday-list`, `#gap-list`, `#signatures`,
  `#org-subtitle` (+ `document.title`) și `state.consemn` (DEDL). Vor fi afectate de
  migrare: `body` (selecturi + rând nume), `sum` (`toggleSummarySection`), `legend`
  (`toggleLegend`). `head`, `hol`, `gap`, `sig`, `title` nu conțin handlere.
- `snapModals()` (`tests/snapshot.js:70–78`) deschide și hash-uiește `innerHTML` pentru
  `org-modal`, `add-emp-modal`, `emp-modal`, `changelog-modal`, `help-modal`. Toate conțin
  handlere azi (inclusiv `#org-fields` umplut la `openOrgModal`), deci cheile
  `org`/`add`/`edit`/`changelog`/`help` se schimbă.
- `shellFingerprint()` (`tests/snapshot.js:233–259`) clonează `window.__shellBootHtml`,
  scoate `<script>`, golește `innerHTML` pentru o listă de id-uri (inclusiv `table-head`,
  `table-body`, `table-legend`, `summary`, `org-fields`, `analyze-body`, etc.), șterge
  `style`/`data-confirm`/`disabled` de stare și hash-uiește restul. Handlerele din shell
  și de pe modalele statice rămân în hash. `org-fields` e golit aici, deci bifele
  organizației nu apar în `shell`, ci în hash-ul modalului `org`. `#versions-modal` nu
  există la boot, deci nu apare în `shell`.
- Acțiunea „schimbare manuală a unei celule” (`tests/snapshot.js:188–193`) face:
  `sel = querySelectorAll('#table-body select')[5]`,
  `sel.getAttribute('onchange').match(/onShiftChange\('([^']+)',(\d+),this\)/)` și apoi
  `onShiftChange(m[1], +m[2], sel)`. Când `onchange` dispare, `getAttribute` întoarce
  `null` și testul aruncă **înainte** de baseline. Se înlocuiește cu citirea
  `data-dk`/`data-emp-id` sau, mai simplu, cu setarea valorii + `dispatchEvent(new
  Event('change', { bubbles: true }))` pe același select. Varianta cu eveniment poate fi
  făcută înainte de migrare, pentru că funcționează și cu handler-ul inline actual.
- `actions.cell.sum` hash-uiește `#summary` (`tests/snapshot.js:193`) → se schimbă când
  se mută `toggleSummarySection`; `actions.del.tbl` hash-uiește `#table-body`
  (`tests/snapshot.js:195`) → se schimbă la mutarea celulelor; `actions.orgModal`
  hash-uiește `#org-modal` (`tests/snapshot.js:219`) → se schimbă.
  Restul din `actions` (stare, mesaje, export/import) **nu** trebuie să se schimbe.
- Testul mai folosește direct funcțiile din §5 (ex. `openEditModal`, `applyLeaveInterval`,
  `onShiftChange`, `importEmployeesJSON`, `exportExcel`).
- `window.__shellBootHtml` (`tests/snapshot.js:236`) și variabilele de stare ale sumarului
  (`tests/snapshot.js:28`) trebuie păstrate ca în §5.

Chei de baseline care trebuie să rămână identice: `sched`, `head`, `hol`, `gap`, `sig`,
`title`, `consemn` (în scenariile DEDL), `e-analyze`, toate hash-urile `:xlsx`,
`d-holidays-2027`, precum și
`actions.*.st`, mesajele, export/import. După migrare trebuie să apară diferențe doar în:
`shell`; `body`, `sum`, `legend` pe scenarii; modalele `org`/`add`/`edit`/`changelog`/`help`;
`actions.cell.sum`, `actions.del.tbl`, `actions.orgModal`. Orice altă cheie diferită
semnalează un bug de comportament.

### 6.2 `verify-import-fix.mjs`

- Liniile `35–45`:
  - `.emp-name-cell` și `#table-body select` trebuie să rămână găsibile;
  - linia 40 verifică absența `onmouseover` în `outerHTML` și în `getAttribute('onclick')`;
  - liniile 42–43 verifică `onchange` cu regex-ul
    `/onShiftChange\('[^']+',\d+,this\)/`. **Acesta e testul care se rupe** la mutarea
    selectului pe delegație. Conform planului, se înlocuiește cu:
    (a) niciun atribut inline `on*` pe select/celulă; (b) `data-emp-id` este numeric
    (`/^\d+$/`); (c) opțional `data-dk` în format `YYYY-MM-DD`.
  - liniile 44–45 (hover) rămân valide.
- Liniile 105–108 (Exploatare): absența `img`/`[onmouseover]`/`[onerror]` în sumar și
  `#table-body`; neschimbate.
- Liniile 129–135 (versiuni): `openVersionsModal()` trebuie să rămână global;
  butonul „Publică final” trebuie găsit după text în `#versions-list button` și
  `btn.click()` trebuie să declanșeze acțiunea prin delegație; testul verifică și că
  id-ul ostil nu execută cod — nu interpola `data-version-id` în JS.
- Linia 166: `#sel-month` trebuie să rămână un select funcțional.
- Liniile 188–199: `exportMonthJSON` / `saveFileWithPicker` rămân apelabile.

Azi `data-emp-id` **nu există**; verificarea lui se adaugă odată cu migrarea, nu e o
aserțiune existentă deja.

### 6.3 `verify-quality.mjs`

- Liniile 30–35: toate `.modal-overlay` existente la boot trebuie să aibă `role="dialog"`
  și `aria-modal="true"` (setate de `core.js`). Dacă modalul de versiuni (creat acum la
  cerere, fără `role`/`aria`) ar fi creat la boot după bucla din `core.js`, `verify-quality`
  l-ar include fără `role` și ar eșua; fie rămâne creat la cerere, fie primește explicit
  `role`/`aria-modal`.
- Liniile 38–43: `openAddEmployeeModal()` + `Escape` pe `document` → `#add-emp-modal` din
  `flex` în `none`. Fără `onclick` pe overlay, trebuie ca fie listener-ul de Escape să
  închidă direct, fie `top.click()` să ajungă la `data-action="backdrop-close"`.
- Liniile 49–59: `.emp-name-cell` trebuie să păstreze `tabindex="0"`, `aria-label` cu
  numele, iar `keydown` Enter pe celulă trebuie să deschidă `#emp-modal` prin delegație.
- Liniile 68–76: ia primul `#table-body select`, setează valoarea `'2'` și apelează direct
  `w.onShiftChange('2026-10-01', 1, sel)`; verifică `localStorage['graficTura_dispecer']`
  după ~500 ms (salvarea amânată e la 300 ms). Nu schimba semnătura/timingul până la
  mutarea testului pe `dispatchEvent(change)`; funcția trebuie să rămână în bridge.
- Liniile 78, 84–106: `flushSave`, `render` (performanță) — fără dependențe de handler.

### 6.4 Alte dependențe din harness (importante, deși nu erau enumerate în sarcină)

- `verify-pins.mjs:19–21` caută selectul cu
  `s.getAttribute('onchange') === "onShiftChange('<dk>',<id>,this)"`. Se rupe la fel ca
  `verify-import-fix`; trebuie mutat pe `data-dk`/`data-emp-id` sau pe poziție.
  Liniile 70 și 118 apelează direct `win.onShiftChange(...)`.
- `inject.js:172–173` apelează `closeChangelog()` / `closeHelp()` la `boot` (condiționat).
- `probe.mjs:19–25,60–62` verifică existența id-urilor (`help-modal`, `changelog-modal`,
  `org-modal`, `add-emp-modal`, `emp-modal`, etc.) și a elementelor de shell; nu citește
  handlere, dar id-urile/structura trebuie păstrate.
- `verify-org.mjs` folosește `openOrgModal`, `saveOrgSettings`, `getOrg` și id-urile
  `org-entitate`/`org-val-*`; mutarea bifei pe `data-org-field` nu trebuie să schimbe
  aceste id-uri.
- `verify-shell-stability.mjs` compară `window.__shellBootHtml` între profile; atributele
  noi `data-*` trebuie să fie statice și independente de date.
- `verify-semesters.mjs` apelează `clearSchedule()` și `generateSixMonths()`; rămân în
  bridge conform §5.

## 7. Ordine de migrare și riscuri

### 7.1 Ce se poate muta primul **fără** să schimbe baseline-ul

Din cele 122 de atribute, **23** nu intră în niciun hash de baseline; pot fi mutate primele,
cu suita de teste funcționale verde (fără regenerarea baseline-ului):

1. `js/versions.js` — 10 handlere din modalul de versiuni (liniile 225–284) + listener-ul
   de backdrop de la linia 230. Modalul e creat la cerere, nu apare în `__shellBootHtml`
   sau în `snapModals()`.
2. `sarbatori.html` + `js/sarbatori-page.js` — 5 + 4 = 9 handlere de pe pagina separată
   (nu e încărcată de index/dispecer/dedl).
3. `js/manual-page.js` — 2 handlere (pagina separată a manualului).
4. `js/core.js:2069,2075` — 2 handlere din bannerele runtime (inserate după
   `__shellBootHtml`, absente din baseline-ul jsdom).
5. `modes/_template.js:97–98` — 2 handlere în șablonul neîncărcat (nu se numără în 122).

Nu se mută în acest pas declanșatorul `openVersionsModal` din `js/shell.js:107`: el e în
`shell`, deci schimbă baseline-ul. `openManualPage` este în help modal, deci și el e în
`shell`; migrarea paginii manualului nu îl atinge.

Restul de **99** de atribute ating cel puțin un hash de markup (`shell`, `body`, `sum`,
`legend` sau modalele). Pentru ele, baseline-ul se regenerează **o singură dată** la final,
după ce testele funcționale sunt verzi și după ce `tests/snapshot.js` a fost făcut
independent de parsarea `onchange`.

### 7.2 Ordine recomandată după pasul fără baseline

1. **Pregătește testul înainte de a scoate `onchange`**: în `tests/snapshot.js:188–193`
   mută verificarea pe `dispatchEvent(change)` (sau pe `data-dk`/`data-emp-id` după ce
   atributele există). Varianta cu `dispatchEvent` funcționează și pe codul actual:
   rulează suita și confirmă că baseline-ul rămâne neschimbat.
2. **Adaugă stratul de delegație** (hărți separate pentru `click`/`change`/`keydown`,
   plus `Escape`) și curăță comentariile/logica care presupun `top.click()` pe overlay.
   Menține `window.__shellBootHtml` în același punct (`core.js:12`).
3. **Migrează zonele cu impact pe shell** — recomandat pe bucăți mici, dar cu regenerarea
   baseline-ului amânată până la final:
   - shell/toolbar static (butoane fără payload, dropdown-uri, navigare, import);
   - modale statice (add/edit/org/analyze/changelog);
   - help modal generat la boot (`data-mode`/`data-tab`, păstrează butonul activ));
   - versiuni: după ce pasul 1 e green, declanșatorul din shell și restul modalului;
   - tabel/legendă/sumar (`data-dk`, `data-emp-id`, `data-section`);
   - rândul numelui (`rowHead` în toate cele 3 moduri);
   - rândul Consemn DEDL (`SR.onChange` → acțiune, `data-dk`/`data-emp-id`);
   - bifele de organizație din Dispecer/DEDL (`data-org-field`).
4. **Actualizează testele care depind de markup** (toate odată, înainte de regenerare):
   - `tests/snapshot.js`: linia 191 + orice citire `on*`; păstrează hash-urile.
   - `verify-import-fix.mjs`: liniile 42–43 → fără `on*`, `data-emp-id` numeric;
     păstrează testul de hover și testul versiunilor.
   - `verify-quality.mjs`: confirmă Escape/Enter pe delegație; înlocuiește apelul direct
     `w.onShiftChange` cu eveniment dacă scoți funcția din bridge.
   - `verify-pins.mjs`: linia 21 (căutarea după `onchange`) și apelurile directe.
   - `inject.js`: `closeChangelog`/`closeHelp` la boot rămân până la Etapa 5 sau se
     înlocuiesc cu API-ul oficial.
5. **Rulează testele funcționale** (probe, matrix, year, audit, norma, check-7, verify-state,
   verify-manual, verify-shell-stability, verify-pins, verify-semesters, verify-import-fix,
   verify-dedl, verify-org, verify-quality). Apoi regenerează baseline-urile cu
   `node make-baseline.mjs` și inspectează diff-urile: trebuie să fie doar cheile de markup
   enumerate în §6.1 (plus `actions.cell.sum`, `actions.del.tbl`, `actions.orgModal`).
   `make-baseline --verify` trebuie să dea 0.
6. **Scoate din bridge** numele de handler care nu mai sunt cerute de teste (lista „pot fi
   internalizate” din §5), păstrând până la Etapa 5 pe cele din tabelul §5.

### 7.3 Riscuri concrete de evitat

- **Teste sparte înainte de baseline**: `tests/snapshot.js:191` aruncă la `null.match` dacă
  `onchange` dispare; `verify-pins.mjs:21` nu mai găsește selecturile. Rezolvă testele odată
  cu markup-ul, nu după.
- **Escape**: listener-ul din `core.js:21` apasă `top.click()`; fără handler pe overlay,
  modalul rămâne deschis. Păstrează `data-action="backdrop-close"` pe overlay sau închide
  direct în listener-ul de Escape. Testul `verify-quality` verifică exact această cale.
- **Butonul activ la help**: `showHelpTab(mode, tab, btn)` are nevoie de elementul
  `.help-tab`, nu doar de `mode`/`tab`; delegația trebuie să trimită `closest('.help-tab')`.
- **Handlere compuse**: nu pierde ordinea/efectul la
  `closeTbDropdowns(); exportMonthJSON()` (4 butoane × 3 moduri), la
  `state.genMode=…; saveState(); updateModeFieldVisibility()` și la
  `closeTbDropdowns(); loadJSON()/importEmployees()`. O acțiune = același efect compus.
- **`sel` ca element**: `onShiftChange` și `onConsemnChange` folosesc `sel.parentElement`,
  `sel.closest('tr')` și celulele de la finalul rândului; delegația trebuie să trimită
  selectul real, nu doar `dk`/`id`.
- **Bife de organizație**: `orgFieldToggled(key)` citește checkbox-ul după id
  (`org-on-<key>`); păstrează id-urile sau ajustează funcția să primească elementul.
- **Payload-uri din date**: `data-version-id` (versiuni importate), `data-date`
  (override-uri din JSON), `data-emp-id` (sanitizat numeric), `data-index` (întreg).
  Nu construi niciodată cod executabil din ele; folosește `escAttr` și `dataset`.
- **Pagini separate**: `sarbatori.html` și `manual.html` nu încarcă `core.js`; fără
  includerea modulului de delegație (sau delegație locală) handlerele lor nu funcționează.
- **Modalul de versiuni**: e creat la cerere; dacă îl muți în DOM-ul de boot, trebuie să
  aibă `role="dialog"`/`aria-modal="true"` ca celelalte (altfel `verify-quality` poate
  semnala noul modal) și să nu intre în `__shellBootHtml` dacă vrei să păstrezi
  baseline-ul până la regenerare.
- **Dublarea handler-elor în moduri**: toolbar-ul e copiat în 3 fișiere; o schimbare
  parțială lasă un mod cu handler inline. Verifică la final cu grep-ul din criteriile
  etapei 4 (`onclick=|onchange=|onkeydown=` → 0 în HTML și surse de UI, excluzând
  comentariile și documentația).
- **`data-action` și `shellFingerprint`**: orice atribut nou pe markup-ul de boot schimbă
  hash-ul `shell`; e normal doar după regenerarea controlată. Nu adăuga atribute
  dependente de stare în shell.
- **DEDL `SR.onChange`**: dacă transformi numele funcției în acțiune, actualizează și
  `modes/dedl.js` (configul `subRow`) și verifică faptul că doar DEDL definește `subRow`.

## 8. Verificare rapidă la finalul etapei

```powershell
# numărul de atribute inline din sursele aplicației (fără comentarii, fără node_modules)
# rezultat așteptat: 0 în js/, modes/ (mai puțin _template dacă nu e actualizat), *.html
grep -RIn --include=*.js --include=*.html -E 'on(click|change|keydown)=' js modes *.html

# dependențele de markup răscumpărate:
# tests/snapshot.js: fără getAttribute('onchange')
# verify-import-fix.mjs: fără /onShiftChange\('...',\d+,this\)/
# verify-pins.mjs: fără getAttribute('onchange') exact
# baseline: make-baseline --verify -> 0, cu diff-uri doar în cheile din §6.1
```
