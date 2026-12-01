import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "StackSmash re-2",
  description:
    "Executive report: tracing a stripped 64-bit ELF validator through static and dynamic analysis.",
};

interface StackSmashLayoutProps {
  children: ReactNode;
}

export default function StackSmashLayout({ children }: StackSmashLayoutProps) {
  return children;
}
