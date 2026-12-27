import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import {
  getSecurityCaseStudyBySlug,
  securityCaseStudies,
} from "../../data/securityCaseStudies";
import { IncidentCoverSlot } from "../components/security/IncidentCaseStudyCard";
import { MarkdownIncidentBody } from "../components/security/MarkdownIncidentBody";

function upsertMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  const existed = Boolean(el);
  const prev = el?.getAttribute("content") ?? null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
  return () => {
    if (!existed) {
      el?.remove();
    } else if (prev !== null) {
      el?.setAttribute("content", prev);
    }
  };
}

export default function SecurityCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getSecurityCaseStudyBySlug(slug) : undefined;
  const [tocOpen, setTocOpen] = useState(false);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!study) return;

    const prevTitle = document.title;
    document.title = `${study.cardTitle} — Sagar Sah`;

    const cleanups = [
      upsertMeta("name", "description", study.description),
      upsertMeta("property", "og:title", study.cardTitle),
      upsertMeta("property", "og:description", study.description),
      upsertMeta("property", "og:type", "article"),
      upsertMeta("property", "og:image", study.coverImage),
    ];

    return () => {
      document.title = prevTitle;
      cleanups.forEach((fn) => fn());
    };
  }, [study]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setReadProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!study || study.headings.length === 0) return;
    setActiveHeading(study.headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    study.headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [study]);

  const currentIdx = study
    ? securityCaseStudies.findIndex((s) => s.slug === study.slug)
    : -1;
  const prevStudy =
    currentIdx > 0 ? securityCaseStudies[currentIdx - 1] : undefined;
  const nextStudy =
    currentIdx >= 0 && currentIdx < securityCaseStudies.length - 1
      ? securityCaseStudies[currentIdx + 1]
      : undefined;

  if (!study) {
    return <Navigate to="/security" replace />;
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-[64px] transition-colors duration-300">

      <article className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14 md:py-16">
        {/* Back Navigation */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <Link
            to="/security#sec-incidents"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-[var(--surface)] text-[var(--ink)] px-4 min-h-[40px] text-[12.5px] font-medium no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        {/* Editorial Header */}
        <header className="max-w-[820px]">
          <div className="flex flex-wrap items-center gap-2.5 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            <span className="text-[var(--ink)] font-medium">{study.id}</span>
            <span aria-hidden="true">·</span>
            <span>{study.category}</span>
            <span aria-hidden="true">·</span>
            <span>{study.type}</span>
          </div>

          <h1 className="mt-4 text-[34px] sm:text-[46px] md:text-[56px] font-normal tracking-[-0.04em] leading-[1.06] text-[var(--ink)]">
            {study.title}
          </h1>

          <p className="mt-5 text-[17px] sm:text-[19px] leading-[1.6] text-[var(--mid)] max-w-[65ch]">
            {study.summary}
          </p>

          <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-[var(--mid)]">
              <span>
                By <strong className="font-medium text-[var(--ink)]">{study.author}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>Disclosure: {study.formattedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{study.readingTime}</span>
            </div>

            {study.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-3 py-0.5 font-vante-mono text-[10.5px] text-[var(--mid)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Cover Illustration Slot */}
        <div className="mt-10 max-w-[960px]">
          <IncidentCoverSlot
            src={study.coverImage}
            alt={`${study.title} cover illustration`}
            caseId={study.id}
            category={study.category}
            eager
            className="rounded-[16px]"
          />
        </div>

        {/* Mobile Collapsible Contents */}
        {study.headings.length > 0 && (
          <div className="lg:hidden mt-8 max-w-[760px] rounded-[14px] border border-[var(--line)] bg-[var(--surface)]">
            <button
              type="button"
              aria-expanded={tocOpen}
              onClick={() => setTocOpen((o) => !o)}
              className="w-full px-4 py-3.5 min-h-[48px] flex items-center justify-between text-left bg-transparent border-none text-[var(--ink)] cursor-pointer"
            >
              <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em]">
                CONTENTS ({study.headings.length})
              </span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`text-[var(--mid)] transition-transform duration-200 ${
                  tocOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {tocOpen && (
              <nav
                aria-label="Table of contents"
                className="px-4 pb-4 pt-2 border-t border-[var(--line)] flex flex-col gap-2"
              >
                {study.headings.map((h, i) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    onClick={() => setTocOpen(false)}
                    className="py-1.5 text-[14px] text-[var(--mid)] hover:text-[var(--ink)] no-underline flex items-baseline gap-2.5"
                  >
                    <span className="font-vante-mono text-[10.5px]">
                      0{i + 1}
                    </span>
                    <span>{h.text}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}

        {/* Main Reading Grid: 760px Article + Sticky Desktop TOC */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,760px)_260px] gap-12 lg:gap-16 items-start">
          <div className="min-w-0">
            <MarkdownIncidentBody markdown={study.body} />
          </div>

          {study.headings.length > 0 && (
            <aside className="hidden lg:block sticky top-24">
              <p className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)] pb-3 border-b border-[var(--line)] mb-3">
                ON THIS PAGE
              </p>
              <nav aria-label="Table of contents" className="flex flex-col gap-2">
                {study.headings.map((h, i) => {
                  const isActive = activeHeading === h.id;
                  return (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`py-1 text-[13px] leading-[1.4] no-underline flex items-baseline gap-2.5 transition-colors ${
                        isActive
                          ? "text-[var(--ink)] font-medium"
                          : "text-[var(--mid)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span className="font-vante-mono text-[10px] shrink-0">
                        0{i + 1}
                      </span>
                      <span>{h.text}</span>
                    </a>
                  );
                })}
              </nav>
            </aside>
          )}
        </div>

        {/* Previous / Next Case Study Navigation */}
        {(prevStudy || nextStudy) && (
          <nav
            aria-label="Case study pagination"
            className="mt-16 pt-8 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevStudy ? (
              <Link
                to={`/security/case-studies/${prevStudy.slug}`}
                className="group rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 no-underline text-[var(--ink)] hover:border-[var(--ink)]/35 transition-colors flex flex-col gap-1.5"
              >
                <span className="inline-flex items-center gap-1.5 font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
                  <ArrowLeft
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  <span>PREVIOUS · {prevStudy.id}</span>
                </span>
                <span className="text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {prevStudy.cardTitle}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextStudy && (
              <Link
                to={`/security/case-studies/${nextStudy.slug}`}
                className="group rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 no-underline text-[var(--ink)] hover:border-[var(--ink)]/35 transition-colors flex flex-col sm:items-end sm:text-right gap-1.5"
              >
                <span className="inline-flex items-center gap-1.5 font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
                  <span>NEXT · {nextStudy.id}</span>
                  <ArrowRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {nextStudy.cardTitle}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </main>
  );
}
