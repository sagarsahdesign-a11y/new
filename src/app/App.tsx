import { lazy, Suspense, useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router';
import { SagarNav } from './components/sagar/SagarNav';
import { SagarHero } from './components/sagar/SagarHero';
import { SagarProjects } from './components/sagar/SagarProjects';
import { SagarExperience } from './components/sagar/SagarExperience';
import { SagarLifeOutside } from './components/sagar/SagarLifeOutside';
import { SagarPlayground } from './components/sagar/SagarPlayground';
import { SagarConstellation } from './components/sagar/SagarConstellation';
import { SagarFigMint } from './components/sagar/SagarFigMint';
import { SagarAbout } from './components/sagar/SagarAbout';
import { SagarTestimonials } from './components/sagar/SagarTestimonials';
import { SagarFooter } from './components/sagar/SagarFooter';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const SecurityPage = lazy(() => import('./pages/SecurityPage'));
const Exploit2DetectPage = lazy(() => import('./pages/Exploit2DetectPage'));

function HomePage() {
  return (
    <>
      <SagarHero />
      <SagarProjects />
      <SagarExperience />
      <SagarLifeOutside />
      <SagarPlayground />
      <SagarConstellation />
      <SagarFigMint />
      <SagarAbout />
      <SagarTestimonials />
    </>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'POP') return;

    if (hash) {
      const targetId = hash.slice(1);
      let attempts = 0;
      let rafId = 0;

      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        attempts += 1;
        if (attempts < 20) {
          rafId = requestAnimationFrame(tryScroll);
        }
      };

      rafId = requestAnimationFrame(tryScroll);
      return () => cancelAnimationFrame(rafId);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, navigationType]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <SagarNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#f7f7f7]" />}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route
          path="/security"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#f7f7f7]" />}>
              <SecurityPage />
            </Suspense>
          }
        />
        <Route
          path="/security/exploit2detect"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#f7f7f7]" />}>
              <Exploit2DetectPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SagarFooter />
    </BrowserRouter>
  );
}
