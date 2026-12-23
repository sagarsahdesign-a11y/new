import type { CaseStudyProblemRow } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyProblemsProps {
  problems: CaseStudyProblemRow[];
  accent: string;
}

export function CaseStudyProblems({ problems, accent }: CaseStudyProblemsProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Problem &amp; response
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          The problem &rarr; what I designed
        </h2>

        <div className="border-t border-[#e8e8e8]">
          {problems.map((row) => (
            <div
              key={row.number}
              className="py-6 md:py-8 border-b border-[#e8e8e8] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <span
                className="md:col-span-1 text-[11px] uppercase tracking-[0.08em] font-semibold pt-1"
                style={{ color: accent }}
              >
                {row.number}
              </span>
              <div className="md:col-span-5">
                <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#313131] max-w-[65ch]">
                  <strong className="font-semibold">{row.problemTitle}</strong>{" "}
                  <span className="text-[#5f5f5f]">{row.problemBody}</span>
                </p>
              </div>
              <div className="md:col-span-6">
                <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]">
                  {row.response}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
