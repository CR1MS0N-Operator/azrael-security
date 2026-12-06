import PageIntro from "@/components/design/PageIntro";
import { ProjectCard } from "@/components/design/PortfolioCards";
import { projects } from "@/lib/portfolio";
import { MitreMatrix } from "@/components/MitreMatrix/MitreMatrix";

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        number="02"
        label="THE TOOLBOX"
        title={
          <>
            BUILT FOR
            <br />
            THE OPERATOR
          </>
        }
      >
        Research becomes useful when you can put it to work. Open-source tools
        and infrastructure, built from the operational problem outward.
      </PageIntro>
      <section
        className="container section project-grid ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px] grid grid-cols-[1fr] gap-[20px] min-[641px]:grid-cols-[1fr_1fr] min-[641px]:gap-[24px]"
        aria-label="All projects"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </section>
      <div className="legacy-content matrix-section text-[var(--paper)]">
        <MitreMatrix />
      </div>
    </>
  );
}
