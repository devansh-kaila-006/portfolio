import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PUBLICATION } from '../data/profile';
import { SectionHeading } from './SectionHeading';

interface ResearchSectionProps {
  onToast: (message: string) => void;
  hideHeading?: boolean;
}

type CitationFormat = 'bibtex' | 'ieee' | 'apa' | 'ris';

const CITATION_FORMATS: Record<CitationFormat, { label: string; text: string }> = {
  bibtex: { label: 'BibTeX', text: PUBLICATION.bibtex },
  ieee: { label: 'IEEE', text: PUBLICATION.plainCitation },
  apa: {
    label: 'APA',
    text: 'Kaila, D., Sankar, P., Babu, A., Krishnan, S., & Gupta, D. (2026). A progressive deep learning pipeline with attention-enhanced modelling for multiclass liver histopathology classification. 2026 4th International Conference on Self Sustainable Artificial Intelligence Systems (ICSSAS), IEEE. https://doi.org/10.1109/ICSSAS68835.2026.11559418',
  },
  ris: {
    label: 'RIS',
    text: `TY  - CONF\nTI  - ${PUBLICATION.title}\nAU  - Kaila, Devansh\nAU  - Sankar, Pavan\nAU  - Babu, Arjun\nAU  - Krishnan, Sajitha\nAU  - Gupta, Deepa\nT2  - ${PUBLICATION.venue}\nPY  - 2026\nPB  - IEEE\nDO  - ${PUBLICATION.doi}\nUR  - ${PUBLICATION.url}\nER  -`,
  },
};

export function ResearchSection({ onToast, hideHeading = false }: ResearchSectionProps) {
  const [copiedMode, setCopiedMode] = useState<'cite' | 'doi' | null>(null);
  const [format, setFormat] = useState<CitationFormat>('bibtex');

  async function handleCopy(text: string, mode: 'cite' | 'doi', label?: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      onToast(label ?? 'Copied to clipboard');
      window.setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      onToast('Clipboard unavailable');
    }
  }

  return (
    <section id="research" className={hideHeading ? 'py-12 sm:py-16' : 'py-20 sm:py-24 border-t border-line'}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {!hideHeading && (
          <div className="mb-9">
            <SectionHeading
              eyebrow="Peer-Reviewed Publication"
              title="Published IEEE Research"
            />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42 }}
          className="rounded-theme-card border border-line bg-surface shadow-card overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px]">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-signal-border bg-signal-bg text-[11px] font-mono text-signal">
                  <FileText className="w-3 h-3" />
                  {PUBLICATION.publisher} · {PUBLICATION.date}
                </span>
                <span className="px-2.5 py-0.5 rounded-full border border-line bg-tint-xs text-[11px] font-mono text-fg-muted">
                  Doc ID: {PUBLICATION.docId}
                </span>
              </div>

              <h3 className="font-display text-[21px] sm:text-[25px] text-fg leading-snug">
                {PUBLICATION.title}
              </h3>

              <p className="mt-3 text-[13.5px] font-mono text-fg-muted leading-relaxed">
                <span className="text-fg font-medium">Devansh Kaila</span>, Pavan Sankar, Arjun Babu, Sajitha Krishnan, Deepa Gupta
              </p>

              <p className="mt-1 text-[13px] text-fg-dim">{PUBLICATION.venue}</p>

              <p className="mt-4 text-[14px] leading-relaxed text-fg-soft max-w-2xl">
                {PUBLICATION.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={PUBLICATION.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-theme-inner bg-cta-bg text-cta-fg hover:bg-cta-hover text-[13px] font-medium transition-colors"
                >
                  <span>Read on IEEE Xplore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    handleCopy(
                      CITATION_FORMATS[format].text,
                      'cite',
                      `Copied ${CITATION_FORMATS[format].label} citation`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-theme-inner border border-line-strong bg-tint-xs hover:bg-tint-md text-[12.5px] font-mono text-fg-soft hover:text-fg transition-colors cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedMode === 'cite' ? (
                      <motion.span key="ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.14 }}>
                        <Check className="w-3.5 h-3.5 text-signal" />
                      </motion.span>
                    ) : (
                      <motion.span key="cp" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.14 }}>
                        <Copy className="w-3.5 h-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span>
                    {copiedMode === 'cite'
                      ? `Copied ${CITATION_FORMATS[format].label}`
                      : `Copy ${CITATION_FORMATS[format].label}`}
                  </span>
                </motion.button>
              </div>

              <div className="mt-6 rounded-theme-inner border border-line bg-surface-sunk overflow-hidden">
                <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-line-faint bg-tint-xs">
                  <div className="inline-flex items-center gap-1" role="tablist" aria-label="Citation format">
                    {(Object.keys(CITATION_FORMATS) as CitationFormat[]).map((key) => {
                      const active = format === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setFormat(key)}
                          className={`relative px-2.5 py-1 rounded-theme-inner text-[11px] font-mono transition-colors cursor-pointer ${
                            active ? 'text-cta-fg' : 'text-fg-muted hover:text-fg'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="citationFormatTab"
                              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                              className="absolute inset-0 rounded-theme-inner bg-cta-bg"
                            />
                          )}
                          <span className="relative z-10">{CITATION_FORMATS[key].label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="font-mono text-[10px] text-fg-dim hidden sm:inline">
                    Preview
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.pre
                    key={format}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.14 }}
                    className="p-3.5 font-mono text-[11.2px] leading-relaxed text-fg-soft overflow-x-auto whitespace-pre-wrap break-words"
                  >
                    {CITATION_FORMATS[format].text}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </div>

            <div className="border-t lg:border-t-0 lg:border-l border-line bg-surface-sunk p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-dim">
                  Reported Accuracy
                </div>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-1.5 font-mono text-[42px] font-semibold tracking-[-0.04em] text-signal leading-none tabular-nums"
                >
                  {PUBLICATION.accuracy}
                </motion.div>
                <p className="mt-2 text-[12.5px] text-fg-muted leading-relaxed">
                  Multiclass liver biopsy classification with spatial attention explainability maps.
                </p>
              </div>

              <div className="pt-5 border-t border-line">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-dim mb-1.5">
                  Digital Object Identifier
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PUBLICATION.doi, 'doi', 'Copied DOI to clipboard')}
                  className="w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-theme-inner border border-line bg-surface hover:bg-surface-hover font-mono text-[10.5px] text-fg-soft hover:text-fg transition-colors cursor-pointer"
                  title="Copy DOI"
                >
                  <span className="text-[10px] sm:text-[10.5px] break-all sm:break-normal sm:whitespace-nowrap">{PUBLICATION.doi}</span>
                  {copiedMode === 'doi' ? (
                    <Check className="w-3.5 h-3.5 shrink-0 text-signal" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0 text-fg-dim" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
