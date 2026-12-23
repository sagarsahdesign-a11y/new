import { useState } from "react";
import type { CaseStudyScreensData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyScreensProps {
  screens: CaseStudyScreensData;
  accent: string;
}

export function CaseStudyScreens({ screens, accent }: CaseStudyScreensProps) {
  const [screenMode, setScreenMode] = useState<"dark" | "light">("dark");
  const isLightScreens = screenMode === "light";

  return (
    <RevealSection
      aria-label="Dark and light screens"
      className="w-full py-14 md:py-20 transition-colors duration-200"
      style={{
        backgroundColor: isLightScreens ? screens.lightBg : screens.darkBg,
        color: isLightScreens ? "#313131" : "#FFFFFF",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="text-[11px] uppercase tracking-[0.08em] font-medium block mb-3"
              style={{
                color: isLightScreens ? "#6f6f6f" : "rgba(255,255,255,0.68)",
              }}
            >
              Screens
            </span>
            <h2
              className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15]"
              style={{ color: isLightScreens ? "#313131" : "#FFFFFF" }}
            >
              Screens: dark and light
            </h2>
          </div>

          <div
            role="group"
            aria-label="Screen appearance"
            className="inline-flex rounded-full border p-1 self-start sm:self-auto"
            style={{
              borderColor: isLightScreens
                ? "rgba(49,49,49,0.2)"
                : "rgba(255,255,255,0.22)",
            }}
          >
            <button
              type="button"
              aria-pressed={screenMode === "dark"}
              onClick={() => setScreenMode("dark")}
              className="rounded-full px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor:
                  screenMode === "dark" ? accent : "transparent",
                color:
                  screenMode === "dark"
                    ? "#FFFFFF"
                    : isLightScreens
                    ? "#313131"
                    : "rgba(255,255,255,0.75)",
                outlineColor: accent,
              }}
            >
              Dark
            </button>
            <button
              type="button"
              aria-pressed={screenMode === "light"}
              onClick={() => setScreenMode("light")}
              className="rounded-full px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor:
                  screenMode === "light" ? accent : "transparent",
                color:
                  screenMode === "light"
                    ? "#FFFFFF"
                    : isLightScreens
                    ? "#313131"
                    : "rgba(255,255,255,0.75)",
                outlineColor: accent,
              }}
            >
              Light
            </button>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Dark and light screen showcase"
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 pr-10 min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:pb-0 min-[900px]:pr-0 items-end focus-visible:outline-2 focus-visible:outline-offset-4 rounded-[12px]"
        >
          {screens.items.map((screen) => (
            <figure
              key={screen.id}
              className="shrink-0 w-[250px] snap-start min-[900px]:w-full flex flex-col items-center text-center"
            >
              <div className="relative w-full max-w-[320px]">
                <img
                  src={screen.darkSrc}
                  alt={screen.darkAlt}
                  width={screen.width}
                  height={screen.height}
                  loading="lazy"
                  aria-hidden={isLightScreens}
                  className={`w-full h-auto block transition-opacity duration-200 ${
                    isLightScreens ? "opacity-0" : "opacity-100"
                  }`}
                />
                <img
                  src={screen.lightSrc}
                  alt={screen.lightAlt}
                  width={screen.width}
                  height={screen.height}
                  loading="lazy"
                  aria-hidden={!isLightScreens}
                  className={`absolute inset-0 w-full h-auto block transition-opacity duration-200 ${
                    isLightScreens ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
              <figcaption
                className="mt-5 text-[14px] md:text-[15px] max-w-[320px] leading-[1.5]"
                style={{
                  color: isLightScreens
                    ? "#5f5f5f"
                    : "rgba(255,255,255,0.82)",
                }}
              >
                {screen.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
