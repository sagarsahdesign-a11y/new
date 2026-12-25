import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { RESUME_URL } from "../../../data/securityPortfolio";

export interface ExperienceEntry {
  number: string;
  monogram: string;
  company: string;
  role: string;
  shortPeriod: string;
  date: string;
  employmentType: string;
  description: string;
  contributions: string[];
  skills: string[];
  ctaLabel?: string;
  ctaHref?: string;
  ctaTo?: string;
}

interface VanteExperienceSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  items: ExperienceEntry[];
  defaultActiveIndex?: number;
}

function ExperienceDetailContent({
  item,
  reducedMotion,
}: {
  item: ExperienceEntry;
  reducedMotion: boolean;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [item.number, reducedMotion]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(6px)",
        transition: reducedMotion
          ? "none"
          : "opacity 200ms ease, transform 200ms ease",
      }}
    >
      {/* Top: Date & Employment Type */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)]">
        <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
          {item.date}
        </span>
        <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
          {item.employmentType}
        </span>
      </div>

      {/* Role & Company */}
      <h3 className="text-[26px] sm:text-[32px] font-normal tracking-[-0.03em] leading-[1.15] text-[var(--ink)] mt-6">
        {item.role}
      </h3>
      <p className="text-[15px] font-semibold text-[var(--ink)] mt-1">
        {item.company}
      </p>

      {/* Description */}
      <p className="mt-4 text-[16px] md:text-[17px] leading-[1.6] text-[var(--mid)] max-w-[60ch]">
        {item.description}
      </p>

      {/* Contributions */}
      <ul className="mt-6 pt-5 border-t border-[var(--line)] space-y-2.5 list-none p-0 m-0">
        {item.contributions.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--ink)]"
          >
            <span
              aria-hidden="true"
              className="font-vante-mono text-[11px] text-[var(--mid)] mt-1 shrink-0"
            >
              —
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {/* Skills & CTA */}
      <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="border border-[var(--line)] px-2.5 py-1 font-vante-mono text-[11px] text-[var(--mid)]"
            >
              {skill}
            </span>
          ))}
        </div>

        {item.ctaLabel && item.ctaTo ? (
          <Link
            to={item.ctaTo}
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            <span>{item.ctaLabel}</span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        ) : item.ctaLabel && item.ctaHref ? (
          <a
            href={item.ctaHref}
            target={item.ctaHref.startsWith("#") ? undefined : "_blank"}
            rel={item.ctaHref.startsWith("#") ? undefined : "noopener noreferrer"}
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            <span>{item.ctaLabel}</span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function VanteExperienceSection({
  id = "experience",
  eyebrow = "EXPERIENCE / TIMELINE",
  heading = "Professional Experience",
  items,
  defaultActiveIndex = 2,
}: VanteExperienceSectionProps) {
  const safeDefault =
    defaultActiveIndex >= 0 && defaultActiveIndex < items.length
      ? defaultActiveIndex
      : 0;
  const [active, setActive] = useState(safeDefault);
  const [mobileOpen, setMobileOpen] = useState<number | null>(safeDefault);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const current = items[active] ?? items[0];

  return (
    <section
      id={id}
      className="px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 border-b border-[var(--line)]">
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
              {eyebrow}
            </p>
            <h2 className="text-[32px] md:text-[46px] font-normal tracking-[-0.04em] leading-[1.04] text-[var(--ink)] mt-2">
              {heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-5 h-[36px] text-[12px] font-medium tracking-[0.06em] no-underline hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              <span>DOWNLOAD RESUME</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/sagar-kumar-sah/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-5 h-[36px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
            >
              <span>VIEW LINKEDIN</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Desktop 40:60 Two-Column Interactive Layout */}
        <div className="hidden lg:grid lg:grid-cols-[4fr_6fr] gap-8 mt-8 items-start">
          {/* Left Column: 4 Experience Entries */}
          <div className="flex flex-col gap-2" role="tablist" aria-label="Experience timeline">
            {items.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={`${item.number}-${item.company}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(idx)}
                  className={`w-full py-4 px-4 text-left flex items-center justify-between gap-4 border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${isSelected
                    ? "bg-[var(--surface)] border-[var(--line)] text-[var(--ink)]"
                    : "bg-transparent border-transparent hover:border-[var(--line)] hover:bg-[var(--surface)]/50 text-[var(--mid)]"
                    }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {/* Typographic Monogram */}
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 shrink-0 border border-[var(--line)] flex items-center justify-center font-vante-mono text-[11px] font-medium mt-0.5 ${isSelected
                        ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                        : "bg-[var(--surface)] text-[var(--mid)]"
                        }`}
                    >
                      {item.monogram}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-vante-mono text-[11px] text-[var(--mid)]">
                          {item.number}.
                        </span>
                        <span className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
                          {item.company}
                        </span>
                      </div>
                      <div className="text-[13.5px] text-[var(--mid)] mt-0.5 truncate">
                        {item.role}
                      </div>
                      <div className="font-vante-mono text-[11px] text-[var(--mid)]/80 mt-1">
                        {item.shortPeriod}
                      </div>
                    </div>
                  </div>

                  {/* Active Indicator */}
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 transition-opacity ${isSelected ? "bg-[var(--ink)] opacity-100" : "opacity-0"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Editorial Detail Panel */}
          <div
            role="tabpanel"
            className="border border-[var(--line)] bg-[var(--surface)] p-8 transition-colors duration-300"
          >
            <ExperienceDetailContent
              item={current}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Mobile & Tablet Accessible Accordion */}
        <div className="lg:hidden mt-6 border-t border-[var(--line)] divide-y divide-[var(--line)]">
          {items.map((item, idx) => {
            const isOpen = mobileOpen === idx;
            const panelId = `${id}-panel-${idx}`;
            return (
              <div key={`${item.number}-${item.company}`} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpen(isOpen ? null : idx)}
                  className={`w-full py-4 px-3 text-left flex items-center justify-between gap-3 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${isOpen
                    ? "bg-[var(--surface)] border-[var(--line)]"
                    : "bg-transparent border-transparent"
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 shrink-0 border border-[var(--line)] flex items-center justify-center font-vante-mono text-[11px] font-medium ${isOpen
                        ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                        : "bg-[var(--surface)] text-[var(--mid)]"
                        }`}
                    >
                      {item.monogram}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-vante-mono text-[11px] text-[var(--mid)]">
                          {item.number}.
                        </span>
                        <span className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
                          {item.company}
                        </span>
                      </div>
                      <div className="text-[13px] text-[var(--mid)] truncate">
                        {item.role} · {item.shortPeriod}
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={`text-[var(--mid)] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="border border-t-0 border-[var(--line)] bg-[var(--surface)] p-5 mb-2"
                  >
                    <ExperienceDetailContent
                      item={item}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact Education Row */}
        <div className="mt-10 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="font-semibold text-[var(--ink)]">
              B.Tech in Cyber Security
            </span>
            <span className="text-[var(--mid)]">
              Godavari Institute of Engineering &amp; Technology (GIET)
            </span>
          </div>
          <span className="font-vante-mono text-[12px] text-[var(--mid)]">
            2023 – 2027 | Expected Graduation
          </span>
        </div>
      </div>
    </section>
  );
}
