"use client";

import Link from "next/link";
import { useRef } from "react";
import Arrow from "./Arrow";
import BoundaryGraphic from "./BoundaryGraphic";

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  return (
    <section
      className="hero"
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
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-art">
        <BoundaryGraphic />
      </div>
      <div className="container hero-content">
        <div className="eyebrow">
          <span className="status-dot" /> INDEPENDENT OFFENSIVE SECURITY{" "}
          <span className="hero-edition">
            RESEARCH / ENGINEERING / OPERATIONS
          </span>
        </div>
        <h1>
          BELOW THE
          <br />
          ABSTRACTION<span>.</span>
        </h1>
        <div className="hero-bottom">
          <div>
            <p>
              Understand the system.
              <br />
              Challenge the assumptions.
            </p>
            <p className="hero-description">
              Offensive security research and operator-built tools.
              <br className="desktop-break" /> From identity attack paths to the
              boundaries of the kernel.
            </p>
            <div className="button-row">
              <Link href="/research" className="button button-primary">
                Explore the research <Arrow />
              </Link>
              <Link href="/projects" className="text-link">
                Inspect the tools <Arrow diagonal />
              </Link>
            </div>
          </div>
          <span className="hero-coordinate mono">
            CR1MS0N-OPERATOR
            <br />
            <span>PROBE DEEPER. BUILD BETTER.</span>
          </span>
        </div>
      </div>
      <div className="container hero-index">
        <span>
          <span className="index-number">01 —</span> ORIGINAL RESEARCH
        </span>
        <span>
          <span className="index-number">02 —</span> OPEN-SOURCE TOOLING
        </span>
        <a href="#terminal">
          <span className="index-number">03 —</span> INTERACTIVE TERMINAL{" "}
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
