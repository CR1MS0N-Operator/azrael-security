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
        className="container research-page-list ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] mt-[45px]"
        aria-label="Research library"
      >
        <div className="library-header mono flex justify-between text-[#9a8c9f] mb-[22px] text-[length:7px] min-[641px]:text-[length:8px]">
          <span>
            SELECTED RESEARCH / {String(research.length).padStart(2, "0")} AREAS
          </span>
          <span>ANALYSIS & TECHNICAL OVERVIEWS</span>
        </div>
        {research.map((item) => (
          <ResearchRow key={item.number} item={item} />
        ))}
      </section>
      <aside className="container source-note ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[90px] min-[641px]:pb-[90px]">
        <span className="eyebrow font-normal block text-[#b2adb3] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
          OPEN BY DESIGN
        </span>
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
          className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
        >
          Browse the source research <Arrow diagonal />
        </a>
      </aside>
    </>
  );
}
