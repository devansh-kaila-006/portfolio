import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/PageTransition';

interface ContactPageProps {
  openVsx: OpenVsxState;
  onToast: (message: string) => void;
}

export function ContactPage({ openVsx, onToast }: ContactPageProps) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  async function copyEmail(email: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      onToast(`Copied ${email}`);
      window.setTimeout(() => setCopiedEmail(null), 1800);
    } catch {
      onToast('Clipboard unavailable');
    }
  }

  const externalProfiles = [
    { label: 'GitHub', handle: '@devansh-kaila-006', href: PROFILE.socials.github, icon: Github },
    { label: 'LinkedIn', handle: 'in/devansh-kaila', href: PROFILE.socials.linkedin, icon: Linkedin },
    {
      label: 'Open VSX · Agentic IDE',
      handle:
        openVsx.status === 'loading'
          ? 'syncing live registry…'
          : `${formatDownloadCount(openVsx.agentic.downloads)} downloads · v${openVsx.agentic.version}`,
      href: PROFILE.socials.openVsxAgentic,
      icon: Terminal,
    },
    {
      label: 'Open VSX · Standup Autobot',
      handle:
        openVsx.status === 'loading'
          ? 'syncing live registry…'
          : `${formatDownloadCount(openVsx.standup.downloads)} downloads · v${openVsx.standup.version}`,
      href: PROFILE.socials.openVsxStandup,
      icon: Terminal,
    },
    { label: 'IEEE Xplore', handle: 'ICSSAS 2026 · Doc 11559418', href: PROFILE.socials.ieee, icon: FileText },
  ];

  return (
    <PageTransition>
      <PageHeader
        section="Contact"
        code="05"
        title="Let’s build systems"
        accentText="that ship."
        description="Open to Forward Deployed Engineering, AI/ML engineering roles, research collaborations, and technical discussions. Both email addresses below go straight to me."
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim mb-3">
                Direct Email
              </div>
              <div className="space-y-3">
                {PROFILE.emails.map((email, idx) => {
                  const isCopied = copiedEmail === email;
                  return (
                    <div
                      key={email}
                      className="flex items-center justify-between gap-3 px-4 py-4 rounded-theme-card border border-line bg-surface shadow-card hover:border-line-strong transition-colors"
                    >
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-3.5 min-w-0 group"
                      >
                        <div className="w-9 h-9 rounded-theme-inner border border-line bg-tint-xs flex items-center justify-center text-fg-dim group-hover:text-accent shrink-0 transition-colors">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[13.5px] sm:text-[14px] text-fg truncate">
                            {email}
                          </div>
                          <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-dim mt-0.5">
                            {idx === 0 ? 'Primary · LinkedIn' : 'Alternate · Academic / Resume'}
                          </div>
                        </div>
                      </a>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => copyEmail(email)}
                        aria-label={`Copy ${email}`}
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md font-mono text-[11px] text-fg-soft hover:text-fg transition-colors cursor-pointer"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isCopied ? (
                            <motion.span
                              key="ok"
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.6, opacity: 0 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check className="w-3 h-3 text-signal" />
                              <span className="text-signal">Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="cp"
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.6, opacity: 0 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-5 rounded-theme-card border border-line bg-surface shadow-card flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-theme-inner border border-line bg-tint-xs flex items-center justify-center text-signal">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-fg">
                    Bengaluru, Karnataka, India
                  </div>
                  <div className="font-mono text-[11.5px] text-fg-dim">
                    On-site · Hybrid · Remote · IST (UTC+5:30)
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-signal-border bg-signal-bg font-mono text-[11px] text-signal">
                <span className="w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
                B.Tech CS &amp; AI ’27
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-dim mb-3">
              Profiles &amp; Verified Links
            </div>
            <div className="rounded-theme-card border border-line bg-surface shadow-card divide-y divide-line-faint overflow-hidden">
              {externalProfiles.map(({ label, handle, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-tint-xs transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0 text-fg-dim group-hover:text-fg transition-colors" />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-fg-soft group-hover:text-fg transition-colors">
                        {label}
                      </div>
                      <div className="font-mono text-[11.5px] text-fg-dim truncate">
                        {handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-fg-dim group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
