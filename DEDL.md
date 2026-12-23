# Modul Dispecer DEDL

Mod separat, inspirat din **Dispecer**, cu date complet separate. Nu modifică logica
modulelor existente; folosește nucleul comun (`src/core/app-core.js` / bundle-ul de pagină) doar prin cârligele `MODE`.

> Punctele de decizie sunt documentate în [`DEDL_OPEN_ITEMS.md`](./DEDL_OPEN_ITEMS.md);
> punctul 11 (consemnul cu calendare diferite) este rezolvat prin fallback cu avertisment.
> Versionarea Estimat/Final este implementată;
> importul direct din workbook nu se implementează (aplicația folosește JSON). „Alte ore”, `O`/`OC`, `CFP`/`FP`, `M` și
> `ED` au fost clarificate și implementate în `V2026.12.3`. Norma rămâne 6h/zi pentru toți,
> iar foaia oficială `Pontaj` nu se generează — pontajul se face în altă aplicație.

## Fișiere

| Fișier | Rol |
|---|---|
| `dedl.html` | pagina de intrare (scripturi + `css/dedl.css`) |
| `src/modes/dedl.js` | constante, `MODE`, generare, Consemn, statistici |
| `src/manuals/dedl.js` | manualul modului (`MANUALS.dedl`) |
| `css/dedl.css` | doar stilurile noi (ture 1-8, absențe/activități 9-19, consemn, rând secundar) |
| `tests/baseline-dedl.json` | baseline pentru testul de instantanee |

Chei proprii de persistență:

- `graficTura_dedl`
- `graficTura_dedl_version`
- `graficTura_dedl_org`
- IndexedDB `GraficTuraDedlDB`, cheia `main_dedl`

Importul refuză fișierele din Exploatare **și** din Dispecerul clasic (`MODE.looksForeign`).
Statele din schema veche DEDL (fără `dedlSchema: 4`) sunt golite o singură dată la migrare,
fiindcă valorile 1–19 au acum alt înțeles. „Alte ore” stau separat în `state.extraHours`
(cheie `YYYY-MM`), deci nu sunt afectate de migrarea graficului.

## Catalogul turelor (valori în `state.schedule`)

| Val | Cod | Ore | Interval |
|---|---|---|---|
| 0 | L | 0 | liber |
| 1 | T1 | 4 | 06–10 |
| 2 | T2 | 6 | 10–16 |
| 3 | T3 | 6 | 16–22 |
| 4 | T4 | 0* | 22–06; codul 4 se pune în ziua în care se termină noaptea |
| 5 | T5 | 4 | 06–10 (suplimentară, manuală, fără noapte) |
| 6 | T6 | 6 | 10–16 (suplimentară, manuală) |
| 7 | T7 | 6 | 16–22 (suplimentară, manuală) |
| 8 | T8 | 8 | 08–16 (suplimentară, manuală) |
| 9 | I | 6 | Instruire (lucrat) |
| 10 | Z | 6 | Zi de 6h (lucrat) |
| 11 | N | 0 | Nemotivat (nu reduce norma) |
| 12 | B | 0 | Concediu boală (reduce norma) |
| 13 | C | 0 | Concediu odihnă (reduce norma) |
| 14 | O | 6 | Obligații cetățenești / activitate sindicală (lucrat, ca în VBA) |
| 15 | ED | 0 | Concediu evenimente deosebite (reduce norma) |
| 16 | CFP | 6 | Fără salar (lucrat 6h, ca `FP` în FormTiPont) |
| 17 | M | 0 | Concediu maternitate (reduce norma) |
| 18 | EMP | 6 | Examinare medicală periodică (lucrat, ca la Dispecer) |
| 19 | SSM | 6 | Examinare SSM (lucrat) |

\* T4 are 0h în celula proprie. Dacă ziua următoare are cod 4, T1 din ziua de start are 4h + 2h
noapte (22–24) = 6h, iar ziua cu codul 4 primește 6h (00–06). Total T4 = 8h (2h + 6h), total
T1+T4 = 12h (6h în ziua de start + 6h a doua zi). Weekendul/sărbătoarea se împart la fel
(6h + 6h cu cele 4h de T1). T1 poate fi pus doar dacă ziua următoare din aceeași lună este
liberă (atunci codul 4 se adaugă automat) sau are deja codul 4; dacă are altă tură/absență,
T1 este blocat până se schimbă ziua următoare. La granița de lună, cele 6h de după miezul
nopții se numără în luna următoare (ca la T4 din Dispecer). T4 rămâne cuplat cu T1 la
adăugare (4 fără T1 ieri este blocat), dar poate fi scos sau schimbat direct din dropdown cu
avertisment (T1 rămâne fără noapte, 4h în loc de 12h).

