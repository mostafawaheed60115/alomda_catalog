/** Max characters of a description row shown under a suggestion. */
export const SNIPPET_LEN = 70;

const isSpace = (ch) => /\s/.test(ch);

/** Index of the first character of the word that contains position i. */
function wordStart(text, i) {
  let s = i;
  while (s > 0 && !isSpace(text[s - 1])) s--;
  return s;
}

/** Index just after the word that contains position i (or the text end). */
function wordEnd(text, i) {
  let e = i;
  while (e < text.length && !isSpace(text[e])) e++;
  return e;
}

/**
 * A short window of `text` that keeps its first match in view.
 * The window starts and ends on whole words. An ellipsis is added only on a side where text was cut.
 * `ranges` are [start, end) pairs into `text`; they are shifted into the window's coordinates.
 * shortcut: rough word cut at 20 chars before the match, upgrade to a sentence-aware cut if rows read badly.
 */
export function snippetOf(text, ranges, len = SNIPPET_LEN) {
  if (text.length <= len || !ranges.length) return { text, ranges };

  const first = Math.min(...ranges.map((r) => r[0]));
  const from = wordStart(text, Math.max(0, first - 20));
  const to = wordEnd(text, Math.min(text.length, from + len));
  const lead = from > 0 ? 1 : 0; // one char for the leading ellipsis
  const trail = to < text.length ? '…' : '';

  const shifted = ranges
    .filter(([s, e]) => s >= from && e <= to)
    .map(([s, e]) => [s - from + lead, e - from + lead]);

  return {
    text: (lead ? '…' : '') + text.slice(from, to) + trail,
    ranges: shifted,
  };
}
