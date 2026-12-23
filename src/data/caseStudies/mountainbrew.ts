import type { CaseStudyData } from "./types";

export const mountainbrewCaseStudy: CaseStudyData = {
  slug: "mountainbrew",
  accent: "#1D4E89",
  seoTitle: "Mountain Brew Case Study — Sagar Shah",
  seoDescription:
    "Design a mobile app for a local cafe that allows customers to order food and drinks, view the menu, and earn rewards for their purchases.",
  hero: {
    title: "Mountain Brew",
    meta: "2024 · Cafe mobile app · UX case study",
    behanceUrl:
      "https://www.behance.net/gallery/213575215/Cafe-Mobile-App-Case-Study",
    cover: "/work/mountainbrew/hero/cover.webp",
    coverAlt: "Mountain Brew cafe mobile app hero showcase",
    coverWidth: 982,
    coverHeight: 793,
    coverMaxWidth: 982,
    facts: [
      { label: "Type", value: "Cafe mobile app" },
      { label: "Platform", value: "Mobile" },
      { label: "Tools", value: "Figma, Illustrator, Photoshop" },
      { label: "Year", value: "2024" },
    ],
  },
  overview: {
    paragraphs: [],
    labeledParagraphs: [
      {
        label: "Objective",
        text: "Design a mobile app for a local cafe that allows customers to order food and drinks, view the menu, and earn rewards for their purchases.",
      },
      {
        label: "Target audience",
        text: "The app is aimed at frequent cafe visitors, including students, professionals, and locals who enjoy ordering coffee, food, and other beverages on the go. These users typically appreciate convenience, speed, and the ability to customize their orders. Additionally, the rewards program will appeal to regular customers who seek benefits for their loyalty.",
      },
    ],
  },
  processSteps: [
    {
      number: "01",
      title: "Understand",
      body: "Understand requirements, create personas, define use cases.",
    },
    {
      number: "02",
      title: "Research",
      body: "Analyze competitors, create personas, focus on guidelines.",
    },
    {
      number: "03",
      title: "Prototype",
      body: "Design wireframes, create medium fidelity, define guidance.",
    },
    {
      number: "04",
      title: "Design",
      body: "Design screens, create high fidelity.",
    },
  ],
  personas: [
    {
      initials: "E",
      name: 'Emma, "Coffee Enthusiast"',
      subtitle: "28 · Marketing Professional",
      sections: [
        {
          heading: "Goals",
          items: [
            "Wants a quick and seamless way to order her favorite coffee, especially during busy workdays. Loves being rewarded for her frequent visits.",
          ],
        },
        {
          heading: "Frustrations",
          items: [
            "Annoyed by waiting in long lines, unclear menus, and errors in order customization.",
          ],
        },
        {
          heading: "App preferences",
          items: [
            "Prefers an easy-to-navigate app with clear customization options, fast checkout, and rewards for loyalty.",
          ],
        },
      ],
    },
    {
      initials: "R",
      name: 'Rahul, "Student on the Go"',
      subtitle: "21 · University Student",
      sections: [
        {
          heading: "Goals",
          items: [
            "Looks for affordable food and drinks, appreciates discounts, and likes ordering ahead to save time.",
          ],
        },
        {
          heading: "Frustrations",
          items: [
            "Finds it annoying when he can't track his order status or when deals are not clearly advertised.",
          ],
        },
        {
          heading: "App preferences",
          items: [
            "Values a rewards program that offers discounts and easy reordering of his usual items.",
          ],
        },
      ],
    },
    {
      initials: "J",
      name: 'John, "Casual Visitor"',
      subtitle: "35 · Freelance Designer",
      sections: [
        {
          heading: "Goals",
          items: [
            "Wants a laid-back cafe experience, sometimes prefers to browse the menu at his leisure.",
          ],
        },
        {
          heading: "Frustrations",
          items: [
            "Dislikes cluttered app interfaces, wants an aesthetically pleasing design that reflects the cafe's branding.",
          ],
        },
        {
          heading: "App preferences",
          items: [
            "Simple design with easy navigation, detailed menu descriptions, and customization options.",
          ],
        },
      ],
    },
  ],
  userFlow: {
    steps: [
      "Open app",
      "Splash screen",
      "Log in or sign up",
      "Home",
      "Menu",
      "Cart",
      "Checkout",
      "Payment",
      "Place order",
      "Order confirmed",
      "Track your order",
    ],
    note: "If the customer does not place the order, they return to the cart.",
  },
  informationArchitecture: [
    {
      title: "Home",
      items: ["Profile", "Search", "Delivery", "Menu", "Cart", "Community"],
    },
    {
      title: "Menu",
      items: ["Search bar", "Category", "Coffee", "Pizza", "Cold coffee"],
    },
    {
      title: "Cart",
      items: ["Checkout", "Payment", "Place order", "Track order"],
    },
    {
      title: "Community",
      items: ["Profile", "Notifications"],
    },
    {
      title: "Side menu",
      items: [
        "Profile",
        "Orders",
        "Track order",
        "Notifications",
        "My address",
        "Add cards",
        "Settings",
        "Send feedback",
      ],
    },
  ],
  paperWireframes: {
    intro:
      "Taking the time to draft iterations of each screen of the app on paper ensured that the elements that made it to digital wireframes would be well-suited to address user pain points.",
    images: [
      {
        src: "/work/mountainbrew/sketches/01-onboarding.webp",
        alt: "Mountain Brew paper wireframe sketches for onboarding screens",
        width: 884,
        height: 674,
      },
      {
        src: "/work/mountainbrew/sketches/02-ordering.webp",
        alt: "Mountain Brew paper wireframe sketches for ordering screens",
        width: 886,
        height: 700,
      },
      {
        src: "/work/mountainbrew/sketches/03-orders-profile.webp",
        alt: "Mountain Brew paper wireframe sketches for orders and profile screens",
        width: 886,
        height: 648,
      },
    ],
  },
  process: {
    comparisons: [
      {
        title: "Home",
        wireframe: {
          src: "/work/mountainbrew/wireframes/03-home.webp",
          alt: "Mountain Brew home screen low-fidelity wireframe",
          width: 538,
          height: 1172,
        },
        final: {
          src: "/work/mountainbrew/screens/05-home.webp",
          alt: "Mountain Brew home screen final UI",
          width: 538,
          height: 1170,
        },
      },
      {
        title: "Track order",
        wireframe: {
          src: "/work/mountainbrew/wireframes/08-track-order.webp",
          alt: "Mountain Brew track order screen low-fidelity wireframe",
          width: 538,
          height: 1170,
        },
        final: {
          src: "/work/mountainbrew/screens/13-track-order.webp",
          alt: "Mountain Brew track order screen final UI",
          width: 538,
          height: 1172,
        },
      },
    ],
    wireframes: [
      {
        src: "/work/mountainbrew/wireframes/01-create-account.webp",
        alt: "Mountain Brew create account wireframe",
        label: "01 Create account",
        width: 538,
        height: 1170,
      },
      {
        src: "/work/mountainbrew/wireframes/02-sign-in.webp",
        alt: "Mountain Brew sign in wireframe",
        label: "02 Sign in",
        width: 538,
        height: 1170,
      },
      {
        src: "/work/mountainbrew/wireframes/03-home.webp",
        alt: "Mountain Brew home wireframe",
        label: "03 Home",
        width: 538,
        height: 1172,
      },
      {
        src: "/work/mountainbrew/wireframes/04-menu.webp",
        alt: "Mountain Brew menu wireframe",
        label: "04 Menu",
        width: 538,
        height: 1170,
      },
      {
        src: "/work/mountainbrew/wireframes/05-category.webp",
        alt: "Mountain Brew category wireframe",
        label: "05 Category",
        width: 538,
        height: 1172,
      },
      {
        src: "/work/mountainbrew/wireframes/06-item-details.webp",
        alt: "Mountain Brew item details wireframe",
        label: "06 Item details",
        width: 538,
        height: 1170,
      },
      {
        src: "/work/mountainbrew/wireframes/07-payment.webp",
        alt: "Mountain Brew payment wireframe",
        label: "07 Payment",
        width: 538,
        height: 1172,
      },
      {
        src: "/work/mountainbrew/wireframes/08-track-order.webp",
        alt: "Mountain Brew track order wireframe",
        label: "08 Track order",
        width: 538,
        height: 1170,
      },
      {
        src: "/work/mountainbrew/wireframes/09-orders.webp",
        alt: "Mountain Brew my orders wireframe",
        label: "09 My orders",
        width: 538,
        height: 1172,
      },
      {
        src: "/work/mountainbrew/wireframes/10-profile.webp",
        alt: "Mountain Brew profile wireframe",
        label: "10 Profile",
        width: 538,
        height: 1170,
      },
    ],
  },
  finalScreens: {
    groups: [
      {
        title: "Getting started",
        description:
          "Sign up or sign in, verify by code, then share a location for delivery.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/mountainbrew/screens/01-create-account.webp",
            alt: "Mountain Brew create account screen",
            width: 538,
            height: 1172,
            label: "01",
          },
          {
            src: "/work/mountainbrew/screens/02-verify-code.webp",
            alt: "Mountain Brew verify code screen",
            width: 538,
            height: 1172,
            label: "02",
          },
          {
            src: "/work/mountainbrew/screens/03-sign-in.webp",
            alt: "Mountain Brew sign in screen",
            width: 538,
            height: 1172,
            label: "03",
          },
          {
            src: "/work/mountainbrew/screens/04-location.webp",
            alt: "Mountain Brew location sharing screen",
            width: 538,
            height: 1172,
            label: "04",
          },
        ],
      },
      {
        title: "Browse and choose",
        description:
          "Offers, reward progress and categories sit on Home, with coins shown on each item.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/mountainbrew/screens/05-home.webp",
            alt: "Mountain Brew home screen",
            width: 538,
            height: 1170,
            label: "05",
          },
          {
            src: "/work/mountainbrew/screens/06-menu.webp",
            alt: "Mountain Brew menu screen",
            width: 538,
            height: 1170,
            label: "06",
          },
          {
            src: "/work/mountainbrew/screens/07-category.webp",
            alt: "Mountain Brew category screen",
            width: 538,
            height: 1172,
            label: "07",
          },
          {
            src: "/work/mountainbrew/screens/08-item-details.webp",
            alt: "Mountain Brew item details screen",
            width: 538,
            height: 1172,
            label: "08",
          },
        ],
      },
      {
        title: "Cart and payment",
        description:
          "Redeem coins in the cart, then pay by cash, card or PayPal.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/mountainbrew/screens/09-cart.webp",
            alt: "Mountain Brew cart screen",
            width: 538,
            height: 1174,
            label: "09",
          },
          {
            src: "/work/mountainbrew/screens/10-payment.webp",
            alt: "Mountain Brew payment screen",
            width: 538,
            height: 1172,
            label: "10",
          },
          {
            src: "/work/mountainbrew/screens/11-add-card.webp",
            alt: "Mountain Brew add card screen",
            width: 538,
            height: 1172,
            label: "11",
          },
          {
            src: "/work/mountainbrew/screens/12-payment-success.webp",
            alt: "Mountain Brew payment success screen",
            width: 540,
            height: 1172,
            label: "12",
          },
        ],
      },
      {
        title: "Track and reorder",
        description:
          "Follow the order live, message the courier, and reorder from history.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/mountainbrew/screens/13-track-order.webp",
            alt: "Mountain Brew track order screen",
            width: 538,
            height: 1172,
            label: "13",
          },
          {
            src: "/work/mountainbrew/screens/14-message-courier.webp",
            alt: "Mountain Brew message courier screen",
            width: 538,
            height: 1172,
            label: "14",
          },
          {
            src: "/work/mountainbrew/screens/15-orders-ongoing.webp",
            alt: "Mountain Brew ongoing orders screen",
            width: 540,
            height: 1172,
            label: "15",
          },
          {
            src: "/work/mountainbrew/screens/16-orders-history.webp",
            alt: "Mountain Brew order history screen",
            width: 538,
            height: 1172,
            label: "16",
          },
        ],
      },
      {
        title: "Profile and reviews",
        description:
          "Saved addresses, cafe reviews and order updates in one place.",
        desktopCols: 4,
        screens: [
          {
            src: "/work/mountainbrew/screens/17-profile.webp",
            alt: "Mountain Brew profile screen",
            width: 538,
            height: 1172,
            label: "17",
          },
          {
            src: "/work/mountainbrew/screens/18-addresses.webp",
            alt: "Mountain Brew saved addresses screen",
            width: 538,
            height: 1172,
            label: "18",
          },
          {
            src: "/work/mountainbrew/screens/19-reviews.webp",
            alt: "Mountain Brew cafe reviews screen",
            width: 538,
            height: 1172,
            label: "19",
          },
          {
            src: "/work/mountainbrew/screens/20-notifications.webp",
            alt: "Mountain Brew notifications screen",
            width: 538,
            height: 1172,
            label: "20",
          },
        ],
      },
    ],
  },
  colors: [
    { name: "Blue", hex: "#4A90E2", lightText: true },
    { name: "Deep blue", hex: "#1D4E89", lightText: true },
    { name: "Light grey", hex: "#F0F0F0", lightText: false },
    { name: "Black", hex: "#000000", lightText: true },
    { name: "Cyan", hex: "#00C7FF", lightText: false },
  ],
  typeface: "Poppins",
  mockups: [
    {
      src: "/work/mountainbrew/mockups/01-splash.webp",
      alt: "Mountain Brew splash screen mockup",
      width: 982,
      height: 638,
    },
    {
      src: "/work/mountainbrew/mockups/02-home.webp",
      alt: "Mountain Brew home screen mockup",
      width: 982,
      height: 338,
    },
    {
      src: "/work/mountainbrew/mockups/03-item-details.webp",
      alt: "Mountain Brew item details mockup",
      width: 982,
      height: 667,
    },
    {
      src: "/work/mountainbrew/mockups/04-home-reviews-cart.webp",
      alt: "Mountain Brew home, reviews, and cart mockup",
      width: 982,
      height: 746,
    },
  ],
};
