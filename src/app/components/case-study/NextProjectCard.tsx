import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../../../data/projects";
import { RevealSection } from "./RevealSection";

interface NextProjectCardProps {
  currentSlug: string;
}

export function NextProjectCard({ currentSlug }: NextProjectCardProps) {
  if (projects.length === 0) return null;

  const currentIdx = projects.findIndex((p) => p.id === currentSlug);
  const nextProject = projects[(currentIdx + 1) % projects.length];
  if (!nextProject) return null;

  const cardContent = (
    <div className="group bg-white rounded-[22px] p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#e8e8e8] flex items-center justify-between gap-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="min-w-0">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-2">
          Next project
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131]">
          {nextProject.bottomTitle}
        </h2>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5f5f5f]">
          {nextProject.caseStudy ? "Open case study" : "View on Behance"}
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>

      <div className="flex items-center gap-5 shrink-0">
        <div className="hidden sm:block w-[168px] h-[104px] rounded-[14px] overflow-hidden bg-[#f0f0f0] shrink-0">
          <img
            src={nextProject.image}
            alt={nextProject.bottomTitle}
            width={336}
            height={208}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <span
          aria-hidden="true"
          className="w-11 h-11 rounded-full bg-[#313131] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </div>
  );

  const linkClassName =
    "block no-underline text-inherit rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313131]";

  return (
    <RevealSection className="py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {nextProject.caseStudy ? (
          <Link
            to={nextProject.caseStudy}
            aria-label={`Next project: ${nextProject.bottomTitle}`}
            className={linkClassName}
          >
            {cardContent}
          </Link>
        ) : (
          <a
            href={nextProject.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Next project: ${nextProject.bottomTitle} — View on Behance`}
            className={linkClassName}
          >
            {cardContent}
          </a>
        )}
      </div>
    </RevealSection>
  );
}
