# Grafic de Tură — note tehnice pentru sesiuni viitoare

Aplicație **statică, fără server**, cu pagini de intrare subțiri
(`index.html` = Exploatare, `dispecer.html` = Dispecer, `dedl.html` = DEDL; `manual.html`,
`sarbatori.html`) care încarcă scripturi clasice. Deploy prin
GitHub Pages direct din `main`. Din 2026-12-15 migrăm sursele către **ES modules în `src/`**,
construite cu esbuild în **bundle-uri clasice (IIFE) în `dist/`**, comise în repo (vezi
`docs/REFACTOR_PLAN.md`). Node/esbuild sunt doar unelte de dezvoltare; pagina livrată rămâne
statică și trebuie să meargă și din `file://` (de aceea NU se folosește `<script type="module">`).
Editare directă a fișierelor, apoi `npm run build` (dacă s-a atins `src/`), testare în browser
sau headless, apoi commit + push.

## Arhitectură (modulară, în migrare spre ES modules): nucleu comun + câte un fișier pe mod

```
index.html / dispecer.html / dedl.html   pagini de intrare (~30 linii: head + <script src>)
manual.html / dist/app-manual.js         manualul în pagină separată (wiki); sursa src/pages/manual-page.js
css/app.css                  CSS comun
src/core/logo.js             LOGO_B64 (importat direct de core și pagina sărbători)
src/core/registry.js         APP_MODES (id, etichetă, pagină) + MANUALS (populat de entries)
src/core/domain/dates.js     helperi de dată puri (daysInMonth, dateKey, isValidDateKey, ...)
src/core/domain/holidays.js  sărbători legale comune: baza 2027–2030, setări editabile, Paște ortodox/catolic
src/core/domain/validation.js sanitizare/validare pură (angajați, grafic, pinned, versiuni)
src/core/state/store.js      starea principală (getState/setState)
src/core/state/runtime.js    sesiunea de generare (genDay/genStats/genCOCM/genYear/genMonth/genDim)
src/core/state/adopt.js      adoptState/syncLastEmployeeId/pruneEmployeeMaps/nextEmployeeId
src/core/platform/idb.js     adaptor IndexedDB (fără DOM; injectabil în teste)
src/core/platform/storage.js adaptor localStorage sigur
src/core/platform/persistence.js orchestrarea load/save/init DB + timer (dependențe injectate)
src/core/ui/shell.js         șablonul markup-ului paginii (slot-uri din MODE.shell) + manualul asamblat
src/core/ui/versions.js      versiunile imutabile + modalul de versiuni (event delegation)
src/core/app-core.js         TOT ce e comun: persistență, calendar, sărbători, tabel, carduri, statistici,
                             generare (cadru), import/export, Excel, print, bootstrap
src/manuals/<mod>.js         manualul unui mod ca modul ES (export default {label, panels})
src/modes/<mod>.js           constante + const MODE (contractul față de nucleu) + funcții specifice
src/modes/_template.js       ghid pentru un mod nou (nu e încărcat)
src/pages/sarbatori-page.js  pagina de setări sărbători (event delegation, importă holidays.js)
src/pages/manual-page.js     pagina manualului (păstrează temporar MANUALS/HELP_TABS globale)
src/compat/*.js              bridge-uri temporare (globalThis) importate de bundle-urile de pagină
src/entries/*.js             entry-uri de pagină: app-exploatare, app-dispecer, app-dedl,
                             app-manual, sarbatori
dist/*.js                    5 bundle-uri clasice IIFE (comise în repo): app-exploatare,
                             app-dispecer, app-dedl, app-manual, sarbatori
sarbatori.html               pagina de setări sărbători (buton „🎉 Sărbători” în toate aplicațiile)
tests/snapshot.js            test de instantanee (vezi „Testare”)
```
Ordinea scripturilor: fiecare pagină încarcă **un singur bundle clasic IIFE** — `dist/app-exploatare.js`
pe `index.html`, `dist/app-dispecer.js` pe `dispecer.html`, `dist/app-dedl.js` pe `dedl.html`,
`dist/app-manual.js` pe `manual.html`, `dist/sarbatori.js` pe `sarbatori.html`. Bundle-urile de
pagină importă, în ordinea de evaluare, `src/compat/*` (bridge-urile temporare), modulele de mod,
shell-ul, domeniul/starea, versiunile și nucleul. Scripturile clasice merg și pe `file://`, și pe
GitHub Pages. `src/modes/<mod>.js` NU apelează funcții din core la încărcare. Nu mai există surse
runtime în `js/` sau `modes/`; toate fișierele legacy au fost migrate în `src/`. Până la curățarea
finală, bridge-urile expun temporar numele pe `globalThis` (documentat în
`docs/LEGACY_GLOBAL_SURFACE.md`).

**Regula de aur**: o corecție comună se face O SINGURĂ DATĂ, în `src/core/`; ce diferă între moduri stă în
`MODE` (hook-uri/date) sau în `MODE.shell` (markup). Nu copia cod între fișierele de mod.

**Contractul `MODE`** (vezi `src/modes/_template.js`): `id, dbKey, stateModule, helpMode, words, keepOnClear, seedEmployee, leaveTypes,
leaveSkipWeekend, leaveHoursPerDay, isWorkShift, expectedHours`; formulare (`readAddForm, resetAddForm, afterAdd,
addedMessage, fillEditForm, readEditForm, applyEditForm, importEmployee`), garda la import (`looksForeign,
foreignMessage, foreignFileMessage`), generare (`beginGeneration, commitGeneration, initGenStats, resyncGenStats,
assignDay, afterDay, decorateStats`), pornire (`afterLoad, syncConfigUI, beforeRestoreSave, afterRestoreUI`),
`legend`, `table{extraHeader, fixedCols, weekendHide, weekendDisplayL, sections, rowHead, cellExtra}`,
`summary{info, cardHeader, cardPills, statsTable, cardExtra}`, `excel{...}`, `org{defaults, subtitle, title,
signatures, fillForm, readForm, focusId, normalize}`, `shell{...}`. Funcții obligatorii în fișierul de
mod: `defaultState()`, `migrateState(s)`; scheletul organizației (`getOrg/applyOrgToDOM/openOrgModal/
saveOrgSettings`) e în `core.js` — modul dă doar `MODE.org` și propriul `ORG_KEY` (chei separate, deci
setările celor două aplicații sunt independente).

**Cum adaug un mod nou** (ore, nu zile): (1) intrare în `APP_MODES` (`src/core/registry.js`);
(2) copiază `src/modes/_template.js` → `src/modes/<mod>.js`, completează `MODE`, `assignDay`,
`defaultState`, `migrateState`, apoi creează `src/entries/<mod>.js` (bridge temporar, ca la modelele
existente); (3) `src/manuals/<mod>.js` (`export default {label, panels}`) și importă-l în entry-ul
de registry folosit de pagina modului; (4) `<mod>.html` = copie a `dispecer.html` cu bundle-ul
`dist/<mod>.js`; (5) un scenariu în `tests/snapshot.js`; (6) versiune/changelog proprii în fișierul
de mod. Rulează `npm run build` după orice modificare din `src/`.
Valorile numerice ale turelor sunt LOCALE modului (3/4 înseamnă T3/T4 în Dispecer, T1A/T2A în Exploatare) — de aceea
fiecare mod are `STORAGE_KEY` propriu și garda `looksForeign` la import.

**Testare (obligatorie la orice refactor)**: `python -m http.server`, apoi în Browser pane
`eval(await (await fetch('tests/snapshot.js',{cache:'reload'})).text()); JSON.stringify(await compareSnapshot())`.
(cale relativă — pe GitHub Pages aplicația stă în `/grafic-tura/`, deci ceva cu `/` la început ar da 404)
Compară 14 chei (15 pentru DEDL: 5 scenarii de grafic, tabel, sumar, legendă, modale, Excel, acțiuni interactive, amprenta
markup-ului) cu `tests/baseline-<mod>.json` — **comis în repo** (excepție în `.gitignore`; fără `_` la început,
fiindcă GitHub Pages nu publică fișierele cu `_`), deci testul merge pe orice clone **și pe site**.
`diffs: []` = comportament identic. După o schimbare VOITĂ de comportament sau de markup,
regenerează baseline-urile din `..\Tools\harness` cu `node make-baseline.mjs` (rulează în jsdom,
inclusiv hash-urile Excel — nu cere Chrome) și verifică imediat cu `--verify` (local; pentru site
folosește Browser pane). **Atenție**: testul își înlocuiește starea cu scenarii
(`state.employees`/`state.schedule`, `saveOrg`) — rulează-l într-un profil de browser separat, nu pe datele
reale. Atenție și la cache: JS-urile se cer cu `{cache:'reload'}`.

