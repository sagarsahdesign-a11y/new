import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { CaseStudyHeroData } from "../../../data/caseStudies/types";

interface CaseStudyHeroProps {
  hero: CaseStudyHeroData;
}

export function CaseStudyHero({ hero }: CaseStudyHeroProps) {
  return (
    <header className="pt-[88px] md:pt-[104px] pb-14 md:pb-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-full bg-white border border-[#d0d0d0] px-4 py-2 text-[13px] font-medium text-[#313131] no-underline transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313131]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to projects
        </Link>

        <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-3">
              {hero.meta}
            </p>
            <h1 className="text-[40px] md:text-[64px] font-semibold tracking-[-0.04em] leading-[1.02] text-[#313131]">
              {hero.title}
            </h1>
          </div>

          {hero.behanceUrl && (
            <a
              href={hero.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#313131] text-white px-5 py-2.5 text-[14px] font-medium no-underline transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313131]"
            >
              View on Behance
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>

        <dl className="mt-6 pt-5 border-t border-[#e8e8e8] flex flex-wrap gap-x-8 gap-y-3">
          {hero.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-2.5">
              <dt className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                {fact.label}
              </dt>
              <dd className="text-[14px] font-medium text-[#313131]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div
          className={`mt-8 md:mt-10 rounded-[22px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] bg-[#EAEEF8] ${
            hero.coverMaxWidth ? "mx-auto" : ""
          }`}
          style={hero.coverMaxWidth ? { maxWidth: hero.coverMaxWidth } : undefined}
        >
          <img
            src={hero.cover}
            alt={hero.coverAlt}
            width={hero.coverWidth}
            height={hero.coverHeight}
            loading="eager"
            decoding="async"
            className="w-full h-auto block"
          />
        </div>
      </div>
    </header>
  );
}
