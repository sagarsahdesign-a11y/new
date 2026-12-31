import type { CaseStudyData } from "./types";

export const zumloCaseStudy: CaseStudyData = {
  slug: "zumlo",
  accent: "#043A4E",
  seoTitle: "Zumlo 2.0 – Wellness App Design | Sagar Shah",
  seoDescription:
    "A calmer way to check in with yourself: mood, stress and daily activity in one app.",
  hero: {
    title: "Zumlo 2.0",
    meta: "MOBILE APP · UI/UX · WELLNESS · 2025",
    cover: "/work/zumlo/hero/zumlo-cover-2880x1370.png",
    coverAlt:
      "Zumlo 2.0 mobile app screens showing mood tracker onboarding, stress check-in, and daily activity",
    coverWidth: 2880,
    coverHeight: 1370,
    facts: [
      { label: "Role", value: "UI/UX Design" },
      { label: "Platform", value: "iOS & Android" },
      { label: "Scope", value: "Product design, design system" },
      { label: "Client", value: "Withheld under NDA" },
    ],
  },
  overview: {
    paragraphs: [
      "A calmer way to check in with yourself: mood, stress and daily activity in one app.",
      "The app turns an emotional check-in into a few playful taps: pick a mood, slide your stress, move on with your day.",
    ],
    myRole: ["Product Design", "UI/UX Design", "Design System"],
  },
  designDetails: [
    {
      number: "01",
      title: "First impression",
      description:
        "Character-led onboarding sets a friendly tone before the first question.",
      image: {
        src: "/work/zumlo/composites/mood-tracker-flow.png",
        alt: "Mood tracker onboarding splash flowing into the mood check-in dashboard",
        width: 2880,
        height: 1800,
      },
    },
    {
      number: "02",
      title: "Check-ins that feel light",
      description:
        "The stress slider reacts with a face and a colour gradient, so input feels like play, not a form.",
      image: {
        src: "/work/zumlo/composites/stress-check-in-states.png",
        alt: "Interactive stress slider states side by side with expressive face feedback",
        width: 2880,
        height: 1800,
      },
    },
    {
      number: "03",
      title: "Daily activity",
      description:
        "Calories, steps and workouts collapse into cards, with one open at a time.",
      image: {
        src: "/work/zumlo/composites/daily-activity.png",
        alt: "Daily activity menu with expandable calories and walking step counter cards",
        width: 2880,
        height: 1800,
      },
    },
    {
      number: "04",
      title: "Beyond the app",
      description:
        "Lock-screen widget for guided meditation, in light and dark.",
      image: {
        src: "/work/zumlo/composites/lockscreen-widget-light-dark.png",
        alt: "iOS lock-screen widget for guided meditation in light and dark themes",
        width: 2880,
        height: 1728,
      },
    },
  ],
  finalScreens: {
    groups: [
      {
        title: "Mood & stress check-in",
        description:
          "Playful character onboarding and responsive stress-level feedback designed to lower friction during daily emotional check-ins.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/zumlo/screens/mood-tracker-splash.png",
            alt: "Zumlo mood tracker onboarding splash screen with illustrated characters",
            width: 1125,
            height: 2436,
          },
          {
            src: "/work/zumlo/screens/mood-dashboard.png",
            alt: "Mood dashboard in dark mode with symptom selector and mood cards",
            width: 1125,
            height: 2436,
          },
          {
            src: "/work/zumlo/screens/mood-dashboard-stress-mid.png",
            alt: "Mood dashboard showing the stress slider set to mid level",
            width: 1125,
            height: 2436,
          },
          {
            src: "/work/zumlo/screens/daily-calories.png",
            alt: "Today's Menu screen with the daily calories card expanded",
            width: 1125,
            height: 2436,
          },
        ],
      },
      {
        title: "Daily movement",
        description:
          "Collapsible activity cards keep steps, calories, and workouts structured without overwhelming the screen.",
        desktopCols: 2,
        screens: [
          {
            src: "/work/zumlo/screens/daily-steps.png",
            alt: "Today's Menu screen showing daily walking step progress",
            width: 1125,
            height: 2436,
          },
          {
            src: "/work/zumlo/screens/daily-calories.png",
            alt: "Today's Menu screen showing daily calories consumption",
            width: 1125,
            height: 2436,
          },
        ],
      },
    ],
  },
  colors: [
    { name: "Mint", hex: "#CBE2D1", lightText: false },
    { name: "Plum", hex: "#6D597A", lightText: true },
    { name: "Teal", hex: "#4EA692", lightText: true },
    { name: "Orange", hex: "#FF9D48", lightText: false },
    { name: "Deep Navy", hex: "#043A4E", lightText: true },
    { name: "Mist", hex: "#D9D9D9", lightText: false },
  ],
  mockups: [
    {
      src: "/work/zumlo/brand/zumlo-palette.png",
      alt: "Zumlo 2.0 brand colour system and palette",
      width: 2880,
      height: 1440,
    },
  ],
  outcome: {
    summary: "Client details withheld at the client's request.",
    nextSteps: [],
  },
};