## Harness headless (fără browser) — `..\Tools\harness`

Testarea din Browser pane cere un browser; harness-ul rulează aceleași funcții ale aplicației
într-un DOM simulat (jsdom), deci merge și dintr-un terminal. **Stă în afara repo-ului**, în
`..\Tools\harness` (folder frate cu `Grafic_tura`), cu propriul lui `package.json`/`node_modules`.
Proiectul are acum un `package.json` separat, exclusiv pentru build-ul surselor din `src/`
(esbuild) și testele unitare; cele două seturi de dependențe nu se amestecă. Harness-ul nu se comite.
Prima dată: `cd ..\Tools\harness; npm install`.

Cum funcționează: `lib/load.mjs` citește **ordinea scripturilor direct din `index.html` /
`dispecer.html`**, le încarcă pe rând ca `<script>` (deci `const`/`let` de nivel superior se
leagă exact ca în browser) și adaugă `inject.js`, care expune `window.__h` (`reset`, `generate`,
`setInterval`, `appStats`, `state`, `manual`, ...). Nimic din proiect nu e modificat; IndexedDB e
stub-uit, `localStorage` rămâne disponibil pentru testele de pornire a stării.

```powershell
cd ..\Tools\harness
node probe.mjs               # sanity: pagina se incarca, elementele cheie exista, generare fara erori
node matrix.mjs              # Exploatare: 6 moduri x 3/4/5 echipaje x Sept+Oct 2026 (36 scenarii)
node matrix.mjs --dispecer   # Dispecer: 5/6/7/8 persoane x Oct+Nov 2026 (8 scenarii)
node year.mjs --dispecer 7   # 12 luni in secventa, pe aceeasi stare (continuitate)
node year.mjs --exploatare 5 # idem; optional --mode=rotation5 / rotation / rotation3 / rotation4
node audit-disp.mjs          # Dispecer: an intreg, verificari independente (acoperire, odihna, serii, ore)
node trace-disp.mjs 4        # Dispecer: primele 14 zile + cate zile libere are fiecare pe an
node norma.mjs               # norma pe ambele module (Dispecer 6h/zi, Exploatare 8h/zi) + % acoperit
node check-7.mjs             # Dispecer 7 oameni: concedii suprapuse
node verify-state.mjs        # cele 3 cai de pornire: instalare noua / date corupte / date valide
node verify-manual.mjs       # manualul vs. cifrele din cod (norma/zi, oct, ian, an, limite, valori de tura)
node verify-shell-stability.mjs  # amprenta de shell nu depinde de datele din profil
node make-baseline.mjs       # regenereaza tests/baseline-*.json (jsdom, inclusiv Excel); --verify doar compara
node check-deploy.mjs        # branch/commit/deployment + versiunile servite de site
node deploy-status.mjs       # ultimele build-uri Pages + deployment-uri
node poll-site.mjs 142       # asteapta pana cand site-ul serveste commit-ul #142
```

`lib/analyze.mjs` recalculează **independent** regulile: max 4 zile consecutive, max 5
zile/săptămână (**doar** Exploatare), gap `T2→T1/T1A` (doar Exploatare), odihna 11h și acoperirea
sloturilor T1–T4 (Dispecer), ore/lună (inclusiv T4 peste granița de lună) și spread-ul. Orele
calculate așa sunt comparate cu `getEmployeeStats()` din aplicație.

**Rezultate de referință (2026-12-03, commit `ebc9884`)**: Exploatare — 36 scenarii, **0 violări**
de consecutive/săptămânal/gap; goluri de acoperire doar la `rotation*` cu 3 echipaje (limita
documentată: ciclul fix nu poate acoperi capacitatea cerută). Dispecer — 0 lipsuri, 0 dubluri,
0 probleme de odihnă sau serii la 5–8 persoane; an întreg la 7 persoane: **1224–1272h**, spread 48h.
`make-baseline --verify` → **0 diferențe** față de baseline-urile comise, inclusiv hash-ul Excel
(jsdom reproduce fidel Chrome-ul).

**Bug găsit de harness și reparat în V2026.12.1**: `rebuildGenStats()` pornea doar din zilele
lunii curente, deci pe 1 ale lunii `yesterday`/`consec` erau `null`/`0` → serii de 5 zile lucrate
la rând și `T1` după `T2` din ultima zi a lunii precedente. Acum seeding-ul pornește din coada
lunii precedente (inclusiv seria care traversează granița). Regresie:
`node year.mjs --exploatare 5 --mode=rotation5` trebuie să dea 0 încălcări.

**Dispecer: analiza numără și dimineața de 6h de după T4** ca zi lucrată (ca `isWorkedDay`),
altfel regula „max 4 zile la rând" părea respectată când de fapt oamenii lucrau până la 24 de zile
la rând — vezi `audit-disp.mjs`. Verifică ambele: `node matrix.mjs --dispecer` (rapid) și
`node audit-disp.mjs` (an întreg, recalculează independent acoperirea, odihna 11h, seriile,
contabilitatea orelor și spread-ul).

`check-7.mjs` tratează **seriile >4 ca WARN, nu FAIL, când au fost sub 5 oameni disponibili**:
acoperirea 24h are prioritate, iar aplicația semnalează situația în UI. Dublurile și odihna < 11h
rămân FAIL în orice scenariu.

**Atenție la cifrele din `DISPECER.md` §4/§12** — cele vechi erau măsurate ÎNAINTE de V2026.10.10,
când T1 și T4 erau persoane diferite. Acum `valoarea 1 = T1+T4` la aceeași persoană, deci **3 oameni
lucrează pe zi, nu 4**. Numerele au fost re-măsurate headless pe 2026-10-30, după V2026.10.12
(ture de weekend 42–48 la 7 dispeceri, 62–63 la 5; ore/an 1224–1272 la 7, 1746–1752 la 5).
Nu „repara" codul ca să iasă cifrele vechi — sunt stale, nu bug.

## Moduri: Exploatare (`index.html`) și Dispecer (`dispecer.html`)

`dispecer.html` e o aplicație SEPARATĂ (pagină proprie + `src/modes/dispecer.js` / `dist/app-dispecer.js`), pentru graficul dispecerilor. Detalii complete
(algoritmi, teste, rezultate) în `DISPECER.md` — citește-l înainte de orice modificare acolo.

Toate modulele (Exploatare, Dispecer, DEDL) au versiuni imutabile în `state.versions`
(estimativ/final/auto), cu salvare, redenumire, observații, comparare, publicare final și
restaurare (vezi `src/core/ui/versions.js` / bundle-ul de pagină); `state.finalVersions` reține finalul fiecărei luni, iar
Excel/exportul de lună afișează `Estimativ` sau `Final vN`.

**Dispecer DEDL** (`dedl.html` + `src/modes/dedl.js`) e un mod separat, pornit din Dispecer, cu
chei de storage proprii. Catalog propriu: ture 1–8 (T1–T4 generate automat, 4 coduri/zi;
T5–T8 manuale) + motive de absență/activități 9–19 (I/Z/O/CFP/EMP/SSM = 6h lucrate; B/C/ED/M reduc norma; N fără
normă; O = obligații cetățenești / activitate sindicală; CFP acceptă `FP` la import) și un rând
secundar de **Consemn** (C1/C2/C3 în `state.consemn`), plus **„Alte ore”** manuale pe angajat/lună
în `state.extraHours` (intră doar în ore și ±) și pontaj de noapte/weekend/sărbătoare și SLE.
**T4 este marcajul de terminare a nopții** (cod 4 în ziua
următoare): cele 8h se contorizează în ziua de start, la T1. Marcajul T4 sub T1 apare doar
când T1 are efectiv noaptea; editarea avertizează la T1 fără 4 și la 4 fără T1. Detalii în `DEDL.md`; manualul
propriu e `src/manuals/dedl.js` (inclus în bundle-urile `dist/app-dedl.js` și `dist/app-manual.js`, ca să nu schimbe manualul
celorlalte aplicații). Legenda DEDL este pe coloane (Ture / Consemn / Absențe / Zile libere)
și pliabilă. Sărbătorile editabile + `easterCalendar` per angajat sunt comune tuturor
modulelor. Norma rămâne 6h/zi pentru toți; foaia oficială `Pontaj` nu se generează
(pontajul se face în altă aplicație). Punctele deschise sunt în `DEDL_OPEN_ITEMS.md`.

