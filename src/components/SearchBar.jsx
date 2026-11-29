import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { SEARCH_INPUT_ID, SEARCH_LIST_ID, focusSearch, scrollToProducts } from '../search/focus.js';

const SNIPPET_LEN = 70; // characters of a description row shown under a suggestion

const optionId = (i) => `${SEARCH_LIST_ID}-opt-${i}`;

/** Text with matched [start, end) ranges wrapped in <mark>. */
function Marked({ text, ranges = [] }) {
  const parts = [];
  let at = 0;
  for (const [s, e] of [...ranges].sort((a, b) => a[0] - b[0])) {
    const start = Math.max(s, at);
    if (e <= start) continue;
    if (start > at) parts.push(text.slice(at, start));
    // gold + ink: 7.1:1 on both white rows and the royal selected row
    parts.push(<mark key={start} className="rounded-sm bg-gold px-0.5 font-bold text-ink">{text.slice(start, e)}</mark>);
    at = e;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
}

/** A short window of a description row that keeps its first match in view. */
function snippetOf(text, ranges) {
  if (text.length <= SNIPPET_LEN) return { text, ranges };
  const first = Math.min(...ranges.map((r) => r[0]));
  const from = Math.max(0, first - 20);
  const lead = from > 0 ? 1 : 0; // one char for the leading ellipsis
  const shift = (x) => Math.max(lead, x - from + lead);
  return {
    text: (lead ? '…' : '') + text.slice(from, from + SNIPPET_LEN) + (from + SNIPPET_LEN < text.length ? '…' : ''),
    ranges: ranges.map(([s, e]) => [shift(s), shift(e)]),
  };
}

/**
 * The one search input of the catalog page: a combobox with up to 6 suggestions.
 * Matching lives in src/search (fuzzy search). This component shows and navigates results.
 */
export default function SearchBar({ value, onChange, suggestions, onOpen }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const cur = active < suggestions.length ? active : -1;
  const listOpen = open && suggestions.length > 0 && value.trim() !== '';
  const activeId = listOpen && cur >= 0 ? optionId(cur) : undefined;

  const close = () => {
    setOpen(false);
    setActive(-1);
  };
  const choose = (product) => {
    close();
    onOpen(product);
  };

  // "/" focuses the search, unless the user is already typing in a field.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      focusSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // A click or tap outside the combobox closes the list.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) {
        setOpen(false);
        setActive(-1);
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Keep the highlighted option visible while arrowing through the list.
  useEffect(() => {
    if (cur >= 0) document.getElementById(optionId(cur))?.scrollIntoView({ block: 'nearest' });
  }, [cur]);

  const onKeyDown = (e) => {
    const key = e.key;
    const n = suggestions.length;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      if (!n) return;
      e.preventDefault();
      setOpen(true);
      setActive((c) => {
        const base = c < n ? c : -1;
        if (key === 'ArrowDown') return (base + 1) % n;
        return base <= 0 ? n - 1 : base - 1;
      });
    } else if (key === 'Enter') {
      e.preventDefault();
      if (listOpen && cur >= 0) choose(suggestions[cur].product);
      else {
        close();
        scrollToProducts();
      }
    } else if (key === 'Escape') {
      if (open) {
        e.preventDefault();
        close();
      } else if (value) {
        onChange('');
      }
    }
  };

  return (
    <div ref={wrapRef} className="relative w-full sm:w-auto sm:min-w-[280px] sm:flex-1">
      <label htmlFor={SEARCH_INPUT_ID} className="sr-only">ابحث في المنتجات</label>
      <Icon name="search" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-ink/60" />
      <input id={SEARCH_INPUT_ID} ref={inputRef} type="text" role="combobox" value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        aria-expanded={listOpen}
        aria-controls={SEARCH_LIST_ID}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        placeholder="ابحث بالاسم أو القسم أو المميزات"
        enterKeyHint="search" autoComplete="off" spellCheck={false}
        className="h-14 w-full rounded-xl border-2 border-royal/60 bg-white ps-12 pe-24 text-base font-semibold shadow-edge-paper-sm outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/20 motion-safe:duration-150" />

      {!value && (
        <kbd aria-hidden="true"
          className="pointer-events-none absolute end-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-silver bg-paper px-2 py-0.5 text-xs font-bold text-ink/70 md:inline-block">
          /
        </kbd>
      )}
      {value && (
        <button type="button" aria-label="مسح البحث"
          onClick={() => {
            onChange('');
            setActive(-1);
            inputRef.current?.focus();
          }}
          className="absolute end-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink/70 transition hover:bg-silver/40 hover:text-ink">
          <Icon name="close" className="size-5" />
        </button>
      )}

      <ul id={SEARCH_LIST_ID} role="listbox" aria-label="اقتراحات البحث" hidden={!listOpen}
        className="absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-xl border border-silver bg-white p-2 shadow-float">
        {listOpen && suggestions.map((s, i) => {
          const nameHit = s.matches.find((m) => m.field === 'name');
          const catHit = s.matches.find((m) => m.field === 'category');
          const descHit = s.matches.find((m) => m.field === 'description');
          const on = i === cur;
          const snip = descHit && snippetOf(descHit.text, descHit.ranges);
          return (
            <li key={s.product.id} id={optionId(i)} role="option" aria-selected={on}
              onClick={() => choose(s.product)}
              onPointerEnter={() => setActive(i)}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2.5 ${on ? 'bg-royal text-paper' : 'hover:bg-silver/40'}`}>
              <span className="block font-bold">
                <Marked text={s.product.name} ranges={nameHit?.ranges} />
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-bold ${on ? 'bg-paper text-royal' : 'bg-ink text-paper'}`}>
                  <Marked text={catHit?.text ?? s.categoryName ?? ''} ranges={catHit?.ranges} />
                </span>
              </span>
              {snip && (
                <span className="mt-1 block text-xs opacity-80">
                  <Marked text={snip.text} ranges={snip.ranges} />
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
