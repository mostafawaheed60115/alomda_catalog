import { useEffect, useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import SectionTitle from './SectionTitle';
import SearchBar from './SearchBar';
import { Icon } from './Icons';
import { Btn3D, Reveal } from './ui3d';
import { useDebounce } from '../hooks/useDebounce';
import { descendantIds } from '../utils';
import { waLink } from '../config/store';
import { buildIndex, search } from '../search/index.js';

const GROUP_PREVIEW = 4; // cards per category in the grouped view
const PAGE_SIZE = 12; // cards per "load more" step in the filtered view
const SUGGESTIONS = 6; // suggestions shown under the search input

// auto-fill keeps cards a sensible width even when a category has only 1-2 products.
const GRID = 'grid gap-6 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]';
const LIST = 'grid gap-5 grid-cols-1';

const SORTS = [
  { id: 'default', label: 'الترتيب الافتراضي' },
  { id: 'name', label: 'الاسم (أ - ي)' },
];

/** Grid / list switch (segmented 3D control). */
function ViewToggle({ view, onChange }) {
  const btn = (id, label, d) => (
    <button type="button" aria-pressed={view === id} aria-label={label} onClick={() => onChange(id)}
      className={`grid size-11 place-items-center rounded-lg transition ${
        view === id ? 'bg-brand text-white shadow-edge-brand-sm' : 'bg-white text-brand ring-1 ring-brand/15 shadow-edge-white-sm'
      }`}>
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
  return (
    <div role="group" aria-label="طريقة العرض" className="flex gap-2">
      {btn('grid', 'عرض شبكة', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')}
      {btn('list', 'عرض قائمة', 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01')}
    </div>
  );
}

/** One compact strip for all categories without products (instead of big empty boxes). */
function ComingSoon({ names }) {
  if (!names.length) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-sea/40 bg-white/70 p-5">
      <p className="font-semibold">
        <Icon name="box" className="me-2 inline size-5 align-text-bottom text-sea" />
        قريباً: <bdi>{names.join(' - ')}</bdi>
      </p>
      <Btn3D href={waLink(`مرحبا اود الاستفسار عن منتجات ${names.join(' و')}`)} target="_blank" rel="noopener noreferrer"
        variant="deep" className="!py-2">
        <Icon name="chat" className="size-4" /> استفسر الآن
      </Btn3D>
    </div>
  );
}

/**
 * Sticky toolbar (search, categories with counts, sort, view) + the product list.
 * - No filter  -> grouped by category (a short preview of each).
 * - Filter set -> flat list with "load more".
 * - Search set -> fuzzy search results, best match first.
 * All filtering is client-side: browsing never touches the network.
 */
export default function Products({ categories, products, features, counts, categoryId, onCategory, onOpen }) {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('default');
  const q = useDebounce(query.trim());

  const roots = useMemo(() => categories.filter((c) => !c.parentId), [categories]);
  const nameOf = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.name])), [categories]);

  // Fuzzy search index, built once per catalog.
  const index = useMemo(() => buildIndex(products, categories), [products, categories]);
  const results = useMemo(() => (q ? search(index, q, { categoryId }) : []), [index, q, categoryId]);
  const suggestions = useMemo(
    () => results.slice(0, SUGGESTIONS).map((r) => ({ ...r, categoryName: nameOf[r.product.categoryId] })),
    [results, nameOf],
  );

  // Reset paging whenever the filter changes.
  useEffect(() => setLimit(PAGE_SIZE), [categoryId, q, sort]);

  const filtered = useMemo(() => {
    let out;
    if (q) {
      out = results.map((r) => r.product); // relevance order
    } else {
      const ids = categoryId ? descendantIds(categories, categoryId) : null;
      out = products.filter((p) => !ids || ids.has(p.categoryId));
    }
    return sort === 'name' ? [...out].sort((a, b) => a.name.localeCompare(b.name, 'ar')) : out;
  }, [products, categories, categoryId, q, results, sort]);

  const grouped = !categoryId && !q;

  // Grouped view: categories with products get a section; empty ones go to one strip.
  const { groups, empty } = useMemo(() => {
    if (!grouped) return { groups: [], empty: [] };
    const seen = new Set();
    const all = roots.map((c) => {
      const ids = descendantIds(categories, c.id);
      const items = products.filter((p) => ids.has(p.categoryId));
      items.forEach((p) => seen.add(p.id));
      return { category: c, items: sort === 'name' ? [...items].sort((a, b) => a.name.localeCompare(b.name, 'ar')) : items };
    });
    const rest = products.filter((p) => !seen.has(p.id));
    if (rest.length) all.push({ category: { id: 'other', name: 'منتجات أخرى' }, items: rest });
    return {
      groups: all.filter((g) => g.items.length),
      empty: all.filter((g) => !g.items.length).map((g) => g.category.name),
    };
  }, [grouped, categories, products, roots, sort]);

  const activeName = categoryId ? nameOf[categoryId] : null;
  const wrapClass = view === 'list' ? LIST : GRID;
  const cardProps = { features, onOpen, view };

  return (
    <section id="products" aria-labelledby="prod-title" className="tile-texture-brand scroll-mt-[var(--header-h,76px)] bg-mist pb-16 pt-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle id="prod-title" en="PRODUCTS" title={activeName ? `منتجات ${activeName}` : 'كل المنتجات'}
          hint={`${filtered.length} منتج`} />
      </div>

      {/* sticky toolbar */}
      <div className="sticky top-[var(--header-h,76px)] z-20 mb-8 border-y border-brand/10 bg-white/95 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4">
          <div className="flex flex-wrap items-center gap-3">
            <SearchBar value={query} onChange={setQuery} suggestions={suggestions} onOpen={onOpen} />
            <label className="flex items-center gap-2 text-sm font-bold">
              <span className="sr-only sm:not-sr-only">ترتيب</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="min-h-[44px] rounded-xl border-2 border-brand/15 bg-white px-3 font-semibold outline-none focus:border-brand">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <ViewToggle view={view} onChange={setView} />
          </div>

          <div role="group" aria-label="تصفية حسب القسم" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {[{ id: null, name: 'الكل' }, ...roots].map((c) => {
              const on = categoryId === c.id;
              const n = c.id ? counts[c.id] ?? 0 : products.length;
              return (
                <button key={c.id ?? 'all'} type="button" aria-pressed={on} onClick={() => onCategory(c.id)}
                  className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition hover:-translate-y-0.5 active:translate-y-0.5 ${
                    on ? 'bg-brand text-white shadow-edge-brand-sm' : 'bg-white text-brand ring-1 ring-brand/15 shadow-edge-white-sm'
                  }`}>
                  {c.name}
                  <span className={`rounded-full px-2 text-xs ${on ? 'bg-white text-brand' : 'bg-brand text-white'}`}>{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* results */}
      <div className="mx-auto max-w-6xl px-4" aria-live="polite">
        {grouped ? (
          <div className="space-y-14">
            {groups.map(({ category, items }) => (
              <div key={category.id}>
                <Reveal effect="side" className="mb-5 flex items-center justify-between gap-3 border-b-2 border-brand/10 pb-3">
                  <h3 className="flex items-center gap-3 text-2xl font-black">
                    <span className="h-7 w-2 bg-gold clip-chip" aria-hidden="true" />
                    {category.name}
                    <span className="rounded-full bg-brand px-3 py-0.5 text-xs text-white">{items.length}</span>
                  </h3>
                  {items.length > GROUP_PREVIEW && category.id !== 'other' && (
                    <button type="button" onClick={() => onCategory(category.id)}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 text-sm font-bold text-brand hover:bg-brand hover:text-white">
                      عرض الكل ({items.length}) <Icon name="arrow" className="size-4" />
                    </button>
                  )}
                </Reveal>
                <ul className={wrapClass}>
                  {items.slice(0, GROUP_PREVIEW).map((p, i) => (
                    <ProductCard key={p.id} product={p} {...cardProps} priority={i < 2} />
                  ))}
                </ul>
              </div>
            ))}
            <ComingSoon names={empty} />
          </div>
        ) : filtered.length ? (
          <>
            <ul className={wrapClass}>
              {filtered.slice(0, limit).map((p, i) => (
                <ProductCard key={p.id} product={p} {...cardProps} categoryName={nameOf[p.categoryId]} priority={i < 4} />
              ))}
            </ul>
            {filtered.length > limit && (
              <div className="mt-10 text-center">
                <Btn3D variant="deep" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                  عرض المزيد ({filtered.length - limit})
                </Btn3D>
              </div>
            )}
          </>
        ) : q ? (
          // scroll offset: clears the sticky header and toolbar when this block is scrolled into view
          <div className="scroll-mt-[calc(var(--header-h,76px)+9rem)] rounded-2xl bg-white px-6 py-14 text-center shadow-float">
            <p className="text-lg font-bold">لا توجد نتائج لـ "{query.trim()}"</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Btn3D variant="deep" href={waLink(`مرحبا اود الاستفسار عن ${query.trim()}`)} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" className="size-4" /> استفسر عبر واتساب
              </Btn3D>
              <Btn3D onClick={() => setQuery('')}>مسح البحث</Btn3D>
            </div>
          </div>
        ) : (
          <ComingSoon names={[activeName ?? 'هذا القسم']} />
        )}
      </div>
    </section>
  );
}
