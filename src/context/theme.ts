import { createContext, useContext } from "react";
import type { Theme } from "../types/config.types";
export const themeKey = "studio-theme";
export function systemTheme(fallback: Theme): Theme {
  if (window.matchMedia?.("(prefers-color-scheme: dark)").matches)
    return "dark";
  if (window.matchMedia?.("(prefers-color-scheme: light)").matches)
    return "light";
  return fallback;
}
export function storedTheme(key: string): Theme | undefined {
  try {
    const saved = window.localStorage.getItem(key);
    return saved === "dark" || saved === "light" ? saved : undefined;
  } catch {
    return undefined;
  }
}
export const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
} | null>(null);
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw Error("Falta ThemeProvider.");
  return value;
}
