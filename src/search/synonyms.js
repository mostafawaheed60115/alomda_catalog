/**
 * Synonym groups for building-material terms, Arabic and English.
 * Words in one group count as the same term for search.
 * shortcut: 12 groups, keep the total at 40 or fewer; extend from real customer queries.
 */
import { normalize } from './normalize.js';

const GROUPS = [
  ['عزل', 'عازل', 'insulation', 'waterproof', 'waterproofing'],
  ['لاصق', 'لصق', 'غراء', 'adhesive', 'glue'],
  ['سيراميك', 'بلاط', 'ceramic', 'tile', 'tiles'],
  ['دهان', 'دهانات', 'paint', 'paints'],
  ['ديكور', 'decor', 'decoration'],
  ['بورسلين', 'porcelain'],
  ['فواصل', 'حشو', 'grout'],
  ['اسمنت', 'اسمنتي', 'cement'],
  ['ايبوكسي', 'epoxy'],
  ['بيتومين', 'bitumen'],
  ['مونة', 'mortar'],
  ['ارضيات', 'floor', 'floors', 'flooring'],
];

// term (normalized) -> other terms of the same group(s), normalized.
const LOOKUP = new Map();
for (const group of GROUPS) {
  const terms = group.map(normalize);
  for (const t of terms) {
    const others = LOOKUP.get(t) ?? new Set();
    for (const o of terms) if (o !== t) others.add(o);
    LOOKUP.set(t, others);
  }
}

/** Synonyms of one normalized query term (empty when it has none). */
export function synonymsOf(term) {
  return [...(LOOKUP.get(term) ?? [])];
}
