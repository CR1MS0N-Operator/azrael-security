import Link from "next/link";
import Image from "next/image";
import PageIntro from "@/components/design/PageIntro";
import Arrow from "@/components/design/Arrow";
import CertificateCarousel from "./CertificateCarousel";
import { certificates } from "@/lib/certificates";

const capabilities = [
  {
    number: "01",
    title: "Identity & attack paths",
    description:
      "Active Directory security, permission analysis, and the relationships that turn access into privilege.",
  },
  {
    number: "02",
    title: "Systems & boundaries",
    description:
      "Container isolation, kernel internals, reverse engineering, and low-level vulnerability research.",
  },
  {
    number: "03",
    title: "Adversary simulation",
    description:
      "Red team operations, command and control infrastructure, and telemetry-aware capability development.",
  },
  {
    number: "04",
    title: "Operator engineering",
    description:
      "Reproducible environments, isolated toolchains, and custom tooling in C, Rust, and Go.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        number="03"
        label="BEHIND THE WORK"
        title={
          <>
            BUILD FIRST.
            <br />
            UNDERSTAND DEEPER
          </>
        }
      >
        I’m Darrius Grate — CR1MS0N-Operator. An offensive security researcher
        and tool developer working at the intersection of systems, security, and
        operational engineering.
      </PageIntro>
      <section
        className="container section about-grid ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px] grid items-center gap-[40px] min-[641px]:grid-cols-[0.9fr_1.1fr] min-[641px]:gap-[40px] min-[1051px]:gap-[90px]"
        aria-labelledby="approach-title"
      >
        <div className="profile-frame">
          <Image
            src="/images/LinkedIn_ProfilePhoto.jpg"
            alt="Darrius Grate"
            width={640}
            height={640}
            sizes="(max-width: 640px) 100vw, 40vw"
          />
          <div className="profile-caption mono flex justify-between flex-wrap gap-[8px] py-[15px] px-[18px] text-[length:8px]">
            <span>DARRIUS GRATE</span>
            <span className="accent text-[var(--crimson)]">
              CR1MS0N-OPERATOR
            </span>
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
            THE APPROACH
          </span>
          <h2 id="approach-title">
            Less assumption.
            <br />
            More understanding.
          </h2>
          <p>
            My work starts with a question about how a system actually behaves —
            not how it is supposed to behave. I build the tooling, trace the
            failure, and document what can be reproduced.
          </p>
          <p>
            The goal is not just to identify vulnerabilities. It is to develop
            operational capabilities that help defenders understand their
            adversaries and close the gap before real attacks occur.
          </p>
          <p>
            That build-first approach carries through everything here: original
            research, open-source tools, and the infrastructure that connects
            them.
          </p>
          <Link
            href="/projects"
            className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
          >
            See the work <Arrow diagonal />
          </Link>
        </div>
      </section>
      <section className="research-section">
        <div className="container section ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px]">
          <div className="section-heading items-end justify-between gap-[32px] block mb-[28px] min-[641px]:flex min-[641px]:mb-[42px]">
            <div>
              <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
                FOCUS AREAS
              </span>
              <h2>
                From the kernel
                <br />
                to the operation
                <span className="accent text-[var(--crimson)]">.</span>
              </h2>
            </div>
          </div>
          <div className="capability-grid grid grid-cols-[1fr] gap-[28px] min-[641px]:grid-cols-[1fr_1fr] min-[641px]:gap-[30px] min-[1051px]:grid-cols-[repeat(4,_1fr)]">
            {capabilities.map((item) => (
              <article key={item.number}>
                <span className="mono accent text-[var(--crimson)]">
                  {item.number} /
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="certifications"
        className="container section credentials ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px] grid min-[641px]:grid-cols-[1fr_1.5fr] min-[641px]:gap-[90px]"
        aria-label="Full credentials"
      >
        <div>
          <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
            CONTINUOUS DEVELOPMENT
          </span>
          <h2>
            Practice.
            <br />
            Validate. Repeat.
          </h2>
        </div>
        <div>
          <div className="credential-group pb-[30px] mb-[30px]">
            <h3>Completed credentials</h3>
            {certificates.map((certificate) => (
              <p key={certificate.short}>
                <a href={certificate.verification} target="_blank" rel="noopener noreferrer">
                  {certificate.title} ↗
                </a>
                <span>{certificate.issuer}</span>
                {certificate.verificationNote && (
                  <span>
                    {certificate.verificationNote}{" "}
                    <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      View certificate image ↗
                    </a>
                  </span>
                )}
              </p>
            ))}
          </div>
          <div className="credential-group pb-[30px] mb-[30px]">
            <h3>In progress</h3>
            <p>
              Certified Red Team Analyst <span>CyberWarfare Labs</span>
            </p>
            <p>
              Red Team Operator Specialist <span>Rogue Labs</span>
            </p>
            <p>
              Red Team Infrastructure Developer <span>CyberWarfare Labs</span>
            </p>
          </div>
          <div className="credential-group pb-[30px] mb-[30px]">
            <h3>Outside the research</h3>
            <p>
              Manufacturing Specialist{" "}
              <span>
                TSMC Arizona — semiconductor operations & systems
                troubleshooting
              </span>
            </p>
            <p>
              OWASP Las Vegas Chapter Leader{" "}
              <span>December 2025 – March 2026</span>
            </p>
          </div>
        </div>
      </section>
      <CertificateCarousel />
    </>
  );
}
