import { useEffect, useRef } from 'react';
import Logo from './Logo';
import { Icon } from './Icons';
import { Btn3D } from './ui3d';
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
      <div className="on-dark bg-brand-deep text-xs text-white/80">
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

      <header ref={headerRef} className="sticky top-0 z-30 border-b border-brand/10 bg-white/95 shadow-[0_8px_24px_-18px_rgb(8_81_89/.6)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
          <a href="#top" aria-label="العمدة - الرئيسية" className="shrink-0"><Logo height={40} /></a>
          <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}
                className="relative inline-flex min-h-[44px] items-center rounded-lg px-3 font-bold text-brand transition after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100">
                {l.label}
              </a>
            ))}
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
            <a key={l.href} href={l.href}
              className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-mist px-4 text-sm font-bold text-brand ring-1 ring-brand/10">
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
