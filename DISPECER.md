# Modul Dispecer — design și implementare

Aplicația de planificare a turelor deservea inițial un singur modul („Exploatare" — electricieni,
grupe Urban/Rural, ture de 8h). S-a adăugat un al doilea modul, **Dispecer**, ca **aplicație
separată** (`dispecer.html`), accesibilă printr-un selector de modul.

## 1. Arhitectură: două aplicații separate

| Fișier | Modul | Descriere |
|--------|-------|-----------|
| `index.html` | **Exploatare** | Aplicația existentă, neschimbată funcțional |
| `dispecer.html` | **Dispecer** | Aplicație nouă, standalone, pentru graficul dispecerilor |

### Selectorul de modul
- În antetul fiecărei aplicații există un selector permanent **„Modul"** (`Exploatare` / `Dispecer`).
- Pe `index.html`: alegerea „Dispecer" face `window.location.href = 'dispecer.html'`.
- Pe `dispecer.html`: alegerea „Exploatare" face `window.location.href = 'index.html'`.
- Aplicațiile au date separate; singurele setări comune sunt sărbătorile legale
  (`graficTura_sarbatori`), folosite de toate modulele.

### Persistență separată
Fiecare aplicație are propriile chei, ca să nu se amestece datele:

| | Exploatare (`index.html`) | Dispecer (`dispecer.html`) |
|---|---|---|
| State principal | `graficTura` | `graficTura_dispecer` |
| Organizație | `graficTura_org` | `graficTura_dispecer_org` |
| Versiune văzută | `graficTura_version` | `graficTura_dispecer_version` |
| IndexedDB | `GraficTuraDB` / `main` | `GraficTuraDispecerDB` / `main_dispecer` |

Organizația (formație, șef, responsabil) este **distinctă** între cele două aplicații.

## 2. Tipurile de tură (Dispecer)

| Val | Cod | Ore | Interval | Observații |
|-----|-----|-----|----------|-----------|
| 0 | L | 0 | — | Liber |
| 1 | T1+T4 | 12 | 06:00–10:00 + 22:00–06:00 | O singură celulă, aceeași persoană; 6h în ziua de start + 6h a doua zi |
| 2 | T2 | 6 | 10:00–16:00 | |
| 3 | T3 | 6 | 16:00–22:00 | Prima tură din ciclu (începe blocul) |
| 4 | T4 | 8 | 22:00–06:00 | Autonom manual (fără T1+T4 ieri); continuare automată după T1+T4 (vezi §4/§13) |
| 5 | CO | 0 | — | Concediu odihnă (manual) |
| 6 | CM | 0 | — | Concediu medical (manual) |
| 7 | IL | 6 | — | Instruire lunară (manual; nu acoperă nicio tură) |
| 8 | EMP | 6 | — | Examinare medicală periodică (manual) |
| 9 | Z | 6 | 08:00–14:00 | Program de zi (manual) |
| 10 | A | 6 | — | Autorizare anuală (manual) |

T1+T2+T3+T4 = 24h (acoperire completă a zilei). Valorile 7–10 sunt doar manuale, contează 6h lucrate și
**nu** acoperă turele T1–T4 (introduse în V2026.10.10). **Din Z nu se poate trece în T3**
(ziua următoare) — blocat la generare și la editare manuală; invers, T3 → Z este permis.

**T4 de continuare (V2026.12.20, Varianta B):** `T1+T4` (valoarea `1`) în ziua `d` pune automat `T4`
(valoarea `4`) în ziua `d+1` ca marcaj de continuare care ocupă ziua (nu e o tură T4 nouă); la
ștergerea/schimbarea lui `1` se șterge automat și `4` din `d+1` (inclusiv pinul lui); ștergerea directă a lui `4` de continuare scoate și `1` din `d-1` (cu avertisment). Dacă `d+1` are deja
altă tură/absență la acea persoană, `1` se permite doar cu avertisment, iar `4` nu se plasează automat acolo.
Generatorul scrie și el `4` în `d+1` după `1`, cu excepția zilelor cu concediu sau fixare (📌) la acea
persoană. Tabelul se re-randează imediat după editare (`afterShiftChange` întoarce `true`), deci marcajul
și valoarea T4 se actualizează pe loc.

## 3. Blocuri de ture (V2026.10.8 — înlocuiește ciclul fix pe poziții)

