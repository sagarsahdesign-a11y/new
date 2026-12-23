import type { CaseStudyFlowsData, CaseStudyFlowGroup } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyFlowsProps {
  flows: CaseStudyFlowsData;
}

function FlowRow({
  group,
  desktopColsClass,
  mobileWidthClass,
  withTopBorder,
}: {
  group: CaseStudyFlowGroup;
  desktopColsClass: string;
  mobileWidthClass: string;
  withTopBorder: boolean;
}) {
  return (
    <div className={withTopBorder ? "pt-12 border-t border-[#e8e8e8]" : ""}>
      <h3 className="text-[20px] md:text-[24px] font-semibold tracking-[-0.03em] text-[#313131] mb-2">
        {group.title}
      </h3>
      <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#5f5f5f] mb-8 max-w-[65ch]">
        {group.intro}
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-label={group.title}
        className={`flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 pr-10 ${desktopColsClass} min-[900px]:overflow-visible min-[900px]:pb-0 min-[900px]:pr-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313131] rounded-[12px]`}
      >
        {group.screens.map((s) => (
          <figure
            key={s.num}
            className={`shrink-0 ${mobileWidthClass} snap-start min-[900px]:w-full flex flex-col items-center`}
          >
            <img
              src={s.src}
              alt={s.alt}
              width={s.width}
              height={s.height}
              loading="lazy"
              className="w-full max-w-[320px] h-auto block"
            />
            <figcaption className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
              {s.num}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyFlows({ flows }: CaseStudyFlowsProps) {
  const groups = [
    flows.onboarding
      ? {
          key: "onboarding",
          group: flows.onboarding,
          desktopColsClass: "min-[900px]:grid min-[900px]:grid-cols-6",
          mobileWidthClass: "w-[210px]",
        }
      : null,
    flows.signupVerify
      ? {
          key: "signupVerify",
          group: flows.signupVerify,
          desktopColsClass: "min-[900px]:grid min-[900px]:grid-cols-5",
          mobileWidthClass: "w-[210px]",
        }
      : null,
    flows.helpAlerts
      ? {
          key: "helpAlerts",
          group: flows.helpAlerts,
          desktopColsClass:
            "min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-10",
          mobileWidthClass: "w-[240px]",
        }
      : null,
  ].filter(Boolean) as {
    key: string;
    group: CaseStudyFlowGroup;
    desktopColsClass: string;
    mobileWidthClass: string;
  }[];

  if (groups.length === 0) return null;

  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Flows
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-12">
          Core user journeys
        </h2>

        <div className="flex flex-col gap-14">
          {groups.map((item, idx) => (
            <FlowRow
              key={item.key}
              group={item.group}
              desktopColsClass={item.desktopColsClass}
              mobileWidthClass={item.mobileWidthClass}
              withTopBorder={idx > 0}
            />
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
