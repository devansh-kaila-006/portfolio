import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/PageTransition';
import { PrinciplesStrip } from '../components/PrinciplesStrip';
import { StackSection } from '../components/StackSection';

const USAGE_MAP = [
  {
    domain: 'Agentic AI & Retrieval',
    systems: ['Agentic IDE Assistant', 'Standup Autobot', 'Multi-Modal RAG', 'DataLens', 'Cartographer'],
  },
  {
    domain: 'ML, RL & Computer Vision',
    systems: ['Predictive-RL K8s Capstone', 'AdaFrame-RL', 'Liver Histopathology (IEEE)', 'AegisTransfer IDS'],
  },
  {
    domain: 'Backend, Streaming & Security',
    systems: ['Real-Time Event Detector', 'AegisTransfer PQC Vault', 'NEURØN AI Club Platform'],
  },
  {
    domain: 'Product, Frontend & Infra',
    systems: ['NEURØN AI Club', 'DataLens', 'Cartographer', 'AI Time Capsule', 'Open VSX Extensions'],
  },
];

export function StackPage() {
  return (
    <PageTransition>
      <PageHeader
        section="Stack"
        code="04"
        title="Technical stack &"
        accentText="principles."
        description="Production tools, ML/RL frameworks, streaming engines, and cryptographic primitives used directly across shipped repositories and published work."
      />
      <StackSection hideHeading />

      <section className="py-6 sm:py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="rounded-theme-card border border-line bg-surface shadow-card divide-y divide-line-faint overflow-hidden">
            <div className="px-5 py-3.5 bg-tint-xs font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
              Where each stack layer ships
            </div>
            {USAGE_MAP.map((row) => (
              <div
                key={row.domain}
                className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-2.5"
              >
                <span className="text-[13.5px] font-medium text-fg">{row.domain}</span>
                <div className="flex flex-wrap gap-1.5">
                  {row.systems.map((sys) => (
                    <span
                      key={sys}
                      className="px-2 py-0.5 rounded bg-tint-xs border border-line-faint font-mono text-[11px] text-fg-muted"
                    >
                      {sys}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-8">
        <PrinciplesStrip />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex justify-end">
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-theme-inner border border-line-strong bg-tint-xs hover:bg-tint-md text-[13px] font-medium text-fg transition-colors"
        >
          <span>Next: Get in Touch</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </PageTransition>
  );
}
