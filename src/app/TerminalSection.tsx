"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import Terminal from "@/components/Terminal/ClientTerminal";
import { TerminalErrorBoundary } from "@/components/Terminal/TerminalErrorBoundary";

export default function TerminalSection() {
  const [active, setActive] = useState(false);
  const contactLink = useRef<HTMLAnchorElement>(null);
  const leaveTerminal = useCallback(() => contactLink.current?.focus(), []);
  return (
    <section
      id="terminal"
      tabIndex={-1}
      className="terminal-section section container pt-[64px] pb-[64px] min-[641px]:pt-[100px] min-[641px]:pb-[100px] ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]"
      aria-labelledby="terminal-title"
    >
      <div className="section-heading items-end justify-between gap-[32px] block mb-[28px] min-[641px]:flex min-[641px]:mb-[42px]">
        <div>
          <span className="eyebrow font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em]">
            <span className="accent text-[var(--crimson)]">05 /</span> TAKE THE
            HANDS-ON ROUTE
          </span>
          <h2 id="terminal-title">
            Your shell.
            <br />A different perspective
            <span className="accent text-[var(--crimson)]">.</span>
          </h2>
        </div>
        <p className="section-aside text-[length:12px] leading-[1.9] text-[var(--muted)]">
          Explore the same work from the command line.
          <br />
          No installation. No connection to your machine.
        </p>
      </div>
      {active && (
        <p className="mb-4 text-xs text-[var(--muted)]">
          Tab completes commands. Escape returns to site navigation.
        </p>
      )}
      <div className="terminal-frame min-w-[0]">
        {!active && (
          <div className="terminal-toolbar flex items-center justify-between py-[14px] px-[20px] text-[var(--platinum-dim)]">
            <span className="terminal-dots flex gap-[6px]" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>visitor@azrael:~</span>
            <span className="terminal-mode hidden min-[641px]:inline">
              INTERACTIVE PORTFOLIO
            </span>
          </div>
        )}
        {active ? (
          <TerminalErrorBoundary>
            <Terminal autoFocus onEscape={leaveTerminal} />
          </TerminalErrorBoundary>
        ) : (
          <div className="terminal-invitation py-[25px] px-[18px] text-[length:10px] min-[641px]:p-[42px] min-[641px]:text-[length:12px]">
            <p>
              <span className="accent text-[var(--crimson)]">
                visitor@azrael
              </span>{" "}
              <span className="muted text-[var(--muted)]">~ $</span> explore
              <span
                className="terminal-caret text-[var(--crimson)]"
                aria-hidden="true"
              >
                ▌
              </span>
            </p>
            <p className="muted text-[var(--muted)]">
              Research, tools, and the story behind them.
              <br />
              Type help to find your way, or tour for a guided introduction.
            </p>
            <button
              className="button button-outline inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[var(--paper)]"
              onClick={() => setActive(true)}
            >
              Launch interactive terminal <span aria-hidden="true">↵</span>
            </button>
          </div>
        )}
      </div>
      {active && (
        <Link
          ref={contactLink}
          href="/contact"
          className="mt-4 inline-flex min-h-11 items-center gap-3 text-sm text-[var(--paper)]"
        >
          Continue to contact <span aria-hidden="true">→</span>
        </Link>
      )}
      <p className="terminal-note mono flex justify-between text-[var(--platinum-dim)] mt-[15px] flex-col text-[length:7px] gap-[6px] min-[641px]:text-[length:8px] min-[641px]:gap-[15px] min-[641px]:flex-row">
        A SIMULATED SHELL. REAL RESEARCH.{" "}
        <span>TRY: help · projects · about · tour</span>
      </p>
    </section>
  );
}
