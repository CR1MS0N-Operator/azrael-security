# Threat model

This is the security model for the Azrael Security portfolio repository. It covers the public Next.js site, its build-time research pipeline, its external service integrations, and the repository's CI/CD supply chain.

The deployed site is the operator's public portfolio, but the repository is maintained for external review and adoption. Findings are not deprioritized merely because the operator is the primary publisher.

## System overview

The site is a static-content Next.js application deployed to Vercel. It has browser interactivity, but no application database, account system, authenticated user area, or privileged backend API.

Major components:

1. **Next.js/Vercel edge** — serves App Router pages, fixed-path Markdown route handlers, static assets, redirects, middleware, and security headers.
2. **Browser client** — React pages and client components, including the interactive terminal, Glassen/WebGL2 hero emblems, motion scenes, contact forms, and optional analytics.
3. **Research pipeline** — checked-in Markdown under `src/content/research/` compiled at build time by unified/remark/rehype into sanitized HTML, then rendered by compiled report pages.
4. **Terminal simulator** — an xterm.js presentation component backed by a fixed local command registry. It does not execute host commands, open sockets, read local files, or contact a remote shell.
5. **External integrations** — Formspree receives contact-form submissions; Google Analytics is emitted only when `NEXT_PUBLIC_GA_ID` is configured. GitHub, LinkedIn, X, MITRE, and project links are ordinary outbound links.
6. **CI/CD supply chain** — GitHub Actions, npm dependencies, Vercel deployment, Dependabot, conventional-commit checks, npm audit, and the estate `secscan` reusable workflow.

## Trust boundaries and data flows

### Visitor browser to Next.js/Vercel

Visitors can request every public route. Their input is limited to URLs, browser headers, form fields, keyboard/mouse interaction, and terminal keystrokes. The site does not expose a server-side API that accepts visitor-controlled objects or commands.

The two raw Markdown route handlers read fixed repository paths and return checked-in Markdown as `text/markdown`; they do not use request input in a filesystem path.

### Research content boundary

Research Markdown is repository-controlled build input. It is compiled during `next.config.js` evaluation, sanitized with `rehype-sanitize`, written as generated HTML, and inserted with `dangerouslySetInnerHTML` only on the compiled report pages. Visitor-supplied Markdown and HTML are not accepted. React escapes ordinary rendered content elsewhere.

Offensive-security exploit listings in pages and research documents are educational content rendered as text. They are not executable application behaviour.

### Contact form boundary

The browser submits name, email, optional organization, subject, and message fields directly to Formspree as `FormData`. This is the only intentional flow of visitor-entered data to a third party. The Formspree form id is public configuration, not a credential.

Google Analytics, when configured, receives standard analytics events/page metadata. No contact-form field value is sent to Google Analytics by this repository.

### Repository and deployment boundary

Repository write access, GitHub Actions secrets/tokens, Vercel project access, and npm package resolution control the integrity of the deployed site. A malicious dependency, mutable GitHub Action, or compromised maintainer/deploy account could alter public content or browser JavaScript.

## Assets

- Visitor browser integrity: no attacker-controlled script execution, framing, object embedding, or unsafe form redirection.
- Integrity and availability of the public portfolio, research content, and machine-readable publication catalog.
- Confidentiality of contact-form submissions in transit and after delivery to Formspree.
- Integrity of the build and deployment pipeline, including `package-lock.json`, workflow definitions, reusable workflow references, and pinned actions.
- Repository credentials, CI tokens, Vercel deployment access, and any maintainer-owned third-party credentials.
- Reputation of the operator and downstream adopters: the site must not become a distribution point for injected malicious JavaScript or misleading security content.

There is no application-held user account database, payment data, private repository data, or multi-tenant customer data in this repository.

## Attacker profiles

- **Unauthenticated internet visitor** probing public routes, headers, browser behaviour, terminal interaction, form handling, and rendered research HTML.
- **Malicious contributor or pull-request author** attempting to introduce unsafe Markdown/HTML, unsafe dependencies, workflow execution, or supply-chain changes.
- **Compromised dependency or upstream action** attempting to affect the build, CI runner, or browser bundle.
- **Spam or abuse actor** using the public contact form or public Formspree endpoint.
- **Adopter misconfiguration risk** — someone reusing the project with a public `NEXT_PUBLIC_*` value mistakenly treated as secret, or weakening headers/CSP when deploying elsewhere.

Account compromise of the operator, GitHub, Vercel, Formspree, or Google is outside the application's direct control, but repository controls should reduce blast radius where practical.

