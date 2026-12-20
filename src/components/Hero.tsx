import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';
import { AnimatedNumber } from './AnimatedNumber';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  openVsx: OpenVsxState;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ openVsx }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.3]);

  const telemetry = [
    {
      node: <AnimatedNumber value={openVsx.total} suffix="+" />,
      label: 'Open VSX Downloads',
      sub: `${formatDownloadCount(openVsx.agentic.downloads)} IDE (v${openVsx.agentic.version}) · ${formatDownloadCount(openVsx.standup.downloads)} Autobot (v${openVsx.standup.version})`,
      live: openVsx.status === 'live',
      syncing: openVsx.status === 'loading',
    },
    {
      node: <AnimatedNumber value={10000} suffix="/s" />,
      label: 'Stream Throughput',
      sub: 'Kafka · PySpark · sub-50ms e2e',
      live: false,
      syncing: false,
    },
    {
      node: <>1,158 → 0</>,
      label: 'K8s SLA Breaches',
      sub: 'Safe RL Action Shield · Alibaba trace',
      live: false,
      syncing: false,
    },
    {
      node: <AnimatedNumber value={96.5} decimals={1} suffix="%" />,
      label: 'IEEE ICSSAS ’26',
      sub: 'Multiclass liver histopathology',
      live: false,
      syncing: false,
    },
  ];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden"
    >
      {/* Subtle precision grid with smooth scroll parallax */}
      <motion.div
        style={{ y: gridY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-precision [mask-image:radial-gradient(ellipse_78%_68%_at_50%_18%,#000_35%,transparent_100%)]"
      />
      {/* Breathing ambient aura — lighter blur on mobile GPUs */}
      <motion.div
        style={{ y: glowY, backgroundColor: 'var(--th-aura)' }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 w-[520px] md:w-[840px] h-[280px] md:h-[400px] rounded-full blur-[56px] md:blur-[110px] aura-drift"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative max-w-6xl mx-auto px-5 sm:px-8"
      >
        {/* Eyebrow status pill */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-2xl sm:rounded-full border border-line bg-tint-xs text-[12px] font-mono text-fg-soft mb-7 max-w-full"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
          </span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
            <span>
              {PROFILE.role} @{' '}
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="text-fg hover:text-accent underline decoration-line-strong underline-offset-2 transition-colors"
              >
                {PROFILE.company}
              </a>
            </span>
            <span className="hidden sm:inline text-fg-dim">·</span>
            <span className="text-fg-muted">Amrita CS &amp; AI ’27 · CGPA 8.41</span>
          </span>
        </motion.div>

        {/* Masked two-line Display Headline (pure GPU transform + opacity) */}
        <h1 className="font-display max-w-5xl text-[clamp(1.9rem,5.2vw,4.25rem)] leading-[1.06] text-fg text-balance">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.56, delay: 0.06, ease: EASE_OUT_EXPO }}
            >
              Engineering agentic AI systems
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block text-fg-muted"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.56, delay: 0.14, ease: EASE_OUT_EXPO }}
            >
              that act inside real tools.
            </motion.span>
          </span>
        </h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.62] text-fg-muted"
        >
          {PROFILE.subhead}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <motion.div
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
          >
            <Link
              to="/work"
              className="btn-shimmer group inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner bg-cta-bg text-cta-fg hover:bg-cta-hover text-[13.5px] font-medium transition-colors"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 450, damping: 24 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner border border-line-strong bg-tint-xs text-fg text-[13.5px] font-medium hover:bg-tint-md transition-colors"
            >
              <span>Get in Touch</span>
            </Link>
          </motion.div>
          <div className="flex items-center gap-2 sm:ml-2">
            <motion.a
              whileHover={{ y: -1 }}
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-theme-inner text-[13px] text-fg-muted hover:text-fg transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-theme-inner text-[13px] text-fg-muted hover:text-fg transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.44, ease: EASE_OUT_EXPO }}
        >
          <SpotlightCard className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-theme-card border border-line bg-surface/95 overflow-hidden">
            {telemetry.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 + idx * 0.06, ease: EASE_OUT_EXPO }}
                className={`relative z-10 p-5 sm:p-6 border-line-faint ${
                  idx < 3 ? 'border-b lg:border-b-0' : ''
                } ${idx === 2 ? 'sm:border-b-0' : ''} ${
                  idx % 2 === 0 ? 'sm:border-r' : ''
                } ${idx < 3 ? 'lg:border-r' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-fg-dim">
                    {item.label}
                  </span>
                  {item.syncing ? (
                    <span
                      title="Syncing live count from open-vsx.org API"
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-accent-border bg-accent-bg text-[10px] font-mono text-accent"
                    >
                      <Loader2 className="w-2.5 h-2.5 animate-spin" />
                      SYNC
                    </span>
                  ) : item.live ? (
                    <span
                      title="Fetched live from open-vsx.org API"
                      className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded border border-signal-border bg-signal-bg text-[10px] font-mono text-signal"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                      LIVE
                    </span>
                  ) : null}
                </div>
                <div className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.03em] text-fg font-mono tabular-nums">
                  {item.syncing ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-7 w-28 rounded-theme-inner skeleton-shimmer align-middle"
                    />
                  ) : (
                    item.node
                  )}
                </div>
                <div className="mt-1 text-[11.5px] font-mono text-fg-muted leading-snug">
                  {item.syncing ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-44 rounded skeleton-shimmer align-middle"
                    />
                  ) : (
                    item.sub
                  )}
                </div>
              </motion.div>
            ))}
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
