import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { MasonryGallery } from '../components/vante/MasonryGallery';
import { FilmNegativeStrip } from '../components/vante/FilmNegativeStrip';
import { PERSON_SCHEMA, usePageSeo } from '../hooks/usePageSeo';
import {
  SAGAR_FOOD_PHOTOS,
  SAGAR_GALLERY_PHOTOS,
} from '../components/vante/VanteGalleryAndFood';

const journeyItems = [
  { year: '2023', text: 'Started exploring UI/UX and freelancing.' },
  { year: '2025', text: 'Joined Reducate.ai as a UI/UX Design Intern.' },
  { year: '2026', text: 'Started collaborating with UX Pilot AI.' },
  { year: '2026', text: 'Grew a community of 11,000+ on LinkedIn.' },
  { year: '2026', text: 'Co-founded RASH Studio with my brother.' },
];

const enjoyItems = [
  'Motorcycle rides',
  'Street photography',
  'Travelling',
  'Cooking',
  'Exploring AI tools',
  'Cybersecurity',
  'Building side projects',
];

const currentlyItems = [
  'Building RASH Studio.',
  'Exploring AI-assisted product design.',
  'Sharing design resources with 11K+ people on LinkedIn.',
  'Looking for a full-time Product Designer role in Bengaluru.',
];

