import { readFileSync } from "fs";
import path from "path";
import type { Metadata } from "next";
import DetailPageLayout from "@/components/DetailPageLayout";
import ResearchMarkdown from "@/components/ResearchMarkdown";

export const metadata: Metadata = {
  title: "StackSmash re-1 — Investigation Notes",
  description:
    "Unfinished investigation notes for the StackSmash re-1 reverse-engineering challenge.",
};

export default function StackSmashRe1NotesPage() {
  const source = readFileSync(
    path.join(process.cwd(), "src/content/research/stacksmash-re-1-notes.md"),
    "utf8"
  );
  return (
    <DetailPageLayout
      title="StackSmash re-1"
      subtitle="Investigation notes / Unfinished — not a completed publication"
      breadcrumb={{ label: "Research", href: "/research" }}
    >
      <div className="container max-w-4xl ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))] pb-24 pt-8">
        <p className="mb-10 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Work in progress · Early reconnaissance notes only
        </p>
        <ResearchMarkdown source={source} />
      </div>
    </DetailPageLayout>
  );
}