T1–T4 sunt ture principale, generate automat: **4 dispeceri pe zi** (T1, T2, T3, T4).
T5–T8 sunt suplimentare, doar manuale; se fixează cu 📌 și se păstrează la regenerare/Curăță.
**Din Z nu se poate trece în T3** (ziua următoare) — blocat la generare și la editare manuală;
invers, T3 → Z este permis.
În VBA/Excel nu există reguli de alocare pentru T5–T8: codurile 5–8 apar doar la calculul orelor
(5 = 4h, 6/7 = 6h, 8 = 8h; T5 intră și în totalul T5+T1) și `FormPlataTurSup` gestionează plata
turelor suplimentare pe diferențe, nu plasarea lor în grafic. Aplicația nu implementează plata
turelor suplimentare și nici fluxul de aprobare (decizie documentată în `DEDL_OPEN_ITEMS.md`,
punctul 10): este strict un instrument de planificare.

## Generare

Generatorul alocă zilnic T1, T2, T3 și T4 (T4 este cuplat cu T1 din ziua anterioară):

- odihnă minimă 11h față de tura reală de ieri;
- după T4 urmează o zi liberă (L), când există suficienți oameni;
- maximum 4 zile lucrate la rând;
- T1–T3 se aleg după orele din an (toleranță 12h) și după orele de weekend/sărbători lucrate
  (pe calendarul angajatului; în zilele de weekend/sărbătoare orele de weekend/sărbători au
  prioritate), apoi după numărul turei respective și varietate.

Cu **5 sau 6 dispeceri** și fără absențe/fixări, se folosește ciclul determinist
T1→T4→liber→T3→T2, ca acoperirea 24h, orele și weekendurile să fie echilibrate; faza curge
continuu după numărul absolut de zile. La 7+ dispeceri se folosește alocarea echilibrată
(un ciclu fix de 7 zile s-ar alinia cu săptămâna și ar da weekenduri inegale); pe zilele de
weekend/sărbătoare, orele de weekend/sărbători lucrate au prioritate la echilibrare.
`rebalanceCoverage` completează apoi eventualele goluri T1–T4, fără să atingă T5–T8 sau absențele.

Instruirea (`I`), `EMP` și `SSM` nu se planifică în weekend sau în zilele libere legale (nici
manual din celulă, nici pe interval); opțiunile sunt ascunse în dropdown, iar setarea este blocată.
`CM` (`B`) și `CO` (`C`) nu se planifică sâmbăta/duminica (nici manual, nici pe interval).

## Consemn

Fiecare dispecer are un **rând secundar** (`state.consemn`), separat de `state.schedule`:

- `C1` 06–14, `C2` 14–22, `C3` 22–06 — 8h fiecare.
- **C1/C3** = C1 + C3 pe aceeași persoană/zi = **16h** (varianta din workbook).
- **C3 ↶** pe o zi fără consemn nou = continuarea C3 început ieri (00:00–06:00, 6h).
- **Zile lucrătoare:** doar `C3`.
- **Weekend / sărbătoare legală:** preferat `C1/C3 + C2`; fallback `C1 + C3 + C2` pe trei persoane.
- **Calendare diferite:** C1/C2 se dau preferențial celor care consideră ziua sărbătoare;
  dacă nu există destui eligibili, un angajat disponibil poate prelua C1/C2 prin fallback,
  cu avertisment sub tabel. C3 rămâne permis oricui.
- Dacă C3-ul de ieri este scos pentru că persoana are azi T1/T5, generatorul realocă
  imediat C3-ul acelei zile unui angajat disponibil (fără a recalcula C1/C2 existente).
- Generat automat, echilibrat după orele de consemn din an (toleranță 8h); pentru C1/C3 se
  preferă o persoană liberă în acea zi, apoi cea care termină o tură la începutul consemnului
  (`T3 → C3`, `T4` din ziua precedentă → `C1`).
- Nu se suprapune peste tura normală și nu începe imediat înaintea unei ture (ex. C2 → T4),
  cât timp există altă variantă.
