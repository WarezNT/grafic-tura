# DEDL — stare implementare și puncte deschise

Actualizat: 2026-12-15. Sursa analizei: fișierele DEDL furnizate (workbook-ul 2026
și proiectul VBA extras, păstrate local, în afara repo-ului).

## Stil de prezentare pentru punctele de decis (convenit)

Fiecare punct deschis se prezintă, în această ordine:

1. **Ce face sursa VBA / workbook-ul** — pe varianta principală (`FormTiPont` /
   `compute_Clc`) și, dacă diferă, pe variantele secundare (`FormMonthSel`,
   `FormConcPlan`, `FormSalvModif`), cu exemple din workbook-ul real.
2. **Ce face aplicația acum** — concret, cu codul/valorile din implementare.
3. **De ce există / ce urmărește regula** — contextul operațional, nu doar codul.
4. **Variante de implementare** — 2–3 opțiuni, cu efectele fiecăreia.
5. **Recomandarea** — o variantă marcată explicit, cu motivul.
6. **Listă de decizii** — puncte numerotate, fiecare cu varianta recomandată și
   alternativele, ca utilizatorul să poată răspunde scurt („merg pe recomandări” sau
   „la 2 aleg B”).

După confirmare, implementarea se face în lot, împreună cu celelalte puncte aprobate,
apoi se regenerează baseline-urile și se rulează toate probele.

## Stare pe scurt

### Făcut și verificat

- [x] Consemn cu `C1`, `C2`, `C3`, `C1/C3`; `C1/C3` doar în weekend/sărbători; `C3` în
      zilele lucrătoare; combinațiile `C1/C2`, `C2/C3`, `C1/C2/C3` nu sunt oferite.
- [x] Consemn automat: weekend/sărbătoare preferă `C1/C3 + C2`, fallback `C1 + C3 + C2`;
      un singur rând de consemn per angajat/zi, cu mască pe biți.
- [x] T4 este marcajul de terminare a nopții (ziua următoare lui T1); 8h se contorizează
      în ziua de start, codul 4 are 0h; granița de lună respectată.
- [x] Weekend/sărbătoare pentru T1+T4: 2h în ziua de start + 6h în ziua cu codul 4.
- [x] Concediile se contorizează în normă în orice zi; I/Z/O/CFP/EMP/SSM = 6h; B/C/ED/M
      reduc norma; N = 0h fără reducere de normă.
- [x] Normă per angajat + `Calendar Paște` (Ortodox/Catolic) în **toate cele 3 module**;
      Paștele catolic înlocuiește zilele mobile ortodoxe pentru angajatul respectiv.
- [x] Sărbători 2027–2030 verificate; pagină comună `sarbatori.html` cu dezactivare zile
      de bază, adăugare/editare/ștergere zile custom, reset pe an; buton „🎉 Sărbători”
      în toolbar-ul tuturor modulelor.
- [x] Legendă DEDL pe coloane (Ture / Consemn / Absențe / Zile libere) și pliabilă;
      lista de sărbători a lunii este integrată în legendă dacă există.
- [x] SLE = 2 × SD + SL; predare/preluare = 0,25h × număr ture; noapte/weekend/sărbătoare
      în statistici și Excel.
- [x] `tests/snapshot.js` verifică lista 2027; baseline-urile celor 3 module sunt regenerabile
      și trec cu 0 diferențe.
- [x] **„Alte ore” (`AH`)** — câmp manual pe angajat/lună în modalul de editare, stocat în
      `state.extraHours['YYYY-MM'][empId]`; se adaugă la ore și la `±`, nu la normă/noapte/
      weekend/sărbători/SLE/predare/consemn; se păstrează la „Curăță” și regenerare; apare în
      statistici (lună și an), Excel, exportul de lună, backup și import.
- [x] **Coduri de absență clarificate** — `O` = obligații cetățenești / activitate sindicală
      (6h); `CFP` = 6h, cu `FP` acceptat ca alias la import; `ED` = 0h + reducere de normă;
      `M` = 0h + reducere de normă; `N` = 0h fără reducere. S-au adăugat `EMP` (examinare
      medicală periodică, 6h) și `SSM` (examinare SSM, 6h) în grupa Absențe; `OC/EA/EP/EM/IP/
      Sp/Fm/Fb/Ic` nu se adaugă acum. Importul acceptă litere mici, `T1–T8`, `FP`, `EMP` și
      `SSM`, iar codurile necunoscute sunt raportate ca valori ignorate.
