import { Icon } from './Icons';
import { Btn3D } from './ui3d';
import { GoldCorners, Seal, SilkLines } from './Luxe';
import { CONTACT, waLink } from '../config/store';
import { SLOGAN, TAGLINE_EN } from '../config/content';
import { focusSearch } from '../search/focus.js';
import { useParallax } from '../hooks/useParallax';
import { useInView } from '../hooks/useReveal';
import { useCountUp } from '../hooks/useCountUp';
import HeroVideo from './HeroVideo';

const STEP = 90; // ms between words of the headline

/** Each word rises out of its own mask (whole words only: Arabic letters must stay joined). */
function Words({ text, start = 0, foil = false }) {
  return text.split(' ').map((w, i) => (
    // eslint-disable-next-line react/no-array-index-key
    <span key={i} className="word-mask">
      <span className="word-rise" style={{ '--d': `${start + i * STEP}ms` }}>
        <span className={foil ? 'text-foil text-foil-live' : undefined}>{w}</span>
      </span>
      {'\u00A0'}
    </span>
  ));
}

/** Gold-leaf number + label; counts up the first time the row is seen. */
function Stat({ value, prefix = '', label, start, delay }) {
  const n = useCountUp(value, start);
  return (
    <div className="hero-in px-2 text-center first:ps-0 last:pe-0" style={{ '--d': `${delay}ms` }}>
      <div dir="ltr" className="text-foil font-display text-4xl font-semibold leading-none sm:text-[2.6rem]">{prefix}{n}</div>
      <div className="mt-2 text-xs font-semibold text-white/80">{label}</div>
    </div>
  );
}

/**
 * Hero on teal velvet. Gold silk hairlines draw in behind a soft spotlight that follows the pointer.
 * The owner's video hangs like a framed piece: gold frame, corners and a turning maker's seal,
 * each at its own 3D depth, so the frame shifts against the video as the stage turns toward the pointer.
 * One primary action (browse, gold leaf), two secondary ones (WhatsApp, search).
 */
