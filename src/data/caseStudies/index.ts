import type { CaseStudyData } from "./types";
import { zentradeCaseStudy } from "./zentrade";

export const caseStudies: Record<string, CaseStudyData> = {
  zentrade: zentradeCaseStudy,
};
