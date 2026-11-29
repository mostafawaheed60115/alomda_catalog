import { memo, useState } from 'react';
import { Icon } from './Icons';
import { Tilt } from './ui3d';
import SectionTitle from './SectionTitle';

const CategoryTile = memo(function CategoryTile({ category, count, active, onSelect }) {
  const [broken, setBroken] = useState(false); // image failed: show the same icon fallback as product cards
  return (
    <li>
      {/* Whole surface is clickable; the inner button keeps it keyboard/screen-reader reachable
          (its click bubbles up, so no handler on the button itself). */}
      <Tilt max={10} onClick={() => onSelect(category.id)}
        className={`relative cursor-pointer rounded-2xl p-4 shadow-float transition-[transform,box-shadow] duration-200 hover:shadow-float-lg ${
          active ? 'bg-royal text-paper' : 'bg-paper ring-1 ring-silver/60'
        }`}>
        {/* image pops forward */}
        <div className="translate-z-8 mx-auto grid aspect-[4/3] w-full place-items-center rounded-xl bg-white shadow-md ring-1 ring-silver/50">
          {category.imageUrl && !broken ? (
            <img src={category.imageUrl} alt="" width="240" height="180" loading="lazy" decoding="async"
              onError={() => setBroken(true)} className="h-full w-full rounded-xl object-contain p-3" />
          ) : (
            <span className="grid h-full place-items-center text-royal"><Icon name="box" className="size-12" /></span>
          )}
        </div>

        <div className="translate-z-4 mt-4 flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold">
            <button type="button" aria-pressed={active} className="min-h-[44px] min-w-[44px] rounded text-start">{category.name}</button>
          </h3>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${active ? 'bg-paper text-royal' : 'bg-ink text-paper'}`}>
            {count} منتج
          </span>
        </div>
      </Tilt>
    </li>
  );
});

/** Categories section (white band). Selecting a tile filters the product list below. */
export default function Categories({ categories, counts, activeId, onSelect }) {
  if (!categories.length) return null;
  return (
    <section id="categories" aria-labelledby="cat-title" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle id="cat-title" eyebrow="الأقسام" title="اختر القسم" hint="اضغط على أي قسم لعرض منتجاته." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryTile key={c.id} category={c} count={counts[c.id] ?? 0} active={activeId === c.id} onSelect={onSelect} />
          ))}
        </ul>
      </div>
    </section>
  );
}
