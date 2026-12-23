import type { CaseStudyImageItem } from "../../../data/caseStudies/types";
import { RevealSection } from "./RevealSection";

interface CaseStudyPaperWireframesProps {
  intro: string;
  image?: CaseStudyImageItem;
  images?: CaseStudyImageItem[];
}

export function CaseStudyPaperWireframes({
  intro,
  image,
  images,
}: CaseStudyPaperWireframesProps) {
  const list = images && images.length > 0 ? images : image ? [image] : [];
  if (list.length === 0) return null;

  return (
    <RevealSection className="py-14 md:py-20 border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f] font-medium block mb-3">
          Ideation
        </span>
        <h2 className="text-[26px] md:text-[32px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#313131] mb-4">
          Paper wireframes
        </h2>
        <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#5f5f5f] max-w-[65ch] mb-8">
          {intro}
        </p>

        {list.length === 1 ? (
          <div className="rounded-[22px] overflow-hidden border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <img
              src={list[0].src}
              alt={list[0].alt}
              width={list[0].width}
              height={list[0].height}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {list.map((item) => (
              <div
                key={item.src}
                className="rounded-[22px] overflow-hidden border border-[#e8e8e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center justify-center"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="w-full h-auto object-contain block"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </RevealSection>
  );
}
