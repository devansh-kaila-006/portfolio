import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/profile';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/PageTransition';
import { ResearchSection } from '../components/ResearchSection';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';

interface ResearchPageProps {
  onToast: (message: string) => void;
}

const RESEARCH_SUITE_IDS = ['predictive-rl-k8s', 'adaframe-rl', 'multimodal-rag'];

export function ResearchPage({ onToast }: ResearchPageProps) {
  const suites = FLAGSHIP_PROJECTS.filter((p) => RESEARCH_SUITE_IDS.includes(p.id));

  return (
    <PageTransition>
      <PageHeader
        section="Research"
        code="03"
        title="Peer-reviewed paper &"
        accentText="empirical suites."
        description="Published IEEE ICSSAS 2026 research in explainable medical computer vision, alongside formal RL and multi-modal RAG experimental benchmarks."
      />
      <ResearchSection onToast={onToast} hideHeading />

      <section className="py-12 sm:py-16 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Empirical Suites"
              title="Companion research builds"
              eyebrowTone="muted"
              compact
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suites.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.06,
                  y: { type: 'spring', stiffness: 360, damping: 28 },
                }}
              >
                <Link
                  to={`/work/${project.id}`}
                  className="block h-full focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-theme-card"
                >
                  <SpotlightCard className="group h-full p-5 sm:p-6 rounded-theme-card border border-line bg-surface flex flex-col justify-between">
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10.5px] text-fg-dim">
                          {project.period}
                        </span>
                        <span className="font-mono text-[11.5px] text-signal">
                          {project.primaryMetric.value}
                        </span>
                      </div>
                      <h3 className="text-[16.5px] font-semibold text-fg tracking-[-0.015em]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
                        {project.subtitle}
                      </p>
                      {project.footnote && (
                        <p className="mt-3 text-[11px] font-mono text-fg-dim">
                          {project.footnote}
                        </p>
                      )}
                    </div>
                    <div className="relative z-10 mt-5 pt-3 border-t border-line-faint inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent">
                      <span>Open interactive diagram</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-16 pt-2 flex justify-end">
        <Link
          to="/stack"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner border border-line-strong bg-tint-xs hover:bg-tint-md text-[13px] font-medium text-fg transition-colors"
        >
          <span>Next: Technical Stack</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </PageTransition>
  );
}
