'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';
const ThemeContext = createContext<Theme>('light');

function readTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function subscribe(onChange: () => void) {
  window.addEventListener('themechange', onChange);
  return () => window.removeEventListener('themechange', onChange);
}

function toggleTheme() {
  const dark = readTheme() !== 'dark';
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('light', !dark);
  window.dispatchEvent(new Event('themechange'));
  try {
    localStorage.setItem('theme', readTheme());
  } catch {
    // Keep the current tab usable when storage is blocked.
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light' as const);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return { theme: useContext(ThemeContext), toggleTheme };
}
