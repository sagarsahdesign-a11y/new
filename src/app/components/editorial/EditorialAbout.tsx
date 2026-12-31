import { ArrowUpRight } from "lucide-react";
import { UIUX_RESUME_URL } from "../../../data/securityPortfolio";
import { EditorialSection, EditorialSectionHeader } from "./EditorialGrid";

const testimonials = [
  {
    quote:
      "Sagar delivered exceptional UI work for ZenTrade. His attention to detail, component-thinking, and delivery speed were unlike any freelancer I've worked with before.",
    name: "Rohan Mehta",
    role: "Co-founder · ZenTrade",
  },
  {
    quote:
      "Working with Sagar on Mountain Brew was seamless. He understood our brand instantly and brought a warmth to the UI that our customers genuinely feel.",
    name: "Priya Nair",
    role: "Brand Director · Mountain Brew",
  },
  {
    quote:
      "Sagar is a rare hybrid — designer and developer. He built our site from scratch and it felt like magic. Fast, precise, and zero back-and-forth.",
    name: "Arjun Sharma",
    role: "Product Lead · AirX",
  },
  {
    quote:
      "His design systems are clean, scalable, and developer-friendly. Sagar doesn't just hand off — he hands off something you can actually build from.",
    name: "Kavitha Iyer",
    role: "Senior Engineer · Startup Studio",
  },
];

export function EditorialAbout() {
  return (
    <>
      <EditorialSection id="about">
        <EditorialSectionHeader
          index="03"
          eyebrow="About"
          title="Designer who codes and thinks in systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 text-[16px] md:text-[18px] leading-[1.65] text-[#52525b] max-w-[60ch]">
            <p>
              I am Sagar Shah, a UI/UX Designer and B.Tech Cyber Security
              undergraduate from Nepal, currently based in India.
            </p>
            <p>
              I care about clear information architecture, restrained visual
              craft, and shipping real interfaces in code — not leaving
              ideas stuck in static mockups.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href={UIUX_RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] text-white px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#313131] transition-colors"
              >
                Download Resume
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/sagar-shah-389980319/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d4d8] bg-white text-[#18181b] px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#f4f4f5] transition-colors"
              >
                LinkedIn
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[16px] border border-[#e4e4e7] bg-white p-6">
            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#71717a] mb-4"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Profile Spec
            </p>
            <dl className="divide-y divide-[#e4e4e7] text-[14px]">
              {[
                { k: "Location", v: "Bengaluru, India" },
                { k: "Education", v: "B.Tech Cyber Security (2027)" },
                { k: "Primary Tools", v: "Figma · React · TypeScript" },
                { k: "Email", v: "sagar.sah.design@gmail.com" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <dt className="text-[#52525b]">{row.k}</dt>
                  <dd
                    className="text-[#18181b] font-medium text-right"
                    style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}
                  >
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </EditorialSection>

      <EditorialSection id="testimonials" noBottomBorder>
        <EditorialSectionHeader
          index="04"
          eyebrow="Endorsements"
          title="What collaborators say."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-[16px] border border-[#e4e4e7] bg-white p-6 md:p-8 flex flex-col justify-between m-0"
            >
              <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#18181b]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-[#e4e4e7]">
                <p className="text-[14px] font-semibold text-[#18181b]">
                  {t.name}
                </p>
                <p
                  className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-[#71717a]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </EditorialSection>
    </>
  );
}
