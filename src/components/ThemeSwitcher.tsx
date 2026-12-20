import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Palette } from 'lucide-react';
import { THEMES, type ThemeId } from '../data/themes';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onSelect: (id: ThemeId) => void;
  variant?: 'popover' | 'inline';
}

export function ThemeSwitcher({
  theme,
  onSelect,
  variant = 'popover',
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== 'popover') return;

    const onMouseDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, variant]);

  if (variant === 'inline') {
    return (
      <div className="space-y-1.5">
        <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim px-1">
          Theme
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
          {THEMES.map((t) => {
            const active = t.id === theme;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelect(t.id)}
                aria-label={`Switch to ${t.name} theme`}
                aria-pressed={active}
                className={`flex flex-col items-center gap-1 py-1.5 px-1 rounded-theme-inner border transition-colors cursor-pointer ${
                  active
                    ? 'border-accent bg-accent-bg'
                    : 'border-line bg-tint-xs hover:border-line-strong'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full border border-black/20 flex items-center justify-center shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${t.swatch.canvas} 48%, ${t.swatch.accent} 48%)`,
                  }}
                >
                  {active && (
                    <Check
                      className="w-2.5 h-2.5 drop-shadow"
                      style={{ color: t.mode === 'light' ? '#18181b' : '#ffffff' }}
                    />
                  )}
                </span>
                <span className="font-mono text-[9.5px] text-fg-soft truncate max-w-full">
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <div ref={rootRef} className="relative">
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Theme: ${current.name}. Change theme`}
        title={`Theme: ${current.name}`}
        className="inline-flex items-center gap-1.5 h-8 px-2 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md hover:border-line-strong text-fg-soft hover:text-fg transition-colors cursor-pointer"
      >
        <span
          className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
          style={{
            background: `linear-gradient(135deg, ${current.swatch.canvas} 46%, ${current.swatch.accent} 46%)`,
          }}
        />
        <Palette className="w-3.5 h-3.5 opacity-80" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Choose portfolio theme"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-64 rounded-theme-card border border-line-strong bg-surface p-2 shadow-modal z-50"
          >
            <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim">
              Appearance · 5 Themes
            </div>
            <div className="space-y-1">
              {THEMES.map((t) => {
                const active = t.id === theme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      onSelect(t.id);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-theme-inner text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-accent-bg border border-accent-border'
                        : 'border border-transparent hover:bg-tint-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-5 rounded border border-black/15 flex items-end justify-end p-0.5 shrink-0"
                        style={{ backgroundColor: t.swatch.canvas }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mr-0.5"
                          style={{ backgroundColor: t.swatch.accent }}
                        />
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: t.swatch.signal }}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium text-fg leading-tight">
                          {t.name}
                        </div>
                        <div className="font-mono text-[10px] text-fg-dim truncate">
                          {t.tagline}
                        </div>
                      </div>
                    </div>
                    {active && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
