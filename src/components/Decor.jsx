import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import { GoldCorners } from './Luxe';
import { DECOR } from '../config/content';
import { waLink } from '../config/store';
import living from '../assets/brand/decor-living.webp';

/**
 * Modern decor (ivory band): the brochure's 8 decor lines as arched showroom samples.
 * Each sample tilts toward the pointer; the arch window pops forward, the label sits behind it.
 * These lines are not in the API catalog, so each sample asks about it on WhatsApp.
 */
export default function Decor() {
  return (
    <section id="decor" aria-labelledby="decor-title" className="bg-ivory relative scroll-mt-24 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <SectionTitle id="decor-title" no="02" title="عالم الديكور الحديث" en="MODERN DECOR" lead={DECOR.title}
            hint={DECOR.intro} className="mb-0" />
          <Reveal effect="zoom">
            <Tilt max={6} glare className="relative rounded-3xl">
              {/* gold outline frame behind the photo, offset in Z */}
              <span aria-hidden="true" className="absolute inset-0 rounded-3xl border border-gold/60 [transform:translate3d(18px,18px,-40px)]" />
              <img src={living} alt="صالة بحائط رخام بتصميم Open Book وشرائح استانلس ذهبية" width="1400" height="1001"
                loading="lazy" decoding="async" className="relative aspect-[16/10] w-full rounded-3xl object-cover shadow-lux" />
              <GoldCorners className="inset-3 [transform:translateZ(30px)]" />
            </Tilt>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {DECOR.items.map((it, i) => (
            <Reveal as="li" key={it.text} effect="rise" delay={(i % 4) * 100}>
              <Tilt max={10} glare wrapperClassName="h-full"
                className="group relative h-full rounded-[1.75rem] bg-white p-2.5 shadow-float ring-1 ring-brand/10 transition-[transform,box-shadow] duration-300 hover:shadow-lux has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand">
                <a href={waLink(`مرحبا اود الاستفسار عن ${it.text}`)} target="_blank" rel="noopener noreferrer"
                  aria-label={`${it.text} - استفسر عبر واتساب`}
                  className="flex h-full flex-col transform-style-3d focus-visible:outline-none">
                  {/* arch window pops forward out of the card */}
                  <span className="translate-z-8 relative block aspect-[3/4] overflow-hidden rounded-b-2xl rounded-t-full shadow-md">
                    <img src={it.img} alt="" width="320" height="320" loading="lazy" decoding="async"
                      className="size-full object-cover transition duration-[1400ms] ease-out group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-brand-ink/75 to-transparent" />
                    {/* inner hairline arch: closes in and turns gold on hover */}
                    <span aria-hidden="true" className="absolute inset-2 rounded-b-xl rounded-t-full border border-white/45 transition-all duration-500 group-hover:inset-3 group-hover:border-sand" />
                    <span aria-hidden="true" dir="ltr"
                      className="absolute inset-x-0 bottom-3 text-center font-display text-sm italic tracking-[.2em] text-sand">
                      N° {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="translate-z-4 flex flex-1 flex-col items-center gap-2 px-2 pb-3 pt-4 text-center">
                    <span className="font-extrabold leading-snug">{it.text}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand/80 transition group-hover:gap-2 group-hover:text-brand">
                      <Icon name="chat" className="size-3.5" /> استفسر الآن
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
