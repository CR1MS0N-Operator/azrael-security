"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { certificates } from "@/lib/certificates";

export default function CertificateCarousel() {
  const section = useRef<HTMLDivElement>(null);
  const inView = useInView(section, { amount: 0.3 });
  // Keep server/client markup identical, then follow live preference changes.
  const [reduced, setReduced] = useState(true);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const autoplay =
    reduced === false && inView && !paused && !hovered && !focused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(
      () => setSelected((index) => (index + 1) % certificates.length),
      6000,
    );
    return () => clearInterval(timer);
  }, [autoplay]);

  return (
    <div
      ref={section}
      role="region"
      aria-roledescription="carousel"
      aria-label="Completed credentials"
      className="container pb-16 md:pb-24 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-wider">
        <span className="text-[var(--muted)]">
          Credentials / {String(selected + 1).padStart(2, "0")} of {String(certificates.length).padStart(2, "0")}
        </span>
        <div className="flex gap-3">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-pressed={paused}
              className="min-h-11 border border-[var(--line)] px-4"
            >
              {paused ? "Resume" : "Pause"} slideshow
            </button>
          )}
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={() =>
              setSelected(
                (selected + certificates.length - 1) % certificates.length,
              )
            }
            className="min-h-11 min-w-11 border border-[var(--line)]"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={() => setSelected((selected + 1) % certificates.length)}
            className="min-h-11 min-w-11 border border-[var(--line)]"
          >
            →
          </button>
        </div>
      </div>
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--panel)]">
        <motion.div
          animate={{ x: `-${selected * 100}%` }}
          transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex"
        >
          {certificates.map((certificate, index) => (
            <div
              key={certificate.short}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${certificates.length}: ${certificate.short}`}
              inert={index !== selected}
              aria-hidden={index !== selected}
              className="w-full min-w-full p-5 md:p-8"
            >
              <div className="relative mx-auto h-[280px] max-w-4xl sm:h-[420px]">
                <Image
                  src={certificate.image}
                  alt={`${certificate.title} credential, ${certificate.issuer}`}
                  fill
                  sizes="(min-width: 1024px) 900px, 90vw"
                  className="object-contain"
                />
              </div>
              <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-4">
                <h3 className="text-sm">{certificate.title}</h3>
                <a
                  href={certificate.verification || certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
                >
                  {certificate.verificationNote
                    ? "Issuer verification"
                    : certificate.verification
                    ? "Verify credential"
                    : "View certificate"}{" "}
                  ↗
                </a>
              </div>
              {certificate.verificationNote && (
                <p className="mx-auto mt-4 max-w-4xl text-xs leading-relaxed text-[var(--muted)]">
                  {certificate.verificationNote}{" "}
                  <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    View certificate image ↗
                  </a>
                </p>
              )}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="sr-only" aria-live={autoplay ? "off" : "polite"}>
        {certificates[selected].title}
      </p>
    </div>
  );
}
