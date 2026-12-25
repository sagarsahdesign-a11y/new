import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Plus, Minus } from "lucide-react";
import { Link } from "react-router";

export function WeichieHero({
  eyebrow,
  title,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  facts,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  facts: { value: string; label: string }[];
}) {
  return (
    <section className="bg-white pt-[112px] pb-16 md:pt-[136px] md:pb-24 border-b border-[#E5E3DE]">
      <div className="max-w-[1160px] mx-auto px-6">
        <p
          className="text-[11px] uppercase tracking-[0.08em] text-[#525252] mb-6"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {eyebrow}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h1
              className="text-[36px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#161616] max-w-[18ch]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {title}
            </h1>

            <p className="mt-5 text-[16px] md:text-[18px] leading-[1.6] text-[#525252] max-w-[54ch]">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#161616] text-white px-5 py-3 text-[14px] font-medium no-underline hover:bg-[#2E2E2E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>

              {secondaryCtaHref && secondaryCtaLabel && (
                <a
                  href={secondaryCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#D6D3CC] bg-white px-5 py-3 text-[14px] font-medium text-[#161616] no-underline hover:border-[#161616] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
                >
                  <span>{secondaryCtaLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Unboxed typographic facts column */}
          <dl className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E5E3DE] pt-6 lg:pt-0 lg:pl-8 grid grid-cols-2 lg:grid-cols-1 gap-y-5 gap-x-6 m-0">
            {facts.map((f) => (
              <div key={f.label}>
                <dt
                  className="text-[11px] uppercase tracking-[0.06em] text-[#6B6B6B]"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {f.label}
                </dt>
                <dd className="mt-1 text-[22px] font-semibold tracking-[-0.03em] text-[#161616]">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export interface WeichieShowcaseCard {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  to?: string;
  href?: string;
}

export function WeichieShowcaseSection({
  id,
  eyebrow,
  heading,
  cards,
  extraCards,
  ctaLabel,
  ctaTo,
  ctaHref,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  cards: [WeichieShowcaseCard, WeichieShowcaseCard, WeichieShowcaseCard];
  extraCards?: WeichieShowcaseCard[];
  ctaLabel: string;
  ctaTo?: string;
  ctaHref?: string;
}) {
  const staggerOffsets = ["md:mt-0", "md:mt-20", "md:mt-8"];

  const renderCard = (c: WeichieShowcaseCard, idx: number, staggered: boolean) => {
    const inner = (
      <article className="group">
        <div className="aspect-[4/3.2] rounded-[12px] overflow-hidden bg-[#E9E7E2] border border-[#E5E3DE]">
          <img
            src={c.image}
            alt={c.title}
            loading="lazy"
            className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-90 block"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#161616] group-hover:text-[#FF5A36] transition-colors duration-150">
            {c.title}
          </h3>
          <span
            className="text-[11px] uppercase tracking-[0.06em] text-[#6B6B6B] shrink-0"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {c.category}
          </span>
        </div>
        <p className="mt-1.5 text-[14px] leading-[1.55] text-[#525252] max-w-[38ch]">
          {c.description}
        </p>
      </article>
    );

    const linkClass =
      "block no-underline text-inherit rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]";

    return (
      <div key={c.id} className={staggered ? staggerOffsets[idx % 3] : ""}>
        {c.to ? (
          <Link to={c.to} className={linkClass}>
            {inner}
          </Link>
        ) : (
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {inner}
          </a>
        )}
      </div>
    );
  };

  return (
    <section id={id} className="bg-[#F5F4F1] py-20 md:py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B] mb-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {eyebrow}
            </p>
            <h2
              className="text-[32px] md:text-[44px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#161616]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {heading}
            </h2>
          </div>

          {ctaTo ? (
            <Link
              to={ctaTo}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-[8px] bg-[#161616] text-white px-4 py-2.5 text-[13px] font-medium no-underline hover:bg-[#2E2E2E] transition-colors duration-150"
            >
              <span>{ctaLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ) : (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-[8px] bg-[#161616] text-white px-4 py-2.5 text-[13px] font-medium no-underline hover:bg-[#2E2E2E] transition-colors duration-150"
            >
              <span>{ctaLabel}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Staggered 3-column showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {cards.map((c, idx) => renderCard(c, idx, true))}
        </div>

        {/* Additional work below a clean divider */}
        {extraCards && extraCards.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#E5E3DE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {extraCards.map((c, idx) => renderCard(c, idx, false))}
          </div>
        )}
      </div>
    </section>
  );
}

export function WeichieStickySystems({
  id,
  eyebrow,
  stickyTitle,
  blocks,
  extraContent,
}: {
  id?: string;
  eyebrow: string;
  stickyTitle: string;
  blocks: {
    title: string;
    description: string;
    bullets: string[];
  }[];
  extraContent?: ReactNode;
}) {
  return (
    <section id={id} className="bg-white py-20 md:py-24 border-t border-[#E5E3DE]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B] mb-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {eyebrow}
            </p>
            <h2
              className="text-[28px] md:text-[36px] font-semibold tracking-[-0.035em] leading-[1.12] text-[#161616] max-w-[18ch]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {stickyTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E5E3DE]">
            {blocks.map((b, i) => (
              <div key={b.title} className={i === 0 ? "pb-8" : "py-8"}>
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#161616] mb-2">
                  {b.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#525252] max-w-[60ch] mb-4">
                  {b.description}
                </p>
                <ul className="space-y-1.5 text-[14px] text-[#525252]">
                  {b.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#FF5A36] font-bold">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {extraContent && <div className="mt-14">{extraContent}</div>}
      </div>
    </section>
  );
}

export function WeichieAccordionSection({
  id,
  eyebrow,
  heading,
  promptPlaceholder,
  items,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  promptPlaceholder: string;
  items: { title: string; detail: string }[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [needText, setNeedText] = useState("");

  return (
    <section id={id} className="bg-white py-20 md:py-24 border-t border-[#E5E3DE]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <p
              className="text-[11px] uppercase tracking-[0.08em] text-[#6B6B6B] mb-2"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {eyebrow}
            </p>
            <h2
              className="text-[32px] md:text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#161616]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {heading}
            </h2>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const subject = encodeURIComponent(
                needText ? `Project inquiry: ${needText}` : "Project inquiry"
              );
              window.location.href = `mailto:sagar.sah.design@gmail.com?subject=${subject}`;
            }}
            className="lg:col-span-6 flex items-center gap-2 rounded-[10px] bg-[#F5F4F1] border border-[#E5E3DE] p-2 pl-4"
          >
            <span className="text-[13px] font-medium text-[#161616] shrink-0">
              I need a
            </span>
            <input
              type="text"
              value={needText}
              onChange={(e) => setNeedText(e.target.value)}
              placeholder={promptPlaceholder}
              aria-label="What do you need?"
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-[13px] text-[#161616] placeholder:text-[#767676]"
            />
            <button
              type="submit"
              className="rounded-[6px] bg-[#161616] text-white px-3.5 py-2 text-[12px] font-medium hover:bg-[#2E2E2E] transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
            >
              Send &rarr;
            </button>
          </form>
        </div>

        {/* 2-column + accordion grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E5E3DE]">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.title} className="border-b border-[#E5E3DE]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left bg-transparent border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
                >
                  <span className="flex items-center gap-3 text-[14px] font-medium text-[#161616]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36] shrink-0" />
                    {item.title}
                  </span>
                  {isOpen ? (
                    <Minus size={14} className="text-[#525252]" aria-hidden="true" />
                  ) : (
                    <Plus size={14} className="text-[#525252]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="pb-4 pl-4 text-[14px] leading-[1.6] text-[#525252]">
                    {item.detail}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
