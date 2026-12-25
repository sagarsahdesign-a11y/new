import { useEffect, useState } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { Link } from "react-router";
import { RESUME_URL } from "../../../data/securityPortfolio";
import { ConclaveText } from "./ConclaveText";

export interface ExperienceEntry {
  number: string;
  monogram: string;
  logoSrc?: string;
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

function ExperienceDetailPanel({
  item,
  reducedMotion,
  onClose,
}: {
  item: ExperienceEntry;
  reducedMotion: boolean;
  onClose: () => void;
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
      role="region"
      aria-label={`${item.company} — ${item.role} details`}
      className="mt-3.5 rounded-[16px] bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-8"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(6px)",
        transition: reducedMotion
          ? "none"
          : "opacity 200ms ease, transform 200ms ease",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {item.date}
          </span>
          <span className="text-[var(--line)]" aria-hidden="true">
            ·
          </span>
          <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {item.employmentType}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close experience details"
          className="w-8 h-8 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--mid)] hover:text-[var(--ink)] hover:border-[var(--ink)]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 mt-6 items-start">
        <div>
          <h3 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]">
            {item.role}
          </h3>
          <p className="text-[14.5px] font-medium text-[var(--mid)] mt-1">
            {item.company}
          </p>

          <div className="mt-4 rounded-[12px] border border-[var(--line)] bg-[var(--bg)]/60">
            <ConclaveText
              key={item.number}
              text={item.description}
              color="var(--ink)"
              background="transparent"
              padding={24}
              font={{
                fontSize: 17,
                lineHeight: 1.6,
                letterSpacing: "-0.015em",
                fontWeight: 400,
              }}
              motion={{
                trigger: "mount",
                delay: 0.25,
                gap: 0.25,
                flight: 0.95,
                act: 0.7,
                hold: 2.4,
                loop: true,
                rest: 0.8,
                lane: "auto",
              }}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between h-full">
          <ul className="space-y-3 list-none p-0 m-0">
            {item.contributions.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-[var(--ink)]"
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

          <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[var(--line)] px-3 py-1 font-vante-mono text-[11px] text-[var(--mid)]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {item.ctaLabel && item.ctaTo ? (
              <Link
                to={item.ctaTo}
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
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
                rel={
                  item.ctaHref.startsWith("#")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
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
      </div>
    </div>
  );
}

export function VanteExperienceSection({
  id = "experience",
  eyebrow = "Work history",
  heading = "Professional Experience.",
  items,
  defaultActiveIndex = 2,
}: VanteExperienceSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const safeDefault =
    defaultActiveIndex >= 0 && defaultActiveIndex < items.length
      ? defaultActiveIndex
      : 0;
  const [mobileOpen, setMobileOpen] = useState<number | null>(safeDefault);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const activeItem =
    expandedIndex !== null ? items[expandedIndex] ?? null : null;

  return (
    <section
      id={id}
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:gap-16">
          <div className="flex items-center gap-2 lg:w-[220px] shrink-0 lg:pt-3">
            <span
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-[var(--ink)] text-[var(--bg)] inline-flex items-center justify-center"
            >
              <Plus size={10} strokeWidth={2.5} />
            </span>
            <span className="text-[13.5px] font-medium tracking-[-0.01em] text-[var(--ink)]">
              {eyebrow === "EXPERIENCE / TIMELINE" ? "Work history" : eyebrow}
            </span>
          </div>

          <div className="min-w-0">
            <h2 className="text-[36px] sm:text-[52px] lg:text-[66px] font-semibold tracking-[-0.045em] leading-[1.02] text-[var(--ink)]">
              {heading}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-5 min-h-[44px] sm:min-h-[38px] text-[13px] font-medium tracking-[-0.01em] no-underline hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
              >
                <span>Download Resume</span>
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
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-5 min-h-[44px] sm:min-h-[38px] text-[13px] font-medium tracking-[-0.01em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
              >
                <span>View LinkedIn</span>
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Desktop 4-Column Alternating Split-Card Grid */}
        <div className="hidden lg:grid mt-12 grid-cols-4 gap-3.5 items-stretch">
          {items.map((item, idx) => {
            const isCompanyTop = idx % 2 === 0;
            const isExpanded = expandedIndex === idx;

            const companyCard = (
              <div className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)]/70 px-4 py-3.5 flex items-center gap-3.5 transition-colors duration-200 group-hover:border-[var(--ink)]/25">
                {item.logoSrc ? (
                  <img
                    src={item.logoSrc}
                    alt={`${item.company} logo`}
                    loading="lazy"
                    className="w-10 h-10 rounded-[10px] object-cover border border-[var(--line)]/70 bg-white shrink-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-[10px] bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center text-[13px] font-semibold tracking-[-0.02em] shrink-0"
                  >
                    {item.monogram}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
                    {item.company}
                  </div>
                  <div className="text-[12.5px] text-[var(--mid)] truncate mt-0.5">
                    {item.shortPeriod}
                  </div>
                </div>
              </div>
            );

            const roleCard = (
              <div
                className={`rounded-[16px] bg-[var(--surface)] border p-6 flex-1 min-h-[210px] flex flex-col justify-between relative transition-colors duration-200 ${
                  isExpanded
                    ? "border-[var(--ink)]/45"
                    : "border-[var(--line)]/70 group-hover:border-[var(--ink)]/25"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`self-end text-[var(--ink)]/75 transition-transform duration-200 ${
                    isExpanded ? "rotate-45" : ""
                  }`}
                >
                  <Plus size={16} strokeWidth={1.75} />
                </span>

                <div className="mt-6">
                  <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.03em] leading-[1.14] text-[var(--ink)]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.45] text-[var(--mid)] line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            );

            return (
              <button
                key={`${item.number}-${item.company}`}
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="group flex flex-col gap-3.5 text-left h-full bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-[16px]"
              >
                {isCompanyTop ? (
                  <>
                    {companyCard}
                    {roleCard}
                  </>
                ) : (
                  <>
                    {roleCard}
                    {companyCard}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Desktop Expandable Detail Panel */}
        {activeItem && (
          <div className="hidden lg:block">
            <ExperienceDetailPanel
              item={activeItem}
              reducedMotion={reducedMotion}
              onClose={() => setExpandedIndex(null)}
            />
          </div>
        )}

        {/* Mobile & Tablet Vertical Accordion (Freelance expanded by default) */}
        <div className="lg:hidden mt-8 flex flex-col gap-3">
          {items.map((item, idx) => {
            const isOpen = mobileOpen === idx;
            const panelId = `${id}-mobile-panel-${idx}`;
            return (
              <div
                key={`mobile-${item.number}-${item.company}`}
                className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)]/70 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpen(isOpen ? null : idx)}
                  className="w-full p-4 min-h-[64px] flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.logoSrc ? (
                      <img
                        src={item.logoSrc}
                        alt={`${item.company} logo`}
                        loading="lazy"
                        className="w-10 h-10 rounded-[10px] object-cover border border-[var(--line)]/70 bg-white shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 rounded-[10px] bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center text-[13px] font-semibold tracking-[-0.02em] shrink-0"
                      >
                        {item.monogram}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] truncate">
                        {item.company}
                      </div>
                      <div className="text-[13.5px] font-medium text-[var(--ink)]/85 truncate">
                        {item.role}
                      </div>
                      <div className="text-[12px] text-[var(--mid)] truncate mt-0.5">
                        {item.shortPeriod}
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink)] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <Plus size={15} strokeWidth={1.75} />
                  </span>
                </button>

                {isOpen && (
                  <div id={panelId} className="px-4 pb-5 pt-3 border-t border-[var(--line)]">
                    <div className="flex flex-wrap items-center gap-2 font-vante-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--mid)] mb-3">
                      <span>{item.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.employmentType}</span>
                    </div>
                    <p className="text-[15px] leading-[1.6] text-[var(--mid)]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2 list-none p-0 m-0">
                      {item.contributions.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[var(--ink)]"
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
                    <div className="mt-4 pt-4 border-t border-[var(--line)] flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--line)] px-3 py-1 font-vante-mono text-[11px] text-[var(--mid)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    {item.ctaLabel && item.ctaTo ? (
                      <Link
                        to={item.ctaTo}
                        className="mt-4 inline-flex items-center gap-1.5 min-h-[44px] text-[13px] font-medium text-[var(--ink)] no-underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ) : item.ctaLabel && item.ctaHref ? (
                      <a
                        href={item.ctaHref}
                        target={item.ctaHref.startsWith("#") ? undefined : "_blank"}
                        rel={
                          item.ctaHref.startsWith("#")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="mt-4 inline-flex items-center gap-1.5 min-h-[44px] text-[13px] font-medium text-[var(--ink)] no-underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Education Pill Bar */}
        <div className="mt-3.5 rounded-[16px] bg-[var(--surface)] border border-[var(--line)]/70 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3.5">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              B.Tech in Cyber Security
            </span>
            <span className="text-[14.5px] text-[var(--mid)]">
              Godavari Institute of Engineering &amp; Technology (GIET)
            </span>
          </div>
          <span className="text-[14px] text-[var(--mid)] shrink-0">
            2023 – 2027
          </span>
        </div>
      </div>
    </section>
  );
}
