import { memo, useState } from 'react';
import { Icon } from './Icons';
import { Reveal, Tilt } from './ui3d';
import SectionTitle from './SectionTitle';

const CategoryTile = memo(function CategoryTile({ category, count, active, onSelect, index = 0 }) {
  const [broken, setBroken] = useState(false); // image failed: show the same icon fallback as product cards
  return (
    <Reveal as="li" effect="tilt" delay={(index % 3) * 100}>
      {/* Whole surface is clickable; the inner button keeps it keyboard/screen-reader reachable
          (its click bubbles up, so no handler on the button itself). */}
      <Tilt max={12} glare onClick={() => onSelect(category.id)}
        className={`relative cursor-pointer rounded-2xl p-4 shadow-float transition-[transform,box-shadow] duration-200 hover:shadow-float-lg ${
          active ? 'bg-brand text-white' : 'bg-white ring-1 ring-brand/10'
        }`}>
        {/* image pops forward */}
        <div className="translate-z-8 mx-auto grid aspect-[4/3] w-full place-items-center rounded-xl bg-mist shadow-md ring-1 ring-brand/10">
          {category.imageUrl && !broken ? (
            <img src={category.imageUrl} alt="" width="240" height="180" loading="lazy" decoding="async"
              onError={() => setBroken(true)} className="h-full w-full rounded-xl object-contain p-3" />
          ) : (
            <span className="grid h-full place-items-center text-sea"><Icon name="box" className="size-12" /></span>
          )}
        </div>

        <div className="translate-z-4 mt-4 flex items-center justify-between gap-2">
          <h3 className="text-xl font-black">
            <button type="button" aria-pressed={active} className="min-h-[44px] min-w-[44px] rounded text-start">{category.name}</button>
          </h3>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${active ? 'bg-white text-brand' : 'bg-brand text-white'}`}>
            {count} منتج
          </span>
        </div>
        {/* gold rafter line: the active tile's accent (decorative) */}
        <span aria-hidden="true" className={`absolute inset-x-6 bottom-0 h-1 rounded-t bg-gold transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`} />
      </Tilt>
    </Reveal>
  );
});

/** Categories (white band). Selecting a tile filters the product list below. */
export default function Categories({ categories, counts, activeId, onSelect }) {
  if (!categories.length) return null;
  return (
    <section id="categories" aria-labelledby="cat-title" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle id="cat-title" title="تصنيفات منتجاتنا" en="OUR CATALOG" lead="كل ما تحتاجه لمشروعك"
          hint="اضغط على أي قسم لعرض منتجاته." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryTile key={c.id} index={i} category={c} count={counts[c.id] ?? 0} active={activeId === c.id} onSelect={onSelect} />
          ))}
        </ul>
      </div>
    </section>
  );
}
