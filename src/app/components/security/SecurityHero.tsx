import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { RESUME_URL, securityHero } from "../../../data/securityPortfolio";
import { Crosshair } from "../editorial/EditorialGrid";

export function SecurityHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="sec-hero"
      className="bg-[#f7f7f7] border-b border-[#e4e4e7] pt-[56px]"
    >
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24 md:border-x md:border-[#e4e4e7]">
        <Crosshair position="top-left" />
        <Crosshair position="top-right" />

        {/* Pinecone-style mono top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#e4e4e7]">
          <p
            className="text-[11px] uppercase tracking-[0.1em] text-[#71717a]"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            <span className="text-[#1547DD] font-medium">00</span>
            <span className="mx-2 text-[#d4d4d8]">/</span>
            CYBERSECURITY PORTFOLIO · {securityHero.location.toUpperCase()}
          </p>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#e4e4e7] bg-white px-3.5 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fe6301]" />
            <span
              className="text-[11px] uppercase tracking-[0.06em] text-[#18181b]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {securityHero.availability}
            </span>
          </div>
        </div>

        {/* Main editorial display headline */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="text-[40px] sm:text-[56px] md:text-[72px] font-semibold tracking-[-0.045em] leading-[1.02] text-[#18181b] max-w-[19ch]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Detection engineering and defenses that actually{" "}
            <span className="italic font-normal text-[#1547DD]">detect</span>.
          </h1>
        </motion.div>

        {/* Asymmetric 2-col bottom grid */}
        <div className="mt-12 md:mt-16 pt-10 border-t border-[#e4e4e7] grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6">
            <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#52525b] max-w-[54ch]">
              {securityHero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#sec-featured"
                className="inline-flex items-center gap-2 rounded-full bg-[#18181b] text-white px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#313131] transition-colors"
              >
                Explore My Work
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d8] bg-white text-[#18181b] px-6 py-3 text-[14px] font-medium no-underline hover:bg-[#f4f4f5] transition-colors"
              >
                Download Resume
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div
              className="mt-6 flex flex-wrap items-center gap-4 text-[12px] uppercase tracking-[0.06em] text-[#71717a]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {securityHero.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  className="hover:text-[#18181b] transition-colors no-underline text-[#71717a]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* 2x2 Swiss-Pinecone metric grid */}
          <div className="lg:col-span-6 grid grid-cols-2 border border-[#e4e4e7] bg-white rounded-[16px] overflow-hidden">
            {securityHero.stats.map((m, idx) => (
              <div
                key={m.label}
                className={`p-5 ${idx % 2 === 0 ? "border-r border-[#e4e4e7]" : ""} ${
                  idx < 2 ? "border-b border-[#e4e4e7]" : ""
                }`}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.1em] text-[#71717a]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {m.label}
                </p>
                <p
                  className="mt-2 text-[28px] md:text-[32px] font-semibold tracking-[-0.04em] text-[#18181b] leading-none"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
