import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Shield, Palette } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { RESUME_URL } from "../../../data/securityPortfolio";

const securityLinks = [
  { label: "Home", id: "sec-hero" },
  { label: "About", id: "sec-about" },
  { label: "Projects", id: "sec-projects" },
  { label: "Research", id: "sec-research" },
  { label: "Experience", id: "sec-experience" },
  { label: "Contact", id: "sec-contact" },
];

export function SagarNav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isSecurity = pathname.startsWith("/security");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleLogoClick = () => {
    if (isSecurity) {
      if (pathname === "/security") {
        document.getElementById("sec-hero")?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/security");
      }
      return;
    }

    if (pathname === "/") {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const handleSecurityNav = (id: string) => {
    if (pathname === "/security") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/security#${id}`);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Scroll progress */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-[#fe6301] z-50 origin-left"
        style={{ scaleX: progressScaleX, width: "100%" }}
      />

      <motion.div
        className={`absolute inset-0 bg-[rgba(247,247,247,0.92)] backdrop-blur-[12px] transition-all duration-300 ${
          scrolled ? "shadow-[0_1px_0_#e8e8e8]" : ""
        }`}
      />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 h-[56px] flex items-center justify-between gap-2">
        {/* Logo — sagar shah */}
        <button
          onClick={handleLogoClick}
          className="flex flex-col leading-tight hover:opacity-70 transition-opacity cursor-pointer shrink-0"
        >
          <span
            className="text-[15px] font-bold text-black tracking-[-0.5px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            sagar
          </span>
          <span
            className="text-[15px] font-bold text-black tracking-[-0.5px]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            shah
          </span>
        </button>

        {/* Security section links when in security mode */}
        {isSecurity && (
          <nav
            aria-label="Cybersecurity sections"
            className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-[#5f5f5f]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {securityLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSecurityNav(item.id)}
                className="hover:text-[#313131] transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {isSecurity ? (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 bg-white text-[#313131] border border-[#d0d0d0] rounded-full px-3.5 sm:px-4 h-[36px] text-[12px] sm:text-[13px] font-medium tracking-[-0.2px] no-underline hover:bg-[#f0f0f0] transition-colors shrink-0"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <Palette size={13} aria-hidden="true" className="text-[#fe6301]" />
              <span>Switch to UI/UX</span>
            </Link>
          ) : (
            <Link
              to="/security"
              className="inline-flex items-center gap-1.5 bg-white text-[#313131] border border-[#d0d0d0] rounded-full px-3.5 sm:px-4 h-[36px] text-[12px] sm:text-[13px] font-medium tracking-[-0.2px] no-underline hover:bg-[#f0f0f0] transition-colors shrink-0"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <Shield size={13} aria-hidden="true" className="text-[#fe6301]" />
              <span>Switch to Cyber Security</span>
            </Link>
          )}

          {/* Figma colorful icon (UI/UX mode) */}
          {!isSecurity && (
            <div className="hidden sm:flex w-[38px] h-[38px] items-center justify-center">
              <svg width="22" height="32" viewBox="0 0 38 57" fill="none">
                <path d="M19 28.5a9.5 9.5 0 1 1 0-19h9.5v19H19z" fill="#1ABCFE" />
                <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
                <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
                <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
                <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
              </svg>
            </div>
          )}

          {/* Resume pill */}
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:flex bg-white border border-[#d0d0d0] rounded-full px-5 h-[36px] text-[13px] font-medium text-black tracking-[-0.3px] items-center no-underline"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {isSecurity ? "Download Resume ↗" : "Resume"}
          </motion.a>

          {/* Let's Talk pill */}
          <motion.a
            href="mailto:sagar.sah.design@gmail.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden sm:flex bg-[#313131] text-white rounded-full px-5 h-[36px] items-center text-[13px] font-medium tracking-[-0.3px] no-underline"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Let's Talk!
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
