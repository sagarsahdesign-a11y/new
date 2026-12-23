import type { CaseStudyDesignSystemData } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyDesignSystemProps {
  designSystem: CaseStudyDesignSystemData;
  title: string;
}

export function CaseStudyDesignSystem({
  designSystem,
  title,
}: CaseStudyDesignSystemProps) {
  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          {designSystem.heading}
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-12">
          Logo, colors &amp; type
        </h2>

        {/* Logo tiles */}
        <div className="mb-12">
          <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
            Logo
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <div className="h-32 rounded-[22px] border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center justify-center p-6">
              <img
                src={designSystem.logoSrc}
                alt={`${title} logo on white background`}
                width={180}
                height={48}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div
              className="h-32 rounded-[22px] border border-[#e8e8e8] shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center justify-center p-6"
              style={{ backgroundColor: "#04090F" }}
            >
              <img
                src={designSystem.logoSrc}
                alt={`${title} logo on dark #04090F background`}
                width={180}
                height={48}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Color swatches */}
        <div className="mb-14">
          <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
            Colors
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {designSystem.swatches.map((swatch) => (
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
        </div>

        {/* Inter Type Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium mb-4">
              Type
            </h3>
            <p
              className="text-7xl sm:text-8xl lg:text-9xl font-bold tracking-tight leading-none text-[#313131]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Aa
            </p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium">
              {designSystem.fontName}
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#e8e8e8]">
            {designSystem.typeScale.map((row) => (
              <div
                key={row.role}
                className="py-5 border-b border-[#e8e8e8] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-1">
                    {row.role}
                  </span>
                  <p
                    className="leading-snug text-[#313131]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: row.size,
                      fontWeight:
                        row.role === "Display"
                          ? 700
                          : row.role === "Heading"
                          ? 600
                          : row.role === "Caption"
                          ? 500
                          : 400,
                    }}
                  >
                    {row.sample}
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium shrink-0">
                  {row.size} &middot; {row.weight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
