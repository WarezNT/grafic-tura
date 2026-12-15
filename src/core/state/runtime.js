// Sesiunea de generare: variabilele gen* partajate între nucleu și module.
// Sunt expuse temporar ca accesorii globale (genDay, genStats, genCOCM, genYear, genMonth,
// genDim) pentru codul legacy și harness; valorile reale stau aici.
let genDay = 0;
let genStats = null;
let genCOCM = {};
let genYear = 0;
let genMonth = 0;
let genDim = 0;

export function initFromState(state) {
  const s = state || {};
  genDay = s.genDay || 0;
  genStats = s.genStats || null;
  genCOCM = s.preservedCOCM || {};
  genYear = s.genYear || 0;
  genMonth = s.genMonth || 0;
  genDim = s.genDim || 0;
  return { genDay, genStats, genCOCM, genYear, genMonth, genDim };
}

export function getGenDay() { return genDay; }
export function setGenDay(v) { genDay = v; }
export function getGenStats() { return genStats; }
export function setGenStats(v) { genStats = v; }
export function getGenCOCM() { return genCOCM; }
export function setGenCOCM(v) { genCOCM = v; }
export function getGenYear() { return genYear; }
export function setGenYear(v) { genYear = v; }
export function getGenMonth() { return genMonth; }
export function setGenMonth(v) { genMonth = v; }
export function getGenDim() { return genDim; }
export function setGenDim(v) { genDim = v; }
