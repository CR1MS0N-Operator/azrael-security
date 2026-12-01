"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import SophisticatedNavigation from "./SophisticatedNavigation";
import BlueYardFooter from "./BlueYardFooter";

export default function SimpleLayout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="site-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SophisticatedNavigation />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <BlueYardFooter />
      </div>
    </MotionConfig>
  );
}
