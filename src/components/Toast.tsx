import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] inset-x-0 z-[70] flex justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-signal-border bg-surface/96 backdrop-blur-md shadow-modal text-[12.5px] font-mono text-fg"
          >
            <Check className="w-3.5 h-3.5 text-signal shrink-0" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
