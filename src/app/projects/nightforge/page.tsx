import DetailPageLayout from "@/components/DetailPageLayout";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";

const repository = "https://github.com/CR1MS0N-Operator/nightforge";
const capabilities = [
  {
    title: "Inspectable desktop",
    description:
      "Version-controlled desktop and terminal configuration, package manifests, and deployment profiles. Hyprland / Omarchy configuration and Niri experiments are available to inspect before deployment.",
  },
  {
    title: "Toolchains with boundaries",
    description:
      "Rootless Podman profiles for general tooling, web testing, reverse engineering, and Active Directory work. Explicit mounts and image export/import support isolated and offline workflows.",
  },
  {
    title: "TETHER monitoring",
    description:
      "A Go-backed dashboard for health, services, pipeline state, notifications, and usage. Harness scripts cover failure mining, proposals, gates, and snapshots.",
  },
  {
    title: "Optional host metrics",
    description:
      "Prometheus, Grafana, and node-exporter provide an optional host-metrics substrate. Operators configure and start this stack separately; it is not provisioned by building the dashboard.",
  },
];

export default function NightForgeProjectPage() {
  return (
    <DetailPageLayout
      title="NightForge"
      subtitle="The operator workstation. Security tooling and AI agents, in one reproducible environment."
      breadcrumb={{ label: "Projects", href: "/projects" }}
    >
      <div className="container pb-24 space-y-16 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
        <section aria-labelledby="nightforge-overview">
          <span className="eyebrow accent font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em] text-[var(--crimson)]">
            OPERATOR ENVIRONMENT / OMARCHY · PODMAN · GO · CUE
          </span>
          <h2 id="nightforge-overview" className="text-3xl mt-6 mb-6">
            An environment you can inspect.
          </h2>
          <p className="muted leading-relaxed max-w-3xl text-[var(--muted)]">
            NightForge brings an Omarchy-based Arch Linux workstation, rootless
            security toolchains, and the TETHER monitoring harness together. It
            is a single-operator configuration repository, not a standalone
            Linux distribution or a claim of autonomous remediation.
          </p>
        </section>

        <section aria-labelledby="nightforge-capabilities">
          <h2 id="nightforge-capabilities" className="text-3xl mb-8">
            What the repository provides
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((capability, index) => (
              <div
                key={capability.title}
                className="border border-gray-700 rounded-lg p-6"
              >
                <span className="eyebrow accent font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em] text-[var(--crimson)]">0{index + 1} /</span>
                <h3 className="text-xl mt-4 mb-3">{capability.title}</h3>
                <p className="muted leading-relaxed text-[var(--muted)]">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Callout type="info" title="Implementation and design are distinct">
          The broader self-improving harness architecture remains a mix of
          implementation and design. Trace/LLM observability runs outside this
          repository; the retired duplicate Langfuse and OTel services are not
          part of the current stack.
        </Callout>

        <section aria-labelledby="nightforge-start">
          <h2 id="nightforge-start" className="text-3xl mb-6">
            Inspect before applying
          </h2>
          <p className="muted leading-relaxed mb-6 text-[var(--muted)]">
            Review the installation guide, deployment profiles, and manifests
            before making host changes. This command previews packages only; the
            installer does not deploy dotfiles itself.
          </p>
          <CodeBlock
            code={`git clone https://github.com/CR1MS0N-Operator/nightforge.git
cd nightforge
./install.sh --profile solo-operator --dry-run`}
            language="bash"
            title="Preview the workstation plan"
          />
          <h3 className="text-xl mt-8 mb-4">
            Build the TETHER dashboard separately
          </h3>
          <CodeBlock
            code={`go build ./cmd/harnessd/
./harnessd`}
            language="bash"
            title="Use the Go toolchain required by go.mod"
          />
          <p className="muted leading-relaxed mt-4 text-[var(--muted)]">
            Open the address printed at startup. Host telemetry depends on
            workstation services and local data; a build alone does not
            provision them.
          </p>
        </section>

        <nav aria-label="NightForge sources" className="flex flex-wrap gap-4">
          <a
            className="button button-primary inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[#fff]"
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Repository ↗
          </a>
          <a
            className="button button-outline inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[var(--paper)]"
            href={`${repository}/blob/main/docs/INSTALL.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Installation guide ↗
          </a>
          <a
            className="button button-outline inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[var(--paper)]"
            href={`${repository}/issues`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Report Issues ↗
          </a>
        </nav>
      </div>
    </DetailPageLayout>
  );
}
