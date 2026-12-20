import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { useCallback, useRef } from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleMouseLeave = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (el) {
        el.style.setProperty('--spotlight-opacity', '0');
      }
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  const handleMouseEnter = useCallback(() => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--spotlight-opacity', '1');
    }
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
