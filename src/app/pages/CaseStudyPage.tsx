import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
import { caseStudies } from "../../data/caseStudies";
import { CaseStudyHero } from "../components/case-study/CaseStudyHero";
import { CaseStudyOverview } from "../components/case-study/CaseStudyOverview";
import { CaseStudyProblems } from "../components/case-study/CaseStudyProblems";
import { CaseStudyResearch } from "../components/case-study/CaseStudyResearch";
import { CaseStudyPersona } from "../components/case-study/CaseStudyPersona";
import { CaseStudyMatrix } from "../components/case-study/CaseStudyMatrix";
import { CaseStudyProcess } from "../components/case-study/CaseStudyProcess";
import { CaseStudyScreens } from "../components/case-study/CaseStudyScreens";
import { CaseStudyFlows } from "../components/case-study/CaseStudyFlows";
import { CaseStudyEdgeStates } from "../components/case-study/CaseStudyEdgeStates";
import { CaseStudyDesignSystem } from "../components/case-study/CaseStudyDesignSystem";
import { CaseStudyOutcome } from "../components/case-study/CaseStudyOutcome";
import { NextProjectCard } from "../components/case-study/NextProjectCard";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug] : undefined;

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
    <main className="bg-[#f7f7f7] text-[#313131] overflow-x-hidden">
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

        {study.prioritization && (
          <CaseStudyMatrix prioritization={study.prioritization} />
        )}

        {study.process && (
          <CaseStudyProcess process={study.process} accent={study.accent} />
        )}

        {study.screens && (
          <CaseStudyScreens screens={study.screens} accent={study.accent} />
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
