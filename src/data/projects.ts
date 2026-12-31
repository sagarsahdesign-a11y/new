import imgZenTrade from "../assets/zentrade-card-cover.jpg";
import imgMountainBrew from "../assets/mountainbrew-card-cover.jpg";
import imgAirX from "../assets/airx-card-cover.jpg";
import imgActivePulse from "../assets/activepulse-card-cover.jpg";
import imgZumlo from "../assets/zumlo-card-cover.jpg";
import imgShieldUX from "../assets/shieldux-uiux-cover.jpg";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  label?: string;
  description?: string;
  studyLabel: string;
  image: string;
  fallbackBg: string;
  bottomCategory: string;
  bottomTitle: string;
  link: string;
  caseStudy?: string;
  lightCover?: boolean;
}

export const projects: ProjectData[] = [
  {
    id: "zumlo",
    title: "Zumlo 2.0",
    category: "WELLNESS & MOOD APP",
    label: "Client Project",
    description: "Making daily mental wellness tracking simpler.",
    studyLabel: "UI Case Study",
    image: imgZumlo,
    fallbackBg: "#043A4E",
    bottomCategory: "MOOD & STRESS TRACKER",
    bottomTitle: "Zumlo 2.0",
    link: "https://www.behance.net/sagarsahdesign",
    caseStudy: "/work/zumlo",
    lightCover: true,
  },
  {
    id: "shieldux",
    title: "ShieldUX",
    category: "UX & SECURITY TOOL",
    label: "Live Product",
    description: "Bringing accessibility, usability and security checks into one tool.",
    studyLabel: "Live Product",
    image: imgShieldUX,
    fallbackBg: "#111111",
    bottomCategory: "LIVE PRODUCT",
    bottomTitle: "ShieldUX",
    link: "https://shield-ux.vercel.app/",
    lightCover: false,
  },
  {
    id: "zentrade",
    title: "ZenTrade",
    category: "A TRADING APP",
    label: "Independent Project",
    description: "Simplifying stock trading for Indian investors.",
    studyLabel: "UI Case Study",
    image: imgZenTrade,
    fallbackBg: "#1a3a8f",
    bottomCategory: "SEAMLESS TRADING PLATFORM",
    bottomTitle: "ZenTrade",
    link: "https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design",
    caseStudy: "/work/zentrade",
    lightCover: true,
  },
  {
    id: "mountainbrew",
    title: "Mountain\nBrew",
    category: "CAFE MOBILE APP",
    label: "Concept Case Study",
    description: "Streamlining mobile coffee ordering and pickup.",
    studyLabel: "UI Case Study",
    image: imgMountainBrew,
    fallbackBg: "#1e2d5a",
    bottomCategory: "CAFE MOBILE APP CASE STUDY",
    bottomTitle: "Mountain Brew",
    link: "https://www.behance.net/gallery/213575215/Cafe-Mobile-App-Case-Study",
    caseStudy: "/work/mountainbrew",
    lightCover: true,
  },
  {
    id: "airx",
    title: "AirX",
    category: "AIRLINE WEBSITE",
    label: "Concept Case Study",
    description: "Redesigning flight booking and seat selection flows.",
    studyLabel: "UI Case Study",
    image: imgAirX,
    fallbackBg: "#2563eb",
    bottomCategory: "AIRLINE WEBSITE DESIGN",
    bottomTitle: "AirX",
    link: "https://www.behance.net/gallery/217897693/AirX-Airline-Website-Design",
    caseStudy: "/work/airx",
    lightCover: true,
  },
  {
    id: "activepulse",
    title: "ActivePulse",
    category: "FITNESS APP",
    label: "Concept Case Study",
    description: "Making daily fitness and recovery tracking clearer.",
    studyLabel: "UI Case Study",
    image: imgActivePulse,
    fallbackBg: "#dc2626",
    bottomCategory: "FITNESS TRACKING APP",
    bottomTitle: "ActivePulse",
    link: "https://www.behance.net/gallery/204619533/ActivePulse-Fitness-Tracking-App-design",
    caseStudy: "/work/activepulse",
    lightCover: true,
  },
];
