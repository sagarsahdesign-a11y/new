import type { CaseStudyPersonaProfile } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyPersonasProps {
  personas: CaseStudyPersonaProfile[];
  accent: string;
}

export function CaseStudyPersonas({ personas, accent }: CaseStudyPersonasProps) {
  const gridColsClass =
    personas.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          User personas
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          User personas
        </h2>

        <div className={`grid grid-cols-1 ${gridColsClass} gap-6`}>
          {personas.map((p) => {
            const sections =
              p.sections ??
              [
                p.background
                  ? { heading: "Background", items: p.background }
                  : null,
                p.goals ? { heading: "Goals", items: p.goals } : null,
                p.needs ? { heading: "Needs", items: p.needs } : null,
              ].filter(
                (s): s is { heading: string; items: string[] } => s !== null
              );

            return (
              <div
                key={p.name}
                className="bg-white rounded-[22px] p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8] flex flex-col gap-6"
              >
                <div className="flex items-center gap-4 pb-5 border-b border-[#e8e8e8]">
                  <div
                    aria-hidden="true"
                    className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-[18px] font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {p.initials}
                  </div>
                  <div>
                    <h3 className="text-[20px] md:text-[22px] font-semibold tracking-[-0.03em] text-[#313131]">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5f5f5f]">
                      {p.subtitle}
                    </p>
                  </div>
                </div>

                {sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-2.5">
                      {sec.heading}
                    </h4>
                    <ul className="space-y-1.5 text-[15px] leading-[1.6] text-[#5f5f5f] max-w-[65ch]">
                      {sec.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
