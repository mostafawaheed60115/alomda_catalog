import plugin from 'tailwindcss/plugin';
import tailwind3d from 'tailwindcss-3d'; // rotate-x/y, translate-z, perspective, transform-style-3d

/**
 * Palette. Source of truth: public/logo.png and the brand tokens below.
 *   royal       #0010A4  brand blue (logo)
 *   royal.deep  #000B75  darker shade of royal, used for 3D button edges
 *   paper       #F6F6F6  page background (brand)
 *   silver      #BEBDBA  borders and muted surfaces (brand)
 *   ink         #1E1E1E  text and dark bands (brand)
 *   gold        #C9A556  sampled from logo.png: #c9a556 (mean of the gold pixels).
 *                        Accent only: on ink or royal, never as text on paper.
 *   white       Tailwind neutral #FFFFFF, used for card surfaces (not a hue).
 *
 * Tints (opacity mixes of the colours above, no new hues):
 *   tint of royal:  royal/10 (chips, selected rows), royal/20 (focus halo)
 *   tint of silver: silver/25 (alternate section band), silver/60 (hairlines)
 *   tint of ink:    ink/70 (muted text), ink/95 (sticky header)
 *   tint of paper:  paper/10 and paper/25 (outlines on royal or ink), paper/95 (sticky toolbar)
 *   tint of gold:   gold/10 (glow on ink)
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        royal: { DEFAULT: '#0010A4', deep: '#000B75' },
        paper: '#F6F6F6',
        silver: '#BEBDBA',
        ink: '#1E1E1E',
        gold: '#C9A556',
      },
      fontFamily: { sans: ['Cairo', 'Tahoma', 'sans-serif'] },
      boxShadow: {
        // "Extruded" edges: a solid offset shadow reads as the thickness of a 3D slab.
        'edge-royal': '0 6px 0 #000B75, 0 14px 22px -6px rgb(0 16 164 / .45)',
        'edge-royal-sm': '0 2px 0 #000B75',
        'edge-gold': '0 6px 0 #1E1E1E, 0 14px 22px -6px rgb(201 165 86 / .45)',
        'edge-gold-sm': '0 2px 0 #1E1E1E',
        'edge-ink': '0 6px 0 #000000, 0 14px 22px -6px rgb(30 30 30 / .45)',
        'edge-ink-sm': '0 2px 0 #000000',
        'edge-paper': '0 6px 0 #BEBDBA, 0 14px 22px -6px rgb(30 30 30 / .25)',
        'edge-paper-sm': '0 2px 0 #BEBDBA',
        // Card depth: a soft resting shadow that grows on hover.
        float: '0 28px 40px -22px rgb(0 16 164 / .35), 0 10px 16px -8px rgb(30 30 30 / .22)',
        'float-lg': '0 44px 60px -28px rgb(0 16 164 / .5), 0 16px 24px -10px rgb(30 30 30 / .3)',
      },
    },
  },
  plugins: [
    tailwind3d,
    // Brand shapes taken from the palette artwork (chamfered top-start / bottom-end corners).
    plugin(({ addUtilities }) => {
      addUtilities({
        '.clip-pillar': { 'clip-path': 'polygon(0 22%, 45% 0, 100% 0, 100% 78%, 55% 100%, 0 100%)' },
        '.clip-chip': { 'clip-path': 'polygon(0 0, 100% 0, 100% 70%, 88% 100%, 0 100%)' },
      });
    }),
  ],
};
