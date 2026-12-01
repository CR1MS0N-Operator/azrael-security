import { readFileSync } from "fs";
import path from "path";
import type { Metadata } from "next";
import DetailPageLayout from "@/components/DetailPageLayout";
import ResearchMarkdown from "@/components/ResearchMarkdown";

export const metadata: Metadata = {
  title: "Below the Abstraction — Full Paper",
  description:
    "Raw research paper: hook isolation failures in the NVIDIA Container Toolkit (CVE-2024-0132, CVE-2025-23359, CVE-2025-23266) under rootless Podman.",
};

export default function ContainerBoundariesPaperPage() {
  const source = readFileSync(
    path.join(process.cwd(), "src/content/research/container-boundaries-paper.md"),
    "utf8"
  );
  return (
    <DetailPageLayout
      title="Below the Abstraction"
      subtitle="Raw research paper / Hook isolation failures in the NVIDIA Container Toolkit"
      breadcrumb={{ label: "Research", href: "/research" }}
    >
      <div className="container max-w-4xl ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pb-24 pt-8">
        <p className="mb-10 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Whitepaper 1 · Published April 12, 2026 · Full text with figures
        </p>
        <ResearchMarkdown source={source} />
      </div>
    </DetailPageLayout>
  );
}
