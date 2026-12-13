import { Compass, Eye, Sparkles } from "lucide-react";
import { about } from "../../content/about";
import { asset } from "../../utils/links";
import type { SectionProps } from "../../types/config.types";
import { SectionHeading } from "../ui/SectionHeading";
const icons = [Compass, Eye, Sparkles];
export function About({ primary }: SectionProps) {
  return (
    <div className="shell section-space about-grid">
      <img
        className="about-photo"
        {...about.image}
        src={asset(about.image.src)}
        loading="lazy"
      />
      <div>
        <SectionHeading {...about} primary={primary} />
        <p className="lead">{about.description}</p>
        <div className="principles">
          {about.principles.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={p.title}>
                <Icon size={20} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
