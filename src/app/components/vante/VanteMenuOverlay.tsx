import { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, X } from 'lucide-react';
import { Link } from 'react-router';
import { RESUME_URL } from '../../../data/securityPortfolio';

interface MenuLink {
  label: string;
  id: string;
}

export function VanteMenuOverlay({
  open,
  onClose,
  links,
  switchLabel,
  switchTo,
}: {
  open: boolean;
  onClose: () => void;
  links: MenuLink[];
  switchLabel: string;
  switchTo: string;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 bg-[var(--bg)]/95 backdrop-blur-md text-[var(--ink)] flex flex-col justify-between p-5 sm:p-6 md:p-12 overflow-y-auto"
      style={{
        paddingTop: 'max(20px, env(safe-area-inset-top))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom))',
      }}
    >
      <div className="flex items-center justify-between">
        <span className="font-vante-mono text-[12px] uppercase tracking-[0.12em] text-[var(--mid)]">
          NAVIGATION
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-4 min-h-[44px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          <span>CLOSE</span>
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Section links" className="flex flex-col gap-2 sm:gap-3 my-auto py-8">
        {links.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item.id)}
            className="text-left text-[30px] sm:text-[42px] md:text-[64px] font-normal tracking-[-0.04em] leading-[1.1] min-h-[48px] text-[var(--ink)] hover:text-[var(--mid)] transition-colors bg-transparent border-none p-0 cursor-pointer flex items-baseline gap-3 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            <span className="font-vante-mono text-[12px] text-[var(--mid)]">0{idx + 1}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-[var(--line)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={switchTo}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-5 min-h-[44px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            {switchLabel}
          </Link>
          <a
            href="mailto:sagar.sah.design@gmail.com"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-5 min-h-[44px] text-[12px] font-medium tracking-[0.06em] no-underline hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
          >
            <Mail size={13} aria-hidden="true" />
            <span>LET&apos;S TALK</span>
          </a>
        </div>

        <a
          href="mailto:sagar.sah.design@gmail.com"
          className="inline-flex items-center min-h-[44px] font-vante-mono text-[12px] text-[var(--mid)] hover:text-[var(--ink)] no-underline break-all"
        >
          sagar.sah.design@gmail.com
        </a>

        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-vante-mono text-[12px] min-h-[44px] text-[var(--ink)] no-underline hover:text-[var(--mid)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]"
        >
          <span>DOWNLOAD RESUME</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
