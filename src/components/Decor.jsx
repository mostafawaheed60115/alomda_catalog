import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { DECOR } from '../config/content';
import { waLink } from '../config/store';
import living from '../assets/brand/decor-living.webp';

/**
 * Modern decor (mist band): the brochure's 8 decor lines as material swatches.
 * These lines are not in the API catalog, so each swatch asks about it on WhatsApp.
 */
export default function Decor() {
  return (
    <section id="decor" aria-labelledby="decor-title" className="tile-texture-brand scroll-mt-24 bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <SectionTitle id="decor-title" no="02" title="عالم الديكور الحديث" en="MODERN DECOR" lead={DECOR.title}
            hint={DECOR.intro} className="mb-0" />
          <div className="drop-shadow-[0_28px_28px_rgba(8,81,89,.28)]">
            <div className="relative overflow-hidden rounded-3xl clip-roof-lg">
              <img src={living} alt="صالة بحائط رخام بتصميم Open Book وشرائح استانلس ذهبية" width="1400" height="1001"
                loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              {/* the logo's two rafters along the cut corner (decorative). Physical right: clip-roof-lg
                  cuts the bottom-right corner, and the bands sit just inside the cut. */}
              <span aria-hidden="true" className="absolute bottom-0 right-0 h-24 w-24 bg-[linear-gradient(135deg,transparent_0_49%,#D99C2B_49%_58%,transparent_58%_62%,#D9B471_62%_65%,transparent_65%)]" />
            </div>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {DECOR.items.map((it) => (
            <li key={it.text}>
              <a href={waLink(`مرحبا اود الاستفسار عن ${it.text}`)} target="_blank" rel="noopener noreferrer"
                aria-label={`${it.text} - استفسر عبر واتساب`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-brand/10 transition hover:-translate-y-1 hover:shadow-float-lg">
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <img src={it.img} alt="" width="320" height="320" loading="lazy" decoding="async"
                    className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gold" />
                </span>
                <span className="flex flex-1 items-start justify-between gap-2 p-4">
                  <span className="font-extrabold leading-snug">{it.text}</span>
                  <Icon name="chat" className="mt-1 size-4 shrink-0 text-sea transition group-hover:text-brand" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
