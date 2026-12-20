import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, Check, Copy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

interface ExperienceSectionProps {
  onToast: (message: string) => void;
  hideHeading?: boolean;
}

export function ExperienceSection({ onToast, hideHeading = false }: ExperienceSectionProps) {
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);

  async function copyCertId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedCertId(id);
      onToast(`Copied credential ID ${id}`);
      window.setTimeout(() => setCopiedCertId(null), 1600);
    } catch {
      onToast('Clipboard unavailable');
    }
  }

  return (
    <section id="experience" className={hideHeading ? 'py-12 sm:py-16' : 'py-20 sm:py-24 border-t border-line'}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {!hideHeading && (
          <div className="mb-12">
            <SectionHeading
              eyebrow="Experience, Education & Credentials"
              title="Where I’ve built & studied"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-line">
              <h3 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg-muted">
                Experience &amp; Leadership
              </h3>
              <span className="font-mono text-[11px] text-fg-dim">02 roles</span>
            </div>

            <div className="relative space-y-6 pl-5">
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-[5px] top-2 bottom-2 w-px origin-top"
                style={{
                  background: 'linear-gradient(180deg, var(--th-signal), var(--th-line), transparent)',
                }}
              />
              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.42, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20, delay: idx * 0.12 + 0.1 }}
                    className={`absolute -left-[20px] top-1.5 w-[11px] h-[11px] rounded-full border-2 border-canvas ${
                      item.current ? 'bg-signal' : 'bg-fg-dim'
                    }`}
                  >
                    {item.current && (
                      <span className="absolute -inset-1 rounded-full bg-signal opacity-40 animate-ping" />
                    )}
                  </motion.span>
                  <div className="p-5 rounded-theme-card border border-line bg-surface shadow-card">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[16px] font-semibold text-fg tracking-[-0.015em]">
                          {item.role}
                        </h4>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[13.5px]">
                          {item.companyUrl ? (
                            <a
                              href={item.companyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-accent hover:text-accent-soft inline-flex items-center gap-1 transition-colors"
                            >
                              <span>{item.company}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                            </a>
                          ) : (
                            <span className="text-accent">{item.company}</span>
                          )}
                          <span className="text-fg-dim">·</span>
                          <span className="text-fg-muted text-[12.5px]">{item.type}</span>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-fg-muted px-2 py-0.5 rounded border border-line bg-tint-xs">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-1.5 text-[12px] font-mono text-fg-dim">
                      {item.location}
                    </div>

                    <ul className="mt-3.5 space-y-2">
                      {item.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-[13.5px] leading-relaxed text-fg-soft pl-3.5 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-px before:bg-fg-dim"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-line">
              <h3 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg-muted">
                Education
              </h3>
              <span className="font-mono text-[11px] text-fg-dim">03 entries</span>
            </div>

            <div className="space-y-3.5">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.institution + edu.credential}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`p-5 rounded-theme-card border bg-surface shadow-card ${
                    idx === 0 ? 'border-line-strong' : 'border-line'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-[15.5px] font-semibold text-fg tracking-[-0.015em]">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-[13.5px] text-fg-soft">{edu.credential}</p>
                      <div className="mt-1.5 text-[12px] font-mono text-fg-dim">
                        {edu.period}
                      </div>
                    </div>
                    <div className="shrink-0 text-right pl-3 border-l border-line">
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-fg-dim">
                        {edu.scoreLabel}
                      </div>
                      <div className="font-mono text-[20px] font-semibold text-fg tabular-nums mt-0.5">
                        {edu.scoreValue}
                      </div>
                    </div>
                  </div>
                  {edu.detail && (
                    <div className="mt-3 pt-3 border-t border-line-faint text-[12px] font-mono text-fg-muted">
                      {edu.detail}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-line">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              <h3 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg-soft">
                5× Proctored DataCamp Associate Certifications
              </h3>
            </div>
            <span className="font-mono text-[11px] text-fg-dim">
              Click any ID to copy · Issued Jul – Aug 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const copied = copiedCertId === cert.credentialId;
              return (
                <motion.div
                  key={cert.credentialId}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                    y: { type: 'spring', stiffness: 360, damping: 28 },
                  }}
                  className="flex flex-col p-4 rounded-theme-card border border-line bg-surface shadow-card hover:border-line-strong transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-fg-dim mb-2">
                    <span>{cert.issuer}</span>
                    <span>{cert.issued}</span>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group text-[13px] font-medium text-fg hover:text-accent leading-snug inline-flex items-start justify-between gap-1 transition-colors flex-1"
                  >
                    <span>{cert.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-50 group-hover:opacity-100" />
                  </a>
                  <div className="mt-1.5 text-[11px] text-fg-dim">{cert.focus}</div>
                  <button
                    type="button"
                    onClick={() => copyCertId(cert.credentialId)}
                    title={`Copy credential ID ${cert.credentialId}`}
                    className="mt-3 pt-2.5 border-t border-line-faint flex items-center justify-between gap-1.5 font-mono text-[10.5px] text-fg-muted hover:text-fg transition-colors cursor-pointer"
                  >
                    <span className="truncate">{cert.credentialId}</span>
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span key="ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.14 }}>
                          <Check className="w-3 h-3 shrink-0 text-signal" />
                        </motion.span>
                      ) : (
                        <motion.span key="cp" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.14 }}>
                          <Copy className="w-3 h-3 shrink-0 opacity-60" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-3 text-[11.5px] font-mono text-fg-dim">
            + DataCamp Track Statement of Accomplishment: Associate AI Engineer for Developers (Jun 2026 · ID 867,733)
          </p>
        </div>
      </div>
    </section>
  );
}
