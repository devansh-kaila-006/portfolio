import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_THEME, getThemeMeta, isValidTheme, type ThemeId } from '../data/themes';

const STORAGE_KEY = 'devansh-portfolio-theme-v2';
let newsreaderLoaded = false;

function ensurePaperFontLoaded(next: ThemeId) {
  if (next === 'paper' && !newsreaderLoaded) {
    newsreaderLoaded = true;
    import('@fontsource-variable/newsreader').catch(() => {
      newsreaderLoaded = false;
    });
  }
}

function readInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get('theme')?.toLowerCase();
  if (isValidTheme(queryTheme)) return queryTheme;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch {
    // Ignore storage access restrictions
  }

  return DEFAULT_THEME;
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(readInitialTheme);

  const applyTheme = useCallback((next: ThemeId) => {
    const meta = getThemeMeta(next);
    ensurePaperFontLoaded(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle('dark', meta.mode === 'dark');
    document.documentElement.style.colorScheme = meta.mode;

    const themeColorTag = document.querySelector('meta[name="theme-color"]');
    if (themeColorTag) {
      themeColorTag.setAttribute('content', meta.metaColor);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
  }, []);

  return { theme, setTheme };
}
