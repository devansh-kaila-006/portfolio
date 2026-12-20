import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const BOOT_KEY = 'devansh-portfolio-booted-v1';

const STAGES = [
  'initializing runtime…',
  'loading systems…',
  'syncing registry…',
  'ready',
];

function shouldSkipBoot(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;

  // Skip splash on Data Saver / very slow cellular connections
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (
    nav.connection?.saveData ||
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g'
  ) {
    return true;
  }

  try {
    if (window.sessionStorage.getItem(BOOT_KEY) === '1') return true;
  } catch {
    // Ignore storage access errors
  }

  return false;
}

export function BootLoader() {
  const [visible, setVisible] = useState<boolean>(() => !shouldSkipBoot());
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(BOOT_KEY, '1');
    } catch {
      // Ignore storage errors
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setStageIdx(1), 160);
    const t2 = window.setTimeout(() => setStageIdx(2), 340);
    const t3 = window.setTimeout(() => setStageIdx(3), 500);
    const tDone = window.setTimeout(() => setVisible(false), 640);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[90] bg-canvas flex flex-col items-center justify-center px-6 cursor-pointer"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-precision [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,#000_25%,transparent_100%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xs flex flex-col items-center text-center"
          >
            <div className="relative w-14 h-14 mb-5 flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-theme-card border border-line"
                style={{
                  borderTopColor: 'var(--th-accent)',
                  borderRightColor: 'var(--th-accent-border)',
                }}
              />
              <span className="font-mono text-[16px] font-semibold tracking-tight text-fg">
                {PROFILE.initials}
              </span>
            </div>

            <div className="font-display text-[17px] text-fg tracking-[-0.02em]">
              {PROFILE.name}
            </div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">
              FDE · Agentic AI Systems
            </div>

            <div className="mt-6 w-full h-1 rounded-full bg-bar-track overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left rounded-full"
                style={{
                  background: 'linear-gradient(90deg, var(--th-accent), var(--th-signal))',
                }}
              />
            </div>

            <div className="mt-3 h-4 w-full flex items-center justify-between font-mono text-[10.5px]">
              <span className="text-fg-muted">{STAGES[stageIdx]}</span>
              <span className="text-accent tabular-nums">
                {stageIdx === 0 ? '25%' : stageIdx === 1 ? '58%' : stageIdx === 2 ? '86%' : '100%'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
