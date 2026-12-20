import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Link2,
  X,
} from 'lucide-react';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { FlagshipProject, OpenVsxState } from '../types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { CaseStudySkeleton } from './Skeletons';

interface CaseStudyDrawerProps {
  project: FlagshipProject | null;
  openVsx: OpenVsxState;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onToast: (message: string) => void;
}

const BAR_COLORS = {
  accent: 'var(--th-accent)',
  emerald: 'var(--th-signal)',
  muted: 'var(--th-bar-muted)',
  baseline: 'var(--th-bar-baseline)',
};

function renderFormattedText(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.87em] px-1.5 py-0.5 rounded bg-code-bg border border-code-border text-code-fg"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function CaseStudyDrawer({
  project,
  openVsx,
  onClose,
  onNavigate,
  onToast,
}: CaseStudyDrawerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeBenchIdx, setActiveBenchIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [drawerReady, setDrawerReady] = useState(true);

  const handleStep = (direction: 'prev' | 'next') => {
    setSlideDir(direction === 'next' ? 1 : -1);
    onNavigate(direction);
  };

  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0 });
    setActiveBenchIdx(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawerReady(true);
      return;
    }
    setDrawerReady(false);
    const id = window.setTimeout(() => setDrawerReady(true), 190);
    return () => window.clearTimeout(id);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideDir(1);
        onNavigate('next');
      }
      if (e.key === 'ArrowLeft') {
        setSlideDir(-1);
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  async function handleCopyShareLink() {
    if (!project) return;
    const url = `${window.location.origin}/work/${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      onToast(`Copied link to ${project.shortTitle}`);
    } catch {
      onToast('Clipboard unavailable');
    }
  }

  function resolveMetricValue(metric: FlagshipProject['metrics'][number]): string {
    if (metric.liveKey === 'agentic') {
      return formatDownloadCount(openVsx.agentic.downloads);
    }
    if (metric.liveKey === 'standup') {
      return formatDownloadCount(openVsx.standup.downloads);
    }
    return metric.value;
  }

  function resolveBarDisplay(label: string, fallback: string, projectId: string): {
    text: string;
    percentOverride?: number;
  } {
    if (projectId === 'agentic-ide') {
      const maxVal = Math.max(openVsx.agentic.downloads, openVsx.standup.downloads, 1);
      if (label.startsWith('Agentic IDE Assistant')) {
        return {
          text: `${formatDownloadCount(openVsx.agentic.downloads)} installs`,
          percentOverride: (openVsx.agentic.downloads / maxVal) * 100,
        };
      }
      if (label.startsWith('Standup Autobot')) {
        return {
          text: `${formatDownloadCount(openVsx.standup.downloads)} installs`,
          percentOverride: (openVsx.standup.downloads / maxVal) * 100,
        };
      }
    }
    if (projectId === 'standup-autobot' && label.startsWith('Dec 2026')) {
      return { text: `${formatDownloadCount(openVsx.standup.downloads)} downloads` };
    }
    return { text: fallback };
  }

  const activeBenchmark = project?.benchmarks[Math.min(activeBenchIdx, (project.benchmarks.length || 1) - 1)];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-scrim backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-3xl h-dvh bg-surface border-l border-line-strong flex flex-col shadow-modal"
          >
            {/* Top sticky header */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-7 pt-[calc(1rem+env(safe-area-inset-top))] pb-4 border-b border-line nav-glass backdrop-blur-md">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[11.5px] text-fg-dim tabular-nums">
                  {project.index}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-line bg-tint-xs text-fg-soft truncate">
                  {project.category}
                </span>
                <span className="hidden sm:inline text-[11.5px] font-mono text-fg-dim truncate">
                  {project.period}
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  title="Copy direct link to this case study"
                  aria-label="Copy shareable case study link"
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md font-mono text-[11px] text-fg-soft hover:text-fg transition-colors cursor-pointer"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy link</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('prev')}
                  aria-label="Previous project"
                  className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('next')}
                  aria-label="Next project"
                  className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="w-8 h-8 rounded-theme-inner border border-line-strong bg-tint-sm hover:bg-tint-md flex items-center justify-center text-fg transition-colors cursor-pointer ml-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable body with skeleton + directional slide transition */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden px-5 sm:px-7 py-6 sm:py-8">
              <AnimatePresence mode="wait" initial={false}>
                {!drawerReady ? (
                  <motion.div
                    key={`drawer-skel-${project.id}`}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <CaseStudySkeleton />
                  </motion.div>
                ) : (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: slideDir * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir * -24 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-8"
                >
                  {/* Title + links */}
                  <div>
                    <div className="font-mono text-[11.5px] text-fg-dim mb-2">
                      {project.roleMeta}
                    </div>
                    <h2
                      id="case-study-title"
                      className="font-display text-[26px] sm:text-[34px] text-fg leading-tight"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-[15px] text-fg-soft leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-theme-inner border border-line-strong bg-tint-sm hover:bg-tint-md text-[12.5px] font-medium text-fg transition-colors"
                        >
                          {link.kind === 'github' ? (
                            <Github className="w-3.5 h-3.5" />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5" />
                          )}
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3.5 rounded-theme-card border border-line bg-surface-sunk"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-fg-dim">
                            {metric.label}
                          </span>
                          {metric.liveKey && openVsx.status === 'live' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                          )}
                        </div>
                        <div className="mt-1.5 font-mono text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] text-fg tabular-nums">
                          {resolveMetricValue(metric)}
                        </div>
                        {metric.detail && (
                          <div className="mt-0.5 text-[11px] text-fg-muted leading-tight">
                            {metric.detail}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Interactive Architecture Diagram + Node Inspector */}
                  <div className="rounded-theme-card border border-line bg-surface overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-line-faint bg-tint-xs">
                      <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-fg-soft">
                        Interactive System Architecture
                      </span>
                      <span className="font-mono text-[10.5px] text-accent">
                        Hover or click any node to inspect
                      </span>
                    </div>
                    <div className="relative p-4 sm:p-5 bg-dots-subtle">
                      <ArchitectureDiagram id={project.id} interactive />
                    </div>
                  </div>

                  {/* Problem / Approach */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 sm:p-5 rounded-theme-card border border-line bg-tint-xs">
                      <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-fg-dim mb-2">
                        Problem
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-fg-soft">
                        {renderFormattedText(project.problem)}
                      </p>
                    </div>
                    <div className="p-4 sm:p-5 rounded-theme-card border border-accent-border bg-accent-bg">
                      <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-accent mb-2">
                        Approach
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-fg">
                        {renderFormattedText(project.approach)}
                      </p>
                    </div>
                  </div>

                  {/* Benchmarks with optional tab switcher */}
                  {activeBenchmark && (
                    <div className="p-4 sm:p-5 rounded-theme-card border border-line bg-surface-sunk">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <h3 className="text-[13.5px] font-semibold text-fg">
                            {activeBenchmark.title}
                          </h3>
                          {activeBenchmark.subtitle && (
                            <p className="mt-0.5 text-[12px] text-fg-dim">
                              {activeBenchmark.subtitle}
                            </p>
                          )}
                        </div>

                        {project.benchmarks.length > 1 && (
                          <div
                            className="inline-flex items-center gap-1 p-1 rounded-theme-inner border border-line bg-surface self-start sm:self-auto shrink-0"
                            role="tablist"
                            aria-label="Benchmark views"
                          >
                            {project.benchmarks.map((group, idx) => {
                              const active = idx === activeBenchIdx;
                              return (
                                <button
                                  key={group.title}
                                  type="button"
                                  role="tab"
                                  aria-selected={active}
                                  onClick={() => setActiveBenchIdx(idx)}
                                  className={`relative px-2.5 py-1 rounded-theme-inner text-[11px] font-mono transition-colors cursor-pointer ${
                                    active ? 'text-cta-fg' : 'text-fg-muted hover:text-fg'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="drawerBenchmarkTab"
                                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                                      className="absolute inset-0 rounded-theme-inner bg-cta-bg"
                                    />
                                  )}
                                  <span className="relative z-10 whitespace-nowrap">
                                    {group.title.split(/\s+/).slice(0, 2).join(' ')}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${project.id}-bench-${activeBenchIdx}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="space-y-3.5"
                        >
                          {activeBenchmark.bars.map((bar) => {
                            const resolved = resolveBarDisplay(bar.label, bar.valueText, project.id);
                            const rawWidth = resolved.percentOverride ?? bar.percent;
                            const width = rawWidth <= 0 ? 0 : Math.max(2, Math.min(100, rawWidth));
                            return (
                              <div key={bar.label}>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                                  <span className="text-[12.5px] text-fg-soft">{bar.label}</span>
                                  <div className="flex items-center gap-2">
                                    {bar.note && (
                                      <span className="text-[11px] font-mono text-signal">
                                        {bar.note}
                                      </span>
                                    )}
                                    <span className="font-mono text-[12px] text-fg tabular-nums">
                                      {resolved.text}
                                    </span>
                                  </div>
                                </div>
                                <div className="h-2 w-full rounded-full bg-bar-track overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${width}%` }}
                                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: BAR_COLORS[bar.tone ?? 'accent'] }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  )}

                  {/* Engineering highlights */}
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-fg-muted mb-3.5">
                      Engineering Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {project.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13.5px] text-fg-soft leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-signal" />
                          <span>{renderFormattedText(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Footnote */}
                  <div className="pt-4 border-t border-line">
                    <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-fg-dim mb-3">
                      Technologies
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-theme-inner bg-tint-sm border border-line text-[11.5px] font-mono text-fg-soft"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.footnote && (
                      <p className="mt-4 text-[12px] font-mono text-fg-dim">
                        {project.footnote}
                      </p>
                    )}
                  </div>
                </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom prev / next footer */}
            <div className="shrink-0 px-4 sm:px-7 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] border-t border-line bg-surface flex items-center justify-between text-[12.5px]">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-[11px] text-fg-dim hidden sm:inline">
                Use ← / → or Esc
              </span>
              <button
                type="button"
                onClick={() => handleStep('next')}
                className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
