import type { CaseStudyImageItem } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyMockupsProps {
  mockups: CaseStudyImageItem[];
}

export function CaseStudyMockups({ mockups }: CaseStudyMockupsProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Mockups
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Mockups
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockups.map((item) => (
            <div
              key={item.src}
              className="bg-white rounded-[22px] p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8] flex items-center justify-center"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="w-full h-auto object-contain block"
              />
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
