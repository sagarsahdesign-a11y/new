import { useEffect, useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { Link } from "react-router";
import {
  RESUME_URL,
  exploit2Detect,
  researchPublications,
  securityAbout,
  securityCertifications,
  securityEducation,
  securityExperience,
  securityProjects,
  technicalSkills,
} from "../../data/securityPortfolio";
import { Exploit2DetectArchitecture } from "../components/security/Exploit2DetectArchitecture";
import { VanteScrollHero, type VanteCardItem } from "../components/vante/VanteScrollHero";
import { VanteMenuOverlay } from "../components/vante/VanteMenuOverlay";
import { StackedProjectDeck, type StackProjectItem } from "../components/vante/StackedProjectDeck";
import { VanteAboutSection } from "../components/vante/VanteAboutSection";
import { VanteExperienceSection, type ExperienceEntry } from "../components/vante/VanteExperienceSection";
import { RealWorldIncidentSection } from "../components/security/RealWorldIncidentSection";
import { PERSON_SCHEMA, usePageSeo } from "../hooks/usePageSeo";

const secExperienceEntries: ExperienceEntry[] = [
  {
    number: "01",
    monogram: "RS",
    logoSrc: "/logos/rash-studio.png",
    company: "RASH Studio",
    role: "Founder & Product Designer",
    shortPeriod: "Dec 2026 – Present",
    date: "December 2026 – Present",
    employmentType: "Independent Studio",
    description:
      "Started RASH Studio with my brother, bringing product design and development together to build websites and digital products.",
    contributions: [
      "Lead product design, visual direction and user experience.",
      "Translate client requirements into user flows, prototypes and interfaces.",
      "Work closely with my brother on frontend implementation and design quality.",
    ],
    skills: ["Product Design", "Art Direction", "Figma", "Web Design", "Collaboration"],
    ctaLabel: "Visit Studio",
    ctaHref: "https://rashstudio.in/",
  },
  {
    number: "02",
    monogram: "UX",
    logoSrc: "/logos/ux-pilot.png",
    company: "UX Pilot AI",
    role: "Design & Content Partner",
    shortPeriod: "May 2026 – Present",
    date: "May 2026 – Present",
    employmentType: "Paid Collaboration / Remote",
    description:
      "Partnering with UX Pilot AI to explore AI-assisted design workflows, test product features and share practical insights with the design community.",
    contributions: [
      "Tested AI-powered design features and shared usability feedback.",
      "Created sponsored educational content around real design workflows.",
      "Shared practical design experiments with my LinkedIn community of over 11,000 followers.",
    ],
    skills: ["AI-Assisted Design", "Product Feedback", "Usability", "Content Design"],
    ctaLabel: "View Collaboration",
    ctaHref: "https://lnkd.in/p/drXtD2an",
  },
  {
    number: "03",
    monogram: "FR",
    logoSrc: "/logos/freelance.png",
    company: "Freelance",
    role: "Product Designer",
    shortPeriod: "Jan 2024 – Present",
    date: "January 2024 – Present",
    employmentType: "Self-employed / Remote",
    description:
      "Delivered five paid projects for four clients, designing web and mobile experiences from early concepts through implementation.",
    contributions: [
      "Worked directly with clients to understand requirements and define user flows.",
      "Designed responsive interfaces, interactive prototypes and reusable components.",
      "Collaborated with developers and built selected interfaces using HTML, CSS, JavaScript and Framer.",
    ],
    skills: [
      "Product Design",
      "UX Research",
      "Figma",
      "Prototyping",
      "Design Systems",
      "Frontend Development",
    ],
    ctaLabel: "Explore UI/UX Work",
    ctaTo: "/",
  },
  {
    number: "04",
    monogram: "TX",
    logoSrc: "/logos/thiranex.png",
    company: "THIRANEX",
    role: "Cyber Security Intern",
    shortPeriod: "Jun 2026 – Jul 2026",
    date: "June 2026 – July 2026",
    employmentType: "Internship",
    description:
      "Built security tooling and hardened authentication workflows during my internship, an experience that directly shapes how I design for user privacy, trust, and secure product experiences.",
    contributions: [
      "Developed a password strength analysis tool and vulnerability assessment application.",
      "Developed a phishing email detection model using Scikit-learn.",
      "Implemented secure authentication with password hashing and session management.",
    ],
    skills: ["Password Security", "Vulnerability Assessment", "Session Auth", "User Trust"],
    ctaLabel: "Explore Security Projects",
    ctaHref: "#sec-projects",
  },
];

const securityStackItems: StackProjectItem[] = [
  {
    id: "exploit2detect",
    number: "01",
    title: exploit2Detect.title,
    category: "FINAL YEAR PROJECT · 2026",
    image: exploit2Detect.cover,
    to: "/security/exploit2detect",
  },
  ...securityProjects.map((p, idx) => ({
    id: p.number,
    number: `0${idx + 2}`,
    title: p.title,
    category: p.stack,
    image: p.cover,
    href: p.liveUrl ?? p.repoUrl,
  })),
];

const securityRibbonItems: VanteCardItem[] = [
  {
    title: exploit2Detect.title,
    src: exploit2Detect.cover,
    kind: "image",
    to: "/security/exploit2detect",
  },
  ...securityProjects.map((p) => ({
    title: p.title,
    src: p.cover,
    kind: "image" as const,
    href: p.liveUrl ?? p.repoUrl,
  })),
  {
    title: "SessionTrace (Coming Soon)",
    src: "/ribbon/sessiontrace.jpg",
    kind: "image",
  },
];

const securityAccordionItems = [
  ...technicalSkills.map((g) => ({
    title: g.category,
    detail: g.items.join(" · "),
  })),
  ...securityExperience.map((e) => ({
    title: `${e.role} at ${e.org} (${e.period})`,
    detail: e.bullets.join(" "),
  })),
  {
    title: `${securityEducation.degree} in ${securityEducation.field} (${securityEducation.period})`,
    detail: `${securityEducation.institution}, ${securityEducation.location}. Coursework: ${securityEducation.coursework.join(", ")}.`,
  },
  {
    title: "Certifications & Job Simulations",
    detail: securityCertifications
      .map((c) => `${c.name} (${c.issuer}, ${c.date})`)
      .join(" · "),
  },
];

export default function SecurityPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  usePageSeo({
    title: "Sagar Shah | Cybersecurity & Detection Engineering",
    description:
      "Cybersecurity analyst and detection engineering portfolio by Sagar Shah featuring Wazuh SIEM validation, Exploit2Detect, ShieldUX, and real-world incident analysis.",
    canonicalPath: "/security",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      url: "https://sagar-sah.com.np/security",
      name: "Sagar Shah | Cybersecurity & Detection Engineering",
      author: PERSON_SCHEMA,
    },
  });
  const [openAcc, setOpenAcc] = useState<number | null>(0);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Sagar Shah — Cybersecurity Analyst & Detection Engineer";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
      {/* 1. Vante 900vh Scroll Video Ribbon Hero */}
      <VanteScrollHero
        key="security-hero"
        items={securityRibbonItems}
        line1="DETECT &"
        line2="DEFEND"
        caption="Detection engineering, SIEM validation and blue-team research."
        bottomLeft="Controlled attack replay, Wazuh SIEM rules and security tooling by Sagar Shah."
        bottomMid={["WAZUH", "MITRE", "CLOUD", "RESEARCH"]}
        bottomRight="EXPLORE SECURITY"
        bottomHref="#sec-projects"
        hintText="SCROLL TO EXPLORE"
        switchLabel="UI/UX DESIGN"
        switchTo="/"
        menuOpen={menuOpen}
        onMenuClick={() => setMenuOpen(true)}
      />

      <VanteMenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={[
          { label: "Security Projects", id: "sec-projects" },
          { label: "Exploit2Detect", id: "sec-featured" },
          { label: "Research", id: "sec-research" },
          { label: "About", id: "sec-about" },
          { label: "Toolkit & CV", id: "sec-contact" },
        ]}
        switchLabel="SWITCH TO UI/UX DESIGN"
        switchTo="/"
      />

      {/* 2. Selected Security Projects (Stacked Wallet Deck) */}
      <StackedProjectDeck
        id="sec-projects"
        eyebrow="SECURITY ENGINEERING / BLUE TEAM & AUTOMATION"
        heading="Selected Security Projects"
        ctaLabel="GITHUB"
        ctaHref="https://github.com/sagarsahdesign-a11y"
        items={securityStackItems}
      />

      {/* 3. Exploit2Detect Architecture & Drift Evidence */}
      <section
        id="sec-featured"
        className="px-6 md:px-10 py-20 md:py-24 border-t border-[var(--line)]"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="max-w-[740px] mb-10">
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              {exploit2Detect.badge}
            </p>
            <h2 className="text-[32px] md:text-[44px] font-normal tracking-[-0.04em] leading-[1.05] text-[var(--ink)] mb-3">
              {exploit2Detect.title}: {exploit2Detect.subtitle}
            </h2>
            <p className="text-[16px] leading-[1.6] text-[var(--mid)]">
              {exploit2Detect.solution}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 border border-[var(--line)] bg-white p-4">
              <Exploit2DetectArchitecture />
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-4">
                DETECTION VALIDATION RESULTS
              </h3>
              <div className="border-t border-[var(--line)] divide-y divide-[var(--line)] mb-6">
                {exploit2Detect.demoResults.map((r) => (
                  <div
                    key={r.phase}
                    className="py-3.5 flex items-center justify-between text-[14px]"
                  >
                    <span className="font-medium text-[var(--ink)]">{r.phase}</span>
                    <div className="flex items-center gap-6 font-vante-mono">
                      <span className="text-[var(--mid)]">{r.detected}</span>
                      <span className="font-semibold text-[var(--ink)]">
                        {r.coverage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[14px] leading-[1.55] text-[var(--mid)] mb-6">
                {exploit2Detect.keyFinding}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/security/exploit2detect"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] px-5 h-[38px] text-[12px] font-medium tracking-[0.06em] no-underline hover:opacity-85 transition-opacity"
                >
                  <span>FULL CASE STUDY</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <a
                  href={researchPublications[0].doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] px-5 h-[38px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
                >
                  <span>ZENODO PAPER</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Real-World Incident Analysis */}
      <RealWorldIncidentSection />

      {/* 4. Research & Publications */}
      <section
        id="sec-research"
        className="px-6 md:px-10 py-20 md:py-24 border-t border-[var(--line)]"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-10">
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              RESEARCH &amp; PUBLICATIONS
            </p>
            <h2 className="text-[32px] md:text-[42px] font-normal tracking-[-0.04em] leading-[1.08] text-[var(--ink)]">
              Exploring security through practical research.
            </h2>
          </div>

          <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
            {researchPublications.map((pub) => (
              <article
                key={pub.number}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3">
                  <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium">
                    {pub.number} · {pub.venue}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--mid)]">{pub.kind}</p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[var(--ink)] leading-[1.3] mb-2">
                    {pub.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[var(--mid)]">
                    {pub.description}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end gap-2">
                  <span className="font-vante-mono text-[12px] text-[var(--mid)]">
                    {pub.doi ? `DOI: ${pub.doi}` : "Baseline 8/8 (100%)"}
                  </span>
                  {pub.doiUrl ? (
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink)] no-underline hover:text-[var(--mid)]"
                    >
                      READ PAPER <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to="/security/exploit2detect"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink)] no-underline hover:text-[var(--mid)]"
                    >
                      CASE STUDY <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About */}
      <VanteAboutSection
        id="sec-about"
        headline="I am Sagar, a Cybersecurity Analyst & Detection Engineer building defenses that actually work."
        description="B.Tech Cyber Security undergraduate from Nepal focused on detection engineering, Wazuh SIEM validation, cloud security, and combining security engineering with intuitive UI/UX design."
        secondaryLabel="Skills & Credentials"
        secondaryHref="#sec-contact"
      />

      {/* 6. Recent Experience */}
      <VanteExperienceSection id="sec-experience" items={secExperienceEntries} />

      {/* 7. Skills, Experience, Education, Certifications */}
      <section
        id="sec-contact"
        className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)]"
      >
        <div className="max-w-[1360px] mx-auto">
          <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
            TOOLKIT &amp; CREDENTIALS
          </p>
          <h2 className="text-[32px] md:text-[44px] font-normal tracking-[-0.04em] text-[var(--ink)] mb-8 md:mb-10">
            Skills, experience &amp; certifications.
          </h2>

          <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
            {securityAccordionItems.map((item, i) => {
              const isOpen = openAcc === i;
              return (
                <div key={item.title} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAcc(isOpen ? null : i)}
                    className="w-full py-4 min-h-[52px] flex items-center justify-between gap-4 text-left bg-transparent border-none text-[var(--ink)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
                  >
                    <span className="text-[17px] sm:text-[18px] md:text-[22px] font-normal tracking-[-0.02em] leading-[1.3]">
                      {item.title}
                    </span>
                    <span className="text-[var(--mid)] shrink-0">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-[15px] leading-[1.6] text-[var(--mid)] max-w-[75ch]">
                      {item.detail}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