- Absențele/activitățile 9–19 elimină consemnul în acea zi.
- Când nu există consemn, celula rândului secundar este **goală**; `L` apare doar pe rândul
  principal al dispecerului.
- Consemnul se socotește separat, nu reprezintă ore lucrate: orele de consemn nu intră în
  „Lucrate”, normă, diferența ±, noapte, weekend, sărbători sau SLE; apare separat pe carduri,
  în coloana „📟 Consemn” din statistici și în Excel.

`state.consemn` are forma `{ 'YYYY-MM-DD': { 'idAngajat': mască } }`, unde masca este pe biți:
`1=C1`, `2=C2`, `4=C3`, `5=C1/C3`. Sunt permise doar `0`, `1`, `2`, `4`, `5`:
- zi lucrătoare: `0` sau `4` (C3);
- weekend/sărbătoare: `0`, `1`, `2`, `4` sau `5` (C1, C2, C3, C1/C3).
Combinațiile `C1/C2`, `C2/C3`, `C1/C2/C3` nu sunt oferite.

## Pontaj special

Statisticile și Excel au coloane separate:

- **🌙 Noapte** — ore în intervalul 22:00–06:00 din ture (T1+T4).
- **📅 Weekend** — orele lucrate în ture sâmbătă/duminică.
- **🎉 Sărb. h** — orele lucrate în ture în sărbători legale.
- **T1 fără T4** nu adaugă orele de noapte (rămâne 4h), iar **T4 fără T1** în ziua anterioară nu adaugă 6h;
  pentru perechea validă T1+T4, weekend/sărbătoare se împart 6h în ziua T1 (4h + 2h) + 6h în ziua T4.
- **Predare/preluare** = 0,25h × turele T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1
  și nu se adună separat); **Ture sărbători** numără turele T1–T8, nu activitățile de 6h.

Consemnul (C1/C2/C3) se socotește **separat** și nu intră în aceste coloane, în Lucrate/normă/±
sau în SLE. O oră de noapte din weekend/sărbătoare intră în **ambele** categorii (noapte +
weekend/sărbătoare). Pentru T1+T4, orele de weekend/sărbătoare se împart 6h în ziua de start
(4h T1 + 2h noapte) + 6h în ziua cu codul 4 (00–06); totalul de 8h de noapte rămâne în ziua de
start. Orele sunt unice și defalcate fără suprapunere: dacă o zi este și
sâmbătă/duminică și sărbătoare legală, orele intră **doar la 🎉 Sărb. h** (prioritate
sărbătoarea, ca în VBA), nu și la Weekend; altfel o zi de weekend intră la Weekend.
C3 se împarte 2h + 6h pe zile calendaristice. Se mai calculează
**SLE = 2 × ore weekend + ore sărbători** și **predare/preluare = 0,25h × turele T1–T3 și
T5–T8** (codul T4 nu se adună separat).
Coloana „🎉 Sărb. h" folosește orele efectiv lucrate pe zile (T4: 2h + 6h), nu numărul de ture × 6.

## Normă

- Norma lunară = zile lucrătoare × 6h, **aceeași pentru toți angajații**; nu există normă
  zilnică per angajat. `D`/`B` („Program”) rămâne referința doar pentru un eventual import
  viitor din workbook; `AE` este T5/T1, nu normă, și nu se folosește.
- **I, Z, O, CFP, EMP, SSM** = 6h lucrate.
- **B, C, ED, M** reduc norma cu 6h pe zi (inclusiv weekend/sărbătoare, ca în `compute_Clc`).
- **N** = 0h și nu reduce norma.
- Concediile B/C/ED/M se contorizează în normă în orice zi, inclusiv weekend/sărbătoare
  (ca `vCoEf`/`vCoMEf`/`vED` în VBA).

## „Alte ore” (`AH`)

Corecție manuală, pe angajat și lună, stocată în `state.extraHours['YYYY-MM'][empId]`:

- se completează în modalul de editare al angajatului, pentru luna afișată;
- se adaugă la **orele lucrate** și la diferența `±`;
- **nu** intră în normă, noapte, weekend, sărbători, SLE, predare sau consemn;
- se păstrează la „Curăță” și la regenerare;
- apare pe carduri, în tabelele de statistici (lună și an), în Excel („➕ Alte ore”) și în
  exportul de lună / backup-ul complet / import.

## Versiuni

