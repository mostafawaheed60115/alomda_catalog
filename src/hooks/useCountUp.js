import { useEffect, useState } from 'react';

/**
 * Counts from 0 to `target` with an ease-out curve once `start` is true.
 * Non-numeric targets are returned as they are. Reduced motion: jumps to the end.
 */
export function useCountUp(target, start, duration = 1400) {
  const n = Number(target);
  const numeric = Number.isFinite(n);
  const [value, setValue] = useState(numeric ? 0 : target);

  useEffect(() => {
    if (!numeric) {
      setValue(target);
      return undefined;
    }
    if (!start) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(n);
      return undefined;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - (1 - p) ** 3; // ease-out cubic
      setValue(Math.round(n * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, numeric, start, target, duration]);

  return value;
}
