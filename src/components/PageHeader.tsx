import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  section: string;
  code: string;
  title: string;
  accentText?: string;
  description: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PageHeader({
  section,
  code,
  title,
  accentText,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative pt-28 pb-10 sm:pt-32 sm:pb-12 overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-precision [mask-image:radial-gradient(ellipse_75%_80%_at_50%_0%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[460px] md:w-[680px] h-[220px] md:h-[280px] rounded-full blur-[52px] md:blur-[100px]"
        style={{ backgroundColor: 'var(--th-aura)' }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="flex items-center gap-2 font-mono text-[11.5px] text-fg-dim mb-5"
        >
          <Link to="/" className="hover:text-fg transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 opacity-60" />
          <span className="text-accent">{code}</span>
          <span className="opacity-50">·</span>
          <span className="text-fg-soft">{section}</span>
        </motion.div>

        <h1 className="font-display max-w-4xl text-[clamp(1.75rem,4.2vw,3.35rem)] leading-[1.06] text-fg text-balance">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="block"
            >
              {title}{' '}
              {accentText && <span className="text-fg-muted">{accentText}</span>}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="mt-4 max-w-2xl text-[15px] sm:text-[16px] leading-relaxed text-fg-muted"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