- [x] Baseline-urile Exploatare și Dispecer rămân identice; DEDL are baseline nou pentru
      coloana „Alte ore”, modalul extins și textele actualizate.
- [x] **Norma rămâne 6h/zi pentru toți** — nu se adaugă normă per angajat. `D`/`B`
      („Program”) rămâne referința doar pentru un eventual import viitor din workbook;
      `AE` este T5/T1, nu normă, și nu se folosește.
- [x] **Foaia oficială `Pontaj` nu se generează** — pontajul se face în altă aplicație.
      Excel-ul rămâne doar cu foaia `Grafic` (ture, absențe, consemn, totaluri).
- [x] **Convenția T4 în interfață** — rămâne T1 în ziua de start și codul 4 în ziua
      următoare (T1 = 12h, codul 4 = 0h). Marcajul „T4” sub T1 (și în Excel) apare doar
      când T1 are efectiv noaptea. La editare apar avertismente pentru T1 fără 4 mâine și
      pentru scoaterea T4 după T1 (T1 rămâne fără noapte, 4h în loc de 12h); adăugarea unui
      4 fără T1 ieri rămâne blocată. Codul 4 nu se fixează cu 📌; curățarea la ștergerea T1,
      concediu pe interval și „Curăță” include T4 și pinul aferent (pinul fantomă nu mai
      readuce T4 la regenerare).
- [x] **Instruire / EMP / SSM doar în zile lucrătoare** — nu se planifică în weekend sau în
      zilele libere legale (dropdown, editare directă și aplicare pe interval). **CM (B) și
      CO (C)** nu se planifică sâmbăta/duminica.
- [x] **Consemnul se socotește separat** — nu reprezintă ore lucrate: nu intră în Lucrate,
      normă, ±, Noapte, Weekend, Sărb. h sau SLE; apare separat pe carduri, în coloana
      „📟 Consemn” din statisticile lunii/anului și în Excel.
- [x] **Versionarea graficului** — buton „🗂️ Versiuni”, snapshot-uri imutabile, status
      estimativ/final/auto, publicare final, restaurare, comparare, redenumire și observații.
      Snapshot automat înainte de generare, „Curăță”, import, restaurare și ștergere angajat;
      se păstrează ultimele 8 auto, finalurile rămân. Excel/exportul de lună afișează versiunea.

### Starea punctelor

Toate punctele de decizie sunt închise: 1–5 rezolvate, 6–10 neaplicabile/ignorate,
11 rezolvat prin fallback cu avertisment, iar 12 (C3 lipsă după curățarea zilei următoare)
rezolvat.

6. Reguli de generator: **nu se aplică** relaxarea pentru 4 oameni — în practică nu se
   lucrează niciodată cu 4 dispeceri; minimul este 5. T4 rămâne cuplat cu T1 la adăugare
   (poate fi scos direct, cu avertisment), iar weekendul liber legat a fost eliminat.
7. `S` din foaia `Sarbatori` — **nu se aplică** (rămâne doar marcaj de sărbătoare legală în
   vechiul workbook; aplicația folosește calendarul propriu și nu generează `Pontaj`).
8. Fixture cu grila ianuarie 2027 — **nu se aplică** (nu folosim workbook-ul ca referință).
9. Import/export compatibil cu workbook-ul + setările de sărbători în backup — **nu se aplică**
   (exportul/importul aplicației rămâne JSON; sărbătorile rămân separat).
10. Aprobări/revision workflow și plata turelor suplimentare — **nu se implementează**
    (aplicația este strict un instrument de planificare; versionarea existentă rămâne).
11. Consemn cu calendare diferite — **rezolvat**: fallback C1/C2 pentru un angajat
    disponibil când nu există destui eligibili, cu avertisment sub tabel.
12. C3 lipsă după curățarea zilei următoare — **rezolvat**: C3-ul zilei anterioare este
    realocat automat când a fost scos pentru T1/T5 azi.

