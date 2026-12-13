import { useEffect, useMemo } from "react";
import { sections as defaults } from "./config/sections.config";
import { navigation, visibleSections } from "./config/navigation.config";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Portfolio } from "./components/sections/Portfolio";
import { Contact } from "./components/sections/Contact";
import type { Section } from "./types/config.types";
const views = {
  home: Hero,
  about: About,
  portfolio: Portfolio,
  contact: Contact,
};
export function App({ registry = defaults }: { registry?: Section[] }) {
  const sections = useMemo(() => visibleSections(registry), [registry]);
  const heading = sections[0];
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && sections.some((s) => s.id === id))
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [sections]);
  return (
    <div className="bg-background text-foreground">
      <a className="skip-link" href="#contenido">
        {navigation.skip}
      </a>
      <Header sections={sections} />
      <main id="contenido" tabIndex={-1}>
        {sections.map((section) => {
          const View = views[section.kind];
          return (
            <section
              id={section.id}
              aria-label={section.label}
              tabIndex={-1}
              key={section.kind}
            >
              <View
                section={section}
                sections={sections}
                primary={heading === section}
              />
            </section>
          );
        })}
      </main>
      <Footer sections={sections} />
    </div>
  );
}
