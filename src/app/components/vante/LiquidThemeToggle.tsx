import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem('sagar-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return 'dark';
}

export function LiquidThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'light' || attr === 'dark') {
        setTheme((prev) => (prev === attr ? prev : attr));
      }
    };

    const observer = new MutationObserver(syncFromDom);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    setAnimating(true);
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      if (!window.location.pathname.startsWith('/work/')) {
        window.localStorage.setItem('sagar-theme', next);
      }
      return next;
    });
    window.setTimeout(() => setAnimating(false), 380);
  };

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className="relative inline-flex items-center w-[86px] h-[34px] rounded-full border-none p-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
      style={{
        background: isDark
          ? 'linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.05) 100%)'
          : 'linear-gradient(180deg, rgba(20,20,22,0.16) 0%, rgba(20,20,22,0.09) 100%)',
        boxShadow: isDark
          ? 'inset 0 1px 1px rgba(255,255,255,0.18), inset 0 -1px 2px rgba(0,0,0,0.4), 0 4px 14px rgba(0,0,0,0.35)'
          : 'inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -1px 2px rgba(0,0,0,0.12), 0 4px 14px rgba(0,0,0,0.12)',
      }}
    >
      {/* Track label: "Light" when dark, "Dark" when light */}
      <span
        className="absolute text-[11px] font-medium tracking-[0.01em] transition-opacity duration-200 pointer-events-none"
        style={{
          right: 13,
          color: isDark ? 'rgba(244,241,234,0.88)' : 'transparent',
          opacity: isDark ? 1 : 0,
        }}
      >
        Light
      </span>
      <span
        className="absolute text-[11px] font-medium tracking-[0.01em] transition-opacity duration-200 pointer-events-none"
        style={{
          left: 13,
          color: !isDark ? 'rgba(20,20,22,0.85)' : 'transparent',
          opacity: !isDark ? 1 : 0,
        }}
      >
        Dark
      </span>

      {/* Oversized Liquid-Glass Orb */}
      <span
        className="absolute top-1/2 flex items-center justify-center rounded-full pointer-events-none"
        style={{
          width: 42,
          height: 42,
          left: -2,
          transform: `translate3d(${isDark ? 0 : 48}px, -50%, 0) scaleX(${animating ? 1.12 : 1}) scaleY(${
            animating ? 0.94 : 1
          })`,
          transition: 'transform 420ms cubic-bezier(0.34, 1.45, 0.64, 1)',
          background: isDark
            ? 'radial-gradient(circle at 35% 28%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 55%, rgba(0,0,0,0.35) 100%)'
            : 'radial-gradient(circle at 35% 28%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.25) 55%, rgba(20,20,22,0.18) 100%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          boxShadow: isDark
            ? 'inset 0 1.5px 2px rgba(255,255,255,0.48), inset 0 -2px 4px rgba(255,255,255,0.16), 0 6px 18px rgba(0,0,0,0.55)'
            : 'inset 0 1.5px 2px rgba(255,255,255,0.85), inset 0 -2px 4px rgba(20,20,22,0.16), 0 6px 18px rgba(0,0,0,0.22)',
        }}
      >
        {/* Crescent Moon (Dark active) */}
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="absolute transition-all duration-300"
          style={{
            opacity: isDark ? 1 : 0,
            transform: isDark ? 'scale(1) rotate(0deg)' : 'scale(0.6) rotate(-30deg)',
            filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.55))',
          }}
        >
          <path
            d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
            fill="#ffffff"
          />
        </svg>

        {/* Sun (Light active) */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="absolute transition-all duration-300"
          style={{
            opacity: !isDark ? 1 : 0,
            transform: !isDark ? 'scale(1) rotate(0deg)' : 'scale(0.6) rotate(30deg)',
            filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.75))',
          }}
        >
          <circle cx="12" cy="12" r="4.5" fill="#141416" />
          <g stroke="#141416" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="2.5" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="21.5" />
            <line x1="2.5" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="21.5" y2="12" />
            <line x1="5.3" y1="5.3" x2="7.1" y2="7.1" />
            <line x1="16.9" y1="16.9" x2="18.7" y2="18.7" />
            <line x1="18.7" y1="5.3" x2="16.9" y2="7.1" />
            <line x1="7.1" y1="16.9" x2="5.3" y2="18.7" />
          </g>
        </svg>
      </span>
    </button>
  );
}
