# Contributing

Thanks for helping improve the Azrael Security portfolio. This repository is primarily a personal/content site, so changes should be small, accurate, and consistent with the crimson editorial design and defensive-security tone.

## Repository scope

Acceptable contributions include:

- documentation corrections and architecture/diagram synchronization
- accessibility, performance, and visual-responsiveness fixes
- content corrections for projects, research, and credentials
- dependency/security maintenance
- terminal presentation improvements that remain browser-only simulations

Do not add placeholder copy, unsupported operational claims, offensive tooling intended for unauthorized use, or credentials/secrets.

## Development setup

```bash
git clone https://github.com/CR1MS0N-Operator/azrael-security.git
cd azrael-security
npm ci
npm run dev
```

The development server runs at `http://localhost:3001` because `package.json` passes `-p 3001` to Next.js.

The required Node version is **26.x**. The build can compile without environment variables. Copy `.env.example` to `.env.local` only when you need Formspree, analytics, or canonical URL overrides.

## Validation before opening a PR

Run:

```bash
npm run build
```

A passing production build is the primary automated gate. There is no test suite.

`npm run lint` currently invokes `next lint`, but this repository does not commit an ESLint configuration. On a fresh checkout it can open an interactive setup prompt, so do not present it as an unattended CI-quality gate unless ESLint configuration is added first.

For documentation/screenshot changes, also inspect the rendered page locally when the asset represents UI state. For research Markdown changes, confirm compiled HTML pages and raw `.md` routes still build.

## Project structure

```text
src/app/                 App Router routes and route-specific components
src/components/          Shared UI components plus some legacy unused components
src/components/Terminal/ xterm terminal implementation
src/components/MitreMatrix/ ATT&CK coverage matrix
src/content/research/    Markdown sources and generated HTML
src/data/research/       Machine-readable publication catalog
src/lib/                 Shared data and utilities
public/                  Static media, screenshots, fonts, certificates
docs/                    Maintainer documentation
scripts/                 Utility scripts (not part of the Next runtime)
```

Before documenting or editing behavior, verify that a component is actually reached from the active route tree. Some legacy components remain in the repository but are not live.

## Coding conventions

- TypeScript with strict compiler settings.
- React Server Components by default; use client components only where browser state/effects require them.
- Tailwind CSS for styling, following the existing custom utility patterns in `globals.css`; prefer `brand-*` palette tokens and matching CSS variables over new hard-coded hex values.
- Keep dependencies minimal and justified.
- Prefer editing existing components/docs over creating parallel implementations.
- Do not weaken the nonce CSP or introduce `unsafe-eval`/broad script allowances.
- Keep the terminal simulation isolated in the browser; never turn it into a real shell or network control surface.
- Use RFC 5737 documentation IP addresses in examples.

## Documentation expectations

When behavior changes, update the affected documentation in the same PR:

- `README.md` for visitor-facing feature summaries and screenshots
- `docs/ARCHITECTURE.md` for structure, rendering, or data-flow changes
- `SECURITY.md` and `docs/THREAT-MODEL.md` for headers, CSP, forms, analytics, or trust boundaries
- `DEPLOYMENT.md` for runtime, environment, build, or deployment behavior
- `TESTING-GUIDE.md` for manual verification behavior
- `docs/TERMINAL-COMMANDS.md` for terminal registry/behavior changes
- `docs/PERFORMANCE.md` for measured bundle/media/performance behavior

Historical reports in `docs/archive/` should not be rewritten as if they were current. If they are kept, label or frame them as point-in-time artifacts.

## Commit and pull-request style

Use concise conventional commits where practical, for example:

```text
docs: sync architecture with nonce middleware
fix(ui): correct MITRE coverage percentage
perf(media): compress homepage world video
```

Pull requests should include:

1. what changed and why
2. whether application behavior changed or the PR is docs/assets only
3. validation performed (`npm run build`, manual routes, screenshots)
4. screenshots or recordings for visible UI changes
5. any intentionally unverified integration, such as real Formspree delivery

Keep PRs focused. Do not mix unrelated application behavior changes with documentation synchronization.

## Security reports

Do not use a public pull request or issue to disclose a vulnerability. Follow `SECURITY.md` for private reporting.
