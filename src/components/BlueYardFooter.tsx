import Link from "next/link";
import FragmentLink from "./design/FragmentLink";
import Brand from "./design/Brand";
import Arrow from "./design/Arrow";

export default function BlueYardFooter() {
  return (
    <footer className="site-footer">
      <div className="container ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
        <div className="footer-top flex justify-between items-center pt-[44px] pb-[44px] gap-[20px] min-[641px]:pt-[64px] min-[641px]:pb-[64px] min-[641px]:gap-[initial]">
          <div>
            <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
              GOOD QUESTIONS LEAD DEEPER.
            </span>
            <h2>
              LET’S COMPARE
              <br />
              NOTES<span className="accent text-[var(--crimson)]">.</span>
            </h2>
          </div>
          <Link
            className="footer-contact flex items-center justify-center text-[var(--crimson)] w-[62px] h-[62px] shrink-0 min-[641px]:w-[104px] min-[641px]:h-[104px] min-[641px]:shrink"
            href="/contact"
            aria-label="Get in touch"
          >
            <Arrow diagonal />
          </Link>
        </div>
        <div className="footer-middle grid grid-cols-[1fr_1fr] pt-[34px] pb-[34px] gap-[28px] min-[641px]:grid-cols-[1fr_1.2fr_1fr_1fr] min-[641px]:pt-[48px] min-[641px]:pb-[48px] min-[641px]:gap-[32px]">
          <Link href="/" aria-label="Azrael Security home">
            <Brand />
          </Link>
          <p>
            Independent research.
            <br />
            Operational understanding.
          </p>
          <nav aria-label="Footer navigation">
            <Link href="/research">Research</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="footer-social text-[var(--platinum-muted)] grid gap-[7px] min-[641px]:text-[length:11px]">
            <a
              href="https://github.com/CR1MS0N-Operator"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href="mailto:Darrius.G@proton.me">Email ↗</a>
            <a
              href="https://www.linkedin.com/in/darrius-grate"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom mono flex justify-between pt-[22px] pb-[22px] text-[var(--platinum-dim)] flex-wrap text-[length:6px] gap-[14px] min-[641px]:text-[length:7px] min-[641px]:gap-[20px] min-[641px]:flex-nowrap">
          <span>© {new Date().getFullYear()} AZRAEL SECURITY</span>
          <span>CR1MS0N-OPERATOR / BELOW THE ABSTRACTION</span>
          <FragmentLink href="#top">BACK TO TOP ↑</FragmentLink>
        </div>
      </div>
    </footer>
  );
}
