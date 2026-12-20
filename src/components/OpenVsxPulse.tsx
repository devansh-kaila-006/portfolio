import { motion } from 'framer-motion';
import { ArrowUpRight, Loader2, Radio } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';

interface OpenVsxPulseProps {
  openVsx: OpenVsxState;
}

export function OpenVsxPulse({ openVsx }: OpenVsxPulseProps) {
  const total = Math.max(openVsx.total, 1);
  const agenticPct = (openVsx.agentic.downloads / total) * 100;
  const standupPct = (openVsx.standup.downloads / total) * 100;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
      <div className="rounded-theme-card border border-line bg-surface shadow-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <Radio className="w-4 h-4 text-signal" />
            <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg-soft">
              Open VSX Registry Pulse
            </span>
            {openVsx.status === 'loading' ? (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-accent-border bg-accent-bg font-mono text-[10px] text-accent">
                <Loader2 className="w-2.5 h-2.5 animate-spin" />
                SYNCING
              </span>
            ) : openVsx.status === 'live' ? (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-signal-border bg-signal-bg font-mono text-[10px] text-signal">
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                LIVE
              </span>
            ) : null}
          </div>
          <div className="font-mono text-[13px] text-fg-muted tabular-nums">
            {openVsx.status === 'loading' ? (
              <span
                aria-hidden="true"
                className="inline-block h-4 w-36 rounded skeleton-shimmer align-middle"
              />
            ) : (
              <>
                <span className="text-fg font-semibold">{formatDownloadCount(openVsx.total)}</span>{' '}
                combined downloads
              </>
            )}
          </div>
        </div>

        <div
          className={`h-2.5 w-full rounded-full bg-bar-track overflow-hidden flex gap-0.5 ${
            openVsx.status === 'loading' ? 'skeleton-shimmer' : ''
          }`}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${agenticPct}%` }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-accent rounded-l-full"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${standupPct}%` }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-signal rounded-r-full"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
          <a
            href={PROFILE.socials.openVsxAgentic}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-theme-inner border border-line bg-tint-xs hover:border-accent-border transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-sm bg-accent shrink-0" />
              <div className="min-w-0">
                <div className="text-fg font-medium truncate">Agentic IDE Assistant</div>
                <div className="font-mono text-[10.5px] text-fg-dim">
                  v{openVsx.agentic.version} · updated {openVsx.agentic.updatedAt ?? '2026-09-16'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-accent tabular-nums">
              {openVsx.status === 'loading' ? (
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-20 rounded skeleton-shimmer"
                />
              ) : (
                <>
                  <span>{formatDownloadCount(openVsx.agentic.downloads)}</span>
                  <span className="text-fg-dim text-[10.5px]">({agenticPct.toFixed(1)}%)</span>
                </>
              )}
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
            </div>
          </a>

          <a
            href={PROFILE.socials.openVsxStandup}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-theme-inner border border-line bg-tint-xs hover:border-signal-border transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-sm bg-signal shrink-0" />
              <div className="min-w-0">
                <div className="text-fg font-medium truncate">Standup Autobot</div>
                <div className="font-mono text-[10.5px] text-fg-dim">
                  v{openVsx.standup.version} · updated {openVsx.standup.updatedAt ?? '2026-10-09'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-signal tabular-nums">
              {openVsx.status === 'loading' ? (
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-20 rounded skeleton-shimmer"
                />
              ) : (
                <>
                  <span>{formatDownloadCount(openVsx.standup.downloads)}</span>
                  <span className="text-fg-dim text-[10.5px]">({standupPct.toFixed(1)}%)</span>
                </>
              )}
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
