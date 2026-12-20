import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type LogCategory = 'All' | 'Shipped' | 'Research' | 'Milestones' | 'Certs';

interface LogEntry {
  date: string;
  title: string;
  detail: string;
  category: Exclude<LogCategory, 'All'>;
  metric?: string;
  to?: string;
}

const LOG_ENTRIES: LogEntry[] = [
  { date: 'Dec 2026', title: 'AdaFrame-RL Phase 2 Benchmarked', detail: 'Completed Hierarchical RL (ManagerPolicy + Worker DQN) on official UCF-101 splits on CPU.', category: 'Research', metric: '98.97% FLOP↓', to: '/work/adaframe-rl' },
  { date: 'Nov 2026', title: 'Joined Sagepilot AI as FDE Intern', detail: 'Started on-site Forward Deployed Engineering internship in Bengaluru building autonomous AI agents.', category: 'Milestones' },
  { date: 'Nov 2026', title: 'Shipped AegisTransfer PQC Protocol', detail: 'Adversarially hardened IDS2025 Random Forest gate + AES-256-GCM, ML-KEM-512 & ML-DSA-44.', category: 'Shipped', metric: '17→94% IDS', to: '/work/aegistransfer' },
  { date: 'Nov 2026', title: 'Finalized B.Tech Capstone (22AIE498)', detail: '12-stage Predictive-RL GPU cluster autoscaler with PyArrow streaming and Safe RL Action Shield.', category: 'Research', metric: '1,158→0 SLA', to: '/work/predictive-rl-k8s' },
  { date: 'Oct 2026', title: 'Standup Autobot v2.0.2 Released', detail: 'Activity Bar dashboard, local-only privacy audit views, and Notion/Jira/Teams/Slack exports.', category: 'Shipped', metric: '6,770+ dl', to: '/work/standup-autobot' },
  { date: 'Sep 2026', title: 'Concluded NEURØN Technical Lead Tenure', detail: 'Handed off neuron-ai.club full-stack portal and 60 FPS canvas viz after 8-month tenure.', category: 'Milestones' },
  { date: 'Sep 2026', title: 'Agentic IDE Assistant v0.0.4 Released', detail: 'Local .agentic/index.json RAG search, Code Lenses, terminal error debugging, and streaming SDK.', category: 'Shipped', metric: '7,244+ dl', to: '/work/agentic-ide' },
  { date: 'Aug 2026', title: 'Real-Time Event Detector Benchmarked', detail: 'Five-stage Kafka → PySpark → MongoDB Change Streams → FastAPI WebSocket streaming platform.', category: 'Shipped', metric: '10k/s · <50ms', to: '/work/event-detector' },
  { date: 'Aug 2026', title: 'Associate Data Scientist Certified', detail: 'Proctored DataCamp certification passed (Credential ID DSA0013797599523).', category: 'Certs', metric: 'Aug 9, 2026' },
  { date: 'Jul 2026', title: '4× DataCamp Associate Certs Earned', detail: 'AI Engineer for Developers, AI Engineer for Data Scientists, Data Analyst, and Data Engineer.', category: 'Certs', metric: 'Jul 28–30' },
  { date: 'Jun 2026', title: 'Multi-Modal RAG System Evaluated', detail: '12,717 chunks across 7 FAISS indices, 5 Stanford/MIT playlists, formal 72-query evaluation harness.', category: 'Research', metric: '0.83/1.0 · 97%', to: '/work/multimodal-rag' },
  { date: 'May 2026', title: 'Published IEEE ICSSAS 2026 Paper', detail: 'Attention-enhanced multiclass liver histopathology pipeline indexed on IEEE Xplore (Doc 11559418).', category: 'Research', metric: '96.5% acc', to: '/research' },
  { date: 'Apr 2026', title: 'Shipped DataLens & Cartographer', detail: 'Live Vercel deployments for automated Gemini EDA reporting and visual repository exploration.', category: 'Shipped', to: '/work' },
  { date: 'Feb 2026', title: 'Started Technical Lead @ NEURØN AI Club', detail: 'Began building Amrita Bengaluru’s student AI community platform end-to-end.', category: 'Milestones' },
];

const LOG_CATS: LogCategory[] = ['All', 'Shipped', 'Research', 'Milestones', 'Certs'];

const BADGE_STYLE: Record<Exclude<LogCategory, 'All'>, string> = {
  Shipped: 'border-accent-border bg-accent-bg text-accent',
  Research: 'border-signal-border bg-signal-bg text-signal',
  Milestones: 'border-line-strong bg-tint-sm text-fg-soft',
  Certs: 'border-cert-border bg-cert-bg text-cert',
};

export function BuildLog() {
  const [filter, setFilter] = useState<LogCategory>('All');

  const visible = useMemo(() => {
    if (filter === 'All') return LOG_ENTRIES;
    return LOG_ENTRIES.filter((entry) => entry.category === filter);
  }, [filter]);

  return (
    <section className="py-12 sm:py-16 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <SectionHeading
            eyebrow="2026 Build Log"
            title="Verified shipping velocity"
            eyebrowTone="muted"
            compact
          />

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-theme-inner border border-line bg-surface shadow-card self-start lg:self-auto"
            role="tablist"
            aria-label="Filter build log"
          >
            {LOG_CATS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative px-2.5 py-1 rounded-theme-inner text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-cta-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="buildLogFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-theme-inner bg-cta-bg"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-theme-card border border-line bg-surface shadow-card overflow-hidden divide-y divide-line-faint">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((entry) => (
              <motion.div
                key={`${entry.date}-${entry.title}`}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-tint-xs transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                  <span className="font-mono text-[11.5px] text-fg-dim shrink-0 w-18">
                    {entry.date}
                  </span>
                  <span
                    className={`self-start sm:self-auto shrink-0 font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded border ${BADGE_STYLE[entry.category]}`}
                  >
                    {entry.category}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-medium text-fg">{entry.title}</div>
                    <div className="text-[12.5px] text-fg-muted leading-relaxed">
                      {entry.detail}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 sm:pl-3">
                  {entry.metric && (
                    <span className="font-mono text-[11px] text-signal tabular-nums">
                      {entry.metric}
                    </span>
                  )}
                  {entry.to && (
                    <Link
                      to={entry.to}
                      aria-label={`Open ${entry.title}`}
                      className="p-1 rounded hover:bg-tint-md text-fg-dim hover:text-accent transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
