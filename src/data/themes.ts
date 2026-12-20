export type ThemeId = 'carbon' | 'obsidian' | 'paper' | 'blueprint' | 'phosphor';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  label: string;
  tagline: string;
  mode: 'dark' | 'light';
  metaColor: string;
  swatch: {
    canvas: string;
    surface: string;
    accent: string;
    signal: string;
  };
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'carbon',
    name: 'Carbon Amber',
    label: 'Carbon',
    tagline: 'Warm graphite · dot matrix',
    mode: 'dark',
    metaColor: '#11100e',
    swatch: {
      canvas: '#11100e',
      surface: '#1a1815',
      accent: '#f59e0b',
      signal: '#4ade80',
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    label: 'Obsidian',
    tagline: 'Linear dark · hairline grid',
    mode: 'dark',
    metaColor: '#09090b',
    swatch: {
      canvas: '#09090b',
      surface: '#141418',
      accent: '#38bdf8',
      signal: '#34d399',
    },
  },
  {
    id: 'paper',
    name: 'Paper',
    label: 'Paper',
    tagline: 'Editorial light · serif + ruled',
    mode: 'light',
    metaColor: '#f6f3ed',
    swatch: {
      canvas: '#f6f3ed',
      surface: '#fffdfa',
      accent: '#c2410c',
      signal: '#047857',
    },
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    label: 'Blueprint',
    tagline: 'CAD navy · millimeter grid',
    mode: 'dark',
    metaColor: '#071324',
    swatch: {
      canvas: '#071324',
      surface: '#0d1f3a',
      accent: '#38bdf8',
      signal: '#f59e0b',
    },
  },
  {
    id: 'phosphor',
    name: 'Phosphor',
    label: 'Phosphor',
    tagline: 'CRT terminal · scanlines + mono',
    mode: 'dark',
    metaColor: '#060a08',
    swatch: {
      canvas: '#060a08',
      surface: '#0b1410',
      accent: '#34d399',
      signal: '#fbbf24',
    },
  },
];

export const DEFAULT_THEME: ThemeId = 'carbon';

export function isValidTheme(value: string | null | undefined): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function getThemeMeta(id: ThemeId): ThemeMeta {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
