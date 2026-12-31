import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { RESUME_URL, UIUX_RESUME_URL } from '../../../data/securityPortfolio';

interface VanteAboutSectionProps {
  id: string;
  headline: string;
  description: string;
  primaryLabel?: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function VanteAboutSection({
  id,
  headline,
  description,
  primaryLabel = 'Resume',
  secondaryLabel,
  secondaryHref,
}: VanteAboutSectionProps) {
  const { pathname } = useLocation();
  const resumeHref = pathname.startsWith('/security') ? RESUME_URL : UIUX_RESUME_URL;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardHovered, setCardHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [badge1Hovered, setBadge1Hovered] = useState(false);
  const [badge2Hovered, setBadge2Hovered] = useState(false);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 14, y: px * 16 });
  };

  const handleCardPointerEnter = () => {
    setCardHovered(true);
  };

  const handleCardPointerLeave = () => {
    setCardHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const cardTransform = cardHovered
    ? `perspective(1000px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) rotateZ(0deg) scale(1.03)`
    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(-3.5deg) scale(1)';

  return (
    <section
      id={id}
      className="px-4 sm:px-6 md:px-10 py-16 md:py-28 border-t border-[var(--line)] transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Tilted Interactive Profile Card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-start">
          <div
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerEnter={handleCardPointerEnter}
            onPointerLeave={handleCardPointerLeave}
            className="w-full max-w-[280px] sm:max-w-[330px] rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-3.5 will-change-transform"
            style={{
              transform: cardTransform,
              transition: cardHovered
                ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease'
                : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease',
              boxShadow: cardHovered
                ? '0 32px 64px -22px rgba(0,0,0,0.34)'
                : '0 24px 50px -20px rgba(0,0,0,0.28)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="relative rounded-[20px] overflow-hidden bg-[#7a7a7a] aspect-[4/4.6]">
              <img
                src="/gallery/sagar-about-portrait.jpg"
                alt="Sagar Shah"
                loading="lazy"
                className="w-full h-full object-cover block"
                style={{
                  transform: cardHovered ? 'scale(1.035)' : 'scale(1)',
                  transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3.5 text-[11px] font-bold tracking-[0.14em] uppercase text-white/70 select-none"
              >
                SHAH
              </span>
            </div>

            <div className="mt-3.5 px-1 pb-1 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/gallery/sagar-sticker-avatar.png"
                  alt="Sagar avatar"
                  loading="lazy"
                  className="w-9 h-9 rounded-full object-cover bg-white shrink-0 border border-[var(--line)]"
                />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--ink)] truncate">
                    @Sagar Shah
                  </div>
                  <div className="text-[11px] text-[var(--mid)] leading-tight">
                    LinkedIn
                  </div>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/sagar-kumar-sah/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[var(--ink)] text-[var(--bg)] px-3.5 h-[32px] text-[12px] font-medium no-underline hover:opacity-85 hover:scale-105 active:scale-95 transition-all duration-200 shrink-0"
              >
                <Plus size={13} aria-hidden="true" />
                <span>Connect</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Dot + Bio + Inline Interactive UI Badges + Buttons */}
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--mid)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]" />
            <span>About me</span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-normal tracking-[-0.03em] leading-[1.2] text-[var(--ink)]">
            {headline}{' '}
            {/* Inline interactive UI & design-tool badges matching the reference video */}
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-2 align-middle ml-1.5 -translate-y-0.5"
            >
              {/* Tilted Mini Pen / Sketch Badge */}
              <span
                onPointerEnter={() => setBadge1Hovered(true)}
                onPointerLeave={() => setBadge1Hovered(false)}
                className="inline-flex items-center justify-center w-[28px] h-[28px] rounded-[8px] border border-[var(--line)] bg-[var(--surface)] shadow-sm cursor-default"
                style={{
                  transform: badge1Hovered
                    ? 'rotate(0deg) scale(1.22) translateY(-3px)'
                    : 'rotate(-10deg) scale(1) translateY(0px)',
                  transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <span className="w-3.5 h-3.5 rounded-[4px] bg-[#2B8BF2] block" />
              </span>

              {/* Tilted Mini Browser / Interface Window Card */}
              <span
                onPointerEnter={() => setBadge2Hovered(true)}
                onPointerLeave={() => setBadge2Hovered(false)}
                className="inline-flex flex-col justify-between w-[58px] h-[36px] rounded-[8px] border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-md cursor-default"
                style={{
                  transform: badge2Hovered
                    ? 'rotate(0deg) scale(1.24) translateY(-4px)'
                    : 'rotate(6deg) scale(1) translateY(0px)',
                  transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <span className="flex items-center gap-0.5">
                  <span className="w-1 h-1 rounded-full bg-[#FF5A36]" />
                  <span className="w-1 h-1 rounded-full bg-[#F5B700]" />
                  <span className="w-1 h-1 rounded-full bg-[#12B886]" />
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-3 rounded-[2px] bg-[var(--ink)]/12" />
                  <span className="flex-1 h-3 rounded-[2px] bg-[#2B8BF2]/20" />
                </span>
              </span>
            </span>
          </h2>

          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.65] text-[var(--mid)] max-w-[62ch]">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] hover:opacity-90 hover:scale-[1.03] active:scale-[0.97] text-[var(--bg)] px-6 min-h-[44px] text-[13px] font-medium no-underline transition-all duration-200"
            >
              <ArrowDown
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
              <span>{primaryLabel}</span>
            </a>

            {secondaryHref.startsWith('/') ? (
              <Link
                to={secondaryHref}
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] hover:scale-[1.03] active:scale-[0.97] px-6 min-h-[44px] text-[13px] font-medium no-underline transition-all duration-200"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            ) : (
              <a
                href={secondaryHref}
                target={secondaryHref.startsWith('http') ? '_blank' : undefined}
                rel={secondaryHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] hover:scale-[1.03] active:scale-[0.97] px-6 min-h-[44px] text-[13px] font-medium no-underline transition-all duration-200"
              >
                <span>{secondaryLabel}</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