---

## Detalii pe puncte

### 1. „Alte ore” (`AH`) — REZOLVAT

**Sursa:** VBA adaugă la `vOrEfect` valoarea din coloana `AH` („Alte ore”), dacă > 0.
În foaia reală, coloana `AH` adaugă ore la totalul efectuat.

**Implementat:**
- câmp numeric în modalul de editare, pentru luna afișată;
- stocare `state.extraHours['YYYY-MM'][empId]`, păstrată la „Curăță” și regenerare;
- se adaugă la orele lucrate și la diferența `±`, **nu** la normă/noapte/weekend/sărbători/
  SLE/predare/consemn;
- apare pe carduri, în tabelele de statistici (lună și an), în Excel („➕ Alte ore”) și în
  exportul de lună / backup-ul complet / import.

### 2. Coduri de absență - REZOLVAT

**Date reale:** în workbook-ul 2026 apar doar câteva coduri (`C`, `I`, `O`); restul
codurilor din catalog nu sunt folosite în datele reale.

**Decizii implementate:**
- `I/Z/O/CFP/EMP/SSM` = 6h lucrate; `O` este etichetat „obligații cetățenești / activitate
  sindicală”. `OC` nu se adaugă separat.
- `B/C/ED/M` reduc norma; `N` = 0h fără reducere.
- `CFP` = 6h, fără reducere de normă; `FP` este acceptat ca alias la import.
- `ED` = 0h și reduce norma (varianta principală `FormTiPont`/`FormMonthSel`).
- `M` = 0h și reduce norma (maternitate; VBA nu o tratează).
- Catalogul are 11 poziții de absență/activitate: cele 9 existente + `EMP` și `SSM`.
  `OC`, `EA`, `EP`, `EM`, `IP`, `Sp`, `Fm`, `Fb`, `Ic` nu se adaugă acum; `Sp/Fm/Fb/Ic` nu
  au regulă în `compute_Clc`.
- Import tolerant: litere mici → majuscule, `FP` → `CFP`, `T1–T8`/`EMP`/`SSM` acceptate,
  cod necunoscut → valoare ignorată și raportată.

### 3. Norma — REZOLVAT

**Sursa:** `FormTiPont` folosește `AE`; `FormMonthSel` folosește `D`.
Norma = `(zile lucrătoare − CO − medical − ED) × norma zilnică`.

**Observație:** în workbook-ul 2027, `D` = „Program” (gol), iar `AE` = T5/T1 total.
`AE` nu este normă; `D`/`B` („Program”) este coloana corectă doar pentru un eventual import.

**Decizie:** norma rămâne **6h/zi pentru toți**. Nu se adaugă normă per angajat.
`B/C/ED/M` reduc norma cu 6h/zi; `I/Z/O/CFP/EMP/SSM` sunt 6h lucrate; `N` = 0h.
Dacă va apărea normă parțială, se poate adăuga ulterior un câmp `dailyNorm`.

### 4. Pontajul oficial — REZOLVAT

**Sursa:** VBA transformă codurile în foaia `Pontaj`:
- `1/5 → T1`; `2/3/6/7 → T2`; `4 → gol` (marcaj de terminare a nopții);
- `8 → 8`; absențele se copiază;
- `T1/T3` se pune pe ziua cu T1 când urmează codul `4`;
- predare/preluare = număr ture × 0,25h; SLE = 2×SD + SL.

**Decizie:** pontajul oficial se face în **altă aplicație**. Nu generăm foaia `Pontaj`
în Excel; rămâne doar foaia `Grafic` cu codurile interne și totalurile actuale.

### 5. T4 — convenția în interfață — REZOLVAT

**Sursa:** codul `4` este ziua în care se termină noaptea; 8h se creditează zilei precedente.
Așa apare în workbook: T1 pe o zi, codul `4` în ziua următoare. T4 (eticheta) și 4 (codul
numeric) sunt același lucru; 4 este valoarea din date, T4 este numele afișat.

**Implementat:**
- convenția rămâne T1 în ziua de start, codul 4 în ziua următoare; T1 are 4h + 8h noapte =
  12h, codul 4 are 0h;
