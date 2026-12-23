// ===========================================================================
// MANUALUL modului «dedl» — sursă ES module (copie exactă din js/manual-dedl.js).
// Entry-ul src/entries/registry.js îl înregistrează în MANUALS sub cheia modului.
// ===========================================================================
const manual = {
  label: '🎧 Mod Dispecer DEDL',
  panels: `      <!-- TAB: Început rapid -->
      <div id="help-dedl-start" class="help-tab-panel">
        <div class="help-hero">
          <div class="help-hero-title">Grafic Dispecer DEDL</div>
          <div class="help-hero-sub">Planifică turele dispecerilor DEDL: T1–T8, motive de absență, rând separat de Consemn (C1/C2/C3) și acoperire 24h — generare automată, statistici și export.</div>
          <div class="help-chips">
            <span class="help-chip">📴 Funcționează offline</span>
            <span class="help-chip">🎯 Acoperire 24h</span>
            <span class="help-chip">1️⃣ Un dispecer pe tură</span>
            <span class="help-chip">⚖️ Distribuție echitabilă</span>
          </div>
        </div>

        <div class="help-section">
          <div class="help-section-title">✨ Ce poate face aplicația</div>
          <div class="help-feat-grid">
            <div class="help-feat"><span class="help-feat-ico">🕐</span><div><div class="help-feat-t">Ture T1–T8</div><div class="help-feat-d">T1–T4 principale (4 oameni/zi); T5–T8 suplimentare, manuale.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🔄</span><div><div class="help-feat-t">Alocare automată</div><div class="help-feat-d">T1, T2, T3, T4 în fiecare zi, cu rotație echilibrată a nopților.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">1️⃣</span><div><div class="help-feat-t">Un dispecer pe tură</div><div class="help-feat-d">Niciodată doi pe aceeași tură; ceilalți sunt liberi.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">⚖️</span><div><div class="help-feat-t">Alegere echitabilă</div><div class="help-feat-d">Turele și nopțile se rotesc după ore, weekenduri și sărbători.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🏖️</span><div><div class="help-feat-t">CO / CM</div><div class="help-feat-d">Păstrate la regenerare; turele rămase goale se redistribuie automat.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">📊</span><div><div class="help-feat-t">Statistici</div><div class="help-feat-d">Ore, ture și sărbători pe dispecer, comparate cu norma.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">💾</span><div><div class="help-feat-t">Salvare &amp; backup</div><div class="help-feat-d">Automat în browser + backup JSON portabil.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">📤</span><div><div class="help-feat-t">Export</div><div class="help-feat-d">Excel stilizat, Print/PDF (A3) și JSON.</div></div></div>
          </div>
        </div>

        <div class="help-section">
          <div class="help-section-title">🚀 Pașii pentru un grafic nou</div>
          <div class="help-steps">
            <div class="help-step"><span class="help-step-n">1</span><span class="help-step-t"><strong>Completează setările organizației</strong> (⚙️ din colțul dreapta-sus) — denumirile câmpurilor sunt editabile.</span></div>
            <div class="help-step"><span class="help-step-n">2</span><span class="help-step-t"><strong>Adaugă dispecerii</strong> cu <em>+ Dispecer</em> (doar numele). Pentru acoperire 24h ai nevoie de cel puțin 4.</span></div>
            <div class="help-step"><span class="help-step-n">3</span><span class="help-step-t"><strong>Alege luna și anul</strong> (săgețile ‹ › sau selectoarele).</span></div>
            <div class="help-step"><span class="help-step-n">4</span><span class="help-step-t"><strong>Introdu concediile</strong> (CO / CM) <em>înainte</em> de generare — algoritmul le respectă și redistribuie turele rămase goale.</span></div>
            <div class="help-step"><span class="help-step-n">5</span><span class="help-step-t">Apasă <em>▶ Generare</em>, apoi <em>Generare totală →</em> (sau <em>Ziua →</em> pas cu pas). Verifică avertismentele ⚠️ de sub tabel, ajustează manual celulele, apoi exportă (Excel / Print / JSON).</span></div>
          </div>
        </div>
        <div class="help-section">
          <div class="help-section-title">🧭 Ce găsești pe ecran</div>
          <ul class="help-list">
<li><strong>Antet</strong> — logo, luna afișată, formația și entitatea; selectorul de <em>Modul</em>, ⚙️ setări organizație, selectorul <em>Temă</em> pentru temele interfeței.</li>
            <li><strong>Bara de sus</strong> — navigare lună/an, eticheta <em>Acoperire 24h automată</em>, apoi butoanele <em>▶ Generare</em>, <em>▶▶ 6 luni</em> (completează semestrul I ianuarie–iunie, apoi semestrul II iulie–decembrie; lunile complete rămân neatinse), <em>✕ Curăță</em>, <em>+ Dispecer</em>.</li>
            <li><strong>Tabelul</strong> — două rânduri pe dispecer (ture + Consemn), o coloană pe zi; fiecare celulă e un dropdown editabil. Coloanele finale: <em>Lucrate</em>, <em>Absențe</em>, <em>Normă</em>.</li>
            <li><strong>Sub tabel</strong> — legenda turelor, lista sărbătorilor lunii, avertismente ⚠️ (ture neacoperite / cu mai mulți dispeceri), carduri și tabel de statistici.</li>
            <li><strong>Bara de jos</strong> — <em>💾 Fișiere</em>, <em>📊 Excel</em>, <em>🖨️ Print/PDF</em>, <em>📖 Manual</em>, versiunea aplicației.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">💡 Bune de știut</div>
          <ul class="help-list">
            <li>Tot ce faci se <strong>salvează automat</strong> în browser. Fă periodic un backup JSON.</li>
            <li>Datele sunt <strong>separate</strong> între cele trei pagini/moduri — Exploatare (Electricieni), Dispecer clasic (DED) și Dispecer DEDL: fiecare are graficul, dispecerii și setările organizației ei; singurele setări comune sunt sărbătorile legale.</li>
            <li>Aplicația funcționează și <strong>offline</strong>; doar exportul Excel are nevoie de internet.</li>
          </ul>
        </div>
      </div>

      <!-- TAB: Configurare -->
      <div id="help-dedl-config" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">⚙️ Setări organizație</div>
          <p>La prima utilizare apare automat un dialog; îl poți redeschide oricând cu butonul <em>⚙️</em>. Câmpuri: <strong>Entitate</strong> (implicit Delgaz Grid S.A), <strong>Formația/Unitatea</strong>, <strong>Șef FOL EM</strong>, <strong>Responsabil Tehnic</strong>, <strong>Județ</strong> (pentru Șef CORE) și <strong>Aprobat Șef CORE</strong>. <strong>Denumirea fiecărui câmp se poate edita</strong> (ex. „Șef dispecerat” în loc de „Șef FOL EM”), iar <strong>bifa</strong> din stânga lui îl activează / dezactivează — un câmp dezactivat nu mai apare în antet, la print și în Excel.</p>
          <p>Datele apar în subtitlul paginii, titlul filei de browser, semnăturile de la print și exportul Excel. Sunt salvate separat de grafic și <strong>nu se șterg</strong> la import de fișiere sau la actualizarea aplicației.</p>
          <p><strong>Setările organizației sunt ținute separat pentru fiecare dintre cele trei module/pagini</strong> — Exploatare, Dispecer clasic (DED) și Dispecer DEDL: ce completezi aici (Dispecer DEDL) nu apare în graficul de Exploatare sau al Dispecerului clasic și invers — fiecare are formația, semnăturile și entitatea ei.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Dispeceri</div>
          <p>Apasă <em>+ Dispecer</em> și completează doar <strong>numele</strong>. Numărul de dispeceri determină ciclul de rotație (norma depinde doar de zilele lucrătoare — vezi tabul <em>Reguli</em>).</p>
          <p>La prima pornire există deja un dispecer-exemplu (<em>„Dispecer DEDL 1"</em>), ca să vezi imediat cum arată tabelul — îl poți redenumi sau șterge.</p>
          <p><strong>Editare / ștergere:</strong> click pe numele dispecerului din tabel. Ștergerea cere confirmare în doi pași. Din același loc poți seta un motiv de absență/instruire pe interval.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🕐 Catalogul turelor DEDL</div>
          <ul class="help-list">
            <li><strong>T1</strong> — 06:00–10:00 (4h); dacă ziua următoare are cod 4, noaptea T4 de 8h se împarte pe zile calendaristice: 6h în ziua de start (4h T1 + 2h noapte 22:00–24:00) + 6h a doua zi (00:00–06:00, în ziua cu codul 4); total T1+T4 = 12h</li>
            <li><strong>T2</strong> — 10:00–16:00 (6h)</li>
            <li><strong>T3</strong> — 16:00–22:00 (6h)</li>
            <li><strong>T4</strong> — 22:00–06:00 (8h); codul 4 se pune în ziua în care se termină noaptea și are 0h în celula proprie. Dacă ieri a fost T1, ziua cu codul 4 primește 6h (00:00–06:00), iar ziua de start are 6h (4h T1 + 2h noapte 22:00–24:00); total T4 = 8h, total T1+T4 = 12h (6h + 6h).</li>
            <li><strong>Marcajul „T4” de sub T1</strong> apare doar când T1 are efectiv noaptea (cod 4 în ziua următoare sau presupunerea de la sfârșitul lunii când luna următoare nu e generată). Dacă alegi T1 și ziua următoare din aceeași lună este liberă, aplicația adaugă automat codul 4 pe aceeași persoană; dacă ziua următoare are deja altă tură sau absență, T1 este blocat până schimbi acea zi. Codul 4 fără T1 în ziua anterioară este blocat. T4 se poate scoate sau schimba direct din dropdown, cu avertismentul că T1 din ziua anterioară rămâne fără noapte (4h în loc de 12h).</li>
            <li><strong>T5</strong> — 06:00–10:00 (4h) — suplimentară, manuală, fără noapte</li>
            <li><strong>T6</strong> — 10:00–16:00 (6h) — suplimentară, manuală</li>
            <li><strong>T7</strong> — 16:00–22:00 (6h) — suplimentară, manuală</li>
            <li><strong>T8</strong> — 08:00–16:00 (8h) — suplimentară, manuală</li>
          </ul>
          <p>T1–T4 sunt turele principale și se generează automat: într-o zi lucrează <strong>4 dispeceri</strong> (T1, T2, T3, T4). T5–T8 sunt suplimentare, nu intră în ciclul automat și se aleg manual din dropdown.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏖️ Motive de absență</div>
          <ul class="help-list">
            <li><strong>I</strong> — Instruire (6h lucrate)</li>
            <li><strong>Z</strong> — Zi de 6h (6h lucrate)</li>
            <li><strong>N</strong> — Nemotivat (0h, nu reduce norma)</li>
            <li><strong>B</strong> — Concediu boală</li>
            <li><strong>C</strong> — Concediu odihnă</li>
            <li><strong>O</strong> — Obligații cetățenești / activitate sindicală (6h lucrate)</li>
            <li><strong>ED</strong> — Concediu evenimente deosebite (0h, reduce norma)</li>
            <li><strong>CFP</strong> — Concediu fără salar (6h lucrate, ca în pontajul VBA)</li>
            <li><strong>M</strong> — Concediu maternitate (0h, reduce norma)</li>
            <li><strong>EMP</strong> — Examinare medicală periodică (6h lucrate)</li>
            <li><strong>SSM</strong> — Examinare SSM (6h lucrate)</li>
          </ul>
          <p><strong>I, Z, O, CFP, EMP și SSM</strong> contează ca 6h lucrate. <strong>B, C, ED și M</strong> reduc norma cu 6h pe zi (inclusiv weekend/sărbătoare, ca în VBA). <strong>N</strong> nu reduce norma.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📟 Consemn (rând secundar)</div>
          <ul class="help-list">
            <li>Fiecare dispecer are un <strong>rând separat de Consemn</strong>, sub rândul de ture.</li>
            <li><strong>C1</strong> 06:00–14:00, <strong>C2</strong> 14:00–22:00, <strong>C3</strong> 22:00–06:00 — <strong>8h</strong> fiecare.</li>
            <li><strong>C1/C3</strong> = C1 + C3 pe aceeași persoană în aceeași zi = <strong>16h</strong>. Este varianta folosită de obicei în weekend/sărbători împreună cu un C2 pe altă persoană.</li>
            <li><strong>C3 ↶</strong> într-o celulă goală înseamnă continuarea C3 din ziua anterioară (00:00–06:00), nu un consemn nou început azi.</li>
            <li><strong>În zilele lucrătoare există doar C3.</strong> În <strong>weekend și sărbători legale</strong> se preferă <strong>C1/C3 + C2</strong>; dacă nu se poate, fallback la <strong>C1 + C3 + C2</strong> pe trei persoane.</li>
            <li><strong>Calendare de Paște diferite:</strong> C1/C2 se dau preferențial celor care consideră ziua sărbătoare. Dacă nu există destui angajați eligibili, un angajat disponibil poate prelua C1/C2 prin fallback, iar sub tabel apare un avertisment.</li>
            <li>Consemnul se generează automat și se echilibrează după orele din an. Pentru C1/C3 se preferă o persoană liberă în acea zi; altfel se preferă cine termină o tură la începutul consemnului (T3 → C3, T4 din ziua precedentă → C1).</li>
            <li>Dacă C3-ul unei zile este scos pentru că persoana are a doua zi T1/T5, C3-ul acelei zile este realocat automat unui angajat disponibil (la generare și la editare manuală; la editare apare și mesaj în bara de stare).</li>
            <li>Un consemn nu se suprapune peste tura normală; poate începe imediat după ea. <strong>Consemnul se socotește separat</strong>: orele de consemn nu intră în orele lucrate, normă, diferența ±, noapte, weekend, sărbători sau SLE.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎨 Temă interfață</div>
          <p>Selectorul <em>Temă</em> din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea <em>Automat</em>, care urmează setarea sistemului. Alegerea se salvează în browser și se aplică tuturor paginilor; la print se folosește mereu tema deschisă.</p>
        </div>
      </div>

      <!-- TAB: Generare -->
      <div id="help-dedl-gen" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">▶ Cum generezi graficul</div>
          <p>Selectează luna și anul, apoi apasă <em>▶ Generare</em>. Dacă există deja zile generate, aplicația cere confirmarea să continue din prima zi negenerată (zilele existente se păstrează). După pornire apar:</p>
          <ul class="help-list">
            <li><em>Ziua N →</em> — generează doar ziua curentă și avansează; util pentru verificare pas cu pas.</li>
            <li><em>Generare totală (N) →</em> — generează dintr-odată toate zilele rămase.</li>
            <li><em>← Ziua N</em> — întoarce cu o zi și o regenerează dacă rezultatul nu te mulțumește.</li>
          </ul>
          <p><strong>Continuitate între luni:</strong> odihna, seriile de zile lucrate și distribuția nopților continuă peste granița dintre luni și ani; nu se resetează nimic.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">▶▶ 6 luni — semestre calendaristice</div>
          <ul class="help-list">
            <li><strong>Semestrul I</strong> = ianuarie–iunie; <strong>Semestrul II</strong> = iulie–decembrie. Butonul nu mai pornește de la luna afișată.</li>
            <li>Completează întâi lunile lipsă sau parțiale din semestrul I; când acesta e complet, trece la semestrul II. La o lună parțială se completează <strong>doar zilele lipsă</strong>; restul zilelor rămân neatinse.</li>
            <li><strong>Lunile complete rămân neatinse.</strong> În lunile deja complete (ex. ianuarie, februarie, martie) nu se schimbă.</li>
            <li>Pentru modificări într-o lună completă: editezi manual celulele sau faci <em>Curăță</em> pe lună + <em>Generare</em>.</li>
            <li>Dacă adaugi un dispecer după ce semestrul e generat, lunile vechi rămân înghețate; noul dispecer apare doar în lunile generate de acum înainte (sau după <em>Curăță</em> + <em>Generare</em> pe luna dorită).</li>
            <li><strong>Echilibrarea continuă din ianuarie</strong> (ore + weekenduri/sărbători), deci semestrul II îi recuperează pe cei dezavantajați în primul semestru.</li>
            <li><strong>Generarea rulează pe bucăți</strong>, cu mesaj de progres, și cedează controlul browserului între bucăți — pagina rămâne responsivă.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🔄 Cum se alocă turele</div>
          <ul class="help-list">
            <li>În fiecare zi se alocă <strong>T1, T2, T3 și T4</strong> — câte un dispecer pe fiecare tură (4 oameni/zi). Ceilalți sunt liberi.</li>
            <li>După <strong>T4</strong> (noaptea) urmează o <strong>zi liberă</strong> — regula se aplică atunci când există suficienți oameni disponibili.</li>
            <li>T4 rămâne <strong>cuplat cu T1</strong>: codul 4 al zilei următoare aparține celui care a avut T1 ieri.</li>
            <li>Candidatul se alege echitabil: odihnă minimă 11h, maxim 4 zile lucrate la rând, apoi cele mai puține ore în an (toleranță 12h) și cele mai puține ore de weekend/sărbători lucrate — în zilele de weekend/sărbătoare prioritatea o au orele de weekend/sărbători — iar la egalitate varietatea.</li>
            <li>T5–T8 sunt manuale și nu sunt atinse de generator; dacă sunt fixate cu 📌, se păstrează.</li>
          </ul>
          <p>Exemplu: cu 5 sau 6 dispeceri, fără absențe/fixări, se folosește ciclul determinist <strong>T1 → T4 → liber → T3 → T2</strong>, rotit între oameni. Cu 7 sau mai mulți, 4 lucrează și restul sunt liberi, iar alocarea echilibrează orele și weekendurile/sărbătorile (cu prioritate pe zilele de weekend/sărbătoare).</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">✕ Curăță</div>
          <p>Șterge <strong>doar turele generate</strong> pentru luna afișată. <strong>Motivele de absență (I/Z/N/B/C/O/ED/CFP/M/EMP/SSM) și turele fixate manual (📌) se păstrează.</strong> Dispecerii și setările rămân neatinse. Cere confirmare înainte. Păstrează T4 lângă T1 fixat (📌) și curăță T4/pinurile orfane din luna curățată și la granița de lună.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏷️ Legendă ture</div>
          <p>Legenda este organizată pe coloane — <strong>Ture</strong>, <strong>Consemn</strong>, <strong>Absențe</strong> și <strong>Zile libere</strong> — și se poate plia/desfășura cu butonul „🏷️ Legendă”.</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
            <span class="shift-pill pill-t1" style="padding:3px 10px;font-size:12px">T1 — 06:00–10:00 (4h)</span>
            <span class="shift-pill pill-t2" style="padding:3px 10px;font-size:12px">T2 — 10:00–16:00 (6h)</span>
            <span class="shift-pill pill-t3" style="padding:3px 10px;font-size:12px">T3 — 16:00–22:00 (6h)</span>
            <span class="shift-pill pill-t4" style="padding:3px 10px;font-size:12px">T4 — 22:00–06:00 (8h)</span>
            <span class="shift-pill pill-t5" style="padding:3px 10px;font-size:12px">T5 — 06:00–10:00 (4h, fără noapte)</span>
            <span class="shift-pill pill-t6" style="padding:3px 10px;font-size:12px">T6 — 10:00–16:00 (6h)</span>
            <span class="shift-pill pill-t7" style="padding:3px 10px;font-size:12px">T7 — 16:00–22:00 (6h)</span>
            <span class="shift-pill pill-t8" style="padding:3px 10px;font-size:12px">T8 — 08:00–16:00 (8h)</span>
            <span class="shift-pill pill-c1" style="padding:3px 10px;font-size:12px">C1 — 06:00–14:00 (consemn, 8h)</span>
            <span class="shift-pill pill-c2" style="padding:3px 10px;font-size:12px">C2 — 14:00–22:00 (consemn, 8h)</span>
            <span class="shift-pill pill-c3" style="padding:3px 10px;font-size:12px">C3 — 22:00–06:00 (consemn, 8h)</span>
            <span class="shift-pill pill-i" style="padding:3px 10px;font-size:12px">I — Instruire (6h)</span>
            <span class="shift-pill pill-z" style="padding:3px 10px;font-size:12px">Z — Zi de 6h</span>
            <span class="shift-pill pill-n" style="padding:3px 10px;font-size:12px">N — Nemotivat</span>
            <span class="shift-pill pill-b" style="padding:3px 10px;font-size:12px">B — Concediu boală</span>
            <span class="shift-pill pill-c" style="padding:3px 10px;font-size:12px">C — Concediu odihnă</span>
            <span class="shift-pill pill-o" style="padding:3px 10px;font-size:12px">O — Obligații cetățenești</span>
            <span class="shift-pill pill-ed" style="padding:3px 10px;font-size:12px">ED — Evenimente deosebite</span>
            <span class="shift-pill pill-cfp" style="padding:3px 10px;font-size:12px">CFP — Fără salar</span>
            <span class="shift-pill pill-m" style="padding:3px 10px;font-size:12px">M — Maternitate</span>
            <span class="shift-pill pill-emp" style="padding:3px 10px;font-size:12px">EMP — Examinare medicală periodică (6h)</span>
            <span class="shift-pill pill-ssm" style="padding:3px 10px;font-size:12px">SSM — Examinare SSM (6h)</span>
            <span class="shift-pill" style="padding:3px 10px;font-size:12px;background:var(--shift0-bg);color:var(--shift0-text)">L — Liber</span>
          </div>
<p style="margin-top:8px">Orele se contorizează real per tură: T1 = 4h (cu codul 4 în ziua următoare, T1+T4 = 12h: 6h în ziua de start — 4h T1 + 2h noapte 22:00–24:00 — + 6h a doua zi, 00:00–06:00), T2 = 6h, T3 = 6h, T4 = 0h în celula codului 4 (ziua primește însă 6h din noaptea de ieri), T5 = 4h, T6 = 6h, T7 = 6h, T8 = 8h. Consemnul C1/C2/C3 = 8h fiecare se socotește separat, nu reprezintă ore lucrate. <strong>T4 și C3 (22:00–06:00) se împart pe zile calendaristice:</strong> 2h în ziua de start, 6h în ziua următoare (T1+T4 = 6h în ziua de start + 6h a doua zi, total T4 = 8h). Dacă încep în ultima zi a lunii, cele 6h se numără în prima zi a lunii următoare. <strong>I, Z, O, CFP, EMP și SSM</strong> contează 6h lucrate; <strong>N</strong> are 0h și nu reduce norma; <strong>B/C/ED/M</strong> sunt concedii care reduc norma cu 6h pe zi (inclusiv weekend/sărbătoare).</p>
          <p><strong>Pontaj special:</strong> statisticile și Excel arată separat <strong>orele de noapte (22:00–06:00)</strong>, <strong>orele de weekend</strong> și <strong>orele de sărbătoare legală</strong> din ture (fără consemn). O oră de noapte lucrată în weekend sau sărbătoare intră în <strong>ambele</strong> categorii — atât la noapte, cât și la weekend/sărbătoare. Orele de weekend și de sărbătoare sunt orele <strong>efectiv lucrate</strong> pe fiecare zi calendaristică (T4 se împarte 2h în ziua de start + 6h a doua zi) și sunt defalcate fără suprapunere: dacă ziua este sărbătoare legală, orele intră la Sărb. h (chiar dacă e și sâmbătă/duminică); altfel, dacă e weekend, intră la Weekend. Astfel orele sunt unice, iar <strong>SLE = 2 × ore weekend + ore sărbători legale</strong> nu dublează și nu triplează aceleași ore.</p>
        </div>
      </div>

      <!-- TAB: Reguli -->
      <div id="help-dedl-rules" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📏 Reguli respectate la generarea automată</div>
          <ul class="help-list">
            <li><strong>Cel mult un dispecer pe tură principală</strong> (T1, T2, T3, T4) într-o zi; restul sunt liberi.</li>
            <li><strong>Patru oameni pe zi</strong> — T1, T2, T3 și T4 sunt alocate separat; după T4 urmează o zi liberă (când există suficienți disponibili).</li>
            <li><strong>Odihnă minimă 11h</strong> între două ture consecutive și maximum <strong>4 zile lucrate la rând</strong>. Dacă o tură fixată manual lasă o odihnă sub 11h, perechea apare ca avertisment sub tabel („fixat manual”).</li>
            <li><strong>Acoperire 24h</strong> — în fiecare zi există câte un dispecer pe T1, T2, T3 și T4 (cu cel puțin 4 dispeceri disponibili). T5–T8 sunt suplimentare și nu intră în ciclul automat.</li>
            <li><strong>Noaptea se rotește</strong> — T4 (22:00–06:00) se împarte după numărul de nopți lucrate în an, apoi după ore; T5 (06:00–10:00) nu are parte de noapte.</li>
            <li><strong>Consemn automat</strong> — în zilele lucrătoare se alocă un C3; în weekend și sărbători legale se alocă C1, C2 și C3. Se evită suprapunerea cu tura normală și se echilibrează orele în an.</li>
            <li><strong>Echitate</strong> — turele se aleg după orele din an și după orele de weekend/sărbători lucrate (în zilele de weekend/sărbătoare prioritatea o au orele de weekend/sărbători); T4 rămâne cuplat cu T1 din ziua anterioară.</li>
            <li><strong>Din Z nu se poate trece în T3</strong> (ziua următoare) — blocat automat și manual; invers, <strong>T3 → Z</strong> este permis.</li>
            <li><strong>Continuitate</strong> — regulile și echilibrarea curg peste granița dintre luni (fără resetare).</li>
            <li><strong>Motivele de absență existente</strong> (I/Z/N/B/C/O/ED/CFP/M/EMP/SSM) se păstrează la generare și regenerare.</li>
            <li><strong>Redistribuire automată</strong> — dacă absențele lasă o tură T1–T4 fără nimeni într-o zi, aplicația caută cea mai bună reasignare a zilei (inclusiv lanțuri de mutări). Se aleg, în ordine: cât mai multe ture acoperite, orele din an cât mai uniforme, cât mai puține schimbări — cu 11h odihnă și max. 4 zile la rând. Absențele și turele T5–T8 nu se ating.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🧮 Norma și absențele în calcule</div>
          <ul class="help-list">
            <li><strong>Norma lunară</strong> = zilele lucrătoare (luni–vineri, fără sărbătorile legale) × <strong>6h</strong> — tura standard. Octombrie 2026 (22 zile) = 132h, ianuarie 2026 (18 zile, 5 sărbători) = 108h, anul 2026 = 1500h.</li>
            <li><strong>I, Z, O, CFP, EMP și SSM</strong> contează 6h lucrate; <strong>B, C, ED și M</strong> reduc norma cu 6h pe zi (inclusiv weekend/sărbătoare); <strong>N</strong> are 0h și nu reduce norma.</li>
            <li><strong>Consemnul se socotește separat</strong> (8h pe consemn, C3 împărțit 2h + 6h la granița de zi): nu reprezintă ore lucrate și nu intră în normă, diferența ±, noapte, weekend, sărbători sau SLE. Apare în coloana separată „📟 Consemn” și pe carduri.</li>
            <li><strong>Concediile se contorizează în normă în orice zi</strong>, inclusiv în weekend/sărbătoare, ca în compute_Clc.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">⚠️ Limitări și avertismente</div>
          <ul class="help-list">
            <li>Cu mai puțin de 4 dispeceri nu toate turele pot fi acoperite.</li>
            <li>Cu 4 dispeceri sau mai puțin nu se poate acoperi 24h/zi <em>și</em> păstra o zi liberă întreagă după T4 (ar fi nevoie de 5): acoperirea are prioritate, deci unele serii de zile lucrate depășesc 4. Sub tabel apare o notă care explică asta.</li>
            <li>Când nu se poate acoperi o tură fără să se încalce odihna minimă sau seria de maximum 4 zile (de ex. concedii suprapuse), ziua rămâne cu tura goală — apare un avertisment ⚠️ sub tabel și o corectezi manual din dropdown.</li>
            <li>Dacă introduci manual doi dispeceri pe aceeași tură, apare avertismentul „Ture cu mai mulți dispeceri”.</li>
            <li>Sărbătorile legale nu blochează acoperirea 24h (dispeceratul lucrează 24/7), dar sunt zile speciale: influențează Consemnul (C1/C2/C3) și, în zilele de weekend/sărbătoare, orele lucrate în weekend/sărbători au prioritate la echilibrarea alocării. Pe carduri și în Statistici vezi câte ture de sărbătoare a lucrat fiecare (în lună și în an), ca să poți decide manual.</li>
            <li>Regulile se aplică doar generării automate; la editare manuală ai libertate deplină.</li>
          </ul>
        </div>
      </div>

      <!-- TAB: Editare -->
      <div id="help-dedl-edit" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">✏️ Editare pe celulă</div>
          <p>Click pe orice celulă din tabel → dropdown cu turele disponibile: <strong>L, T1, T2, T3, T4, T5, T6, T7, T8, I, Z, N, B, C, O, ED, CFP, M, EMP, SSM</strong>. Modificarea se salvează imediat; orele și statisticile se actualizează în timp real.</p>
          <p><strong>Rândul „↳ Consemn”</strong> are propriul dropdown: gol (fără consemn), C1, C2, C3 și C1/C3. Litera L rămâne doar pe rândul principal al dispecerului. În zilele lucrătoare e disponibil doar C3; în weekend și sărbători legale apar și C1, C2 și C1/C3 (16h). C1/C2, C2/C3 și C1/C2/C3 nu sunt oferite. Un consemn care s-ar suprapune peste tura normală nu este oferit; dacă schimbi tura astfel încât consemnul existent devine incompatibil, acesta este scos automat.</p>
          <p>Concediile ED/M sunt disponibile și în weekend; se afișează codul real, iar norma scade cu 6h pe zi. <strong>CM (B) și CO (C) nu se planifică sâmbăta/duminica</strong>. <strong>Instruirea (I), EMP și SSM nu se planifică în weekend sau în zilele libere legale</strong> (opțiunile sunt ascunse și setarea este blocată). Z/O/CFP rămân activități de 6h lucrate.</p>
          <p>Dacă schimbi o tură deja setată (diferită de L) în alta, apare o confirmare.</p>
          <p><strong>Turele alese manual rămân fixate</strong> (marcaj 📌 în colțul celulei): se păstrează la „Generare” și la „Curăță”, ca absențele. La fixare aplicația verifică regulile — un singur dispecer pe tură principală, odihnă minimă 11h și max. 4 zile lucrate la rând — iar dacă ceva se încalcă îți arată exact ce și cere confirmarea înainte să păstreze tura. Schimbă valoarea în L ca să o deblochezi.</p>
          <p><strong>Legătura T1 ↔ T4:</strong> T4 rămâne cuplat cu T1 — poate fi adăugat doar aceleiași persoane care are T1 în ziua anterioară (4 fără T1 ieri rămâne blocat). Când fixezi un T1, T4 din ziua următoare se pune automat pe aceeași persoană (dacă ziua nu are deja altă tură la acea persoană), iar T4 orfan de la altcineva se curăță împreună cu pinul lui. <strong>T4 se poate scoate sau schimba direct din dropdown</strong>, cu avertisment: T1 din ziua anterioară rămâne fără noapte (se contorizează 4h în loc de 12h). Când scoți sau schimbi T1, T4 din ziua următoare se curăță automat (inclusiv pinul lui). La „Curăță”, T4 rămas lângă T1 fixat (📌) se păstrează, iar T4/pinurile orfane se șterg (și la granița de lună); concediul pe interval curăță T4 din ziua următoare și pinul aferent, iar dacă intervalul ar înlocui perechea T1/T4 ori o tură fixată manual (📌), aplicația avertizează detaliat și cere confirmare înainte. Dacă fixezi T1 sau T5 imediat după un C3, C3-ul de ieri se scoate și se realocă automat unui angajat disponibil, cu mesaj în bara de stare. Un pin fantomă rămas fără valoare nu mai readuce T4 la regenerare. Dacă ziua următoare are deja altă tură la acea persoană, T1 nu se poate pune până nu schimbi ziua următoare. Codul 4 nu se fixează cu 📌.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📌 Mod de lucru cu ture fixate manual</div>
          <ul class="help-list">
            <li>Alegi tura din dropdown → celula primește 📌 și rămâne fixată: „Generare” completează restul în jurul ei, iar „Curăță” nu o șterge.</li>
            <li>Dacă fixarea încalcă o regulă, apare un dialog cu ce anume încalcă. „Anulează” renunță la schimbare; confirmarea o păstrează, cu avertisment.</li>
            <li>După generare, sub tabel rămân avertismentele: <strong>odihnă sub 11h</strong>, serii peste 4 zile (inclusiv din fixări), dubluri pe tură sau ture neacoperite.</li>
            <li>Corectezi din dropdown: schimbi tura fixată în L (sau într-o tură validă); pinul dispare și regenerarea poate realoca ziua.</li>
            <li>Cele mai sigure fixări sunt <strong>T2</strong> și <strong>T3</strong>; T4 se pune doar cuplat cu T1 din ziua anterioară (poate fi scos direct, cu avertisment) și nu se fixează cu 📌.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏖️ CO / CM pe interval</div>
          <p>Click pe numele dispecerului → secțiunea <em>„Absență / instruire pe interval”</em>: alegi data de început, data de sfârșit și motivul (I, Z, N, B, C, O, ED, CFP, M, EMP sau SSM), apoi <em>Aplică</em>. Se setează dintr-odată toate zilele din interval. Apoi regenerează luna ca turele să se redistribuie.</p>
          <ul class="help-list">
            <li>Suprascrie ce era setat înainte în acele zile.</li>
            <li>ED/M pot acoperi și weekendul și reduc norma; CM (B) și CO (C) se aplică doar luni–vineri (weekendul este sărit). I/EMP/SSM se aplică pe interval doar în zilele lucrătoare; Instruirea (I), EMP și SSM nu se planifică nici în zilele libere legale. Z, O, CFP, EMP și SSM sunt activități de 6h lucrate.</li>
            <li>Datele pornesc pe prima zi a <strong>lunii afișate</strong>.</li>
            <li>Intervalul poate traversa mai multe luni.</li>
            <li>La aplicare, T4 din ziua următoare se curăță automat, împreună cu pinul aferent.</li>
            <li>Dacă intervalul ar înlocui un T4 după T1, un T1 cu T4 în ziua următoare ori o tură fixată manual (📌), primești mai întâi un avertisment detaliat și confirmarea; la confirmare perechea și pinul afectate se curăță automat.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Modalul de editare dispecer</div>
          <p>Click pe nume: poți schimba numele, seta concedii pe interval și completa <strong>„Alte ore”</strong> pentru luna afișată. Butonul <em>🗑 Șterge</em> cere două confirmări; turele lui dispar din grafic, iar în zilele rămase goale poți regenera luna.</p>
          <p><strong>„Alte ore”</strong> este o corecție manuală pe angajat și lună: se adaugă la orele lucrate și la diferența ±, dar nu intră în normă, noapte, weekend, sărbători, SLE, predare sau consemn. Se păstrează la „Curăță” și regenerare și apare în statistici și Excel.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Versiuni</div>
          <p>Butonul <strong>„🗂️ Versiuni”</strong> deschide istoricul lunii afișate. Poți salva o versiune estimativă sau un final, îi poți schimba numele și adăuga observații, o poți compara cu starea curentă și o poți restaura.</p>
          <ul class="help-list">
            <li><strong>Final</strong> marchează varianta aprobată; versiunile anterioare apar ca „Final anterior”.</li>
            <li><strong>Restaurare</strong> înlocuiește tot graficul (toate lunile) cu versiunea selectată.</li>
            <li>Înainte de generare, „Curăță”, import, restaurare și ștergere angajat se creează automat un snapshot „Auto”. Se păstrează ultimele 8 auto; versiunile manuale și finalurile rămân.</li>
            <li>Excel și exportul de lună afișează versiunea curentă: <strong>Estimativ</strong> sau <strong>Final vN</strong>.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎉 Sărbători legale</div>
          <p>Sărbătorile legale din România sunt calculate automat pentru orice an și marcate pe coloane. Ele nu blochează acoperirea 24h (dispeceratul lucrează 24/7), dar influențează consemnul (weekend/sărbătoare) și echitatea pe weekend/sărbători.</p>
          <p><strong>🎉 Sărbători</strong> din bara de jos deschide pagina comună de setări: poți dezactiva o zi de bază, adăuga/edita zile noi apărute în cursul anului și reseta anul la lista de bază. Setările sunt comune pentru toate modulele.</p>
          <p>În DEDL, fiecare angajat are în modalul de adăugare/editare un câmp <strong>Calendar Paște</strong> (Ortodox sau Catolic). Pentru cel catolic se înlocuiesc doar zilele mobile de Paște, iar norma, orele de sărbătoare, statisticile și Consemnul folosesc calendarul lui. Pe carduri apare <em>„🎉 Ture sărb.: N lună · M an”</em>, iar în Statistici coloanele „🎉 Sărb. ture” și „🎉 Sărb. an”.</p>
        </div>
      </div>

      <!-- TAB: Statistici -->
      <div id="help-dedl-stats" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📊 Ore și normă în tabel</div>
          <ul class="help-list">
            <li><strong>Lucrate</strong> — suma orelor reale pe ture (T1 = 4h; cu codul 4 în ziua următoare, T1+T4 = 12h, împărțit 6h în ziua de start și 6h în ziua cu codul 4: T4 are 0h în celula proprie, dar ziua primește 6h din noaptea de ieri; T2 = 6h, T3 = 6h, T5 = 4h, T6 = 6h, T7 = 6h, T8 = 8h), activitățile de 6h și <strong>„Alte ore”</strong>; consemnul nu intră aici, are coloana separată <strong>📟 Consemn</strong>.</li>
            <li><strong>➕ Alte ore</strong> — corecția manuală pe angajat și lună. Intră doar în „Lucrate” și în diferența ±; nu intră în normă, noapte, weekend, sărbători, SLE sau predare.</li>
            <li><strong>Predare / preluare</strong> — 0,25h × turele T1–T3 și T5–T8 (codul T4 este continuarea nopții lui T1 și nu se adună separat). Apare separat pe carduri și în coloanele „Predare” / „Predare an” din statistici, fără să intre în orele lucrate sau în normă.</li>
            <li><strong>🌙 Noapte / 📅 Weekend / 🎉 Sărb. h</strong> — pontajul special: orele din intervalul 22:00–06:00, cele lucrate sâmbătă/duminică și cele din sărbători legale. O oră de noapte din weekend/sărbătoare apare în ambele coloane (noapte + weekend/sărbătoare), dar orele sunt defalcate fără suprapunere: o zi care este și weekend și sărbătoare legală intră doar la <strong>Sărb. h</strong>, nu și la Weekend. <strong>🎉 Sărb. h</strong> sunt ore efectiv lucrate (T4: 2h în ziua de start + 6h a doua zi), nu numărul de ture × 6; „🎉 Ture sărb.” rămâne numărul de ture.</li>
            <li><strong>Absențe</strong> — orele de concediu care reduc norma (B/C/ED/M se contorizează în normă în orice zi, ca în VBA).</li>
            <li><strong>Normă</strong> — zilele lucrătoare (luni–vineri, fără sărbătorile legale) × 6h, minus 6h pentru fiecare zi de B/C/ED/M. N nu reduce norma; I/Z/O/CFP/EMP/SSM sunt 6h lucrate.</li>
            <li><strong>An</strong> — pe fiecare card apare și situația pe an: ore de la prima lună generată din an (dacă ai generat tot anul, de la 1 ianuarie) până la luna afișată, față de norma aceleiași perioade minus concediile luate, plus câte zile de concediu are în an.</li>
          </ul>
          <p><strong>Culorile orelor:</strong> verde = exact norma, galben = sub normă cu cel mult 16h, roșu = peste normă sau cu mai mult de 16h sub normă. Pentru turele care încep/se termină în altă lună (T4, C3), diferențele se echilibrează de-a lungul anului.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Carduri și statistici (sub tabel)</div>
          <ul class="help-list">
            <li><strong>Carduri dispeceri</strong> — ore lucrate față de normă (procent, fără consemn), situația pe an (ore / normă an, cu concediile scăzute), câte ture de fiecare tip (T1–T8), câte absențe/activități (I/Z/N/B/C/O/ED/CFP/M/EMP/SSM), câte consemnuri C1/C2/C3 + total consemn separat, <strong>➕ Alte ore</strong>, orele de noapte/weekend/sărbătoare, „🎉 Ture sărb.” (în lună · în an) și predare/preluare (0,25h × turele T1–T3 și T5–T8; codul T4 nu se adună separat).</li>
            <li><strong>Statistici ture</strong> — tabel detaliat cu ture pe tip, consemn C1/C2/C3 + orele de consemn separat, sărbători (lună și an), ore, <strong>➕ Alte ore</strong>, normă, diferența (±), predare/preluare și coloanele de pontaj 🌙 Noapte / 📅 Weekend / 🎉 Sărb. h (fără consemn).</li>
            <li><strong>Statistici ture — anul …</strong> — același tabel, dar însumat de la 1 ianuarie până la luna afișată (doar lunile generate): ture pe tip, absențe, consemn, sărbători în an, ore, normă pe an, diferența (±) și totalurile de noapte/weekend/sărbătoare. Norma anului scade automat concediile.</li>
          </ul>
          <p>Toate secțiunile se pot plia/desface cu butonul ▼/▶ din antetul lor. La Print/PDF, cardurile și tabelele de statistici (luna și anul) sunt afișate automat, chiar dacă erau pliate, iar butoanele de pliere/displiere nu se printează.</p>
        </div>
      </div>

      <!-- TAB: Fișiere & Export -->
      <div id="help-dedl-export" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">💾 Salvare automată</div>
          <p>Orice modificare se salvează automat în browser (localStorage + copie de siguranță în IndexedDB). La redeschidere, în același browser, datele se restaurează. Starea salvării apare sub tabel („💾 IndexedDB…”).</p>
          <p><strong>Atenție:</strong> datele se pierd dacă ștergi datele site-ului/cache-ul sau folosești alt browser/calculator. Folosește exportul JSON ca backup portabil. Dacă la pornire datele salvate sunt corupte, aplicația pornește curat și păstrează copia coruptă sub o cheie separată, cu un avertisment.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📁 Meniul „💾 Fișiere”</div>
          <ul class="help-list">
            <li><em>💾 Descarcă doar luna curentă</em> — fișier JSON mic cu graficul lunii afișate și dispecerii; ușor de trimis cuiva.</li>
            <li><em>💿 Descarcă tot (backup complet)</em> — toate lunile, toți dispecerii și toate setările.</li>
            <li><em>📂 Încarcă fișier (lună sau backup)</em> — recunoaște automat tipul fișierului.</li>
            <li><em>👥 Adaugă dispeceri din fișier</em> — adaugă doar dispecerii lipsă (după nume), fără să atingă graficul.</li>
          </ul>
          <p><strong>Import de lună:</strong> înlocuiește doar luna din fișier; celelalte luni rămân intacte. Dispecerii lipsă se adaugă, dar lista existentă <strong>nu</strong> se suprascrie. Dacă un id de dispecer coincide cu unul local dar numele diferă, primești un avertisment (turele ar putea ajunge la persoana greșită).</p>
          <p><strong>Fișiere din alte module:</strong> fișierele exportate din Exploatare (electricieni, ture T1A/T2A/8h) sau din Dispecerul clasic sunt refuzate la import — au alt înțeles al turelor și alt set de date. Dispecer DEDL are propriile chei de stocare, organizație și export.</p>
          <p><strong>Import de backup complet:</strong> <strong>înlocuiește toată baza de date</strong> curentă. Datele organizației deja completate nu se suprascriu.</p>
          <p>Fișierele sunt compatibile între versiuni; câmpurile noi se completează automat la import. În browserele moderne, „Descarcă tot” rescrie același fișier ales anterior, fără să mai ceară locația.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📊 Export Excel</div>
          <p><em>📊 Excel</em> generează un fișier <strong>.xlsx</strong> (A3, peisaj) cu logo, antet (formația și entitatea), ture colorate, rândul de Consemn sub fiecare dispecer, totaluri de ore, coloanele de pontaj <strong>🌙 Noapte</strong>, <strong>📅 Weekend</strong> și <strong>🎉 Sărb. h</strong>, chenar auriu pe zilele de sărbătoare, legendă și semnăturile active — oglinda variantei printate.</p>
          <p><em>Necesită internet</em> (biblioteca ExcelJS se încarcă din CDN). Dacă ești offline, apare un avertisment la deschiderea aplicației; restul funcțiilor merg normal.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🖨️ Print / PDF</div>
          <p><em>🖨️ Print / PDF</em> deschide dialogul de printare (sau Ctrl+P). <strong>Setări recomandate: A3, Peisaj (Landscape).</strong> Documentul conține antetul cu logo și organizația, graficul colorat, semnăturile active, legenda, sărbătorile și statisticile: la Print/PDF cardurile și tabelele de statistici (luna și anul) sunt afișate automat, chiar dacă erau pliate, iar butoanele de pliere/displiere nu se printează. Numerele de pagină apar automat. Elementele de editare (butoane, dropdown-uri) nu se printează. Pentru PDF alege „Salvare ca PDF” ca imprimantă.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🆕 Versiune și „Ce e nou”</div>
          <p>Insigna cu versiunea din bara de jos deschide lista noutăților; după o actualizare, fereastra apare automat o singură dată. Numărul de după # e numărul de commit (reper de versiune).</p>
        </div>
      </div>
`
};

export default manual;
