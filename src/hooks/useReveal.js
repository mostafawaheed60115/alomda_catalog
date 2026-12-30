import { useEffect, useRef, useState } from 'react';

/**
 * One shared IntersectionObserver for every reveal on the page.
 * Each element gets `is-in` once it enters the viewport; CSS (.reveal-*) does the motion.
 * Reduced motion or no IntersectionObserver: elements are shown at once.
 */
let observer = null;
const callbacks = new WeakMap();

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        observer.unobserve(entry.target);
        callbacks.delete(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  return observer;
}

/** Returns [ref, inView]. `inView` flips to true once and stays true. */
export function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el || !io || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return undefined;
    }
    callbacks.set(el, () => setInView(true));
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, []);

  return [ref, inView];
}
