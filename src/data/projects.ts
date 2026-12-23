import imgZenTrade from "../assets/zentrade-card-cover.jpg";
import imgMountainBrew from "figma:asset/431eb795336bfd99c8210ab1dd1ccd27d77a59ff.png";
import imgAirX from "figma:asset/1f205bbc9e941684def733c865e09cc52bf6876a.png";
import imgActivePulse from "figma:asset/a4cf8aee1656fa2ff54c13e29216281cc27a3d80.png";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  studyLabel: string;
  image: string;
  fallbackBg: string;
  bottomCategory: string;
  bottomTitle: string;
  link: string;
  caseStudy?: string;
}

export const projects: ProjectData[] = [
  {
    id: "zentrade",
    title: "ZenTrade",
    category: "A TRADING APP",
    studyLabel: "UI Case Study",
    image: imgZenTrade,
    fallbackBg: "#1a3a8f",
    bottomCategory: "SEAMLESS TRADING PLATFORM",
    bottomTitle: "ZenTrade",
    link: "https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design",
    caseStudy: "/work/zentrade",
  },
  {
    id: "mountainbrew",
    title: "Mountain\nBrew",
    category: "CAFE MOBILE APP",
    studyLabel: "UI Case Study",
    image: imgMountainBrew,
    fallbackBg: "#1e2d5a",
    bottomCategory: "CAFE MOBILE APP CASE STUDY",
    bottomTitle: "Mountain Brew",
    link: "https://www.behance.net/gallery/213575215/Cafe-Mobile-App-Case-Study",
  },
  {
    id: "airx",
    title: "AirX",
    category: "AIRLINE WEBSITE",
    studyLabel: "UI Case Study",
    image: imgAirX,
    fallbackBg: "#2563eb",
    bottomCategory: "PREDICT WEBSITE REDESIGN",
    bottomTitle: "AirX",
    link: "https://www.behance.net/gallery/217897693/AirX-Airline-Website-Design",
  },
  {
    id: "activepulse",
    title: "ActivePulse",
    category: "FITNESS APP",
    studyLabel: "UI Case Study",
    image: imgActivePulse,
    fallbackBg: "#dc2626",
    bottomCategory: "HUGGL 2.0 · CASE STUDY",
    bottomTitle: "ActivePulse",
    link: "https://www.behance.net/gallery/204619533/ActivePulse-Fitness-Tracking-App-design",
  },
];
