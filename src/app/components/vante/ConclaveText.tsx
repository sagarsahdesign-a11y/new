import React, { useEffect, useState } from 'react';

export interface ConclaveCursorConfig {
  name?: string;
  color?: string;
  badge?: string;
  label?: string;
  mark?: 'select' | 'highlight' | 'underline' | 'ring' | 'strike' | 'note';
  reaction?: 'none' | 'pop' | 'tint' | 'tilt';
  note?: string;
  at?: number;
  span?: number;
}

export interface ConclaveTextProps {
  text: string;
  color?: string;
  background?: string;
  padding?: number;
  font?: React.CSSProperties;
  aim?: 'auto' | 'percent' | 'word' | 'char';
  cursors?: ConclaveCursorConfig[];
  reveal?: Record<string, unknown>;
  motion?: Record<string, unknown>;
  selection?: Record<string, unknown>;
  badge?: Record<string, unknown>;
  ambience?: Record<string, unknown>;
  interaction?: Record<string, unknown>;
  style?: React.CSSProperties;
  className?: string;
}

export function ConclaveText({
  text,
  color = 'var(--ink, #16161A)',
  background = 'transparent',
  padding = 24,
  font,
  style,
  className = '',
}: ConclaveTextProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        background,
        padding,
        color,
        fontSize: 17,
        lineHeight: 1.6,
        letterSpacing: '-0.015em',
        ...font,
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(4px)',
        transition: 'opacity 240ms ease, transform 240ms ease',
      }}
    >
      {text}
    </div>
  );
}

