import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { SHIPPED_TOOLS } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

function ToolPreviewGraphic({ id }: { id: string }) {
  if (id === 'neuron-club') {
    return (
      <svg viewBox="0 0 220 76" className="w-full h-[68px]" aria-hidden="true">
        <g stroke="var(--th-svg-accent-stroke)" strokeWidth="1" opacity="0.75">
          <line x1="36" y1="38" x2="86" y2="18" />
          <line x1="36" y1="38" x2="86" y2="56" />
          <line x1="86" y1="18" x2="142" y2="38" />
          <line x1="86" y1="56" x2="142" y2="38" />
          <line x1="86" y1="18" x2="142" y2="18" />
          <line x1="142" y1="38" x2="186" y2="24" />
          <line x1="142" y1="38" x2="186" y2="52" />
          <line x1="142" y1="18" x2="186" y2="24" />
        </g>
        <g>
          <circle className="tool-node-pulse" cx="36" cy="38" r="4.5" fill="var(--th-surface)" stroke="var(--th-accent)" strokeWidth="1.25" />
          <circle className="tool-node-pulse" style={{ animationDelay: '0.25s' }} cx="86" cy="18" r="5" fill="var(--th-svg-accent-fill)" stroke="var(--th-accent)" strokeWidth="1.25" />
          <circle cx="86" cy="56" r="3.8" fill="var(--th-surface)" stroke="var(--th-svg-edge)" strokeWidth="1.2" />
          <circle cx="142" cy="18" r="3.5" fill="var(--th-surface)" stroke="var(--th-svg-edge)" strokeWidth="1.2" />
          <circle className="tool-node-pulse" style={{ animationDelay: '0.5s' }} cx="142" cy="38" r="6" fill="var(--th-svg-signal-fill)" stroke="var(--th-signal)" strokeWidth="1.35" />
          <circle className="tool-node-pulse" style={{ animationDelay: '0.7s' }} cx="186" cy="24" r="3.5" fill="var(--th-surface)" stroke="var(--th-accent)" strokeWidth="1.2" />
          <circle cx="186" cy="52" r="4.2" fill="var(--th-surface)" stroke="var(--th-svg-edge)" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }

  if (id === 'datalens') {
    return (
      <svg viewBox="0 0 220 76" className="w-full h-[68px]" aria-hidden="true">
        <line x1="20" y1="62" x2="200" y2="62" stroke="var(--th-svg-edge)" strokeWidth="1" opacity="0.6" />
        {[
          { x: 28, h: 18, fill: 'var(--th-tint-md)', op: 1 },
          { x: 50, h: 32, fill: 'var(--th-svg-edge)', op: 0.45 },
          { x: 72, h: 46, fill: 'var(--th-accent)', op: 0.55 },
          { x: 94, h: 38, fill: 'var(--th-accent)', op: 0.85 },
          { x: 116, h: 28, fill: 'var(--th-accent)', op: 0.5 },
          { x: 138, h: 20, fill: 'var(--th-svg-edge)', op: 0.4 },
          { x: 160, h: 34, fill: 'var(--th-signal)', op: 0.65 },
          { x: 182, h: 14, fill: 'var(--th-tint-md)', op: 1 },
        ].map((b, i) => (
          <rect
            key={b.x}
            className="tool-bar"
            style={{ transitionDelay: `${i * 25}ms` }}
            x={b.x}
            y={62 - b.h}
            width="14"
            height={b.h}
            rx="2"
            fill={b.fill}
            opacity={b.op}
          />
        ))}
        <path
          className="tool-trend"
          d="M 28 48 Q 72 8 110 26 T 196 34"
          fill="none"
          stroke="var(--th-signal)"
          strokeWidth="1.35"
          strokeDasharray="3 3"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (id === 'cartographer') {
    return (
      <svg viewBox="0 0 220 76" className="w-full h-[68px]" aria-hidden="true">
        <circle cx="110" cy="38" r="28" fill="none" stroke="var(--th-line-strong)" strokeWidth="6" />
        <circle
          className="tool-spin-cw"
          cx="110"
          cy="38"
          r="28"
          fill="none"
          stroke="var(--th-accent)"
          strokeWidth="6"
          opacity="0.7"
          strokeDasharray="60 120"
          strokeLinecap="butt"
        />
        <circle cx="110" cy="38" r="17" fill="none" stroke="var(--th-line-strong)" strokeWidth="5" />
        <circle
          className="tool-spin-ccw"
          cx="110"
          cy="38"
          r="17"
          fill="none"
          stroke="var(--th-signal)"
          strokeWidth="5"
          opacity="0.7"
          strokeDasharray="44 70"
          strokeDashoffset="-18"
        />
        <circle cx="110" cy="38" r="5" fill="var(--th-surface)" stroke="var(--th-svg-edge)" strokeWidth="1" />
        <g fill="var(--th-tint-md)">
          <rect x="24" y="18" width="16" height="10" rx="2" />
          <rect x="44" y="18" width="10" height="10" rx="2" fill="var(--th-accent)" opacity="0.4" />
          <rect x="24" y="32" width="30" height="14" rx="2" />
          <rect x="166" y="18" width="28" height="14" rx="2" />
          <rect x="166" y="36" width="12" height="14" rx="2" fill="var(--th-signal)" opacity="0.4" />
          <rect x="182" y="36" width="12" height="14" rx="2" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 76" className="w-full h-[68px]" aria-hidden="true">
      <g className="tool-float">
        <rect
          x="52"
          y="12"
          width="116"
          height="52"
          rx="8"
          fill="var(--th-surface)"
          stroke="var(--th-svg-node-stroke)"
          strokeWidth="1"
        />
        <rect x="62" y="22" width="56" height="5" rx="2" fill="var(--th-accent)" opacity="0.65" />
        <rect x="62" y="33" width="96" height="3.5" rx="1.5" fill="var(--th-svg-edge)" opacity="0.45" />
        <rect x="62" y="41" width="74" height="3.5" rx="1.5" fill="var(--th-svg-edge)" opacity="0.3" />
        <rect
          x="128"
          y="47"
          width="30"
          height="10"
          rx="5"
          fill="var(--th-svg-signal-fill)"
          stroke="var(--th-signal)"
          strokeWidth="1"
        />
        <text
          x="143"
          y="54.2"
          textAnchor="middle"
          fill="var(--th-signal)"
          fontSize="6.5"
          fontFamily="var(--font-mono)"
        >
          2030
        </text>
      </g>
    </svg>
  );
}

export function ToolsShelf() {
  return (
    <section id="tools" className="py-16 sm:py-20 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading
            eyebrow="Live Shipped Tools & Community"
            title="Deployed web apps you can try live"
            eyebrowTone="muted"
            compact
          />
          <span className="text-[12px] font-mono text-fg-dim">
            All 4 live deployments verified
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SHIPPED_TOOLS.map((tool, idx) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
                y: { type: 'spring', stiffness: 360, damping: 28 },
              }}
            >
              <SpotlightCard className="group h-full flex flex-col rounded-theme-card border border-line bg-surface overflow-hidden hover:bg-surface-hover transition-colors">
                <div className="relative z-10 px-3 py-2 border-b border-line-faint bg-surface-sunk bg-dots-subtle">
                  <ToolPreviewGraphic id={tool.id} />
                </div>

                <div className="relative z-10 flex flex-col flex-1 p-5">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10.5px] font-mono uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-line bg-tint-xs text-fg-muted">
                      {tool.badge}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={tool.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${tool.title} GitHub repo`}
                        className="p-1 text-fg-dim hover:text-fg transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={tool.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${tool.title}`}
                        className="p-1 text-fg-dim hover:text-accent transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <a
                    href={tool.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15.5px] font-semibold tracking-[-0.015em] text-fg group-hover:text-accent transition-colors"
                  >
                    {tool.title}
                  </a>
                  <div className="text-[12px] font-mono text-accent mt-0.5">{tool.tagline}</div>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-fg-muted flex-1">
                    {tool.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-line-faint flex flex-wrap gap-1.5">
                    {tool.stack.slice(0, 3).map((item, i) => (
                      <span key={item} className="text-[10.5px] font-mono text-fg-dim">
                        {item}
                        {i < 2 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
