# Architecture

This document describes the current Azrael Security portfolio site as it exists on `main`. It is a reference for maintainers; historical design notes live in `docs/archive/` and `docs/DESIGN-DECISIONS.md`.

## Current stack

- **Framework:** Next.js 15.5.29 with the App Router
- **Runtime:** Node.js 26.x
- **UI:** React 19, TypeScript strict mode, Tailwind CSS 3.4, Framer Motion 11
- **Terminal:** xterm.js 5.5, loaded only in the browser
- **Hero centerpiece:** Glassen/WebGL2 morphing glass emblems backed by a Rust/WASM optics core, with a static canvas fallback
- **Research content:** Markdown compiled to HTML while `next.config.js` loads
- **Deployment:** Vercel
- **CI:** GitHub Actions build, npm audit, secscan, and conventional-commit checks

The visual system uses centralized brand tokens: `brand.crimson`,
`brand.purple`, `brand.forest`, and `brand.platinum` scales in
`tailwind.config.js`, mirrored as CSS custom properties in `globals.css`.
Crimson is primary, purple is the secondary interaction accent, forest marks
active/success state, and platinum handles muted text and structural lines.
Legacy galaxy/sunrise/sunset Tailwind names are compatibility aliases into
that palette.

Although most content is static in practice, the per-request CSP nonce in `src/middleware.ts` makes nearly every HTML page dynamic in the Next.js build output: pages render through `RootLayout`, which reads the request `x-nonce` header. `/research/publications.json` is the only route currently marked static because it is a `force-static` route handler that returns JSON directly; it does not render through `RootLayout` or consume the nonce header.

## Request architecture

```mermaid
graph TD
    Browser[Visitor browser] --> Vercel[Vercel edge / Next.js]
    Vercel --> Middleware[src/middleware.ts<br/>per-request CSP nonce]
    Middleware --> Layout[Root layout<br/>metadata, fonts, analytics shell]
    Layout --> Routes[App Router routes]
    Routes --> Client[Interactive client components]
    Routes --> Research[Research pages and route handlers]
    Routes --> Assets[Public static assets]

    Client --> Terminal[xterm.js terminal<br/>client-only dynamic import]
    Client --> HeroEmblems[Glassen/WebGL2 hero emblems]
    Client --> Motion[Scroll and intro scenes]
    Client --> Contact[Contact form]

    Contact --> Formspree[Formspree API]
    Layout --> GA[Google Analytics<br/>when NEXT_PUBLIC_GA_ID is set]
    Research --> Markdown[Checked-in Markdown<br/>src/content/research]
    Assets --> Videos[Videos, images, certificates, fonts]
    Assets --> GlassenWasm[Glassen WASM core<br/>/glassen/goo_core_bg.wasm]
```

## Route map

```text
/                                   Homepage: intro/glass-emblem hero, layer dive,
                                     project reel, research rows, certificates, terminal
/about                              Profile, capabilities, credentials, certificate carousel
/contact                            Contact methods and Formspree-backed form
/projects                           Project index plus MITRE ATT&CK coverage matrix
/projects/lant3rn                   Lant3rn detail page
/projects/nightforge                NightForge detail page
/projects/v3il                      V3IL detail page
/research                           Research library and publications list
/research/ad-attack-paths           Active Directory overview
/research/container-boundaries      Container security executive report
/research/container-boundaries/paper       Compiled full paper HTML
/research/container-boundaries/paper.md    Raw Markdown response
/research/kernel-exploitation       Kernel exploitation overview
/research/publications.json         Machine-readable publication catalog
/research/stacksmash-re-1/notes     Compiled notes HTML
/research/stacksmash-re-2           StackSmash re-2 executive report
/research/stacksmash-re-2/writeup   Compiled writeup HTML
/research/stacksmash-re-2/writeup.md       Raw Markdown response
```

There is no `/services` or `/tools` route. Redirects preserve `/projects/aclguard` -> `/projects/lant3rn` and `/research/evasive-c2-implants` -> `/research/stacksmash-re-2`.

## Homepage composition

```mermaid
graph TD
    Home[src/app/page.tsx] --> Opening[OpeningScene]
    Opening --> Intro[CinematicIntro]
    Opening --> Hero[Hero]
    Hero --> HeroVideo[HeroVideo<br/>world backdrop after intro]
    Hero --> Glassen[GlassenSequence<br/>five morphing glass emblems]
    Home --> Dive[LayerDive<br/>application → network → OS → kernel]
    Home --> Reel[ProjectReel<br/>NightForge, c4, Lant3rn]
    Home --> ResearchRows[Research rows]
    Home --> Certs[CertificateCards]
    Home --> Term[TerminalSection]
```

The cinematic intro lasts five seconds and uses `sunrise.mp4`, `sunset.mp4`, crimson type, and the wing mark. It is skipped for reduced-motion users, fragment navigation, same-session visitors, and repeat visits within five minutes. Enhanced pinned/horizontal scenes only activate on large, fine-pointer, no-reduced-motion viewports; other visitors receive normal document flow.

