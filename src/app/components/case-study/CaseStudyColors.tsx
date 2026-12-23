import { useEffect } from "react";
import type { CaseStudyColorSwatch } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyColorsProps {
  swatches: CaseStudyColorSwatch[];
  typeface?: string;
}

export function CaseStudyColors({ swatches, typeface }: CaseStudyColorsProps) {
  useEffect(() => {
    if (typeface !== "Poppins") return;
    const id = "google-font-poppins-specimen";
    if (document.getElementById(id)) return;

    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap";
    document.head.appendChild(link);
  }, [typeface]);

  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Palette
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-10">
          {typeface ? "Colours and typeface" : "Colours"}
        </h2>

        <div
          className={`grid grid-cols-2 sm:grid-cols-3 ${
            swatches.length >= 5 ? "lg:grid-cols-5" : ""
          } gap-4`}
        >
          {swatches.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-[22px] p-5 h-28 flex flex-col justify-between border shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
              style={{
                backgroundColor: swatch.hex,
                color: swatch.lightText ? "#FFFFFF" : "#1E1E1E",
                borderColor: swatch.lightText
                  ? "rgba(255, 255, 255, 0.12)"
                  : "rgba(49, 49, 49, 0.12)",
              }}
            >
              <span className="text-[11px] uppercase tracking-[0.08em] font-medium">
                {swatch.hex}
              </span>
              <span className="text-[14px] font-medium">{swatch.name}</span>
            </div>
          ))}
        </div>

        {typeface && (
          <div className="mt-12 pt-10 border-t border-[#e8e8e8]">
            <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
              Typeface
            </h3>
            <p
              className="text-7xl sm:text-8xl font-bold tracking-tight leading-none text-[#313131]"
              style={{ fontFamily: `'${typeface}', sans-serif` }}
            >
              Aa
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
              {typeface}
            </p>
          </div>
        )}
      </div>
    </RevealSection>
  );
}
