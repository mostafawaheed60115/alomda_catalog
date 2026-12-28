import { useMemo } from 'react';
import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { BUILDING } from '../config/content';
import trowel from '../assets/brand/build-trowel.webp';

// Brochure brand names -> catalog category names (the API spells Mapei as "Mapea").
const ALIAS = { mapei: 'mapea' };
const key = (s) => s.toLowerCase().replace(/\s+/g, '');

/**
 * Building & finishing solutions (white band) + the brands strip.
 * A brand plate filters the product list to that brand when the catalog has it.
 */
export default function Building({ categories, onSelect }) {
  const byBrand = useMemo(() => {
    const map = new Map(categories.filter((c) => !c.parentId).map((c) => [key(c.name), c.id]));
    return Object.fromEntries(BUILDING.brands.map((b) => [b, map.get(ALIAS[key(b)] ?? key(b)) ?? null]));
  }, [categories]);

  return (
    <section id="building" aria-labelledby="building-title" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionTitle id="building-title" no="03" title="مواد البناء والتشطيب" en="BUILDING SOLUTIONS" lead={BUILDING.title} className="mb-6" />
            <ul className="grid gap-3">
              {BUILDING.items.map((it) => (
                <li key={it.text} className="flex items-center gap-4 rounded-2xl bg-mist p-3 ring-1 ring-brand/10">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-edge-brand-sm">
                    <Icon name={it.icon} className="size-6" />
                  </span>
                  <span className="text-lg font-bold">{it.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="drop-shadow-[0_28px_28px_rgba(8,81,89,.28)]">
            <img src={trowel} alt="يد تفرد مونة اللصق بالمحارة على حائط" width="1100" height="619" loading="lazy" decoding="async"
              className="aspect-[16/10] w-full rounded-3xl object-cover [clip-path:polygon(56px_0,100%_0,100%_100%,0_100%,0_56px)]" />
          </div>
        </div>

        <div className="on-dark tile-texture relative mt-14 overflow-hidden rounded-3xl bg-brand px-6 py-8 text-white sm:px-10">
          <p className="font-bold text-white/80">{BUILDING.brandsIntro}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {BUILDING.brands.map((b) => {
              const id = byBrand[b];
              const cls = 'grid min-h-[56px] w-full place-items-center rounded-xl bg-white/10 px-3 text-sm font-extrabold tracking-wide ring-1 ring-sand/50';
              return (
                <li key={b}>
                  {id ? (
                    <button type="button" onClick={() => onSelect(id)} dir="ltr"
                      aria-label={`عرض منتجات ${b}`} className={`${cls} transition hover:bg-white hover:text-brand`}>
                      {b}
                    </button>
                  ) : (
                    <span dir="ltr" className={cls}>{b}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
