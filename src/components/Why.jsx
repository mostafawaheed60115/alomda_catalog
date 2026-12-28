import SectionTitle from './SectionTitle';
import { Icon } from './Icons';
import { Btn3D } from './ui3d';
import { WHY } from '../config/content';
import { telLink, waLink } from '../config/store';

/** Why ALOMDA (brand band): the brochure's six reasons, its closing line, and a help CTA. */
export default function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-dark tile-texture scroll-mt-24 bg-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionTitle id="why-title" tone="dark" no="04" title="لماذا العمدة؟" en="WHY ALOMDA" lead={WHY.title} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.items.map((it, i) => (
            <li key={it.text} className="flex items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/15">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-brand">
                <Icon name={it.icon} className="size-6" />
              </span>
              <span className="text-lg font-bold leading-snug">{it.text}</span>
              <span aria-hidden="true" className="ms-auto self-start text-sm font-black text-sand" dir="ltr">
                {String(i + 1).padStart(2, '0')}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-2xl font-black text-gold sm:text-3xl">{WHY.close}</p>

        <div className="on-light mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-6 text-brand shadow-float-lg sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl font-black">محتاج مساعدة في اختيار الخامات؟</h3>
            <p className="mt-1 text-brand/80">كلمنا وهنساعدك تختار وتنسّق الخامات المناسبة لمشروعك.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn3D href={waLink('مرحبا اود المساعدة في اختيار الخامات لمشروعي')} target="_blank" rel="noopener noreferrer" variant="gold">
              <Icon name="chat" className="size-4" /> واتساب
            </Btn3D>
            <Btn3D href={telLink}><Icon name="phone" className="size-4" /> اتصل الآن</Btn3D>
          </div>
        </div>
      </div>
    </section>
  );
}