- marcajul „T4” sub T1 și în Excel apare doar când T1 are efectiv noaptea (cod 4 în ziua
  următoare sau presupunerea de la sfârșitul lunii);
- avertismente și blocaje la editare (V2026.12.25):
  - T1 fără 4 în ziua următoare => avertisment: doar 4h, nu 12h;
  - 4 fără T1 în ziua anterioară => adăugarea este blocată;
  - scoaterea/schimbarea T4 după T1 => permisă direct din dropdown, cu avertisment: T1 rămâne fără noapte (4h în loc de 12h);
  - schimbarea/scoaterea T1 când ziua următoare are 4 => T4 se curăță automat, inclusiv pinul;
- curățare T4/pinuri: „Curăță” păstrează T4 lângă T1 fixat (📌) și șterge T4/pinurile orfane din luna curățată și la granița de lună; concediul pe interval curăță T4 din ziua următoare și pinul; pinul fantomă nu mai readuce T4 la regenerare;
- codul 4 rămâne selectabil manual pentru corecții, dar nu se fixează cu 📌;
- la ultima zi de lună, dacă luna următoare nu e generată, se presupune continuarea nopții;
- prima zi generată păstrează codul 4 „virtual” (0h, fără noapte în luna curentă).

### 6. Generatorul — relaxarea pentru 4 oameni NU se aplică (decizie)

**Acum:**
- 4 coduri/zi: T4 (din T1 de ieri), T1, T2, T3; T5–T8 manuale;
- 5–6 oameni fără absențe/fixări: ciclu determinist T1→T4→liber→T3→T2; 7+ oameni: alocare echilibrată;
- T4 cuplat cu T1; odihnă 11h, max 4 zile la rând; testat 2026 la 5–7 oameni în `verify-dedl.mjs`
  (0 goluri, 0 încălcări de odihnă/serie, 0 T4→tură și 0 C3→T1);
- codul 4 nu contează ca zi lucrată în serie (este ziua de după noapte).

**De decis:**
- [x] „Weekend liber legat” — **eliminat**: nu mai există constrângere de alocare și nici avertisment sub tabel.
- [x] T4 rămâne cuplat cu T1 la adăugare: T4 se poate pune doar aceleiași persoane care are T1 în ziua anterioară; la fixarea unui T1, T4 din ziua următoare se mută automat pe aceeași persoană, iar T4 orfan se curăță. Din V2026.12.25 T4 se poate scoate/schimba direct din dropdown cu avertisment (T1 rămâne fără noapte, 4h în loc de 12h); curățarea la ștergerea T1, concediu pe interval și „Curăță” include T4 și pinul aferent (pinul fantomă nu mai readuce T4).
- [x] Relaxarea pentru 4 oameni — **nu se aplică**: nu se lucrează niciodată cu 4 dispeceri; minimul practic este 5.

### 7. `S` din foaia `Sarbatori` — NU se aplică (decizie)

**Decizie (2026-12-15):** `S` rămâne doar marcaj de sărbătoare legală în vechiul workbook;
nu se preia ca regulă separată în aplicație. Aplicația folosește calendarul propriu de
sărbători și nu generează foaia `Pontaj`.

Efectul relevant este deja implementat: ziua de sărbătoare nu este zi lucrătoare la normă,
orele lucrate în acea zi merg în SL/SLE. Dacă sărbătoarea cade sâmbăta/duminica, ziua este
și weekend și sărbătoare legală, dar orele sunt unice și defalcate fără suprapunere: intră
doar la SL (prioritate sărbătoarea), nu și la Weekend; SLE = 2 × weekend + SL.

**Context VBA:** în grila de calcul, `S` este folosit ca marcaj de sărbătoare (rândurile
29/31 din formula `compute_Clc`), iar `S` din rândul 14 este sâmbătă, nu același lucru.

### 8. Test de referință ianuarie 2027 — NU se aplică (decizie)

**Decizie (2026-12-15):** nu se adaugă fixture din vechiul workbook și nu se folosesc
valorile lui ca test obligatoriu. Aplicația rămâne cu testele proprii (generate/harness)
și nu depinde de Excel.

