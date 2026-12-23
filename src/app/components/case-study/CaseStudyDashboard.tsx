import type { CaseStudyDashboardData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyDashboardProps {
  dashboard: CaseStudyDashboardData;
}

export function CaseStudyDashboard({ dashboard }: CaseStudyDashboardProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Interface
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-8">
          The dashboard
        </h2>

        <div className="rounded-[22px] overflow-hidden border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <img
            src={dashboard.image.src}
            alt={dashboard.image.alt}
            width={dashboard.image.width}
            height={dashboard.image.height}
            loading="lazy"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </RevealSection>
  );
}
