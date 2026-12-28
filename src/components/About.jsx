import SectionTitle from './SectionTitle';
import { ABOUT } from '../config/content';
import hall from '../assets/brand/about-hall.webp';

/** About (white band): brochure copy, a photo under the logo's roof line, the 30+ badge, timeline and owner. */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[1.15fr_1fr] md:items-center md:py-20">
        <div>
          <SectionTitle id="about-title" no="01" title="من نحن" en="ABOUT US" lead={ABOUT.title} className="mb-6" />
          {ABOUT.body.map((p) => (
            <p key={p.slice(0, 20)} className="mt-4 max-w-2xl text-lg leading-loose text-brand/80">{p}</p>
          ))}

          {/* Timeline: start (right) = mid-90s, end (left) = today. Decorative diamonds = the tile motif. */}
          <div className="mt-10 max-w-xl">
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3" aria-hidden="true">
              <span className="size-3.5 rotate-45 bg-gold" />
              <span className="h-0.5 bg-gradient-to-l from-gold to-sea" />
              <span className="size-3.5 rotate-45 bg-brand" />
            </div>
            <div className="mt-2 flex justify-between gap-6">
              <div>
                <p className="font-extrabold">منتصف التسعينيات</p>
                <p className="text-sm text-brand/80">البداية في أسيوط</p>
              </div>
              <div className="text-end">
                <p className="font-extrabold">اليوم</p>
                <p className="text-sm text-brand/80">فرعان وخدمة توصيل</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span aria-hidden="true" className="h-14 w-1 bg-gold" />
            <div>
              <p className="text-xl font-black">{ABOUT.owner.ar}</p>
              <p dir="ltr" className="text-end text-xs font-bold tracking-[.24em] text-brand/80">{ABOUT.owner.en.toUpperCase()}</p>
              <p className="text-sm font-bold text-brand">{ABOUT.owner.title}</p>
            </div>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md">
          {/* The photo's top-left corner is cut on the 45° roof pitch of the logo (a rising "/" edge). */}
          <div className="drop-shadow-[0_28px_28px_rgba(8,81,89,.28)]">
            <img src={hall} alt="مدخل بتشطيب ديكور حديث: بانوهات وأبواب خشبية وأرضيات رخام" width="900" height="1100" loading="lazy" decoding="async"
              className="aspect-[9/11] w-full rounded-3xl object-cover [clip-path:polygon(64px_0,100%_0,100%_100%,0_100%,0_64px)]" />
          </div>
          <figcaption className="on-dark absolute -bottom-6 start-6 rounded-2xl bg-brand px-6 py-4 text-white shadow-float-lg ring-4 ring-white">
            <span className="block text-5xl font-black leading-none text-gold" dir="ltr">+30</span>
            <span className="mt-1 block font-extrabold">عامًا من الخبرة</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
