import type { CaseStudyData } from "./types";

export const activepulseCaseStudy: CaseStudyData = {
  slug: "activepulse",
  accent: "#4B3FA7",
  seoTitle: "ActivePulse Case Study — Sagar Shah",
  seoDescription:
    "Design the ActivePulse fitness tracking app to help users set and achieve their fitness goals. The app should offer a variety of features, including step counting, a fitness coach, music integration for different activities, and support for various exercises and sports.",
  hero: {
    title: "ActivePulse",
    meta: "2024 · Fitness app · UI case study",
    behanceUrl:
      "https://www.behance.net/gallery/204619533/ActivePulse-Fitness-Tracking-App-design",
    cover: "/work/activepulse/hero/cover.webp",
    coverAlt:
      "ActivePulse fitness tracking app hero showcase displaying mobile screens",
    coverWidth: 1372,
    coverHeight: 880,
    facts: [
      { label: "Type", value: "Fitness mobile app" },
      { label: "Platform", value: "Mobile" },
      { label: "Tools", value: "Figma, Illustrator, Photoshop" },
      { label: "Year", value: "2024" },
    ],
  },
  overview: {
    paragraphs: [
      "Design the ActivePulse fitness tracking app to help users set and achieve their fitness goals. The app should offer a variety of features, including step counting, a fitness coach, music integration for different activities, and support for various exercises and sports.",
    ],
  },
  personas: [
    {
      initials: "ET",
      name: "Emily Thompson",
      subtitle: "28 · Female · Marketing Manager · New York City, NY",
      background: [
        "Emily works long hours and has a busy social life, making it challenging to find time for fitness.",
        "She enjoys listening to music during her workouts and prefers guided exercises.",
        "Emily is looking to improve her overall fitness and reduce stress.",
      ],
      goals: [
        "Maintain a consistent workout routine.",
        "Reduce stress and improve mental well-being.",
        "Track her fitness progress and set achievable goals.",
      ],
      needs: [
        "Easy-to-follow workout plans.",
        "Music that matches her workout intensity and mood.",
        "Stress-relief techniques and guided breathing exercises.",
      ],
    },
    {
      initials: "CR",
      name: "Carlos Rodriguez",
      subtitle: "35 · Male · Software Developer · Austin, TX",
      background: [
        "Carlos has a sedentary job and wants to stay active.",
        "He enjoys playing tennis and swimming during his free time.",
        "Carlos is tech-savvy and appreciates data-driven insights.",
      ],
      goals: [
        "Stay active and maintain a healthy lifestyle.",
        "Improve his tennis and swimming performance.",
        "Monitor his fitness progress with detailed metrics.",
      ],
      needs: [
        "Activity tracking for sports like tennis and swimming.",
        "Detailed performance metrics and progress reports.",
        "Engaging and diverse workout plans to maintain interest.",
      ],
    },
  ],
  paperWireframes: {
    intro:
      "Nine screens sketched on paper first, from the splash screen to the profile.",
    image: {
      src: "/work/activepulse/sketch/paper-wireframes.webp",
      alt: "ActivePulse paper wireframe sketches covering nine screens from splash to profile",
      width: 1341,
      height: 961,
    },
  },
  process: {
    comparisons: [
      {
        title: "Today",
        wireframe: {
          src: "/work/activepulse/wireframes/05-today.webp",
          alt: "ActivePulse Today screen low-fidelity wireframe",
          width: 626,
          height: 1354,
        },
        final: {
          src: "/work/activepulse/screens/05-today.webp",
          alt: "ActivePulse Today screen final UI",
          width: 632,
          height: 1354,
        },
      },
      {
        title: "Find your activity",
        wireframe: {
          src: "/work/activepulse/wireframes/06-find-activity.webp",
          alt: "ActivePulse Find your activity screen low-fidelity wireframe",
          width: 628,
          height: 1354,
        },
        final: {
          src: "/work/activepulse/screens/06-find-activity.webp",
          alt: "ActivePulse Find your activity screen final UI",
          width: 630,
          height: 1354,
        },
      },
    ],
    wireframes: [
      {
        src: "/work/activepulse/wireframes/01-splash.webp",
        alt: "ActivePulse splash screen wireframe",
        label: "01 Splash",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/02-sign-up.webp",
        alt: "ActivePulse sign up screen wireframe",
        label: "02 Sign up",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/03-select-units.webp",
        alt: "ActivePulse select units screen wireframe",
        label: "03 Select units",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/04-device-setup.webp",
        alt: "ActivePulse device setup screen wireframe",
        label: "04 Device setup",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/05-today.webp",
        alt: "ActivePulse Today screen wireframe",
        label: "05 Today",
        width: 626,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/06-find-activity.webp",
        alt: "ActivePulse find activity screen wireframe",
        label: "06 Find activity",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/07-coach-featured.webp",
        alt: "ActivePulse coach screen wireframe",
        label: "07 Coach",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/08-coach-instructors.webp",
        alt: "ActivePulse instructors screen wireframe",
        label: "08 Instructors",
        width: 628,
        height: 1354,
      },
      {
        src: "/work/activepulse/wireframes/09-profile.webp",
        alt: "ActivePulse profile screen wireframe",
        label: "09 Profile",
        width: 628,
        height: 1354,
      },
    ],
  },
  finalScreens: {
    groups: [
      {
        title: "Getting started",
        description:
          "Sign up, choose units, then use the phone alone or connect a smartwatch or tracker.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/activepulse/screens/01-splash.webp",
            alt: "ActivePulse splash screen",
            width: 630,
            height: 1354,
            label: "01",
          },
          {
            src: "/work/activepulse/screens/02-sign-up.webp",
            alt: "ActivePulse sign up screen",
            width: 630,
            height: 1354,
            label: "02",
          },
          {
            src: "/work/activepulse/screens/03-select-units.webp",
            alt: "ActivePulse select units screen",
            width: 630,
            height: 1354,
            label: "03",
          },
          {
            src: "/work/activepulse/screens/04-device-setup.webp",
            alt: "ActivePulse device setup screen",
            width: 630,
            height: 1354,
            label: "04",
          },
        ],
      },
      {
        title: "Tracking",
        description:
          "Steps, distance, calories and sleep on one screen, with activities sorted by popular, moderate and intensive.",
        desktopCols: 2,
        screens: [
          {
            src: "/work/activepulse/screens/05-today.webp",
            alt: "ActivePulse Today tracking dashboard screen",
            width: 632,
            height: 1354,
            label: "05",
          },
          {
            src: "/work/activepulse/screens/06-find-activity.webp",
            alt: "ActivePulse Find your activity screen",
            width: 630,
            height: 1354,
            label: "06",
          },
        ],
      },
      {
        title: "Coach and community",
        description:
          "Workouts, sleep and stress sessions, instructors, and a profile with family, friends and groups.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/activepulse/screens/07-coach-mindfulness.webp",
            alt: "ActivePulse coach mindfulness screen",
            width: 624,
            height: 1352,
            label: "07",
          },
          {
            src: "/work/activepulse/screens/08-coach-workout.webp",
            alt: "ActivePulse coach workout screen",
            width: 622,
            height: 1352,
            label: "08",
          },
          {
            src: "/work/activepulse/screens/09-coach-instructors.webp",
            alt: "ActivePulse coach instructors screen",
            width: 622,
            height: 1352,
            label: "09",
          },
          {
            src: "/work/activepulse/screens/10-profile.webp",
            alt: "ActivePulse profile screen",
            width: 624,
            height: 1352,
            label: "10",
          },
        ],
      },
    ],
  },
  mockups: [
    {
      src: "/work/activepulse/mockups/01-splash-sign-up.webp",
      alt: "ActivePulse splash and sign up mockup",
      width: 1100,
      height: 687,
    },
    {
      src: "/work/activepulse/mockups/02-select-units.webp",
      alt: "ActivePulse select units mockup",
      width: 780,
      height: 683,
    },
    {
      src: "/work/activepulse/mockups/03-device-setup.webp",
      alt: "ActivePulse device setup mockup",
      width: 940,
      height: 330,
    },
    {
      src: "/work/activepulse/mockups/04-activity-today.webp",
      alt: "ActivePulse activity and Today dashboard mockup",
      width: 1100,
      height: 689,
    },
    {
      src: "/work/activepulse/mockups/05-coach.webp",
      alt: "ActivePulse coach mockup",
      width: 626,
      height: 426,
    },
    {
      src: "/work/activepulse/mockups/06-instructors-profile.webp",
      alt: "ActivePulse instructors and profile mockup",
      width: 614,
      height: 426,
    },
  ],
};
