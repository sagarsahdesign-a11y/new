import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { securityCaseStudies } from "../../../data/securityCaseStudies";
import { IncidentCaseStudyCard } from "./IncidentCaseStudyCard";

export function RealWorldIncidentSection() {
  if (securityCaseStudies.length === 0) return null;

  const visibleStudies = securityCaseStudies.slice(0, 3);
  const showViewAll = securityCaseStudies.length > 3;

  return (
    <section
      id="sec-incidents"
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              SECURITY RESEARCH / CASE STUDIES
            </p>
            <h2 className="text-[32px] md:text-[42px] font-normal tracking-[-0.04em] leading-[1.08] text-[var(--ink)]">
              Real-World Incident Analysis
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-[var(--mid)] max-w-[65ch]">
              I break down publicly reported cybersecurity incidents to understand
              how they happened, what security controls could have helped, and
              how defenders can detect and prevent similar threats.
            </p>
          </div>

          {showViewAll && (
            <Link
              to="/security/case-studies"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] px-5 min-h-[40px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors shrink-0 self-start sm:self-end"
            >
              <span>VIEW ALL CASE STUDIES</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}
        </div>

        {visibleStudies.length === 1 ? (
          <IncidentCaseStudyCard study={visibleStudies[0]} variant="featured" />
        ) : (
          <div
            className={`grid grid-cols-1 gap-6 items-stretch ${
              visibleStudies.length === 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {visibleStudies.map((study) => (
              <IncidentCaseStudyCard key={study.slug} study={study} variant="grid" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
