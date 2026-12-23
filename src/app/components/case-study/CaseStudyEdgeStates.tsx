import type { CaseStudyEdgeStatesData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyEdgeStatesProps {
  edgeStates: CaseStudyEdgeStatesData;
}

export function CaseStudyEdgeStates({ edgeStates }: CaseStudyEdgeStatesProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4">
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
              Edge states
            </span>
            <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-4">
              Clear recovery states
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]">
              {edgeStates.intro}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Edge state screens"
            className="lg:col-span-8 flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 pr-10 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0 min-[900px]:pr-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313131] rounded-[12px]"
          >
            {edgeStates.screens.map((s) => (
              <figure
                key={s.src}
                className="shrink-0 w-[240px] snap-start min-[900px]:w-full flex justify-center"
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  loading="lazy"
                  className="w-full max-w-[320px] h-auto block"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
