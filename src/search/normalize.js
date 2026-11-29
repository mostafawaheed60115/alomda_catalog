/**
 * Arabic-aware text normalization for search.
 * Pure functions, no JSX and no import.meta, so Node can load them in tests.
 *
 * Every output character maps back to one input character (see normalizeWithMap),
 * so a match can be highlighted in the original text.
 */

// Harakat (tashkeel), Quranic marks, tatweel and zero-width / bidi marks: dropped.
const DROP = /[\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED\u200B-\u200F\u202A-\u202E\u2066-\u2069]/;

// Letter folds: one character in, one character out.
const FOLD = {
  'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', // alef forms -> bare alef
  'ى': 'ي', // alef maksura -> ya
  'ة': 'ه', // ta marbuta -> ha
  'ؤ': 'و', 'ئ': 'ي',
};

/** Normalizes one character. Returns '' to drop it, or the replacement text. */
function foldChar(ch) {
  if (DROP.test(ch)) return '';
  if (/\s/.test(ch)) return ' ';
  const code = ch.charCodeAt(0);
  // Arabic-Indic (U+0660..0669) and Persian (U+06F0..06F9) digits -> ASCII digits.
  if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660);
  if (code >= 0x06f0 && code <= 0x06f9) return String(code - 0x06f0);
  return FOLD[ch] ?? ch.toLowerCase();
}

/**
 * Normalizes text and returns { text, map }.
 * map[i] is the index in the original input of normalized character i.
 * Whitespace runs collapse to one space. The result is not trimmed, so map stays aligned.
 */
export function normalizeWithMap(input) {
  const src = String(input ?? '');
  let text = '';
  const map = [];
  for (let i = 0; i < src.length; i++) {
    for (const c of foldChar(src[i])) {
      if (c === ' ' && (text === '' || text.endsWith(' '))) continue; // no runs, no leading space
      text += c;
      map.push(i);
    }
  }
  return { text, map };
}

/** Normalized, trimmed text: the form used for matching. */
export const normalize = (input) => normalizeWithMap(input).text.trim();

/** Words of an already-normalized text, each with its start offset. */
export function wordsOf(text) {
  const out = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(text)) !== null) out.push({ w: m[0], start: m.index });
  return out;
}
