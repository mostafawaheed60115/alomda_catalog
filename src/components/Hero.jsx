import { Icon } from './Icons';
import { Btn3D, Cube3D } from './ui3d';
import { CONTACT, waLink } from '../config/store';
import { DECOR, SLOGAN, TAGLINE_EN } from '../config/content';
import { focusSearch } from '../search/focus.js';
import { useParallax } from '../hooks/useParallax';
import { useInView } from '../hooks/useReveal';
import { useCountUp } from '../hooks/useCountUp';
import HeroVideo from './HeroVideo';

/** Glass stat slab; numbers count up the first time the row is seen. */
function Stat({ value, prefix = '', label, start, delay }) {
  const n = useCountUp(value, start);
  return (
    <div className="glass word-in rounded-2xl px-4 py-3 text-center" style={{ '--d': `${delay}ms` }}>
      <div className="text-3xl font-black text-gold" dir="ltr">{prefix}{n}</div>
      <div className="text-xs font-semibold text-white/80">{label}</div>
    </div>
  );
}

/** The logo's roof as decoration: two gold rafters cutting the corner at 45 degrees. */
const Rafters = ({ className, style }) => (
  <svg aria-hidden="true" viewBox="0 0 200 200" className={className} style={style}>
    <path d="M0 96 L96 0 L120 0 L0 120 Z" fill="#D99C2B" />
    <path d="M0 136 L136 0 L144 0 L0 144 Z" fill="#D9B471" />
  </svg>
);

/** Splits a line into words that flip in one after another. */
function Words({ text, start = 0, className = '' }) {
  return text.split(' ').map((w, i) => (
    // eslint-disable-next-line react/no-array-index-key
    // The entrance and the shimmer are two animations, so they live on two nested spans.
    <span key={i} className="word-in" style={{ '--d': `${start + i * 90}ms` }}>
      <span className={className}>{w}</span>{'\u00A0'}
    </span>
  ));
}

// Cube faces + floating tiles use the real decor swatches.
const swatch = (i) => DECOR.items[i % DECOR.items.length].img;
const cubeFaces = [0, 2, 1, 6, 5, 7].map((i) => <img key={i} src={swatch(i)} alt="" loading="lazy" decoding="async" />);

/**
 * Brand-teal hero as a 3D scene. The pointer moves every layer at its own depth (--px/--py from useParallax):
 * glowing orbs far back, the video stage turned in 3D, a floating material cube and swatch tiles in front.
 * One primary action (browse, gold), two secondary ones (WhatsApp, search).
 */
