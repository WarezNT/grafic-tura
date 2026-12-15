// ===========================================================================
// Helpers de dată — funcții pure, extrase din js/core.js.
// Fără dependențe de DOM sau de starea aplicației; pot fi folosite de nucleu,
// module, versiuni și de logica de sărbători.
// ===========================================================================

export function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

export function pad(n) { return String(n).padStart(2, '0'); }

export function dateKey(year, month, day) {
  return year + '-' + pad(month) + '-' + pad(day);
}

export function monthKey(year, month) {
  return year + '-' + pad(month);
}

// Validează nu doar forma YYYY-MM-DD, ci și data reală (2026-02-30 nu există)
// și intervalul suportat 1900–2099.
export function isValidDateKey(dk) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dk)) return false;
  const y = +dk.slice(0, 4), m = +dk.slice(5, 7), d = +dk.slice(8, 10);
  if (y < 1900 || y > 2099) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() + 1 === m && dt.getDate() === d;
}

export function getMonthName(m) {
  const names = ['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'];
  return names[m - 1];
}