export default function Hero({ categoryCount, productCount, featured, onOpen }) {
  const scene = useParallax();
  const [statsRef, statsIn] = useInView();
  const img = featured?.images[0];
  const leadWords = SLOGAN.lead.split(' ').length;
  const accentStart = 200 + leadWords * STEP;

  return (
    <section id="top" ref={scene} className="on-dark bg-velvet relative isolate overflow-hidden text-white">
      <div aria-hidden="true" className="spotlight" />
      {/* tablets and up: phones stack text over the video, so there is no free band for the lines */}
      <SilkLines className="silk-hero inset-0 hidden size-full sm:block" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 md:grid-cols-2 md:grid-rows-[auto_1fr] md:items-center md:gap-x-14 md:py-28">
        <div className="md:col-start-1 md:row-start-1">
          {/* one line on a 360px phone: tighter tracking and no hairline below sm */}
          <p dir="ltr" className="hero-in flex items-center justify-end gap-3 whitespace-nowrap font-display text-[.6rem] font-semibold uppercase tracking-[.2em] text-white/80 sm:text-[.7rem] sm:tracking-[.38em]">
            {TAGLINE_EN}
            <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-l from-transparent to-sand sm:block" />
          </p>
          {/* sizes keep "وتفاصيل تصنع الفرق." on one line (checked at 360-1440 px) */}
          <h1 className="mt-5 text-[2rem] font-black leading-[1.35] sm:text-5xl md:text-[2rem] lg:text-[2.6rem] xl:text-5xl">
            <span className="block"><Words text={SLOGAN.lead} start={200} /></span>
            <span className="block"><Words text={SLOGAN.accent} start={accentStart} foil /></span>
          </h1>
          <span aria-hidden="true" className="hero-in mt-7 block h-px w-40 bg-gradient-to-l from-gold via-sand to-transparent" style={{ '--d': '800ms' }} />
          <p className="hero-in mt-6 max-w-md text-lg leading-loose text-white/85" style={{ '--d': '900ms' }}>
            {CONTACT.name} {CONTACT.tagline} في أسيوط. أكثر من 30 عامًا من الخبرة في البناء والتشطيب والديكور.
          </p>

          <div className="hero-in mt-9 flex flex-wrap gap-3" style={{ '--d': '1050ms' }}>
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

        {/* 3D stage: perspective box -> turning stage -> back plate, video, frame, corners, seal at different Z depths. */}
        <div className="relative mx-auto mt-6 h-[420px] w-[calc(100%-1.5rem)] [perspective:1400px] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:h-[500px] md:w-full md:max-w-[440px]">
          {/* pedestal light under the piece */}
          <div aria-hidden="true" className="absolute -bottom-12 left-1/2 h-16 w-[80%] -translate-x-1/2 rounded-[50%] bg-gold/25 blur-2xl" />
          <div className="stage-3d relative size-full">
            <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-brand-ink shadow-lux [transform:translateZ(-60px)_translate(-18px,18px)]" />
            <HeroVideo src="/hero-v2.mp4" poster="/hero-v2-poster.jpg" />
            {/* gold frame a step in front of the video, corners one step further */}
            <span aria-hidden="true" className="frame-in gold-border pointer-events-none absolute -inset-3 rounded-[1.9rem] [transform:translateZ(24px)]" />
            <GoldCorners className="frame-in -inset-5 [transform:translateZ(40px)] sm:-inset-6" />

            {/* phones: smaller and closer to the frame, so it stays clear of the buttons above */}
            <div className="pointer-events-none absolute -top-8 start-2 [transform:translateZ(110px)] sm:-start-12 sm:-top-12">
              <div className="frame-in" style={{ '--d': '900ms' }}>
                <div className="float-y">
                  <Seal className="size-[5.5rem] drop-shadow-[0_20px_24px_rgb(4_46_51/.6)] sm:size-32" />
                </div>
              </div>
            </div>

            {/* product strip pinned to the bottom, lifted toward the viewer */}
            {featured && (
              <button type="button" onClick={() => onOpen(featured)}
                className="absolute inset-x-3 bottom-3 z-10 flex h-[68px] items-center gap-3 rounded-2xl bg-white/95 p-2 text-start text-brand shadow-lux backdrop-blur transition [transform:translateZ(50px)] hover:[transform:translateZ(70px)]">
                {img && (
                  <img src={img.url} alt="" width="52" height="52" fetchpriority="high"
                    className="size-[52px] shrink-0 rounded-xl bg-mist object-contain p-1 ring-1 ring-sand/60" />
                )}
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-brand/80">منتج مميز</span>
                  <span className="block truncate font-bold">{featured.name}</span>
                </span>
                <span className="ms-auto inline-flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-b from-brand to-brand-deep px-3 py-2 text-xs font-bold text-white">
                  التفاصيل <Icon name="arrow" className="size-3" />
                </span>
              </button>
            )}
          </div>
        </div>

        <div ref={statsRef} className="md:col-start-1 md:row-start-2 md:self-end">
          {/* thin gold rules between the numbers instead of boxes */}
          <div className="grid max-w-md grid-cols-3 divide-x divide-x-reverse divide-sand/30">
            <Stat value={30} prefix="+" label="عامًا من الخبرة" start={statsIn} delay={1200} />
            <Stat value={categoryCount} label="أقسام" start={statsIn} delay={1300} />
            <Stat value={productCount} label="منتج" start={statsIn} delay={1400} />
          </div>
        </div>
      </div>

      {/* scroll cue: a hairline with a falling light */}
      <a href="#about" aria-label="انزل لقسم من نحن"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span dir="ltr" className="font-display text-[.6rem] tracking-[.45em] text-white/70">SCROLL</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-sand [animation:scroll-cue_2.2s_ease-in-out_infinite]" />
        </span>
      </a>
      <span aria-hidden="true" className="hairline absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
