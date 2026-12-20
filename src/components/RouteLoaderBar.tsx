import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RouteLoaderBarProps {
  routeKey: string;
}

export function RouteLoaderBar({ routeKey }: RouteLoaderBarProps) {
  const [loading, setLoading] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setCycle((c) => c + 1);
    setLoading(true);
    const id = window.setTimeout(() => setLoading(false), 380);
    return () => window.clearTimeout(id);
  }, [routeKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-[80] h-[2px] overflow-hidden"
    >
      <AnimatePresence>
        {loading && (
          <motion.div
            key={cycle}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              scaleX: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.2 },
            }}
            className="h-full w-full origin-left"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--th-accent) 45%, var(--th-signal) 100%)',
              boxShadow: '0 0 10px var(--th-accent)',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
