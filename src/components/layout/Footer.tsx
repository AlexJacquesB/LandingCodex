import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "../ui/Brand";
import { site } from "../../config/site.config";
import { footer } from "../../content/footer";
import { social } from "../../config/social.config";
import { webLink } from "../../utils/links";
import type { Section } from "../../types/config.types";
export function Footer({ sections }: { sections: Section[] }) {
  const start = "#" + sections[0].id;
  return (
    <footer>
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand href={start} />
            <p>{footer.description}</p>
          </div>
          <nav aria-label="Navegación del pie">
            {sections.map((s) => (
              <a href={"#" + s.id} key={s.id}>
                {s.label}
              </a>
            ))}
          </nav>
          <div className="socials">
            {[...social, ...footer.legal]
              .filter((s) => webLink(s.url))
              .map((s) => (
                <a href={webLink(s.url)} key={s.label}>
                  {s.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
          </div>
        </div>
        <div className="footer-bottom">
          <small>
            © {new Date().getFullYear()} {site.name}
          </small>
          <a href={start}>
            {footer.back}
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
