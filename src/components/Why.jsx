import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Btn3D, Reveal, Tilt } from './ui3d';
import { Ornament, SilkLines } from './Luxe';
import { WHY } from '../config/content';
import { telLink, waLink } from '../config/store';
import { useParallax } from '../hooks/useParallax';

/** Why ALOMDA (velvet band): the brochure's six reasons as gold-edged glass cards, its closing line, and a help CTA. */
export default function Why() {
  const scene = useParallax();
  return (
    <section id="why" ref={scene} aria-labelledby="why-title" className="on-dark bg-velvet relative isolate scroll-mt-24 overflow-hidden text-white">
      <div aria-hidden="true" className="spotlight" />
      {/* a flourish in the empty top-left corner, clear of the cards and the closing line */}
      <SilkLines shape="corner" lines={9} className="inset-x-0 top-0 hidden h-[24rem] w-full md:block" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <SectionTitle id="why-title" tone="dark" no="04" title="لماذا العمدة؟" en="WHY ALOMDA" lead={WHY.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.items.map((it, i) => (
            <Reveal as="li" key={it.text} effect="tilt" delay={(i % 3) * 110}>
              {/* no backdrop-blur on the card: it would flatten its 3D layers */}
              <Tilt max={12} glare wrapperClassName="h-full"
                className="gold-border group relative flex h-full items-center gap-4 rounded-2xl bg-white/[.07] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/.18),0_24px_40px_-24px_rgb(4_46_51/.9)] transition-colors duration-300 hover:bg-white/[.12]">
                {/* medallion floats above the glass and turns like a coin on hover */}
                <span className="translate-z-12 relative grid size-14 shrink-0 place-items-center rounded-full bg-brand-deep text-sand ring-1 ring-sand/70 shadow-[0_10px_20px_-8px_rgb(4_46_51/.9)] transition-transform duration-700 group-hover:[transform:translateZ(48px)_rotateY(360deg)]">
                  <span aria-hidden="true" className="absolute inset-1 rounded-full border border-sand/25" />
                  <Icon name={it.icon} className="size-6" />
                </span>
                <span className="translate-z-6 text-lg font-bold leading-snug">{it.text}</span>
                <span aria-hidden="true" dir="ltr"
                  className="num-outline num-outline-dark translate-z-4 ms-auto self-start font-display text-4xl font-semibold leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Tilt>
            </Reveal>
          ))}
        </ol>

        <Reveal effect="zoom" className="mt-20 text-center">
          <Ornament />
          <p className="mt-6 text-2xl font-black sm:text-4xl">
            <span className="text-foil text-foil-live">{WHY.close}</span>
          </p>
        </Reveal>

        {/* invitation card: white, with an inner gold hairline frame */}
        <Reveal effect="tilt" className="on-light relative mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-7 text-brand shadow-lux sm:flex-row sm:items-center sm:p-10">
          <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-gold/45" />
          <div className="relative">
            <h3 className="text-2xl font-black">محتاج مساعدة في اختيار الخامات؟</h3>
            <p className="mt-1 text-brand/80">كلمنا وهنساعدك تختار وتنسّق الخامات المناسبة لمشروعك.</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Btn3D href={waLink('مرحبا اود المساعدة في اختيار الخامات لمشروعي')} target="_blank" rel="noopener noreferrer" variant="gold">
              <Icon name="chat" className="size-4" /> واتساب
            </Btn3D>
            <Btn3D href={telLink}><Icon name="phone" className="size-4" /> اتصل الآن</Btn3D>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
