import type { CaseStudyResearchData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyResearchProps {
  research: CaseStudyResearchData;
}

export function CaseStudyResearch({ research }: CaseStudyResearchProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Research
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          What traders prioritized
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {research.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-[22px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
            >
              <p className="text-[36px] md:text-[44px] font-semibold tracking-[-0.04em] leading-none text-[#313131] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-3 text-[14px] leading-[1.45] text-[#5f5f5f]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[13px] md:text-[14px] italic text-[#5f5f5f] max-w-[65ch]">
          {research.disclaimer}
        </p>

        <div className="mt-12 pt-10 border-t border-[#e8e8e8] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.03em] text-[#313131]">
              Key findings
            </h3>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {research.findings.map((finding, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]"
              >
                {finding}
              </p>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
