// Entry-ul registrului: APP_MODES + MANUALS (moduri și manualele lor).
// Bundle-ul rezultat este un script clasic (IIFE), ca să poată fi încărcat și din file://.
// Scripturile legacy rămase (js/shell.js, modes/*.js) și modulul ES src/pages/manual-page.js
// folosesc MANUALS/APP_MODES ca identificatori liberi; îi expunem pe globalThis, cu exact
// obiectele folosite mai departe. Acest entry (Exploatare/Dispecer) păstrează exact
// manualele încărcate istoric acolo: exploatare + dispecer. Pentru DEDL / manual.html
// există registry-dedl.js, care adaugă și manualul DEDL.
import { APP_MODES, MANUALS } from '../core/registry.js';
import exp from '../manuals/exploatare.js';
import disp from '../manuals/dispecer.js';

// Ordinea istorică: manual-exploatare, manual-dispecer.
MANUALS.exp = exp;
MANUALS.disp = disp;

globalThis.APP_MODES = APP_MODES;
globalThis.MANUALS = MANUALS;
