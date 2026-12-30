import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { projects } from "../../data/projects";
import { VanteScrollHero, type VanteCardItem } from "../components/vante/VanteScrollHero";
import { VanteMenuOverlay } from "../components/vante/VanteMenuOverlay";
import { VanteGalleryAndFood } from "../components/vante/VanteGalleryAndFood";
import { StackedProjectDeck, type StackProjectItem } from "../components/vante/StackedProjectDeck";
import { VanteAboutSection } from "../components/vante/VanteAboutSection";
import { VanteExperienceSection, type ExperienceEntry } from "../components/vante/VanteExperienceSection";
import { WorkShowcaseSection } from "../components/vante/WorkShowcaseSection";

const uiuxExperience: ExperienceEntry[] = [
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
    ctaLabel: "Explore Selected Work",
    ctaHref: "#projects",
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
    ctaLabel: "Explore Security Portfolio",
    ctaTo: "/security",
  },
];

const uiuxStackItems: StackProjectItem[] = projects.map((p, idx) => ({
  id: p.id,
  number: `0${idx + 1}`,
  title: p.bottomTitle,
  category: p.bottomCategory,
  image: p.image,
  to: p.caseStudy,
}));

const uiuxRibbonItems: VanteCardItem[] = [
  { title: "Materia · Interior Architecture", src: "/ribbon/ribbon-1.jpg", kind: "image" },
  { title: "Velo · Borderless Payments", src: "/ribbon/ribbon-2.jpg", kind: "image" },
  { title: "Orva · Casa Brisa, Mallorca", src: "/ribbon/ribbon-3.jpg", kind: "image" },
  { title: "Mood & Wellness Tracker", src: "/ribbon/ribbon-4.jpg", kind: "image", to: "/work/zumlo" },
  { title: "Velune · Beauty Editorial", src: "/ribbon/ribbon-5.jpg", kind: "image" },
  { title: "Formpick · Design Directory", src: "/ribbon/ribbon-6.jpg", kind: "image" },
  { title: "UI Folio · Dolomites Concept", src: "/ribbon/ribbon-7.jpg", kind: "image" },
  { title: "ZenTrade · Trading App", src: "/ribbon/ribbon-8.jpg", kind: "image", to: projects[0].caseStudy },
];

const needItems = [
  {
    title: "01. Product Design",
    detail:
      "Turning complex requirements into intuitive digital experiences, from early concepts to production-ready interfaces.",
  },
  {
    title: "02. Mobile App Design",
    detail:
      "Designing iOS and Android experiences with intuitive navigation, familiar patterns and thoughtful interactions.",
  },
  {
    title: "03. Web & SaaS Design",
    detail:
      "Simplifying complex workflows, dashboards and data-heavy interfaces through clear information hierarchy.",
  },
  {
    title: "04. UX Research & Strategy",
    detail:
      "Understanding user behaviour, identifying pain points and translating insights into informed design decisions.",
  },
  {
    title: "05. Design Systems",
    detail:
      "Building reusable components, design tokens and scalable design patterns that keep products consistent as they grow.",
  },
  {
    title: "06. Interaction & Prototyping",
    detail:
      "Creating interactive prototypes, meaningful transitions and micro-interactions that make products feel natural to use.",
  },
];

export default function UiUxHomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
      {/* 1. Vante 900vh Scroll Video Ribbon Hero */}
      <VanteScrollHero
        key="uiux-hero"
        items={uiuxRibbonItems}
        line1="DESIGN IN"
        line2="SYSTEMS"
        caption="Product design, interfaces and systems that actually work."
        bottomLeft="UI/UX case studies, design systems and interactive builds by Sagar Shah in Bengaluru."
        bottomMid={["UI/UX", "SYSTEMS", "SECURITY", "CODE"]}
        bottomRight="VIEW CASE STUDIES"
        hintText="SCROLL TO EXPLORE"
        switchLabel="CYBER SECURITY"
        switchTo="/security"
        menuOpen={menuOpen}
        onMenuClick={() => setMenuOpen(true)}
      />

      <VanteMenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={[
          { label: "Work Showcase", id: "showcase" },
          { label: "Case Studies", id: "projects" },
          { label: "About Sagar", id: "about" },
          { label: "Capabilities", id: "contact" },
        ]}
        switchLabel="SWITCH TO CYBER SECURITY"
        switchTo="/security"
      />

      {/* 2. Full-Screen Work Showcase Reel */}
      <WorkShowcaseSection id="showcase" />

      {/* 3. Selected UI/UX Case Studies (Stacked Wallet Deck) */}
      <StackedProjectDeck
        id="projects"
        eyebrow="SELECTED WORK / 2024 – 2026"
        heading="Recent Case Studies"
        ctaLabel="BEHANCE"
        ctaHref="https://www.behance.net/sagarsahdesign"
        items={uiuxStackItems}
      />

      {/* 3. About Sagar Shah */}
      <VanteAboutSection
        id="about"
        headline="I'm Sagar, a UI/UX Designer with an eye for detail and a curiosity for how people think."
        description="I've worked with clients and startups to turn complex ideas into intuitive digital experiences. My favourite part of design is figuring out why something feels difficult and finding a simpler way to make it work."
        primaryLabel="Download Resume"
        secondaryLabel="More About Me"
        secondaryHref="#contact"
      />

      {/* 4. Recent Experience */}
      <VanteExperienceSection id="experience" items={uiuxExperience} />

      {/* 4. Photography, Rides & Food */}
      <VanteGalleryAndFood />

      {/* 5. Capabilities Accordion */}
      <section
        id="contact"
        className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)]"
      >
        <div className="max-w-[1360px] mx-auto">
          <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
            DESIGN EXPERTISE
          </p>
          <h2 className="text-[32px] md:text-[44px] font-normal tracking-[-0.04em] text-[var(--ink)] mb-8 md:mb-10">
            What I bring to the table.
          </h2>

          <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
            {needItems.map((item, i) => {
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
                    <p className="pb-4 text-[15px] leading-[1.6] text-[var(--mid)] max-w-[65ch]">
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
