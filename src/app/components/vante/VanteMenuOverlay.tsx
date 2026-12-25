import { ArrowUpRight, X } from 'lucide-react';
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
  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 bg-[var(--bg)]/95 backdrop-blur-md text-[var(--ink)] flex flex-col justify-between p-6 md:p-12"
    >
      <div className="flex items-center justify-between">
        <span className="font-vante-mono text-[12px] uppercase tracking-[0.12em] text-[var(--mid)]">
          NAVIGATION
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-4 h-[34px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer"
        >
          <span>CLOSE</span>
          <X size={13} />
        </button>
      </div>

      <nav className="flex flex-col gap-3 my-auto">
        {links.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => jumpTo(item.id)}
            className="text-left text-[36px] md:text-[64px] font-normal tracking-[-0.04em] leading-[1.05] text-[var(--ink)] hover:text-[var(--mid)] transition-colors bg-transparent border-none p-0 cursor-pointer flex items-baseline gap-4"
          >
            <span className="font-vante-mono text-[12px] text-[var(--mid)]">0{idx + 1}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line)]">
        <Link
          to={switchTo}
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-5 h-[36px] text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
        >
          {switchLabel}
        </Link>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-vante-mono text-[12px] text-[var(--ink)] no-underline hover:text-[var(--mid)]"
        >
          <span>DOWNLOAD RESUME</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