Graficul are versiuni imutabile, păstrate în `state.versions` (implementate comun pentru toate
modulele în `src/core/ui/versions.js` / bundle-urile de pagină):

- fiecare versiune este o copie completă a stării graficului (toate lunile), etichetată cu luna
  în care a fost salvată — astfel T4/C3 rămân corecte la granița dintre luni;
- statusuri: `draft` (estimativ), `final`, `auto`, `archived` (final anterior);
- `state.finalVersions['YYYY-MM']` reține finalul curent al lunii;
- butonul **🗂️ Versiuni** permite salvare, redenumire, observații, comparare, publicare final
  și restaurare;
- snapshot automat înainte de generare, „Curăță”, import, restaurare și ștergere angajat;
  se păstrează ultimele 8 snapshot-uri auto în total, iar versiunile manuale/finalurile rămân;
- Excel și exportul de lună afișează versiunea curentă: `Estimativ` sau `Final vN`;
- backup-ul complet JSON include `state.versions`.

## T4 în interfață

- `T4` este eticheta, iar `4` este codul numeric din date; sunt aceeași tură.
- Convenția rămâne cea VBA: `T1` în ziua de start (4h + 2h noapte 22–24 = 6h), codul `4` în
  ziua următoare (0h în celulă, dar primește 6h din 00–06); total T4 = 8h, total T1+T4 = 12h.
- Marcajul „T4” de sub `T1` și din Excel apare doar când `T1` are efectiv noaptea
  (cod 4 în ziua următoare sau presupunerea de la sfârșitul lunii). În tabel este suprapus
  discret în colțul celulei, ca să rămână lizibil și pe chenarul de sărbătoare/weekend.
- `T4` rămâne cuplat cu `T1` la adăugare: codul `4` poate fi pus doar aceleiași persoane care
  are `T1` în ziua anterioară (`4` fără `T1` ieri este blocat). Când se fixează un `T1`, `T4`
  din ziua următoare se pune automat pe aceeași persoană (dacă ziua nu are deja altă tură la ea);
  `T4` rămas orfan de la altcineva se curăță automat.
- `T4` se poate scoate sau schimba direct din dropdown (V2026.12.25), cu avertisment: `T1` din
  ziua anterioară rămâne fără noapte (4h în loc de 12h). Când se scoate/schimbă `T1`, `T4` din
  ziua următoare se curăță automat, inclusiv pinul lui.
- Curățare: `Curăță` păstrează `T4` lângă `T1` fixat (📌) și șterge `T4`/pinurile orfane din luna
  curățată, precum și la granița de lună; concediul pe interval curăță `T4` din ziua următoare și
  pinul aferent; un pin fantomă rămas fără valoare nu mai readuce `T4` la regenerare.
- Dacă ziua următoare are deja altă tură la acea persoană, `T1` nu se poate pune până nu se
  schimbă ziua următoare.
- Codul `4` rămâne selectabil manual doar pentru perechea validă, dar nu se fixează cu 📌.
- Istoric: până în V2026.12.24 scoaterea `T4` după `T1` era blocată; din V2026.12.25 se face
  direct din dropdown, cu avertisment.
- La ultima zi de lună, dacă luna următoare nu e generată, se presupune continuarea nopții;
  prima zi generată păstrează codul `4` „virtual” (0h, fără noapte și fără ore de weekend/
  sărbătoare/SLE în luna curentă).

## Reguli preluate din VBA (decizii confirmate)

Implementarea urmează `compute_Clc` din `FormTiPont`/`FormMonthSel`/`FormSalvModif`:

- codul 4 este **marcajul de terminare** a nopții; orele se împart pe zile calendaristice
  (2h în ziua de start + 6h în ziua cu codul 4; cu T1, 6h + 6h);
- weekend/sărbătoare: 2h în ziua de start + 6h în ziua cu codul 4;
- normă: zile lucrătoare − CO (C) − medical (B) − ED, × norma zilnică;
- `O` și `FP/CFP` sunt tratate ca 6h lucrate (ca în `FormTiPont`);
- pontaj: T1/T5 → `T1`, T2/T3/T6/T7 → `T2`, T4 → `T3` (marcaj `/T3` pe ziua precedentă),
  T8 → `8`; SLE = 2×SD + SL; predare/preluare = 0,25h × turele T1–T3 și T5–T8 (codul T4 nu
  se adună separat). **Foaia oficială `Pontaj`
  nu se generează** — pontajul se face în altă aplicație; Excel-ul rămâne doar cu `Grafic`.

