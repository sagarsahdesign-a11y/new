import type { CaseStudyPersonaData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyPersonaProps {
  persona: CaseStudyPersonaData;
  accent: string;
}

export function CaseStudyPersona({ persona, accent }: CaseStudyPersonaProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Persona
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          Designing for {persona.name}
        </h2>

        <div className="bg-white rounded-[22px] p-6 md:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-[20px] font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {persona.initials}
              </div>
              <div>
                <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#313131]">
                  {persona.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#5f5f5f]">
                  {persona.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-2">
                  A day in his life
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]">
                  {persona.dayInLife}
                </p>
              </div>
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-2">
                  Pain points
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]">
                  {persona.painPoints}
                </p>
              </div>
            </div>
          </div>

          <blockquote className="mt-10 pt-8 border-t border-[#e8e8e8] text-[22px] md:text-[32px] font-semibold tracking-[-0.03em] leading-[1.25] text-[#313131] max-w-[36ch]">
            &ldquo;{persona.quote}&rdquo;
          </blockquote>
        </div>
      </div>
    </RevealSection>
  );
}
