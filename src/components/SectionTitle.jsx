import { Reveal } from './ui3d';

/**
 * Shared section heading, editorial style: a large outlined gold numeral as a watermark,
 * a fine English eyebrow with a gold hairline, the Arabic title, a gold-leaf line that draws itself,
 * and an optional lead line. Rises into view in 3D.
 * tone 'dark' is for brand bands (white title, sand strokes).
 */
export default function SectionTitle({ no, title, en, lead, hint, id, tone = 'light', className = 'mb-10' }) {
  const dark = tone === 'dark';
  return (
    <Reveal effect="tilt" className={`relative ${className}`}>
      {no && (
        // Decorative watermark (aria-hidden): the title carries the meaning.
        // No dir="ltr" here: logical `end` follows the element's own direction, and RTL end = the empty left side.
        <span aria-hidden="true"
          className={`num-outline pointer-events-none absolute -top-10 end-0 select-none font-display text-[5.5rem] font-semibold leading-none sm:-top-14 sm:text-[8rem] ${dark ? 'num-outline-dark' : ''}`}>
          {no}
        </span>
      )}
      {en && (
        <p dir="ltr" className={`relative flex items-center justify-end gap-3 font-display text-[.72rem] font-semibold uppercase tracking-[.38em] ${dark ? 'text-white/80' : 'text-brand/80'}`}>
          {en}
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-gold" />
        </p>
      )}
      <h2 id={id} className={`relative mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-[2.8rem] ${dark ? 'text-white' : 'text-brand'}`}>{title}</h2>
      <span aria-hidden="true" className="draw-line bg-foil mt-4 block h-[3px] w-24 rounded-full" />
      {lead && <p className={`relative mt-5 text-lg font-extrabold leading-relaxed ${dark ? 'text-white' : 'text-brand'}`}>{lead}</p>}
      {hint && <p className={`relative mt-2 leading-relaxed ${dark ? 'text-white/80' : 'text-brand/80'}`}>{hint}</p>}
    </Reveal>
  );
}
