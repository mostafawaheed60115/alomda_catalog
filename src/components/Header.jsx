import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { Icon } from './Icons';
import { Btn3D, ScrollProgress } from './ui3d';
import { BRANCHES, CONTACT, telLink } from '../config/store';
import { focusSearch } from '../search/focus.js';

// Order follows the new structure (docs/STRUCTURE.md).
const LINKS = [
  { href: '#about', label: 'من نحن' },
  { href: '#decor', label: 'الديكور' },
  { href: '#building', label: 'مواد البناء' },
  { href: '#products', label: 'المنتجات' },
  { href: '#why', label: 'لماذا العمدة' },
  { href: '#branches', label: 'فروعنا' },
];

/** Info strip + sticky white navigation. `loading` shows a thin progress bar while revalidating. */
export default function Header({ loading }) {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef(null);
  const [pill, setPill] = useState(null); // { x, w } of the active desktop link

  // Glass header once the page leaves the top. setState only fires when the boolean flips.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav link of the section in the middle of the screen.
  useEffect(() => {
    const els = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Slide one pill under the active link. Re-measured on resize and once the fonts have loaded (widths change).
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const measure = () => {
      const a = active && nav.querySelector(`a[href="${active}"]`);
      setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  // Publish the sticky header's real height as --header-h, so the sticky toolbar and #products scroll margin follow it.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return undefined;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty('--header-h', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--header-h');
    };
  }, []);

  return (
    <>
      <div className="on-dark bg-velvet-deep text-xs text-white/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-1.5">
          <span className="inline-flex items-center gap-2">
            <Icon name="pin" className="size-4 shrink-0 text-sand" />
            فرعان في أسيوط: {BRANCHES.map((b) => b.street).join(' · ')}
          </span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <Icon name="clock" className="size-4 shrink-0 text-sand" />
            {CONTACT.hours}
          </span>
          <a href={telLink} className="inline-flex min-h-[40px] items-center gap-2 font-bold text-white hover:underline">
            <Icon name="phone" className="size-4" />
            <span dir="ltr">{CONTACT.phone}</span>
          </a>
        </div>
      </div>

      <ScrollProgress />
      <header ref={headerRef}
        className={`sticky top-0 z-30 backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
          scrolled ? 'header-scrolled' : 'bg-white/95'
        }`}>
        <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-[padding] duration-300 ${scrolled ? 'py-1.5' : 'py-2.5'}`}>
          <a href="#top" aria-label="العمدة - الرئيسية" className="shrink-0 transition-transform duration-300 hover:scale-105"><Logo height={40} /></a>
          <nav ref={navRef} aria-label="القائمة الرئيسية" className="relative hidden items-center gap-0.5 rounded-2xl bg-mist/80 p-1 ring-1 ring-sand/40 lg:flex">
            {/* the sliding pill (behind the links) */}
            <span aria-hidden="true"
              className="nav-pill absolute left-0 top-1 h-[calc(100%-.5rem)] rounded-xl bg-gradient-to-b from-brand to-brand-deep shadow-btn-brand"
              style={{ width: pill?.w ?? 0, transform: `translateX(${pill?.x ?? 0}px)`, opacity: pill ? 1 : 0 }} />
            {LINKS.map((l) => {
              const on = active === l.href;
              return (
                <a key={l.href} href={l.href} aria-current={on ? 'location' : undefined}
                  className={`relative z-10 inline-flex min-h-[40px] items-center rounded-xl px-3.5 font-bold transition-colors duration-300 ${
                    on ? 'text-white' : 'text-brand hover:text-brand-deep hover:bg-white/70'
                  }`}>
                  {l.label}
                </a>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => focusSearch()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 font-bold text-brand transition hover:bg-mist">
              <Icon name="search" className="size-4" /> بحث
            </button>
            <Btn3D href={telLink} variant="brand" className="hidden !px-4 !py-2 sm:inline-flex">
              <Icon name="phone" className="size-4" /> <span dir="ltr">{CONTACT.phone}</span>
            </Btn3D>
          </div>
        </div>

        {/* gold hairline edge */}
        <span aria-hidden="true" className="hairline absolute inset-x-0 bottom-0 h-px opacity-70" />
        {loading && (
          <div className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden" role="progressbar" aria-label="جاري التحديث">
            <div className="h-full w-1/2 bg-gold [animation:load-bar_1s_linear_infinite]" />
          </div>
        )}
      </header>

      {/* Phones and tablets: one swipeable row of section links instead of a hidden menu.
          Outside the sticky header, so it does not eat screen height while scrolling. */}
      <nav aria-label="أقسام الصفحة" className="border-b border-brand/10 bg-white lg:hidden">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none]">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? 'location' : undefined}
              className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 text-sm font-bold ring-1 transition ${
                active === l.href ? 'bg-brand text-white ring-brand shadow-edge-brand-sm' : 'bg-mist text-brand ring-brand/10'
              }`}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
