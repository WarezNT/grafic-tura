// ===========================================================================
// MANUALUL modului «disp» — sursă ES module (copie exactă din js/manual-dispecer.js).
// Entry-ul src/entries/registry.js îl înregistrează în MANUALS sub cheia modului.
// ===========================================================================
const manual = {
  label: '🎧 Mod Dispecer',
  panels: `      <!-- TAB: Început rapid -->
      <div id="help-disp-start" class="help-tab-panel">
        <div class="help-hero">
          <div class="help-hero-title">Grafic Dispecer</div>
          <div class="help-hero-sub">Planifică turele dispecerilor pe blocuri T3→T2→T1+T4, cu acoperire 24h și un singur dispecer pe tură — generare automată, CO/CM, statistici și export.</div>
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
            <div class="help-feat"><span class="help-feat-ico">🕐</span><div><div class="help-feat-t">Ture T1 / T2 / T3 / T4</div><div class="help-feat-d">T1 (06–10) și T4 (22–06) merg împreună: T1+T4 (12h); T2 (10–16); T3 (16–22).</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🔄</span><div><div class="help-feat-t">Blocuri automate</div><div class="help-feat-d">Fiecare dispecer: T3→T2→T1+T4, apoi zile libere.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">1️⃣</span><div><div class="help-feat-t">Un dispecer pe tură</div><div class="help-feat-d">Niciodată doi pe aceeași tură; ceilalți sunt liberi.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">⚖️</span><div><div class="help-feat-t">Alegere echitabilă</div><div class="help-feat-d">Întâi acoperirea și regulile, apoi echitatea: sărbători, weekenduri, T1+T4 și ore.</div></div></div>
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
            <li><strong>Tabelul</strong> — un rând pe dispecer, o coloană pe zi; fiecare celulă e un dropdown editabil. Coloanele finale: <em>Lucrate</em>, <em>CO/CM</em>, <em>Normă</em>.</li>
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
      <div id="help-disp-config" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">⚙️ Setări organizație</div>
          <p>La prima utilizare apare automat un dialog; îl poți redeschide oricând cu butonul <em>⚙️</em>. Câmpuri: <strong>Entitate</strong> (implicit Delgaz Grid S.A), <strong>Formația/Unitatea</strong>, <strong>Șef FOL EM</strong>, <strong>Responsabil Tehnic</strong>, <strong>Județ</strong> (pentru Șef CORE) și <strong>Aprobat Șef CORE</strong>. <strong>Denumirea fiecărui câmp se poate edita</strong> (ex. „Șef dispecerat” în loc de „Șef FOL EM”), iar <strong>bifa</strong> din stânga lui îl activează / dezactivează — un câmp dezactivat nu mai apare în antet, la print și în Excel.</p>
          <p>Datele apar în subtitlul paginii, titlul filei de browser, semnăturile de la print și exportul Excel. Sunt salvate separat de grafic și <strong>nu se șterg</strong> la import de fișiere sau la actualizarea aplicației.</p>
          <p><strong>Setările organizației sunt ținute separat pentru fiecare dintre cele trei module/pagini</strong> — Exploatare, Dispecer clasic (DED) și Dispecer DEDL: ce completezi aici (Dispecer clasic) nu apare în graficul de Exploatare sau al Dispecerului DEDL și invers — fiecare are formația, semnăturile și entitatea ei.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Dispeceri</div>
          <p>Apasă <em>+ Dispecer</em> și completează doar <strong>numele</strong>. Numărul de dispeceri determină ciclul de rotație (norma depinde doar de zilele lucrătoare — vezi tabul <em>Reguli</em>).</p>
          <p>La prima pornire există deja un dispecer-exemplu (<em>„Dispecer 1"</em>), ca să vezi imediat cum arată tabelul — îl poți redenumi sau șterge.</p>
          <p><strong>Editare / ștergere:</strong> click pe numele dispecerului din tabel. Ștergerea cere confirmare în doi pași. Din același loc poți seta CO/CM pe interval.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🕐 Cele 4 ture</div>
          <ul class="help-list">
            <li><strong>T1+T4</strong> — aceeași persoană face T1 (06:00–10:00, 4h) și T4 (22:00–06:00 a doua zi, 8h) = 12h</li>
            <li><strong>T2</strong> (10:00–16:00, 6h)</li>
            <li><strong>T3</strong> (16:00–22:00, 6h)</li>
            <li><strong>T4</strong> (22:00–06:00, 8h) — T4 autonom, ales manual (fără T1+T4 în ziua anterioară)</li>
          </ul>
          <p><strong>T4 de continuare:</strong> după T1+T4 (1) în ziua d, aplicația pune automat T4 (4) în ziua d+1, ca marcaj de continuare care ocupă ziua (nu este o tură T4 nouă). T4 de continuare are 0h proprii în ziua d+1 — se socotesc doar cele 6h din spill-ul de ieri — nu produce spill în ziua d+2 și nu se numără ca tură T4 în statistici sau la acoperirea slotului T4.</p>
          <p>Împreună acoperă 24h. Nu există configurare numerică: alocarea e automată, în funcție de numărul de dispeceri.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎨 Temă interfață</div>
          <p>Selectorul <em>Temă</em> din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea <em>Automat</em>, care urmează setarea sistemului. Alegerea se salvează în browser și se aplică tuturor paginilor; la print se folosește mereu tema deschisă.</p>
        </div>
      </div>

      <!-- TAB: Generare -->
      <div id="help-disp-gen" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">▶ Cum generezi graficul</div>
          <p>Selectează luna și anul, apoi apasă <em>▶ Generare</em>. Dacă există deja zile generate, aplicația cere confirmarea să continue din prima zi negenerată (zilele existente se păstrează). După pornire apar:</p>
          <ul class="help-list">
            <li><em>Ziua N →</em> — generează doar ziua curentă și avansează; util pentru verificare pas cu pas.</li>
            <li><em>Generare totală (N) →</em> — generează dintr-odată toate zilele rămase.</li>
            <li><em>← Ziua N</em> — întoarce cu o zi și o regenerează dacă rezultatul nu te mulțumește.</li>
          </ul>
          <p><strong>Continuitate între luni:</strong> blocurile în curs continuă peste granița dintre luni și ani; nu se resetează nimic.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">▶▶ 6 luni — semestre calendaristice</div>
          <ul class="help-list">
            <li><strong>Semestrul I</strong> = ianuarie–iunie; <strong>Semestrul II</strong> = iulie–decembrie. Butonul nu mai pornește de la luna afișată.</li>
            <li>Completează întâi lunile lipsă sau parțiale din semestrul I; când acesta e complet, trece la semestrul II. La o lună parțială se completează <strong>doar zilele lipsă</strong>; restul zilelor rămân neatinse.</li>
            <li><strong>Lunile complete rămân neatinse.</strong> În lunile deja complete (ex. ianuarie, februarie, martie) nu se schimbă.</li>
            <li>Pentru modificări într-o lună completă: editezi manual celulele sau faci <em>Curăță</em> pe lună + <em>Generare</em>.</li>
            <li>Dacă adaugi un dispecer după ce semestrul e generat, lunile vechi rămân înghețate; noul dispecer apare doar în lunile generate de acum înainte (sau după <em>Curăță</em> + <em>Generare</em> pe luna dorită).</li>
            <li><strong>Echilibrarea continuă din ianuarie</strong> (sărbători legale → weekend → T1+T4 → ore totale), deci semestrul II îi recuperează pe cei dezavantajați în primul semestru.</li>
            <li><strong>Generarea rulează pe bucăți</strong>, cu mesaj de progres, și cedează controlul browserului între bucăți — pagina rămâne responsivă.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🔄 Cum se alocă turele</div>
          <ul class="help-list">
            <li>Un <strong>bloc</strong> înseamnă <strong>T3 → T2 → T1+T4</strong> (3 zile la rând), plus dimineața de 6h în care se termină T4 (00:00–06:00), iar apoi o <strong>zi liberă întreagă</strong>. Un bloc nou începe abia după ziua liberă — altfel s-ar lucra 5 sau mai multe zile la rând.</li>
            <li><strong>Continuare T4:</strong> după T1+T4, generatorul scrie T4 (valoarea 4) în ziua următoare ca marcaj de continuare care ocupă ziua; nu se scrie dacă persoana are acolo concediu sau o tură fixată manual (📌).</li>
            <li>În <strong>fiecare zi începe exact un bloc nou</strong> (tura T3). Așa, fiecare tură are un singur dispecer în fiecare zi, iar ceilalți sunt liberi.</li>
            <li><strong>Cine începe</strong> blocul se alege dintre candidații legali (care păstrează acoperirea și regulile), echitabil, printr-un <strong>scor ponderat pe praguri</strong>: <strong>ore în sărbători legale</strong> (după calendarul fiecăruia, prag 12h, pondere 7) → <strong>ore de weekend</strong> (sâmbătă/duminică, fără zilele de sărbătoare, prag 12h, pondere 6) → <strong>număr ture T1+T4</strong> din an (pondere 4) → <strong>ore totale</strong> (cu credit CO/CM, prag 24h, pondere 2), apoi id. Se compară doar candidații din fereastra de ore totale (toleranță un bloc 24h), ca un criteriu rar să nu suprasolicite pe cineva în zilele normale. De aceea nu lucrezi „mereu aceleași zile ale săptămânii”.</li>
            <li><strong>Orele de sărbători și de weekend</strong> se iau pe zile calendaristice reale: T1+T4 = 6h în ziua de start + 6h a doua zi, T4 singur = 2h + 6h, iar o zi care e și weekend și sărbătoare legală intră doar la sărbători, fără dublare, ca în statistici.</li>
            <li><strong>Weekendul liber legat</strong> rămâne preferință: candidatul care și-ar pierde ultimul weekend liber este evitat cât timp există o alternativă legală; dacă nu există, apare avertismentul obișnuit.</li>
            <li>Dacă nu rămâne niciun candidat legal, tura rămâne neacoperită și apare avertismentul ⚠️.</li>
            <li>Nu începe un bloc cine are CO/CM în următoarele 2 zile (l-ar rupe).</li>
          </ul>
          <p>Exemplu: cu 7 dispeceri lucrează 3 pe zi (T1+T4, T2, T3), iar 4 sunt liberi; fiecare face un bloc la aproximativ 7 zile. Cu 5 dispeceri ciclul e de 5 zile: T3, T2, T1+T4, dimineața de 6h, liber.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">✕ Curăță</div>
          <p>Șterge <strong>doar turele generate</strong> pentru luna afișată. <strong>CO/CM/IL/EMP/Z/A și turele fixate manual (📌) se păstrează.</strong> Dispecerii și setările rămân neatinse. Cere confirmare înainte.</p>
          <p>După „Curăță”, T4 de continuare rămas lângă un T1+T4 fixat manual (📌) se păstrează, iar continuările T4 orfane (fără T1+T4 în ziua anterioară) se șterg. Concediul pe interval curăță la fel T4 de continuare rămas orfan în ziua următoare.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏷️ Legendă ture</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
            <span class="shift-pill pill-t1" style="padding:3px 10px;font-size:12px">T1+T4 — 06:00–10:00 + 22:00–06:00 (12h)</span>
            <span class="shift-pill pill-t2" style="padding:3px 10px;font-size:12px">T2 — 10:00–16:00 (6h)</span>
            <span class="shift-pill pill-t3" style="padding:3px 10px;font-size:12px">T3 — 16:00–22:00 (6h)</span>
            <span class="shift-pill pill-t4" style="padding:3px 10px;font-size:12px">T4 — 22:00–06:00 (8h)</span>
            <span class="shift-pill pill-co" style="padding:3px 10px;font-size:12px">CO — Concediu Odihnă</span>
            <span class="shift-pill pill-cm" style="padding:3px 10px;font-size:12px">CM — Concediu Medical</span>
            <span class="shift-pill pill-il" style="padding:3px 10px;font-size:12px">IL — Instruire lunară (6h)</span>
            <span class="shift-pill pill-emp" style="padding:3px 10px;font-size:12px">EMP — Examinare medicală periodică (6h)</span>
            <span class="shift-pill pill-z" style="padding:3px 10px;font-size:12px">Z — Program de zi 08–14 (6h)</span>
            <span class="shift-pill pill-a" style="padding:3px 10px;font-size:12px">A — Autorizare anuală (6h)</span>
            <span class="shift-pill" style="padding:3px 10px;font-size:12px;background:var(--shift0-bg);color:var(--shift0-text)">L — Liber</span>
          </div>
          <p style="margin-top:8px">Orele se contorizează real per tură: T1 = 4h, T2 = 6h, T3 = 6h, T4 = 8h (T1+T4 = 12h). <strong>T4 (22:00–06:00) se împarte pe zile calendaristice:</strong> 2h în ziua de start, 6h în ziua următoare (deci T1+T4 = 6h în ziua de start + 6h a doua zi). T4 de continuare (valoarea 4 imediat după T1+T4) are 0h proprii în ziua sa — se socotesc doar cele 6h din spill-ul de ieri — nu dă spill în ziua următoare și nu se numără ca tură T4 nouă. T4 ales manual fără T1+T4 în ziua anterioară (T4 autonom) are 8h: 2h în ziua de start + 6h a doua zi; ziua de după rămâne „L”, dar are dedesubt marcajul „T4” (tura continuă până la 06:00; explicația apare la hover pe celulă, în tooltip/title, iar în Excel textul „T4” sub „L” și un comentariu). Dacă T4 începe în ultima zi a lunii, cele 6h se numără în prima zi a lunii următoare. <strong>IL, EMP, Z și A</strong> se aleg manual din dropdown, contează câte <strong>6h lucrate</strong> (și în weekend), nu acoperă nicio tură T1–T4, nu reduc norma și se păstrează la regenerare. În „pe interval” se aplică doar în zilele lucrătoare. <strong>Orele de weekend și de sărbătoare legală</strong> se iau din orele efectiv lucrate pe fiecare zi calendaristică (T4 se împarte 2h + 6h) și sunt defalcate fără suprapunere: dacă ziua este sărbătoare legală, orele intră la Sărb. h (chiar dacă e și sâmbătă/duminică); altfel, dacă e weekend, intră la Weekend. Aceleași ore pe zile calendaristice, fără dublare, stau la baza criteriilor de echitate.</p>
        </div>
      </div>

      <!-- TAB: Reguli -->
      <div id="help-disp-rules" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📏 Reguli respectate la generarea automată</div>
          <ul class="help-list">
            <li><strong>Cel mult un dispecer pe tură</strong> într-o zi; restul sunt liberi.</li>
            <li><strong>Bloc T3→T2→T1+T4</strong>; T1 și T4 sunt la aceeași persoană, în aceeași zi de start. După T1+T4 urmează dimineața de 6h (00:00–06:00) și apoi o zi liberă întreagă.</li>
            <li><strong>Continuare T4</strong> — după T1+T4 (valoarea 1) în ziua d, generatorul scrie T4 (valoarea 4) în ziua d+1 ca marcaj de continuare care ocupă ziua (nu e tură nouă), dacă persoana nu are acolo concediu sau fixare (📌).</li>
            <li><strong>Odihnă minimă 11h</strong> între două ture consecutive și maximum <strong>4 zile lucrate la rând</strong>. Dacă o tură fixată manual lasă o odihnă sub 11h, perechea apare ca avertisment sub tabel („fixat manual”).</li>
            <li><strong>Acoperire 24h</strong> — în fiecare zi există câte un dispecer pe T1+T4, T2 și T3 (cu cel puțin 4 dispeceri și fără concedii suprapuse). Acoperirea și regulile au prioritate; doar dintre candidații care le păstrează se aplică echitatea. Dacă nu rămâne nimeni legal, tura rămâne goală cu avertisment ⚠️.</li>
            <li><strong>Echitate</strong> — între candidații legali (și în fereastra de 24h pe ore totale), cine începe un bloc se alege prin scor ponderat pe praguri: ore în sărbători legale (prag 12h, pondere 7) → ore de weekend fără sărbători (prag 12h, pondere 6) → număr de ture T1+T4 (pondere 4) → ore totale cu credit CO/CM (prag 24h, pondere 2) → id. Nu apar dispeceri „blocați” pe aceleași zile ale săptămânii.</li>
            <li><strong>Continuitate</strong> — blocurile curg peste granița dintre luni (fără resetare).</li>
            <li><strong>CO / CM / IL / EMP / Z / A existente</strong> se păstrează la generare și regenerare.</li>
            <li><strong>Din Z nu se poate trece în T3</strong> (ziua următoare) — blocat automat și manual; invers, <strong>T3 → Z</strong> este permis.</li>
            <li><strong>Weekend liber legat</strong> — pe cât posibil, fiecare dispecer are în lună cel puțin un weekend complet liber (sâmbătă + duminică, fără tură). Nu începe un bloc cine și-ar pierde ultimul weekend liber posibil când există o alternativă legală. Cu concedii, sub 6 dispeceri sau acoperire strânsă nu se poate mereu — atunci apare ⚠️ sub tabel cu cei rămași fără weekend liber (la 5 dispeceri nu e posibil).</li>
            <li><strong>Redistribuire automată</strong> — dacă CO/CM lasă o tură fără nimeni într-o zi, aplicația caută cea mai bună reasignare a zilei (inclusiv lanțuri de mutări: A preia tura goală, B preia tura lui A ș.a.m.d.). Se aleg, în ordine: cât mai multe ture acoperite, echitatea (aceleași praguri ponderate ca la generare: sărbători legale 7 → weekend 6 → număr T1+T4 4 → ore totale 2), apoi orele brute și cât mai puține schimbări — cu 11h odihnă și max. 4 zile la rând. CO/CM nu se ating.</li>
            <li><strong>Redistribuirea automată nu atinge T4</strong> — celulele T4 (autonome sau de continuare) nu sunt reasignate și nu sunt înlocuite cu T3; se redistribuie doar T1–T3. Acoperirea slotului T4 este contextuală: T4 după T1+T4 nu acoperă slotul T4 de azi.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🧮 Norma și CO/CM în calcule</div>
          <ul class="help-list">
            <li><strong>Norma lunară</strong> = zilele lucrătoare (luni–vineri, fără sărbătorile legale) × <strong>6h</strong> — tura standard. Octombrie 2026 (22 zile) = 132h, ianuarie 2026 (18 zile, 5 sărbători) = 108h, anul 2026 = 1500h. T1+T4 (12h) contează două ture.</li>
            <li><strong>CO/CM reduc norma</strong> cu 6h pe zi lucrătoare, ca să nu apară „sub normă” pentru zilele de concediu.</li>
            <li><strong>CO/CM nu se contorizează în weekend</strong> — se afișează ca L, dar valoarea rămâne memorată în date, se explică la hover pe celulă (tooltip/title) și se păstrează la generare.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">⚠️ Limitări și avertismente</div>
          <ul class="help-list">
            <li>Cu mai puțin de 4 dispeceri nu toate turele pot fi acoperite.</li>
            <li>Cu 4 dispeceri sau mai puțin nu se poate acoperi 24h/zi <em>și</em> păstra o zi liberă întreagă după T4 (ar fi nevoie de 5): acoperirea are prioritate, deci unele serii de zile lucrate depășesc 4. Sub tabel apare o notă care explică asta.</li>
            <li>Când nu se poate acoperi o tură fără să se încalce odihna minimă sau seria de maximum 4 zile (de ex. concedii suprapuse), ziua rămâne cu tura goală — apare un avertisment ⚠️ sub tabel și o corectezi manual din dropdown.</li>
            <li>Dacă introduci manual doi dispeceri pe aceeași tură, apare avertismentul „Ture cu mai mulți dispeceri”.</li>
            <li>Sărbătorile legale nu blochează acoperirea (dispeceratul lucrează 24/7), dar orele lucrate în ele sunt primul criteriu de echitate la alegerea blocului; pe carduri și în Statistici vezi câte ture de sărbătoare a lucrat fiecare (în lună și în an), ca să poți decide manual.</li>
            <li>Regulile se aplică doar generării automate; la editare manuală ai libertate deplină.</li>
          </ul>
        </div>
      </div>

      <!-- TAB: Editare -->
      <div id="help-disp-edit" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">✏️ Editare pe celulă</div>
          <p>Click pe orice celulă din tabel → dropdown cu turele disponibile: <strong>L, T1+4, T2, T3, T4, CO, CM, IL, EMP, Z, A</strong> (T1+T4 apare compact ca „T1+4” în celule/dropdown; legenda și statisticile păstrează „T1+T4”). Modificarea se salvează imediat; orele și statisticile se actualizează în timp real.</p>
          <p>În weekend (S/D), CO și CM nu sunt oferite în dropdown (IL, EMP, Z și A da). Dacă o celulă de weekend are CO/CM — din date mai vechi, din aplicarea pe interval (CO/CM acoperă și weekendul) sau păstrat la regenerare — valoarea rămâne în date și se afișează ca L, cu explicația la hover pe celulă (tooltip/title).</p>
          <p>Dacă schimbi o tură deja setată (diferită de L) în alta, apare o confirmare.</p>
          <p><strong>Turele alese manual rămân fixate</strong> (marcaj 📌 în colțul celulei): se păstrează la „Generare” și la „Curăță”, ca CO/CM. La fixare aplicația verifică regulile — un singur dispecer pe tură, odihnă minimă 11h, max. 4 zile lucrate la rând și restul blocului T3→T2→T1+T4 — iar dacă ceva se încalcă îți arată exact ce și cere confirmarea înainte să păstreze tura. Schimbă valoarea în L ca să o deblochezi.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📌 Mod de lucru cu ture fixate manual</div>
          <ul class="help-list">
            <li>Alegi tura din dropdown → celula primește 📌 și rămâne fixată: „Generare” completează restul în jurul ei, iar „Curăță” nu o șterge.</li>
            <li><strong>T1+T4 pune automat T4 în ziua următoare</strong> (valoarea 4, marcaj de continuare care ocupă ziua); ștergerea sau schimbarea T1+T4 curăță automat T4 de continuare din ziua următoare și pinul lui. Dacă ștergi direct T4 de continuare, se scoate și T1+T4 din ziua anterioară (cu avertisment). Tabelul se re-randează imediat după editare, deci marcajul/valoarea T4 se actualizează pe loc.</li>
            <li>Dacă ziua următoare are deja altă tură sau absență pentru acea persoană, T1+T4 se poate pune doar cu avertisment (confirmare), iar T4 nu se mai plasează automat acolo.</li>
            <li>Dacă fixarea încalcă o regulă, apare un dialog cu ce anume încalcă. „Anulează” renunță la schimbare; confirmarea o păstrează, cu avertisment.</li>
            <li>După generare, sub tabel rămân avertismentele: <strong>odihnă sub 11h</strong>, serii peste 4 zile (inclusiv din fixări), dubluri pe tură sau ture neacoperite.</li>
            <li>Corectezi din dropdown: schimbi tura fixată în L (sau într-o tură validă); pinul dispare și regenerarea poate realoca ziua.</li>
            <li>Cele mai sigure fixări sunt <strong>T4</strong> sau <strong>T3</strong> (pornirea unui bloc), care se integrează cel mai curat în rotație.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏖️ CO / CM pe interval</div>
          <p>Click pe numele dispecerului → secțiunea <em>„CO / CM pe interval”</em>: alegi data de început, data de sfârșit și tipul (CO, CM, IL, EMP, Z sau A), apoi <em>Aplică</em>. Se setează dintr-odată toate zilele din interval. Apoi regenerează luna ca turele să se redistribuie.</p>
          <ul class="help-list">
            <li>Suprascrie ce era setat înainte în acele zile.</li>
            <li>CO/CM acoperă și weekendul (afișat ca L, fără să consume normă; valoarea rămâne în date și se explică la hover pe celulă); IL/EMP/Z/A sar peste sâmbete și duminici, ca la selecția manuală.</li>
            <li>Datele pornesc pe prima zi a <strong>lunii afișate</strong>.</li>
            <li>Intervalul poate traversa mai multe luni.</li>
            <li>Dacă intervalul ar înlocui un T1+T4, T4 de continuare, perechea lor ori o tură fixată manual (📌), primești un avertisment detaliat și confirmarea înainte de aplicare.</li>
            <li>La aplicare, T4 de continuare rămas orfan în ziua următoare se curăță automat.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Modalul de editare dispecer</div>
          <p>Click pe nume: poți schimba numele și seta concedii pe interval. Butonul <em>🗑 Șterge</em> cere două confirmări; turele lui dispar din grafic, iar în zilele rămase goale poți regenera luna.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Versiuni</div>
          <p>Butonul <strong>„🗂️ Versiuni”</strong> deschide istoricul lunii afișate. Poți salva o versiune estimativă sau un final, îi poți schimba numele și adăuga observații, o poți compara cu starea curentă și o poți restaura.</p>
          <ul class="help-list">
            <li><strong>Final</strong> marchează varianta aprobată; versiunile anterioare apar ca „Final anterior”.</li>
            <li><strong>Restaurare</strong> înlocuiește tot graficul (toate lunile) cu versiunea selectată.</li>
            <li>Înainte de generare, „Curăță”, import, restaurare și ștergere dispecer se creează automat un snapshot „Auto”. Se păstrează ultimele 8 auto; versiunile manuale și finalurile rămân.</li>
            <li>Excel și exportul de lună afișează versiunea curentă: <strong>Estimativ</strong> sau <strong>Final vN</strong>.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎉 Sărbători legale</div>
          <p>Sărbătorile legale din România sunt calculate automat pentru orice an și marcate pe coloane. Ele <strong>nu schimbă acoperirea</strong> (dispeceratul lucrează 24/7), dar orele lucrate în ele intră ca prim criteriu de echitate la alocare.</p>
          <p><strong>🎉 Sărbători</strong> din bara de jos deschide pagina comună de setări: poți dezactiva o zi de bază, adăuga/edita zile noi apărute în cursul anului și reseta anul la lista de bază. Setările sunt comune pentru toate modulele.</p>
          <p>Fiecare dispecer are în modalul de adăugare/editare câmpul <strong>Calendar Paște</strong> (Ortodox sau Catolic). Pentru cel catolic se înlocuiesc doar zilele mobile de Paște, iar norma, statisticile de sărbători și echitatea pe sărbători folosesc calendarul lui.</p> Pe carduri apare <em>„🎉 Sărb.: N lună · M an”</em>, iar în Statistici coloanele „🎉 Sărb.” și „🎉 Sărb. an” — le folosești ca să decizi manual cine lucrează în sărbători.
        </div>
      </div>

      <!-- TAB: Statistici -->
      <div id="help-disp-stats" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📊 Ore și normă în tabel</div>
          <ul class="help-list">
            <li><strong>Lucrate</strong> — suma orelor reale pe ture (T1=4h, T2=6h, T3=6h, T4=8h). T4 de continuare (4 după 1) are 0h proprii; se socotesc doar cele 6h din spill-ul de ieri.</li>
            <li><strong>T4 (ture)</strong> — coloana T4 și contorul de ture T4 numără doar T4 autonome (alese manual, fără T1+T4 în ziua anterioară); T4 de continuare (4 după 1) nu este tură T4 nouă și nu se adună.</li>
            <li><strong>CO/CM</strong> — orele de concediu (doar zile lucrătoare).</li>
            <li><strong>Normă</strong> — zilele lucrătoare (luni–vineri, fără sărbătorile legale) × 6h, minus 6h pentru fiecare zi de CO/CM.</li>
            <li><strong>An</strong> — pe fiecare card apare și situația pe an: ore de la prima lună generată din an (dacă ai generat tot anul, de la 1 ianuarie) până la luna afișată, față de norma aceleiași perioade minus CO/CM luat, plus câte zile de concediu are în an. Cu 20 de zile de CO legal (120h), norma anului scade de la 1500h la 1380h.</li>
          </ul>
          <p><strong>Culorile orelor:</strong> verde = exact norma, galben = sub normă cu cel mult 16h, roșu = peste normă sau cu mai mult de 16h sub normă. Pentru un dispecer cu blocuri care încep/se termină în altă lună, diferențele se echilibrează de-a lungul anului.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Carduri și statistici (sub tabel)</div>
          <ul class="help-list">
            <li><strong>Carduri dispeceri</strong> — ore lucrate față de normă (procent), situația pe an (ore / normă an, cu CO scăzut), câte ture de fiecare tip (T1–T4, CO, CM, IL, EMP, Z, A), orele de noapte / weekend / sărbători legale (defalcate fără suprapunere), SLE = 2 × ore weekend + ore sărbători legale și „🎉 Sărb.” (numărul de ture în lună · în an).</li>
            <li><strong>Statistici ture</strong> — tabel detaliat cu ture pe tip, sărbători (lună și an), ore, normă, diferența (±) și coloanele de pontaj 🌙 Noapte / 📅 Weekend / 🎉 Sărb. h / SLE.</li>
            <li><strong>Statistici ture — anul …</strong> — același tabel, dar însumat de la 1 ianuarie până la luna afișată (doar lunile generate): ture pe tip, sărbători în an, ore, normă pe an, diferența (±) și totalurile de noapte/weekend/sărbători/SLE. Norma anului scade automat CO/CM.</li>
            <li><strong>🎉 Sărb. h</strong> — orele efectiv lucrate în sărbători legale (T4 se împarte pe zile: 2h în ziua de start + 6h a doua zi; T4 de continuare are 0h proprii și nu dă spill a doua zi); nu se calculează ca număr de ture × 6. Orele sunt unice și defalcate fără suprapunere: dacă o zi este și weekend și sărbătoare legală, orele intră doar la <strong>Sărb. h</strong>, nu și la Weekend; astfel <strong>Weekend + Sărb. h + ore normale = Lucrate</strong>, iar SLE = 2 × Weekend + Sărb. h (fără dublare sau triplare). Aceleași ore pe zile calendaristice, fără dublare, stau și la baza criteriilor de echitate (sărbători, weekend). Coloana „🎉 Sărb.” / „🎉 Sărb. an” rămâne numărul de ture.</li>
          </ul>
          <p>Toate secțiunile se pot plia/desface cu butonul ▼/▶ din antetul lor. La Print/PDF, cardurile și tabelele de statistici (luna și anul) sunt afișate automat, chiar dacă erau pliate, iar butoanele de pliere/displiere nu se printează.</p>
        </div>
      </div>

      <!-- TAB: Fișiere & Export -->
      <div id="help-disp-export" class="help-tab-panel" style="display:none">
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
          <p><strong>Fișiere din modul Electricieni:</strong> fișierele exportate din aplicația Exploatare (electricieni, ture T1A/T2A/8h) sunt refuzate la import — au alt înțeles al turelor.</p>
          <p><strong>Import de backup complet:</strong> <strong>înlocuiește toată baza de date</strong> curentă. Datele organizației deja completate nu se suprascriu.</p>
          <p>Fișierele sunt compatibile între versiuni; câmpurile noi se completează automat la import. În browserele moderne, „Descarcă tot” rescrie același fișier ales anterior, fără să mai ceară locația.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📊 Export Excel</div>
          <p><em>📊 Excel</em> generează un fișier <strong>.xlsx</strong> (A3, peisaj) cu logo, antet (formația și entitatea), ture colorate, totaluri de ore, coloanele de pontaj <strong>🌙 Noapte</strong>, <strong>📅 Weekend</strong>, <strong>🎉 Sărb. h</strong> și <strong>SLE</strong>, chenar auriu pe zilele de sărbătoare, legendă și semnăturile active — oglinda variantei printate.</p>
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
