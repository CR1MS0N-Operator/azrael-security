"use client";

import { useState } from "react";
import Terminal from "@/components/Terminal/ClientTerminal";
import { TerminalErrorBoundary } from "@/components/Terminal/TerminalErrorBoundary";

export default function TerminalSection() {
  const [active, setActive] = useState(false);
  return (
    <section
      id="terminal"
      className="terminal-section section container"
      aria-labelledby="terminal-title"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            <span className="accent">04 /</span> TAKE THE HANDS-ON ROUTE
          </span>
          <h2 id="terminal-title">
            Your shell.
            <br />A different perspective<span className="accent">.</span>
          </h2>
        </div>
        <p className="section-aside">
          Explore the same work from the command line.
          <br />
          No installation. No connection to your machine.
        </p>
      </div>
      <div className="terminal-frame">
        {!active && (
          <div className="terminal-toolbar">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>visitor@azrael:~</span>
            <span className="terminal-mode">INTERACTIVE PORTFOLIO</span>
          </div>
        )}
        {active ? (
          <TerminalErrorBoundary>
            <Terminal />
          </TerminalErrorBoundary>
        ) : (
          <div className="terminal-invitation">
            <p>
              <span className="accent">visitor@azrael</span>{" "}
              <span className="muted">~ $</span> explore
              <span className="terminal-caret" aria-hidden="true">
                ▌
              </span>
            </p>
            <p className="muted">
              Research, tools, and the story behind them.
              <br />
              Type help to find your way, or tour for a guided introduction.
            </p>
            <button
              className="button button-outline"
              onClick={() => setActive(true)}
            >
              Launch interactive terminal <span aria-hidden="true">↵</span>
            </button>
          </div>
        )}
      </div>
      <p className="terminal-note mono">
        A SIMULATED SHELL. REAL RESEARCH.{" "}
        <span>TRY: help · projects · research · tour</span>
      </p>
    </section>
  );
}
