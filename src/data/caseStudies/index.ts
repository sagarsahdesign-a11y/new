import type { CaseStudyData } from "./types";
import { zentradeCaseStudy } from "./zentrade";
import { mountainbrewCaseStudy } from "./mountainbrew";
import { activepulseCaseStudy } from "./activepulse";
import { airxCaseStudy } from "./airx";

export const caseStudies: Record<string, CaseStudyData> = {
  zentrade: zentradeCaseStudy,
  mountainbrew: mountainbrewCaseStudy,
  activepulse: activepulseCaseStudy,
  airx: airxCaseStudy,
};
