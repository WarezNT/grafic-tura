// Entry-ul paginii de manual (manual.html). Bundle-ul rezultat este un script clasic (IIFE),
// ca să poată fi încărcat și din file://. Pagina încarcă înaintea lui scripturile clasice
// js/modes-registry.js, js/manual-*.js și js/shell.js, de la care modulul încă ia MANUALS/HELP_TABS.
import { initManualPage } from '../pages/manual-page.js';

initManualPage();
