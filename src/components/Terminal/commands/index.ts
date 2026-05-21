import { CommandResult } from '../CommandParser';
import { journeyMilestones } from '../data/journeyMilestones';
import { searchPortfolioContent, formatSearchResults } from './searchContent';
import { getAttackSimulation, getAllAttackTechniques } from './attackSim';

// ANSI color codes - Brand: Azrael Security Purple (#8B6FEF)
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  purple: '\x1b[1;35m',
  green: '\x1b[1;32m',
  yellow: '\x1b[1;33m',
  white: '\x1b[1;37m',
  magenta: '\x1b[1;35m',
  cyan: '\x1b[1;36m',
  red: '\x1b[1;35m', // mapped to brand purple
  blue: '\x1b[1;37m', // mapped to accent white
};

export function help(args: string[]): CommandResult {
  const output = `
${colors.bold}Available Commands:${colors.reset}

${colors.cyan}Navigation:${colors.reset}
  help        - Show this help message
  about       - Learn about Azrael Security
  projects    - View security research projects
  skills      - Display technical skills and expertise
  contact     - Get in touch for collaboration or research
  whoami      - Show current research profile
  
${colors.cyan}Information:${colors.reset}
  fastfetch   - Display system information with ASCII logo
  neofetch    - Alias for fastfetch
  history     - Show professional research journey milestones
  ls          - List available content
  pwd         - Show current location
  
${colors.cyan}Interactive:${colors.reset}
  tour        - Take a guided tour of the portfolio
  attack-sim  - Run attack simulations (kerberoast, golden-ticket, etc.)
  ps          - Show running projects as processes
  grep        - Search portfolio content
  
${colors.cyan}Utilities:${colors.reset}
  clear       - Clear terminal screen
  
${colors.cyan}Easter Eggs:${colors.reset}
  sudo        - Try it and see what happens!
  cowsay      - ASCII art cow says your message
  sl          - For when you typo 'ls'
  wget        - Download my resume
  ssh         - Connect to opportunities
  
${colors.yellow}Tip: Try 'attack-sim' to see available attack simulations!${colors.reset}
${colors.yellow}Tip: Try 'fastfetch' to see system information!${colors.reset}
${colors.yellow}Tip: Try 'sudo make me a sandwich' for a surprise!${colors.reset}
`;

  return { output };
}

export function whoami(args: string[]): CommandResult {
  const output = `
${colors.bold}${colors.blue}Darrius Grate${colors.reset} ${colors.magenta}(ForeverLX)${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

${colors.purple}▸${colors.reset} Azrael Security — Independent Security Researcher
${colors.purple}▸${colors.reset} Building Azrael Security — target Q3 2026
${colors.purple}▸${colors.reset} Active projects: 6
${colors.purple}▸${colors.reset} Published writeups: 4
${colors.purple}▸${colors.reset} Completed certifications: 3
${colors.purple}▸${colors.reset} CVE: CVE-2025-23266
${colors.purple}▸${colors.reset} Stack: C, Python, Go, Bash | AD att&ck, Vuln Research

${colors.bold}"Proactive offensive security — operating before adversaries execute."${colors.reset}

${colors.cyan}Type 'about' to learn more about my research${colors.reset}
`;

  return { output };
}

