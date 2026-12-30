import { memo } from 'react';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import { productInquiryLink } from '../config/store';
import { featureList, formatPrice, teaser, usageText } from '../utils';

/**
 * 3D catalog card. `view` = 'grid' (portrait card) | 'list' (wide row).
 * Keyboard: the name button opens the details (Enter or Space), the WhatsApp link is the second stop.
 * The surface tilts with the pointer; image, chips and actions sit at different Z depths.
 * Non-interactive layers are pointer-events-none so a click anywhere on the card reaches the name button.
 * Memoised so filtering only re-renders cards that changed.
 */
function ProductCard({ product, categoryName, features, onOpen, view = 'grid', priority = false }) {
  const img = product.images[0];
  const list = view === 'list';
  const hasPrice = features.price && product.price != null;
  const showText = features.description;
  const usage = showText ? usageText(product.description) : '';
  const chips = showText ? featureList(product.description) : [];
  const fallbackText = showText && !usage ? teaser(product.description) : '';

  return (
    <Reveal as="li" effect="zoom">
      {/* Stretched link: the name button's ::after covers the whole card, so a click anywhere opens it.
          The WhatsApp link sits above that layer (z-10). The focus ring shows on the whole card. */}
      <Tilt max={list ? 5 : 10} glare
        className={`group/card relative flex h-full cursor-pointer rounded-2xl bg-white p-3 shadow-float ring-1 ring-brand/10 transition-[transform,box-shadow] duration-200 hover:shadow-float-lg has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand ${
          list ? 'flex-row items-stretch gap-4' : 'flex-col'
        }`}>
        {/* image well: mist plate so white product photos read as framed */}
        <div className={`${list ? 'translate-z-4' : 'translate-z-8'} pointer-events-none relative shrink-0 overflow-hidden rounded-xl bg-mist shadow-md ring-1 ring-brand/10 ${
          list ? 'w-36 sm:w-52' : 'aspect-[4/5] w-full'
        }`}>
          {img ? (
            <img src={img.url} alt={img.title || product.name} width="400" height="500"
              loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : 'auto'} decoding="async"
              className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover/card:scale-110" />
          ) : (
            <span className="grid h-full place-items-center text-sea"><Icon name="box" className="size-12" /></span>
          )}
          {categoryName && (
            <span className="absolute start-2 top-2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
              {categoryName}
            </span>
          )}
        </div>

        {/* details */}
        {/* no transform here: it would become the containing block of the stretched ::after and shrink its hit area */}
        <div className={`pointer-events-none flex min-w-0 flex-1 flex-col ${list ? 'py-1' : 'px-1 pb-1 pt-4'}`}>
          {/* decorative gold rafter edge: no text on it, so no contrast pair */}
          <span aria-hidden="true" className="bg-foil mb-3 block h-[3px] w-10 rounded-full" />
          <h3 className="text-lg font-bold leading-snug">
            <button type="button" aria-haspopup="dialog" onClick={() => onOpen(product)}
              className="pointer-events-auto inline-flex min-h-[44px] items-center text-start after:absolute after:inset-0 after:content-['']">
              {product.name}
            </button>
          </h3>

          {usage && (
            <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-brand/80">
              <Icon name="tool" className="mt-0.5 size-4 shrink-0 text-sea" />
              <span className="line-clamp-2">{usage}</span>
            </p>
          )}
          {fallbackText && <p className="mt-2 line-clamp-2 text-sm text-brand/80">{fallbackText}</p>}

          {chips.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {chips.map((c) => (
                // bg-brand/10 = 10% tint of the brand teal
                <li key={c} className="rounded-lg bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">{c}</li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            {hasPrice ? <span className="text-lg font-bold text-brand">{formatPrice(product.price)}</span> : <span />}
            <span className="translate-z-6 flex items-center gap-2">
              <a href={productInquiryLink(product.name)} target="_blank" rel="noopener noreferrer"
                aria-label={`استفسر عن ${product.name} عبر واتساب`}
                className="pointer-events-auto relative z-10 grid size-11 place-items-center rounded-lg bg-gold text-brand-ink shadow-edge-gold-sm transition hover:-translate-y-0.5">
                <Icon name="chat" className="size-4" />
              </a>
              {/* the one primary action on the card */}
              <span className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-brand px-3 text-xs font-bold text-white shadow-edge-brand-sm">
                التفاصيل <Icon name="arrow" className="size-3" />
              </span>
            </span>
          </div>
        </div>
      </Tilt>
    </Reveal>
  );
}

export default memo(ProductCard);
