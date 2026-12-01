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
        className="container section project-grid"
        aria-label="All projects"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </section>
      <div className="legacy-content matrix-section">
        <MitreMatrix />
      </div>
    </>
  );
}
