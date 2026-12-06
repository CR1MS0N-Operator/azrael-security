"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function RouteTransition() {
  const pathname = usePathname();
  const first = useRef(true);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 480);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!active) return null;
  return (
    <div className="route-transition" aria-hidden="true">
      <span />
    </div>
  );
}