Regulă dură: **într-o tură (T1–T4) nu poate fi mai mult de un dispecer într-o zi — ceilalți sunt liberi**.

Un **bloc** = `T3 → T2 → T1+T4` (3 zile la rând; T1 și T4 la aceeași persoană, în aceeași zi de start — vezi V2026.10.10)
+ dimineața de 6h în care se termină T4 (00:00–06:00 a zilei următoare), urmat de o **zi liberă întreagă**. Ziua cu 6h
nu e zi liberă (`isWorkedDay` o socotește lucrată), deci un bloc nou **nu** începe imediat după ea. În fiecare zi începe
**exact un bloc nou** (T3), deci fiecare tură are un singur dispecer. Cu n dispeceri, **3 lucrează pe zi** și n−3 sunt liberi
(n=5: 3 din 5; n=7: 3 din 7, fiecare face un bloc la ~7 zile). Ciclul complet are 5 zile
(T3, T2, T1+T4, dimineața de 6h, liber), deci **5 dispeceri = minimul pentru acoperire 24h *și* zi liberă întreagă după T4**.

De ce nu mai e ciclu fix: cu 7 dispeceri un ciclu de 7 zile = o săptămână → fiecare ajungea să lucreze mereu aceleași zile
ale săptămânii (măsurat 2026: ture în weekend 104/52/0/0/52/104/104, T4 mereu în aceeași zi). Acum cine începe se alege la fiecare zi.

## 4. Algoritm (`assignDispecerShifts`)