**Ture (valori numerice în `state.schedule`)**: 0 L · 1 T1 (06–10, 4h) · 2 T2 (10–16, 6h) · 3 T3
(16–22, 6h) · 4 T4 (22–06, 8h; o singură celulă, trece miezul nopții) · 5 CO · 6 CM. Atenție:
valorile 3/4 înseamnă T3/T4 aici, dar T1A/T2A în Exploatare — de aici garda la import.

**V2026.10.10**: valori noi (manuale, 6h lucrate fiecare, nu acoperă ture, păstrate la regenerare prin `keepOnClear`,
permise și în weekend — `MODE.weekendNoCount=[5,6]`): 7 IL · 8 EMP · 9 Z (08–14) · 10 A. Eticheta tura 1 = „T1+T4”
(valoarea 1 = T1 06–10 + T4 22–06, 12h, o singură celulă; T4 singur = valoarea 4, doar manual; `COVER_SLOTS`/`SLOT_VALUES`; T4 se împarte pe zile calendaristice 2h+6h, `t4SplitAdjust` pentru granița de lună; minim 4 dispeceri). Weekend liber legat „pe cât posibil”: `weekendUnsafe` în
`assignDispecerShifts` (nu începe bloc cine și-ar pierde ultimul weekend liber din lună) + ⚠️ în `renderGapList`;
la 5 dispeceri e imposibil, la 6 parțial, la 7+ ok. Buton „▶▶ 6 luni” = `generateSixMonths()` (lunile deja generate se păstrează).

**Cum generează**
- Regulă dură: într-o tură (T1–T4) cel mult UN dispecer pe zi; ceilalți sunt liberi. Se lucrează în BLOCURI
  T3→T2→T1+T4 (3 zile; T1 și T4 la aceeași persoană, aceeași zi de start — valoarea 1 = 12h) + dimineața de 6h
  a zilei următoare, apoi o zi liberă ÎNTREAGĂ: un bloc nou nu începe în ziua de după T4 (odihnă 10h) **nici în
  ziua de după dimineața de 6h** — altfel seriile ajungeau la 5–24 de zile lucrate la rând (V2026.10.12).
  Dacă nu rămâne nimeni odihnit (sub 5 dispeceri, concedii), acoperirea are prioritate (fallback). În fiecare zi
  începe exact un bloc nou. Continuarea blocului e funcție de
  tura REALĂ de ieri (`BLOCK_NEXT`), iar cine începe T3 se alege echitabil: ore în an la nivel de bloc (toleranță
  `BLOCK_HOURS`=24h), apoi cele mai puține weekenduri+sărbători (`assignDispecerShifts`). NU reveni la un ciclu fix pe poziții:
  la 7 dispeceri ciclul = o săptămână și fiecare lucrează mereu aceleași zile (weekend 0–104/an). Nu reintroduce dubluri.
- Dacă CO/CM (sau < 5 dispeceri) lasă o tură goală, `rebalanceCoverage` caută cea mai bună
  reasignare a zilei (căutare exhaustivă, lanțuri de mutări): acoperire → ore uniforme în an →
  puține schimbări; cu 11h odihnă (față de ieri real; mâine = continuarea blocului) și max 4 zile consecutive
  (`MAX_CONSEC_DAYS` — decizie de business, vezi sensibilitatea din DISPECER.md §12).
  Ce nu se poate acoperi legal rămâne gol și apare ca ⚠️ sub tabel (`coverageGaps`); dublurile introduse
  manual apar tot ca ⚠️ (`duplicateShifts`).
- Norma lunară = **zile lucrătoare × 6h** (V2026.10.13: `workingDays()` din `src/core/domain/holidays.js` × `NORM_H_PER_DAY`;
  oct. 2026 = 132h, anul 2026 = 1500h). Formula veche `zile × 24 / nr. dispeceri` (~103h) **nu** mai e norma —
  `avgHoursPerDay()` a rămas doar creditul intern de echitate din `yearHours`. CO/CM reduc norma cu 6h pe zi
  lucrătoare; CO/CM în weekend nu se contorizează și se afișează ca L.
- Sărbătorile legale sunt DOAR informative: marcaj pe coloane, listă, carduri „🎉 Sărb.: N lună · M an”
  și coloanele din Statistici. Raționalizarea/echilibrarea automată din sărbători a fost implementată
  (V2026.10.3) și SCOASĂ la cerere (V2026.10.4) — utilizatorul vrea să decidă manual. Nu o reintroduce
  fără cerere explicită.
- Fără echipaje, Urban/Rural, rotații, forced8, INST, „Analiză moduri” — eliminate (V2026.10.2). „Instruire”
  nu există în Dispecer (doar CO/CM).

**Infrastructură**
- Selector „Modul" în antetul ambelor: redirect între `index.html` ↔ `dispecer.html`.
- Chei de storage separate: `graficTura_dispecer`, `graficTura_dispecer_org`,
  `graficTura_dispecer_version`, IndexedDB `GraficTuraDispecerDB` / cheia `main_dispecer`.
- Propriul `APP_VERSION`/`CHANGELOG` (V2026.10.x, independent de index.html) și `COMMIT_COUNT`
  (hook-ul `.githooks/pre-commit` le actualizează pe ambele fișiere).
- A pornit ca o copie a `index.html`: fix-urile din secțiunile de mai jos (Exploatare) NU se aplică
  în Dispecer — nu le porta. Invers, orice fix de infrastructură comună (print, import, org, Excel)
  trebuie făcut manual în ambele fișiere.
- Setări organizație (⚙️): scheletul comun (titlu, subtitlu, semnături, modal, salvare) stă în `core.js`,
  iar fiecare mod dă doar `MODE.org` (câmpuri, texte, formular) + propriul `ORG_KEY`
  (`graficTura_org` vs `graficTura_dispecer_org`). Deci setările sunt independente între aplicații.
  În Dispecer câmpurile sunt configurabile (`ORG_FIELDS`, `org.labels`, `org.off`, `org.entitate`),
  în Exploatare rămân fixe. Detalii în DISPECER.md §15.
