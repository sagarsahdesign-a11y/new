import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface GalleryPhoto {
  src: string;
  title: string;
  location: string;
}

const CARD_ROTATIONS = [0, -3, 6, 0, -3, 6, 0, -3];
const STACK_TRANSITION = {
  duration: 0.55,
  ease: [0.12, 0.23, 0.5, 1] as [number, number, number, number],
};

export function TravelGalleryStack({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const total = photos.length;

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const current = photos[activeIndex] ?? photos[0];

  // Render a window of 8 cards around activeIndex so all 23 photos cycle smoothly without DOM bloat
  const visibleOffsets = [7, 6, 5, 4, 3, 2, 1, 0];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10">
      <div className="flex flex-col items-center">
        {/* Interactive Framer-style Gallery Stack */}
        <div
          role="button"
          tabIndex={0}
          aria-label={`Photo stack: ${current.title} (${current.location}). Click or press Enter for next photo.`}
          onClick={() => step(1)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              step(1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              step(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              step(-1);
            }
          }}
          className="relative w-[260px] sm:w-[330px] md:w-[360px] h-[340px] sm:h-[430px] md:h-[470px] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-[20px]"
        >
          {visibleOffsets.map((offset) => {
            const idx = (activeIndex + offset) % total;
            const photo = photos[idx];
            const isFront = offset === 0;
            const baseRotate = CARD_ROTATIONS[idx % CARD_ROTATIONS.length];

            return (
              <motion.div
                key={photo.src}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? {
                        opacity: isFront ? 1 : 0,
                        scale: 1,
                        rotate: 0,
                        x: 0,
                        y: 0,
                      }
                    : {
                        opacity: isFront ? 1 : offset <= 4 ? 0.96 - offset * 0.08 : 0,
                        scale: 1 - offset * 0.03,
                        rotate: isFront ? 0 : baseRotate,
                        x: offset === 0 ? 0 : offset % 2 === 0 ? offset * 5 : -offset * 5,
                        y: offset * 3,
                      }
                }
                whileTap={
                  isFront && !prefersReducedMotion
                    ? { scale: 0.94, opacity: 0.8, x: 40 }
                    : undefined
                }
                transition={STACK_TRANSITION}
                style={{
                  zIndex: 20 - offset,
                  transformOrigin: "center center",
                  pointerEvents: isFront ? "auto" : "none",
                }}
                className="absolute inset-0 rounded-[18px] sm:rounded-[20px] overflow-hidden border border-[var(--line)] bg-[var(--surface-2)] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} · ${photo.location}`}
                  loading={offset <= 2 ? "eager" : "lazy"}
                  draggable={false}
                  className="w-full h-full object-cover block"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stack Controls & Active Frame Caption */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="w-10 h-10 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors inline-flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>

          <div className="text-center min-w-[190px]">
            <div className="text-[14px] font-medium tracking-[-0.01em] text-[var(--ink)]">
              {current.title}
            </div>
            <div className="font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)] mt-0.5">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")} · {current.location}
            </div>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photo"
            className="w-10 h-10 rounded-full border border-[var(--pill-border)] bg-transparent text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors inline-flex items-center justify-center cursor-pointer"
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
