import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'motion/react';

export interface ShowcaseClip {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  src: string;
}

const DEFAULT_CLIPS: ShowcaseClip[] = [
  {
    id: 'rash-studio',
    number: '01',
    title: 'RASH Studio',
    subtitle: 'Design & Development Studio',
    src: '/videos/showcase/01-rash-studio.mp4',
  },
  {
    id: 'billora',
    number: '02',
    title: 'Billora',
    subtitle: 'Fintech & Billing Experience',
    src: '/videos/showcase/02-billora.mp4',
  },
  {
    id: 'formera',
    number: '03',
    title: 'Formera',
    subtitle: 'Interactive Product System',
    src: '/videos/showcase/03-formera.mp4',
  },
  {
    id: 'norva-studio',
    number: '04',
    title: 'Norva Studio',
    subtitle: 'Editorial Brand & Web',
    src: '/videos/showcase/04-norva-studio.mp4',
  },
  {
    id: 'maison-rivoli',
    number: '05',
    title: 'Maison Rivoli',
    subtitle: 'Luxury Digital Flagship',
    src: '/videos/showcase/05-maison-rivoli.mp4',
  },
  {
    id: 'fold-studio',
    number: '06',
    title: 'Fold Studio',
    subtitle: 'Spatial Web Showcase',
    src: '/videos/showcase/06-fold-studio.mp4',
  },
  {
    id: 'sunriot',
    number: '07',
    title: 'Sunriot',
    subtitle: 'Visual Identity & Motion',
    src: '/videos/showcase/07-sunriot.mp4',
  },
];

interface WorkShowcaseSectionProps {
  id?: string;
  clips?: ShowcaseClip[];
}

export function WorkShowcaseSection({
  id = 'showcase',
  clips = DEFAULT_CLIPS,
}: WorkShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const preloadRef = useRef<HTMLVideoElement | null>(null);

  const isInView = useInView(sectionRef, { margin: '120px 0px' });
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [userPaused, setUserPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const activeClip = clips[activeIndex] ?? clips[0];
  const nextClip = clips[(activeIndex + 1) % clips.length] ?? clips[0];

  const goToClip = useCallback(
    (index: number) => {
      const normalized = ((index % clips.length) + clips.length) % clips.length;
      setProgress(0);
      setActiveIndex(normalized);
      if (!userPaused) {
        setIsPlaying(true);
      }
    },
    [clips.length, userPaused]
  );

  const handleEnded = useCallback(() => {
    setProgress(0);
    setActiveIndex((prev) => (prev + 1) % clips.length);
  }, [clips.length]);

  // Sync play/pause with viewport visibility & user preference
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion && userPaused) {
      video.pause();
      return;
    }

    if (isInView && !userPaused && isPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser autoplay policy fallback: keep muted and retry on interaction
        });
      }
    } else {
      video.pause();
    }
  }, [activeIndex, isInView, isPlaying, userPaused, prefersReducedMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      setIsPlaying(true);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      setIsPlaying(false);
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className="pt-14 md:pt-20 pb-8 md:pb-12 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      {/* Editorial Section Header */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-2">
            WORK SHOWCASE / REEL 2024 – 2026
          </p>
          <h2 className="text-[32px] md:text-[44px] font-normal tracking-[-0.04em] text-[var(--ink)] leading-[1.08]">
            Work Showcase
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="font-vante-mono text-[11px] tracking-[0.08em] uppercase text-[var(--mid)]">
            {activeClip.number} / {String(clips.length).padStart(2, '0')} ·{' '}
            <span className="text-[var(--ink)]">{activeClip.title}</span>
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause showcase reel' : 'Play showcase reel'}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--pill-border)] px-4 min-h-[44px] sm:min-h-[34px] text-[11px] font-vante-mono tracking-[0.06em] uppercase text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>
        </div>
      </div>

      {/* Full-Screen 1920x1080 (16:9) Looping Reel Stage — 100% clean, zero text on video */}
      <div className="w-full bg-black">
        <div className="relative w-full max-w-[1920px] mx-auto aspect-video bg-black overflow-hidden">
          <video
            ref={videoRef}
            key={activeClip.src}
            src={activeClip.src}
            muted
            playsInline
            autoPlay={!prefersReducedMotion}
            preload="auto"
            onEnded={handleEnded}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration > 0) {
                setProgress((v.currentTime / v.duration) * 100);
              }
            }}
            onClick={togglePlay}
            className="w-full h-full object-contain cursor-pointer block"
          />

          {/* Hidden preloader for seamless next-clip transition */}
          <video
            ref={preloadRef}
            key={`preload-${nextClip.src}`}
            src={nextClip.src}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="hidden"
          />
        </div>
      </div>

      {/* Minimal progress bar & chapter strip below the video (never over the video) */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 pt-4">
        <div className="w-full h-[2px] bg-[var(--line)] overflow-hidden rounded-full mb-4">
          <div
            className="h-full bg-[var(--ink)] transition-[width] duration-150 ease-linear"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar max-w-full py-0.5">
            {clips.map((clip, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => goToClip(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 min-h-[34px] text-[10.5px] sm:text-[11px] font-vante-mono tracking-[0.05em] uppercase border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                      : 'bg-transparent text-[var(--mid)] border-[var(--line)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{clip.title}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden lg:inline-block shrink-0 font-vante-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--mid)]">
            {activeClip.subtitle}
          </span>
        </div>
      </div>
    </section>
  );
}
