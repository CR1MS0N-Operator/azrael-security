import Link from "next/link";
import Brand from "./design/Brand";
import Arrow from "./design/Arrow";

export default function BlueYardFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <span className="eyebrow">GOOD QUESTIONS LEAD DEEPER.</span>
            <h2>
              LET’S COMPARE
              <br />
              NOTES<span className="accent">.</span>
            </h2>
          </div>
          <Link
            className="footer-contact"
            href="/contact"
            aria-label="Get in touch"
          >
            <Arrow diagonal />
          </Link>
        </div>
        <div className="footer-middle">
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
          <div className="footer-social">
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
        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} AZRAEL SECURITY</span>
          <span>CR1MS0N-OPERATOR / BELOW THE ABSTRACTION</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
