import type { CaseStudyFinalScreensData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyFinalScreensProps {
  finalScreens: CaseStudyFinalScreensData;
}

export function CaseStudyFinalScreens({
  finalScreens,
}: CaseStudyFinalScreensProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Final screens
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-12">
          Final screens
        </h2>

        <div className="flex flex-col gap-14">
          {finalScreens.groups.map((group, idx) => {
            const desktopGridClass =
              group.desktopCols === 2
                ? "min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:gap-10 min-[900px]:max-w-[720px]"
                : "min-[900px]:grid min-[900px]:grid-cols-4 min-[900px]:gap-8";

            return (
              <div
                key={group.title}
                className={idx > 0 ? "pt-12 border-t border-[#e8e8e8]" : ""}
              >
                <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.03em] text-[#313131] mb-2">
                  {group.title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#5f5f5f] mb-8 max-w-[65ch]">
                  {group.description}
                </p>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label={group.title}
                  className={`flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 pr-10 ${desktopGridClass} min-[900px]:overflow-visible min-[900px]:pb-0 min-[900px]:pr-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313131] rounded-[12px]`}
                >
                  {group.screens.map((s) => (
                    <figure
                      key={s.src}
                      className="shrink-0 w-[215px] snap-start min-[900px]:w-full flex flex-col items-center"
                    >
                      <img
                        src={s.src}
                        alt={s.alt}
                        width={s.width}
                        height={s.height}
                        loading="lazy"
                        className="w-full max-w-[300px] h-auto block drop-shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                      />
                      {s.label && (
                        <figcaption className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                          {s.label}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
