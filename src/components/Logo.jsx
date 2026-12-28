import { memo } from 'react';
import inlineColor from '../assets/brand/logo-inline-color.svg';
import inlineReverse from '../assets/brand/logo-inline-reverse.svg';
import primaryReverse from '../assets/brand/logo-primary-reverse.svg';

// Outlined vector masters from the identity pack (New Identity/01 Logo), cropped tight for the web.
// ratio = viewBox width / height, so the image box is reserved before the file loads (no layout shift).
const SOURCES = {
  inline: { color: inlineColor, reverse: inlineReverse, ratio: 4.4421 },
  primary: { reverse: primaryReverse, ratio: 2.8295 },
};

/**
 * ALOMDA logo. `variant` inline (header) | primary (footer); `light` = for brand-coloured backgrounds.
 * Vite fingerprints the files under /assets/, so they are cached for a year (public/_headers).
 */
function Logo({ variant = 'inline', light = false, height = 44, className = '' }) {
  const src = SOURCES[variant];
  const url = light || !src.color ? src.reverse : src.color;
  return (
    <img src={url} alt="العمدة للديكور ومواد البناء" height={height} width={Math.round(height * src.ratio)}
      decoding="async" className={`block max-w-full shrink-0 object-contain ${className}`}
      style={{ height, width: 'auto' }} />
  );
}

export default memo(Logo);
