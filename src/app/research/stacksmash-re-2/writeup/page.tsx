import { readFileSync } from "fs";
import path from "path";
import type { Metadata } from "next";
import DetailPageLayout from "@/components/DetailPageLayout";
import ResearchMarkdown from "@/components/ResearchMarkdown";

export const metadata: Metadata = {
  title: "StackSmash re-2 — Full Writeup",
  description:
    "Raw reverse-engineering writeup: tracing a stripped 64-bit ELF validator through static and dynamic analysis.",
};

export default function StackSmashRe2WriteupPage() {
  const source = readFileSync(
    path.join(process.cwd(), "src/content/research/stacksmash-re-2-writeup.md"),
    "utf8"
  );
  return (
    <DetailPageLayout
      title="StackSmash re-2"
      subtitle="Raw writeup / Tracing a stripped 64-bit ELF validator"
      breadcrumb={{ label: "Research", href: "/research" }}
    >
      <div className="container max-w-4xl ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pb-24 pt-8">
        <p className="mb-10 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Published February 8, 2026 · Full writeup with evidence captures
        </p>
        <ResearchMarkdown source={source} />
      </div>
    </DetailPageLayout>
  );
}
