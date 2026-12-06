"use client";

import Link from "next/link";
import FragmentLink from "@/components/design/FragmentLink";
import { useRef } from "react";
import Arrow from "@/components/design/Arrow";
import InteractiveGlobe from "@/components/design/InteractiveGlobe";
import useSceneMotion from "./useSceneMotion";
import HeroVideo from "./HeroVideo";

interface HeroProps {
  videoEnabled: boolean;
}

export default function Hero({ videoEnabled }: HeroProps) {
  const hero = useRef<HTMLElement>(null);
  const enhanced = useSceneMotion();
  return (
    <div
      className="relative"
      style={enhanced ? { height: "180svh" } : undefined}
    >
      <section
        className="hero relative pt-[32px] min-[641px]:pt-[56px]"
        style={enhanced ? { position: "sticky", top: 88 } : undefined}
        ref={hero}
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          hero.current?.style.setProperty(
            "--pointer-x",
            `${((event.clientX - bounds.left) / bounds.width - 0.5) * 22}px`,
          );
          hero.current?.style.setProperty(
            "--pointer-y",
            `${((event.clientY - bounds.top) / bounds.height - 0.5) * 16}px`,
          );
        }}
        onPointerLeave={() => {
          hero.current?.style.setProperty("--pointer-x", "0px");
          hero.current?.style.setProperty("--pointer-y", "0px");
        }}
      >
        <HeroVideo enabled={videoEnabled} />
        <div className="hero-grid absolute z-[-2]" aria-hidden="true" />
        <div className="hero-art absolute z-[-1] right-[-23%] top-[100px] w-[100vw] min-[641px]:w-[64vw] min-[641px]:top-[25px] min-[641px]:right-[-11%] min-[1051px]:right-[-3%] min-[1051px]:top-[-12px] min-[1051px]:w-[min(56vw,_770px)] min-[1600px]:right-[calc((100%_-_1440px)_/_2)]">
          <InteractiveGlobe variant="hero" />
        </div>
        <div className="container hero-content ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
          <div className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
            <span className="status-dot w-[5px] h-[5px]" /> INDEPENDENT
            OFFENSIVE SECURITY{" "}
            <span className="hero-edition ml-[auto] text-[length:8px] text-[var(--platinum-dim)] hidden min-[1051px]:inline">
              RESEARCH / ENGINEERING / OPERATIONS
            </span>
          </div>
          <h1>
            BELOW THE
            <br />
            ABSTRACTION<span>.</span>
          </h1>
          <div className="hero-bottom flex justify-between items-end pt-[165px] pb-[38px] min-[641px]:pt-[initial] min-[641px]:pb-[64px]">
            <div>
              <p>
                Understand the system.
                <br />
                Challenge the assumptions.
              </p>
              <p className="hero-description text-[var(--platinum-muted)] leading-[1.9] text-[length:11px] max-w-[280px] mt-[14px] min-[641px]:text-[length:12px] min-[641px]:max-w-[initial] min-[641px]:mt-[17px]">
                Offensive security research and operator-built tools.
                <br className="desktop-break hidden min-[641px]:inline" /> From
                identity attack paths to the boundaries of the kernel.
              </p>
              <div className="button-row flex items-center flex-wrap gap-[22px] mt-[24px] min-[641px]:gap-[28px] min-[641px]:mt-[28px]">
                <Link
                  href="/research"
                  className="button button-primary inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[#fff]"
                >
                  Explore the research <Arrow />
                </Link>
                <Link
                  href="/projects"
                  className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
                >
                  Inspect the tools <Arrow diagonal />
                </Link>
              </div>
            </div>
            <span className="hero-coordinate mono text-[var(--platinum-muted)] text-[length:9px] hidden min-[1051px]:inline">
              CR1MS0N-OPERATOR
              <br />
              <span>PROBE DEEPER. BUILD BETTER.</span>
            </span>
          </div>
        </div>
        <div className="container hero-index ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] grid tracking-[0.08em] text-[var(--platinum-muted)] text-[length:8px] grid-cols-[1fr] min-[641px]:grid-cols-[repeat(3,_1fr)] min-[1051px]:text-[length:9px]">
          <span>
            <span className="index-number text-[var(--crimson)] mr-[6px] inline-block min-w-[39px] min-[641px]:min-w-[initial] min-[1051px]:mr-[15px] min-[641px]:inline">
              01 —
            </span>{" "}
            ORIGINAL RESEARCH
          </span>
          <span>
            <span className="index-number text-[var(--crimson)] mr-[6px] inline-block min-w-[39px] min-[641px]:min-w-[initial] min-[1051px]:mr-[15px] min-[641px]:inline">
              02 —
            </span>{" "}
            OPEN-SOURCE TOOLING
          </span>
          <FragmentLink href="#terminal">
            <span className="index-number text-[var(--crimson)] mr-[6px] inline-block min-w-[39px] min-[641px]:min-w-[initial] min-[1051px]:mr-[15px] min-[641px]:inline">
              03 —
            </span>{" "}
            INTERACTIVE TERMINAL <span aria-hidden="true">↓</span>
          </FragmentLink>
        </div>
      </section>
    </div>
  );
}
