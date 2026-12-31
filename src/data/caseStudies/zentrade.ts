import type { CaseStudyData } from "./types";

export const zentradeCaseStudy: CaseStudyData = {
  slug: "zentrade",
  accent: "#1547DD",
  seoTitle: "ZenTrade – Fintech UX Case Study | Sagar Shah",
  seoDescription:
    "ZenTrade is a trading app concept for Indian markets. It keeps the home screen simple: live index data, a clear chart, and one-tap actions.",
  hero: {
    title: "ZenTrade",
    meta: "2026 · UX CASE STUDY · UI/UX DESIGN",
    behanceUrl:
      "https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design",
    cover: "/work/zentrade/hero/cover.webp",
    coverAlt:
      "ZenTrade trading app hero showcase displaying the dark home screen on a smartphone",
    coverWidth: 2280,
    coverHeight: 1085,
    facts: [
      { label: "Role", value: "UI/UX design" },
      { label: "Type", value: "Concept case study" },
      { label: "Platform", value: "iOS & Android app, dark + light" },
      { label: "Year", value: "2026" },
    ],
  },
  overview: {
    paragraphs: [
      "ZenTrade is a trading app concept for Indian markets. It keeps the home screen simple: live index data, a clear chart, and one-tap actions.",
      "The interface is dark by default with a light mode switch, so traders can watch charts comfortably for long sessions.",
    ],
    myRole: [
      "Design strategy",
      "User research",
      "Empathy mapping",
      "User persona",
      "Competitive analysis",
      "Information architecture",
      "User flows",
      "Wireframes",
      "Visual design",
      "Prototyping",
      "Usability testing",
    ],
  },
  problems: [
    {
      number: "01",
      problemTitle: "Complex navigation.",
      problemBody: "Trading apps bury key actions several taps deep.",
      response:
        "A five-tab bottom bar (Portfolio, Market, Home, News, Wallet) and one-tap quick actions on Home: Add Money, Currencies, Indices, IPO, Equities.",
    },
    {
      number: "02",
      problemTitle: "Limited customization.",
      problemBody: "Few options for alerts and settings.",
      response:
        "Configurable alerts for price targets, market events and portfolio changes, shown in one notification feed.",
    },
    {
      number: "03",
      problemTitle: "Real-time data users can't trust.",
      problemBody: "Delayed or unclear market data.",
      response:
        "A live NIFTY 50 / SENSEX ticker on Home, and timestamped prices with a Current Trend buy/sell split on the trading screen.",
    },
    {
      number: "04",
      problemTitle: "Rigid visuals.",
      problemBody: "No proper dark or light mode.",
      response: "Full dark and light themes designed for every core screen.",
    },
    {
      number: "05",
      problemTitle: "Security gaps.",
      problemBody: "Weak protection for financial data.",
      response:
        "An identity verification flow (OTP, ID details, selfie or biometric check) and biometric login in Profile.",
    },
  ],
  research: {
    stats: [
      { value: "75%", label: "prioritize customizable alerts" },
      { value: "85%", label: "say robust security is critical" },
      { value: "65%", label: "call real-time data accuracy essential" },
      { value: "60%", label: "want better dark/light mode options" },
      { value: "35%", label: "(mostly novices) want in-app learning resources" },
    ],
    disclaimer:
      "Concept study: figures come from a hypothetical survey used to frame the design direction, not from real users.",
    findings: [
      "Alerts and data accuracy drive trust.",
      "Dark/light support and security are expected, not extras.",
      "Novices need guidance to navigate confidently.",
    ],
  },
  persona: {
    initials: "RM",
    name: "Rohan Mehta",
    subtitle: "Financial Analyst · 35 · Gurgaon · MBA in Finance",
    dayInLife:
      "Morning: checks market updates and sets alerts. Work: analyzes data and meets clients. Evening: researches opportunities and reviews performance.",
    painPoints: "Complex navigation, limited customization, inaccurate data.",
    quote: "I need a platform I can customize, with data I can rely on.",
  },
  prioritization: {
    quadrants: [
      {
        urgency: "Urgent",
        importance: "Important",
        items: [
          "Finalize the personalized dashboard",
          "Ensure real-time data accuracy",
        ],
      },
      {
        urgency: "Not urgent",
        importance: "Important",
        items: [
          "Deeper alert customization",
          "Advanced analytical tools",
        ],
      },
      {
        urgency: "Urgent",
        importance: "Not important",
        items: ["Fix immediate bugs", "Minor UI complaints"],
      },
      {
        urgency: "Not urgent",
        importance: "Not important",
        items: ["Review outdated features", "Explore non-core features"],
      },
    ],
  },
  process: {
    phases: [
      {
        label: "UX design",
        steps: [
          {
            number: "01",
            title: "Discover",
            body: "Interviews, empathy map and a user journey map.",
          },
          {
            number: "02",
            title: "Define",
            body: "A problem statement and goal statement, then a competitive analysis.",
          },
          {
            number: "03",
            title: "Ideate",
            body: "Information architecture and wireframes.",
          },
        ],
      },
      {
        label: "UI design",
        steps: [
          {
            number: "04",
            title: "Design",
            body: "Visual design, prototyping and usability testing.",
          },
        ],
      },
    ],
    comparisons: [
      {
        title: "Home",
        wireframe: {
          src: "/work/zentrade/wireframes/home.webp",
          alt: "ZenTrade home screen low-fidelity wireframe",
          width: 630,
          height: 1342,
        },
        final: {
          src: "/work/zentrade/screens/dark/home.webp",
          alt: "ZenTrade home screen final dark mode UI",
          width: 644,
          height: 1356,
        },
      },
      {
        title: "Trading",
        wireframe: {
          src: "/work/zentrade/wireframes/trading.webp",
          alt: "ZenTrade trading screen low-fidelity wireframe",
          width: 630,
          height: 1342,
        },
        final: {
          src: "/work/zentrade/screens/dark/trading.webp",
          alt: "ZenTrade trading screen final dark mode UI",
          width: 644,
          height: 1356,
        },
      },
    ],
    wireframes: [
      {
        src: "/work/zentrade/wireframes/onboarding-welcome.webp",
        alt: "ZenTrade onboarding welcome wireframe",
        label: "01 · Onboarding",
        width: 628,
        height: 1342,
      },
      {
        src: "/work/zentrade/wireframes/sign-up.webp",
        alt: "ZenTrade sign-up wireframe",
        label: "02 · Sign up",
        width: 628,
        height: 1342,
      },
      {
        src: "/work/zentrade/wireframes/identity.webp",
        alt: "ZenTrade identity verification wireframe",
        label: "03 · Identity",
        width: 628,
        height: 1340,
      },
      {
        src: "/work/zentrade/wireframes/home.webp",
        alt: "ZenTrade home wireframe",
        label: "04 · Home",
        width: 630,
        height: 1342,
      },
      {
        src: "/work/zentrade/wireframes/trading.webp",
        alt: "ZenTrade trading chart wireframe",
        label: "05 · Trading",
        width: 630,
        height: 1342,
      },
      {
        src: "/work/zentrade/wireframes/portfolio.webp",
        alt: "ZenTrade portfolio wireframe",
        label: "06 · Portfolio",
        width: 628,
        height: 1342,
      },
      {
        src: "/work/zentrade/wireframes/notifications.webp",
        alt: "ZenTrade notifications wireframe",
        label: "07 · Notifications",
        width: 646,
        height: 1358,
      },
      {
        src: "/work/zentrade/wireframes/help-center.webp",
        alt: "ZenTrade help center wireframe",
        label: "08 · Help center",
        width: 644,
        height: 1358,
      },
    ],
  },
  screens: {
    darkBg: "#04090F",
    lightBg: "#F3F3F3",
    items: [
      {
        id: "home",
        title: "Home",
        darkSrc: "/work/zentrade/screens/dark/home.webp",
        lightSrc: "/work/zentrade/screens/light/home.webp",
        darkAlt: "ZenTrade home screen, dark mode",
        lightAlt: "ZenTrade home screen, light mode",
        width: 644,
        height: 1356,
        caption:
          "Live index ticker, quick actions and the NIFTY 50 chart on one screen.",
      },
      {
        id: "trading",
        title: "Trading",
        darkSrc: "/work/zentrade/screens/dark/trading.webp",
        lightSrc: "/work/zentrade/screens/light/trading.webp",
        darkAlt: "ZenTrade trading screen, dark mode",
        lightAlt: "ZenTrade trading screen, light mode",
        width: 644,
        height: 1356,
        caption:
          "Price chart with day stats and a buy/sell trend split before you trade.",
      },
      {
        id: "portfolio",
        title: "Portfolio",
        darkSrc: "/work/zentrade/screens/dark/portfolio.webp",
        lightSrc: "/work/zentrade/screens/light/portfolio.webp",
        darkAlt: "ZenTrade portfolio screen, dark mode",
        lightAlt: "ZenTrade portfolio screen, light mode",
        width: 644,
        height: 1358,
        caption: "Invested vs current value with a sortable holdings list.",
      },
    ],
  },
  flows: {
    onboarding: {
      title: "Onboarding",
      intro:
        "Six-step introduction setting experience level, market preferences and sign-in.",
      screens: [
        {
          num: "01",
          src: "/work/zentrade/flows/onboarding-dark/01-splash.webp",
          alt: "ZenTrade onboarding splash screen, dark mode",
          width: 650,
          height: 1358,
        },
        {
          num: "02",
          src: "/work/zentrade/flows/onboarding-dark/02-welcome.webp",
          alt: "ZenTrade onboarding welcome screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "03",
          src: "/work/zentrade/flows/onboarding-dark/03-personalize.webp",
          alt: "ZenTrade onboarding personalization screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "04",
          src: "/work/zentrade/flows/onboarding-dark/04-master-essentials.webp",
          alt: "ZenTrade onboarding essentials screen, dark mode",
          width: 650,
          height: 1358,
        },
        {
          num: "05",
          src: "/work/zentrade/flows/onboarding-dark/05-sign-in-options.webp",
          alt: "ZenTrade onboarding sign-in options screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "06",
          src: "/work/zentrade/flows/onboarding-dark/06-sign-in.webp",
          alt: "ZenTrade sign-in screen, dark mode",
          width: 646,
          height: 1358,
        },
      ],
    },
    signupVerify: {
      title: "Sign-up & identity verification",
      intro:
        "Security came up as the top concern, so verification is part of sign-up rather than an afterthought.",
      screens: [
        {
          num: "01",
          src: "/work/zentrade/flows/signup-verify-dark/01-sign-up.webp",
          alt: "ZenTrade sign-up screen, dark mode",
          width: 646,
          height: 1360,
        },
        {
          num: "02",
          src: "/work/zentrade/flows/signup-verify-dark/02-verify-otp.webp",
          alt: "ZenTrade OTP verification screen, dark mode",
          width: 650,
          height: 1358,
        },
        {
          num: "03",
          src: "/work/zentrade/flows/signup-verify-dark/03-identity.webp",
          alt: "ZenTrade identity details screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "04",
          src: "/work/zentrade/flows/signup-verify-dark/04-verification-mode.webp",
          alt: "ZenTrade selfie and biometric verification screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "05",
          src: "/work/zentrade/flows/signup-verify-dark/05-success.webp",
          alt: "ZenTrade verification complete screen, dark mode",
          width: 646,
          height: 1356,
        },
      ],
    },
    helpAlerts: {
      title: "Help & alerts",
      intro:
        "Configurable market alerts paired with a searchable help center and direct support chat.",
      screens: [
        {
          num: "01",
          src: "/work/zentrade/screens/dark/notifications.webp",
          alt: "ZenTrade notifications feed screen, dark mode",
          width: 646,
          height: 1358,
        },
        {
          num: "02",
          src: "/work/zentrade/screens/dark/help-center.webp",
          alt: "ZenTrade help center screen, dark mode",
          width: 644,
          height: 1358,
        },
        {
          num: "03",
          src: "/work/zentrade/screens/dark/support-chat.webp",
          alt: "ZenTrade support chat screen, dark mode",
          width: 644,
          height: 1358,
        },
      ],
    },
  },
  edgeStates: {
    intro: "Even error screens keep the user oriented with one clear action.",
    screens: [
      {
        src: "/work/zentrade/states/under-maintenance.webp",
        alt: "ZenTrade under maintenance state screen",
        width: 644,
        height: 1358,
      },
      {
        src: "/work/zentrade/states/no-internet.webp",
        alt: "ZenTrade no internet connection state screen",
        width: 646,
        height: 1358,
      },
    ],
  },
  designSystem: {
    heading: "Design system",
    fontName: "Inter",
    logoSrc: "/work/zentrade/brand/zentrade-logo.svg",
    swatches: [
      { name: "Primary", hex: "#5A4DFF", lightText: true },
      { name: "Brand blue", hex: "#1547DD", lightText: true },
      { name: "Secondary", hex: "#090909", lightText: true },
      { name: "Text", hex: "#1E1E1E", lightText: true },
      { name: "Muted text", hex: "#595959", lightText: true },
      { name: "Background", hex: "#F3F3F3", lightText: false },
      { name: "Buy", hex: "#33BF93", lightText: false },
      { name: "Sell", hex: "#C64A61", lightText: true },
    ],
    typeScale: [
      {
        role: "Display",
        sample: "NIFTY 50 · ₹25,223.40",
        size: "28px",
        weight: "700 Bold",
      },
      {
        role: "Heading",
        sample: "Market overview & quick trade",
        size: "20px",
        weight: "600 SemiBold",
      },
      {
        role: "Body",
        sample: "Track live indices, alerts and holdings in one place.",
        size: "16px",
        weight: "400 Regular",
      },
      {
        role: "Caption",
        sample: "UPDATED 14:05 IST · NSE",
        size: "12px",
        weight: "500 Medium",
      },
    ],
  },
  outcome: {
    summary:
      "As a concept study, ZenTrade brings core market monitoring, order entry, alerts and identity verification into a flatter five-tab structure with full dark and light support.",
    nextSteps: [
      "Validate with real usability testing (the survey data was hypothetical).",
      "Test the verification flow for drop-off.",
      "Design the in-app learning content for novice traders.",
    ],
  },
};
