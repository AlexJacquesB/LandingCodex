import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { projects, portfolio } from "../../content/projects";
import { asset, webLink } from "../../utils/links";
import { SectionHeading } from "../ui/SectionHeading";
import type { SectionProps, Project } from "../../types/config.types";
function ProjectCard({
  project,
  open,
}: {
  project: Project;
  open: () => void;
}) {
  return (
    <article className="project-card bg-surface border-border">
      <img {...project.image} src={asset(project.image.src)} loading="lazy" />
      <div className="card-copy">
        <span className="category">{project.category}</span>
        <h3>
          <button className="project-name" onClick={open}>
            {project.name}
            <ArrowUpRight size={22} />
          </button>
        </h3>
        <p className="text-muted">{project.description}</p>
      </div>
    </article>
  );
}
function ProjectModal({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    const trigger = document.activeElement;
    el?.showModal();
    el?.querySelector("button")?.focus();
    return () => {
      el?.close();
      if (trigger instanceof HTMLElement)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-name"
      onCancel={close}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls =
          event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
        const first = controls[0];
        const last = controls[controls.length - 1];
        const boundary = event.shiftKey ? first : last;
        if (document.activeElement === boundary) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="modal-content">
        <button
          className="icon-button modal-close"
          aria-label={portfolio.close}
          onClick={close}
        >
          <X />
        </button>
        <img {...project.image} src={asset(project.image.src)} />
        <div className="modal-copy">
          <p className="category">{project.category}</p>
          <h2 id="project-name">{project.name}</h2>
          <p>{project.description}</p>
          {project.tags?.length ? (
            <p className="tag-list">{project.tags.join(" · ")}</p>
          ) : null}
          {webLink(project.url) && (
            <a className="btn secondary" href={webLink(project.url)}>
              {portfolio.visit}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
export function Portfolio({ primary }: SectionProps) {
  const [filter, setFilter] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const categories = [...new Set(projects.map((p) => p.category))];
  const current = filter && categories.includes(filter) ? filter : null;
  return (
    <div className="portfolio-section">
      <div className="shell section-space">
        <SectionHeading {...portfolio} primary={primary} />
        <p className="lead">{portfolio.description}</p>
        <div className="filters" aria-label="Categorías">
          {[null, ...categories].map((cat) => (
            <button
              key={cat ?? ""}
              aria-pressed={cat === current}
              onClick={() => setFilter(cat)}
            >
              {cat ?? portfolio.all}
            </button>
          ))}
        </div>
        {projects.length ? (
          <div className="project-grid">
            {projects
              .filter((p) => !current || p.category === current)
              .map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  open={() => setSelected(project)}
                />
              ))}
          </div>
        ) : (
          <p role="status">{portfolio.empty}</p>
        )}
        {selected && (
          <ProjectModal project={selected} close={() => setSelected(null)} />
        )}
      </div>
    </div>
  );
}
