import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router';

export interface StackProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  image: string;
  to?: string;
  href?: string;
}

interface StackedProjectDeckProps {
  id?: string;
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  items: StackProjectItem[];
}

export function StackedProjectDeck({
  id,
  eyebrow,
  heading,
  ctaLabel,
  ctaHref,
  items,
}: StackedProjectDeckProps) {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0); // continuous 0 .. items.length - 1
  const [manualOffset, setManualOffset] = useState(0);

  const count = items.length;
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalScroll, Math.max(0, -rect.top));
      const p = (scrolled / totalScroll) * Math.max(1, count - 1);
      setProgress(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  const effectiveProgress = (progress + manualOffset + count * 10) % count;
  const activeIdx = Math.round(effectiveProgress) % count;
  const current = items[activeIdx] ?? items[0];

  const openItem = (item: StackProjectItem) => {
    if (item.to) {
      navigate(item.to);
    } else if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  const stepCard = (delta: number) => {
    setManualOffset((prev) => prev + delta);
  };

  return (
    <section
      id={id}
      ref={trackRef}
      className="relative w-full border-t border-[var(--line)]"
      style={{ height: `${Math.max(220, count * 85)}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between py-12 md:py-16 px-6 md:px-10 bg-[var(--bg)] transition-colors duration-300">
        {/* Top Header */}
        <div className="max-w-[1360px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--line)]">
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
              {eyebrow}
            </p>
            <h2 className="text-[30px] md:text-[46px] font-normal tracking-[-0.04em] leading-[1.02] text-[var(--ink)] mt-1.5">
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

        {/* Center Stacked Wallet Deck */}
        <div className="relative flex-1 w-full max-w-[780px] mx-auto flex items-center justify-center pt-16 md:pt-20">
          {items.map((item, idx) => {
            // Distance in deck: 0 = front, 1..count-1 = behind, (-1..0) = sliding down off-screen
            let d = idx - effectiveProgress;
            while (d < -0.999) d += count;
            while (d >= count - 0.999) d -= count;

            const isExiting = d < 0;
            // Smoothly slide front card downward as d goes 0 -> -1
            const exitFrac = isExiting ? Math.min(1, -d) : 0;

            const scale = isExiting
              ? 1 + exitFrac * 0.03
              : Math.max(0.7, 1 - d * 0.065);
            const ty = isExiting
              ? exitFrac * 520
              : -d * 30;
            const opacity = isExiting
              ? Math.max(0, 1 - exitFrac * 1.15)
              : d > 4.2
                ? 0
                : 1;
            const zIndex = isExiting ? 40 : Math.round(30 - d * 4);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (Math.abs(d) < 0.25) {
                    openItem(item);
                  } else {
                    setManualOffset((prev) => prev + d);
                  }
                }}
                aria-label={`${item.title} — ${Math.abs(d) < 0.25 ? 'Open project' : 'Bring to front'}`}
                className="absolute w-full max-w-[540px] aspect-[16/10] rounded-[22px] overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                style={{
                  zIndex,
                  opacity,
                  pointerEvents: opacity > 0.2 ? 'auto' : 'none',
                  transform: `translate3d(0, ${ty}px, 0) scale(${scale})`,
                  transition: reducedMotion
                    ? 'none'
                    : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease',
                  boxShadow: '0 24px 54px -16px rgba(0, 0, 0, 0.45)',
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

        {/* Bottom Metadata & Controls */}
        <div className="max-w-[1360px] w-full mx-auto pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--line)]">
          <div className="flex items-center gap-3">
            <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
              STACK {current.number} — {count < 10 ? `0${count}` : count}
            </span>
            <span className="text-[var(--line)]">|</span>
            <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
              {current.category}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openItem(current)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-6 h-[38px] text-[13px] font-medium border-none cursor-pointer hover:opacity-85 transition-opacity"
            >
              <span>{current.title}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => stepCard(-1)}
              aria-label="Previous project"
              className="w-9 h-9 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowUp size={15} />
            </button>
            <button
              type="button"
              onClick={() => stepCard(1)}
              aria-label="Next project"
              className="w-9 h-9 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
