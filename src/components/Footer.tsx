import { Link } from 'react-router-dom';
import { FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { OpenVsxState } from '../types';

interface FooterProps {
  openVsx: OpenVsxState;
}

const FOOTER_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'Experience', to: '/experience' },
  { label: 'Work', to: '/work' },
  { label: 'Research', to: '/research' },
  { label: 'Stack', to: '/stack' },
  { label: 'Contact', to: '/contact' },
];

export function Footer({ openVsx }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-line bg-canvas-alt transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-theme-inner bg-tint-sm border border-line-strong flex items-center justify-center font-mono text-[10px] font-semibold text-fg">
              {PROFILE.initials}
            </span>
            <span className="text-[13px] font-medium text-fg">{PROFILE.name}</span>
            <span className="text-fg-dim">·</span>
            <span className="text-[12px] font-mono text-fg-muted">{PROFILE.location}</span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[12.5px] text-fg-muted hover:text-fg transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.socials.ieee}
              target="_blank"
              rel="noreferrer"
              aria-label="IEEE Xplore"
              className="w-8 h-8 rounded-theme-inner border border-line bg-tint-xs hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-line-faint flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:pr-14 text-[11.5px] font-mono text-fg-dim">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                openVsx.status === 'live'
                  ? 'bg-signal'
                  : openVsx.status === 'loading'
                  ? 'bg-accent animate-pulse'
                  : 'bg-fg-dim'
              }`}
            />
            <span>
              {openVsx.status === 'live' ? (
                'Open VSX telemetry live'
              ) : openVsx.status === 'loading' ? (
                <span className="inline-block h-3 w-36 rounded skeleton-shimmer align-middle" />
              ) : (
                'Open VSX fallback · verified Dec 2026'
              )}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
