import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { CaseStudyUserFlowData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyUserFlowProps {
  userFlow: CaseStudyUserFlowData;
  accent: string;
}

export function CaseStudyUserFlow({
  userFlow,
  accent,
}: CaseStudyUserFlowProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Flow
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          User flow
        </h2>

        <ol className="flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-3">
          {userFlow.steps.map((step, idx) => (
            <Fragment key={step}>
              <li className="bg-white rounded-[16px] border border-[#e8e8e8] px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center gap-2.5">
                <span
                  className="text-[11px] uppercase tracking-[0.08em] font-semibold shrink-0"
                  style={{ color: accent }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] md:text-[15px] font-medium text-[#313131]">
                  {step}
                </span>
              </li>

              {idx < userFlow.steps.length - 1 && (
                <li
                  aria-hidden="true"
                  className="flex items-center justify-center text-[#6f6f6f]"
                >
                  <ArrowRight size={16} className="hidden md:block" />
                  <ArrowDown size={16} className="md:hidden" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>

        {userFlow.note && (
          <p className="mt-6 text-[14px] md:text-[15px] text-[#5f5f5f] max-w-[65ch]">
            {userFlow.note}
          </p>
        )}
      </div>
    </RevealSection>
  );
}
