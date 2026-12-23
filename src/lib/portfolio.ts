export const projects = [
  {
    slug: "nightforge",
    name: "NightForge",
    category: "OPERATOR ENVIRONMENT",
    status: "Flagship project",
    description:
      "An Omarchy-based Arch Linux operator workstation with inspectable desktop configuration, isolated rootless Podman toolchains, read-only host/repo security auditing (auditctl), and local-agent provenance diffing (local-agent-audit).",
    tags: ["Go", "Rust", "Arch Linux", "Omarchy", "Podman"],
    href: "/projects/nightforge",
    symbol: "N/",
  },
  {
    slug: "v3il",
    name: "V3IL",
    category: "RED TEAM INFRASTRUCTURE",
    status: "Active development",
    description:
      "Four-node hub-and-spoke WireGuard mesh across Arch Linux, NixOS, and Alpine Linux with Mythic C2, a disposable Nginx redirector, and Cowrie/Suricata/nftables threat scoring (NightForge Shield).",
    tags: ["WireGuard", "Mythic C2", "Go"],
    href: "/projects/v3il",
    symbol: "V/",
  },
  {
    slug: "lant3rn",
    name: "Lant3rn",
    category: "IDENTITY & ACCESS",
    status: "C baseline · Go rewrite planned",
    description:
      "Read-only Active Directory auditing. LDAP group-membership signals and ATT&CK-mapped risk scores; the Lantern Go rewrite is planned.",
    tags: ["C", "LDAP", "Active Directory"],
    href: "/projects/lant3rn",
    symbol: "L/",
  },
  {
    slug: "c4",
    name: "c4",
    category: "COMMAND & CONTROL",
    status: "Active development",
    description:
      "Go CLI control plane for adversary-emulation C2 infrastructure — native Mythic (Docker Compose lifecycle & Hasura GraphQL API), AdaptixC2, Sliver daemon management, and YAML exec providers.",
    tags: ["Go", "Mythic", "AdaptixC2", "Sliver", "Docker Compose", "GraphQL"],
    href: "https://github.com/CR1MS0N-Operator/c4",
    symbol: "C/",
  },
];

export const research = [
  {
    title: "Container boundaries are only as strong as their assumptions.",
    category: "CONTAINER SECURITY",
    description:
      "Tracing OCI hook isolation failures through the NVIDIA Container Toolkit vulnerability chain: CVE-2024-0132, CVE-2025-23359, and CVE-2025-23266.",
    href: "/research/container-boundaries",
    type: "Read the report",
    number: "01",
  },
  {
    title: "Follow the permissions. Find the attack path.",
    category: "IDENTITY SECURITY",
    description:
      "Privilege escalation, permission misconfigurations, and the defensive controls that break the chain.",
    href: "/research/ad-attack-paths",
    type: "Read the overview",
    number: "02",
  },
  {
    title: "A stripped binary. A traceable explanation.",
    category: "REVERSE ENGINEERING",
    description:
      "Static and dynamic analysis of a stripped 64-bit ELF validator, with validation evidence and defensive notes.",
    href: "/research/stacksmash-re-2",
    type: "Read the overview",
    number: "03",
  },
  {
    title: "Where abstractions meet the kernel.",
    category: "LOW-LEVEL RESEARCH",
    description:
      "Kernel vulnerability classes, exploitation primitives, and the mitigations that shape the attack surface.",
    href: "/research/kernel-exploitation",
    type: "Read the overview",
    number: "04",
  },
];
