import { properties } from '../data/properties';
import assert from 'node:assert';
import { test } from 'node:test';

test('properties data is valid', () => {
  assert.strictEqual(Array.isArray(properties), true);
  assert.strictEqual(properties.length > 0, true);
  assert.strictEqual(typeof properties[0].title, 'string');
});
