import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { EXPERIENCE, FLAGSHIP_PROJECTS, PROFILE, PUBLICATION } from '../data/profile';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';
import { Hero } from '../components/Hero';
import { PrinciplesStrip } from '../components/PrinciplesStrip';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/SpotlightCard';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { PageTransition } from '../components/PageTransition';

interface HomePageProps {
  openVsx: OpenVsxState;
}

const FEATURED_IDS = ['agentic-ide', 'standup-autobot', 'multimodal-rag', 'predictive-rl-k8s'];

export function HomePage({ openVsx }: HomePageProps) {
  const featured = FLAGSHIP_PROJECTS.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <PageTransition>
      <Hero openVsx={openVsx} />
      <PrinciplesStrip />

      {/* Experience Snapshot */}
      <section className="py-16 sm:py-20 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <SectionHeading eyebrow="Experience" title="Where I’ve built" compact />
            <Link
              to="/experience"
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-soft transition-colors self-start sm:self-auto"
            >
              <span>Full timeline, education &amp; 5× certs</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6 rounded-theme-card border border-line bg-surface">
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.current ? 'bg-signal' : 'bg-fg-dim'
                          }`}
                        />
                        <span className="font-mono text-[11px] text-fg-dim">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="text-[17px] font-semibold text-fg tracking-[-0.015em]">
                        {item.role}
                      </h3>
                      <div className="mt-0.5 text-[13.5px] text-accent">
                        {item.company} · <span className="text-fg-muted">{item.location}</span>
                      </div>
                    </div>
                  </div>
                  <p className="relative z-10 mt-3 text-[13px] leading-relaxed text-fg-muted">
                    {item.bullets[0]}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Preview (4 cards → /work/:id) */}
      <section className="py-16 sm:py-20 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <SectionHeading eyebrow="Selected Work" title="Flagship shipped systems" compact />
            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-soft transition-colors self-start sm:self-auto"
            >
              <span>All 8 systems &amp; 4 live tools</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {featured.map((project, idx) => {
              const primaryValue =
                project.primaryMetric.liveKey === 'agentic'
                  ? formatDownloadCount(openVsx.agentic.downloads)
                  : project.primaryMetric.liveKey === 'standup'
                  ? formatDownloadCount(openVsx.standup.downloads)
                  : project.primaryMetric.value;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.05,
                    y: { type: 'spring', stiffness: 360, damping: 28 },
                  }}
                >
                  <Link
                    to={`/work/${project.id}`}
                    data-cursor="VIEW"
                    className="block h-full focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-theme-card"
                  >
                    <SpotlightCard className="group h-full flex flex-col rounded-theme-card border border-line bg-surface hover:bg-surface-hover overflow-hidden transition-colors">
                      <div className="relative z-10 border-b border-line-faint bg-surface-sunk px-4 py-4 bg-dots-subtle">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-mono text-[10.5px] text-fg-muted px-2 py-0.5 rounded border border-line bg-tint-xs">
                            {project.index} · {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-signal tabular-nums">
                            {project.primaryMetric.liveKey && openVsx.status === 'loading' ? (
                              <span
                                aria-hidden="true"
                                className="inline-block h-3.5 w-24 rounded skeleton-shimmer align-middle"
                              />
                            ) : (
                              `${primaryValue} · ${project.primaryMetric.label}`
                            )}
                          </span>
                        </div>
                        <div className="transition-transform duration-300 group-hover:scale-[1.018]">
                          <ArchitectureDiagram id={project.id} compact />
                        </div>
                      </div>
                      <div className="relative z-10 p-5 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[17px] font-semibold text-fg tracking-[-0.02em]">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-[13px] text-fg-muted leading-relaxed">
                            {project.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-fg-dim group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </SpotlightCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Research + Contact Bento Strip */}
      <section className="py-16 sm:py-20 border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <Link to="/research" className="group block rounded-theme-card focus:outline-none focus-visible:ring-1 focus-visible:ring-accent">
            <SpotlightCard className="h-full p-6 sm:p-7 rounded-theme-card border border-line bg-surface flex flex-col justify-between">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-signal">
                    <FileText className="w-3.5 h-3.5" />
                    IEEE ICSSAS 2026
                  </span>
                  <span className="font-mono text-[14px] font-semibold text-signal">
                    {PUBLICATION.accuracy}
                  </span>
                </div>
                <h3 className="font-display text-[20px] text-fg leading-snug">
                  Attention-Enhanced Liver Histopathology Classification
                </h3>
                <p className="mt-2 text-[13px] text-fg-muted leading-relaxed">
                  Peer-reviewed IEEE Xplore publication (<code className="font-mono text-[0.88em] px-1 py-0.5 rounded bg-code-bg border border-code-border text-code-fg">Doc 11559418</code>), plus applied RL &amp; RAG research suites.
                </p>
              </div>
              <div className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent group-hover:text-accent-soft">
                <span>View publication &amp; research</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </SpotlightCard>
          </Link>

          <Link to="/contact" className="group block rounded-theme-card focus:outline-none focus-visible:ring-1 focus-visible:ring-accent">
            <SpotlightCard className="h-full p-6 sm:p-7 rounded-theme-card border border-line bg-surface flex flex-col justify-between">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent mb-4">
                  <Mail className="w-3.5 h-3.5" />
                  Get in Touch
                </div>
                <h3 className="font-display text-[20px] text-fg leading-snug">
                  Let’s build systems that ship.
                </h3>
                <p className="mt-2 text-[13px] font-mono text-fg-muted">
                  {PROFILE.emails[0]} · {PROFILE.emails[1]}
                </p>
              </div>
              <div className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent group-hover:text-accent-soft">
                <span>Open contact &amp; verified links</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </SpotlightCard>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
