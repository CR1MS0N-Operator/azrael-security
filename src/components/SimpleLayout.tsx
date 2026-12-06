"use client";

import { ReactNode } from "react";
import FragmentLink from "./design/FragmentLink";
import { MotionConfig } from "framer-motion";
import SophisticatedNavigation from "./SophisticatedNavigation";
import RouteTransition from "./design/RouteTransition";
import BlueYardFooter from "./BlueYardFooter";

interface SimpleLayoutProps {
  children: ReactNode;
}

export default function SimpleLayout({ children }: SimpleLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" tabIndex={-1} className="site-shell overflow-clip">
        <FragmentLink
          href="#main-content"
          className="skip-link fixed z-[200] top-[8px] left-[12px] py-[12px] px-[20px] text-[white]"
        >
          Skip to main content
        </FragmentLink>
        <RouteTransition />
        <SophisticatedNavigation />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <BlueYardFooter />
      </div>
    </MotionConfig>
  );
}
