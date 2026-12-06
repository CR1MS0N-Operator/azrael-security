# Security policy and controls

This repository is the public Azrael Security portfolio. It is a static-content Next.js site with browser interactivity, compiled research documents, a contact-form integration, and no application database or authenticated user area.

## Reporting a vulnerability

Please do not open a public issue for a vulnerability. Report it privately through GitHub Security Advisories for `CR1MS0N-Operator/azrael-security`, or use the contact route on the site when advisory access is unavailable.

Include:

- affected URL or source file
- reproduction steps and impact
- whether exploitability requires a browser, dependency, deployment setting, or repository write access
- any proof-of-concept material that is safe to share

Reports are triaged as time permits. Because this is a personal portfolio rather than a multi-user service, there is no formal bug bounty or guaranteed response-time commitment.

## Supported versions

Only the `main` branch and the deployed Vercel site are supported. Old branches, archived reports, and historical screenshots are not maintained as supported versions.

## Implemented browser controls

### Content Security Policy

`src/middleware.ts` creates a fresh nonce per request and emits a Content Security Policy equivalent to:

```text
default-src 'self';
script-src 'self' 'nonce-<random>' 'strict-dynamic' https://www.googletagmanager.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
font-src 'self';
connect-src 'self' https://api.github.com https://formspree.io https://www.google-analytics.com;
media-src 'self';
base-uri 'none';
frame-ancestors 'none';
form-action 'self' https://formspree.io;
object-src 'none';
upgrade-insecure-requests
```

Important details:

- The nonce is generated with `crypto.getRandomValues` on every matched request.
- `script-src` does **not** include `unsafe-inline` or `unsafe-eval`.
- `unsafe-inline` remains in `style-src` because Next/React runtime styling uses inline styles.
- `https://api.github.com` is still present in `connect-src`, but the active site does not currently make a GitHub API call. It is legacy compatibility rather than a functioning integration.
- The middleware skips `_next/static`, `_next/image`, favicon requests, and prefetch requests.

### Other headers

`next.config.js` adds:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

The CSP `frame-ancestors 'none'` and XFO are intentionally redundant for older browser behavior.

## HTML and script injection boundaries

Research Markdown is checked into `src/content/research/` and compiled during `next.config.js` load with unified/remark-gfm. The resulting trusted build-generated HTML is inserted with `dangerouslySetInnerHTML` on the compiled report pages.

This means the accurate boundary is:

- trusted, checked-in Markdown -> deterministic build output -> inserted as HTML
- no visitor-supplied Markdown or HTML input is accepted by the site
- compilation errors fail the build
- React otherwise escapes ordinary rendered content by default

Documentation claiming that the site never uses `dangerouslySetInnerHTML` is outdated; the precise claim is that it is confined to trusted compiled research HTML.

## Forms and external services

### Formspree

The `/contact` form posts directly to Formspree using `FormData` and an `Accept: application/json` header. `NEXT_PUBLIC_FORMSPREE_ID` can configure the endpoint; a fallback endpoint is compiled into the site when the variable is absent. Submitted message content leaves the site and is processed by Formspree.

### Google Analytics

Google Analytics is included only when `NEXT_PUBLIC_GA_ID` is configured. The CSP permits the Google tag host and analytics endpoint required by that integration.

### GitHub

There is no active client-side GitHub statistics integration. GitHub links are ordinary outbound links.

## Terminal security model

The homepage terminal is an xterm.js presentation component. It executes a fixed local command registry in the browser. It cannot open sockets, execute host commands, read local files, or contact a remote shell. Its attack simulations are static educational output.

## Dependency and CI controls

- Dependencies are locked with `package-lock.json`.
- `npm ci` is used in CI.
- GitHub Actions runs `npm audit --audit-level=high`.
- A separate build workflow validates `npm run build` on Node 26.
- GitHub Actions workflows are pinned to commit SHAs where applicable.
- Dependabot monitors npm and GitHub Actions dependencies weekly.

`npm audit` is a gate, not proof that all vulnerabilities are absent. Review dependency advisories in context because this site ships browser code and build tooling rather than a long-lived Node server application.

## Operational guidance

- Never commit real credentials, tokens, exploit material targeting third parties, or private victim data.
- Use RFC 5737 documentation addresses such as `192.0.2.0/24`, `198.51.100.0/24`, and `203.0.113.0/24` in examples.
- Treat research documents as defensive/educational publications; do not add instructions intended for unauthorized access.
- Keep security-header changes synchronized across middleware, deployment documentation, and this file.
