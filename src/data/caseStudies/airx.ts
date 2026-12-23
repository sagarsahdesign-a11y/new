import type { CaseStudyData } from "./types";

export const airxCaseStudy: CaseStudyData = {
  slug: "airx",
  accent: "#0077CC",
  seoTitle: "AirX Case Study — Sagar Shah",
  seoDescription:
    "AirX is an airline website design that brings trip search, recent bookings and account tasks together on one dashboard.",
  hero: {
    title: "AirX",
    meta: "2025 · Airline website · UI design",
    behanceUrl:
      "https://www.behance.net/gallery/217897693/AirX-Airline-Website-Design",
    cover: "/work/airx/hero/cover.webp",
    coverAlt: "AirX airline website dashboard hero showcase",
    coverWidth: 1372,
    coverHeight: 938,
    facts: [
      { label: "Type", value: "Airline website design" },
      { label: "Platform", value: "Web" },
      { label: "Tool", value: "Figma" },
      { label: "Year", value: "2025" },
    ],
  },
  overview: {
    paragraphs: [
      "AirX is an airline website design that brings trip search, recent bookings and account tasks together on one dashboard.",
    ],
  },
  dashboard: {
    image: {
      src: "/work/airx/screens/dashboard.webp",
      alt: "AirX airline website full dashboard screen",
      width: 1142,
      height: 738,
    },
  },
  designDetails: [
    {
      number: "01",
      title: "Plan your trip",
      description:
        "From, To and date sit in a single search bar over the hero image, with one clear Search button.",
      image: {
        src: "/work/airx/details/01-trip-search.webp",
        alt: "AirX trip search bar with From, To, date, and Search button",
        width: 880,
        height: 287,
      },
    },
    {
      number: "02",
      title: "Recent bookings",
      description:
        "Each booking card shows the route and date, with an arrow to open it. An offer card sits beside them.",
      image: {
        src: "/work/airx/details/02-recent-bookings.webp",
        alt: "AirX recent bookings cards beside an offer card",
        width: 904,
        height: 263,
      },
    },
    {
      number: "03",
      title: "Side navigation",
      description:
        "Booking, check-in, passenger details, contacts and flight details stay one click away, each with an icon and a label.",
      image: {
        src: "/work/airx/details/03-sidebar.webp",
        alt: "AirX side navigation bar with booking, check-in, passenger, contacts, and flight details links",
        width: 170,
        height: 670,
      },
    },
  ],
  colors: [
    { name: "Search blue", hex: "#0096FC", lightText: true },
    { name: "Date yellow", hex: "#FFE700", lightText: false },
    { name: "White", hex: "#FFFFFF", lightText: false },
  ],
};