export default function AboutPage() {
  usePageSeo({
    title: 'About Sagar Shah | Product Designer',
    description:
      'Learn about Sagar Shah (Sagar Kumar Sah), a Product Designer from Nepal pursuing B.Tech in Cyber Security in India — his design journey, travel photography, and work.',
    canonicalPath: '/about',
    ogType: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': 'https://sagar-sah.com.np/about#profile',
      url: 'https://sagar-sah.com.np/about',
      name: 'About Sagar Shah | Product Designer',
      mainEntity: PERSON_SCHEMA,
    },
  });

  const travelImages = SAGAR_GALLERY_PHOTOS.map((p) => ({
    src: p.src,
    alt: `${p.title} — ${p.location}`,
  }));

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pt-24 sm:pt-28 transition-colors duration-300">
      {/* Scrapbook Hero */}
      <section
        aria-label="About Sagar Shah"
        className="px-4 sm:px-6 md:px-10 pb-16 sm:pb-24"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="mb-8 sm:mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] hover:text-[var(--ink)] no-underline transition-colors min-h-[44px]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          </div>

          {/* Scrapbook Composition: Deckled Paper Note + Paperclip + B&W Portrait */}
          <div className="relative max-w-[820px] mx-auto flex flex-col md:block items-center">
            {/* Monochrome Portrait */}
            <div className="w-full max-w-[440px] md:ml-auto md:w-[58%] relative z-0">
              <div className="overflow-hidden bg-[#181818] aspect-[4/4.6] shadow-xl">
                <img
                  src="/gallery/sagar-about-portrait.jpg"
                  alt="Sagar Shah portrait"
                  className="w-full h-full object-cover grayscale contrast-[1.06] block"
                />
              </div>
              <p
                className="mt-2.5 text-right text-[18px] sm:text-[20px] text-[#3552b8] dark:text-[#9cb2ff] select-none pr-1"
                style={{
                  fontFamily:
                    "'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive",
                }}
              >
                stay tuned for more!
              </p>
            </div>

            {/* Textured Deckled Paper Note */}
            <div
              className="relative z-10 w-full max-w-[360px] sm:max-w-[390px] md:w-[48%] -mt-12 md:mt-0 md:absolute md:top-6 md:left-0 bg-[#efeae0] text-[#283c82] px-7 sm:px-9 py-8 sm:py-10 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.45)]"
              style={{
                borderRadius: '3px',
                backgroundImage:
                  'radial-gradient(rgba(0,0,0,0.03) 1px, transparent 0), linear-gradient(135deg, #f5f1e8 0%, #ebe5d8 100%)',
                backgroundSize: '6px 6px, 100% 100%',
                clipPath:
                  'polygon(1% 0%, 99% 0.5%, 100% 98.5%, 98% 100%, 1.5% 99.5%, 0% 98%, 0.6% 50%, 0% 1.5%)',
                fontFamily:
                  "'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive",
              }}
            >
              {/* Metallic Paperclip */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 96"
                className="w-7 h-16 sm:w-8 sm:h-20 absolute -top-3 right-6 text-[#686662] drop-shadow-sm pointer-events-none"
                fill="none"
              >
                <path
                  d="M28 14V68C28 77.941 19.941 86 10 86C5.029 86 1 81.971 1 77V18C1 10.268 7.268 4 15 4C22.732 4 29 10.268 29 18V66C29 70.971 24.971 75 20 75C15.029 75 11 70.971 11 66V22"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="text-[21px] sm:text-[23px] font-semibold tracking-[0.04em] inline-block border-b-[2px] border-[#283c82]/75 pb-1 mb-7">
                ABOUT ME
              </h1>

              <ul className="space-y-2.5 text-[14px] sm:text-[15px] leading-[1.55] tracking-[0.03em] list-none p-0 m-0">
                <li>• SAGAR SHAH</li>
                <li>• UI/UX DESIGNER</li>
                <li>• FROM NEPAL, IN INDIA</li>
              </ul>

              <ul className="mt-7 space-y-2.5 text-[14px] sm:text-[15px] leading-[1.55] tracking-[0.03em] list-none p-0 m-0">
                <li>• LOVES DESIGN SYSTEMS</li>
                <li>• CURIOUS MIND</li>
                <li>• ALWAYS LEARNING</li>
              </ul>

              <p className="mt-8 text-[14px] sm:text-[15px] tracking-[0.03em] text-center">
                AND STILL BUILDING...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 01. Introduction */}
      <section
        aria-label="Introduction"
        className="px-4 sm:px-6 md:px-10 py-14 sm:py-20 border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              01. INTRODUCTION
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-normal tracking-[-0.035em] leading-[1.1] text-[var(--ink)]">
              Beyond the screens.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 max-w-[62ch]">
            <p className="text-[20px] sm:text-[24px] font-normal tracking-[-0.02em] text-[var(--ink)]">
              Hey, I&apos;m Sagar 👋
            </p>
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--mid)]">
              I&apos;m a Product Designer from Nepal, currently pursuing my B.Tech in Cyber Security in India.
            </p>
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--mid)]">
              I started designing out of curiosity during college. Somewhere between freelance projects, late-night experiments and building things with code, design became something I wanted to do every day.
            </p>
          </div>
        </div>
      </section>

      {/* 02. My Journey (Minimal Vertical Timeline) */}
      <section
        aria-label="My journey"
        className="px-4 sm:px-6 md:px-10 py-14 sm:py-20 border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              02. MY JOURNEY
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-normal tracking-[-0.035em] leading-[1.1] text-[var(--ink)]">
              How it unfolded.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-[var(--line)] pl-6 sm:pl-8 space-y-7 list-none m-0">
              {journeyItems.map((item, idx) => (
                <li key={`${item.year}-${idx}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--ink)] ring-4 ring-[var(--bg)]"
                  />
                  <span className="font-vante-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--mid)] block mb-1">
                    {item.year}
                  </span>
                  <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[var(--ink)]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03. Outside Figma (Travel + Simple Food) */}
      <section
        aria-label="Outside Figma"
        className="py-14 sm:py-20 border-t border-[var(--line)]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10">
          <div className="max-w-[66ch] mb-10 sm:mb-12">
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
              03. OUTSIDE FIGMA
            </p>
            <h2 className="text-[30px] sm:text-[40px] font-normal tracking-[-0.035em] leading-[1.1] text-[var(--ink)] mb-4">
              Life away from the screen.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--mid)]">
              When I&apos;m away from my laptop, you&apos;ll probably find me travelling, riding my bike, taking photos or experimenting in the kitchen at midnight.
            </p>
          </div>

          <div className="mb-4 flex items-center justify-between gap-2 font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            <span>NEPAL · BHUTAN · INDIA</span>
            <span>{travelImages.length} FRAMES · CLICK TO EXPAND</span>
          </div>

          <MasonryGallery images={travelImages} columns={3} gap={14} />

          {/* Film Negative Cooking Strip (Full-Bleed Edge-to-Edge) */}
          <div className="mt-14 sm:mt-20 pt-12 border-t border-[var(--line)]">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h3 className="text-[22px] sm:text-[26px] font-normal tracking-[-0.03em] text-[var(--ink)]">
                Midnight kitchen.
              </h3>
              <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
                PIZZA · SKEWERS · WRAP · BIRYANI
              </span>
            </div>
          </div>
        </div>

        <FilmNegativeStrip frames={SAGAR_FOOD_PHOTOS} />
      </section>

      {/* 04. Things I enjoy & 05. Currently */}
      <section
        aria-label="Things I enjoy and currently"
        className="px-4 sm:px-6 md:px-10 py-14 sm:py-20 border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* 04. Things I enjoy */}
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-4">
              04. THINGS I ENJOY
            </p>
            <div className="flex flex-wrap gap-2">
              {enjoyItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[14px] text-[var(--ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 05. Currently */}
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-4">
              05. CURRENTLY
            </p>
            <ul className="space-y-3 list-none p-0 m-0">
              {currentlyItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15.5px] sm:text-[16px] leading-[1.6] text-[var(--ink)]"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] mt-2.5 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
