import Link from "next/link";
import type { Metadata } from "next";
import DetailPageLayout from "@/components/DetailPageLayout";

export const metadata: Metadata = {
  title: "Below the Abstraction",
  description:
    "Executive report on NVIDIA Container Toolkit hook isolation and runtime-specific environment inheritance under rootless Podman.",
};

const paper =
  "https://github.com/CR1MS0N-Operator/security-research/blob/main/research/container-boundaries/README.md";

export default function ContainerBoundariesReport() {
  return (
    <DetailPageLayout
      title="Below the Abstraction"
      subtitle="Executive report / Hook isolation failures in the NVIDIA Container Toolkit"
      breadcrumb={{ label: "Research", href: "/research" }}
    >
      <div className="container max-w-4xl py-12 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
        <p className="mb-10 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Whitepaper 1 · Published April 12, 2026 · Linux / Podman / OCI hooks
        </p>
        <section className="mb-12">
          <h2 className="mb-5 font-display text-4xl font-bold uppercase">
            The question
          </h2>
          <p className="leading-relaxed text-[var(--muted)]">
            How does a rootless runtime isolate a host-side GPU hook from the
            environment inherited by its invoker? The paper follows
            CVE-2024-0132, CVE-2025-23359, and CVE-2025-23266 across the NVIDIA
            container stack, then compares runtime behavior in a controlled lab.
          </p>
        </section>
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          <div className="border border-[var(--line)] bg-[var(--panel)] p-6">
            <span className="font-mono text-xs text-[var(--crimson)]">
              OBSERVED / CRUN
            </span>
            <h2 className="my-4 text-xl font-medium">
              The unsafe environment reached the hook.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              The tested rootless crun path inherited the operator session’s
              environment into hook processes. This lab result concerns that
              inherited environment; it does not establish that arbitrary
              container-controlled input reaches the hook in every deployment.
            </p>
          </div>
          <div className="border border-[var(--line)] bg-[var(--panel)] p-6">
            <span className="font-mono text-xs text-[var(--crimson)]">
              NEGATIVE RESULT / RUNC
            </span>
            <h2 className="my-4 text-xl font-medium">
              Runtime choice changed the result.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              The tested runc path did not inherit that unsafe environment. The
              comparison is scoped to the documented configurations, not a
              universal claim about every deployment.
            </p>
          </div>
        </div>
        <section className="mb-12">
          <h2 className="mb-5 font-display text-4xl font-bold uppercase">
            What defenders should take away
          </h2>
          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed text-[var(--muted)]">
            <li>
              Inspect the actual OCI runtime and hook specification rather than
              treating rootless mode as the entire isolation model.
            </li>
            <li>
              Verify patched behavior in the deployed configuration. The paper
              compares four configurations and records vulnerable, patched, and
              negative results.
            </li>
            <li>
              Use the paper’s defensive guidance for patch verification,
              runtime-specific limitations, and monitoring. Lab findings are not
              a substitute for testing another environment.
            </li>
          </ul>
        </section>
        <section className="border-t border-[var(--line)] pt-8">
          <h2 className="mb-4 text-xl font-medium">Follow the evidence</h2>
          <p className="mb-6 text-sm text-[var(--muted)]">
            This is an editorial summary. The version pins, methodology,
            figures, limitations, and full technical record remain in the source
            repository.
          </p>
          <div className="flex flex-wrap gap-6">
            <a
              href={paper}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              Read the full paper ↗
            </a>
            <a
              href={paper + "#section-7-defensive-guidance"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center whitespace-nowrap text-[length:10px] gap-[10px] min-[641px]:text-[length:12px] min-[641px]:gap-[18px]"
            >
              Defensive guidance ↗
            </a>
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
