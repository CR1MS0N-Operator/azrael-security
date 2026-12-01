"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import SophisticatedNavigation from "./SophisticatedNavigation";
import BlueYardFooter from "./BlueYardFooter";

interface SimpleLayoutProps {
  children: ReactNode;
}

export default function SimpleLayout({ children }: SimpleLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="site-shell overflow-clip">
        <a
          href="#main-content"
          className="skip-link fixed z-[200] top-[8px] left-[12px] py-[12px] px-[20px] text-[white]"
        >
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
