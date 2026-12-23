import type { CaseStudyPrioritizationData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyMatrixProps {
  prioritization: CaseStudyPrioritizationData;
}

export function CaseStudyMatrix({ prioritization }: CaseStudyMatrixProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Prioritization
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Eisenhower matrix
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {prioritization.quadrants.map((q) => (
            <div
              key={`${q.urgency}-${q.importance}`}
              className="bg-white rounded-[22px] p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8]"
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                  {q.urgency}
                </span>
                <span aria-hidden="true" className="text-[11px] text-[#6f6f6f]">
                  /
                </span>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                  {q.importance}
                </span>
              </div>
              <ul className="space-y-2 text-[16px] md:text-[17px] text-[#313131]">
                {q.items.map((item) => (
                  <li key={item} className="leading-[1.45]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
