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

  // src/core/ui/shell.js
  var shell_exports = {};
  __export(shell_exports, {
    HELP_TABS: () => HELP_TABS2,
    SHELL_POST: () => SHELL_POST,
    SHELL_PRE: () => SHELL_PRE,
    buildHelpModal: () => buildHelpModal,
    buildShell: () => buildShell,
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
  var HELP_TABS2 = [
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
      const tabs = HELP_TABS2.map(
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
  function buildShell() {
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
  var LEGACY_FUNCTIONS = [
    "shellFill",
    "buildHelpModal",
    "buildShell"
  ];
  for (const name of LEGACY_FUNCTIONS) {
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
    value: HELP_TABS2,
    configurable: true,
    enumerable: false,
    writable: false
  });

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
    function safeGetItem(key) {
      try {
        const s = storage();
        if (!s || typeof s.getItem !== "function") return null;
        const value = s.getItem(key);
        return value === void 0 ? null : value;
      } catch (e) {
        return null;
      }
    }
    function safeSetItem(key, value) {
      try {
        const s = storage();
        if (!s || typeof s.setItem !== "function") return false;
        s.setItem(key, value);
        return true;
      } catch (e) {
        return false;
      }
    }
    function readJson(key, fallback = null) {
      const raw = safeGetItem(key);
      if (raw === null) return fallback;
      try {
        const value = JSON.parse(raw);
        return value === void 0 ? fallback : value;
      } catch (e) {
        return fallback;
      }
    }
    return { safeGetItem, safeSetItem, readJson };
  }
  var defaultStorage = createStorage();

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
    const state = printState;
    printState = null;
    const opts = options || {};
    const explicitDoc = hasOwn(opts, "document") ? opts.document : null;
    const doc = explicitDoc || state.document || resolveDocument(opts);
    const root = doc && doc.documentElement;
    if (!root || typeof root.setAttribute !== "function") return;
    let restore = state.value;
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

  // src/pages/manual-page.js
  var boundDocuments = /* @__PURE__ */ new WeakSet();
  function initManualPage() {
    const page = document.getElementById("manual-page");
    if (!page) return null;
    const keys = Object.keys(MANUALS);
    if (!keys.length) {
      page.innerHTML = '<div class="m-top"><h1>📖 Manual de utilizare</h1></div><div class="m-wrap"><main class="m-main"><p>Manualele nu sunt disponibile.</p></main></div>';
      return null;
    }
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("mode");
    let currentMode = keys.includes(requested) ? requested : keys[0];
    const pageHref = (k) => ({ exp: "index.html", disp: "dispecer.html", dedl: "dedl.html" })[k] || "index.html";
    const labelOf = (tab) => {
      const found = (typeof HELP_TABS !== "undefined" ? HELP_TABS : []).find(([k]) => k === tab);
      return found ? found[1] : tab;
    };
    const buttons = keys.map(
      (k) => '<button class="help-mode' + (k === currentMode ? " active" : "") + '" data-mode="' + k + '" data-action="select-mode">' + MANUALS[k].label + "</button>"
    ).join("");
    page.innerHTML = '<header class="m-top"><a class="back" id="manual-back" href="' + pageHref(currentMode) + '">← Aplicația</a><div class="m-top-title"><h1>📖 Manual de utilizare</h1><span class="m-sub">Grafic de tură · ghid detaliat</span></div><span class="meta">Funcționează offline · datele rămân în browser</span><select data-theme-select class="theme-select no-print" aria-label="Temă interfață" title="Alege tema interfeței" style="font-size:12px;padding:4px 6px;font-weight:700;max-width:180px"></select></header><div class="m-wrap"><nav class="m-toc" aria-label="Cuprins"><strong>Module</strong><div id="manual-modes" class="m-modes">' + buttons + '</div><div class="m-toc-sep"></div><strong>Cuprins</strong><div id="manual-toc"></div></nav><main class="m-main" id="manual-main"></main></div><a class="m-backtop" href="#manual-page">↑ Sus</a>';
    const main = document.getElementById("manual-main");
    const tocByMode = {};
    keys.forEach((k) => {
      const wrap = document.createElement("div");
      wrap.id = "manual-mode-" + k;
      wrap.className = "help-mode-wrap m-mode-content";
      wrap.style.display = k === currentMode ? "flex" : "none";
      const tmp = document.createElement("div");
      tmp.innerHTML = MANUALS[k].panels;
      let toc = "";
      const tabKeys = (typeof HELP_TABS !== "undefined" ? HELP_TABS : []).map(([tab]) => tab);
      const panels = [...tmp.querySelectorAll(".help-tab-panel")];
      const ordered = tabKeys.map((tab, idx) => ({
        tab,
        label: labelOf(tab),
        panel: tmp.querySelector("#help-" + k + "-" + tab) || panels[idx]
      }));
      panels.forEach((p) => {
        if (!ordered.some((o) => o.panel === p)) {
          const tab = String(p.id || "").replace("help-" + k + "-", "") || "panel" + ordered.length;
          ordered.push({ tab, label: tab, panel: p });
        }
      });
      ordered.forEach(({ tab, label, panel }) => {
        if (!panel) return;
        const sec = document.createElement("section");
        sec.className = "m-section";
        sec.id = "sec-" + k + "-" + tab;
        const h2 = document.createElement("h2");
        h2.className = "m-section-title";
        h2.textContent = label;
        sec.appendChild(h2);
        panel.style.display = "block";
        let sub = "";
        panel.querySelectorAll(".help-section-title").forEach((st, i) => {
          const sid = "sec-" + k + "-" + tab + "-" + i;
          st.id = sid;
          sub += '<a class="sub" href="#' + sid + '">' + st.textContent + "</a>";
        });
        sec.appendChild(panel);
        wrap.appendChild(sec);
        const cid = k + "-" + tab;
        toc += '<div class="m-toc-chapter"><div class="m-toc-row"><a href="#sec-' + k + "-" + tab + '">' + label + "</a>" + (sub ? '<button type="button" class="m-toc-toggle" aria-expanded="true" aria-label="Pliază sau desfășoară subcapitolele" data-action="toggle-chapter" data-chapter="' + cid + '">▾</button>' : "") + "</div>" + (sub ? '<div class="m-toc-sub" id="m-toc-sub-' + cid + '">' + sub + "</div>" : "") + "</div>";
      });
      const foot = document.createElement("p");
      foot.className = "m-footer-link";
      foot.innerHTML = '<a class="back" href="' + pageHref(k) + '">Deschide aplicația →</a>';
      wrap.appendChild(foot);
      tocByMode[k] = toc;
      main.appendChild(wrap);
    });
    function updateToc(mode) {
      const toc = document.getElementById("manual-toc");
      if (toc) toc.innerHTML = tocByMode[mode] || "";
      const back = document.getElementById("manual-back");
      if (back) back.setAttribute("href", pageHref(mode));
    }
    updateToc(currentMode);
    initTheme();
    function toggleManualChapter(id, btn) {
      const sub = document.getElementById("m-toc-sub-" + id);
      if (!sub) return;
      const collapsed = sub.classList.toggle("collapsed");
      if (btn) {
        btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
        btn.textContent = collapsed ? "▸" : "▾";
      }
    }
    function showManualMode(mode) {
      if (!MANUALS[mode]) return;
      currentMode = mode;
      keys.forEach((k) => {
        const wrap = document.getElementById("manual-mode-" + k);
        if (wrap) wrap.style.display = k === mode ? "flex" : "none";
      });
      page.querySelectorAll("#manual-modes .help-mode").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
      updateToc(mode);
      try {
        history.replaceState(null, "", "?mode=" + encodeURIComponent(mode));
      } catch (e) {
      }
      const mainEl = document.getElementById("manual-main");
      if (mainEl && typeof mainEl.scrollIntoView === "function") mainEl.scrollIntoView({ block: "start" });
    }
    function showManualTab(mode, name) {
      window.showManualMode(mode);
      const el = document.getElementById("sec-" + mode + "-" + name);
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "start" });
    }
    function onClick(event) {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;
      const modeBtn = target.closest('#manual-modes [data-action="select-mode"]');
      if (modeBtn) {
        showManualMode(modeBtn.dataset.mode);
        return;
      }
      const toggleBtn = target.closest('[data-action="toggle-chapter"]');
      if (toggleBtn) toggleManualChapter(toggleBtn.dataset.chapter, toggleBtn);
    }
    if (!boundDocuments.has(document)) {
      document.addEventListener("click", onClick);
      boundDocuments.add(document);
    }
    window.toggleManualChapter = toggleManualChapter;
    window.showManualMode = showManualMode;
    window.showManualTab = showManualTab;
    return {
      get mode() {
        return currentMode;
      },
      showManualMode,
      showManualTab,
      toggleManualChapter
    };
  }

  // src/compat/manual-page.js
  initManualPage();
})();
