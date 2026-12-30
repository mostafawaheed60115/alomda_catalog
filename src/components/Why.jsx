import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Btn3D, Reveal, Tilt } from './ui3d';
import { WHY } from '../config/content';
import { telLink, waLink } from '../config/store';

/** Why ALOMDA (brand band): the brochure's six reasons, its closing line, and a help CTA. */
export default function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-dark tile-texture relative scroll-mt-24 overflow-hidden bg-brand text-white">
      <div aria-hidden="true" className="orb -start-32 top-10 size-96 bg-gold/15" />
      <div aria-hidden="true" className="orb -end-40 bottom-0 size-[30rem] bg-sea/40" style={{ animationDelay: '-7s' }} />
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
        <SectionTitle id="why-title" tone="dark" no="04" title="لماذا العمدة؟" en="WHY ALOMDA" lead={WHY.title} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.items.map((it, i) => (
            <Reveal as="li" key={it.text} effect="tilt" delay={(i % 3) * 110}>
              <Tilt max={12} glare wrapperClassName="h-full"
                // no backdrop-blur here: it would flatten the 3D layers of the card
                className="group relative flex h-full items-center gap-4 rounded-2xl bg-white/10 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/.25),0_18px_30px_-18px_rgb(4_46_51/.8)] ring-1 ring-white/20 transition-colors duration-300 hover:bg-white/15">
                {/* icon coin floats above the glass and turns on hover */}
                <span className="translate-z-12 grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-edge-white transition-transform duration-700 group-hover:[transform:translateZ(48px)_rotateY(360deg)]">
                  <Icon name={it.icon} className="size-7" />
                </span>
                <span className="translate-z-6 text-lg font-bold leading-snug">{it.text}</span>
                <span aria-hidden="true" className="translate-z-4 ms-auto self-start text-2xl font-black text-sand/70" dir="ltr">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="absolute inset-x-6 bottom-0 h-0.5 origin-right scale-x-0 bg-gradient-to-l from-gold to-sand transition-transform duration-500 group-hover:scale-x-100" />
              </Tilt>
            </Reveal>
          ))}
        </ol>
        <Reveal as="p" effect="zoom" className="mt-14 text-center text-2xl font-black sm:text-4xl">
          <span className="text-shimmer">{WHY.close}</span>
        </Reveal>

        <Reveal effect="tilt" className="on-light mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-6 text-brand shadow-float-lg ring-4 ring-sand/40 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl font-black">محتاج مساعدة في اختيار الخامات؟</h3>
            <p className="mt-1 text-brand/80">كلمنا وهنساعدك تختار وتنسّق الخامات المناسبة لمشروعك.</p>
          </div>
          <div className="flex flex-wrap gap-3">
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
