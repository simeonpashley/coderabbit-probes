import assert from 'node:assert/strict';
import test from 'node:test';
import { maxValue, totals } from '../src/loops.ts';

const row = (id, value, voided = false) => ({ id, value, voided });

test('totals handles an empty list', () => {
  const rows = [];

  assert.deepEqual(totals(rows), []);
  assert.deepEqual(rows, []);
});

test('totals returns values in input order, including zero and negative values', () => {
  const rows = [row('a', 3), row('b', 0), row('c', -2)];

  assert.deepEqual(totals(rows), [3, 0, -2]);
  assert.deepEqual(rows, [row('a', 3), row('b', 0), row('c', -2)]);
});

test('totals removes every voided row, including adjacent and trailing rows', () => {
  const rows = [row('a', 1, true), row('b', 2, true), row('c', 3), row('d', 4, true)];

  assert.deepEqual(totals(rows), [1, 2, 3, 4]);
  assert.deepEqual(rows, [row('c', 3)]);
});

test('totals removes all rows when every row is voided', () => {
  const rows = [row('a', 1, true), row('b', 2, true)];

  assert.deepEqual(totals(rows), [1, 2]);
  assert.deepEqual(rows, []);
});

test('maxValue finds the largest value without changing the rows', () => {
  const rows = [row('a', 5), row('b', 12, true), row('c', 7), row('d', 12)];
  const original = rows.map((item) => ({ ...item }));

  assert.equal(maxValue(rows), 12);
  assert.deepEqual(rows, original);
});

test('maxValue handles zero and a single row', () => {
  assert.equal(maxValue([row('zero', 0)]), 0);
  assert.equal(maxValue([row('one', 8)]), 8);
});

test('maxValue finds the largest value when all values are negative', () => {
  assert.equal(maxValue([row('a', -5), row('b', -1), row('c', -9)]), -1);
});

test('maxValue returns a number for an empty list', () => {
  assert.equal(typeof maxValue([]), 'number');
});
