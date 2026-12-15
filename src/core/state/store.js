// Starea principală a aplicației — un singur proprietar.
// Până la migrarea completă a nucleului, codul legacy citește/scrie `state` prin
// accesoriul global definit în src/entries/domain.js (get/set către acest modul).
// Astfel reatribuirile `state = ...` din codul vechi (loadState/import) trec printr-un
// singur punct, fără a schimba API-ul observat de harness-ul de testare.
let state;

export function getState() {
  return state;
}

export function setState(next) {
  state = next;
  return state;
}
