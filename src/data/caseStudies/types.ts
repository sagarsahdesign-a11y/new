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
  coverMaxWidth?: number;
  facts: CaseStudyFact[];
}

export interface CaseStudyOverviewData {
  paragraphs: string[];
  labeledParagraphs?: {
    label: string;
    text: string;
  }[];
  myRole?: string[];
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

export interface CaseStudyPersonaProfile {
  initials: string;
  name: string;
  subtitle: string;
  background?: string[];
  goals?: string[];
  needs?: string[];
  sections?: {
    heading: string;
    items: string[];
  }[];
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

export interface CaseStudyProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface CaseStudyProcessPhase {
  label: string;
  steps: CaseStudyProcessStep[];
}

export interface CaseStudyProcessData {
  phases?: CaseStudyProcessPhase[];
  comparisons?: CaseStudyComparison[];
  wireframes?: CaseStudyImageItem[];
}

export interface CaseStudyUserFlowData {
  steps: string[];
  note?: string;
}

export interface CaseStudyIAGroup {
  title: string;
  items: string[];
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

export interface CaseStudyFinalScreenGroup {
  title: string;
  description: string;
  desktopCols: 2 | 4;
  screens: CaseStudyImageItem[];
}

export interface CaseStudyFinalScreensData {
  groups: CaseStudyFinalScreenGroup[];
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

export interface CaseStudyColorSwatch {
  name: string;
  hex: string;
  lightText: boolean;
}

export interface CaseStudyDesignSystemData {
  heading: string;
  fontName: string;
  logoSrc: string;
  swatches: CaseStudyColorSwatch[];
  typeScale: {
    role: string;
    sample: string;
    size: string;
    weight: string;
  }[];
}

export interface CaseStudyDashboardData {
  image: CaseStudyImageItem;
}

export interface CaseStudyDesignDetailItem {
  number: string;
  title: string;
  description: string;
  image: CaseStudyImageItem;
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
  processSteps?: CaseStudyProcessStep[];
  personas?: CaseStudyPersonaProfile[];
  prioritization?: CaseStudyPrioritizationData;
  userFlow?: CaseStudyUserFlowData;
  informationArchitecture?: CaseStudyIAGroup[];
  paperWireframes?: {
    intro: string;
    image?: CaseStudyImageItem;
    images?: CaseStudyImageItem[];
  };
  process?: CaseStudyProcessData;
  screens?: CaseStudyScreensData;
  finalScreens?: CaseStudyFinalScreensData;
  colors?: CaseStudyColorSwatch[];
  typeface?: string;
  mockups?: CaseStudyImageItem[];
  flows?: CaseStudyFlowsData;
  edgeStates?: CaseStudyEdgeStatesData;
  dashboard?: CaseStudyDashboardData;
  designDetails?: CaseStudyDesignDetailItem[];
  designSystem?: CaseStudyDesignSystemData;
  outcome?: CaseStudyOutcomeData;
}
