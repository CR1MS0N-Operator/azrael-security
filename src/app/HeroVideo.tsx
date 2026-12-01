"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface HeroVideoProps {
  enabled: boolean;
}

/** Main's world footage, tinted to sit behind the new crimson boundary art. */
export default function HeroVideo({ enabled }: HeroVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(video);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const update = () => {
      if (!enabled || reduced || paused || !inView || document.hidden || failed) {
        element.pause();
      } else {
        void element.play().catch((error: DOMException) => {
          if (error.name === "NotAllowedError") setPaused(true);
        });
      }
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      element.pause();
    };
  }, [enabled, reduced, paused, inView, failed]);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-3] overflow-hidden">
        <video
          ref={video}
          src={enabled ? "/videos/homepage.mp4" : undefined}
          poster="/images/hero-world-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-[#af1838]/50 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-[#09090b]/20 to-[#09090b]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/30 via-transparent to-[#09090b]" />
      </div>
      {enabled && !reduced && !failed && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play background video" : "Pause background video"}
          title={paused ? "Play background video" : "Pause background video"}
          className="absolute right-5 top-0 z-10 flex size-11 items-center justify-center border border-white/15 bg-[#09090b]/80 text-[var(--paper)] min-[1051px]:right-8"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
            {paused ? <path d="m7 4 14 8-14 8V4Z" /> : <path d="M6 4h4v16H6V4Zm8 0h4v16h-4V4Z" />}
          </svg>
        </button>
      )}
    </>
  );
}
