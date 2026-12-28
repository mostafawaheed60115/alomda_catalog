/**
 * Shared section heading from the brochure: number + gold rafter tick, Arabic title,
 * spaced English label, and an optional lead line.
 * tone 'dark' is for brand bands (white title, sand label).
 */
export default function SectionTitle({ no, title, en, lead, hint, id, tone = 'light', className = 'mb-10' }) {
  const dark = tone === 'dark';
  return (
    <div className={className}>
      {no && (
        // LTR row pushed to the right edge, like the brochure: "01" then the rafter tick.
        // Decorative (aria-hidden): gold on white is below 4.5:1, and the title carries the meaning.
        <span aria-hidden="true" className="mb-2 flex items-center justify-end gap-2 text-xs font-extrabold tracking-[.28em] text-gold" dir="ltr">
          {no}
          <span aria-hidden="true" className="rafter-tick" />
        </span>
      )}
      <h2 id={id} className={`text-3xl font-black leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-brand'}`}>{title}</h2>
      {en && (
        <p dir="ltr" className={`mt-1 text-end text-xs font-bold tracking-[.32em] ${dark ? 'text-white/80' : 'text-brand/80'}`}>{en}</p>
      )}
      {lead && <p className={`mt-4 text-lg font-extrabold leading-relaxed ${dark ? 'text-white' : 'text-brand'}`}>{lead}</p>}
      {hint && <p className={`mt-2 ${dark ? 'text-white/80' : 'text-brand/80'}`}>{hint}</p>}
    </div>
  );
}
