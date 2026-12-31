import { useEffect, useState } from "react";
import { ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { RESUME_URL, UIUX_RESUME_URL } from "../../../data/securityPortfolio";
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

function CompanyAvatar({
  item,
  size = "md",
}: {
  item: ExperienceEntry;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-8 h-8 rounded-[8px]" : "w-9 h-9 rounded-[10px]";
  if (item.logoSrc) {
    return (
      <img
        src={item.logoSrc}
        alt={`${item.company} logo`}
        loading="lazy"
        className={`${dim} object-cover shrink-0 border border-[var(--line)] bg-white`}
      />
    );
  }
  return (
    <span
      className={`${dim} shrink-0 border border-[var(--line)] bg-[var(--surface-2)] inline-flex items-center justify-center font-vante-mono text-[11px] font-semibold text-[var(--ink)]`}
    >
      {item.monogram}
    </span>
  );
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
      className="mt-3 rounded-[18px] bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-8"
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
          className="w-9 h-9 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--mid)] hover:text-[var(--ink)] hover:border-[var(--ink)]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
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
              padding={20}
              borderRadius={12}
              borderColor="transparent"
              backgroundColor="transparent"
              fontSize={16}
              lineHeight={1.65}
              textColor="var(--ink)"
              blurAmount={6}
              triggerMode="inView"
              highlightColor="rgba(160, 160, 160, 0.2)"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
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
              className="mt-6 inline-flex items-center gap-1.5 min-h-[44px] text-[13.5px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity"
            >
              <span>{item.ctaLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ) : item.ctaLabel && item.ctaHref ? (
            <a
              href={item.ctaHref}
              target={item.ctaHref.startsWith("#") ? undefined : "_blank"}
              rel={item.ctaHref.startsWith("#") ? undefined : "noopener noreferrer"}
              className="mt-6 inline-flex items-center gap-1.5 min-h-[44px] text-[13.5px] font-medium text-[var(--ink)] no-underline hover:opacity-75 transition-opacity"
            >
              <span>{item.ctaLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <ul className="space-y-3.5 lg:border-l lg:border-[var(--line)] lg:pl-7">
          {item.contributions.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-[14.5px] sm:text-[15px] leading-[1.6] text-[var(--mid)]"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/50 mt-2.5 shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function BentoExperienceColumn({
  item,
  index,
  isSelected,
  headerPosition,
  onSelect,
}: {
  item: ExperienceEntry;
  index: number;
  isSelected: boolean;
  headerPosition: "top" | "bottom";
  onSelect: () => void;
}) {
  const headerCard = (
    <div className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)] px-4 py-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <CompanyAvatar item={item} />
        <div className="min-w-0">
          <div className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
            {item.company}
          </div>
          <div className="text-[12px] text-[var(--mid)] truncate">
            {item.role}
          </div>
        </div>
      </div>
      <span className="font-vante-mono text-[10px] tracking-[0.06em] uppercase text-[var(--mid)] shrink-0">
        {item.shortPeriod.split("–")[0]?.trim()}
      </span>
    </div>
  );

  const bodyCard = (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={isSelected}
      className={`flex-1 w-full text-left rounded-[16px] bg-[var(--surface)] border transition-colors p-5 sm:p-6 flex flex-col justify-between gap-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${isSelected
          ? "border-[var(--ink)]"
          : "border-[var(--line)] hover:border-[var(--ink)]/40"
        }`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Five minimal status dots matching the reference aesthetic */}
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, dotIdx) => (
            <span
              key={dotIdx}
              className={`w-1.5 h-1.5 rounded-full ${dotIdx <= index + 1 ? "bg-[var(--ink)]" : "bg-[var(--line)]"
                }`}
            />
          ))}
        </span>

        <span
          className={`w-7 h-7 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--mid)] transition-transform duration-200 ${isSelected ? "rotate-45 text-[var(--ink)] border-[var(--ink)]" : ""
            }`}
        >
          <Plus size={13} aria-hidden="true" />
        </span>
      </div>

      <div>
        <p className="text-[15.5px] sm:text-[16.5px] leading-[1.48] tracking-[-0.015em] text-[var(--ink)]">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
          <span>{item.shortPeriod}</span>
          <span>{isSelected ? "Close" : "Details"}</span>
        </div>
      </div>
    </button>
  );

  return (
    <div className="flex flex-col gap-2.5 h-full min-h-[360px] lg:min-h-[420px]">
      {headerPosition === "top" ? (
        <>
          {headerCard}
          {bodyCard}
        </>
      ) : (
        <>
          {bodyCard}
          {headerCard}
        </>
      )}
    </div>
  );
}

