<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg">
  <img src="docs/assets/banner-light.svg" alt="Azrael Security — Below the abstraction." width="1200">
</picture>

# Azrael Security

**The public portfolio of [Darrius Grate / `@CR1MS0N-Operator`](https://github.com/CR1MS0N-Operator).**

Offensive security research, operator tooling, and the systems behind them. This repository builds the portfolio site: a place to explore the work through technical writeups, an interactive terminal, and a MITRE ATT&CK coverage explorer.

[Visit the site](https://azraelsecurity.vercel.app) · [Read the research](https://azraelsecurity.vercel.app/research) · [Run locally](#run-locally) · [Architecture](docs/ARCHITECTURE.md)

## Explore the work

The homepage opens with a five-second crimson cinematic intro; **Skip** or **Escape** takes you straight to the page. Repeat visits skip it in the same session or within five minutes of the last viewing. The world backdrop starts after the intro and has a pause/play control. The hero centerpiece uses Glassen/WebGL2 to morph through five glass emblems — a shield, crossed daggers, Azrael wings, a cyber lock, and the CR1MS0N wordmark — with a static canvas fallback for reduced-motion visitors or browsers without WebGL2. Reduced motion uses a static backdrop and normal-flow scenes instead of pinned scrolling.

### 01 / [Research & projects](https://azraelsecurity.vercel.app/research)

Container boundary analysis, Active Directory security, and low-level systems research, alongside the tools built to investigate them. Browse the [project portfolio](https://azraelsecurity.vercel.app/projects) for the engineering side.

Raw research papers, writeups, and figures are published on this site under [/research](https://azraelsecurity.vercel.app/research). The security-research repository remains the archival source for material not yet migrated.

The machine-readable publication catalog is served at [`/research/publications.json`](https://azraelsecurity.vercel.app/research/publications.json): `publications[]` with `title`, `published_at` (`YYYY-MM-DD`), `url` (raw Markdown source), and optional `summary_url` (executive report), all under `/research/`. Raw Markdown for each work is available at its `url` (e.g. `/research/container-boundaries/paper.md`).

### 02 / [Interactive terminal](https://azraelsecurity.vercel.app)

Scroll to the terminal and select **Launch interactive terminal**. Then start with `help`, follow `tour`, or use `projects` to navigate the work. **Tab** completes commands; **Escape** returns focus to page navigation. Built-in attack simulations are educational walkthroughs inside the site.

![Azrael Security homepage with its interactive portfolio terminal](public/screenshots/homepage-terminal.png)

[Terminal command reference](docs/TERMINAL-COMMANDS.md)

### 03 / MITRE ATT&CK explorer

Inspect the portfolio's technique-to-tool mappings, filter by coverage, and open technique details with links to MITRE's documentation.

<details>
<summary>See the coverage explorer</summary>

![MITRE ATT&CK explorer showing technique coverage and filters](public/screenshots/mitre-matrix.png)

![Expanded technique card showing associated tooling and automation coverage](public/screenshots/mitre-technique-detail.png)

</details>

## Part of the same toolkit

The workstation, the control plane, and the public record of the work.

| Project | Role |
| --- | --- |
| [NightForge](https://github.com/CR1MS0N-Operator/nightforge) | Reproducible operator workstation and AI agent orchestration environment. |
| [C4](https://github.com/CR1MS0N-Operator/c4) | CLI for managing C2 infrastructure in adversary-emulation environments. |
| **[Azrael Security](https://azraelsecurity.vercel.app)** | **Public portfolio, research presentation, and interactive exploration.** |

For Active Directory permission auditing, see [Lant3rn](https://github.com/CR1MS0N-Operator/Lant3rn). For the broader project index, see the [operator profile](https://github.com/CR1MS0N-Operator).

## Run locally

Use **Node.js 26** and npm, matching the repository's [runtime requirement](package.json) and [build workflow](.github/workflows/build.yml).

```bash
git clone https://github.com/CR1MS0N-Operator/azrael-security.git
cd azrael-security
npm ci
npm run dev
```

Open the local URL printed by the development server. To verify a production build and serve it locally:

```bash
npm run build
npm run start
```

### Optional integrations

The site can build without local environment variables. To configure integrations, copy [`.env.example`](.env.example) to `.env.local` and replace the example values for the integrations you enable.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | Contact form destination. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID. |
| `NEXT_PUBLIC_BASE_URL` | Canonical site URL for metadata and social sharing. |

`npm run lint` invokes Next.js's ESLint integration. This checkout has no ESLint configuration; its first run opens a setup prompt rather than an unattended check.

## Inside the repository

`Next.js App Router` · `React` · `TypeScript` · `Tailwind CSS` · `Glassen/WebGL2` · `xterm.js` · `Framer Motion` · `MDX`

| Path | Contents |
| --- | --- |
| [`src/app/`](src/app/) | Routes, layouts, and portfolio pages. |
| [`src/components/`](src/components/) | Shared UI, terminal commands, and ATT&CK explorer. |
| [`src/lib/`](src/lib/) | Shared constants and utilities. |
| [`public/`](public/) | Static images, certificates, and media. |
| [`docs/`](docs/) | Architecture, command reference, and engineering notes. |

The site deploys to **Vercel**. It uses a per-request nonce CSP; only the exact homepage path `/` adds `'wasm-unsafe-eval'` for the Glassen WebAssembly core. See [deployment guidance](DEPLOYMENT.md) for setup and configuration, and the [security policy](SECURITY.md) for exact headers.

## Documentation & contributions

- **[Architecture](docs/ARCHITECTURE.md)** — system structure and technical decisions.
- **[Terminal commands](docs/TERMINAL-COMMANDS.md)** — commands, guided tours, and simulations.
- **[Performance](docs/PERFORMANCE.md)** — optimization strategy and budgets.
- **[Lessons learned](docs/LESSONS-LEARNED.md)** — engineering notes and tradeoffs.
- **[Contributing](CONTRIBUTING.md)** — development and review workflow.
- **[Security policy](SECURITY.md)** — vulnerability reporting, controls, and secscan usage.
- **[Threat model](docs/THREAT-MODEL.md)** — trust boundaries, assets, attacker profiles, and security invariants.
- **[Changelog](CHANGELOG.md)** — release history.

Built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Glassen](https://github.com/OutThisLife/glassen), [xterm.js](https://xtermjs.org/), and [Framer Motion](https://www.framer.com/motion/). Technique references use [MITRE ATT&CK](https://attack.mitre.org/).

[MIT License](LICENSE) · [GitHub](https://github.com/CR1MS0N-Operator) · [LinkedIn](https://www.linkedin.com/in/darrius-grate)

---

<sub>Inspectable tooling. Traceable research. Below the abstraction.</sub>
