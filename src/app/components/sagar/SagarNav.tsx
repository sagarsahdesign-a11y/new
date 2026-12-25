import { useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Shield, Palette, ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { RESUME_URL } from "../../../data/securityPortfolio";
import { LiquidThemeToggle } from "../vante/LiquidThemeToggle";
import { EyeFollowButton } from "../vante/EyeFollowButton";
import { VanteMenuOverlay } from "../vante/VanteMenuOverlay";

export function SagarNav() {
  const { scrollYProgress } = useScroll();
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHomeOrSecurity = pathname === "/" || pathname === "/security";
  const isSecurity = pathname.startsWith("/security");

  // On "/" and "/security", VanteScrollHero renders the exact Vante top bar.
  if (isHomeOrSecurity) {
    return (
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-[var(--ink)] z-50 origin-left pointer-events-none"
        style={{ scaleX: progressScaleX, width: "100%" }}
      />
    );
  }

  const handleLogoClick = () => {
    navigate(isSecurity ? "/security" : "/");
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/92 backdrop-blur-md border-b border-[var(--line)] text-[var(--ink)] transition-colors duration-300"
        style={{
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        <motion.div
          className="absolute top-0 left-0 h-[2px] bg-[var(--ink)] z-50 origin-left"
          style={{ scaleX: progressScaleX, width: "100%" }}
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-[56px] flex items-center justify-between gap-2">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 text-[16px] sm:text-[17px] font-semibold tracking-[0.09em] text-[var(--ink)] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-none p-0 shrink-0 min-h-[44px]"
          >
            <svg width="18" height="15" viewBox="0 0 22 18" fill="currentColor" aria-hidden="true">
              <path d="M11 0l11 18h-6.200L11 9.600 6.200 18H0z" />
            </svg>
            <span>SAGAR</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="scale-[0.86] sm:scale-100 origin-right">
              <LiquidThemeToggle />
            </div>

            {isSecurity ? (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] text-[var(--ink)] px-3 sm:px-3.5 h-[34px] sm:h-[32px] text-[10.5px] sm:text-[12px] font-medium tracking-[0.05em] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors whitespace-nowrap"
              >
                <Palette size={12} aria-hidden="true" />
                <span>UI/UX</span>
              </Link>
            ) : (
              <Link
                to="/security"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] text-[var(--ink)] px-3 sm:px-3.5 h-[34px] sm:h-[32px] text-[10.5px] sm:text-[12px] font-medium tracking-[0.05em] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors whitespace-nowrap"
              >
                <Shield size={12} aria-hidden="true" />
                <span className="hidden sm:inline">CYBER SECURITY</span>
                <span className="sm:hidden">SECURITY</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="sm:hidden inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] text-[var(--ink)] bg-transparent px-3 h-[34px] text-[10.5px] font-medium tracking-[0.05em] cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
            >
              <span>MENU</span>
              <span
                aria-hidden="true"
                className="block w-[11px] h-[6px] border-t border-b border-current"
              />
            </button>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 rounded-full border border-[var(--pill-border)] text-[var(--ink)] px-3.5 h-[32px] text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
            >
              <span>RESUME</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <EyeFollowButton
              href="mailto:sagar.sah.design@gmail.com"
              text="LET'S TALK"
              className="hidden sm:inline-flex"
            />
          </div>
        </div>
      </header>

      <VanteMenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={
          isSecurity
            ? [
                { label: "Security Home", id: "sec-projects" },
                { label: "Research & Papers", id: "sec-research" },
              ]
            : [
                { label: "Case Study Top", id: "root" },
              ]
        }
        switchLabel={isSecurity ? "SWITCH TO UI/UX" : "SWITCH TO CYBER SECURITY"}
        switchTo={isSecurity ? "/" : "/security"}
      />
    </>
  );
}
