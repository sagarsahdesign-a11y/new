import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router";
import { researchPublications } from "../../../data/securityPortfolio";
import { EditorialSection, EditorialSectionHeader } from "../editorial/EditorialGrid";

export function SecurityResearchSection() {
  const [preprint, manuscript] = researchPublications;

  return (
    <EditorialSection id="sec-research">
      <EditorialSectionHeader
        index="04"
        eyebrow="Research & Publications"
        title="Exploring security through practical research."
        subtitle="Understanding detection gaps, evaluating security monitoring systems, and developing repeatable approaches to improve defensive security."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 01 — Research Preprint */}
        <article className="rounded-[16px] border border-[#e4e4e7] bg-white p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span
                className="text-[11px] uppercase tracking-[0.08em] text-[#1547DD] font-medium"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {preprint.number} — {preprint.kind}
              </span>
              <span
                className="rounded-full border border-[#e4e4e7] bg-[#f7f7f7] px-3 py-1 text-[11px] text-[#52525b]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {preprint.venue}
              </span>
            </div>

            <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#18181b] leading-[1.3] mb-3">
              {preprint.title}
            </h3>

            <p className="text-[15px] leading-[1.65] text-[#52525b] mb-6">
              {preprint.description}
            </p>

            <div className="rounded-[12px] border border-[#e4e4e7] bg-[#f7f7f7] divide-y divide-[#e4e4e7] mb-5">
              {preprint.metrics?.map((m) => (
                <div
                  key={m.label}
                  className="px-4 py-2.5 flex items-center justify-between gap-4 text-[13px]"
                >
                  <span className="text-[#52525b]">{m.label}</span>
                  <span
                    className="text-[#18181b] font-medium"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <p
              className="text-[11px] text-[#71717a] mb-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {preprint.keywords}
            </p>
            <p
              className="text-[12px] text-[#52525b]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              DOI:{" "}
              <a
                href={preprint.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1547DD] font-medium hover:underline"
              >
                {preprint.doi}
              </a>
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#e4e4e7]">
            <a
              href={preprint.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] text-white px-5 py-2.5 text-[13px] font-medium no-underline hover:bg-[#313131] transition-colors"
            >
              Read Research Paper
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* 02 — Final Year Research Paper (Manuscript) */}
        <article className="rounded-[16px] border border-[#e4e4e7] bg-white p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span
                className="text-[11px] uppercase tracking-[0.08em] text-[#1547DD] font-medium"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {manuscript.number} — {manuscript.kind}
              </span>
              <span
                className="rounded-full border border-[#e4e4e7] bg-[#f7f7f7] px-3 py-1 text-[11px] text-[#52525b]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {manuscript.venue}
              </span>
            </div>

            <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#18181b] leading-[1.3] mb-3">
              {manuscript.title}
            </h3>

            <p className="text-[15px] leading-[1.65] text-[#52525b] mb-5">
              {manuscript.description}
            </p>

            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#71717a] mb-2.5"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Research Contributions
            </p>
            <ul className="space-y-1.5 text-[14px] text-[#52525b] mb-5">
              {manuscript.contributions?.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="text-[#1547DD] mt-0.5">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#71717a] mb-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Experimental Results (Manuscript Baseline Runs)
            </p>
            <div className="rounded-[12px] border border-[#e4e4e7] bg-[#f7f7f7] divide-y divide-[#e4e4e7] mb-5">
              {manuscript.experimentalResults?.map((m) => (
                <div
                  key={m.label}
                  className="px-4 py-2 flex items-center justify-between gap-4 text-[13px]"
                >
                  <span className="text-[#52525b]">{m.label}</span>
                  <span
                    className="text-[#18181b] font-medium"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[13px] font-medium text-[#18181b] mb-1">
              {manuscript.contributionNote}
            </p>
            <p
              className="text-[11px] text-[#71717a]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {manuscript.keywords}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#e4e4e7]">
            <Link
              to="/security/exploit2detect"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d4d8] bg-white text-[#18181b] px-4 py-2 text-[13px] font-medium no-underline hover:bg-[#f4f4f5] transition-colors"
            >
              <FileText size={14} aria-hidden="true" />
              Read Manuscript Overview
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </EditorialSection>
  );
}
