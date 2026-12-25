import { EditorialSection, EditorialSectionHeader } from "./EditorialGrid";

const experiences = [
  {
    index: "01",
    role: "Design & Content Partner",
    company: "UX Pilot AI",
    period: "May 2026 – Present",
    type: "Remote",
    summary:
      "Collaborated on AI-assisted product design workflows, provided usability insights, and created educational content around AI and product design.",
  },
  {
    index: "02",
    role: "Freelance UI/UX Designer",
    company: "Independent Studio",
    period: "2024 – Present",
    type: "Client & Concept",
    summary:
      "Designed end-to-end mobile apps, trading platforms, and SaaS web dashboards from user research and IA to production React builds.",
  },
  {
    index: "03",
    role: "B.Tech in Cyber Security",
    company: "GIET · JNTUK",
    period: "2023 – 2027",
    type: "Undergraduate",
    summary:
      "Combining human-centered design with security engineering, detection validation, and full-stack development.",
  },
];

const capabilities = [
  {
    title: "Product & UX Design",
    items: ["User Research", "Information Architecture", "User Flows", "Wireframing", "Usability Testing"],
  },
  {
    title: "Design Systems & UI",
    items: ["Figma Component Libraries", "Design Tokens", "Responsive Grids", "Dark & Light Modes", "Micro-interactions"],
  },
  {
    title: "Frontend & Prototyping",
    items: ["React & TypeScript", "Tailwind CSS", "Motion / Animation", "Interactive Prototypes", "Production Handoff"],
  },
];

export function EditorialExperience() {
  return (
    <EditorialSection id="experience">
      <EditorialSectionHeader
        index="02"
        eyebrow="Experience & Capabilities"
        title="Where design meets execution."
        subtitle="Structured process, clean systems, and production-ready implementation."
      />

      {/* Swiss editorial table */}
      <div className="border-t border-[#e4e4e7] mb-14">
        {experiences.map((exp) => (
          <div
            key={exp.index}
            className="py-6 md:py-8 border-b border-[#e4e4e7] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            <span
              className="md:col-span-1 text-[11px] uppercase tracking-[0.08em] text-[#1547DD] font-medium pt-1"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {exp.index}
            </span>
            <div className="md:col-span-4">
              <h3 className="text-[18px] md:text-[20px] font-semibold tracking-[-0.02em] text-[#18181b]">
                {exp.role}
              </h3>
              <p className="mt-1 text-[14px] text-[#52525b]">{exp.company}</p>
            </div>
            <div className="md:col-span-5">
              <p className="text-[15px] leading-[1.6] text-[#52525b]">
                {exp.summary}
              </p>
            </div>
            <div className="md:col-span-2 md:text-right">
              <p
                className="text-[12px] text-[#18181b]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {exp.period}
              </p>
              <p
                className="mt-1 text-[11px] uppercase tracking-[0.06em] text-[#71717a]"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {exp.type}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3-col capabilities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((cap) => (
          <div
            key={cap.title}
            className="rounded-[16px] border border-[#e4e4e7] bg-white p-6"
          >
            <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#18181b] mb-4">
              {cap.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cap.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#e4e4e7] bg-[#f7f7f7] px-3 py-1 text-[12px] font-medium text-[#313131]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </EditorialSection>
  );
}
