import PageIntro from "@/components/design/PageIntro";
import { ResearchRow } from "@/components/design/PortfolioCards";
import { research } from "@/lib/portfolio";
import Arrow from "@/components/design/Arrow";

export default function ResearchPage() {
  return (
    <>
      <PageIntro
        number="01"
        label="RESEARCH & ANALYSIS"
        title={
          <>
            ASSUMPTIONS
            <br />
            UNDER PRESSURE
          </>
        }
      >
        A closer look at the systems we trust. Container boundaries, identity
        attack paths, and the mechanics behind offensive security.
      </PageIntro>
      <section
        className="container research-page-list"
        aria-label="Research library"
      >
        <div className="library-header mono">
          <span>
            SELECTED RESEARCH / {String(research.length).padStart(2, "0")} AREAS
          </span>
          <span>ANALYSIS & TECHNICAL OVERVIEWS</span>
        </div>
        {research.map((item) => (
          <ResearchRow key={item.number} item={item} />
        ))}
      </section>
      <aside className="container source-note">
        <span className="eyebrow">OPEN BY DESIGN</span>
        <h2>
          The evidence belongs
          <br />
          in the open.
        </h2>
        <p>
          This site is the editorial layer. Full technical research, source
          material, and supporting evidence live in the research repository.
        </p>
        <a
          href="https://github.com/CR1MS0N-Operator/security-research"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Browse the source research <Arrow diagonal />
        </a>
      </aside>
    </>
  );
}
