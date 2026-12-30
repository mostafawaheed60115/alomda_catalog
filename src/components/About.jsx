import SectionTitle from './SectionTitle';
import { Reveal, Tilt } from './ui3d';
import { ABOUT } from '../config/content';
import { useInView } from '../hooks/useReveal';
import { useCountUp } from '../hooks/useCountUp';
import hall from '../assets/brand/about-hall.webp';

/** "+30" badge that counts up when it scrolls in. */
function YearsBadge() {
  const [ref, inView] = useInView();
  const n = useCountUp(30, inView);
  return (
    <figcaption ref={ref}
      className="on-dark absolute -bottom-8 start-6 rounded-2xl bg-brand px-6 py-4 text-white shadow-float-lg ring-4 ring-white [transform:translateZ(60px)]">
      <span className="block text-5xl font-black leading-none text-gold" dir="ltr">+{n}</span>
      <span className="mt-1 block font-extrabold">عامًا من الخبرة</span>
    </figcaption>
  );
}

/** About (white band): brochure copy, a 3D photo stack under the logo's roof line, the 30+ badge, timeline and owner. */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-24 overflow-hidden bg-white">
      <div aria-hidden="true" className="orb -start-40 top-20 size-96 bg-sand/20" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-4 py-20 md:grid-cols-[1.15fr_1fr] md:items-center md:py-28">
        <div>
          <SectionTitle id="about-title" no="01" title="من نحن" en="ABOUT US" lead={ABOUT.title} className="mb-6" />
          {ABOUT.body.map((p, i) => (
            <Reveal as="p" key={p.slice(0, 20)} delay={i * 120} className="mt-4 max-w-2xl text-lg leading-loose text-brand/80">{p}</Reveal>
          ))}

          {/* Timeline: start (right) = mid-90s, end (left) = today. The line draws itself on entry. */}
          <Reveal className="mt-10 max-w-xl" delay={200}>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3" aria-hidden="true">
              <span className="size-4 rotate-45 bg-gold shadow-edge-gold-sm" />
              <span className="draw-line h-1 rounded-full bg-gradient-to-l from-gold via-sand to-sea" />
              <span className="size-4 rotate-45 bg-brand shadow-edge-brand-sm" />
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

          <Reveal effect="side" delay={300} className="mt-10 flex items-center gap-4 rounded-2xl bg-mist p-4 ring-1 ring-brand/10">
            <span aria-hidden="true" className="h-14 w-1.5 rounded-full bg-gradient-to-b from-gold to-sand" />
            <div>
              <p className="text-xl font-black">{ABOUT.owner.ar}</p>
              <p dir="ltr" className="text-end text-xs font-bold tracking-[.24em] text-brand/80">{ABOUT.owner.en.toUpperCase()}</p>
              <p className="text-sm font-bold text-brand">{ABOUT.owner.title}</p>
            </div>
          </Reveal>
        </div>

        <Reveal effect="flip" delay={150}>
          <Tilt max={10} glare base={{ x: 4, y: -8 }} wrapperClassName="mx-auto w-full max-w-md" className="plate-stack rounded-3xl">
            <figure className="relative m-0 transform-style-3d">
              {/* The photo's top corner is cut on the 45° roof pitch of the logo. */}
              <img src={hall} alt="مدخل بتشطيب ديكور حديث: بانوهات وأبواب خشبية وأرضيات رخام" width="900" height="1100" loading="lazy" decoding="async"
                className="relative aspect-[9/11] w-full rounded-3xl object-cover shadow-float-lg [clip-path:polygon(64px_0,100%_0,100%_100%,0_100%,0_64px)]" />
              <YearsBadge />
            </figure>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