- `migrateState` șterge câmpurile vechi (config, genMode, customCrews, functia/crew/forced8) din date salvate.
- Importul (backup, lună, „Adaugă dispeceri") refuză fișierele din Exploatare (`looksLikeExploatare`).
- Print/PDF: tema deschisă mereu; o forțează `src/core/ui/theme.js` (beforeprint/afterprint),
  iar `enterPrintTheme` există doar ca alias de compatibilitate.
- Manualul (📖) are aceeași structură în ambele fișiere: două moduri (`help-exp-*` = Electricieni, `help-disp-*` = Dispecer),
`showHelpMode`/`showHelpTab(mode, name, btn)`, `HELP_DEFAULT_MODE`. Conținutul stă în `src/manuals/*.js` și este
afișat și de `manual.html`; modifică fișierul modului respectiv.

**Testare** (fără UI, în consolă, pe `http://`): `python -m http.server`, apoi deschide pagina în
Browser pane pentru testele care depind de persistență — NU `file://`/`data:` pentru acestea
(localStorage/IndexedDB pot fi blocate → bannere false „Date corupte”). Pornirea de bază și
scripturile trebuie să funcționeze și pe `file://` (cerință de livrare).
Navighează cu `?nocache=N` după editări (browserul ține în cache). Pașii de bază:
```js
window.confirm = () => true;   // altfel startGeneration() iese silențios când există deja grafic
state.employees = []; for (let i=1;i<=7;i++) state.employees.push({id:i,name:'D'+i,category:'dispecer'});
state.schedule = {}; genCOCM = {};
document.getElementById('sel-year').value = 2026; document.getElementById('sel-month').value = 11;
startGeneration(); generateAll();
// verifică: acoperire T1–T4 în fiecare zi, odihnă ≥ 11h (24+start−sfârșit), serii ≤ 4, ore egale fără CO
```
Pentru CO: `state.schedule['2026-11-10'] = {3:5}` ÎNAINTE de `startGeneration()` (se păstrează la generare).
Pentru ture fixate manual (pin): `state.pinned['2026-11-10'] = {3:3}` + `state.schedule[...] = {3:3}`
înainte de generare (sau prin `onShiftChange`); se păstrează și la `clearSchedule()`. În testul de
instantanee, `reset()` golește `state.pinned` — altfel un pin din scenariul de acțiuni se scurge în
rularea următoare.
Marcajele `state.generatedMonths` („lună generată complet”) sunt autoritative pentru înghețarea
butonului „6 luni”: adăugarea unui angajat nu le șterge, deci lunile vechi rămân neatinse. Pentru
state-urile vechi se deduc automat la `adoptState()` din lunile deja pline.

## Persistență date

Patru chei de storage, INDEPENDENTE una de alta — nu se suprascriu reciproc:

- `graficTura` (`STORAGE_KEY`) — state-ul principal: `employees`, `schedule`, `config`, `pinned`, `generatedMonths`, etc.
- `graficTura_version` (`VERSION_KEY`) — ultima versiune văzută de user, pt. popup changelog
- `graficTura_org` (`ORG_KEY`) — date organizație (formație, șef FOL, responsabil tehnic).
  **Deliberat separat de `state.org`** — vezi „Bug fix: org reset" mai jos.
- `graficTura_sarbatori` — setări COMUNE tuturor modulelor pentru sărbătorile legale
  (zile de bază dezactivate + zile custom per an). Se editează din `sarbatori.html`.
  Baza 2027–2030 și calculul Paștelui ortodox/catolic stau în `src/core/domain/holidays.js`.

Plus IndexedDB (`GraficTuraDB`) ca back-up secundar la `saveState()`. Încărcarea folosește
localStorage ca sursă principală; IndexedDB e consultat doar când localStorage lipsește sau e corupt.

**Cum pornește `loadState()`** (trei căi, verificate cu `..\Tools\harness\verify-state.mjs`):
nimic în storage → `seedInitialState()` = stare goală + `MODE.seedEmployee()` (angajatul-exemplu, ca
tabelul să nu fie gol la prima rulare); date corupte (JSON rupt sau formă greșită) → `defaultState()`
**fără** angajat-exemplu + banner + copia raw-ului în `<STORAGE_KEY>_corrupt_backup`; date valide →
`adoptState()` (sanitizare + migrare). `defaultState()` nu mai conține angajați — seedul e separat,
ca recuperarea după date pierdute să nu inventeze un om.

### Bug fix istoric: org data se reseta la fiecare deploy/import
Cauză: `state.org` era suprascris de orice import JSON (lună sau backup complet) sau
migrare de state. Fix: org trăiește acum EXCLUSIV în `ORG_KEY`, citit prin `getOrg()`
(fallback la `state.org` doar pt. compatibilitate cu date foarte vechi). `applyJSON` nu
mai scrie peste `ORG_KEY` dacă acesta există deja.

## Versionare + changelog

`APP_VERSION` (format `VYYYY.MM.N`) și `CHANGELOG[APP_VERSION]` — ambele manuale, în
`src/modes/<mod>.js` (versiuni independente pe mod). La fiecare schimbare vizibilă pt. user: bump `APP_VERSION`,
adaugă un entry nou în `CHANGELOG`. Popup-ul de changelog (`checkVersion()`) se declanșează
când `localStorage[VERSION_KEY] !== APP_VERSION` — **cheile trebuie să fie identice**
(am avut odată un typo: `CHANGELOG['V2026.06.16']` vs `APP_VERSION='V2026.06.1'` → popup
nu apărea niciodată, fail silențios pentru că `CHANGELOG[APP_VERSION]` era `undefined`).

**`MM` = luna calendaristică REALĂ curentă** (verifică data de azi, nu presupune din ultima
versiune văzută în cod) — `N` se resetează la `1` la fiecare schimbare de lună, altfel crește
cu 1 la fiecare bump din aceeași lună. (Corectat pe 2026-09-16: `MM` rămăsese blocat pe `06`
timp de mai multe sesiuni, deși eram deja în septembrie — bump-urile anterioare doar
incrementaseră `N` fără să actualizeze luna.)

`COMMIT_COUNT` (în `src/core/app-core.js` + bundle-urile `dist/app-exploatare.js`/`app-dispecer.js`/`app-dedl.js`, afișat în footer lângă versiune) se auto-actualizează la fiecare commit
via git hook `.githooks/pre-commit` (activat prin `git config core.hooksPath .githooks`
— setare locală, trebuie rulată o dată pe orice clone nou).

**Manualul face parte din schimbare.** Orice cifră vizibilă care se schimbă în cod (normă, ore pe tură,
limite de odihnă/serii, valori de tură noi) trebuie reflectată și în `src/manuals/<mod>.js`, iar ștergerea
sau adăugarea unei valori cere și intrare în lista din manual. Testul de instantanee prinde doar când
manualul se SCHIMBĂ (hash pe `help-modal`), nu când rămâne în urmă — de aceea `node verify-manual.mjs`
compară textul manualului cu ce calculează aplicația (normă/zi, oct/ian/an, `T1+T4`, 11h, 4 zile,
denumirile de tură din `SHIFT_NAMES`). Rulează-l după orice modificare de cifre.

## Valorile turelor — Exploatare (`SHIFT_NAMES`, folosite peste tot ca număr, nu string)

| Val | Cod | Sens |
|---|---|---|
| 0 | L | Liber |
| 1 | T1 | 12h, 06:00–14:00 (start) |
| 2 | T2 | 12h, 14:00–22:00 (start) |
| 3 | T1A | variantă T1, doar L-V |
| 4 | T2A | variantă T2, doar L-V |
| 5 | CO | Concediu odihnă (manual) |
| 6 | CM | Concediu medical (manual) |
| 7 | 8 | Program 8h, doar L-V (08:00–16:00) |
| 8 | INST | Instruire, orice zi, manual — contorizat ca lucrat |

`crewOverrides: {'YYYY-MM-DD': 'crewName'}` pe fiecare angajat — `getCrewForDay(emp, dk)`
întoarce cel mai recent override ≤ data curentă (permite schimbare de echipaj la mijlocul
lunii, oricâte modificări pe lună).

## Reguli deja existente în Exploatare (nu ținute de fixurile din sesiunea curentă)

- **CO/CM nu se contorizează în weekend**: `getEmployeeStats()` exclude explicit
  `v===5|6 && isWeekend` din calculul orelor — regulă de business (CO/CM consumă normă
  doar în zile lucrătoare). Recent completat cu afișare: în weekend, o celulă cu CO/CM
  în state se AFIȘEAZĂ ca `L` (dropdown-ul nici nu oferă CO/CM ca opțiune pe S/D) — doar
  vizual, valoarea reală rămâne CO/CM în `state.schedule` (regenerarea o păstrează corect).
- **Extensie CO/CM la weekend adiacent**: dacă vinerea (sau lunea) are CO, sâmbăta/duminica
  adiacentă primește automat același marcaj la regenerare (`startGeneration()` +
  `generateDay()`, secțiunea „weekend extension").
- **Max 4 zile consecutive lucrate** (`MAX_CONSEC=4`, în `assignCategoryShifts` PENTRU
  full/t12 ȘI în `assignRotationShifts` pentru `rotation` — adăugat ulterior, inițial lipsea
  din rotation): dacă orice membru al echipajului/individul are `genStats[id].consec>=4`,
  primește `L` în loc de tura dorită de rotație. Nu face compensare încrucișată — dacă un
  echipaj e blocat de MAX_CONSEC, sloturile lui rămân neocupate (nu se redistribuie automat
  către alt echipaj care dorea alt tip de tură în acea zi).
- **T2 blochează T1/T1A a doua zi** (`checkYesterday`, doar `full`/`t12`): dacă ieri a fost
  T2, azi nu poate fi T1 sau T1A (gap de 8h între ture) — T2A nu blochează nimic.
- **`forced8`**: angajatul primește mereu tura `8` (valoare 7) în zile lucrătoare, exclus
  din orice altă alocare automată; weekend → `L`. Grupați separat în tabel sub „Program 8
  ore", după Rural.
- **Alternanță par/impar zi** (`full`/`t12`): ordinea de asignare T1↔T2 se inversează în
  funcție de paritatea zilei, ca să nu se stabilizeze un singur echipaj mereu pe aceeași
  tură.

## Algoritmul de generare Exploatare — 6 moduri (`state.genMode`)

- `full` — T1/T2 + T1A/T2A alocate automat
- `t12` (**implicit**) — doar T1/T2 automat, T1A/T2A rămân manuale
- `rotation` — „Rotație 8 zile": ciclu fix T1→T1A→T2→L→T1→T2A→T2→L per echipaj/individ
- `rotation3` — „Rotație T1-T2-L (3 zile)": ciclu fix T1→T2→L per echipaj/individ
- `rotation5` — „Rotație T1-T1A-T2-T2A-L (5 zile)": `[1,3,2,4,0]` (V2026.10.6 — înainte era
  `[1,3,4,2,0]`, cu T2A înaintea T2); `rotation4` — „Rotație T1-T1A-T2-L (4 zile)":
  `[1,3,2,0]` (V2026.10.4). Doar un `case` nou în `assignDay` + opțiuni în select/`ANALYZE_MODES`/`usesTA`

Toate rulează prin `generateDay(day)` → `assignCategoryShifts()` (full/t12) sau
`assignRotationShifts()` (ambele moduri `rotation*`), apelat separat pt. fiecare grup
(`urban`, `rural`) în `full`/`t12`, dar **o singură dată cu toți angajații amestecați** în
`rotation*` — motiv pentru bug-ul #3 de mai jos.

`assignRotationShifts(emps, dk, assigned, day, weekend, cfgs, ROTATION)` e generică —
`ROTATION` e array-ul de cicluri (`[1,3,2,0,1,4,2,0]` pt. 8 zile, `[1,2,0]` pt. 3 zile),
`CYCLE_LEN = ROTATION.length` înlocuiește orice `8` hardcodat (block, modulo). Adăugarea
modului `rotation3` a fost doar generalizarea funcției + un nou `case` în `generateDay()`
+ o opțiune nouă în select — toate fixurile de mai jos (fairness, rotație de bloc,
separare per categorie, MAX_CONSEC) se aplică automat la orice ciclu nou, fără duplicare.

### Modul `rotation` — cum gândește

`ROTATION = [1,3,2,0,1,4,2,0]` = T1→T1A→T2→L→T1→T2A→T2→L, ciclu de 8 zile.
Fiecare echipaj (sau individ fără echipaj complet) are o "fază" = poziția lui în acest
ciclu la ziua curentă.

**Grupare**: angajații se grupează după `getCrewForDay()` (echipaj efectiv la acea dată,
ținând cont de `crewOverrides`). Echipaje complete (≥2 membri) merg în `fullCrews`,
restul (echipaj gol sau echipaj cu 1 singur membru rămas) în `individuals`.

**Trei probleme structurale găsite și fixate** (toate în `assignRotationShifts`,
`src/modes/exploatare.js`):

1. **Coliziune inevitabilă la 5+ echipaje/grup** — `ROTATION` are simetrie de perioadă 4
   (T1/T2/L se repetă, doar T1A/T2A diferă între prima și-a doua jumătate a ciclului).
   Cu 5 echipaje, cel puțin o pereche (idx0↔idx4 în orice moment) va cere mereu aceeași
   tură în aceeași zi — inevitabil dat fiind ciclul.
   **Fix parte 1 — fairness pe ore**: la conflict, câștigă cine are mai puține ore
   acumulate luna curentă (`getEmployeeStats(id).hours`), nu mai mereu id-ul mai mic.
   **Fix parte 2 — rotație de bloc**: poziția fiecărui echipaj în ciclu (`idx`) se
   decalează la fiecare bloc de 8 zile (`block = Math.floor((day-1)/8)`,
   `idx = (i + block) % n`), ca perechea care se ciocnește să se rotească printre toate
   echipajele pe parcursul lunii, nu să cadă mereu pe aceeași pereche fixă.

2. **T1A/T2A pierdute în weekend, fără recuperare** — T1A/T2A rulează doar L-V
   (`limits[cat].t1a = weekend ? 0 : c.t1a`). Ciclul de 8 zile și săptămâna de 7 zile
   "alunecă" una față de alta — unele echipaje nimeresc mai des cu faza lor de T1A/T2A
   tocmai în weekend (unde e blocat), pierzând acea zi complet, fără nicio compensare.
   Alte echipaje evită coincidența și lucrează normal. Efect: diferențe mari de ore
   (ex. 80h vs 184h într-o lună) — **mai grav decât problema #1** când T1A/T2A sunt
   configurate activ (>0).
   **Fix — `weekendFallback()`**: dacă faza cade pe T1A/T2A tocmai în weekend ȘI
   formația chiar folosește T1A/T2A în timpul săptămânii (config > 0), faza cade pe
   echivalentul principal (T1A→T1, T2A→T2) și concurează normal pentru acel slot, în loc
   să se piardă. Dacă T1A/T2A sunt dezactivate complet (config=0), comportamentul rămâne
   neschimbat (L) — fallback-ul nu inventează cerere unde nu exista una reală.

3. **Rotația de fază amesteca Urban și Rural** — cel mai subtil și mai grav bug. Deși
   limitele numerice (`limits[cat]`) sunt per-categorie, `fullCrews`/`individuals` erau
   liste UNICE care combinau echipaje urban ȘI rurale, iar `idx`/`block` se calculau pe
   lista combinată (`nCrews` = 10 în loc de 5 per grup, de exemplu). Asta strica total
   matematica de anti-coliziune derivată pentru dimensiunea REALĂ a fiecărui grup (n=5).
   **Fix**: `idx`/`block` se calculează acum SEPARAT per categorie — bucla iterează
   `GROUPS` (`['urban','rural']`) și filtrează `fullCrews`/`individuals` per categorie
   înainte de a calcula `idx`, fiecare cu propriul `n`.

4. **Lipsea gap-ul de siguranță T2→T1/T1A** — regula „dacă ieri a fost T2, azi nu poate fi
   T1 sau T1A" există în `full`/`t12` (`checkYesterday`) dar lipsea complet din
   `assignRotationShifts`. Ciclurile proprii (8 și 3 zile) nu produc natural T2 urmat
   direct de T1 — dar rotația de bloc poate crea un salt de fază la granița dintre
   blocuri, unde teoretic ar putea apărea.
   **Fix**: verificare explicită în `doAssign` — `sv∈{1,3} && cineva din listă are
   `genStats[id].yesterday === 2`` → refuzat, primește `L`.

5. **Bias persistent la reziduu + prag greșit pt. detecția coliziunii** — două probleme
   găsite împreună:
   - Când zilele lunii nu se împart exact la `CYCLE_LEN` (ex. 31 zile / ciclu de 3 → 10
     blocuri complete + 1 zi reziduală), fără corecție **ACELAȘI** echipaj (idx0) câștiga
     mereu ziua în plus — nu doar o lună, ci în FIECARE lună de 31 de zile, tot anul.
     Descoperit de user testând exact 3 echipaje/grup (potrivire perfectă cu ciclul de 3
     zile — teoretic fără nicio coliziune, dar reziduul lunii tot introducea bias).
   - În timp ce investigam, a ieșit la iveală un prag greșit: presupusesem că o coliziune
     de tură apare doar dacă `n > CYCLE_LEN`. Fals — `n<=CYCLE_LEN` garantează idx unic,
     dar NU garantează tură unică, dacă `ROTATION` însuși repetă aceeași valoare pe poziții
     diferite (ex. T1 la poziția 0 ȘI 4 în ciclul de 8 zile). Pragul greșit dezactiva
     incorect rotația de bloc pentru `rotation` (8 zile) cu n=5 (5≤8, dar EXISTĂ coliziune
     reală — asta era exact problema #1 de mai sus).
   **Fix**: `hasCollision(n)` verifică direct, pentru fiecare zi a ciclului, dacă există
   două `idx` din `[0,n)` care cer aceeași tură reală (L exclus) — nu se mai bazează pe
   un prag presupus. `blockFor(n)`: dacă NU există coliziune, `idx` rămâne FIX toată luna
   (ciclu perfect simetric, neîntrerupt — exact ce a cerut userul) + se aplică doar un
   offset dependent de lună (`monthSeed`) ca reziduul să se rotească între luni diferite,
   nu să favorizeze mereu același echipaj. Dacă EXISTĂ coliziune, se folosește rotația de
   bloc din interiorul lunii (ca înainte) — **fără** `monthSeed` suprapus, pentru că
   adăugarea lui acolo schimbă tie-break-urile în moduri imprevizibile și înrăutățește
   rezultatul (testat empiric și respins).
   **Efect colateral bun**: odată cu pragul corect, cazul „perfect" cu 4 echipaje/ciclu de
   8 zile (afectat ușor de fix-ul #4, spread ~8h) a revenit la 0h spread — fără coliziune
   reală acolo, idx rămâne fix, deci ciclul neîntrerupt respectă deja natural gap-ul T2→T1.

**Rezultate testate** (generare simulată via `startGeneration()` + `generateAll()` în
consolă browser):
(după fix #14 — fază continuă `absDay`, fără `monthSeed`):
- `rotation` (8 zile), config identic ambele grupe:
  - 4 echipaje/grup (fără coliziune): 0h spread (perfect)
  - 5 echipaje/grup, T1A/T2A=2 (Sept ȘI Iulie): spread ~8h (136-152h) — Iulie s-a
    îmbunătățit de la ~24h la ~8h datorită continuității
- `rotation3` (3 zile), T1=2/T2=2 ambele grupe:
  - 3 echipaje/grup: 0h spread pe unele luni, 8h pe altele — reziduul se rotește natural
    între echipaje de la lună la lună
  - 5 echipaje/grup: spread ~8-16h în toate lunile (era 0h pe lunile de 30 zile cu
    `monthSeed`, dar acela avea bug-ul de graniță #14 — compromis acceptat)
  - Zero violări T2→T1/T1A și tranziții de lună legale, verificate programatic pe toate

6. **`hasCollision` nu vedea coliziunile create de `weekendFallback`** — găsit prin testare
   automată (matrice 1-6 echipaje × 4 lungimi de lună). `hasCollision(n)` verifica doar
   `ROTATION` static, dar `weekendFallback` remapează dinamic T1A→T1 și T2A→T2 în weekend
   (când formația chiar folosește T1A/T2A activ) — o poziție din ciclu poate cădea pe orice
   zi a săptămânii de-a lungul lunii, deci fallback-ul putea crea coliziuni noi (ex. T1 la
   poz. 0 ȘI 1, dacă poz. 1 era T1A) nedetectate de verificarea pe array-ul static, lăsând
   rotația de bloc dezactivată exact când era nevoie de ea (ex. n=3,4 cu T1A/T2A activ).
   **Fix**: `hasCollision(n, cat)` verifică ACUM ambele variante — `ROTATION` de bază ȘI
   varianta cu T1A/T2A remapate la T1/T2 (doar dacă formația chiar le folosește activ).
   **Rezultat**: n=3 Septembrie 24h→8h spread, n=4 Septembrie 24h→16h spread, fără regresie.

### Împerechere temporară a „orfanilor" (echipaj rupt de CO/CM sau fără echipaj)

Când un membru al unui echipaj ia CO/CM, partenerul rămas fără pereche era tratat ca individ
solo — concura prost cu echipajele complete (putea rămâne aproape complet pe `L`), sau, mai
grav, doi orfani din echipaje DIFERITE puteau ajunge să lucreze pe **ture diferite în aceeași
zi** (unul T1, altul T2) — nu doar inechitabil, ci nerealist (electricienii nu lucrează
singuri). Găsit de user pe date reale (captură cu 3 echipaje, unul cu CO parțial).

**Fix, aplicat în TOATE cele 6 moduri**: cei rămași fără pereche într-o zi (CO/CM pe partener,
sau angajat fără echipaj setat deloc) sunt împerecheați TEMPORAR între ei, determinist după id
(primii doi din listă formează o pereche, următorii doi alta, ș.a.m.d.; ultimul rămâne solo
dacă numărul e impar). Perechea temporară e tratată de restul algoritmului exact ca un echipaj
normal de 2 — aceleași reguli de capacitate, gap T2→T1, MAX_CONSEC.
- `assignRotationShifts` (moduri 3,4): `tempPairs` construite din `individuals`, per categorie,
  apoi împinse în `fullCrews` înainte de calculul `idx`/`block`.
- `assignCategoryShifts` (moduri 1,2): `crews` include acum `tempPairs` construite din
  grupurile de mărime 1, înainte de `assignShift`.

**Nu e o garanție 100%** — dacă unul din cei doi are deja `consec>=4` din activitate ANTERIOARĂ
suprapunerii (independent de partener), regula de max 4 zile consecutive are prioritate corectă
peste împerechere: acea persoană primește `L` obligatoriu, celălalt poate lucra solo în ziua
respectivă. Testat: 3 din 5 zile de suprapunere perfect împerecheate, celelalte 2 explicate de
consec individual preexistent — comportament corect, nu bug.

**Grupare la 3+ orfani simultan**: împerecherea e silențioasă și deterministă (după id) — user
a confirmat explicit că nu vrea modal/atenționare interactivă pentru a alege manual gruparea,
nici pentru cazuri cu mai mult de 2 orfani. Nu propune din nou acest lucru fără cerere explicită.

**Limitare cunoscută, ACCEPTATĂ deliberat (nu e bug, nu se fixează)**: NU există alocare
automată de 8h/`c8` pentru cazul (rar) în care cineva rămâne fără nicio pereche posibilă
(număr impar de orfani). Propusă și **respinsă explicit de user** — responsabilul poate seta
manual `8h` din dropdown pentru acea persoană. Nu re-investiga sau propune fix pentru asta
fără să fie cerut din nou.

**Echipaj de 3 și „afinități" între electricieni — RESPINSE explicit de user (2026-09-23)**:
echipaj de 3 persoane nu e permis, iar un solo rămas fără pereche (ex. 6 electricieni, 1 în CO,
partenerul lui rămâne singur) se alocă MANUAL de responsabil. Nu propune atașare automată
solo→pereche și nu propune afinități (1-3 colegi preferați) fără cerere explicită.

8. **Capacitate asimetrică T1≠T2 prost umplută în `rotation`/`rotation3`** — când un echipaj
   pierdea competiția pentru tura dorită (coliziune), rămânea pur și simplu neasignat, fără
   nicio încercare de redirecționare spre CEALALTĂ tură (T1↔T2) dacă acolo mai era loc.
   **Fix**: `spillover(list, sv)` — după asignarea principală, orice echipaj/individ rămas
   neasignat care voia T1 sau T2 încearcă automat tura alternativă (prin `doAssign`, deci
   respectă toate regulile). **Limită reală, nu eliminabilă**: cu puține echipaje și
   capacitate cerută mult peste ce oferă ciclul fix (ex. T1=4 cu doar 4 echipaje pe ciclu de
   3 zile — cere 2 echipaje simultan, dar ciclul dă fiecărui echipaj doar 1 zi din 3 pe T1),
   unele zile tot vor fi sub capacitate — a forța altfel ar însemna sacrificarea zilei
   libere garantate a ciclului.

9. **CRITIC — fairness pe ore complet suprascrisă de preferința de varietate, în `full`/`t12`**
   (`assignCategoryShifts`/`assignShift`) — găsit de user cu config asimetric (T1=4, T2=2,
   4 echipaje): un echipaj rămânea mereu ultimul (120h vs 168h pt. restul), fără să se
   corecteze NICIODATĂ, deși diferența creștea zi de zi. Cauza: preferința „evită repetarea
   aceleiași ture ieri" (`softPrefer`, menită doar să încurajeze varietate) **înlocuia
   complet** lista de candidați eligibili — excludea definitiv orice echipaj/individ care
   lucrase acea tură ieri, INDIFERENT cât de puține ore acumulate avea. Confirmat prin trace
   zi de zi: echipajul cu cele mai puține ore din toată luna tot pierdea sistematic.
   **Fix**: fairness pe ore e acum criteriul PRINCIPAL de sortare întotdeauna — `softPrefer`
   intervine STRICT ca departajare la egalitate de ore, nu mai suprascrie niciodată o
   diferență reală de fairness. Aplicat consistent la echipaje ȘI la fallback-ul individual.
   **Rezultat**: spread redus de la 48h (168 vs 120) la 8h (192 vs 184) pe config asimetric.
   În aceeași investigație s-a mai găsit și reparat: fallback-ul individual excludea
   definitiv (hard skip) pe oricine lucrase ieri tura respectivă, lăsând capacitatea
   configurată neumplută chiar și fără nicio alternativă (asta era bug-ul INIȚIAL raportat
   de user — T1=4 configurat, umplut doar cu 2 în multe zile); și o regresie/bug pre-existent
   expus abia acum: T1A nu avea deloc protecție hard împotriva gap-ului T2→T1A în `full`/`t12`
   (fix: `assignShift(remaining, t1ac, 3, 't1a', false, [2])`, al 6-lea param `hardBlock`).

### Audit complet (cerut explicit de user, 3 probleme găsite și fixate)

10. **Import „lună" suprascria lista GLOBALĂ de electricieni + config** (`applyJSON`, ramura
    `type==='month'`) — comentariul zicea „overwrite only schedule", dar codul făcea
    `state.employees = data.employees` și `state.config = data.config` necondiționat. Import
    al unui fișier de lună mai vechi ștergea silențios orice electrician adăugat de atunci și
    reseta config-ul. **Fix**: merge electricienii după id (adaugă doar cei lipsă din state
    curent), `state.config` nu se mai atinge deloc la import de lună (e setare curentă, nu
    ține de luna importată).

11. **Regula „max 5 zile/săptămână" lipsea complet din `assignRotationShifts`** — există doar
    în `assignCategoryShifts` (moduri 1/2), documentată în manual, dar absentă din modurile de
    rotație (3/4). MAX_CONSEC verifică doar zile CONSECUTIVE, nu total pe săptămână — cineva
    putea depăși 5 zile lucrate într-o săptămână calendaristică în rotație fără nicio
    protecție. **Fix**: adăugat `weekCount(empId)` + verificare în `doAssign`, aceeași logică.

12. **Cap-ul săptămânal nu numără zilele din luna anterioară** (ambele module) — bucla de
    calcul avea `if (dd<1) continue;`, sărind peste zilele care cădeau în luna precedentă
    când săptămâna calendaristică se întindea peste graniță — regulă mai permisivă exact la
    început de lună. **Fix**: `new Date(yr, mo-1, dd)` normalizează automat zile ≤0 spre luna
    anterioară, apoi se extrage data reală din obiectul normalizat — nu mai sare nimic.

13. **FIXAT ULTERIOR — cap-ul de 5 zile/săptămână nu limita deloc T1/T2** — inițial se aplica
    DOAR la eligibilitatea pentru T1A/T2A/8h (filtrul rula după ce T1/T2 erau deja asignate).
    Confirmat empiric: cineva putea lucra 6+ zile într-o săptămână pe T1/T2 (respecta totuși
    max 4 consecutive, dar nu totalul săptămânal) în `full`/`t12`. **Fix**: cap-ul mutat la
    nivelul `available` (lângă MAX_CONSEC deja existent acolo), aplicat UNIFORM de la început
    tuturor turelor — T1, T2, T1A, T2A, 8h. Filtrul separat de dinainte (doar pt. T1A/T2A/8h)
    a devenit redundant și a fost eliminat. `assignRotationShifts` nu a necesitat schimbări —
    `weekCount()` din `doAssign()` (sursa #11) era deja universal, fără distincție de tură.

14. **CRITIC — faza ciclului de rotație sărea la granița dintre luni** — raportat de user (mod
    4, Octombrie continuând din Septembrie): **prima zi din lună nu avea deloc T1**. Cauza:
    `monthSeed` (offset dependent de lună pt. rotația reziduului) se schimba lună→lună, iar
    `day-1` se reseta la 0 → faza făcea un SALT la graniță. Un echipaj cu T2 pe 30 sept primea
    brusc cerere de T1 pe 1 oct → gap T2→T1 o bloca → și cum doar acel echipaj voia T1 acea zi,
    tura rămânea COMPLET neacoperită. **Fix**: faza se calculează acum din numărul ABSOLUT de
    zile (`absDay = Math.round(new Date(dk+'T00:00:00Z').getTime()/86400000)`), nu din ziua
    lunii — ciclul curge CONTINUU peste toate granițele. `monthSeed` eliminat complet (reziduul
    lunilor de 31 zile se rotește oricum natural — fiecare lună începe într-un punct diferit al
    ciclului continuu, fiindcă 31 % CYCLE_LEN ≠ 0). `blockFor` = `hasCollision ? blockAbs : 0`
    (`blockAbs = Math.floor(absDay/CYCLE_LEN)`). **Compromis acceptat**: `rotation3` la n=5
    echipaje are acum spread ~8-16h pe lunile de 30 zile (era 0h cu `monthSeed` — super-ciclul
    de 5 blocuri se alinia perfect cu 30 zile). `rotation` 8 zile la n=5 S-A ÎMBUNĂTĂȚIT însă
    (Iulie 24h→8h). Continuitatea + acoperirea garantată a turelor contează mai mult decât 0h
    perfect într-un caz. **Verificat pentru TOATE modurile**: tranziția Sept→Oct continuă →
    ziua 1 complet acoperită, zero tranziții ilegale, zero violări de gap. Modurile 1/2/full
    nu aveau problema (fill greedy + seed de gap din luna anterioară în `startGeneration` deja
    funcționau).

**Dacă apare din nou un raport de "cineva are mult mai multe/puține ore"**: prima
verificare — cere config-ul exact (T1/T1A/T2/T2A pt. ambele grupe), MODUL exact (1-4 —
nu presupune, cere explicit; confuzie reală a avut loc în sesiune între modul 2 și 4), luna,
reproduce în consolă browser (vezi metoda de testare mai jos), și verifică dacă nu cumva a
apărut o A ZECEA sursă de asimetrie neacoperită încă (ex. interacțiune cu `crewOverrides` la
mijlocul lunii, sau cu faptul că MAX_CONSEC nu face compensare încrucișată — vezi mai sus).
Cele 9 surse deja găsite și fixate: coliziune structurală la 5+ echipaje, T1A/T2A pierdute în
weekend, amestec Urban/Rural în calculul de fază, MAX_CONSEC lipsă din rotation, bias
persistent la reziduu + prag greșit pt. coliziune, weekendFallback nedetectat de
hasCollision, capacitate asimetrică fără spillover în rotation/rotation3, și CRITIC:
fairness suprascrisă de preferința de varietate + hard-skip individual + gap T1A lipsă,
toate în full/t12.

### Metodă de testare rapidă (fără UI, direct în consolă browser)

```js
function setCfg(g, vals) {
  ['t1','t1a','t2','t2a','c8'].forEach(k => { document.getElementById('cfg-'+g+'-'+k).value = vals[k]||0; });
}
state.employees = [];
let id = 1;
['U1','U2','U3','U4','U5'].forEach(cr => { for(let i=0;i<2;i++) state.employees.push({id:id++,name:cr+'-'+i,category:'urban',functia:'emitent',crew:cr,forced8:false,crewOverrides:{}}); });
setCfg('urban', {t1:2,t1a:2,t2:2,t2a:2});
setCfg('rural', {t1:0,t2:0});
state.genMode = 'rotation';
state.schedule = {}; state.preservedCOCM = {}; genCOCM = {};
document.getElementById('sel-year').value = 2026;
document.getElementById('sel-month').value = 9;
startGeneration();
generateAll();
state.employees.map(e => getEmployeeStats(e.id).hours);
```

Deschide fișierul local în Browser pane (`mcp__Claude_Browser__navigate` la
`file:///...index.html`), rulează scriptul de mai sus via `javascript_exec` — mult mai
rapid decât click-uri manuale în UI pentru testarea unor configurații multiple.
**Atenție**: `readConfig()` citește din DOM, nu din `state.config` — trebuie setate
inputurile (`cfg-urban-t1` etc.) direct, altfel `startGeneration()` poate afișa un
`confirm()` (care se auto-respinge în execuție headless) și ieși silențios fără să genereze
nimic.

## Toolbar (structură curentă)

- Bara de sus (`.controls`): navigare lună/an, config Urban/Rural, `Mod`, apoi
  `▶ Generare` / `✕ Curăță` / `+ Electrician` — pinned la dreapta via un `<span
  style="flex:1">` plasat imediat înainte de ele (containerul părinte are nevoie de
  `width:100%` ca `flex:1` să aibă unde să se extindă).
- Bara de jos (`.toolbar`): dropdown `💾 Fișiere` (salvare/încărcare JSON), `📊 Excel`,
  `🖨️ Print/PDF`, `📖 Manual`, badge versiune + `#commit`.
- `Mod` (select `#gen-mode`): opțiunile sunt numerotate `1)`..`4)` în text, ca reper vizual
  rapid — `2) Zilnic T1/T2` (fost „Doar T1/T2", redenumit ca să nu se confunde cu
  `4) Rotație T1-T2-L`). Câmpurile T1A/T2A din config Urban/Rural (`.ta-field`, cu id
  `cfg-{urban,rural}-{t1a,t2a}-field`) sunt ascunse dinamic (`updateModeFieldVisibility()`,
  apelată la schimbarea modului și la încărcare) când modul curent nu le poate folosi
  (ascunse la moduri 2 și 4, vizibile la 1 și 3).
- Modalul de editare electrician are o secțiune „🏖️ CO / CM / Instruire pe interval"
  (`applyLeaveInterval()`) — data început/sfârșit + tip, aplică direct în `state.schedule`
  pentru tot intervalul (INST sare automat peste weekend). Inputurile de dată se
  pre-completează la deschiderea modalului cu prima zi a LUNII SELECTATE ÎN GRAFIC
  (`state.currentYear/currentMonth`), nu cu data reală de azi — altfel calendarul nativ al
  browserului deschidea pe luna curentă reală, confuz dacă userul naviga graficul pe altă
  lună (bug raportat de user, fixat).

## Alte convenții

- Tooltips: `data-tooltip` attribute + CSS `::after`/`::before` (nu `title` — stil custom).
- Teme UI: `data-theme` pe `<html>` conține ID-ul rezolvat (`classic-light`,
  `nord-dark`, ...); 12 variante în `css/themes.css`, selectate din antet pe toate
  paginile. Preferința stă în `localStorage` (`graficTura_theme`), nu în `state`;
  „Automat” urmează `prefers-color-scheme`. Vezi `docs/THEME_CONTRACT.md` și
  `docs/THEMES.md`. `toggleDarkMode` mai există doar ca shim de compatibilitate.
- Ștergere angajat: confirmare în 2 pași (`deleteConfirmStep()`, auto-reset după 3s).
- `document.title` e setat dinamic în `applyOrgToDOM()` din `org.formatia` — `<title>` static
  din HTML e generic ("Grafic de tură - Delgaz Grid S.A"), NU hardcodat cu o formație anume
  (era bug: titlul static avea o formație specifică bătută în cod, vizibilă la orice
  vizitator al link-ului, indiferent de propriile setări org).
- INST (valoare 8) e exclus din selecție pe weekend, la fel ca CO/CM — nu apare în dropdown
  pe S/D, se afișează ca `L` dacă e deja setat din date vechi, și nu se contorizează în ore
  pe weekend (`getEmployeeStats`).

## Deploy (GitHub Pages) — cum se verifică

Publicarea e „deploy from branch" pe `main`: fiecare push pornește un build Pages (rulează ca
GitHub Actions, environment `github-pages`). **Se întâmplă ca pasul `deploy` să pice după un
build reușit** („failure" în ~1 minut, fără eroare de cod) sau ca build-ul să nu pornească deloc
— ambele s-au întâmplat pe 2026-10-30, de trei ori. Nu e problemă de cod: conținutul e bun,
doar publicarea a eșuat.

Cum verifici rapid (fără să ghicești):

```powershell
cd ..\Tools\harness
node check-deploy.mjs      # compară branch-ul, deployments-urile și ce servește site-ul
node deploy-status.mjs     # ultimele deployment-uri + status (success / failure / error)
node poll-site.mjs 142     # așteaptă până când site-ul servește commit-ul #142
```

Remediu: **un push nou** (orice commit; sau „Re-run failed jobs" din fila Actions). Un build reușit
nu se reia singur. Atenție la CDN: `wareznt.github.io` ține asset-urile în cache ~10 minute și
**ignoră query string-ul** — verifică cu header `Cache-Control: no-cache` (o fac scripturile de mai
sus), nu cu `?cb=...`.

## Preferințe de lucru (confirmate de utilizator)

- **Un singur commit la final**, nu commit la fiecare modificare: se fac mai multe dezvoltări, apoi un
  commit + push care le cuprinde pe toate (versiuni, changelog-uri și `COMMIT_COUNT` actualizate o dată).
  Excepție doar când se cere explicit commit imediat.
- **Versiunile rămân independente pe mod** (`V2026.10.17` Dispecer vs `V2026.10.10` Exploatare).
  S-a propus unificarea pe 2026-10-31 și utilizatorul a ales să rămână separate — nu unifica
  `APP_VERSION` fără cerere explicită. `COMMIT_COUNT` e singurul număr comun (al deploy-ului).
- **Două tab-uri deschise simultan**: nu există listener pe `storage`, deci ultima scriere câștigă
  silențios. Limitare cunoscută și acceptată; repararea cere o strategie de reconciliere a
  modificărilor, nu doar un listener — nu o „repara" de unul singur.

## Capcane la commit (verificate 2026-10-30)

### `*.json` din `.gitignore` e o excludere agresivă

`.gitignore` conține `*.json` („Date locale") — bine pentru exporturile de grafice, dar exclude
**orice** fișier JSON, cu orice nume, oriunde în repo. Dacă se adaugă vreodată în proiect un
`package.json`, un config JSON sau un fixture de test `.json`, git îl va ignora **silențios**
(fără eroare, fără avertisment la `git add`), iar fișierul nu va ajunge în commit.

Acum există deja excepții explicite pentru `package.json`, `package-lock.json` și
`tests/baseline-*.json`, în ordinea corectă (excepția după regula generală):

```
*.json
!package.json
!package-lock.json
!tests/baseline-*.json
```

Orice alt JSON nou (fixture, config) are nevoie de propria excepție; alternativ, regula generală
poate fi înlocuită cu una țintită (ex. `/exports/`, `grafic-*.json`).
De verificat cu `git check-ignore -v <fișier>` — dar **atenție**: `check-ignore` raportează și
fișierele urmărite deja (tracked), deci un rezultat pozitiv nu înseamnă neapărat că fișierul
e exclus din commit.

### Hook-ul pre-commit e dezactivat local → `COMMIT_COUNT` se incrementează manual

`core.hooksPath` e **dezactivat** în clonele de pe mașina asta (sandbox-ul Windows blochează
`sh.exe`, prin care Git rulează hook-urile — vezi `PJ\README.md`). Consecințe:

- Un commit **nu** mai modifică singur `COMMIT_COUNT` din `src/core/app-core.js`; ce stagezi e exact ce
  se commit-ește, fără surprize.
- Ca footer-ul aplicației (`#commit`) să rămână corect, `COMMIT_COUNT` se incrementează manual
  în același commit, cu numărul commit-ului care urmează: `git rev-list --count HEAD` + 1.
- Pe orice altă mașină (sau în CI) hook-ul rulează normal după
  `git config core.hooksPath .githooks` — acolo nu trebuie incrementat manual.