Pentru ziua d, pornind de la tura reală de IERI a fiecărui dispecer (`BLOCK_NEXT`):
1. **Continuă blocurile în curs**: ieri T3 → azi T2; T2 → T1; T1 → T4 (continuare, valoarea 4 în ziua următoare); T4 → L.
2. **Alege cine începe T3 azi** dintre cei odihniți (ieri nu T4/bloc, nu în CO/CM, fără CO/CM în următoarele 2 zile, ca să
   nu rupă blocul). **Prioritatea e acoperirea și regulile**: candidații trebuie să păstreze T1+T4, T2 și T3 în fiecare zi,
   un singur om pe tură, odihna de 11h, maximum 4 zile consecutive, blocarea Z→T3 și CO/CM existente; doar între
   candidații legali se aplică echitatea. Dacă nu rămâne niciun candidat legal, tura rămâne goală și avertismentul ⚠️
   rămâne (excepțiile de acoperire la sub 5 dispeceri / concedii suprapuse rămân cele din §11).
   Echitatea se aplică prin **scor ponderat pe praguri** (detalii în „Fairness DED" mai jos), între candidații din
   fereastra de ore totale (toleranță un bloc = 24h): ore în sărbători legale `floor(ore / 12h)` după calendarul
   angajatului (pondere 7) + ore de weekend fără zilele de sărbătoare legală `floor(ore / 12h)` (pondere 6) +
   numărul de ture T1+T4 din an până azi (pondere 4) + ore totale din an cu credit CO/CM `floor(ore / 24h)` (pondere 2),
   apoi id. Candidatul care și-ar pierde ultimul weekend liber posibil este evitat cât timp există o alternativă
   (preferința „weekend liber legat"); dacă nu există, apare avertismentul existent.
   **Ziua de ieri trebuie să fie complet liberă**: cine a lucrat 00:00–06:00 (dimineața de după T4) e exclus, ca seria
   să nu sară de 4 zile. Dacă nu rămâne nimeni (sub 5 dispeceri, concedii suprapuse), acoperirea are prioritate și se
   acceptă și continuarea imediată — vezi nota din §11.
3. Fără istoric (prima zi generată): „ieri" virtual T2 pentru primul și T3 pentru al doilea, ca toate cele 4 ture să
   pornească din prima zi (primul continuă în T1+T4, al doilea în T2, al treilea începe T3).
4. CO/CM introduse manual se păstrează; golurile rezultate se completează prin §12.

**Varianta B — T4 de continuare (V2026.12.20):** `T1+T4` (`1`) în ziua `d` pune automat `T4` (`4`) în
`d+1` ca marcaj de continuare care ocupă ziua; generatorul scrie acest `4` și la `d+1` (dacă persoana nu
are concediu sau fixare 📌 acolo). `4` imediat după `1` nu este o tură T4 nouă. `afterShiftChange` /
`validateShiftChange` din `MODE` aplică perechea la editare: la ștergerea/schimbarea lui `1` se curăță `4`
din `d+1` și pinul lui; dacă `d+1` are deja altă tură/absență, `1` se permite doar cu avertisment, iar `4`
nu se plasează automat. Tabelul se re-randează imediat după editare. „Curăță” păstrează `4` de lângă `1`
fixat (📌) și șterge continuările orfane; concediul pe interval curăță T4 de continuare rămas orfan.

Blocul garantează prin construcție: T1→T4, odihnă ≥ 11h, max 4 zile la rând, cel puțin o zi liberă după T4, o singură persoană pe tură.
Schimbarea numărului de dispeceri la mijloc de an nu cere nicio recalculare (starea e în `state.schedule`, nu într-o formulă).

### Fairness DED (V2026.12.19)

Ordinea e mai întâi **acoperirea și regulile**, apoi echitatea, apoi stabilitatea. La generare se folosește scorul
liniar ponderat pe praguri în fereastra de 24h; la `rebalanceCoverage` (§12) aceleași ponderi se aplică pe sume de
pătrate ale pragurilor, fără fereastra de 24h:

1. **Acoperire și reguli** — se păstrează toate turele zilei (T1+T4, T2, T3), un singur dispecer pe tură, odihna 11h,
   maximum 4 zile consecutive, blocarea Z→T3 și CO/CM existente. Echitatea se aplică **doar** între candidații legali;
   dacă nu rămâne niciunul, tura rămâne neacoperită și avertismentul ⚠️ rămâne.
2. **Scor ponderat pe praguri** (bucket-uri), în fereastra de ore totale ≤ `min + 24h`:
   1. **Sărbători legale** — `floor(ore lucrate în zile de sărbătoare legală / 12h)`, pondere **7**, cu calendarul
      de sărbători al fiecărui angajat (Paște ortodox/catolic);
   2. **Weekend** — `floor(ore lucrate sâmbătă/duminică ce NU sunt sărbătoare legală / 12h)`, pondere **6**;
   3. **T1+T4** — numărul de ture T1+T4 din an până azi, pondere **4**;
   4. **Ore totale** — `floor(ore totale din an / 24h)` (orele existente, cu creditul CO/CM), pondere **2**;
   5. **id** — departajare stabilă.
   Scorul total = `7·hb + 6·wb + 4·t1t4 + 2·tb`; se alege candidatul cu scorul cel mai mic. Ponderile păstrează
   ordinea priorităților, iar fereastra pe ore totale împiedică un criteriu rar (sărbători/weekend) să suprasolicite
   un angajat în zilele normale (unde acele ore nu se acumulează).
3. **Orele sunt pe zile calendaristice reale**: T1+T4 = 6h în ziua de start + 6h a doua zi; T4 singur = 2h + 6h;
   continuările se socotesc în ziua lor reală. O zi care e și weekend și sărbătoare legală intră **doar** la sărbători
   (fără dublă numărare), la fel ca în statistici.
4. **Weekend liber legat** rămâne preferință/restricție: candidatul care și-ar pierde ultimul weekend liber este evitat
   cât timp există alternativă; dacă nu există, rămâne avertismentul existent.
5. **`rebalanceCoverage`** folosește aceleași ponderi: cât mai multe ture acoperite, apoi echitatea
   `7·sărbători² + 6·weekend² + 4·(T1+T4)² + 2·oreTotale²` (pe praguri / număr, sumă pe angajați), apoi orele brute
   și cât mai puține schimbări.
6. **DEDL nu este schimbat** de această modificare DED — logica proprie DEDL rămâne neatinsă.

Testat headless (2026-10-30, an întreg 2026 generat lună cu lună, fără concedii, `..\Tools\harness\audit-disp.mjs`):
ture de weekend per dispecer — n=5: 62–63 (spread 1) · n=6: 48–57 (9) · n=7: 42–48 (6) · n=8: 30–45 (15);
ore pe an — n=5: 1746–1752 (6h diferență) · n=6: 1440–1476 (36h) · n=7: 1224–1272 (48h) · n=8: 1074–1116 (42h).
0 goluri de acoperire, 0 dubluri, 0 încălcări de odihnă, **cea mai lungă serie de zile lucrate = 4** (socotind și
dimineața de 6h) la n ≥ 5.

> Cifrele mai vechi de aici (n=7: 59–60 ture de weekend, spread 1) erau măsurate înainte de V2026.10.10, când T1 și T4
> erau persoane diferite (4 oameni/zi). Nu „repara" algoritmul ca să iasă cifrele vechi.
> **V2026.10.12** (ziua liberă după T4): înainte de fix, seriile ajungeau la 8/12/16/24 de zile la rând (n=8/7/6/5) și
> spread-ul anual era 42/72/60/30h — cauza și cifrele în §11.
> **V2026.12.19** (Fairness DED): cifrele de mai sus sunt măsurate înainte de schimbarea criteriilor de echitate
> (sărbători → weekend → T1+T4 → ore totale); se re-măsoară cu harness-ul, nu se păstrează ca referință pentru noul cod.

## 5. Norma (Dispecer) — V2026.10.13

- **Norma lunară = zile lucrătoare × 6h** (`MODE.expectedHours` = `workingDays(y, m) × NORM_H_PER_DAY`).
  Zilele lucrătoare = luni–vineri **minus sărbătorile legale** care cad în cursul săptămânii; `workingDays`
stă în `src/core/domain/holidays.js` (o folosește și Exploatarea, cu ×8h — acolo formula a rămas neschimbată).
  Tura standard are 6h (T2/T3), iar T1+T4 = 12h se socotește două ture.
  Ex.: octombrie 2026 = 22 zile → **132h**; ianuarie 2026 = 18 zile (5 sărbători) → **108h**; anul 2026 = 250 zile → **1500h**.
- **Nu se calculează pe zile calendaristice.** Formula veche (`zile × 24h / nr. dispeceri`) dădea ~103h/lună la
  7 dispeceri și ascundea întrebarea reală: cât din normă acoperă graficul. Acoperirea 24h/zi e asigurată de
  echipă, nu de fiecare om — la 3 oameni pe zi și 7 dispeceri ies ~1250h/an, adică **82–85% din normă**
  (cu 6 dispeceri ~100%, cu 5 peste normă).
- CO/CM reduc norma cu **6h pe zi** (`MODE.leaveHoursPerDay`), doar în zilele lucrătoare; coloana CO/CM din
  Statistici arată aceleași ore.
- `avgHoursPerDay()` (24 / nr. dispeceri) a rămas **doar ca „credit" intern de echitate** în generare: câte ore
  ar fi lucrat în medie într-o zi dacă nu era în concediu (`dayContext.yearHours`), ca orele din an să rămână
  comparabile între oameni. Nu e norma și nu se afișează.
- **Situația pe an, pe carduri** (`ytdTotals`): ore de la **prima lună generată din an** până la sfârșitul lunii
  afișate (dacă e generat tot anul, de la 1 ianuarie), față de norma aceleiași perioade minus CO/CM luat
  (6h pe zi lucrătoare), plus câte zile de CO/CM are în an. Se iau doar lunile care au date — altfel, cu o
  singură lună generată, s-ar compara orele unei luni cu norma a 10 luni și ar ieși un procent fals.
  Contează pentru că **fiecare om are ~20 de zile de CO legal pe an = 120h**: norma anului 2026 scade de la
  1500h la 1380h, iar cu CO eșalonat graficul acoperă **88–92%** (măsurat headless),
  nu 82–85% cât iese fără concedii. Dacă vrei procentul real, CO-ul viitor trebuie introdus în grafic
  (butonul „CO/CM pe interval" din modalul dispecerului) — altfel norma rămâne cea brută.

## 6. Interfață (Dispecer)

- Antet: logo, titlu „Grafic dispecer", selector Modul, ⚙️ organizație, selector Temă (12 variante
  în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă
  luminoasă și întunecată, plus opțiunea `Automat`, care urmează setarea sistemului).
- Bara de sus: navigare lună/an, etichetă informativă „Acoperire 24h automată", butoane
  `▶ Generare` / `▶▶ 6 luni` / `✕ Curăță` / `+ Dispecer`.
- `▶▶ 6 luni`: completează semestrele calendaristice ale anului afișat — întâi I (ian–iun), apoi II
  (iul–dec) când primul e complet. Nu regenerează lunile complete și nu șterge nimic; lunile lipsă
  sau parțiale se completează doar în zilele lipsă (ziua incompletă se regenerează integral), restul
  zilelor rămânând neatinse. Echilibrarea continuă din ianuarie, ca semestrul II să compenseze
  diferențele din primul semestru. Marcajul `state.generatedMonths` ține lunile înghețate și după
  adăugarea unui angajat nou (acesta apare doar în lunile generate ulterior).
- Tabel: un rând pe dispecer, o coloană pe zi, dropdown per celulă (`L, T1+4, T2, T3, T4, IL, EMP, Z, A`;
  `CO`/`CM` doar în zilele lucrătoare; `T1+T4` apare compact ca `T1+4` în celule/dropdown, iar legenda și
  statisticile păstrează `T1+T4`). Coloane finale: Lucrate, CO/CM, Normă.
- Sub tabel: legendă, sărbători legale, carduri + două tabele de statistici: „Statistici ture — <luna>”
  (T1–T4, CO, CM, ore) și „Statistici ture — anul …”, cu aceleași coloane însumate de la 1 ianuarie
  până la luna afișată (doar lunile generate). La Print/PDF, cardurile și ambele tabele de statistici
  sunt afișate automat, chiar dacă erau pliate, iar butoanele de pliere/displiere nu se printează.
- Ture fixate manual: celula aleasă din dropdown primește marcaj 📌 și se păstrează la generare/Curăță
  (ca CO/CM). `T1+T4` pune automat `T4` în ziua următoare; ștergerea/schimbarea `T1+T4` curăță `T4` de
  continuare (și pinul lui) din ziua următoare, iar tabelul se re-randează imediat după editare. Ștergerea
  directă a lui `T4` de continuare scoate și `T1+T4` din ziua anterioară (cu avertisment și pinul aferent).
  Dacă ziua următoare are deja altă tură/absență, `T1+T4` se permite doar cu avertisment, fără plasarea automată a T4.
  `MODE.validatePin` verifică la editare un singur om pe tură, odihna 11h, seriile și
  restul blocului; dacă ceva se încalcă, utilizatorul confirmă explicit. Conflictele rămase
  (odihnă <11h, dubluri, ture neacoperite) apar ca avertismente sub tabel, cu marcaj „fixat manual”.
- Bara de jos: Fișiere (JSON), Excel, Print/PDF, Manual, versiune.

## 7. Funcții eliminate din Dispecer (specifice Exploatare)

Grupe Urban/Rural, ture T1A/T2A/8h/INST, „Forțat 8h”, echipaje, cele 6 moduri de generare
și „Analiză moduri”. CO/CM rămân.

## 8. Stare implementare

- [x] `index.html` — selector de modul în antet (redirect)
- [x] `dispecer.html` — aplicație completă (ture, ciclu, acoperire, tabel, statistici, export, manual)
- [x] Persistență separată + organizație distinctă
- [x] Manual rescris pentru Dispecer
- [x] Verificare în browser (2026-10-13, pe server local `http://`): generare 7 dispeceri Oct–Dec,
      continuitate între luni, CO pe interval, sărbători (30 Nov, 1 Dec...), import, export Excel
- [x] Curățenie cod moștenit din Exploatare (V2026.10.2): echipaje, Urban/Rural, rotații,
      „Analiză moduri", coloana „Funcția", forced8, CSS și texte; `dispecer.html` 3260 → ~2230 linii
- [x] Redistribuire automată când CO/CM lasă o tură neacoperită (`rebalanceCoverage`, vezi §12)

## 9. Note tehnice

- Aplicațiile sunt statice, fără server: paginile HTML sunt doar intrări, logica stă în
`src/core/app-core.js` și `src/modes/*.js`.
- Print/PDF folosește mereu tema deschisă (indiferent de tema aleasă, inclusiv `Automat`) — la fel ca
  Exploatare. În plus, la print sunt forțate vizibile cardurile și ambele tabele de statistici
  (`#sum-cards`, `#sum-table`, `#sum-year`), iar butoanele de pliere/displiere nu se printează.
- Codurile speciale (AUT/EXM/PND/IN) din exemplul inițial NU au fost implementate (la cerere);
  pot fi adăugate ulterior ca CO/CM (manuale).

## 10. Import între module

`applyJSON` și „Adaugă dispeceri din fișier" refuză fișierele care arată a fi din Exploatare
(`category` urban/rural/8ore, `crew`, `forced8`, `config.urban/rural`, `module` ≠ `dispecer`) —
valorile de tură 3/4 au alt sens acolo (T1A/T2A) și ar strica graficul.

## 11. Limitări cunoscute

- Cu mai puțini de 5 dispeceri disponibili sau mai multe CO/CM suprapuse, unele ture rămân
  neacoperite chiar și după redistribuire (§12). Cu 6–7 dispeceri și concedii multe, limita de 4 zile
  consecutive e principala cauză — apar ca avertisment ⚠️ sub tabel (`coverageGaps`) și
  se corectează manual din dropdown.
- **Cu 4 dispeceri sau mai puțin nu se pot avea amândouă**: 24h/zi acoperite *și* o zi liberă întreagă după T4
  (ciclul `T3, T2, T1+T4, dimineața de 6h, liber` are 5 zile). Acoperirea rămâne prioritară: `assignDispecerShifts`
  acceptă și cine a lucrat dimineața de 6h, deci seriile depășesc 4 zile — la 4 dispeceri fiecare lucrează practic
  toate zilele anului (274 ture + 91 dimineți, 0–1 zile complet libere), iar la 3 dispeceri se acoperă ~18h/zi.
  Sub tabel apare o notă `ℹ️` care numește cine a depășit 4 zile la rând — se detectează din grafic, deci prinde
  și cazul „7 dispeceri, dar 3 în concediu" (acolo e cel mai probabil).
- Norma se calculează **doar pe zile lucrătoare** (L–V fără sărbători), deci turele din weekend și din sărbători
  apar ca ore peste norma de bază — corect pentru munca în ture, dar cine prinde multe weekenduri poate trece
  peste 100% fără să fi lucrat mai mult decât colegii (echitatea se citește din coloana „±", nu din procent).
- Norma CO/CM: 6h pe zi lucrătoare (`MODE.leaveHoursPerDay`), rotunjit la 0,1h.

## 12. Redistribuire automată (`rebalanceCoverage`)

Rulează la fiecare zi generată, DUPĂ ciclul fix, doar dacă o tură T1–T4 e goală. Evaluează TOATE
reasignările legale ale zilei (≤ 4 ture × dispecerii disponibili; căutare exhaustivă, câteva mii de
variante) și alege, în ordine: (1) cât mai multe ture acoperite; (2) echitatea — aceleași criterii ca la
generare (§4 „Fairness DED"), cu scor ponderat pe praguri: `7·sărbători² + 6·weekend² + 4·(T1+T4)² +
2·oreTotale²` (praguri 12h/12h/24h, sumă pe angajați); (3) orele brute cât mai uniforme; (4) cât mai
puține schimbări.

Un dispecer poate prelua o tură t doar dacă: nu e în CO/CM; are ≥ 11h odihnă față de tura de IERI (reală)
și (ziua următoare e continuarea blocului, care respectă mereu odihna) — `ctx.restOk`; iar seria de zile consecutive
(zile lucrate înainte + restul blocului din tura preluată, `BLOCK_REMAINING`) ≤ 4 — `ctx.consecOk(e, t)`.
Seriile socotesc și **dimineața de 6h de după T4** (`runBefore`), ca regula de 4 zile să fie reală, nu doar pe hârtie.

**T4 nu se atinge în redistribuire (V2026.12.20):** `rebalanceCoverage` reasignează doar T1–T3
(`COVER_SLOTS = [1, 2, 3]`); celulele T4 (autonome sau de continuare) nu sunt reasignate și nu sunt
înlocuite cu T3. Acoperirea sloturilor este contextuală (`coversAt`/`pinCovers`, nu doar prin `SLOT_VALUES`):
`1` (T1+T4) acoperă T1 și T4, `4` autonom acoperă T4, iar `4` după `1` (continuare) nu acoperă niciun slot
nou de azi; `SLOT_VALUES` rămâne maparea de catalog. Numărul de ture T4 din statistici (`decorateStats`,
tabelele pe an, `holidayShifts*`) numără doar T4 autonome, nu continuările.

Efecte: fără CO/CM rezultatul e identic cu ciclul pur (no-op, ore egale). Redistribuirea lucrează doar pe
T1–T3 (T4 rămâne neatins); lanțurile (A preia golul, B preia tura lui A) apar des.

Testat headless (2026-10-30, an întreg 2026 generat lună cu lună; ore efective = ture + credit CO/CM;
0 zile cu 2 pe aceeași tură în toate scenariile):

| n | fără concedii | 30 zile CO/dispecer, eșalonat |
|---|---|---|
| 5 | 0 goluri, 6h diferență/an | – (un concediu lasă o tură fără înlocuitor legal) |
| 6 | 0 goluri, 36h/an | 4 zile cu T1+T4 neacoperit, 36h/an |
| **7** | **0 goluri, 48h/an (~1250h)** | **0 goluri, 36h/an** |
| 8 | 0 goluri, 42h/an | 0 goluri, 30h/an |

Numerele de dinainte de V2026.10.12 (8h spread la n=7, 130 zile cu goluri la n=6 cu concedii) fuseseră măsurate cu
dimineața de 6h socotită „zi liberă" — nu mai sunt valabile.

Sensibilitatea la `MAX_CONSEC_DAYS` (azi 4) fusese măsurată tot atunci (max 4 → 5/6 reducea golurile). Acum regula se
aplică real la n ≥ 5, deci compromisul „max 5/6" nu mai e necesar; dacă se schimbă limita, re-măsoară cu
`node ..\Tools\harness\audit-disp.mjs`.

Zero încălcări de odihnă (11h); CO/CM păstrate 100%; ~170 ms pentru un an întreg. Golurile rămase apar când
nu există variantă legală în ziua respectivă (se corectează manual).

## 13. Sărbători legale: contor informativ (decizie manuală)

Echilibrarea automată dedicată din sărbători (V2026.10.3: raționalizare + comutator) a fost **scoasă** în
V2026.10.4 — decizia cine lucrează în sărbători o ia cine face graficul, din dropdown. Din V2026.12.19, orele
lucrate în sărbători legale sunt primul criteriu de echitate în Fairness DED (§4), fără o cotă fixă și fără
să blocheze acoperirea.

Ce rămâne:
- cardurile arată `🎉 Sărb.: N lună · M an` (`holidayShiftsCount` pe lună, `holidayShiftsYear` de la
  1 ianuarie până la sfârșitul lunii afișate) — numărul de ture;
- Statistici: coloanele „🎉 Sărb." (lună) și „🎉 Sărb. an" (ture) plus pontajul special
  „🌙 Noapte", „📅 Weekend", „🎉 Sărb. h" și „SLE";
- `rebalanceCoverage` (§12) folosește din V2026.12.19 aceleași criterii de echitate ca generarea
  (sărbători legale → weekend → T1+T4 → ore totale), cu sărbătorile primele;
- Excel: coloana „Sărb." (lună, ture), coloanele de pontaj special și chenar auriu pe zilele de
  sărbătoare, ca înainte.

### Pontaj special (ore efective, pe zile calendaristice)
- **T1+T4** (12h) se împarte 6h în ziua de start (4h T1 + 2h T4 22–24) + 6h a doua zi (00–06);
  **T4 singur** (8h) se împarte 2h + 6h. La granița de lună, cele 6h trec în luna următoare
  (`t4SplitAdjust`), deci totalul lunar = suma orelor pe zile.
- **🌙 Noapte** = orele din 22:00–06:00 (2h + 6h pentru fiecare T4/T1+T4); **📅 Weekend** = orele
  efectiv lucrate sâmbătă/duminică (fără zilele care sunt și sărbătoare legală); **🎉 Sărb. h** =
  orele efectiv lucrate în sărbători legale (prioritate față de weekend);
  **SLE = 2 × ore weekend + ore sărbători legale**.
- Orele sunt unice și defalcate fără suprapunere: dacă o zi este și sâmbătă/duminică și
  sărbătoare legală, orele intră **doar la 🎉 Sărb. h** (prioritate sărbătoarea), nu și la
  Weekend; altfel o zi de weekend intră la Weekend. Astfel Weekend + Sărb. h + ore normale =
  Lucrate, iar SLE = 2 × Weekend + Sărb. h.
- Coloanele „🎉 Sărb." / „🎉 Sărb. an" rămân numărul de ture (nu se înmulțesc cu 6h);
  orele din „🎉 Sărb. h" sunt luate din orele efective, cu T4 împărțit pe zile.

### T4 de continuare (Varianta B, V2026.12.20)

- `T1+T4` (valoarea `1`) în ziua `d` pune automat `T4` (valoarea `4`) în `d+1` ca marcaj de continuare
  care ocupă ziua (nu e o tură T4 nouă). `4` după `1` are **0h proprii** în `d+1`, se socotesc doar cele
  6h din spill-ul de ieri, nu dă spill în `d+2` și nu se numără ca tură T4 nouă în statistici (coloana T4,
  `decorateStats`, tabelele pe an, turele de sărbătoare) sau la acoperirea slotului T4.
- `T4` autonom (ales manual, fără `T1+T4` în ziua anterioară) rămâne 8h: 2h în ziua de start + 6h a doua zi.
- La editare, ștergerea/schimbarea `T1+T4` curăță `4` din `d+1` (și pinul lui); dacă `d+1` are deja altă
  tură/absență, `T1+T4` se permite doar cu avertisment, iar `4` nu se plasează acolo. Ștergerea directă a
  lui `4` de continuare scoate și `T1+T4` din `d-1` (cu avertisment și pinul aferent). Tabelul se re-randează
  imediat după editare, deci marcajul/valoarea T4 se actualizează pe loc.
- Generatorul scrie `4` în `d+1` după `1`, cu excepția zilelor cu concediu sau fixare (📌) la acea persoană.
- „Curăță” păstrează `4` lângă `T1+T4` fixat (📌) și șterge continuările orfane; concediul pe interval
  curăță T4 de continuare rămas orfan.

Istoric: în V2026.10.3 raționalizarea ținea 4 persoane/sărbătoare cu spread ore 10–16h/an (vs 0h
fără); scoasă la cerere, fiindcă utilizatorul preferă control manual.

## 14. Cel mult un dispecer pe tură — avertisment la editare manuală

Algoritmul nu produce niciodată dubluri. Dacă cineva pune manual doi dispeceri pe aceeași tură în aceeași zi,
sub tabel apare „⚠️ Ture cu mai mulți dispeceri (regula: cel mult unul pe tură)" cu zilele (`duplicateShifts`).

## 15. Setări organizație editabile (V2026.10.7)

Dispecerii au alte entități/funcții decât Exploatarea, deci modalul ⚙️ e complet configurabil:
- **Entitate** (`org.entitate`, implicit „Delgaz Grid S.A") — în subtitlu, `document.title`, Excel.
- Fiecare câmp din `ORG_FIELDS` (Formația/Unitatea, Șef FOL EM, Responsabil Tehnic, Județ, Aprobat Șef CORE):
  **denumire editabilă** (`org.labels[key]`, goală = implicită) și **bifă activ/inactiv** (`org.off[key]`).
- Inactiv = nu apare în antet, la print (`.signature-box` ascuns) și în Excel; valoarea rămâne memorată.
- Semnăturile (`orgSignatures`) sunt: Șef FOL EM, Responsabil Tehnic, Aprobat (+ județ, dacă e activ);
  Excel împarte lățimea la numărul de semnături active (0 = bloc omis).
- Compatibil cu datele vechi (fără `labels`/`off`/`entitate` → valori implicite). Se salvează în
  `graficTura_dispecer_org` și intră în exportul de lună. Dialogul de la prima pornire nu se mai redeschide
  după ce a fost salvat o dată (`org.configured`), chiar dacă toate câmpurile sunt dezactivate.
- Toate valorile se afișează cu `esc()`/`escAttr()` (import JSON de la terți).

## 16. Manualul în două moduri (V2026.10.8 / index V2026.10.2)

Butonul 📖 Manual deschide manualul cu toate modulele: „👷 Mod Electricieni (Exploatare)" și
„🎧 Mod Dispecer" (+ DEDL) (`showHelpMode`, `HELP_DEFAULT_MODE` = modul aplicației curente).
Conținutul stă în `src/manuals/*.js`; pagina separată `manual.html` îl afișează în format wiki.

## 17. Structura codului (V2026.10.9 / index V2026.10.3)

`dispecer.html` e acum o pagină scurtă: logica stă în `src/core/app-core.js` (comună cu Exploatarea) și `src/modes/dispecer.js`
(ce e specific: blocuri, redistribuire, organizație configurabilă, `MODE`). Manualul e în `src/manuals/dispecer.js`.
Detalii și ghidul „cum adaug un mod" în CLAUDE.md.
