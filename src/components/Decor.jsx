import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import { DECOR } from '../config/content';
import { waLink } from '../config/store';
import living from '../assets/brand/decor-living.webp';

/**
 * Modern decor (mist band): the brochure's 8 decor lines as 3D material swatches.
 * Each swatch tilts toward the pointer; image, number and label sit at different depths.
 * These lines are not in the API catalog, so each swatch asks about it on WhatsApp.
 */
export default function Decor() {
  return (
    <section id="decor" aria-labelledby="decor-title" className="tile-texture-brand relative scroll-mt-24 overflow-hidden bg-mist">
      <div aria-hidden="true" className="orb -end-40 top-1/3 size-[28rem] bg-sea/20" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <SectionTitle id="decor-title" no="02" title="عالم الديكور الحديث" en="MODERN DECOR" lead={DECOR.title}
            hint={DECOR.intro} className="mb-0" />
          <Reveal effect="zoom">
            <Tilt max={6} glare wrapperClassName="drop-shadow-[0_28px_28px_rgba(8,81,89,.28)]" className="rounded-3xl">
              <div className="relative overflow-hidden rounded-3xl clip-roof-lg">
                <img src={living} alt="صالة بحائط رخام بتصميم Open Book وشرائح استانلس ذهبية" width="1400" height="1001"
                  loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                {/* the logo's two rafters along the cut corner (decorative) */}
                <span aria-hidden="true" className="absolute bottom-0 right-0 h-24 w-24 bg-[linear-gradient(135deg,transparent_0_49%,#D99C2B_49%_58%,transparent_58%_62%,#D9B471_62%_65%,transparent_65%)]" />
              </div>
            </Tilt>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {DECOR.items.map((it, i) => (
            <Reveal as="li" key={it.text} effect="flip" delay={(i % 4) * 90}>
              <Tilt max={12} glare wrapperClassName="h-full"
                className="group relative h-full rounded-2xl bg-white shadow-float ring-1 ring-brand/10 transition-[transform,box-shadow] duration-200 hover:shadow-float-lg has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand">
                <a href={waLink(`مرحبا اود الاستفسار عن ${it.text}`)} target="_blank" rel="noopener noreferrer"
                  aria-label={`${it.text} - استفسر عبر واتساب`}
                  className="flex h-full flex-col rounded-2xl transform-style-3d focus-visible:outline-none">
                  {/* image pops forward out of the card */}
                  <span className="translate-z-8 relative m-2 mb-0 block aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                    <img src={it.img} alt="" width="320" height="320" loading="lazy" decoding="async"
                      className="size-full object-cover transition duration-700 group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-l from-gold to-sand" />
                    <span aria-hidden="true" dir="ltr"
                      className="absolute end-2 top-2 rounded-lg bg-brand/85 px-2 py-0.5 text-xs font-black text-sand backdrop-blur">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="translate-z-4 flex flex-1 items-start justify-between gap-2 p-4">
                    <span className="font-extrabold leading-snug">{it.text}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mist text-sea transition group-hover:bg-gold group-hover:text-brand-ink">
                      <Icon name="chat" className="size-4" />
                    </span>
                  </span>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
