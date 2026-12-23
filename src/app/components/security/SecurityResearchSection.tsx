import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router";
import { researchPublications } from "../../../data/securityPortfolio";

export function SecurityResearchSection() {
  const [preprint, manuscript] = researchPublications;

  return (
    <section id="sec-research" className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Research &amp; Publications
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-3">
          Exploring security through practical research.
        </h2>
        <p className="text-[16px] leading-[1.65] text-[#5f5f5f] max-w-[65ch] mb-10">
          My research focuses on understanding detection gaps, evaluating security
          monitoring systems, and developing repeatable approaches to improve
          defensive security.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 01 — Research Preprint */}
          <article className="rounded-[22px] border border-[#e8e8e8] bg-white p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#fe6301] font-semibold">
                  {preprint.number} — {preprint.kind}
                </span>
                <span className="rounded-full border border-[#e8e8e8] bg-[#f7f7f7] px-3 py-1 text-[11px] font-medium text-[#6f6f6f]">
                  {preprint.venue}
                </span>
              </div>

              <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#313131] leading-[1.3] mb-3">
                {preprint.title}
              </h3>

              <p className="text-[15px] leading-[1.65] text-[#5f5f5f] mb-6">
                {preprint.description}
              </p>

              <div className="rounded-[16px] border border-[#e8e8e8] bg-[#f7f7f7] divide-y divide-[#e8e8e8] mb-5">
                {preprint.metrics?.map((m) => (
                  <div
                    key={m.label}
                    className="px-4 py-2.5 flex items-center justify-between gap-4 text-[13px]"
                  >
                    <span className="text-[#5f5f5f]">{m.label}</span>
                    <span className="text-[#313131] font-semibold">{m.value}</span>
                  </div>
                ))}
              </div>

              <p className="text-[12px] text-[#6f6f6f] mb-2">{preprint.keywords}</p>
              <p className="text-[12px] text-[#5f5f5f]">
                DOI:{" "}
                <a
                  href={preprint.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#fe6301] font-medium hover:underline"
                >
                  {preprint.doi}
                </a>
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#e8e8e8]">
              <a
                href={preprint.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#313131] text-white px-5 py-2.5 text-[13px] font-medium no-underline hover:opacity-90 transition-opacity"
              >
                Read Research Paper
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 02 — Final Year Research Paper (Manuscript) */}
          <article className="rounded-[22px] border border-[#e8e8e8] bg-white p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#fe6301] font-semibold">
                  {manuscript.number} — {manuscript.kind}
                </span>
                <span className="rounded-full border border-[#e8e8e8] bg-[#f7f7f7] px-3 py-1 text-[11px] font-medium text-[#6f6f6f]">
                  {manuscript.venue}
                </span>
              </div>

              <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#313131] leading-[1.3] mb-3">
                {manuscript.title}
              </h3>

              <p className="text-[15px] leading-[1.65] text-[#5f5f5f] mb-5">
                {manuscript.description}
              </p>

              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-2.5">
                Research Contributions
              </p>
              <ul className="space-y-1.5 text-[14px] text-[#5f5f5f] mb-5">
                {manuscript.contributions?.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="text-[#fe6301] mt-0.5">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-2">
                Experimental Results (Manuscript Baseline Runs)
              </p>
              <div className="rounded-[16px] border border-[#e8e8e8] bg-[#f7f7f7] divide-y divide-[#e8e8e8] mb-5">
                {manuscript.experimentalResults?.map((m) => (
                  <div
                    key={m.label}
                    className="px-4 py-2 flex items-center justify-between gap-4 text-[13px]"
                  >
                    <span className="text-[#5f5f5f]">{m.label}</span>
                    <span className="text-[#313131] font-semibold">{m.value}</span>
                  </div>
                ))}
              </div>

              <p className="text-[13px] font-medium text-[#313131] mb-1">
                {manuscript.contributionNote}
              </p>
              <p className="text-[12px] text-[#6f6f6f]">{manuscript.keywords}</p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#e8e8e8]">
              <Link
                to="/security/exploit2detect"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d0d0] bg-white text-[#313131] px-4 py-2 text-[13px] font-medium no-underline hover:bg-[#f0f0f0] transition-colors"
              >
                <FileText size={14} aria-hidden="true" />
                Read Manuscript Overview
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
