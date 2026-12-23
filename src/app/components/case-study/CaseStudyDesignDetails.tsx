import type { CaseStudyDesignDetailItem } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyDesignDetailsProps {
  details: CaseStudyDesignDetailItem[];
  accent: string;
}

export function CaseStudyDesignDetails({
  details,
  accent,
}: CaseStudyDesignDetailsProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Details
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Design details
        </h2>

        <div className="border-t border-[#e8e8e8]">
          {details.map((item) => (
            <div
              key={item.number}
              className="py-8 md:py-10 border-b border-[#e8e8e8] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              <div className="lg:col-span-4">
                <span
                  className="text-[11px] uppercase tracking-[0.08em] font-semibold block mb-2"
                  style={{ color: accent }}
                >
                  {item.number}
                </span>
                <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.03em] text-[#313131] mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]">
                  {item.description}
                </p>
              </div>

              <div className="lg:col-span-8 flex justify-start lg:justify-end">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  style={{ maxWidth: item.image.width }}
                  className="w-full h-auto block rounded-[16px] border border-[#e8e8e8] shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
