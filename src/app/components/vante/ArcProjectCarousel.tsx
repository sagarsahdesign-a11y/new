import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router';

export interface ArcProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  image: string;
  to?: string;
  href?: string;
}

interface ArcProjectCarouselProps {
  id?: string;
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  items: ArcProjectItem[];
}

export function ArcProjectCarousel({
  id,
  eyebrow,
  heading,
  ctaLabel,
  ctaHref,
  items,
}: ArcProjectCarouselProps) {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartRef = useRef<number | null>(null);

  const count = items.length;
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Auto-advance every 4.2s unless hovered
  useEffect(() => {
    if (paused || reducedMotion || count <= 1) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [count, paused, reducedMotion]);

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + count) % count);
  };

  const openItem = (item: ArcProjectItem) => {
    if (item.to) {
      navigate(item.to);
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(dx) > 40) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const current = items[active];

  return (
    <section
      id={id}
      className="w-full py-20 md:py-28 border-t border-[var(--line)] overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <div>
          <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {eyebrow}
          </p>
          <h2 className="text-[34px] md:text-[52px] font-normal tracking-[-0.04em] leading-[1.02] text-[var(--ink)] mt-2">
            {heading}
          </h2>
        </div>

        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-5 h-[36px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors shrink-0"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {/* Arc Carousel Stage */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full h-[420px] sm:h-[490px] md:h-[520px] mt-10 flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      >
        {items.map((item, idx) => {
          // Shortest wrapped offset around circular list
          let offset = idx - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const abs = Math.abs(offset);
          const visible = abs <= 3;

          // Arc geometry matching the Movo Arc 02 reference
          const angle = offset * 12.5; // degrees along arc
          const rad = (angle * Math.PI) / 180;
          const arcRadius = 1120;
          const tx = Math.sin(rad) * arcRadius * 0.92;
          const ty = (1 - Math.cos(rad)) * arcRadius * 0.95;
          const scale = offset === 0 ? 1 : Math.max(0.86, 1 - abs * 0.045);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (offset === 0) {
                  openItem(item);
                } else {
                  setActive(idx);
                }
              }}
              aria-label={`${item.title} — ${offset === 0 ? 'Open project' : 'Focus project'}`}
              className="absolute w-[235px] sm:w-[290px] md:w-[325px] h-[330px] sm:h-[400px] md:h-[435px] rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
              style={{
                zIndex: 20 - Math.round(abs * 4),
                opacity: visible ? (abs >= 3 ? 0.55 : 1) : 0,
                pointerEvents: visible ? 'auto' : 'none',
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${angle}deg) scale(${scale})`,
                transition: reducedMotion
                  ? 'none'
                  : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                boxShadow:
                  offset === 0
                    ? '0 28px 60px -18px rgba(0, 0, 0, 0.45)'
                    : '0 16px 36px -18px rgba(0, 0, 0, 0.32)',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Active Project Bar + Controls */}
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {current.number} / {items.length < 10 ? `0${items.length}` : items.length}
          </span>
          <span className="text-[var(--line)]">|</span>
          <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {current.category}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openItem(current)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-6 h-[40px] text-[13px] font-medium tracking-[-0.01em] border-none cursor-pointer hover:opacity-85 transition-opacity"
          >
            <span>{current.title}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="w-10 h-10 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors flex items-center justify-center cursor-pointer"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
