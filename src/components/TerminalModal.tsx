import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  FLAGSHIP_PROJECTS,
  PROFILE,
  PUBLICATION,
} from '../data/profile';
import { isValidTheme, THEMES, type ThemeId } from '../data/themes';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';

interface TerminalModalProps {
  open: boolean;
  theme: ThemeId;
  openVsx: OpenVsxState;
  onClose: () => void;
  onSelectTheme: (id: ThemeId) => void;
  onToast: (message: string) => void;
}

interface Line {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

const WELCOME_LINES: Line[] = [
  { id: 1, kind: 'accent', text: 'devansh@bengaluru:~$ portfolio-cli v1.1 (type "help" for commands)' },
  { id: 2, kind: 'out', text: 'Try: whoami · ls · stats · theme paper · certs · ieee · email · cd work' },
];

export function TerminalModal({
  open,
  theme,
  openVsx,
  onClose,
  onSelectTheme,
  onToast,
}: TerminalModalProps) {
  const [lines, setLines] = useState<Line[]>(WELCOME_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const lineIdRef = useRef(10);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 20);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  function pushLines(entries: Array<Omit<Line, 'id'>>) {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: ++lineIdRef.current })),
    ]);
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(' ').toLowerCase();

    pushLines([{ kind: 'cmd', text: `devansh@bengaluru:~$ ${trimmed}` }]);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'help') {
      pushLines([
        { kind: 'accent', text: 'Available commands:' },
        { kind: 'out', text: '  whoami                 Role, school, CGPA, and focus' },
        { kind: 'out', text: '  theme [id]             List or switch theme (obsidian|paper|blueprint|phosphor|carbon)' },
        { kind: 'out', text: '  ls [projects|tools]    List shipped systems & IDs' },
        { kind: 'out', text: '  stats                  Live Open VSX + benchmark telemetry' },
        { kind: 'out', text: '  certs                  List 5× DataCamp Associate cert IDs' },
        { kind: 'out', text: '  ieee                   Show IEEE ICSSAS 2026 citation & DOI' },
        { kind: 'out', text: '  email [copy]           Show both emails (or copy primary)' },
        { kind: 'out', text: '  cd <page>              home | experience | work | research | stack | contact' },
        { kind: 'out', text: '  open <project-id>      Open case study (e.g. open predictive-rl-k8s)' },
        { kind: 'out', text: '  github | linkedin      Open external profile' },
        { kind: 'out', text: '  clear | exit           Clear log or close terminal' },
      ]);
      return;
    }

    if (cmd === 'theme' || cmd === 'themes') {
      if (!arg || arg === 'list') {
        pushLines([
          { kind: 'accent', text: `Available themes (active: ${theme}):` },
          ...THEMES.map((t) => ({
            kind: 'out' as const,
            text: `  ${t.id === theme ? '*' : ' '} ${t.id.padEnd(11, ' ')} ${t.tagline}`,
          })),
        ]);
        return;
      }
      if (isValidTheme(arg)) {
        onSelectTheme(arg);
        pushLines([{ kind: 'accent', text: `Switched theme → ${arg}` }]);
      } else {
        pushLines([{ kind: 'error', text: `Unknown theme "${arg}". Valid: ${THEMES.map((t) => t.id).join(', ')}` }]);
      }
      return;
    }

    if (cmd === 'whoami') {
      pushLines([
        { kind: 'accent', text: `${PROFILE.name} — ${PROFILE.role} @ ${PROFILE.company}` },
        { kind: 'out', text: 'B.Tech CS & AI · Amrita Vishwa Vidyapeetham (May 2027, CGPA 8.41)' },
        { kind: 'out', text: 'Ex-Technical Lead @ NEURØN AI Club (Feb – Sep 2026) · Bengaluru, India' },
        { kind: 'out', text: 'Focus: Agentic AI, grounded RAG, streaming pipelines, predictive-RL systems.' },
      ]);
      return;
    }

    if (cmd === 'ls') {
      if (arg === 'tools') {
        pushLines([
          { kind: 'out', text: 'neuron-club       → https://www.neuron-ai.club/' },
          { kind: 'out', text: 'datalens          → https://data-lens-five.vercel.app/' },
          { kind: 'out', text: 'cartographer      → https://cartographer-viewer.vercel.app/' },
          { kind: 'out', text: 'time-capsule      → https://neuron-time-capsule.vercel.app/' },
        ]);
        return;
      }
      pushLines(
        FLAGSHIP_PROJECTS.map((p) => ({
          kind: 'out' as const,
          text: `${p.id.padEnd(22, ' ')} ${p.index}  [${p.category}]  ${p.primaryMetric.value}`,
        }))
      );
      return;
    }

    if (cmd === 'stats') {
      pushLines([
        { kind: 'accent', text: `Open VSX telemetry (${openVsx.status.toUpperCase()}):` },
        { kind: 'out', text: `  agentic-ide-assistant  ${formatDownloadCount(openVsx.agentic.downloads)} downloads (v${openVsx.agentic.version})` },
        { kind: 'out', text: `  standup-autobot        ${formatDownloadCount(openVsx.standup.downloads)} downloads (v${openVsx.standup.version})` },
        { kind: 'out', text: `  combined               ${formatDownloadCount(openVsx.total)}+ downloads` },
        { kind: 'out', text: '  event-detector         10,000 events/sec · <50ms e2e' },
        { kind: 'out', text: '  predictive-rl-k8s      1,158 → 0 SLA breaches · 4.6× PyArrow' },
        { kind: 'out', text: '  adaframe-rl            98.97% pixel-FLOP savings · 97.31×' },
        { kind: 'out', text: '  ieee-icssas-2026       96.5% multiclass accuracy' },
      ]);
      return;
    }

    if (cmd === 'certs') {
      pushLines(
        CERTIFICATIONS.map((c) => ({
          kind: 'out' as const,
          text: `${c.credentialId}  ${c.issued.padEnd(13, ' ')} ${c.title} (${c.issuer})`,
        }))
      );
      return;
    }

    if (cmd === 'ieee' || cmd === 'paper') {
      pushLines([
        { kind: 'accent', text: PUBLICATION.title },
        { kind: 'out', text: `Authors: ${PUBLICATION.authors}` },
        { kind: 'out', text: `Venue:   ${PUBLICATION.venue}` },
        { kind: 'out', text: `DOI:     ${PUBLICATION.doi}` },
        { kind: 'out', text: `URL:     ${PUBLICATION.url}` },
      ]);
      return;
    }

    if (cmd === 'email') {
      if (arg === 'copy') {
        navigator.clipboard?.writeText(PROFILE.emails[0]).catch(() => undefined);
        onToast(`Copied ${PROFILE.emails[0]}`);
        pushLines([{ kind: 'accent', text: `Copied ${PROFILE.emails[0]} to clipboard.` }]);
        return;
      }
      pushLines([
        { kind: 'out', text: `primary:   ${PROFILE.emails[0]}` },
        { kind: 'out', text: `alternate: ${PROFILE.emails[1]}` },
        { kind: 'out', text: 'Tip: run "email copy" to copy the primary address.' },
      ]);
      return;
    }

    if (cmd === 'cd') {
      const target = arg === 'home' || arg === '/' ? '/' : `/${arg.replace(/^\//, '')}`;
      const valid = ['/', '/experience', '/work', '/research', '/stack', '/contact'];
      if (valid.includes(target)) {
        navigate(target);
        pushLines([{ kind: 'accent', text: `Navigated to ${target}` }]);
        onClose();
      } else {
        pushLines([{ kind: 'error', text: `Unknown page "${arg}". Valid: home, experience, work, research, stack, contact.` }]);
      }
      return;
    }

    if (cmd === 'open') {
      const match = FLAGSHIP_PROJECTS.find(
        (p) => p.id.toLowerCase() === arg || p.title.toLowerCase().includes(arg)
      );
      if (match) {
        navigate(`/work/${match.id}`);
        onClose();
        return;
      }
      pushLines([{ kind: 'error', text: `Project "${arg}" not found. Run "ls" to list IDs.` }]);
      return;
    }

    if (cmd === 'github') {
      window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer');
      pushLines([{ kind: 'accent', text: 'Opened github.com/devansh-kaila-006' }]);
      return;
    }

    if (cmd === 'linkedin') {
      window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer');
      pushLines([{ kind: 'accent', text: 'Opened linkedin.com/in/devansh-kaila/' }]);
      return;
    }

    pushLines([{ kind: 'error', text: `Command not found: ${cmd}. Type "help" for available commands.` }]);
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive portfolio terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-scrim backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => inputRef.current?.focus()}
            className="relative z-10 w-full max-w-2xl rounded-theme-card border border-line-strong bg-surface-sunk shadow-modal overflow-hidden flex flex-col max-h-[82dvh] sm:max-h-[76dvh]"
          >
            <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-line bg-surface">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-signal" />
                <span className="font-mono text-[12px] text-fg">
                  devansh@bengaluru — portfolio-cli
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="w-7 h-7 rounded-theme-inner hover:bg-tint-md flex items-center justify-center text-fg-muted hover:text-fg transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed space-y-1.5"
            >
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    line.kind === 'cmd'
                      ? 'text-accent mt-2'
                      : line.kind === 'accent'
                      ? 'text-signal'
                      : line.kind === 'error'
                      ? 'text-danger'
                      : 'text-fg-soft'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="shrink-0 flex items-center gap-2 px-4 py-3 border-t border-line bg-surface"
            >
              <span className="font-mono text-[12.5px] text-signal shrink-0">
                <span className="hidden sm:inline">devansh@portfolio:~$</span>
                <span className="sm:hidden">$</span>
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp' && history.length) {
                    e.preventDefault();
                    const nextIdx = Math.min(historyIdx + 1, history.length - 1);
                    setHistoryIdx(nextIdx);
                    setInput(history[nextIdx]);
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextIdx = historyIdx - 1;
                    if (nextIdx < 0) {
                      setHistoryIdx(-1);
                      setInput('');
                    } else {
                      setHistoryIdx(nextIdx);
                      setInput(history[nextIdx]);
                    }
                  }
                }}
                placeholder="type help…"
                spellCheck={false}
                autoComplete="off"
                className="w-full bg-transparent font-mono text-[16px] sm:text-[12.5px] text-fg placeholder:text-fg-dim focus:outline-none"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
