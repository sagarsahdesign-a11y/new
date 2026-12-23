import type { CaseStudyProcessData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyProcessProps {
  process: CaseStudyProcessData;
  accent: string;
}

export function CaseStudyProcess({ process, accent }: CaseStudyProcessProps) {
  const hasPhases = Boolean(process.phases && process.phases.length > 0);

  return (
    <RevealSection
      className={`py-14 md:py-20 ${hasPhases ? "" : "border-b border-[#e8e8e8]"}`}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {hasPhases && (
          <>
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
              Process
            </span>
            <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
              From research to interface
            </h2>

            {/* Timeline phases */}
            <div className="relative mb-16">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-[28px] left-0 right-0 h-px bg-[#e8e8e8]"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {process.phases!.map((phase, phaseIdx) => (
                  <div
                    key={phase.label}
                    className={phaseIdx === 0 ? "lg:col-span-9" : "lg:col-span-3"}
                  >
                    <p
                      className="text-[11px] uppercase tracking-[0.08em] font-medium mb-5"
                      style={{ color: phaseIdx === 1 ? accent : "#6f6f6f" }}
                    >
                      {phase.label}
                    </p>
                    <div
                      className={`grid grid-cols-1 ${
                        phaseIdx === 0 ? "sm:grid-cols-3" : ""
                      } gap-6 lg:gap-8`}
                    >
                      {phase.steps.map((step) => (
                        <div
                          key={step.number}
                          className="relative pt-4 border-t border-[#e8e8e8] lg:border-t-0"
                        >
                          <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-2">
                            {step.number}
                          </span>
                          <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#313131] mb-2">
                            {step.title}
                          </h3>
                          <p className="text-[15px] leading-[1.6] text-[#5f5f5f]">
                            {step.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Wireframes -> final */}
        {process.comparisons && process.comparisons.length > 0 && (
          <div className={hasPhases ? "pt-12 border-t border-[#e8e8e8]" : ""}>
            <h3 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] text-[#313131] mb-8">
              Wireframes &rarr; final
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {process.comparisons.map((comp) => (
                <div key={comp.title}>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-5">
                    {comp.title}
                  </p>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6 items-end">
                    <figure className="flex flex-col items-center">
                      <img
                        src={comp.wireframe.src}
                        alt={comp.wireframe.alt}
                        width={comp.wireframe.width}
                        height={comp.wireframe.height}
                        loading="lazy"
                        className="w-full max-w-[315px] h-auto block"
                      />
                      <figcaption className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                        Low-fi wireframe
                      </figcaption>
                    </figure>
                    <figure className="flex flex-col items-center">
                      <img
                        src={comp.final.src}
                        alt={comp.final.alt}
                        width={comp.final.width}
                        height={comp.final.height}
                        loading="lazy"
                        className="w-full max-w-[320px] h-auto block"
                      />
                      <figcaption className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                        Final
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All wireframes horizontal scroller */}
        {process.wireframes && process.wireframes.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#e8e8e8]">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h3 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] text-[#313131]">
                All wireframes
              </h3>
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                Scroll &rarr;
              </span>
            </div>
            <div
              tabIndex={0}
              role="region"
              aria-label="All wireframes"
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 pr-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313131] rounded-[12px]"
            >
              {process.wireframes.map((wf) => (
                <figure
                  key={wf.src}
                  className="shrink-0 w-[210px] sm:w-[240px] snap-start flex flex-col items-center"
                >
                  <img
                    src={wf.src}
                    alt={wf.alt}
                    width={wf.width}
                    height={wf.height}
                    loading="lazy"
                    className="w-full max-w-[315px] h-auto block"
                  />
                  {wf.label && (
                    <figcaption className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                      {wf.label}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </RevealSection>
  );
}
