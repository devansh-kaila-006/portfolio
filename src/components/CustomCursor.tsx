import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'label' | 'hidden';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.42 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.42 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const active = finePointer.matches && !reduced.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('has-custom-cursor', active);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reduced.addEventListener('change', evaluate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', evaluate);
      reduced.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const updateTargetState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode('default');
        setLabel('');
        return;
      }

      // Restore native text cursor inside text inputs & code blocks
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode('hidden');
        setLabel('');
        return;
      }

      const customLabelEl = target.closest('[data-cursor]');
      if (customLabelEl) {
        const text = customLabelEl.getAttribute('data-cursor') ?? '';
        if (text) {
          setMode('label');
          setLabel(text);
          return;
        }
      }

      if (
        target.closest(
          'a, button, [role="button"], [role="tab"], [role="menuitemradio"], summary, label'
        )
      ) {
        setMode('pointer');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      updateTargetState(e.target);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setPressed(true);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isVisible = visible && mode !== 'hidden';
  const ringSize = mode === 'label' ? 58 : mode === 'pointer' ? 44 : 28;
  const ringScale = pressed ? 0.78 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Trailing spring ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: isVisible ? 1 : 0,
          scale: ringScale,
        }}
        transition={{
          width: { type: 'spring', stiffness: 380, damping: 28 },
          height: { type: 'spring', stiffness: 380, damping: 28 },
          scale: { type: 'spring', stiffness: 520, damping: 26 },
          opacity: { duration: 0.14 },
        }}
        className="custom-cursor-ring fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center border"
        data-mode={mode}
      >
        {mode === 'label' && label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-cta-fg whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Instant zero-latency precision center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: isVisible && mode !== 'label' ? 1 : 0,
          scale: pressed ? 0.65 : mode === 'pointer' ? 0.75 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="custom-cursor-dot fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[5.5px] h-[5.5px] rounded-full"
      />
    </div>
  );
}
