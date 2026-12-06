"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WingMark from "@/components/design/WingMark";

type Phase = "azrael" | "transition" | "security" | "wings" | "dock";
interface DockTarget {
  x: number;
  y: number;
  scale: number;
}

interface CinematicIntroProps {
  onComplete: () => void;
}

/** The existing sunrise/sunset story, trimmed to five seconds in crimson. */
export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("azrael");
  const [dock, setDock] = useState<DockTarget>({ x: 0, y: 0, scale: 0.2 });
  const finish = useRef<() => void>(() => {});
  const complete = useCallback(() => finish.current(), []);

  useEffect(() => {
    const element = dialog.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || preference.matches) {
      onComplete();
      return;
    }
    try {
      const recent = Number(localStorage.getItem("introLastSeen") || 0);
      if (
        sessionStorage.getItem("hasSeenIntro") === "true" ||
        Date.now() - recent < 300_000
      ) {
        onComplete();
        return;
      }
    } catch {
      /* Storage restrictions must never prevent entering the site. */
    }
    if (window.location.hash) {
      onComplete();
      return;
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousFocus = document.activeElement;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let finished = false;
    const close = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      element.close();
      setActive(false);
      onComplete();
      root.style.overflow = previousOverflow;
      try {
        sessionStorage.setItem("hasSeenIntro", "true");
        localStorage.setItem("introLastSeen", Date.now().toString());
      } catch {
        /* The close and navigation behavior does not depend on storage. */
      }
      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body
      )
        previousFocus.focus({ preventScroll: true });
    };
    finish.current = close;
    element.showModal();
    setActive(true);
    root.style.overflow = "hidden";

    const measureDock = () => {
      const mark = document
        .querySelector("[data-intro-dock] svg")
        ?.getBoundingClientRect();
      if (mark)
        setDock({
          x: mark.left + mark.width / 2 - window.innerWidth / 2,
          y: mark.top + mark.height / 2 - window.innerHeight / 2,
          scale: mark.width / 180,
        });
    };
    measureDock();
    window.addEventListener("resize", measureDock);
    const stages: [Phase, number][] = [
      ["transition", 1700],
      ["security", 2200],
      ["wings", 3500],
      ["dock", 4300],
    ];
    stages.forEach(([next, at]) =>
      timers.push(setTimeout(() => setPhase(next), at)),
    );
    timers.push(setTimeout(close, 5000));
    const onPreference = () => {
      if (preference.matches) close();
    };
    preference.addEventListener("change", onPreference);

    return () => {
      timers.forEach(clearTimeout);
      preference.removeEventListener("change", onPreference);
      window.removeEventListener("resize", measureDock);
      element.close();
      root.style.overflow = previousOverflow;
      finish.current = () => {};
    };
  }, [onComplete]);

  const wings = phase === "wings" || phase === "dock";
  return (
    <dialog
      ref={dialog}
      aria-label="Azrael Security cinematic introduction"
      className="cinematic-intro fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-[var(--paper)]"
      onCancel={(event) => {
        event.preventDefault();
        complete();
      }}
    >
      {active && (
        <>
          <motion.div
            className="absolute inset-0 bg-[#09090b]"
            animate={{ opacity: phase === "dock" ? 0 : 1 }}
            transition={{ duration: 0.65 }}
          />
          <AnimatePresence mode="sync">
            {(phase === "azrael" || phase === "security") && (
              <motion.div
                key={phase}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <video
                  className="h-full w-full object-cover opacity-50"
                  src={
                    phase === "azrael"
                      ? "/videos/sunrise.mp4"
                      : "/videos/sunset.mp4"
                  }
                  autoPlay
                  muted
                  playsInline
                  loop
                  preload="auto"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#300811]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2
                    style={{ fontFamily: "var(--display)" }}
                    className="text-[clamp(84px,18vw,260px)] font-bold tracking-[-0.025em] text-[var(--crimson)]"
                  >
                    {phase === "azrael" ? "AZRAEL" : "SECURITY"}
                  </h2>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {phase === "transition" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="absolute h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,#f0355340,transparent_65%)]"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.6, opacity: [0, 1, 0] }}
                transition={{ duration: 0.5 }}
              />
              {Array.from({ length: 12 }, (_, i) => (
                <motion.span
                  key={i}
                  className="absolute h-1 w-1 rounded-full bg-[var(--crimson)]"
                  initial={{ x: 0, y: 0, opacity: 0 }}
                  animate={{
                    x: Math.cos((i * Math.PI) / 6) * 220,
                    y: Math.sin((i * Math.PI) / 6) * 180,
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 0.5 }}
                />
              ))}
            </div>
          )}
          {!wings && (
            <p className="absolute inset-x-0 bottom-[20%] text-center font-mono text-[10px] uppercase tracking-[0.22em] sm:text-xs">
              Below the abstraction.
            </p>
          )}
          {wings && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-[180px]"
                initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: 1,
                  x: phase === "dock" ? dock.x : 0,
                  y: phase === "dock" ? dock.y : 0,
                  scale: phase === "dock" ? dock.scale : 1,
                }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <WingMark animated />
              </motion.div>
            </div>
          )}
          <button
            type="button"
            autoFocus
            onClick={complete}
            className="absolute bottom-6 right-6 min-h-11 border border-white/30 bg-black/40 px-5 py-3 font-mono text-xs text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson)]"
          >
            Skip intro <span aria-hidden="true">↗</span>
          </button>
        </>
      )}
    </dialog>
  );
}