export default function Hero({ categoryCount, productCount, featured, onOpen }) {
  const scene = useParallax();
  const [statsRef, statsIn] = useInView();
  const img = featured?.images[0];
  const leadWords = SLOGAN.lead.split(' ').length;

  return (
    <section id="top" ref={scene} className="on-dark tile-texture relative overflow-hidden bg-brand text-white">
      {/* far layer: soft orbs (brand hues at low alpha) */}
      <div aria-hidden="true" className="orb -bottom-40 start-[-8rem] size-[30rem] bg-gold/15" />
      <div aria-hidden="true" className="orb -top-32 end-1/3 size-[26rem] bg-sea/40" style={{ animationDelay: '-6s' }} />
      <div aria-hidden="true" className="plx absolute inset-0" style={{ '--depth': '-24px' }}>
        <Rafters className="pointer-events-none absolute -end-2 -top-2 size-40 sm:size-56" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 md:grid-cols-2 md:grid-rows-[auto_1fr] md:items-center md:gap-x-12 md:py-24">
        <div className="md:col-start-1 md:row-start-1">
          <p dir="ltr" className="word-in text-end text-xs font-bold tracking-[.32em] text-sand">{TAGLINE_EN}</p>
          {/* sizes keep "وتفاصيل تصنع الفرق." on one line (checked at 360-1440 px) */}
          <h1 className="mt-4 text-[2rem] font-black leading-[1.35] sm:text-5xl md:text-[2rem] lg:text-[2.6rem] xl:text-5xl">
            <span className="block"><Words text={SLOGAN.lead} start={150} /></span>
            <span className="block"><Words text={SLOGAN.accent} start={150 + leadWords * 90} className="text-shimmer" /></span>
          </h1>
          <span aria-hidden="true" className="word-in mt-6 block h-1 w-24 bg-gradient-to-l from-gold to-sand clip-chip" style={{ '--d': '700ms' }} />
          <p className="word-in mt-5 max-w-md text-lg leading-relaxed text-white/85" style={{ '--d': '800ms' }}>
            {CONTACT.name} {CONTACT.tagline} في أسيوط. أكثر من 30 عامًا من الخبرة في البناء والتشطيب والديكور.
          </p>

          <div className="word-in mt-8 flex flex-wrap gap-3" style={{ '--d': '950ms' }}>
            <Btn3D href="#products" variant="gold">
              تصفح المنتجات <Icon name="arrow" className="size-4" />
            </Btn3D>
            <Btn3D href={waLink()} variant="white" target="_blank" rel="noopener noreferrer">
              <Icon name="chat" className="size-4" /> واتساب
            </Btn3D>
            <Btn3D variant="outline" onClick={() => focusSearch()}>
              <Icon name="search" className="size-4" /> بحث
            </Btn3D>
          </div>
        </div>

        {/* 3D stage: perspective box -> turned panel -> video + floating objects at different Z depths. */}
        <div className="relative mx-auto h-[420px] w-full [perspective:1200px] md:col-start-2 md:row-span-2 md:row-start-1 md:h-[500px] md:max-w-[480px]">
          <div className="stage-3d relative size-full">
            {/* back plate: gives the panel visible thickness */}
            <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-brand-deep shadow-float-lg [transform:translateZ(-40px)_translate(-14px,14px)]" />
            <HeroVideo src="/hero-v2.mp4" poster="/hero-v2-poster.jpg" />

            {/* floating swatch tiles in front of the video (decorative) */}
            <div aria-hidden="true" className="pointer-events-none absolute -start-6 top-16 hidden [transform:translateZ(70px)] sm:block">
              <div className="float-y size-20 overflow-hidden rounded-2xl shadow-float-lg ring-4 ring-white/90" style={{ '--d': '-2s' }}>
                <img src={swatch(0)} alt="" className="size-full object-cover" loading="lazy" />
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -end-5 bottom-28 hidden [transform:translateZ(90px)] sm:block">
              <div className="float-y size-16 overflow-hidden rounded-2xl shadow-float-lg ring-4 ring-sand" style={{ '--d': '-4s' }}>
                <img src={swatch(5)} alt="" className="size-full object-cover" loading="lazy" />
              </div>
            </div>

            {/* material cube above the top corner */}
            <div className="pointer-events-none absolute -top-10 start-6 [transform:translateZ(120px)] md:-top-12">
              <div className="float-y" style={{ '--d': '-1s' }}>
                <Cube3D size={84} faces={cubeFaces} />
              </div>
            </div>

            {/* product strip pinned to the bottom, lifted toward the viewer */}
            {featured && (
              <button type="button" onClick={() => onOpen(featured)}
                className="absolute inset-x-3 bottom-3 z-10 flex h-[68px] items-center gap-3 rounded-2xl bg-white/95 p-2 text-start text-brand shadow-float-lg backdrop-blur transition [transform:translateZ(50px)] hover:[transform:translateZ(70px)]">
                {img && (
                  <img src={img.url} alt="" width="52" height="52" fetchpriority="high"
                    className="size-[52px] shrink-0 rounded-xl bg-mist object-contain p-1 ring-1 ring-brand/10" />
                )}
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-brand/80">منتج مميز</span>
                  <span className="block truncate font-bold">{featured.name}</span>
                </span>
                <span className="ms-auto inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white">
                  التفاصيل <Icon name="arrow" className="size-3" />
                </span>
              </button>
            )}
          </div>
        </div>

        <div ref={statsRef} className="md:col-start-1 md:row-start-2 md:self-end">
          <div className="grid max-w-md grid-cols-3 gap-3">
            <Stat value={30} prefix="+" label="عامًا من الخبرة" start={statsIn} delay={1100} />
            <Stat value={categoryCount} label="أقسام" start={statsIn} delay={1200} />
            <Stat value={productCount} label="منتج" start={statsIn} delay={1300} />
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a href="#about" aria-label="انزل لقسم من نحن"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 place-items-center md:grid">
        <span className="grid h-10 w-6 justify-center rounded-full ring-2 ring-white/50 pt-2">
          <span className="block h-2 w-1 rounded-full bg-sand [animation:float-y_1.6s_ease-in-out_infinite]" />
        </span>
      </a>
    </section>
  );
}
