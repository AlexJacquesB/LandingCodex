import { useEffect, useState, type ReactNode } from "react";
import { site } from "../config/site.config";
import { systemTheme, storedTheme, themeKey, ThemeContext } from "./theme";
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [manual, setManual] = useState(() => storedTheme(themeKey));
  const [system, setSystem] = useState(() => systemTheme(site.defaultTheme));
  const theme = manual ?? system;
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    if (manual || !window.matchMedia) return;
    const queries = ["dark", "light"].map((value) =>
      window.matchMedia("(prefers-color-scheme: " + value + ")"),
    );
    const update = () => setSystem(systemTheme(site.defaultTheme));
    update();
    queries.forEach((q) => q.addEventListener("change", update));
    return () =>
      queries.forEach((q) => q.removeEventListener("change", update));
  }, [manual]);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setManual(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      /* La elección sigue activa durante esta visita. */
    }
  }
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
