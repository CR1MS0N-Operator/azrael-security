import Link from "next/link";
import type { Metadata } from "next";
import DetailPageLayout from "@/components/DetailPageLayout";

export const metadata: Metadata = {
  title: "StackSmash re-2",
  description:
    "Executive report on tracing a stripped 64-bit ELF validator through static and dynamic analysis.",
};

const writeup = "/research/stacksmash-re-2/writeup";

export default function StackSmashRe2Report() {
  return (
    <DetailPageLayout
      title="StackSmash re-2"
      subtitle="Executive report / Tracing a stripped 64-bit ELF validator"
      breadcrumb={{ label: "Research", href: "/research" }}
    >
      <div className="container max-w-4xl py-12 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
        <p className="mb-10 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Published February 8, 2026 · Linux / x86-64 ELF / Reverse engineering
        </p>
        <section className="mb-12">
          <h2 className="mb-5 font-display text-4xl font-bold uppercase">
            The question
          </h2>
          <p className="leading-relaxed text-[var(--muted)]">
            What input satisfies the validation logic of a stripped 64-bit ELF
            binary? The writeup traces format checks, hex decoding, and a custom
            XOR/OR comparison with static and dynamic analysis, then validates
            the recovered flag. The flag itself stays redacted.
          </p>
        </section>
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          <div className="border border-[var(--line)] bg-[var(--panel)] p-6">
            <span className="font-mono text-xs text-[var(--crimson)]">
              METHOD
            </span>
            <h2 className="my-4 text-xl font-medium">
              Constraints first, then the pipeline.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              Prefix and format constraints shrink the search space before any
              deeper logic is touched: a 25-byte decoded payload means exactly
              50 hex characters inside the flag wrapper.
            </p>
          </div>
          <div className="border border-[var(--line)] bg-[var(--panel)] p-6">
            <span className="font-mono text-xs text-[var(--crimson)]">
              OUTCOME
            </span>
            <h2 className="my-4 text-xl font-medium">
              Validation confirmed, flag redacted.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              The recovered input produces the success message in the writeup.
              The published flag value remains redacted; the analysis record is
              the deliverable.
            </p>
          </div>
        </div>
        <section className="mb-12">
          <h2 className="mb-5 font-display text-4xl font-bold uppercase">
            What the analysis establishes
          </h2>
          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed text-[var(--muted)]">
            <li>
              Static reconnaissance identifies early format constraints before
              any patching or instrumentation.
            </li>
            <li>
              Dynamic tracing connects hex decoding, buffer construction, and a
              custom XOR/OR comparison in place of a library memcmp.
            </li>
            <li>
              Stripping increases effort but does not protect deterministic
              client-side validation.
            </li>
            <li>
              A companion challenge, re-1, remains unfinished investigation
              notes and is not part of the publication catalog.
            </li>
          </ul>
        </section>
        <section className="border-t border-[var(--line)] pt-8">
          <h2 className="mb-4 text-xl font-medium">Follow the evidence</h2>
          <p className="mb-6 text-sm text-[var(--muted)]">
            This is an editorial summary. The full writeup with all evidence
            captures, defensive notes, and techniques is published on this site.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href={writeup}
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              Read the full writeup →
            </Link>
            <Link
              href="/research/stacksmash-re-1/notes"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              re-1 investigation notes →
            </Link>
            <Link
              href="/research"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              All research →
            </Link>
          </div>
        </section>
      </div>
    </DetailPageLayout>
  );
}
