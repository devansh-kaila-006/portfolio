import { motion } from 'framer-motion';
import { Database, Gauge, Workflow } from 'lucide-react';

const PRINCIPLES = [
  {
    code: 'P-01',
    title: 'Grounded in Real Data',
    detail:
      'Retrieval over actual workspaces, textbooks, video lectures, and cluster traces—no unverified chat wrappers.',
    proof: '12,717 FAISS chunks · 97% routing',
    icon: Database,
  },
  {
    code: 'P-02',
    title: 'Acts Across Real Tools',
    detail:
      'Agents that scaffold code, debug tracebacks, summarize local git/shell history, and actuate K8s CPU/GPU pools.',
    proof: '14K+ Open VSX installs · Safe RL shield',
    icon: Workflow,
  },
  {
    code: 'P-03',
    title: 'Evaluated End-to-End',
    detail:
      'Every architecture ships with measurable harnesses: formal query suites, throughput benchmarks, and adversarial tests.',
    proof: '72-q eval · 10k/s bench · 17→94% IDS',
    icon: Gauge,
  },
];

export function PrinciplesStrip() {
  return (
    <section
      aria-label="Engineering principles"
      className="border-t border-line bg-canvas-alt/70 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                  y: { type: 'spring', stiffness: 360, damping: 28 },
                }}
                className="group flex flex-col p-5 rounded-theme-card border border-line hover:border-line-strong bg-surface shadow-card transition-colors"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs group-hover:border-accent-border flex items-center justify-center text-accent transition-colors">
                    <Icon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="font-mono text-[10.5px] text-fg-dim">{item.code}</span>
                </div>
                <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-fg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted flex-1">
                  {item.detail}
                </p>
                <div className="mt-4 pt-3 border-t border-line-faint font-mono text-[11px] text-signal">
                  {item.proof}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
