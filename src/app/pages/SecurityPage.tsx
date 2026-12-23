import { useEffect } from "react";
import { ArrowDown, ArrowUpRight, MapPin, Award, GraduationCap } from "lucide-react";
import {
  RESUME_URL,
  securityAbout,
  securityCertifications,
  securityEducation,
  securityExperience,
  securityHero,
  securityProjects,
  technicalSkills,
} from "../../data/securityPortfolio";
import { Exploit2DetectSection } from "../components/security/Exploit2DetectSection";
import { SecurityResearchSection } from "../components/security/SecurityResearchSection";
import { SecurityHero } from "../components/security/SecurityHero";

export default function SecurityPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Sagar Shah — Cybersecurity Analyst & Detection Engineer";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f7f7] text-[#313131] overflow-x-hidden">
      {/* 02. HERO SECTION (matching UI/UX Hero) */}
      <SecurityHero />

      {/* INTRO, CTAs & STATISTICS */}
      <section id="sec-intro" className="py-14 md:py-20 border-t border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6d6d6] bg-white px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#fe6301]" />
            <span className="text-[13px] font-medium text-[#313131]">
              {securityHero.availability}
            </span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.04em] leading-[1.1] text-[#313131] max-w-[24ch]">
            {securityHero.title}
          </h2>

          <p className="mt-5 text-[16px] md:text-[18px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]">
            {securityHero.subtitle}
          </p>

          <p className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5f5f5f]">
            <MapPin size={15} className="text-[#fe6301]" aria-hidden="true" />
            {securityHero.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#sec-featured"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#313131] text-white px-6 py-3 text-[14px] font-medium no-underline hover:opacity-90 transition-opacity"
            >
              Explore My Work
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d0d0] bg-white text-[#313131] px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#f0f0f0] transition-colors"
            >
              Download Resume
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] font-medium text-[#6f6f6f]">
            {securityHero.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                className="hover:text-[#313131] transition-colors no-underline text-[#6f6f6f]"
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* Statistics */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {securityHero.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-[22px] border border-[#e8e8e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
              >
                <p className="text-[34px] md:text-[42px] font-semibold tracking-[-0.04em] text-[#313131] leading-none">
                  {st.value}
                </p>
                <p className="mt-3 text-[14px] text-[#5f5f5f]">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. ABOUT ME */}
      <section id="sec-about" className="py-14 md:py-20 border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
            About Me
          </span>
          <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-8">
            {securityAbout.heading}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4 text-[16px] md:text-[17px] leading-[1.65] text-[#5f5f5f] max-w-[65ch]">
              {securityAbout.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-[22px] border border-[#e8e8e8] bg-white p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
                Personal Details
              </h3>
              <dl className="divide-y divide-[#e8e8e8]">
                {securityAbout.details.map((d) => (
                  <div
                    key={d.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-[14px]"
                  >
                    <dt className="text-[#5f5f5f]">{d.label}</dt>
                    <dd className="text-[#313131] font-medium text-right">
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 04. FEATURED PROJECT — EXPLOIT2DETECT */}
      <Exploit2DetectSection />

      {/* 05. SELECTED SECURITY PROJECTS */}
      <section id="sec-projects" className="py-14 md:py-20 border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
            Selected Security Projects
          </span>
          <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
            Security Tools &amp; Labs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {securityProjects.map((p) => (
              <article
                key={p.number}
                className="group rounded-[22px] border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="h-[220px] overflow-hidden bg-[#eef2f8]">
                    <img
                      src={p.cover}
                      alt={`${p.title} minimalist studio cover`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 block"
                    />
                  </div>

                  <div className="p-6 md:p-8 pb-0">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-[11px] uppercase tracking-[0.08em] text-[#fe6301] font-semibold">
                        {p.number}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
                        {p.stack}
                      </span>
                    </div>

                    <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#313131]">
                      {p.title}
                    </h3>
                    {p.subtitle && (
                      <p className="mt-1 text-[14px] font-medium text-[#5f5f5f]">
                        {p.subtitle}
                      </p>
                    )}

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#5f5f5f]">
                      {p.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-[14px] text-[#5f5f5f]">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#fe6301]">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mx-6 md:mx-8 my-6 pt-4 border-t border-[#e8e8e8] flex flex-wrap gap-2.5">
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d0d0] bg-white text-[#313131] px-4 py-2 text-[13px] font-medium no-underline hover:bg-[#f0f0f0] transition-colors"
                  >
                    {p.ctaLabel}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#313131] text-white px-4 py-2 text-[13px] font-medium no-underline hover:opacity-90 transition-opacity"
                    >
                      Live Demo
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. RESEARCH & PUBLICATIONS */}
      <SecurityResearchSection />

      {/* 07. TECHNICAL SKILLS */}
      <section id="sec-skills" className="py-14 md:py-20 border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
            Technical Skills
          </span>
          <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
            My Security Toolkit
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {technicalSkills.map((group) => (
              <div
                key={group.category}
                className="rounded-[22px] border border-[#e8e8e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
              >
                <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#fe6301] font-semibold mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#e8e8e8] bg-[#f7f7f7] px-3 py-1 text-[13px] font-medium text-[#313131]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08. EXPERIENCE */}
      <section id="sec-experience" className="py-14 md:py-20 border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
            Experience
          </span>
          <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
            Experience
          </h2>

          <div className="space-y-5">
            {securityExperience.map((exp) => (
              <div
                key={`${exp.role}-${exp.org}`}
                className={`rounded-[22px] border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] ${
                  exp.primary ? "p-6 md:p-8" : "p-5"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3
                    className={`${
                      exp.primary ? "text-[20px]" : "text-[16px]"
                    } font-semibold tracking-[-0.02em] text-[#313131]`}
                  >
                    {exp.role}{" "}
                    <span className="text-[#fe6301]">· {exp.org}</span>
                  </h3>
                  <span className="text-[12px] font-medium text-[#6f6f6f]">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 text-[14px] md:text-[15px] text-[#5f5f5f]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-[#fe6301]">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. EDUCATION & 10. CERTIFICATIONS */}
      <section id="sec-education" className="py-14 md:py-20 border-b border-[#e8e8e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
                Education
              </span>
              <div className="rounded-[22px] border border-[#e8e8e8] bg-white p-6 md:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <GraduationCap
                  size={22}
                  className="text-[#fe6301] mb-4"
                  aria-hidden="true"
                />
                <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#313131]">
                  {securityEducation.degree} — {securityEducation.field}
                </h2>
                <p className="mt-1.5 text-[14px] font-medium text-[#313131]">
                  {securityEducation.institution}
                </p>
                <p className="mt-1 text-[13px] text-[#5f5f5f]">
                  {securityEducation.location} · {securityEducation.period}
                </p>

                <h3 className="mt-6 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-3">
                  Relevant Coursework
                </h3>
                <div className="flex flex-wrap gap-2">
                  {securityEducation.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[#e8e8e8] bg-[#f7f7f7] px-3 py-1 text-[12px] font-medium text-[#313131]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
                Certifications &amp; Training
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {securityCertifications.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[22px] border border-[#e8e8e8] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] no-underline hover:-translate-y-0.5 transition-transform flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Award
                          size={16}
                          className="text-[#fe6301]"
                          aria-hidden="true"
                        />
                        <ArrowUpRight
                          size={14}
                          className="text-[#6f6f6f]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="text-[15px] font-semibold text-[#313131] leading-snug">
                        {cert.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-[12px] text-[#5f5f5f]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT SECTION */}
      <section id="sec-contact" className="py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="rounded-[22px] border border-[#e8e8e8] bg-white p-8 md:p-12 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#fe6301] font-semibold block mb-3">
              Contact
            </span>
            <h2 className="text-[26px] md:text-[36px] font-semibold tracking-[-0.04em] text-[#313131] mb-4">
              Let&apos;s build more secure systems.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#5f5f5f] max-w-[60ch] mb-8">
              I&apos;m currently open to opportunities in cybersecurity, SOC operations,
              detection engineering, and cloud security. If you&apos;re hiring, working
              on security research, or interested in collaborating, feel free to reach
              out.
            </p>

            <div className="flex flex-wrap gap-8 mb-8 text-[14px]">
              <div>
                <span className="text-[#6f6f6f] block text-[11px] uppercase tracking-[0.08em] font-medium mb-1">
                  Email
                </span>
                <a
                  href="mailto:sagar.sah.design@gmail.com"
                  className="text-[#313131] font-medium hover:text-[#fe6301] no-underline"
                >
                  sagar.sah.design@gmail.com
                </a>
              </div>
              <div>
                <span className="text-[#6f6f6f] block text-[11px] uppercase tracking-[0.08em] font-medium mb-1">
                  Location
                </span>
                <span className="text-[#313131] font-medium">Bengaluru, India</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:sagar.sah.design@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#313131] text-white px-6 py-3 text-[14px] font-medium no-underline hover:opacity-90 transition-opacity"
              >
                Get in Touch
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/sagar-shah-389980319/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d0d0] bg-white text-[#313131] px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#f0f0f0] transition-colors"
              >
                LinkedIn
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/sagarsahdesign-a11y"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d0d0d0] bg-white text-[#313131] px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#f0f0f0] transition-colors"
              >
                GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
