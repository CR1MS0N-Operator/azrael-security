import Link from "next/link";
import Hero from "@/components/design/Hero";
import Arrow from "@/components/design/Arrow";
import { ProjectCard, ResearchRow } from "@/components/design/PortfolioCards";
import { projects, research } from "@/lib/portfolio";
import TerminalSection from "@/components/design/TerminalSection";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section container" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="accent">01 /</span> BUILT, NOT JUST DOCUMENTED
            </span>
            <h2 id="work-title">
              Tools for the
              <br />
              work that matters<span className="accent">.</span>
            </h2>
          </div>
          <Link href="/projects" className="text-link">
            All projects <Arrow diagonal />
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 2).map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
      <section className="research-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="accent">02 /</span> QUESTION THE BOUNDARY
              </span>
              <h2>
                Research with
                <br />
                operational context<span className="accent">.</span>
              </h2>
            </div>
            <div className="section-aside">
              <p>
                Selected analysis from below the surface.
                <br />
                Raw evidence stays open on GitHub.
              </p>
              <Link href="/research" className="text-link">
                All research <Arrow diagonal />
              </Link>
            </div>
          </div>
          <div className="research-list">
            {research.slice(0, 3).map((item) => (
              <ResearchRow key={item.number} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="container philosophy">
        <span className="eyebrow">
          <span className="accent">03 /</span> THE OPERATING PRINCIPLE
        </span>
        <div>
          <h2>
            Security isn’t a layer.
            <br />
            It’s an understanding
            <br />
            of what’s <em>underneath.</em>
          </h2>
          <div className="philosophy-bottom">
            <p>
              I’m Darrius Grate — CR1MS0N-Operator. I build tools to test
              assumptions, trace attack paths, and turn research into
              capabilities defenders can use.
            </p>
            <Link href="/about" className="text-link">
              Behind the work <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
      <TerminalSection />
    </>
  );
}
