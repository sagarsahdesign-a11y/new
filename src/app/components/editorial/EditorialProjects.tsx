import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../../../data/projects";
import { EditorialSection, EditorialSectionHeader } from "./EditorialGrid";

export function EditorialProjects() {
  return (
    <EditorialSection id="projects">
      <EditorialSectionHeader
        index="01"
        eyebrow="Selected Work"
        title="Featured case studies."
        subtitle="End-to-end product design from research and wireframes to high-fidelity interfaces."
        action={
          <a
            href="https://www.behance.net/shubhamsah6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d4d8] bg-white text-[#18181b] px-5 py-2.5 text-[13px] font-medium no-underline hover:bg-[#f4f4f5] transition-colors"
          >
            View All on Behance
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, idx) => {
          const cardBody = (
            <article className="group rounded-[18px] border border-[#e4e4e7] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#18181b]/30 hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)]">
              <div className="aspect-[16/9] overflow-hidden bg-[#eef2f8] border-b border-[#e4e4e7]">
                <img
                  src={p.image}
                  alt={p.bottomTitle}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] block"
                />
              </div>

              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p
                    className="text-[11px] uppercase tracking-[0.08em] text-[#71717a]"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    0{idx + 1} · {p.bottomCategory}
                  </p>
                  <h3
                    className="mt-1.5 text-[22px] font-semibold tracking-[-0.03em] text-[#18181b]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {p.bottomTitle}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full border border-[#e4e4e7] flex items-center justify-center shrink-0 text-[#18181b] transition-colors duration-200 group-hover:bg-[#18181b] group-hover:text-white group-hover:border-[#18181b]"
                >
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </article>
          );

          const linkClass =
            "block no-underline text-inherit rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1547DD]";

          return p.caseStudy ? (
            <Link
              key={p.id}
              to={p.caseStudy}
              aria-label={`Open ${p.bottomTitle} case study`}
              className={linkClass}
            >
              {cardBody}
            </Link>
          ) : (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${p.bottomTitle} on Behance`}
              className={linkClass}
            >
              {cardBody}
            </a>
          );
        })}
      </div>
    </EditorialSection>
  );
}
