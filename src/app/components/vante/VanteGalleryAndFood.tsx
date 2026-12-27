import { useEffect, useRef, useState } from "react";
import imgFood1 from "figma:asset/4875d2e7eace8935728c8128fe0300301e18efbf.png";
import imgFood2 from "figma:asset/ad57675cce8614b44d61408bb1d546ead2f05e52.png";
import imgFood3 from "figma:asset/1425c6c587a9f1a9a59917b6089716e183ea714f.png";
import imgFood4 from "figma:asset/787a1a5c0e9adcb33359850870cf38663c54fc58.png";
import imgFood5 from "figma:asset/04394adaeefdec28605b45cb1e77c2f76796c480.png";
import imgFood6 from "figma:asset/9010ead2ba0dca5c33776b9cfc2add11c7f93a59.png";
import imgFood7 from "figma:asset/9c2227835aaa01243b24b463034a2d710c91c77b.png";

const foods = [
  { src: "/food/chicken-wrap-luffy.jpg", label: "Spicy chicken wrap & One Piece" },
  { src: "/food/homemade-pizza.jpg", label: "Homemade paneer pizza — fresh in the oven" },
  { src: "/food/rotisserie-chicken.jpg", label: "Rotisserie chicken skewers" },
  { src: "/food/seared-paneer-skillet.jpg", label: "Pan-seared paneer & chilli onions" },
  { src: "/food/spiced-pulao-raita.jpg", label: "Spiced pulao with raita" },
  { src: imgFood1, label: "Egg fried rice — cooked at midnight" },
  { src: imgFood2, label: "Veg noodles with omelette strips" },
  { src: imgFood3, label: "Biryani + code" },
  { src: imgFood4, label: "Upgraded fried rice with chilli egg" },
  { src: imgFood5, label: "Friday ritual" },
  { src: imgFood6, label: "Late-night brew" },
  { src: imgFood7, label: "Weekend fuel" },
];

export const SAGAR_GALLERY_PHOTOS = [
  { src: "/gallery/nepal-stupa-moon.jpg", title: "STUPA FULL MOON", location: "NEPAL" },
  { src: "/gallery/nepal-temple-moon.jpg", title: "JANAKI MANDIR", location: "JANAKPUR" },
  { src: "/gallery/bhutan-gate-night.jpg", title: "BHUTAN GATE", location: "PHUENTSHOLING" },
  { src: "/gallery/bhutan-arch-walkway.jpg", title: "AMO CHHU", location: "BHUTAN" },
  { src: "/gallery/bhutan-riverside-lights.jpg", title: "RIVER BLUE HOUR", location: "BHUTAN" },
  { src: "/gallery/bhutan-river-flags.jpg", title: "PRAYER FLAGS", location: "BHUTAN" },
  { src: "/gallery/bhutan-sunset-garden.jpg", title: "SUNSET RIDGE", location: "BHUTAN" },
  { src: "/gallery/bhutan-hillside-homes.jpg", title: "MONSOON HILLS", location: "BHUTAN" },
  { src: "/gallery/bhutan-valley-clouds.jpg", title: "VALLEY CLOUDS", location: "BHUTAN" },
  { src: "/gallery/bhutan-collage.jpg", title: "BHUTAN FRAMES", location: "BHUTAN" },
  { src: "/gallery/hunter-350-mumbai-ride.jpg", title: "MUMBAI 575 KM", location: "NH65 RIDE" },
  { src: "/gallery/hunter-mirror-sunset.jpg", title: "DAWN MIRROR", location: "HIGHWAY" },
  { src: "/gallery/mumbai-marine-drive.jpg", title: "MARINE DRIVE", location: "MUMBAI" },
  { src: "/gallery/taj-palace-night.jpg", title: "TAJ PALACE", location: "COLABA" },
  { src: "/gallery/mumbai-street-portrait.jpg", title: "GOLDEN WALK", location: "FORT" },
  { src: "/gallery/rajabai-tower-evening.jpg", title: "RAJABAI TOWER", location: "OVAL MAIDAN" },
  { src: "/gallery/charminar-hyderabad.jpg", title: "CHARMINAR", location: "HYDERABAD" },
  { src: "/gallery/taj-palace-day.jpg", title: "TAJ DAYLIGHT", location: "MUMBAI" },
  { src: "/gallery/oval-maidan-dusk.jpg", title: "MAIDAN PALMS", location: "MUMBAI" },
  { src: "/gallery/mumbai-eros-night.jpg", title: "EROS THEATRE", location: "CHURCHGATE" },
  { src: "/gallery/mumbai-csmt-night.jpg", title: "BMC HERITAGE", location: "FORT" },
  { src: "/gallery/mumbai-fort-heritage.jpg", title: "STONE ARCHES", location: "MUMBAI" },
  { src: "/gallery/mumbai-cathedral-sky.jpg", title: "FORT CATHEDRAL", location: "COLABA" },
];

