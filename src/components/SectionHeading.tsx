import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  eyebrowTone?: 'accent' | 'muted';
  compact?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  eyebrowTone = 'accent',
  compact = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`font-mono text-[11.5px] uppercase tracking-[0.12em] ${
            eyebrowTone === 'accent' ? 'text-accent' : 'text-fg-dim'
          }`}
        >
          {eyebrow}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-12 origin-left opacity-70"
          style={{
            background: 'linear-gradient(90deg, var(--th-accent), transparent)',
          }}
          aria-hidden="true"
        />
      </div>
      <h2
        className={`font-display text-fg leading-tight ${
          compact
            ? 'text-[clamp(1.4rem,2.4vw,1.9rem)]'
            : 'text-[clamp(1.75rem,3vw,2.4rem)]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-[14.5px] text-fg-muted max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
