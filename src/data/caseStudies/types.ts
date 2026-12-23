export interface CaseStudyFact {
  label: string;
  value: string;
}

export interface CaseStudyHeroData {
  title: string;
  meta: string;
  behanceUrl?: string;
  cover: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  facts: CaseStudyFact[];
}

export interface CaseStudyOverviewData {
  paragraphs: string[];
  myRole: string[];
}

export interface CaseStudyProblemRow {
  number: string;
  problemTitle: string;
  problemBody: string;
  response: string;
}

export interface CaseStudyResearchData {
  stats: { value: string; label: string }[];
  disclaimer: string;
  findings: string[];
}

export interface CaseStudyPersonaData {
  initials: string;
  name: string;
  subtitle: string;
  dayInLife: string;
  painPoints: string;
  quote: string;
}

export interface CaseStudyMatrixQuadrant {
  urgency: string;
  importance: string;
  items: string[];
}

export interface CaseStudyPrioritizationData {
  quadrants: CaseStudyMatrixQuadrant[];
}

export interface CaseStudyImageItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
}

export interface CaseStudyComparison {
  title: string;
  wireframe: CaseStudyImageItem;
  final: CaseStudyImageItem;
}

export interface CaseStudyProcessPhase {
  label: string;
  steps: {
    number: string;
    title: string;
    body: string;
  }[];
}

export interface CaseStudyProcessData {
  phases: CaseStudyProcessPhase[];
  comparisons?: CaseStudyComparison[];
  wireframes?: CaseStudyImageItem[];
}

export interface CaseStudyScreenItem {
  id: string;
  title: string;
  darkSrc: string;
  lightSrc: string;
  darkAlt: string;
  lightAlt: string;
  width: number;
  height: number;
  caption: string;
}

export interface CaseStudyScreensData {
  darkBg: string;
  lightBg: string;
  items: CaseStudyScreenItem[];
}

export interface CaseStudyFlowScreen {
  num: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudyFlowGroup {
  title: string;
  intro: string;
  screens: CaseStudyFlowScreen[];
}

export interface CaseStudyFlowsData {
  onboarding?: CaseStudyFlowGroup;
  signupVerify?: CaseStudyFlowGroup;
  helpAlerts?: CaseStudyFlowGroup;
}

export interface CaseStudyEdgeStatesData {
  intro: string;
  screens: CaseStudyImageItem[];
}

export interface CaseStudyDesignSystemData {
  heading: string;
  fontName: string;
  logoSrc: string;
  swatches: {
    name: string;
    hex: string;
    lightText: boolean;
  }[];
  typeScale: {
    role: string;
    sample: string;
    size: string;
    weight: string;
  }[];
}

export interface CaseStudyOutcomeData {
  summary: string;
  nextSteps: string[];
}

export interface CaseStudyData {
  slug: string;
  accent: string;
  seoTitle: string;
  seoDescription: string;
  hero: CaseStudyHeroData;
  overview?: CaseStudyOverviewData;
  problems?: CaseStudyProblemRow[];
  research?: CaseStudyResearchData;
  persona?: CaseStudyPersonaData;
  prioritization?: CaseStudyPrioritizationData;
  process?: CaseStudyProcessData;
  screens?: CaseStudyScreensData;
  flows?: CaseStudyFlowsData;
  edgeStates?: CaseStudyEdgeStatesData;
  designSystem?: CaseStudyDesignSystemData;
  outcome?: CaseStudyOutcomeData;
}
