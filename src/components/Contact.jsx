import { Icon } from './Icons';
import { Btn3D, Reveal, Tilt } from './ui3d';
import { Ornament } from './Luxe';
import SectionTitle from './SectionTitle';
import { BRANCHES, BRANCH_PHONES, CONTACT, branchMapLink, facebookLink, mailLink, telLink, telOf, waLink } from '../config/store';
import { CLOSING } from '../config/content';

/** Gold ring medallion around an icon (same family as the Building and Why medallions). */
const Medallion = ({ icon, size = 'size-12' }) => (
  <span className={`relative grid ${size} shrink-0 place-items-center rounded-full text-brand ring-1 ring-gold/70`}>
    <span aria-hidden="true" className="absolute inset-1 rounded-full bg-mist" />
    <Icon name={icon} className="relative size-5" />
  </span>
);

const Row = ({ icon, label, children }) => (
  <div className="flex items-start gap-4">
    <Medallion icon={icon} size="size-11" />
    <div className="min-w-0">
      <div className="text-sm font-bold text-brand/80">{label}</div>
      <div className="text-lg font-bold leading-snug">{children}</div>
    </div>
  </div>
);

/** Branches & contact (ivory band): two branch cards with map links, then hours, lines, email and Facebook on an invitation card. */
export default function Contact() {
  return (
    <section id="branches" aria-labelledby="contact-title" className="bg-ivory relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
        <SectionTitle id="contact-title" no="05" title="فروعنا وتواصل معنا" en="CONTACT US" hint="يسعدنا استقبالكم في فروع العمدة" />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* two columns on tablets; stacked beside the contact card on desktop so the cards are not stretched empty */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {BRANCHES.map((b, i) => (
              <Reveal as="li" key={b.id} effect="flip" delay={i * 120}>
                <Tilt max={6} glare wrapperClassName="h-full"
                  className="relative flex h-full flex-col rounded-3xl bg-white p-7 shadow-float ring-1 ring-brand/10 transition-shadow duration-300 hover:shadow-lux">
                  <span aria-hidden="true" className="bg-foil absolute inset-x-8 top-0 h-[2px] rounded-full" />
                  <span className="flex items-center justify-between gap-3">
                    <Medallion icon="pin" />
                    <span aria-hidden="true" dir="ltr" className="font-display text-sm italic tracking-[.2em] text-brand/60">
                      N° {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <h3 className="mt-5 text-xl font-black">{b.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-brand/80">{b.address}</p>
                  <a href={branchMapLink(b)} target="_blank" rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg px-1 font-bold text-brand underline decoration-gold decoration-1 underline-offset-8 transition-[gap] hover:gap-3 hover:decoration-brand">
                    افتح الخريطة <Icon name="arrow" className="size-4" />
                  </a>
                </Tilt>
              </Reveal>
            ))}
          </ul>

          <Reveal effect="tilt" delay={150} className="relative grid gap-5 rounded-3xl bg-white p-7 shadow-lux ring-1 ring-brand/10 sm:p-9">
            {/* inner gold hairline frame, like an invitation card */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-gold/40" />
            <Row icon="clock" label="مواعيد العمل">{CONTACT.hours}</Row>
            <Row icon="chat" label="واتساب واتصال الكتالوج">
              <a href={telLink} dir="ltr" className="relative inline-flex min-h-[44px] items-center hover:underline">{CONTACT.phone}</a>
            </Row>
            <Row icon="phone" label="أرقام الفروع">
              <span className="relative flex flex-wrap gap-x-4">
                {BRANCH_PHONES.map((p) => (
                  <a key={p} href={telOf(p)} dir="ltr" className="inline-flex min-h-[44px] items-center hover:underline">{p}</a>
                ))}
              </span>
            </Row>
            <Row icon="mail" label="البريد الإلكتروني">
              <a href={mailLink} dir="ltr" className="relative inline-flex min-h-[44px] items-center break-all hover:underline">{CONTACT.email}</a>
            </Row>
            <Row icon="facebook" label="فيسبوك">
              <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="relative inline-flex min-h-[44px] items-center hover:underline">{CONTACT.facebook}</a>
            </Row>
            <div className="relative flex flex-wrap gap-3 border-t border-sand/40 pt-6">
              <Btn3D href={waLink()} target="_blank" rel="noopener noreferrer" variant="gold">
                <Icon name="chat" className="size-4" /> واتساب
              </Btn3D>
              <Btn3D href={telLink}><Icon name="phone" className="size-4" /> اتصل الآن</Btn3D>
            </div>
          </Reveal>
        </div>

        <Reveal effect="zoom" className="mt-20 text-center">
          <Ornament />
          <p className="mt-6 text-2xl font-black sm:text-4xl">{CLOSING}</p>
        </Reveal>
      </div>
    </section>
  );
}