Decizii confirmate pentru codurile de absență:

- `O` = **obligații cetățenești / activitate sindicală**, 6h lucrate. Nu se adaugă `OC`
  separat; dacă apare nevoia reală, se poate face ulterior.
- `CFP` = **6h lucrate** (ca `FP` în `FormTiPont`), fără reducere de normă. La import,
  `FP` este acceptat ca alias pentru `CFP`.
- `M` (maternitate) nu apare în `compute_Clc`; aici este tratat ca **0h și reduce norma**,
  ca un concediu protejat.
- `ED` = **0h și reduce norma**, varianta principală `FormTiPont`/`FormMonthSel`;
  `FormConcPlan` (6h, fără reducere) este considerată cale secundară.
- `N` = 0h, fără reducere de normă; `B/C` = 0h și reduc norma.
- `EMP` = Examinare medicală periodică (6h lucrate) și `SSM` = Examinare SSM (6h lucrate),
  adăugate ca activități în grupa Absențe; nu reduc norma.
- Catalogul are acum 11 poziții de absență/activitate (I, Z, N, B, C, O, ED, CFP, M, EMP,
  SSM); `OC`, `EA`, `EP`, `EM`, `IP`, `Sp`, `Fm`, `Fb`, `Ic` nu se adaugă încă. Importul
  acceptă litere mici, `T1–T8`, `FP`, `EMP` și `SSM`, iar un cod necunoscut este raportat
  ca valoare ignorată, nu introdus silențios.
- Norma zilnică rămâne cea a modului (6h), nu o coloană `D`/`AE` din workbook.

## Sărbători legale

Sursa comună este `src/core/domain/holidays.js` (construit în `dist/domain.js`), încărcat înaintea nucleului:

- baza verificată **2027–2030** (17 zile/an) + calcul dinamic pentru ceilalți ani;
- `getLegalHolidays(y)` — lista globală (ortodoxă + setări), folosită de toate modulele;
- `getLegalHolidaysFor(emp, y)` — lista per angajat; pentru `easterCalendar: 'catholic'`
  se înlocuiesc doar zilele mobile (Vinerea Mare, Paștele, a doua zi, Rusaliile, a doua zi);
- `workingDaysFor(emp, y, m)` — norma per angajat.

Setările sunt partajate în `localStorage['graficTura_sarbatori']`:
- `disabled[an]` — zile de bază dezactivate;
- `custom[an]` — zile adăugate/editate manual.

Pagina **`sarbatori.html`** (buton „🎉 Sărbători” în toolbar-ul fiecărei aplicații) permite
dezactivarea zilelor de bază, adăugarea/editarea/ștergerea zilelor custom și resetul pe an.
Pentru 2027 lista de bază coincide exact cu foaia `Sarbatori`: 1–2 și 6–7 ianuarie,
24 ianuarie, 30 aprilie, 1 mai, 2–3 mai, 1 iunie, 20–21 iunie, 15 august, 30 noiembrie,
1 decembrie, 25–26 decembrie. Calendarul catolic 2027: Vinerea Mare 26 martie, Paștele
28–29 martie, Rusaliile 16–17 mai.

`easterCalendar` este câmp per angajat (Ortodox/Catolic) în modalul de adăugare/editare din
**toate modulele**. Calendarul afectează norma, orele de sărbătoare și statisticile; în DEDL
afectează și Consemnul, cu fallback pentru C1/C2 când nu există destui eligibili. Coloanele din tabel afișează uniunea calendarelor; o zi doar catolică
apare cu „(catolic)”. Testul de instantanee include hash-ul listei 2027.

Legenda DEDL este organizată pe coloane — **Ture / Consemn / Absențe / Zile libere** — și se
poate plia/desfășura. Lista de sărbători a lunii este integrată în coloana „Zile libere”.

## Testare

Harness-ul este în `..\Tools\harness` (nu se comite). A fost extins cu modul `dedl`
(`loadApp('dedl')` → `dedl.html`, baseline `tests/baseline-dedl.json`).

```powershell
cd ..\Tools\harness
node probe.mjs
node make-baseline.mjs --mode=dedl
node make-baseline.mjs --verify
```

Testul de instantanee include, pentru DEDL, și hash-ul `state.consemn`.
