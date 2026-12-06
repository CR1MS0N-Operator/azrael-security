import Link from "next/link";
import { projects, research } from "@/lib/portfolio";
import Arrow from "./Arrow";

interface ProjectCardProps {
  project: (typeof projects)[number];
  index: number;
}

interface ResearchRowProps {
  item: (typeof research)[number];
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const external = project.href.startsWith("https:");
  return (
    <Link
      href={project.href}
      className={`project-card project-${project.slug}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <div
        className="project-visual overflow-hidden relative flex items-center justify-center h-[210px] min-[641px]:h-[245px]"
        aria-hidden="true"
      >
        <span className="visual-coordinate absolute text-[var(--platinum-dim)] tracking-[0.12em] z-[2] top-[20px] left-[22px]">
          AZ / 0{index + 1}
        </span>
        <span className="project-symbol tracking-[-0.12em] text-[var(--platinum)] z-[1]">
          {project.symbol}
        </span>
        <div className="visual-lines absolute" />
        <span className="visual-caption absolute text-[var(--platinum-dim)] tracking-[0.12em] z-[2] bottom-[20px] left-[22px]">
          {project.category}
        </span>
        <span className="visual-cross absolute text-[var(--crimson)] tracking-[0.12em] z-[2] right-[22px] bottom-[15px] text-[length:20px]">
          +
        </span>
      </div>
      <div className="project-info p-[22px] min-[641px]:p-[28px]">
        <div className="card-kicker flex justify-between text-[var(--platinum-muted)] tracking-[0.04em] gap-[10px] flex-row text-[length:7px] min-[641px]:flex-col min-[641px]:text-[length:8px] min-[641px]:gap-[8px] min-[1051px]:gap-[16px] min-[1051px]:flex-row">
          <span>{project.category}</span>
          <span className="project-state inline-flex items-center gap-[6px] whitespace-nowrap text-[length:7px] min-[641px]:text-[length:inherit]">
            <i />
            {project.status}
          </span>
        </div>
        <div className="card-title flex justify-between items-center mt-[16px]">
          <h3 className="glitch-hover">{project.name}</h3>
          <Arrow diagonal />
        </div>
        <p>{project.description}</p>
        <div className="tag-row flex flex-wrap gap-[7px] mt-[22px]">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <span className="card-action flex items-center justify-between text-[length:11px] mt-[28px] pt-[18px]">
          {external ? "View repository" : "Inspect project"} <Arrow />
        </span>
      </div>
    </Link>
  );
}

export function ResearchRow({ item }: ResearchRowProps) {
  const external = item.href.startsWith("https:");
  return (
    <Link
      className="research-row grid items-center py-[35px] px-[0] grid-cols-[20px_1fr_18px] gap-[10px] pt-[26px] pb-[26px] min-[641px]:pt-[35px] min-[641px]:pb-[35px] min-[641px]:grid-cols-[35px_1fr_30px] min-[641px]:gap-[16px] min-[1051px]:grid-cols-[55px_1fr_160px] min-[1051px]:gap-[24px]"
      href={item.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="research-number mono text-[var(--platinum-dim)] pt-[3px] text-[length:8px] min-[641px]:text-[length:initial]">
        {item.number}
      </span>
      <div>
        <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
          {item.category}
        </span>
        <h3 className="glitch-hover">{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <span className="research-action flex gap-[14px] items-center justify-end text-[var(--platinum-muted)] text-[length:0] min-[1051px]:text-[length:10px]">
        {item.type}
        <Arrow diagonal />
      </span>
    </Link>
  );
}
