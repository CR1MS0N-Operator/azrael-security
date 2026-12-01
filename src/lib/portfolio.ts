export const projects = [
  {
    slug: "nightforge",
    name: "NightForge",
    category: "OPERATOR ENVIRONMENT",
    status: "Flagship project",
    description:
      "A reproducible workstation for the agentic era. Red team operations, isolated toolchains, and a 10-layer validation harness.",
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
    name: "Lant3rn",
    category: "IDENTITY & ACCESS",
    status: "Active development",
    description:
      "Make hidden permissions visible. Active Directory auditing with LDAP enumeration and ATT&CK-mapped risk scoring.",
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
      "One control plane for C2 infrastructure. Deploy, manage, and destroy frameworks from a single CLI.",
    tags: ["C2", "Mythic", "Sliver"],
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
