export interface PortfolioContent {
  file: string;
  line: number;
  content: string;
  category: 'projects' | 'research' | 'skills' | 'about';
}

export const portfolioContent: PortfolioContent[] = [
  // Projects content
  {
    file: "https://github.com/ForeverLX/veil",
    line: 1,
    content: "Veil \u2014 Three-node WireGuard mesh red team infrastructure. Mythic C2 on declarative NixOS, Alpine redirector, self-hosted service stack.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/veil",
    line: 2,
    content: "Veil \u2014 WireGuard-only C2 access model. nftables rate limiting, Cowrie honeypot, Suricata IDS.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/euphrates",
    line: 1,
    content: "euphrates \u2014 Go-based CVE research pipeline with multi-source feed ingestion and LLM-enriched triage via OpenRouter API.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/euphrates",
    line: 2,
    content: "euphrates \u2014 Behavioral baselining via TLS fingerprinting, header analysis, and CVE-to-surface mapping.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/nightforge",
    line: 1,
    content: "NightForge \u2014 Arch Linux workstation for red team ops. Niri compositor, Quickshell UI, Matugen dynamic theming.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/aclguard",
    line: 1,
    content: "ACLGuard \u2014 C-based AD ACL analyzer identifying DACL misconfigurations and privilege escalation paths.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/azrael-ops-dashboard",
    line: 1,
    content: "azrael-ops-dashboard \u2014 Go dashboard monitoring Veil infrastructure. SSE live updates.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/security-research",
    line: 1,
    content: "security-research \u2014 Container boundary investigation. OCI hook execution in rootless Podman deployments.",
    category: "projects"
  },
  {
    file: "https://github.com/ForeverLX/security-research",
    line: 2,
    content: "Container whitepaper \u2014 Published CVE-2025-23266 analysis. GPU multi-tenant threat model.",
    category: "projects"
  },

  // Research content
  {
    file: "./research/ai-augmented-security.md",
    line: 1,
    content: "Adversarial robustness of AI-augmented security infrastructure \u2014 systematic evaluation of LLM failure modes in operational security.",
    category: "research"
  },
  {
    file: "./research/container-boundary-analysis.md",
    line: 1,
    content: "Container boundary analysis \u2014 namespace privilege boundaries, OCI hook execution, rootless Podman isolation.",
    category: "research"
  },
  {
    file: "./research/red-team-infrastructure-architecture.md",
    line: 1,
    content: "Red team infrastructure architecture \u2014 reproducible C2 deployment, redirector-as-pivot topology.",
    category: "research"
  },
  {
    file: "./research/automated-threat-intelligence.md",
    line: 1,
    content: "Automated threat intelligence \u2014 behavioral baselining, cross-target correlation, CVE-to-surface mapping.",
    category: "research"
  },
  {
    file: "./research/proactive-offensive-security.md",
    line: 1,
    content: "Proactive offensive security philosophy \u2014 operating before adversaries execute, counter-reconnaissance.",
    category: "research"
  },
  {
    file: "./research/azrael-security-q3-2026.md",
    line: 1,
    content: "Azrael Security \u2014 Building towards Q3 2026 launch. Independent researcher until engagement gate.",
    category: "research"
  },

  // Skills content
  {
    file: "./skills/infrastructure.txt",
    line: 1,
    content: "Red team infrastructure \u2014 WireGuard mesh, Mythic C2, Terraform, Ansible",
    category: "skills"
  },
  {
    file: "./skills/ad-attack-paths.txt",
    line: 1,
    content: "Active Directory attack paths \u2014 AS-REP Roasting, Kerberoasting, DCSync, ADCS ESC1",
    category: "skills"
  },
  {
    file: "./skills/vulnerability-research.txt",
    line: 1,
    content: "Vulnerability research \u2014 Container boundary analysis, CVE root cause, OCI hook execution",
    category: "skills"
  },
  {
    file: "./skills/go-development.txt",
    line: 1,
    content: "Go development \u2014 CVE pipelines, monitoring dashboards, automation tooling",
    category: "skills"
  },
  {
    file: "./skills/c-programming.txt",
    line: 1,
    content: "C programming \u2014 System-level tooling, AD ACL analysis, low-level exploitation",
    category: "skills"
  },
  {
    file: "./skills/python-automation.txt",
    line: 1,
    content: "Python automation \u2014 Reconnaissance scripts, vulnerability correlation, report generation",
    category: "skills"
  },
  {
    file: "./skills/linux-systems.txt",
    line: 1,
    content: "Linux systems \u2014 Arch Linux, NixOS, systemd, rootless Podman, nftables",
    category: "skills"
  },
  {
    file: "./skills/mitre-attack.txt",
    line: 1,
    content: "MITRE ATT&CK framework \u2014 Technique mapping, detection considerations, engagement documentation",
    category: "skills"
  },

  // About content
  {
    file: "./about.txt",
    line: 1,
    content: "E-shaped specialization: Red team infrastructure (primary), threat intelligence (secondary), vulnerability research (sustaining)",
    category: "about"
  },
  {
    file: "./about.txt",
    line: 2,
    content: "Proactive philosophy: Operating before adversaries execute. Counter-recon, adversary emulation, behavioral baselining.",
    category: "about"
  },
  {
    file: "./about.txt",
    line: 3,
    content: "Three-node WireGuard mesh (Veil) running live red team infrastructure with Mythic C2",
    category: "about"
  },
  {
    file: "./about.txt",
    line: 4,
    content: "Published container boundary research into OCI hook execution in rootless Podman deployments",
    category: "about"
  },
  {
    file: "./about.txt",
    line: 5,
    content: "Career arc: Physical security \u2192 enterprise support \u2192 apprenticeship \u2192 independent security research",
    category: "about"
  },
  {
    file: "./about.txt",
    line: 6,
    content: "Building Azrael Security for Q3 2026 launch",
    category: "about"
  }
];
