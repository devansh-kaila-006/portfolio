import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpenText, ExternalLink, Github, LayoutGrid, List } from 'lucide-react';
import { FLAGSHIP_PROJECTS } from '../data/profile';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { FlagshipProject, OpenVsxState, ProjectCategory } from '../types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Agentic AI',
  'Systems & Data',
  'ML & Research',
];

interface ProjectsSectionProps {
  openVsx: OpenVsxState;
  onSelectProject: (project: FlagshipProject) => void;
  hideHeading?: boolean;
}

export function ProjectsSection({
  openVsx,
  onSelectProject,
  hideHeading = false,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    return CATEGORIES.reduce<Record<ProjectCategory, number>>(
      (acc, cat) => {
        acc[cat] =
          cat === 'All'
            ? FLAGSHIP_PROJECTS.length
            : FLAGSHIP_PROJECTS.filter((p) => p.category === cat).length;
        return acc;
      },
      { All: 0, 'Agentic AI': 0, 'Systems & Data': 0, 'ML & Research': 0 }
    );
  }, []);

  function getPrimaryValue(project: FlagshipProject): string {
    if (project.primaryMetric.liveKey === 'agentic') {
      return formatDownloadCount(openVsx.agentic.downloads);
    }
    if (project.primaryMetric.liveKey === 'standup') {
      return formatDownloadCount(openVsx.standup.downloads);
    }
    return project.primaryMetric.value;
  }

  function getVersionBadge(project: FlagshipProject): string | null {
    if (project.primaryMetric.liveKey === 'agentic') return `v${openVsx.agentic.version}`;
    if (project.primaryMetric.liveKey === 'standup') return `v${openVsx.standup.version}`;
    return null;
  }

  return (
    <section id="work" className={hideHeading ? 'py-12 sm:py-16' : 'py-20 sm:py-24 border-t border-line'}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className={`flex flex-col ${hideHeading ? 'md:flex-row md:items-center justify-between' : 'lg:flex-row lg:items-end justify-between'} gap-4 sm:gap-6 mb-9`}>
          {hideHeading ? (
            <div className="font-mono text-[12px] text-fg-muted">
              Showing <span className="text-fg tabular-nums">{filtered.length}</span> /{' '}
              <span className="tabular-nums">{FLAGSHIP_PROJECTS.length}</span> systems
            </div>
          ) : (
            <SectionHeading
              eyebrow="Selected Engineering Work"
              title="Shipped systems & evaluated architectures"
              description="Click any card to open an interactive architecture explorer, inspect individual components, and review measured benchmarks."
            />
          )}

          {/* Filter pills + Grid/Table toggle */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto max-w-full">
            <div
              className="inline-flex flex-wrap md:flex-nowrap items-center gap-1 p-1 rounded-theme-inner border border-line bg-surface shadow-card max-w-full"
              role="tablist"
              aria-label="Filter projects by domain"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3 py-1.5 rounded-theme-inner text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      selected ? 'text-cta-fg' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-theme-inner bg-cta-bg"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{category}</span>
                      <span className={`font-mono text-[10.5px] tabular-nums ${selected ? 'opacity-70' : 'text-fg-dim'}`}>
                        {counts[category]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="inline-flex items-center p-1 rounded-theme-inner border border-line bg-surface shadow-card"
              role="group"
              aria-label="View layout"
            >
              {(['grid', 'table'] as const).map((mode) => {
                const active = viewMode === mode;
                const Icon = mode === 'grid' ? LayoutGrid : List;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    aria-label={`${mode} view`}
                    aria-pressed={active}
                    className={`relative p-1.5 rounded-theme-inner transition-colors cursor-pointer ${
                      active ? 'text-cta-fg' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workViewToggle"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-theme-inner bg-cta-bg"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'table' ? (
            <motion.div
              key="table-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-2"
            >
              <div className="md:hidden font-mono text-[10.5px] text-fg-dim px-1">
                Swipe table horizontally →
              </div>
              <div className="rounded-theme-card border border-line bg-surface shadow-card overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-line bg-tint-xs font-mono text-[10.5px] uppercase tracking-[0.09em] text-fg-dim">
                    <th className="py-3 pl-5 pr-3 font-medium">System</th>
                    <th className="py-3 px-3 font-medium">Domain</th>
                    <th className="py-3 px-3 font-medium">Primary Metric</th>
                    <th className="py-3 px-3 font-medium">Secondary</th>
                    <th className="py-3 px-3 font-medium">Core Stack</th>
                    <th className="py-3 pl-3 pr-5 font-medium text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-faint">
                  {filtered.map((project) => {
                    const isLiveMetric =
                      Boolean(project.primaryMetric.liveKey) && openVsx.status === 'live';
                    return (
                      <tr
                        key={project.id}
                        onClick={() => onSelectProject(project)}
                        className="group hover:bg-tint-xs transition-colors cursor-pointer"
                      >
                        <td className="py-3.5 pl-5 pr-3">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] text-fg-dim tabular-nums">
                              {project.index}
                            </span>
                            <div>
                              <div className="text-[13.5px] font-semibold text-fg group-hover:text-accent transition-colors">
                                {project.title}
                              </div>
                              <div className="text-[11.5px] text-fg-dim max-w-[260px] truncate">
                                {project.subtitle}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="font-mono text-[10.5px] px-2 py-0.5 rounded border border-line bg-tint-xs text-fg-soft whitespace-nowrap">
                            {project.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 font-mono text-[12.5px] text-signal tabular-nums whitespace-nowrap">
                          {project.primaryMetric.liveKey && openVsx.status === 'loading' ? (
                            <span
                              aria-hidden="true"
                              className="inline-block h-4 w-16 rounded skeleton-shimmer align-middle"
                            />
                          ) : (
                            <>
                              {getPrimaryValue(project)}
                              {isLiveMetric && (
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal animate-pulse ml-1.5 align-middle" />
                              )}
                            </>
                          )}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-[12px] text-accent tabular-nums whitespace-nowrap">
                          {project.secondaryMetric.value}
                        </td>
                        <td className="py-3.5 px-3 font-mono text-[11px] text-fg-muted max-w-[210px] truncate">
                          {project.stack.slice(0, 3).join(' · ')}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right font-mono text-[11px] text-fg-dim whitespace-nowrap">
                          {project.period}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project, idx) => {
                  const isLiveMetric = Boolean(project.primaryMetric.liveKey) && openVsx.status === 'live';
                  const versionBadge = getVersionBadge(project);

                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.97, y: 18 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      whileHover={{ y: -3 }}
                      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(idx * 0.04, 0.2),
                        ease: [0.16, 1, 0.3, 1],
                        y: { type: 'spring', stiffness: 360, damping: 28 },
                      }}
                    >
                      <SpotlightCard
                        onClick={() => onSelectProject(project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProject(project);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        data-cursor="VIEW"
                        aria-label={`Inspect case study: ${project.title}`}
                        className="group h-full flex flex-col rounded-theme-card border border-line bg-surface hover:bg-surface-hover transition-colors duration-200 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                      >
                        {/* Top visual architecture preview pane */}
                        <div className="relative z-10 border-b border-line-faint bg-surface-sunk px-4 py-4 sm:px-5 sm:py-5 overflow-hidden">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-dots-subtle opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_95%)]"
                          />
                          <div className="relative flex items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-fg-dim tabular-nums">
                                {project.index}
                              </span>
                              <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-line bg-tint-xs text-fg-soft">
                                {project.category}
                              </span>
                              {versionBadge && (
                                <span className="text-[10.5px] font-mono px-1.5 py-0.5 rounded bg-accent-bg border border-accent-border text-accent">
                                  {versionBadge}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5">
                              {isLiveMetric && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-signal px-1.5 py-0.5 rounded border border-signal-border bg-signal-bg">
                                  <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                                  LIVE
                                </span>
                              )}
                              <span className="font-mono text-[11px] text-fg-dim">{project.period}</span>
                            </div>
                          </div>
                          <div className="relative opacity-95 group-hover:opacity-100 transition-all duration-300 group-hover:scale-[1.018] origin-center">
                            <ArchitectureDiagram id={project.id} compact />
                          </div>
                        </div>

                        {/* Body */}
                        <div className="relative z-10 flex-1 flex flex-col p-5 sm:p-6">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] text-fg transition-colors">
                                {project.title}
                              </h3>
                              <p className="mt-1 text-[13px] text-fg-muted leading-relaxed">
                                {project.subtitle}
                              </p>
                            </div>
                            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-fg-dim group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                          </div>

                          {/* Dual key metrics */}
                          <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 rounded-theme-inner border border-line-faint bg-tint-xs">
                            <div>
                              <div className="font-mono text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-fg tabular-nums">
                                {project.primaryMetric.liveKey && openVsx.status === 'loading' ? (
                                  <span
                                    aria-hidden="true"
                                    className="inline-block h-6 w-20 rounded skeleton-shimmer align-middle"
                                  />
                                ) : (
                                  getPrimaryValue(project)
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-fg-dim mt-0.5">
                                {project.primaryMetric.label}
                              </div>
                            </div>
                            <div className="border-l border-line pl-3">
                              <div className="font-mono text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-accent tabular-nums">
                                {project.secondaryMetric.value}
                              </div>
                              <div className="text-[11px] font-mono text-fg-dim mt-0.5">
                                {project.secondaryMetric.label}
                              </div>
                            </div>
                          </div>

                          {/* Tech pills */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded bg-tint-sm border border-line-faint text-[11px] font-mono text-fg-soft"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.stack.length > 5 && (
                              <span className="px-2 py-0.5 rounded bg-tint-xs text-[11px] font-mono text-fg-dim">
                                +{project.stack.length - 5}
                              </span>
                            )}
                          </div>

                          {/* Footer action row */}
                          <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-line-faint">
                            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg-soft group-hover:text-accent transition-colors">
                              <BookOpenText className="w-3.5 h-3.5" />
                              <span>Inspect architecture</span>
                            </span>
                            <div
                              className="flex items-center gap-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {project.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md text-[11.5px] font-mono text-fg-soft hover:text-fg transition-colors"
                                >
                                  {link.kind === 'github' ? (
                                    <Github className="w-3 h-3" />
                                  ) : (
                                    <ExternalLink className="w-3 h-3" />
                                  )}
                                  <span>{link.label}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
