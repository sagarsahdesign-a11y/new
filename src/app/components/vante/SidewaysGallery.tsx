import { useEffect, useRef, useState } from 'react';

export interface SidewaysPhoto {
  src: string;
  title: string;
  location: string;
}

interface SidewaysGalleryProps {
  photos: SidewaysPhoto[];
  cardWidth?: number;
  gap?: number;
  padding?: number;
  length?: number;
  radius?: number;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

export function SidewaysGallery({
  photos,
  cardWidth = 30,
  gap = 20,
  padding = 32,
  length = 0.55,
  radius = 12,
}: SidewaysGalleryProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);

  const [heightPx, setHeightPx] = useState<number | null>(null);
  const [idx, setIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const effectivePad = isMobile ? 16 : padding;
  const effectiveGap = isMobile ? 14 : gap;
  const effectiveCardVw = isMobile ? 68 : cardWidth;
  const effectiveLength = isMobile ? 0.45 : length;

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!root || !stage || !track) return;

    let travel = 0;
    let raf = 0;
    let lastI = -1;

    const tick = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const p = clamp(-r.top / span);
      track.style.transform = `translate3d(${(-p * travel).toFixed(2)}px, 0, 0)`;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      const nextIdx = Math.min(
        photos.length - 1,
        Math.round(p * Math.max(0, photos.length - 1))
      );
      if (nextIdx !== lastI) {
        lastI = nextIdx;
        setIdx(nextIdx);
      }
    };

    const measure = () => {
      const vw = stage.clientWidth;
      const vh = window.innerHeight;
      travel = Math.max(0, track.scrollWidth - vw);
      setHeightPx(Math.round(vh + travel * effectiveLength));
      tick();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(track);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    measure();

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [photos.length, effectiveLength, effectiveCardVw, effectiveGap, effectivePad]);

  return (
    <div
      ref={rootRef}
      style={{
        position: 'relative',
        background: 'var(--bg)',
        height: heightPx ?? '100vh',
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 md:px-10 mb-5 sm:mb-7 flex flex-col sm:flex-row items-center justify-between gap-1.5 font-vante-mono text-[11px] uppercase tracking-[0.12em] text-[var(--mid)]">
          <span>NEPAL · BHUTAN · INDIA</span>
          <span>OFF-SCREEN FRAMES · RIDES &amp; STREETS</span>
        </div>

        <ul
          ref={trackRef}
          aria-label="Travel photography gallery"
          style={{
            listStyle: 'none',
            margin: 0,
            display: 'flex',
            gap: effectiveGap,
            padding: `0 ${effectivePad}px`,
            width: 'max-content',
            willChange: 'transform',
          }}
        >
          {photos.map((photo, i) => (
            <li key={`${photo.src}-${i}`} style={{ flex: 'none' }}>
              <figure
                style={{
                  margin: 0,
                  width: `clamp(220px, ${effectiveCardVw}vw, 440px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    aspectRatio: '4 / 5',
                    borderRadius: radius,
                    overflow: 'hidden',
                    background: 'var(--surface-2)',
                    border: '1px solid var(--line)',
                  }}
                >
                  <img
                    src={photo.src}
                    alt={`${photo.title} — ${photo.location}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <figcaption className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-1">
                  <span className="text-[16px] sm:text-[18px] font-normal tracking-[-0.02em] text-[var(--ink)]">
                    {photo.title}
                  </span>
                  <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] whitespace-nowrap">
                    {photo.location}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="mt-6 sm:mt-8 flex items-center gap-4 font-vante-mono text-[12px] text-[var(--mid)] tabular-nums"
          style={{
            padding: `0 ${effectivePad}px`,
          }}
        >
          <span>
            {pad2(idx + 1)} / {pad2(photos.length)}
          </span>
          <span className="relative flex-1 h-px">
            <span className="absolute inset-0 bg-[var(--line)]" />
            <span
              ref={barRef}
              className="absolute inset-0 bg-[var(--ink)]"
              style={{
                transformOrigin: '0 50%',
                transform: 'scaleX(0)',
              }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
