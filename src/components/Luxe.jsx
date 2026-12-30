import { memo, useId } from 'react';

// SVG ids must be unique per instance; React's useId contains ':' characters, which are dropped here.
const useSvgId = () => useId().replace(/:/g, '');

// Gold-leaf stops shared by the SVG pieces (gold.deep -> gold -> sand -> gold -> gold.deep).
function FoilStops() {
  return (
    <>
      <stop offset="0" stopColor="#A8771F" />
      <stop offset=".35" stopColor="#D99C2B" />
      <stop offset=".55" stopColor="#D9B471" />
      <stop offset=".75" stopColor="#D99C2B" />
      <stop offset="1" stopColor="#A8771F" />
    </>
  );
}

/*
 * Silk shapes in a 1440x900 box. Each line shifts its control points by a different step (i),
 * so the bundle converges and spreads like a twisted ribbon.
 *   wave:   crosses the whole band, low on one side and high on the other
 *   corner: a short flourish that rises out of the top-left corner (for bands with a busy middle)
 */
const SILK = {
  wave: {
    align: 'xMidYMid',
    d: (i) => `M-120 ${640 + i * 9} C 300 ${400 + i * 5}, 620 ${880 - i * 15}, 920 ${540 + i * 5} S 1300 ${170 + i * 15}, 1560 ${360 + i * 8}`,
  },
  corner: {
    align: 'xMinYMin',
    d: (i) => `M-120 ${300 + i * 7} C 140 ${250 + i * 5}, 300 ${60 + i * 8}, 560 ${40 + i * 3} S 820 ${-30 + i * 4}, 980 ${-120 + i * 4}`,
  },
};

/**
 * Flowing gold "silk" hairlines for dark bands. They draw in once, then sway slowly. Decorative.
 * `shape` picks a preset above, `flip` mirrors it, `className` places the box (default: fill the band).
 */
export const SilkLines = memo(function SilkLines({ shape = 'wave', lines = 11, flip = false, className = 'inset-0 size-full' }) {
  const id = useSvgId();
  const preset = SILK[shape];
  const paths = Array.from({ length: lines }, (_, i) => preset.d(i));
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio={`${preset.align} slice`}
      className={`silk pointer-events-none absolute ${flip ? '-scale-x-100' : ''} ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#D9B471" stopOpacity="0" />
          <stop offset=".28" stopColor="#D99C2B" stopOpacity=".9" />
          <stop offset=".55" stopColor="#D9B471" />
          <stop offset=".8" stopColor="#D99C2B" stopOpacity=".8" />
          <stop offset="1" stopColor="#D9B471" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="silk-sway" fill="none" stroke={`url(#${id})`} strokeWidth="1">
        {paths.map((d, i) => (
          // brighter in the middle of the bundle, fainter at its edges
          <path key={d} d={d} pathLength="1"
            style={{ '--d': `${250 + i * 120}ms`, opacity: 0.2 + 0.55 * Math.sin((Math.PI * (i + 0.5)) / lines) }} />
        ))}
      </g>
    </svg>
  );
});

/**
 * Gold seal: a slowly turning ring of text around a gold-leaf number, like a maker's stamp.
 * Decorative (the same facts are written on the page).
 */
export const Seal = memo(function Seal({ value = '+30', caption = 'عامًا', ring = 'BUILDING • FINISHING • DECORATION • ', className = '' }) {
  const id = useSvgId();
  return (
    <svg aria-hidden="true" viewBox="0 0 160 160" className={className}>
      <defs>
        <path id={`${id}c`} d="M80 80 m-60 0 a60 60 0 1 1 120 0 a60 60 0 1 1 -120 0" />
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><FoilStops /></linearGradient>
        <radialGradient id={`${id}v`} cx=".5" cy=".35" r=".75">
          <stop offset="0" stopColor="#085159" />
          <stop offset="1" stopColor="#042E33" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="79" fill={`url(#${id}v)`} />
      <circle cx="80" cy="80" r="76" fill="none" stroke={`url(#${id}g)`} strokeWidth="1.6" />
      <circle cx="80" cy="80" r="72.5" fill="none" stroke="#D9B471" strokeOpacity=".35" strokeWidth=".6" />
      <g className="seal-spin">
        <text fill="#D9B471" fontSize="10.5" fontWeight="600" direction="ltr" className="font-display">
          <textPath href={`#${id}c`} textLength="370" lengthAdjust="spacing">{ring}</textPath>
        </text>
      </g>
      <circle cx="80" cy="80" r="47" fill="#063E44" stroke={`url(#${id}g)`} strokeWidth="1.2" />
      <circle cx="80" cy="80" r="43" fill="none" stroke="#D9B471" strokeOpacity=".3" strokeWidth=".6" />
      {/* direction="ltr": the page is RTL, which would print "+30" as "30+" */}
      <text x="80" y="86" textAnchor="middle" direction="ltr" fill={`url(#${id}g)`} fontSize="33" fontWeight="600" className="font-display">{value}</text>
      <text x="80" y="106" textAnchor="middle" fill="#fff" fillOpacity=".85" fontSize="12" fontWeight="700" fontFamily="Cairo, sans-serif">{caption}</text>
    </svg>
  );
});

/** Four thin gold L-corners, like a gallery frame. Place inside a positioned box; pass the inset classes. */
export function GoldCorners({ className = '' }) {
  const base = 'absolute size-9 border-sand/80';
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <span className={`${base} start-0 top-0 rounded-ss-[1.4rem] border-s border-t`} />
      <span className={`${base} end-0 top-0 rounded-se-[1.4rem] border-e border-t`} />
      <span className={`${base} bottom-0 start-0 rounded-es-[1.4rem] border-b border-s`} />
      <span className={`${base} bottom-0 end-0 rounded-ee-[1.4rem] border-b border-e`} />
    </span>
  );
}

/** Thin gold divider with a small ring in the middle. */
export function Ornament({ className = '' }) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="hairline h-px w-16 sm:w-24" />
      <span className="size-2 rounded-full border border-gold" />
      <span className="hairline h-px w-16 sm:w-24" />
    </span>
  );
}

/**
 * Slow ribbon of material names between two gold hairlines. Words alternate white and gold leaf.
 * Decorative: the same names are listed in the Decor and Building sections.
 */
export function Marquee({ items }) {
  const list = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className={`px-8 text-2xl font-extrabold sm:text-3xl ${i % 2 ? 'text-white/90' : 'text-foil'}`}>{t}</span>
          <span className="size-1.5 rounded-full bg-gold/80" />
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className="marquee bg-velvet-deep relative overflow-hidden py-6">
      <span className="hairline absolute inset-x-0 top-0 h-px" />
      <div className="marquee-track flex w-max">
        {list(false)}
        {list(true)}
      </div>
      <span className="hairline absolute inset-x-0 bottom-0 h-px" />
    </div>
  );
}
