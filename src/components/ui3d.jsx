import { useTilt } from '../hooks/useTilt';

/**
 * Tilt: a perspective wrapper + a pointer-tilting 3D surface.
 * Children may use `translate-z-*` to pop out of the surface.
 * Note: never put `overflow-hidden` on the surface itself, it flattens the 3D context.
 */
export function Tilt({ max = 8, base, className = '', wrapperClassName = '', children, ...rest }) {
  const t = useTilt(max);
  const style = base ? { '--bx': `${base.x}deg`, '--by': `${base.y}deg` } : undefined;
  return (
    <div className={`perspective-1000 ${wrapperClassName}`} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave}>
      <div ref={t.ref} className={`tilt ${className}`} style={style} {...rest}>
        {children}
      </div>
    </div>
  );
}

// Contrast: white on brand 8.6:1, brand-ink on gold 5.3:1, brand on white 8.6:1, white on brand-deep 10.7:1.
const VARIANTS = {
  brand: 'bg-brand text-white shadow-edge-brand hover:shadow-edge-brand active:shadow-edge-brand-sm',
  // The one primary action per view: gold with brand-ink text.
  gold: 'bg-gold text-brand-ink shadow-edge-gold hover:shadow-edge-gold active:shadow-edge-gold-sm',
  deep: 'bg-brand-deep text-white shadow-edge-deep hover:shadow-edge-deep active:shadow-edge-deep-sm',
  white: 'bg-white text-brand shadow-edge-white hover:shadow-edge-white active:shadow-edge-white-sm',
  // Secondary action on brand bands.
  outline: 'bg-transparent text-white ring-1 ring-white/45 hover:bg-white/10',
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
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-150 hover:-translate-y-0.5 active:translate-y-1 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
