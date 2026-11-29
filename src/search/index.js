/**
 * Lexical fuzzy search over the catalog: product name, description rows and category names.
 * It matches spelling variants, prefixes, one-letter typos and a small synonym list.
 * It does not match by meaning. Pure functions, no JSX and no import.meta (Node-testable).
 */
import { descendantIds, parseDescription } from '../utils.js';
import { normalize, normalizeWithMap, wordsOf } from './normalize.js';
import { synonymsOf } from './synonyms.js';

// Name matches count most, then category, then description rows.
const WEIGHT = { name: 3, category: 2, description: 1 };
const SYNONYM_FACTOR = 0.7;

/** True when two words differ by at most one insertion, deletion or substitution. */
export function withinOne(a, b) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) return a.slice(i + 1) === b.slice(i + 1); // substitution
  if (la > lb) return a.slice(i + 1) === b.slice(i); // one extra letter in a
  return a.slice(i) === b.slice(i + 1); // one letter missing from a
}

function makeField(kind, src) {
  const text = String(src ?? '');
  const { text: norm, map } = normalizeWithMap(text);
  return { kind, src: text, text: norm, map, words: wordsOf(norm) };
}

/**
 * Builds the search index once per catalog (memoise it in the caller).
 * A null description indexes nothing. Category fields include the parent chain.
 */
export function buildIndex(products, categories) {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const items = products.map((product) => {
    const fields = [makeField('name', product.name)];
    // Own category, then parents, so a child category also matches its parent's name.
    const seen = new Set();
    for (let c = byId.get(product.categoryId); c && !seen.has(c.id); c = byId.get(c.parentId)) {
      seen.add(c.id);
      fields.push(makeField('category', c.name));
    }
    // Label-aware: each row is indexed as "label: text", so the label words match too.
    for (const row of parseDescription(product.description)) {
      fields.push(makeField('description', row.label ? `${row.label}: ${row.text}` : row.text));
    }
    return { product, fields: fields.filter((f) => f.words.length) };
  });
  return { items, categories };
}

/**
 * Best way one normalized term matches one field.
 * Quality: 1 exact word, 0.8 word prefix, 0.5 inside a word or one typo (typo only for 4+ letters).
 */
function matchField(field, term) {
  let best = null;
  for (const { w, start } of field.words) {
    let hit = null;
    if (w === term) hit = { q: 1, start, len: w.length };
    else if (w.startsWith(term)) hit = { q: 0.8, start, len: term.length };
    else if (term.length >= 3 && w.includes(term)) hit = { q: 0.5, start: start + w.indexOf(term), len: term.length };
    else if (term.length >= 4 && withinOne(w, term)) hit = { q: 0.5, start, len: w.length };
    if (hit && (!best || hit.q > best.q)) best = hit;
    if (best?.q === 1) break;
  }
  return best;
}

/** Scores one product against all query terms. */
function scoreItem(item, terms) {
  let score = 0;
  let hitCount = 0;
  const hits = new Map(); // field -> [normalized start, end) ranges, for highlighting
  for (const term of terms) {
    const variants = [
      { term, factor: 1 },
      ...synonymsOf(term).map((t) => ({ term: t, factor: SYNONYM_FACTOR })),
    ];
    let best = 0;
    for (const field of item.fields) {
      for (const v of variants) {
        const m = matchField(field, v.term);
        if (!m) continue;
        best = Math.max(best, WEIGHT[field.kind] * m.q * v.factor);
        if (!hits.has(field)) hits.set(field, []);
        hits.get(field).push([m.start, m.start + m.len]);
      }
    }
    if (best > 0) {
      score += best;
      hitCount++;
    }
  }
  return { score, hitCount, hits };
}

/** Maps normalized ranges back to offsets in the original text, for <mark>. */
function toMatches(hits) {
  return [...hits].map(([field, ranges]) => ({
    field: field.kind,
    text: field.src,
    ranges: ranges.map(([s, e]) => [field.map[s], field.map[e - 1] + 1]),
  }));
}

/**
 * Returns [{ product, score, matches }] sorted by score, best first.
 * matches: [{ field: 'name' | 'category' | 'description', text, ranges }].
 * Every query word must match, unless no product matches them all: then partial matches are returned.
 * An empty query returns []. The caller shows the full list in that case.
 */
export function search(index, query, { categoryId = null } = {}) {
  const terms = [...new Set(normalize(query).split(' ').filter(Boolean))];
  if (!terms.length) return [];
  const scope = categoryId ? descendantIds(index.categories, categoryId) : null;

  const scored = [];
  for (const item of index.items) {
    if (scope && !scope.has(item.product.categoryId)) continue;
    const { score, hitCount, hits } = scoreItem(item, terms);
    if (hitCount === 0) continue;
    scored.push({ product: item.product, score, matches: toMatches(hits), full: hitCount === terms.length });
  }

  const pool = scored.some((r) => r.full) ? scored.filter((r) => r.full) : scored;
  return pool
    .sort((a, b) => b.score - a.score)
    .map(({ product, score, matches }) => ({ product, score, matches }));
}
