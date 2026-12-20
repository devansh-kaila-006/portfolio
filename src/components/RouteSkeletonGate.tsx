import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RouteSkeletonGateProps {
  routeKey: string;
  skeleton: ReactNode;
  children: ReactNode;
  delayMs?: number;
}

function shouldSkipDelay(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData);
}

export function RouteSkeletonGate({
  routeKey,
  skeleton,
  children,
  delayMs = 150,
}: RouteSkeletonGateProps) {
  const [ready, setReady] = useState<boolean>(shouldSkipDelay);

  useEffect(() => {
    if (shouldSkipDelay()) {
      setReady(true);
      return;
    }
    setReady(false);
    const id = window.setTimeout(() => setReady(true), delayMs);
    return () => window.clearTimeout(id);
  }, [routeKey, delayMs]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {!ready ? (
        <motion.div
          key={`skel-${routeKey}`}
          initial={{ opacity: 0.75 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="flex-1 flex flex-col"
        >
          {skeleton}
        </motion.div>
      ) : (
        <motion.div
          key={`content-${routeKey}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
