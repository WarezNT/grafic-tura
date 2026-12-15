import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../../src/core/state/store.js';
import * as runtime from '../../src/core/state/runtime.js';

test('store: getState/setState păstrează aceeași referință', () => {
  const a = { employees: [], schedule: {} };
  store.setState(a);
  assert.equal(store.getState(), a);
  const b = { employees: [{ id: 1 }], schedule: {}, preservedCOCM: {} };
  store.setState(b);
  assert.equal(store.getState(), b);
  assert.notEqual(store.getState(), a);
});

test('runtime: initFromState preia valorile din stare și păstrează obiectele partajate', () => {
  const preserved = { '2026-12-01': { 7: 5 } };
  runtime.initFromState({ genDay: 3, genStats: { 1: { hours: 12 } }, preservedCOCM: preserved, genYear: 2026, genMonth: 12, genDim: 31 });
  assert.equal(runtime.getGenDay(), 3);
  assert.equal(runtime.getGenYear(), 2026);
  assert.equal(runtime.getGenMonth(), 12);
  assert.equal(runtime.getGenDim(), 31);
  assert.deepEqual(runtime.getGenStats(), { 1: { hours: 12 } });
  assert.equal(runtime.getGenCOCM(), preserved);
});

test('runtime: getter/setter funcționează pentru fiecare variabilă gen*', () => {
  runtime.setGenDay(5); assert.equal(runtime.getGenDay(), 5);
  const stats = { 2: { consec: 2 } }; runtime.setGenStats(stats); assert.equal(runtime.getGenStats(), stats);
  runtime.setGenStats(null); assert.equal(runtime.getGenStats(), null);
  runtime.setGenCOCM({}); assert.deepEqual(runtime.getGenCOCM(), {});
  runtime.setGenYear(2027); assert.equal(runtime.getGenYear(), 2027);
  runtime.setGenMonth(6); assert.equal(runtime.getGenMonth(), 6);
  runtime.setGenDim(31); assert.equal(runtime.getGenDim(), 31);
});
