import plugin from 'tailwindcss/plugin';
import tailwind3d from 'tailwindcss-3d'; // rotate-x/y, translate-z, perspective, transform-style-3d

/**
 * New ALOMDA identity (docs/STRUCTURE.md). Brand palette, five hues only:
 *   brand   #085159  deep teal   structure: header text, bands, buttons
 *   sea     #61888C  slate teal  secondary: borders, icons, large text only (3.9:1 on white)
 *   gold    #D99C2B  amber gold  accent: rafter lines, numbers, the primary CTA
 *   sand    #D9B471  sand gold   soft accent: hairlines, dividers, large labels on brand
 *   mist    #F2F2F2  light grey  page and alternate section background
 *   white   neutral card surface (not a hue)
 *
 * Shades and tints (flagged: lighter/darker breaths of a brand colour, no new hues):
 *   brand.deep  #063E44  shade of brand (78%): dark bands, 3D button edges
 *   brand.ink   #042E33  shade of brand (57%): text on gold buttons (5.3:1, AA)
 *   gold.deep   #A8771F  shade of gold (77%): gold button edge
 *   opacity mixes: brand/80 muted text (5.3:1 on white), brand/10 chips, white/80 muted text on brand
 *
 * Contrast notes: white on brand 8.6:1, brand on mist 8.0:1. Gold and sand on brand are
 * 3.3:1 and 4.1:1, so on brand they are used for large text, numbers and lines only.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#085159', deep: '#063E44', ink: '#042E33' },
        sea: '#61888C',
        gold: { DEFAULT: '#D99C2B', deep: '#A8771F' },
        sand: '#D9B471',
        mist: '#F2F2F2',
      },
      fontFamily: { sans: ['Cairo', 'Tahoma', 'sans-serif'] },
      boxShadow: {
        // "Extruded" edges: a solid offset shadow reads as the thickness of a slab.
        'edge-brand': '0 5px 0 #063E44, 0 12px 20px -6px rgb(8 81 89 / .45)',
        'edge-brand-sm': '0 2px 0 #063E44',
        'edge-gold': '0 5px 0 #A8771F, 0 12px 20px -6px rgb(217 156 43 / .45)',
        'edge-gold-sm': '0 2px 0 #A8771F',
        'edge-deep': '0 5px 0 #042E33, 0 12px 20px -6px rgb(4 46 51 / .45)',
        'edge-deep-sm': '0 2px 0 #042E33',
        'edge-white': '0 5px 0 rgb(8 81 89 / .22), 0 12px 20px -6px rgb(8 81 89 / .25)',
        'edge-white-sm': '0 2px 0 rgb(8 81 89 / .22)',
        // Card depth: a soft resting shadow that grows on hover.
        float: '0 24px 38px -22px rgb(8 81 89 / .38), 0 8px 14px -8px rgb(8 81 89 / .18)',
        'float-lg': '0 40px 56px -28px rgb(8 81 89 / .5), 0 14px 22px -10px rgb(8 81 89 / .25)',
      },
    },
  },
  plugins: [
    tailwind3d,
    // Brand shapes: the logo's 45-degree roof pitch as chamfered corners.
    plugin(({ addUtilities }) => {
      addUtilities({
        '.clip-chip': { 'clip-path': 'polygon(0 0, 100% 0, 100% 70%, 88% 100%, 0 100%)' },
        // bottom-start corner cut at 45 degrees (start = right in RTL)
        '.clip-roof': { 'clip-path': 'polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)' },
        '.clip-roof-lg': { 'clip-path': 'polygon(0 0, 100% 0, 100% calc(100% - 56px), calc(100% - 56px) 100%, 0 100%)' },
      });
    }),
  ],
};
