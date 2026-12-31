import { useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router";
import { LiquidThemeToggle } from "../vante/LiquidThemeToggle";
import { EyeFollowButton } from "../vante/EyeFollowButton";
import { VanteMenuOverlay } from "../vante/VanteMenuOverlay";
import { HamburgerMenuIcon } from "../vante/HamburgerMenuIcon";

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
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/92 backdrop-blur-md text-[var(--ink)] transition-colors duration-300"
        style={{
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        <motion.div
          className="absolute top-0 left-0 h-[2px] bg-[var(--ink)] z-50 origin-left pointer-events-none"
          style={{ scaleX: progressScaleX, width: "100%" }}
        />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[64px] flex items-center justify-between gap-3">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 text-[17px] sm:text-[19px] font-semibold tracking-[0.09em] text-[var(--ink)] hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-none p-0 shrink-0 min-h-[44px]"
          >
            <svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor" aria-hidden="true">
              <path d="M11 0l11 18h-6.200L11 9.600 6.200 18H0z" />
            </svg>
            <span>SAGAR</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div className="scale-[0.88] sm:scale-100 origin-right">
              <LiquidThemeToggle />
            </div>

            {isSecurity ? (
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full border border-[var(--pill-border)] text-[var(--ink)] px-3 sm:px-4 min-h-[40px] sm:min-h-0 sm:h-[32px] text-[10.5px] sm:text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors whitespace-nowrap"
              >
                <span className="hidden sm:inline">UI/UX DESIGN</span>
                <span className="sm:hidden">UI/UX</span>
              </Link>
            ) : (
              <Link
                to="/security"
                className="inline-flex items-center justify-center rounded-full border border-[var(--pill-border)] text-[var(--ink)] px-3 sm:px-4 min-h-[40px] sm:min-h-0 sm:h-[32px] text-[10.5px] sm:text-[12px] font-medium tracking-[0.06em] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors whitespace-nowrap"
              >
                <span className="hidden sm:inline">CYBER SECURITY</span>
                <span className="sm:hidden">SECURITY</span>
              </Link>
            )}

            <EyeFollowButton
              href="mailto:sagar.sah.design@gmail.com"
              text="LET'S TALK"
              className="hidden sm:inline-flex"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] text-[var(--ink)] bg-transparent px-3 sm:px-4 min-h-[40px] sm:min-h-0 sm:h-[32px] text-[10.5px] sm:text-[12px] font-medium tracking-[0.06em] cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors whitespace-nowrap"
            >
              <span>MENU</span>
              <HamburgerMenuIcon isOpen={menuOpen} size={16} strokeWidth={2.5} />
            </button>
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
                { label: "Incident Analysis", id: "sec-incidents" },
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