## Security invariants

### Browser injection and XSS (CWE-79)

- Only nonce-tagged scripts execute. `script-src` must not gain the exact `'unsafe-inline'` or `'unsafe-eval'` keywords; the scoped `'wasm-unsafe-eval'` relaxation may appear only on the exact homepage path `/`, where the Glassen hero requires WebAssembly compilation and execution, and must not be broadened without review.
- `dangerouslySetInnerHTML` is limited to build-generated, sanitized research HTML. New user-controlled HTML rendering is a security defect.
- Raw HTML in research Markdown must remain absent or ineffective; dangerous URL schemes such as `javascript:` must be removed by the sanitizer.
- Inline event handlers, `<script>` tags, iframes, objects, and embeds must not be introduced through the research pipeline.
- `<base>` must remain disallowed through `base-uri 'none'`; embedding must remain denied through `frame-ancestors 'none'` and `X-Frame-Options: DENY`.

### Forms, CSRF, and outbound data (CWE-352, CWE-200)

- The contact form may send its fields only to the configured Formspree endpoint.
- No contact-form field value may be sent to analytics, logging, or a third-party endpoint other than Formspree.
- `NEXT_PUBLIC_*` variables are public configuration only. Secrets must never be placed in them.
- `form-action` must remain restricted to `'self'` and `https://formspree.io`.

### Command execution and terminal simulation (CWE-78)

- The terminal must remain a fixed client-side command registry. It must never execute shell commands, evaluate arbitrary input as code, open sockets, or contact a remote shell.
- Educational attack simulations remain static output; adding a real exploit execution path to the browser application is out of scope.

### Path traversal and filesystem access (CWE-22)

- Markdown route handlers must use fixed paths or a strict allowlist. Request input must never be concatenated into a filesystem path.
- Build-time file reads/writes must remain limited to checked-in research document names in `next.config.js`.

### Secrets and credentials (CWE-798)

- No private keys, tokens, passwords, or live credentials belong in the repository.
- Public endpoint ids such as the Formspree form id are configuration, not secrets, but must not be treated as protection against spam or abuse.
- Secscan secrets rules apply to documentation and test files as well as source.

### CI/CD and dependency supply chain (CWE-494, CWE-829)

- GitHub Actions and reusable workflows are pinned to full commit SHAs.
- Workflows use the narrowest practical token permissions; the secscan job requires only `contents: read`.
- `pull_request_target` must not run contributor-controlled code with base-repository privileges.
- Dependencies are locked in `package-lock.json` and installed with `npm ci` in CI.
- `npm audit --audit-level=high` remains a gate. Dependency advisories are reviewed in the context of this site's browser/build-time exposure.
- The estate `secscan` workflow runs on pushes and pull requests. It fails on low severity or higher as configured in `.security/secscan.json`.

### Content integrity and research pipeline (CWE-94)

- Research compilation failures fail the build rather than serving stale output.
- `rehype-sanitize` remains in the pipeline before HTML stringification.
- Post-processing of generated HTML must add only static structural markup; it must not reintroduce unsanitized source HTML.

## Existing controls

- Per-request CSP nonce in `src/middleware.ts` with strict script policy and a homepage-only WebAssembly compilation allowance for the Glassen hero.
- Static security headers in `next.config.js`: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- Sanitized build-time research compilation with `rehype-sanitize`.
- Locked npm dependencies and weekly Dependabot coverage for npm and GitHub Actions.
- `npm audit --audit-level=high` in CI.
- Estate `secscan` in CI, with portable local usage documented in `SECURITY.md`.
- Inline scan suppressions require a reason. The current suppression is for an educational kernel-exploit string rendered as text, not executed.

## Accepted risks and exclusions

There are no accepted security risks and no secscan baseline entries.

Excluded or inherently third-party controlled:

- The security posture of GitHub, Vercel, Formspree, Google Analytics, npm, and visitors' own devices.
- Abuse or misuse of already-public offensive-security educational material outside this application.
- Spam delivered through a public contact form beyond the practical controls offered by Formspree and endpoint design.
- Historical material under `docs/archive/` as a statement of current controls; current code and current maintainer documents take precedence.

These exclusions do not excuse repository-controlled defects in the excluded areas.

## Review trigger

Review this threat model when adding an API route, authentication, a database, server-side user input, a new external integration, a new browser WebAssembly use, a new deployment target, or a workflow that handles secrets or contributor-controlled code.
