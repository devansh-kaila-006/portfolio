import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  Compass,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Palette,
  Search,
  Terminal,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PROFILE, PUBLICATION, SHIPPED_TOOLS } from '../data/profile';
import { THEMES, type ThemeId } from '../data/themes';
import { formatDownloadCount } from '../hooks/useOpenVsxStats';
import type { OpenVsxState } from '../types';

interface CommandPaletteProps {
  open: boolean;
  theme: ThemeId;
  openVsx: OpenVsxState;
  onClose: () => void;
  onSelectTheme: (id: ThemeId) => void;
  onOpenTerminal: () => void;
  onToast: (message: string) => void;
}

interface PaletteItem {
  id: string;
  group: 'Themes' | 'Pages' | 'Flagship Systems' | 'Live Tools' | 'Quick Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: typeof Compass;
  swatchColor?: string;
  action: () => void;
}

export function CommandPalette({
  open,
  theme,
  openVsx,
  onClose,
  onSelectTheme,
  onOpenTerminal,
  onToast,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const items = useMemo<PaletteItem[]>(() => {
    const copy = async (text: string, msg: string) => {
      try {
        await navigator.clipboard.writeText(text);
        onToast(msg);
      } catch {
        onToast('Clipboard unavailable');
      }
      onClose();
    };

    const go = (path: string) => {
      navigate(path);
      onClose();
    };

    const ext = (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer');
      onClose();
    };

    const pages: PaletteItem[] = [
      { id: 'p-home', group: 'Pages', label: 'Overview', hint: '/', keywords: 'home overview hero summary', icon: Compass, action: () => go('/') },
      { id: 'p-exp', group: 'Pages', label: 'Experience, Education & Certs', hint: '/experience', keywords: 'sagepilot neuron amrita datacamp timeline build log', icon: Compass, action: () => go('/experience') },
      { id: 'p-work', group: 'Pages', label: 'Work & Live Tools', hint: '/work', keywords: 'projects flagship systems tools table grid', icon: Compass, action: () => go('/work') },
      { id: 'p-res', group: 'Pages', label: 'IEEE Research & Citations', hint: '/research', keywords: 'paper publication icssas bibtex apa doi', icon: Compass, action: () => go('/research') },
      { id: 'p-stack', group: 'Pages', label: 'Technical Stack', hint: '/stack', keywords: 'skills technologies languages frameworks', icon: Compass, action: () => go('/stack') },
      { id: 'p-contact', group: 'Pages', label: 'Contact & Profiles', hint: '/contact', keywords: 'email reach out hire linkedin github', icon: Compass, action: () => go('/contact') },
    ];

    const themeItems: PaletteItem[] = THEMES.map((t) => ({
      id: `theme-${t.id}`,
      group: 'Themes',
      label: `Theme: ${t.name}`,
      hint: t.id === theme ? 'Active' : t.mode === 'light' ? 'Light' : 'Dark',
      keywords: `theme appearance skin color ${t.id} ${t.tagline}`,
      icon: Palette,
      swatchColor: t.swatch.accent,
      action: () => {
        onSelectTheme(t.id);
        onClose();
      },
    }));

    const projects: PaletteItem[] = FLAGSHIP_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Flagship Systems',
      label: p.title,
      hint: p.primaryMetric.liveKey === 'agentic'
        ? `${formatDownloadCount(openVsx.agentic.downloads)} dl`
        : p.primaryMetric.liveKey === 'standup'
        ? `${formatDownloadCount(openVsx.standup.downloads)} dl`
        : p.primaryMetric.value,
      keywords: `${p.category} ${p.subtitle} ${p.stack.join(' ')}`,
      icon: Box,
      action: () => go(`/work/${p.id}`),
    }));

    const tools: PaletteItem[] = SHIPPED_TOOLS.map((t) => ({
      id: `tool-${t.id}`,
      group: 'Live Tools',
      label: t.title,
      hint: t.badge,
      keywords: `${t.tagline} ${t.description} ${t.stack.join(' ')}`,
      icon: ArrowUpRight,
      action: () => ext(t.liveUrl),
    }));

    const actions: PaletteItem[] = [
      {
        id: 'act-cli',
        group: 'Quick Actions',
        label: 'Open Interactive Terminal',
        hint: '` key',
        keywords: 'cli shell bash terminal commands console',
        icon: Terminal,
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      { id: 'act-email-1', group: 'Quick Actions', label: `Copy ${PROFILE.emails[0]}`, hint: 'Primary', keywords: 'email mail contact primary linkedin', icon: Mail, action: () => copy(PROFILE.emails[0], `Copied ${PROFILE.emails[0]}`) },
      { id: 'act-email-2', group: 'Quick Actions', label: `Copy ${PROFILE.emails[1]}`, hint: 'Alternate', keywords: 'email mail contact academic resume alternate', icon: Mail, action: () => copy(PROFILE.emails[1], `Copied ${PROFILE.emails[1]}`) },
      { id: 'act-bibtex', group: 'Quick Actions', label: 'Copy IEEE BibTeX Citation', hint: 'ICSSAS ’26', keywords: 'citation bibtex ieee paper reference', icon: Copy, action: () => copy(PUBLICATION.bibtex, 'Copied IEEE BibTeX entry') },
      { id: 'act-doi', group: 'Quick Actions', label: `Copy DOI (${PUBLICATION.doi})`, hint: 'IEEE', keywords: 'doi link paper reference 11559418', icon: FileText, action: () => copy(PUBLICATION.doi, 'Copied DOI to clipboard') },
      { id: 'act-gh', group: 'Quick Actions', label: 'Open GitHub Profile', hint: 'External', keywords: 'github code repos devansh-kaila-006', icon: Github, action: () => ext(PROFILE.socials.github) },
      { id: 'act-li', group: 'Quick Actions', label: 'Open LinkedIn Profile', hint: 'External', keywords: 'linkedin profile network', icon: Linkedin, action: () => ext(PROFILE.socials.linkedin) },
    ];

    return [...pages, ...themeItems, ...projects, ...tools, ...actions];
  }, [navigate, onClose, onOpenTerminal, onSelectTheme, onToast, openVsx.agentic.downloads, openVsx.standup.downloads, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<PaletteItem['group'], PaletteItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-idx="${selectedIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  let flatIdx = -1;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[8dvh] sm:pt-[12dvh] px-3 sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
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
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl rounded-theme-card border border-line-strong bg-surface shadow-modal overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
              <Search className="w-4 h-4 text-fg-dim shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, theme, system, or action…"
                className="w-full bg-transparent text-[16px] sm:text-[14px] text-fg placeholder:text-fg-dim focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-line bg-tint-xs font-mono text-[10px] text-fg-dim">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[55dvh] sm:max-h-[58dvh] overflow-y-auto p-2 space-y-2">
              {groups.length === 0 ? (
                <div className="py-10 text-center font-mono text-[12.5px] text-fg-dim">
                  No matches for “{query}”
                </div>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName}>
                    <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim">
                      {groupName}
                    </div>
                    <div className="space-y-0.5">
                      {groupItems.map((item) => {
                        flatIdx += 1;
                        const currentIdx = flatIdx;
                        const active = currentIdx === selectedIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            data-idx={currentIdx}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(currentIdx)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-theme-inner text-left transition-colors cursor-pointer ${
                              active ? 'bg-accent-bg text-fg' : 'text-fg-soft hover:bg-tint-xs'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {item.swatchColor ? (
                                <span
                                  className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                                  style={{ backgroundColor: item.swatchColor }}
                                />
                              ) : (
                                <Icon
                                  className={`w-4 h-4 shrink-0 ${
                                    active ? 'text-accent' : 'text-fg-dim'
                                  }`}
                                />
                              )}
                              <span className="text-[13.5px] truncate">{item.label}</span>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[10.5px] px-1.5 py-0.5 rounded border ${
                                active
                                  ? 'border-accent-border bg-accent-bg text-accent'
                                  : 'border-line bg-tint-xs text-fg-dim'
                              }`}
                            >
                              {item.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-line bg-surface-sunk flex items-center justify-between font-mono text-[10.5px] text-fg-dim">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="hidden sm:inline">{filtered.length} commands</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
