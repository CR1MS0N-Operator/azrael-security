import DetailPageLayout from "@/components/DetailPageLayout";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";

const repository = "https://github.com/CR1MS0N-Operator/Lant3rn";
const capabilities = [
  {
    title: "Read-only enumeration",
    description:
      "LDAP user, direct/ranged group enumeration, and privileged primary-group RID scoring. No nested-group or cross-domain path resolution.",
  },
  {
    title: "Reviewable signals",
    description:
      "Group-directory-name heuristics and weighted 0–100 risk scores with ATT&CK mappings. Matching fragments can include parent organizational units. Findings are review leads, not proof of effective permissions or exploitable paths.",
  },
  {
    title: "Terminal-first reporting",
    description:
      "CLI JSON and legacy JSON/CSV export keep observations inspectable. The current C build links OpenLDAP and JSON-C.",
  },
  {
    title: "Offline exploration",
    description:
      "Bundled mock fixtures and smoke tests let operators explore the CLI without a directory, credentials, or a network connection.",
  },
];

export default function Lant3rnProjectPage() {
  return (
    <DetailPageLayout
      title="Lant3rn"
      subtitle="Active Directory permission auditing. Read-only, terminal-first, inspectable."
      breadcrumb={{ label: "Projects", href: "/projects" }}
    >
      <div className="container pb-24 space-y-16 ml-[auto] mr-[auto] w-[calc(100%_-_40px)] min-[641px]:w-[calc(100%_-_64px)] min-[1051px]:w-[min(1280px,_calc(100%_-_112px))]">
        <section aria-labelledby="lant3rn-overview">
          <span id="aclguard-overview" aria-hidden="true" />
          <span className="eyebrow accent font-normal block text-[var(--platinum-muted)] leading-[1.8] text-[length:8px] tracking-[0.09em] min-[641px]:text-[length:10px] min-[641px]:tracking-[0.13em] text-[var(--crimson)]">
            IDENTITY & ACCESS / C · OPENLDAP · JSON-C
          </span>
          <h2 id="lant3rn-overview" className="text-3xl mt-6 mb-6">
            Read the findings. Know the boundary.
          </h2>
          <p className="muted leading-relaxed max-w-3xl text-[var(--muted)]">
            Lant3rn is the Active Directory permission auditor: query directory
            users over LDAP, flag high-risk group memberships, and inspect
            ATT&CK-mapped findings. The current C baseline ships as the
            aclguard binary; the planned Go rewrite is not a second working
            binary.
          </p>
        </section>

        <section aria-labelledby="lant3rn-capabilities">
          <span id="aclguard-capabilities" aria-hidden="true" />
          <h2 id="lant3rn-capabilities" className="text-3xl mb-8">
            What ships today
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

        <Callout type="info" title="Planned, not implemented">
          The Go CLI and interactive TUI, raw DACL/ACE parsing, effective-rights
          analysis, permission graphs, transitive paths, and downstream
          integrations remain planned. The current tool does not provide
          automatic remediation or Entra ID support.
        </Callout>

        <section aria-labelledby="lant3rn-start">
          <span id="aclguard-start" aria-hidden="true" />
          <h2 id="lant3rn-start" className="text-3xl mb-6">
            Try the offline fixtures
          </h2>
          <p className="muted leading-relaxed mb-6 text-[var(--muted)]">
            With GCC, Make, OpenLDAP, and JSON-C development headers installed,
            build and run from the repository root so the CLI can find its mock
            data.
          </p>
          <CodeBlock
            code={`git clone https://github.com/CR1MS0N-Operator/Lant3rn.git
cd Lant3rn
make clean && make
./aclguard --mock status
./aclguard --mock alerts --recent --json`}
            language="bash"
            title="No directory or credentials required"
          />
          <p className="muted leading-relaxed mt-6 text-[var(--muted)]">
            Live use requires an authorized, trusted lab or protected network
            and a least-privilege read-only bind account. The current plain-LDAP
            path sends credentials in cleartext; LDAPS/GSSAPI support remains
            planned. Review the repository security policy before connecting.
          </p>
        </section>

        <nav aria-label="Lant3rn sources" className="flex flex-wrap gap-4">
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
            href={`${repository}/blob/main/docs/USAGE.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Usage guide ↗
          </a>
          <a
            className="button button-outline inline-flex items-center justify-between min-h-[48px] font-medium py-[12px] px-[14px] text-[length:10px] gap-[18px] min-[641px]:py-[14px] min-[641px]:px-[18px] min-[641px]:text-[length:11px] min-[641px]:gap-[30px] text-[var(--paper)]"
            href={`${repository}/blob/main/SECURITY.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Security policy ↗
          </a>
        </nav>
      </div>
    </DetailPageLayout>
  );
}
