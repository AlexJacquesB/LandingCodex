import { useEffect, useState } from "react";
import type { Section } from "../types/config.types";
export function useActiveSection(sections: Section[]) {
  const [active, setActive] = useState(sections[0].id);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const offset =
        (document.querySelector("header")?.getBoundingClientRect().height ??
          72) + 20;
      let current = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= offset)
          current = section.id;
      }
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      )
        current = sections[sections.length - 1].id;
      setActive(current);
      setScrolled(window.scrollY > 8);
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);
  return { active, scrolled };
}
