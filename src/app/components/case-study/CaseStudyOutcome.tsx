import type { CaseStudyOutcomeData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyOutcomeProps {
  outcome: CaseStudyOutcomeData;
  accent: string;
}

export function CaseStudyOutcome({ outcome, accent }: CaseStudyOutcomeProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className={outcome.nextSteps.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}>
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
              {outcome.nextSteps.length > 0 ? "Outcome & next steps" : "Confidentiality"}
            </span>
            <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-4">
              {outcome.nextSteps.length > 0 ? "What this solves & what comes next" : "Client NDA"}
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]">
              {outcome.summary}
            </p>
          </div>

          {outcome.nextSteps.length > 0 && (
            <div className="lg:col-span-7">
              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
                Next steps
              </h3>
              <ul className="border-t border-[#e8e8e8]">
                {outcome.nextSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="py-4 border-b border-[#e8e8e8] flex items-baseline gap-4 text-[16px] md:text-[17px] text-[#313131]"
                  >
                    <span
                      className="text-[11px] uppercase tracking-[0.08em] shrink-0 font-semibold"
                      style={{ color: accent }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
