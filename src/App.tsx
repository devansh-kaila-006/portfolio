import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from './data/profile';
import { getThemeMeta, type ThemeId } from './data/themes';
import { useOpenVsxStats } from './hooks/useOpenVsxStats';
import { useTheme } from './hooks/useTheme';
import { BootLoader } from './components/BootLoader';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RouteLoaderBar } from './components/RouteLoaderBar';
import { RouteSkeletonGate } from './components/RouteSkeletonGate';
import { ScrollRail } from './components/ScrollRail';
import {
  ContactSkeleton,
  ExperienceSkeleton,
  HomeSkeleton,
  ResearchSkeleton,
  StackSkeleton,
  WorkSkeleton,
} from './components/Skeletons';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary pages & heavy interactive overlays for fast initial paint
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage }))
);
const StackPage = lazy(() =>
  import('./pages/StackPage').then((m) => ({ default: m.StackPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const TerminalModal = lazy(() =>
  import('./components/TerminalModal').then((m) => ({ default: m.TerminalModal }))
);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Devansh Kaila — Forward Deployed Engineer & AI Systems Builder',
  '/experience': 'Experience — Devansh Kaila',
  '/work': 'Work & Live Tools — Devansh Kaila',
  '/research': 'IEEE Research — Devansh Kaila',
  '/stack': 'Technical Stack — Devansh Kaila',
  '/contact': 'Contact — Devansh Kaila',
};

function getRouteGroup(pathname: string): string {
  if (pathname === '/work' || pathname.startsWith('/work/')) return '/work';
  return pathname;
}

export default function App() {
  const openVsx = useOpenVsxStats();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [terminalMounted, setTerminalMounted] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const prevGroupRef = useRef<string>(getRouteGroup(location.pathname));

  const routeGroup = getRouteGroup(location.pathname);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2100);
  }, []);

  const handleSelectTheme = useCallback(
    (next: ThemeId) => {
      setTheme(next);
      showToast(`Theme: ${getThemeMeta(next).name}`);
    },
    [setTheme, showToast]
  );

  const openPalette = useCallback(() => {
    setTerminalOpen(false);
    setPaletteMounted(true);
    setPaletteOpen(true);
  }, []);

  const openTerminal = useCallback(() => {
    setPaletteOpen(false);
    setTerminalMounted(true);
    setTerminalOpen(true);
  }, []);

  // Redirect legacy #project/<id> URLs to clean /work/<id> routes
  useEffect(() => {
    if (location.hash.startsWith('#project/')) {
      const id = location.hash.slice('#project/'.length);
      if (FLAGSHIP_PROJECTS.some((p) => p.id === id)) {
        navigate(`/work/${id}`, { replace: true });
      }
    }
  }, [location.hash, navigate]);

  // Scroll to top only when switching top-level pages (not opening /work/:id drawer)
  useEffect(() => {
    if (prevGroupRef.current !== routeGroup) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      prevGroupRef.current = routeGroup;
    }

    if (location.pathname.startsWith('/work/')) {
      const id = location.pathname.slice('/work/'.length);
      const proj = FLAGSHIP_PROJECTS.find((p) => p.id === id);
      document.title = proj ? `${proj.title} — Devansh Kaila` : ROUTE_TITLES['/work'];
    } else {
      document.title = ROUTE_TITLES[location.pathname] ?? ROUTE_TITLES['/'];
    }
  }, [location.pathname, routeGroup]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
      } else if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey && e.key === '`') {
        e.preventDefault();
        setPaletteOpen(false);
        setTerminalMounted(true);
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const drawerOpen = location.pathname.startsWith('/work/');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-canvas text-fg flex flex-col transition-colors duration-200">
        <BootLoader />
        <RouteLoaderBar routeKey={routeGroup} />

        {/* Subtle tactile grain overlay */}
        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none fixed inset-0 z-[1]"
        />
        {/* Ultra-subtle CRT scanlines (active only in Phosphor theme) */}
        <div
          aria-hidden="true"
          className="scanline-overlay pointer-events-none fixed inset-0 z-[2]"
        />

        <div className="relative z-10 flex flex-col flex-1">
          <Navbar
            theme={theme}
            onSelectTheme={handleSelectTheme}
            onOpenPalette={openPalette}
            onOpenTerminal={openTerminal}
          />
          <main className="flex-1 flex flex-col min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <Routes location={location} key={routeGroup}>
                <Route
                  path="/"
                  element={
                    <RouteSkeletonGate routeKey="/" skeleton={<HomeSkeleton />}>
                      <HomePage openVsx={openVsx} />
                    </RouteSkeletonGate>
                  }
                />
                <Route
                  path="/experience"
                  element={
                    <Suspense fallback={<ExperienceSkeleton />}>
                      <RouteSkeletonGate routeKey="/experience" skeleton={<ExperienceSkeleton />}>
                        <ExperiencePage onToast={showToast} />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="/work"
                  element={
                    <Suspense fallback={<WorkSkeleton />}>
                      <RouteSkeletonGate routeKey="/work" skeleton={<WorkSkeleton />}>
                        <WorkPage openVsx={openVsx} onToast={showToast} />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="/work/:projectId"
                  element={
                    <Suspense fallback={<WorkSkeleton />}>
                      <RouteSkeletonGate routeKey="/work" skeleton={<WorkSkeleton />}>
                        <WorkPage openVsx={openVsx} onToast={showToast} />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="/research"
                  element={
                    <Suspense fallback={<ResearchSkeleton />}>
                      <RouteSkeletonGate routeKey="/research" skeleton={<ResearchSkeleton />}>
                        <ResearchPage onToast={showToast} />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="/stack"
                  element={
                    <Suspense fallback={<StackSkeleton />}>
                      <RouteSkeletonGate routeKey="/stack" skeleton={<StackSkeleton />}>
                        <StackPage />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <Suspense fallback={<ContactSkeleton />}>
                      <RouteSkeletonGate routeKey="/contact" skeleton={<ContactSkeleton />}>
                        <ContactPage openVsx={openVsx} onToast={showToast} />
                      </RouteSkeletonGate>
                    </Suspense>
                  }
                />
                <Route
                  path="*"
                  element={
                    <Suspense fallback={<HomeSkeleton />}>
                      <NotFoundPage />
                    </Suspense>
                  }
                />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer openVsx={openVsx} />
        </div>

        {paletteMounted && (
          <Suspense fallback={null}>
            <CommandPalette
              open={paletteOpen}
              theme={theme}
              openVsx={openVsx}
              onClose={() => setPaletteOpen(false)}
              onSelectTheme={handleSelectTheme}
              onOpenTerminal={openTerminal}
              onToast={showToast}
            />
          </Suspense>
        )}

        {terminalMounted && (
          <Suspense fallback={null}>
            <TerminalModal
              open={terminalOpen}
              theme={theme}
              openVsx={openVsx}
              onClose={() => setTerminalOpen(false)}
              onSelectTheme={handleSelectTheme}
              onToast={showToast}
            />
          </Suspense>
        )}

        <ScrollRail hidden={drawerOpen || paletteOpen || terminalOpen} />

        {/* Floating back-to-top button */}
        <AnimatePresence>
          {showBackToTop && !drawerOpen && !paletteOpen && !terminalOpen && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-4 sm:right-7 z-30 w-10 h-10 rounded-full border border-line-strong bg-surface/95 hover:bg-surface-hover backdrop-blur-md flex items-center justify-center text-fg-soft hover:text-fg shadow-card transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <Toast message={toastMessage} />
        <CustomCursor />
      </div>
    </MotionConfig>
  );
}
