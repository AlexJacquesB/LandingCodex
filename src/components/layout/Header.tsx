import { useState, useRef, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "../ui/Brand";
import { navigation, destination } from "../../config/navigation.config";
import { useTheme } from "../../context/theme";
import { useActiveSection } from "../../hooks/useActiveSection";
import type { Section } from "../../types/config.types";
export function Header({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { active, scrolled } = useActiveSection(sections);
  const button = useRef<HTMLButtonElement>(null);
  const target = destination(sections, navigation.target);
  useEffect(() => {
    if (!open) return;
    document.querySelector<HTMLAnchorElement>("#menu-principal a")?.focus();
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function resize() {
      if (window.innerWidth >= 900) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="shell header-inner">
        <Brand href={"#" + sections[0].id} onClick={() => setOpen(false)} />
        <nav
          id="menu-principal"
          aria-label={navigation.menu}
          className={"main-nav " + (open ? "is-open" : "")}
        >
          {sections.map((s) => (
            <a
              key={s.kind}
              href={"#" + s.id}
              aria-current={s.id === active ? "location" : undefined}
              onClick={() => {
                setOpen(false);
                if (open)
                  document.getElementById(s.id)?.focus({ preventScroll: true });
              }}
            >
              {s.label}
            </a>
          ))}
          {target && (
            <a
              className="menu-cta"
              href={target}
              onClick={() => setOpen(false)}
            >
              {navigation.cta}
              <ArrowUpRight size={16} />
            </a>
          )}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="icon-button theme-switch"
            onClick={toggle}
            aria-label={theme === "light" ? navigation.dark : navigation.light}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          {target && (
            <a
              className="btn primary header-cta"
              href={target}
              onClick={() => setOpen(false)}
            >
              {navigation.cta}
              <ArrowUpRight size={17} />
            </a>
          )}
          <button
            ref={button}
            className="icon-button mobile-toggle"
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? navigation.close : navigation.open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
