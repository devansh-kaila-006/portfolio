import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ScrollRailProps {
  hidden?: boolean;
}

export function ScrollRail({ hidden = false }: ScrollRailProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      setScrollable(document.documentElement.scrollHeight > window.innerHeight + 120);
    };
    checkScrollable();
    window.addEventListener('resize', checkScrollable);

    const unsubscribe = scrollYProgress.on('change', (v) => {
      setPercent(Math.round(v * 100));
    });

    const observer = new MutationObserver(checkScrollable);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', checkScrollable);
      unsubscribe();
      observer.disconnect();
    };
  }, [scrollYProgress]);

  if (hidden || !scrollable) return null;

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Scroll progress"
      className="hidden xl:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 select-none"
    >
      <span className="font-mono text-[9.5px] text-fg-dim tabular-nums">
        {String(percent).padStart(2, '0')}%
      </span>

      <div
        onClick={handleTrackClick}
        role="presentation"
        data-cursor="JUMP"
        title="Click anywhere on rail to jump"
        className="relative w-3 h-36 flex items-center justify-center cursor-pointer group"
      >
        <div className="w-[3px] h-full rounded-full bg-bar-track overflow-hidden relative group-hover:w-[5px] transition-all">
          <motion.div
            style={{
              scaleY: smoothProgress,
              background: 'linear-gradient(180deg, var(--th-accent), var(--th-signal))',
            }}
            className="w-full h-full origin-top rounded-full"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-mono text-[9px] uppercase tracking-[0.06em] text-fg-dim hover:text-accent transition-colors cursor-pointer"
        aria-label="Scroll to top"
      >
        TOP
      </button>
    </aside>
  );
}
