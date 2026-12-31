import { Link, useLocation } from "react-router";
import { RESUME_URL, UIUX_RESUME_URL } from "../../../data/securityPortfolio";
import { EyeFollowButton } from "../vante/EyeFollowButton";

export function SagarFooter() {
  const { pathname } = useLocation();
  const isSecurity = pathname.startsWith("/security");

  return (
    <footer className="bg-[var(--bg)] text-[var(--ink)] border-t border-[var(--line)] pt-20 md:pt-28 pb-6 px-4 sm:px-8 transition-colors duration-300 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row: Left CTA Heading + Pills, Right Social Links */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 pb-16 md:pb-24">
          <div>
            <h2 className="text-[40px] sm:text-[56px] md:text-[68px] font-normal tracking-[-0.04em] leading-[0.98] text-[var(--ink)]">
              <span className="block">Let&apos;s build</span>
              <span className="block">something real</span>
            </h2>

            <a
              href="mailto:sagar.sah.design@gmail.com"
              className="mt-5 inline-block text-[16px] sm:text-[18px] font-normal tracking-[-0.02em] text-[var(--mid)] hover:text-[var(--ink)] no-underline transition-colors break-all"
            >
              sagar.sah.design@gmail.com
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={isSecurity ? RESUME_URL : UIUX_RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--pill-border)] px-5 min-h-[44px] text-[11px] font-vante-mono uppercase tracking-[0.06em] text-[var(--ink)] no-underline hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
              >
                <span>VIEW RESUME</span>
                <span aria-hidden="true">→</span>
              </a>

              <EyeFollowButton
                href="mailto:sagar.sah.design@gmail.com"
                text="LET'S TALK"
                eyeSizePx={28}
                pupilSizePx={8}
                padding="6px 6px 6px 18px"
                className="min-h-[44px]"
              />
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6 md:pr-6">
            <Link
              to={isSecurity ? "/" : "/security"}
              className="inline-flex items-center gap-2 min-h-[44px] text-[20px] md:text-[22px] font-normal tracking-[-0.02em] text-[var(--ink)] no-underline hover:text-[var(--mid)] transition-colors"
            >
              <span>
                {isSecurity
                  ? "Switch to UI/UX Portfolio"
                  : "Switch to Cyber Security Portfolio"}
              </span>
              <span aria-hidden="true">↗</span>
            </Link>

            <div className="flex flex-wrap gap-10 sm:gap-14">
            <ul className="space-y-1.5 text-[18px] md:text-[20px] font-normal tracking-[-0.02em] list-none p-0 m-0">
              <li>
                <a
                  href="https://www.linkedin.com/in/sagar-kumar-sah/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] no-underline hover:text-[var(--mid)] transition-colors"
                >
                  Linkedin
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sagarsahdesign-a11y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] no-underline hover:text-[var(--mid)] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.behance.net/sagarsahdesign"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] no-underline hover:text-[var(--mid)] transition-colors"
                >
                  Behance
                </a>
              </li>
            </ul>

            <ul className="space-y-1.5 text-[18px] md:text-[20px] font-normal tracking-[-0.02em] list-none p-0 m-0">
              <li>
                <Link
                  to="/"
                  className={`no-underline transition-colors ${
                    !isSecurity ? "text-[var(--ink)]" : "text-[var(--mid)] hover:text-[var(--ink)]"
                  }`}
                >
                  UI/UX
                </Link>
              </li>
              <li>
                <Link
                  to="/security"
                  className={`no-underline transition-colors ${
                    isSecurity ? "text-[var(--ink)]" : "text-[var(--mid)] hover:text-[var(--ink)]"
                  }`}
                >
                  Security
                </Link>
              </li>
              <li>
                <Link
                  to="/security/exploit2detect"
                  className="text-[var(--mid)] no-underline hover:text-[var(--ink)] transition-colors"
                >
                  Exploit2Detect
                </Link>
              </li>
            </ul>
            </div>
          </div>
        </div>

        {/* Giant Full-Width Wordmark */}
        <div
          aria-hidden="true"
          className="w-full select-none font-extrabold uppercase tracking-[-0.055em] leading-[0.82] text-[var(--ink)] text-center whitespace-nowrap py-2"
          style={{ fontSize: "clamp(72px, 21.5vw, 320px)" }}
        >
          SAGAR&apos;
        </div>

        {/* Bottom Micro-Bar */}
        <div className="mt-6 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-vante-mono text-[var(--mid)]">
          <span>©2026 · Sagar Kumar Sah</span>
          <span>UI/UX Design &amp; Detection Engineering</span>
          <div className="flex items-center gap-4">
            <span>Bengaluru, India</span>
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold bg-[var(--ink)] text-[var(--bg)] leading-none">
              IN
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
