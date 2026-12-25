import { motion, useReducedMotion } from "motion/react";
import imgFood1 from "figma:asset/4875d2e7eace8935728c8128fe0300301e18efbf.png";
import imgFood2 from "figma:asset/ad57675cce8614b44d61408bb1d546ead2f05e52.png";
import imgFood3 from "figma:asset/1425c6c587a9f1a9a59917b6089716e183ea714f.png";
import imgFood4 from "figma:asset/787a1a5c0e9adcb33359850870cf38663c54fc58.png";
import imgFood5 from "figma:asset/04394adaeefdec28605b45cb1e77c2f76796c480.png";
import imgFood6 from "figma:asset/9010ead2ba0dca5c33776b9cfc2add11c7f93a59.png";
import imgFood7 from "figma:asset/9c2227835aaa01243b24b463034a2d710c91c77b.png";

const foods = [imgFood1, imgFood2, imgFood3, imgFood4, imgFood5, imgFood6, imgFood7];

const foodCaptions = [
  { emoji: "🍳", text: "Egg fried rice — cooked at midnight" },
  { emoji: "🍜", text: "Veg noodles with omelette strips" },
  { emoji: "🍛", text: "Biryani + code = perfect Friday" },
  { emoji: "🥚", text: "Upgraded fried rice with chilli egg" },
  { emoji: "📅", text: "Just a Friday >" },
  { emoji: "☕", text: "3am brew ritual" },
  { emoji: "🥗", text: "Weekend fuel" },
  { emoji: "🍗", text: "Chicken wings & design vibes" },
  { emoji: "🌮", text: "Taco Tuesday (at midnight)" },
  { emoji: "🥯", text: "The perfect morning wrap" },
];

const hobbyTags = [
  { emoji: "🍳", label: "Cooking", active: true },
  { emoji: "⚽", label: "Football" },
  { emoji: "☕", label: "Coffee" },
  { emoji: "💻", label: "Coding at 2am" },
  { emoji: "🎵", label: "Music" },
  { emoji: "📱", label: "Creating content" },
];

const stats = [
  { value: "50+", label: "Recipes explored" },
  { value: "∞", label: "Late night focus" },
  { value: "3am", label: "Creative peak hour" },
  { value: "1st", label: "Gen designer in family" },
];

const row1 = [...foods, ...foods, ...foods];
const row2 = [...foods.slice(3), ...foods, ...foods, ...foods.slice(0, 3)];

function FoodCard({ src, caption, emoji }: { src: string; caption: string; emoji: string }) {
  return (
    <div className="shrink-0 relative rounded-[16px] overflow-hidden w-[180px] h-[220px] sm:w-[210px] sm:h-[250px] border border-[#E5E3DE] bg-white group">
      <img
        src={src}
        alt={caption}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 block"
      />
      <div
        className="absolute inset-x-0 bottom-0 p-3 pt-8"
        style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.72))" }}
      >
        <p className="text-white text-[12px] font-medium leading-[1.35] m-0">
          {emoji} {caption}
        </p>
      </div>
    </div>
  );
}

export function WeichieFoodSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="life" className="bg-[#F5F4F1] py-20 md:py-28 border-t border-[#E5E3DE] overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-6 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B] mb-2 flex items-center gap-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
              LIFE OUTSIDE WORK
            </p>
            <h2
              className="text-[36px] sm:text-[48px] md:text-[56px] font-medium tracking-[-0.04em] leading-[1.02] text-[#161616]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              When I&apos;m not pushing pixels,
              <br />
              <span className="text-[#6B6B6B] font-normal">I&apos;m pushing flavours.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {hobbyTags.map((t) => (
              <span
                key={t.label}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium border ${
                  t.active
                    ? "bg-[#161616] text-white border-[#161616]"
                    : "bg-white text-[#161616] border-[#E5E3DE]"
                }`}
              >
                {t.emoji} {t.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee row 1 */}
      <div className="mb-3">
        <motion.div
          animate={prefersReduced ? undefined : { x: ["0%", "-33.33%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-3 pl-3 w-max"
        >
          {row1.map((src, i) => (
            <FoodCard
              key={`r1-${i}`}
              src={src}
              caption={foodCaptions[i % foodCaptions.length].text}
              emoji={foodCaptions[i % foodCaptions.length].emoji}
            />
          ))}
        </motion.div>
      </div>

      {/* Marquee row 2 */}
      <div>
        <motion.div
          animate={prefersReduced ? undefined : { x: ["-33.33%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex gap-3 pl-3 w-max"
        >
          {row2.map((src, i) => (
            <FoodCard
              key={`r2-${i}`}
              src={src}
              caption={foodCaptions[(i + 3) % foodCaptions.length].text}
              emoji={foodCaptions[(i + 3) % foodCaptions.length].emoji}
            />
          ))}
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="max-w-[1160px] mx-auto px-6 mt-12">
        <p className="text-[18px] md:text-[22px] text-[#5C5C5C] tracking-[-0.02em] mb-8">
          I build for the day, cook for the night, and{" "}
          <span className="text-[#FF5A36] italic font-medium">ship before 3am.</span>
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 rounded-[16px] border border-[#E5E3DE] bg-white overflow-hidden">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className={`p-6 text-center ${
                idx < 3 ? "border-b md:border-b-0 md:border-r border-[#E5E3DE]" : ""
              } ${idx === 0 ? "border-r border-[#E5E3DE]" : ""} ${
                idx === 2 ? "border-r md:border-r border-[#E5E3DE] border-b-0" : ""
              }`}
            >
              <span className="block text-[32px] md:text-[36px] font-semibold tracking-[-0.04em] text-[#161616] leading-none mb-1.5">
                {s.value}
              </span>
              <span className="text-[12px] text-[#6B6B6B]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