In the enhanced path, `GlassenSequence` dynamically imports the `glassen` package, initializes `/glassen/goo_core_bg.wasm`, and uses WebGL2 to morph through a shield, crossed daggers, Azrael wings, a cyber lock, and the CR1MS0N wordmark. Reduced-motion visitors, browsers without WebGL2, and initialization failures retain the static canvas fallback (shield plus CR1MS0N wordmark). While `next.config.js` loads, it copies the WASM optics core from the installed `glassen` package into `public/glassen/`; that generated file is intentionally not committed.

## Interactive terminal architecture

```text
TerminalSection
└── ClientTerminal (next/dynamic, ssr: false)
    └── Terminal
        ├── xterm.js + fit addon + web-links addon
        ├── CommandParser (unknown-command suggestions)
        ├── CommandRegistry (21 registered command names)
        ├── commands/index.ts (portfolio and system-style commands)
        ├── commands/attackSim.ts (5 educational simulations)
        ├── commands/easterEggs.ts
        └── TourMode (9-step guided tour)
```

The terminal is inert until the visitor selects **Launch interactive terminal**. It never connects to the visitor's machine or a remote shell. Tab completion is implemented in the browser; Escape moves focus back to the page via the “Continue to contact” link.

## MITRE ATT&CK matrix

The matrix is rendered on `/projects` from static data in `src/components/MitreMatrix/data/coverageData.ts`. It currently contains five techniques, all marked fully automated through Lant3rn coverage:

- T1087.002 — Account Discovery: Domain Account
- T1558.003 — Kerberoasting
- T1558.004 — AS-REP Roasting
- T1003.006 — DCSync
- T1558.001 — Golden Ticket

The derived summary is therefore **5 total / 5 fully automated / 0 partial / 100% coverage**. Technique cards are modal dialogs with links to MITRE ATT&CK, the Lant3rn repository, and local Lant3rn documentation where present.

## Research content pipeline

```mermaid
graph LR
    MD[src/content/research/*.md] --> Config[next.config.js<br/>unified + remark-gfm]
    Config --> HTML[src/content/research/*.html<br/>generated at config load]
    HTML --> Pages[Compiled report pages]
    MD --> RawRoutes[*.md route handlers<br/>text/markdown responses]
    Catalog[src/data/research/publications.json] --> JSONRoute[/research/publications.json]
```

The compiler is intentionally part of `next.config.js` so every Next command regenerates the HTML and a compilation failure fails the build. Lone image paragraphs become figures with captions; tables receive keyboard-focusable horizontal scroll wrappers. The compiled HTML is sanitized with `rehype-sanitize` before stringification and is inserted with `dangerouslySetInnerHTML`; user-supplied HTML is not accepted through this path.

## Security architecture

- Static security headers are configured in `next.config.js`.
- A nonce-based Content Security Policy is created per request in `src/middleware.ts`; see `SECURITY.md` and `docs/THREAT-MODEL.md` for the exact policy and invariants.
- `script-src` uses a nonce plus `strict-dynamic`; it does not use the exact `'unsafe-inline'` or `'unsafe-eval'` keywords. The exact homepage path `/` also receives `'wasm-unsafe-eval'` for the Glassen WebAssembly core, while other routes omit it.
- Inline styles remain allowed because React/Next inject inline styles.
- `base-uri`, framing, form actions, plugins, images, and outbound fetch/connect destinations are restricted by CSP.
- Build-generated research HTML is sanitized before rendering.
- The contact form posts directly to Formspree as `FormData` and uses the configured or fallback endpoint.
- Google Analytics is emitted only when `NEXT_PUBLIC_GA_ID` is set.
- There is no server-side database, session system, authentication layer, or privileged backend API in this repository.

## Deployment and validation

```text
push / pull request
├── commitlint workflow
├── security workflow: secscan + npm ci + npm audit --audit-level=high
└── build workflow: Node 26 + npm ci + npm run build
```

Vercel builds the same `npm run build` command. `npm run dev` and `npm run start` both use port **3001**. `npm run lint` still points at `next lint`, but this checkout has no ESLint configuration, so the first run is interactive rather than an unattended gate.

## Repository structure

```text
src/app/                 Routes, route handlers, and page-specific components
src/components/          Shared UI components
src/components/design/   Visual design system components, including GlassenSequence
src/components/Terminal/ xterm terminal implementation
src/components/MitreMatrix/ ATT&CK matrix and static coverage data
src/content/research/    Markdown sources and generated HTML
src/data/research/       Machine-readable publication catalog
src/lib/                 Shared constants and portfolio data
public/                  Images, videos, fonts, certificates, screenshots
docs/                    Current maintainer documentation
docs/archive/            Historical reports kept for context
scripts/                 Video utility scripts
```

## Current build snapshot

A production build on 2026-12-13 completed successfully with Next.js 15.5.29:

- 19 generated routes
- shared first-load JavaScript: **103 kB**
- homepage: **20.3 kB route / 164 kB first load**
- middleware: **34.5 kB**
- most routes marked dynamic (`ƒ`) because of nonce middleware

These numbers are a snapshot, not a permanent budget. Recheck `npm run build` after dependency or layout changes.
