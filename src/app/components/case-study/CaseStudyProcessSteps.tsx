import type { CaseStudyProcessStep } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyProcessStepsProps {
  steps: CaseStudyProcessStep[];
  accent: string;
}

export function CaseStudyProcessSteps({
  steps,
  accent,
}: CaseStudyProcessStepsProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Process
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Process
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-[22px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8]"
            >
              <span
                className="text-[11px] uppercase tracking-[0.08em] font-semibold block mb-2"
                style={{ color: accent }}
              >
                {step.number}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#313131] mb-2">
                {step.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#5f5f5f]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
