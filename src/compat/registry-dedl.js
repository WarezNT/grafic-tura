// Entry-ul registrului pentru paginile care încărcau și manualul DEDL (dedl.html, manual.html).
import { APP_MODES, MANUALS } from '../core/registry.js';
import exp from '../manuals/exploatare.js';
import disp from '../manuals/dispecer.js';
import dedl from '../manuals/dedl.js';

MANUALS.exp = exp;
MANUALS.disp = disp;
MANUALS.dedl = dedl;

globalThis.APP_MODES = APP_MODES;
globalThis.MANUALS = MANUALS;
