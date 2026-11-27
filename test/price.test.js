import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total } from '../src/price.js';

test('total adds price times quantity', () => {
  assert.equal(total([{ price: 2, qty: 3 }, { price: 5, qty: 1 }]), 11);
});

test('total of nothing is zero', () => {
  assert.equal(total([]), 0);
});
