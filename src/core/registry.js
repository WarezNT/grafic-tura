// ===========================================================================
// REGISTRUL MODURILOR — singurul loc unde aplicația „află” ce moduri există.
// Pentru un mod nou adaugă aici o intrare (id, eticheta din selectorul „Modul”, pagina de intrare).
// Încărcat de TOATE paginile, înaintea modes/<mod>.js (prin dist/registry.js).
// ===========================================================================
export const APP_MODES = [
  { id: 'exploatare', label: 'Exploatare', page: 'index.html' },
  { id: 'dispecer', label: 'Dispecer', page: 'dispecer.html' },
  { id: 'dedl', label: 'Dispecer DEDL', page: 'dedl.html' }
];

// Manualele modurilor (cheie → {label, panels}); entry-ul registrului (src/entries/registry.js)
// adaugă intrările, în ordinea butoanelor din manual. Fișierele de date stau în src/manuals/.
export const MANUALS = {};
