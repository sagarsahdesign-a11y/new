import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
import { caseStudies } from "../../data/caseStudies";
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

  useEffect(() => {
    if (!study) return;

    const prevTitle = document.title;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const prevDesc = metaDesc?.getAttribute("content") ?? null;

    document.title = study.seoTitle;
    if (metaDesc) {
      metaDesc.setAttribute("content", study.seoDescription);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute("content", prevDesc);
      }
    };
  }, [study]);

  if (!study) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="case-study-theme bg-[var(--bg)] text-[var(--ink)] overflow-x-hidden transition-colors duration-300">
      <article>
        <CaseStudyHero hero={study.hero} />

        {study.overview && <CaseStudyOverview overview={study.overview} />}

        {study.problems && study.problems.length > 0 && (
          <CaseStudyProblems problems={study.problems} accent={study.accent} />
        )}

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

        {study.process && (
          <CaseStudyProcess process={study.process} accent={study.accent} />
        )}

        {study.screens && (
          <CaseStudyScreens screens={study.screens} accent={study.accent} />
        )}

        {study.finalScreens && (
          <CaseStudyFinalScreens finalScreens={study.finalScreens} />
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

        {study.outcome && (
          <CaseStudyOutcome outcome={study.outcome} accent={study.accent} />
        )}

        <NextProjectCard currentSlug={study.slug} />
      </article>
    </main>
  );
}
