import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router';
import { RESUME_URL, UIUX_RESUME_URL } from '../../../data/securityPortfolio';

interface MenuLink {
  label: string;
  id?: string;
  to?: string;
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
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isSecurity = pathname.startsWith('/security');
  const resumeHref = isSecurity ? RESUME_URL : UIUX_RESUME_URL;
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [showItems, setShowItems] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);
  const [hoveredFooter, setHoveredFooter] = useState<number | null>(null);

  useEffect(() => {
    if (!open) {
      setShowItems(false);
      setHoveredNav(null);
      setHoveredFooter(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(
      () => setShowItems(true),
      prefersReducedMotion ? 0 : 180
    );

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
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, prefersReducedMotion]);

  const handleItemClick = (item: MenuLink) => {
    onClose();
    if (item.to) {
      navigate(item.to);
      return;
    }
    if (item.id) {
      requestAnimationFrame(() => {
        document.getElementById(item.id!)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  const mainLinks: MenuLink[] = [
    ...links.map((item) =>
      item.id === 'about' && !item.to ? { ...item, to: '/about' } : item
    ),
    {
      label: isSecurity ? 'UI/UX Design' : 'Cyber Security',
      to: switchTo,
    },
  ];

  const footerItems = [
    {
      title: 'Resume',
      href: resumeHref,
      external: true,
    },
    {
      title: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sagar-kumar-sah/',
      external: true,
    },
    {
      title: 'GitHub',
      href: 'https://github.com/sagarsahdesign-a11y',
      external: true,
    },
    {
      title: "Let's Talk",
      href: 'mailto:sagar.sah.design@gmail.com',
      external: false,
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50"
        >
          {/* Subtle backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[3px]"
          />

          {/* Morphed Menu Card */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.25,
                    borderRadius: '40px',
                    transformOrigin: 'top right',
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              borderRadius: '24px',
              transformOrigin: 'top right',
            }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.25,
                    borderRadius: '40px',
                    transformOrigin: 'top right',
                  }
            }
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 22,
              mass: 0.9,
            }}
            className="fixed top-3 right-3 sm:top-5 sm:right-6 w-[calc(100vw-24px)] sm:w-[440px] max-h-[calc(100dvh-24px)] overflow-y-auto bg-[var(--ink)] text-[var(--bg)] shadow-2xl flex flex-col justify-between p-6 sm:p-8"
          >
            {/* Top Bar inside Morphed Card */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-vante-mono text-[11px] uppercase tracking-[0.12em] opacity-60">
                NAVIGATION
              </span>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center rounded-full bg-[var(--bg)] text-[var(--ink)] px-5 h-[40px] min-w-[92px] text-[12px] font-medium tracking-[0.06em] uppercase border-none cursor-pointer hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bg)]"
              >
                CLOSE
              </button>
            </div>

            {/* Perspective 3D Nav Links with Spring Arrow */}
            <nav
              aria-label="Section links"
              className="flex flex-col gap-1 my-8 sm:my-10"
            >
              {showItems &&
                mainLinks.map((item, i) => {
                  const isHovered = hoveredNav === i;
                  return (
                    <div
                      key={item.label}
                      style={{
                        perspective: '70px',
                        perspectiveOrigin: 'bottom',
                      }}
                    >
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, rotateX: 90, y: 40 }
                        }
                        animate={{ opacity: 1, rotateX: 0, y: 0 }}
                        transition={{
                          delay: prefersReducedMotion ? 0 : i * 0.04,
                          type: 'spring',
                          stiffness: 120,
                          damping: 16,
                          mass: 0.8,
                        }}
                        onMouseEnter={() => setHoveredNav(i)}
                        onMouseLeave={() => setHoveredNav(null)}
                        className="flex items-center gap-2"
                      >
                        <motion.svg
                          animate={{ width: isHovered ? 38 : 0 }}
                          initial={{ width: 0 }}
                          height="24"
                          viewBox="0 0 105 62"
                          fill="none"
                          aria-hidden="true"
                          transition={{
                            type: 'spring',
                            stiffness: 220,
                            damping: 22,
                          }}
                          className="shrink-0 overflow-hidden"
                        >
                          <path
                            d="M0 31H103M103 31L73.5 1.5M103 31L73.5 60.5"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            vectorEffect="non-scaling-stroke"
                          />
                        </motion.svg>

                        <button
                          type="button"
                          onClick={() => handleItemClick(item)}
                          className="text-left text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.18] min-h-[44px] text-[var(--bg)] bg-transparent border-none p-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
                        >
                          {item.label}
                        </button>
                      </motion.div>
                    </div>
                  );
                })}
            </nav>

            {/* 2-Column Footer Links with Spring Underline */}
            {showItems && (
              <div
                aria-label="Quick links"
                className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-5 border-t border-current/15"
              >
                {footerItems.map((link, i) => {
                  const isHovered2 = hoveredFooter === i;
                  const labelNode = (
                    <>
                      <span>{link.title}</span>
                      <motion.span
                        aria-hidden="true"
                        animate={{ width: isHovered2 ? '100%' : '0%' }}
                        initial={{ width: '0%' }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 25,
                        }}
                        className="block h-[1.5px] bg-current mt-0.5"
                      />
                    </>
                  );

                  return (
                    <motion.div
                      key={link.title}
                      initial={
                        prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : 0.16 + i * 0.05,
                        type: 'spring',
                        stiffness: 120,
                        damping: 16,
                      }}
                      onMouseEnter={() => setHoveredFooter(i)}
                      onMouseLeave={() => setHoveredFooter(null)}
                      className="w-fit"
                    >
                      {link.to ? (
                        <Link
                          to={link.to}
                          onClick={onClose}
                          className="inline-block text-[15px] sm:text-[16px] font-medium text-[var(--bg)] no-underline py-1"
                        >
                          {labelNode}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          onClick={onClose}
                          className="inline-block text-[15px] sm:text-[16px] font-medium text-[var(--bg)] no-underline py-1"
                        >
                          {labelNode}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
