(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/core/registry.js
  var APP_MODES2 = [
    { id: "exploatare", label: "Exploatare", page: "index.html" },
    { id: "dispecer", label: "Dispecer", page: "dispecer.html" },
    { id: "dedl", label: "Dispecer DEDL", page: "dedl.html" }
  ];
  var MANUALS2 = {};

  // src/manuals/exploatare.js
  var manual = {
    label: "👷 Mod Electricieni (Exploatare)",
    panels: `<!-- TAB: Început rapid -->
      <div id="help-exp-start" class="help-tab-panel">
        <div class="help-hero">
          <div class="help-hero-title">Grafic de Tură</div>
          <div class="help-hero-sub">Planifică turele echipelor Urban și Rural în câteva secunde — generare automată, concedii și instruiri, statistici și export.</div>
          <div class="help-chips">
            <span class="help-chip">📴 Funcționează offline</span>
            <span class="help-chip">🎯 Generare automată</span>
            <span class="help-chip">🔄 Rotații configurabile</span>
          </div>
        </div>

        <div class="help-section">
          <div class="help-section-title">✨ Ce poate face aplicația</div>
          <div class="help-feat-grid">
            <div class="help-feat"><span class="help-feat-ico">🏭</span><div><div class="help-feat-t">Urban &amp; Rural</div><div class="help-feat-d">Două grupe cu cerințe de ture independente.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">👥</span><div><div class="help-feat-t">Echipaje</div><div class="help-feat-d">Membrii unui echipaj lucrează împreună; schimbare de echipaj pe dată.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🔀</span><div><div class="help-feat-t">6 moduri de generare</div><div class="help-feat-d">Complet, doar T1/T2, rotație 8 zile, rotație 3 zile, rotație 5 zile, rotație 4 zile.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🏖️</span><div><div class="help-feat-t">CO / CM / Instruire</div><div class="help-feat-d">Păstrate la regenerare, excluse automat din weekend.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">🧮</span><div><div class="help-feat-t">Normă &amp; validare</div><div class="help-feat-d">Calcul automat cu sărbători legale și verificarea orelor.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">📊</span><div><div class="help-feat-t">Statistici</div><div class="help-feat-d">Ore pe angajat, carduri, comparație cu norma lunară.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">💾</span><div><div class="help-feat-t">Salvare &amp; backup</div><div class="help-feat-d">Automat în browser + backup JSON portabil.</div></div></div>
            <div class="help-feat"><span class="help-feat-ico">📤</span><div><div class="help-feat-t">Export</div><div class="help-feat-d">Excel stilizat, Print/PDF (A3) și JSON.</div></div></div>
          </div>
        </div>

        <div class="help-section">
          <div class="help-section-title">🚀 Cei 6 pași pentru un grafic nou</div>
          <div class="help-steps">
            <div class="help-step"><span class="help-step-n">1</span><span class="help-step-t"><strong>Completează setările organizației</strong> (⚙️ din colțul dreapta-sus) — apar în antet, semnături, print și Excel.</span></div>
            <div class="help-step"><span class="help-step-n">2</span><span class="help-step-t"><strong>Adaugă electricienii</strong> cu <em>+ Electrician</em>: nume, mediu (Urban/Rural), funcție, echipaj.</span></div>
            <div class="help-step"><span class="help-step-n">3</span><span class="help-step-t"><strong>Alege luna și anul</strong> (săgețile ‹ › sau selectoarele).</span></div>
            <div class="help-step"><span class="help-step-n">4</span><span class="help-step-t"><strong>Setează cerința</strong> pentru fiecare grup (Urban / Rural): câți electricieni pe T1, T2 etc., apoi alege <strong>Modul</strong> de generare.</span></div>
            <div class="help-step"><span class="help-step-n">5</span><span class="help-step-t"><strong>Introdu concediile</strong> (CO / CM) și instruirile <em>înainte</em> de generare — algoritmul le respectă.</span></div>
            <div class="help-step"><span class="help-step-n">6</span><span class="help-step-t">Apasă <em>▶ Generare</em>, apoi <em>Generare totală →</em> (sau <em>Ziua →</em> pas cu pas). Ajustează manual celulele, verifică <em>Statisticile</em>, apoi exportă (Excel / Print / JSON).</span></div>
          </div>
        </div>
        <div class="help-section">
          <div class="help-section-title">🧭 Ce găsești pe ecran</div>
          <ul class="help-list">
<li><strong>Antet</strong> — logo, luna afișată, formația; ⚙️ setări organizație, selectorul <em>Temă</em> pentru temele interfeței.</li>
            <li><strong>Bara de sus</strong> — navigare lună/an, cerința de ture pentru Urban și Rural, <em>Mod</em>, apoi butoanele <em>▶ Generare</em>, <em>✕ Curăță</em>, <em>+ Electrician</em>.</li>
            <li><strong>Tabelul</strong> — un rând pe electrician, o coloană pe zi; fiecare celulă e un dropdown editabil. Coloanele finale: <em>Lucrate</em> (ore), <em>CO/CM</em> (ore de concediu) și <em>Normă</em>.</li>
            <li><strong>Sub tabel</strong> — legenda turelor, lista sărbătorilor lunii, carduri și tabel de statistici.</li>
            <li><strong>Bara de jos</strong> — <em>💾 Fișiere</em>, <em>📊 Excel</em>, <em>🖨️ Print/PDF</em>, <em>📈 Analiză moduri</em>, <em>📖 Manual</em>, versiunea aplicației (click = ce e nou) și numărul de commit.</li>
          </ul>
          <p>Peste tot în aplicație, trecerea cu cursorul peste un buton, un câmp sau un antet de coloană afișează un tooltip explicativ.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">💡 Bune de știut</div>
          <ul class="help-list">
            <li>Tot ce faci se <strong>salvează automat</strong> în browser. Pentru siguranță, fă periodic un backup JSON (<em>Fișiere → Descarcă tot</em>).</li>
            <li>Graficul fiecărei luni e independent; poți lucra oricând pe orice lună/an (2020–2040).</li>
            <li>Aplicația funcționează și <strong>offline</strong>; doar exportul Excel are nevoie de internet.</li>
          </ul>
        </div>
      </div>

      <!-- TAB: Configurare -->
      <div id="help-exp-config" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">⚙️ Setări organizație</div>
          <p>La prima utilizare apare automat un dialog; îl poți redeschide oricând cu butonul <em>⚙️</em>. Câmpuri: <strong>Formația/Unitatea</strong>, <strong>Șef FOL EM</strong>, <strong>Responsabil Tehnic</strong>, <strong>Județ</strong> (pentru Șef CORE) și <strong>Aprobat Șef CORE</strong>.</p>
          <p>Datele apar în subtitlul paginii, titlul filei de browser, semnăturile de la print și exportul Excel. Sunt salvate separat de grafic și <strong>nu se șterg</strong> la import de fișiere sau la actualizarea aplicației.</p>
          <p><strong>Setările sunt ținute separat pentru cele două aplicații:</strong> ce completezi aici (Exploatare) nu apare în graficul de dispecer și invers — fiecare are formația, semnăturile și entitatea ei.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Electricieni</div>
          <p>Apasă <em>+ Electrician</em> și completează:</p>
          <p>La prima pornire există deja un electrician-exemplu (<em>„Electrician 1"</em>), ca să vezi imediat cum arată tabelul — îl poți redenumi sau șterge.</p>
          <ul class="help-list">
            <li><strong>Nume</strong> — apare în tabel, carduri și exporturi.</li>
            <li><strong>Categorie (Urban / Rural)</strong> — grupul de ture; fiecare grup e alocat separat, conform cerinței proprii.</li>
            <li><strong>Funcția</strong> — Emitent, Admitent, Electrician, Șef tură (informativ, colorat în tabel).</li>
            <li><strong>Echipaj</strong> — opțional; membrii aceluiași echipaj lucrează împreună (vezi mai jos).</li>
            <li><strong>Forțat 8h</strong> — primește mereu tura 8h în zilele lucrătoare (weekend = L), e exclus din orice altă alocare automată și apare grupat separat, sub „Program 8 ore", cu insigna <em>F</em>.</li>
          </ul>
          <p><strong>Editare / ștergere:</strong> click pe numele electricianului din tabel. Ștergerea cere confirmare în doi pași (a doua apăsare în 3 secunde), ca să nu se șteargă din greșeală.</p>
          <p><strong>Adăugare din fișier:</strong> <em>Fișiere → Adaugă electricieni din fișier</em> — vezi tabul Fișiere &amp; Export.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">👥 Echipaje</div>
          <p>Membrii aceluiași echipaj sunt tratați ca un bloc: primesc aceeași tură în aceeași zi. Dacă blocul nu încape pe o tură, tot echipajul trece la următoarea.</p>
          <p><strong>Echipaje predefinite:</strong> U1–U5 (Urban), R1–R5 (Rural). Poți crea oricâte echipaje proprii scriind un nume în câmpul „Echipaj nou…” și apăsând <em>+ Adaugă</em>.</p>
          <p><strong>Schimbare echipaj pe dată</strong> — în modalul de editare, secțiunea „Schimbări echipaj pe dată”: alegi o dată și echipajul nou; de la acea dată electricianul face parte din alt echipaj (valabil până la următoarea schimbare). Poți adăuga oricâte schimbări și le poți șterge individual.</p>
          <p><strong>Vizualizare:</strong> în zilele în care electricianul e mutat într-un alt echipaj, numele echipajului efectiv apare <span style="color:var(--warning);font-weight:600">portocaliu</span> sub tură, în celulă (ecran și print).</p>
          <p><strong>Echipaj rupt (CO/CM sau fără echipaj):</strong> dacă partenerul cuiva e în concediu într-o zi, sau dacă cineva nu are echipaj setat, cei rămași fără pereche sunt <strong>împerecheați temporar</strong> între ei, automat, în acea zi (după ordinea din listă). Dacă rămâne unul singur, lucrează ca individ solo, iar responsabilul îi poate ajusta manual programul (de ex. 8h). Nu există echipaje de 3 persoane.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🔧 Cerința de ture (bara de sus)</div>
          <p>Pentru fiecare grup, <strong>Urban</strong> și <strong>Rural</strong>, setezi câți electricieni vrei pe fiecare tură, în fiecare zi:</p>
          <ul class="help-list">
            <li><strong>T1</strong> (06:00–14:00) și <strong>T2</strong> (14:00–22:00) — se alocă în orice zi, în toate modurile.</li>
            <li><strong>T1A / T2A</strong> — variante ale T1/T2, doar zile lucrătoare (L–V). Câmpurile apar doar în modurile 1 și 3, care le pot aloca automat.</li>
            <li><strong>8h</strong> (08:00–16:00) — program normal, doar zile lucrătoare. Câmpul apare doar în modurile 1 și 2.</li>
          </ul>
          <p>Dacă suma cerută depășește numărul de electricieni din grup, aplicația te avertizează la generare (unii nu vor avea zile libere). Valorile se salvează și se restaurează la redeschidere.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎨 Temă interfață</div>
          <p>Selectorul <em>Temă</em> din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea <em>Automat</em>, care urmează setarea sistemului. Alegerea se salvează în browser și se aplică tuturor paginilor; la print se folosește mereu tema deschisă.</p>
        </div>
      </div>

      <!-- TAB: Generare -->
      <div id="help-exp-gen" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">▶ Cum generezi graficul</div>
          <p>Selectează luna și anul, setează cerința și modul, apoi apasă <em>▶ Generare</em>. Aplicația verifică dacă există electricieni și, dacă sunt zile deja generate, îți cere confirmarea să continue din prima zi liberă (zilele existente se păstrează). După pornire apar:</p>
          <ul class="help-list">
            <li><em>Ziua N →</em> — generează doar ziua curentă și avansează; util pentru verificare pas cu pas.</li>
            <li><em>Generare totală (N) →</em> — generează dintr-odată toate zilele rămase.</li>
            <li><em>← Ziua N</em> — întoarce cu o zi și o regenerează dacă rezultatul nu te mulțumește.</li>
          </ul>
          <p><strong>Modul</strong> se poate schimba oricând, inclusiv în timpul generării pas cu pas; se aplică zilelor următoare.</p>
          <p><strong>Continuitate între luni:</strong> generarea ține cont de ultima zi din luna anterioară (tura de ieri, zile consecutive, săptămâna care traversează granița), deci regulile se respectă și la început de lună.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">✕ Curăță</div>
          <p>Șterge <strong>doar turele generate</strong> pentru luna afișată. <strong>CO, CM și Instruire deja introduse se păstrează.</strong> Electricienii și setările rămân neatinse. Cere confirmare înainte.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🔀 Cele 6 moduri de generare</div>
          <ul class="help-list">
            <li><strong>1) T1/T2 + T1A/T2A</strong> — toate turele se alocă automat zilnic, prin completare (nu ciclu fix). Alternanța par/impar a zilei inversează ordinea de asignare T1↔T2, ca să nu se fixeze mereu același echipaj pe aceeași tură.</li>
            <li><strong>2) Zilnic T1/T2</strong> (implicit) — la fel, dar completează automat doar T1, T2 (și 8h); T1A/T2A rămân complet manuale.</li>
            <li><strong>3) Rotație 8 zile</strong> — fiecare echipaj/individ urmează ciclul personal T1→T1A→T2→L→T1→T2A→T2→L. Dacă faza T1A/T2A cade în weekend, se transformă în T1/T2 (dacă formația folosește T1A/T2A), altfel rămâne L. Ciclul curge continuu peste granița dintre luni. La 5+ echipaje pe grup, ciclul are coliziuni inevitabile, rezolvate automat: câștigă cine are mai puține ore, iar perechea care se ciocnește se rotește la fiecare 8 zile.</li>
            <li><strong>4) Rotație T1-T2-L</strong> — ciclu fix de 3 zile: T1→T2→L. Nu folosește T1A/T2A/8h. Aceeași protecție la coliziuni și aceeași continuitate între luni.</li>
            <li><strong>5) Rotație T1-T1A-T2-T2A-L</strong> — ciclu fix de 5 zile: T1→T1A→T2→T2A→L. Dacă faza T1A/T2A cade în weekend (sau formația nu folosește T1A/T2A), se transformă în T1/T2. Aceleași reguli și continuitate ca la celelalte rotații.</li>
            <li><strong>6) Rotație T1-T1A-T2-L</strong> — ciclu fix de 4 zile: T1→T1A→T2→L. Folosește T1A, dar nu T2A. Aceeași tratare a weekendului și aceleași reguli.</li>
          </ul>
          <p><strong>Cum alegi:</strong> folosește <em>📈 Analiză moduri</em> (bara de jos) — simulează toate cele 6 moduri pe luna curentă și arată care utilizează cel mai bine echipajele, fără să modifice graficul real (vezi tabul Statistici).</p>
          <p>Comune tuturor modurilor: grupare pe echipaje, respectarea echipajului „pe dată”, împerecherea temporară a celor rămași fără pereche, protecțiile din tabul Reguli, iar electricienii cu <em>Forțat 8h</em> primesc mereu 8h în zile lucrătoare.</p>
          <p>În modurile de rotație, dacă un echipaj pierde competiția pentru tura dorită, încearcă automat cealaltă tură (T1↔T2) dacă acolo mai e loc. Cu puține echipaje și cerere mare, unele zile pot rămâne totuși sub capacitatea configurată — ciclul fix garantează ziua liberă.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏷️ Legendă ture</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
            <span class="shift-pill pill-t1" style="padding:3px 10px;font-size:12px">T1 — 06:00–14:00</span>
            <span class="shift-pill pill-t2" style="padding:3px 10px;font-size:12px">T2 — 14:00–22:00</span>
            <span class="shift-pill pill-t1a" style="padding:3px 10px;font-size:12px">T1A — 06:00–14:00 (L–V)</span>
            <span class="shift-pill pill-t2a" style="padding:3px 10px;font-size:12px">T2A — 14:00–22:00 (L–V)</span>
            <span class="shift-pill pill-co" style="padding:3px 10px;font-size:12px">CO — Concediu Odihnă</span>
            <span class="shift-pill pill-cm" style="padding:3px 10px;font-size:12px">CM — Concediu Medical</span>
            <span class="shift-pill pill-c8" style="padding:3px 10px;font-size:12px">8h — Program normal (08:00–16:00, L–V)</span>
            <span class="shift-pill" style="padding:3px 10px;font-size:12px;background:var(--success-bg);color:var(--success-text);font-weight:600">INST — Instruire</span>
            <span class="shift-pill" style="padding:3px 10px;font-size:12px;background:var(--shift0-bg);color:var(--shift0-text)">L — Liber</span>
          </div>
          <p style="margin-top:8px">Orice tură lucrată (T1, T2, T1A, T2A, 8h, INST) se numără ca <strong>8 ore</strong>.</p>
        </div>
      </div>

      <!-- TAB: Reguli -->
      <div id="help-exp-rules" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📏 Reguli respectate la generarea automată</div>
          <ul class="help-list">
            <li><strong>Maxim 4 zile consecutive lucrate</strong> — după 4 zile la rând, următoarea zi e obligatoriu L (toate modurile).</li>
            <li><strong>Maxim 5 zile lucrate pe săptămână calendaristică</strong> (luni–duminică), inclusiv zilele din luna precedentă când săptămâna traversează granița.</li>
            <li><strong>Pauză de siguranță T2 → T1/T1A</strong> — dacă ieri a fost T2, azi nu poate fi T1 sau T1A (gap de 8h). T2A nu blochează nimic.</li>
            <li><strong>Echitate pe ore</strong> — la concurență pentru o tură, primește cine are mai puține ore acumulate în luna curentă.</li>
            <li><strong>T1A / T2A / 8h doar în zile lucrătoare</strong> (L–V).</li>
            <li><strong>CO / CM / INST existente</strong> se păstrează la generare și regenerare.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏖️ CO, CM și Instruire în calcule</div>
          <ul class="help-list">
            <li><strong>CO / CM nu se contorizează în weekend</strong> — consumă normă doar în zile lucrătoare. Sâmbăta/duminica cu CO/CM se afișează ca L, dar valoarea rămâne memorată.</li>
            <li><strong>Extensie la weekend:</strong> dacă vineri (sau luni) are CO/CM, sâmbăta/duminica adiacentă primește automat același marcaj la generare.</li>
            <li><strong>Instruirea (INST)</strong> se contorizează ca zi lucrată (8h), se poate seta doar în zile lucrătoare și rămâne pe loc și la regenerare.</li>
            <li>CO/CM <strong>reduc norma</strong> electricianului cu 8h/zi, ca să nu apară „sub normă” pentru zilele de concediu.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">⚠️ Limitări cunoscute</div>
          <ul class="help-list">
            <li>Un electrician rămas fără pereche și fără alt orfan lucrează solo; programul lui (de ex. 8h) se ajustează manual de responsabil.</li>
            <li>Dacă un echipaj e blocat de „maxim 4 consecutive”, sloturile lui pot rămâne neocupate — nu se redistribuie automat către alt echipaj.</li>
            <li>Sărbătorile legale sunt strict informative: nu influențează alocarea automată.</li>
            <li>Regulile de mai sus se aplică doar generării automate; la editare manuală, responsabilul are libertate deplină.</li>
          </ul>
        </div>
      </div>

      <!-- TAB: Editare -->
      <div id="help-exp-edit" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">✏️ Editare pe celulă</div>
          <p>Click pe orice celulă din tabel → dropdown cu turele disponibile: <strong>L, T1, T2, T1A, T2A, CO, CM, 8h, INST</strong>. Modificarea se salvează imediat, iar orele, cardurile și statisticile se actualizează în timp real.</p>
          <p>În weekend (S/D), opțiunile T1A, T2A, 8h, CO, CM și INST nu sunt oferite. Dacă o celulă de weekend are deja CO/CM/INST din date mai vechi sau din extensia automată, se afișează ca L.</p>
          <p>Dacă schimbi o tură deja setată (diferită de L) în alta, apare o confirmare.</p>
          <p><strong>Turele alese manual rămân fixate</strong> (marcaj 📌 în colțul celulei): se păstrează la „Generare” și la „Curăță”, exact ca CO/CM. La fixare aplicația verifică regulile — max. 4 zile la rând, max. 5 zile/săptămână, gap T2→T1/T1A, capacitatea configurată pe grupă și „Forțat 8h” — iar dacă ceva se încalcă îți arată exact ce și cere confirmarea înainte să păstreze tura. Schimbă valoarea în L (sau în altă tură) ca să o deblochezi.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🏖️ CO / CM / Instruire pe interval</div>
          <p>Click pe numele electricianului → secțiunea <em>„CO / CM / Instruire pe interval”</em>: alegi data de început, data de sfârșit și tipul (CO, CM sau INST), apoi <em>Aplică</em>. Se setează dintr-odată toate zilele din interval, în loc de click pe fiecare celulă.</p>
          <ul class="help-list">
            <li>Suprascrie ce era setat înainte în acele zile.</li>
            <li>CO/CM acoperă și weekendul (afișat ca L, fără să consume normă); <strong>INST sare automat peste weekend</strong>, iar mesajul îți spune câte zile au fost sărite.</li>
            <li>Datele pornesc pe prima zi a <strong>lunii afișate</strong> în grafic, nu pe data de azi.</li>
            <li>Intervalul poate traversa mai multe luni.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">👤 Modalul de editare electrician</div>
          <p>Click pe nume: poți schimba numele, mediul, funcția, echipajul implicit, bifa/debifa <em>Forțat 8h</em>, adăuga schimbări de echipaj pe dată și seta concedii pe interval. Butonul <em>🗑 Șterge</em> cere două confirmări.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Versiuni</div>
          <p>Butonul <strong>„🗂️ Versiuni”</strong> deschide istoricul lunii afișate. Poți salva o versiune estimativă sau un final, îi poți schimba numele și adăuga observații, o poți compara cu starea curentă și o poți restaura.</p>
          <ul class="help-list">
            <li><strong>Final</strong> marchează varianta aprobată; versiunile anterioare apar ca „Final anterior”.</li>
            <li><strong>Restaurare</strong> înlocuiește tot graficul (toate lunile) cu versiunea selectată.</li>
            <li>Înainte de generare, „Curăță”, import, restaurare și ștergere electrician se creează automat un snapshot „Auto”. Se păstrează ultimele 8 auto; versiunile manuale și finalurile rămân.</li>
            <li>Excel și exportul de lună afișează versiunea curentă: <strong>Estimativ</strong> sau <strong>Final vN</strong>.</li>
          </ul>
        </div>
        <div class="help-section">
          <div class="help-section-title">🎉 Sărbători legale</div>
          <p>Sărbătorile legale din România (Anul Nou, Boboteaza, Paște, Ziua Muncii, Rusalii, Sf. Maria, Crăciun etc.) sunt calculate automat pentru orice an, inclusiv datele mobile (Paște, Rusalii).</p>
          <p><strong>🎉 Sărbători</strong> din bara de jos deschide pagina comună de setări: poți dezactiva o zi de bază, adăuga/edita zile noi apărute în cursul anului și reseta anul la lista de bază. Setările sunt comune pentru toate modulele.</p>
          <p>Fiecare angajat are în modalul de adăugare/editare câmpul <strong>Calendar Paște</strong> (Ortodox sau Catolic). Pentru cel catolic se înlocuiesc doar zilele mobile de Paște, iar norma și statisticile de sărbători folosesc calendarul lui.</p>
          <p>Coloana zilei e evidențiată pe grafic (antet colorat + chenar), cu numele sărbătorii la hover; sub tabel apare lista sărbătorilor lunii. Sărbătorile <strong>scad din norma lunară</strong>, dar <strong>nu influențează</strong> alocarea automată. Ture lucrate în sărbători: coloana „🎉 Sărb.” din Statistici.</p>
        </div>
      </div>

      <!-- TAB: Statistici -->
      <div id="help-exp-stats" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">📊 Ore și normă în tabel</div>
          <ul class="help-list">
            <li><strong>Lucrate</strong> — numărul de ture lucrate × 8h.</li>
            <li><strong>CO/CM</strong> — orele de concediu (doar zile lucrătoare).</li>
            <li><strong>Normă</strong> — zilele lucrătoare ale lunii (fără weekend și sărbători) × 8h. Deasupra secțiunii de statistici apare rezumatul: „N zile lucrătoare = Xh normă/electrician”.</li>
          </ul>
          <p><strong>Culorile orelor:</strong> verde = exact norma (după scăderea CO/CM), galben = sub normă cu cel mult 16h, roșu = peste normă sau cu mai mult de 16h sub normă.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🗂️ Carduri și statistici (sub tabel)</div>
          <ul class="help-list">
            <li><strong>Carduri electricieni</strong> — ore lucrate față de normă (procent), plus câte ture de fiecare tip a făcut (T1, T2, T1A, T2A, 8h, INST, CO, CM, sărbători).</li>
            <li><strong>Statistici ture</strong> — tabel detaliat pe Urban/Rural/Program 8 ore, cu ture pe tip, sărbători, ore lucrate, ore CO/CM, normă și diferența (±) față de normă.</li>
          </ul>
          <p>Ambele secțiuni se pot plia/desface cu butonul ▼/▶ din antetul lor.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📈 Analiză moduri</div>
          <p>Butonul <em>📈 Analiză moduri</em> simulează pe rând cele 6 moduri pe luna afișată, cu electricienii și cerința curentă, respectând CO/CM deja introduse. <strong>Graficul real nu se modifică.</strong> Pentru fiecare grup (Urban/Rural) vezi un tabel cu:</p>
          <ul class="help-list">
            <li><strong>Echipaje active/zi</strong> — media echipajelor care lucrează pe zi.</li>
            <li><strong>Utilizare</strong> — procentul de zile-echipaj disponibile în care echipajul a lucrat (verde ≥ 70%, galben 50–70%, roșu sub 50%).</li>
            <li><strong>Zile cu toate echipajele</strong> — zilele în care toate echipajele disponibile au fost active simultan.</li>
            <li><strong>Ore min–max</strong> și <strong>Spread</strong> — cât de echitabil sunt distribuite orele (spread mic = echitabil).</li>
            <li><strong>Conflicte</strong> — încălcări ale regulilor (peste 4 consecutive, peste 5/săptămână, gap T2→T1).</li>
          </ul>
          <p>Modul cu cea mai bună utilizare e marcat „recomandat”. Trece cu cursorul peste antetul și valorile din tabel pentru explicații.</p>
        </div>
      </div>

      <!-- TAB: Fișiere & Export -->
      <div id="help-exp-export" class="help-tab-panel" style="display:none">
        <div class="help-section">
          <div class="help-section-title">💾 Salvare automată</div>
          <p>Orice modificare se salvează automat în browser (localStorage + copie de siguranță în IndexedDB). La redeschidere, în același browser, datele se restaurează. Starea salvării apare sub tabel („💾 IndexedDB…”).</p>
          <p><strong>Atenție:</strong> datele se pierd dacă ștergi datele site-ului/cache-ul sau folosești alt browser/calculator. Folosește exportul JSON ca backup portabil. Dacă la pornire datele salvate sunt corupte, aplicația pornește curat și păstrează copia coruptă sub o cheie separată, cu un avertisment.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📁 Meniul „💾 Fișiere”</div>
          <ul class="help-list">
            <li><em>💾 Descarcă doar luna curentă</em> — fișier JSON mic cu graficul lunii afișate, electricienii și configurația; ușor de trimis cuiva.</li>
            <li><em>💿 Descarcă tot (backup complet)</em> — toate lunile, toți electricienii și toate setările.</li>
            <li><em>📂 Încarcă fișier (lună sau backup)</em> — recunoaște automat tipul fișierului.</li>
            <li><em>👥 Adaugă electricieni din fișier</em> — adaugă doar electricienii lipsă (după nume), fără să atingă graficul.</li>
          </ul>
          <p><strong>Import de lună:</strong> înlocuiește doar luna din fișier; celelalte luni rămân intacte. Electricienii lipsă se adaugă, dar lista existentă și configurația curentă <strong>nu</strong> se suprascriu. Dacă un id de electrician coincide cu unul local dar numele diferă, primești un avertisment (turele ar putea ajunge la persoana greșită).</p>
          <p><strong>Import de backup complet:</strong> <strong>înlocuiește toată baza de date</strong> curentă. Datele organizației deja completate nu se suprascriu.</p>
          <p>Fișierele sunt compatibile între versiuni; câmpurile noi se completează automat la import. În browserele moderne, „Descarcă tot” rescrie același fișier ales anterior, fără să mai ceară locația.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">📊 Export Excel</div>
          <p><em>📊 Excel</em> generează un fișier <strong>.xlsx</strong> (A3, peisaj) cu logo, antet, ture colorate, totaluri de ore, chenar și coloană marcată pe zilele de sărbătoare, statistici, legendă și semnături — oglinda variantei printate.</p>
          <p><em>Necesită internet</em> (biblioteca ExcelJS se încarcă din CDN). Dacă ești offline, apare un avertisment la deschiderea aplicației; restul funcțiilor merg normal.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🖨️ Print / PDF</div>
          <p><em>🖨️ Print / PDF</em> deschide dialogul de printare (sau Ctrl+P). <strong>Setări recomandate: A3, Peisaj (Landscape).</strong> Documentul conține antetul cu logo și organizația, graficul colorat, semnăturile, legenda, sărbătorile și statisticile; numerele de pagină apar automat. Elementele de editare (butoane, dropdown-uri) nu se printează. Pentru PDF alege „Salvare ca PDF” ca imprimantă.</p>
        </div>
        <div class="help-section">
          <div class="help-section-title">🆕 Versiune și „Ce e nou”</div>
          <p>Insigna cu versiunea din bara de jos (ex. V2026.09.20) deschide lista noutăților; după o actualizare, fereastra apare automat o singură dată. Numărul de după # e numărul de commit (reper de versiune).</p>
        </div>
      </div>

    `
  };
  var exploatare_default = manual;

  // src/manuals/dispecer.js
  var manual2 = {
    label: "🎧 Mod Dispecer",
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
  var dispecer_default = manual2;

  // src/manuals/dedl.js
  var manual3 = {
    label: "🎧 Mod Dispecer DEDL",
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
  var dedl_default = manual3;

  // src/compat/registry-dedl.js
  MANUALS2.exp = exploatare_default;
  MANUALS2.disp = dispecer_default;
  MANUALS2.dedl = dedl_default;
  globalThis.APP_MODES = APP_MODES2;
  globalThis.MANUALS = MANUALS2;

  // src/modes/dedl.js
  var dedl_exports = {};
  __export(dedl_exports, {
    APP_VERSION: () => APP_VERSION2,
    BLOCK_HOURS: () => BLOCK_HOURS,
    BLOCK_NEXT: () => BLOCK_NEXT,
    BLOCK_REMAINING: () => BLOCK_REMAINING,
    CHANGELOG: () => CHANGELOG2,
    CONS_HOURS: () => CONS_HOURS,
    CONS_NAMES: () => CONS_NAMES,
    CONS_PARTS: () => CONS_PARTS,
    CONS_SPAN: () => CONS_SPAN,
    CONS_SPILL_H: () => CONS_SPILL_H,
    COVER_SLOTS: () => COVER_SLOTS,
    DB_NAME: () => DB_NAME2,
    MAX_CONSEC_DAYS: () => MAX_CONSEC_DAYS,
    MIN_CYCLE_LEN: () => MIN_CYCLE_LEN,
    MIN_DAYOFF_LEN: () => MIN_DAYOFF_LEN,
    MIN_REST_H: () => MIN_REST_H,
    MODE: () => MODE2,
    NIGHT_PARTS: () => NIGHT_PARTS,
    NORM_H_PER_DAY: () => NORM_H_PER_DAY,
    ORG_DEFAULT_ENTITY: () => ORG_DEFAULT_ENTITY,
    ORG_FIELDS: () => ORG_FIELDS,
    ORG_KEY: () => ORG_KEY2,
    SHIFT_HOURS: () => SHIFT_HOURS2,
    SHIFT_NAMES: () => SHIFT_NAMES2,
    SHIFT_PARTS: () => SHIFT_PARTS,
    SHIFT_SPAN: () => SHIFT_SPAN,
    SLOT_LABELS: () => SLOT_LABELS,
    SLOT_VALUES: () => SLOT_VALUES,
    STORAGE_KEY: () => STORAGE_KEY2,
    T4_SPILL_TIP: () => T4_SPILL_TIP,
    VERSION_KEY: () => VERSION_KEY2,
    assignConsemnDay: () => assignConsemnDay,
    assignDedlCycle: () => assignDedlCycle,
    assignDedlShifts: () => assignDedlShifts,
    assignDispecerShifts: () => assignDispecerShifts,
    avgHoursPerDay: () => avgHoursPerDay,
    consemnAllowedMasks: () => consemnAllowedMasks,
    consemnHoursToDate: () => consemnHoursToDate,
    consemnMaskScore: () => consemnMaskScore,
    consemnMonthStats: () => consemnMonthStats,
    consemnScore: () => consemnScore,
    coverageGaps: () => coverageGaps,
    cycleLength: () => cycleLength,
    dayContext: () => dayContext,
    dedlConsemnTip: () => dedlConsemnTip,
    dedlCycleAllowed: () => dedlCycleAllowed,
    dedlShiftTip: () => dedlShiftTip,
    defaultState: () => defaultState2,
    duplicateShifts: () => duplicateShifts,
    extraHoursFor: () => extraHoursFor,
    generateSixMonths: () => generateSixMonths,
    generateSixMonthsAsync: () => generateSixMonthsAsync,
    getConsemn: () => getConsemn,
    holidaySetFor: () => holidaySetFor,
    holidayShiftsYear: () => holidayShiftsYear,
    hoursToDate: () => hoursToDate,
    isHolidayKey: () => isHolidayKey,
    isWeekendKey: () => isWeekendKey,
    looksLikeOtherModule: () => looksLikeOtherModule,
    migrateState: () => migrateState2,
    monthComplete: () => monthComplete,
    nextDateKeyOf: () => nextDateKeyOf,
    nextDayIsT4: () => nextDayIsT4,
    nightHoursOnDay: () => nightHoursOnDay,
    onConsemnChange: () => onConsemnChange,
    orgFieldToggled: () => orgFieldToggled,
    orgLabel: () => orgLabel,
    orgOn: () => orgOn,
    orgSignatures: () => orgSignatures,
    orgSubtitle: () => orgSubtitle,
    prevDateKeyOf: () => prevDateKeyOf,
    rebalanceCoverage: () => rebalanceCoverage,
    renderGapList: () => renderGapList,
    restBetween: () => restBetween,
    restGaps: () => restGaps,
    setConsemn: () => setConsemn,
    setExtraHours: () => setExtraHours,
    shiftCountToDate: () => shiftCountToDate,
    shiftPartList: () => shiftPartList,
    specialHours: () => specialHours,
    specialHoursYear: () => specialHoursYear,
    t1HasNightWith: () => t1HasNightWith,
    t1NightAdjust: () => t1NightAdjust,
    t1NightCredit: () => t1NightCredit,
    weekendHolidayHoursToDate: () => weekendHolidayHoursToDate,
    weekendHolidayShifts: () => weekendHolidayShifts,
    workedHoursOnDay: () => workedHoursOnDay,
    ytdNormYear: () => ytdNormYear,
    ytdTotals: () => ytdTotals
  });
  var STORAGE_KEY2 = "graficTura_dedl";
  var VERSION_KEY2 = "graficTura_dedl_version";
  var ORG_KEY2 = "graficTura_dedl_org";
  var APP_VERSION2 = "V2026.12.26";
  var DB_NAME2 = "GraficTuraDedlDB";
  var MODE2 = {
    id: "dedl",
    dbKey: "main_dedl",
    // cheia în IndexedDB
    stateModule: "dedl",
    // etichetă salvată în state.module (garda la import)
    words: {
      employee: "dispecer",
      Employee: "Dispecer",
      employeeGen: "dispecerului",
      employeesPl: "dispeceri",
      keptLong: "I, Z, N, B, C, O, ED, CFP, M, EMP și SSM",
      keptShort: "I/Z/N/B/C/O/ED/CFP/M/EMP/SSM"
    },
    keepOnClear: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    // Angajatul-exemplu pentru o instalare NOUĂ (vezi seedInitialState din nucleu). Recuperarea din
    // date corupte NU îl primește — acolo trebuie să pornești de la zero, nu cu un om inventat.
    seedEmployee() {
      return { id: 1, name: "Dispecer DEDL 1", category: "dedl", easterCalendar: "orthodox" };
    },
    leaveTypes: { 9: "I", 10: "Z", 11: "N", 12: "B", 13: "C", 14: "O", 15: "ED", 16: "CFP", 17: "M", 18: "EMP", 19: "SSM" },
    leaveSkipWeekend: [9, 12, 13, 18, 19],
    // I/EMP/SSM și B/C (CM/CO) nu se planifică în weekend; Z rămâne activitate de 6h
    leaveSkipHoliday: [9, 18, 19],
    // Instruire/EMP/SSM nu se planifică nici în zile libere legale
    // VBA contorizează concediile în normă în orice zi (inclusiv weekend/sărbătoare), deci nu se sare nimic.
    weekendNoCount: [],
    leaveHoursPerDay() {
      return NORM_H_PER_DAY;
    },
    // Concediile care reduc norma (6h pe zi lucrătoare), ca în compute_Clc: B, C, ED (+ M).
    // I/Z/O/CFP sunt 6h lucrate; N nu reduce norma.
    normLeaveValues: [12, 13, 15, 17],
    leaveCountsHolidays: true,
    // VBA vCoEf/vCoMEf/vED: concediile se contorizează în normă în orice zi
    coValue: 13,
    cmValue: 12,
    // aliasuri pentru nucleu: C = concediu odihnă, B = boală
    snapshotLeaveValues: [12, 13, 15, 17],
    weekendExtendValues: [],
    // VBA nu extinde automat concediul în weekend
    isWorkShift(v) {
      return v > 0 && (SHIFT_HOURS2[v] || 0) > 0;
    },
    // „Tură” propriu-zisă (T1–T8) — fără activitățile/absențele de 6h (I/Z/O/CFP/EMP/SSM).
    isTourShift(v) {
      return v >= 1 && v <= 8 && (SHIFT_HOURS2[v] || 0) > 0;
    },
    // Varianta B: validare la editare pentru turele fixate manual (pin). Întoarce lista de
    // încălcări; nucleul cere confirmarea explicită, apoi păstrează tura.
    validatePin(dk, empId, v) {
      const issues = [];
      const [ys, ms, ds] = dk.split("-").map(Number);
      const shiftDate = (off) => {
        const dt = new Date(ys, ms - 1, ds + off);
        return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
      };
      const prevOf = (k) => {
        const [yy, mm, dd] = k.split("-").map(Number);
        const dt = new Date(yy, mm - 1, dd - 1);
        return dateKey(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
      };
      const getV = (id, k) => {
        if (k === dk && id === empId) return v;
        const x = (state.schedule[k] || {})[String(id)];
        return x === void 0 ? 0 : x;
      };
      const covers = (x, t) => x === t;
      const slots = v >= 1 && v <= 4 ? [v] : [];
      for (const t of slots) {
        const others = state.employees.filter((e) => e.id !== empId && covers(getV(e.id, dk), t)).map((e) => e.name);
        if (others.length) issues.push("slotul " + SLOT_LABELS[t] + " e deja acoperit de " + others.join(", "));
      }
      const prev = getV(empId, shiftDate(-1)), next = getV(empId, shiftDate(1));
      const rest = (a, b) => !SHIFT_SPAN[a] || !SHIFT_SPAN[b] ? Infinity : 24 + SHIFT_SPAN[b][0] - SHIFT_SPAN[a][1];
      if (v !== 4) {
        if (rest(prev, v) < MIN_REST_H) issues.push("doar " + rest(prev, v) + "h odihnă față de " + SHIFT_NAMES2[prev] + " ieri (minim " + MIN_REST_H + "h)");
        if (next !== 4 && rest(v, next) < MIN_REST_H) issues.push("doar " + rest(v, next) + "h până la " + SHIFT_NAMES2[next] + " mâine (minim " + MIN_REST_H + "h)");
      }
      if (v === 3 && prev === 10) issues.push("din Z nu se poate trece în T3 (ziua anterioară are Z)");
      if (v === 10 && next === 3) issues.push("din Z nu se poate trece în T3 (ziua următoare are T3)");
      const worked = (id, k) => MODE2.isWorkShift(getV(id, k));
      let before = 0, after = 0;
      for (let off = 1; off <= 6; off++) {
        if (!worked(empId, shiftDate(-off))) break;
        before++;
      }
      for (let off = 1; off <= 6; off++) {
        if (!worked(empId, shiftDate(off))) break;
        after++;
      }
      const run = before + 1 + after;
      if (run > MAX_CONSEC_DAYS) issues.push("serie de " + run + " zile lucrate la rând (maxim " + MAX_CONSEC_DAYS + ")");
      return [...new Set(issues)];
    },
    // Blocare dură: T4 rămâne legat de cuplul T1 → T4 (aceeași persoană, ziua următoare).
    canChangeShift(dk, empId, v, existing) {
      const eid = String(empId);
      if ([9, 18, 19].includes(v) && (isWeekendKey(dk) || MODE2.isHolidayFor(empId, dk))) {
        return "Instruire, EMP și SSM nu se planifică în weekend sau în zilele libere legale.";
      }
      if ([12, 13].includes(v) && isWeekendKey(dk)) {
        return "CM (B) și CO (C) nu se planifică sâmbătă sau duminică.";
      }
      const prevDay2 = state.schedule[prevDateKeyOf(dk)];
      const nextDay = state.schedule[nextDateKeyOf(dk)];
      if (v === 3 && prevDay2 && (prevDay2[eid] || 0) === 10) {
        return "Din Z nu se poate trece în T3 — ziua anterioară are Z. Alege altă tură sau schimbă mai întâi ziua anterioară.";
      }
      if (v === 10 && nextDay && (nextDay[eid] || 0) === 3) {
        return "Din Z nu se poate trece în T3 — ziua următoare are T3. Schimbă mai întâi ziua următoare.";
      }
      if (v === 4) {
        if ((prevDay2 ? prevDay2[eid] || 0 : 0) !== 1) {
          return "T4 poate fi pus doar aceleiași persoane care are T1 în ziua anterioară.";
        }
      }
      if (v === 1 && nextDay) {
        const cur = nextDay[eid] || 0;
        if (cur !== 0 && cur !== 4) {
          return "T1 cere T4 în ziua următoare, dar angajatul are " + (SHIFT_NAMES2[cur] || cur) + " atunci — schimbă mai întâi ziua următoare.";
        }
      }
      return "";
    },
    // Avertizări la orice modificare manuală (nu doar la fixări): legătura T1 ↔ codul 4.
    // Nu blochează salvarea; nucleul cere confirmarea, apoi păstrează modificarea.
    validateShiftChange(dk, empId, v) {
      const issues = [];
      const existing = getShift(dk, empId) || 0;
      const prevDay2 = state.schedule[prevDateKeyOf(dk)];
      const nextDay = state.schedule[nextDateKeyOf(dk)];
      const nextVal = nextDay ? nextDay[String(empId)] : void 0;
      if (v === 4 && prevDay2 && !prevDay2[String(empId)]) {
        issues.push("T4 fără T1 în ziua anterioară — 0h, nu adaugă ore de noapte.");
      }
      if (existing === 1 && v !== 1 && nextVal === 4) {
        issues.push("Ziua următoare are T4 — se scoate automat, fiindcă nu mai există T1 în ziua anterioară.");
      }
      if (existing === 4 && v !== 4 && prevDay2 && (prevDay2[String(empId)] || 0) === 1) {
        issues.push("T1 din ziua anterioară rămâne fără T4 — se contorizează doar 4h, nu 12h (sau pune T4 înapoi).");
      }
      if (v === 1 || v === 5) {
        const pd = prevDateKeyOf(dk);
        const pc = state.consemn && state.consemn[pd] && state.consemn[pd][String(empId)] || 0;
        if (pc & 4) issues.push("C3 de ieri se termină la 06:00, imediat înainte de " + SHIFT_NAMES2[v] + " — odihnă 0h.");
      }
      return issues;
    },
    // Norma lunară a unui dispecer = zile lucrătoare (L–V, fără sărbători legale) × 6h. Tura standard are 6h
    // (T2/T3); turele de 8h (T4/T8) și de 4h (T1/T5) intră cu orele lor reale. NU se calculează pe zile
    // calendaristice: acoperirea 24h/zi e asigurată de echipă, nu de fiecare om.
    expectedHours(y, m) {
      const wd = workingDays(y, m);
      return wd !== null ? wd * NORM_H_PER_DAY : null;
    },
    expectedHoursFor(emp, y, m) {
      const wd = workingDaysFor(emp, y, m);
      return wd !== null ? wd * NORM_H_PER_DAY : null;
    },
    holidaysForEmployee(emp, y) {
      return getLegalHolidaysFor(emp, y);
    },
    isHolidayFor(empId, dk) {
      const emp = state.employees.find((e) => e.id === empId);
      return getLegalHolidaysFor(emp, +dk.slice(0, 4)).some((h) => h.date === dk);
    },
    displayHolidays(y) {
      const map = /* @__PURE__ */ new Map();
      getLegalHolidays(y).forEach((h) => map.set(h.date, h.name));
      state.employees.forEach((emp) => {
        getLegalHolidaysFor(emp, y).forEach((h) => {
          if (!map.has(h.date)) map.set(h.date, h.name + " (catolic)");
        });
      });
      return [...map.entries()].map(([date, name]) => ({ date, name })).sort((a, b) => a.date.localeCompare(b.date));
    },
    readAddForm() {
      const el = document.getElementById("new-emp-easter");
      return { category: "dedl", easterCalendar: el && el.value === "catholic" ? "catholic" : "orthodox" };
    },
    resetAddForm() {
      const el = document.getElementById("new-emp-easter");
      if (el) el.value = "orthodox";
    },
    afterAdd() {
    },
    addedMessage(name) {
      return "Dispecer adăugat: " + name;
    },
    fillEditForm(emp) {
      const el = document.getElementById("modal-emp-easter");
      if (el) el.value = emp && emp.easterCalendar === "catholic" ? "catholic" : "orthodox";
      const monthEl = document.getElementById("modal-emp-extra-month");
      if (monthEl) monthEl.textContent = getMonthName(state.currentMonth) + " " + state.currentYear;
      const extraEl = document.getElementById("modal-emp-extra");
      if (extraEl) extraEl.value = emp ? extraHoursFor(emp.id, state.currentYear, state.currentMonth) || "" : "";
    },
    readEditForm() {
      const el = document.getElementById("modal-emp-easter");
      const extraEl = document.getElementById("modal-emp-extra");
      let extraHours = extraEl ? Number(String(extraEl.value).replace(",", ".")) : 0;
      if (!Number.isFinite(extraHours) || extraHours < 0) extraHours = 0;
      return {
        easterCalendar: el && el.value === "catholic" ? "catholic" : "orthodox",
        extraHours
      };
    },
    applyEditForm(emp, f) {
      if (f && (f.easterCalendar === "catholic" || f.easterCalendar === "orthodox")) emp.easterCalendar = f.easterCalendar;
      if (f && emp) setExtraHours(emp.id, state.currentYear, state.currentMonth, f.extraHours);
    },
    importEmployee(e) {
      return { category: "dedl", easterCalendar: e && e.easterCalendar === "catholic" ? "catholic" : "orthodox" };
    },
    // Import tolerant (punctul 2, E1): acceptă și coduri scrise cu litere, nu doar valorile
    // numerice 1–19. Literele mici se normalizează, FP este aliasul vechi pentru CFP, iar un cod
    // necunoscut întoarce null și este raportat de sanitizeSchedule ca valoare ignorată.
    parseShiftValue(raw) {
      if (raw === null || raw === void 0) return null;
      const s = String(raw).trim().toUpperCase().replace(/\s+/g, "");
      if (!s) return 0;
      if (s === "L" || s === "LIBER") return 0;
      if (/^\d+$/.test(s)) return parseInt(s, 10);
      if (/^T[1-8]$/.test(s)) return parseInt(s.slice(1), 10);
      const map = { I: 9, Z: 10, N: 11, B: 12, C: 13, O: 14, ED: 15, CFP: 16, FP: 16, M: 17, EMP: 18, SSM: 19 };
      return Object.prototype.hasOwnProperty.call(map, s) ? map[s] : null;
    },
    looksForeign: looksLikeOtherModule,
    foreignMessage: "Fișierul provine din alt modul (Exploatare sau Dispecer) — nu poate fi importat în Dispecer DEDL.",
    foreignFileMessage: "Fișierul provine din alt modul (Exploatare sau Dispecer) — nu poate fi încărcat în Dispecer DEDL.",
    // ── generare ──
    initGenStats() {
      return {};
    },
    // marcaj „generare în curs”: ciclul nu depinde de statistici acumulate
    assignDay({ dk, day, year, month, emps, hasCOCM, assigned }) {
      if (!hasCOCM.length && dedlCycleAllowed(year, month)) assignDedlCycle(emps, dk, assigned);
      else assignDedlShifts(emps.filter((e) => !hasCOCM.includes(String(e.id))), dk, assigned, year, month, day);
    },
    afterDay({ dk, day, year, month, emps }) {
      const prevDk = prevDateKeyOf(dk);
      const prevCons = state.consemn && state.consemn[prevDk];
      let removedC3 = false;
      if (prevCons) {
        const today = state.schedule[dk] || {};
        (emps || state.employees).forEach((e) => {
          const eid = String(e.id);
          const v = today[eid] || 0;
          if ((v === 1 || v === 5) && prevCons[eid] & 4) {
            removedC3 = true;
            const nm = prevCons[eid] & ~4;
            if (nm) prevCons[eid] = nm;
            else delete prevCons[eid];
          }
        });
        if (!Object.keys(prevCons).length) delete state.consemn[prevDk];
      }
      if (removedC3) fillConsemnC3(prevDk);
      rebalanceCoverage(dk, year, month, day);
      assignConsemnDay(dk, year, month, day);
    },
    // ── tabel și legendă ──
    legend: [
      ["pill-t1", "T1 &nbsp;06:00–10:00 (4h) + noaptea T4 (8h), dacă urmează codul 4"],
      ["pill-t2", "T2 &nbsp;10:00–16:00 (6h)"],
      ["pill-t3", "T3 &nbsp;16:00–22:00 (6h)"],
      ["pill-t4", "T4 &nbsp;22:00–06:00 (8h: 2h + 6h pe zile; codul 4 încheie noaptea lui T1)"],
      ["pill-t5", "T5 &nbsp;06:00–10:00 (4h) — suplimentară, fără noapte"],
      ["pill-t6", "T6 &nbsp;10:00–16:00 (6h) — suplimentară"],
      ["pill-t7", "T7 &nbsp;16:00–22:00 (6h) — suplimentară"],
      ["pill-t8", "T8 &nbsp;08:00–16:00 (8h) — suplimentară"],
      ["pill-i", "I - Instruire (6h)"],
      ["pill-z", "Z — Zi de 6h"],
      ["pill-n", "N — Nemotivat"],
      ["pill-b", "B — Concediu boală"],
      ["pill-c", "C — Concediu odihnă"],
      ["pill-o", "O — Obligații cetățenești / activitate sindicală (6h)"],
      ["pill-ed", "ED — Concediu evenimente deosebite (0h, reduce norma)"],
      ["pill-cfp", "CFP - Fără salar (6h lucrate)"],
      ["pill-m", "M - Concediu maternitate (0h, reduce norma)"],
      ["pill-emp", "EMP - Examinare medicală periodică (6h lucrate)"],
      ["pill-ssm", "SSM - Examinare SSM (6h lucrate)"],
      ["pill-c1", "C1 &nbsp;06:00-14:00 (8h) - consemn"],
      ["pill-c2", "C2 &nbsp;14:00–22:00 (8h) — consemn"],
      ["pill-c3", "C3 &nbsp;22:00–06:00 (8h) — consemn"],
      ["pill-c5", "C1/C3 &nbsp;06:00–14:00 + 22:00–06:00 (16h) — combinație pe aceeași persoană"],
      ["", "L — Liber", "background:var(--shift0-bg);color:var(--shift0-text)"]
    ],
    // Legendă pe coloane, pliabilă: ture / consemn / absențe / zile libere.
    legendGroups: [
      { title: "🕐 Ture", items: [0, 1, 2, 3, 4, 5, 6, 7, 23] },
      { title: "📟 Consemn", items: [19, 20, 21, 22] },
      { title: "🏖️ Absențe", items: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
      { title: "🎉 Zile libere", holidays: true }
    ],
    afterTableHead(y, m) {
      renderGapList(y, m);
    },
    resetGenCache,
    adjustMonthHours(empId, y, m, hours) {
      return t1NightAdjust(empId, y, m, hours);
    },
    afterShiftChange(dk, empId, v) {
      const eid = String(empId);
      const nk = nextDateKeyOf(dk);
      let nd = state.schedule[nk];
      if (v === 1 && !nd && nk.slice(0, 7) === dk.slice(0, 7)) nd = state.schedule[nk] = {};
      let pairChanged = false;
      const clearNextPin4 = (otherEid) => {
        if (state.pinned && state.pinned[nk] && state.pinned[nk][otherEid] === 4) {
          delete state.pinned[nk][otherEid];
          if (!Object.keys(state.pinned[nk]).length) delete state.pinned[nk];
          pairChanged = true;
        }
      };
      if (nd) {
        if (v === 1) {
          const cur2 = nd[eid] || 0;
          if (cur2 === 0 || cur2 === 4) {
            if (cur2 !== 4) {
              nd[eid] = 4;
              pairChanged = true;
            }
          }
          const today = state.schedule[dk] || {};
          for (const other in nd) {
            if (other !== eid && nd[other] === 4 && (today[other] || 0) !== 1) {
              nd[other] = 0;
              pairChanged = true;
              clearNextPin4(other);
            }
          }
        } else if (nd[eid] === 4) {
          nd[eid] = 0;
          pairChanged = true;
          clearNextPin4(eid);
        } else {
          clearNextPin4(eid);
        }
      } else {
        clearNextPin4(eid);
      }
      let c3Reallocated = false;
      if (v === 1 || v === 5) {
        const pd = prevDateKeyOf(dk);
        const pc = state.consemn && state.consemn[pd];
        if (pc && pc[eid] & 4) {
          const nm = pc[eid] & ~4;
          if (nm) pc[eid] = nm;
          else delete pc[eid];
          if (!Object.keys(pc).length) delete state.consemn[pd];
          pairChanged = true;
          c3Reallocated = fillConsemnC3(pd);
          if (c3Reallocated) pairChanged = true;
        }
      }
      if (pairChanged) {
        try {
          globalThis.saveState();
        } catch (e) {
        }
      }
      if (c3Reallocated) setStatus("Consemnul C3 de ieri a fost realocat automat.", "info");
      if (!state.consemn) return true;
      const cur = getConsemn(dk, empId);
      if (cur) {
        const allowed = consemnAllowedMasks(empId, dk, { weekend: isWeekendKey(dk), holiday: isHolidayKey(dk) });
        if (allowed.indexOf(cur) < 0) {
          setConsemn(dk, empId, 0);
          setStatus("Consemnul a fost scos — se suprapunea cu noua tură.", "info");
        }
      }
      return true;
    },
    // Avertismente la aplicarea concediului pe interval (înainte de înlocuire, cu confirmare):
    // scoaterea unui T4 sau a unui T1 cu T4 în ziua următoare schimbă orele perechii T1–T4.
    validateLeaveInterval(empId, targets) {
      const out = [];
      if (!Array.isArray(targets)) return out;
      const set = new Set(targets);
      const eid = String(empId);
      targets.forEach((dk) => {
        const v = (state.schedule[dk] || {})[eid] || 0;
        const pk = prevDateKeyOf(dk), nk = nextDateKeyOf(dk);
        const pv = (state.schedule[pk] || {})[eid] || 0;
        const nv = (state.schedule[nk] || {})[eid] || 0;
        if (v === 4 && pv === 1 && !set.has(pk)) {
          out.push("Ziua " + dk + ": T4 se înlocuiește — T1 din " + pk + " rămâne fără noapte (4h în loc de 12h).");
        }
        if (v === 1 && nv === 4 && !set.has(nk)) {
          out.push("Ziua " + dk + ": T1 se înlocuiește, iar T4 din " + nk + " se șterge automat.");
        }
      });
      return out;
    },
    // Concediul pe interval suprascrie ziua: curăță T4 din ziua următoare (și pinul aferent),
    // ca să nu rămână un cod 4 fără T1 în ziua anterioară.
    afterLeaveInterval(empId, changedKeys) {
      const eid = String(empId);
      if (!Array.isArray(changedKeys)) return;
      changedKeys.forEach((dk) => {
        if (((state.schedule[dk] || {})[eid] || 0) === 1) return;
        const nk = nextDateKeyOf(dk);
        const nd = state.schedule[nk];
        if (nd && nd[eid] === 4) {
          nd[eid] = 0;
          if (!Object.keys(nd).length) delete state.schedule[nk];
        }
        if (state.pinned && state.pinned[nk] && state.pinned[nk][eid] === 4) {
          delete state.pinned[nk][eid];
          if (!Object.keys(state.pinned[nk]).length) delete state.pinned[nk];
        }
      });
    },
    // „Curăță”: păstrează perechea T1→T4 când T1 e fixat manual, curăță T4 orfan (inclusiv pinul)
    // din luna curățată și din prima zi a lunii următoare.
    afterClearSchedule(y, m) {
      const dim = daysInMonth(y, m);
      const dropPin4 = (dayKey, eid) => {
        if (state.pinned && state.pinned[dayKey] && state.pinned[dayKey][eid] === 4) {
          delete state.pinned[dayKey][eid];
          if (!Object.keys(state.pinned[dayKey]).length) delete state.pinned[dayKey];
        }
      };
      for (let d = 1; d <= dim; d++) {
        const dk = dateKey(y, m, d);
        const day = state.schedule[dk];
        if (!day) continue;
        for (const eid in day) {
          if (day[eid] !== 1) continue;
          const nk = nextDateKeyOf(dk);
          const sameMonth = nk.slice(0, 7) === dk.slice(0, 7);
          const nd = state.schedule[nk];
          if (nd) {
            const cur = nd[eid];
            if (cur === void 0 || cur === 0 || cur === 4) {
              if (cur !== 4) nd[eid] = 4;
            }
          } else if (sameMonth) {
            state.schedule[nk] = {};
            state.schedule[nk][eid] = 4;
          }
        }
      }
      for (let d = 1; d <= dim; d++) {
        const dk = dateKey(y, m, d);
        const day = state.schedule[dk];
        if (!day) continue;
        const pk = prevDateKeyOf(dk);
        for (const eid in day) {
          if (day[eid] !== 4) continue;
          const prevV = (state.schedule[pk] || {})[eid] || 0;
          if (prevV === 1) continue;
          const prevMonthEmpty = !Object.keys(state.schedule).some((k) => k.slice(0, 7) === pk.slice(0, 7));
          if (d === 1 && prevMonthEmpty) continue;
          delete day[eid];
          dropPin4(dk, eid);
          if (!Object.keys(day).length) delete state.schedule[dk];
        }
      }
      const lastDk = dateKey(y, m, dim);
      const nfDk = nextDateKeyOf(lastDk);
      const nf = state.schedule[nfDk];
      if (nf) {
        for (const eid in nf) {
          if (nf[eid] !== 4) continue;
          const prevV = (state.schedule[lastDk] || {})[eid] || 0;
          if (prevV !== 1) {
            delete nf[eid];
            dropPin4(nfDk, eid);
          }
        }
        if (!Object.keys(nf).length) delete state.schedule[nfDk];
      }
    },
    decorateStats(st, empId) {
      const cs = consemnMonthStats(empId, state.currentYear, state.currentMonth);
      st.consCounts = cs.counts;
      st.consHours = cs.hours;
      st.extraHours = extraHoursFor(empId, state.currentYear, state.currentMonth);
      st.hours += st.extraHours;
      const sp = specialHours(empId, state.currentYear, state.currentMonth);
      st.nightHours = sp.night;
      st.weekendHours = sp.weekend;
      st.holidayHours = sp.holiday;
      st.nightWeekendHours = sp.nightWeekend;
      st.nightHolidayHours = sp.nightHoliday;
      st.sleHours = 2 * st.weekendHours + st.holidayHours;
      let tourCount = 0;
      for (const i of [1, 2, 3, 5, 6, 7, 8]) tourCount += st.counts[i] || 0;
      st.handoverHours = tourCount * 0.25;
    },
    table: {
      extraHeader: "",
      fixedCols: 4,
      leaveHeader: "Absențe",
      weekendHide: [9, 12, 13, 18, 19],
      // Instruire/EMP/SSM și CM(B)/CO(C) nu se planifică în weekend
      holidayHide: [9, 18, 19],
      // Instruire/EMP/SSM nici în zilele libere legale
      weekendDisplayL: [],
      // Catalogul DEDL, în ordinea ID-urilor 1–8, apoi motivele de absență/activități 9–19.
      shiftOrder: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
      sections(emps) {
        return [{ emps, cls: "", header: null }];
      },
      rowHead(emp) {
        const eid = Number(emp.id) || 0;
        return '<td class="emp-name-cell" tabindex="0" role="button" aria-label="Editează ' + escAttr(emp.name) + '" data-action="open-edit-employee" data-keydown="open-edit-employee" data-emp-id="' + eid + '">' + esc(emp.name) + (emp.easterCalendar === "catholic" ? ' <span class="badge" style="font-size:9px;background:var(--info-bg);color:var(--info-text);border-radius:8px;padding:1px 6px;font-weight:700" title="Calendar catolic pentru Paște">catolic</span>' : "") + "</td>";
      },
      // marcajul „T4” apare sub T1 doar când T1 are efectiv noaptea (cod 4 în ziua următoare
      // sau presupunerea de la sfârșitul lunii când luna următoare nu e generată).
      cellExtra(emp, dk) {
        return t1NightCredit(emp.id, dk) ? '<span class="t4-spill" data-tooltip="' + T4_SPILL_TIP + '">T4</span>' : "";
      },
      cellTip(emp, dk, v) {
        return dedlShiftTip(emp, dk, v);
      },
      // Rând secundar „Consemn” — date separate de state.schedule, în state.consemn.
      subRow: {
        rowClass: "consemn-row",
        head(emp) {
          return '<td class="sub-row-head" data-tooltip="Consemn: C1 06–14, C2 14–22, C3 22–06 (8h). În zilele lucrătoare doar C3; în weekend și sărbători legale C1, C2, C3.">↳ Consemn</td>';
        },
        value(emp, dk, ctx) {
          const v = getConsemn(dk, emp.id);
          return consemnAllowedMasks(emp.id, dk, ctx).indexOf(v) >= 0 ? v : 0;
        },
        options(emp, dk, ctx) {
          const allowed = consemnAllowedMasks(emp.id, dk, ctx).filter((v) => v > 0);
          const spill = getConsemn(prevDateKeyOf(dk), emp.id) & 4 ? "C3 ↶" : "";
          return [{ v: 0, label: spill }].concat(allowed.map((v) => ({ v, label: CONS_NAMES[v] })));
        },
        cellClass(emp, dk, v, ctx) {
          const spill = v === 0 && getConsemn(prevDateKeyOf(dk), emp.id) & 4;
          return ["cons-" + v, spill ? "cons-spill" : "", ctx.weekend ? "td-weekend" : "", ctx.holiday ? "td-holiday" : ""].filter(Boolean).join(" ");
        },
        cellTip(emp, dk, v) {
          return dedlConsemnTip(emp, dk, v);
        },
        action: "consemn-change",
        tail(emp) {
          const cs = consemnMonthStats(emp.id, state.currentYear, state.currentMonth);
          const tip = "Consemn în luna afișată: C1 " + cs.counts[1] + " · C2 " + cs.counts[2] + " · C3 " + cs.counts[3] + " (" + cs.hours + "h, C3 împărțit 2h + 6h la granița de zi)";
          return '<td class="hours-cell" style="font-size:12px" data-tooltip="' + escAttr(tip) + '">' + cs.hours + "h</td><td></td><td></td>";
        }
      }
    },
    // ── carduri și statistici ──
    summary: {
      info(expected, mn) {
        if (expected === null) return "";
        const norms = [...new Set(state.employees.map((e) => MODE2.expectedHoursFor(e, state.currentYear, state.currentMonth)).filter((n) => n !== null))];
        const normText = !norms.length ? String(expected) : Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + "–" + Math.max(...norms);
        return '<div style="font-size:13px;color:var(--text);padding:6px 10px;background:var(--ctrl-bg);border-radius:6px;display:inline-block">📅 ' + mn + " " + state.currentYear + " — <strong>" + normText + "h</strong> normă/dispecer</div>";
      },
      cardHeader(emp) {
        return '<span class="emp-card-name">' + esc(emp.name) + "</span>";
      },
      cardPills(emp, st, holCount) {
        const pillCls = [
          "",
          "pill-t1",
          "pill-t2",
          "pill-t3",
          "pill-t4",
          "pill-t5",
          "pill-t6",
          "pill-t7",
          "pill-t8",
          "pill-i",
          "pill-z",
          "pill-n",
          "pill-b",
          "pill-c",
          "pill-o",
          "pill-ed",
          "pill-cfp",
          "pill-m",
          "pill-emp",
          "pill-ssm"
        ];
        const pills = [];
        for (let i = 1; i <= 8; i++) {
          if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES2[i] + " ×" + st.counts[i] + "</span>");
        }
        for (let i = 9; i <= 19; i++) {
          if (st.counts[i]) pills.push('<span class="shift-pill ' + pillCls[i] + '">' + SHIFT_NAMES2[i] + " ×" + st.counts[i] + "</span>");
        }
        const consLabels = ["", "C1", "C2", "C3"];
        [1, 2, 3].forEach((i) => {
          if (st.consCounts && st.consCounts[i]) pills.push('<span class="shift-pill pill-c' + i + '">' + consLabels[i] + " ×" + st.consCounts[i] + "</span>");
        });
        if (st.consHours) pills.push('<span class="shift-pill" style="background:var(--ctrl-bg);color:var(--text-muted)" data-tooltip="Ore de consemn în luna afișată (C1/C2/C3 = 8h, C3 împărțit 2h+6h). Se socotesc separat și nu intră în orele lucrate, normă, ±, noapte, weekend, sărbători sau SLE.">Consemn ' + st.consHours + "h</span>");
        if (st.extraHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-extra-bg);color:var(--dedl-pill-extra-text);font-weight:700" data-tooltip="Ore adăugate manual pentru luna afișată. Intră doar în totalul de ore și în diferența față de normă; nu intră în normă, noapte, weekend, sărbători, SLE, predare sau consemn.">➕ Alte ore ' + st.extraHours + "h</span>");
        if (st.nightHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-night-bg);color:var(--dedl-pill-night-text)" data-tooltip="Ore lucrate în intervalul de noapte 22:00–06:00, inclusiv cele din weekend/sărbători">🌙 Noapte ' + st.nightHours + "h</span>");
        if (st.weekendHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-weekend-bg);color:var(--dedl-pill-weekend-text)" data-tooltip="Ore lucrate sâmbătă/duminică, inclusiv orele de noapte din weekend; o zi care e și sărbătoare legală intră la Sărb. h, nu și aici">📅 Weekend ' + st.weekendHours + "h</span>");
        if (st.holidayHours) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ore lucrate în sărbători legale, inclusiv orele de noapte din sărbători; prioritate față de weekend">🎉 Sărb. ' + st.holidayHours + "h</span>");
        if (st.sleHours) pills.push('<span class="shift-pill" style="background:var(--dedl-pill-sle-bg);color:var(--dedl-pill-sle-text)" data-tooltip="SLE = 2 × ore weekend + ore sărbători legale; orele sunt defalcate fără suprapunere (o zi care e și weekend și sărbătoare intră doar la Sărb. h)">SLE ' + st.sleHours + "h</span>");
        if (st.handoverHours) pills.push('<span class="shift-pill" style="background:var(--ctrl-bg);color:var(--text-muted)" data-tooltip="Predare/preluare tură = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1, nu se adună separat)">Predare ' + st.handoverHours + "h</span>");
        const holYear = holidayShiftsYear(emp.id, state.currentYear, state.currentMonth);
        if (holCount || holYear) pills.push('<span class="shift-pill" style="background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="Ture lucrate în sărbători legale: în luna afișată și de la 1 ianuarie până la sfârșitul ei">🎉 Ture sărb.: ' + holCount + " lună · " + holYear + " an</span>");
        return pills;
      },
      // Linia „An YYYY: ore / normă” — norma perioadei generate până la luna afișată, minus CO/CM luat.
      // Fără ea, cifra pe lună pare „sub normă” fără motiv: 20 de zile de CO legal = 120h mai puțin pe an.
      cardExtra(emp) {
        const t = ytdTotals(emp.id);
        if (!t.norm) return "";
        const pct = Math.round(100 * t.hours / t.norm);
        const year = state.currentYear;
        const scope = t.from === 1 ? "An " + year : year + " (din " + getMonthName(t.from).slice(0, 3) + ")";
        const deLa = t.from === 1 ? "1 ianuarie" : "prima lună generată (" + getMonthName(t.from) + ")";
        return '<div style="font-size:11px;color:var(--text-muted);margin:-3px 0 6px;cursor:help" data-tooltip="Ore lucrate de la ' + deLa + " până la sfârșitul lunii afișate, față de norma aceleiași perioade minus concediile care reduc norma (6h pe zi lucrătoare). Anul întreg are " + ytdNormYear(emp) + 'h de normă; fiecare zi de concediu scade 6h.">' + scope + ": <strong>" + t.hours + "h</strong> / " + t.norm + "h (" + pct + "%)" + (t.coDays ? " · concedii " + t.coDays + " z" : "") + (t.extra ? " · alte ore " + t.extra + "h" : "") + "</div>";
      },
      statsTable(expected) {
        const shiftCols = [1, 2, 3, 4, 5, 6, 7, 8];
        const absCols = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
        let html = '<table class="stat-table"><thead><tr><th style="text-align:left">Nume Prenume</th>' + shiftCols.map((i) => '<th title="' + SHIFT_NAMES2[i] + ' — total în lună">' + SHIFT_NAMES2[i] + "</th>").join("") + absCols.map((i) => '<th title="' + SHIFT_NAMES2[i] + ' — total în lună">' + SHIFT_NAMES2[i] + "</th>").join("") + '<th title="Consemn C1 (06:00–14:00)">C1</th><th title="Consemn C2 (14:00–22:00)">C2</th><th title="Consemn C3 (22:00–06:00)">C3</th><th title="Ore de consemn în luna afișată (se socotesc separat, nu reprezintă ore lucrate)">📟 Consemn</th><th title="Ture lucrate în zile de sărbătoare legală, în luna curentă">🎉 Sărb. ture</th><th title="Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate">🎉 Sărb. an</th><th title="Ore lucrate efectiv (ture + I/Z/O/CFP/EMP/SSM + alte ore; fără consemn)">Lucrate</th><th title="Ore adăugate manual pentru luna afișată; intră doar în total și în ±, nu în normă/noapte/weekend/sărbători/SLE">➕ Alte ore</th><th title="Normă lunară (minus concediile care reduc norma)">Normă</th><th title="Diferență față de normă (ore lucrate fără consemn)">±</th><th title="Ore de noapte din ture (fără consemn)">🌙 Noapte</th><th title="Ore lucrate în ture sâmbătă/duminică (fără consemn)">📅 Weekend</th><th title="Ore lucrate în ture în sărbători legale (fără consemn)">🎉 Sărb. h</th><th title="SLE = 2 × ore weekend + ore sărbători legale (fără consemn, fără suprapunere)">SLE</th><th title="Predare/preluare tură = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1)">Predare</th></tr></thead><tbody>';
        state.employees.forEach((emp) => {
          const { st, effExpected, diffStr, rowCls, hoursCls, holCount } = statRowInfo(emp, expected);
          html += '<tr class="' + rowCls + '"><td>' + esc(emp.name) + "</td>" + shiftCols.concat(absCols).map((i) => "<td>" + (st.counts[i] || "—") + "</td>").join("") + [1, 2, 3].map((i) => "<td>" + (st.consCounts && st.consCounts[i] || "—") + "</td>").join("") + '<td style="color:var(--dedl-stat-cons-text);font-weight:700">' + (st.consHours || "—") + "h</td><td" + (holCount ? ' style="color:var(--holiday-text);font-weight:700"' : "") + ">" + (holCount || "—") + '</td><td style="color:var(--text-muted)">' + (holidayShiftsYear(emp.id, state.currentYear, state.currentMonth) || "—") + '</td><td class="' + hoursCls + '">' + st.hours + 'h</td><td style="color:var(--dedl-stat-extra-text);font-weight:700">' + (st.extraHours || "—") + '</td><td style="color:var(--text-muted)">' + (effExpected !== null ? effExpected + "h" : "—") + '</td><td class="' + hoursCls + '">' + diffStr + '</td><td style="color:var(--dedl-stat-night-text);font-weight:700">' + (st.nightHours || "—") + '</td><td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (st.weekendHours || "—") + '</td><td style="color:var(--holiday-text);font-weight:700">' + (st.holidayHours || "—") + '</td><td style="color:var(--dedl-stat-sle-text);font-weight:700">' + (st.sleHours || "—") + '</td><td style="color:var(--text-muted)">' + (st.handoverHours || "—") + "</td></tr>";
        });
        return html + "</tbody></table>";
      },
      // Tabel cumulat pe anul afișat: de la 1 ianuarie până la luna afișată, doar lunile generate.
      // Aceleași coloane ca tabelul lunar, ca să compari rapid luna cu totalul anului.
      statsTableYear(y, m) {
        const emps = state.employees;
        if (!emps.length) return "";
        const counts = {};
        const consCounts = {};
        const consHours = {};
        const months = /* @__PURE__ */ new Set();
        emps.forEach((e) => {
          counts[e.id] = new Array(SHIFT_NAMES2.length).fill(0);
          consCounts[e.id] = [0, 0, 0, 0];
          consHours[e.id] = 0;
        });
        for (const dk in state.schedule) {
          if (+dk.slice(0, 4) !== y) continue;
          const mm = +dk.slice(5, 7);
          if (mm > m) continue;
          months.add(mm);
          const day = state.schedule[dk];
          emps.forEach((e) => {
            const v = day[String(e.id)];
            if (Number.isInteger(v) && v >= 0 && v < SHIFT_NAMES2.length) counts[e.id][v]++;
          });
        }
        for (const dk in state.consemn || {}) {
          if (+dk.slice(0, 4) !== y || +dk.slice(5, 7) > m) continue;
          const day = state.consemn[dk];
          emps.forEach((e) => {
            const v = day[String(e.id)];
            if (!Number.isInteger(v) || v <= 0 || v >= CONS_NAMES.length) return;
            if (v & 1) consCounts[e.id][1]++;
            if (v & 2) consCounts[e.id][2]++;
            if (v & 4) consCounts[e.id][3]++;
          });
        }
        for (let mm = 1; mm <= m; mm++) {
          emps.forEach((e) => {
            consHours[e.id] += consemnMonthStats(e.id, y, mm).hours;
          });
        }
        if (!months.size) return "";
        const holTitle = "Ture lucrate în sărbători legale de la 1 ianuarie până la sfârșitul lunii afișate";
        let html = '<table class="stat-table"><thead><tr><th style="text-align:left">Nume Prenume</th>' + [1, 2, 3, 4, 5, 6, 7, 8].map((i) => '<th title="' + SHIFT_NAMES2[i] + ' — total în an">' + SHIFT_NAMES2[i] + "</th>").join("") + [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => '<th title="' + SHIFT_NAMES2[i] + ' — total în an">' + SHIFT_NAMES2[i] + "</th>").join("") + '<th title="Consemn C1 — total în an">C1</th><th title="Consemn C2 — total în an">C2</th><th title="Consemn C3 — total în an">C3</th><th title="Ore de consemn în an (se socotesc separat, nu reprezintă ore lucrate)">📟 Consemn</th><th title="' + holTitle + '">🎉 Sărb. an</th><th title="Ore lucrate efectiv în an (fără consemn), până la sfârșitul lunii afișate">Lucrate an</th><th title="Ore adăugate manual în an, până la luna afișată; intră doar în total și în ±">➕ Alte ore an</th><th title="Norma anului până la luna afișată, minus concediile care reduc norma (6h pe zi lucrătoare)">Normă an</th><th title="Diferență față de normă, pe an (ore lucrate fără consemn)">±</th><th title="Ore de noapte în an din ture (fără consemn)">🌙 Noapte an</th><th title="Ore de weekend în an din ture (fără consemn)">📅 Weekend an</th><th title="Ore de sărbătoare în an din ture (fără consemn)">🎉 Sărb. h an</th><th title="SLE în an = 2 × ore weekend + ore sărbători (fără consemn, fără suprapunere)">SLE an</th><th title="Predare/preluare în an = 0,25h × numărul de ture T1–T3 și T5–T8 (codul T4 e continuarea nopții lui T1)">Predare an</th></tr></thead><tbody>';
        emps.forEach((emp) => {
          const c = counts[emp.id];
          const cc = consCounts[emp.id];
          const t = ytdTotals(emp.id);
          const sp = specialHoursYear(emp.id, y, m);
          const verdict = classifyHours(t.hours, t.norm);
          const rowCls = verdict === "over" || verdict === "under" ? "stat-row-bad" : verdict === "warn" ? "stat-row-warn" : "stat-row-ok";
          const hoursCls = verdict === "over" || verdict === "under" ? "stat-hours-bad" : verdict === "warn" ? "stat-hours-warn" : "stat-hours-ok";
          const diff = t.hours - t.norm;
          const diffStr = diff === 0 ? "=" : diff > 0 ? "+" + diff + "h" : diff + "h";
          const hol = holidayShiftsYear(emp.id, y, m);
          html += '<tr class="' + rowCls + '"><td>' + esc(emp.name) + "</td>" + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((i) => "<td>" + (c[i] || "—") + "</td>").join("") + [1, 2, 3].map((i) => "<td>" + (cc[i] || "—") + "</td>").join("") + '<td style="color:var(--dedl-stat-cons-text);font-weight:700">' + (consHours[emp.id] || "—") + "h</td><td" + (hol ? ' style="color:var(--holiday-text);font-weight:700"' : "") + ">" + (hol || "—") + '</td><td class="' + hoursCls + '">' + t.hours + 'h</td><td style="color:var(--dedl-stat-extra-text);font-weight:700">' + (t.extra || "—") + '</td><td style="color:var(--text-muted)">' + t.norm + 'h</td><td class="' + hoursCls + '">' + diffStr + '</td><td style="color:var(--dedl-stat-night-text);font-weight:700">' + (sp.night || "—") + '</td><td style="color:var(--dedl-stat-weekend-text);font-weight:700">' + (sp.weekend || "—") + '</td><td style="color:var(--holiday-text);font-weight:700">' + (sp.holiday || "—") + '</td><td style="color:var(--dedl-stat-sle-text);font-weight:700">' + (2 * sp.weekend + sp.holiday || "—") + '</td><td style="color:var(--text-muted)">' + (Math.round([1, 2, 3, 5, 6, 7, 8].reduce((n, i) => n + (c[i] || 0), 0) * 0.25 * 10) / 10 || "—") + "</td></tr>";
        });
        return html + "</tbody></table>";
      }
    },
    // ── export Excel ──
    excel: {
      extraHeaders: [],
      extraWidths: [],
      legendWrap: true,
      leaveHeader: "Absențe",
      title: (mn, y) => "Grafic dispecer DEDL — " + mn + " " + y,
      subtitle: (org) => orgSubtitle(org),
      normLine: (mn, y, expected) => {
        if (expected === null) return mn + " " + y + " — ? h normă/dispecer" + versionSuffix(y, state.currentMonth);
        const norms = [...new Set(state.employees.map((e) => MODE2.expectedHoursFor(e, y, state.currentMonth)).filter((n) => n !== null))];
        const txt = !norms.length ? String(expected) : Math.min(...norms) === Math.max(...norms) ? String(norms[0]) : Math.min(...norms) + "–" + Math.max(...norms);
        return mn + " " + y + " — " + txt + "h normă/dispecer" + versionSuffix(y, state.currentMonth);
      },
      weekendToL: [],
      extraCells() {
        return [];
      },
      dayText: (emp, dk, sv) => SHIFT_NAMES2[sv] + (sv === 1 && t1NightCredit(emp.id, dk) ? "\nT4" : ""),
      cellNote: (emp, dk) => t1NightCredit(emp.id, dk) ? T4_SPILL_TIP : "",
      // Totaluri suplimentare în pontaj: consemn separat + orele de noapte / weekend / sărbătoare.
      extraTotalHeaders: ["📟 Consemn", "➕ Alte ore", "🌙 Noapte", "📅 Weekend", "🎉 Sărb. h", "SLE", "Predare"],
      extraTotalCells(emp, st) {
        return [
          { value: st.consHours || 0, fg: "6C3483", bg: "F4ECF7" },
          { value: st.extraHours || 0, fg: "6C3483", bg: "F4ECF7" },
          { value: st.nightHours || 0, fg: "2C3E50", bg: "EAF0F6" },
          { value: st.weekendHours || 0, fg: "4A2C2C", bg: "F7EDED" },
          { value: st.holidayHours || 0, fg: "8A6510", bg: "FDF3D0" },
          { value: st.sleHours || 0, fg: "5B2C6F", bg: "F4ECF7" },
          { value: st.handoverHours || 0, fg: "4A5568", bg: "F7FAFC" }
        ];
      },
      // Rândul secundar de Consemn, sub fiecare angajat (aceleași valori ca în interfață).
      subRow: {
        label() {
          return "↳ Consemn";
        },
        value(emp, dk) {
          return getConsemn(dk, emp.id);
        },
        dayText(v) {
          return v ? CONS_NAMES[v] : "";
        },
        cellNote(emp, dk) {
          return getConsemn(prevDateKeyOf(dk), emp.id) & 4 ? "Continuarea consemnului C3 început ieri la 22:00 (00:00–06:00): 6h consemn în această zi." : "";
        },
        dayStyle(v) {
          const map = {
            0: { bg: "F7FAFC", fg: "4A5568" },
            1: { bg: "E8DAEF", fg: "6C3483" },
            2: { bg: "D5F5E3", fg: "1A7A3A" },
            3: { bg: "ABEBC6", fg: "145A32" },
            4: { bg: "AED6F1", fg: "154360" },
            5: { bg: "C39BD3", fg: "3B1F4A" },
            6: { bg: "1A5276", fg: "FFFFFF" },
            7: { bg: "1B2631", fg: "FFFFFF" }
          };
          return map[v] || map[0];
        },
        summary() {
          return ["", "", "", ""];
        }
      },
      legend: [
        ["T1  06-10 (4h + noaptea T4)", "D6EAF8", "1A5276"],
        ["T2  10-16 (6h)", "FDEBD0", "935116"],
        ["T3  16-22 (6h)", "AED6F1", "154360"],
        ["T4  22-06 (8h, în ziua precedentă)", "FAD7A0", "7E4D0E"],
        ["T5  06-10 (4h)", "D4EFDF", "145A32"],
        ["T6  10-16 (6h)", "FCF3CF", "7D6608"],
        ["T7  16-22 (6h)", "E8DAEF", "6C3483"],
        ["T8  08-16 (8h)", "D1F2EB", "117A65"],
        ["I  Instruire (6h)", "F0F4F8", "2C3E50"],
        ["Z  Zi de 6h", "FFF3B0", "7D6608"],
        ["N  Nemotivat", "D5DBDB", "4A5568"],
        ["B  Concediu boală", "E8E8E8", "555555"],
        ["C  Concediu odihnă", "E8D5F5", "6C3483"],
        ["O  Obligații cetățenești / activitate sindicală (6h)", "D6EAF8", "1A5276"],
        ["ED  Evenimente deosebite (reduce norma)", "F5CBA7", "7E4D0E"],
        ["CFP  Fără salar (6h lucrate)", "D5DBDB", "2C3E50"],
        ["M  Maternitate (reduce norma)", "F9E79F", "7D6608"],
        ["EMP  Examinare medicală periodică (6h lucrate)", "D5F5E3", "1A7A3A"],
        ["SSM  Examinare SSM (6h lucrate)", "D4F1F4", "0B5563"],
        ["C1  06-14 consemn", "E8DAEF", "6C3483"],
        ["C2  14-22 consemn", "D5F5E3", "1A7A3A"],
        ["C3  22-06 consemn", "AED6F1", "154360"],
        ["C1/C3  06-14 + 22-06 (16h)", "C39BD3", "3B1F4A"],
        ["L  Liber", "F0F0F0", "666666"]
      ],
      signatures: () => orgSignatures(getOrg()).map((s) => [s.label, s.name || "—"])
    },
    // ── organizația: scheletul e în nucleu; aici câmpurile editabile (bifă + denumire) și textele ──
    org: {
      defaults() {
        return { formatia: "", sefFOL: "", responsabilTehnic: "", aprobat: "", judet: "", entitate: ORG_DEFAULT_ENTITY, labels: {}, off: {} };
      },
      normalize(org) {
        const labels = {};
        if (org.labels && typeof org.labels === "object" && !Array.isArray(org.labels)) {
          for (const k in org.labels) {
            if (typeof org.labels[k] === "string") labels[k] = org.labels[k];
          }
        }
        org.labels = labels;
        const off = {};
        if (org.off && typeof org.off === "object" && !Array.isArray(org.off)) {
          for (const k in org.off) {
            if (org.off[k]) off[k] = true;
          }
        }
        org.off = off;
        if (typeof org.entitate !== "string") org.entitate = ORG_DEFAULT_ENTITY;
      },
      subtitle(org) {
        return orgSubtitle(org);
      },
      title(org) {
        return "Grafic dispecer DEDL" + (orgOn(org, "formatia") && org.formatia ? " — " + org.formatia : "") + (org.entitate ? " - " + org.entitate : "");
      },
      signatures(org) {
        return orgSignatures(org).map((s) => ({ id: s.id, html: esc(s.label) + "<br>" + esc(s.name || "—") }));
      },
      fillForm(org) {
        document.getElementById("org-entitate").value = org.entitate;
        document.getElementById("org-fields").innerHTML = ORG_FIELDS.map(
          (f) => '<div class="org-row' + (orgOn(org, f.key) ? "" : " off") + '" id="org-row-' + f.key + '"><div class="org-row-head"><input type="checkbox" id="org-on-' + f.key + '" data-change="toggle-org-field" data-org-field="' + escAttr(f.key) + '"' + (orgOn(org, f.key) ? " checked" : "") + ' title="Câmp activ — debifat: nu apare în antet, print și Excel"><input type="text" class="org-lbl" id="org-lbl-' + f.key + '" value="' + escAttr(orgLabel(org, f.key)) + '" placeholder="' + escAttr(f.label) + '" title="Denumirea câmpului (editabilă)"></div><input type="text" class="org-val" id="org-val-' + f.key + '" style="width:100%" value="' + escAttr(org[f.key] || "") + '" placeholder="' + escAttr(f.valPh) + '"' + (orgOn(org, f.key) ? "" : " disabled") + "></div>"
        ).join("");
      },
      readForm(prev) {
        const org = { entitate: document.getElementById("org-entitate").value.trim(), labels: {}, off: {}, configured: true };
        ORG_FIELDS.forEach((f) => {
          org[f.key] = document.getElementById("org-val-" + f.key).value.trim();
          const lbl = document.getElementById("org-lbl-" + f.key).value.trim();
          if (lbl && lbl !== f.label) org.labels[f.key] = lbl;
          if (!document.getElementById("org-on-" + f.key).checked) {
            org.off[f.key] = true;
            if (!org[f.key]) org[f.key] = prev[f.key] || "";
          }
        });
        return org;
      },
      focusId: "org-entitate"
    },
    helpMode: "dedl",
    // modul de manual deschis implicit (cheia din MANUALS),
    // ── markup specific modului (inserat în șablonul din js/shell.js) ──
    shell: {
      titleLine: `      <span>Grafic dispecer DEDL — <span id="month-title"></span></span>`,
      controlsAndAddModal: `      <span style="font-size:11px;font-weight:600;color:var(--text-muted);padding:4px 10px;border-radius:6px;background:var(--ctrl-bg)" data-tooltip="Acoperirea celor 4 ture principale (24h) este asigurată automat: T1, T2, T3 și T4. T5–T8 sunt suplimentare, manuale.">🔁 Acoperire 24h automată — T1 (06–10), T2 (10–16), T3 (16–22), T4 (22–06)</span>
      <span style="flex:1"></span>
        <button class="btn btn-primary btn-sm" data-action="start-generation" data-tooltip="Pornește generarea graficului pentru luna și anul selectate">▶ Generare</button>
        <button class="btn btn-primary btn-sm" data-action="generate-six-months" data-tooltip="Completează semestrul I (ianuarie–iunie), apoi semestrul II (iulie–decembrie); lunile deja complete rămân neatinse, echilibrarea continuă din ianuarie">▶▶ 6 luni</button>
        <button class="btn btn-outline btn-sm" id="btn-prev-day" data-action="prev-day" style="display:none" data-tooltip="Întoarce cu o zi înapoi, pentru a regenera ultima zi dacă rezultatul nu e satisfăcător">←</button>
        <button class="btn btn-outline btn-sm" id="btn-next-day" data-action="generate-next-day" style="display:none" data-tooltip="Generează doar ziua curentă și avansează — verificare pas cu pas">Ziua →</button>
        <button class="btn btn-success btn-sm" id="btn-generate-all" data-action="generate-all" style="display:none" data-tooltip="Generează dintr-odată toate zilele rămase din lună">Generare totală →</button>
        <button class="btn btn-warning btn-sm" data-action="clear-schedule" data-tooltip="Șterge turele generate pentru luna curentă; I, Z, N, B, C, O, ED, CFP, M, EMP și SSM introduse și turele fixate manual se păstrează (dispecerii rămân)">✕ Curăță</button>
        <button class="btn btn-success btn-sm" id="add-emp-btn" data-action="open-add-employee" data-tooltip="Adaugă un dispecer nou">+ Dispecer</button>
    </div>
  </div>

  <!-- Modal adăugare dispecer -->
      <div id="add-emp-modal" class="modal-overlay" style="display:none" data-action="backdrop-add-employee">
    <div class="modal-content">
      <h3>Adaugă dispecer</h3>
      <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume<input type="text" id="new-emp" placeholder="Nume dispecer" data-keydown="add-employee-key"></label>
      <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
        <select id="new-emp-easter">
          <option value="orthodox">Ortodox</option>
          <option value="catholic">Catolic</option>
        </select>
      </label>`,
      orgAndExtraModals: `  <!-- Modal setări organizație: denumirile câmpurilor sunt editabile, iar fiecare câmp se poate dezactiva -->
      <div id="org-modal" class="modal-overlay" style="display:none" data-action="backdrop-org">
    <div class="modal-content" style="max-width:460px;max-height:90vh;overflow-y:auto">
      <h3>⚙️ Setări organizație</h3>
      <label>Entitate (apare în antet, titlu și Excel)
        <input type="text" id="org-entitate" placeholder="ex: Delgaz Grid S.A">
      </label>
      <div class="org-hint">Bifa din stânga fiecărui câmp îl activează / dezactivează (dezactivat = nu apare în antet, print și Excel). Denumirea câmpului se poate edita.</div>
      <div id="org-fields"></div>
      <div class="modal-buttons">
        <button class="btn btn-outline" data-action="close-org-modal">Anulează</button>
        <button class="btn btn-success" data-action="save-org-settings">Salvează</button>`,
      gapList: `    <div id="gap-list" class="no-print" style="padding:0 0 8px;font-size:12px;color:var(--warning-text);font-weight:600"></div>`,
      exportTooltips: `        <button data-action="export-month" data-tooltip="Exportă DOAR luna afișată acum (grafic + dispeceri) într-un fișier mic, ușor de trimis cuiva">💾 Descarcă doar luna curentă <span class="tb-dd-hint">JSON</span></button>
        <button data-action="export-full" data-tooltip="Exportă TOATE lunile salvate, toți dispecerii și toate setările — backup complet al aplicației">💿 Descarcă tot (backup complet) <span class="tb-dd-hint">JSON</span></button>
        <div class="tb-dd-sep"></div>
        <button data-action="load-json" data-tooltip="Deschide un fișier JSON exportat de aici — recunoaște automat dacă e o lună sau un backup complet">📂 Încarcă fișier (lună sau backup)</button>
        <button data-action="choose-import-employees" data-tooltip="Adaugă dispeceri dintr-un alt fișier JSON, fără să șteargă graficul sau dispecerii existenți">👥 Adaugă dispeceri din fișier</button>`,
      devNote: ``,
      leaveBaseOptions: ``,
      leaveInstOption: `          <option value="9">I — Instruire (6h)</option>
          <option value="10">Z — Zi de 6h</option>
          <option value="11">N — Nemotivat</option>
          <option value="12">B — Concediu boală</option>
          <option value="13">C — Concediu odihnă</option>
          <option value="14">O — Obligații cetățenești / activitate sindicală</option>
          <option value="15">ED — Concediu evenimente deosebite (reduce norma)</option>
          <option value="16">CFP — Concediu fără salar (6h lucrate)</option>
          <option value="17">M — Concediu maternitate (reduce norma)</option>
          <option value="18">EMP — Examinare medicală periodică (6h lucrate)</option>
          <option value="19">SSM — Examinare SSM (6h lucrate)</option>`,
      editModalBody: `    <h3>Editează dispecer</h3>
    <label data-tooltip="Numele complet al dispecerului — apare în tabel, carduri și exporturi.">Nume: <input type="text" id="modal-emp-name"></label>
    <label data-tooltip="Calendarul sărbătorilor mobile de Paște pentru acest angajat.">Calendar Paște
      <select id="modal-emp-easter">
        <option value="orthodox">Ortodox</option>
        <option value="catholic">Catolic</option>
      </select>
    </label>
    <label data-tooltip="Ore adăugate manual pentru luna afișată (ex. ore lucrate în afara graficului sau corecții). Intră doar în totalul de ore și în diferența față de normă; nu modifică norma, noaptea, weekendul, sărbătorile, SLE, predarea sau consemnul.">Alte ore — <span id="modal-emp-extra-month"></span>
      <input type="number" id="modal-emp-extra" min="0" step="0.5" placeholder="0">
    </label>
    <div id="leave-interval-section" style="margin-bottom:12px">
      <div data-tooltip="Setează un motiv de absență/instruire pentru toate zilele din interval dintr-o dată, în loc să dai click pe fiecare celulă. Suprascrie orice era setat înainte în acele zile." style="font-size:13px;font-weight:600;margin-bottom:6px;color:var(--heading);cursor:help;display:inline-block">🏖️ Absență / instruire pe interval: ℹ️</div>`
    }
  };
  var CHANGELOG2 = {
    "V2026.12.26": {
      title: "Corecturi după audit: T1 la graniță de lună, fairness, consemn și UI",
      items: [
        { icon: "🌙", text: "T1 pe ultima zi a lunii păstrează cele 6h de după miezul nopții și în luna următoare (statistici și total anual); la 1 ianuarie echitatea pornește de la 0h din anul curent." },
        { icon: "⚖️", text: "Redistribuirea automată folosește aceeași bază de ore ca generatorul; schimbarea consemnului manual resetează cache-ul de echitate; T1/T5 după un C3 realocă automat C3-ul de ieri." },
        { icon: "⚠️", text: "Concediul pe interval avertizează când scoate un T4 (T1 rămâne fără noapte); navigarea pe zile, Excel „Normă”, printul statisticilor, tooltipurile și etichetele accesibile au fost corectate." },
        { icon: "🧹", text: "Concediile snapshotate (genCOCM/preservedCOCM) sunt validate și curățate la ștergerea angajatului/import; valorile invalide din backup nu mai ajung în grafic." }
      ]
    },
    "V2026.12.25": {
      title: "T4 se poate șterge direct; curățare pereche T1–T4 și pinuri",
      items: [
        { icon: "🗑️", text: "T4 se poate scoate sau schimba direct din dropdown, cu avertisment: T1 din ziua anterioară rămâne fără noapte (4h în loc de 12h). Adăugarea unui T4 fără T1 ieri rămâne blocată." },
        { icon: "🧹", text: "Curățare corectă a T4 și a pinului aferent: la ștergerea T1, la concediul pe interval, la „Curăță” (păstrează T4 lângă T1 fixat și curăță T4/pinurile orfane, inclusiv la granița de lună). Pinul fantomă nu mai readuce T4 la regenerare." }
      ]
    },
    "V2026.12.24": {
      title: "Din Z nu se poate trece în T3",
      items: [
        { icon: "🚫", text: "Dacă un dispecer are Z într-o zi, nu mai poate primi T3 în ziua următoare — blocat atât la generarea automată, cât și la editare manuală (inclusiv pe interval)." },
        { icon: "✅", text: "Invers rămâne permis: T3 într-o zi → Z a doua zi." }
      ]
    },
    "V2026.12.23": {
      title: "Generarea pe 6 luni nu mai blochează browserul",
      items: [
        { icon: "⚡", text: "Statisticile cumulative din generare (ore, weekend/sărbători, ture, consemn) se calculează incremental, nu prin rescanarea întregului grafic la fiecare zi și candidat." },
        { icon: "💾", text: "În timpul generării pe 6 luni se salvează o dată pe lună, nu la fiecare zi." },
        { icon: "⏳", text: 'Butonul „6 luni" generează pe bucăți mici, cu mesaj de progres, și cedează controlul browserului între bucăți — pagina rămâne responsivă.' }
      ]
    },
    "V2026.12.22": {
      title: "Ore defalcate fără suprapunere: weekendul care e și sărbătoare intră la Sărb. h",
      items: [
        { icon: "🧮", text: "Orele sunt unice: fiecare oră lucrată intră o singură dată în defalcare. Dacă ziua este sărbătoare legală, intră la Sărb. h (chiar dacă e și sâmbătă/duminică); altfel, dacă e weekend, intră la Weekend." },
        { icon: "📊", text: "SLE = 2 × Weekend + Sărb. h, fără dublarea sau triplarea orelor; turele („Sărb. ture”) rămân numărate separat." }
      ]
    },
    "V2026.12.21": {
      title: "Sărbătoare legală în weekend (înlocuit în V2026.12.22)",
      items: [
        { icon: "🎉", text: "Varianta cu orele în ambele coloane a fost înlocuită în V2026.12.22 cu defalcarea fără suprapunere (prioritate sărbătoarea)." },
        { icon: "🌙", text: "T4 care traversează zilele se împarte pe zile calendaristice: 2h în ziua de start și 6h în ziua următoare (inclusiv la granița de lună), iar partea din ziua de sărbătoare intră la Sărb. h din orele efectiv lucrate." }
      ]
    },
    "V2026.12.20": {
      title: "Ore T1+T4 împărțite pe zile calendaristice",
      items: [
        { icon: "🌙", text: "T1+T4 dă 6h în ziua de start (4h T1 + 2h T4 22–24) + 6h a doua zi (00–06), inclusiv la granița de lună, ca la Dispecer." }
      ]
    },
    "V2026.12.19": {
      title: "Teme selectabile pentru interfață",
      items: [
        { icon: "🎨", text: "Selectorul Temă din antet oferă 12 variante în 6 colecții — Clasic, Nord, Catppuccin, Gruvbox, Solarized și UniFi — fiecare cu variantă luminoasă și întunecată, plus opțiunea Automat, care urmează setarea sistemului." },
        { icon: "💾", text: "Alegerea se salvează în browser și se păstrează între pagini; la print se folosește mereu tema deschisă, iar exportul Excel rămâne independent de tema interfeței." }
      ]
    },
    "V2026.12.18": {
      title: "Consemn C3 completat după generarea zilei următoare",
      items: [
        { icon: "📟", text: "Când C3-ul unei zile este scos pentru că persoana are a doua zi T1/T5, aplicația realocă C3-ul acelei zile unui angajat disponibil, ca să nu rămână goluri artificiale." }
      ]
    },
    "V2026.12.17": {
      title: "Consemn cu calendare diferite",
      items: [
        { icon: "📟", text: "Când o zi este sărbătoare doar pentru o parte dintre angajați, C1/C2 se dau preferențial celor care o consideră sărbătoare. Dacă nu există destui eligibili, un angajat disponibil poate prelua C1/C2 prin fallback, cu avertisment sub tabel." },
        { icon: "⚠️", text: "Sub tabel apar avertismente și pentru consemnul rămas incomplet (C1/C2/C3), ca să poată fi completat manual." }
      ]
    },
    "V2026.12.16": {
      title: "Statistici, Excel și print",
      items: [
        { icon: "📊", text: "Coloana „Nume Prenume” din tabelele de statistici nu mai este trunchiată; pe ecrane mici tabelele se pot derula orizontal." },
        { icon: "📐", text: "Exportul Excel are chenare fine între celule (inclusiv rândul Consemn), iar logo-ul păstrează raportul original." },
        { icon: "🖨️", text: "Printul/PDF folosește un font explicit pentru iconițele emoji și păstrează fundalurile pastilelor; iconițele din Excel au font dedicat." }
      ]
    },
    "V2026.12.15": {
      title: "Generator echilibrat, consemn corect și securitate",
      items: [
        { icon: "🔁", text: "Cu 5–6 dispeceri fără absențe/fixări se folosește ciclul determinist T1 → T4 → liber → T3 → T2; la 7+ echilibrarea ține cont prioritar de weekenduri/sărbători pe zilele speciale." },
        { icon: "🛌", text: "După T4 urmează o zi liberă (când există suficienți oameni), iar C3 nu mai poate fi urmat imediat de T1/T5." },
        { icon: "📅", text: "CM/CO nu se mai extind automat în weekend la generare; T4 „virtual” din prima zi nu mai adaugă ore de weekend/sărbătoare/SLE." },
        { icon: "🧮", text: "Predarea/preluarea este exact 0,25h × ture; „Alte ore” dintr-o lună fără grafic intră în totalul anual; norma afișată respectă calendarul fiecărui angajat." },
        { icon: "🔐", text: "Importurile din Dispecer/Exploatare sunt respinse; măștile de consemn invalide sunt eliminate; T4 fără T1 este blocat, iar un T1 manual creează T4 în ziua următoare." }
      ]
    },
    "V2026.12.14": {
      title: "Restricții weekend/sărbători: Instruire, EMP, SSM, CM și CO",
      items: [
        { icon: "📅", text: "Instruirea (I), EMP și SSM nu se mai pot planifica în weekend sau în zilele libere legale — nici manual din celulă, nici pe interval." },
        { icon: "🛌", text: "CM (B) și CO (C) nu se mai pot planifica sâmbăta și duminica — nici manual, nici pe interval." },
        { icon: "🚫", text: "Opțiunile sunt ascunse în dropdown, iar încercarea de setare este blocată cu mesaj." }
      ]
    },
    "V2026.12.13": {
      title: "Echitate doar pe orele lucrate",
      items: [
        { icon: "⚖️", text: "La echitatea generării turelor se compară doar orele lucrate (ture + activități de 6h + noaptea T1/T4), fără orele de consemn. Consemnul rămâne echilibrat separat, după orele lui." }
      ]
    },
    "V2026.12.12": {
      title: "Calcule verificate: T1/T4, predare și ture în sărbători",
      items: [
        { icon: "🌙", text: "T1 fără T4 nu mai adaugă 2h de noapte la weekend/sărbători, iar T4 fără T1 nu mai adaugă 6h; T1+T4 se împarte corect 6h + 6h între zilele calendaristice." },
        { icon: "🔁", text: "Predare/preluare și „Ture sărbători” numără doar turele T1–T8, nu activitățile de 6h (I/Z/O/CFP/EMP/SSM)." }
      ]
    },
    "V2026.12.11": {
      title: "Consemnul se socotește separat",
      items: [
        { icon: "📟", text: "Consemnul (C1/C2/C3) nu mai reprezintă ore lucrate: nu intră în Lucrate, normă, ±, Noapte, Weekend, Sărb. h sau SLE." },
        { icon: "📊", text: "Orele de consemn apar separat: pe carduri, în coloana „📟 Consemn” din statisticile lunii/anului și în Excel." }
      ]
    },
    "V2026.12.10": {
      title: "T4 rămâne cuplat cu T1",
      items: [
        { icon: "🌙", text: "T4 poate fi pus doar aceleiași persoane care are T1 în ziua anterioară — nu mai poate fi atribuit altei persoane." },
        { icon: "🔗", text: "Când fixezi un T1, T4 din ziua următoare se mută automat pe aceeași persoană; când scoți T1, T4 orfan se curăță automat." }
      ]
    },
    "V2026.12.9": {
      title: "Fără weekend liber legat + carduri corecte",
      items: [
        { icon: "📅", text: "Am eliminat constrângerea și avertismentul „weekend liber legat”: generatorul nu mai favorizează oamenii care și-ar pierde ultimul weekend complet liber, iar sub tabel nu mai apare avertismentul aferent." },
        { icon: "📈", text: "Cardurile afișează procentul real față de normă și când orele depășesc norma (ex. 154%), nu îl mai blochează la 100%." },
        { icon: "📟", text: "Eticheta consemnului din carduri este corectă: C1, C2, C3 (înainte C3 apărea ca C1/C2)." }
      ]
    },
    "V2026.12.8": {
      title: "Instruire în loc de Instrucția",
      items: [
        { icon: "🏷️", text: "Codul I apare acum ca „Instruire” (în loc de „Instrucția”) în legendă, dropdown, manual și Excel." }
      ]
    },
    "V2026.12.7": {
      title: "EMP și SSM în DEDL + legendă Excel corectată",
      items: [
        { icon: "🩺", text: "Coduri noi în Absențe: EMP — Examinare medicală periodică (6h lucrate) și SSM — Examinare SSM (6h lucrate). Sunt disponibile în dropdown, pe interval, în carduri, statistici, legende și Excel; nu reduc norma și se păstrează la regenerare." },
        { icon: "📊", text: "Legenda Excel DEDL este aliniată pe grupe: „Alte ore” nu mai deplasează coloanele, astfel încât Consemnul afișează C1/C2/C3/C1/C3, iar Turele includ L." }
      ]
    },
    "V2026.12.6": {
      title: "Versionarea graficului",
      items: [
        { icon: "🗂️", text: "Buton „Versiuni”: salvezi estimativ sau final, vezi istoricul pe lună, restaurezi și compari cu starea curentă." },
        { icon: "🔒", text: "Finalul publicat rămâne păstrat; modificările ulterioare apar ca „modificat” și pot fi publicate ca revizie." },
        { icon: "💾", text: "Snapshot automat înainte de generare, „Curăță”, import, restaurare și ștergere angajat. Se păstrează ultimele 8 auto în total; finalurile nu se șterg automat." },
        { icon: "✏️", text: "Versiunile pot fi redenumite și li se pot adăuga observații, inclusiv după ce au fost publicate ca final." },
        { icon: "📊", text: "Excel și exportul de lună includ versiunea curentă: Estimativ sau Final vN." }
      ]
    },
    "V2026.12.5": {
      title: "Manual în pagină nouă + legendă Excel aranjată",
      items: [
        { icon: "📖", text: "Manualul are o fereastră mai lată și un buton „Deschide în pagină nouă” (manual.html), cu toate modulele și filele." },
        { icon: "📊", text: "În Excel legenda este grupată pe coloane (Ture / Consemn / Absențe), cu titluri colorate și spațiu între grupe; zilele libere au rândul lor separat." },
        { icon: "🏷️", text: "Stilurile legendei pe coloane sunt acum comune tuturor modulelor." },
        { icon: "🔽", text: "În selectorul „Modul”, opțiunea Dispecer apare ca „Dispecer DED” (doar în pagini)." },
        { icon: "📏", text: "Coloanele de zi se adaptează după lățimea ecranului (țintă 1600px); am eliminat și scrollbar-ul cauzat de coloana sticky." },
        { icon: "🎨", text: "Contrast corect și mai blând pe weekend/sărbători: C3 are fundal albastru deschis, C1/C3 lavandă, iar culorile nu mai sunt acoperite de fundalul de weekend." },
        { icon: "📐", text: "T1 + T4: marcajul T4 este acum suprapus discret în colțul celulei, ca să nu mai intre în chenarul de sărbătoare sau weekend." }
      ]
    },
    "V2026.12.4": {
      title: "T4 mai clar: marcaj condiționat și avertismente",
      items: [
        { icon: "🌙", text: "Marcajul „T4” de sub T1 apare acum doar când T1 are efectiv noaptea (cod 4 în ziua următoare sau presupunerea de la sfârșitul lunii). La fel și în Excel." },
        { icon: "⚠️", text: "Avertismente la editare: T1 fără T4 în ziua următoare (se contorizează doar 4h, nu 12h) și T4 fără T1 în ziua anterioară (0h, fără ore de noapte)." },
        { icon: "🔗", text: "Avertismente și când se rupe o pereche existentă: schimbi T1 cu T4 în ziua următoare sau scoți T4 de după un T1." },
        { icon: "📌", text: "Convenția rămâne neschimbată: T1 în ziua de start, codul 4 în ziua următoare; T1 are 12h, codul 4 are 0h. T4 rămâne selectabil manual, dar nu se fixează cu 📌." }
      ]
    },
    "V2026.12.3": {
      title: "Alte ore (AH) + coduri de absență clarificate",
      items: [
        { icon: "➕", text: "„Alte ore” — câmp manual pe angajat și lună, în modalul de editare. Se adaugă la orele lucrate și la diferența ±, dar nu modifică norma, noaptea, weekendul, sărbătorile, SLE, predarea sau consemnul; se păstrează la „Curăță” și regenerare." },
        { icon: "📊", text: "„Alte ore” apare pe carduri, în tabelele de statistici (lună și an) și ca o coloană separată în Excel; intră în exportul de lună, backup-ul complet și import." },
        { icon: "🏖️", text: "Coduri clarificate: O = obligații cetățenești / activitate sindicală (6h); CFP = 6h lucrate; ED = 0h și reduce norma; M = 0h și reduce norma; N = 0h fără reducere. Catalogul rămâne cele 9 absențe existente." },
        { icon: "📥", text: "Import tolerant: codurile scrise cu litere (i, c, fp, CFP etc.) și T1–T8 sunt recunoscute; FP devine CFP, literele mici se normalizează, iar codurile necunoscute sunt raportate ca valori ignorate." }
      ]
    },
    "V2026.12.2": {
      title: "Sărbători editabile, Calendar Paște per angajat, legendă pe coloane",
      items: [
        { icon: "🎉", text: "Pagina comună „Sărbători”: zile de bază 2027–2030, dezactivare, adăugare/editare zile noi și reset pe an, valabile pentru toate modulele." },
        { icon: "⛪", text: "Fiecare dispecer are „Calendar Paște” (Ortodox/Catolic). Pentru cel catolic, zilele mobile de Paște se înlocuiesc, iar norma, orele de sărbătoare, statisticile și Consemnul folosesc calendarul lui." },
        { icon: "🧱", text: "Legenda este acum pe coloane — Ture, Consemn, Absențe, Zile libere — și se poate plia/desfășura." },
        { icon: "📟", text: "Consemnul suportă C1/C3 (16h pe aceeași persoană) doar în weekend/sărbători; în zilele lucrătoare rămâne doar C3." }
      ]
    },
    "V2026.12.1": {
      title: "Mod nou: Dispecer DEDL",
      items: [
        { icon: "🆕", text: "Aplicație separată pentru graficul dispecerilor DEDL, pornită ca variantă a modulului Dispecer." },
        { icon: "🔒", text: "Date complet separate: chei proprii de stocare, organizație proprie și import/export independent." },
        { icon: "🕐", text: "Catalog nou de ture: T1 06–10, T2 10–16, T3 16–22, T4 22–06, T5 06–10, T6 10–16, T7 16–22, T8 08–16. T1–T4 se generează automat (4 oameni/zi); T5–T8 sunt suplimentare, manuale." },
        { icon: "🌙", text: "T4 este marcajul de terminare a nopții (cod 4 în ziua de după T1): cele 8h de noapte se contorizează în ziua de start, iar codul 4 are 0h. La granița de lună, T1 din ultima zi își păstrează noaptea în luna respectivă." },
        { icon: "🏖️", text: "Motive de absență: I/Z/O/CFP = 6h lucrate; B/C/ED/M reduc norma cu 6h pe zi lucrătoare; N = 0h, fără reducere de normă." },
        { icon: "📟", text: "Rând separat de Consemn pentru fiecare dispecer: C3 în zile lucrătoare; C1, C2 și C3 în weekend și sărbători legale (8h fiecare), generat automat și echilibrat." },
        { icon: "🌙", text: "Pontaj special: orele de noapte, de weekend și de sărbătoare apar separat în statistici și în Excel; o oră de noapte din weekend/sărbătoare contează în ambele categorii. S-au adăugat SLE (2×SD + SL) și predare/preluare (0,25h/tură)." }
      ]
    }
  };
  var SHIFT_NAMES2 = ["L", "T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "I", "Z", "N", "B", "C", "O", "ED", "CFP", "M", "EMP", "SSM"];
  var SHIFT_HOURS2 = [0, 4, 6, 6, 0, 4, 6, 6, 8, 6, 6, 0, 0, 0, 6, 0, 6, 0, 6, 6];
  var CONS_NAMES = ["", "C1", "C2", "C1/C2", "C3", "C1/C3", "C2/C3", "C1/C2/C3"];
  var CONS_HOURS = [0, 8, 8, 16, 8, 16, 16, 24];
  var CONS_SPAN = { 1: [6, 14], 2: [14, 22], 4: [22, 30] };
  var CONS_SPILL_H = 6;
  var SHIFT_PARTS = {
    1: [[6, 10], [22, 30]],
    2: [[10, 16]],
    3: [[16, 22]],
    4: [[0, 6]],
    // T1 include noaptea; T4 = terminarea ei
    5: [[6, 10]],
    6: [[10, 16]],
    7: [[16, 22]],
    8: [[8, 16]]
  };
  var CONS_PARTS = {
    1: [[6, 14]],
    2: [[14, 22]],
    3: [[6, 14], [14, 22]],
    4: [[22, 30]],
    5: [[6, 14], [22, 30]],
    6: [[14, 22], [22, 30]],
    7: [[6, 14], [14, 22], [22, 30]]
  };
  var NIGHT_PARTS = { 4: [[22, 30]] };
  var T4_SPILL_TIP = "Tura T4 (22:00–06:00) se împarte pe zile calendaristice: 2h în ziua de start (22:00–24:00) + 6h în ziua următoare (00:00–06:00). Cu T1, cele 12h se socotesc 6h în ziua T1 (4h T1 + 2h noapte) + 6h în ziua cu codul 4. La ultima zi de lună, dacă luna următoare nu e generată, se presupune continuarea nopții.";
  function dedlShiftTip(emp, dk, v) {
    if (v === 0) return "Liber.";
    if (v === 1) {
      const night = t1NightCredit(emp.id, dk);
      return night ? "T1 06:00–10:00 — cu T4 în ziua următoare: 6h azi (4h T1 + 2h noapte 22:00–24:00) + 6h mâine (00:00–06:00, codul 4). Total T4 = 8h." : "T1 06:00–10:00 — 4h azi. Fără cod 4 mâine, deci noaptea T4 nu se adaugă.";
    }
    if (v === 2) return "T2 10:00–16:00 — 6h.";
    if (v === 3) return "T3 16:00–22:00 — 6h.";
    if (v === 4) {
      const prev = getShift(prevDateKeyOf(dk), emp.id) || 0;
      return prev === 1 ? "T4 22:00–06:00 — terminarea nopții începute ieri la T1. În această zi se socotesc 6h (00:00–06:00); celelalte 6h (4h T1 + 2h noapte) sunt la ziua T1 de ieri." : "T4 22:00–06:00 — marcaj de terminare. 0h azi; nu există T1 ieri, deci nu adaugă noapte.";
    }
    if (v === 5) return "T5 06:00–10:00 — 4h, tură suplimentară.";
    if (v === 6) return "T6 10:00–16:00 — 6h, tură suplimentară.";
    if (v === 7) return "T7 16:00–22:00 — 6h, tură suplimentară.";
    if (v === 8) return "T8 08:00–16:00 — 8h, tură suplimentară.";
    if (v === 9) return "I — Instruire: 6h lucrate.";
    if (v === 10) return "Z — Zi de 6h: 6h lucrate.";
    if (v === 11) return "N — Nemotivat: 0h, nu reduce norma.";
    if (v === 12) return "B — Concediu boală: 0h, reduce norma cu 6h/zi.";
    if (v === 13) return "C — Concediu odihnă: 0h, reduce norma cu 6h/zi.";
    if (v === 14) return "O — Obligații cetățenești / activitate sindicală: 6h.";
    if (v === 15) return "ED — Evenimente deosebite: 0h, reduce norma cu 6h/zi.";
    if (v === 16) return "CFP — Fără salar: 6h lucrate.";
    if (v === 17) return "M — Maternitate: 0h, reduce norma cu 6h/zi.";
    if (v === 18) return "EMP — Examinare medicală periodică: 6h lucrate.";
    if (v === 19) return "SSM — Examinare SSM: 6h lucrate.";
    return SHIFT_NAMES2[v] || "";
  }
  function dedlConsemnTip(emp, dk, v) {
    if (!v) {
      return getConsemn(prevDateKeyOf(dk), emp.id) & 4 ? "C3 ↶ — continuarea C3 de ieri, 00:00–06:00 (6h). Azi nu începe un consemn nou." : "Fără consemn.";
    }
    if (v === 1) return "C1 06:00–14:00 — 8h.";
    if (v === 2) return "C2 14:00–22:00 — 8h.";
    if (v === 4) return "C3 22:00–06:00 — 8h (2h azi + 6h mâine).";
    if (v === 5) return "C1/C3 06:00–14:00 + 22:00–06:00 — 16h (C3: 2h azi + 6h mâine).";
    return CONS_NAMES[v] || "";
  }
  function nextDateKeyOf(dk) {
    const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
    return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  function nextDayIsT4(empId, dk) {
    return ((state.schedule[nextDateKeyOf(dk)] || {})[String(empId)] || 0) === 4;
  }
  function t1HasNightWith(empId, dk, v) {
    if (v !== 1) return false;
    const nk = nextDateKeyOf(dk);
    const next = (state.schedule[nk] || {})[String(empId)];
    if (next === void 0) {
      const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10));
      return d.getDate() === daysInMonth(d.getFullYear(), d.getMonth() + 1);
    }
    return next === 4;
  }
  function t1NightCredit(empId, dk) {
    return ((state.schedule[dk] || {})[String(empId)] || 0) === 1 && t1HasNightWith(empId, dk, 1);
  }
  function t1CarryInHours(empId, dk) {
    const raw = getShift(dk, empId);
    if (raw !== null && raw !== void 0) return 0;
    return t1NightCredit(empId, prevDateKeyOf(dk)) ? 6 : 0;
  }
  function t1NightAdjust(empId, y, m, hours) {
    const dim = daysInMonth(y, m);
    let add = 0;
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      if (t1NightCredit(empId, dk)) add += 2;
      if (((state.schedule[dk] || {})[String(empId)] || 0) === 4 && getShift(prevDateKeyOf(dk), empId) === 1) add += 6;
    }
    add += t1CarryInHours(empId, dateKey(y, m, 1));
    return hours + add;
  }
  function prevDateKeyOf(dk) {
    const d = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) - 1);
    return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  function getConsemn(dk, empId) {
    return ((state.consemn || {})[dk] || {})[String(empId)] || 0;
  }
  function setConsemn(dk, empId, v) {
    if (!state.consemn) state.consemn = {};
    if (!state.consemn[dk]) state.consemn[dk] = {};
    if (v) state.consemn[dk][String(empId)] = v;
    else delete state.consemn[dk][String(empId)];
    if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
  }
  function extraHoursFor(empId, y, m) {
    const mk = monthKey(y, m);
    const v = ((state.extraHours || {})[mk] || {})[String(empId)];
    return Number.isFinite(Number(v)) ? Number(v) : 0;
  }
  function setExtraHours(empId, y, m, value) {
    const v = Math.round((Number(String(value).replace(",", ".")) || 0) * 10) / 10;
    const mk = monthKey(y, m);
    if (!state.extraHours) state.extraHours = {};
    if (v > 0) {
      if (!state.extraHours[mk]) state.extraHours[mk] = {};
      state.extraHours[mk][String(empId)] = v;
    } else if (state.extraHours[mk]) {
      delete state.extraHours[mk][String(empId)];
      if (!Object.keys(state.extraHours[mk]).length) delete state.extraHours[mk];
    }
  }
  var _dedlHolidayCache = { y: 0, set: /* @__PURE__ */ new Set() };
  function holidaySetFor(y) {
    if (_dedlHolidayCache.y === y) return _dedlHolidayCache.set;
    _dedlHolidayCache = { y, set: new Set(getLegalHolidays(y).map((h) => h.date)) };
    return _dedlHolidayCache.set;
  }
  function isWeekendKey(dk) {
    const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
    return dow === 0 || dow === 6;
  }
  function isHolidayKey(dk) {
    return holidaySetFor(+dk.slice(0, 4)).has(dk);
  }
  function shiftPartList(empId, dk) {
    const out = [];
    const v = getShift(dk, empId) || 0;
    (SHIFT_PARTS[v] || []).forEach((p) => out.push(p.slice()));
    return out;
  }
  function consemnScore(empId, dk, slot) {
    const [cs, ce] = CONS_SPAN[slot];
    const parts = shiftPartList(empId, dk);
    let overlap = false;
    let startsAtEnd = false;
    let best = 20;
    parts.forEach(([s, e]) => {
      if (Math.max(s, cs) < Math.min(e, ce)) overlap = true;
      if (e <= cs) best = Math.min(best, cs - e);
      if (s === ce) startsAtEnd = true;
    });
    if (overlap) return Infinity;
    return startsAtEnd ? 30 : best;
  }
  function consemnMaskScore(empId, dk, mask) {
    let best = 0;
    for (const bit of [1, 2, 4]) {
      if (!(mask & bit)) continue;
      const s = consemnScore(empId, dk, bit);
      if (s === Infinity) return Infinity;
      best = Math.max(best, s);
    }
    return best;
  }
  function consemnMaskLegal(empId, dk, mask) {
    const v = getShift(dk, empId) || 0;
    if (MODE2.keepOnClear.includes(v)) return false;
    if (consemnMaskScore(empId, dk, mask) === Infinity) return false;
    const nextShift = (state.schedule[nextDateKeyOf(dk)] || {})[String(empId)] || 0;
    return !(mask & 4 && (nextShift === 1 || nextShift === 5));
  }
  function consemnAllowedMasks(empId, dk, ctx) {
    const v = getShift(dk, empId) || 0;
    if (MODE2.keepOnClear.includes(v)) return [0];
    const holiday = MODE2.isHolidayFor(empId, dk);
    const allowed = ctx.weekend || holiday ? [0, 1, 2, 4, 5] : [0, 4];
    return allowed.filter((mask) => {
      if (mask === 0) return true;
      return consemnMaskLegal(empId, dk, mask);
    });
  }
  function consemnMonthStats(empId, y, m) {
    const counts = [0, 0, 0, 0];
    let hours = 0;
    const dim = daysInMonth(y, m);
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      const v = getConsemn(dk, empId);
      if (!v) counts[0]++;
      if (v & 1) counts[1]++;
      if (v & 2) counts[2]++;
      if (v & 4) counts[3]++;
      if (v & 1) hours += 8;
      if (v & 2) hours += 8;
      if (v & 4) hours += 2;
      if (getConsemn(prevDateKeyOf(dk), empId) & 4) hours += CONS_SPILL_H;
    }
    return { counts, hours };
  }
  function workedHoursOnDay(empId, dk) {
    let h = 0;
    const raw = getShift(dk, empId);
    const v = raw || 0;
    if (v === 1) {
      h += 4;
      if (t1NightCredit(empId, dk)) h += 2;
    } else if (v === 4) {
      const prevDk = prevDateKeyOf(dk);
      const pv = getShift(prevDk, empId);
      if (pv === 1) h += 6;
    } else {
      (SHIFT_PARTS[v] || []).forEach(([s, e]) => {
        h += Math.max(0, Math.min(e, 24) - s);
      });
      if (v === 9 || v === 10 || v === 14 || v === 16 || v === 18 || v === 19) h += 6;
    }
    if (raw === null || raw === void 0) h += t1CarryInHours(empId, dk);
    return h;
  }
  function nightHoursOnDay(empId, dk) {
    return t1NightCredit(empId, dk) ? 8 : 0;
  }
  function specialHours(empId, y, m) {
    const dim = daysInMonth(y, m);
    let night = 0, weekend = 0, holiday = 0, nightWeekend = 0, nightHoliday = 0;
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      const nh = nightHoursOnDay(empId, dk);
      const wh = workedHoursOnDay(empId, dk);
      night += nh;
      if (MODE2.isHolidayFor(empId, dk)) {
        holiday += wh;
        nightHoliday += nh;
      } else if (isWeekendKey(dk)) {
        weekend += wh;
        nightWeekend += nh;
      }
    }
    return { night, weekend, holiday, nightWeekend, nightHoliday };
  }
  function specialHoursYear(empId, y, uptoMonth) {
    const total = { night: 0, weekend: 0, holiday: 0 };
    for (let m = 1; m <= uptoMonth; m++) {
      const sh = specialHours(empId, y, m);
      total.night += sh.night;
      total.weekend += sh.weekend;
      total.holiday += sh.holiday;
    }
    return total;
  }
  var _dedlPrefixCache = null;
  function resetGenCache() {
    _dedlPrefixCache = null;
  }
  function _dedlHolidayCacheSet(emp, year) {
    return new Set(getLegalHolidaysFor(emp, year).map((h) => h.date));
  }
  function _dedlHoursContribution(empId, dk) {
    const v = (state.schedule[dk] || {})[String(empId)] || 0;
    let h = SHIFT_HOURS2[v] || 0;
    if (t1NightCredit(empId, dk)) h += 2;
    if (v === 4 && getShift(prevDateKeyOf(dk), empId) === 1) h += 6;
    return h;
  }
  function _dedlZeroPrefix() {
    return { hours: 0, weekendHol: 0, consemn: 0, counts: new Array(SHIFT_NAMES2.length).fill(0) };
  }
  function ensureDedlPrefixBefore(target) {
    const year = +target.slice(0, 4);
    let c = _dedlPrefixCache;
    if (!c || c.year !== year || c.next && target < c.next && target !== c.lastDay) {
      c = _dedlPrefixCache = { year, next: year + "-01-01", lastDay: null, lastDelta: /* @__PURE__ */ new Map(), emps: /* @__PURE__ */ new Map(), holSets: /* @__PURE__ */ new Map() };
      for (const e of state.employees) {
        c.emps.set(String(e.id), _dedlZeroPrefix());
        c.holSets.set(String(e.id), _dedlHolidayCacheSet(e, year));
      }
    }
    while (c.next < target) {
      const dk = c.next;
      const day = state.schedule[dk] || {};
      const consDay = state.consemn && state.consemn[dk] || {};
      const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
      const isW = dow === 0 || dow === 6;
      const delta = /* @__PURE__ */ new Map();
      for (const e of state.employees) {
        const id = String(e.id);
        let m = c.emps.get(id);
        if (!m) {
          m = _dedlZeroPrefix();
          c.emps.set(id, m);
          c.holSets.set(id, _dedlHolidayCacheSet(e, year));
        }
        const v = day[id] || 0;
        if (v >= 0 && v < m.counts.length) m.counts[v]++;
        const dh = _dedlHoursContribution(e.id, dk);
        const dw = isW || c.holSets.get(id) && c.holSets.get(id).has(dk) ? workedHoursOnDay(e.id, dk) : 0;
        const dc = CONS_HOURS[consDay[id]] || 0;
        m.hours += dh;
        m.weekendHol += dw;
        m.consemn += dc;
        delta.set(id, { hours: dh, weekendHol: dw, consemn: dc, v });
      }
      c.lastDay = dk;
      c.lastDelta = delta;
      c.next = nextDateKeyOf(dk);
    }
    return c;
  }
  function dedlPrefixState(empId, dk) {
    const c = ensureDedlPrefixBefore(dk);
    const id = String(empId);
    let m = c.emps.get(id);
    if (!m) {
      m = _dedlZeroPrefix();
      c.emps.set(id, m);
      const emp = state.employees.find((e) => e.id === empId);
      c.holSets.set(id, _dedlHolidayCacheSet(emp, c.year));
    }
    const d = c.lastDay === dk && c.lastDelta ? c.lastDelta.get(id) : null;
    return { m, d };
  }
  function hoursToDate(empId, dk) {
    const { m, d } = dedlPrefixState(empId, dk);
    return m.hours - (d ? d.hours : 0) + _dedlHoursContribution(empId, dk);
  }
  function hoursBeforeDate(empId, dk) {
    const { m, d } = dedlPrefixState(empId, dk);
    return m.hours - (d ? d.hours : 0);
  }
  function valueHoursForDay(empId, dk, v) {
    if (v === 1) return 12;
    if (v === 4) return getShift(prevDateKeyOf(dk), empId) === 1 ? 6 : 0;
    return SHIFT_HOURS2[v] || 0;
  }
  function shiftCountToDate(empId, slot, dk) {
    const { m, d } = dedlPrefixState(empId, dk);
    return (m.counts[slot] || 0) - (d && d.v === slot ? 1 : 0);
  }
  function consemnHoursToDate(empId, dk) {
    const { m, d } = dedlPrefixState(empId, dk);
    return m.consemn - (d ? d.consemn : 0);
  }
  function assignConsemnDay(dk, year, month, day) {
    if (!state.consemn) state.consemn = {};
    const weekend = new Date(year, month - 1, day).getDay() % 6 === 0;
    const holiday = state.employees.some((e) => MODE2.isHolidayFor(e.id, dk));
    const used = /* @__PURE__ */ new Set();
    const result = {};
    const pick = (mask, allowFallback = false) => {
      const build = (emp, strict) => {
        const eid = String(emp.id);
        if (used.has(eid)) return null;
        if (strict) {
          if (consemnAllowedMasks(emp.id, dk, { weekend, holiday }).indexOf(mask) < 0) return null;
        } else if (!consemnMaskLegal(emp.id, dk, mask)) return null;
        const score = consemnMaskScore(emp.id, dk, mask);
        if (score === Infinity) return null;
        return { id: emp.id, eid, shift: getShift(dk, emp.id) || 0, score, bucket: Math.floor(consemnHoursToDate(emp.id, dk) / 8), fair: hoursToDate(emp.id, dk) };
      };
      let cands = state.employees.map((emp) => build(emp, true)).filter(Boolean);
      if (!cands.length && allowFallback) {
        cands = state.employees.map((emp) => build(emp, false)).filter(Boolean);
      }
      const preferred = cands.filter((c) => c.score < 30 && (mask !== 5 || c.shift === 0));
      const pool = preferred.length ? preferred : cands;
      pool.sort((a, b) => a.bucket - b.bucket || a.score - b.score || a.fair - b.fair || a.id - b.id);
      if (!pool.length) return null;
      used.add(pool[0].eid);
      result[pool[0].eid] = mask;
      return pool[0];
    };
    if (weekend || holiday) {
      if (!pick(5, true)) {
        pick(1, true);
        pick(4);
      }
      pick(2, true);
    } else {
      pick(4);
    }
    if (Object.keys(result).length) state.consemn[dk] = result;
    else delete state.consemn[dk];
  }
  function fillConsemnC3(dk) {
    if (!state.consemn) state.consemn = {};
    const existing = state.consemn[dk] || {};
    if (state.employees.some((e) => (existing[String(e.id)] || 0) & 4)) return false;
    const cands = state.employees.map((emp) => {
      const eid = String(emp.id);
      if ((existing[eid] || 0) !== 0) return null;
      if (!consemnMaskLegal(emp.id, dk, 4)) return null;
      const score = consemnMaskScore(emp.id, dk, 4);
      if (score === Infinity) return null;
      return {
        id: emp.id,
        eid,
        score,
        bucket: Math.floor(consemnHoursToDate(emp.id, dk) / 8),
        fair: hoursToDate(emp.id, dk)
      };
    }).filter(Boolean);
    if (!cands.length) return false;
    const preferred = cands.filter((c) => c.score < 30);
    const pool = preferred.length ? preferred : cands;
    pool.sort((a, b) => a.bucket - b.bucket || a.score - b.score || a.fair - b.fair || a.id - b.id);
    if (!state.consemn[dk]) state.consemn[dk] = {};
    state.consemn[dk][pool[0].eid] = 4;
    return true;
  }
  function onConsemnChange(dk, empId, sel) {
    let v = parseInt(sel.value, 10) || 0;
    const ctx = { weekend: isWeekendKey(dk), holiday: isHolidayKey(dk) };
    const allowed = consemnAllowedMasks(empId, dk, ctx);
    if (v && allowed.indexOf(v) < 0) {
      setStatus("Consemnul " + CONS_NAMES[v] + " se suprapune cu tura normală sau nu e permis în acea zi.", "warn");
      v = 0;
    }
    setConsemn(dk, empId, v);
    resetModeCaches();
    saveState();
    render();
  }
  function consemnFallbackDays(y, m) {
    const out = [];
    const dim = daysInMonth(y, m);
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      if (isWeekendKey(dk)) continue;
      if (!state.employees.some((e) => MODE2.isHolidayFor(e.id, dk))) continue;
      const row = (state.consemn || {})[dk];
      if (!row) continue;
      const fallback = state.employees.some((e) => {
        const mask = row[String(e.id)] || 0;
        return mask & 3 && !MODE2.isHolidayFor(e.id, dk);
      });
      if (fallback) out.push(d);
    }
    return out;
  }
  function consemnCoverageGaps(y, m) {
    const out = [];
    const dim = daysInMonth(y, m);
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      const sched = state.schedule[dk];
      if (!sched || !Object.keys(sched).length) continue;
      const weekend = isWeekendKey(dk);
      const anyHoliday = state.employees.some((e) => MODE2.isHolidayFor(e.id, dk));
      const need = weekend || anyHoliday ? [1, 2, 4] : [4];
      const row = (state.consemn || {})[dk] || {};
      let bits = 0;
      state.employees.forEach((e) => {
        bits |= row[String(e.id)] || 0;
      });
      const missing = need.filter((bit) => !(bits & bit)).map((bit) => bit === 1 ? "C1" : bit === 2 ? "C2" : "C3");
      if (missing.length) out.push({ day: d, missing });
    }
    return out;
  }
  function ytdNormYear(emp) {
    let t = 0;
    for (let m = 1; m <= 12; m++) t += MODE2.expectedHoursFor(emp, state.currentYear, m) || 0;
    return t;
  }
  function ytdTotals(empId) {
    const y = state.currentYear, m = state.currentMonth;
    const emp = state.employees.find((e) => e.id === empId);
    let hours = 0, coDays = 0, norm = 0, extra = 0;
    const months = /* @__PURE__ */ new Set();
    for (const dk in state.schedule) {
      if (+dk.slice(0, 4) !== y) continue;
      const mm = +dk.slice(5, 7);
      if (mm > m) continue;
      months.add(mm);
      const v = state.schedule[dk][String(empId)] || 0;
      hours += SHIFT_HOURS2[v] || 0;
      const t1Night = t1NightCredit(empId, dk);
      if (t1Night) hours += 2;
      if (v === 4 && getShift(prevDateKeyOf(dk), empId) === 1) hours += 6;
      if (v === 1 && t1Night) {
        const nk = nextDateKeyOf(dk);
        const nv = getShift(nk, empId);
        const nextInPeriod = nk.slice(0, 4) === String(y) && +nk.slice(5, 7) <= m;
        if (nextInPeriod && (nv === null || nv === void 0)) hours += 6;
      }
      if (MODE2.normLeaveValues.includes(v)) coDays++;
    }
    for (const mk in state.extraHours || {}) {
      if (+mk.slice(0, 4) !== y) continue;
      const mm = +mk.slice(5, 7);
      if (mm >= 1 && mm <= m) months.add(mm);
    }
    if (months.has(1) && t1CarryInHours(empId, y + "-01-01")) hours += 6;
    months.forEach((mm) => {
      extra += extraHoursFor(empId, y, mm);
    });
    hours += extra;
    months.forEach((mm) => {
      norm += MODE2.expectedHoursFor(emp, y, mm) || 0;
    });
    norm -= coDays * NORM_H_PER_DAY;
    return { hours, norm, coDays, extra, from: months.size ? Math.min(...months) : m, to: m, months: months.size };
  }
  var MIN_CYCLE_LEN = 4;
  var MIN_DAYOFF_LEN = 5;
  function cycleLength() {
    return Math.max(MIN_CYCLE_LEN, state.employees.length);
  }
  function avgHoursPerDay() {
    return 24 / cycleLength();
  }
  var NORM_H_PER_DAY = 6;
  function defaultState2() {
    const now = /* @__PURE__ */ new Date();
    return {
      module: "dedl",
      dedlSchema: 4,
      // consemn: doar C1/C2/C3/C1-C3, C1/C3 doar în weekend/sărbători
      schedule: {},
      consemn: {},
      extraHours: {},
      versions: [],
      finalVersions: {},
      preservedCOCM: {},
      pinned: {},
      generatedMonths: {},
      genDay: 0,
      genStats: null,
      genYear: 0,
      genMonth: 0,
      genDim: 0,
      currentMonth: now.getMonth() + 1,
      currentYear: now.getFullYear(),
      org: { formatia: "", sefFOL: "", responsabilTehnic: "", aprobat: "", judet: "" },
      employees: []
    };
  }
  function migrateState2(s) {
    s.module = "dedl";
    if (s.dedlSchema !== 4) {
      s.schedule = {};
      s.consemn = {};
      s.pinned = {};
      s.generatedMonths = {};
      s.dedlSchema = 4;
    }
    ["config", "genMode", "customCrews", "holidayBalance"].forEach((k) => {
      delete s[k];
    });
    s.employees.forEach((e) => {
      e.category = "dedl";
      e.easterCalendar = e.easterCalendar === "catholic" ? "catholic" : "orthodox";
      ["functia", "crew", "forced8", "crewOverrides"].forEach((k) => {
        delete e[k];
      });
    });
    if (!s.schedule) s.schedule = {};
    if (!s.consemn || typeof s.consemn !== "object") s.consemn = {};
    const ids = new Set(s.employees.map((e) => String(e.id)));
    s.extraHours = sanitizeExtraHours(s.extraHours, ids);
    const empById = new Map(s.employees.map((e) => [String(e.id), e]));
    const consPartsForMask = (mask) => {
      const parts = [];
      for (const bit of [1, 2, 4]) if (mask & bit) (CONS_PARTS[bit] || []).forEach((p) => parts.push(p));
      return parts;
    };
    for (const dk in s.consemn) {
      if (!isValidDateKey(dk) || !s.consemn[dk] || typeof s.consemn[dk] !== "object") {
        delete s.consemn[dk];
        continue;
      }
      const dow = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10)).getDay();
      const weekend = dow === 0 || dow === 6;
      for (const eid in s.consemn[dk]) {
        const v = s.consemn[dk][eid];
        const emp = empById.get(eid);
        if (!emp || !ids.has(eid) || !Number.isInteger(v) || !CONS_NAMES[v]) {
          delete s.consemn[dk][eid];
          continue;
        }
        if (v === 0) {
          delete s.consemn[dk][eid];
          continue;
        }
        const holiday = getLegalHolidaysFor(emp, +dk.slice(0, 4)).some((h) => h.date === dk);
        const allowed = weekend || holiday ? [1, 2, 4, 5] : [4];
        if (!allowed.includes(v)) {
          delete s.consemn[dk][eid];
          continue;
        }
        const dayShift = s.schedule && s.schedule[dk] ? s.schedule[dk][eid] : void 0;
        if (dayShift !== void 0 && MODE2.keepOnClear.includes(dayShift)) {
          delete s.consemn[dk][eid];
          continue;
        }
        const dayParts = dayShift && SHIFT_PARTS[dayShift] ? SHIFT_PARTS[dayShift] : [];
        const overlaps = consPartsForMask(v).some((cp) => dayParts.some((sp) => Math.max(cp[0], sp[0]) < Math.min(cp[1], sp[1])));
        if (overlaps) {
          delete s.consemn[dk][eid];
          continue;
        }
        if (v & 4) {
          const nextShift = s.schedule && s.schedule[nextDateKeyOf(dk)] ? s.schedule[nextDateKeyOf(dk)][eid] || 0 : 0;
          if (nextShift === 1 || nextShift === 5) {
            delete s.consemn[dk][eid];
            continue;
          }
        }
      }
      if (!Object.keys(s.consemn[dk]).length) delete s.consemn[dk];
    }
    if (!s.preservedCOCM) s.preservedCOCM = {};
    if (!s.pinned) s.pinned = {};
    if (s.genDay === void 0) s.genDay = 0;
    if (s.genStats === void 0) s.genStats = null;
    if (s.genYear === void 0) s.genYear = 0;
    if (s.genMonth === void 0) s.genMonth = 0;
    if (s.genDim === void 0) s.genDim = 0;
    if (!s.org) s.org = { formatia: "", sefFOL: "", responsabilTehnic: "", aprobat: "", judet: "" };
  }
  var BLOCK_NEXT = { 3: 2, 2: 1, 1: 0, 4: 0 };
  var BLOCK_REMAINING = { 1: 0, 2: 0, 3: 0, 4: 0 };
  var BLOCK_HOURS = 24;
  var COVER_SLOTS = [1, 2, 3];
  var SLOT_VALUES = { 1: [1], 2: [2], 3: [3], 4: [4] };
  var SLOT_LABELS = ["", "T1", "T2", "T3", "T4"];
  function weekendHolidayShifts(empId, dk) {
    const year = dk.slice(0, 4);
    const hol = new Set(getLegalHolidays(parseInt(year, 10)).map((h) => h.date));
    let n = 0;
    for (const k in state.schedule) {
      if (k.slice(0, 4) !== year || k >= dk) continue;
      const v = state.schedule[k][String(empId)];
      if (!MODE2.isWorkShift(v)) continue;
      const dow = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)).getDay();
      if (dow === 0 || dow === 6 || hol.has(k)) n++;
    }
    return n;
  }
  function weekendHolidayHoursToDate(empId, dk) {
    const { m, d } = dedlPrefixState(empId, dk);
    return m.weekendHol - (d ? d.weekendHol : 0);
  }
  function dedlCycleAllowed(year, month) {
    const n = state.employees.length;
    if (n !== 5 && n !== 6) return false;
    const prefix = year + "-" + pad(month);
    if (state.pinned) for (const k in state.pinned) {
      if (k.startsWith(prefix)) return false;
    }
    if (typeof genCOCM !== "undefined" && genCOCM) {
      for (const k in genCOCM) {
        if (k.startsWith(prefix)) return false;
      }
    }
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      for (const eid in state.schedule[dk]) {
        const v = state.schedule[dk][eid] || 0;
        if (v > 4) return false;
      }
    }
    const prevDk = prevDateKeyOf(prefix + "-01");
    const prev = state.schedule[prevDk];
    if (prev) {
      const list = state.employees.slice().sort((a, b) => a.id - b.id);
      const n2 = list.length;
      const absDay = Math.round((/* @__PURE__ */ new Date(prevDk + "T00:00:00Z")).getTime() / 864e5);
      const seq = [1, 4, 0, 3, 2];
      const ok = list.every((e, i) => {
        const pos = ((i + absDay) % n2 + n2) % n2;
        const exp = pos < seq.length ? seq[pos] : 0;
        return (prev[String(e.id)] || 0) === exp;
      });
      if (!ok) return false;
    }
    return true;
  }
  function assignDedlCycle(emps, dk, assigned) {
    const list = (emps || state.employees).slice().sort((a, b) => a.id - b.id);
    const n = list.length;
    if (n < 4) return;
    const absDay = Math.round((/* @__PURE__ */ new Date(dk + "T00:00:00Z")).getTime() / 864e5);
    const today = state.schedule[dk] || (state.schedule[dk] = {});
    const seq = [1, 4, 0, 3, 2];
    list.forEach((e, i) => {
      if (assigned.includes(e.id)) return;
      const pos = ((i + absDay) % n + n) % n;
      today[String(e.id)] = pos < seq.length ? seq[pos] : 0;
      assigned.push(e.id);
    });
  }
  function assignDedlShifts(emps, dk, assigned, year, month, day) {
    const prevDk = prevDateKeyOf(dk);
    const prev = state.schedule[prevDk] || {};
    const prevV = (e) => prev[String(e.id)] || 0;
    const today = state.schedule[dk] || (state.schedule[dk] = {});
    const available = emps.filter((e) => !assigned.includes(e.id));
    const chosen = /* @__PURE__ */ new Set();
    const specialDay = isWeekendKey(dk) || state.employees.some((e) => MODE2.isHolidayFor(e.id, dk));
    const prevT1 = emps.find((e) => prevV(e) === 1);
    if (prevT1 && !assigned.includes(prevT1.id)) {
      today[String(prevT1.id)] = 4;
      chosen.add(prevT1.id);
      assigned.push(prevT1.id);
    } else if (!Object.keys(prev).length) {
      const cand = available.find((e) => !chosen.has(e.id));
      if (cand) {
        today[String(cand.id)] = 4;
        chosen.add(cand.id);
        assigned.push(cand.id);
      }
    }
    const runBefore = (e) => {
      let r = 0, k = dk;
      for (let off = 1; off <= MAX_CONSEC_DAYS; off++) {
        k = prevDateKeyOf(k);
        const v = (state.schedule[k] || {})[String(e.id)] || 0;
        if (MODE2.isWorkShift(v)) r++;
        else break;
      }
      return r;
    };
    const canWork = (e, t) => {
      const pv = prevV(e);
      if (t === 3 && pv === 10) return false;
      if (restBetween(pv, t) < MIN_REST_H) return false;
      if (runBefore(e) + 1 > MAX_CONSEC_DAYS) return false;
      return true;
    };
    const pick = (t) => {
      let cands = available.filter((e) => !chosen.has(e.id) && canWork(e, t));
      if (!cands.length) return null;
      cands.sort((a, b) => {
        if (t === 1) {
          const pa = (getConsemn(prevDk, a.id) || 0) & 4 ? 1 : 0;
          const pb = (getConsemn(prevDk, b.id) || 0) & 4 ? 1 : 0;
          if (pa !== pb) return pa - pb;
        }
        const ta = prevV(a) === 4 ? 1 : 0, tb = prevV(b) === 4 ? 1 : 0;
        if (ta !== tb) return ta - tb;
        const wa = Math.floor(weekendHolidayHoursToDate(a.id, dk) / 12);
        const wb = Math.floor(weekendHolidayHoursToDate(b.id, dk) / 12);
        const ha = Math.floor(hoursBeforeDate(a.id, dk) / 12);
        const hb = Math.floor(hoursBeforeDate(b.id, dk) / 12);
        if (specialDay) {
          if (wa !== wb) return wa - wb;
          if (ha !== hb) return ha - hb;
        } else {
          if (ha !== hb) return ha - hb;
          if (wa !== wb) return wa - wb;
        }
        const ca = shiftCountToDate(a.id, t, dk), cb = shiftCountToDate(b.id, t, dk);
        if (ca !== cb) return ca - cb;
        const sa = prevV(a) === t ? 1 : 0, sb = prevV(b) === t ? 1 : 0;
        if (sa !== sb) return sa - sb;
        return a.id - b.id;
      });
      return cands[0];
    };
    for (const t of [1, 2, 3]) {
      const e = pick(t);
      if (!e) continue;
      today[String(e.id)] = t;
      chosen.add(e.id);
      assigned.push(e.id);
    }
  }
  function assignDispecerShifts(emps, dk, assigned, year, month, day) {
    const ctx = dayContext(year, month, day);
    const prev = state.schedule[ctx.prevKey] || {};
    const hasHistory = state.employees.some((e) => prev[String(e.id)] >= 1 && prev[String(e.id)] <= 4);
    const virtual = {};
    if (!hasHistory) {
      emps.slice().sort((a, b) => a.id - b.id).slice(0, 2).forEach((e, i) => {
        virtual[e.id] = i === 0 ? 2 : 3;
      });
    }
    const yesterday = (e) => hasHistory ? prev[String(e.id)] || 0 : virtual[e.id] || 0;
    const today = state.schedule[dk];
    const pinsToday = state.pinned && state.pinned[dk] || {};
    const covers = (v, t) => v === t;
    const slotsOf = (v) => v === 1 ? [1, 4] : v === 4 ? [4] : [v];
    const slotPinned = (t) => Object.values(pinsToday).some((v) => covers(v, t));
    const slotTaken = (v) => slotsOf(v).some(slotPinned);
    emps.forEach((e) => {
      const next = BLOCK_NEXT[yesterday(e)] || 0;
      if (next > 0 && !slotTaken(next)) {
        today[String(e.id)] = next;
        if (!assigned.includes(e.id)) assigned.push(e.id);
      }
    });
    if (slotPinned(3)) return;
    const leaveSoon = (e) => [1, 2].some((off) => {
      const v = (state.schedule[ctx.key(off)] || {})[String(e.id)];
      return v >= 5;
    });
    const notT4Today = (e) => yesterday(e) !== 4;
    const realRest = (e) => notT4Today(e);
    let pool = emps.filter((e) => !assigned.includes(e.id) && realRest(e));
    if (!pool.length) pool = emps.filter((e) => !assigned.includes(e.id) && notT4Today(e));
    const rested = pool.filter((e) => !leaveSoon(e));
    if (rested.length) pool = rested;
    if (!pool.length) return;
    const hrs = {}, we = {};
    pool.forEach((e) => {
      hrs[e.id] = ctx.yearHours(e);
      we[e.id] = weekendHolidayShifts(e.id, dk);
    });
    const minH = Math.min(...pool.map((e) => hrs[e.id]));
    let near = pool.filter((e) => hrs[e.id] <= minH + BLOCK_HOURS);
    near.sort((a, b) => we[a.id] - we[b.id] || hrs[a.id] - hrs[b.id] || a.id - b.id);
    today[String(near[0].id)] = 3;
    assigned.push(near[0].id);
  }
  var SHIFT_SPAN = {
    1: [6, 30],
    2: [10, 16],
    3: [16, 22],
    4: [0, 6],
    // T1 se termină a doua zi la 06:00; T4 doar marchează sfârșitul
    5: [6, 10],
    6: [10, 16],
    7: [16, 22],
    8: [8, 16]
  };
  var MIN_REST_H = 11;
  var MAX_CONSEC_DAYS = 4;
  function restBetween(prev, cur) {
    if (!SHIFT_SPAN[prev] || !SHIFT_SPAN[cur]) return Infinity;
    return 24 + SHIFT_SPAN[cur][0] - SHIFT_SPAN[prev][1];
  }
  function holidayShiftsYear(empId, y, uptoMonth) {
    let n = 0;
    const emp = state.employees.find((e) => e.id === empId);
    getLegalHolidaysFor(emp, y).forEach((h) => {
      if (parseInt(h.date.slice(5, 7), 10) > uptoMonth) return;
      const v = (state.schedule[h.date] || {})[String(empId)];
      if (MODE2.isTourShift(v)) n++;
    });
    return n;
  }
  function dayContext(year, month, day) {
    const dayDate = new Date(year, month - 1, day);
    const key = (off) => {
      const d = new Date(dayDate);
      d.setDate(d.getDate() + off);
      return dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
    };
    return {
      key,
      prevKey: key(-1),
      nextKey: key(1),
      // Ore acumulate de la 1 ianuarie până ieri — aceeași bază ca generatorul (prefix cache:
      // ture + activități + noaptea T1/T4, fără consemn), ca redistribuirea să fie consecventă.
      yearHours(e) {
        return hoursBeforeDate(e.id, dateKey(year, month, day));
      },
      runBefore(e) {
        let r = 0;
        for (let off = -1; off >= -MAX_CONSEC_DAYS; off--) {
          const k = key(off);
          const v = (state.schedule[k] || {})[String(e.id)] || 0;
          if (MODE2.isWorkShift(v)) r++;
          else break;
        }
        return r;
      },
      // Dacă `e` ar lucra tura t azi (și apoi restul blocului): seria lui încape în maxim de zile la rând?
      consecOk(e, t) {
        return this.runBefore(e) + 1 + (BLOCK_REMAINING[t] || 0) <= MAX_CONSEC_DAYS;
      },
      // Poate `e` lucra tura t azi, respectând odihna minimă față de tura de ieri (reală)? Ziua următoare e
      // continuarea blocului (T3→T2→T1+T4→L), care respectă mereu odihna.
      restOk(e, t) {
        const y = (state.schedule[this.prevKey] || {})[String(e.id)] || 0;
        return restBetween(y, t) >= MIN_REST_H;
      }
    };
  }
  function rebalanceCoverage(dk, year, month, day) {
    const emps = state.employees;
    const today = state.schedule[dk];
    const val = (e) => today[String(e.id)] || 0;
    if (COVER_SLOTS.every((t) => emps.filter((e) => val(e) === t).length === 1)) return;
    const ctx = dayContext(year, month, day);
    const pins = state.pinned && state.pinned[dk] || {};
    const isPinned = (e) => String(e.id) in pins;
    const pinnedCovers = (t) => emps.some((e) => isPinned(e) && pins[String(e.id)] === t);
    const slotsOf = (v) => [v];
    const slotTakenByPin = (t) => emps.some((e) => isPinned(e) && pins[String(e.id)] === t);
    const avail = emps.filter((e) => (val(e) === 0 || val(e) >= 1 && val(e) <= 3) && !isPinned(e));
    const hrs = {};
    avail.forEach((e) => {
      hrs[e.id] = ctx.yearHours(e);
    });
    const prevDkZ = prevDateKeyOf(dk);
    const can = {};
    avail.forEach((e) => {
      can[e.id] = {};
      const prevZ = ((state.schedule[prevDkZ] || {})[String(e.id)] || 0) === 10;
      COVER_SLOTS.forEach((t) => {
        if (t === 3 && prevZ) {
          can[e.id][t] = false;
          return;
        }
        can[e.id][t] = val(e) === t || !slotTakenByPin(t) && ctx.restOk(e, t) && ctx.consecOk(e, t);
      });
    });
    const holderOf = {};
    COVER_SLOTS.forEach((t) => {
      holderOf[t] = avail.find((e) => val(e) === t) || null;
    });
    let best = null;
    const pick = {}, used = /* @__PURE__ */ new Set();
    const evaluate = () => {
      const final = {};
      avail.forEach((e) => {
        final[e.id] = 0;
      });
      const taken = /* @__PURE__ */ new Set();
      for (const t of COVER_SLOTS) {
        if (pick[t]) {
          final[pick[t].id] = t;
          taken.add(pick[t].id);
        }
      }
      for (const t of COVER_SLOTS) {
        const h = holderOf[t];
        if (!pick[t] && h && !taken.has(h.id)) {
          final[h.id] = t;
          taken.add(h.id);
        }
      }
      const covered = COVER_SLOTS.filter((t) => pinnedCovers(t) || avail.some((e) => final[e.id] === t)).length;
      let sq = 0, changes = 0;
      avail.forEach((e) => {
        const h = hrs[e.id] + valueHoursForDay(e.id, dk, final[e.id]);
        sq += h * h;
        if (final[e.id] !== val(e)) changes++;
      });
      const key = [COVER_SLOTS.length - covered, sq, changes];
      if (!best || key[0] < best.key[0] || key[0] === best.key[0] && (key[1] < best.key[1] || key[1] === best.key[1] && key[2] < best.key[2])) {
        best = { key, final: Object.assign({}, final) };
      }
    };
    const rec = (t) => {
      if (t > COVER_SLOTS.length) {
        evaluate();
        return;
      }
      pick[t] = null;
      if (pinnedCovers(t)) {
        rec(t + 1);
        return;
      }
      rec(t + 1);
      for (const e of avail) {
        if (used.has(e.id) || !can[e.id][t]) continue;
        used.add(e.id);
        pick[t] = e;
        rec(t + 1);
        used.delete(e.id);
        pick[t] = null;
      }
    };
    rec(1);
    if (!best) return;
    avail.forEach((e) => {
      if (best.final[e.id] !== val(e)) today[String(e.id)] = best.final[e.id];
    });
  }
  function coverageGaps(year, month) {
    const gaps = [];
    const emps = state.employees;
    if (!emps.length) return gaps;
    for (let d = 1; d <= daysInMonth(year, month); d++) {
      const day = state.schedule[dateKey(year, month, d)];
      if (!day || Object.keys(day).length < emps.length) continue;
      const miss = [1, 2, 3, 4].filter((t) => !emps.some((e) => SLOT_VALUES[t].includes(day[String(e.id)])));
      if (miss.length) gaps.push({ day: d, shifts: miss.map((t) => SLOT_LABELS[t]) });
    }
    return gaps;
  }
  function duplicateShifts(year, month) {
    const out = [];
    for (let d = 1; d <= daysInMonth(year, month); d++) {
      const day = state.schedule[dateKey(year, month, d)];
      if (!day) continue;
      const dup = [1, 2, 3, 4].filter((t) => state.employees.filter((e) => SLOT_VALUES[t].includes(day[String(e.id)])).length > 1);
      if (dup.length) out.push({ day: d, shifts: dup.map((t) => SLOT_LABELS[t]) });
    }
    return out;
  }
  function restGaps(year, month) {
    const out = [];
    const emps = state.employees;
    if (!emps.length) return out;
    const dim = daysInMonth(year, month);
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(year, month, d);
      const day = state.schedule[dk];
      if (!day) continue;
      const pd = new Date(year, month - 1, d - 1);
      const pk = dateKey(pd.getFullYear(), pd.getMonth() + 1, pd.getDate());
      const prevDay2 = state.schedule[pk] || {};
      const pinToday = state.pinned && state.pinned[dk] || {};
      const pinPrev = state.pinned && state.pinned[pk] || {};
      emps.forEach((e) => {
        const cur = day[String(e.id)] || 0;
        if (cur === 4) return;
        const prev = prevDay2[String(e.id)] || 0;
        const rest = restBetween(prev, cur);
        if (rest >= MIN_REST_H) return;
        const pinned = Object.prototype.hasOwnProperty.call(pinToday, String(e.id)) || Object.prototype.hasOwnProperty.call(pinPrev, String(e.id));
        out.push({ day: d, name: e.name, from: prev, to: cur, rest, pinned });
      });
    }
    return out;
  }
  function renderGapList(y, m) {
    const el = document.getElementById("gap-list");
    if (!el) return;
    const gaps = coverageGaps(y, m);
    const dups = duplicateShifts(y, m);
    const lines = [];
    if (gaps.length) lines.push("⚠️ Ture neacoperite (nu se pot acoperi respectând odihna minimă de " + MIN_REST_H + "h): " + gaps.map((g) => g.day + "." + pad(m) + " (" + g.shifts.join(", ") + ")").join(" • ") + " — corectează manual din dropdown.");
    if (dups.length) lines.push("⚠️ Ture cu mai mulți dispeceri (regula: cel mult unul pe tură): " + dups.map((g) => g.day + "." + pad(m) + " (" + g.shifts.join(", ") + ")").join(" • ") + ".");
    const consFallback = consemnFallbackDays(y, m);
    if (consFallback.length) lines.push("⚠️ Consemn completat prin fallback (C1/C2 dat unui angajat care nu are ziua ca sărbătoare în calendarul propriu): " + consFallback.map((d) => d + "." + pad(m)).join(" • ") + " — verifică dacă este acceptabil.");
    const consGaps = consemnCoverageGaps(y, m);
    if (consGaps.length) lines.push("⚠️ Consemn incomplet: " + consGaps.map((g) => g.day + "." + pad(m) + " (" + g.missing.join("/") + ")").join(" • ") + " — completează manual din dropdown.");
    const rests = restGaps(y, m);
    if (rests.length) lines.push("⚠️ Odihnă sub " + MIN_REST_H + "h între ture: " + rests.slice(0, 12).map((r) => r.day + "." + pad(m) + " " + r.name + " (" + SHIFT_NAMES2[r.from] + "→" + SHIFT_NAMES2[r.to] + ", " + r.rest + "h" + (r.pinned ? ", fixat manual" : "") + ")").join(" • ") + (rests.length > 12 ? " …" : "") + " — corectează din dropdown.");
    const dim = daysInMonth(y, m);
    const complete = state.employees.length && Array.from({ length: dim }, (_, i) => state.schedule[dateKey(y, m, i + 1)]).every((day) => day && Object.keys(day).length >= state.employees.length);
    if (complete) {
      const pinAt = (eid, dk) => !!(state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], String(eid)));
      let worst = 0, worstPinned = false;
      const names = [];
      state.employees.forEach((e) => {
        let run = 0, runPinned = false;
        for (let d = 1; d <= dim; d++) {
          const dk = dateKey(y, m, d);
          const v = (state.schedule[dk] || {})[String(e.id)] || 0;
          if (MODE2.isWorkShift(v)) {
            run++;
            if (pinAt(e.id, dk)) runPinned = true;
            if (run > worst) {
              worst = run;
              names.length = 0;
              worstPinned = runPinned;
            }
            if (run === worst && run > MAX_CONSEC_DAYS && !names.includes(e.name)) names.push(e.name);
          } else {
            run = 0;
            runPinned = false;
          }
        }
      });
      if (worst > MAX_CONSEC_DAYS) {
        if (worstPinned) {
          lines.push("⚠️ Serii de peste " + MAX_CONSEC_DAYS + " zile lucrate la rând (până la " + worst + "), cu dimineața de după T4 socotită, inclusiv ture fixate manual: " + names.join(", ") + " — corectează fixările din dropdown dacă nu e acceptabil.");
        } else {
          lines.push("ℹ️ Serii de peste " + MAX_CONSEC_DAYS + " zile lucrate la rând (până la " + worst + "), cu dimineața de după T4 socotită: " + names.join(", ") + ". Așa se întâmplă când nu sunt " + MIN_DAYOFF_LEN + " dispeceri disponibili (concedii, efectiv mic) — acoperirea 24h are prioritate; corectează manual dacă nu e acceptabil.");
        }
      }
    }
    el.innerHTML = lines.map(esc).join("<br>");
  }
  function monthComplete(y, m) {
    if (isMonthGenerated(y, m)) return true;
    const n = state.employees.length;
    if (!n) return false;
    const dim = daysInMonth(y, m);
    for (let d = 1; d <= dim; d++) {
      const day = state.schedule[dateKey(y, m, d)];
      if (!day || Object.keys(day).length < n) return false;
    }
    return true;
  }
  var _sixMonthsBusy = false;
  function planSixMonths() {
    if (!state.employees.length) {
      setStatus("Adaugă cel puțin un dispecer.", "warn");
      return null;
    }
    const y = state.currentYear;
    const s1 = [1, 2, 3, 4, 5, 6], s2 = [7, 8, 9, 10, 11, 12];
    const todo = (months2) => months2.filter((m) => !monthComplete(y, m));
    const done = (months2) => months2.filter((m) => monthComplete(y, m));
    const names = (list) => list.map((m) => getMonthName(m)).join(", ");
    let months = todo(s1), semester = 1;
    if (!months.length) {
      months = todo(s2);
      semester = 2;
    }
    if (!months.length) {
      setStatus("Semestrele I și II din " + y + ' sunt deja generate. Modificările în lunile complete se fac manual sau cu „Curăță" + „Generare" pe luna dorită.', "info");
      return null;
    }
    const semMonths = semester === 1 ? s1 : s2;
    const frozenMonths = done(semMonths);
    const partialMonths = months.filter((m) => {
      if (monthComplete(y, m)) return false;
      const dim = daysInMonth(y, m);
      for (let d = 1; d <= dim; d++) {
        if (state.schedule[dateKey(y, m, d)]) return true;
      }
      return false;
    });
    let msg = (semester === 1 ? "Completez semestrul I " + y + ": " + names(months) + "." : "Semestrul I e complet. Generez semestrul II " + y + ": " + names(months) + ".") + (frozenMonths.length ? " Lunile deja complete (" + names(frozenMonths) + ") rămân neatinse." : "") + (partialMonths.length ? " Lunile parțiale (" + names(partialMonths) + ") se completează doar în zilele lipsă (ziua incompletă se regenerează integral); restul zilelor rămân neatinse." : "");
    if (semester === 2) {
      msg += " Ianuarie–iunie rămân neatinse; echilibrarea continuă din ianuarie, ca să recuperezi diferențele.";
      const now = /* @__PURE__ */ new Date();
      if (y === now.getFullYear() && now.getMonth() + 1 < 6) {
        msg += " Semestrul II se recomandă din iunie (acum e " + getMonthName(now.getMonth() + 1) + ").";
      }
    }
    msg += " Continui?";
    if (!confirm(msg)) return null;
    return { y, months, semester, frozenMonths, partialMonths, names };
  }
  function finishSixMonths(plan, gaps, y0, m0) {
    state.genDay = 0;
    state.genStats = null;
    state.genYear = 0;
    state.genMonth = 0;
    state.genDim = 0;
    genDay = 0;
    genStats = null;
    genYear = 0;
    genMonth = 0;
    genDim = 0;
    document.getElementById("sel-year").value = y0;
    document.getElementById("sel-month").value = m0;
    state.currentYear = y0;
    state.currentMonth = m0;
    resetModeCaches();
    updateButtons();
    render();
    setStatus("Semestrul " + (plan.semester === 1 ? "I" : "II") + " " + plan.y + ": completate " + plan.names(plan.months) + "." + (plan.frozenMonths.length ? " " + plan.names(plan.frozenMonths) + " au rămas neatinse." : "") + " Echilibrarea continuă din ianuarie." + (gaps.length ? " ⚠️ Ture neacoperite în: " + gaps.join(", ") + "." : ""), gaps.length ? "warn" : "success");
  }
  function generateSixMonths() {
    const plan = planSixMonths();
    if (!plan) return;
    const { y, months, frozenMonths, partialMonths, names } = plan;
    if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("6-luni");
    if (typeof versionsSetSkipAuto === "function") versionsSetSkipAuto(true);
    const realConfirm = window.confirm;
    window.confirm = () => true;
    const gaps = [];
    const y0 = state.currentYear, m0 = state.currentMonth;
    beginDeferredRender();
    beginBulkGeneration();
    try {
      for (const m of months) {
        document.getElementById("sel-year").value = y;
        document.getElementById("sel-month").value = m;
        state.currentYear = y;
        state.currentMonth = m;
        const prefix = monthKey(y, m) + "-";
        const hasData = Object.keys(state.schedule).some((k) => k.startsWith(prefix));
        const missing = missingDaysInMonth(y, m);
        if (!missing.length) {
          markMonthGenerated(y, m);
        } else if (hasData) {
          generateMissingDays(y, m);
        } else {
          startGeneration();
          generateAll();
        }
        globalThis.saveState();
        const g = coverageGaps(y, m).length;
        if (g) gaps.push(getMonthName(m) + " (" + g + " zile)");
      }
    } finally {
      endBulkGeneration();
      endDeferredRender();
      window.confirm = realConfirm;
      if (typeof versionsSetSkipAuto === "function") versionsSetSkipAuto(false);
    }
    finishSixMonths(plan, gaps, y0, m0);
  }
  async function generateSixMonthsAsync() {
    if (_sixMonthsBusy) return;
    const plan = planSixMonths();
    if (!plan) return;
    _sixMonthsBusy = true;
    const { y, months, frozenMonths, partialMonths, names } = plan;
    if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("6-luni");
    if (typeof versionsSetSkipAuto === "function") versionsSetSkipAuto(true);
    const realConfirm = window.confirm;
    window.confirm = () => true;
    const gaps = [];
    const y0 = state.currentYear, m0 = state.currentMonth;
    beginDeferredRender();
    beginBulkGeneration();
    try {
      for (const m of months) {
        document.getElementById("sel-year").value = y;
        document.getElementById("sel-month").value = m;
        state.currentYear = y;
        state.currentMonth = m;
        const prefix = monthKey(y, m) + "-";
        const hasData = Object.keys(state.schedule).some((k) => k.startsWith(prefix));
        const missing = missingDaysInMonth(y, m);
        const monthLabel = getMonthName(m) + " " + y;
        const onProgress = (cur, total, label) => setStatus("Se generează " + (label || monthLabel) + "… ziua " + cur + "/" + total, "info");
        setStatus("Se generează " + monthLabel + "…", "info");
        if (!missing.length) {
          markMonthGenerated(y, m);
        } else if (hasData) {
          await generateMissingDaysChunked(y, m, { chunkDays: 5, onProgress, label: monthLabel });
        } else {
          startGeneration();
          await generateAllChunked({ chunkDays: 5, onProgress, label: monthLabel });
        }
        globalThis.saveState();
        const g = coverageGaps(y, m).length;
        if (g) gaps.push(getMonthName(m) + " (" + g + " zile)");
        await yieldToEventLoop();
      }
    } catch (e) {
      console.warn("generateSixMonthsAsync:", e);
    } finally {
      endBulkGeneration();
      endDeferredRender();
      window.confirm = realConfirm;
      if (typeof versionsSetSkipAuto === "function") versionsSetSkipAuto(false);
      _sixMonthsBusy = false;
    }
    finishSixMonths(plan, gaps, y0, m0);
  }
  function looksLikeOtherModule(data) {
    if (data.module && data.module !== "dedl") return true;
    const emps = Array.isArray(data.employees) ? data.employees : [];
    if (emps.some((e) => e && (e.category === "urban" || e.category === "rural" || e.category === "8ore" || e.category === "dispecer" || e.forced8 || e.crew))) return true;
    if (data.config && (data.config.urban || data.config.rural)) return true;
    return false;
  }
  var ORG_FIELDS = [
    { key: "formatia", label: "Formația / Unitatea", valPh: "ex: Formația Dispecerat Piatra Neamț" },
    { key: "sefFOL", label: "Șef FOL EM", valPh: "Nume Prenume", sig: "sig-sef" },
    { key: "responsabilTehnic", label: "Responsabil Tehnic", valPh: "Nume Prenume", sig: "sig-resp" },
    { key: "judet", label: "Județ (pentru Șef CORE)", valPh: "ex: Neamț" },
    { key: "aprobat", label: "Aprobat Șef CORE", valPh: "Nume Prenume", sig: "sig-aprobat" }
  ];
  var ORG_DEFAULT_ENTITY = "Delgaz Grid S.A";
  function orgLabel(org, key) {
    const f = ORG_FIELDS.find((x) => x.key === key);
    const v = (org.labels[key] || "").trim();
    return v || (f ? f.label : key);
  }
  function orgOn(org, key) {
    return !org.off[key];
  }
  function orgSubtitle(org) {
    return [orgOn(org, "formatia") ? org.formatia : "", org.entitate].map((s) => (s || "").trim()).filter(Boolean).join(" — ");
  }
  function orgSignatures(org) {
    return ORG_FIELDS.filter((f) => f.sig && orgOn(org, f.key)).map((f) => {
      let label = orgLabel(org, f.key);
      if (f.key === "aprobat" && orgOn(org, "judet") && (org.judet || "").trim()) label += " " + org.judet.trim();
      return { key: f.key, id: f.sig, label, name: (org[f.key] || "").trim() };
    });
  }
  function orgFieldToggled(key) {
    const on = document.getElementById("org-on-" + key).checked;
    document.getElementById("org-val-" + key).disabled = !on;
    document.getElementById("org-row-" + key).classList.toggle("off", !on);
  }

  // src/compat/dedl.js
  var LEGACY_FUNCTIONS = [
    "dedlShiftTip",
    "dedlConsemnTip",
    "nextDateKeyOf",
    "nextDayIsT4",
    "t1HasNightWith",
    "t1NightCredit",
    "t1NightAdjust",
    "prevDateKeyOf",
    "getConsemn",
    "setConsemn",
    "extraHoursFor",
    "setExtraHours",
    "holidaySetFor",
    "isWeekendKey",
    "isHolidayKey",
    "shiftPartList",
    "consemnScore",
    "consemnMaskScore",
    "consemnAllowedMasks",
    "consemnMonthStats",
    "workedHoursOnDay",
    "nightHoursOnDay",
    "specialHours",
    "specialHoursYear",
    "hoursToDate",
    "shiftCountToDate",
    "consemnHoursToDate",
    "assignConsemnDay",
    "onConsemnChange",
    "ytdNormYear",
    "ytdTotals",
    "cycleLength",
    "avgHoursPerDay",
    "defaultState",
    "migrateState",
    "weekendHolidayShifts",
    "weekendHolidayHoursToDate",
    "dedlCycleAllowed",
    "assignDedlCycle",
    "assignDedlShifts",
    "assignDispecerShifts",
    "restBetween",
    "holidayShiftsYear",
    "dayContext",
    "rebalanceCoverage",
    "coverageGaps",
    "duplicateShifts",
    "restGaps",
    "renderGapList",
    "monthComplete",
    "generateSixMonths",
    "generateSixMonthsAsync",
    "looksLikeOtherModule",
    "orgLabel",
    "orgOn",
    "orgSubtitle",
    "orgSignatures",
    "orgFieldToggled"
  ];
  for (const name of LEGACY_FUNCTIONS) {
    Object.defineProperty(globalThis, name, {
      value: dedl_exports[name],
      configurable: true,
      enumerable: true,
      writable: true
    });
  }
  var LEGACY_CONSTANTS = [
    "STORAGE_KEY",
    "VERSION_KEY",
    "ORG_KEY",
    "APP_VERSION",
    "DB_NAME",
    "MODE",
    "CHANGELOG",
    "SHIFT_NAMES",
    "SHIFT_HOURS",
    "CONS_NAMES",
    "CONS_HOURS",
    "CONS_SPAN",
    "CONS_SPILL_H",
    "SHIFT_PARTS",
    "CONS_PARTS",
    "NIGHT_PARTS",
    "T4_SPILL_TIP",
    "MIN_CYCLE_LEN",
    "MIN_DAYOFF_LEN",
    "NORM_H_PER_DAY",
    "BLOCK_NEXT",
    "BLOCK_REMAINING",
    "BLOCK_HOURS",
    "COVER_SLOTS",
    "SLOT_VALUES",
    "SLOT_LABELS",
    "SHIFT_SPAN",
    "MIN_REST_H",
    "MAX_CONSEC_DAYS",
    "ORG_FIELDS",
    "ORG_DEFAULT_ENTITY"
  ];
  for (const name of LEGACY_CONSTANTS) {
    Object.defineProperty(globalThis, name, {
      value: dedl_exports[name],
      configurable: true,
      enumerable: false,
      writable: false
    });
  }

  // src/core/ui/shell.js
  var shell_exports = {};
  __export(shell_exports, {
    HELP_TABS: () => HELP_TABS,
    SHELL_POST: () => SHELL_POST,
    SHELL_PRE: () => SHELL_PRE,
    buildHelpModal: () => buildHelpModal,
    buildShell: () => buildShell2,
    shellFill: () => shellFill
  });
  var SHELL_PRE = `<div id="app">
  <h1 style="align-items:center">
    <img id="header-logo" alt="Delgaz Grid" width="160" height="68" style="height:68px;width:auto;flex-shrink:0;margin-right:14px">
    <span style="display:flex;flex-direction:column;gap:2px;flex:1">
{{titleLine}}
      <span id="org-subtitle" style="font-size:13px;font-weight:500;color:var(--text-muted)">Delgaz Grid S.A</span>
    </span>
    <label class="ctrl-label no-print" style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;margin-right:6px" title="Comută modulul aplicației (Exploatare / Dispecer)">Modul
      <select id="sel-app" data-change="switch-app" style="font-size:12px;padding:4px 6px;font-weight:700">
{{appOptions}}
      </select>
    </label>
    <button class="btn btn-outline btn-sm no-print" data-action="open-org-modal" title="Setări organizație" style="margin-right:6px;font-size:16px;padding:4px 10px">⚙️</button>
    <select data-theme-select class="theme-select no-print" aria-label="Temă interfață" title="Alege tema interfeței" style="font-size:12px;padding:4px 6px;font-weight:700;margin-right:6px;max-width:180px"></select>
  </h1>

  <div class="controls no-print" style="padding:10px 14px">
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;width:100%">
      <button class="btn btn-outline btn-sm" data-action="prev-month" title="Luna anterioară" style="padding:4px 8px;font-size:14px">‹</button>
      <label class="ctrl-label" style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600">Luna
        <select id="sel-month" data-change="render" style="font-size:12px;padding:4px 6px">
          <option value="1">Ianuarie</option><option value="2">Februarie</option><option value="3">Martie</option>
          <option value="4">Aprilie</option><option value="5">Mai</option><option value="6">Iunie</option>
          <option value="7">Iulie</option><option value="8">August</option><option value="9">Septembrie</option>
          <option value="10">Octombrie</option><option value="11">Noiembrie</option><option value="12">Decembrie</option>
        </select>
      </label>
      <label class="ctrl-label" style="display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600">An
        <input type="number" id="sel-year" min="2020" max="2040" data-change="render" style="width:68px;font-size:12px;padding:4px 6px">
      </label>
      <button class="btn btn-outline btn-sm" data-action="next-month" title="Luna următoare" style="padding:4px 8px;font-size:14px">›</button>
      <span style="width:1px;height:24px;background:var(--border);display:inline-block"></span>
{{controlsAndAddModal}}
      <div class="modal-buttons">
        <button class="btn btn-outline" data-action="close-add-employee">Anulează</button>
        <button class="btn btn-success" data-action="add-employee">Adaugă</button>
      </div>
    </div>
  </div>

{{orgAndExtraModals}}
      </div>
    </div>
  </div>

  <div id="status" class="status-msg info no-print" style="display:none"></div>

  <div class="table-wrap">
    <table id="schedule-table">
      <thead id="table-head"></thead>
      <tbody id="table-body"></tbody>
    </table>
    <div id="table-legend" style="padding:16px 0 4px;font-size:11px;display:flex;flex-wrap:wrap;gap:6px;align-items:center"></div>
    <div id="holiday-list" style="padding:0 0 8px;font-size:11px;display:flex;flex-wrap:wrap;gap:6px;align-items:center"></div>
{{gapList}}
    <div id="empty-msg" class="empty-msg"></div>
  </div>
  <div id="db-status" style="font-size:11px;color:var(--text-muted);margin:4px 0 8px;text-align:right" class="no-print">💾 IndexedDB: inițializare...</div>

  <!-- Semnături — poziționate imediat după tabel în DOM (nu doar în CSS) ca la print să apară
       chiar sub grafic, pe aceeași pagină. Invizibile pe ecran (.signatures{display:none}),
       poziția DOM contează doar pt. ordinea de print — mutate aici din josul paginii, unde
       apăreau DUPĂ #summary (care are page-break-before:always), ajungând pe altă pagină decât
       tabelul, contrar intenției documentate în CSS (bug găsit la audit). -->
  <div id="signatures" class="signatures">
    <div class="signature-box">
      <div class="line" id="sig-sef">Șef FOL EM<br>—</div>
    </div>
    <div class="signature-box">
      <div class="line" id="sig-resp">Responsabil Tehnic<br>—</div>
    </div>
    <div class="signature-box">
      <div class="line" id="sig-aprobat">Aprobat<br>—</div>
    </div>
  </div>

    <input type="file" id="import-file" accept=".json" style="display:none" data-change="import-json">
    <input type="file" id="import-employees-file" accept=".json" style="display:none" data-change="import-employees-json">
  <div class="toolbar no-print">
    <!-- Fișiere dropdown -->
    <div class="tb-group tb-dd-wrap">
        <button class="btn btn-outline btn-sm" data-action="toggle-menu" data-menu="dd-fisiere" data-tooltip="Salvează sau încarcă grafice și date">💾 Fișiere ▾</button>
      <div class="tb-dd" id="dd-fisiere">
{{exportTooltips}}
      </div>
    </div>
    <div class="tb-sep"></div>
    <!-- Export -->
    <div class="tb-group">
        <button class="btn btn-outline btn-sm" data-action="export-excel" data-tooltip="Exportă graficul în format Excel (.xlsx) cu stiluri și logo">📊 Excel</button>
        <button class="btn btn-primary btn-sm" data-action="print-schedule" data-tooltip="Printează graficul sau salvează ca PDF (Ctrl+P)">🖨️ Print / PDF</button>
{{toolbarExtra}}
    </div>
    <div class="tb-sep"></div>
    <!-- Ajutor + versiune -->
    <div class="tb-group">
        <button class="btn btn-outline btn-sm" data-action="open-holidays" data-tooltip="Configurează sărbătorile legale comune pentru toate modulele">🎉 Sărbători</button>
        <button class="btn btn-outline btn-sm" data-action="open-versions-modal" data-tooltip="Salvează, compară, publică final și restaurează versiuni ale graficului">🗂️ Versiuni</button>
      <span id="version-status" class="version-status version-status-draft" data-tooltip="Starea lunii afișate față de ultimul final publicat">Estimativ</span>
        <button class="btn btn-outline btn-sm" data-action="open-help" data-tooltip="Deschide manualul de utilizare cu instrucțiuni detaliate">📖 Manual</button>
        <span class="version-badge no-print" id="app-version-badge" role="button" tabindex="0" data-action="show-changelog" data-keydown="show-changelog" data-tooltip="Ce e nou în această versiune — click pentru detalii"></span>
      <span class="version-badge no-print" id="commit-badge" data-tooltip="Numărul de commituri din istoricul aplicației — util ca reper de versiune"></span>
    </div>
  </div>

  <div id="summary" class="summary"></div>
</div>

<!-- Modal changelog / ce e nou -->
  <div id="changelog-modal" class="modal-overlay" style="display:none" data-action="backdrop-changelog">
  <div class="modal-content" style="max-width:500px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
      <span style="font-size:28px;line-height:1">🆕</span>
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--accent);letter-spacing:.05em;text-transform:uppercase" id="cl-version"></div>
        <h3 style="margin:0;font-size:17px" id="cl-title"></h3>
      </div>
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px">Iată ce s-a schimbat față de versiunea anterioară:</p>
    <ul id="cl-items" class="cl-list"></ul>
    <div class="modal-buttons" style="margin-top:16px">
      <button class="btn btn-primary" data-action="close-changelog">Am înțeles</button>
    </div>
  </div>
</div>

{{devNote}}`;
  var SHELL_POST = `<div id="emp-modal" class="modal-overlay" style="display:none" data-action="backdrop-emp">
  <div class="modal-content">
{{editModalBody}}
      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;align-items:center">
        <input type="date" id="leave-from" style="font-size:12px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none">
        <span style="font-size:12px;color:var(--text-muted)">→</span>
        <input type="date" id="leave-to" style="font-size:12px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none">
        <select id="leave-type" style="font-size:12px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;outline:none">
{{leaveBaseOptions}}
{{leaveInstOption}}
        </select>
            <button class="btn btn-outline" data-action="apply-leave-interval" style="font-size:12px;padding:5px 10px">Aplică</button>
      </div>
    </div>
{{forced8Field}}
    <div class="modal-buttons">
        <button class="btn btn-danger" id="modal-btn-delete" data-action="delete-confirm-step">🗑 Șterge</button>
        <button class="btn btn-outline" data-action="close-modal">Anulează</button>
        <button class="btn btn-primary" data-action="save-modal-employee">Salvează</button>
    </div>
  </div>
</div>

`;
  var HELP_TABS = [
    ["start", "🚀 Început rapid"],
    ["config", "⚙️ Configurare"],
    ["gen", "▶ Generare"],
    ["rules", "📏 Reguli"],
    ["edit", "✏️ Editare"],
    ["stats", "📈 Statistici"],
    ["export", "💾 Fișiere &amp; Export"]
  ];
  function shellFill(tmpl, values) {
    const out = [];
    tmpl.split("\n").forEach((line) => {
      const m = /^\{\{(\w+)\}\}$/.exec(line);
      if (!m) {
        out.push(line);
        return;
      }
      const v = values[m[1]];
      if (v === void 0) return;
      out.push(...v.split("\n"));
    });
    return out.join("\n");
  }
  function buildHelpModal() {
    const modeBlock = (key, active) => {
      const tabs = HELP_TABS.map(
        ([k, lbl], i) => '      <button class="help-tab' + (i === 0 ? " active" : "") + '" data-action="help-tab" data-help-mode="' + key + '" data-help-tab="' + k + '">' + lbl + "</button>"
      ).join("\n");
      const panels = MANUALS[key].panels;
      return '    <div id="help-mode-' + key + '" class="help-mode-wrap" style="display:' + (active ? "flex" : "none") + '">\n    <div class="help-tabs">\n' + tabs + '\n    </div>\n    <div style="overflow-y:auto;flex:1;font-size:13px;line-height:1.7;color:var(--text);padding-right:4px">\n\n' + panels + "\n    </div>\n    </div>\n";
    };
    const keys = Object.keys(MANUALS);
    const buttons = keys.map(
      (k) => '      <button class="help-mode' + (MODE.helpMode === k ? " active" : "") + '" data-mode="' + k + '" data-action="help-mode" data-help-mode="' + k + '">' + MANUALS[k].label + "</button>"
    ).join("\n");
    return '<div id="help-modal" class="modal-overlay" style="display:none" data-action="backdrop-help">\n  <div class="modal-content" style="max-width:1100px;width:94vw;max-height:90vh;display:flex;flex-direction:column;padding-bottom:12px">\n    <h3 style="margin-bottom:10px">📖 Manual de utilizare</h3>\n    <div class="help-modes">\n' + buttons + "\n    </div>\n" + keys.map((k) => modeBlock(k, MODE.helpMode === k)).join("") + '    <div class="modal-buttons" style="margin-top:12px">\n      <button class="btn btn-outline" data-action="open-manual-page">↗ Deschide în pagină nouă</button>\n      <button class="btn btn-primary" data-action="close-help">Închide</button>\n    </div>\n  </div>\n</div>\n\n';
  }
  function buildShell2() {
    const s = MODE.shell || {};
    const appOptions = APP_MODES.map(
      (m) => '        <option value="' + m.id + '"' + (m.id === MODE.id ? " selected" : "") + ">" + m.label + "</option>"
    ).join("\n");
    const postValues = Object.assign({
      leaveBaseOptions: '          <option value="5">CO — Concediu Odihnă</option>\n          <option value="6">CM — Concediu Medical</option>'
    }, s);
    return shellFill(SHELL_PRE, Object.assign({}, s, { appOptions })) + buildHelpModal() + shellFill(SHELL_POST, postValues);
  }

  // src/compat/shell.js
  var LEGACY_FUNCTIONS2 = [
    "shellFill",
    "buildHelpModal",
    "buildShell"
  ];
  for (const name of LEGACY_FUNCTIONS2) {
    Object.defineProperty(globalThis, name, {
      value: shell_exports[name],
      configurable: true,
      enumerable: true,
      writable: true
    });
  }
  Object.defineProperty(globalThis, "SHELL_PRE", {
    value: SHELL_PRE,
    configurable: true,
    enumerable: false,
    writable: false
  });
  Object.defineProperty(globalThis, "SHELL_POST", {
    value: SHELL_POST,
    configurable: true,
    enumerable: false,
    writable: false
  });
  Object.defineProperty(globalThis, "HELP_TABS", {
    value: HELP_TABS,
    configurable: true,
    enumerable: false,
    writable: false
  });

  // src/core/domain/dates.js
  var dates_exports = {};
  __export(dates_exports, {
    dateKey: () => dateKey2,
    daysInMonth: () => daysInMonth2,
    getMonthName: () => getMonthName2,
    isValidDateKey: () => isValidDateKey2,
    monthKey: () => monthKey2,
    pad: () => pad2
  });
  function daysInMonth2(year, month) {
    return new Date(year, month, 0).getDate();
  }
  function pad2(n) {
    return String(n).padStart(2, "0");
  }
  function dateKey2(year, month, day) {
    return year + "-" + pad2(month) + "-" + pad2(day);
  }
  function monthKey2(year, month) {
    return year + "-" + pad2(month);
  }
  function isValidDateKey2(dk) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dk)) return false;
    const y = +dk.slice(0, 4), m = +dk.slice(5, 7), d = +dk.slice(8, 10);
    if (y < 1900 || y > 2099) return false;
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
  }
  function getMonthName2(m) {
    const names = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
    return names[m - 1];
  }

  // src/core/domain/holidays.js
  var holidays_exports = {};
  __export(holidays_exports, {
    FIXED_HOLIDAYS: () => FIXED_HOLIDAYS,
    HOLIDAYS_DB: () => HOLIDAYS_DB,
    HOLIDAY_SETTINGS_KEY: () => HOLIDAY_SETTINGS_KEY,
    MOVABLE_NAMES: () => MOVABLE_NAMES,
    _catholicEaster: () => _catholicEaster,
    _movableHolidays: () => _movableHolidays,
    _orthodoxEaster: () => _orthodoxEaster,
    _validDate: () => _validDate,
    defaultHolidaySettings: () => defaultHolidaySettings,
    getBaseHolidays: () => getBaseHolidays,
    getLegalHolidays: () => getLegalHolidays2,
    getLegalHolidaysFor: () => getLegalHolidaysFor2,
    loadHolidaySettings: () => loadHolidaySettings,
    saveHolidaySettings: () => saveHolidaySettings,
    workingDays: () => workingDays2,
    workingDaysFor: () => workingDaysFor2
  });
  var HOLIDAY_SETTINGS_KEY = "graficTura_sarbatori";
  var FIXED_HOLIDAYS = [
    ["01-01", "Anul Nou"],
    ["01-02", "Anul Nou"],
    ["01-06", "Boboteaza"],
    ["01-07", "Sf. Ioan Botezătorul"],
    ["01-24", "Unirea Principatelor Române"],
    ["05-01", "Ziua Muncii"],
    ["06-01", "Ziua Copilului"],
    ["08-15", "Adormirea Maicii Domnului"],
    ["11-30", "Sf. Andrei"],
    ["12-01", "Ziua Națională"],
    ["12-25", "Crăciunul"],
    ["12-26", "Crăciunul"]
  ];
  var MOVABLE_NAMES = /* @__PURE__ */ new Set([
    "Vinerea Mare",
    "Paștele",
    "A doua zi de Paște",
    "Rusaliile",
    "A doua zi de Rusalii"
  ]);
  var HOLIDAYS_DB = {
    2027: [
      ["2027-01-01", "Anul Nou"],
      ["2027-01-02", "Anul Nou"],
      ["2027-01-06", "Boboteaza"],
      ["2027-01-07", "Sf. Ioan Botezătorul"],
      ["2027-01-24", "Unirea Principatelor Române"],
      ["2027-04-30", "Vinerea Mare"],
      ["2027-05-01", "Ziua Muncii"],
      ["2027-05-02", "Paștele"],
      ["2027-05-03", "A doua zi de Paște"],
      ["2027-06-01", "Ziua Copilului"],
      ["2027-06-20", "Rusaliile"],
      ["2027-06-21", "A doua zi de Rusalii"],
      ["2027-08-15", "Adormirea Maicii Domnului"],
      ["2027-11-30", "Sf. Andrei"],
      ["2027-12-01", "Ziua Națională"],
      ["2027-12-25", "Crăciunul"],
      ["2027-12-26", "Crăciunul"]
    ],
    2028: [
      ["2028-01-01", "Anul Nou"],
      ["2028-01-02", "Anul Nou"],
      ["2028-01-06", "Boboteaza"],
      ["2028-01-07", "Sf. Ioan Botezătorul"],
      ["2028-01-24", "Unirea Principatelor Române"],
      ["2028-04-14", "Vinerea Mare"],
      ["2028-04-16", "Paștele"],
      ["2028-04-17", "A doua zi de Paște"],
      ["2028-05-01", "Ziua Muncii"],
      ["2028-06-01", "Ziua Copilului"],
      ["2028-06-04", "Rusaliile"],
      ["2028-06-05", "A doua zi de Rusalii"],
      ["2028-08-15", "Adormirea Maicii Domnului"],
      ["2028-11-30", "Sf. Andrei"],
      ["2028-12-01", "Ziua Națională"],
      ["2028-12-25", "Crăciunul"],
      ["2028-12-26", "Crăciunul"]
    ],
    2029: [
      ["2029-01-01", "Anul Nou"],
      ["2029-01-02", "Anul Nou"],
      ["2029-01-06", "Boboteaza"],
      ["2029-01-07", "Sf. Ioan Botezătorul"],
      ["2029-01-24", "Unirea Principatelor Române"],
      ["2029-04-06", "Vinerea Mare"],
      ["2029-04-08", "Paștele"],
      ["2029-04-09", "A doua zi de Paște"],
      ["2029-05-01", "Ziua Muncii"],
      ["2029-05-27", "Rusaliile"],
      ["2029-05-28", "A doua zi de Rusalii"],
      ["2029-06-01", "Ziua Copilului"],
      ["2029-08-15", "Adormirea Maicii Domnului"],
      ["2029-11-30", "Sf. Andrei"],
      ["2029-12-01", "Ziua Națională"],
      ["2029-12-25", "Crăciunul"],
      ["2029-12-26", "Crăciunul"]
    ],
    2030: [
      ["2030-01-01", "Anul Nou"],
      ["2030-01-02", "Anul Nou"],
      ["2030-01-06", "Boboteaza"],
      ["2030-01-07", "Sf. Ioan Botezătorul"],
      ["2030-01-24", "Unirea Principatelor Române"],
      ["2030-04-26", "Vinerea Mare"],
      ["2030-04-28", "Paștele"],
      ["2030-04-29", "A doua zi de Paște"],
      ["2030-05-01", "Ziua Muncii"],
      ["2030-06-01", "Ziua Copilului"],
      ["2030-06-16", "Rusaliile"],
      ["2030-06-17", "A doua zi de Rusalii"],
      ["2030-08-15", "Adormirea Maicii Domnului"],
      ["2030-11-30", "Sf. Andrei"],
      ["2030-12-01", "Ziua Națională"],
      ["2030-12-25", "Crăciunul"],
      ["2030-12-26", "Crăciunul"]
    ]
  };
  function _orthodoxEaster(y) {
    const a = y % 4, b = y % 7, c = y % 19;
    const d = (19 * c + 15) % 30;
    const e = (2 * a + 4 * b - d + 34) % 7;
    const month = Math.floor((d + e + 114) / 31);
    const day = (d + e + 114) % 31 + 1;
    const dt = new Date(y, month - 1, day);
    dt.setDate(dt.getDate() + 13);
    return dt;
  }
  function _catholicEaster(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = (h + l - 7 * m + 114) % 31 + 1;
    return new Date(y, month - 1, day);
  }
  function _addDays(dt, n) {
    const r = new Date(dt);
    r.setDate(r.getDate() + n);
    return r;
  }
  function _mk(dt, y) {
    return { date: dateKey2(y, dt.getMonth() + 1, dt.getDate()), name: "" };
  }
  function _movableHolidays(y, calendar) {
    const easter = calendar === "catholic" ? _catholicEaster(y) : _orthodoxEaster(y);
    return [
      Object.assign(_mk(_addDays(easter, -2), y), { name: "Vinerea Mare" }),
      Object.assign(_mk(easter, y), { name: "Paștele" }),
      Object.assign(_mk(_addDays(easter, 1), y), { name: "A doua zi de Paște" }),
      Object.assign(_mk(_addDays(easter, 49), y), { name: "Rusaliile" }),
      Object.assign(_mk(_addDays(easter, 50), y), { name: "A doua zi de Rusalii" })
    ];
  }
  function _fixedHolidays(y) {
    return FIXED_HOLIDAYS.map(([md, name]) => ({ date: y + "-" + md, name }));
  }
  function _computeBaseHolidays(y) {
    return _fixedHolidays(y).concat(_movableHolidays(y, "orthodox")).sort((a, b) => a.date.localeCompare(b.date));
  }
  function getBaseHolidays(y) {
    const db = HOLIDAYS_DB[y];
    if (db) return db.map(([date, name]) => ({ date, name }));
    return _computeBaseHolidays(y);
  }
  function defaultHolidaySettings() {
    return { version: 1, disabled: {}, custom: {} };
  }
  function loadHolidaySettings() {
    try {
      const storage = globalThis.localStorage;
      if (!storage || typeof storage.getItem !== "function") return defaultHolidaySettings();
      const raw = storage.getItem(HOLIDAY_SETTINGS_KEY);
      if (!raw) return defaultHolidaySettings();
      const s = JSON.parse(raw);
      if (!s || typeof s !== "object") return defaultHolidaySettings();
      if (!s.disabled || typeof s.disabled !== "object" || Array.isArray(s.disabled)) s.disabled = {};
      if (!s.custom || typeof s.custom !== "object" || Array.isArray(s.custom)) s.custom = {};
      s.version = 1;
      return s;
    } catch (e) {
      return defaultHolidaySettings();
    }
  }
  function saveHolidaySettings(settings) {
    const s = settings || defaultHolidaySettings();
    let storage = null;
    try {
      storage = globalThis.localStorage;
    } catch (e) {
      storage = null;
    }
    if (storage && typeof storage.setItem === "function") {
      storage.setItem(HOLIDAY_SETTINGS_KEY, JSON.stringify(s));
    }
    _holidayCache = {};
    return s;
  }
  function _validDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8, 10);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
  }
  function _applyOverrides(list, y) {
    const s = loadHolidaySettings();
    const disList = Array.isArray(s.disabled[y]) ? s.disabled[y] : [];
    const custList = Array.isArray(s.custom[y]) ? s.custom[y] : [];
    const disabled = new Set(disList.filter((d) => typeof d === "string" && _validDate(d)));
    const custom = custList.filter((h) => h && typeof h === "object" && typeof h.date === "string" && _validDate(h.date) && h.date.slice(0, 4) === String(y));
    const byDate = /* @__PURE__ */ new Map();
    list.forEach((h) => {
      if (!disabled.has(h.date)) byDate.set(h.date, { date: h.date, name: h.name });
    });
    custom.forEach((h) => byDate.set(h.date, { date: h.date, name: String(h.name || "Sărbătoare").trim() || "Sărbătoare" }));
    return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
  }
  var _holidayCache = {};
  function getLegalHolidays2(y) {
    if (!(y >= 1900 && y <= 2099)) return [];
    if (_holidayCache[y]) return _holidayCache[y];
    const list = _applyOverrides(getBaseHolidays(y), y);
    _holidayCache[y] = list;
    return list;
  }
  function getLegalHolidaysFor2(emp, y) {
    if (!(y >= 1900 && y <= 2099)) return [];
    const calendar = emp && emp.easterCalendar === "catholic" ? "catholic" : "orthodox";
    if (calendar === "orthodox") return getLegalHolidays2(y);
    const fixed = getBaseHolidays(y).filter((h) => !MOVABLE_NAMES.has(h.name));
    return _applyOverrides(fixed.concat(_movableHolidays(y, "catholic")), y);
  }
  function _workingDaysFor(emp, y, m) {
    if (!(y >= 1900 && y <= 2099)) return null;
    const dim = daysInMonth2(y, m);
    const prefix = y + "-" + pad2(m);
    const holidays = emp ? getLegalHolidaysFor2(emp, y) : getLegalHolidays2(y);
    const holidaySet = new Set(holidays.filter((h) => h.date.startsWith(prefix)).map((h) => h.date));
    let wd = 0;
    for (let d = 1; d <= dim; d++) {
      const dow = new Date(y, m - 1, d).getDay();
      if (dow === 0 || dow === 6) continue;
      if (holidaySet.has(dateKey2(y, m, d))) continue;
      wd++;
    }
    return wd;
  }
  function workingDays2(y, m) {
    return _workingDaysFor(null, y, m);
  }
  function workingDaysFor2(emp, y, m) {
    return _workingDaysFor(emp, y, m);
  }

  // src/core/domain/validation.js
  var validation_exports = {};
  __export(validation_exports, {
    coerceShiftValue: () => coerceShiftValue,
    inferGeneratedMonths: () => inferGeneratedMonths,
    invalidImportMessage: () => invalidImportMessage,
    monthFullyFilled: () => monthFullyFilled,
    sanitizeConsemn: () => sanitizeConsemn,
    sanitizeEmployees: () => sanitizeEmployees,
    sanitizeExtraHours: () => sanitizeExtraHours2,
    sanitizeGeneratedMonths: () => sanitizeGeneratedMonths,
    sanitizeMonthFlags: () => sanitizeMonthFlags,
    sanitizePinned: () => sanitizePinned,
    sanitizeSchedule: () => sanitizeSchedule,
    sanitizeVersionData: () => sanitizeVersionData,
    sanitizeVersionsGeneric: () => sanitizeVersionsGeneric,
    sanitizeVersionsState: () => sanitizeVersionsState
  });
  var LEGACY_FALLBACK_MAX_SHIFT_VALUE = 10;
  function maxShiftValueOf(deps) {
    return deps && typeof deps.maxShiftValue === "number" ? deps.maxShiftValue : LEGACY_FALLBACK_MAX_SHIFT_VALUE;
  }
  function dateUtilsOf(deps) {
    return {
      isValidDateKey: deps && typeof deps.isValidDateKey === "function" ? deps.isValidDateKey : isValidDateKey2,
      daysInMonth: deps && typeof deps.daysInMonth === "function" ? deps.daysInMonth : daysInMonth2,
      dateKey: deps && typeof deps.dateKey === "function" ? deps.dateKey : dateKey2
    };
  }
  function requireFunction(deps, name) {
    const fn = deps && deps[name];
    if (typeof fn !== "function") {
      throw new TypeError("validation: deps." + name + " trebuie să fie o funcție");
    }
    return fn;
  }
  function sanitizeEmployees(emps, deps = {}) {
    const list = Array.isArray(emps) ? emps.filter((e) => e && typeof e === "object" && !Array.isArray(e)) : [];
    const used = /* @__PURE__ */ new Set();
    let next = 1;
    list.forEach((e) => {
      const n = Number(e.id);
      if (Number.isInteger(n) && n > 0 && n >= next) next = n + 1;
    });
    const normalizeEmployee = typeof deps.normalizeEmployee === "function" ? deps.normalizeEmployee : null;
    const warn = typeof deps.warn === "function" ? deps.warn : console.warn;
    return list.map((src) => {
      const e = { ...src };
      let id = Number(src.id);
      if (!Number.isInteger(id) || id <= 0 || used.has(id)) id = next++;
      used.add(id);
      e.id = id;
      e.name = (typeof src.name === "string" ? src.name : src.name == null ? "" : String(src.name)).slice(0, 120);
      if (normalizeEmployee) {
        try {
          normalizeEmployee(e);
        } catch (err) {
          warn("normalizeEmployee:", err);
        }
      }
      return e;
    });
  }
  function coerceShiftValue(v, maxV, deps = {}) {
    if (Number.isInteger(v) && v >= 0 && v <= maxV) return v;
    if (typeof v === "string" && typeof deps.parseShiftValue === "function") {
      const parsed = deps.parseShiftValue(v);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed <= maxV) return parsed;
    }
    return null;
  }
  function invalidImportMessage(n) {
    return n + (n === 1 ? " valoare/cod invalid a fost ignorat." : " valori/coduri invalide au fost ignorate.");
  }
  function sanitizeSchedule(schedule, deps = {}) {
    const out = {};
    let dropped = 0;
    const maxV = maxShiftValueOf(deps);
    if (!schedule || typeof schedule !== "object" || Array.isArray(schedule)) {
      return { schedule: out, dropped };
    }
    const { isValidDateKey: isValidDateKey3 } = dateUtilsOf(deps);
    for (const dk in schedule) {
      if (!isValidDateKey3(dk)) {
        dropped++;
        continue;
      }
      const src = schedule[dk];
      if (!src || typeof src !== "object" || Array.isArray(src)) {
        dropped++;
        continue;
      }
      const day = {};
      for (const eid in src) {
        const v = coerceShiftValue(src[eid], maxV, deps);
        if (v === null) {
          dropped++;
          continue;
        }
        day[eid] = v;
      }
      out[dk] = day;
    }
    return { schedule: out, dropped };
  }
  function sanitizePinned(p, deps = {}) {
    const out = {};
    if (!p || typeof p !== "object" || Array.isArray(p)) return out;
    const maxV = maxShiftValueOf(deps);
    const { isValidDateKey: isValidDateKey3 } = dateUtilsOf(deps);
    const isWorkShift = requireFunction(deps, "isWorkShift");
    if (!Array.isArray(deps.keepOnClear)) {
      throw new TypeError("validation: deps.keepOnClear trebuie să fie un array");
    }
    const keepOnClear = deps.keepOnClear;
    for (const dk in p) {
      if (!isValidDateKey3(dk)) continue;
      const src = p[dk];
      if (!src || typeof src !== "object" || Array.isArray(src)) continue;
      const day = {};
      for (const eid in src) {
        const v = src[eid];
        if (!Number.isInteger(v) || v < 0 || v > maxV) continue;
        if (!isWorkShift(v) || keepOnClear.includes(v)) continue;
        day[eid] = v;
      }
      if (Object.keys(day).length) out[dk] = day;
    }
    return out;
  }
  function monthFullyFilled(s, year, month, deps = {}) {
    const n = s.employees ? s.employees.length : 0;
    if (!n) return false;
    const { daysInMonth: daysInMonth3, dateKey: dateKey3 } = dateUtilsOf(deps);
    const dim = daysInMonth3(year, month);
    for (let d = 1; d <= dim; d++) {
      const day = s.schedule && s.schedule[dateKey3(year, month, d)];
      if (!day || Object.keys(day).length < n) return false;
    }
    return true;
  }
  function inferGeneratedMonths(s, deps = {}) {
    const out = {};
    const seen = /* @__PURE__ */ new Set();
    for (const k in s.schedule || {}) {
      const p = k.slice(0, 7);
      if (!/^\d{4}-\d{2}$/.test(p) || seen.has(p)) continue;
      seen.add(p);
      const y = parseInt(p.slice(0, 4), 10);
      const m = parseInt(p.slice(5, 7), 10);
      if (monthFullyFilled(s, y, m, deps)) out[p] = true;
    }
    return out;
  }
  function sanitizeGeneratedMonths(g, s, deps = {}) {
    const hasData = (p) => Object.keys(s.schedule || {}).some((k) => k.startsWith(p + "-"));
    const out = {};
    if (g && typeof g === "object" && !Array.isArray(g)) {
      for (const p in g) {
        if (!/^\d{4}-\d{2}$/.test(p) || !g[p]) continue;
        if (hasData(p)) out[p] = true;
      }
    }
    const inferred = inferGeneratedMonths(s, deps);
    for (const p in inferred) {
      if (!(p in out)) out[p] = true;
    }
    return out;
  }
  function sanitizeConsemn(raw, deps = {}) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    const { isValidDateKey: isValidDateKey3 } = dateUtilsOf(deps);
    for (const dk in raw) {
      if (!isValidDateKey3(dk)) continue;
      const src = raw[dk];
      if (!src || typeof src !== "object" || Array.isArray(src)) continue;
      const day = {};
      for (const eid in src) {
        const v = src[eid];
        if (Number.isInteger(v) && v >= 0 && v <= 7) day[String(eid)] = v;
      }
      if (Object.keys(day).length) out[dk] = day;
    }
    return out;
  }
  function sanitizeExtraHours2(raw, ids) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    const hasIds = ids && typeof ids.has === "function";
    for (const mk in raw) {
      if (!/^\d{4}-\d{2}$/.test(mk)) continue;
      const y = +mk.slice(0, 4);
      const m = +mk.slice(5, 7);
      if (y < 1900 || y > 2099 || m < 1 || m > 12) continue;
      const src = raw[mk];
      if (!src || typeof src !== "object" || Array.isArray(src)) continue;
      const day = {};
      for (const eid in src) {
        if (hasIds && !ids.has(String(eid))) continue;
        const v = Number(String(src[eid]).replace(",", "."));
        if (!Number.isFinite(v) || v <= 0) continue;
        day[String(eid)] = Math.round(v * 10) / 10;
      }
      if (Object.keys(day).length) out[mk] = day;
    }
    return out;
  }
  function sanitizeMonthFlags(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    for (const mk in raw) {
      if (/^\d{4}-\d{2}$/.test(mk) && raw[mk]) out[mk] = true;
    }
    return out;
  }
  function sanitizeVersionData(data, deps = {}) {
    data = data || {};
    const out = {
      schedule: sanitizeSchedule(data.schedule || {}, deps).schedule,
      pinned: sanitizePinned(data.pinned || {}, deps),
      generatedMonths: sanitizeMonthFlags(data.generatedMonths || {})
    };
    if ("consemn" in data) out.consemn = sanitizeConsemn(data.consemn || {}, deps);
    if ("extraHours" in data) out.extraHours = sanitizeExtraHours2(data.extraHours || {});
    return out;
  }
  function sanitizeVersionsGeneric(raw, idMap = null, deps = {}) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const random = typeof deps.random === "function" ? deps.random : Math.random;
    const now = typeof deps.now === "function" ? deps.now : () => (/* @__PURE__ */ new Date()).toISOString();
    for (const v of raw) {
      if (!v || typeof v !== "object" || !/^\d{4}-\d{2}$/.test(String(v.month || ""))) continue;
      let seq = Number.isInteger(v.seq) && v.seq > 0 ? v.seq : out.length + 1;
      const oldId = String(v.id || "");
      let id = /^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(oldId) ? oldId : "";
      if (!id) id = v.month + "-v" + seq;
      while (seen.has(id)) id = v.month + "-v" + seq + "-" + random().toString(36).slice(2, 6);
      seen.add(id);
      if (idMap && oldId && !idMap.has(oldId)) idMap.set(oldId, id);
      const status = ["draft", "final", "auto", "archived"].includes(v.status) ? v.status : "draft";
      out.push({
        id,
        month: String(v.month),
        seq,
        status,
        label: String(v.label || "").slice(0, 120),
        note: String(v.note || "").slice(0, 500),
        createdAt: String(v.createdAt || now()),
        data: sanitizeVersionData(v.data || {}, deps)
      });
    }
    return out;
  }
  function sanitizeVersionsState(s, deps = {}) {
    const idMap = /* @__PURE__ */ new Map();
    const versions = sanitizeVersionsGeneric(s.versions, idMap, deps);
    let finalVersions = s.finalVersions;
    if (!finalVersions || typeof finalVersions !== "object" || Array.isArray(finalVersions)) {
      finalVersions = {};
    } else {
      finalVersions = { ...finalVersions };
    }
    const ids = new Set(versions.map((v) => v.id));
    for (const mk in finalVersions) {
      let fid = finalVersions[mk];
      if (fid && !ids.has(fid) && idMap.has(String(fid))) fid = idMap.get(String(fid));
      if (ids.has(fid)) finalVersions[mk] = fid;
      else delete finalVersions[mk];
    }
    return { versions, finalVersions };
  }

  // src/core/state/store.js
  var store_exports = {};
  __export(store_exports, {
    getState: () => getState,
    setState: () => setState
  });
  var state2;
  function getState() {
    return state2;
  }
  function setState(next) {
    state2 = next;
    return state2;
  }

  // src/core/state/runtime.js
  var runtime_exports = {};
  __export(runtime_exports, {
    getGenCOCM: () => getGenCOCM,
    getGenDay: () => getGenDay,
    getGenDim: () => getGenDim,
    getGenMonth: () => getGenMonth,
    getGenStats: () => getGenStats,
    getGenYear: () => getGenYear,
    initFromState: () => initFromState,
    setGenCOCM: () => setGenCOCM,
    setGenDay: () => setGenDay,
    setGenDim: () => setGenDim,
    setGenMonth: () => setGenMonth,
    setGenStats: () => setGenStats,
    setGenYear: () => setGenYear
  });
  var genDay2 = 0;
  var genStats2 = null;
  var genCOCM2 = {};
  var genYear2 = 0;
  var genMonth2 = 0;
  var genDim2 = 0;
  function initFromState(state3) {
    const s = state3 || {};
    genDay2 = s.genDay || 0;
    genStats2 = s.genStats || null;
    genCOCM2 = s.preservedCOCM || {};
    genYear2 = s.genYear || 0;
    genMonth2 = s.genMonth || 0;
    genDim2 = s.genDim || 0;
    return { genDay: genDay2, genStats: genStats2, genCOCM: genCOCM2, genYear: genYear2, genMonth: genMonth2, genDim: genDim2 };
  }
  function getGenDay() {
    return genDay2;
  }
  function setGenDay(v) {
    genDay2 = v;
  }
  function getGenStats() {
    return genStats2;
  }
  function setGenStats(v) {
    genStats2 = v;
  }
  function getGenCOCM() {
    return genCOCM2;
  }
  function setGenCOCM(v) {
    genCOCM2 = v;
  }
  function getGenYear() {
    return genYear2;
  }
  function setGenYear(v) {
    genYear2 = v;
  }
  function getGenMonth() {
    return genMonth2;
  }
  function setGenMonth(v) {
    genMonth2 = v;
  }
  function getGenDim() {
    return genDim2;
  }
  function setGenDim(v) {
    genDim2 = v;
  }

  // src/core/state/adopt.js
  var adopt_exports = {};
  __export(adopt_exports, {
    adoptState: () => adoptState,
    nextEmployeeId: () => nextEmployeeId,
    pruneEmployeeMaps: () => pruneEmployeeMaps,
    syncLastEmployeeId: () => syncLastEmployeeId
  });
  function syncLastEmployeeId(s) {
    let max = Number.isInteger(s.lastEmployeeId) ? s.lastEmployeeId : 0;
    (s.employees || []).forEach((e) => {
      if (Number.isInteger(e.id) && e.id > max) max = e.id;
    });
    const scan = (obj) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      for (const k in obj) {
        const day = obj[k];
        if (!day || typeof day !== "object" || Array.isArray(day)) continue;
        for (const eid in day) {
          const n = Number(eid);
          if (Number.isInteger(n) && n > max) max = n;
        }
      }
    };
    scan(s.schedule);
    scan(s.pinned);
    scan(s.consemn);
    scan(s.extraHours);
    if (Array.isArray(s.versions)) s.versions.forEach((v) => {
      if (v && v.data && typeof v.data === "object") {
        scan(v.data.schedule);
        scan(v.data.pinned);
        scan(v.data.consemn);
        scan(v.data.extraHours);
      }
    });
    s.lastEmployeeId = max;
  }
  function nextEmployeeId(state3) {
    let max = Number.isInteger(state3.lastEmployeeId) ? state3.lastEmployeeId : 0;
    state3.employees.forEach((e) => {
      if (Number.isInteger(e.id) && e.id > max) max = e.id;
    });
    state3.lastEmployeeId = max + 1;
    return state3.lastEmployeeId;
  }
  function pruneEmployeeMaps(s) {
    const ids = new Set((s.employees || []).map((e) => String(e.id)));
    const prune = (obj) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      for (const k in obj) {
        const day = obj[k];
        if (!day || typeof day !== "object" || Array.isArray(day)) {
          delete obj[k];
          continue;
        }
        for (const eid in day) {
          if (!ids.has(String(eid))) delete day[eid];
        }
        if (!Object.keys(day).length) delete obj[k];
      }
    };
    prune(s.schedule);
    prune(s.pinned);
    prune(s.consemn);
    prune(s.extraHours);
    prune(s.preservedCOCM);
  }
  function adoptState(s, deps = {}) {
    const migrateState3 = deps.migrateState;
    if (typeof migrateState3 !== "function") {
      throw new TypeError("adoptState: deps.migrateState trebuie să fie o funcție");
    }
    s.employees = sanitizeEmployees(s.employees, deps);
    syncLastEmployeeId(s);
    migrateState3(s);
    const now = typeof deps.today === "function" ? deps.today() : /* @__PURE__ */ new Date();
    if (!Number.isInteger(s.currentMonth) || s.currentMonth < 1 || s.currentMonth > 12) {
      s.currentMonth = now.getMonth() + 1;
    }
    if (!Number.isInteger(s.currentYear) || s.currentYear < 1900 || s.currentYear > 2099) {
      s.currentYear = now.getFullYear();
    }
    if (!Array.isArray(s.versions)) s.versions = [];
    if (!s.finalVersions || typeof s.finalVersions !== "object" || Array.isArray(s.finalVersions)) {
      s.finalVersions = {};
    }
    const versions = sanitizeVersionsState(s, deps);
    s.versions = versions.versions;
    s.finalVersions = versions.finalVersions;
    const clean = sanitizeSchedule(s.schedule || {}, deps);
    s.schedule = clean.schedule;
    s.pinned = sanitizePinned(s.pinned || {}, deps);
    pruneEmployeeMaps(s);
    s.generatedMonths = sanitizeGeneratedMonths(s.generatedMonths, s, deps);
    const ids = new Set(s.employees.map((e) => String(e.id)));
    for (const dk in s.pinned) {
      for (const eid in s.pinned[dk]) {
        if (!ids.has(eid)) delete s.pinned[dk][eid];
      }
      if (!Object.keys(s.pinned[dk]).length) delete s.pinned[dk];
    }
    return clean.dropped;
  }

  // src/core/platform/idb.js
  function createIdb(options = {}) {
    const {
      indexedDB = globalThis.indexedDB,
      name,
      version = 1,
      store = "state"
    } = options;
    let db = null;
    function openDB2() {
      return new Promise((resolve, reject) => {
        if (db) return resolve(db);
        if (!indexedDB || typeof indexedDB.open !== "function") {
          reject(new Error("IndexedDB indisponibil"));
          return;
        }
        const req = indexedDB.open(name, version);
        req.onupgradeneeded = (e) => {
          const d = e.target.result;
          if (!d.objectStoreNames.contains(store)) d.createObjectStore(store);
        };
        req.onsuccess = (e) => {
          db = e.target.result;
          resolve(db);
        };
        req.onerror = (e) => reject(e.target.error);
      });
    }
    function get(key) {
      return openDB2().then((d) => new Promise((resolve, reject) => {
        const tx = d.transaction(store, "readonly");
        const req = tx.objectStore(store).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      }));
    }
    function put(key, value) {
      return openDB2().then((d) => new Promise((resolve, reject) => {
        const tx = d.transaction(store, "readwrite");
        tx.objectStore(store).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      }));
    }
    return { openDB: openDB2, get, put };
  }

  // src/core/platform/storage.js
  function resolveLocalStorage() {
    try {
      const s = globalThis.localStorage;
      if (!s || typeof s.getItem !== "function" || typeof s.setItem !== "function") return null;
      return s;
    } catch (e) {
      return null;
    }
  }
  function createStorage(options = {}) {
    const injected = options.localStorage;
    function storage() {
      return injected !== void 0 ? injected : resolveLocalStorage();
    }
    function safeGetItem2(key) {
      try {
        const s = storage();
        if (!s || typeof s.getItem !== "function") return null;
        const value = s.getItem(key);
        return value === void 0 ? null : value;
      } catch (e) {
        return null;
      }
    }
    function safeSetItem2(key, value) {
      try {
        const s = storage();
        if (!s || typeof s.setItem !== "function") return false;
        s.setItem(key, value);
        return true;
      } catch (e) {
        return false;
      }
    }
    function readJson2(key, fallback = null) {
      const raw = safeGetItem2(key);
      if (raw === null) return fallback;
      try {
        const value = JSON.parse(raw);
        return value === void 0 ? fallback : value;
      } catch (e) {
        return fallback;
      }
    }
    return { safeGetItem: safeGetItem2, safeSetItem: safeSetItem2, readJson: readJson2 };
  }
  var defaultStorage = createStorage();
  function safeGetItem(key) {
    return defaultStorage.safeGetItem(key);
  }
  function safeSetItem(key, value) {
    return defaultStorage.safeSetItem(key, value);
  }
  function readJson(key, fallback = null) {
    return defaultStorage.readJson(key, fallback);
  }

  // src/compat/domain.js
  var api = { ...dates_exports, ...holidays_exports, ...validation_exports };
  Object.assign(globalThis, api);
  function defineAccessor(name, get, set) {
    Object.defineProperty(globalThis, name, {
      configurable: true,
      enumerable: true,
      get,
      set
    });
  }
  defineAccessor("state", getState, setState);
  defineAccessor("genDay", getGenDay, setGenDay);
  defineAccessor("genStats", getGenStats, setGenStats);
  defineAccessor("genCOCM", getGenCOCM, setGenCOCM);
  defineAccessor("genYear", getGenYear, setGenYear);
  defineAccessor("genMonth", getGenMonth, setGenMonth);
  defineAccessor("genDim", getGenDim, setGenDim);
  globalThis.GT = Object.assign(globalThis.GT || {}, {
    dates: dates_exports,
    holidays: holidays_exports,
    validation: validation_exports,
    store: store_exports,
    runtime: runtime_exports,
    adopt: adopt_exports,
    domain: api,
    platform: {
      createIdb,
      createStorage,
      safeGetItem,
      safeSetItem,
      readJson
    }
  });

  // src/core/ui/versions.js
  var versions_exports = {};
  __export(versions_exports, {
    VERSIONS_MAX_AUTO_TOTAL: () => VERSIONS_MAX_AUTO_TOTAL,
    VERSION_ACTION_LABELS: () => VERSION_ACTION_LABELS,
    closeVersionsModal: () => closeVersionsModal,
    compareVersion: () => compareVersion,
    deleteVersion: () => deleteVersion,
    ensureVersionsModal: () => ensureVersionsModal,
    getVersionsSkipAuto: () => getVersionsSkipAuto,
    nextVersionSeq: () => nextVersionSeq,
    openVersionsModal: () => openVersionsModal,
    pruneVersions: () => pruneVersions,
    publishVersion: () => publishVersion,
    renderVersionStatus: () => renderVersionStatus2,
    renderVersionsModal: () => renderVersionsModal,
    restoreVersion: () => restoreVersion,
    sanitizeVersionsGeneric: () => sanitizeVersionsGeneric2,
    sanitizeVersionsState: () => sanitizeVersionsState2,
    saveCurrentVersion: () => saveCurrentVersion,
    saveVersion: () => saveVersion,
    saveVersionMeta: () => saveVersionMeta,
    setVersionsSkipAuto: () => setVersionsSkipAuto,
    toggleVersionEdit: () => toggleVersionEdit,
    uniqueVersionId: () => uniqueVersionId,
    versionAutoSnapshot: () => versionAutoSnapshot2,
    versionCurrentMonthData: () => versionCurrentMonthData,
    versionDataSnapshot: () => versionDataSnapshot,
    versionDiff: () => versionDiff,
    versionInfoForMonth: () => versionInfoForMonth2,
    versionMonthData: () => versionMonthData,
    versionSanitizeConsemn: () => versionSanitizeConsemn,
    versionSanitizeData: () => versionSanitizeData,
    versionSanitizeExtraHours: () => versionSanitizeExtraHours,
    versionSanitizeMonthFlags: () => versionSanitizeMonthFlags,
    versionStatusLabel: () => versionStatusLabel,
    versionSuffix: () => versionSuffix2,
    versionsHasData: () => versionsHasData,
    versionsSetSkipAuto: () => versionsSetSkipAuto2
  });
  var VERSIONS_MAX_AUTO_TOTAL = 8;
  var versionsSkipAuto = false;
  function getVersionsSkipAuto() {
    return versionsSkipAuto;
  }
  function setVersionsSkipAuto(v) {
    versionsSkipAuto = !!v;
  }
  function versionsSetSkipAuto2(v) {
    versionsSkipAuto = !!v;
  }
  function versionSanitizeConsemn(raw) {
    return globalThis.GT.domain.sanitizeConsemn(raw, globalThis.validationDeps());
  }
  function versionSanitizeExtraHours(raw) {
    return globalThis.GT.domain.sanitizeExtraHours(raw);
  }
  function versionSanitizeMonthFlags(raw) {
    return globalThis.GT.domain.sanitizeMonthFlags(raw);
  }
  function versionDataSnapshot() {
    const state3 = globalThis.state;
    const data = {
      schedule: state3.schedule || {},
      pinned: state3.pinned || {},
      generatedMonths: state3.generatedMonths || {}
    };
    if (state3.consemn !== void 0) data.consemn = state3.consemn;
    if (state3.extraHours !== void 0) data.extraHours = state3.extraHours;
    return JSON.parse(JSON.stringify(data));
  }
  function versionSanitizeData(data) {
    return globalThis.GT.domain.sanitizeVersionData(data, globalThis.validationDeps());
  }
  function sanitizeVersionsGeneric2(raw, idMap) {
    return globalThis.GT.domain.sanitizeVersionsGeneric(raw, idMap, globalThis.validationDeps());
  }
  function sanitizeVersionsState2(s) {
    const res = globalThis.GT.domain.sanitizeVersionsState(s, globalThis.validationDeps());
    s.versions = res.versions;
    s.finalVersions = res.finalVersions;
  }
  function versionsHasData() {
    const state3 = globalThis.state;
    return Object.keys(state3.schedule || {}).length > 0 || state3.consemn && Object.keys(state3.consemn).length > 0 || state3.extraHours && Object.keys(state3.extraHours).length > 0 || Object.keys(state3.pinned || {}).length > 0;
  }
  function nextVersionSeq(month) {
    const state3 = globalThis.state;
    return (state3.versions || []).filter((v) => v.month === month).reduce((max, v) => Math.max(max, v.seq || 0), 0) + 1;
  }
  function uniqueVersionId(month, seq) {
    const state3 = globalThis.state;
    const base = month + "-v" + seq;
    const used = new Set((state3.versions || []).map((v) => v.id));
    let id = base;
    while (used.has(id)) id = base + "-" + Math.random().toString(36).slice(2, 6);
    return id;
  }
  function pruneVersions() {
    const state3 = globalThis.state;
    if (!Array.isArray(state3.versions)) return;
    const autos = state3.versions.filter((v) => v.status === "auto").sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    const drop = new Set(autos.slice(VERSIONS_MAX_AUTO_TOTAL).map((v) => v.id));
    if (drop.size) state3.versions = state3.versions.filter((v) => !drop.has(v.id));
  }
  function saveVersion(status, label, note, silent) {
    const state3 = globalThis.state;
    const month = globalThis.monthKey(state3.currentYear, state3.currentMonth);
    const seq = nextVersionSeq(month);
    const v = {
      id: uniqueVersionId(month, seq),
      month,
      seq,
      status: status === "final" ? "final" : status === "auto" ? "auto" : "draft",
      label: String(label || (status === "final" ? "Final" : "Estimativ")).slice(0, 120),
      note: String(note || "").slice(0, 500),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      data: versionDataSnapshot()
    };
    if (!Array.isArray(state3.versions)) state3.versions = [];
    if (v.status === "final") {
      state3.versions.forEach((x) => {
        if (x.month === month && x.status === "final") x.status = "archived";
      });
      if (!state3.finalVersions) state3.finalVersions = {};
      state3.finalVersions[month] = v.id;
    }
    state3.versions.push(v);
    pruneVersions();
    globalThis.saveState();
    if (!silent) {
      renderVersionStatus2();
      renderVersionsModal();
      globalThis.setStatus("Versiune salvată: " + v.label + " (v" + v.seq + ").", "success");
    }
    return v;
  }
  var VERSION_ACTION_LABELS = {
    generare: "înainte de generare",
    curatare: "înainte de Curăță",
    "import-luna": "înainte de import lună",
    "import-backup": "înainte de import backup",
    restaurare: "înainte de restaurare",
    "stergere-angajat": "înainte de ștergere angajat",
    "6-luni": "înainte de generarea a 6 luni"
  };
  function versionAutoSnapshot2(kind) {
    if (versionsSkipAuto || !versionsHasData()) return;
    const state3 = globalThis.state;
    const month = globalThis.monthKey(state3.currentYear, state3.currentMonth);
    const data = versionDataSnapshot();
    const lastAuto = (state3.versions || []).filter((v) => v.month === month && v.status === "auto").sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))[0];
    if (lastAuto && JSON.stringify(lastAuto.data) === JSON.stringify(data)) return;
    const label = "Auto — " + (VERSION_ACTION_LABELS[kind] || kind) + " (" + globalThis.getMonthName(state3.currentMonth) + " " + state3.currentYear + ")";
    saveVersion("auto", label, "", true);
  }
  function versionMonthData(data, mk) {
    const prefix = mk + "-";
    const schedule = {}, pinned = {}, consemn = {};
    for (const k in data.schedule || {}) if (k.startsWith(prefix)) schedule[k] = data.schedule[k];
    for (const k in data.pinned || {}) if (k.startsWith(prefix)) pinned[k] = data.pinned[k];
    for (const k in data.consemn || {}) if (k.startsWith(prefix)) consemn[k] = data.consemn[k];
    return {
      schedule,
      pinned,
      consemn,
      extraHours: (data.extraHours || {})[mk] || {},
      generated: !!(data.generatedMonths || {})[mk],
      hasConsemn: "consemn" in data && !!data.consemn,
      hasExtraHours: "extraHours" in data && !!data.extraHours
    };
  }
  function versionCurrentMonthData() {
    const state3 = globalThis.state;
    return versionMonthData({
      schedule: state3.schedule,
      pinned: state3.pinned,
      generatedMonths: state3.generatedMonths,
      consemn: state3.consemn,
      extraHours: state3.extraHours
    }, globalThis.monthKey(state3.currentYear, state3.currentMonth));
  }
  function versionDiff(version) {
    const state3 = globalThis.state;
    const mk = globalThis.monthKey(state3.currentYear, state3.currentMonth);
    const cur = versionCurrentMonthData();
    const old = versionMonthData(version.data, mk);
    const counts = { ture: 0, consemn: 0, alteOre: 0, fixari: 0, total: 0 };
    const dks = /* @__PURE__ */ new Set([...Object.keys(cur.schedule), ...Object.keys(old.schedule)]);
    for (const dk of dks) {
      const a = cur.schedule[dk] || {}, b = old.schedule[dk] || {};
      for (const eid of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) {
        if ((a[eid] || 0) !== (b[eid] || 0)) counts.ture++;
      }
      const ca = cur.consemn[dk] || {}, cb = old.consemn[dk] || {};
      for (const eid of /* @__PURE__ */ new Set([...Object.keys(ca), ...Object.keys(cb)])) {
        if ((ca[eid] || 0) !== (cb[eid] || 0)) counts.consemn++;
      }
      const pa = cur.pinned[dk] || {}, pb = old.pinned[dk] || {};
      for (const eid of /* @__PURE__ */ new Set([...Object.keys(pa), ...Object.keys(pb)])) {
        if ((pa[eid] || 0) !== (pb[eid] || 0)) counts.fixari++;
      }
    }
    for (const eid of /* @__PURE__ */ new Set([...Object.keys(cur.extraHours), ...Object.keys(old.extraHours)])) {
      if ((cur.extraHours[eid] || 0) !== (old.extraHours[eid] || 0)) counts.alteOre++;
    }
    if (cur.generated !== old.generated) counts.fixari++;
    counts.total = counts.ture + counts.consemn + counts.alteOre + counts.fixari;
    return counts;
  }
  function versionStatusLabel(v) {
    if (v.status === "final") return "Final";
    if (v.status === "auto") return "Auto";
    if (v.status === "archived") return "Final anterior";
    return "Estimativ";
  }
  function renderVersionStatus2() {
    const el = document.getElementById("version-status");
    if (!el) return;
    const state3 = globalThis.state;
    const mk = globalThis.monthKey(state3.currentYear, state3.currentMonth);
    const id = (state3.finalVersions || {})[mk];
    const final = id ? (state3.versions || []).find((v) => v.id === id) : null;
    if (!final) {
      el.textContent = "Estimativ";
      el.className = "version-status version-status-draft";
      el.title = "Nu există un final publicat pentru luna afișată.";
      return;
    }
    const d = versionDiff(final);
    el.textContent = "Final v" + final.seq + (d.total ? " · modificat" : "");
    el.className = "version-status " + (d.total ? "version-status-warn" : "version-status-final");
    el.title = d.total ? "Există " + d.total + " diferențe față de finalul publicat." : "Starea curentă este identică cu finalul publicat.";
  }
  function ensureVersionsModal() {
    let modal = document.getElementById("versions-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "versions-modal";
    modal.className = "modal-overlay";
    modal.style.display = "none";
    modal.innerHTML = '<div class="modal-content" style="max-width:920px;width:94vw;max-height:90vh;overflow-y:auto"><h3>🗂️ Versiuni — <span id="versions-month-title"></span></h3><div class="versions-hint">Versiunile sunt copii complete ale graficului (toate lunile). Lista de mai jos este filtrată pe luna afișată.</div><div id="versions-list" class="versions-list"></div><div class="version-save"><div class="version-save-title">Salvează o versiune</div><input id="version-label" type="text" maxlength="120" placeholder="Etichetă (ex. Final după concedii)"><input id="version-note" type="text" maxlength="500" placeholder="Notă (opțional)"><div class="version-save-actions"><button class="btn btn-outline btn-sm" data-action="version-save" data-status="draft">💾 Salvează estimativ</button><button class="btn btn-success btn-sm" data-action="version-save" data-status="final">✅ Salvează ca final</button></div></div><div class="modal-buttons" style="margin-top:14px"><button class="btn btn-primary" data-action="version-close">Închide</button></div></div>';
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeVersionsModal();
        return;
      }
      const target = e.target && typeof e.target.closest === "function" ? e.target.closest("[data-action]") : null;
      if (!target || !modal.contains(target)) return;
      const id = target.dataset.versionId || "";
      switch (target.dataset.action) {
        case "version-save":
          saveCurrentVersion(target.dataset.status);
          break;
        case "version-close":
          closeVersionsModal();
          break;
        case "version-publish":
          if (id) publishVersion(id);
          break;
        case "version-restore":
          if (id) restoreVersion(id);
          break;
        case "version-compare":
          if (id) compareVersion(id);
          break;
        case "version-edit":
          if (id) toggleVersionEdit(id, true);
          break;
        case "version-cancel-edit":
          if (id) toggleVersionEdit(id, false);
          break;
        case "version-delete":
          if (id) deleteVersion(id);
          break;
        case "version-save-meta":
          if (id) saveVersionMeta(id);
          break;
        default:
          break;
      }
    });
    document.body.appendChild(modal);
    return modal;
  }
  function openVersionsModal() {
    const modal = ensureVersionsModal();
    modal.style.display = "flex";
    renderVersionsModal();
    const label = document.getElementById("version-label");
    if (label) setTimeout(() => label.focus(), 50);
  }
  function closeVersionsModal() {
    const modal = document.getElementById("versions-modal");
    if (modal) modal.style.display = "none";
  }
  function renderVersionsModal() {
    const list = document.getElementById("versions-list");
    const title = document.getElementById("versions-month-title");
    if (!list) return;
    const state3 = globalThis.state;
    const mk = globalThis.monthKey(state3.currentYear, state3.currentMonth);
    if (title) title.textContent = globalThis.getMonthName(state3.currentMonth) + " " + state3.currentYear;
    const versions = (state3.versions || []).filter((v) => v.month === mk).sort((a, b) => (b.seq || 0) - (a.seq || 0));
    if (!versions.length) {
      list.innerHTML = '<div class="version-empty">Nu există versiuni pentru această lună. Salvează prima versiune mai jos.</div>';
      return;
    }
    const currentFinal = (state3.finalVersions || {})[mk];
    list.innerHTML = versions.map((v) => {
      const d = versionDiff(v);
      const isCurrentFinal = v.id === currentFinal;
      const actions = [];
      if (v.status !== "final" && !isCurrentFinal) actions.push('<button class="btn btn-outline btn-sm" data-action="version-publish" data-version-id="' + globalThis.escAttr(v.id) + '">Publică final</button>');
      actions.push('<button class="btn btn-outline btn-sm" data-action="version-restore" data-version-id="' + globalThis.escAttr(v.id) + '">Restaurează</button>');
      actions.push('<button class="btn btn-outline btn-sm" data-action="version-compare" data-version-id="' + globalThis.escAttr(v.id) + '">Compară</button>');
      actions.push('<button class="btn btn-outline btn-sm" data-action="version-edit" data-version-id="' + globalThis.escAttr(v.id) + '">✏️ Editează</button>');
      if (v.status === "auto" || v.status === "draft") actions.push('<button class="btn btn-outline btn-sm" data-action="version-delete" data-version-id="' + globalThis.escAttr(v.id) + '">Șterge</button>');
      const dt = v.createdAt ? new Date(v.createdAt).toLocaleString("ro") : "";
      return '<div class="version-row"><div id="version-view-' + globalThis.escAttr(v.id) + '"><div class="version-row-head"><strong>v' + v.seq + " · " + globalThis.esc(v.label || versionStatusLabel(v)) + '</strong><span class="version-badge status-' + v.status + '">' + versionStatusLabel(v) + (isCurrentFinal ? " curent" : "") + '</span><span class="version-date">' + globalThis.esc(dt) + "</span></div>" + (v.note ? '<div class="version-note">' + globalThis.esc(v.note) + "</div>" : "") + '<div class="version-actions">' + actions.join("") + '</div><div class="version-diff" id="version-diff-' + globalThis.escAttr(v.id) + '">' + (d.total ? d.total + " diferențe față de starea curentă" : "Identică cu starea curentă") + '</div></div><div class="version-edit" id="version-edit-' + globalThis.escAttr(v.id) + '" style="display:none"><input id="version-edit-label-' + globalThis.escAttr(v.id) + '" maxlength="120" value="' + globalThis.escAttr(v.label || "") + '" placeholder="Etichetă versiune"><input id="version-edit-note-' + globalThis.escAttr(v.id) + '" maxlength="500" value="' + globalThis.escAttr(v.note || "") + '" placeholder="Observații"><div class="version-edit-actions"><button class="btn btn-outline btn-sm" data-action="version-cancel-edit" data-version-id="' + globalThis.escAttr(v.id) + '">Anulează</button><button class="btn btn-success btn-sm" data-action="version-save-meta" data-version-id="' + globalThis.escAttr(v.id) + '">Salvează</button></div></div></div>';
    }).join("");
  }
  function compareVersion(id) {
    const state3 = globalThis.state;
    const v = (state3.versions || []).find((x) => x.id === id);
    if (!v) return;
    const d = versionDiff(v);
    const el = document.getElementById("version-diff-" + id);
    if (el) el.textContent = d.total ? d.total + " diferențe: ture " + d.ture + ", consemn " + d.consemn + ", alte ore " + d.alteOre + ", fixări " + d.fixari : "Identică cu starea curentă.";
  }
  function toggleVersionEdit(id, show) {
    const view = document.getElementById("version-view-" + id);
    const edit = document.getElementById("version-edit-" + id);
    if (!view || !edit) return;
    view.style.display = show ? "none" : "";
    edit.style.display = show ? "flex" : "none";
    if (show) {
      const label = document.getElementById("version-edit-label-" + id);
      if (label) setTimeout(() => label.focus(), 30);
    }
  }
  function saveVersionMeta(id) {
    const state3 = globalThis.state;
    const v = (state3.versions || []).find((x) => x.id === id);
    if (!v) return;
    const labelEl = document.getElementById("version-edit-label-" + id);
    const noteEl = document.getElementById("version-edit-note-" + id);
    const label = labelEl ? labelEl.value.trim() : "";
    const note = noteEl ? noteEl.value.trim() : "";
    v.label = (label || versionStatusLabel(v)).slice(0, 120);
    v.note = note.slice(0, 500);
    globalThis.saveState();
    renderVersionsModal();
    renderVersionStatus2();
    globalThis.setStatus("Versiunea v" + v.seq + " a fost actualizată.", "success");
  }
  function publishVersion(id) {
    const state3 = globalThis.state;
    const v = (state3.versions || []).find((x) => x.id === id);
    if (!v) return;
    if (!globalThis.confirm("Publici versiunea v" + v.seq + " ca final pentru " + globalThis.getMonthName(state3.currentMonth) + " " + state3.currentYear + "?")) return;
    state3.versions.forEach((x) => {
      if (x.month === v.month && x.status === "final") x.status = "archived";
    });
    v.status = "final";
    if (!state3.finalVersions) state3.finalVersions = {};
    state3.finalVersions[v.month] = v.id;
    globalThis.saveState();
    renderVersionStatus2();
    renderVersionsModal();
    globalThis.setStatus("Versiunea v" + v.seq + " a fost publicată ca final.", "success");
  }
  function restoreVersion(id) {
    const state3 = globalThis.state;
    const v = (state3.versions || []).find((x) => x.id === id);
    if (!v) return;
    if (!globalThis.confirm("Restaurezi versiunea v" + v.seq + " (" + v.label + ")?\nSe înlocuiește tot graficul, pentru toate lunile.")) return;
    versionAutoSnapshot2("restaurare");
    state3.schedule = JSON.parse(JSON.stringify(v.data.schedule || {}));
    state3.pinned = JSON.parse(JSON.stringify(v.data.pinned || {}));
    state3.generatedMonths = JSON.parse(JSON.stringify(v.data.generatedMonths || {}));
    if ("consemn" in v.data || state3.consemn !== void 0) state3.consemn = JSON.parse(JSON.stringify(v.data.consemn || {}));
    if ("extraHours" in v.data || state3.extraHours !== void 0) state3.extraHours = JSON.parse(JSON.stringify(v.data.extraHours || {}));
    state3.currentYear = +v.month.slice(0, 4);
    state3.currentMonth = +v.month.slice(5, 7);
    document.getElementById("sel-year").value = state3.currentYear;
    document.getElementById("sel-month").value = state3.currentMonth;
    globalThis.adoptState(state3);
    if (typeof globalThis.resetModeCaches === "function") globalThis.resetModeCaches();
    globalThis.saveState();
    closeVersionsModal();
    globalThis.render();
    globalThis.updateButtons();
    globalThis.setStatus("Versiunea v" + v.seq + " a fost restaurată.", "success");
  }
  function deleteVersion(id) {
    const state3 = globalThis.state;
    const v = (state3.versions || []).find((x) => x.id === id);
    if (!v || v.status === "final" || v.status === "archived") return;
    if (!globalThis.confirm("Ștergi versiunea v" + v.seq + "?")) return;
    state3.versions = state3.versions.filter((x) => x.id !== id);
    globalThis.saveState();
    renderVersionsModal();
    renderVersionStatus2();
  }
  function saveCurrentVersion(status) {
    const labelEl = document.getElementById("version-label");
    const noteEl = document.getElementById("version-note");
    const label = labelEl ? labelEl.value.trim() : "";
    const note = noteEl ? noteEl.value.trim() : "";
    saveVersion(status, label, note, false);
    if (labelEl) labelEl.value = "";
    if (noteEl) noteEl.value = "";
  }
  function versionInfoForMonth2(y, m) {
    const state3 = globalThis.state;
    const mk = globalThis.monthKey(y, m);
    const id = (state3.finalVersions || {})[mk];
    const v = id ? (state3.versions || []).find((x) => x.id === id) : null;
    return v ? { id: v.id, seq: v.seq, label: v.label, status: "final", createdAt: v.createdAt } : { status: "draft" };
  }
  function versionSuffix2(y, m) {
    const v = versionInfoForMonth2(y, m);
    return " · " + (v.status === "final" ? "Final v" + v.seq : "Estimativ");
  }

  // src/compat/versions.js
  var LEGACY_FUNCTIONS3 = [
    "versionsSetSkipAuto",
    "versionSanitizeConsemn",
    "versionSanitizeExtraHours",
    "versionSanitizeMonthFlags",
    "versionDataSnapshot",
    "versionSanitizeData",
    "sanitizeVersionsGeneric",
    "sanitizeVersionsState",
    "versionsHasData",
    "nextVersionSeq",
    "uniqueVersionId",
    "pruneVersions",
    "saveVersion",
    "versionAutoSnapshot",
    "versionMonthData",
    "versionCurrentMonthData",
    "versionDiff",
    "versionStatusLabel",
    "renderVersionStatus",
    "ensureVersionsModal",
    "openVersionsModal",
    "closeVersionsModal",
    "renderVersionsModal",
    "compareVersion",
    "toggleVersionEdit",
    "saveVersionMeta",
    "publishVersion",
    "restoreVersion",
    "deleteVersion",
    "saveCurrentVersion",
    "versionInfoForMonth",
    "versionSuffix"
  ];
  for (const name of LEGACY_FUNCTIONS3) {
    Object.defineProperty(globalThis, name, {
      value: versions_exports[name],
      configurable: true,
      enumerable: true,
      writable: true
    });
  }
  Object.defineProperty(globalThis, "VERSIONS_MAX_AUTO_TOTAL", {
    value: VERSIONS_MAX_AUTO_TOTAL,
    configurable: true,
    enumerable: false,
    writable: false
  });
  Object.defineProperty(globalThis, "VERSION_ACTION_LABELS", {
    value: VERSION_ACTION_LABELS,
    configurable: true,
    enumerable: false,
    writable: false
  });
  Object.defineProperty(globalThis, "versionsSkipAuto", {
    configurable: true,
    enumerable: true,
    get: getVersionsSkipAuto,
    set: setVersionsSkipAuto
  });

  // src/core/app-core.js
  var app_core_exports = {};
  __export(app_core_exports, {
    COMMIT_COUNT: () => COMMIT_COUNT,
    DB_STORE: () => DB_STORE,
    DB_VERSION: () => DB_VERSION,
    PIN_TIP: () => PIN_TIP,
    _deleteConfirmTimer: () => _deleteConfirmTimer,
    _statsCache: () => _statsCache,
    addEmployee: () => addEmployee,
    adoptState: () => adoptState2,
    applyJSON: () => applyJSON,
    applyLeaveInterval: () => applyLeaveInterval,
    applyOrgToDOM: () => applyOrgToDOM,
    beginBulkGeneration: () => beginBulkGeneration2,
    beginDeferredRender: () => beginDeferredRender2,
    checkVersion: () => checkVersion,
    classifyHours: () => classifyHours2,
    clearSchedule: () => clearSchedule,
    closeAddEmployeeModal: () => closeAddEmployeeModal,
    closeChangelog: () => closeChangelog,
    closeHelp: () => closeHelp,
    closeModal: () => closeModal,
    closeOrgModal: () => closeOrgModal,
    closeTbDropdowns: () => closeTbDropdowns,
    coerceShiftValue: () => coerceShiftValue2,
    dbGet: () => dbGet,
    dbPut: () => dbPut,
    deleteConfirmStep: () => deleteConfirmStep,
    deleteModalEmployee: () => deleteModalEmployee,
    displayHolidays: () => displayHolidays,
    effectiveExpected: () => effectiveExpected,
    endBulkGeneration: () => endBulkGeneration2,
    endDeferredRender: () => endDeferredRender2,
    enterPrintTheme: () => enterPrintTheme2,
    esc: () => esc2,
    escAttr: () => escAttr2,
    exitPrintTheme: () => exitPrintTheme2,
    expectedHours: () => expectedHours,
    expectedHoursFor: () => expectedHoursFor,
    exportExcel: () => exportExcel,
    exportFullJSON: () => exportFullJSON,
    exportMonthJSON: () => exportMonthJSON,
    flushSave: () => flushSave,
    generateAll: () => generateAll2,
    generateAllChunked: () => generateAllChunked2,
    generateDay: () => generateDay,
    generateMissingDays: () => generateMissingDays2,
    generateMissingDaysChunked: () => generateMissingDaysChunked2,
    generateNextDay: () => generateNextDay,
    getEmployeeStats: () => getEmployeeStats,
    getOrg: () => getOrg2,
    getShift: () => getShift2,
    holidayShiftsCount: () => holidayShiftsCount,
    holidaysForEmployee: () => holidaysForEmployee,
    hoursCellClass: () => hoursCellClass,
    idbAdapter: () => idbAdapter,
    importEmployees: () => importEmployees,
    importEmployeesJSON: () => importEmployeesJSON,
    importJSON: () => importJSON,
    inferGeneratedMonths: () => inferGeneratedMonths2,
    initStateFromDB: () => initStateFromDB,
    invalidImportMessage: () => invalidImportMessage2,
    isBulkGeneration: () => isBulkGeneration,
    isHolidayForEmployee: () => isHolidayForEmployee,
    isMonthGenerated: () => isMonthGenerated2,
    leaveHours: () => leaveHours,
    legacyMutable: () => legacyMutable,
    legendOpen: () => legendOpen,
    loadJSON: () => loadJSON,
    loadOrg: () => loadOrg,
    loadState: () => loadState,
    markMonthGenerated: () => markMonthGenerated2,
    missingDaysInMonth: () => missingDaysInMonth2,
    modalEmpId: () => modalEmpId,
    modeCmValue: () => modeCmValue,
    modeCoValue: () => modeCoValue,
    modeNormLeaveValues: () => modeNormLeaveValues,
    modeSnapshotLeaveValues: () => modeSnapshotLeaveValues,
    modeWeekendExtendValues: () => modeWeekendExtendValues,
    monthFullyFilled: () => monthFullyFilled2,
    nextEmployeeId: () => nextEmployeeId2,
    nextMonth: () => nextMonth,
    onShiftChange: () => onShiftChange,
    openAddEmployeeModal: () => openAddEmployeeModal,
    openDB: () => openDB,
    openEditModal: () => openEditModal,
    openHelp: () => openHelp,
    openManualPage: () => openManualPage,
    openOrgModal: () => openOrgModal,
    pinShift: () => pinShift,
    prevDay: () => prevDay,
    prevMonth: () => prevMonth,
    printSchedule: () => printSchedule,
    pruneEmployeeMaps: () => pruneEmployeeMaps2,
    render: () => render2,
    renderHolidayList: () => renderHolidayList,
    renderLegend: () => renderLegend,
    renderSummary: () => renderSummary,
    renderTable: () => renderTable,
    renderTableSubRow: () => renderTableSubRow,
    resetDeleteBtn: () => resetDeleteBtn,
    resetModeCaches: () => resetModeCaches2,
    sanitizeEmployees: () => sanitizeEmployees2,
    sanitizeGeneratedMonths: () => sanitizeGeneratedMonths2,
    sanitizePinned: () => sanitizePinned2,
    sanitizePreservedCOCM: () => sanitizePreservedCOCM,
    sanitizeSchedule: () => sanitizeSchedule2,
    saveFileWithPicker: () => saveFileWithPicker,
    saveModalEmployee: () => saveModalEmployee,
    saveOrg: () => saveOrg,
    saveOrgSettings: () => saveOrgSettings,
    saveState: () => saveState2,
    saveStateSoon: () => saveStateSoon,
    savedFileHandle: () => savedFileHandle,
    seedInitialState: () => seedInitialState,
    setPinMark: () => setPinMark,
    setShift: () => setShift,
    setStatus: () => setStatus2,
    shiftLabel: () => shiftLabel,
    showChangelog: () => showChangelog,
    showHelpMode: () => showHelpMode,
    showHelpTab: () => showHelpTab,
    startGeneration: () => startGeneration2,
    statRowInfo: () => statRowInfo2,
    stateLoadCorrupted: () => stateLoadCorrupted,
    statusTimeout: () => statusTimeout,
    summaryCardsOpen: () => summaryCardsOpen,
    summaryTableOpen: () => summaryTableOpen,
    summaryYearOpen: () => summaryYearOpen,
    switchApp: () => switchApp,
    syncLastEmployeeId: () => syncLastEmployeeId2,
    toggleDarkMode: () => toggleDarkMode,
    toggleLegend: () => toggleLegend,
    toggleSummarySection: () => toggleSummarySection,
    toggleTbDropdown: () => toggleTbDropdown,
    unmarkMonthGenerated: () => unmarkMonthGenerated,
    updateButtons: () => updateButtons2,
    validationDeps: () => validationDeps,
    yieldToEventLoop: () => yieldToEventLoop2
  });

  // src/core/logo.js
  var LOGO_B64 = "iVBORw0KGgoAAAANSUhEUgAABLAAAAJ2CAYAAABPQHtcAAAAAXNSR0IArs4c6QAAIABJREFUeF7s3Xd4FVX6wPGTUE1Ck+JaWBRkF9Z1146irtI7KEUSQksgJBFhpQjSpEkVCQKBQCiGXqUoCEixIGvb1dVFUVyxsIr0ltA5v+eysj/AkNxyZuadO1+eZ5/9w5kz7/m875yZ++bemQjFPwQQQAABBBBAAAEEEEAAAQQQQAABBAQLRAiOjdAQQAABBBBAAAEEEEAAAQQQQAABBBBQNLAoAgQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQQAABBBBAAAEEEBAtQANLdHoIDgEEEEAAAQQQQAABBBBAAAEEEECABhY1gAACCCCAAAIIIIAAAggggAACCCAgWoAGluj0EBwCCCCAAAIIIIAAAggggAACCCCAAA0sagABBBBAAAEEEEAAAQQQQAABBBBAQLQADSzR6SE4BBBAAAEEEEAAAQQQQAABBBBAAAEaWNQAAggggAACCCCAAAIIIIAAAggggIBoARpYotNDcAgggAACCCCAAAIIIIAAAggggAACNLCoAQQQQAABBBBAAAEEEEAAAQQQQAAB0QI0sESnh+AQQAABBBBAAAEEEEAAAQQQQAABBGhgUQMIIIAAAggggAACCCCAAAIIIIAAAqIFaGCJTg/BIYAAAggggAACCCCAAAIIIIAAAgjQwKIGEEAAAQQQQAABBBBAAAEEEEAAAQREC9DAEp0egkMAAQQQQAABBBBAAAEEEEAAAQQQoIFFDSCAAAIIIIAAAggggAACCCCAAAIIiBaggSU6PQSHAAIIIIAAAggggAACCCCAAAIIIEADixpAAAEEEEAAAQQQyFNgyZIles+ePerQoUPq2LFjF/539OjRC/+vtVY5OTkX/v/Kf1FRUSomJkb5/r9EiRKqdOnSF/7XtWtX7kGpOQQQQAABBBAISICbh4C42BgBBBBAAAEEEAhfgbS0NP3tt9+qb7755kJzyo5/BQoUUBUqVFCVKlVSAwYM4N7UDnSOgQACCCCAgAsFuElwYdIIGQEEEEAAAQQQCFVg0qRJ+vPPP1c7d+5UZ8+eDXU4o/sXKVJE3XHHHeruu+9WTzzxBPerRnUZDAEEEEAAAXcKcEPgzrwRNQIIIIAAAgggEJDAjBkz9EcffaS+/PLLXH/uF9BgNm980003qYcfflglJydz72qzPYdDIFiB0aNH63feeSfY3dnPZQJFixZVy5cvZ412Wd7cFi4F5raMEW++AomJidr30wf++ScQERGhSpYsqcqUKXPhf9dff73q3r07a4N/fJdtdahlXX3mPW7UgqATvUvh2g1UyZdfMXZOHOmWoE+tWCRiztd0TFHFnk8zNjcRkyKIywR8PwncunWrOnDgQNjI3HLLLapevXoqNjaW2g2DrDZs2FD7nqEm5d+bb75JXRlKRrt27fQPP/xgaDSGkS5QpUoVlZGRwfkjPVEuj48Cc3kCCf/XArVr19bSfgrh5jz5Hrr7u9/97sL/kpKSWDPySOa+P96g9eFDbk43seciENX9WRXTZ7Cx2j9Y51599ot/ibAut/uEsXmJmBBBXBCYMmWKfuONNy48cD2c/xUqVEjVqlVLPfvss9SxSxM9fvx4vXr1alHRN2rUSD3zzDPUlIGs1KhRQ+f2cgcDQzOEQIGGDRuqPn36cO4IzE04hUSBhVM2mcsFgUcfffTXr0HCxpiA7xtblStXVvfcc4/q0qULa8glsntvuobaM1ZpcgYy3eTZe3MxrYQ8b8j03ORkzZuRJCUlad/zrLz47/7771ejR4/mmuSy5NesWVOfP39eVNS+e5zMzExqyUBWuCc3gOiiIfj2oouS5eJQWZxdnDxCz12Ai6W9lVGqVCn10EMPqV69enl+PaGBZW/t2XU0000eMXUSGanKfZ/t+fPWrjqy6jgZGRl6zZo1tr0x0Kp5mBq3evXqauTIkdS1KVALx+nbt69+//33LTxCcEMXLFhQbdy4kRoKju+yvbgnN4DooiFoYLkoWS4OlcXZxckj9F8L+G7kFy2S8WwZL+bH9/ys+vXrqw4dOnhubcmeOl5njxjgxbSH9ZwjYoqpsjv2Gq1nKQ2sAhUrq9Jvf2p0bmFdDMImN3ToUP3WW28pad9ekcAUGRmpmjRponr06EF9S0jIVWKQ3Nzgg3johfPiiy/qV199NfSBGME1Apw3rkmVqwPlwu7q9BH8lQJS/5rntUz5/npZs2ZN1b9/f8+sMUe7J+qTryz0WqrDfr6F7q2uSq3YZKyOj48YoHOmjhfhVqTR46rEtAXG5iZiUh4IYtCgQRceys5zZfJPtu8FJStXrqTG86eyfQvpL9zhg3joJZGamqq/+OKL0AdiBFcIlC5dmjcQuiJT7g+Si7r7c8gMLhFo2bKl3r9/PyaCBB588EE1YsSIsF9rDta9T5/9/DNB8oRiQsD0W/oOt2umT2/ZYCK0kMeI7j1IRT/tnSZzyGAODzB8+HC9adMmh6Nw5+EfeeQRNXTo0LC/DrkpO5K/feVzbNasGd/gC7Gg6tWrp0+dOhXiKOzuFgHfs3HHjRvHOuuWhLk4TorMxckj9F8LSL8h8nLOwv0DxN6bi2t19oyXUxyWczf9/Kv991TS5/f8KMLK9NxETCoMg0hPT9crVqxQvF03tOTy7YDQ/Ezu3bx5c33w4EGTQxof67bbblPp6el8TgpBlnvyEPBcuGvr1q1Vamoq54wLc+e2kCkyt2WMePMU4GIpu0AKFy6s4uLiVEJCQtitPVKeayS7AtwXnekmj6Q6MT0392VXfsRNmzbVR48elR+oSyL0PRurS5cuKjY2NuyuQS5JgZo1a5aeM2eO+HCLFCmi1q9fT52EkCnuyUPAc+Gu/OzWhUlzacgszC5NHGHnLsDF0h2VUb58eTV37tywWn8kNSbcUQUuiLJAAVXuu+NG61RKnUTEFFdld/xsdG4uyKhrQuzatavevn27a+J1W6ANGjRQffv2pf4dSJybflbGB/LgC2TatGl64UKeCxq8oPv25HxxX87cGjEXb7dmjrh/JfDCCy9ceJU4/9whEBERodq0aaOSkpJcvw4dHzVI56SPcwc8UfotUPD3f1DXbvq70fqU0sAy/XB6v1HZME+BmTNn6vnz5/NmQRvq5O6771Yvvvii0fPbhrBdfYhRo0bp9evXu2YOfCAPPlXPPPOM/vDDD4MfgD1dJeD7duvmzZtZT12VNfcGS6G5N3dEfoVASkqK3rFjBy4uE7j99tvVpEmTXL0WHe7wuD69aZ3L5Ak3P4GizeNU8YmzjNXm0WdS9cmFL+d3WFv++zUdklWxEROMzc2WoMP8IJ06ddL//ve/w3yWsqZXpUoVlZGRwXlgU1pq1Kih3fT2zFatWqmuXbtSH0HUhxuecxbEtNjlKgIVKlRQWVlZnCtUiC0CFJotzBzEDoH69evrkydP2nEojmFYoFSpUmrFihWuXY/231dZn/9xt2EVhnNaIHrgSBWd0sNYXR5s/LA++8lHTk/rwvF5/pWINFwIYv78+XrWrFnq3LlzcoLyUCQ0sexJ9tNPP60/+eQTew5m6Ch33nmnSktLM3YNMBSWK4bhkR6uSJOxIGvUqKEGDx7MuWJMlIHyEqDQqI+wEeBi6e5UuvmBqVJ+FubuCpAXvekmz77fldE6J1vERE3PTcSkXBhE79699UcfyWhqupDPWMg0KoxRXnUgN96jRUVFqbVr1/JZKYjycGO+g5gmu/wi0KlTJ9WuXTvOFSrCFgEKzRZmDmKHABdLO5StPYbvuVhbtmxx3bpEA8vaunBqdNNNHjF1EhGhyv2Q47rzzKk6sOq4LVq00AcOHLBqeMYNUOCRRx5RQ4cO5bwI0M2fzdu2bat373bnt5R5DpY/Gb58mwULFujp06cHviN7uFaA88S1qXNl4FyoXZk2gr5SYPbs2TorKwuYMBFw24VQTGMiTPIvYRqRv7lBlfno30avkVLqpMAtt6rS73xmdG4ScuamGGrWrKnPnz/vppA9EWuHDh1UQkIC54bhbLv5D4xuux8xnLqghhs2bJjevHlzUPuykzsFOE/cmTe3Rs1F2q2ZI+7LBAYNGqTfeecdVMJIwC0Xw6PPPqVPzpsZRvJMxSdQuFZ9VTLL3HPZjr/4vM5JGyECt0jDx1SJ6Qu5/juQjTFjxujXX3/dgSNzSH8F3HLt8Xc+Tm/XtGlTffToUafDCPr48fHxYfG25KABgtixffv2+vvvvw9iT3ZxowA/tXVj1twdMzew7s4f0f8iEB8fr//zn//gEUYCbvk54aFmj+ozf38/jOSZik8gqltfFdN3iLFr5JHOrfWpdatF4Eb3HqSin+5vbG4iJuWCILp27aq3b9/ugki9HWLx4sXV6tWrOT8MlMHUqVP14sWLDYzk3BD33nuveuGFF6iHAFLgtrdNBjA1Ns1F4I9//KOaPHky5wjVYZsAxWYbNQeyUoCLpZW6zo3thge776tSTuvjx5xD4siWCJh+/tWBB2/T5777xpJYAx3U9NwCPb4Xt3fzM4C8mC8e6m4m67Vr19Znz541M5hDo7j9LclOsLn5J6NOeLn9mE2bNlU9e/akp+D2RLooforNRcki1KsLcLEM3+ooXbq0Wr58udi1SspzjcK3ApyZmekmz97yUVpp7cxkrjiq6bmJmJTgIB5//HF96NAhwRESWm4C/JQwtLoYMmSIfvPNN0MbRMje1EJgieCePDAvt2/N+eH2DLovfrEfCt1HScROCnCxdFLf+mPfc889aty4cSLXKxpY1uff7iNERMeosl/uM1pvUuokIqa4KrvjZ6Nzszs/bjpew4YNdU5OjptCJtZfBKKjo9WaNWs4V4KsiHC6L+MDuv9FMH78eL16tYyfy/sfNVuGIsD5EYoe+wYjwIU5GDX2ESUwceJE/corr4iKiWDMC3Tq1Em1a9dO1JqV/dIonf3CMPOTZURHBQrd+4AqtWKz0VqT0sAqdG91VWrFJqNzczRZgg9er149ferUKcERElp+Ao0bN1a9e/fmfMkP6or//uSTT+rPP/88wL3kbp6QkKA6dOhAHfiRonDLvR9T9vwmNLA8XwK2A7AY207OAU0L/PWvf9X//Oc/TQ/LeMIEChQooDZtkvXB+0hKvD71Gs1TYaUScjjXdEj0po0eAAAgAElEQVRWxUZMMHZ9PDaopz4xe2rIcZkYwPTcTMQUjmPQvAqPrLrlZSLStMPp21c+2wcffFCNGDHC2DVBWr5MxsPaZ1JT/ljlypVTS5Ys4dyQn6qwipCCC6t0enMyTZo00ceO8RBtL2T/d7/7nZo+fbqYdevAo3foc19/6QV6T83R9DOiDrWsq8+8944IQ9NzEzEpYUHwAU5YQkIMh+ZFYICxsbF6z549ge0kfGs+pPufoHBrXvo/c29uef/996vRo0eLuS/3Zha8N2sKzns5D7sZc7EMu5TmOaEnn3xSPfHEEyLWrr2/jdbq/HlvJcADszXd5Nl32/VaHzksQs703ERMSlAQDRo00CdOnBAUEaGYEOAnMv4pLly4UE+bNs2/jV22FTXgX8K4J/fPKVy2atOmjerSpYuIe/JwMWUe+QtQcPkbsYVwAS6WwhNkODxJD9aV8lwjw8TeHq5AAVXuu+NGr41i6iQiQpX7Icfo3LxdLJfPvnHjxvr48eNhSRIZGalKlChx4X/FixdXhQsXVkWKFLkw13Pnzilf0873vK99+/Yp3xsXz4dZY7927dpq4MCBnDv5VHejRo10dnZ2WJ4DNLDyT2tmZqaeP39+/huyRdgIcF6ETSpdNREuxq5KF8FeKbBgwQI9ffp0YDwm0Lx5c9W9e3fH1y8xjQmP5d/K6RaoXFWV3vIPo7UlpU4KVKioSr+73ejcrMyFm8Zu0aKFPnDggJtCzjVW3zOfbr75ZuX7uXa/fv1CrpU5c+bo7du3q08++eRCg8ut/woWLKg2btwYsodb5+9P3BMmTNArV670Z1NXbpOUlKTi4+OpgTyy17dvX/3++++7Mr8EHZwADazg3NgrNAEW4tD82Nthgeeff15v3LjR4Sg4vN0CEh7ofmxoH30ic5LdU+d4FgsUeay1KjH5ZWPXxuz0cTp71CCLo/Zv+CINmqkSmYuMzc2/o4b/VgkJCXrXrl2unWjp0qXVQw89pHr06GF5bYwbN05v3rxZ5eTkuM6rS5cuqk2bNpYbuQ7ml4Br1qypw+2bd5fmokaNGmrw4MHkP48CDZdGvlvPQbvjlvh2cLsNOJ4zAizEzrhzVEMCiYmJ+ptvvjE0GsO4SaBp06aqZ8+ejq1hh2Mb6tNbt7iJjFj9EIgeMEJFp5qrqyPdEvSpFYv8OLL1m0T3HKCie/IzKJPSvXv31h999JHJIW0ZKyYmRvl+Fvf00087toa2adNG//jjj7bM18RBypcvr+bOneuYl4k5WDVGv3799N/+9jerhhcx7o033qjmz59P/vPIhu+t4CKS5aIgfE3fzz77zEUR/zdUvpHoupSFVcAsxGGVTu9NplatWtr3/A2n//meBbJ+/XrbzqelS5fqkydPKt+zJnzPXDl48OCF//mePxIOP2PxJ5++Z7Bs2LDBNvMrY9p/x2/1+f37/AnV2m14rpG1viGOfrD2Pfrsju0hjmJmdx7gbsbx4ihpaWl61apVZge1eLRKlSqpmTNnOrZu5ja9Zs2a6SNHjlg8czPD83OZ3B298CxS389rt2zZIurcMVPVjOKkwPDhw/WmTZucDCHgY9O8CpiMHQwLsBAbBmU4ewWk3DRVqVJFZWRkiDufJk+erL/44gv11VdfqTNnztibHBuO1rZtW9W5c2dH3MU81+iWW1Xpdz5zxMCGFLv+EHtvLqbV2bMi5kEDy2wapFx//JlV1apV1dSpU8WuEyNHjtQbNmzwZyqObsMbt37N37lzZ/311187mhe7Dk4D0y5pbxyH5pU38swszQuIvZkxP1VGDEcBKR8gGjZsqPr06SP+fEpPT9dvvfWW2rt3b1iUQ6lSpdSKFSsccZfSwCrS8DFVYvpCRwzCoogsnoSUOomIKabK7thLnRjKd506dbQb/ijgtp+9SXetWLGimjVrFufRJeeRlPswQ6d2nsPQwLJD2RvHcGPzivr3Rm26YZZchN2QJWLMVSAjI0MvWiTj2TJuXNTHjBlz4WG6bn4zlK8wnLDPmT5RHx/WV8SZGd17kIp+uj9ruYhs/DoIKQ2sQvc+oEqt2EydGKiTVq1aad/PtSX/8/2svWPHjiouLs51OZf+k0InrjlSa81rD+2uW7eu6t+f663UenRLXM8995x+++233RLuhThZ91yVrrAP1nU3NmGfESbot0CfPn30Bx984Pf2Vm7o5oU9KytLL1++XB09etRKIsvGvu+++9TYsWNtXcuO9uiiTy6da9mcAhmYn4UFomXvtsef769zMtLsPehVjnZNuyRVbNREW88TERM3HMSAAQP0u+++a3hUs8PdfvvtatKkSa7OteQmlpuv9yYr7eWXX9Yvv/yyySHFj3XLLbeo2bNnu/rcEo8c5gH2799fb9u2zVWzZM1zVbo8ESyLsCfSHJ6TbNmypd6/f7+IyYXD4u77RtuyZcvUWSHP6/E3sQUKFFCbNm2ydS072OABffazT/wN0dLtaGBZyhvS4IfbNtWn33wjpDFM7UydmJGU/HOpyMhIlZiYqNq2bWvremhG9tej1K5dW0u8HjVr1kz16NEjLIxDyV39+vUvvEzGS/9859jmzXyT1Us5NzlXtzWveHGByewzlkkBz1+ATWIylr0CUj5IlClTRi1btixszqWUlBS9Y8cOe5MZ4tHsbiDuq1RK61PO37hHxBRXZXf8HDa1F2IZiNt9/90V9fmffxIRFw2s0NMg+flMTj4PMHTZq48g5Tp/aYS///3v1bRp0zy97voeQfD6669bmXqxY9t9vyEWgsACEqB5FRAXGyOQp4CnL8DUhrsFpNzYOvETNqszN336dL1gwQKrD2Ns/GrVqqkxY8bYtp7Jea5RdVVqhb3fPjOWNA8MJKVOVESEKvdDjm3nRzimtlOnTvrf//63yKlVrlxZZWZmhmV+Bw4cqLdu3SrK3Ylv/YoCUErVqFFDa62lhWVLPDSwbGEOq4P07NlT/+Mf/3DNnPjmlWtS5dlAw/KGx7PZ9NjEpTSwYmNjVUpKSlieS1J/wnFlqfseWLx+/XrbciClMcFzjWQvelLqpECFiqr0u9ttOz9kZyXw6GbPnq2zsrIC39GGPcLxDyhXsjVq1EhnZ2fboOn/IbzcxHDbh3H/s+rflo0bN1a9e/dmPfWPy/Nb9ejRQ3/88ceucaB55ZpUeTpQFmBPp9+9kx87dqxeu3atiAmE+41svXr1tBveVGhXHo6PHapzJo4WUXv8LExEGnINImfGZH18yDMiAizSoJkqkbmI632Q2ahVq5Y+d+5ckHtbt1utWrXUoEGDwj6vS5cu1enp6dZBBjGyXdebIEKzfBcn/3hYtGhRdfPNNysnH3PAT0gtL7GwOYDbmlcFCxZUGzduDPtrStgUmIcnQpF6OPlunrqk5zR54UbWDd/EatOmjerSpYvla9qRxFb61IbXRJw+NLBEpCHXII72TtUnF8l4Q1d0zwEquudAy88NudkIPrKkpCS9c+fO4AewaE+vNK8u8jVv3lwfPHjQIs3Ah01NTVWtW7f23DnVoUMH/d133wUOZmiP+Ph4lZSUFOFkE40P+YaSGebD0LwK8wQzPUcFPHfxdVSbgxsTkPKtIC89C8PJG0Z/Cue2225T6enplq9pB+6vos/tdu4G/n8WPNfIn7JwbJuDjR7SZ//5d8eOf+mBaXQGnwaJ617NmjXVc889Z/laF7ya+T0XL16sp06dan7gIEd84okn1JNPPumpHPionDwfoqOj1Zo1ay6YOxmH7/he+MNlkKcGuynle6yIq16GRFOWsnWbgOcuvm5LEPHmLuD0zcvFqCpWrKhmzZrlifNo3Lhx+rXXZHzzKLeqKFy4sNqwYYPlueC5RqxK/gjsq1xa6xM5/mxq+TY0sIIjbtiwoc7JkZHDizO455571Lhx4yxf54ITs3YvSd8E9mIT8bHHHtOHDx+2Nsl5jJ6UlKTi4+Mv1L7TD5GngeVYGYg/MM0r8SkiwDAQ8ORNUBjkzfNTkNLAql27tho40Ds/zWnTpo3+8ccfxdafHTeVUhpYPNdIbBleCExKnUTEFFNld+zlWh9guQwbNkxv3rw5wL2s3fzWW29VM2bM8GwuhwwZot98801rkf0c/c4771RpaWmeycW0adP0woUL/dQxv9m1116rXnnllf95x8bG6j179pg/kJ8jNm/eXHXv3t0z+feTxfObua15ZfcLkDxfIAAYE2DxNUbJQHYJSHojVHJysoqLi/PUeSSleZhbvXmpgcVzjexacYI7jpQGVqF7H1ClVmz21BoVXMYu30vaOleyZEm1cuVKz+dRSl6qVKmiMjIyPJOPunXr6tOnT5s4tYIa48pre58+ffQHH3wQ1FgmdrLrkQUmYmUMewRoXtnjzFEQ8Al45uJLusNHYODAgXrr1q0iJmRHw0TERC8JYsCAAfrdd9+VFtaFeFq0aKG6detm2bp2bMDT+kTWNBFz52dhItKQaxDHX3xe56SNEBHgNe2SVLFREy07J0RM0nAQqamp+osvvjA8avDDRUZGqs2baUL6BKW8EdJLjw8YPny43rRpU/AFHOKev/nNb9SiRZe/RXXy5Ml62bJlIY4c/O6+tyGuW7eOdTV4wrDaMyEhQe/atcs1c+KbV65JFYFeRYDFl9JwnYCkn7F5sYHlKxinnz9xtaK977771NixYy1b1w41r63PfCCjeUcDS+7SdaTTE/rU+ldFBEidBJ4GKd/yuRi5F7/pe7Wsde/eXX/66aeBJ9XwHtddd51avHixZdcaw+GGNJzT58PV7rOkxhUSNju7ToDmletSRsBhIOCJi28Y5IkpXCIgpXlSrFgx9eqrr3ryHJL6Lazc/lJr8uTZV/U6rY8dNTlkUGPxXKOg2Gzb6UD1P+hz38v4aywNrMDS7vSzda6Mtlq1amrMmDGevM7klrnMzEw9f/78wJJqwdZeaWA99dRT+l//+pcFgv4NWaFCBZWVlZVr/dPA8s+QrawTcFvzKioqSq1du5briXUlwcg2CVDENkFzGHMCTt+0XJzJn//8Z/XSSy959hySkodLKysiIkJt2bLFspzwXCNz53E4j7S3fJRWWouYIg2swNIgaV3z8h9J8sqahBx5pYHltHVe33J3OrbWrVur1NRUy+43Alu52NpugQ4dOujvvvvO7sMGfTyaV0HTsaNAARZegUkhpLwFnL5puRid199CExcXp3/66Sdx5WrlzzqlNLB4rpG4srssICl1UuC3t6jS2z7nOu9nuTzxxBN67969fm5t/WZWrmXWR2/dESTcA1x//fVq4cKFYX1uOX2Nz+9B+Y0aNdLZ2dnWFVo+I3vtTZSOQQs8sKRHmfjDQ/PKHyW2cZNAWF983ZQIYvVP4KWXXtIrVqzwb2OLt/L6h4sZM2boefPmWawc+PBW5SV78gs6e/RzgQdkwR58q8YCVINDSmlgFanXRJWYuYTrvJ+5ldAYuRjqAw88oEaNGkXucsmdhMcIVK5cWWVmZoZtfpYsWaKnTJni55ljzWb5XcudftkC35C0Ju/SR3Vb86p48eJq9erVYbtWSa8X4rNGgIK2xpVRLRKQ8gBX3/Tyu7myiEDUsJI+8F2EsSovR7p20KdWLRHhTwNLRBpyDeLYwB76xMsZIgKM6jFAxfQayHXej2y0aNFCHzhwwI8trd+EN0Tlbdy8eXN98OBB6xORxxHuuOMONWHChLA9txo3bqyPHz/umLE/324aNWqUXr9+vWMxch/oKL0jB3db86pEiRJq1apVYbtOOVIEHFSEAEUtIg0E4a+A0zdVF+O0+llL/no4vV2zZs30kSNHnA7jsuNb1cA6WOtuffbLz52fa0SEKvdDDmu385nINYJDLeroM+9vFREdjU7/0yCpGd+5c2fVtm1bzvGrpC8lJUXv2LHD/+RasOWDDz6oRowYEZY5mjhxon7llVcsUPN/SH+u4/PmzdMzZszwf1ALtvQnTgsOy5AOCEj7iXl+BDSv8hPiv7tZICwvvm5OCLHnLSDlQ8ZNN92k5s2b5/nz57nnntNvv/22qLJNSkpS8fHxxnOz9+ZiWp096/hcC1SoqEq/u934/ByfWJgEsO8Pv9H6qIymLg0s/4pK0sN4vfBsJf+ywlZOCdSuXVufdfBaF0hz0Ol7wvj4eJWUlMT12Klitem4LVu21Pv377fpaKEfhuZV6IaMIFuARVd2fojuCgGnb1YuhvPwww+r4cOHe/78Wbp0qU5PTxdVp1bdUIp5rlGDZqpE5iLP156oorskGCl1EhEdo8p+uY868aNQpFxXfKHyjQ4/EsYmlgkMHDhQb93q3DdIA/12u9PnbrVq1dSYMWNYZy2rSOcHdlvzqkyZMmrZsmXUpPOlQwQWClDgFuIytFmB+fPn68zMTLODBjlax44dVceOHTl/lFJO30BemUKr3g4ppTER3XOAiu7Jc42CPHUt301KnRS6u5oqtepN1qh8Mt6jRw/98ccfW14X/hzg1ltvVTNmzCBn/mCxjSUCTl/P69SpowYMGOD3OVCzZk19/vx5Syz8GbRUqVJqxYoVfsfrz5hsI0eA5pWcXBAJApcKsOhSD64RGD58uN60aZOIePkr+f+nwekb3isLol69eqpfv35G17bjz/fXORlpImqPn4WJSEOuQUh6U+U17TqrYqMmGT0P5MoHH5mk9YvrSvB5ZM/QBbp06aK/+uqr0AcKcoSCBQuqjRs3BrRmtW3bVu/evTvII5rZjfPWjKO0USQ+4zUvI755Ja2CiMdKgYAuFFYGwtgI5CeQkJCgd+3ald9mtvx3blj+n1naRd6KBtbhtk316TffsKW28jsIDaz8hJz777yp0jn7YI48adIkvXz58mB2Nb4P374yTsqAAQo43cxt2rSp6tmzZ0CfS/r376+3bdsW4EzNbs79oFlPCaNJu6/Nz4TmVX5C/PdwEwjoQhFuk2c+7hKoVauWPnfunONBFy1aVK1bt45z55dMpKam6i+++MLxvFwMwIoG1v67K+rzP//k+BwjYoqpsjv2UnuOZyL3AMS8qVIpRaMz/yJp1KiRzs7Ozn9DG7bgQ7ANyBziqgKtWrXS+/btc0yocOHCasOGDQFf2zIyMvSiRYsci9t34MTERNW+ffuAY3c0aA5+VQG3Na9uuOEGtWDBAuqPmvaUAAXvqXS7e7JO/3Xwol7VqlXV1KlTOXd+ARk8eLB+6623xBSXFQ0snmskJr2iA5HypkofEg2s/EtFyjWFNw/mnyu2sE5g7ty5eubMmdYdwI+RY2NjVUpKSlD3VU6fx7zUx48Eu2QTmlcuSRRhel4gqIuF59UAcETA6ZuUi5Nu3Lix6t27N+fOLyBpaWl61apVjtREbgcN5wYWzzUSU2a5BiKl0Vngt7eo0ts+Z43Ko1wkPbydb1/JPq/DPboGDRroEydOODbN6OhotWbNmqDXK6fvDa+77jq1ePHioON3DJ4DXybQsGFDnZOT4xoVvnnlmlQRqAUCLLgWoDKkeQEJXxO/OCs+bFye31mzZuk5c+aYT3qQI4ZzA4tv1QRZFDbtJqWBVaReE1Vi5hKu73nkvUaNGlprbVNlXP0wRYoUUevXrydXjmfCmwGMGzdOv/baa45OPiEhQXXo0CHoc8DpBpYPj/tCR0so5IPTvAqZkAEQsFUg6AuGrVFyMM8LPPPMM/rDDz8U4cCNyuVpWLRokc7IyBCRG18QzZs3V927dze2th19JlWfXPiyiPnRwBKRhlyDOD68n86ZNkFEgFE9BqiYXgONnQMiJmUwiHnz5ukZM2YYHDH4oaxouAcfDXt6TaBmzZr6/Pnzjk27ZMmSauXKlSGtVY899pg+fPiwY3OggeUofcgHd1vz6pZbblGzZ88O6ZwJGY0BEHBYgBPA4QRweP8EWrRooQ8cOODfxhZvRQPr18AS/gJ6MarWrVur1NRUY2vbwcYP67OffGRxVfk3PA0s/5yc2Opwmyb69NsbnTj0r45JneSdhg4dOujvvvtORK64nohIgyeDkPCHwa5du6pWrVqFdL3u3r27/vTTTx3NYXJysoqLiwtpHo5OwKMHp3nl0cQzbdcLsNi6PoXemICUBknZsmXV0qVLOW+uKDsp+fGF1aFDB5WQkGAsR/t+V0brHAFvKitQQBW6t7o3TnhDsyx0130qpv/zxmohr7D233WLPr93j6HIQxuGBlbeflLWqwoVKqisrCxb6jO0imLvcBRw+jwoV66cWrIk9J86S/gZZI0aNdTgwYM5l110otSrV0+fOnXKNRHzzSvXpIpAbRBgsbUBmUOELuD0jdbFGVSrVk2NGTOG80ZwAys1NVW1bt3aWI6kPNco9LPIWyMUuKmCKv3eDmN1kJ+elDqJiI5RZb/cZ9u883OR9t+zsrL07NmzRYSVkpKiYmNjyZWIbHgriISEBL1r1y5HJ23q24dLlizRU6ZMcXQu5cuXV3PnzuVcdjQL/h/cbc2rW2+9Vc2YMYP68j/FbBnmApwMYZ7gcJje0qVLdXp6uoiptGnTRnXp0oXzRnADy9RN8cUpSmlMiDgBXBJERLHiquwXP9t6nkqpk0J3V1OlVr1p69xdUhYXwkxKStI7d+4UEbLptUrEpAjCFQJO/1HQdMPH6flERESoLVu2sO66oPrd1ryqUqWKysjIoLZcUFuEaJ8AJ4R91hwpSIExY8bo119/Pci9ze7GB45fe0pqMPqiM5mj7PHP6+zxI8wWEaNZK1CwkCr37VFbr205mZP08aF9rJ2Xn6Nf066zKjZqkq3z9zM0EZs5/UH3IkLVqlXV1KlTyZOIqvBWEI8//rg+dOiQo5M2eZ32TUTCeW16To4mKEwPXrduXX369GnXzI7mlWtSRaA2C3DzZDM4hwtcIDk5WX/55ZeB72jBHtyg/Bp17ty5eubMmRZoBzekyRwdSYrVp15fFVwg7OWIgBPPfzraK0WfXJzlyHyvPKgT8xcxcT+DkPBB1xdqUlKSio+P5x7Mz7yxmRmBGTNm6Hnz5pkZLMhRKleurDIzM43Wfu3atfXZs2eDjMjMbibvPcxExCiXCkiokUAyQvMqEC229ZqA0QuI1/CYrz0CUr7uW7BgQbVx40bOmSvSPmvWLD1nzhx7isGPo5i8iTzw8O363K6v/Tgqm0gQiOr+rIrpY/+DdA82fFCf/fQfEggUDayrp6F///5627ZtIvJkcp0SMSGCcIWAhG+gWFH7iYmJ+ptvvnE0B/Xr11fPPvss94iOZiH3g7utefWnP/1JTZw4kVoSWEuEJEOAk0NGHogiDwEpfzGvVKmSmjlzJufMFbmaNGmSXr58uYgaNv0cir3lo7TSWsTcCCJvgSKPtVYlJr/syPm579ZrtT55QkSKaGBdPQ1S/hhSsWJFNWvWLEdqVUSREoQjAiNGjNBvvPGGI8e+eFCrPpg/99xz+u2333Z0bpzXjvJf9eBua17deeedKi0tjeuDzHIiKiECnCBCEkEYVxeQ0sCqU6eOGjBgAOfMFamS8ArriyGVKVNGLVu2zFiOpDyYm/Uhb4FC91ZXpVZsMpb3QL2l1Indb14M1Mnp7aVcS1q3bq1SU1Mdq1en88DxnRGoUaOG1g7/QcaKb1/5NGfOnKnnzp3rDOwvR42MjFSbN2/mvHY0C5cfXELNB8JB8yoQLbb1sgALrZez74K5S/p5WnJysoqLi+OcuaJu+vbtq99//30R1XTbbbep9PR0YzmS0pgQgSs0iAIVK6vSb39qLOfBTFNKnRSp21iVmLXUUYtg/OzYR8Kzfy7O06oP8XY4cgx3CnTv3l1/+umnjgZ///33q9GjR1u2PkloUHNuO1pilx2c5pWcXBAJAqYFLLuQmA6U8bwpMGDAAP3uu++KmDw3JrmnQdJr6WvVqqUGDRpkZF07Nri3PjEzXUTtEUTuApHXllZlPt1tJN/BGh8fN1znTBgZ7O5G94t6ur+K6W2m/o0GJmAwCR/gfQw8S1FAMXgwBKebO6Z/3p9bCp2eoy8m7hNlnFxua15Vr15djRw50tF7GRmZIwoE/BPgZPHPia0cEoiLi9M//fSTQ0e//LDcmOSeBgmv5L4YWdu2bVXnzp2NrGuHWtXTZ/7m7DM1RBS+0CAiChdRZb85bCTXoUzxSGIrfWrDa6EMYWxfnn91dco6deroM2fOGLMOdiCrngEUbDz+7ud7SHZ2dra/m4ftdrfffrsaOHCg4+tOIMBt27bVu3fvDmQX49vWqFFDDR5s7Qs2JDSwmjRponr16uWq+jCebIcHpHnlcAI4PAI2CLDI2oDMIYIXkHBD4ou+ePHiavXq1ZwvuaRS0s2CySbj/ttv1OcPHQy+eNnTUgEpzZoD1f+gz32/y9K5+ju4FBN/47VzOynXko4dO6qOHTu67loixc/OmsntWC1atFDdunVzVf6czp1dz4Zq1aqV3rdvn6MlUqVKFZWRkeGq+nAUzPDBna71QKfDN68CFWN7BP4rwCJLJYgWkHIxuuOOO9SECRM4X3KpFik58oVmsoEl5blGok9Qh4KL7jtURXfrI+J8lFInEVHRquxX+0WYOFQWVz3s/PnzdWZmpoiwTK5Rdk5I0jpv57yvPJbb8tekSRN97NgxJ8lU48aNVe/evS1fm3r06KE//vhjR+dauHBhtWHDBsvn6ugkhR7cbWsUzSuhhURYrhBgkXVFmrwbpJQLkhv/6mpX1UjJEQ0suzLu7HGKxnZUxcdNFXPtktLAKnTXfarU6rfEuDhbJZcfffDgwfqtt94SEZLbGiA+tKysLD179mwRfk4H4ab8paen66VLlzpKZmdDZ8KECXrlypWOztf0fYjjk3FJAJLuQ/0hM/m8Vn+OxzYIhJsAN7vhltEwmo+UmxFuSPIuKik3DmXLllVLl5p5A1t2RprOfr5/GJ1N4TGVwg/XVCUXrhF13ZLSwCoan6iKjzH3Bs7wqJj/zkLKsxRvvPFGNX/+fFH160+eBw4cqMJ+aXYAACAASURBVLdu3erPpmG9jR0PIjcJWLt2bX327FmTQwY8VqtWrVTXrl1tq3kJ9yNuanIGnFBhOyxZskRPmTJFWFR5h0PzylXpIlihArZdVITOn7AEC0h5axQNrKsXydSpU/XixYtFVNG9996rXnjhBSNr2tGnO+uTy+aLmBdB/Feg4O+qqms3/8NIfk2ZHhvwtD6RNc3UcCGNw/Ovrs4n4UOtLzo7HmQdUhFdZefWrVvrn3/+2YqhXTVm+fLl1dy5c0WtQVcDfO655/Tbbzv7EpJrrrlGvf7667Z6STjXmzdvrrp3727rvF11IhkKVtJPw/2dEs0rf6XYDoG8BVhgqRCxAo0aNRLx1iO3/dXVzoT2799fb9u2zc5DXvVYcXFxKjk52ciadrDuffrs55+JmBdBKBVZ9jpV5uNvjeTWpOeh5rX1mQ/eNTlk0GPRwJLfwEpOTvZ9G0xcHedXdBKaAvnFaMd/f/TRR9WQIUNckT8JOevQoYNKSEiw1UvCvN36plE7ziFTx3Bj86pu3bqqf//+tp4PprwZBwFpApxI0jJCPP8TkHAj4gvmpptuUvPmzeNcyaU227dvr7///nsRVWvya/t7bymh1ZnTIubl9SAiil6jyn59UOT5t6/qdVofOyoiRTSwck/D0qVLdXp6uogcmVyj7JyQlGuxnXPO7ViJiYmqffv2IteiS+NNSUnRO3bscJTLqTc3169fX588edLRuTvxzTNHJ2zzwd3YvGratKnq2bOn+LXD5lRyOASCFuBkCpqOHa0WkHLT/Je//EUNGzaMcyWXhEt4xsbFsEx+OJTyXCOrzzHx40dGqnLfZ4s996TUSYGbKqjS7+0Q6+Rknb3wwgt6zZo1Tobwv2ObXKPsmpAbnzFjlY1b8ifh3ik1NVW1bt3a9jUpKSlJ79y506oS8Htct9SK3xMSsmFmZqaeP99dj3egeSWkeAgjrARsv7iElR6TsUxg3rx5esaMGZaNH8jACQkJqkOHDpwruaBJuFH2hWX6L55SGhOB1Gk4bhszeKyKSuom9tyTUidF6jZWJWaZeYFBuNVR165d9fbt2x2fVtGiRdW6devE1vLVgEaOHKk3bNjguJ+EANzQlJDwvLIyZcqoZcuWOVLrw4cP15s2bXK8XNxQK44jBRjAtGnT9MKFCwPcy9nNaV4568/Rw1fAkQtM+HIyM1MCw4YN05s3bzY1XEjjcCNydT4pDay77rpLjR8/3sh6dnz0czpn8gsh1Qw7hy5wTccUVez5NCM5DT2aX4+QPWmszh4z2IqhAx4z6un+Kqb3ILFWAU/I4A5SnqVYuXJllZmZ6bocJSQk6F27dhnMiDuHioqKUmvXrhWdPyk/rXLynikrK0vPnj3b8SKLjY1VKSkpouvFcaQAAnBj86ply5bqqaeeogYCyDObIuCvACeWv1JsZ6tAx44d9bfffmvrMa92MCdvxkQAXCWI9PR0vXTpUhEhtm3bVnXu3NnIena4Y3N9euPrIubl1SAK16qvSmatMJJPqwyPPNlen1oto/55/pX8Jnvt2rXVwIEDRdd0boo1a9bU58+ft+o0cs24f/zjH9XkyZNF569hw4Y6JyfHUdMbbrhBLViwwFEnCX9Yu/vuu9WLL77oqIOjhWDw4G5sXpl8qZBBSoZCIGwEWFzDJpXhNREpN82mf5oWTlmS8tMcn6nJJuP+ar/T5//zQzilylVzKfjHP6tr170n/tp0sOZd+uxXX4iwpYElv4EVHx+vkpKSxNf1lZISmgESTrJmzZqpHj16iM1fWlqaXrVqlaNUFStWVLNmzXLcSELNFitWTL366quOWzhaEAYOPn78eL169WoDI9k3BM0r+6w5kncFWFy9m3vRM5dwA+ID+sMf/qCmTJnCeZJLtdSpU0efOXPG8TqKiIhQW7ZsMZYjKc81chzWgQAib7hJlflgp7FcWjmFvRVitDp3zspD+DV2RFS0KvvVfleY+TUhwxtJuZaYbLIbJspzOCl+ds45t2NJz5+EP/pJMapRo4bWWjtdMkb/sOb4ZBwIgOaVA+gcEgGXCHDT65JEeS1MKTfNjRs3Vr179+Y8yaUApeSoUqVKaubMmcZyRAPLmdUmIqaYKrtjr7E8Wj0LKXVS6K77VKnVb7nGzeq8XDq+pDfoSflwH4i/hG/1BBKvldtKzt+zzz6r33vvPSunn+/YDz30kHr++edFrEPx8fH6P//5T74xW72B5Jqxeu6hju/G5lViYqJq3769iHMgVH/2R0C6ACea9Ax5ML4pU6boJUuWiJg5NyC5p0HKw2J90bVq1Up17drV2FompTEh4gSwK4gCBVS5744by6EdYUupk6JtElTxsXxLNLecT506VS9evNiOcsj3GG68ljz55JP6888/z3duXthAcv6c/mOS6W9Bh1pPAwYM0O+++26ow4S8f/v27VViYqKrrmshT9rAAOPGjdOvvfaagZHsGyIpKUnFx8eTa/vIOZLHBTjZPF4AEqffu3dv/dFHH4kITfJNq5NAPXv21P/4xz+cDOF/xzaZo2P9uukTc2eImJeXgnDbM5yODXtWn5j+kogUuc3OTrSRI0fqDRs22HnIqx7L5Dpl14Tq1aunT506ZdfhxB7nN7/5jVq0aJHI++XExET9zTffOGpXr1491a9fPzE+mZmZev78+Y6a+A5erVo1NWbMGDEujoP4EcDw4cP1pk2b/NhSziY0r+Tkgki8I8DC6p1cu2amzZs31wcPHhQRrxs/dNgBJ+X5V5GRkWrz5s3G1rFDj9XQZz5y9qcYF/NX6N4HVKGHatqRTkePEdPLfW9mO9ymiT799kZH3S4enAbW1dPQp08f/cEHH4jIkxuvJU5/s0dE4pRSDz74oBoxYoSx64zJeTmdo4IFC6qNGzeKs3HaxZfj0qVLq+XLl4uzMVl/JseieWVSk7EQCG8BFtbwzq8rZyfhxsMHV65cObVkyRLOkVyqSEqO/vSnP6mJEycay9G+KuW0Pn5MxHlDY0JEGnINYv+dN+vz+34WESB1cvU0JCcn6y+//FJEnmhgiUhDUEFI/SlYixYt9IEDB4Kak6mdHnvsMfX0008buwabikvKPYobz3tTOQhkHDc2r8htIBlmWwTMCoi76JidHqO5UUDKjcf999+vRo8ezTlyRRFJerhmcnKyiouLM5YjKc81utBA3X3C2LzcuA5IjllKnRS46beq9HtfUidXKZbY2Fi9Z88eEaXktg87GRkZetGiRSLsnA5CYu5mzZql58yZ4yhNkSJF1Pr160WuP7yJ0NHSCOjgQ4YM0W+++WZA+zi9scQ1wWkTjo+AnQIiLzx2AnAsWQJLly7V6enpIoKKj49XSUlJnCNXZEPCX30vhmT6JkJKY4IGlogl4KpBSKmTwnUaqZKzl7FGXSVT/Bw9+PNI0rMog5+FmT1NX2dMRCXh+WRt2rRRXbp0Ebn+SHkTYadOnVS7du1EGpmow1DH6N+/v962bVuow9i6v8T1wFYADoaAAAEWVQFJIIT/FxgzZox+/fXXRZBwkco9DVK+IXf99derhQsXGlvDsieO1tljh4qovcgby6sy739lbG4iJhUmQeRkTtLHh/YRMZuo7s+qmD6DqZOrZKNRo0Y6Ozvb8VxFRUWptWvXuipPzZo100eOHHHczukAJH7LaPTo0XrdunWO0kRHR6s1a9aIrWkpbyL8y1/+ooYNGybWyckiclvzStrbNp3MHcdGwGkBFlWnM8DxLxPo0qWL/uqrr0So0MD6dRrS0tL0qlWrROSnVatWqmvXrsbWsCOpbfWpV5eLmFvhmvVUyTkrjc1NxKTCJIijPbrok0vnipgNPzPNOw1Smu2mXzZhR/FJsbNjrnkdo0qVKiojI0PUWizh53GdO3dWbdu2FeVyaR6lvInQ9B/anD4fTB2f5pUpScZBwJsCYi8+3kwHs65bt64+ffq04xBS36zjNMxjjz2mDx8+7HQYF45vusF44NE79bmvd4iYW9STvVRM/+dZn0Vk4/IgDjaors9+9rGIyGhguaOBZcV6ZXUB0sD6r3CDBg1U3759xazFPXr00B9/7Oz6c+2116pXXnlFjMnVzgUpNWz6XsXqc9/q8d3282S+eWV1RTA+AoELiL8ABT4l9nCzgJQbjkqVKqmZM2dyflxRTFLyY8UbIvdWiNHq3DkRpw+NCRFpyDWIfZVKaX3qpOMBRlwTpcruPMAalUcmpKxXbmtgZWVl6dmzZzte4xICkNZ8kFDT0kxoYEk4U/yLQUID1r9I/7sVzatAtNgWAfsEuPm1z5oj+SEg4ebMF2bdunVV//79OT8uyZmkv5qZ/vmgb5pSHszti4UGlh+LhUObSKmTgnfco6597R3WKBpYxs+EQYMG6Xfeecf4uG4cUFKzpl27dvqHH35wlPG6665TixcvdsW6I+Gnlr5kpaSkqNjYWFeYWVlcbmte8UsMK6uBsREITcDzC2pofOxtUmDmzJl67lwZz5bhhuPXmZVyM+iLzIoPFVIaE6pAAVXuu+OszSYXF4NjSamTom0SVPGxU6gTGlgGq1veUImJifqbb75xLDArrjXBTkbCH/gkeeTnKOVNhLVq1VKDBg3y9FpN8yq/auW/I4BAIAKeXlADgWJb6wWkvDXGqgaJ9YLWHWHChAl65cqV1h0ggJGt+HnnsaF99YnMiQFEYd2mBSpXVaW3/IO12TrioEc+Pnaozpk4Ouj9Te7It/Ty15Twgf9ilG764J+/rH1bOPmHkzJlyqhly5aJWIslvBWyQoUKKisry7jH/jtv1mU+/tb4uFLuKcuXL6/mzp1rfH72nYWhHSklJUXv2CHj+aL+zIRvXvmjxDYIOCvg2QXVWXaOnptAbGys3rNnjwgcPmxcnob69evrkyedf+6PL6quXbuqVq1aGV27Dsc11qff2SSi9oo0aaFKTJ1ndH4iJhYGQRxJbKVPbXhNxExoYOWfhoYNG+qcnJz8N7RhC64pwSE72YS877771NixYx1fizMyMvSiRYuCAzS4lxU1nD1hpM4eN9ySn81LeROhl5+jRPPK4AnIUAgg8D8Bxy/M5AKBiwJO3qhemoUSJUqoVatWcW78gjJ79mydlZUlolCt+svY/jsq6PP794qYY3TvQSr6aZ6/JiIZVwRx4P4q+tzu70SERgMr/zS0aNFCHzhwIP8NbdgiOTlZxcXFcV0JwLpv3776/fffD2APs5vGxsb6nl/keM7q1Kmjz5w5Y3ZyAY5WtWpVNXXqVOMW+35fVuvs4+qapG6q2GDzzUIp95VWNP8CTKHtm7uteVWkSBG1fv164zVuOzwHRMADApyoHkiyW6Yo5UbjzjvvVGlpaZwbvxROo0aNdHZ2togyqlGjhho8eLDx3Eh5rpEPmcaEiFLLNQgpdVLgpt+q0u99afw8kCsfXGRSnoHji75Ro0bqmWeeIWcBpLJ27dr67NmzAexhdlMJTYehQ4fqLVu2mJ1YEKNZYXFsUE99YvbUC9EUqv6IKrVknfHzQ8p9pRV+QaTRtl1oXtlGzYEQ8KSA8YuFJxWZtBEBKTcaLVq0UN26dePcUEpJ+Qr+xQKz6iZQSmOCBpaRpcSyQaTUSeE6jVTJ2TKezWMZtoGBJX2Iuv3229WkSZO4rgSQV6fvCay63gRAoJw28MV61113qfHjxxuv3b03F9fq7H+/WRYRU1yV3fGz8WM4+Qy1S/PcoEED1bdvX+PzC6SW7No2ISFB79q1y67DhXwcvnkVMiEDIGC7gCcWU9tVOWDAAmlpaXrVqlUB72fFDhJuWq2YVzBj1q1bV58+fTqYXY3vU7FiRTVr1izja1ZO5iR9fGgf4/EGM2BEVLQq+9V+43MMJhb2+bWAlAZWVPdnVUwf899EDLec9+vXT//tb38TMa2oqCi1du1azm0/s9GpUyf973//28+tzW9m1c/VA4m0a9euevv27YHsYsm2VtwTHXmyvT61eull8Vrx7WMp38K89dZb1YwZM8L+/Kd5ZckpyKAIIHCFQNgvpmTcHQLdunXTn332mYhgrbhZEzGxAIMYPny43rRJxoPNfaFblZejPZP1ySVzAtSxZvOCf75bXbtmK+uyNbwhjXqsX3d9Ym5mSGOY2tmKD3qmYpM0zrhx4/Rrr8l46L6Va5gkc1OxOP3NIyvedhuojdMGvngffvhhNXz4cOPXpNz+GGDFuiblTYQFChRQmzZtMu4YaE1Zub3bmlf8UcHKamBsBKwVCOvF1Fo6RjcpIOU5S15+W8yV+ZRw83wxppIlS6qVK1dasl4dbFBdn/3sY5PlHPRYRZ9or4qPn2bJPIMOih0vCBx6vJY+8+E2ERpWfNATMTHDQcyaNUvPmSOjOU0Dy//kjhw5Um/YsMH/HSzYsk6dOmrAgAGOrcVxcXH6p59+smBm/g8ZGRmpNm/ebNzgcGxDfXrrr5/rFZX8tIoZNMro8SQ9BsGqP8L5n1HrtuzYsaP+9ttvrTuA4ZFpXhkGZTgEbBYweqGwOXYOF0YCUpol5cuXV3PnzvX8edG2bVu9e/duMRXWqVMn1a5dO0vysu/Wa7U+eULEXGMGj1VRSTx/TUQyrghiX5XrtD5+1PHQIopeo8p+fdCSc8HxyVkQgJRri29qXnoOTiipdPrh7b7YU1JSVGxsrCPn2aJFi3RGRkYohEb2rVevnurXr59xg6v9FLvwQzVUyUXmf2YrZQ0I1wZWmzZt9I8//mik5uwYhOaVHcocAwFrBYxfmKwNl9HDVUDKDcajjz6qhgwZ4unzYvLkyXrZsmViSq1o0aJq3Trzbye6OEEpzzXyxcM3a8SU3a8CkVIn/Mw0sBqRcm3xRV2mTBm1bBkP388rgxMnTtSvvPJKYEm2YGsnmw0SvpFu1TPADtarps9u/zTXjEWUKKnKbv/J+P2XlDWgadOmqmfPnsbnZ0H5+z2k25pXxYoVU6+++mpY5cDvZLEhAmEkwEkcRsl061TmzZunZ8yYISL8hIQE1aFDB0+fF1Le2nOxIGJjY31/DbcsJ1IaEzSwRCwBVw1CSp0Uje2oio+batn5IDsLgUcn5cPrxcidbIwErmf/HvXr19cnT560/8BXHNGpPL300kt6xYoVjs+/efPmqnv37sbXmfzWUSv+iCPlnqZq1apq6tTwWbvd1rwqUaKEWrVqlfGadvxkJQAEPCjAiezBpEub8rBhw/TmzZtFhOXUTauIySulWrRooQ8cOCAlHGX1t6+OjxuucyaMFDHfyGtLqzKf7mZNFpGNy4PInjhGZ48dIiIyKz7giZiYRUHUq1dPnzp1yqLRAx+2Xbt2qlOnTpznudBJeei+kx90a9Wqpc+dOxd4YRncw6rr7oH7q+hzu7/LM1Ir1jcJzxPzTbpw4cJqw4YNYXHut27dWv/8888Gq87aoZw8p62dGaMj4E2BsFhIvZm68Jl1hw4d9Hff5X1TY9dsvdzA6tGjh/74YxkPM7+Y77i4OJWcnGzZOnUksZU+tUHGW8oKVX9ElVpi3U8l7TqHwvE4R1Lb6VOvyvhZrRUf8MIxZxfnlJqaqr/44gsxU7z++uvVwoULLVvTxEw0iEBq1qypz58/H8SeZne58847VVpamu056t+/v962zfkXRVjRZM2ZPlEfH9Y330RFPdlLxfR/3qi9FFff5MPhHrNly5Z6//79+eZSygY0r6RkgjgQMCdg9CJhLixG8pKAlJtWLz/YMS0tTa9atUpU2UVHR6s1a9ZYukYdqP4Hfe77XSLmfU3ik6rYsBctna+IibowiAOP3qnPfb1DROQ0sAJLg8S1LRw+xAaWhfy37t27t/7oo4/y39CGLVq2bKmeeuop29diCT93LV68uFq9erXxue+//UZ9/tDBfLNX+C+1VckFZp9RNG3aNL1w4cJ8j23HBm4/993WvOK5g3ZUNcdAwH4B4xcp+6fAEd0uIOGmzWd42223qfT0dM+dE0uWLNFTpkwRV0ZJSUkqPj7e0nzk9zwOO1FoTNipHdix9laI0crhn/X4Io68sbwq8/5Xlp4Tgcm4Y2sp15iLWn/5y1/UsGHDyOMl5SMpR040GZKSkvTOnTsdP6GSk5NVXFyc0do8Pmawzpk01q+5WfVTein11apVK9W1a1ejvn7BGtiI5pUBRIZAAAEjAq5cRI3MnEHECEi5sWjSpInq1auX584JKf6XFuR1112nFi9ebHkuaGCJWQZEByKlTgrXbqBKvvyK5eeF6GQEEZy0NS4iIkJt2bKFPP6SSwlv3bu0rJxoYEmo0dKlS6vly5cbr8t9t16r9ckTfp+5VvwxR4KvD+BPf/qTmjhxonFjv3GD3LBZs2b6yJEjQe5t/25888p+c46IgJ0CrltE7cThWNYLpKen66VLl1p/ID+O4MRNqx9hWbqJlLfzXDlJu3IhpTHhm78VN+2WFo+HBpdSJ1Hd+qqYvkO4bgdYe02aNNHHjh0LcC9rN2/QoIHq27ev53Mp6aeDvow70VyU8s0WK667R59J1ScXvhzQyWTFtVDKvY4bH1VB8yqg8mVjBBCwQcDzN082GHOIPAQk3bxacfMmOflSbuiuNLLrp5zHBvbQJ17OEJGiAjdVUKXf28F6LCIblwdxbGhffSJzoojIrPhgJ2JiFgcxYMAA/e6771p8lMCGd6JREliE1m+9YMECPX36dOsPFMARfvvb36o5c+bYthZnZWXp2bNnBxChNZvecMMNasGCBcbnHczPr6O69VExfYcajUXKmwh92XPTvabbmldW1bE1Zx2jIoBAsAJGLxDBBsF+3hV4/PHH9aFDh0QAuOmmIhSw+fPn68zMzFCGsGzfyMhItXnzZlvWpUMt6ugz72+1bC6BDFy4TkNVcrb5n24EEgPb5i5wOK6xPv3OJhE8NLCCS8PSpUt1enp6cDtbuNfdd9+tXnzRuy9ukPhHlEcffVQNGWLftxzr16+vT548aWGV+Te0Ffc/Rzo9oU+tf9W/AC7ZqvCjdVTJeWYfJM+bCANOg6J5FbgZeyCAgD0CtnxQtGcqHMWNAlKeS2DXM5ecztHIkSP1hg0bnA7jqsdv3bq1Sk1NtWVd2veH32h9VMYzHaz4i7PYJLsssP13VNDn9+91POqIoteosl8ftOXccHyyFgQg5Vpz5dSsaBxYwGd8yIYNG+qcnBzj44Y6YGJiomrfvr0t59nYsWP12rVrQw055P1vvfVWNWPGDONzDvan15Flyqkyn3xnNB5JbyKMi4tTycnJRucXchFcMYDU8/Nq8+SbV6YrgPEQkC0gegGVTUd0JgSkfKh44IEH1KhRo8L6fEhJSdE7duwwkTZLxihXrpxasmSJbTkI9ubaisnzzRorVM2MKaVOCv75bnXtmq22nR9m9OSM0qZNG/3jjz/KCeiXSGJiYtRrr73mqbxKeeZTbsVgZ0NRyjfQrJjzocdr6jMf/i3o882Ka6KU+8177rlHjRs3Tuw5T/Mq6LJlRwQQsElA7AJq0/w5jIMCS5Ys0VOmTHEwgv8/dHx8vEpKSgrb88ENNyRW3ETnVVxSGhO+GK24WRdxYoVBEFLqpGhsR1V83NSwXaOsLhVJLwy5cq52PffPamN/xpf0LCInG1hSnv95++23q0mTJhlfV0JdN624JkppYJUoUUKtWrXKuLk/519+27jhXvHSOdxyyy1q9uzZIi3zs+a/I4BA8AKc9MHbsWeIAqNHj9br1q0LcRQzu9vdPDETdf6jSHx4cW5RN2vWTPXo0cO29Sg7fZzOHjUof0A7tihYUJX79phtc7djSuFyjJzpE/XxYX1FTMeKD3QiJmZjEFI+wOY25fr166tnn302rNcByd+88uXEzjfESalFK+59Djx6pz73dWjf9o76az8V88xzRs8HKd9489WaFe6hLqU0r0IVZH8EELBLwOjFwa6gOU54CCQlJemdO3eKmIzEm4lQYObMmaPnz5+vTp06Fcowtux7/fXXq4ULF9q6Fh3plqBPrVhky/zyO0jBKrepazd+ZOv884uJ//5fgaM9kvTJpfNEcNDACj0NsbGxes+ePaEPZNEI4fxN4CZNmuhjx45ZJGdmWKu+jXRldB07dtTffvutmaBDGKVatWpqzJgxxq89oX77yjelwrXqq5JZK4zGJun8l3bPWa9ePe2G+8WL5c43r0I48dkVgTAQMHpxCAMPpmCjQN26dfXp06dtPGLuhypUqJB64403wuZcaNGihT5w4IDjrv4EUKBAAbVp0ybb7Q/Wvkef3bHdnxAt36ZIsydUifQs2w0sn1gYHOBggwf02c8+ETETGlihp2HWrFl6zpw5oQ9k4QidOnVS7dq1C5v1wPcGyKlTp6rz589bqGZmaLu+CSzh21cRERFqy5Ytxuts/90V9fmffwo5IZHXXa/K/P0bo/H16tVL//3vfw85NhMDtG/fXiUmJhqdX7Bxua15ValSJTVz5kwRdsGasx8CCIQmwAIQmh97hyAg4SbOF75Vb+AJgSbgXefPn6+XL1+uDh48GPC+Tu6QkpKiYmNjbV+H9t5cTKuzZ52c+v+OHd1niIru3td2AxGTFx7EvooltT7t/LcYI28sr8q8/xU1YqBepFx38pqKXY0UA5x5DtGvXz/9t78F/yBvq+O7cnw7vhXz2GOP6cOHD9s9tV8dr0aNGmrw4MFG15TsyS/o7NHPGZub6aZ9WlqaXrVqlbH4QhmoevXqauTIkUb9g4nHbc2rKlWqqIyMDMfdgrFmHwQQMCfAImDOkpECFJDyQaJevXqqX79+rjwXhg8frt9++2115syZAPWd39yqny/4MzMTP3Hw5zj+bGP6Jt2fY7KNfwJS6qRw7Qaq5MuvuHKN8k/avq2kPDw7vxlLf1NZfvE3a9ZMHzlyJL/NRP13qxtYmZmZF37a7/S/yMhItXnzZuPryb6q12l97Kix6Zm+Nkp6cVDp0qXV8uXLjecgEHyaV4FosS0CCEgScHTxlARB9cAvbwAAIABJREFULPYKzJgxQ8+bJ+PZMqmpqap169auOReGDBmiP/zwQ5WdnW1v0gwezYnnXl0avpTGhC8m0zfpBtPk+aGk1ElUt74qpu8Q16xR0gtHyh9P8nOS8CE3vxiv/O/du3fXn376aaC7idje6gaWlMcmNG7cWPXu3dvoenJsaF99InOi0TxG9xqoonsMMBqnpHPf6nrLKxm1a9fWZ4V8C92fouGbV/4osQ0C3hEwemHwDhszDVWgf//+etu2baEOY2R/J28i8pvAwoUL9VdffaV8//vPf/6T3+au+O9FixZV69atc2ztOT5igM6ZOl6EVURMMVV2x17HLEQgCA3i+JghOmfSGBHRRXXro2L6DqVODGWjbdu2evfu3YZGs36YRx55RA0dKjv/AwcO1Fu3brUew6IjWP1Hleeff15v3LjRouj9H7Zw4cJqw4YNxteSvbeU0OqM2WeaFq7TUJWcbfZbSjSwlHJb86pUqVJqxQqzD/T3/4xhSwQQkChg/CImcZLEJE+gdevW+ueffxYR2MMPP3zh9dl2/9NaX/gWle/nf763v+Tk5Fx4hpXvf77/Fq7/nG4YHm7XTJ/eskEEb0Sx4qpI/aYiYgmnIIqnZYZ8bTuc0FKffmNNOLGInovvXCj7xc8h583fSUr6IOtPzAULFlRNmzZV3bt3t83In7ieeuop/a9//cufTUVv8+CDD6oRI0ZYZiul3p544gn15JNPGp3n0b920ieXLzCe38gbblJlPthpNNYaNWpoKfdXnTt3Vm3btjU6v/yS4LbmVX7z4b+HJuD0/Xho0bO3lwVsXTi9DM3cLxeQcjNHXuwVcOKG7coZ7r+nkj6/50d7J87RbBUw8bPMA/f/Xp/b/b2tcXv9YNHPDlPRTz1jy31JmzZt9I8/um8d8D2/yPdHFye/kTVu3Dj95ptvquPHj4dNyVr5Vrhu3brpzz77zHGr6OhotWbNGuPn197yUVpZ9Ec3E2v5pfCxsbF6z549jufCF4Dd36ysWbOmdsPbQEUkxyNB0MDySKLDcJrGL2RhaMSULBCggWUBqvAhpbxZS8pzjYSny9XhmfjQQ53YXwKRpcuoMv/8wbb7Erdfh0qWLKkeeOAB1bev9W8xHTBggP74448vfFM4HP9Z+UFOSp116dJFtWnTxuj5ZfU3mk2s5ZfWa69evfTf//53ESV8ww03qAULFhjNx9UmNmnSpAtvquYfAhcFfL88Wbt2rS31hzoCpgUoXNOijOeXgJQbOr+CZaOQBXzfGBg+fLiI9YbGxP+1d9/xVVT5A/dPAClioQg/XREUxV5gbT9/uiwlCIbee29ZOkgXJIDABtFQDAIBQkIQJKAgzSAI6sqK+th1UWyoK1JUepfzvCbPZp+IKXPvOTPnzL0fXi9f/sFp3/f3zL0zX2bmKqfT6gF0FUHYJ2bSrPuCtaAounbtKvfs2WMmUA9mvfrqq4XzsuNrrrlGdOvWLazP24yMDPndd9+Jr776Sjg2QXrRswqpVwWsjh07ShveX3nFFVeIVatWhbUnCnL1+nOy9MgJovSg0drWPXv2bPnCCy+obBWtfb3adxcucsiQIfKDDz7QunYGC7bAnXfeKWbPnq3t2Aq2BqsPmgAbN2gZi4D1JiUlybVr10ZAJITgRqBGjRoiKSnJms8ar0+43ZjQxjuB4n+pI8osV39Mhn3iXY4KGtmL994UNF+0/WOK8xiZcxeVLe8BMrPLfj9riRIlRFZWlvbvqJUrV8q5c+faEKLwolDyS9yD8txH73kan/OOyMsXPq81NzYd817kJa+ENGnSRB45csTTXDF4sARatGhh3TsVgyXIak0KaP1SMBkIcwdHIFJe+hoccXMrta14dWRkP3nquVRzIMzsucDFfYeIS8ZPU/puOzpmkDy5NMXztTJB3gJ+3oU1fvx4+cYbb5CKKBZw7lqbN2+e0mdGXnyNGzeWR48eNS577bXXiiVLlmiPz48if9FKlUX5tz7XunabClj9+vUTbdq00RpfXhvOppiNHxAsIFvAr+Ip3Ah4IeD5h6YXi2bMYAvExcXJSH2PRrAzo3f1d911l5g1a5ZVnzG/NvmrPPve23oDZTSrBHQUP35tXkeefeefVsUVTYspWqWqKP/mp759dvCdFE2764+xxsXFiZEjR2rdb88884xctWqVFbBeXKj+/OBt8rc9X/sSn47P9NwLtamYExsbK8aNG6d171HA8mVbBn4SLz4XAo9CAIER8PxDMzASLNQ3AZtOHnwLOsomuvfee8WTTz5p3efLgRuvkPLE8SjLRnSFq+Ni58DN/yPlMR63MLlzdOQxlPXzvRSKVmS19eJCLjY2Vtrw/jCv3nPjx91XObtM92eBLXfGOfFVqVJFpKWleXqutGLFCjlv3rzIOmiJRkmgaNGiYuvWrZ7uO6UF0hmBQgTYvGwR3wW4UPCd3NcJa9WqJRISEqz8bPHzpNtXdCbLFogpUVJU+OpX5b3HPjG/oYrdcrso98o7yrl0G8nw4cPlu+++67Y57SJIQHcBy6bHUnXH5qT9YPXK8vzBA77tgNKjJ4nSA0Zo+ywYNGiQ/Oijj3xbf0ETxcTEiG3btmmLLa+5pk6dKjdv3mxFvCzCDoGqVauKxYsXe7rv7IiUVUSqAJs3UjNraVxLly6VixYtsnR1LEtVoGnTpmLo0KHWfq5QmFDNsN39i935Z1Fu45vK+499Ykeedd95UVhUzZo1k4cOHSqsGX8fYQK6izy2/CNdzZo1xaRJk5Q/D3On+9iMyfLEzKm+7oASDZuLy+c/py2OGTNmyPXr1/saQ0GT6d5/F87Vq1cv+eWXX1oTLwsxL/Dwww+LsWPHajumzEfECqJNgM0bbRk3HG9CQoLcvn274VUwvW4BP/4VUXXNx5OmyONPPaE6DP0tFijZvpu47Mlnlb7Xjs+aJo8/OcniKKNnaRfVuFeUXfe6Uj5D1apdu7bkF/pCVQtu+woVKojMzExte6xv377y888/Nw7i1SNCJh7DL1r5OlF+x2facpSZmSmTk5ON5yhnAV4XsGx5nNUacBYi/PrxAKgR8EpA2xeCVwtk3MgS6Nq1q9yzZ09kBRXl0Vx88cVi48aN1n+WHO7TXp7euCbKsxXZ4eu4Y+fw3zrJ0+tWRzZUgKLTkdNQwuUu4VC0vGtbokSJ7MFPnz7t3SRCiPvvv18kJiZq+/6y5e4rL+6GPjp2sDyZvsDTfOQ3uO7PAVvy5MTbsGFDMWKEvkckLzS0KVYjm4dJ/yDgddEUcgS8FtD2pe31Qhk/MgTq1Kkjz58/HxnBEIW47rrrRGpqaiA+R36ueaf87evdZC2CBXRc5Pxcq7r87Uvzd1BEcJpCCq34Q7VFmRX+FsinTJkiX3nllZDWSWN9Ak7xKisrK6Zt27Zy3759+gbOY6QOHTqIPn36aPkOa9Omjdy/f7+n63UzeMmSJcXLL7+sJabc8+2/9lIpzp1zswTtbXR8tudelE1FnWrVqomUlBTt+cqJ16ZYtW8MBgxLgAJWWGx0skjAsw9Mi2JkKRYJ8EVqUTIUlxK0Z+j3Vy4tBcVTxaxb3D0mRlT8/oTyd9r+KpdI8dtvFgcafUvTffHqRnDo0KHy/fffd9OUNhoFcopXzpB+FLB0XchlZGTIhQsXapQIf6hu3bqJbt26KX8W5l7B4b4d5OkNL4a/KMWepR+bIkr/bZi2mOLi4uSJEycUV6Wne7FixcSWLVu0xZZ7VQsXLpQZGRl6FsooESGg+7HpiEAhiMAJePKBGTgFFuybAAUs36g9mygojwxeCMCLuT3bElYMXPTa60X5f3yi/J3GPrEinb9bRImHG4nLF+t7T5HbCLt37y6/+eYbt81ppyhw4XdLkApYthREypYtK1588UXlz0Hbvj9LNG4lLn92qba44uPj5a5duxR3rL7uugqpF65o7NixcseOHfoWykiBF3jggQfEtGnTtB1LgQchgEAKsIEDmbZgLjo5OVlmZmYGc/GsOlvgrrvuErNmzQrk5waFicjexLp+qYp9Yuc+MXEXliNBEcuf/VC+fHmxevXq3323eF3A0nXny1NPPSXXrVvnD1Qhs3hRCPm1dX159p+vG41P1z9Q5AQxbdo0mZWVZTSm3JN7kTdnfK+PIWsAWYhrgc6dO4uePXsG8jzedZA0jHgBNnDEp9ieAIcNGybfe+89exbESlwLBPWuq5wAj04YLk8usudXh1zD09C1QOmRE0TpQaOVvtOOThwpT6bMcT0nDf0TKNGktbh8brpSfsNdLUWscOXc9atUqZLIyMj4Q269vvi+/vrrxaJFi5T3lC3v9szP0V0W8m9lRVFf0yPiOVEuX75czp8/X5VGW38vXrrvLI6nHrSlKGIG8qpYGjFABBIIAeUv7kBEySKtEGjWrJk8dOiQFWthEe4F/vKXv4jJkycH+rPi17aPyLNvbncfNC0DJ6DjDp1D7eLkmX9sC1zsUbHgokVFxT3HjH0ODRo0SH700UdRQe1nkDVq1BBJSUl55tXrApaO9ziOGjVK7ty500+yfOfy4sL0l9h75Lldn1oRn47P+NyB2FTcufXWW8XcuXO1f77ZFKMVm4hFCC8+J2BFwG8B7R+WfgfAfMER4Is0OLlyVlqlShWRlpYWEZ8RB++sJM//8nOwEsBqQxLQcXFzsHplef7ggZDmpbF/AiU7dBeXTdd/kec2goSEBLl9O4Vwt16FtWvWrJkYMmRIvt8xXhew4uPjRbt27ZS+42w5r7nlllvEs88+qxRLXvmy4u6r/yzsksf/Li7uM1hbjLbkzgkv948XFHbchPL3NsUYyrpp641A0J+m8EaFUYMooO2LIIjBs2Z/Bfgi9dc73NnKlCkj1qxZE1GfDTadhIebF/rlL1CkbDlxxcf/Vt6z7BPLd1mxi0TFb48o51klytTUVJmeni6klCrDRHXf4sWLi82bNxeaR68LWKp3IvTo0UN+/fXXVuRSNZa8gjh4/43y/L+/tyK+7CJPs7bi8meWFLpv3C64fv368vTp026be95Odw6TkpLk2rVrPV83EwRH4I477hBz5szRdgwFJ3JWGmkCbOJIy6il8axcuVLOnTvX0tWxLEfgsssuc174KTp27BhxnwsUJiJ7jxd/qLYos2Kj8r5ln9i/T0r17C8unThDOdeqkTZu3FgePXpUdZio61+5cmWRnu7uXWa2F7Bs+Uc5L35V7MT8mfLY5DFW7c+i198oyr/2obZjv2fPnvKrr76yJkbdBayBAwfKjz/+2Jr4WIh5gebNm4vBg/XdxWg+IlYQrQLavgiiFZC43QnY9osv7lYdHa2cO65at24dkYUrJ4M2nohHx87yL8pSfQaLSx//u9L32YkFs+SxSaP9WzQzhSUQU7KUqPDlL0q5DmviPDoNGTJEfvDBB7qGi/hxHnnkETFq1CjXufOygKV6p3GLFi3kL7/8YjxnMTExYtu2ba5N3S74wG1XSXnYsneWFikiKn53XFuskydPllu3bnVL4nk75zysf//+2uJr2LChPH78uOfrZoLgCOgukgYnclYaaQLaPigjDYZ49Ar07t1b7t69W++gjKYkUK1aNZGSkhLxnwFHhvaWpzIzlKzobLeAjvdfsU/sznHu1V08YIS4ZPQkKz67MjMz5cKFC4VNjyLZlsny5cuL1atXh5wvLwtYf/7zn8XTTz8d8poc20WLFsmlS5dawRxqUdDNoo9NHSdPzH3KTVPf2+j4rM9ZdFpamkxNTfU9hvwmLOgHDcJZpC13CIazdvp4I0AByxtXRvVfIKwvb/+XyYxBF6hXr548e/Zs0MMI/PpLliwpatasKcaOHRs1x/4v9e+X5z7l18MCv3kLCEDHRQ37JDg7JObSy0SFf+2z6jNsxIgR8p133gkOog8rde4OcgosI0eODCtXXhawWrVqJQYMGBDWumx5d5Lbd4mFmuoD15eV8vSpULv50l7HZ33uhdpU5NH9gm2bYvNlczBJgQJFihQRr776alifedAiYJsAG9m2jEToevgiNZdY5yKievXq+f5UubmV+TPzgaplpDxjz4ta/Yk6emaJKV5CVPj6kPJ3GfskWHum9KiJovTA8AojXkbavn17uXfvXi+nCMTYN998s5g3b57ScellASvcOxGmTp0qN2/ebEUOOnToIPr06aNkfGEgRx6Nl6eeT7MivrwWUbJlB3HZrEXaYrbt3DTcfXmhVUZGRvadofxBIEfguuuuE6mpqdqOHWQRMCnARjapH0Vz23aSEOn0xYoVE3fffbdITEyM+mOcF3NH9m4vdkcNUW7TDuV9zj4J1j7R9cuTXkTtPFa4fPlyYcM7kryIr6AxK1asKFauXKl8PDpz2FjAql27trThFygvvfRSsW7dOi3OufO5v8olUvz2m9/bxvV8RavdIspve09b3HXr1pW/WRSvrgKWbe/3cp1gGnomEBsbK8aNG6ft2PFsoQyMgAsBNrILJJqoCSxcuFBmZPAOIjXFgns7d1lVrVo1u2jVr18/jutcXBQmvNx55scu2a6buGzGs8p7nn1iPpehruCSCdPFxb0HKuc+1HndtncKWc8//7w4ePCg2y6BbVe2bFnh3BHUunVrbfnwqoAV7qM0Nr20v1+/fqJNmzbarJ2Nd6h7S3nmlY1270HNL3Lv2rWr3LNnjzUxd+zYUfTu3Vs5r927d5fffPONNXGxEPMC8fHxol27dsp7y3wkrAABIdjI7ALPBcaOHSt37Njh+TzRNEG5cuXEjTfeKG655RbRtWtXjuN8kn8sMUGemJMYTVsj6mLV8U6UY4kT5Ik506POLugBF/lTJXHF27sD8fnXv39/+emnnwad/A/r/9Of/iSee+45T3LgVQGrSpUqIi0tLeQ123In+f/8z/+I559/PuT1F7b5glLE1/GZn2Mxfvx4+cYbbxRG49vf33vvveLJJ59Uzq1td5b5BshE+QroursPYgRsEFD+kLQhCNZgt4BXJ6F2R622OueOKudftJ0TVeeRDOc/nT+vrLa64PQOxL8oB4fTypXquJg51K2FPLNlk5XxsaiCBXTk30/jZ555Rm7dulX8+uuvfk6rdS7n+8m523fGjBmenkN6de5Qu3ZtMWHChJDW3qlTJ/nDDz9odQx3MC8uRH9tWkue/X92hrskX/vpPOYXL14s09PTfV1/QZOVKVNGrFmzJqS9mdd4thRbrYFlIcKLzw1YETAloPwhaWrhzBscAecxiuCs1p+V6nzMwp8VB3OWn//3JvnbD98Fc/Gs2pWArouZEylz+JxyJW5XI5sfISxMKjExUe7cuTMw78q65pprhFP86dGjhy/njl4VsHr16iU6deoUUgy2nMd4de4QpM8/3ce8LbnN+bzQkWPbYirss5C/91ZAx57ydoWMjkBoAiF9gYc2NK0RQAABBBBAAAEEChNITU2VH3zwgdi1a5c4fdqOX0117rS66aabxH333edb0aowJ/4eAQQQQAABBKJbgAJWdOef6BFAAAEEEEDAMoEVK1bIr776Sjj/fffdd+LcuXOer9D59dobbrhB3HbbbWLgQHtfju85BBMggAACCCCAgLUCFLCsTQ0LQwABBBBAAAEEfi+QnJws9+3bl/3o4dGjR8Xhw4ez///bb78VSlW6dGlx+eWXiwoVKmS/Y/HKK6/k7qpC1WiAAAIIIIAAArYIUMCyJROsAwEEEEAAAQQQQAABBBBAAAEEEEAgTwEKWGwMBBBAAAEEEEAAAQQQQAABBBBAAAGrBShgWZ0eFocAAggggAACCCCAAAIIIIAAAgggQAGLPYAAAggggAACCCCAAAIIIIAAAgggYLUABSyr08PiEEAAAQQQQAABBBBAAAEEEEAAAQQoYLEHEEAAAQQQQAABBBBAAAEEEEAAAQSsFqCAZXV6WBwCCCCAAAIIIIAAAggggAACCCCAAAUs9gACCCCAAAIIIIAAAggggAACCCCAgNUCFLCsTg+LQwABBBBAAAEEEEAAAQQQQAABBBCggMUeQAABBBBAAAEEEEAAAQQQQAABBBCwWoACltXpYXEIIIAAAggggAACCCCAAAIIIIAAAhSw2AMIIIAAAggggAACCCCAAAIIIIAAAlYLUMCyOj0sDgEEEEAAAQQQQAABBBBAAAEEEECAAhZ7AAEEEEAAAQQQQAABBBBAAAEEEEDAagEKWFanh8UhgAACCCCAAAIIIIAAAggggAACCFDAYg8ggAACCCCAAAIIIIAAAggggAACCFgtQAHL6vSwOAQQQAABBBBAAAEEEEAAAQQQQAABCljsAQQQQAABBBBAAAEEEEAAAQQQQAABqwUoYFmdHhaHAAIIIIAAAggggAACCCCAAAIIIEABiz2AAAIIIIAAAggggAACCCCAAAIIIGC1AAUsq9PD4hBAAAEEEEAAAQQQQAABBBBAAAEEKGCxBxBAAAEEEEAAAQQQQAABBBBAAAEErBaggGV1elgcAggggAACCCCAAAIIIIAAAggggAAFLPYAAggggAACCCCAAAIIIIAAAggggIDVAhSwrE4Pi0MAAQQQQAABBBBAAAEEEEAAAQQQoIDFHkAAAQQQQAABBBBAAAEEEEAAAQQQsFqAApbV6WFxCCCAAAIIIIAAAggggAACCCCAAAIUsNgDCCCAAAIIIIAAAggggAACCCCAAAJWC1DAsjo9LA4BBBBAAAEEEEAAAQQQQAABBBBAgAIWewABBBBAAAEEEEAAAQQQQAABBBBAwGoBClhWp4fFIYAAAggggAACCCCAAAIIIIAAAghQwGIPIIAAAggggAACCCCAAAIIIIAAAghYLUABy+r0sDgEEEAAAQQQQAABBBBAAAEEEEAAAQpY7AEEEEAAAQQQQAABBBBAIOACc+bMkSohDBw4kGtDFUD6IoCA5wJ8SHlOzAQIIIAAAggggAACCCCAgHcCAwYMkJ988onSBC1atBCDBg3i+lBJ0V3nUaNGKeercePGIj4+nny5I6dVhAiw4SMkkYSBAAIIIIAAAggggAAC0SnwyCOPyJMnTyoFv337dq4NlQTdd46Li5MnTpxw3yGPluRLiY/OARXgQyqgiWPZCCCAAAIIIIAAAggggIAjUKtWLaXHB50xKIj4t5fIl3/WzBRZAhSwIiufRIMAAggggAACCCCAAAJRJqBaEClSpIh49dVXuTb0ad+o5ismJkZs27aNfPmUL6axR4BNb08uWAkCCCCAAAIIIIAAAgggEJLA4sWLZXp6ekh9Lmx87bXXiiVLlnBtqKTorvOSJUvkkiVL3DXOp1WlSpVERkYG+VJSpHMQBdj0Qcwaa0YAAQQQQAABBBBAAAEEhBBjx46VO3bsULKoW7euGD9+PNeGSoruOo8fP16+8cYb7hrn06pmzZpi0qRJ5EtJkc5BFGDTBzFrrBkBBBBAAAEEEEAAAQQQEEK0adNG7t+/X8mib9++on379lwbKim669y+fXu5d+9ed43zadWjRw/RpUsX8qWkSOcgCrDpg5g11owAAggggAACCCCAAAII8AL3wO0B1fdfOQHzwv3ApZ0FaxKggKUJkmEQQAABBBBAAAEEEEAAAb8FKIj4La42H/lS86N3dAtQwIru/BM9AggggAACCCCAAAIIBFhAtSBStmxZ8eKLL3Jd6NMeUM1X6dKlxYYNG8iXT/liGrsE2Ph25YPVIIAAAggggAACCCCAAAKuBBITE+WmTZtctc2v0T333CNmzJjBdaGSorvOM2bMkOvXr3fXOJ9Wd955p5g9ezb5UlKkc1AF2PhBzRzrRgABBBBAAAEEEEAAgagW6N27t9y9e7eSQbt27UR8fDzXhUqK7jrHx8fLXbt2uWucT6vmzZuLwYMHky8lRToHVYCNH9TMsW4EEEAAAQQQQAABBBCIaoHY2Fh57tw5JQNeCK7EF1Ln+vXry9OnT4fU58LG5EuJj84BF6CAFfAEsnwEEEAAAQQQQAABBBCITgHV9yk5ahRE/Ns75Ms/a2aKTAEKWJGZV6JCAAEEEEAAAQQQQACBCBdQLYgUL15cbN68mWtCn/aJar5iYmLEtm3byJdP+WIa+wTY/PblhBUhgAACCCCAAAIIIIAAAgUKzJs3T65YsUJJ6cYbbxQLFizgmlBJ0V3nlJQUuWzZMneN82lVuXJlkZ6eTr6UFOkcZAE2f5Czx9oRQAABBBBAAAEEEEAAAQSsFxg1apTcuXOn0jpr1aolEhISuIZXUqRzkAXY/EHOHmtHAAEEEEAAAQQQQAABBBCwXqBVq1by4MGDSuvs1auX6NSpE9fwSop0DrIAmz/I2WPtCCCAAAIIIIAAAggggAAC1guovv/KCZAX7lufZhbosQAFLI+BGR4BBBBAAAEEEEAAAQQQQCC6BShgRXf+iV6PAAUsPY6MggACCCCAAAIIIIAAAggggMAfBFauXCnnzp2rJHPJJZeI9evXc/2upEjnoAtwAAQ9g6wfAQQQQAABBBBAAAEEEEDAWoGpU6fKzZs3K62vevXqYubMmVy/KynSOegCHABBzyDrRwABBBBAAAEEEEAAAQQQsFagZ8+e8quvvlJaX8uWLcXAgQO5fldSpHPQBTgAgp5B1o8AAggggAACCCCAAAIIIGCtQGxsrDx37pzS+niBuxIfnSNEgAJWhCSSMBBAAAEEEEAAAQQQQAABBOwT4AXu9uWEFQVTgAJWMPPGqhFAAAEEEEAAAQQQQAABBAIgoFrAKlKkiHj11Ve5dg9ArlmitwIcBN76MjoCCCCAAAIIIIAAAggggECUCiQnJ8vMzEyl6KtUqSLS0tK4dldSpHMkCHAQREIWiQEBBBBAAAEEEEDAaoGUlBT5888/i19//VWcOnVKnDlzRsTExIhSpUqJkiVLiksvvVSUL19e9O7dm/NzqzPJ4hAITWDYsGHyvffeC63TBa3r1KkjHn/8cT4blBTpHAkCHASRkEViQAABBBBAAAHRLG2qAAAgAElEQVQEELBG4KmnnpIfffSR2LNnT9hrKlGihLjrrrvE9OnTOV8PW1FfxxkzZsjPPvtM/Pvf/xanT5/Od2CnELlu3Tpypo9eaaTp06fLH3/8UTj/HThwQEgp8x2vXLly4qqrrhKVK1cWo0aN0pbDpk2bysOHDyvF0bt3b9GxY0dta1JaDJ0RMCjAQWAQn6kRQAABBBBAAAEEIkNg7Nix8u233xaqvzSWl8ZFF10knDswxowZw7m7j9tl6NCh8oMPPiiw6JHXcvi1OB+TdMFUCQkJ8p133hHHjx/XsojSpUuLu+++W0yaNCnsY0/1/VdOIOwpLelkkAgQCPtAjIDYCQEBBBBAAAEEEEAAgbAFFixYIDds2CBU765wuwDnRc7NmjUTgwYNKvQcPlIumlXiqFatmkhJSSnUKrd/enq6XLVqlThy5IjbtPyhndfFBhWTnMV6vcaw8cLo6BSt3nzzTXH27Nkwervv4jzu26BBAzF48OCQ9hT5cm9MSwQKEwjp4CtsMP4eAQQQQAABBBBAAIFIF0hKSsouXHlxt5UbuyuvvFKsWLGiwPN41YvmK664QqxatcrotcKiRYvk0qVL3ZDk2aZevXrisccecxXDypUrZXp6ujh27FjY8zkdnfeZvfzyy67mDGei559/Xj777LPhdP1vHxtyqxTAfzr36tVLfvnllzqGCmkMp5Ds7C03d0RmZGTIhQsXhjT+hY0vu+wy8dJLL3m2p5QWR2cEfBbgQPAZnOkQQAABBBBAAAEEgimwZMkS+dxzz2W/gN30H+cdWVlZWXmeyzvv/dm4caPSEu+//36RmJho9FrBeSxzx44dYcfRs2dP0blz50Jj6Ny5s/z+++/Dnid3x1tvvVXMnTu30DnDnWzatGkyKysr3O7Z/WzIrUoA3bt3l998843KEFr6Ondkbdq0qcBcT5w4UW7btk1pvho1aoikpCTP9pTS4uiMgM8CHAg+gzMdAggggAACCCCAQPAE2rdvL/fu3WvVwosVKya2bNnyh/P5+Ph4uWvXLqW1dujQQfTp08fotUKbNm3k/v37w46jsMfkkpOTsx8XLOjF3qFO3qRJEzFs2DDP3HTcdWRDbkN1ddoPGTIk+51ktv0pqCDYpUsX+d133yktuVWrVmLAgAGe7SmlxdEZAZ8FOBB8Bmc6BBBAAAEEEEAAgeAIOI8Lrl271toF53UXSIMGDeSpU6eU1lxY8UdpcJedVR+DLCiG3r17y927d7tciftmXrvFxsZK1UdXvV6jey13LZctWyZTU1ONPbLrZpVVqlQRaWlpf7i2rl27tlQtkAYtX268aINAuAIUsMKVox8CCCCAAAIIIIBARAt07dpV7tmzx/oYb7jhBrFw4cL/nterFn6cgG24aFaJo2jRomLr1q15Xus0a9ZMHjp0yJO8eu2mYpITsNdr1Ak7ePBg+eGHH+oc0rOxKlWqJDIyMn6356ItX57hMjAC/xGggMVWQAABBBBAAAEEEEDgAoG4uDh54sSJwLj069dPtGnTJvvcXvWiuXjx4mLz5s1GrxMyMzNlcnJy2P7XXHONWLp06R9iqF+/vjx9+nTY4xbUMSYmRmzbts1TN9Xc5vfYqScgioM2b95c/vrrr4qj+Nv9jjvuEHPmzNFWTC6oEOtvZMyGgB0Cnn7A2hEiq0AAAQQQQAABBBBAwL2Ajsd+3M+mp+Ull1wi1q9fH5OWlpb9uJXKnxtvvFEsWLDA6HWC6svKH3roIfHEE0/8LgYdj98V5JrXHTgqebiw77x58+SKFSuUhrzwbj2lwTzs7HWuPFy66NSpk+jVq1fMzJkz5Zo1a5Smuu6660RqaqrRY1EpADojoFmAg0EzKMMhgAACCCCAAAIIBFNg8eLFMj09PZiLF0LEx8eLf/3rX+K1115TiiEuLk6MHDnS6HWC6svKO3bsKHr37v3fGOrVqyfPnj2r5FJY57/+9a9i4sSJnrmNGjVK7ty5s7BlFPj39evXF2PGjPFsjUqLE0Ko3nmnOr+O/jl3TQ0cOFB+/PHHSkPGxsaKcePGWZsvpeDojEAYAhwMYaDRBQEEEEAAAQQQQCCyBObPny+XL18e6KCcx+acP99//71SHDa8I0n1DpzcMTRq1EgeO3ZMycRN5x49eoguXbp4dn3VqlUrefDgQTdLybdN7kdNlQbyoLPzsvaUlBQPRvZ/yFq1aom3335bqD6G3LdvX9G+fXvP9pT/MsyIgJoAB4OaH70RQAABBBBAAAEEAi7g551XF110kShdurQoUaKEcO4Ici5wVX8xUDe/DQUs1Xc95cTg54v4vXZTNXH2iddrVNmLOuILdX7nWHT+c95fdvz4cXHy5Enx22+/hTqMZ+1tzpdnQTMwAgUIUMBieyCAAAIIIIAAAghEtYBXF86lSpUS9913X0iPlU2ePDn7MTE/7hjKL+k2XDSr5sSJ4emnn5YvvfSSb3vbazdVE5sLWF6/d84pUN1yyy3i3nvvFd27d3d1DTxnzpzsY/GHH37wbQ9dOJHXe8pYYEyMQJgCrg7eMMemGwIIIIAAAggggAACVgt4ceF81113iVmzZimfZ/fu3Vvu3r3bV7+KFSuKlStXKq9dZdHJyckyMzMz7CFyYtBR8HG7iEsvvVSsW7fOMzcd74YqV66ceOGFFzxbo1urC9t5+cuQV155pWjZsqVo3bq1UtyPP/64fP3118MNMax+ZcqUEWvWrFFad1gT0wkBiwU4ICxODktDAAEEEEAAAQQQ8E6gYcOG0nlsSNef22+/XTzzzDPaz6+bNGkijxw5omuZBY7zf//3f2Lq1KnaYwhl8UOHDpXvv/9+KF1+1/aee+4Rhw8fFn4W/6pXry5mzpzpmdvf//53+fLLL4dt4nR0XGbMmOHZGsNZXOvWreWBAwfC6Vpgn6uuukosX75ce6zdunWT3377rfb15jXg3XffLZ566intMfiyeCZBwCMBDgiPYBkWAQQQQAABBBBAwF6BHj16yK+//lrLAp136GzYsMHT82q/7sbq3Lmz6Nmzp6exFIbeuHFjefTo0cKa5fv3zl03P/30U9j9nY7OI2fOOFdffbUoX768cB4HdX5d7vz589nvLZNSikOHDgnnpep79uwRzZs3FwMGDPDMrU+fPvKLL75Qiqldu3bOL1V6tsZQFzdy5EjpvOhc559ixYo5L9L39GX6CQkJcvv27TqXnedYbdq0Ef369bMmX54HzAQIuBDggHCBRBMEEEAAAQQQQACByBGYOXOmXLNmjZaAqlWrJlJSUnw5p46Pj5e7du3Ssu78BrHhnTt+PvqX28F5xK527dpi4MCBvuQzlEQ+/PDD8syZM6F0+UNbG3Kbe1G68+zVXVd5ofvxfjXb8qW0+eiMgCYB6z6cNcXFMAgggAACCCCAAAII5Cmg68LZxON2Xj1ylQNlw0Wzrvy43f663lnmdr5w2ukwsSG3ObHrfu9VjRo1RFJSkq/XtmPHjpU7duwIJ52u+tiUL1cLphECPgj4epD7EA9TIIAAAggggAACCCCQr0C7du2k6uNlzuB169YV48ePN3IuraOYkRdQyZIlxcsvv2wkppz1pKeny8WLF/uyg6tWrSoWL15sNF63garm3Hm0bsuWLVbEOmzYMPnee++5Db3QdjVr1hSTJk0yEluzZs2k8yip7j/O46pbt241EpPuWBgPAZ0CHBQ6NRkLAQQQQAABBBBAwFqB2bNnyxdeeEF5faZfhj1p0iT56quvKsdx4QC33nqrmDt3rtHrgwkTJsjXXntNe2y5B3SKOb169RLt2rUzGqvbIFNSUuSyZcvcNs+znU3FOtViXO4AH3roIfHEE08YzaPOeHJisylfShuPzghoFjB6sGuOheEQQAABBBBAAAEEEMhXoE6dOtJ5CbfKH1suLL24aG7UqJEYPny40euDTp06yR9++EElRQX2dV7MvmLFCqMxhhrc6NGj5VtvvRVqt9+1r1evnnjssceMx922bVu5b98+pVhyOt9xxx1izpw5xmPy4pcJbcmXlkQxCAIaBYwf8BpjYSgEEEAAAQQQQAABBPIUGDVqlNy5c6eSTokSJURWVpYV588jRoyQ77zzjlI8F3a24Z07tWvXls4v/Hnx58YbbxQLFiywIn+hxNemTRu5f//+ULr8oW18fLzxO86WL18u58+frxRHTucrrrhCrFq1yppc6i4o25AvLYliEAQ0C1hz0GuOi+EQQAABBBBAAAEEEPivgI4LTBsKPLlTqiOm3OPZEJ/umHLiq169upg5c2Ygr310mNiQ2yZNmsgjR44ofyrZ+H6oBg0ayFOnTinHljOADfnSFgwDIaBRIJAf4hrjZygEEEAAAQQQQACBCBcYOHCg/Pjjj5WitLEAovtuJRsumnUUay5MdFDvvMqJQ4eJ6dzqvPuqa9euonv37lZdxyYkJMjt27crfcbYVkzWFgwDIaBRwKoDX2NcDIUAAggggAACCCCAQLaAagHApl9wy53S7t27y2+++UZLlq+66iqxfPlyo9cGM2bMkOvXr9cST84gFSpUEJmZmUbjUg1Idf+WKVNGrFmzxqhBq1at5MGDB1UpRJUqVURaWprRWPILQjVPOeOWK1dOvPDCC1bGqJxABkBAUYADQxGQ7ggggAACCCCAAAL2Cuh4AXbjxo3Fo48+at15c2Jioty0aZMWfBt+ze1vf/ub/Ne//qUlHmcQWwuPoQQ4ffp0uXHjxlC6/KHtn//8Z/H0008b3b+6ijum7yQrKBG6YjT9K6dKm43OCHgsYPSDzOPYGB4BBBBAAAEEEEAgygVULyqLFy8uNm/ebOU587Jly2RKSoqWDNvwWFb9+vXl6dOntcTjDNKvXz/Rpk0bK3PnNsj4+Hi5a9cut83zbNe6dWvRv39/Yw46HuF1ArOhyFpQInT8yqkzfrt27UR8fLyxfCltNjoj4LEAB4bHwAyPAAIIIIAAAgggYEZg/vz5cvny5UqT23r3VU5QqgW6nHFsuLNFVyxOTLfccot49tlnA3+to6OoZzq3OvIaExMjtm3bZnU+O3bsKP/9738rfd44nU3nSzkABkDAQwGrPwQ8jJuhEUAAAQQQQAABBCJcoEWLFvKXX35RitL2i0kdxQFbLpp1xVKkSBHx6quvRsR1jg4Tk3s4JSVFLlu2TOkYdDrXqlVLJCQkWJ3TwYMHyw8//FA5VpP5Ul48AyDgsYDVHwIex87wCCCAAAIIIIAAAhEsoHrxX6NGDZGUlGT1+bJqjE76L774YrFx40ajcS5YsEA+99xzWnZjXFycGDlypNF4tASi4QcIihYtKrZu3WrMom3btnLfvn3KHEEo6jz22GPyzTffVIo1Et7bpgRAZwQKETD2YUZmEEAAAQQQQAABBBDwSmDKlCnylVdeURo+CBfNOgpYt99+u3jmmWeMXheMGjVK7ty5UylfTmeb31kWanCLFi2SS5cuDbXb79pfe+21YsmSJcZyq2N/3nHHHWLOnDnGYnCbgGnTpsmsrCy3zfNsd8MNN4iFCxdaH6tSkHRGQEGAg0MBj64IIIAAAggggAACdgo0adJEHjlyJOzFBaUQoqNA0LRpUzF06FCj1wUtW7aUP//8c9j5yuloQyzKQfxngLFjx8odO3YoDVe3bl0xfvx4I7lduHChzMjIUFq/0zkIhWRnnToKWPXr1xdjxowxki/lRDEAAj4IcHD4gMwUCCCAAAIIIIAAAv4KqBZ27r//fpGYmGj9ubJqnLYUCHTEEYQXfYdyFLRr107+9NNPoXT5Q9s+ffqIDh06GNnHvXr1kl9++aXS+kuVKiU2bdpkZP2hLlxHASsSfjkzVDfaIxCKQCA+DEIJiLYIIIAAAggggAAC0S2g48XRQbnrQ0fhx4ZYdcQRlKKj26NTh4nJ3OpYf+3atcWECRMCcc06fvx4+cYbb7hNb57tTOZLaeF0RsAngUB8GPhkwTQIIIAAAggggAACESDQv39/+emnnypFEoQLyczMTJmcnKwUpw13La1YsULOmzdPKQ6ncxByFkqQOgpAJk2Cvv5QcuW0HTRokPzoo49C7fa79ibzpbRwOiPgkwAFLJ+gmQYBBBBAAAEEEEDAH4GHH35YnjlzJuzJypQpI9asWWP9eXJycrLMzMwMO06nY6VKlURGRobRWJ944gm5ZcsWpThs+CVFpQDy6KxaALrsssvESy+9ZCS3SUlJcu3atUokQftFvi5dusjvvvsu7JjLly8vVq9ebSRfYS+ajgj4LMAB4jM40yGAAAIIIIAAAgh4K6B64f/ggw+KKVOmWH+ePHr0aPnWW28pYf71r38VEydONBpr9+7d5TfffKMUR2xsrBg3bpzROJQCuKDzjBkz5Pr165WGrF69upg5c6YRkx49esivv/5aaf133nmnmD17tpH1h7PwRo0ayWPHjoXTNbvPfffdJ6ZPnx6YeMMOlI4IKAhwgCjg0RUBBBBAAAEEEEDAPgHVAlaXLl1Ejx49rD9Pbt++vdy7d69SAnr06CG6dOliNNY6derI8+fPK8URaY9e9evXT3722WdKJi1bthQDBw40ktvatWtLKaXS+rt37y66du1qZP3hLFz1c6dDhw6iT58+gYk3HCP6IKAqwAGiKkh/BBBAAAEEEEAAAWsEnnrqKblu3Tql9QSlGKJ6wewg2RCrahw2vMdLacPl0fmRRx6RJ0+eVBrWZG5Vc2rL3gwlAaoxm8xXKHHSFgGTAhSwTOozNwIIIIAAAggggIBWgWh6kbLqBbMtRQLVOKpWrSoWL14cUdc1qiamcxv09YfzoaQaMwWscNTpE20CEfVBH23JI14EEEAAAQQQQACB3ws0bdpUHj58OGyWIkWKiFdffdX6c+T09HS5ePHisON0OpYuXVps2LDBaKyzZ8+WL7zwglIcjRs3Fo8++qjROJQCyKOzajHE5D7WkdOrr75aLFu2LDA5VX1p/UUXXSReeeWVwMSre78zHgJuBThI3ErRDgEEEEAAAQQQQMB6AdUL/6BcOA8dOlS+//77Svm46667xKxZs4xeD0TTHXNuk5WamirT0tLcNs+zXZUqVURaWpqR3I4cOVK+/fbbSuuvWbOmmDRpkpH1h7Pwvn37ys8//zycrtl9qlWrJlJSUgITb9iB0hEBRQEOEkVAuiOAAAIIIIAAAgjYI6BawLKhqONGs169evLs2bNumubbpkWLFmLQoEFGrwfi4uLkiRMnlOKItEevxo0bJ//xj38omdSqVUskJCQYyW2k/LhAKAlQ/SGCBg0aiNGjRxvJVyhx0hYB0wIcJKYzwPwIIIAAAggggAAC2gRUC1h16tQRjz/+uPXnyKpxOuA2FH5U4yhatKjYunWr9fkKZYPrKAD16tVLdOrUyYiLjl8gtGFvhpIz1X3cv39/0bp1ayP5CiVO2iJgWoCDxHQGmB8BBBBAAAEEEEBAm4DqhWSjRo3E8OHDrT5HTkxMlJs2bVI2s6FIoJqvSHyBe9ALQKo5taW46vYAU33/VdDidetCOwS8ELD6y9mLgBkTAQQQQAABBBBAIDIFli5dKhctWqQUXMuWLcXAgQOtPkdu3LixPHr0qFKcMTExYtu2bUbj1PGup9jYWDFu3DijcSglIo/OQS8ABX39oeazZcuW8ueffw612+/a21BMVgqAzgj4JBBRH/Y+mTENAggggAACCCCAgIUCycnJMjMzU2llQShg6SgQmHzJd06CdLzrqW/fvqJ9+/YRdU2jmt9LLrlErF+/3piJ6vqd/RGkgo5qvBUqVBCZmZnG8qX0gUlnBHwW4EDxGZzpEEAAAQQQQAABBLwRmDNnjly9erXS4E2bNhVDhw619hx59OjR8q233lKK0elsw7u+2rVrJ3/66SelWIJU6HATqI7H0Uz/EIFqQSdIBSwdj/P+7//+r/j73/9u7WeOm31LGwT8EuBA8UuaeRBAAAEEEEAAAQQ8FdBx8W/7I2k63o/kJMHkS75zNkE0FTrcbvwBAwbITz75xG3zPNs1b95cDB482Mh1XmZmpkxOTlZaf5AKWPXr15enT59Wirdjx46id+/eRvKltHA6I2BAgAPFADpTIoAAAggggAACCOgXmDZtmszKylIauHr16mLmzJlWniPrKNDl4Nhw55JqAeuyyy4TL730kpW5CncTxsXFyRMnToTbPbufydxGUwFr5cqVcu7cuUq5Mp0v5cUzAAI+C0TUB77PdkyHAAIIIIAAAgggYJGAjgLPVVddJZYvX27lOfLDDz8sz5w5o0XcZJEjJwDVAlaNGjVEUlKSlbkKN0mqJqYLItFUwGrTpo3cv39/uKn+bz8bjkXlIBgAAZ8EIuoD3yczpkEAAQQQQAABBBCwUGDevHlyxYoVSiuz4df58gpgxowZcv369Uqx5XS24c4lHe8OCsIL90NNmGoBy/T+jaYClmqunL1RvHhxsXnzZq7JQz1QaB+1AhwsUZt6AkcAAQQQQAABBCJLYOnSpXLRokXKQdl4R0SdOnXk+fPnlWNzBrDhzqU+ffrIL774QikeG/OkElBaWppMTU1VGUJUqlRJZGRkGLvGi5YCVqtWreTBgweVcuV0vvnmm8W8efOM5Us5AAZAwGcBDhafwZkOAQQQQAABBBBAwDsBHXdFdOjQQfTp08ea8+SBAwfKjz/+WBtaq1atxIABA4zGV69ePXn27FmlmCKtgPX444/L119/XcmkZs2aYtKkSUZzq+MY7N+/v2jdurXROPJLxOLFi2V6erpSnnI6x8XFiZEjR1oZp5YAGQQBzQIcLJpBGQ4BBBBAAAEEEEDAnICOi+fKlSuL9PR0a86TdcSUOyM2FH5UYzL9qJwXO7xTp07yhx9+UBq6e/fuomvXrkb3rmpuHYC6deuK8ePHG40jv0RE2rvolDYcnRHwWcDKDwWfDZgOAQQQQAABBBBAIEIEdFw8OxQ2FHmcdei8WM5JsQ2xqebJtiKjjsOndu3aUkqpNFQk5NYBKF++vFi9erV116q674a0IV9KG47OCPgsYN2Hgs/xMx0CCCCAAAIIIIBABAnoKAI4HLVq1RIJCQlGz5U7d+4sv//+e63ZKVq0qNi6davRuHS8bN+G/GhNzP+359SqV5YUXnXEYVMROSfPy5YtkykpKVrTTgFLKyeDRYGA0S+vKPAlRAQQQAABBBBAAAEfBXQVfUw/ojZs2DD53nvvaZe77rrrRGpqqtFrgOHDh8t3331XKbaePXuKzp07G41DKYA8OqsWfi6++GKxceNG4yYNGjSQp06dUuZp1qyZGDJkiPF4cgLRVRzPGa9ixYpi5cqV1sSnnDAGQMAHAQ4YH5CZAgEEEEAAAQQQQMAfgSeffFJu2LBBy2Q33XSTmD9/vu/nyxMmTJCvvfaalhguHCQ2NlaMGzfO95hyr6NZs2by0KFDSvFF2p0rs2bNki+++KKSyR133CHmzJljNLdOAH379pWff/65UixO55IlS4qXX37ZeDzOWho3biyPHj2qHFPuAR544AExbdo0K+LTGhiDIeChAAeMh7gMjQACCCCAAAIIIOC/gOqdLLlX3KJFCzFo0CDfzplHjBgh33nnHc/Q+vbtK9q3b+9bPHkFoiM/kVbAGjRokPzoo4+U8t60aVMxdOhQo7l1Apg2bZrMyspSiiWnc/v27Z2CmNGY2rdvL/fu3aslntyDdO7cWfTs2dNobNqDYkAEPBbggPEYmOERQAABBBBAAAEE/BXQUSDJvWK/iiW9evWSX375padYfsVSUBCq+SldurTYsGFDRF3HNGzYUB4/flwp9zbkNicA1RznjFOsWDGxZcsWY7nW9UhyXom1KV9KG4/OCPgoYOzDwMcYmQoBBBBAAAEEEEAgigR69+4td+/erTVir+8E0fXeoMKCNn3RrONF2LY8KleYdSh/r6PgYzq3uePVEU/OeNWqVRMpKSm+X7e2atVKHjx4MJQ0htTWpnyFtHAaI2BQwPcPAoOxMjUCCCCAAAIIIIBAFAgsX75czp8/X3ukt912m0hOTtZ6/tynTx/5xRdfaF9rXgOWKVNGrFmzRuv6Q134xIkT5bZt20Lt9rv2tr3cWymY/3RWLfiY/tGBCw3atm0r9+3bp4Mme4y//OUvYvLkyb7t3bi4OHnixAlt679woBIlSoisrCzf4vEsEAZGwGcBDhqfwZkOAQQQQAABBBBAwHuBunXryt9++82TiR588EExZcoUpfNoL+4SKyzYe+65R8yYMUNp3YXNUdjfd+nSRX733XeFNSvw7yPtzpWMjAy5cOFCJZM//elP4rnnnjOa29wBJCcny8zMTKWYLux8//33i8TERE9jnDp1qty8ebPWdec12M033yzmzZvnaSyeB8EECBgQ4KAxgM6UCCCAAAIIIIAAAt4KTJkyRb7yyiueTuLc0XT33XeLG264odAXo8+fPz/7Jd2fffaZkFJ6uq78Bm/btq3429/+ZvT8v3bt2lI1/kgrYCUkJMjt27cr7Qm/71Bys1jVu8rymuOaa64RS5cu9WQPe/FLg/k5NWrUSAwfPtyTONzkhjYIBFWAgyaomWPdCCCAAAIIIIAAAgUK6CiW2EJctGhRoXpHmQ2FH9Wihm2PyunYHzruSuvatavo3r27Vdd2Xt1l6OyBWrVqiQkTJijH67yT7cUXXxRevusqrz1iw7GoY+8yBgJ+Cygf9H4vmPkQQAABBBBAAAEEEHAjMG3aNJmVleWmqdVtmjdv7ry7SvnOLRsumlULWLY9Kqdj4+gotNqQ27wsVPNdmO8tt9wiHnroIdGxY8eQrmuHDRsmP/zwQ+WicGHry+/vbc1XuPHQDwG/BEI60P1aFPMggAACCCCAAAIIIKBDoFGjRvLYsWM6hjIyxr333iuefPLJGNVCQLFixcSWLVuMnvsnJSXJtWvXKjna+KicUkBCOHcTKT9TamtBpEOHDvLHH39UJXLVv0iRIqJSpUqibAIzP/sAABfOSURBVNmyonTp0qJUqVLi5MmTwjn+f/nlF+Gs4/z5867G8rqRrfnyOm7GR0BVwOiXmOri6Y8AAggggAACCCCAQGECOgoEhc3hxd9XrVpVLF68OEbHrypef/31YtGiRUbP/fv37y8//fRTJSobH5VTCkhDAcsp1GzatMlobgsyCOrxl1dMzuOLqu9wu/LKK8WKFSuszZfqfqY/Al4KcOB4qcvYCCCAAAIIIIAAAsYF/PplMZ2BXnfddSI1NTX7XF3HS77r168vxowZY/Tc/5FHHpHOHTEqfyLtzpU5c+bI1atXq5CI2267TSQnJxvNbUEBDB06VL7//vtKMdrS+ZFHHnGKhUrL0fErpkoLoDMCARaw9oMuwKYsHQEEEEAAAQQQQMAyAR13//gVkvOrhgsXLvzveXrbtm3lvn37lKbv16+faNOmjdFzfx134kRaAWvIkCHygw8+UMpt48aNxaOPPmo0t4UF0KBBA3nq1KnCmln993feeaeYPXu28uO8Xbp0ET169LA6X1YngsVFtQAHTlSnn+ARQAABBBBAAIHoEejevbv85ptvrA44551XuRcZKYUf1ThKliwpXn755Yi6fmncuLE8evSo0p4MSlFPNf9KSIqdc348YOXKlXLu3LlKowUlX0pB0hkBjwQi6gvAIyOGRQABBBBAAAEEEIgQAZvvxOrQoYPo06fPH87PdVz4m75oXrRokVy6dKnSLrr11lvF3LlzI+r6JRJy6zap8+bNkytWrHDb3Jp2V1xxhVi1alX2vtPxy6amj0VrYFkIAmEIRNQXQBjx0wUBBBBAAAEEEEAgygQSExOl6ntsdJLlvkC+cNzFixfL9PR0penKly8vVq9ebfS8f8yYMfKf//ynUhyNGjUSw4cPNxqHUgB5dI6mApYT/pQpU+Qrr7yim9Gz8a666iqxfPny/+653r17y927d4c9XyTeRRg2Bh0RCEMgor4AwoifLggggAACCCCAAAJRKtC0aVN5+PBhY9EXKVJENGnSRAwZMiTfc/IRI0bId955R2mN999/v0hMTDR63t+6dWt54MABpTgi7c6V5557Ti5YsEDJJIi/aJeUlCTXrl2rFLcfnfO64+/hhx+WZ86cCXt621+4H3ZgdETAJwGjX2Q+xcg0CCCAAAIIIIAAAgjkKTB79mz50ksviXPnzvkq5PaXyJo0aSKPHDmitDYbXhodbXcauUnY5MmT5datW900zbeN232kNIkHnVesWJFdvDt//rwHo6sP2apVKzFgwADtj/M6Bethw4ZxDa6eIkaIUgEOnihNPGEjgAACCCCAAAII/P8CzzzzTPZjhcePH/eMpUSJEqJ27dpi9OjRrs/BI6XwEylx6Nwc3bp1k99++63SkDYUJ1UCaNeunfzpp59UhtDa98JHBi8cXHUfR9pdhFrxGQwBFwKuvzxdjEUTBBBAAAEEEEAAAQQCLzBhwoTsx/ZOnDihHEuxYsXEnXfeKZ5++umwzrtVL5idAExfNOv45baKFSuKlStXhmWonESPBqhTp45UvQPJdG510Dgvd3/hhReEyqN5qusoXbq0aNeunejcuXO+eyw1NVWmpaUpTRUJ+VICoDMCigIR9SWgaEF3BBBAAAEEEEAAAQT+IDB9+nT5ww8/iB9//FH88ssv+T725BSrnEJLlSpVRLVq1USPHj2UzrV1vCuocuXKIj09XWkdqlti6tSpcvPmzUrDPPDAA84vwBmNQymAPDpHQnFSp4mz3527IP0sZJUpU0Y0a9ZMdOvWrdC9NX78ePnGG28ohUwBS4mPzgiIQg9UjBBAAAEEEEAAAQQQQMB/gR49esivv/5aaeKmTZuKoUOHGj3n79mzp/zqq6+U4ujUqZPo1auX0TiUAqCza4HMzMzsgqfKr/0VNJlTaL7vvvvE1KlT2U+us0JDBOwQ4KC1Iw+sAgEEEEAAAQQQQACB3wlwhw4bAgEhJk6cKHft2iX27t0bFkfRokVF1apVxe233y4GDx7M9W9YinRCwA4BDmA78sAqEEAAAQQQQAABBBDQWsByXhqflZXF+T77KuIEnPeqOb/OefLkyex31TnvEitZsqQoVapU9v/dPBIYcSgEhEAUCPCFFgVJJkQEEEAAAQQQQACBYAn069dPfvbZZ0qLfvDBB8WUKVM431dSpDMCCCCAgC0CfKHZkgnWgQACCCCAAAIIIIDAfwR4fJCtgAACCCCAwO8FKGCxIxBAAAEEEEAAAQQQsEjA+dXDjRs3Kq3o0ksvFevWreNcX0mRzggggAACNgnwpWZTNlgLAggggAACCCCAgCuBwYMHS1cNC2g0a9YsK8+FY2Nj5blz55TCa9GihRg0aJCV8SkFRmcEEEAAgagV4EstalNP4AgggAACCCCAQHAFIvURu8mTJ8utW7cqJ2b79u2c5ysrMgACCCCAgE0CfLHZlA3WggACCCCAAAIIIOBKIFILWDriuvvuu8VTTz3Feb6rnUQjBBBAAIGgCPDFFpRMsU4EEEAAAQQQQACB/wroKPQ0atRIDB8+3Jrz4datW8sDBw4oZ5m7r5QJGQABBBBAwEIBa76wLbRhSQgggAACCCCAAAKWCugoYJUpU0asWbPGivPh4cOHy3fffVdZu0aNGiIpKcmKmJSDYQAEEEAAAQRyCfDlxnZAAAEEEEAAAQQQCJyAjgKWE7QNdyslJibKTZs2KecgJiZGbNu2jfN7ZUkGQAABBBCwUYAvOBuzwpoQQAABBBBAAAEEChSoX7++PH36tLJSpUqVREZGhrFzYl0vbXcgGjZsKEaMGGEsFuVkMAACCCCAAAIFCPAFx/ZAAAEEEEAAAQQQCJzAgAED5CeffKJl3XFxcWLkyJG+nxf3799ffvrpp1piKFu2rHjxxRd9j0HL4hkEAQQQQAABFwJ8yblAogkCCCCAAAIIIICAXQILFy6UGRkZ2hbVunVr0b9/f9/OjRs1aiSPHTumbf02PAqpLRgGQgABBBBAIA8B376k0UcAAQQQQAABBBBAQKeArvdg5azJjxeg9+rVS3755Zc6GUTTpk3F0KFDOa/XqspgCCCAAAK2CfBFZ1tGWA8CCCCAAAIIIICAK4EOHTrIH3/80VVbt42KFCkiYmNjxdixY7WdJzt3i2VlZYkDBw64XYbrdjfffLOYN2+etrW6npiGCCCAAAII+CzAl53P4EyHAAIIIIAAAgggoE9A911YuVdWpkwZ4dyVVa1aNdGhQwfX581LlizJvsvKeUfXoUOH9AV7wUgVK1YUK1eudL0uzxbCwAgggAACCPggwBeeD8hMgQACCCCAAAIIIOCNQMuWLeXPP//szeAWj3r55ZeLtWvXci5vcY5YGgIIIICAXgG+9PR6MhoCCCCAAAIIIICAzwJe3oXlcyiupqN45YqJRggggAACESZAASvCEko4CCCAAAIIIIBAtAmMHTtW7tixIyrCvuKKK8SqVas4h4+KbBMkAggggEBuAb782A8IIIAAAggggAACgRfw4oXutqHcdNNNYv78+Zy/25YY1oMAAggg4IsAX4C+MDMJAggggAACCCCAgNcCkfw+rIYNG4oRI0Zw7u71JmJ8BBBAAAFrBfgStDY1LAwBBBBAAAEEEEAgVIE2bdrI/fv3h9rN2va878ra1LAwBBBAAAGfBShg+QzOdAgggAACCCCAAALeCgwcOFB+/PHH3k7iw+gNGjQQo0eP5nzdB2umQAABBBCwX4AvRPtzxAoRQAABBBBAAAEEQhRIS0uTGRkZ4uzZsyH2NN+8Ro0aIikpifN086lgBQgggAACFgnwxWhRMlgKAggggAACCCCAgF6BcePGyX/84x96B/VotPvuu09Mnz6d83OPfBkWAQQQQCDYAnxBBjt/rB4BBBBAAAEEEEDAhUBCQoJ8/fXXxfnz51209q9J+fLlRZ06dUT//v05L/ePnZkQQAABBAIowBdlAJPGkhFAAAEEEEAAAQTCE8jIyJBbtmwR3377bXgDaOhVoUIF8dBDD4nBgwdzLq7BkyEQQAABBKJDgC/N6MgzUSKAAAIIIIAAAgjkIfDYY4/Jzz77TPz666+e+BQpUkRcffXV4tZbbxVjxozh3NsTZQZFAAEEEIgGAb5EoyHLxIgAAggggAACCCDgSuD555+XP/74o9i7d684dOiQOHz4sDh27Jg4fvz47/o7halSpUoJ5/+XXHKJKFu2rChXrlz2f85jgV27duU825U4jRBAAAEEEHAnwBerOydaIYAAAggggAACCCCAAAIIIIAAAggYEqCAZQieaRFAAAEEEEAAAQQQQAABBBBAAAEE3AlQwHLnRCsEEEAAAQQQQAABBBBAAAEEEEAAAUMCFLAMwTMtAggggAACCCCAAAIIIIAAAggggIA7AQpY7pxohQACCCCAAAIIIIAAAggggAACCCBgSIACliF4pkUAAQQQQAABBBBAAAEEEEAAAQQQcCdAAcudE60QQAABBBBAAAEEEEAAAQQQQAABBAwJUMAyBM+0CCCAAAIIIIAAAggggAACCCCAAALuBChguXOiFQIIIIAAAggggAACCCCAAAIIIICAIQEKWIbgmRYBBBBAAAEEEEAAAQQQQAABBBBAwJ0ABSx3TrRCAAEEEEAAAQQQQAABBBBAAAEEEDAkQAHLEDzTIoAAAggggAACCCCAAAIIIIAAAgi4E6CA5c6JVggggAACCCCAAAIIIIAAAggggAAChgQoYBmCZ1oEEEAAAQQQQAABBBBAAAEEEEAAAXcCFLDcOdEKAQQQQAABBBBAAAEEEEAAAQQQQMCQAAUsQ/BMiwACCCCAAAIIIIAAAggggAACCCDgToACljsnWiGAAAIIIIAAAggggAACCCCAAAIIGBKggGUInmkRQAABBBBAAAEEEEAAAQQQQAABBNwJUMBy50QrBBBAAAEEEEAAAQQQQAABBBBAAAFDAhSwDMEzLQIIIIAAAggggAACCCCAAAIIIICAOwEKWO6caIUAAggggAACCCCAAAIIIIAAAgggYEiAApYheKZFAAEEEEAAAQQQQAABBBBAAAEEEHAnQAHLnROtEEAAAQQQQAABBBBAAAEEEEAAAQQMCVDAMgTPtAgggAACCCCAAAIIIIAAAggggAAC7gQoYLlzohUCCCCAAAIIIIAAAggggAACCCCAgCEBCliG4JkWAQQQQAABBBBAAAEEEEAAAQQQQMCdAAUsd060QgABBBBAAAEEEEAAAQQQQAABBBAwJEAByxA80yKAAAIIIIAAAggggAACCCCAAAIIuBOggOXOiVYIIIAAAggggAACCCCAAAIIIIAAAoYEKGAZgmdaBBBAAAEEEEAAAQQQQAABBBBAAAF3AhSw3DnRCgEEEEAAAQQQQAABBBBAAAEEEEDAkAAFLEPwTIsAAggggAACCCCAAAIIIIAAAggg4E6AApY7J1ohgAACCCCAAAIIIIAAAggggAACCBgSoIBlCJ5pEUAAAQQQQAABBBBAAAEEEEAAAQTcCVDAcudEKwQQQAABBBBAAAEEEEAAAQQQQAABQwIUsAzBMy0CCCCAAAIIIIAAAggggAACCCCAgDsBCljunGiFAAIIIIAAAggggAACCCCAAAIIIGBIgAKWIXimRQABBBBAAAEEEEAAAQQQQAABBBBwJ0ABy50TrRBAAAEEEEAAAQQQQAABBBBAAAEEDAlQwDIEz7QIIIAAAggggAACCCCAAAIIIIAAAu4EKGC5c6IVAggggAACCCCAAAIIIIAAAggggIAhAQpYhuCZFgEEEEAAAQQQQAABBBBAAAEEEEDAnQAFLHdOtEIAAQQQQAABBBBAAAEEEEAAAQQQMCRAAcsQPNMigAACCCCAAAIIIIAAAggggAACCLgToIDlzolWCCCAAAIIIIAAAggggAACCCCAAAKGBChgGYJnWgQQQAABBBBAAAEEEEAAAQQQQAABdwIUsNw50QoBBBBAAAEEEEAAAQQQQAABBBBAwJAABSxD8EyLAAIIIIAAAggggAACCCCAAAIIIOBOgAKWOydaIYAAAggggAACCCCAAAIIIIAAAggYEqCAZQieaRFAAAEEEEAAAQQQQAABBBBAAAEE3AlQwHLnRCsEEEAAAQQQQAABBBBAAAEEEEAAAUMCFLAMwTMtAggggAACCCCAAAIIIIAAAggggIA7AQpY7pxohQACCCCAAAIIIIAAAggggAACCCBgSIACliF4pkUAAQQQQAABBBBAAAEEEEAAAQQQcCdAAcudE60QQAABBBBAAAEEEEAAAQQQQAABBAwJUMAyBM+0CCCAAAIIIIAAAggggAACCCCAAALuBChguXOiFQIIIIAAAggggAACCCCAAAIIIICAIQEKWIbgmRYBBBBAAAEEEEAAAQQQQAABBBBAwJ0ABSx3TrRCAAEEEEAAAQQQQAABBBBAAAEEEDAkQAHLEDzTIoAAAggggAACCCCAAAIIIIAAAgi4E6CA5c6JVggggAACCCCAAAIIIIAAAggggAAChgQoYBmCZ1oEEEAAAQQQQAABBBBAAAEEEEAAAXcCFLDcOdEKAQQQQAABBBBAAAEEEEAAAQQQQMCQAAUsQ/BMiwACCCCAAAIIIIAAAggggAACCCDgToACljsnWiGAAAIIIIAAAggggAACCCCAAAIIGBKggGUInmkRQAABBBBAAAEEEEAAAQQQQAABBNwJUMBy50QrBBBAAAEEEEAAAQQQQAABBBBAAAFDAhSwDMEzLQIIIIAAAggggAACCCCAAAIIIICAOwEKWO6caIUAAggggAACCCCAAAIIIIAAAgggYEiAApYheKZFAAEEEEAAAQQQQAABBBBAAAEEEHAnQAHLnROtEEAAAQQQQAABBBBAAAEEEEAAAQQMCVDAMgTPtAgggAACCCCAAAIIIIAAAggggAAC7gQoYLlzohUCCCCAAAIIIIAAAggggAACCCCAgCEBCliG4JkWAQQQQAABBBBAAAEEEEAAAQQQQMCdAAUsd060QgABBBBAAAEEEEAAAQQQQAABBBAwJEAByxA80yKAAAIIIIAAAggggAACCCCAAAIIuBOggOXOiVYIIIAAAggggAACCCCAAAIIIIAAAoYEKGAZgmdaBBBAAAEEEEAAAQQQQAABBBBAAAF3AhSw3DnRCgEEEEAAAQQQQAABBBBAAAEEEEDAkAAFLEPwTIsAAggggAACCCCAAAIIIIAAAggg4E6AApY7J1ohgAACCCCAAAIIIIAAAggggAACCBgSoIBlCJ5pEUAAAQQQQAABBBBAAAEEEEAAAQTcCVDAcudEKwQQQAABBBBAAAEEEEAAAQQQQAABQwIUsAzBMy0CCCCAAAIIIIAAAggggAACCCCAgDsBCljunGiFAAIIIIAAAggggAACCCCAAAIIIGBIgAKWIXimRQABBBBAAAEEEEAAAQQQQAABBBBwJ0ABy50TrRBAAAEEEEAAAQQQQAABBBBAAAEEDAlQwDIEz7QIIIAAAggggAACCCCAAAIIIIAAAu4EKGC5c6IVAggggAACCCCAAAIIIIAAAggggIAhAQpYhuCZFgEEEEAAAQQQQAABBBBAAAEEEEDAnQAFLHdOtEIAAQQQQAABBBBAAAEEEEAAAQQQMCRAAcsQPNMigAACCCCAAAIIIIAAAggggAACCLgToIDlzolWCCCAAAIIIIAAAggggAACCCCAAAKGBChgGYJnWgQQQAABBBBAAAEEEEAAAQQQQAABdwIUsNw50QoBBBBAAAEEEEAAAQQQQAABBBBAwJAABSxD8EyLAAIIIIAAAggggAACCCCAAAIIIOBOgAKWOydaIYAAAggggAACCCCAAAIIIIAAAggYEqCAZQieaRFAAAEEEEAAAQQQQAABBBBAAAEE3AlQwHLnRCsEEEAAAQQQQAABBBBAAAEEEEAAAUMCFLAMwTMtAggggAACCCCAAAIIIIAAAggggIA7AQpY7pxohQACCCCAAAIIIIAAAggggAACCCBgSIACliF4pkUAAQQQQAABBBBAAAEEEEAAAQQQcCdAAcudE60QQAABBBBAAAEEEEAAAQQQQAABBAwJUMAyBM+0CCCAAAIIIIAAAggggAACCCCAAALuBChguXOiFQIIIIAAAggggAACCCCAAAIIIICAIYH/FxqmtjgN/Nu3AAAAAElFTkSuQmCC";

  // src/core/ui/actions.js
  function installActionDelegation(handlers, root = document) {
    const invoke = (event, attr) => {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;
      const el = target.closest("[" + attr + "]");
      if (!el || !root.contains(el)) return;
      const action = el.getAttribute(attr);
      if (!action) return;
      const handler = handlers[event.type + ":" + action] || handlers[action];
      if (typeof handler === "function") handler(el, event);
    };
    root.addEventListener("click", (e) => invoke(e, "data-action"));
    root.addEventListener("change", (e) => invoke(e, "data-change"));
    root.addEventListener("keydown", (e) => invoke(e, "data-keydown"));
  }

  // src/core/platform/persistence.js
  function createPersistence(deps) {
    const {
      getStorage,
      getStorageKey,
      getMode,
      getState: getState2,
      setState: setState2,
      getRuntime,
      applyRuntime,
      seedInitialState: seedInitialState2,
      defaultState: defaultState3,
      adoptState: adoptState3,
      markCorrupted,
      isCorrupted,
      dbGet: dbGet2,
      dbPut: dbPut2,
      setDbStatus,
      callSaveState,
      warn = (...args) => console.warn(...args)
    } = deps;
    let saveTimer = null;
    function rawStorage() {
      const storage = getStorage();
      if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
        throw new TypeError("localStorage indisponibil");
      }
      return storage;
    }
    function readRaw(key) {
      return rawStorage().getItem(key);
    }
    function writeRaw(key, value) {
      rawStorage().setItem(key, value);
    }
    function loadState2() {
      try {
        const raw = readRaw(getStorageKey());
        if (!raw) return seedInitialState2();
        const s = JSON.parse(raw);
        if (s && s.employees && Array.isArray(s.employees)) {
          adoptState3(s);
          return s;
        }
        throw new Error("shape invalid: missing employees[]");
      } catch (e) {
        warn("loadState: date corupte în localStorage, pornesc de la zero.", e);
        try {
          const raw = readRaw(getStorageKey());
          if (raw) writeRaw(getStorageKey() + "_corrupt_backup", raw);
        } catch (e2) {
        }
        markCorrupted();
      }
      return defaultState3();
    }
    async function initStateFromDB2() {
      try {
        const raw = readRaw(getStorageKey());
        if (raw && !isCorrupted()) return false;
        const saved = await dbGet2(getMode().dbKey);
        if (saved && saved.employees && Array.isArray(saved.employees)) {
          adoptState3(saved);
          setState2(saved);
          applyRuntime(saved);
          return true;
        }
      } catch (e) {
        warn("IndexedDB load failed, using localStorage:", e);
      }
      return false;
    }
    async function saveState3() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      try {
        const mode = getMode();
        const state3 = getState2();
        const rt = getRuntime();
        if (mode.stateModule) state3.module = mode.stateModule;
        state3.preservedCOCM = rt.genCOCM;
        state3.genDay = rt.genDay;
        state3.genStats = rt.genStats;
        state3.genYear = rt.genYear;
        state3.genMonth = rt.genMonth;
        state3.genDim = rt.genDim;
        writeRaw(getStorageKey(), JSON.stringify(state3));
        await dbPut2(mode.dbKey, state3);
        setDbStatus("💾 IndexedDB: salvat " + (/* @__PURE__ */ new Date()).toLocaleTimeString("ro"));
      } catch (e) {
        warn("IndexedDB save failed:", e);
        setDbStatus("💾 IndexedDB: eroare salvare");
      }
    }
    function saveStateSoon2() {
      if (saveTimer) return;
      saveTimer = setTimeout(() => {
        saveTimer = null;
        callSaveState();
      }, 300);
    }
    function flushSave2() {
      if (!saveTimer) return;
      clearTimeout(saveTimer);
      saveTimer = null;
      callSaveState();
    }
    return {
      loadState: loadState2,
      initStateFromDB: initStateFromDB2,
      saveState: saveState3,
      saveStateSoon: saveStateSoon2,
      flushSave: flushSave2,
      getSaveTimer: () => saveTimer,
      setSaveTimer: (v) => {
        saveTimer = v;
      }
    };
  }

  // src/core/ui/theme.js
  var THEME_KEY = "graficTura_theme";
  var DEFAULT_THEME = "classic-light";
  var PREFERS_DARK_QUERY = "(prefers-color-scheme: dark)";
  var SELECT_ATTRIBUTE = "[data-theme-select]";
  var activeTheme = null;
  var printState = null;
  var COLLECTION_DEFINITIONS = [
    {
      id: "classic",
      label: "Clasic",
      light: "classic-light",
      lightLabel: "Clasic Luminos",
      dark: "classic-dark",
      darkLabel: "Clasic Întunecat",
      auto: "classic-auto",
      autoLabel: "Automat (Clasic)"
    },
    {
      id: "nord",
      label: "Nord",
      light: "nord-light",
      lightLabel: "Nord Luminos",
      dark: "nord-dark",
      darkLabel: "Nord Întunecat",
      auto: "nord-auto",
      autoLabel: "Automat (Nord)"
    },
    {
      id: "catppuccin",
      label: "Catppuccin",
      light: "catppuccin-latte",
      lightLabel: "Catppuccin Latte",
      dark: "catppuccin-mocha",
      darkLabel: "Catppuccin Mocha",
      auto: "catppuccin-auto",
      autoLabel: "Automat (Catppuccin)"
    },
    {
      id: "gruvbox",
      label: "Gruvbox",
      light: "gruvbox-light",
      lightLabel: "Gruvbox Luminos",
      dark: "gruvbox-dark",
      darkLabel: "Gruvbox Întunecat",
      auto: "gruvbox-auto",
      autoLabel: "Automat (Gruvbox)"
    },
    {
      id: "solarized",
      label: "Solarized",
      light: "solarized-light",
      lightLabel: "Solarized Luminos",
      dark: "solarized-dark",
      darkLabel: "Solarized Întunecat",
      auto: "solarized-auto",
      autoLabel: "Automat (Solarized)"
    },
    {
      id: "unifi",
      label: "UniFi",
      light: "unifi-light",
      lightLabel: "UniFi Luminos",
      dark: "unifi-dark",
      darkLabel: "UniFi Întunecat",
      auto: "unifi-auto",
      autoLabel: "Automat (UniFi)"
    }
  ];
  var THEME_COLLECTIONS = Object.freeze(COLLECTION_DEFINITIONS.map((c) => Object.freeze({
    id: c.id,
    label: c.label,
    light: c.light,
    dark: c.dark,
    auto: c.auto
  })));
  var THEME_LABELS = Object.freeze(COLLECTION_DEFINITIONS.reduce((acc, c) => {
    acc[c.light] = c.lightLabel;
    acc[c.dark] = c.darkLabel;
    acc[c.auto] = c.autoLabel;
    return acc;
  }, {}));
  var THEME_VARIANTS = Object.freeze(THEME_COLLECTIONS.flatMap((c) => [c.light, c.dark]));
  var THEME_AUTO_PREFERENCES = Object.freeze(THEME_COLLECTIONS.map((c) => c.auto));
  var THEME_PREFERENCES = Object.freeze(THEME_COLLECTIONS.flatMap((c) => [c.light, c.dark, c.auto]));
  var THEME_REGISTRY = Object.freeze(COLLECTION_DEFINITIONS.reduce((acc, c) => {
    const pair = Object.freeze({ light: c.light, dark: c.dark });
    const entries = [
      [c.light, "light", c.lightLabel],
      [c.dark, "dark", c.darkLabel],
      [c.auto, "auto", c.autoLabel]
    ];
    for (const [id, kind, label] of entries) {
      acc[id] = Object.freeze({
        id,
        label,
        collection: c.id,
        collectionLabel: c.label,
        kind,
        auto: kind === "auto",
        pair
      });
    }
    return acc;
  }, {}));
  var hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  function isThemePreference(value) {
    return typeof value === "string" && hasOwn(THEME_LABELS, value);
  }
  function normalizeThemePreference(value) {
    return isThemePreference(value) ? value : DEFAULT_THEME;
  }
  function isAutoPreference(value) {
    return isThemePreference(value) && THEME_REGISTRY[value].auto === true;
  }
  function parseThemePreference(raw) {
    if (raw === null || raw === void 0) return DEFAULT_THEME;
    let saved;
    try {
      saved = JSON.parse(String(raw));
    } catch (e) {
      return DEFAULT_THEME;
    }
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return DEFAULT_THEME;
    return normalizeThemePreference(saved.preference);
  }
  function serializeThemePreference(preference) {
    const pref = normalizeThemePreference(preference);
    const entry = THEME_REGISTRY[pref];
    const payload = entry.auto ? { preference: pref, pair: { light: entry.pair.light, dark: entry.pair.dark } } : { preference: pref };
    return JSON.stringify(payload);
  }
  function getGlobalWindow() {
    try {
      return typeof globalThis.window !== "undefined" && globalThis.window ? globalThis.window : null;
    } catch (e) {
      return null;
    }
  }
  function getGlobalDocument() {
    try {
      return typeof globalThis.document !== "undefined" && globalThis.document ? globalThis.document : null;
    } catch (e) {
      return null;
    }
  }
  function resolveWindow(options = {}) {
    if (options && hasOwn(options, "window") && options.window !== void 0) return options.window || null;
    return getGlobalWindow();
  }
  function resolveDocument(options = {}) {
    if (options && hasOwn(options, "document") && options.document !== void 0) return options.document || null;
    return getGlobalDocument();
  }
  function resolveMediaSource(options = {}) {
    if (options && hasOwn(options, "window") && options.window !== void 0) return options.window || null;
    const win = getGlobalWindow();
    if (win) return win;
    return typeof globalThis !== "undefined" ? globalThis : null;
  }
  function prefersDark(options = {}) {
    if (options && typeof options.dark === "boolean") return options.dark;
    const source = resolveMediaSource(options);
    if (source && typeof source.matchMedia === "function") {
      try {
        const media = source.matchMedia(PREFERS_DARK_QUERY);
        return !!(media && media.matches);
      } catch (e) {
      }
    }
    return false;
  }
  function resolveTheme(preference, options = {}) {
    const opts = options || {};
    const pref = normalizeThemePreference(preference);
    const entry = THEME_REGISTRY[pref];
    if (!entry.auto) return pref;
    return prefersDark(opts) ? entry.pair.dark : entry.pair.light;
  }
  var defaultStorageAdapter = createStorage();
  function resolveStorage(options = {}) {
    if (options && hasOwn(options, "localStorage") && options.localStorage !== void 0) {
      return createStorage({ localStorage: options.localStorage });
    }
    return defaultStorageAdapter;
  }
  function writeThemePreference(preference, options = {}) {
    return resolveStorage(options).safeSetItem(THEME_KEY, serializeThemePreference(preference));
  }
  function getThemePreference(options = {}) {
    const raw = resolveStorage(options || {}).safeGetItem(THEME_KEY);
    return parseThemePreference(raw);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }
  var THEME_SELECT_HTML = THEME_COLLECTIONS.map((collection) => '<optgroup label="' + escapeHtml(collection.label) + '"><option value="' + escapeHtml(collection.light) + '">' + escapeHtml(THEME_LABELS[collection.light]) + '</option><option value="' + escapeHtml(collection.dark) + '">' + escapeHtml(THEME_LABELS[collection.dark]) + '</option><option value="' + escapeHtml(collection.auto) + '">' + escapeHtml(THEME_LABELS[collection.auto]) + "</option></optgroup>").join("");
  function queryThemeSelects(doc) {
    if (!doc || typeof doc.querySelectorAll !== "function") return [];
    try {
      const list = doc.querySelectorAll(SELECT_ATTRIBUTE);
      return list ? Array.from(list) : [];
    } catch (e) {
      return [];
    }
  }
  function populateThemeSelect(select, preference) {
    if (!select || typeof select !== "object") return;
    const pref = normalizeThemePreference(preference);
    try {
      select.innerHTML = THEME_SELECT_HTML;
    } catch (e) {
    }
    try {
      select.value = pref;
    } catch (e) {
    }
  }
  function populateAllThemeSelects(preference, doc) {
    for (const select of queryThemeSelects(doc)) populateThemeSelect(select, preference);
  }
  function syncThemeSelects(preference, doc) {
    for (const select of queryThemeSelects(doc)) {
      try {
        select.value = preference;
      } catch (e) {
      }
    }
  }
  function applyTheme(preference, options = {}) {
    const opts = options || {};
    const pref = normalizeThemePreference(preference);
    const doc = resolveDocument(opts);
    const theme = resolveTheme(pref, opts);
    const root = doc && doc.documentElement;
    if (root && typeof root.setAttribute === "function") {
      try {
        root.setAttribute("data-theme", theme);
      } catch (e) {
      }
    }
    if (opts.persist) writeThemePreference(pref, opts);
    syncThemeSelects(pref, doc);
    if (activeTheme && activeTheme.doc === doc) activeTheme.preference = pref;
    return theme;
  }
  function enterPrintTheme(options = {}) {
    if (printState) return;
    const doc = resolveDocument(options || {});
    const root = doc && doc.documentElement;
    if (!root || typeof root.setAttribute !== "function") return;
    let current = null;
    if (typeof root.getAttribute === "function") {
      try {
        current = root.getAttribute("data-theme");
      } catch (e) {
        current = null;
      }
    }
    printState = { document: doc, value: current == null ? null : String(current) };
    try {
      root.setAttribute("data-theme", DEFAULT_THEME);
    } catch (e) {
    }
  }
  function exitPrintTheme(options = {}) {
    if (!printState) return;
    const state3 = printState;
    printState = null;
    const opts = options || {};
    const explicitDoc = hasOwn(opts, "document") ? opts.document : null;
    const doc = explicitDoc || state3.document || resolveDocument(opts);
    const root = doc && doc.documentElement;
    if (!root || typeof root.setAttribute !== "function") return;
    let restore = state3.value;
    if (!restore) {
      const pref = getThemePreference(opts);
      restore = resolveTheme(pref, opts);
    }
    try {
      root.setAttribute("data-theme", restore);
    } catch (e) {
    }
  }
  function addListener(target, type, handler) {
    if (!target || typeof target.addEventListener !== "function" || typeof handler !== "function") return;
    try {
      target.addEventListener(type, handler);
    } catch (e) {
    }
  }
  function removeListener(target, type, handler) {
    if (!target || typeof target.removeEventListener !== "function" || typeof handler !== "function") return;
    try {
      target.removeEventListener(type, handler);
    } catch (e) {
    }
  }
  function teardownTheme() {
    const active = activeTheme;
    activeTheme = null;
    if (active) {
      const handlers = active.handlers || {};
      removeListener(active.doc, "change", handlers.change);
      removeListener(active.win, "beforeprint", handlers.beforePrint);
      removeListener(active.win, "afterprint", handlers.afterPrint);
      const media = active.media;
      const mediaHandler = handlers.media;
      if (media && mediaHandler) {
        if (typeof media.removeEventListener === "function") {
          try {
            media.removeEventListener("change", mediaHandler);
          } catch (e) {
          }
        } else if (typeof media.removeListener === "function") {
          try {
            media.removeListener(mediaHandler);
          } catch (e) {
          }
        }
      }
    }
    if (printState) exitPrintTheme();
  }
  function initTheme(options = {}) {
    const opts = options || {};
    teardownTheme();
    const doc = resolveDocument(opts);
    const win = resolveWindow(opts);
    const active = {
      doc,
      win,
      options: opts,
      preference: DEFAULT_THEME,
      handlers: {},
      media: null
    };
    activeTheme = active;
    const preference = getThemePreference(opts);
    active.preference = preference;
    populateAllThemeSelects(preference, doc);
    const theme = applyTheme(preference, { ...opts, persist: false, document: doc, window: win });
    const onChange = (event) => {
      if (!activeTheme || activeTheme.doc !== doc) return;
      const target = event && event.target;
      if (!target || typeof target.closest !== "function") return;
      let select = null;
      try {
        select = target.closest(SELECT_ATTRIBUTE);
      } catch (e) {
        return;
      }
      if (!select) return;
      applyTheme(select.value, { ...opts, persist: true, document: doc, window: win });
    };
    active.handlers.change = onChange;
    addListener(doc, "change", onChange);
    const onBeforePrint = () => enterPrintTheme({ document: doc });
    const onAfterPrint = () => exitPrintTheme({ ...opts, document: doc, window: win });
    active.handlers.beforePrint = onBeforePrint;
    active.handlers.afterPrint = onAfterPrint;
    addListener(win, "beforeprint", onBeforePrint);
    addListener(win, "afterprint", onAfterPrint);
    if (win && typeof win.matchMedia === "function") {
      try {
        const media = win.matchMedia(PREFERS_DARK_QUERY);
        if (media) {
          const onMediaChange = () => {
            if (!activeTheme || activeTheme.doc !== doc) return;
            const current = activeTheme.preference;
            if (!isAutoPreference(current)) return;
            applyTheme(current, { ...opts, persist: false, document: doc, window: win });
          };
          active.media = media;
          active.handlers.media = onMediaChange;
          if (typeof media.addEventListener === "function") media.addEventListener("change", onMediaChange);
          else if (typeof media.addListener === "function") media.addListener(onMediaChange);
        }
      } catch (e) {
      }
    }
    return { preference, theme };
  }

  // src/core/app-core.js
  document.body.insertAdjacentHTML("afterbegin", buildShell());
  window.__shellBootHtml = document.body.innerHTML;
  initTheme();
  document.querySelectorAll(".modal-overlay").forEach((m) => {
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = Array.from(document.querySelectorAll(".modal-overlay")).filter((m) => window.getComputedStyle(m).display !== "none");
    if (!open.length) return;
    const top = open[open.length - 1];
    if (typeof top.click === "function") top.click();
    if (window.getComputedStyle(top).display !== "none") top.style.display = "none";
  });
  var COMMIT_COUNT = 170;
  var DB_VERSION = 1;
  var DB_STORE = "state";
  var idbAdapter = globalThis.GT.platform.createIdb({
    indexedDB: globalThis.indexedDB,
    name: DB_NAME,
    version: DB_VERSION,
    store: DB_STORE
  });
  var stateLoadCorrupted = false;
  var persistence = createPersistence({
    getStorage: () => localStorage,
    getStorageKey: () => STORAGE_KEY,
    getMode: () => MODE,
    getState: () => globalThis.GT.store.getState(),
    setState: (next) => globalThis.GT.store.setState(next),
    getRuntime: () => ({
      genDay: globalThis.GT.runtime.getGenDay(),
      genStats: globalThis.GT.runtime.getGenStats(),
      genCOCM: globalThis.GT.runtime.getGenCOCM(),
      genYear: globalThis.GT.runtime.getGenYear(),
      genMonth: globalThis.GT.runtime.getGenMonth(),
      genDim: globalThis.GT.runtime.getGenDim()
    }),
    applyRuntime: (s) => {
      const rt = globalThis.GT.runtime;
      rt.setGenDay(s.genDay || 0);
      rt.setGenStats(s.genStats || null);
      rt.setGenCOCM(s.preservedCOCM || {});
      rt.setGenYear(s.genYear || 0);
      rt.setGenMonth(s.genMonth || 0);
      rt.setGenDim(s.genDim || 0);
    },
    seedInitialState: () => seedInitialState(),
    defaultState: () => defaultState(),
    adoptState: (s) => adoptState2(s),
    markCorrupted: () => {
      stateLoadCorrupted = true;
    },
    isCorrupted: () => stateLoadCorrupted,
    dbGet: (key) => globalThis.dbGet(key),
    dbPut: (key, value) => globalThis.dbPut(key, value),
    setDbStatus: (text) => {
      const dbEl = document.getElementById("db-status");
      if (dbEl) dbEl.textContent = text;
    },
    callSaveState: () => typeof globalThis.saveState === "function" ? globalThis.saveState() : saveState2()
  });
  globalThis.GT.store.setState(loadState());
  var savedFileHandle = null;
  globalThis.GT.runtime.initFromState(globalThis.GT.store.getState());
  function openDB() {
    return idbAdapter.openDB();
  }
  function dbGet(key) {
    return idbAdapter.get(key);
  }
  function dbPut(key, value) {
    return idbAdapter.put(key, value);
  }
  function loadState() {
    return persistence.loadState();
  }
  function seedInitialState() {
    const s = defaultState();
    const seed = typeof MODE.seedEmployee === "function" ? MODE.seedEmployee() : null;
    if (seed) s.employees = [seed];
    return s;
  }
  function closeAddEmployeeModal() {
    document.getElementById("add-emp-modal").style.display = "none";
  }
  function validationDeps() {
    return {
      maxShiftValue: SHIFT_NAMES.length - 1,
      parseShiftValue: (raw) => typeof MODE.parseShiftValue === "function" ? MODE.parseShiftValue(raw) : null,
      isWorkShift: (v) => MODE.isWorkShift(v),
      keepOnClear: MODE.keepOnClear || [],
      normalizeEmployee: (e) => {
        if (typeof MODE.normalizeEmployee === "function") MODE.normalizeEmployee(e);
      }
    };
  }
  function monthFullyFilled2(s, year, month) {
    return globalThis.GT.domain.monthFullyFilled(s, year, month, validationDeps());
  }
  function inferGeneratedMonths2(s) {
    return globalThis.GT.domain.inferGeneratedMonths(s, validationDeps());
  }
  function sanitizeGeneratedMonths2(g, s) {
    return globalThis.GT.domain.sanitizeGeneratedMonths(g, s, validationDeps());
  }
  function markMonthGenerated2(year, month) {
    if (!state.generatedMonths) state.generatedMonths = {};
    state.generatedMonths[monthKey(year, month)] = true;
  }
  function unmarkMonthGenerated(year, month) {
    if (state.generatedMonths) delete state.generatedMonths[monthKey(year, month)];
  }
  function isMonthGenerated2(year, month) {
    return !!(state.generatedMonths && state.generatedMonths[monthKey(year, month)]);
  }
  function modeCoValue() {
    return Number.isInteger(MODE.coValue) ? MODE.coValue : 5;
  }
  function modeCmValue() {
    return Number.isInteger(MODE.cmValue) ? MODE.cmValue : 6;
  }
  function modeNormLeaveValues() {
    return Array.isArray(MODE.normLeaveValues) ? MODE.normLeaveValues : [modeCoValue(), modeCmValue()];
  }
  function modeSnapshotLeaveValues() {
    return Array.isArray(MODE.snapshotLeaveValues) ? MODE.snapshotLeaveValues : [5, 6];
  }
  function sanitizePreservedCOCM(raw, employees) {
    const out = {};
    const allowed = modeSnapshotLeaveValues();
    const ids = new Set((employees || []).map((e) => String(e.id)));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    for (const dk in raw) {
      if (!isValidDateKey(dk)) continue;
      const day = raw[dk];
      if (!day || typeof day !== "object" || Array.isArray(day)) continue;
      const clean = {};
      for (const eid in day) {
        if (!ids.has(String(eid))) continue;
        const n = Number(day[eid]);
        if (Number.isInteger(n) && allowed.includes(n)) clean[String(eid)] = n;
      }
      if (Object.keys(clean).length) out[dk] = clean;
    }
    return out;
  }
  function modeWeekendExtendValues() {
    return Array.isArray(MODE.weekendExtendValues) ? MODE.weekendExtendValues : [5, 6];
  }
  function setShift(dateKey3, empId, type) {
    if (!state.schedule[dateKey3]) state.schedule[dateKey3] = {};
    state.schedule[dateKey3][String(empId)] = type;
    globalThis.saveState();
  }
  function pinShift(dk, empId, v) {
    if (!state.pinned) state.pinned = {};
    const pin = MODE.isWorkShift(v) && !MODE.keepOnClear.includes(v);
    if (pin) {
      if (!state.pinned[dk]) state.pinned[dk] = {};
      state.pinned[dk][String(empId)] = v;
    } else if (state.pinned[dk]) {
      delete state.pinned[dk][String(empId)];
      if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
    }
    if (modeSnapshotLeaveValues().includes(v)) {
      if (!genCOCM[dk]) genCOCM[dk] = {};
      genCOCM[dk][String(empId)] = v;
    } else if (genCOCM[dk]) {
      delete genCOCM[dk][String(empId)];
      if (!Object.keys(genCOCM[dk]).length) delete genCOCM[dk];
    }
  }
  function sanitizePinned2(p) {
    return globalThis.GT.domain.sanitizePinned(p, validationDeps());
  }
  function getShift2(dateKey3, empId) {
    if (!state.schedule[dateKey3]) return null;
    const v = state.schedule[dateKey3][String(empId)];
    return v !== void 0 ? v : null;
  }
  function prevMonth() {
    let m = state.currentMonth - 1, y = state.currentYear;
    if (m < 1) {
      m = 12;
      y--;
    }
    state.currentMonth = m;
    state.currentYear = y;
    document.getElementById("sel-month").value = m;
    document.getElementById("sel-year").value = y;
    render2();
  }
  function nextMonth() {
    let m = state.currentMonth + 1, y = state.currentYear;
    if (m > 12) {
      m = 1;
      y++;
    }
    state.currentMonth = m;
    state.currentYear = y;
    document.getElementById("sel-month").value = m;
    document.getElementById("sel-year").value = y;
    render2();
  }
  function isGenerationComplete() {
    if (genDay > genDim) return true;
    if (genDay === genDim && state.schedule) {
      const lastDayData = state.schedule[dateKey(genYear, genMonth, genDim)];
      return !!lastDayData && Object.keys(lastDayData).length >= state.employees.length;
    }
    return false;
  }
  function updateButtons2() {
    const nextBtn = document.getElementById("btn-next-day");
    const prevBtn = document.getElementById("btn-prev-day");
    const allBtn = document.getElementById("btn-generate-all");
    if (!genStats || genDay === 0) {
      nextBtn.style.display = "none";
      prevBtn.style.display = "none";
      allBtn.style.display = "none";
      return;
    }
    const completed = isGenerationComplete();
    const prevNum = completed ? genDim : genDay - 1;
    if (completed) {
      nextBtn.style.display = "none";
      allBtn.style.display = "none";
      prevBtn.style.display = prevNum >= 1 ? "inline-block" : "none";
      prevBtn.textContent = "← Ziua " + prevNum;
    } else {
      nextBtn.style.display = "inline-block";
      allBtn.style.display = genDay <= genDim ? "inline-block" : "none";
      const remain = genDim - genDay + 1;
      allBtn.textContent = "Generare grafic totală (" + remain + ") →";
      nextBtn.textContent = "Ziua " + genDay + " →";
      prevBtn.style.display = prevNum >= 1 ? "inline-block" : "none";
      prevBtn.textContent = "← Ziua " + prevNum;
    }
  }
  var _deferredRenderDepth = 0;
  function beginDeferredRender2() {
    _deferredRenderDepth++;
  }
  function endDeferredRender2() {
    if (_deferredRenderDepth > 0) _deferredRenderDepth--;
  }
  function render2() {
    if (_deferredRenderDepth > 0) return;
    const m = parseInt(document.getElementById("sel-month").value);
    const y = parseInt(document.getElementById("sel-year").value);
    state.currentMonth = m;
    state.currentYear = y;
    globalThis.saveStateSoon();
    document.getElementById("month-title").textContent = getMonthName(m) + " " + y;
    _statsCache = /* @__PURE__ */ new Map();
    try {
      renderTable();
      renderSummary();
      if (typeof renderVersionStatus === "function") renderVersionStatus();
    } finally {
      _statsCache = null;
    }
  }
  var modalEmpId = null;
  var _deleteConfirmTimer = null;
  function deleteConfirmStep() {
    const btn = document.getElementById("modal-btn-delete");
    if (btn.dataset.confirm !== "1") {
      btn.dataset.confirm = "1";
      btn.textContent = "⚠ Confirmă ștergerea";
      btn.style.background = "var(--danger-hover)";
      btn.style.outline = "2px solid var(--danger-border)";
      clearTimeout(_deleteConfirmTimer);
      _deleteConfirmTimer = setTimeout(resetDeleteBtn, 3e3);
    } else {
      clearTimeout(_deleteConfirmTimer);
      resetDeleteBtn();
      deleteModalEmployee();
    }
  }
  function resetDeleteBtn() {
    const btn = document.getElementById("modal-btn-delete");
    if (!btn) return;
    btn.dataset.confirm = "0";
    btn.textContent = "🗑 Șterge";
    btn.style.background = "";
    btn.style.outline = "";
  }
  function closeModal() {
    document.getElementById("emp-modal").style.display = "none";
    modalEmpId = null;
    clearTimeout(_deleteConfirmTimer);
    resetDeleteBtn();
  }
  function openHelp(mode) {
    document.getElementById("help-modal").style.display = "flex";
    showHelpMode(mode || MODE.helpMode);
  }
  function closeHelp() {
    document.getElementById("help-modal").style.display = "none";
  }
  function openManualPage() {
    const active = document.querySelector("#help-modal .help-mode.active");
    const key = active && active.dataset.mode || MODE.helpMode || Object.keys(MANUALS)[0];
    window.open("manual.html?mode=" + encodeURIComponent(key), "_blank", "noopener");
  }
  function showHelpMode(mode) {
    Object.keys(MANUALS).forEach((m) => {
      const wrap = document.getElementById("help-mode-" + m);
      if (wrap) wrap.style.display = m === mode ? "flex" : "none";
    });
    document.querySelectorAll(".help-mode").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    const first = document.querySelector("#help-mode-" + mode + " .help-tab");
    if (first) showHelpTab(mode, "start", first);
  }
  function showHelpTab(mode, name, btn) {
    const wrap = document.getElementById("help-mode-" + mode);
    wrap.querySelectorAll(".help-tab-panel").forEach((el) => el.style.display = "none");
    wrap.querySelectorAll(".help-tab").forEach((el) => el.classList.remove("active"));
    document.getElementById("help-" + mode + "-" + name).style.display = "";
    btn.classList.add("active");
  }
  function renderHolidayList(monthHolidays, y, m) {
    const legendEl = document.getElementById("legend-holidays");
    const el = legendEl || document.getElementById("holiday-list");
    if (!el) return;
    if (!monthHolidays.length) {
      el.innerHTML = legendEl ? '<span class="legend-empty">Nicio zi liberă în luna afișată.</span>' : "";
      return;
    }
    const prefix = legendEl ? "" : '<span style="font-weight:700;color:var(--text-muted);margin-right:4px">🎉 Sărbători legale — ' + getMonthName(m) + " " + y + ":</span>";
    el.innerHTML = prefix + monthHolidays.map((h) => '<span class="shift-pill" style="padding:2px 8px;font-size:11px;background:var(--holiday-bg);color:var(--holiday-text)" data-tooltip="' + escAttr2(h.name) + '">' + parseInt(h.date.slice(-2), 10) + " " + getMonthName(m).slice(0, 3) + " — " + esc2(h.name) + "</span>").join(" ");
  }
  function classifyHours2(hours, effExpected) {
    if (effExpected === null) return "unknown";
    if (hours === effExpected) return "ok";
    if (hours > effExpected) return "over";
    if (hours >= effExpected - 16) return "warn";
    return "under";
  }
  function hoursCellClass(hours, expected, st) {
    const v = classifyHours2(hours, effectiveExpected(expected, st));
    if (v === "unknown") return "hours";
    if (v === "warn") return "hours under";
    return "hours " + v;
  }
  var summaryCardsOpen = true;
  var legendOpen = true;
  var summaryTableOpen = false;
  var summaryYearOpen = false;
  function toggleSummarySection(id) {
    const el = document.getElementById(id);
    const btn = document.getElementById(id + "-btn");
    const open = el.style.display !== "none";
    el.style.display = open ? "none" : "";
    btn.textContent = open ? "▶" : "▼";
    if (btn) btn.setAttribute("aria-expanded", String(open ? "false" : "true"));
    if (id === "sum-cards") summaryCardsOpen = !open;
    if (id === "sum-table") summaryTableOpen = !open;
    if (id === "sum-year") summaryYearOpen = !open;
  }
  var statusTimeout = null;
  function setStatus2(msg, type) {
    const el = document.getElementById("status");
    if (!msg) {
      el.style.display = "none";
      return;
    }
    el.textContent = msg;
    el.className = "status-msg " + (type || "info");
    el.style.display = "block";
    clearTimeout(statusTimeout);
    statusTimeout = setTimeout(() => {
      el.style.display = "none";
    }, 4e3);
  }
  function esc2(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }
  function escAttr2(s) {
    return esc2(s).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  async function saveFileWithPicker(data, suggestedName) {
    try {
      if ("showSaveFilePicker" in window) {
        const handle = await showSaveFilePicker({ suggestedName, types: [{ description: "JSON", accept: { "application/json": [".json"] } }] });
        const writable = await handle.createWritable();
        await writable.write(data);
        await writable.close();
        setStatus2("Fișier salvat: " + suggestedName, "success");
        return handle;
      }
      throw new Error("fallback");
    } catch (e) {
      if (e.name === "AbortError") return null;
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = suggestedName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus2("Fișier descărcat: " + suggestedName, "success");
      return null;
    }
  }
  async function exportFullJSON() {
    state.preservedCOCM = genCOCM;
    state.genDay = genDay;
    state.genStats = genStats;
    state.genYear = genYear;
    state.genMonth = genMonth;
    state.genDim = genDim;
    const data = JSON.stringify({ type: "full", version: 1, ...state }, null, 2);
    const suggestedName = "grafic_ture_backup_full.json";
    if (savedFileHandle) {
      try {
        const writable = await savedFileHandle.createWritable();
        await writable.write(data);
        await writable.close();
        setStatus2("Backup salvat în " + savedFileHandle.name, "success");
        return;
      } catch (e) {
        savedFileHandle = null;
      }
    }
    const handle = await globalThis.saveFileWithPicker(data, suggestedName);
    if (handle) savedFileHandle = handle;
  }
  async function exportMonthJSON() {
    const year = parseInt(document.getElementById("sel-year").value);
    const month = parseInt(document.getElementById("sel-month").value);
    const prefix = year + "-" + pad(month);
    const monthSchedule = {};
    const monthCOCM = {};
    for (const dk in state.schedule) {
      if (dk.startsWith(prefix)) monthSchedule[dk] = state.schedule[dk];
    }
    for (const dk in genCOCM) {
      if (dk.startsWith(prefix)) monthCOCM[dk] = genCOCM[dk];
    }
    const monthPinned = {};
    for (const dk in state.pinned || {}) {
      if (dk.startsWith(prefix)) monthPinned[dk] = state.pinned[dk];
    }
    const payload = {
      type: "month",
      version: 1,
      year,
      month,
      module: MODE.id,
      employees: state.employees,
      config: state.config,
      org: getOrg2(),
      schedule: monthSchedule,
      preservedCOCM: monthCOCM,
      pinned: monthPinned
    };
    if (state.consemn) {
      const monthConsemn = {};
      for (const dk in state.consemn) {
        if (dk.startsWith(prefix)) monthConsemn[dk] = state.consemn[dk];
      }
      payload.consemn = monthConsemn;
    }
    if (state.extraHours) {
      const monthExtra = {};
      for (const mk in state.extraHours) {
        if (mk === prefix) monthExtra[mk] = state.extraHours[mk];
      }
      payload.extraHours = monthExtra;
    }
    if (typeof versionInfoForMonth === "function") payload.versionInfo = versionInfoForMonth(year, month);
    const data = JSON.stringify(payload, null, 2);
    const suggestedName = "grafic_ture_" + year + "_" + pad(month) + ".json";
    await globalThis.saveFileWithPicker(data, suggestedName);
  }
  async function loadJSON() {
    try {
      if ("showOpenFilePicker" in window) {
        const [handle] = await showOpenFilePicker({ types: [{ description: "JSON", accept: { "application/json": [".json"] } }], mode: "readwrite" });
        savedFileHandle = handle;
        const file = await handle.getFile();
        const text = await file.text();
        applyJSON(text);
      } else {
        document.getElementById("import-file").click();
      }
    } catch (e) {
      if (e.name === "AbortError") return;
      document.getElementById("import-file").click();
    }
  }
  function importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      applyJSON(e.target.result);
    };
    reader.readAsText(file);
    event.target.value = "";
  }
  function importEmployees() {
    document.getElementById("import-employees-file").click();
  }
  function enterPrintTheme2(options) {
    return enterPrintTheme(options);
  }
  function exitPrintTheme2(options) {
    return exitPrintTheme(options);
  }
  function printSchedule() {
    window.print();
  }
  function loadOrg() {
    try {
      const raw = localStorage.getItem(ORG_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
    }
    return null;
  }
  function saveOrg(org) {
    localStorage.setItem(ORG_KEY, JSON.stringify(org));
  }
  function getOrg2() {
    const stored = loadOrg() || state.org || {};
    const defaults = MODE.org.defaults();
    const org = Object.assign({}, defaults, stored);
    for (const k in defaults) {
      if (typeof defaults[k] === "string" && typeof org[k] !== "string") org[k] = org[k] == null ? "" : String(org[k]);
    }
    if (MODE.org.normalize) MODE.org.normalize(org);
    return org;
  }
  function applyOrgToDOM() {
    const org = getOrg2();
    const O = MODE.org;
    const subtitle = document.getElementById("org-subtitle");
    if (subtitle) subtitle.textContent = O.subtitle(org);
    document.title = O.title(org);
    const sigs = new Map(O.signatures(org).map((s) => [s.id, s]));
    (O.signatureIds || ["sig-sef", "sig-resp", "sig-aprobat"]).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const box = el.closest(".signature-box") || el;
      const s = sigs.get(id);
      box.style.display = s ? "" : "none";
      if (s) el.innerHTML = s.html;
    });
  }
  function openOrgModal() {
    MODE.org.fillForm(getOrg2());
    document.getElementById("org-modal").style.display = "flex";
    const first = MODE.org.focusId ? document.getElementById(MODE.org.focusId) : null;
    if (first) setTimeout(() => first.focus(), 50);
  }
  function saveOrgSettings() {
    const org = MODE.org.readForm(getOrg2());
    saveOrg(org);
    state.org = org;
    globalThis.saveState();
    applyOrgToDOM();
    closeOrgModal();
    setStatus2("Setări organizație salvate.", "success");
  }
  function closeOrgModal() {
    document.getElementById("org-modal").style.display = "none";
  }
  function showChangelog() {
    const log = CHANGELOG[APP_VERSION];
    if (!log) return;
    document.getElementById("cl-version").textContent = APP_VERSION;
    document.getElementById("cl-title").textContent = log.title;
    document.getElementById("cl-items").innerHTML = log.items.map(
      (it) => '<li><span class="cl-icon">' + it.icon + "</span><span>" + it.text + "</span></li>"
    ).join("");
    document.getElementById("changelog-modal").style.display = "flex";
  }
  function closeChangelog() {
    document.getElementById("changelog-modal").style.display = "none";
  }
  function checkVersion() {
    const lastSeen = localStorage.getItem(VERSION_KEY);
    if (lastSeen !== APP_VERSION) {
      localStorage.setItem(VERSION_KEY, APP_VERSION);
      setTimeout(showChangelog, 600);
    }
  }
  function toggleTbDropdown(id) {
    const el = document.getElementById(id);
    const wasOpen = el.classList.contains("open");
    closeTbDropdowns();
    if (!wasOpen) el.classList.add("open");
  }
  function closeTbDropdowns() {
    document.querySelectorAll(".tb-dd").forEach((d) => d.classList.remove("open"));
  }
  function toggleDarkMode() {
    const isDark = /-dark$/.test(document.documentElement.getAttribute("data-theme") || "");
    applyTheme(isDark ? "classic-light" : "classic-dark", { persist: true });
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".tb-dd-wrap")) closeTbDropdowns();
  });
  async function initStateFromDB() {
    return persistence.initStateFromDB();
  }
  async function saveState2() {
    return persistence.saveState();
  }
  function saveStateSoon() {
    persistence.saveStateSoon();
  }
  function flushSave() {
    persistence.flushSave();
  }
  window.addEventListener("pagehide", flushSave);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") globalThis.flushSave();
  });
  function addEmployee() {
    const inp = document.getElementById("new-emp");
    const name = inp.value.trim();
    if (!name) {
      setStatus2("Introdu numele " + MODE.words.employeeGen + ".", "warn");
      return;
    }
    const fields = MODE.readAddForm();
    const emp = Object.assign({ id: nextEmployeeId2(), name }, fields);
    if (typeof MODE.normalizeEmployee === "function") MODE.normalizeEmployee(emp);
    state.employees.push(emp);
    inp.value = "";
    MODE.afterAdd();
    inp.focus();
    resetModeCaches2();
    globalThis.saveState();
    closeAddEmployeeModal();
    render2();
    setStatus2(MODE.addedMessage(name, fields), "success");
  }
  function openAddEmployeeModal() {
    document.getElementById("new-emp").value = "";
    MODE.resetAddForm();
    document.getElementById("add-emp-modal").style.display = "flex";
    setTimeout(() => document.getElementById("new-emp").focus(), 50);
  }
  function openEditModal(id) {
    modalEmpId = id;
    const emp = state.employees.find((e) => e.id === id);
    if (!emp) return;
    document.getElementById("modal-emp-name").value = emp.name;
    MODE.fillEditForm(emp);
    const firstOfMonth = dateKey(state.currentYear, state.currentMonth, 1);
    document.getElementById("leave-from").value = firstOfMonth;
    document.getElementById("leave-to").value = firstOfMonth;
    document.getElementById("emp-modal").style.display = "flex";
  }
  function saveModalEmployee() {
    const name = document.getElementById("modal-emp-name").value.trim();
    if (!name) {
      setStatus2("Numele nu poate fi gol.", "warn");
      return;
    }
    const form = MODE.readEditForm();
    const emp = state.employees.find((e) => e.id === modalEmpId);
    if (emp) {
      emp.name = name;
      MODE.applyEditForm(emp, form);
      resetModeCaches2();
      globalThis.saveState();
    }
    closeModal();
    render2();
    setStatus2(MODE.words.Employee + " actualizat.", "success");
  }
  function deleteModalEmployee() {
    const emp = state.employees.find((e) => e.id === modalEmpId);
    if (!emp) return;
    if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("stergere-angajat");
    state.employees = state.employees.filter((e) => e.id !== modalEmpId);
    for (const dk in state.schedule) {
      delete state.schedule[dk][modalEmpId];
    }
    if (state.consemn) {
      for (const dk in state.consemn) {
        delete state.consemn[dk][String(modalEmpId)];
        if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
      }
    }
    if (state.extraHours) {
      for (const mk in state.extraHours) {
        delete state.extraHours[mk][String(modalEmpId)];
        if (!Object.keys(state.extraHours[mk]).length) delete state.extraHours[mk];
      }
    }
    if (state.pinned) {
      for (const dk in state.pinned) {
        delete state.pinned[dk][String(modalEmpId)];
        if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
      }
    }
    const pruneEmpMap = (obj) => {
      if (!obj || typeof obj !== "object") return;
      for (const dk in obj) {
        const day = obj[dk];
        if (!day || typeof day !== "object") continue;
        delete day[String(modalEmpId)];
        if (!Object.keys(day).length) delete obj[dk];
      }
    };
    pruneEmpMap(genCOCM);
    if (state.preservedCOCM && state.preservedCOCM !== genCOCM) pruneEmpMap(state.preservedCOCM);
    resetModeCaches2();
    closeModal();
    globalThis.saveState();
    render2();
    setStatus2(MODE.words.Employee + " șters: " + emp.name, "info");
  }
  function clearSchedule() {
    const m = state.currentMonth, y = state.currentYear;
    const prefix = y + "-" + pad(m);
    const keysToDelete = Object.keys(state.schedule).filter((k) => k.startsWith(prefix + "-"));
    const consemnKeys = state.consemn ? Object.keys(state.consemn).filter((k) => k.startsWith(prefix + "-")) : [];
    const mn = ["", "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"][m];
    let deletable = 0;
    keysToDelete.forEach((k) => {
      const day = state.schedule[k];
      const pins = state.pinned && state.pinned[k] || {};
      for (const eid in day) {
        if (!MODE.keepOnClear.includes(day[eid]) && !(eid in pins)) deletable++;
      }
    });
    if (deletable === 0 && consemnKeys.length === 0) {
      unmarkMonthGenerated(y, m);
      state.genDay = 0;
      state.genStats = null;
      state.genYear = 0;
      state.genMonth = 0;
      state.genDim = 0;
      genDay = 0;
      genStats = null;
      genYear = 0;
      genMonth = 0;
      genDim = 0;
      updateButtons2();
      render2();
      setStatus2(keysToDelete.length ? "Nu sunt ture generate de șters — rămân doar absențele și turele fixate manual." : "Nu sunt ture generate de șters în " + mn + " " + y + ".", "info");
      return;
    }
    if (!confirm("Ștergeți turele generate pentru " + mn + " " + y + "? (" + MODE.words.keptLong + " introduse și turele fixate manual se păstrează.)")) return;
    if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("curatare");
    keysToDelete.forEach((k) => {
      const day = state.schedule[k];
      const pins = state.pinned && state.pinned[k] || {};
      for (const eid in day) {
        if (!MODE.keepOnClear.includes(day[eid]) && !(eid in pins)) delete day[eid];
      }
      if (Object.keys(day).length === 0) delete state.schedule[k];
    });
    if (state.consemn) consemnKeys.forEach((k) => {
      delete state.consemn[k];
    });
    if (typeof MODE.afterClearSchedule === "function") {
      try {
        MODE.afterClearSchedule(y, m);
      } catch (e) {
        console.warn("afterClearSchedule:", e);
      }
    }
    unmarkMonthGenerated(y, m);
    state.genDay = 0;
    state.genStats = null;
    state.genYear = 0;
    state.genMonth = 0;
    state.genDim = 0;
    genDay = 0;
    genStats = null;
    genYear = 0;
    genMonth = 0;
    genDim = 0;
    resetModeCaches2();
    updateButtons2();
    globalThis.saveState();
    render2();
    setStatus2("Ture generate " + mn + " " + y + " șterse (" + MODE.words.keptShort + " și turele fixate manual păstrate).", "info");
  }
  function applyLeaveInterval() {
    const from = document.getElementById("leave-from").value;
    const to = document.getElementById("leave-to").value;
    const type = parseInt(document.getElementById("leave-type").value);
    if (!from || !to) {
      setStatus2("Completează data de început și data de sfârșit.", "warn");
      return;
    }
    if (to < from) {
      setStatus2("Data de sfârșit e înainte de data de început.", "warn");
      return;
    }
    if (modalEmpId === null) return;
    const start = /* @__PURE__ */ new Date(from + "T00:00:00");
    const end = /* @__PURE__ */ new Date(to + "T00:00:00");
    const empForLeave = state.employees.find((e) => e.id === modalEmpId) || null;
    const skipHoliday = Array.isArray(MODE.leaveSkipHoliday) ? MODE.leaveSkipHoliday : [];
    const candidateKeys = [];
    let skippedWeekend = 0, skippedHoliday = 0, skippedRule = 0;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (MODE.leaveSkipWeekend.includes(type) && (d.getDay() === 0 || d.getDay() === 6)) {
        skippedWeekend++;
        continue;
      }
      const dk = dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
      if (skipHoliday.includes(type) && empForLeave && isHolidayForEmployee(empForLeave, dk)) {
        skippedHoliday++;
        continue;
      }
      candidateKeys.push(dk);
    }
    const targetSet = new Set(candidateKeys);
    if (MODE.leaveTypes[type] === "Z") {
      for (let i = candidateKeys.length - 1; i >= 0; i--) {
        const dk = candidateKeys[i];
        const nd = new Date(+dk.slice(0, 4), +dk.slice(5, 7) - 1, +dk.slice(8, 10) + 1);
        const nextDk = dateKey(nd.getFullYear(), nd.getMonth() + 1, nd.getDate());
        const nextVal = targetSet.has(nextDk) ? type : (state.schedule[nextDk] || {})[String(modalEmpId)] || 0;
        if (nextVal === 3) {
          skippedRule++;
          targetSet.delete(dk);
        }
      }
    }
    const targets = candidateKeys.filter((dk) => targetSet.has(dk));
    const eidLeave = String(modalEmpId);
    const leaveWarnings = [];
    targets.forEach((dk) => {
      if (state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], eidLeave)) {
        leaveWarnings.push("Ziua " + dk + ": tura fixată manual (" + (SHIFT_NAMES[state.pinned[dk][eidLeave]] || state.pinned[dk][eidLeave]) + ") va fi înlocuită.");
      }
    });
    if (typeof MODE.validateLeaveInterval === "function" && targets.length) {
      try {
        const extra = MODE.validateLeaveInterval(modalEmpId, targets) || [];
        extra.forEach((w) => leaveWarnings.push(w));
      } catch (e) {
        console.warn("validateLeaveInterval:", e);
      }
    }
    if (leaveWarnings.length && !confirm("Atenție — aplicarea pe interval:\n• " + leaveWarnings.join("\n• ") + "\n\nContinui?")) return;
    const changedKeys = [];
    let count = 0;
    targets.forEach((dk) => {
      if (!state.schedule[dk]) state.schedule[dk] = {};
      state.schedule[dk][eidLeave] = type;
      changedKeys.push(dk);
      if (state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], eidLeave)) {
        delete state.pinned[dk][eidLeave];
        if (!Object.keys(state.pinned[dk]).length) delete state.pinned[dk];
      }
      if (state.consemn && MODE.leaveTypes[type] && state.consemn[dk]) {
        delete state.consemn[dk][eidLeave];
        if (!Object.keys(state.consemn[dk]).length) delete state.consemn[dk];
      }
      count++;
    });
    if (typeof MODE.afterLeaveInterval === "function") {
      try {
        MODE.afterLeaveInterval(modalEmpId, changedKeys);
      } catch (e) {
        console.warn("afterLeaveInterval:", e);
      }
    }
    resetModeCaches2();
    globalThis.saveState();
    render2();
    document.getElementById("leave-from").value = "";
    document.getElementById("leave-to").value = "";
    const typeLabel = MODE.leaveTypes[type] || String(type);
    let msg = "Setat " + typeLabel + " pentru " + count + " zile (" + from + " → " + to + ").";
    if (skippedWeekend > 0) msg += " (" + skippedWeekend + " zile de weekend sărite — " + typeLabel + " nu e permis acolo)";
    if (skippedHoliday > 0) msg += " (" + skippedHoliday + " zile de sărbătoare legală sărite — " + typeLabel + " nu e permis acolo)";
    if (skippedRule > 0) msg += " (" + skippedRule + " zile sărite — din Z nu se poate trece în T3)";
    setStatus2(msg, "success");
  }
  function importEmployeesJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        let employees = [];
        if (Array.isArray(data)) employees = data;
        else if (data.employees && Array.isArray(data.employees)) employees = data.employees;
        else {
          setStatus2("Format JSON invalid. Aștept array de " + MODE.words.employeesPl + ".", "err");
          return;
        }
        if (MODE.looksForeign(Array.isArray(data) ? { employees } : data)) {
          setStatus2(MODE.foreignMessage, "err");
          return;
        }
        const existingNames = new Set(state.employees.map((e2) => e2.name.toLowerCase()));
        let added = 0;
        employees.forEach((emp) => {
          if (!emp || typeof emp !== "object" || typeof emp.name !== "string" || !emp.name.trim()) return;
          const name = emp.name.trim().slice(0, 120);
          if (existingNames.has(name.toLowerCase())) return;
          state.employees.push(Object.assign({ id: nextEmployeeId2(), name }, MODE.importEmployee(emp)));
          existingNames.add(name.toLowerCase());
          added++;
        });
        if (added > 0) {
          globalThis.saveState();
          render2();
          setStatus2("Importat " + added + " " + MODE.words.employeesPl + " noi.", "success");
        } else {
          setStatus2("Niciun " + MODE.words.employee + " nou de importat (toți există deja).", "warn");
        }
      } catch (err) {
        setStatus2("Eroare la parsarea JSON: " + err.message, "err");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  }
  var PIN_TIP = "Tură fixată manual — se păstrează la regenerare. Schimbă valoarea ca să o deblochezi.";
  function setPinMark(td, pinned) {
    let mark = td.querySelector(".pin-mark");
    if (pinned && !mark) {
      mark = document.createElement("span");
      mark.className = "pin-mark no-print";
      mark.textContent = "📌";
      mark.setAttribute("data-tooltip", PIN_TIP);
      td.appendChild(mark);
    } else if (!pinned && mark) {
      mark.remove();
    }
    td.classList.toggle("pinned-cell", pinned);
  }
  function onShiftChange(dk, empId, sel) {
    const v = parseInt(sel.value);
    const existingRaw = getShift2(dk, empId);
    const existing = existingRaw === null || existingRaw === void 0 ? 0 : existingRaw;
    if (typeof MODE.canChangeShift === "function" && existing !== v) {
      let block = "";
      try {
        block = MODE.canChangeShift(dk, empId, v, existing) || "";
      } catch (e) {
        console.warn("canChangeShift:", e);
      }
      if (block) {
        sel.value = existing;
        sel.parentElement.className = sel.parentElement.className.replace(/\bshift-\d+\b/, "shift-" + existing);
        setStatus2(block, "warn");
        return;
      }
    }
    const msgs = [];
    if (existing !== v && existing !== 0 && v !== 0) {
      msgs.push("Angajatul are deja tura " + SHIFT_NAMES[existing] + " în această zi. Schimbi în " + SHIFT_NAMES[v] + "?");
    }
    const willPin = MODE.isWorkShift(v) && !MODE.keepOnClear.includes(v);
    if (willPin && typeof MODE.validatePin === "function") {
      let issues = [];
      try {
        issues = MODE.validatePin(dk, empId, v) || [];
      } catch (e) {
        console.warn("validatePin:", e);
      }
      if (issues.length) msgs.push("Această fixare încalcă regulile:\n• " + issues.join("\n• "));
    }
    if (typeof MODE.validateShiftChange === "function") {
      let warnings = [];
      try {
        warnings = MODE.validateShiftChange(dk, empId, v) || [];
      } catch (e) {
        console.warn("validateShiftChange:", e);
      }
      if (warnings.length) msgs.push("Atenționări:\n• " + warnings.join("\n• "));
    }
    if (msgs.length && !confirm(msgs.join("\n\n") + "\n\nPăstrezi totuși tura?")) {
      sel.value = existing;
      sel.parentElement.className = sel.parentElement.className.replace(/\bshift-\d+\b/, "shift-" + existing);
      return;
    }
    pinShift(dk, empId, v);
    setShift(dk, empId, v);
    resetModeCaches2();
    const needRender = typeof MODE.afterShiftChange === "function" && MODE.afterShiftChange(dk, empId, v, existing);
    resetModeCaches2();
    const td = sel.parentElement;
    td.className = td.className.replace(/\bshift-\d+\b/, "shift-" + v);
    setPinMark(td, willPin);
    const span = sel.parentElement.querySelector(".print-shift");
    if (span) {
      span.className = "print-shift shift-" + v;
      span.textContent = shiftLabel(v);
    }
    const st = getEmployeeStats(empId);
    const row = sel.closest("tr");
    const cells = row.cells;
    const hourCell = cells[cells.length - 3];
    const cocmCell = cells[cells.length - 2];
    const emp = state.employees.find((e) => e.id === empId);
    const expected = expectedHoursFor(emp, state.currentYear, state.currentMonth);
    hourCell.className = hoursCellClass(st.hours, expected, st) + " hours-cell";
    hourCell.textContent = st.hours + "h";
    cocmCell.textContent = leaveHours(st) + "h";
    if (needRender) render2();
    else renderSummary();
  }
  function holidayShiftsCount(empId, y, m) {
    const dim = daysInMonth(y, m);
    const prefix = y + "-" + pad(m);
    const emp = state.employees.find((e) => e.id === empId);
    const holidaySet = new Set(holidaysForEmployee(emp, y).filter((h) => h.date.startsWith(prefix)).map((h) => h.date));
    if (holidaySet.size === 0) return 0;
    let count = 0;
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(y, m, d);
      if (!holidaySet.has(dk)) continue;
      const v = state.schedule[dk] ? state.schedule[dk][String(empId)] : void 0;
      const isTour = typeof MODE.isTourShiftAt === "function" ? MODE.isTourShiftAt(empId, dk, v) : typeof MODE.isTourShift === "function" ? MODE.isTourShift(v) : MODE.isWorkShift(v);
      if (isTour) count++;
    }
    return count;
  }
  function expectedHours(y, m) {
    return MODE.expectedHours(y, m);
  }
  function expectedHoursFor(emp, y, m) {
    return typeof MODE.expectedHoursFor === "function" ? MODE.expectedHoursFor(emp, y, m) : MODE.expectedHours(y, m);
  }
  function holidaysForEmployee(emp, y) {
    if (typeof MODE.holidaysForEmployee === "function") return MODE.holidaysForEmployee(emp, y);
    return getLegalHolidays(y);
  }
  function isHolidayForEmployee(emp, dk) {
    const y = +dk.slice(0, 4);
    return holidaysForEmployee(emp, y).some((h) => h.date === dk);
  }
  function displayHolidays(y) {
    return typeof MODE.displayHolidays === "function" ? MODE.displayHolidays(y) : getLegalHolidays(y);
  }
  function leaveHours(st) {
    const days = typeof st.leaveDays === "number" ? st.leaveDays : st.co + st.cm;
    return Math.round(days * MODE.leaveHoursPerDay() * 10) / 10;
  }
  function effectiveExpected(expected, st) {
    const days = typeof st.leaveDays === "number" ? st.leaveDays : st.co + st.cm;
    return expected === null ? null : Math.max(0, Math.round((expected - days * MODE.leaveHoursPerDay()) * 10) / 10);
  }
  function resetModeCaches2() {
    if (MODE && typeof MODE.resetGenCache === "function") {
      try {
        MODE.resetGenCache();
      } catch (e) {
        console.warn("resetGenCache:", e);
      }
    }
  }
  var _bulkGenDepth = 0;
  function beginBulkGeneration2() {
    _bulkGenDepth++;
  }
  function endBulkGeneration2() {
    if (_bulkGenDepth > 0) _bulkGenDepth--;
  }
  function isBulkGeneration() {
    return _bulkGenDepth > 0;
  }
  function yieldToEventLoop2() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
  function startGeneration2() {
    const year = parseInt(document.getElementById("sel-year").value);
    const month = parseInt(document.getElementById("sel-month").value);
    const emps = state.employees;
    if (emps.length === 0) {
      setStatus2("Adaugă cel puțin un " + MODE.words.employee + ".", "warn");
      return;
    }
    resetModeCaches2();
    const genCtx = MODE.beginGeneration ? MODE.beginGeneration(emps) : {};
    if (genCtx === false) return;
    if (Object.keys(state.schedule).length > 0) {
      if (!confirm("Continuați generarea din următoarea zi liberă? (Zilele deja generate se păstrează.)")) return;
    }
    if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("generare");
    const empIdsCOCM = new Set(state.employees.map((e) => String(e.id)));
    const cleanCOCM = sanitizePreservedCOCM(genCOCM, state.employees);
    for (const dk in genCOCM) delete genCOCM[dk];
    for (const dk in cleanCOCM) genCOCM[dk] = cleanCOCM[dk];
    const monthPrefix = year + "-" + pad(month) + "-";
    for (const dk in genCOCM) {
      if (!dk.startsWith(monthPrefix)) continue;
      const day = state.schedule[dk];
      if (!day) {
        delete genCOCM[dk];
        continue;
      }
      for (const eid in genCOCM[dk]) {
        if (!empIdsCOCM.has(eid) || !Object.prototype.hasOwnProperty.call(day, eid) || !modeSnapshotLeaveValues().includes(day[eid])) delete genCOCM[dk][eid];
      }
      if (!Object.keys(genCOCM[dk]).length) delete genCOCM[dk];
    }
    for (const dk in state.schedule) {
      for (const eid in state.schedule[dk]) {
        const v = state.schedule[dk][eid];
        if (modeSnapshotLeaveValues().includes(v)) {
          if (!genCOCM[dk]) genCOCM[dk] = {};
          genCOCM[dk][eid] = v;
        }
      }
    }
    const dim = daysInMonth(year, month);
    let firstEmpty = dim + 1;
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(year, month, d);
      const dayData = state.schedule[dk];
      if (!dayData || Object.keys(dayData).length < emps.length) {
        firstEmpty = d;
        break;
      }
    }
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(year, month, d);
      if (genCOCM[dk]) {
        if (!state.schedule[dk]) state.schedule[dk] = {};
        for (const eid in genCOCM[dk]) {
          if (!(eid in state.schedule[dk])) {
            state.schedule[dk][eid] = genCOCM[dk][eid];
          }
        }
      }
    }
    for (let d = 1; d <= dim; d++) {
      const dk = dateKey(year, month, d);
      const dow = new Date(year, month - 1, d).getDay();
      if (dow === 6) {
        const fk = dateKey(year, month, d - 1);
        if (genCOCM[fk]) {
          for (const eid in genCOCM[fk]) {
            const v = genCOCM[fk][eid];
            if (modeWeekendExtendValues().includes(v)) {
              if (!state.schedule[dk]) state.schedule[dk] = {};
              if (!(eid in (state.schedule[dk] || {}))) state.schedule[dk][eid] = v;
            }
          }
        }
      } else if (dow === 0) {
        const fk = dateKey(year, month, d - 2);
        const mk = dateKey(year, month, d + 1);
        [fk, mk].forEach((k) => {
          if (genCOCM[k]) {
            for (const eid in genCOCM[k]) {
              const v = genCOCM[k][eid];
              if (modeWeekendExtendValues().includes(v)) {
                if (!state.schedule[dk]) state.schedule[dk] = {};
                if (!(eid in (state.schedule[dk] || {}))) state.schedule[dk][eid] = v;
              }
            }
          }
        });
      }
    }
    state.currentMonth = month;
    state.currentYear = year;
    if (MODE.commitGeneration) MODE.commitGeneration(genCtx);
    genDim = dim;
    genStats = MODE.initGenStats(year, month, firstEmpty, emps);
    genDay = firstEmpty;
    genYear = year;
    genMonth = month;
    updateButtons2();
    if (firstEmpty > dim) {
      markMonthGenerated2(year, month);
      setStatus2("Toate zilele sunt deja generate.", "info");
    } else {
      const remain = genDim - firstEmpty + 1;
      setStatus2("Generare pornită. Ziua " + firstEmpty + "/" + genDim + ". Apasă „Ziua " + firstEmpty + ' →" sau „Generare grafic totală (' + remain + ') →"', "info");
    }
    render2();
  }
  function generateDay(day) {
    if (day < 1 || day > genDim) return;
    const year = genYear, month = genMonth;
    const dk = dateKey(year, month, day);
    const preserved = { ...genCOCM[dk] || {} };
    if (state.schedule[dk]) {
      for (const eid in state.schedule[dk]) {
        const v = state.schedule[dk][eid];
        if (MODE.keepOnClear.includes(v) && !(eid in preserved)) preserved[eid] = v;
      }
    }
    const dt = new Date(year, month - 1, day);
    const weekend = dt.getDay() === 0 || dt.getDay() === 6;
    if (weekend) {
      const dow = dt.getDay();
      const adjKeys = [];
      if (dow === 6) adjKeys.push(dateKey(year, month, day - 1));
      else if (dow === 0) {
        adjKeys.push(dateKey(year, month, day - 2));
        adjKeys.push(dateKey(year, month, day + 1));
      }
      adjKeys.forEach((k) => {
        if (genCOCM[k]) {
          for (const eid in genCOCM[k]) {
            const v1 = genCOCM[k][eid];
            if (modeWeekendExtendValues().includes(v1) && !(eid in preserved)) preserved[eid] = v1;
          }
        }
        if (state.schedule && state.schedule[k]) {
          for (const eid in state.schedule[k]) {
            const v2 = state.schedule[k][eid];
            if (modeWeekendExtendValues().includes(v2) && !(eid in preserved)) preserved[eid] = v2;
          }
        }
      });
    }
    const pins = state.pinned && state.pinned[dk] || {};
    for (const eid in pins) preserved[eid] = pins[eid];
    state.schedule[dk] = {};
    for (const eid in preserved) state.schedule[dk][eid] = preserved[eid];
    const hasCOCM = Object.keys(preserved);
    const assigned = hasCOCM.map(Number);
    const emps = state.employees;
    const ctx = { dk, day, year, month, weekend, emps, hasCOCM, assigned };
    MODE.assignDay(ctx);
    emps.forEach((e) => {
      if (!assigned.includes(e.id)) state.schedule[dk][String(e.id)] = 0;
    });
    if (MODE.afterDay) MODE.afterDay(ctx);
    if (_bulkGenDepth === 0) globalThis.saveState();
  }
  function generateNextDay() {
    if (genDay < 1 || genDay > genDim) return;
    const day = genDay;
    if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, day);
    generateDay(day);
    genDay++;
    if (genDay > genDim) {
      genDay = genDim + 1;
      markMonthGenerated2(genYear, genMonth);
      updateButtons2();
      setStatus2("Grafic generat complet pentru " + getMonthName(genMonth) + " " + genYear + ".", "success");
    } else {
      updateButtons2();
      setStatus2("Generată ziua " + day + "/" + genDim + ". Apasă „Ziua " + genDay + ' →"', "info");
    }
    render2();
  }
  function generateAll2() {
    if (!genStats || genDay < 1 || genDay > genDim) return;
    const from = genDay;
    document.getElementById("btn-next-day").style.display = "none";
    document.getElementById("btn-generate-all").style.display = "none";
    if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, from);
    beginBulkGeneration2();
    try {
      for (let d = from; d <= genDim; d++) {
        generateDay(d);
        genDay = d + 1;
      }
    } finally {
      endBulkGeneration2();
    }
    genDay = genDim + 1;
    markMonthGenerated2(genYear, genMonth);
    updateButtons2();
    setStatus2("Generare grafic totală completă: zilele " + from + "–" + genDim + " generate.", "success");
    render2();
    if (!isBulkGeneration()) globalThis.saveState();
  }
  async function generateAllChunked2(opts = {}) {
    if (!genStats || genDay < 1 || genDay > genDim) return;
    const from = genDay;
    const chunk = Math.max(1, opts.chunkDays || 5);
    const label = opts.label || "";
    document.getElementById("btn-next-day").style.display = "none";
    document.getElementById("btn-generate-all").style.display = "none";
    if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, from);
    beginBulkGeneration2();
    try {
      for (let d = from; d <= genDim; d++) {
        generateDay(d);
        genDay = d + 1;
        if (d < genDim && (d - from + 1) % chunk === 0) {
          if (opts.onProgress) opts.onProgress(d, genDim, label);
          updateButtons2();
          await yieldToEventLoop2();
        }
      }
    } finally {
      endBulkGeneration2();
    }
    genDay = genDim + 1;
    markMonthGenerated2(genYear, genMonth);
    updateButtons2();
    setStatus2("Generare grafic totală completă: zilele " + from + "–" + genDim + " generate.", "success");
    render2();
    if (!isBulkGeneration()) globalThis.saveState();
  }
  function missingDaysInMonth2(year, month) {
    const n = state.employees.length;
    const dim = daysInMonth(year, month);
    const out = [];
    for (let d = 1; d <= dim; d++) {
      const day = state.schedule[dateKey(year, month, d)];
      if (!day || Object.keys(day).length < n) out.push(d);
    }
    return out;
  }
  function generateMissingDays2(year, month) {
    resetModeCaches2();
    const days = missingDaysInMonth2(year, month);
    if (!days.length) {
      markMonthGenerated2(year, month);
      return 0;
    }
    const prefix = monthKey(year, month) + "-";
    for (const dk in genCOCM) {
      if (dk.startsWith(prefix)) delete genCOCM[dk];
    }
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      for (const eid in state.schedule[dk]) {
        const v = state.schedule[dk][eid];
        if (modeSnapshotLeaveValues().includes(v)) {
          if (!genCOCM[dk]) genCOCM[dk] = {};
          genCOCM[dk][eid] = v;
        }
      }
    }
    const emps = state.employees;
    genYear = year;
    genMonth = month;
    genDim = daysInMonth(year, month);
    genDay = days[0];
    beginBulkGeneration2();
    try {
      for (const day of days) {
        genStats = MODE.resyncGenStats ? MODE.resyncGenStats(year, month, day) : MODE.initGenStats ? MODE.initGenStats(year, month, day, emps) : {};
        generateDay(day);
      }
    } finally {
      endBulkGeneration2();
      genDay = 0;
      genStats = null;
      genYear = 0;
      genMonth = 0;
      genDim = 0;
    }
    markMonthGenerated2(year, month);
    if (!isBulkGeneration()) globalThis.saveState();
    return days.length;
  }
  async function generateMissingDaysChunked2(year, month, opts = {}) {
    resetModeCaches2();
    const days = missingDaysInMonth2(year, month);
    if (!days.length) {
      markMonthGenerated2(year, month);
      return 0;
    }
    const prefix = monthKey(year, month) + "-";
    for (const dk in genCOCM) {
      if (dk.startsWith(prefix)) delete genCOCM[dk];
    }
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      for (const eid in state.schedule[dk]) {
        const v = state.schedule[dk][eid];
        if (modeSnapshotLeaveValues().includes(v)) {
          if (!genCOCM[dk]) genCOCM[dk] = {};
          genCOCM[dk][eid] = v;
        }
      }
    }
    const emps = state.employees;
    const chunk = Math.max(1, opts.chunkDays || 5);
    const label = opts.label || "";
    genYear = year;
    genMonth = month;
    genDim = daysInMonth(year, month);
    genDay = days[0];
    beginBulkGeneration2();
    try {
      for (let i = 0; i < days.length; i++) {
        const day = days[i];
        genStats = MODE.resyncGenStats ? MODE.resyncGenStats(year, month, day) : MODE.initGenStats ? MODE.initGenStats(year, month, day, emps) : {};
        generateDay(day);
        if (i + 1 < days.length && (i + 1) % chunk === 0) {
          if (opts.onProgress) opts.onProgress(i + 1, days.length, label);
          await yieldToEventLoop2();
        }
      }
    } finally {
      endBulkGeneration2();
      genDay = 0;
      genStats = null;
      genYear = 0;
      genMonth = 0;
      genDim = 0;
    }
    markMonthGenerated2(year, month);
    if (!isBulkGeneration()) globalThis.saveState();
    return days.length;
  }
  function prevDay() {
    if (genDay <= 1) return;
    const completed = isGenerationComplete();
    const day = completed ? genDim : genDay - 1;
    if (day < 1) return;
    if (completed && genDay <= genDim) genDay = genDim + 1;
    if (MODE.resyncGenStats) genStats = MODE.resyncGenStats(genYear, genMonth, day);
    generateDay(day);
    updateButtons2();
    setStatus2("Regenerată ziua " + day + "/" + genDim + ".", "info");
    render2();
  }
  var _statsCache = null;
  function getEmployeeStats(empId) {
    if (_statsCache) {
      const hit = _statsCache.get(empId);
      if (hit) return hit;
    }
    const counts = SHIFT_NAMES.map(() => 0);
    const prefix = state.currentYear + "-" + pad(state.currentMonth);
    for (const dk in state.schedule) {
      if (!dk.startsWith(prefix)) continue;
      const v = state.schedule[dk][String(empId)];
      if (v === null || v === void 0) continue;
      const parts = dk.split("-");
      const dow = new Date(+parts[0], +parts[1] - 1, +parts[2]).getDay();
      const isWeekend = dow === 0 || dow === 6;
      if (isWeekend && (MODE.weekendNoCount ? MODE.weekendNoCount.includes(v) : v >= 5)) continue;
      if (v >= 0 && v < counts.length) counts[v]++;
    }
    let hours = 0, worked = 0;
    for (let i = 0; i < counts.length; i++) {
      const h = SHIFT_HOURS[i] || 0;
      hours += counts[i] * h;
      if (h > 0) worked += counts[i];
    }
    if (MODE.adjustMonthHours) hours = MODE.adjustMonthHours(empId, state.currentYear, state.currentMonth, hours);
    const co = counts[modeCoValue()] || 0, cm = counts[modeCmValue()] || 0;
    let leaveDays;
    if (MODE.leaveCountsHolidays) {
      leaveDays = modeNormLeaveValues().reduce((n, v) => n + (counts[v] || 0), 0);
    } else {
      leaveDays = 0;
      const leaveVals = modeNormLeaveValues();
      const emp = state.employees.find((e) => e.id === empId);
      for (const dk in state.schedule) {
        if (!dk.startsWith(prefix)) continue;
        const v = state.schedule[dk][String(empId)];
        if (v === null || v === void 0 || !leaveVals.includes(v)) continue;
        const parts = dk.split("-");
        const dow = new Date(+parts[0], +parts[1] - 1, +parts[2]).getDay();
        if (dow === 0 || dow === 6) continue;
        if (isHolidayForEmployee(emp, dk)) continue;
        leaveDays++;
      }
    }
    const st = { counts, co, cm, leaveDays, hours, worked, total: worked + co };
    if (MODE.decorateStats) MODE.decorateStats(st, empId);
    if (_statsCache) _statsCache.set(empId, st);
    return st;
  }
  function renderTableSubRow(emp, sec, T, holidayByDay, y, m, dim) {
    const SR = T.subRow;
    const eid = Number(emp.id) || 0;
    let html = '<tr class="sub-row' + (SR.rowClass ? " " + SR.rowClass : "") + '">' + SR.head(emp, sec);
    for (let d = 1; d <= dim; d++) {
      const dow = new Date(y, m - 1, d).getDay();
      const ctx = { weekend: dow === 0 || dow === 6, holiday: !!holidayByDay.get(d) };
      const dk = dateKey(y, m, d);
      const sv = Number(SR.value(emp, dk, ctx)) || 0;
      const opts = SR.options(emp, dk, ctx) || [];
      const cls = SR.cellClass ? SR.cellClass(emp, dk, sv, ctx) : "";
      const subTip = SR.cellTip ? SR.cellTip(emp, dk, sv, ctx) : "";
      const selLabel = emp.name + " — " + dk + (SR.action === "consemn-change" ? " — consemn" : "");
      html += '<td class="' + cls + '"' + (subTip ? ' title="' + escAttr2(subTip) + '"' : "") + '><select aria-label="' + escAttr2(selLabel) + '" data-change="' + (SR.action || "subrow-change") + '" data-dk="' + dk + '" data-emp-id="' + eid + '">';
      for (const o of opts) {
        html += '<option value="' + o.v + '"' + (o.v === sv ? " selected" : "") + ">" + esc2(o.label) + "</option>";
      }
      const selOpt = opts.find((o) => o.v === sv);
      html += '</select><span class="print-shift">' + esc2(selOpt ? selOpt.label : String(sv)) + "</span>" + (SR.cellExtra ? SR.cellExtra(emp, dk, sv, ctx) : "") + "</td>";
    }
    html += (SR.tail ? SR.tail(emp, sec) : "<td></td><td></td><td></td>") + "</tr>";
    return html;
  }
  function shiftLabel(v) {
    const T = MODE.table || {};
    return Array.isArray(T.shiftLabels) && T.shiftLabels[v] != null ? T.shiftLabels[v] : SHIFT_NAMES[v];
  }
  function renderTable() {
    const thead = document.getElementById("table-head");
    const tbody = document.getElementById("table-body");
    const emptyEl = document.getElementById("empty-msg");
    const T = MODE.table;
    const m = state.currentMonth;
    const y = state.currentYear;
    const dim = daysInMonth(y, m);
    const emps = state.employees;
    const labels = Array.isArray(T.shiftLabels) ? T.shiftLabels : SHIFT_NAMES;
    const colspan = dim + T.fixedCols;
    const prefix = y + "-" + pad(m);
    const monthHolidays = displayHolidays(y).filter((h) => h.date.startsWith(prefix));
    const holidayByDay = new Map(monthHolidays.map((h) => [parseInt(h.date.slice(-2), 10), h.name]));
    let hhtml = '<tr><th scope="col" style="min-width:180px;white-space:nowrap">Nume Prenume</th>' + (T.extraHeader || "");
    for (let d = 1; d <= dim; d++) {
      const dow = new Date(y, m - 1, d).getDay();
      const dayName = ["D", "L", "M", "M", "J", "V", "S"][dow];
      const holidayName = holidayByDay.get(d);
      const cls = ["day-col", dow === 0 || dow === 6 ? "th-weekend" : "", holidayName ? "th-holiday" : ""].filter(Boolean).join(" ");
      const tip = holidayName ? ' data-tooltip="' + escAttr2(holidayName) + '"' : "";
      hhtml += '<th scope="col" class="' + cls + '"' + tip + ">" + d + "<br><small>" + dayName + "</small></th>";
    }
    hhtml += '<th scope="col" style="min-width:48px;width:48px">Lucrate</th><th scope="col" style="min-width:36px;width:36px;line-height:1.2">' + (T.leaveHeader || "CO<br>CM") + '</th><th scope="col" style="min-width:44px;width:44px">Normă</th></tr>';
    thead.innerHTML = hhtml;
    renderLegend(monthHolidays, y, m);
    renderHolidayList(monthHolidays, y, m);
    if (MODE.afterTableHead) MODE.afterTableHead(y, m);
    if (emps.length === 0) {
      tbody.innerHTML = "";
      emptyEl.innerHTML = "Adaugă " + MODE.words.employeesPl + " și generează graficul.";
      return;
    }
    emptyEl.innerHTML = "";
    let bhtml = "";
    T.sections(emps).forEach((sec) => {
      if (sec.emps.length === 0) return;
      if (sec.header) bhtml += '<tr class="group-header ' + sec.cls + '"><td colspan="' + colspan + '">' + sec.header + "</td></tr>";
      sec.emps.forEach((emp) => {
        const st = getEmployeeStats(emp.id);
        const empExpected = expectedHoursFor(emp, y, m);
        const cls = hoursCellClass(st.hours, empExpected, st);
        bhtml += "<tr>" + T.rowHead(emp, sec);
        for (let d = 1; d <= dim; d++) {
          const dow = new Date(y, m - 1, d).getDay();
          const dk = dateKey(y, m, d);
          let v = getShift2(dk, emp.id);
          if (v === null || v === void 0) v = 0;
          const weekend = dow === 0 || dow === 6;
          const displayV = weekend && T.weekendDisplayL.includes(v) ? 0 : v;
          const isPinned = !!(state.pinned && state.pinned[dk] && Object.prototype.hasOwnProperty.call(state.pinned[dk], String(emp.id)));
          const tdCls = ["shift-" + displayV, weekend ? "td-weekend" : "", holidayByDay.get(d) ? "td-holiday" : "", isPinned ? "pinned-cell" : ""].filter(Boolean).join(" ");
          const tipParts = [];
          if (T.cellTip) {
            const tip = T.cellTip(emp, dk, v);
            if (tip) tipParts.push(tip);
          }
          if (isPinned) tipParts.push(PIN_TIP);
          const cellTip = tipParts.join(" · ");
          bhtml += '<td class="' + tdCls + '"' + (cellTip ? ' title="' + escAttr2(cellTip) + '"' : "") + '><select aria-label="' + escAttr2(emp.name + " — " + dk) + '" data-change="shift-change" data-dk="' + dk + '" data-emp-id="' + (Number(emp.id) || 0) + '">';
          const shiftOrder = Array.isArray(T.shiftOrder) ? T.shiftOrder : labels.map((_, i) => i);
          const holidayForEmp = isHolidayForEmployee(emp, dk);
          for (const si of shiftOrder) {
            if (si < 0 || si >= labels.length) continue;
            if (si !== displayV) {
              if (weekend && T.weekendHide.includes(si)) continue;
              if (holidayForEmp && Array.isArray(T.holidayHide) && T.holidayHide.includes(si)) continue;
            }
            bhtml += '<option value="' + si + '"' + (si === displayV ? " selected" : "") + ">" + labels[si] + "</option>";
          }
          bhtml += '</select><span class="print-shift shift-' + displayV + '">' + labels[displayV] + "</span>" + (isPinned ? '<span class="pin-mark no-print" data-tooltip="' + escAttr2(PIN_TIP) + '">📌</span>' : "") + (T.cellExtra ? T.cellExtra(emp, dk, v, sec) : "") + "</td>";
        }
        bhtml += '<td class="' + cls + ' hours-cell">' + st.hours + "h</td>";
        bhtml += '<td class="hours" style="font-size:12px">' + leaveHours(st) + "h</td>";
        bhtml += '<td class="hours" style="font-size:12px;color:var(--text-muted)">' + (empExpected !== null ? empExpected + "h" : "—") + "</td></tr>";
        if (T.subRow) bhtml += renderTableSubRow(emp, sec, T, holidayByDay, y, m, dim);
      });
    });
    tbody.innerHTML = bhtml;
  }
  function renderLegend(monthHolidays, y, m) {
    const legendEl = document.getElementById("table-legend");
    if (!legendEl) return;
    const groups = MODE.legendGroups;
    if (!Array.isArray(groups)) {
      legendEl.innerHTML = '<span style="font-weight:700;color:var(--text-muted);margin-right:4px">Legendă:</span>' + MODE.legend.map(
        ([cls, txt, style]) => '<span class="shift-pill' + (cls ? " " + cls : "") + '" style="padding:2px 8px;font-size:11px' + (style ? ";" + style : "") + '">' + txt + "</span>"
      ).join(" ");
      return;
    }
    const pill = ([cls, txt, style]) => '<span class="shift-pill' + (cls ? " " + cls : "") + '" style="padding:2px 8px;font-size:11px' + (style ? ";" + style : "") + '">' + txt + "</span>";
    let html = '<div class="legend-panel"><button type="button" class="legend-toggle" data-action="toggle-legend" aria-expanded="' + (legendOpen ? "true" : "false") + '">🏷️ Legendă <span style="font-size:11px">' + (legendOpen ? "▾" : "▸") + "</span></button>";
    if (legendOpen) {
      html += '<div class="legend-grid">';
      groups.forEach((g) => {
        if (g.holidays && (!monthHolidays || !monthHolidays.length)) return;
        html += '<div class="legend-col"><div class="legend-col-title">' + esc2(g.title) + '</div><div class="legend-items">';
        if (g.holidays) {
          html += '<div id="legend-holidays" class="legend-holidays"></div>';
        } else {
          (g.items || []).forEach((i) => {
            if (MODE.legend[i]) html += pill(MODE.legend[i]);
          });
        }
        html += "</div></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    legendEl.innerHTML = html;
  }
  function toggleLegend() {
    legendOpen = !legendOpen;
    render2();
  }
  function renderSummary() {
    const container = document.getElementById("summary");
    if (state.employees.length === 0) {
      container.innerHTML = "";
      return;
    }
    const expected = expectedHours(state.currentYear, state.currentMonth);
    const mn = getMonthName(state.currentMonth);
    const sectionStyle = "display:flex;align-items:center;gap:8px;margin:14px 0 6px;cursor:pointer;user-select:none";
    const btnStyle = "background:none;border:none;font-size:12px;cursor:pointer;color:var(--text-muted);padding:2px 6px;border-radius:4px;border:1px solid var(--border)";
    let html = MODE.summary.info(expected, mn);
    const cardsOpen = summaryCardsOpen;
    html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-cards"><button id="sum-cards-btn" aria-expanded="' + (cardsOpen ? "true" : "false") + '" aria-controls="sum-cards" style="' + btnStyle + '">' + (cardsOpen ? "▼" : "▶") + '</button><span style="font-size:14px;font-weight:700;color:var(--heading)">Carduri ' + MODE.words.employeesPl + "</span></div>";
    html += '<div id="sum-cards" style="display:' + (cardsOpen ? "" : "none") + '">';
    html += '<div class="summary-grid">';
    state.employees.forEach((emp) => {
      const st = getEmployeeStats(emp.id);
      const effExpected = effectiveExpected(expectedHoursFor(emp, state.currentYear, state.currentMonth), st);
      const verdict = classifyHours2(st.hours, effExpected);
      const pct = effExpected !== null ? Math.round(st.hours / effExpected * 100) : null;
      let cardCls = "emp-card";
      if (verdict === "warn") cardCls += " warn";
      else if (verdict === "over" || verdict === "under") cardCls += " bad";
      const holCount = holidayShiftsCount(emp.id, state.currentYear, state.currentMonth);
      const pills = MODE.summary.cardPills(emp, st, holCount);
      html += '<div class="' + cardCls + '"><div class="emp-card-header">' + MODE.summary.cardHeader(emp) + '</div><div class="emp-card-hours"><strong>' + st.hours + "h</strong>" + (effExpected !== null ? " / " + effExpected + "h (" + pct + "%)" : " — normă necunoscută") + "</div>" + (MODE.summary.cardExtra ? MODE.summary.cardExtra(emp, st) : "") + '<div class="shift-pills">' + (pills.length ? pills.join("") : '<span style="color:var(--empty);font-size:11px">—</span>') + "</div></div>";
    });
    html += "</div></div>";
    const tableOpen = summaryTableOpen;
    html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-table"><button id="sum-table-btn" aria-expanded="' + (tableOpen ? "true" : "false") + '" aria-controls="sum-table" style="' + btnStyle + '">' + (tableOpen ? "▼" : "▶") + '</button><span style="font-size:14px;font-weight:700;color:var(--heading)">Statistici ture — ' + mn + " " + state.currentYear + "</span></div>";
    html += '<div id="sum-table" style="display:' + (tableOpen ? "" : "none") + '">';
    html += MODE.summary.statsTable(expected);
    html += "</div>";
    if (typeof MODE.summary.statsTableYear === "function") {
      const yearHtml = MODE.summary.statsTableYear(state.currentYear, state.currentMonth);
      if (yearHtml) {
        const yearOpen = summaryYearOpen;
        const scope = state.currentMonth === 1 ? mn.slice(0, 3) : "Ian–" + mn.slice(0, 3);
        html += '<div style="' + sectionStyle + '" data-action="toggle-summary" data-summary="sum-year"><button id="sum-year-btn" aria-expanded="' + (yearOpen ? "true" : "false") + '" aria-controls="sum-year" style="' + btnStyle + '">' + (yearOpen ? "▼" : "▶") + '</button><span style="font-size:14px;font-weight:700;color:var(--heading)">Statistici ture — anul ' + state.currentYear + " (" + scope + ")</span></div>";
        html += '<div id="sum-year" style="display:' + (yearOpen ? "" : "none") + '">' + yearHtml + "</div>";
      }
    }
    container.innerHTML = html;
  }
  function statRowInfo2(emp, expected) {
    const st = getEmployeeStats(emp.id);
    const empExpected = expectedHoursFor(emp, state.currentYear, state.currentMonth);
    const effExpected = effectiveExpected(empExpected, st);
    const diff = effExpected !== null ? st.hours - effExpected : null;
    const diffStr = diff === null ? "—" : diff === 0 ? "=" : diff > 0 ? "+" + diff + "h" : diff + "h";
    const verdict = classifyHours2(st.hours, effExpected);
    const rowCls = verdict === "over" || verdict === "under" ? "stat-row-bad" : verdict === "warn" ? "stat-row-warn" : "stat-row-ok";
    const hoursCls = verdict === "over" || verdict === "under" ? "stat-hours-bad" : verdict === "warn" ? "stat-hours-warn" : "stat-hours-ok";
    const holCount = holidayShiftsCount(emp.id, state.currentYear, state.currentMonth);
    return { st, effExpected, diffStr, rowCls, hoursCls, holCount };
  }
  function exportExcel() {
    if (typeof ExcelJS === "undefined") {
      setStatus2("Biblioteca Excel nu este disponibilă.", "err");
      return;
    }
    const X = MODE.excel;
    const emps = state.employees;
    const m = state.currentMonth, y = state.currentYear;
    const dim = daysInMonth(y, m);
    const mn = getMonthName(m);
    if (emps.length === 0) {
      setStatus2("Niciun " + MODE.words.employee + " de exportat.", "warn");
      return;
    }
    const expected = expectedHours(y, m);
    const DAY_NAMES = ["D", "L", "M", "M", "J", "V", "S"];
    const shiftFill = {
      0: { bg: "F0F0F0", fg: "666666" },
      1: { bg: "D6EAF8", fg: "1A5276" },
      2: { bg: "FDEBD0", fg: "935116" },
      3: { bg: "AED6F1", fg: "154360" },
      4: { bg: "FAD7A0", fg: "7E4D0E" },
      5: { bg: "E8D5F5", fg: "6C3483" },
      6: { bg: "E8E8E8", fg: "555555" },
      7: { bg: "F0F4F8", fg: "2C3E50" },
      8: { bg: "D5F5E3", fg: "1A7A3A" },
      9: { bg: "FFF3B0", fg: "7D6608" },
      10: { bg: "FADBD8", fg: "922B21" },
      11: { bg: "D5DBDB", fg: "4A5568" },
      12: { bg: "E8E8E8", fg: "555555" },
      13: { bg: "E8D5F5", fg: "6C3483" },
      14: { bg: "D6EAF8", fg: "1A5276" },
      15: { bg: "F5CBA7", fg: "7E4D0E" },
      16: { bg: "D5DBDB", fg: "2C3E50" },
      17: { bg: "F9E79F", fg: "7D6608" },
      18: { bg: "D5F5E3", fg: "1A7A3A" },
      19: { bg: "D4F1F4", fg: "0B5563" }
    };
    const argb = (c) => "FF" + c;
    const fill = (bg) => ({ type: "pattern", pattern: "solid", fgColor: { argb: argb(bg) } });
    const fnt = (fg, bold, sz, italic) => ({ color: { argb: argb(fg) }, bold: !!bold, size: sz || 10, italic: !!italic });
    const aln = (h, v, wrap) => ({ horizontal: h || "center", vertical: v || "middle", wrapText: !!wrap });
    const EMOJI_SPLIT = /([\u{1F000}-\u{1FAFF}\u2600-\u27BF]\uFE0F?)/gu;
    const EMOJI_TEST = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u;
    const withIconFont = (value, baseFont) => {
      if (typeof value !== "string" || !EMOJI_TEST.test(value)) return value;
      return { richText: value.split(EMOJI_SPLIT).filter(Boolean).map((text) => ({
        text,
        font: EMOJI_TEST.test(text) ? Object.assign({}, baseFont, { name: "Segoe UI Emoji" }) : baseFont
      })) };
    };
    const gridLine = { style: "thin", color: { argb: "FF8C8C8C" } };
    const gridBorder = { top: gridLine, left: gridLine, bottom: gridLine, right: gridLine };
    const nExtra = X.extraHeaders.length;
    const firstDay = 1 + nExtra, lastDay = firstDay + dim - 1;
    const colLucrate = lastDay + 1, colCOCM = lastDay + 2, colHoliday = lastDay + 3, colNorma = lastDay + 4;
    const extraTotalHeaders = X.extraTotalHeaders || [];
    const colExtraTotal0 = colNorma + 1;
    const totalCols = colNorma + 1 + extraTotalHeaders.length;
    (async () => {
      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet(mn + " " + y, { pageSetup: { paperSize: 13, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
      ws.getColumn(1).width = 22;
      X.extraWidths.forEach((w, i2) => {
        ws.getColumn(2 + i2).width = w;
      });
      for (let d = 1; d <= dim; d++) ws.getColumn(firstDay + d).width = 4.5;
      ws.getColumn(colLucrate + 1).width = 9;
      ws.getColumn(colCOCM + 1).width = 7;
      ws.getColumn(colHoliday + 1).width = 7;
      ws.getColumn(colNorma + 1).width = 7;
      extraTotalHeaders.forEach((h, i2) => {
        ws.getColumn(colExtraTotal0 + i2 + 1).width = 8;
      });
      const logoId = wb.addImage({ base64: LOGO_B64, extension: "png" });
      ws.addImage(logoId, { tl: { col: 0, row: 0 }, ext: { width: 160, height: 84 } });
      ws.getRow(1).height = 60;
      const tc = ws.getCell(1, firstDay + 1);
      tc.value = X.title(mn, y);
      tc.font = fnt("2C3E50", true, 16);
      tc.alignment = aln("left", "middle");
      ws.mergeCells(1, firstDay + 1, 1, totalCols);
      ws.getRow(2).height = 16;
      const org = getOrg2();
      const sc = ws.getCell(2, firstDay + 1);
      sc.value = X.subtitle(org);
      sc.font = fnt("7F8C8D", false, 10, true);
      sc.alignment = aln("left", "middle");
      ws.mergeCells(2, firstDay + 1, 2, totalCols);
      ws.getRow(3).height = 14;
      const nc0 = ws.getCell(3, 1);
      nc0.value = X.normLine(mn, y, expected);
      nc0.font = fnt("555555", false, 9);
      nc0.alignment = aln("left", "middle");
      ws.mergeCells(3, 1, 3, totalCols);
      ws.getRow(4).height = 6;
      const HDR = 5;
      ws.getRow(HDR).height = 28;
      const setHdr = (r, c, v, wknd, holiday) => {
        const cl = ws.getCell(r, c);
        const hf = fnt("FFFFFF", true, 9);
        cl.value = withIconFont(v, hf);
        cl.font = hf;
        cl.fill = fill(holiday ? "8A6510" : wknd ? "4A2C2C" : "2C3E50");
        cl.alignment = aln("center", "middle", true);
      };
      setHdr(HDR, 1, "Nume Prenume");
      X.extraHeaders.forEach((h, i2) => setHdr(HDR, 2 + i2, h));
      const yearHolidays = new Set(displayHolidays(y).map((h) => h.date));
      for (let d = 1; d <= dim; d++) {
        const dow = new Date(y, m - 1, d).getDay();
        setHdr(HDR, firstDay + d, d + "\n" + DAY_NAMES[dow], dow === 0 || dow === 6, yearHolidays.has(dateKey(y, m, d)));
      }
      setHdr(HDR, colLucrate + 1, "Lucrate");
      setHdr(HDR, colCOCM + 1, X.leaveHeader || "CO/CM");
      setHdr(HDR, colHoliday + 1, "Sărb.");
      setHdr(HDR, colNorma + 1, "Normă");
      extraTotalHeaders.forEach((h, i2) => setHdr(HDR, colExtraTotal0 + i2 + 1, h));
      let R = HDR + 1;
      const groupRows = /* @__PURE__ */ new Set();
      MODE.table.sections(emps).forEach((sec) => {
        if (!sec.emps.length) return;
        if (sec.header) {
          groupRows.add(R);
          ws.getRow(R).height = 16;
          for (let c = 1; c <= totalCols; c++) {
            const cell = ws.getCell(R, c);
            cell.fill = fill(sec.xls.bg);
            cell.font = fnt(sec.xls.fg, true, 9);
            cell.alignment = aln(c === 1 ? "left" : "center", "middle");
            if (c === 1) cell.value = sec.header;
          }
          ws.mergeCells(R, 1, R, totalCols);
          R++;
        }
        sec.emps.forEach((emp) => {
          const st = getEmployeeStats(emp.id);
          const empExpected = expectedHoursFor(emp, y, m);
          const effExpected = effectiveExpected(empExpected, st);
          const diff = effExpected !== null ? st.hours - effExpected : 0;
          const hBg = effExpected === null ? "F8F9FB" : diff === 0 ? "E8F8F0" : diff > 0 ? "FDE8E8" : diff >= -16 ? "FFF8E1" : "FDE8E8";
          const hFg = effExpected === null ? "555555" : diff === 0 ? "1A7A3A" : diff > 0 ? "C0392B" : diff >= -16 ? "B7770D" : "C0392B";
          ws.getRow(R).height = 15;
          const c1 = ws.getCell(R, 1);
          c1.value = emp.name;
          c1.font = fnt("1A1A2E", true, 9);
          c1.fill = fill("FFFFFF");
          c1.alignment = aln("left", "middle");
          X.extraCells(emp, sec).forEach((spec, i2) => {
            const cx = ws.getCell(R, 2 + i2);
            cx.value = spec.value;
            cx.font = fnt(spec.fg, false, 8);
            cx.fill = fill("F8F9FB");
            cx.alignment = aln("center", "middle");
          });
          for (let d = 1; d <= dim; d++) {
            const dow = new Date(y, m - 1, d).getDay(), isW = dow === 0 || dow === 6;
            const dk = dateKey(y, m, d);
            const v = getShift2(dk, emp.id), rawSv = v !== null ? v : 0;
            const sv = isW && X.weekendToL.includes(rawSv) ? 0 : rawSv;
            const ss = shiftFill[sv], bg = isW && sv === 0 ? "FCE4E4" : ss.bg, fg = isW && sv === 0 ? "999999" : ss.fg;
            const dc = ws.getCell(R, firstDay + d);
            dc.value = X.dayText(emp, dk, sv, sec);
            dc.font = fnt(fg, true, 8);
            dc.fill = fill(bg);
            if (X.cellNote) {
              const nt = X.cellNote(emp, dk, sv);
              if (nt) dc.note = nt;
            }
            const twoLines = typeof dc.value === "string" && dc.value.includes("\n");
            dc.alignment = aln("center", "middle", twoLines);
            if (twoLines) ws.getRow(R).height = 24;
            if (yearHolidays.has(dk)) {
              const hb = { style: "thick", color: { argb: "FFD4A017" } };
              dc.border = { top: hb, bottom: hb, left: hb, right: hb };
            }
          }
          const lc2 = ws.getCell(R, colLucrate + 1);
          lc2.value = st.hours;
          lc2.font = fnt(hFg, true, 9);
          lc2.fill = fill(hBg);
          lc2.alignment = aln("center", "middle");
          const cc = ws.getCell(R, colCOCM + 1);
          cc.value = leaveHours(st);
          cc.font = fnt("6C3483", false, 9);
          cc.fill = fill("F5EEF8");
          cc.alignment = aln("center", "middle");
          const holCount1 = holidayShiftsCount(emp.id, y, m);
          const hcc = ws.getCell(R, colHoliday + 1);
          hcc.value = holCount1 || 0;
          hcc.font = fnt(holCount1 ? "8A6510" : "AAAAAA", !!holCount1, 9);
          hcc.fill = fill(holCount1 ? "FDF3D0" : "F8F9FB");
          hcc.alignment = aln("center", "middle");
          const nc = ws.getCell(R, colNorma + 1);
          nc.value = effExpected !== null ? effExpected : "-";
          nc.font = fnt("7F8C8D", false, 9);
          nc.fill = fill("F8F9FB");
          nc.alignment = aln("center", "middle");
          if (X.extraTotalCells) {
            X.extraTotalCells(emp, st).forEach((spec, i2) => {
              const ex = ws.getCell(R, colExtraTotal0 + i2 + 1);
              ex.value = spec.value;
              ex.font = fnt(spec.fg || "2C3E50", false, 9);
              ex.fill = fill(spec.bg || "F8F9FB");
              ex.alignment = aln("center", "middle");
            });
          }
          const SRX = X.subRow;
          if (SRX) {
            R++;
            ws.getRow(R).height = 15;
            const sx1 = ws.getCell(R, 1);
            sx1.value = SRX.label(emp);
            sx1.font = fnt("4A5568", true, 9);
            sx1.fill = fill("F7FAFC");
            sx1.alignment = aln("left", "middle");
            for (let d = 1; d <= dim; d++) {
              const dow = new Date(y, m - 1, d).getDay(), isW = dow === 0 || dow === 6;
              const dk = dateKey(y, m, d);
              const cv = SRX.value(emp, dk);
              const stl = SRX.dayStyle ? SRX.dayStyle(cv, isW) : { bg: "F7FAFC", fg: "4A5568" };
              const dc = ws.getCell(R, firstDay + d);
              dc.value = SRX.dayText(cv);
              dc.font = fnt(stl.fg, true, 8);
              dc.fill = fill(isW && !cv ? "FCE4E4" : stl.bg);
              dc.alignment = aln("center", "middle");
              if (SRX.cellNote) {
                const nt = SRX.cellNote(emp, dk);
                if (nt) dc.note = nt;
              }
            }
            const sxTail = SRX.summary ? SRX.summary(emp, st) : ["", "", "", ""];
            [colLucrate, colCOCM, colHoliday, colNorma].forEach((cc2, i2) => {
              const cell = ws.getCell(R, cc2 + 1);
              cell.value = sxTail[i2] === void 0 ? "" : sxTail[i2];
              cell.font = fnt("4A5568", false, 9);
              cell.fill = fill("F7FAFC");
              cell.alignment = aln("center", "middle");
            });
          }
          R++;
        });
      });
      for (let rr = HDR; rr < R; rr++) {
        if (groupRows.has(rr)) continue;
        for (let cc = 1; cc <= totalCols; cc++) {
          const cell = ws.getCell(rr, cc);
          const old = cell.border || {};
          cell.border = {
            top: old.top || gridBorder.top,
            left: old.left || gridBorder.left,
            bottom: old.bottom || gridBorder.bottom,
            right: old.right || gridBorder.right
          };
        }
      }
      R++;
      ws.getRow(R).height = 22;
      var lc = ws.getCell(R, 1);
      lc.value = "Legendă:";
      lc.font = fnt("2C3E50", true, 10);
      ws.mergeCells(R, 1, R, 2);
      var li = X.legend;
      var legendGroups = Array.isArray(MODE.legendGroups) ? MODE.legendGroups : null;
      var activeGroups = legendGroups ? legendGroups.map(function(g) {
        return { title: g.title, items: (g.items || []).map(function(i2) {
          return li[i2];
        }).filter(Boolean) };
      }).filter(function(g) {
        return g.items.length;
      }) : [];
      if (activeGroups.length) {
        var groupCols = Math.max(3, Math.min(6, Math.floor((totalCols - 3) / activeGroups.length)));
        var groupStep = groupCols + 1;
        var maxItems = 0;
        ws.getRow(R + 1).height = 18;
        activeGroups.forEach(function(g, gi) {
          var c0 = 3 + gi * groupStep;
          var titleBg = g.title.indexOf("Consemn") >= 0 ? "6C3483" : g.title.indexOf("Absen") >= 0 ? "1A7A3A" : g.title.indexOf("Zile") >= 0 ? "8A6510" : "1A5276";
          ws.mergeCells(R + 1, c0, R + 1, c0 + groupCols - 1);
          var tc2 = ws.getCell(R + 1, c0);
          const gf = fnt("FFFFFF", true, 9);
          tc2.value = withIconFont(g.title, gf);
          tc2.font = gf;
          tc2.fill = fill(titleBg);
          tc2.alignment = aln("center", "middle");
          maxItems = Math.max(maxItems, g.items.length);
          g.items.forEach(function(item, ii) {
            var rr = R + 2 + ii;
            ws.getRow(rr).height = 30;
            ws.mergeCells(rr, c0, rr, c0 + groupCols - 1);
            var cw2 = ws.getCell(rr, c0);
            const lf2 = fnt(item[2], true, 9);
            cw2.value = withIconFont(item[0], lf2);
            cw2.font = lf2;
            cw2.fill = fill(item[1]);
            cw2.alignment = aln("center", "middle", true);
          });
        });
        R += maxItems + 1;
      } else if (X.legendWrap) {
        var legendPerRow = Math.max(1, Math.floor((totalCols - 2) / 3));
        li.forEach(function(item, idx) {
          var rr = R + Math.floor(idx / legendPerRow);
          var ci2 = 3 + idx % legendPerRow * 3;
          ws.mergeCells(rr, ci2, rr, ci2 + 2);
          var cw2 = ws.getCell(rr, ci2);
          const lf2 = fnt(item[2], true, 9);
          cw2.value = withIconFont(item[0], lf2);
          cw2.font = lf2;
          cw2.fill = fill(item[1]);
          cw2.alignment = aln("center", "middle");
        });
        R += Math.ceil(li.length / legendPerRow) - 1;
      } else {
        for (var i = 0, ci = 3; i < li.length; i++, ci += 3) {
          ws.mergeCells(R, ci, R, ci + 2);
          var cw = ws.getCell(R, ci);
          var lf = fnt(li[i][2], true, 9);
          cw.value = withIconFont(li[i][0], lf);
          cw.font = lf;
          cw.fill = fill(li[i][1]);
          cw.alignment = aln("center", "middle");
        }
      }
      const monthHolidaysXls = displayHolidays(y).filter((h) => h.date.startsWith(y + "-" + pad(m)));
      if (monthHolidaysXls.length) {
        R++;
        ws.getRow(R).height = 18;
        const hl = ws.getCell(R, 1);
        const hlf = fnt("8A6510", true, 9);
        hl.value = withIconFont("🎉 Zile libere " + mn + ":", hlf);
        hl.font = hlf;
        ws.mergeCells(R, 1, R, 2);
        const hv = ws.getCell(R, 3);
        hv.value = monthHolidaysXls.map((h) => parseInt(h.date.slice(-2), 10) + " — " + h.name).join("   •   ");
        hv.font = fnt("8A6510", false, 9);
        hv.fill = fill("FDF3D0");
        hv.alignment = aln("left", "middle", true);
        ws.mergeCells(R, 3, R, totalCols);
      }
      R += 2;
      const sigs = X.signatures();
      const step = sigs.length ? Math.floor(totalCols / sigs.length) : 0;
      sigs.forEach((sig, i2) => {
        const c = 1 + i2 * step;
        const r1 = ws.getCell(R, c);
        r1.value = sig[0];
        r1.font = fnt("2C3E50", true, 9);
        r1.alignment = aln("center", "middle");
        ws.mergeCells(R, c, R, c + step - 1);
        const r2 = ws.getCell(R + 1, c);
        r2.value = sig[1];
        r2.font = fnt("555555", false, 9);
        r2.alignment = aln("center", "middle");
        ws.mergeCells(R + 1, c, R + 1, c + step - 1);
      });
      const buffer = await wb.xlsx.writeBuffer();
      const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "grafic_ture_" + y + "_" + pad(m) + ".xlsx";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus2("Excel generat cu logo și stiluri.", "success");
    })().catch((e) => setStatus2("Eroare Excel: " + e.message, "err"));
  }
  function syncLastEmployeeId2(s) {
    return globalThis.GT.adopt.syncLastEmployeeId(s);
  }
  function nextEmployeeId2() {
    return globalThis.GT.adopt.nextEmployeeId(state);
  }
  function pruneEmployeeMaps2(s) {
    return globalThis.GT.adopt.pruneEmployeeMaps(s);
  }
  function sanitizeEmployees2(emps) {
    return globalThis.GT.domain.sanitizeEmployees(emps, validationDeps());
  }
  function coerceShiftValue2(v, maxV) {
    return globalThis.GT.domain.coerceShiftValue(v, maxV, validationDeps());
  }
  function invalidImportMessage2(n) {
    return globalThis.GT.domain.invalidImportMessage(n);
  }
  function sanitizeSchedule2(schedule) {
    return globalThis.GT.domain.sanitizeSchedule(schedule, validationDeps());
  }
  function adoptState2(s) {
    const dropped = globalThis.GT.adopt.adoptState(s, {
      ...validationDeps(),
      migrateState: (s2) => migrateState(s2)
    });
    s.preservedCOCM = sanitizePreservedCOCM(s.preservedCOCM, s.employees);
    try {
      if (globalThis.GT && globalThis.GT.runtime && typeof globalThis.GT.runtime.setGenCOCM === "function") {
        globalThis.GT.runtime.setGenCOCM(s.preservedCOCM);
      }
    } catch (e) {
    }
    return dropped;
  }
  function applyJSON(text) {
    resetModeCaches2();
    try {
      const data = JSON.parse(text);
      if (MODE.looksForeign(data)) {
        setStatus2(MODE.foreignFileMessage, "err");
        return;
      }
      const looksLikeFullBackup = data.type === "full" || "genStats" in data || "genDay" in data;
      const looksLikeMonth = data.type === "month" || !looksLikeFullBackup && data.schedule && typeof data.schedule === "object" && Array.isArray(data.employees);
      if (looksLikeMonth) {
        const year = parseInt(data.year ?? data.currentYear, 10);
        const month = parseInt(data.month ?? data.currentMonth, 10);
        if (!(year >= 1900 && year <= 2099) || !(month >= 1 && month <= 12)) {
          setStatus2("Fișier invalid — lipsește luna/anul sau nu sunt valide.", "err");
          return;
        }
        if (!data.schedule || typeof data.schedule !== "object") {
          setStatus2("Fișier invalid — lipsește graficul (schedule).", "err");
          return;
        }
        const clean = sanitizeSchedule2(data.schedule);
        if (!Object.keys(clean.schedule).length) {
          setStatus2("Fișier invalid — nu conține nicio zi de grafic validă.", "err");
          return;
        }
        const fileEmps = Array.isArray(data.employees) ? sanitizeEmployees2(data.employees) : null;
        if (fileEmps) {
          const localById = new Map(state.employees.map((e) => [e.id, e.name]));
          const conflicts = fileEmps.filter((e) => localById.has(e.id) && localById.get(e.id) !== e.name).map((e) => e.name + " (local: " + localById.get(e.id) + ")");
          if (conflicts.length && !confirm("Fișierul conține " + MODE.words.employeesPl + " cu alt nume dar același id ca cei locali:\n" + conflicts.join(", ") + "\nTurele lor din fișier ar putea ajunge pe persoana greșită. Continuați?")) return;
        }
        const prefix = year + "-" + pad(month);
        const existingDays = Object.keys(state.schedule).filter((k) => k.startsWith(prefix)).length;
        if (existingDays && !confirm("Luna " + getMonthName(month) + " " + year + " are deja " + existingDays + " zile în grafic. Importul le înlocuiește definitiv. Continui?")) return;
        if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("import-luna");
        for (const dk in state.schedule) {
          if (dk.startsWith(prefix)) delete state.schedule[dk];
        }
        for (const dk in clean.schedule) {
          state.schedule[dk] = clean.schedule[dk];
        }
        for (const dk in genCOCM) {
          if (dk.startsWith(prefix)) delete genCOCM[dk];
        }
        const fileCOCM = sanitizePreservedCOCM(data.preservedCOCM, state.employees.concat(fileEmps || []));
        for (const dk in fileCOCM) {
          if (dk.startsWith(prefix)) genCOCM[dk] = fileCOCM[dk];
        }
        state.preservedCOCM = genCOCM;
        if (!state.pinned) state.pinned = {};
        for (const dk in state.pinned) {
          if (dk.startsWith(prefix)) delete state.pinned[dk];
        }
        if (data.pinned) {
          const p = sanitizePinned2(data.pinned);
          for (const dk in p) {
            if (dk.startsWith(prefix)) state.pinned[dk] = p[dk];
          }
        }
        if (state.consemn) {
          for (const dk in state.consemn) {
            if (dk.startsWith(prefix)) delete state.consemn[dk];
          }
          if (data.consemn && typeof data.consemn === "object") {
            for (const dk in data.consemn) {
              if (!dk.startsWith(prefix) || !isValidDateKey(dk)) continue;
              const src = data.consemn[dk];
              if (!src || typeof src !== "object") continue;
              state.consemn[dk] = Object.assign({}, src);
            }
          }
        }
        if (state.extraHours) {
          delete state.extraHours[prefix];
          const srcExtra = data.extraHours && data.extraHours[prefix];
          if (srcExtra && typeof srcExtra === "object" && !Array.isArray(srcExtra)) {
            const cleanExtra = {};
            for (const eid in srcExtra) {
              const v = Number(String(srcExtra[eid]).replace(",", "."));
              if (Number.isFinite(v) && v > 0) cleanExtra[String(eid)] = Math.round(v * 10) / 10;
            }
            if (Object.keys(cleanExtra).length) state.extraHours[prefix] = cleanExtra;
          }
        }
        if (fileEmps) {
          const existingIds = new Set(state.employees.map((e) => e.id));
          fileEmps.forEach((emp) => {
            if (!existingIds.has(emp.id)) state.employees.push(emp);
          });
        }
        if (data.org && data.org.sefFOL && !loadOrg()) saveOrg(data.org);
        state.currentMonth = month;
        state.currentYear = year;
        document.getElementById("sel-month").value = month;
        document.getElementById("sel-year").value = year;
        genDay = 0;
        genStats = null;
        genYear = 0;
        genMonth = 0;
        genDim = 0;
        adoptState2(state);
        if (monthFullyFilled2(state, year, month)) markMonthGenerated2(year, month);
        else unmarkMonthGenerated(year, month);
        globalThis.saveState();
        render2();
        updateButtons2();
        setStatus2(
          "Luna " + getMonthName(month) + " " + year + " încărcată din fișier." + (clean.dropped ? " " + invalidImportMessage2(clean.dropped) : ""),
          clean.dropped ? "warn" : "success"
        );
        return;
      }
      if (!data.employees || !Array.isArray(data.employees)) {
        setStatus2("Fișier JSON invalid.", "err");
        return;
      }
      if (typeof versionAutoSnapshot === "function") versionAutoSnapshot("import-backup");
      const previousVersions = Array.isArray(state.versions) ? state.versions.slice() : null;
      state = data;
      if (Array.isArray(previousVersions) && Array.isArray(state.versions)) {
        const auto = previousVersions.filter((v) => v && v.status === "auto").slice(-1)[0];
        if (auto) state.versions.unshift(auto);
      } else if (Array.isArray(previousVersions) && !Array.isArray(state.versions)) {
        state.versions = previousVersions;
      }
      genCOCM = data.preservedCOCM || {};
      genDay = data.genDay || 0;
      genStats = data.genStats || null;
      genYear = data.genYear || 0;
      genMonth = data.genMonth || 0;
      genDim = data.genDim || 0;
      const droppedFull = adoptState2(state);
      if (data.org && data.org.sefFOL && !loadOrg()) saveOrg(data.org);
      if (MODE.beforeRestoreSave) MODE.beforeRestoreSave();
      globalThis.saveState();
      document.getElementById("sel-month").value = state.currentMonth || 1;
      document.getElementById("sel-year").value = state.currentYear || (/* @__PURE__ */ new Date()).getFullYear();
      if (MODE.afterRestoreUI) MODE.afterRestoreUI();
      render2();
      updateButtons2();
      setStatus2(
        "Baza de date restaurată din fișier." + (droppedFull ? " " + invalidImportMessage2(droppedFull) : ""),
        droppedFull ? "warn" : "success"
      );
    } catch (err) {
      setStatus2("Eroare la citirea fișierului.", "err");
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    const logoEl = document.getElementById("header-logo");
    if (logoEl) logoEl.src = "data:image/png;base64," + LOGO_B64;
    const vBadge = document.getElementById("app-version-badge");
    if (vBadge) vBadge.textContent = APP_VERSION;
    const cBadge = document.getElementById("commit-badge");
    if (cBadge) cBadge.textContent = "#" + COMMIT_COUNT;
    if (typeof ExcelJS === "undefined") {
      const banner = document.createElement("div");
      banner.style.cssText = "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--warning-bg);color:var(--warning-text);border:1px solid var(--warning-border);border-radius:8px;padding:12px 20px;font-size:13px;font-weight:500;box-shadow:var(--shadow-modal);max-width:480px;text-align:center;line-height:1.5";
      banner.innerHTML = '⚠️ <strong>Fără conexiune la internet</strong><br>Exportul în Excel nu va funcționa în această sesiune. Toate celelalte funcții sunt disponibile offline.<br><button data-action="dismiss-banner" style="margin-top:8px;border:none;background:var(--warning);color:var(--on-accent);padding:4px 14px;border-radius:6px;cursor:pointer;font-size:12px">OK</button>';
      document.body.appendChild(banner);
    }
    if (stateLoadCorrupted) {
      const banner2 = document.createElement("div");
      banner2.style.cssText = "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--danger-bg);color:var(--danger-text);border:1px solid var(--danger-border);border-radius:8px;padding:12px 20px;font-size:13px;font-weight:500;box-shadow:var(--shadow-modal);max-width:480px;text-align:center;line-height:1.5";
      banner2.innerHTML = '⚠️ <strong>Date corupte găsite la pornire</strong><br>S-a pornit cu o stare nouă, goală. Datele vechi (corupte) au fost păstrate sub o cheie separată în browser, pentru cazul în care vrei să le recuperezi manual.<br><button data-action="dismiss-banner" style="margin-top:8px;border:none;background:var(--danger);color:var(--on-accent);padding:4px 14px;border-radius:6px;cursor:pointer;font-size:12px">OK</button>';
      document.body.appendChild(banner2);
    }
    const now = /* @__PURE__ */ new Date();
    document.getElementById("sel-year").value = state.currentYear || now.getFullYear();
    document.getElementById("sel-month").value = state.currentMonth || now.getMonth() + 1;
    const dbEl = document.getElementById("db-status");
    if (dbEl) dbEl.textContent = "💾 IndexedDB: inițializare...";
    initStateFromDB().then((loaded) => {
      if (loaded) {
        document.getElementById("sel-year").value = state.currentYear;
        document.getElementById("sel-month").value = state.currentMonth;
      }
      if (MODE.afterLoad) MODE.afterLoad(loaded);
      if (!loadOrg() && state.org && state.org.sefFOL) saveOrg(state.org);
      if (MODE.syncConfigUI) MODE.syncConfigUI();
      applyOrgToDOM();
      render2();
      updateButtons2();
      if (dbEl) dbEl.textContent = loaded ? "💾 IndexedDB: date încărcate" : "💾 IndexedDB: date noi";
      checkVersion();
      const org = getOrg2();
      if (!org.configured && !org.sefFOL && !org.responsabilTehnic && !org.aprobat) openOrgModal();
    }).catch((e) => {
      if (MODE.syncConfigUI) MODE.syncConfigUI();
      render2();
      updateButtons2();
      applyOrgToDOM();
      if (dbEl) dbEl.textContent = "💾 IndexedDB: eroare";
    });
  });
  function switchApp(v) {
    const target = APP_MODES.find((m) => m.id === v);
    if (target && target.id !== MODE.id) window.location.href = target.page;
  }
  var ACTION_HANDLERS = {
    "switch-app": (el) => globalThis.switchApp(el.value),
    "render": () => globalThis.render(),
    "open-org-modal": () => globalThis.openOrgModal(),
    "close-org-modal": () => globalThis.closeOrgModal(),
    "save-org-settings": () => globalThis.saveOrgSettings(),
    "prev-month": () => globalThis.prevMonth(),
    "next-month": () => globalThis.nextMonth(),
    "close-add-employee": () => globalThis.closeAddEmployeeModal(),
    "open-add-employee": () => globalThis.openAddEmployeeModal(),
    "add-employee": () => globalThis.addEmployee(),
    "add-employee-key": (el, e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      globalThis.addEmployee();
    },
    "import-json": (el, e) => globalThis.importJSON(e),
    "import-employees-json": (el, e) => globalThis.importEmployeesJSON(e),
    "toggle-menu": (el) => globalThis.toggleTbDropdown(el.dataset.menu),
    "export-excel": () => globalThis.exportExcel(),
    "print-schedule": () => globalThis.printSchedule(),
    "open-holidays": () => {
      globalThis.location.href = "sarbatori.html";
    },
    "open-versions-modal": () => globalThis.openVersionsModal(),
    "open-help": () => globalThis.openHelp(),
    "close-help": () => globalThis.closeHelp(),
    "show-changelog": (el, e) => {
      if (e && e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      if (e && e.type === "keydown") e.preventDefault();
      globalThis.showChangelog();
    },
    "close-changelog": () => globalThis.closeChangelog(),
    "apply-leave-interval": () => globalThis.applyLeaveInterval(),
    "delete-confirm-step": () => globalThis.deleteConfirmStep(),
    "close-modal": () => globalThis.closeModal(),
    "save-modal-employee": () => globalThis.saveModalEmployee(),
    "help-tab": (el) => globalThis.showHelpTab(el.dataset.helpMode, el.dataset.helpTab, el),
    "help-mode": (el) => globalThis.showHelpMode(el.dataset.helpMode),
    "open-manual-page": () => globalThis.openManualPage(),
    "backdrop-changelog": (el, e) => {
      if (e.target === el) globalThis.closeChangelog();
    },
    "backdrop-emp": (el, e) => {
      if (e.target === el) globalThis.closeModal();
    },
    "backdrop-add-employee": (el, e) => {
      if (e.target === el) globalThis.closeAddEmployeeModal();
    },
    "backdrop-org": (el, e) => {
      if (e.target === el) globalThis.closeOrgModal();
    },
    "backdrop-analyze": (el, e) => {
      if (e.target === el) globalThis.closeAnalyzeModal();
    },
    "backdrop-help": (el, e) => {
      if (e.target === el) globalThis.closeHelp();
    },
    "shift-change": (el) => globalThis.onShiftChange(el.dataset.dk, Number(el.dataset.empId), el),
    "consemn-change": (el) => globalThis.onConsemnChange(el.dataset.dk, Number(el.dataset.empId), el),
    "toggle-legend": () => globalThis.toggleLegend(),
    "toggle-summary": (el) => globalThis.toggleSummarySection(el.dataset.summary),
    "dismiss-banner": (el) => {
      if (el.parentElement) el.parentElement.remove();
    },
    "open-edit-employee": (el, e) => {
      if (e.type === "keydown") {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
      }
      globalThis.openEditModal(Number(el.dataset.empId));
    },
    "gen-mode-change": (el) => {
      globalThis.state.genMode = el.value;
      globalThis.saveState();
      if (typeof globalThis.updateModeFieldVisibility === "function") globalThis.updateModeFieldVisibility();
    },
    "start-generation": () => globalThis.startGeneration(),
    "generate-six-months": () => {
      const fn = typeof globalThis.generateSixMonthsAsync === "function" ? globalThis.generateSixMonthsAsync : globalThis.generateSixMonths;
      return fn ? fn() : void 0;
    },
    "prev-day": () => globalThis.prevDay(),
    "generate-next-day": () => globalThis.generateNextDay(),
    "generate-all": () => globalThis.generateAll(),
    "clear-schedule": () => globalThis.clearSchedule(),
    "add-custom-crew-add": () => globalThis.addCustomCrewFromAdd(),
    "add-custom-crew-list": () => globalThis.addCustomCrewToList(),
    "add-crew-override": () => globalThis.addCrewOverride(),
    "remove-crew-override": (el) => globalThis.removeCrewOverride(el.dataset.overrideDate),
    "export-month": () => {
      globalThis.closeTbDropdowns();
      globalThis.exportMonthJSON();
    },
    "export-full": () => {
      globalThis.closeTbDropdowns();
      globalThis.exportFullJSON();
    },
    "load-json": () => {
      globalThis.closeTbDropdowns();
      globalThis.loadJSON();
    },
    "choose-import-employees": () => {
      globalThis.closeTbDropdowns();
      globalThis.importEmployees();
    },
    "analyze-modes": () => globalThis.analyzeModes(),
    "close-analyze": () => globalThis.closeAnalyzeModal(),
    "toggle-org-field": (el) => globalThis.orgFieldToggled(el.dataset.orgField)
  };
  installActionDelegation(ACTION_HANDLERS);
  var legacyMutable = {
    stateLoadCorrupted: {
      get: () => stateLoadCorrupted,
      set: (v) => {
        stateLoadCorrupted = v;
      }
    },
    savedFileHandle: {
      get: () => savedFileHandle,
      set: (v) => {
        savedFileHandle = v;
      }
    },
    modalEmpId: {
      get: () => modalEmpId,
      set: (v) => {
        modalEmpId = v;
      }
    },
    _deleteConfirmTimer: {
      get: () => _deleteConfirmTimer,
      set: (v) => {
        _deleteConfirmTimer = v;
      }
    },
    summaryCardsOpen: {
      get: () => summaryCardsOpen,
      set: (v) => {
        summaryCardsOpen = v;
      }
    },
    legendOpen: {
      get: () => legendOpen,
      set: (v) => {
        legendOpen = v;
      }
    },
    summaryTableOpen: {
      get: () => summaryTableOpen,
      set: (v) => {
        summaryTableOpen = v;
      }
    },
    summaryYearOpen: {
      get: () => summaryYearOpen,
      set: (v) => {
        summaryYearOpen = v;
      }
    },
    statusTimeout: {
      get: () => statusTimeout,
      set: (v) => {
        statusTimeout = v;
      }
    },
    _saveTimer: {
      get: () => persistence.getSaveTimer(),
      set: (v) => {
        persistence.setSaveTimer(v);
      }
    },
    _statsCache: {
      get: () => _statsCache,
      set: (v) => {
        _statsCache = v;
      }
    }
  };

  // src/compat/core.js
  var mutable = legacyMutable || {};
  for (const [name, value] of Object.entries(app_core_exports)) {
    if (name === "legacyMutable") continue;
    if (Object.prototype.hasOwnProperty.call(mutable, name)) continue;
    Object.defineProperty(globalThis, name, {
      value,
      configurable: true,
      enumerable: true,
      writable: true
    });
  }
  for (const [name, accessor] of Object.entries(mutable)) {
    Object.defineProperty(globalThis, name, {
      configurable: true,
      enumerable: true,
      get: accessor.get,
      set: accessor.set
    });
  }
})();
