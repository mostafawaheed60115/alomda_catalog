// Run with: node --test src/search
// Uses the bundled menu snapshot (src/data/menu.json). No network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildIndex, search, withinOne } from './index.js';
import { normalize, normalizeWithMap } from './normalize.js';
import { mapCategory, mapProduct } from '../api/normalize.js';

const menu = JSON.parse(readFileSync(new URL('../data/menu.json', import.meta.url), 'utf8'));
const categories = menu.categories.map(mapCategory);
const products = menu.products.map(mapProduct);

const catId = (name) => categories.find((c) => c.name === name).id;
const names = (results) => results.map((r) => r.product.name);

// Extra Arabic-named products (Sika category, so they never mix into QMC tests).
const sika = catId('Sika');
const extra = [
  { id: 'ar-1', name: 'أسمنت أبيض', description: null, categoryId: sika, images: [], price: null, salePrice: null, stock: null },
  { id: 'ar-2', name: 'مُونَةٌ لاصِقَةٌ على الحائط', description: null, categoryId: sika, images: [], price: null, salePrice: null, stock: null },
];

const index = buildIndex([...products, ...extra], categories);

test('alef, ya, ta marbuta and tashkeel variants match the same product', () => {
  assert.ok(names(search(index, 'اسمنت ابيض')).includes('أسمنت أبيض'));
  assert.ok(names(search(index, 'إسمنت أبيض')).includes('أسمنت أبيض'));
  assert.ok(names(search(index, 'أَسْمَنْت')).includes('أسمنت أبيض'));
  // ta marbuta (ة/ه), alef maksura (ى/ي) and hamza seat (ئ/ي) in one go
  assert.ok(names(search(index, 'مونه لاصقه علي الحايط')).includes('مُونَةٌ لاصِقَةٌ على الحائط'));
});

test('a one-letter typo still finds the product (4+ letter words)', () => {
  assert.ok(names(search(index, 'Kerabnd')).includes('Kerabond')); // deletion
  assert.ok(names(search(index, 'Keraband')).includes('Kerabond')); // substitution
  assert.ok(names(search(index, 'Kerabondd')).includes('Kerabond')); // insertion
});

test('a match from a description row is reported with highlight ranges', () => {
  const hit = search(index, 'تركيب البلاط').find((r) => r.product.name === 'Kerabond');
  assert.ok(hit, 'Kerabond should match "تركيب البلاط" in its usage row');
  const m = hit.matches.find((x) => x.field === 'description');
  assert.ok(m, 'match should come from the description field');
  for (const [s, e] of m.ranges) assert.ok(m.text.slice(s, e).length > 0);
});

test('a category name matches every product in that category', () => {
  const qmc = products.filter((p) => p.categoryId === catId('QMC'));
  const results = search(index, 'QMC');
  assert.equal(results.length, qmc.length);
  assert.ok(results.every((r) => r.product.categoryId === catId('QMC')));
});

test('a synonym finds products that use the related word', () => {
  // "insulation" -> عزل / عازل, which Addicur E2-Flex uses in its description
  assert.ok(names(search(index, 'insulation')).includes('Addicur E2-Flex'));
  // "glue" -> لاصق, used by Kerabond's description
  assert.ok(names(search(index, 'glue')).includes('Kerabond'));
});

test('a null description does not crash and the name still matches', () => {
  const nullOnly = buildIndex([{ id: 'n', name: 'AQUA TEST', description: null, categoryId: catId('QMC'), images: [] }], categories);
  assert.deepEqual(names(search(nullOnly, 'aqua')), ['AQUA TEST']);
  assert.ok(names(search(index, 'AQUA MASTER')).length >= 2); // null-description products in the real data
});

test('an unrelated query returns nothing', () => {
  assert.deepEqual(search(index, 'xqzvwk'), []);
  assert.deepEqual(search(index, 'ززقق'), []);
  assert.deepEqual(search(index, '   '), []);
});

test('when no product has every word, partial matches are returned', () => {
  const results = names(search(index, 'kerabond unknownword'));
  assert.ok(results.includes('Kerabond'));
});

test('the category filter limits results to that category', () => {
  assert.deepEqual(search(index, 'aqua', { categoryId: catId('Sika') }), []);
  assert.ok(search(index, 'aqua', { categoryId: catId('QMC') }).length > 0);
});

test('withinOne allows one insertion, deletion or substitution only', () => {
  assert.equal(withinOne('abcd', 'abcd'), true);
  assert.equal(withinOne('abcd', 'abd'), true);
  assert.equal(withinOne('abcd', 'abxd'), true);
  assert.equal(withinOne('abcd', 'abdxe'), false);
  assert.equal(withinOne('abcd', 'ab'), false);
});

test('normalization maps highlight offsets back to the original text', () => {
  const input = '  مُونَة   Ab ';
  assert.equal(normalize(input), 'مونه ab');
  const { text, map } = normalizeWithMap(input);
  const at = text.indexOf('a');
  assert.equal(input[map[at]], 'A');
});
