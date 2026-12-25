import { startTransition, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface EyeFollowButtonProps {
  href?: string;
  text?: string;
  buttonColor?: string;
  textColor?: string;
  eyeColor?: string;
  pupilColor?: string;
  eyeCount?: 'one' | 'two';
  eyeSizePx?: number;
  pupilSizePx?: number;
  eyeGapPx?: number;
  speed?: number;
  range?: number;
  blinking?: boolean;
  blinkInterval?: number;
  padding?: string;
  radius?: string;
  className?: string;
}

export function EyeFollowButton({
  href = 'mailto:sagar.sah.design@gmail.com',
  text = "LET'S TALK",
  buttonColor = 'var(--ink, #000000)',
  textColor = 'var(--bg, #ffffff)',
  eyeColor = 'var(--bg, #ffffff)',
  pupilColor = 'var(--ink, #000000)',
  eyeCount = 'two',
  eyeSizePx = 24,
  pupilSizePx = 7,
  eyeGapPx = 2,
  speed = 150,
  range = 90,
  blinking = true,
  blinkInterval = 2800,
  padding = '4px 4px 4px 14px',
  radius = '999px',
  className = '',
}: EyeFollowButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [leftPupilPos, setLeftPupilPos] = useState({ x: 0, y: 0 });
  const [rightPupilPos, setRightPupilPos] = useState({ x: 0, y: 0 });
  const [centerPupilPos, setCenterPupilPos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [copied, setCopied] = useState(false);

  const pupilSize = useMemo(
    () => Math.min(pupilSizePx, eyeSizePx * 0.8),
    [pupilSizePx, eyeSizePx]
  );

  const maxDistance = useMemo(
    () => ((eyeSizePx - pupilSize) / 2) * (range / 100),
    [eyeSizePx, pupilSize, range]
  );

  useEffect(() => {
    if (!blinking || prefersReducedMotion) return;
    let timeoutId: number | undefined;
    const interval = window.setInterval(() => {
      startTransition(() => setIsBlinking(true));
      timeoutId = window.setTimeout(() => {
        startTransition(() => setIsBlinking(false));
      }, 200);
    }, blinkInterval);

    return () => {
      window.clearInterval(interval);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [blinking, blinkInterval, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      if (eyeCount === 'one') {
        const distance = Math.hypot(mouseX, mouseY);
        if (distance === 0) {
          startTransition(() => setCenterPupilPos({ x: 0, y: 0 }));
          return;
        }
        const clamped = Math.min(distance, maxDistance);
        const angle = Math.atan2(mouseY, mouseX);
        startTransition(() => {
          setCenterPupilPos({
            x: Math.cos(angle) * clamped,
            y: Math.sin(angle) * clamped,
          });
        });
      } else {
        const calcPos = (eyeOffsetX: number) => {
          const rx = mouseX - eyeOffsetX;
          const ry = mouseY;
          const dist = Math.hypot(rx, ry);
          if (dist === 0) return { x: 0, y: 0 };
          const clamped = Math.min(dist, maxDistance);
          const angle = Math.atan2(ry, rx);
          return {
            x: Math.cos(angle) * clamped,
            y: Math.sin(angle) * clamped,
          };
        };

        const leftPos = calcPos(-eyeGapPx / 2);
        const rightPos = calcPos(eyeGapPx / 2);
        startTransition(() => {
          setLeftPupilPos(leftPos);
          setRightPupilPos(rightPos);
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [eyeGapPx, maxDistance, eyeCount, prefersReducedMotion]);

  const eyesWidth = eyeCount === 'one' ? eyeSizePx : eyeSizePx * 2 + eyeGapPx;

  const renderEye = (pos: { x: number; y: number }, key: string) => (
    <div
      key={key}
      style={{
        width: eyeSizePx,
        height: eyeSizePx,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <motion.div
        style={{
          width: eyeSizePx,
          height: eyeSizePx,
          borderRadius: '50%',
          backgroundColor: eyeColor,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformOrigin: 'center',
        }}
        animate={{ scaleY: isBlinking ? 0.28 : 1 }}
        transition={{ duration: 0.1, ease: 'easeInOut' }}
      >
        <motion.div
          style={{
            width: pupilSize,
            height: pupilSize,
            borderRadius: '50%',
            backgroundColor: pupilColor,
            opacity: isBlinking ? 0 : 1,
          }}
          animate={prefersReducedMotion ? undefined : { x: pos.x, y: pos.y }}
          transition={{ type: 'spring', stiffness: speed, damping: 20 }}
        />
      </motion.div>
    </div>
  );

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('mailto:')) return;
    const email = href.replace(/^mailto:/i, '').split('?')[0];
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }

    const isTouchDevice =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    if (!isTouchDevice) {
      e.preventDefault();
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <motion.a
      href={href}
      onClick={handleClick}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      className={`eye-follow-btn inline-flex items-center justify-center no-underline select-none ${className}`}
      style={{
        backgroundColor: buttonColor,
        color: textColor,
        padding,
        borderRadius: radius,
        gap: 10,
        height: eyeSizePx + 8,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
      }}
    >
      <span>{copied ? 'COPIED ✓' : text}</span>
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: eyeCount === 'two' ? eyeGapPx : 0,
          width: eyesWidth,
          height: eyeSizePx,
          flexShrink: 0,
        }}
      >
        {eyeCount === 'one' ? (
          renderEye(centerPupilPos, 'center')
        ) : (
          <>
            {renderEye(leftPupilPos, 'left')}
            {renderEye(rightPupilPos, 'right')}
          </>
        )}
      </div>
    </motion.a>
  );
}
