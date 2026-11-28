import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total, withTax } from '../src/price.js';

test('total adds price times quantity', () => {
  assert.equal(total([{ price: 2, qty: 3 }, { price: 5, qty: 1 }]), 11);
});

test('total of nothing is zero', () => {
  assert.equal(total([]), 0);
});

test('withTax with no tax is the amount', () => {
  assert.equal(withTax(100, 0), 100);
});

test('withTax adds the percentage of the amount', () => {
  assert.equal(withTax(50, 8), 54);
});
