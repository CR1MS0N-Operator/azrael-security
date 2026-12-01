import Link from "next/link";
import { projects, research } from "@/lib/portfolio";
import Arrow from "./Arrow";

export function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const external = project.href.startsWith("https:");
  return (
    <Link
      href={project.href}
      className={`project-card project-${project.slug}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <div className="project-visual" aria-hidden="true">
        <span className="visual-coordinate">AZ / 0{index + 1}</span>
        <span className="project-symbol">{project.symbol}</span>
        <div className="visual-lines" />
        <span className="visual-caption">{project.category}</span>
        <span className="visual-cross">+</span>
      </div>
      <div className="project-info">
        <div className="card-kicker">
          <span>{project.category}</span>
          <span className="project-state">
            <i />
            {project.status}
          </span>
        </div>
        <div className="card-title">
          <h3>{project.name}</h3>
          <Arrow diagonal />
        </div>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <span className="card-action">
          {external ? "View repository" : "Inspect project"} <Arrow />
        </span>
      </div>
    </Link>
  );
}

export function ResearchRow({ item }: { item: (typeof research)[number] }) {
  const external = item.href.startsWith("https:");
  return (
    <Link
      className="research-row"
      href={item.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="research-number mono">{item.number}</span>
      <div>
        <span className="eyebrow">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <span className="research-action">
        {item.type}
        <Arrow diagonal />
      </span>
    </Link>
  );
}
