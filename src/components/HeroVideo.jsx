import { useEffect, useRef, useState } from 'react';

/**
 * Background video layer for the hero stage. Decorative by default.
 * - No src until the box is near the viewport, so the file is not fetched on a page that never shows it.
 * - Skipped entirely (poster only, with controls) when the visitor asks to save data or prefers reduced motion.
 * - Paused when it scrolls out of view. The src is set once, so the file is requested once per page view.
 */
export default function HeroVideo({ src, poster, className = '' }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const loadedRef = useRef(false);
  const wantPlayRef = useRef(false);
  const [loaded, setLoaded] = useState(false);

  // Read once on mount: these preferences do not change during a page view.
  const [fallback] = useState(
    () =>
      Boolean(navigator.connection?.saveData) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  // Muted must also be set as a property: some browsers ignore the attribute.
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = true;
  }, []);

  useEffect(() => {
    if (fallback) return undefined;
    const box = boxRef.current;
    if (!box) return undefined;

    // shortcut: a small rootMargin is enough for a hero; a long list would need a shared observer.
    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        wantPlayRef.current = entry.isIntersecting;
        if (!video) return;
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }
        if (!loadedRef.current) {
          loadedRef.current = true;
          setLoaded(true);
        } else {
          video.play().catch(() => {});
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [fallback]);

  // The src attribute is in the DOM after this render, so play() can start the download.
  useEffect(() => {
    if (loaded && wantPlayRef.current) videoRef.current?.play().catch(() => {});
  }, [loaded]);

  return (
    <div
      ref={boxRef}
      className={`absolute inset-0 overflow-hidden rounded-3xl ring-1 ring-gold/60 ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover"
        src={!fallback && loaded ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        controls={fallback}
        aria-hidden={fallback ? undefined : 'true'}
        aria-label={fallback ? 'فيديو تعريفي عن العمدة' : undefined}
      />
      {/* Soft edge gradients only, so the logo badge (top) and the product strip (bottom) stay readable. Pointer-transparent so native controls stay usable. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/80 to-transparent" />
    </div>
  );
}
