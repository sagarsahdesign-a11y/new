import type { CaseStudyOverviewData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyOverviewProps {
  overview: CaseStudyOverviewData;
}

export function CaseStudyOverview({ overview }: CaseStudyOverviewProps) {
  const hasRole = Boolean(overview.myRole && overview.myRole.length > 0);

  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className={`${hasRole ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col gap-5`}>
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
              Overview
            </span>
            <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131]">
              Overview
            </h2>
            {overview.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-[16px] md:text-[18px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]"
              >
                {para}
              </p>
            ))}
            {overview.labeledParagraphs &&
              overview.labeledParagraphs.map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                    {item.label}
                  </h3>
                  <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]">
                    {item.text}
                  </p>
                </div>
              ))}
          </div>

          {hasRole && (
            <div className="lg:col-span-5">
              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
                My role
              </h3>
              <div className="flex flex-wrap gap-2">
                {overview.myRole!.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-white border border-[#e8e8e8] px-3.5 py-1.5 text-[13px] font-medium text-[#313131]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
