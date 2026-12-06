"use client";

import FragmentLink from "@/components/design/FragmentLink";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import useSceneMotion from "./useSceneMotion";

const layers = [
  {
    name: "Application",
    number: "01",
    detail: "Interfaces hide assumptions. Start at the surface.",
  },
  {
    name: "Network",
    number: "02",
    detail: "Requests cross trust boundaries. Follow the connection.",
  },
  {
    name: "Operating system",
    number: "03",
    detail: "Processes, namespaces, and permissions define the boundary.",
  },
  {
    name: "Kernel",
    number: "04",
    detail: "Inspect the shared foundation beneath the abstractions.",
  },
];

interface LayerFrameProps {
  layer: (typeof layers)[number];
  index: number;
  progress: MotionValue<number>;
}

function LayerFrame({ layer, index, progress }: LayerFrameProps) {
  const start = index / 4;
  const end = (index + 1) / 4;
  const scale = useTransform(
    progress,
    [start, end],
    [0.65, index === 3 ? 1 : 3],
  );
  const opacity = useTransform(
    progress,
    index === 0
      ? [0, end - 0.08, end]
      : index === 3
        ? [start - 0.08, start, 1]
        : [start - 0.08, start, end - 0.08, end],
    index === 0 ? [1, 1, 0] : index === 3 ? [0, 1, 1] : [0, 1, 1, 0],
  );
  return (
    <motion.div
      style={{ scale, opacity }}
      className="absolute flex h-[min(48svh,430px)] w-[min(68vw,760px)] flex-col items-center justify-center border border-brand-crimson-500/50 bg-[#100b10] p-10 text-center shadow-[0_0_100px_#f0355310]"
    >
      <div className="absolute inset-4 border border-brand-purple-500/15" />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--crimson)]">
        Layer {layer.number}
      </span>
      <h3 className="my-6 font-display text-[clamp(48px,7vw,100px)] font-bold uppercase leading-none">
        {layer.name}
      </h3>
      <p className="max-w-xs text-xs text-[var(--muted)]">{layer.detail}</p>
    </motion.div>
  );
}

export default function LayerDive() {
  const section = useRef<HTMLElement>(null);
  const enhanced = useSceneMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start 88px", "end end"],
  });
  return (
    <section
      ref={section}
      id="below-the-abstraction"
      aria-labelledby="dive-title"
      className="relative border-y border-[var(--line)] bg-[#0c0b0e]"
      style={enhanced ? { height: "320svh" } : undefined}
    >
      <div
        className={
          enhanced
            ? "sticky top-[88px] flex h-[calc(100svh-88px)] flex-col justify-between overflow-hidden py-10"
            : "container py-16 md:py-24 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
        }
      >
        <div
          className={
            enhanced
              ? "container relative z-10 flex items-start justify-between ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
              : "mb-10"
          }
        >
          <div>
            <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
              <span className="accent text-[var(--crimson)]">01 /</span> BELOW
              THE ABSTRACTION
            </span>
            <h2
              id="dive-title"
              className="mt-3 font-display text-4xl font-bold uppercase sm:text-5xl"
            >
              The surface is only the start.
            </h2>
          </div>
          {enhanced && (
            <FragmentLink
              href="#selected-work"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              Skip to projects ↓
            </FragmentLink>
          )}
        </div>
        {enhanced ? (
          <>
            <ol className="sr-only">
              {layers.map((layer) => (
                <li key={layer.number}>
                  {layer.name}: {layer.detail}
                </li>
              ))}
            </ol>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {layers.map((layer, index) => (
                <LayerFrame
                  key={layer.number}
                  layer={layer}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </div>
            <div className="container relative z-10 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
              <span>Application → Network → OS → Kernel</span>
              <span>Keep scrolling ↓</span>
            </div>
          </>
        ) : (
          <ol className="grid gap-4 sm:grid-cols-2">
            {layers.map((layer) => (
              <li
                key={layer.number}
                className="border border-[var(--line)] bg-[var(--panel)] p-6"
              >
                <span className="font-mono text-xs text-[var(--crimson)]">
                  LAYER {layer.number}
                </span>
                <h3 className="my-3 font-display text-3xl font-bold uppercase">
                  {layer.name}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  {layer.detail}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
