import { useEffect, useRef, useState } from 'react';

// Speaker icon. Waves when sound is on, a cross when it is muted.
function SoundIcon({ on }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      {on ? (
        <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />
      ) : (
        <path d="m22 9-6 6M16 9l6 6" />
      )}
    </svg>
  );
}

/**
 * Background video layer for the hero stage. Decorative by default.
 * - No src until the box is near the viewport, so the file is not fetched on a page that never shows it.
 * - Starts muted (browsers block autoplay with sound). A button unmutes it inside a click handler.
 * - Saves data or reduced motion: poster only, no autoplay. The file loads only when the visitor clicks play.
 * - Paused when it scrolls out of view, which also stops any sound. The src is set once, so the file is requested once per page view.
 */
export default function HeroVideo({ src, poster, className = '' }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const loadedRef = useRef(false);
  const wantPlayRef = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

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

  // Runs inside a click, which is the user gesture browsers need to allow sound.
  // If play() is refused, the video goes back to muted and keeps playing silently.
  const startWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setSoundOn(true);
    wantPlayRef.current = true;
    if (!loadedRef.current) {
      loadedRef.current = true;
      setLoaded(true);
      return;
    }
    video.play().catch(() => {
      video.muted = true;
      setSoundOn(false);
      video.play().catch(() => {});
    });
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (soundOn) {
      video.muted = true;
      setSoundOn(false);
      return;
    }
    startWithSound();
  };

  // Label rules: reduced motion or save-data shows "play video" until the visitor starts it.
  let label = soundOn ? 'كتم الصوت' : 'تشغيل الصوت';
  if (fallback && !loaded) label = 'تشغيل الفيديو';

  return (
    <div
      ref={boxRef}
      className={`absolute inset-0 overflow-hidden rounded-3xl bg-brand-deep ring-1 ring-white/10 ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover"
        src={loaded ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden={fallback ? undefined : 'true'}
        aria-label={fallback ? 'فيديو تعريفي عن العمدة' : undefined}
      />
      {/* Soft top edge only, so the sound button stays readable. Pointer-transparent so it can be clicked. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-brand-deep/70 to-transparent" />
      {/* Bottom edge: the product strip sits here. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-deep/80 to-transparent" />

      {/* Sound button. Top corner: the product strip uses the bottom, and the mobile footer bar sits at the viewport bottom. */}
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        className="absolute end-3 top-3 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl bg-brand-deep/70 px-3 text-sm font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-brand-deep"
      >
        <SoundIcon on={soundOn} />
        <span>{label}</span>
      </button>
    </div>
  );
}
