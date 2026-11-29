// Run with: node --test src/search
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { snippetOf, SNIPPET_LEN } from './snippet.js';

const words = (n) => Array.from({ length: n }, (_, i) => `كلمة${i}`).join(' ');

test('short text is returned unchanged', () => {
  const r = snippetOf('مرحبا بالعالم', [[0, 5]]);
  assert.deepEqual(r, { text: 'مرحبا بالعالم', ranges: [[0, 5]] });
});

test('a long text cut in the middle starts and ends on whole words, with ellipsis on both sides', () => {
  const text = words(30);
  const at = text.indexOf('كلمة15');
  const { text: out, ranges } = snippetOf(text, [[at, at + 6]]);
  const body = out.slice(1, out.endsWith('…') ? -1 : undefined);
  assert.ok(out.startsWith('…') && out.endsWith('…'));
  // every word in the body is a whole word of the original text
  for (const w of body.split(' ')) assert.ok(text.split(' ').includes(w), `"${w}" is not a whole word`);
  // the highlight still points at the matched word
  const [s, e] = ranges[0];
  assert.equal(out.slice(s, e), 'كلمة15');
});

test('no leading ellipsis when the window starts at the beginning of the text', () => {
  const text = words(30);
  const { text: out } = snippetOf(text, [[0, 4]]);
  assert.ok(!out.startsWith('…'));
  assert.ok(out.endsWith('…'));
  assert.ok(out.length <= SNIPPET_LEN + 10); // window grows at most one word past the limit
});

test('no trailing ellipsis when the window reaches the end of the text', () => {
  const text = words(30);
  const at = text.indexOf(`كلمة29`);
  const { text: out } = snippetOf(text, [[at, at + 6]]);
  assert.ok(out.startsWith('…'));
  assert.ok(!out.endsWith('…'));
  assert.ok(out.endsWith('كلمة29'));
});
