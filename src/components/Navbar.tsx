import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Github, Menu, Search, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ThemeId } from '../data/themes';
import { ThemeSwitcher } from './ThemeSwitcher';

const NAV_ITEMS = [
  { label: 'Experience', to: '/experience' },
  { label: 'Work', to: '/work' },
  { label: 'Research', to: '/research' },
  { label: 'Stack', to: '/stack' },
  { label: 'Contact', to: '/contact' },
];

interface NavbarProps {
  theme: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  onOpenPalette: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  theme,
  onSelectTheme,
  onOpenPalette,
  onOpenTerminal,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  function isNavActive(to: string): boolean {
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  }

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-250 ${
        scrolled
          ? 'nav-glass backdrop-blur-md border-b border-line'
          : 'nav-glass-top backdrop-blur-sm border-b border-line-faint'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2 lg:gap-3">
        {/* Monogram / Brand → Home */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-theme-inner shrink-0"
        >
          <motion.span
            whileHover={{ rotate: -4, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
            className="w-7 h-7 rounded-theme-inner bg-tint-sm border border-line-strong flex items-center justify-center font-mono text-[11px] font-semibold tracking-tight text-fg group-hover:border-accent-border transition-colors"
          >
            {PROFILE.initials}
          </motion.span>
          <span className="text-[13.5px] font-medium tracking-tight text-fg">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop nav with gliding active pill */}
        <nav className="hidden md:flex items-center gap-0.5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-theme-inner text-[12.5px] lg:text-[13px] whitespace-nowrap transition-colors ${
                  isActive ? 'text-fg font-medium' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-theme-inner bg-tint-md border border-line"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right utility */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Search (Cmd/Ctrl+K)"
            className="inline-flex items-center gap-2 h-8 px-2 lg:px-2.5 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md hover:border-line-strong text-fg-muted hover:text-fg text-[12px] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline font-mono text-[11px]">Search</span>
            <kbd className="hidden lg:inline font-mono text-[10px] px-1 py-0.5 rounded bg-tint-sm border border-line text-fg-muted">
              ⌘K
            </kbd>
          </button>

          <ThemeSwitcher theme={theme} onSelect={onSelectTheme} />

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenTerminal}
            title="Open interactive terminal (`)"
            aria-label="Open interactive terminal"
            className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md hover:border-signal-border flex items-center justify-center text-fg-soft hover:text-signal transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
          </motion.button>
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md hover:border-line-strong flex items-center justify-center text-fg-soft hover:text-fg transition-colors"
          >
            <Github className="w-4 h-4" />
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-8 h-8 rounded-theme-inner border border-line-strong flex items-center justify-center text-fg-soft hover:text-fg hover:bg-tint-sm transition-colors"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                <X className="w-4 h-4" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                <Menu className="w-4 h-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Animated mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-b border-line bg-surface/98 backdrop-blur-lg max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
          >
            <div className="px-5 py-4 space-y-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-theme-inner text-sm transition-colors ${
                  location.pathname === '/'
                    ? 'text-fg bg-tint-md font-medium'
                    : 'text-fg-soft hover:text-fg hover:bg-tint-sm'
                }`}
              >
                Overview
              </Link>
              {NAV_ITEMS.map((item, idx) => {
                const active = isNavActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2 rounded-theme-inner text-sm transition-colors ${
                        active
                          ? 'text-fg bg-tint-md font-medium'
                          : 'text-fg-soft hover:text-fg hover:bg-tint-sm'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-3 mt-2 border-t border-line">
                <ThemeSwitcher
                  theme={theme}
                  onSelect={onSelectTheme}
                  variant="inline"
                />
              </div>

              <div className="pt-2 mt-2 border-t border-line flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-theme-inner border border-line bg-tint-xs text-xs font-mono text-fg-soft"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Command</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-theme-inner border border-line bg-tint-xs text-xs font-mono text-signal"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Terminal</span>
                </button>
              </div>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-theme-inner text-sm text-fg-muted hover:text-fg transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Razor-thin reading progress bar */}
      <motion.div
        style={{ scaleX, background: 'linear-gradient(90deg, var(--th-accent), var(--th-signal))' }}
        aria-hidden="true"
        className="h-px w-full origin-left opacity-80"
      />
    </motion.header>
  );
}
