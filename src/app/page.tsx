import Link from "next/link";
import Hero from "./Hero";
import Arrow from "@/components/design/Arrow";
import { ResearchRow } from "@/components/design/PortfolioCards";
import { research } from "@/lib/portfolio";
import TerminalSection from "./TerminalSection";
import ProjectReel from "./ProjectReel";
import LayerDive from "./LayerDive";
import CinematicIntro from "./CinematicIntro";
import CertificateCards from "./CertificateCards";

export default function Home() {
  return (
    <>
      <CinematicIntro />
      <Hero />
      <LayerDive />
      <ProjectReel />
      <section id="research" tabIndex={-1} className="research-section">
        <div className="container section ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px]">
          <div className="section-heading items-end justify-between gap-[32px] block mb-[28px] min-[641px]:flex min-[641px]:mb-[42px]">
            <div>
              <span className="eyebrow font-normal block text-[#b2adb3] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
                <span className="accent text-[var(--crimson)]">03 /</span>{" "}
                QUESTION THE BOUNDARY
              </span>
              <h2>
                Research with
                <br />
                operational context
                <span className="accent text-[var(--crimson)]">.</span>
              </h2>
            </div>
            <div className="section-aside text-[length:12px] leading-[1.9] text-[var(--muted)]">
              <p>
                Selected analysis from below the surface.
                <br />
                Raw evidence stays open on GitHub.
              </p>
              <Link
                href="/research"
                className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
              >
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
      <CertificateCards />
      <TerminalSection />
    </>
  );
}
