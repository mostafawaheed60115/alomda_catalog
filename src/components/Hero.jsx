import { Icon } from './Icons';
import { Btn3D } from './ui3d';
import { CONTACT, telLink, waLink } from '../config/store';
import { SLOGAN, TAGLINE_EN } from '../config/content';
import { focusSearch } from '../search/focus.js';
import HeroVideo from './HeroVideo';

const Stat = ({ value, label }) => (
  <div className="rounded-xl bg-white/10 px-4 py-3 text-center ring-1 ring-white/20">
    <div className="text-3xl font-black text-gold" dir="ltr">{value}</div>
    <div className="text-xs font-semibold text-white/80">{label}</div>
  </div>
);

/** The logo's roof as decoration: two gold rafters cutting the corner at 45 degrees. */
const Rafters = ({ className }) => (
  <svg aria-hidden="true" viewBox="0 0 200 200" className={className}>
    <path d="M0 96 L96 0 L120 0 L0 120 Z" fill="#D99C2B" />
    <path d="M0 136 L136 0 L144 0 L0 144 Z" fill="#D9B471" />
  </svg>
);

/**
 * Brand-teal hero: the brochure slogan, one primary action (browse, gold), two secondary ones
 * (WhatsApp, search) and the owner's video as the main visual.
 * Mobile order: text, buttons, video, stats. Desktop: text and stats on the start side, video on the end side.
 */
export default function Hero({ categoryCount, productCount, featured, onOpen }) {
  const img = featured?.images[0];
  return (
    <section id="top" className="on-dark tile-texture relative overflow-hidden bg-brand text-white">
      <Rafters className="pointer-events-none absolute -end-2 -top-2 size-40 sm:size-56" />
      <div aria-hidden="true" className="absolute -bottom-40 start-[-8rem] size-[30rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-12 pt-10 md:grid-cols-2 md:grid-rows-[auto_1fr] md:items-center md:gap-x-12 md:py-20">
        <div className="md:col-start-1 md:row-start-1">
          <p dir="ltr" className="text-end text-xs font-bold tracking-[.32em] text-white/80">{TAGLINE_EN}</p>
          {/* sizes keep "وتفاصيل تصنع الفرق." on one line (checked at 360-1440 px): 32px fits a 360px phone,
              42px the 1024px two-column layout, 48px from 1280px */}
          <h1 className="mt-4 text-[2rem] font-black leading-[1.35] sm:text-5xl md:text-[2rem] lg:text-[2.6rem] xl:text-5xl">
            {SLOGAN.lead}
            <span className="block text-gold">{SLOGAN.accent}</span>
          </h1>
          <span aria-hidden="true" className="mt-6 block h-1 w-20 bg-sand clip-chip" />
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
            {CONTACT.name} {CONTACT.tagline} في أسيوط. أكثر من 30 عامًا من الخبرة في البناء والتشطيب والديكور.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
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

        {/* Video stage: full width on mobile, framed panel on desktop. The video is a sibling of the tilt badge, never a child. */}
        <div className="relative mx-auto h-[400px] w-full md:col-start-2 md:row-span-2 md:row-start-1 md:h-[480px] md:max-w-[480px]">
          <HeroVideo src="/hero-v2.mp4" poster="/hero-v2-poster.jpg" />

          {/* Compact product strip pinned to the bottom, 68px high. */}
          {featured && (
            <button type="button" onClick={() => onOpen(featured)}
              className="absolute inset-x-3 bottom-3 z-10 flex h-[68px] items-center gap-3 rounded-2xl bg-white p-2 text-start text-brand shadow-float-lg transition hover:-translate-y-0.5">
              {img && (
                <img src={img.url} alt="" width="52" height="52" fetchpriority="high"
                  className="size-[52px] shrink-0 rounded-xl bg-mist object-contain p-1 ring-1 ring-brand/10" />
              )}
              <span className="min-w-0">
                <span className="block text-xs font-bold text-brand/80">منتج مميز</span>
                <span className="block truncate font-bold">{featured.name}</span>
              </span>
              <span className="ms-auto inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand">
                عرض التفاصيل <Icon name="arrow" className="size-3" />
              </span>
            </button>
          )}
        </div>

        <div className="md:col-start-1 md:row-start-2 md:self-end">
          <div className="grid max-w-md grid-cols-3 gap-3">
            <Stat value="+30" label="عامًا من الخبرة" />
            <Stat value={categoryCount} label="أقسام" />
            <Stat value={productCount} label="منتج" />
          </div>
        </div>
      </div>
    </section>
  );
}
