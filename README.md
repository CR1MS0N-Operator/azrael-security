# Azrael Security — Below the Abstraction

> Offensive security research, red team infrastructure, and vulnerability analysis.
> Personal portfolio of **Darrius Grate** (ForeverLX), built with Next.js and Tailwind CSS.
> This site is the **public-facing presence of Azrael Security**, which builds the
> CR1MS0N continuous adversarial validation platform.

[![Next.js](https://img.shields.io/badge/Next.js-14.2.33-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[![GitHub last commit](https://img.shields.io/github/last-commit/CR1MS0N-Operator/azrael-security?style=flat-square)](https://github.com/CR1MS0N-Operator/azrael-security)
[![GitHub code size](https://img.shields.io/github/languages/code-size/CR1MS0N-Operator/azrael-security?style=flat-square)](https://github.com/CR1MS0N-Operator/azrael-security)
[![GitHub stars](https://img.shields.io/github/stars/CR1MS0N-Operator/azrael-security?style=social)](https://github.com/CR1MS0N-Operator/azrael-security)

---

## Live Site

**Production:** [azraelsecurity.vercel.app](https://azraelsecurity.vercel.app)

---

## CR1MS0N Continuous Adversarial Validation

This portfolio is the **public representation of Azrael Security**, which develops the
[CR1MS0N continuous adversarial validation platform](https://github.com/CR1MS0N-Operator/veil).
CR1MS0N turns attack-surface research into a standing validation loop — *exposure is
continuously validated, not tested point-in-time*:

| Platform component | Role |
|---|---|
| [NightForge](https://github.com/CR1MS0N-Operator/nightforge) | **Measurement + mobilization layer** — turns findings into proposals, gates, and measured benefit |
| [Veil](https://github.com/CR1MS0N-Operator/veil) | **Validation substrate** — homelab infrastructure that continuously discovers, attacks, and scores operator-owned exposure |
| [C4](https://github.com/CR1MS0N-Operator/c4) | **Validation engine** |
| [Lantern](https://github.com/CR1MS0N-Operator/ACLGuard-Active-Directory-Permission-Auditor) | **Identity exposure validation** |

This site showcases the research, techniques, and strategy behind that platform; the
[security-research corpus](https://github.com/CR1MS0N-Operator/security-research) publishes
the underlying findings. It is a personal portfolio — not platform documentation — and
represents Azrael Security's work publicly.

---

## About

Azrael Security is a build-first offensive security portfolio. The site documents a
proactive research philosophy — *operating before adversaries execute* — with a focus on:

- **Red team infrastructure** — evasive C2 implants, WireGuard mesh, Mythic C2
- **Active Directory** — attack path mapping and defensive analysis
- **Container boundary analysis** — CVE-2025-23266 research
- **Vulnerability research** — kernel exploitation and low-level systems analysis

## Highlights

### Interactive Terminal
![Interactive Terminal](public/screenshots/homepage-terminal.png)

A full-featured in-browser terminal with 20+ commands — `help`, `about`, `projects`,
`skills`, `contact`, `whoami`, `tour`, `attack-sim`, `fastfetch`, `grep`, and more —
plus a guided tour and attack simulations (Kerberoasting, Golden Ticket, AS-REP
Roasting, DCSync), command history, and easter eggs.

### MITRE ATT&CK Coverage Matrix
![MITRE ATT&CK Matrix](public/screenshots/mitre-matrix.png)

Interactive visualization of 5 techniques mapped to tooling coverage, with
proficiency-level filtering (Full / Partial / None) and canonical MITRE documentation links.

### Technique Detail
![Technique Detail](public/screenshots/mitre-technique-detail.png)

Expand any technique for automation level, associated tooling, and MITRE ATT&CK integration.

## Features

- **Interactive terminal** — 20+ commands, guided tour, attack simulations, easter eggs, command history
- **MITRE ATT&CK matrix** — 5 mapped techniques with coverage filtering and external references
- **Live GitHub stats** — commit activity and profile metrics via the GitHub API
- **Video background system** — optimized sunrise/sunset intro and homepage videos
- **Research-driven content** — projects, writeups, certifications, and tooling pages
- **Accessibility & responsiveness** — ARIA labels, keyboard navigation, mobile-first layout

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router), React 18, TypeScript 5 |
| Styling | Tailwind CSS 3.4, PostCSS |
| Terminal | xterm.js 5.5 (with fit + web-links addons) |
| Animation | Framer Motion 11 |
| Content | MDX (`@next/mdx`, `next-mdx-remote`) |
| Integrations | Formspree (contact), Google Analytics 4 |

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or your preferred package manager)

### Setup

```bash
# 1. Clone the repository
git clone git@github.com:CR1MS0N-Operator/azrael-security.git
cd azrael-security

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
#  → fill in your values (see below)

# 4. Start the development server
npm run dev
```

The development server runs on **port 3001**: [http://localhost:3001](http://localhost:3001)

### Environment Variables

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID for the contact form | Yes (contact form) |
| `NEXT_PUBLIC_GITHUB_USERNAME` | GitHub username for live stats | Yes (stats section) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID | No |
| `NEXT_PUBLIC_BASE_URL` | Production URL for metadata/SEO | No |

See [`.env.example`](.env.example) for full details.

### Useful Scripts

```bash
npm run dev     # Development server (port 3001)
npm run build   # Production build
npm run start   # Serve production build (port 3001)
npm run lint    # ESLint
```

## Deployment

The site is deployed on **Vercel** and updates automatically on pushes to `main`.

1. Import the repository at [vercel.com](https://vercel.com)
2. Add the environment variables from [`.env.example`](.env.example) in the project settings
3. Deploy — every push to `main` triggers a production build

The App Router static/SSR pages can deploy to any Next.js-compatible host (Netlify, Railway, etc.).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/              # About / biography
│   ├── contact/            # Contact form
│   ├── projects/           # Security research projects
│   ├── research/           # Research topics & writeups
│   ├── tools/              # Tooling
│   ├── layout.tsx          # Root layout + metadata
│   └── page.tsx            # Homepage
├── components/
│   ├── Terminal/           # Interactive terminal (commands, tour, attack-sim)
│   ├── MitreMatrix/        # MITRE ATT&CK coverage visualization
│   └── ...                 # Hero, sections, footers
├── hooks/                  # Custom hooks (useGitHubStats)
└── lib/                    # Constants and utilities
```

## Documentation

- **[Architecture](docs/ARCHITECTURE.md)** — technical decisions and system design
- **[Security](docs/SECURITY.md)** — threat model, security architecture, defensive measures
- **[Terminal Commands](docs/TERMINAL-COMMANDS.md)** — complete command reference
- **[Performance](docs/PERFORMANCE.md)** — optimization strategy and performance budgets
- **[QA Report](docs/QA-REPORT.md)** — testing methodology and results
- **[Lessons Learned](docs/LESSONS-LEARNED.md)** — challenges and insights
- **[Changelog](CHANGELOG.md)** — version history
- **[Contributing](CONTRIBUTING.md)** — contribution guidelines

## License

[MIT](LICENSE)

## Connect

- **Site**: [azraelsecurity.vercel.app](https://azraelsecurity.vercel.app)
- **GitHub**: [github.com/ForeverLX](https://github.com/ForeverLX)
- **LinkedIn**: [linkedin.com/in/darrius-grate](https://www.linkedin.com/in/darrius-grate)
- **Email**: [Darrius.G@proton.me](mailto:Darrius.G@proton.me)

## Acknowledgments

- [MITRE ATT&CK](https://attack.mitre.org/) — framework and navigation
- [xterm.js](https://xtermjs.org/) — terminal emulator
- [Next.js](https://nextjs.org/) / [Tailwind CSS](https://tailwindcss.com/) / [Framer Motion](https://www.framer.com/motion/) — the stack this site is built on