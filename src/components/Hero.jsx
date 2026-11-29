import { Icon } from './Icons';
import { Btn3D, Tilt } from './ui3d';
import { CONTACT, telLink } from '../config/store';
import { focusSearch } from '../search/focus.js';
import HeroVideo from './HeroVideo';

const Stat = ({ value, label }) => (
  <div className="rounded-xl bg-paper/10 px-4 py-3 text-center ring-1 ring-paper/25">
    <div className="text-3xl font-bold text-gold">{value}</div>
    <div className="text-xs text-silver">{label}</div>
  </div>
);

/**
 * Dark hero: a clear headline, one primary action (browse, gold), two secondary ones
 * (call, search) and the owner's video as the main visual.
 * Mobile order: text, buttons, video, stats. Desktop: text and stats left, video right.
 */
export default function Hero({ categoryCount, productCount, featured, onOpen }) {
  const img = featured?.images[0];
  return (
    <section id="top" className="on-ink relative overflow-hidden bg-ink text-paper">
      {/* blueprint grid + soft royal glow + faint gold glow */}
      <div aria-hidden="true" className="absolute inset-0 opacity-[.06] [background-image:linear-gradient(#F6F6F6_1px,transparent_1px),linear-gradient(90deg,#F6F6F6_1px,transparent_1px)] [background-size:48px_48px]" />
      <div aria-hidden="true" className="absolute -top-40 end-[-8rem] size-[30rem] rounded-full bg-royal/50 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 start-[-6rem] size-[24rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-12 pt-8 md:grid-cols-2 md:grid-rows-[auto_1fr] md:items-center md:gap-x-12 md:py-20">
        <div className="md:col-start-1 md:row-start-1">
          <span className="eyebrow eyebrow-gold">كتالوج المنتجات</span>
          <h1 className="text-5xl font-bold leading-tight sm:text-6xl">{CONTACT.name}</h1>
          <p className="mt-2 text-2xl font-semibold text-silver">{CONTACT.tagline}</p>
          <span aria-hidden="true" className="mt-5 block h-1 w-20 bg-gold clip-chip" />
          <p className="mt-5 max-w-md text-silver">
            تصفح الأقسام والمنتجات، واعرف المميزات والاستخدامات، ثم تواصل معنا مباشرة للاستفسار أو الطلب.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Btn3D href="#products" variant="gold">
              تصفح المنتجات <Icon name="arrow" className="size-4" />
            </Btn3D>
            <Btn3D href={telLink} variant="paper">
              <Icon name="phone" className="size-4" /> <span dir="ltr">{CONTACT.phone}</span>
            </Btn3D>
            <button type="button" onClick={() => focusSearch()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-paper ring-1 ring-paper/30 transition hover:bg-paper/10">
              <Icon name="search" className="size-4" /> بحث
            </button>
          </div>
        </div>

        {/* Video stage: full width on mobile, framed panel on desktop. The video is a sibling of the tilt badge, never a child. */}
        <div className="relative mx-auto h-[400px] w-full md:col-start-2 md:row-span-2 md:row-start-1 md:h-[480px] md:max-w-[480px]">
          <HeroVideo src="/hero-v1.mp4" poster="/hero-v1-poster.jpg" />

          {/* Small logo badge pinned to the top corner. About 35 percent of the stage width. */}
          <Tilt max={12} base={{ x: 6, y: -10 }} wrapperClassName="absolute start-4 top-4 z-10 w-[35%] max-w-[170px]"
            className="relative">
            <img src="/logo.png" width="506" height="666" fetchPriority="high"
              alt="شعار العمدة للديكور ومواد البناء"
              className="h-auto w-full rounded-2xl shadow-float-lg translate-z-[40px]" />
          </Tilt>

          {/* Compact product strip pinned to the bottom, 68px high. */}
          {featured && (
            <button type="button" onClick={() => onOpen(featured)}
              className="absolute inset-x-3 bottom-3 z-10 flex h-[68px] items-center gap-3 rounded-2xl bg-paper p-2 text-start text-ink shadow-float-lg transition hover:-translate-y-0.5">
              {img && (
                <img src={img.url} alt="" width="52" height="52" fetchpriority="high"
                  className="size-[52px] shrink-0 rounded-xl bg-white object-contain p-1 ring-1 ring-silver" />
              )}
              <span className="min-w-0">
                <span className="block text-xs font-bold text-royal">منتج مميز</span>
                <span className="block truncate font-bold">{featured.name}</span>
              </span>
              <span className="ms-auto inline-flex shrink-0 items-center gap-1 text-xs font-bold text-royal">
                عرض التفاصيل <Icon name="arrow" className="size-3" />
              </span>
            </button>
          )}
        </div>

        <div className="md:col-start-1 md:row-start-2 md:self-end">
          <div className="grid max-w-sm grid-cols-2 gap-3">
            <Stat value={categoryCount} label="أقسام" />
            <Stat value={productCount} label="منتج" />
          </div>
        </div>
      </div>
    </section>
  );
}
