import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Box,
  CodeXml,
  Layers3,
  ScanLine,
  Orbit,
  Plus,
} from "lucide-react";
import { home } from "../../content/home";
import { destination } from "../../config/navigation.config";
import { asset } from "../../utils/links";
import type { SectionProps } from "../../types/config.types";
const icons = [Orbit, Layers3, Box, CodeXml];
export function Hero({ sections, primary }: SectionProps) {
  const first = destination(sections, home.primary.target),
    second = destination(sections, home.secondary.target);
  const Heading = primary ? "h1" : "h2";
  return (
    <>
      <div className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            {home.eyebrow}
          </p>
          <Heading>
            {home.title}
            <br />
            <span>{home.accent}</span>
          </Heading>
          <p className="hero-description">{home.description}</p>
          <div className="buttons">
            {first && (
              <a className="btn primary bg-primary" href={first}>
                {home.primary.label}
                <ArrowUpRight size={19} />
              </a>
            )}
            {second && (
              <a className="btn secondary" href={second}>
                {home.secondary.label}
                <ArrowRight size={18} />
              </a>
            )}
          </div>
        </div>
        <figure className="artwork">
          <img
            {...home.image}
            src={asset(home.image.src)}
            fetchPriority="high"
          />
          <div className="art-top">
            <span>
              <ScanLine size={15} />
              {home.figureLabel}
            </span>
            <Plus size={16} />
          </div>
          <figcaption>
            <span>
              {home.figureIndex}
              <i /> {home.figureTitle}
            </span>
            <Asterisk size={22} strokeWidth={1.4} />
          </figcaption>
        </figure>
      </div>
      <div className="discipline-bar">
        <div className="shell disciplines">
          <p>{home.disciplinesLabel}</p>
          {home.disciplines.map((label, i) => {
            const Icon = icons[i % icons.length];
            return (
              <span key={label}>
                <Icon aria-hidden="true" />
                {label}
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
}
