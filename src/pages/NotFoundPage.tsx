import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="flex-1 flex items-center justify-center px-5 pt-28 pb-20">
        <div className="max-w-md w-full rounded-theme-card border border-line-strong bg-surface shadow-card p-8 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-3">
            HTTP 404 · Route Not Found
          </div>
          <h1 className="font-display text-[30px] text-fg">Off the map.</h1>
          <p className="mt-2.5 text-[14px] text-fg-muted leading-relaxed">
            That path doesn’t exist. Head back to the overview or jump straight to shipped systems.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-theme-inner bg-cta-bg text-cta-fg text-[13px] font-medium hover:bg-cta-hover transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Overview</span>
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-theme-inner border border-line-strong bg-tint-xs text-fg text-[13px] font-medium hover:bg-tint-md transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Work</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