export function VanteExperienceSection({
  id = "experience",
  eyebrow = "Experience",
  heading = "Experience.",
  items,
}: VanteExperienceSectionProps) {
  const { pathname } = useLocation();
  const resumeHref = pathname.startsWith("/security") ? RESUME_URL : UIUX_RESUME_URL;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const topThree = items.slice(0, 3);
  const fourth = items[3];
  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  const toggleSelect = (idx: number) => {
    setSelectedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id={id}
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Editorial Header matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-3 items-start mb-10 md:mb-14">
          <div className="flex items-center gap-2 pt-2">
            <span className="w-2 h-2 rounded-full bg-[var(--ink)]" aria-hidden="true" />
            <span className="text-[12.5px] font-medium tracking-[-0.01em] text-[var(--ink)]">
              {eyebrow}
            </span>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[52px] sm:text-[72px] md:text-[88px] lg:text-[104px] font-medium tracking-[-0.045em] leading-[0.94] text-[var(--ink)]">
              {heading}
            </h2>
            <p className="mt-2 font-vante-mono text-[13px] font-medium tracking-[-0.01em] text-[var(--ink)]">
              ©2026
            </p>
          </div>

          <div className="flex items-center lg:justify-end gap-2 pt-2">
            <a
              href="https://www.linkedin.com/in/sagar-kumar-sah/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] px-4 h-[38px] text-[12px] font-medium text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
            >
              <span>View LinkedIn</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Compact Accordion (< md): clean 1-col layout with inline expansion */}
        <div className="md:hidden flex flex-col gap-2.5">
          {/* Compact Mobile Overview + Resume Card */}
          <div className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)] p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-0.5">
                <span className="text-[36px] font-normal tracking-[-0.04em] leading-none text-[var(--ink)]">
                  0{items.length}
                </span>
                <span className="text-[13px] text-[var(--mid)]">/roles</span>
              </div>
              <div className="flex items-center -space-x-2">
                {items.map((item) => (
                  <CompanyAvatar key={item.number} item={item} size="sm" />
                ))}
              </div>
            </div>
            <p className="text-[13.5px] leading-[1.5] text-[var(--mid)]">
              Product design, AI workflows &amp; security — building interfaces that actually work.
            </p>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[44px] rounded-full bg-[var(--ink)] text-[var(--bg)] inline-flex items-center justify-center gap-2 text-[13px] font-medium no-underline"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Experience Items (expands inline directly beneath its card) */}
          {items.map((item, idx) => {
            const isOpen = selectedIndex === idx;
            return (
              <div
                key={item.number}
                className={`rounded-[16px] bg-[var(--surface)] border transition-colors overflow-hidden ${isOpen ? "border-[var(--ink)]" : "border-[var(--line)]"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => toggleSelect(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 flex items-center justify-between gap-3 bg-transparent border-none cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CompanyAvatar item={item} />
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] truncate">
                        {item.company}
                      </div>
                      <div className="text-[12.5px] text-[var(--mid)] truncate">
                        {item.role}
                      </div>
                      <div className="font-vante-mono text-[10px] uppercase tracking-[0.06em] text-[var(--mid)] mt-0.5">
                        {item.shortPeriod}
                      </div>
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--ink)] shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 pt-3 border-t border-[var(--line)] space-y-4">
                    <div className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
                      {item.date} · {item.employmentType}
                    </div>
                    <p className="text-[14.5px] leading-[1.6] text-[var(--ink)]">
                      {item.description}
                    </p>
                    <ul className="space-y-2.5">
                      {item.contributions.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[var(--mid)]"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/50 mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--line)] px-2.5 py-1 font-vante-mono text-[10.5px] text-[var(--mid)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    {item.ctaLabel && item.ctaTo ? (
                      <Link
                        to={item.ctaTo}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-[13px] font-medium text-[var(--ink)] no-underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ) : item.ctaLabel && item.ctaHref ? (
                      <a
                        href={item.ctaHref}
                        target={item.ctaHref.startsWith("#") ? undefined : "_blank"}
                        rel={item.ctaHref.startsWith("#") ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-[13px] font-medium text-[var(--ink)] no-underline"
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

          {/* Mobile Education Card */}
          <div className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)] p-5 flex flex-col gap-1.5">
            <span className="font-vante-mono text-[10px] uppercase tracking-[0.08em] text-[var(--mid)]">
              EDUCATION
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              B.Tech in Cyber Security
            </span>
            <span className="text-[13px] text-[var(--mid)]">
              Godavari Institute of Engineering &amp; Technology (GIET)
            </span>
            <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--mid)] mt-1">
              2023 – 2027
            </span>
          </div>
        </div>

        {/* Desktop 4-Column Fabrica-style Bento Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {/* Column 1: Overview + Company Logos + Download Resume Pill */}
          <div className="rounded-[16px] bg-[var(--surface)] border border-[var(--line)] p-6 flex flex-col justify-between min-h-[360px] lg:min-h-[420px]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-0.5 shrink-0">
                <span className="text-[44px] sm:text-[48px] font-normal tracking-[-0.04em] leading-none text-[var(--ink)]">
                  0{items.length}
                </span>
                <span className="text-[14px] text-[var(--mid)]">/roles</span>
              </div>
              <p className="text-[12.5px] leading-[1.45] text-[var(--mid)] max-w-[180px]">
                Product design, AI workflows &amp; security — building interfaces that actually work.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] mb-3">
                Sagar Shah®
              </p>

              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center -space-x-2">
                  {items.map((item) => (
                    <CompanyAvatar key={item.number} item={item} size="sm" />
                  ))}
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]"
                      />
                    ))}
                  </div>
                  <p className="text-[10.5px] text-[var(--mid)] mt-1">
                    UI/UX &amp; Security
                  </p>
                </div>
              </div>

              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[46px] rounded-full bg-[var(--ink)] text-[var(--bg)] inline-flex items-center justify-center gap-2 text-[13px] font-medium no-underline hover:opacity-85 transition-opacity"
              >
                <span>Download Resume</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columns 2, 3, 4: Alternating Bento Experience Cards */}
          {topThree.map((item, idx) => (
            <BentoExperienceColumn
              key={item.number}
              item={item}
              index={idx}
              isSelected={selectedIndex === idx}
              headerPosition={idx === 1 ? "bottom" : "top"}
              onSelect={() => toggleSelect(idx)}
            />
          ))}
        </div>

        {/* Inline Detail Panel for Row 1 cards (opens right beneath Row 1) */}
        {selectedItem && selectedIndex !== null && selectedIndex < 3 && (
          <div className="hidden md:block mb-3">
            <ExperienceDetailPanel
              item={selectedItem}
              reducedMotion={reducedMotion}
              onClose={() => setSelectedIndex(null)}
            />
          </div>
        )}

        {/* Second Balanced Row (Desktop): 4th Experience (THIRANEX) + Education */}
        <div className="hidden md:grid mt-3 grid-cols-1 lg:grid-cols-4 gap-3">
          {fourth && (
            <button
              type="button"
              onClick={() => toggleSelect(3)}
              aria-expanded={selectedIndex === 3}
              className={`lg:col-span-2 text-left rounded-[16px] bg-[var(--surface)] border transition-colors p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] ${selectedIndex === 3
                  ? "border-[var(--ink)]"
                  : "border-[var(--line)] hover:border-[var(--ink)]/40"
                }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <CompanyAvatar item={fourth} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {fourth.company}
                    </span>
                    <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--mid)]">
                      · {fourth.shortPeriod}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[var(--mid)] mt-0.5">
                    {fourth.role}
                  </p>
                </div>
              </div>

              <span
                className={`w-8 h-8 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-[var(--mid)] shrink-0 transition-transform duration-200 ${selectedIndex === 3
                    ? "rotate-45 text-[var(--ink)] border-[var(--ink)]"
                    : ""
                  }`}
              >
                <Plus size={14} aria-hidden="true" />
              </span>
            </button>
          )}

          <div className="lg:col-span-2 rounded-[16px] bg-[var(--surface)] border border-[var(--line)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)] block mb-1">
                EDUCATION
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] block">
                B.Tech in Cyber Security
              </span>
              <span className="text-[13.5px] text-[var(--mid)]">
                Godavari Institute of Engineering &amp; Technology (GIET)
              </span>
            </div>
            <span className="font-vante-mono text-[11px] uppercase tracking-[0.06em] text-[var(--mid)] shrink-0">
              2023 – 2027
            </span>
          </div>
        </div>

        {/* Inline Detail Panel for Row 2 card (THIRANEX) */}
        {selectedItem && selectedIndex === 3 && (
          <div className="hidden md:block">
            <ExperienceDetailPanel
              item={selectedItem}
              reducedMotion={reducedMotion}
              onClose={() => setSelectedIndex(null)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
