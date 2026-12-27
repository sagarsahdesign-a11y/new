import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { SecurityCaseStudy } from "../../../data/securityCaseStudies";

interface IncidentCoverSlotProps {
  src: string;
  alt: string;
  caseId: string;
  category: string;
  eager?: boolean;
  className?: string;
}

export function IncidentCoverSlot({
  src,
  alt,
  caseId,
  category,
  eager = false,
  className = "",
}: IncidentCoverSlotProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-2)] border border-[var(--line)] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-label={alt}
          className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-[var(--surface)] text-[var(--ink)] select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          style={{
            backgroundImage:
              "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-vante-mono text-[11px] uppercase tracking-[0.1em] text-[var(--mid)]">
              {caseId}
            </span>
            <span className="font-vante-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 border border-[var(--line)] bg-[var(--bg)] text-[var(--mid)]">
              {category}
            </span>
          </div>

          <div className="my-auto py-4">
            <div className="w-10 h-[1px] bg-[var(--ink)]/35 mb-3" />
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
              Editorial Cover · 16:10
            </p>
          </div>

          <div className="flex items-center justify-between font-vante-mono text-[10px] uppercase tracking-[0.08em] text-[var(--mid)] pt-3 border-t border-[var(--line)]">
            <span>INCIDENT BRIEF</span>
            <span>PUBLIC DISCLOSURE</span>
          </div>
        </div>
      )}
    </div>
  );
}

interface IncidentCaseStudyCardProps {
  study: SecurityCaseStudy;
  variant?: "featured" | "grid";
}

export function IncidentCaseStudyCard({
  study,
  variant = "grid",
}: IncidentCaseStudyCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Link
      to={`/security/case-studies/${study.slug}`}
      aria-label={`${study.id}: ${study.cardTitle} — Read Case Study`}
      className={`group block rounded-[16px] border border-[var(--line)] bg-[var(--surface)] no-underline text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] overflow-hidden ${
        isFeatured
          ? "grid grid-cols-1 lg:grid-cols-12 items-stretch"
          : "flex flex-col h-full"
      }`}
    >
      <div className={isFeatured ? "lg:col-span-6 p-4 sm:p-5" : "p-4 pb-0"}>
        <IncidentCoverSlot
          src={study.coverImage}
          alt={`${study.cardTitle} editorial cover`}
          caseId={study.id}
          category={study.category}
          className="rounded-[10px]"
        />
      </div>

      <div
        className={`flex flex-col justify-between ${
          isFeatured
            ? "lg:col-span-6 p-6 sm:p-8 lg:py-8 lg:pr-8 lg:pl-3"
            : "p-5 sm:p-6 flex-1"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            <span className="text-[var(--ink)] font-medium">{study.id}</span>
            <span aria-hidden="true">·</span>
            <span>{study.category}</span>
          </div>

          <h3
            className={`font-normal tracking-[-0.03em] leading-[1.18] text-[var(--ink)] mt-3 ${
              isFeatured ? "text-[24px] sm:text-[30px]" : "text-[20px] sm:text-[22px]"
            }`}
          >
            {study.cardTitle}
          </h3>

          <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.6] text-[var(--mid)] max-w-[60ch]">
            {study.description}
          </p>

          {study.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--line)] px-2.5 py-0.5 font-vante-mono text-[10.5px] text-[var(--mid)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-vante-mono text-[11px] text-[var(--mid)]">
            <span>{study.formattedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{study.readingTime}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]">
            <span>Read Case Study</span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
