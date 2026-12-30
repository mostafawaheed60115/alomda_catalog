import { useMemo } from 'react';
import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import { BUILDING } from '../config/content';
import trowel from '../assets/brand/build-trowel.webp';

// Brochure brand names -> catalog category names (the API spells Mapei as "Mapea").
const ALIAS = { mapei: 'mapea' };
const key = (s) => s.toLowerCase().replace(/\s+/g, '');

/** One brand plate. A button when the catalog has that brand (filters the product list), else a label. */
function BrandPlate({ name, id, onSelect, className = '' }) {
  const cls = `grid min-h-[64px] w-full place-items-center rounded-2xl px-3 text-sm font-extrabold tracking-wide ${className}`;
  return id ? (
    <button type="button" onClick={() => onSelect(id)} dir="ltr" aria-label={`عرض منتجات ${name}`}
      className={`${cls} transition hover:bg-white hover:text-brand`}>
      {name}
    </button>
  ) : (
    <span dir="ltr" className={cls}>{name}</span>
  );
}

/**
 * Building & finishing solutions (white band) + the brands as a slowly turning 3D ring.
 * The ring pauses on hover or keyboard focus. Phones and reduced motion get a flat grid instead.
 */
export default function Building({ categories, onSelect }) {
  const byBrand = useMemo(() => {
    const map = new Map(categories.filter((c) => !c.parentId).map((c) => [key(c.name), c.id]));
    return Object.fromEntries(BUILDING.brands.map((b) => [b, map.get(ALIAS[key(b)] ?? key(b)) ?? null]));
  }, [categories]);
  const n = BUILDING.brands.length;

  return (
    <section id="building" aria-labelledby="building-title" className="relative scroll-mt-24 overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <SectionTitle id="building-title" no="03" title="مواد البناء والتشطيب" en="BUILDING SOLUTIONS" lead={BUILDING.title} className="mb-6" />
            <ul className="grid gap-3">
              {BUILDING.items.map((it, i) => (
                <Reveal as="li" key={it.text} effect="side" delay={i * 90}>
                  <div className="group flex items-center gap-4 rounded-2xl bg-mist p-3 ring-1 ring-brand/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-float [perspective:600px]">
                    {/* icon block flips a little on hover, like turning a tile in the hand */}
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-edge-brand transition-transform duration-500 group-hover:[transform:rotateY(180deg)]">
                      <Icon name={it.icon} className="size-6 transition-transform duration-500 group-hover:[transform:rotateY(180deg)]" />
                    </span>
                    <span className="text-lg font-bold">{it.text}</span>
                    <span aria-hidden="true" className="ms-auto h-8 w-1 rounded-full bg-gold opacity-0 transition group-hover:opacity-100" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal effect="flip">
            <Tilt max={8} glare base={{ x: 3, y: 8 }} className="plate-stack rounded-3xl">
              <img src={trowel} alt="يد تفرد مونة اللصق بالمحارة على حائط" width="1100" height="619" loading="lazy" decoding="async"
                className="relative aspect-[16/10] w-full rounded-3xl object-cover shadow-float-lg [clip-path:polygon(56px_0,100%_0,100%_100%,0_100%,0_56px)]" />
            </Tilt>
          </Reveal>
        </div>

        <Reveal effect="tilt" className="on-dark tile-texture relative mt-20 overflow-hidden rounded-[2rem] bg-brand px-6 py-10 text-white shadow-float-lg sm:px-10">
          <div aria-hidden="true" className="orb -end-20 -top-20 size-72 bg-gold/20" />
          <p className="relative text-center text-lg font-bold text-white/85">{BUILDING.brandsIntro}</p>

          {/* 3D ring: md+ with motion allowed */}
          <div className="ring-scene relative mt-8 hidden h-48 items-center justify-center md:flex motion-reduce:!hidden">
            <ul className="ring-track h-16 w-44" style={{ '--n': n, '--r': '260px' }}>
              {BUILDING.brands.map((b, i) => (
                <li key={b} className="ring-item [backface-visibility:hidden]" style={{ '--i': i }}>
                  <BrandPlate name={b} id={byBrand[b]} onSelect={onSelect}
                    className="h-full bg-white/10 text-base text-white shadow-[inset_0_1px_0_rgb(255_255_255/.3),0_14px_24px_-14px_rgb(4_46_51/.9)] ring-1 ring-sand/60" />
                </li>
              ))}
            </ul>
            {/* floor reflection */}
            <span aria-hidden="true" className="absolute bottom-0 h-6 w-2/3 rounded-[50%] bg-brand-ink/50 blur-xl" />
          </div>

          {/* flat grid: phones, or reduced motion */}
          <ul className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden motion-reduce:!grid">
            {BUILDING.brands.map((b) => (
              <li key={b}>
                <BrandPlate name={b} id={byBrand[b]} onSelect={onSelect} className="bg-white/10 ring-1 ring-sand/50" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
