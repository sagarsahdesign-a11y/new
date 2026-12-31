import { useEffect, useRef, useState } from 'react';

export interface FilmFrameItem {
  src: string;
  label: string;
}

interface FilmNegativeStripProps {
  frames: FilmFrameItem[];
  background?: string;
  sprocketColor?: string;
}

function SprocketRow({ color }: { color: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between gap-4 sm:gap-5 px-3 py-2.5 sm:py-3 w-full"
    >
      {Array.from({ length: 64 }).map((_, i) => (
        <span
          key={i}
          className="shrink-0 w-[8px] h-[8px] sm:w-[10px] sm:h-[10px] rounded-[2px]"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

export function FilmNegativeStrip({
  frames,
  background = 'rgb(36, 35, 33)',
  sprocketColor = 'rgb(250, 245, 234)',
}: FilmNegativeStripProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === containerRef.current) {
            setInView(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const repeated = [...frames, ...frames];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="w-full overflow-hidden select-none border-y border-[var(--line)]"
      style={{ backgroundColor: background }}
    >
      {/* Top 35mm Sprocket Perforations */}
      <SprocketRow color={sprocketColor} />

      {/* Film Frames Track */}
      <div
        className="flex items-center gap-4 sm:gap-5 px-4 w-max will-change-transform"
        style={{
          animation: reducedMotion ? 'none' : 'scrollL 48s linear infinite',
          animationPlayState: paused || !inView ? 'paused' : 'running',
        }}
      >
        {repeated.map((frame, idx) => (
          <figure
            key={`${frame.src}-${idx}`}
            className="m-0 shrink-0 w-[250px] h-[175px] sm:w-[340px] sm:h-[245px] md:w-[400px] md:h-[290px] rounded-[6px] overflow-hidden bg-black/40 relative group"
          >
            <img
              src={frame.src}
              alt={frame.label}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <figcaption className="sr-only">{frame.label}</figcaption>
          </figure>
        ))}
      </div>

      {/* Bottom 35mm Sprocket Perforations */}
      <SprocketRow color={sprocketColor} />
    </div>
  );
}
