import { motion, useScroll, useTransform } from "motion/react";
import { Shield, Palette, ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { RESUME_URL } from "../../../data/securityPortfolio";
import { LiquidThemeToggle } from "../vante/LiquidThemeToggle";

export function SagarNav() {
  const { scrollYProgress } = useScroll();
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHomeOrSecurity = pathname === "/" || pathname === "/security";
  const isSecurity = pathname.startsWith("/security");

  // On "/" and "/security", VanteScrollHero renders the exact Vante top bar.
  if (isHomeOrSecurity) {
    return (
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-[#f4f1ea] z-50 origin-left pointer-events-none"
        style={{ scaleX: progressScaleX, width: "100%" }}
      />
    );
  }

  const handleLogoClick = () => {
    navigate(isSecurity ? "/security" : "/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/92 backdrop-blur-md border-b border-[rgba(244,241,234,0.14)]">
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-[#f4f1ea] z-50 origin-left"
        style={{ scaleX: progressScaleX, width: "100%" }}
      />

      <div className="max-w-[1360px] mx-auto px-6 h-[56px] flex items-center justify-between gap-4">
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2 text-[17px] font-semibold tracking-[0.09em] text-[#f4f1ea] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-none p-0 shrink-0"
        >
          <svg width="18" height="15" viewBox="0 0 22 18" fill="#f4f1ea" aria-hidden="true">
            <path d="M11 0l11 18h-6.200L11 9.600 6.200 18H0z" />
          </svg>
          <span>SAGAR</span>
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          <LiquidThemeToggle />
          {isSecurity ? (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,241,234,0.55)] text-[#f4f1ea] px-3.5 h-[32px] text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[#f4f1ea] hover:text-[#0a0a0b] transition-colors"
            >
              <Palette size={13} aria-hidden="true" />
              <span>UI/UX</span>
            </Link>
          ) : (
            <Link
              to="/security"
              className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,241,234,0.55)] text-[#f4f1ea] px-3.5 h-[32px] text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[#f4f1ea] hover:text-[#0a0a0b] transition-colors"
            >
              <Shield size={13} aria-hidden="true" />
              <span>CYBER SECURITY</span>
            </Link>
          )}

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[rgba(244,241,234,0.55)] text-[#f4f1ea] px-3.5 h-[32px] text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[#f4f1ea] hover:text-[#0a0a0b] transition-colors"
          >
            <span>RESUME</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <a
            href="mailto:sagar.sah.design@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,241,234,0.55)] text-[#f4f1ea] px-3.5 h-[32px] text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[#f4f1ea] hover:text-[#0a0a0b] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            <span>LET&apos;S TALK</span>
          </a>
        </div>
      </div>
    </header>
  );
}
