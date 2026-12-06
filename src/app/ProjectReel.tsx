"use client";

import Link from "next/link";
import FragmentLink from "@/components/design/FragmentLink";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ProjectCard } from "@/components/design/PortfolioCards";
import Arrow from "@/components/design/Arrow";
import { projects } from "@/lib/portfolio";
import useSceneMotion from "./useSceneMotion";

const selectedProjects = ["nightforge", "c4", "lant3rn"].map((slug) =>
  projects.find((project) => project.slug === slug)!,
);

export default function ProjectReel() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const enhanced = useSceneMotion();
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start 88px", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  useEffect(() => {
    const measure = () => {
      if (!track.current || !viewport.current) return;
      setTravel(
        Math.max(0, track.current.scrollWidth - viewport.current.clientWidth),
      );
    };
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    if (track.current) observer.observe(track.current);
    measure();
    return () => observer.disconnect();
  }, [enhanced]);

  // Tabbing to a card must reveal it, even when the reel is mid-scroll.
  const revealCard = (index: number) => {
    if (!enhanced || !section.current || !track.current || !travel) return;
    const card = track.current.children[index] as HTMLElement;
    const offset =
      card.getBoundingClientRect().left -
      track.current.getBoundingClientRect().left;
    const progress = Math.min(1, offset / travel);
    const start =
      window.scrollY + section.current.getBoundingClientRect().top - 88;
    const distance = section.current.offsetHeight - window.innerHeight + 88;
    window.scrollTo({ top: start + distance * progress, behavior: "instant" });
  };

  return (
    <section
      ref={section}
      id="selected-work"
      tabIndex={-1}
      aria-labelledby="work-title"
      className="relative border-t border-[var(--line)]"
      style={enhanced ? { height: "340svh" } : undefined}
    >
      <div
        className={
          enhanced
            ? "sticky top-[88px] flex h-[calc(100svh-88px)] flex-col justify-center overflow-clip py-6 [&_.section-heading]:mb-5 [&_.section-heading_h2]:text-[32px]"
            : "container section ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px]"
        }
      >
        <div
          className={
            enhanced
              ? "container ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
              : ""
          }
        >
          <div className="section-heading items-end justify-between gap-[32px] block mb-[28px] min-[641px]:flex min-[641px]:mb-[42px]">
            <div>
              <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
                <span className="accent text-[var(--crimson)]">02 /</span>{" "}
                BUILT, NOT JUST DOCUMENTED
              </span>
              <h2 id="work-title">
                Tools for the
                <br />
                work that matters
                <span className="accent text-[var(--crimson)]">.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              All projects <Arrow diagonal />
            </Link>
          </div>
          {enhanced && (
            <div className="mb-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[var(--muted)]">
              <span>Scroll to inspect the toolset →</span>
              <FragmentLink
                href="#research"
                className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
              >
                Skip to research ↓
              </FragmentLink>
            </div>
          )}
        </div>
        <div
          ref={viewport}
          className={
            enhanced
              ? "container overflow-clip ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
              : ""
          }
        >
          <motion.div
            ref={track}
            style={{ x: enhanced ? x : 0 }}
            className={
              enhanced ? "flex w-max gap-6" : "grid gap-6 md:grid-cols-2"
            }
          >
            {selectedProjects.map((project, index) => (
              <div
                key={project.slug}
                onFocusCapture={(event) => {
                  // Do not move links between a pointer press and its click.
                  if (event.target.matches(":focus-visible")) revealCard(index);
                }}
                className={
                  enhanced
                    ? "w-[min(52vw,660px)] shrink-0 [&_.project-visual]:h-[18svh] [&_.project-info]:p-5 [&_.card-action]:mt-4 [&_.tag-row]:mt-3"
                    : "min-w-0"
                }
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </motion.div>
        </div>
        {enhanced && (
          <div
            className="container mt-6 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
            aria-hidden="true"
          >
            <div className="h-px bg-[var(--line)]">
              <motion.div
                className="h-px origin-left bg-[var(--crimson)]"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