export function about(args: string[]): CommandResult {
  const output = `
${colors.bold}${colors.purple}About Darrius Grate (ForeverLX)${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

${colors.purple}The Philosophy:${colors.reset}
${colors.bold}Proactive > Reactive${colors.reset}

Azrael Security is built on the principle of proactive offensive security —
identifying and addressing vulnerabilities before adversaries can exploit
them. E-shaped specialization: red team infrastructure (primary), threat
intelligence (secondary), vulnerability research (sustaining).

${colors.purple}Research Focus:${colors.reset}
  ${colors.purple}•${colors.reset} Active Directory attack paths and defense
  ${colors.purple}•${colors.reset} Container boundary analysis (CVE-2025-23266)
  ${colors.purple}•${colors.reset} Evasive C2 implant development
  ${colors.purple}•${colors.reset} Kernel exploitation research
  ${colors.purple}•${colors.reset} Red team infrastructure (WireGuard mesh, Mythic C2)

${colors.purple}Background:${colors.reset}
Physical security → enterprise support → apprenticeship → independent
security research. Started Arch Linux as daily driver in 2024. Deep
foundation in systems programming, AD security, and low-level C
development. Currently strengthening reverse engineering and vulnerability
research skills.

${colors.cyan}Follow the work:${colors.reset}
  ${colors.blue}GitHub${colors.reset}: github.com/ForeverLX
  ${colors.blue}Twitter${colors.reset}: @DarriusGrate
  ${colors.blue}LinkedIn${colors.reset}: linkedin.com/in/darrius-grate
  ${colors.blue}Site${colors.reset}: azraelsecurity.vercel.app

${colors.cyan}Type 'projects' to see my research${colors.reset}
${colors.cyan}Type 'contact' to collaborate${colors.reset}
`;

  return { output };
}

export function projects(args: string[]): CommandResult {
  const output = `
${colors.bold}${colors.purple}Security Research & Projects${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

Real projects, real results:

${colors.blue}1. ACLGuard${colors.reset} — AD ACL risk discovery
   ${colors.purple}▸${colors.reset} Status: Active Development
   ${colors.purple}▸${colors.reset} Tech: C, LDAP, Active Directory
   ${colors.purple}▸${colors.reset} Purpose: AD permissions auditing & attack surface
   ${colors.purple}▸${colors.reset} Features: Risky ACE detection, mock/LDAP modes
   ${colors.purple}▸${colors.reset} URL: github.com/ForeverLX/ACLGuard-Active-Directory-Permission-Auditor

${colors.blue}2. Veil${colors.reset} — C2 red team infrastructure
   ${colors.purple}▸${colors.reset} Status: Active
   ${colors.purple}▸${colors.reset} Stack: WireGuard mesh, Mythic C2, NixOS
   ${colors.purple}▸${colors.reset} Features: Alpine redirector, nftables rate limiting, Cowrie honeypot
   ${colors.purple}▸${colors.reset} URL: github.com/ForeverLX/veil

${colors.blue}3. NightForge${colors.reset} — Arch Linux workstation
   ${colors.purple}▸${colors.reset} Status: Active
   ${colors.purple}▸${colors.reset} Stack: Niri compositor, Quickshell UI, Matugen theming
   ${colors.purple}▸${colors.reset} URL: github.com/ForeverLX/nightforge

${colors.blue}4. security-research${colors.reset} — Vulnerability research
   ${colors.purple}▸${colors.reset} Status: Active (CVE-2025-23266)
   ${colors.purple}▸${colors.reset} Focus: Container boundaries, OCI hooks, GPU multi-tenant
   ${colors.purple}▸${colors.reset} URL: github.com/ForeverLX/security-research

${colors.blue}5. Azrael Security${colors.reset} — This portfolio
   ${colors.purple}▸${colors.reset} Status: Active
   ${colors.purple}▸${colors.reset} URL: github.com/ForeverLX/azrael-security

${colors.blue}6. euphrates${colors.reset} — CVE research pipeline (local)
   ${colors.purple}▸${colors.reset} Status: Active Development
   ${colors.purple}▸${colors.reset} Stack: Go, LLM-enriched triage via OpenRouter

${colors.cyan}Type 'skills' to see my technical expertise${colors.reset}
${colors.cyan}Type 'contact' to discuss research collaboration${colors.reset}
`;

  return { output };
}

