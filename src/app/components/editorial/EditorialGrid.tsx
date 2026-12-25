import type { ReactNode } from "react";

export function Crosshair({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const posClass =
    position === "top-left"
      ? "-top-[5px] -left-[5px]"
      : position === "top-right"
      ? "-top-[5px] -right-[5px]"
      : position === "bottom-left"
      ? "-bottom-[5px] -left-[5px]"
      : "-bottom-[5px] -right-[5px]";

  return (
    <span
      aria-hidden="true"
      className={`hidden md:flex absolute ${posClass} w-[9px] h-[9px] items-center justify-center text-[#a1a1aa] select-none pointer-events-none z-10`}
      style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, lineHeight: 1 }}
    >
      +
    </span>
  );
}

export function EditorialSection({
  id,
  children,
  className = "",
  noBottomBorder = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  noBottomBorder?: boolean;
}) {
  return (
    <section
      id={id}
      className={`bg-[#f7f7f7] ${noBottomBorder ? "" : "border-b border-[#e4e4e7]"} ${className}`}
    >
      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24 md:border-x md:border-[#e4e4e7]">
        <Crosshair position="top-left" />
        <Crosshair position="top-right" />
        {children}
      </div>
    </section>
  );
}

export function EditorialSectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  action,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
      <div>
        <p
          className="text-[11px] uppercase tracking-[0.1em] text-[#71717a] mb-3"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <span className="text-[#1547DD] font-medium">{index}</span>
          <span className="mx-2 text-[#d4d4d8]">/</span>
          {eyebrow}
        </p>
        <h2
          className="text-[28px] md:text-[38px] font-semibold tracking-[-0.04em] leading-[1.1] text-[#18181b]"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-[15px] md:text-[17px] text-[#52525b] max-w-[58ch] leading-[1.6]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
