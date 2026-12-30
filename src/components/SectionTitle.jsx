import { Reveal } from './ui3d';

/**
 * Shared section heading from the brochure: number + gold rafter tick, Arabic title,
 * spaced English label, and an optional lead line. Rises into view in 3D; a gold line draws under the title.
 * tone 'dark' is for brand bands (white title, sand label).
 */
export default function SectionTitle({ no, title, en, lead, hint, id, tone = 'light', className = 'mb-10' }) {
  const dark = tone === 'dark';
  return (
    <Reveal effect="tilt" className={className}>
      {no && (
        // LTR row pushed to the right edge, like the brochure: "01" then the rafter tick.
        // Decorative (aria-hidden): gold on white is below 4.5:1, and the title carries the meaning.
        <span aria-hidden="true" className="mb-2 flex items-center justify-end gap-2 text-xs font-extrabold tracking-[.28em] text-gold" dir="ltr">
          {no}
          <span aria-hidden="true" className="rafter-tick" />
        </span>
      )}
      <h2 id={id} className={`text-3xl font-black leading-tight sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-white' : 'text-brand'}`}>{title}</h2>
      <span aria-hidden="true" className="draw-line mt-3 block h-1 w-28 rounded-full bg-gradient-to-l from-gold to-sand" />
      {en && (
        <p dir="ltr" className={`mt-2 text-end text-xs font-bold tracking-[.32em] ${dark ? 'text-white/80' : 'text-brand/80'}`}>{en}</p>
      )}
      {lead && <p className={`mt-4 text-lg font-extrabold leading-relaxed ${dark ? 'text-white' : 'text-brand'}`}>{lead}</p>}
      {hint && <p className={`mt-2 ${dark ? 'text-white/80' : 'text-brand/80'}`}>{hint}</p>}
    </Reveal>
  );
}