export function skills(args: string[]): CommandResult {
  const output = `
${colors.bold}${colors.purple}Technical Skills & Expertise${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

${colors.purple}▸ Offensive Security${colors.reset}
  ${colors.purple}├─${colors.reset} Active Directory attacks (Kerberoasting, Golden Ticket, DCSync)
  ${colors.purple}├─${colors.reset} Custom tool development for red team operations
  ${colors.purple}├─${colors.reset} Attack chain automation and orchestration
  ${colors.purple}└─${colors.reset} MITRE ATT&CK framework mapping

${colors.purple}▸ Programming & Development${colors.reset}
  ${colors.purple}├─${colors.reset} C (systems programming, reversing, exploitation)
  ${colors.purple}├─${colors.reset} Python (automation, security tools, AI integration)
  ${colors.purple}├─${colors.reset} Go (CVE pipelines, monitoring tooling)
  ${colors.purple}└─${colors.reset} Bash (Linux administration, scripting)

${colors.purple}▸ Infrastructure & Labs${colors.reset}
  ${colors.purple}├─${colors.reset} Proxmox virtualization for security testing
  ${colors.purple}├─${colors.reset} Active Directory lab environments
  ${colors.purple}├─${colors.reset} Linux system administration (Arch daily driver)
  ${colors.purple}└─${colors.reset} Network security and segmentation

${colors.purple}▸ Completed Certifications${colors.reset}
  ${colors.purple}├─${colors.reset} AD-RTS (CyberWarfare Labs) — 2025
  ${colors.purple}├─${colors.reset} CAPT (HackViser) — 2025
  ${colors.purple}└─${colors.reset} COSJ (RedTeam Ops) — 2025

${colors.purple}▸ Certifications In Progress${colors.reset}
  ${colors.purple}├─${colors.reset} OCO-AI (CyberWarfare Labs) — In Progress
  ${colors.purple}├─${colors.reset} CRT-ID (CyberWarfare Labs) — In Progress
  ${colors.purple}└─${colors.reset} ROPS-RT1 (Rogue Labs) — In Progress

${colors.cyan}View my projects: type 'projects'${colors.reset}
${colors.cyan}See my profile: type 'whoami'${colors.reset}
`;

  return { output };
}

export function contact(args: string[]): CommandResult {
  const output = `
${colors.bold}${colors.purple}Open to Opportunities${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

${colors.purple}Open to Research Collaboration:${colors.reset}
  ${colors.purple}•${colors.reset} Security Research
  ${colors.purple}•${colors.reset} Red Team / Adversary Emulation
  ${colors.purple}•${colors.reset} Vulnerability Research
  ${colors.purple}•${colors.reset} Infrastructure Security

${colors.purple}Want to Collaborate?${colors.reset}
Open to:
  ${colors.purple}•${colors.reset} Open-source security projects
  ${colors.purple}•${colors.reset} Bug bounty collaboration
  ${colors.purple}•${colors.reset} Security research partnerships
  ${colors.purple}•${colors.reset} Conference talks

${colors.purple}Contact Methods:${colors.reset}
  ${colors.blue}Email${colors.reset}:    Darrius.G@proton.me
  ${colors.blue}Twitter${colors.reset}:  @DarriusGrate
  ${colors.blue}LinkedIn${colors.reset}: linkedin.com/in/darrius-grate
  ${colors.blue}GitHub${colors.reset}:   github.com/ForeverLX

${colors.cyan}Type 'projects' to see my work${colors.reset}
${colors.cyan}Or visit /contact on the site to send a message${colors.reset}
`;

  return { output };
}

export function ls(args: string[]): CommandResult {
  const output = `
${colors.cyan}projects/${colors.reset}
${colors.cyan}research/${colors.reset}
about.txt
resume.pdf
skills.txt
`;

  return { output };
}

export function pwd(args: string[]): CommandResult {
  return {
    output: '/home/azrael/security',
  };
}

export function clear(args: string[]): CommandResult {
  // This will be handled specially in Terminal component
  return {
    output: '\x1bc', // ANSI escape code to clear terminal
  };
}

// Advanced Commands

