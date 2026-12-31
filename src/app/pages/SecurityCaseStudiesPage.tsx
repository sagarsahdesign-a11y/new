import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import { Link } from "react-router";
import { securityCaseStudies } from "../../data/securityCaseStudies";
import { IncidentCaseStudyCard } from "../components/security/IncidentCaseStudyCard";
import { PERSON_SCHEMA, usePageSeo } from "../hooks/usePageSeo";

export default function SecurityCaseStudiesPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  usePageSeo({
    title: "Real-World Incident Analysis | Sagar Shah",
    description:
      "Independent cybersecurity incident analyses and defensive monitoring case studies by Sagar Shah.",
    canonicalPath: "/security/case-studies",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Real-World Incident Analysis",
      url: "https://sagar-sah.com.np/security/case-studies",
      author: PERSON_SCHEMA,
    },
  });

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(securityCaseStudies.map((s) => s.category))
    );
    return ["ALL", ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return securityCaseStudies.filter((study) => {
      const matchesCat =
        selectedCategory === "ALL" || study.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        study.id,
        study.title,
        study.cardTitle,
        study.description,
        study.category,
        ...study.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory]);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-[56px] transition-colors duration-300">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-14 md:py-16">
        <Link
          to="/security#sec-incidents"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-[var(--surface)] text-[var(--ink)] px-4 min-h-[40px] text-[12.5px] font-medium no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Security Portfolio</span>
        </Link>

        <header className="mt-8 pb-8 border-b border-[var(--line)]">
          <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
            SECURITY RESEARCH / ARCHIVE
          </p>
          <h1 className="text-[36px] sm:text-[48px] md:text-[56px] font-normal tracking-[-0.04em] leading-[1.06] text-[var(--ink)]">
            Real-World Incident Analysis
          </h1>
          <p className="mt-3 text-[15px] md:text-[16px] leading-[1.6] text-[var(--mid)] max-w-[65ch]">
            Independent analyses of publicly reported cybersecurity incidents,
            focusing on transaction controls, detection engineering, and
            defensive monitoring.
          </p>

          {/* Search & Category Filters */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-[360px]">
              <Search
                size={15}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--mid)] pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case studies, tags..."
                aria-label="Search case studies"
                className="w-full h-[42px] pl-10 pr-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[14px] text-[var(--ink)] placeholder:text-[var(--mid)] focus:outline-none focus:border-[var(--ink)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--mid)] hover:text-[var(--ink)] bg-transparent border-0 p-1 cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 min-h-[36px] font-vante-mono text-[11px] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                        : "bg-transparent text-[var(--mid)] border-[var(--line)] hover:text-[var(--ink)] hover:border-[var(--ink)]/40"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            SHOWING {filtered.length} OF {securityCaseStudies.length} CASE{" "}
            {securityCaseStudies.length === 1 ? "STUDY" : "STUDIES"}
          </p>
        </header>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((study) => (
              <IncidentCaseStudyCard
                key={study.slug}
                study={study}
                variant="grid"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-10 text-center">
            <p className="text-[17px] text-[var(--ink)] font-medium">
              No matching case studies found
            </p>
            <p className="mt-1.5 text-[14px] text-[var(--mid)]">
              Try a different keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("ALL");
              }}
              className="mt-5 inline-flex items-center justify-center rounded-full border border-[var(--pill-border)] px-5 min-h-[40px] text-[12px] font-medium text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
