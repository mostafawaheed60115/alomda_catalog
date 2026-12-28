import Logo from './Logo';
import { Icon } from './Icons';
import { Btn3D } from './ui3d';
import { BRANCHES, CONTACT, mailLink, telLink, waLink } from '../config/store';
import { CLOSING, TAGLINE_EN } from '../config/content';

export default function Footer() {
  return (
    <>
      <footer className="on-dark tile-texture relative bg-brand-deep pb-24 text-white/80 md:pb-0">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo variant="primary" light height={84} />
            <p className="mt-5 text-lg font-black text-white">{CLOSING}</p>
          </div>
          <div>
            <h2 className="text-sm font-black text-white">فروعنا</h2>
            <ul className="mt-3 grid gap-3 text-sm leading-relaxed">
              {BRANCHES.map((b) => (
                <li key={b.id} className="flex gap-2">
                  <Icon name="pin" className="mt-1 size-4 shrink-0 text-sand" />
                  <span><b className="text-white">{b.name}:</b> {b.address}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-black text-white">تواصل معنا</h2>
            <ul className="mt-3 grid gap-1 text-sm">
              <li><a href={telLink} className="inline-flex min-h-[44px] items-center gap-2 font-bold text-white hover:underline">
                <Icon name="phone" className="size-4 text-sand" /><span dir="ltr">{CONTACT.phone}</span></a></li>
              <li><a href={mailLink} className="inline-flex min-h-[44px] items-center gap-2 hover:underline">
                <Icon name="mail" className="size-4 text-sand" /><span dir="ltr">{CONTACT.email}</span></a></li>
              <li className="flex min-h-[44px] items-center gap-2"><Icon name="clock" className="size-4 text-sand" />{CONTACT.hours}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs">
            <p>© {new Date().getFullYear()} العمدة للديكور ومواد البناء. جميع الحقوق محفوظة.</p>
            <p dir="ltr" className="font-bold tracking-[.28em]">{TAGLINE_EN}</p>
          </div>
        </div>
      </footer>

      {/* Mobile quick actions: always one tap away from calling. Both buttons are 44px+ tall. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t-2 border-gold bg-white/95 p-3 shadow-[0_-8px_20px_-10px_rgb(8_81_89/.4)] backdrop-blur md:hidden">
        <Btn3D href={telLink}><Icon name="phone" className="size-4" /> اتصل</Btn3D>
        <Btn3D href={waLink()} target="_blank" rel="noopener noreferrer" variant="gold">
          <Icon name="chat" className="size-4" /> واتساب
        </Btn3D>
      </div>
    </>
  );
}
