import { useEffect, useRef } from 'react';

interface StarfieldBackgroundProps {
  stars?: number;
  speed?: number;
  spread?: number;
  focal?: number;
  twinkle?: number;
  size?: number;
  fadeInRange?: number;
  reverseFly?: boolean;
  followCursor?: boolean;
}

export function StarfieldBackground({
  stars = 750,
  speed = 1.6,
  spread = 5,
  focal = 1.8,
  twinkle = 0.35,
  size = 1.6,
  fadeInRange = 4,
  reverseFly = true,
  followCursor = true,
}: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getStarColor = () => {
      const ink = getComputedStyle(document.documentElement)
        .getPropertyValue('--ink')
        .trim();
      return ink || '#ffffff';
    };

    let starColor = getStarColor();
    const themeObs = new MutationObserver(() => {
      starColor = getStarColor();
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));

    const createStar = () => ({
      x: (Math.random() - 0.5) * spread,
      y: (Math.random() - 0.5) * spread,
      z: Math.random(),
      tw: Math.random() * Math.PI * 2,
    });

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 1;
    let h = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count =
      typeof window !== 'undefined' && window.innerWidth < 768
        ? Math.min(350, stars)
        : stars;
    const starList = Array.from({ length: count }, createStar);

    const mouse = { x: 0.5, y: 0.5 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouse.x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      mouse.y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    };
    if (followCursor) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    let inView = true;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(canvas);

    let raf = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = starColor;

      const cx = followCursor ? mouse.x * w : w / 2;
      const cy = followCursor ? mouse.y * h : h / 2;
      const f = clamp(focal, 0.01, 10);
      const sp = clamp(speed, 0, 10) * 0.002;
      const tw = clamp(twinkle, 0, 1);
      const fir = clamp(fadeInRange, 0.1, 10);
      const sz = clamp(size, 0.1, 5);

      for (const s of starList) {
        const depth = s.z * f + 0.001;
        const px = cx + (s.x / depth) * w;
        const py = cy + (s.y / depth) * h;

        if (!reducedMotion) {
          s.z += reverseFly ? sp : -sp;
          if (s.z <= 0 || s.z > 1) Object.assign(s, createStar());
          s.tw += tw * 0.05;
        }

        const alpha = Math.max(0, 1 - s.z / fir) * 0.85;
        const radius = Math.max(0.2, sz * (1 - s.z) * (1 + Math.sin(s.tw) * tw));
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const animate = () => {
      if (inView) {
        drawFrame();
      }
      if (!reducedMotion) {
        raf = requestAnimationFrame(animate);
      }
    };

    drawFrame();
    if (!reducedMotion) {
      raf = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (followCursor) window.removeEventListener('mousemove', onMouseMove);
      io?.disconnect();
      themeObs.disconnect();
    };
  }, [stars, speed, spread, focal, twinkle, size, fadeInRange, reverseFly, followCursor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
