import type { CaseStudyIAGroup } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyIAProps {
  groups: CaseStudyIAGroup[];
}

export function CaseStudyIA({ groups }: CaseStudyIAProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Structure
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Information architecture
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((group) => (
            <div
              key={group.title}
              className="bg-white rounded-[22px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8]"
            >
              <h3 className="text-[18px] md:text-[20px] font-semibold tracking-[-0.03em] text-[#313131] mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-[#f7f7f7] border border-[#e8e8e8] px-3 py-1 text-[13px] font-medium text-[#313131]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
