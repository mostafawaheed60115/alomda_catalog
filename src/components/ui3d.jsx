import { useEffect, useRef } from 'react';
import { useTilt } from '../hooks/useTilt';
import { useInView } from '../hooks/useReveal';

/**
 * Tilt: a perspective wrapper + a pointer-tilting 3D surface.
 * Children may use `translate-z-*` to pop out of the surface.
 * `glare` adds a soft light that follows the pointer.
 * Note: never put `overflow-hidden` on the surface itself, it flattens the 3D context.
 */
export function Tilt({ max = 8, base, glare = false, className = '', wrapperClassName = '', children, ...rest }) {
  const t = useTilt(max);
  const style = base ? { '--bx': `${base.x}deg`, '--by': `${base.y}deg` } : undefined;
  return (
    <div className={`perspective-1000 ${wrapperClassName}`} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave}>
      <div ref={t.ref} className={`tilt ${className}`} style={style} {...rest}>
        {children}
        {glare && <span aria-hidden="true" className="tilt-glare" />}
      </div>
    </div>
  );
}

/**
 * Scroll reveal. `effect`: rise | tilt | flip | zoom | side.
 * `delay` (ms) staggers siblings. The element is visible without JS (class added only after mount).
 */
export function Reveal({ as: Tag = 'div', effect = 'rise', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} {...rest}
      className={`reveal reveal-${effect} ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

/** Thin gold bar at the very top that fills as the page scrolls. Writes a CSS var, no re-render. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      ref.current?.style.setProperty('--p', max > 0 ? (h.scrollTop / max).toFixed(4) : '0');
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div ref={ref} aria-hidden="true" className="scroll-progress" />;
}

// Contrast: white on brand 8.6:1, brand-ink on gold 5.3:1, brand on white 8.6:1, white on brand-deep 10.7:1.
const VARIANTS = {
  brand: 'bg-gradient-to-b from-brand to-brand-deep text-white shadow-btn-brand active:shadow-btn-brand-press',
  // The one primary action per view: gold leaf with brand-ink text (5.3:1 or more across the gradient's middle).
  gold: 'btn-shine bg-foil text-brand-ink shadow-btn-gold active:shadow-btn-gold-press',
  deep: 'bg-gradient-to-b from-brand-deep to-brand-ink text-white shadow-btn-deep active:shadow-btn-deep-press',
  white: 'bg-white text-brand ring-1 ring-sand/70 shadow-btn-white active:shadow-btn-white-press',
  // Secondary action on brand bands: a sand hairline.
  outline: 'bg-white/5 text-white ring-1 ring-sand/60 backdrop-blur hover:bg-white/10 hover:ring-sand',
};

/** Extruded button: lifts on hover, presses down on click. Renders <a> when `href` is set. min-h keeps a 44px tap target. */
export function Btn3D({ variant = 'brand', className = '', href, children, ...rest }) {
  const Tag = href ? 'a' : 'button';
  const extra = href ? {} : { type: 'button' };
  return (
    <Tag
      href={href}
      {...extra}
      {...rest}
      className={`relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold transition duration-150 hover:-translate-y-0.5 active:translate-y-1 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
