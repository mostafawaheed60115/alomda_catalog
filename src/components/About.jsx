import SectionTitle from './SectionTitle';
import { Reveal, Tilt } from './ui3d';
import { ABOUT } from '../config/content';
import { useInView } from '../hooks/useReveal';
import { useCountUp } from '../hooks/useCountUp';
import hall from '../assets/brand/about-hall.webp';

/** Velvet plaque with a gold-leaf "+30" that counts up when it scrolls in. Floats in front of the photo. */
function YearsPlaque() {
  const [ref, inView] = useInView();
  const n = useCountUp(30, inView);
  return (
    <figcaption ref={ref}
      className="on-dark bg-velvet gold-border absolute -bottom-8 start-6 rounded-2xl px-6 py-4 text-white shadow-lux [transform:translateZ(70px)]">
      <span className="text-foil block font-display text-5xl font-semibold leading-none" dir="ltr">+{n}</span>
      <span className="mt-2 block font-extrabold">عامًا من الخبرة</span>
    </figcaption>
  );
}

// Arch shape: a full semicircle on top, soft corners below (an interior doorway).
const ARCH = 'rounded-t-full rounded-b-3xl';

/** About (pearl band): brochure copy, an arched photo with a gold outline arch behind it, timeline and owner. */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-pearl relative scroll-mt-24 overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl gap-16 px-4 py-24 md:grid-cols-[1.15fr_1fr] md:items-center md:py-32">
        <div>
          <SectionTitle id="about-title" no="01" title="من نحن" en="ABOUT US" lead={ABOUT.title} className="mb-6" />
          {ABOUT.body.map((p, i) => (
            <Reveal as="p" key={p.slice(0, 20)} delay={i * 120} className="mt-4 max-w-2xl text-lg leading-loose text-brand/80">{p}</Reveal>
          ))}

          {/* Timeline: start (right) = mid-90s, end (left) = today. The line draws itself on entry. */}
          <Reveal className="mt-12 max-w-xl" delay={200}>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3" aria-hidden="true">
              <span className="grid size-5 place-items-center rounded-full ring-1 ring-gold"><span className="size-2 rounded-full bg-gold" /></span>
              <span className="draw-line h-px bg-gradient-to-l from-gold via-sand to-sea" />
              <span className="grid size-5 place-items-center rounded-full ring-1 ring-brand"><span className="size-2 rounded-full bg-brand" /></span>
            </div>
            <div className="mt-3 flex justify-between gap-6">
              <div>
                <p className="font-extrabold">منتصف التسعينيات</p>
                <p className="text-sm text-brand/80">البداية في أسيوط</p>
              </div>
              <div className="text-end">
                <p className="font-extrabold">اليوم</p>
                <p className="text-sm text-brand/80">فرعان وخدمة توصيل</p>
              </div>
            </div>
          </Reveal>

          {/* Owner, signed like a letter. */}
          <Reveal effect="side" delay={300} className="mt-12 flex items-center gap-5">
            <span aria-hidden="true" className="h-16 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
            <div>
              <p className="text-2xl font-black">{ABOUT.owner.ar}</p>
              <p dir="ltr" className="mt-0.5 text-end font-display text-sm italic tracking-[.12em] text-brand/80">{ABOUT.owner.en}</p>
              <p className="mt-1 text-sm font-bold text-brand">{ABOUT.owner.title}</p>
            </div>
          </Reveal>
        </div>

        <Reveal effect="flip" delay={150}>
          <Tilt max={8} glare base={{ x: 2, y: -7 }} wrapperClassName="mx-auto w-full max-w-md" className={`relative ${ARCH}`}>
            {/* outline arch and a soft sand arch, pushed back in Z: they shift against the photo as it tilts */}
            <span aria-hidden="true" className={`absolute inset-0 ${ARCH} bg-gradient-to-b from-sand/35 to-transparent [transform:translate3d(22px,-18px,-80px)]`} />
            <span aria-hidden="true" className={`absolute inset-0 ${ARCH} border border-gold/70 [transform:translate3d(-20px,20px,-40px)]`} />
            <figure className="relative m-0 transform-style-3d">
              <img src={hall} alt="مدخل بتشطيب ديكور حديث: بانوهات وأبواب خشبية وأرضيات رخام" width="900" height="1100" loading="lazy" decoding="async"
                className={`relative aspect-[9/11.5] w-full ${ARCH} object-cover shadow-lux`} />
              {/* inner hairline arch on the photo */}
              <span aria-hidden="true" className={`pointer-events-none absolute inset-3 ${ARCH} border border-white/40 [transform:translateZ(20px)]`} />
              <YearsPlaque />
            </figure>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