export function fastfetch(args: string[]): CommandResult {
  const output = `
${colors.purple} █████╗ ███████╗██████╗  █████╗ ███████╗██╗     
${colors.purple}██╔══██╗╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██║     
${colors.purple}███████║   ██║   ██████╔╝███████║█████╗  ██║     
${colors.purple}██╔══██║   ██║   ██╔══██╗██╔══██║██╔══╝  ██║     
${colors.purple}██║  ██║   ██║   ██║  ██║██║  ██║███████╗██████╗
${colors.purple}╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═════╝
${colors.bold}${colors.blue}Darrius Grate (ForeverLX)${colors.reset}
${colors.yellow}────────────────────────────────────────────${colors.reset}
${colors.magenta}OS:${colors.reset} Arch Linux x86_64
${colors.magenta}Kernel:${colors.reset} Linux 7.0.9-zen1-1-zen
${colors.magenta}Uptime:${colors.reset} WireGuard mesh online
${colors.magenta}Shell:${colors.reset} Portfolio Terminal v1.0
${colors.magenta}Specialization:${colors.reset} AD Security, Vuln Research, C2 Infrastructure
${colors.magenta}Languages:${colors.reset} C, Python, Go, Bash
${colors.magenta}Current Build:${colors.reset} Writeups + Reverse Engineering
${colors.magenta}Status:${colors.reset} Independent Security Research
${colors.magenta}GitHub:${colors.reset} github.com/ForeverLX
${colors.magenta}Site:${colors.reset} azraelsecurity.vercel.app
`;

  return { output };
}

export function neofetch(args: string[]): CommandResult {
  return fastfetch(args); // Alias for fastfetch
}

export function history(args: string[]): CommandResult {
  let output = `${colors.bold}${colors.purple}Professional Journey — Milestones${colors.reset}\n${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}\n\n`;

  journeyMilestones.forEach(milestone => {
    let statusIcon = '';
    let statusColor = '';
    
    switch (milestone.status) {
      case 'completed':
        statusIcon = '✓';
        statusColor = colors.purple;
        break;
      case 'current':
        statusIcon = '➜';
        statusColor = colors.magenta;
        break;
      case 'upcoming':
        statusIcon = '○';
        statusColor = colors.white;
        break;
    }

    output += `${statusColor}${statusIcon} Week ${milestone.week}: ${milestone.title} (${milestone.dateRange})${colors.reset}\n`;
    output += `  └─ ${milestone.description}\n`;
    
    if (milestone.status === 'current') {
      output += `\n${colors.cyan}Current Focus:${colors.reset}\n`;
      milestone.details.forEach(detail => {
        output += `  ${colors.purple}•${colors.reset} ${detail}\n`;
      });
    }
    
    output += '\n';
  });

  return { output };
}

export function ps(args: string[]): CommandResult {
  const output = `
${colors.magenta}USER       PID  %CPU  %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND${colors.reset}
${colors.purple}darrius   1337  35.0  18.0  2048M  512M pts/0    R+   Sep01   92:14 aclguard --ad-auditor --ace-detection${colors.reset}
${colors.purple}darrius   2048  28.0  15.0  1536M  384M pts/1    S+   Sep15   76:23 veil-c2 --wireguard-mesh --mythic${colors.reset}
${colors.purple}darrius   3141  20.0  12.0  1024M  256M pts/2    S+   Oct01   58:10 security-research --oci-hooks --container${colors.reset}
${colors.white}darrius   4096  12.0   8.0   768M  128M pts/3    I    Sep20   31:45 nightforge --niri --quickshell${colors.reset}
${colors.white}darrius   5926   5.0   4.0   512M   64M pts/4    S    Oct10   14:22 euphrates --cve-pipeline --llm-triage${colors.reset}
${colors.white}darrius   7777   3.0   2.0   256M   32M pts/5    I    Oct15    6:18 portfolio-site --astro --react${colors.reset}
`;

  return { output };
}

