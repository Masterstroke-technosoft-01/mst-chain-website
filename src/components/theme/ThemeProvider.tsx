"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * The site always opens in dark mode. A visitor can switch to light with the
 * toggle; that choice lasts for the current tab (sessionStorage), so reloads and
 * navigation keep it, but the next visit starts dark again.
 */
const DEFAULT_THEME: Theme = "dark";
const STORAGE_KEY = "mst-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(STORAGE_KEY);
    setThemeState(DEFAULT_THEME);
    document.documentElement.dataset.theme = DEFAULT_THEME;
  }, []);

  const setTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    setThemeState(next);
    window.sessionStorage.setItem(STORAGE_KEY, next);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
