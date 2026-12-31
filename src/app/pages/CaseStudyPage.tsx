import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
import { caseStudies } from "../../data/caseStudies";
import { PERSON_SCHEMA, usePageSeo } from "../hooks/usePageSeo";
import { CaseStudyHero } from "../components/case-study/CaseStudyHero";
import { CaseStudyOverview } from "../components/case-study/CaseStudyOverview";
import { CaseStudyProblems } from "../components/case-study/CaseStudyProblems";
import { CaseStudyResearch } from "../components/case-study/CaseStudyResearch";
import { CaseStudyPersona } from "../components/case-study/CaseStudyPersona";
import { CaseStudyProcessSteps } from "../components/case-study/CaseStudyProcessSteps";
import { CaseStudyPersonas } from "../components/case-study/CaseStudyPersonas";
import { CaseStudyMatrix } from "../components/case-study/CaseStudyMatrix";
import { CaseStudyUserFlow } from "../components/case-study/CaseStudyUserFlow";
import { CaseStudyIA } from "../components/case-study/CaseStudyIA";
import { CaseStudyPaperWireframes } from "../components/case-study/CaseStudyPaperWireframes";
import { CaseStudyProcess } from "../components/case-study/CaseStudyProcess";
import { CaseStudyScreens } from "../components/case-study/CaseStudyScreens";
import { CaseStudyFinalScreens } from "../components/case-study/CaseStudyFinalScreens";
import { CaseStudyMockups } from "../components/case-study/CaseStudyMockups";
import { CaseStudyFlows } from "../components/case-study/CaseStudyFlows";
import { CaseStudyEdgeStates } from "../components/case-study/CaseStudyEdgeStates";
import { CaseStudyDashboard } from "../components/case-study/CaseStudyDashboard";
import { CaseStudyDesignDetails } from "../components/case-study/CaseStudyDesignDetails";
import { CaseStudyColors } from "../components/case-study/CaseStudyColors";
import { CaseStudyDesignSystem } from "../components/case-study/CaseStudyDesignSystem";
import { CaseStudyOutcome } from "../components/case-study/CaseStudyOutcome";
import { NextProjectCard } from "../components/case-study/NextProjectCard";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug] : undefined;

  useEffect(() => {
    const prevTheme =
      window.localStorage.getItem("sagar-theme") ||
      document.documentElement.getAttribute("data-theme") ||
      "dark";
    document.documentElement.setAttribute("data-theme", "light");

    return () => {
      document.documentElement.setAttribute("data-theme", prevTheme);
    };
  }, [slug]);

  usePageSeo({
    title: study ? study.seoTitle : "Case Study | Sagar Shah",
    description: study
      ? study.seoDescription
      : "Product design case study by Sagar Shah.",
    canonicalPath: study ? `/work/${study.slug}` : "/",
    ogType: "article",
    ogImage: study?.hero.cover,
    jsonLd: study
      ? {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.seoTitle,
          description: study.seoDescription,
          url: `https://sagar-sah.com.np/work/${study.slug}`,
          author: PERSON_SCHEMA,
        }
      : undefined,
  });

  if (!study) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="case-study-theme bg-[var(--bg)] text-[var(--ink)] overflow-x-hidden transition-colors duration-300">
      <article>
        <CaseStudyHero hero={study.hero} />

        {/* Structured 8-Stage Case Study Outline */}
        <section
          aria-label="Case study structure"
          className="px-4 sm:px-6 md:px-10 py-6 border-y border-[var(--line)] bg-[var(--surface)]"
        >
          <div className="max-w-[1200px] mx-auto">
            <p className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)] mb-3">
              CASE STUDY STRUCTURE
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { num: "01", label: "Final design preview", href: "#final-preview" },
                { num: "02", label: "Problem", href: "#problems" },
                { num: "03", label: "My contribution", href: "#overview" },
                { num: "04", label: "Constraints", href: "#overview" },
                { num: "05", label: "Research and insights", href: "#research" },
                { num: "06", label: "Design decisions", href: "#process" },
                { num: "07", label: "Final solution", href: "#final-screens" },
                { num: "08", label: "Results and learnings", href: "#outcome" },
              ].map((step) => (
                <a
                  key={step.num}
                  href={step.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[12px] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
                >
                  <span className="font-vante-mono text-[10px] opacity-60">{step.num}</span>
                  <span>{step.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <div id="final-preview" />
        {study.finalScreens && (
          <CaseStudyFinalScreens finalScreens={study.finalScreens} />
        )}

        <div id="overview" />
        {study.overview && <CaseStudyOverview overview={study.overview} />}

        <div id="problems" />
        {study.problems && study.problems.length > 0 && (
          <CaseStudyProblems problems={study.problems} accent={study.accent} />
        )}

        <div id="research" />
        {study.research && <CaseStudyResearch research={study.research} />}

        {study.persona && (
          <CaseStudyPersona persona={study.persona} accent={study.accent} />
        )}

        {study.processSteps && study.processSteps.length > 0 && (
          <CaseStudyProcessSteps
            steps={study.processSteps}
            accent={study.accent}
          />
        )}

        {study.personas && study.personas.length > 0 && (
          <CaseStudyPersonas personas={study.personas} accent={study.accent} />
        )}

        {study.prioritization && (
          <CaseStudyMatrix prioritization={study.prioritization} />
        )}

        {study.userFlow && (
          <CaseStudyUserFlow userFlow={study.userFlow} accent={study.accent} />
        )}

        {study.informationArchitecture &&
          study.informationArchitecture.length > 0 && (
            <CaseStudyIA groups={study.informationArchitecture} />
          )}

        {study.paperWireframes && (
          <CaseStudyPaperWireframes
            intro={study.paperWireframes.intro}
            image={study.paperWireframes.image}
            images={study.paperWireframes.images}
          />
        )}

        <div id="process" />
        {study.process && (
          <CaseStudyProcess process={study.process} accent={study.accent} />
        )}

        <div id="final-screens" />
        {study.screens && (
          <CaseStudyScreens screens={study.screens} accent={study.accent} />
        )}

        {study.dashboard && <CaseStudyDashboard dashboard={study.dashboard} />}

        {study.designDetails && study.designDetails.length > 0 && (
          <CaseStudyDesignDetails
            details={study.designDetails}
            accent={study.accent}
          />
        )}

        {study.colors && study.colors.length > 0 && (
          <CaseStudyColors swatches={study.colors} typeface={study.typeface} />
        )}

        {study.mockups && study.mockups.length > 0 && (
          <CaseStudyMockups mockups={study.mockups} />
        )}

        {study.flows && <CaseStudyFlows flows={study.flows} />}

        {study.edgeStates && (
          <CaseStudyEdgeStates edgeStates={study.edgeStates} />
        )}

        {study.designSystem && (
          <CaseStudyDesignSystem
            designSystem={study.designSystem}
            title={study.hero.title}
          />
        )}

        <div id="outcome" />
        {study.outcome && (
          <CaseStudyOutcome outcome={study.outcome} accent={study.accent} />
        )}

        <NextProjectCard currentSlug={study.slug} />
      </article>
    </main>
  );
}