export function attackSim(args: string[]): CommandResult {
  if (args.length === 0) {
    const techniques = getAllAttackTechniques();
    const output = `
${colors.bold}${colors.purple}Available Attack Simulations:${colors.reset}
${colors.yellow}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${colors.reset}

${techniques.map(tech => `  ${colors.magenta}•${colors.reset} ${tech}`).join('\n')}

${colors.cyan}Usage: attack-sim [technique]${colors.reset}
${colors.cyan}Example: attack-sim kerberoast${colors.reset}
`;
    return { output };
  }

  const technique = args[0].toLowerCase();
  const simulation = getAttackSimulation(technique);

  if (!simulation) {
    return {
      output: `${colors.purple}Error: Unknown attack technique '${technique}'${colors.reset}\n${colors.cyan}Type 'attack-sim' to see available techniques${colors.reset}`
    };
  }

  let output = `
${colors.purple}╔══════════════════════════════════════════════════════════════╗${colors.reset}
${colors.purple}║  ATTACK SIMULATION: ${simulation.name.padEnd(42)} ║${colors.reset}
${colors.purple}║  MITRE ATT&CK: ${simulation.mitreId.padEnd(47)} ║${colors.reset}
${colors.purple}╚══════════════════════════════════════════════════════════════╝${colors.reset}

${colors.bold}${colors.purple}Description:${colors.reset} ${simulation.description}

`;

  simulation.phases.forEach((phase, phaseIndex) => {
    output += `${colors.bold}${colors.purple}Phase ${phaseIndex + 1}: ${phase.name}${colors.reset}\n`;
    
    phase.steps.forEach(step => {
      let icon = '';
      let color = '';
      
      switch (step.status) {
        case 'running':
          icon = '➜';
          color = colors.magenta;
          break;
        case 'completed':
          icon = '✓';
          color = colors.green;
          break;
        case 'warning':
          icon = '⚠️';
          color = colors.yellow;
          break;
        default:
          icon = '•';
          color = colors.white;
      }
      
      output += `  ${color}${icon} ${step.action}${colors.reset}`;
      
      if (step.result) {
        output += `\n    ${colors.white}${step.result}${colors.reset}`;
      }
      
      if (step.detection) {
        output += `\n    ${colors.yellow}Detection: ${step.detection}${colors.reset}`;
      }
      
      output += '\n';
    });
    
    output += '\n';
  });

  output += `${colors.cyan}┌─ ${simulation.automation.tool} ──────────────────────────────────────┐${colors.reset}\n`;
  output += `${colors.cyan}│ This attack is fully automated in ${simulation.automation.tool.padEnd(25)} │${colors.reset}\n`;
  output += `${colors.cyan}│ ▸ GitHub: ${simulation.automation.github.padEnd(48)} │${colors.reset}\n`;
  output += `${colors.cyan}│ ▸ Feature: ${simulation.automation.feature.padEnd(46)} │${colors.reset}\n`;
  output += `${colors.cyan}└────────────────────────────────────────────────────────────┘${colors.reset}\n\n`;

  output += `${colors.bold}${colors.purple}Detection Opportunities:${colors.reset}\n`;
  simulation.detection.forEach((detection, index) => {
    output += `  ${index + 1}. ${detection}\n`;
  });

  output += `\n${colors.bold}${colors.purple}Learn More:${colors.reset}\n`;
  output += `  ▸ Research: ${simulation.links.research}\n`;
  output += `  ▸ MITRE: ${simulation.links.mitre}\n`;

  return { output };
}

export function grep(args: string[]): CommandResult {
  if (args.length === 0) {
    return {
      output: `${colors.purple}Usage: grep [search-term]${colors.reset}\n${colors.cyan}Example: grep kerberoast${colors.reset}`
    };
  }

  const searchTerm = args.join(' ');
  const results = searchPortfolioContent(searchTerm);
  const output = formatSearchResults(results, searchTerm);

  return { output };
}

export function tour(args: string[]): CommandResult {
  const output = `
╔════════════════════════════════════════════════════════════════════════╗
║              🚀 AZRAEL SECURITY GUIDED TOUR 🚀                        ║
╔════════════════════════════════════════════════════════════════════════╗

${colors.cyan}Starting interactive tour...${colors.reset}
`;

  return { 
    output,
    startTour: true // Special flag to indicate tour should start
  };
}

// Export Easter egg commands
export { sudo, cowsay, sl, wget, ssh } from './easterEggs';