export function VanteGalleryAndFood() {
  const [paused, setPaused] = useState(false);
  const [foodPaused, setFoodPaused] = useState(false);
  const [travelInView, setTravelInView] = useState(true);
  const [foodInView, setFoodInView] = useState(true);
  const travelRef = useRef<HTMLElement | null>(null);
  const foodRef = useRef<HTMLElement | null>(null);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === travelRef.current) setTravelInView(entry.isIntersecting);
          if (entry.target === foodRef.current) setFoodInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    if (travelRef.current) obs.observe(travelRef.current);
    if (foodRef.current) obs.observe(foodRef.current);
    return () => obs.disconnect();
  }, []);

  // Varied editorial card sizes matching the top-aligned gallery marquee
  const foodHeights = [
    "w-[180px] sm:w-[250px] h-[250px] sm:h-[360px]",
    "w-[160px] sm:w-[215px] h-[160px] sm:h-[215px]",
    "w-[190px] sm:w-[265px] h-[240px] sm:h-[350px]",
    "w-[175px] sm:w-[240px] h-[195px] sm:h-[260px]",
    "w-[165px] sm:w-[220px] h-[170px] sm:h-[225px]",
    "w-[180px] sm:w-[245px] h-[190px] sm:h-[255px]",
  ];

  return (
    <>
      {/* Pure Rounded-Card Travel Photo Strip */}
      <section
        ref={travelRef}
        aria-label="Travel photography strip"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="w-full py-14 sm:py-16 md:py-24 bg-[var(--bg)] border-t border-[var(--line)] overflow-hidden select-none touch-pan-y transition-colors duration-300"
      >
        <div
          className="flex gap-3 sm:gap-4 w-max will-change-transform"
          style={{
            animation: reducedMotion ? "none" : "scrollL 75s linear infinite",
            animationPlayState: paused || !travelInView ? "paused" : "running",
          }}
        >
          {[...SAGAR_GALLERY_PHOTOS, ...SAGAR_GALLERY_PHOTOS].map((photo, idx) => (
            <div
              key={`${photo.src}-${idx}`}
              className="w-[210px] sm:w-[310px] md:w-[340px] aspect-[4/4.4] shrink-0 rounded-[16px] sm:rounded-[18px] overflow-hidden bg-[var(--surface-2)]"
            >
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.location}`}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover block"
              />
            </div>
          ))}
        </div>

        <div className="max-w-[1360px] mx-auto px-6 md:px-10 mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-vante-mono text-[11px] uppercase tracking-[0.12em] text-[var(--mid)]">
          <span>NEPAL · BHUTAN · INDIA</span>
          <span>OFF-SCREEN FRAMES · RIDES &amp; STREETS</span>
        </div>
      </section>

      {/* Top-Aligned Varied-Height Food Marquee */}
      <section
        ref={foodRef}
        aria-label="Food and midnight cooking"
        onMouseEnter={() => setFoodPaused(true)}
        onMouseLeave={() => setFoodPaused(false)}
        onTouchStart={() => setFoodPaused(true)}
        onTouchEnd={() => setFoodPaused(false)}
        className="w-full py-14 sm:py-16 md:py-24 bg-[var(--bg)] border-t border-[var(--line)] overflow-hidden select-none touch-pan-y transition-colors duration-300"
      >
        <div
          className="flex items-start gap-3 sm:gap-4 w-max will-change-transform"
          style={{
            animation: reducedMotion ? "none" : "scrollL 44s linear infinite",
            animationPlayState: foodPaused || !foodInView ? "paused" : "running",
          }}
        >
          {[...foods, ...foods].map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className={`${foodHeights[idx % foodHeights.length]} shrink-0 rounded-[10px] overflow-hidden bg-[var(--surface-2)]`}
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover block"
              />
            </div>
          ))}
        </div>

        <div className="max-w-[1360px] mx-auto px-6 md:px-10 mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-vante-mono text-[11px] uppercase tracking-[0.12em] text-[var(--mid)]">
          <span>MIDNIGHT FUEL / HOMEMADE KITCHEN</span>
          <span>PIZZA · SKEWERS · WRAP · BIRYANI</span>
        </div>
      </section>
    </>
  );
}
