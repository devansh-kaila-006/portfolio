import { motion } from 'framer-motion';
import { STACK_GROUPS } from '../data/profile';
import { SectionHeading } from './SectionHeading';

interface StackSectionProps {
  hideHeading?: boolean;
}

export function StackSection({ hideHeading = false }: StackSectionProps) {
  return (
    <section id="stack" className={hideHeading ? 'py-12 sm:py-16' : 'py-20 sm:py-24 border-t border-line'}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {!hideHeading && (
          <div className="mb-10">
            <SectionHeading
              eyebrow="Technical Stack"
              title="Core tools across AI, systems & product"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-theme-card border border-line bg-surface shadow-card overflow-hidden">
          {STACK_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`p-5 sm:p-6 border-line-faint ${
                idx < 3 ? 'border-b lg:border-b-0' : ''
              } ${idx === 2 ? 'sm:border-b-0' : ''} ${
                idx % 2 === 0 ? 'sm:border-r' : ''
              } ${idx < 3 ? 'lg:border-r' : ''}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-fg-dim">{group.code}</span>
                <span className="font-mono text-[10.5px] text-fg-dim">
                  {group.items.length}
                </span>
              </div>
              <h3 className="text-[14.5px] font-semibold text-fg tracking-[-0.01em] mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item, pIdx) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx * 0.05 + pIdx * 0.02, 0.36),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="px-2 py-1 rounded-theme-inner bg-tint-xs border border-line-faint hover:border-line-strong hover:text-fg text-[11.5px] font-mono text-fg-soft transition-colors"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