**Context istoric:** totalurile estimate ianuarie 2027 din workbook (ore efectuate,
noapte, SD, SL, CO, SLE) rămân doar notă de referință; nu se introduc în suita de testare.

### 9. Import/export workbook și backup — NU se aplică (decizie)

**Decizie (2026-12-15):** nu se implementează importul direct din grila Excel/workbook
și nici compatibilitatea cu acesta. Importul/exportul aplicației rămâne pe JSON.

Consemnul și „Alte ore” rămân incluse în exportul de lună și în backupul JSON; versiunile
rămân în backupul complet. Setările de sărbători rămân separat, în `graficTura_sarbatori`,
și nu intră în backupul JSON al aplicației.

### 10. Aprobări/revision workflow și plata turelor — NU se implementează (decizie)

**Decizie (2026-12-15):** nu se implementează. Aplicația este strict un instrument de
planificare a activității; nu face aprobări și nu ține plata turelor suplimentare.

Versionarea existentă rămâne suficientă: `state.versions`, `finalVersions`, snapshot auto și
exportul „Estimativ” / „Final vN”. Semnăturile din print/Excel rămân doar textul completat în
setările organizației, fără un flux de aprobare.

**Context istoric:** VBA avea `dbest`/`dbfin`, `FormSalvModif`, `FormPlataTurSup` și noțiuni de
status/revision; acestea nu se preiau în aplicație.

### 11. Consemn cu calendare diferite — REZOLVAT (fallback cu avertisment)

**Decizie (2026-12-15):** se păstrează regula calendarului personal. Dacă ziua este
sărbătoare doar pentru o parte din angajați și nu există destui angajați eligibili pentru
C1/C2/C1-C3, generatorul poate da C1/C2 unui angajat disponibil; ziua este marcată cu
avertisment sub tabel. C3 rămâne permis oricui.

**Implementat:** `assignConsemnDay` încearcă mai întâi candidații eligibili după calendarul
propriu și folosește fallback-ul doar când nu există niciunul; `renderGapList` afișează
avertisamente pentru zilele cu fallback și pentru consemnul încă incomplet.

### 12. C3 lipsă după generarea zilei următoare — REZOLVAT

**Context:** cu 5 dispeceri, pe 2.11.2026 lipsea C3-ul; avertismentul nou de „Consemn
incomplet” l-a semnalat.

**Cauză:** C3-ul zilei `d` se aloca înainte de a se cunoaște T1/T5 din ziua `d+1`. La
generarea zilei următoare, C3-ul persoanei care primește T1/T5 era scos, dar nu era realocat.

**Fix:** după scoatere, `fillConsemnC3(prevDk)` realocă doar C3-ul lipsă al zilei anterioare,
folosind graficul zilei curente; C1/C2 existente nu sunt modificate.

**Verificat:** pentru 5, 6 și 7 dispeceri pe tot anul 2026 nu mai există zile fără C3;
2.11.2026 are din nou C3.

---

## Note tehnice actuale

- Fișiere principale: `src/modes/dedl.js`, `src/core/domain/holidays.js`/`dates.js`, `src/core/app-core.js`, `sarbatori.html`,
  `src/pages/sarbatori-page.js`, `src/manuals/dedl.js`.
- Chei: `graficTura_dedl`, `graficTura_dedl_org`, `graficTura_dedl_version`,
  `graficTura_sarbatori`; DB `GraficTuraDedlDB` / `main_dedl`. „Alte ore” stau în
  `state.extraHours` (inclus în backup-ul complet și în exportul lunii).
- `dedlSchema: 4`; statele DEDL vechi se golesc o singură dată la migrare.
- Teste: `probe.mjs` (85/85, Exploatare + Dispecer), `verify-dedl.mjs` (statistici, consemn,
  importuri, generator 5–7 oameni pe anul 2026, echitate, C3 acoperit zilnic, calendare
  mixte + fallback),
  `make-baseline.mjs --verify`
  (0 diferențe), pagină sărbători și calendar per angajat testate;
  probă dedicată „Alte ore” (câmp, ore/±, normă/noapte/weekend/SLE neschimbate, Excel,
  export/import, păstrare la „Curăță” și regenerare).
