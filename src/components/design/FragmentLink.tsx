"use client";

import type { ReactNode } from "react";

interface FragmentLinkProps {
  href: `#${string}`;
  className?: string;
  children: ReactNode;
}

/** Immediate in-page navigation with router-safe history and explicit focus. */
export default function FragmentLink({
  href,
  className,
  children,
}: FragmentLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) return;

        const destination = document.getElementById(href.slice(1));
        if (!destination) return;
        event.preventDefault();

        // Next integrates native history calls with its existing router tree.
        // A native hash jump instead creates a null-state history entry.
        if (window.location.hash !== href) {
          window.history.pushState(null, "", href);
        }
        // Focusing a tall pinned section without this would center the reel.
        destination.focus({ preventScroll: true });
        destination.scrollIntoView({ block: "start", behavior: "instant" });
      }}
    >
      {children}
    </a>
  );
}
