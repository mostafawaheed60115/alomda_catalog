import { useMemo } from 'react';
import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import { GoldCorners, SilkLines } from './Luxe';
import { BUILDING } from '../config/content';
import trowel from '../assets/brand/build-trowel.webp';

// Brochure brand names -> catalog category names (the API spells Mapei as "Mapea").
const ALIAS = { mapei: 'mapea' };
const key = (s) => s.toLowerCase().replace(/\s+/g, '');

/** One brand plate. A button when the catalog has that brand (filters the product list), else a label. */
function BrandPlate({ name, id, onSelect, className = '' }) {
  const cls = `gold-border relative grid min-h-[64px] w-full place-items-center rounded-2xl px-3 font-display text-sm font-semibold tracking-[.18em] ${className}`;
  return id ? (
    <button type="button" onClick={() => onSelect(id)} dir="ltr" aria-label={`عرض منتجات ${name}`}
      className={`${cls} transition duration-300 hover:bg-white hover:text-brand`}>
      {name}
    </button>
  ) : (
    <span dir="ltr" className={cls}>{name}</span>
  );
}

/**
 * Building & finishing solutions (pearl band) + the brands as a slowly turning 3D ring on velvet.
 * The ring pauses on hover or keyboard focus. Phones and reduced motion get a flat grid instead.
 */
export default function Building({ categories, onSelect }) {
  const byBrand = useMemo(() => {
    const map = new Map(categories.filter((c) => !c.parentId).map((c) => [key(c.name), c.id]));
    return Object.fromEntries(BUILDING.brands.map((b) => [b, map.get(ALIAS[key(b)] ?? key(b)) ?? null]));
  }, [categories]);
  const n = BUILDING.brands.length;

  return (
    <section id="building" aria-labelledby="building-title" className="bg-pearl relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <div>
            <SectionTitle id="building-title" no="03" title="مواد البناء والتشطيب" en="BUILDING SOLUTIONS" lead={BUILDING.title} className="mb-8" />
            {/* rows ruled by gold hairlines instead of boxes */}
            <ul className="divide-y divide-sand/40 border-y border-sand/40">
              {BUILDING.items.map((it, i) => (
                <Reveal as="li" key={it.text} effect="side" delay={i * 90}>
                  <div className="group flex items-center gap-4 py-3.5 transition duration-300 hover:-translate-x-1.5 [perspective:600px]">
                    {/* gold ring medallion; it turns like a coin and fills teal on hover */}
                    <span className="grid size-12 shrink-0 place-items-center rounded-full text-brand ring-1 ring-gold/70 transition duration-500 group-hover:bg-brand group-hover:text-white group-hover:[transform:rotateY(180deg)]">
                      <Icon name={it.icon} className="size-5 transition-transform duration-500 group-hover:[transform:rotateY(180deg)]" />
                    </span>
                    <span className="text-lg font-bold">{it.text}</span>
                    <Icon name="arrow" className="ms-auto size-4 text-gold opacity-0 transition duration-300 group-hover:opacity-100" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal effect="flip">
            <Tilt max={7} glare base={{ x: 2, y: 7 }} className="relative rounded-3xl">
              <span aria-hidden="true" className="absolute inset-0 rounded-3xl border border-gold/60 [transform:translate3d(-18px,18px,-40px)]" />
              <img src={trowel} alt="يد تفرد مونة اللصق بالمحارة على حائط" width="1100" height="619" loading="lazy" decoding="async"
                className="relative aspect-[16/10] w-full rounded-3xl object-cover shadow-lux" />
              <GoldCorners className="inset-3 [transform:translateZ(30px)]" />
            </Tilt>
          </Reveal>
        </div>

        <Reveal effect="tilt" className="on-dark bg-velvet relative mt-24 overflow-hidden rounded-[2rem] px-6 py-12 text-white shadow-lux sm:px-10">
          <SilkLines lines={7} flip className="inset-0 size-full opacity-70" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-sand/25" />
          <p dir="ltr" className="relative text-center font-display text-[.7rem] font-semibold uppercase tracking-[.4em] text-white/70">Trusted Brands</p>
          <p className="relative mt-2 text-center text-xl font-extrabold">{BUILDING.brandsIntro}</p>

          {/* 3D ring: md+ with motion allowed */}
          <div className="ring-scene relative mt-8 hidden h-48 items-center justify-center md:flex motion-reduce:!hidden">
            <ul className="ring-track h-16 w-44" style={{ '--n': n, '--r': '270px' }}>
              {BUILDING.brands.map((b, i) => (
                <li key={b} className="ring-item [backface-visibility:hidden]" style={{ '--i': i }}>
                  <BrandPlate name={b} id={byBrand[b]} onSelect={onSelect}
                    className="h-full bg-white/10 text-white shadow-[inset_0_1px_0_rgb(255_255_255/.25),0_16px_26px_-14px_rgb(4_46_51/.9)]" />
                </li>
              ))}
            </ul>
            {/* floor light under the ring */}
            <span aria-hidden="true" className="absolute bottom-0 h-8 w-2/3 rounded-[50%] bg-gold/15 blur-2xl" />
          </div>

          {/* flat grid: phones, or reduced motion */}
          <ul className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden motion-reduce:!grid">
            {BUILDING.brands.map((b) => (
              <li key={b}>
                <BrandPlate name={b} id={byBrand[b]} onSelect={onSelect} className="bg-white/10" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
