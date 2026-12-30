import { Icon } from './Icons';
import { Btn3D, Reveal } from './ui3d';
import SectionTitle from './SectionTitle';
import { BRANCHES, BRANCH_PHONES, CONTACT, branchMapLink, facebookLink, mailLink, telLink, telOf, waLink } from '../config/store';
import { CLOSING } from '../config/content';

const Row = ({ icon, label, children }) => (
  <div className="group flex items-start gap-4">
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-edge-brand-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6">
      <Icon name={icon} className="size-5" />
    </span>
    <div className="min-w-0">
      <div className="text-sm font-bold text-brand/80">{label}</div>
      <div className="text-lg font-bold leading-snug">{children}</div>
    </div>
  </div>
);

/** Branches & contact (mist band): two branch cards with map links, hours, lines, email and Facebook. */
export default function Contact() {
  return (
    <section id="branches" aria-labelledby="contact-title" className="tile-texture-brand scroll-mt-24 bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionTitle id="contact-title" no="05" title="فروعنا وتواصل معنا" en="CONTACT US" hint="يسعدنا استقبالكم في فروع العمدة" />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* two columns on tablets; stacked beside the contact card on desktop so the cards are not stretched empty */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {BRANCHES.map((b, i) => (
              // drop-shadow on the item: a clip-path on the card would cut a box-shadow off
              <Reveal as="li" key={b.id} effect="flip" delay={i * 120} className="drop-shadow-[0_18px_20px_rgba(8,81,89,.16)]">
                <div className="flex h-full flex-col rounded-3xl bg-white p-6 transition duration-300 clip-roof hover:-translate-y-1">
                  <span className="grid size-12 place-items-center rounded-full bg-gold/15 text-brand">
                    <Icon name="pin" className="size-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-black">{b.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-brand/80">{b.address}</p>
                  <a href={branchMapLink(b)} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg px-1 font-bold text-brand underline decoration-gold decoration-2 underline-offset-8 hover:decoration-brand">
                    افتح الخريطة <Icon name="arrow" className="size-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal effect="tilt" delay={150} className="grid gap-5 rounded-3xl bg-white p-6 shadow-float-lg ring-1 ring-brand/10 sm:p-8">
            <Row icon="clock" label="مواعيد العمل">{CONTACT.hours}</Row>
            <Row icon="chat" label="واتساب واتصال الكتالوج">
              <a href={telLink} dir="ltr" className="inline-flex min-h-[44px] items-center hover:underline">{CONTACT.phone}</a>
            </Row>
            <Row icon="phone" label="أرقام الفروع">
              <span className="flex flex-wrap gap-x-4">
                {BRANCH_PHONES.map((p) => (
                  <a key={p} href={telOf(p)} dir="ltr" className="inline-flex min-h-[44px] items-center hover:underline">{p}</a>
                ))}
              </span>
            </Row>
            <Row icon="mail" label="البريد الإلكتروني">
              <a href={mailLink} dir="ltr" className="inline-flex min-h-[44px] items-center break-all hover:underline">{CONTACT.email}</a>
            </Row>
            <Row icon="facebook" label="فيسبوك">
              <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:underline">{CONTACT.facebook}</a>
            </Row>
            <div className="flex flex-wrap gap-3 border-t border-brand/10 pt-5">
              <Btn3D href={waLink()} target="_blank" rel="noopener noreferrer" variant="gold">
                <Icon name="chat" className="size-4" /> واتساب
              </Btn3D>
              <Btn3D href={telLink}><Icon name="phone" className="size-4" /> اتصل الآن</Btn3D>
            </div>
          </Reveal>
        </div>

        <Reveal as="p" effect="zoom" className="mt-14 text-center text-2xl font-black sm:text-4xl">{CLOSING}</Reveal>
      </div>
    </section>
  );
}
