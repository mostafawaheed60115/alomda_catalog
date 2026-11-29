/**
 * Shared section heading: eyebrow chip, title, a short accent bar and an optional hint.
 * tone 'royal' is for the royal band: gold eyebrow and bar, paper title.
 */
export default function SectionTitle({ eyebrow, title, hint, id, tone = 'light' }) {
  const onRoyal = tone === 'royal';
  return (
    <div className="mb-10">
      <span className={`eyebrow ${onRoyal ? 'eyebrow-gold' : ''}`}>{eyebrow}</span>
      <h2 id={id} className={`text-3xl font-bold sm:text-4xl ${onRoyal ? 'text-paper' : ''}`}>{title}</h2>
      <span aria-hidden="true" className={`mt-3 block h-1 w-16 clip-chip ${onRoyal ? 'bg-gold' : 'bg-royal'}`} />
      {hint && <p className={`mt-3 ${onRoyal ? 'text-silver' : 'text-ink/70'}`}>{hint}</p>}
    </div>
  );
}
