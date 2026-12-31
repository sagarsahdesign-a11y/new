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
import { SagarFooter } from './components/sagar/SagarFooter';
import { ColumnCurtainPreloader } from './components/vante/ColumnCurtainPreloader';
import { CursorDotTrail } from './components/vante/CursorDotTrail';
import { DrawingCanvasSection } from './components/vante/DrawingCanvasSection';
import UiUxHomePage from './pages/UiUxHomePage';
import SecurityPage from './pages/SecurityPage';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const Exploit2DetectPage = lazy(() => import('./pages/Exploit2DetectPage'));
const SecurityCaseStudiesPage = lazy(() => import('./pages/SecurityCaseStudiesPage'));
const SecurityCaseStudyPage = lazy(() => import('./pages/SecurityCaseStudyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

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
      <ColumnCurtainPreloader />
      <CursorDotTrail />
      <ScrollManager />
      <SagarNav />
      <Routes>
        <Route path="/" element={<UiUxHomePage />} />
        <Route
          path="/about"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#F5F4F1]" />}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route path="/security" element={<SecurityPage />} />
        <Route
          path="/security/exploit2detect"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[#F5F4F1]" />}>
              <Exploit2DetectPage />
            </Suspense>
          }
        />
        <Route
          path="/security/case-studies"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
              <SecurityCaseStudiesPage />
            </Suspense>
          }
        />
        <Route
          path="/security/case-studies/:slug"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
              <SecurityCaseStudyPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DrawingCanvasSection />
      <SagarFooter />
    </BrowserRouter>
  );
}
