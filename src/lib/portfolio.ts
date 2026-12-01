export const projects = [
  {
    slug: "nightforge",
    name: "NightForge",
    category: "OPERATOR ENVIRONMENT",
    status: "Flagship project",
    description:
      "An Omarchy-based operator workstation. Inspectable desktop configuration, rootless Podman toolchains, and the TETHER monitoring harness.",
    tags: ["Go", "Omarchy", "Podman"],
    href: "/projects/nightforge",
    symbol: "N/",
  },
  {
    slug: "v3il",
    name: "V3IL",
    category: "RED TEAM INFRASTRUCTURE",
    status: "Active development",
    description:
      "Infrastructure as code, with OPSEC built in. Multi-node WireGuard mesh, Mythic C2, and automated threat scoring.",
    tags: ["WireGuard", "Mythic C2", "Go"],
    href: "/projects/v3il",
    symbol: "V/",
  },
  {
    slug: "lant3rn",
    name: "ACLGuard",
    category: "IDENTITY & ACCESS",
    status: "C baseline · Go rewrite planned",
    description:
      "Read-only Active Directory auditing. LDAP group-membership signals and ATT&CK-mapped risk scores; the Lantern Go rewrite is planned.",
    tags: ["C", "LDAP", "Active Directory"],
    href: "/projects/aclguard",
    symbol: "L/",
  },
  {
    slug: "c4",
    name: "c4",
    category: "COMMAND & CONTROL",
    status: "Active development",
    description:
      "One interface for Mythic and generic exec providers. Manage an existing Compose installation and inspect its GraphQL API; Mythic destroy is not implemented.",
    tags: ["Go", "Mythic", "Docker Compose"],
    href: "https://github.com/CR1MS0N-Operator/c4",
    symbol: "C/",
  },
];

export const research = [
  {
    title: "Container boundaries are only as strong as their assumptions.",
    category: "CONTAINER SECURITY",
    label: "Container Boundary Research",
    description:
      "Tracing OCI hook isolation failures through the NVIDIA Container Toolkit vulnerability chain: CVE-2024-0132, CVE-2025-23359, and CVE-2025-23266.",
    href: "https://github.com/CR1MS0N-Operator/security-research",
    type: "Source research ↗",
    number: "01",
  },
  {
    title: "Follow the permissions. Find the attack path.",
    category: "IDENTITY SECURITY",
    label: "Active Directory Attack Paths",
    description:
      "Privilege escalation, permission misconfigurations, and the defensive controls that break the chain.",
    href: "/research/ad-attack-paths",
    type: "Read the overview",
    number: "02",
  },
  {
    title: "The architecture behind evasive C2.",
    category: "ADVERSARY SIMULATION",
    label: "Evasive C2 Implants",
    description:
      "Command and control design, implant development, and telemetry-aware tradecraft for red team operations.",
    href: "/research/evasive-c2-implants",
    type: "Read the overview",
    number: "03",
  },
  {
    title: "Where abstractions meet the kernel.",
    category: "LOW-LEVEL RESEARCH",
    label: "Kernel Exploitation",
    description:
      "Kernel vulnerability classes, exploitation primitives, and the mitigations that shape the attack surface.",
    href: "/research/kernel-exploitation",
    type: "Read the overview",
    number: "04",
  },
];
