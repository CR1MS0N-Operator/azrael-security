import PageIntro from "@/components/design/PageIntro";
import { ResearchRow } from "@/components/design/PortfolioCards";
import { research } from "@/lib/portfolio";
import Arrow from "@/components/design/Arrow";
import publications from "@/data/research/publications.json";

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
        <div className="library-header mono flex justify-between text-[var(--platinum-dim)] mb-[22px] text-[length:7px] min-[641px]:text-[length:8px]">
          <span>
            SELECTED RESEARCH / {String(research.length).padStart(2, "0")} AREAS
          </span>
          <span>ANALYSIS & TECHNICAL OVERVIEWS</span>
        </div>
        {research.map((item) => (
          <ResearchRow key={item.number} item={item} />
        ))}
      </section>
      <section
        className="container research-publications ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] min-[641px]:pt-[90px]"
        aria-label="Publications"
      >
        <div className="library-header mono flex justify-between text-[var(--platinum-dim)] mb-[22px] text-[length:7px] min-[641px]:text-[length:8px]">
          <span>PUBLICATIONS / {String(publications.publications.length).padStart(2, "0")} WORKS</span>
          <span>RAW SOURCES &amp; REPORTS</span>
        </div>
        {publications.publications.map((pub) => (
          <article
            key={pub.url}
            className="research-row grid items-center py-[26px] px-[0] grid-cols-[auto_minmax(0,1fr)_auto] gap-x-[10px] gap-y-[12px] min-[641px]:py-[35px] min-[1051px]:gap-x-[24px] border-t border-[var(--line)]"
          >
            <span className="research-number mono text-[var(--platinum-dim)] pt-[3px] text-[length:8px] min-[641px]:text-[length:initial]">
              {pub.published_at}
            </span>
            <div>
              <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
                PUBLICATION
              </span>
              <h3 className="mt-[10px] text-[16px] font-medium text-[var(--paper)] min-[641px]:text-[18px]">
                {pub.title}
              </h3>
            </div>
            <span className="flex flex-col items-end gap-[10px] min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-end">
              {pub.summary_url && (
                <a
                  href={pub.summary_url?.replace("https://azraelsecurity.vercel.app", "") ?? "#"}
                  className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[6px] min-[641px]:text-[length:12px] min-[641px]:gap-[12px]"
                >
                  Report <Arrow />
                </a>
              )}
              <a
                href={pub.url?.replace("https://azraelsecurity.vercel.app", "") ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[6px] min-[641px]:text-[length:12px] min-[641px]:gap-[12px]"
              >
                Raw source <Arrow diagonal />
              </a>
            </span>
          </article>
        ))}
        <p className="pt-8 font-mono text-[11px] text-[var(--platinum-dim)]">
          Unfinished investigation notes (StackSmash re-1) are published separately and are not part of the catalog.
        </p>
      </section>
      <aside className="container source-note ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[90px] min-[641px]:pb-[90px]">
        <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
          OPEN BY DESIGN
        </span>
        <h2>
          The evidence belongs
          <br />
          in the open.
        </h2>
        <p>
          Raw research documents, figures, and evidence are published on this
          site under each work. The research repository remains the archival
          source for material not yet migrated.
        </p>
        <a
          href="/research/container-boundaries/paper"
          className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
        >
          Read a raw paper <Arrow />
        </a>
      </aside>
    </>
  );
}
