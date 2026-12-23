# Security policy and controls

This repository is the public Azrael Security portfolio. It is a static-content Next.js site with browser interactivity, compiled research documents, a contact-form integration, and no application database or authenticated user area.

The deployed site is the operator's portfolio, but the project is maintained for external review and adoption. Security findings are not deprioritized merely because the operator is the primary publisher.

The repository threat model is in [docs/THREAT-MODEL.md](docs/THREAT-MODEL.md).

## Reporting a vulnerability

Please do not open a public issue for a vulnerability. Report it privately through **Security > Report a vulnerability** on [CR1MS0N-Operator/azrael-security](https://github.com/CR1MS0N-Operator/azrael-security/security), or use the contact route on the site when advisory access is unavailable.

Include:

- affected URL or source file
- reproduction steps and impact
- whether exploitability requires a browser, dependency, deployment setting, or repository write access
- any proof-of-concept material that is safe to share

Reports are triaged as time permits. There is no formal bug bounty or guaranteed response-time commitment.

## Supported versions

Only the `main` branch and the deployed Vercel site are supported. Old branches, archived reports, and historical screenshots are not maintained as supported versions.

## Deterministic security scan

This repository is scanned by the estate's `secscan` Go CLI through the reusable workflow in `CR1MS0N-Operator/.github`. The scan is deterministic: the same tree and scanner commit produce the same report locally, in CI, and in any agent harness that runs the binary.

Repository configuration lives in [`.security/secscan.json`](.security/secscan.json):

- `fail_on` is `low`.
- Documentation and tests keep secscan's default scope: secrets rules still scan them, while exploit examples in security research prose are not treated as shipped behaviour.
- There is no baseline and there are no accepted risks.
- Inline suppressions require a reason. The current suppression covers an educational kernel-exploit path rendered as text, not executed.

CI invokes the reusable workflow and builds the scanner at the pinned commit recorded in [`.github/workflows/security.yml`](.github/workflows/security.yml). For a byte-comparable local scan, build secscan from that same commit:

```bash
secscan_ref=$(awk '/secscan-ref:/ { print $2; exit }' .github/workflows/security.yml)
secscan_src=$(mktemp -d)
git clone https://github.com/CR1MS0N-Operator/.github "$secscan_src/src"
git -C "$secscan_src/src" checkout "$secscan_ref"
(cd "$secscan_src/src/secscan" && GOWORK=off go build -trimpath -o "$secscan_src/secscan" ./cmd/secscan)
"$secscan_src/secscan" scan .
```

See [the upstream secscan documentation](https://github.com/CR1MS0N-Operator/.github/blob/main/docs/security-scanning.md) for report formats, rule details, suppression syntax, and the portable agent skill.

## Implemented browser controls

### Content Security Policy

`src/middleware.ts` creates a fresh nonce per request. The baseline Content Security Policy is:

```text
default-src 'self';
script-src 'self' 'nonce-<random>' 'strict-dynamic' https://www.googletagmanager.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
font-src 'self';
connect-src 'self' https://formspree.io https://www.google-analytics.com;
media-src 'self';
base-uri 'none';
frame-ancestors 'none';
form-action 'self' https://formspree.io;
object-src 'none';
upgrade-insecure-requests
```

On the exact homepage path `/`, the middleware inserts `'wasm-unsafe-eval'` immediately after `'strict-dynamic'` in `script-src` so the Glassen hero can compile its WebAssembly optics core. Other routes omit that source expression.

Important details:

- The nonce is generated with `crypto.randomUUID` on every matched request.
- `script-src` does **not** include the exact `'unsafe-inline'` or `'unsafe-eval'` keywords on any route.
- `'wasm-unsafe-eval'` permits WebAssembly compilation and execution; it is not JavaScript `eval` permission. It is present only on `/` because the Glassen hero needs it, and non-homepage routes omit it.
- `unsafe-inline` remains in `style-src` because Next/React runtime styling uses inline styles.
- The middleware skips `_next/static`, `_next/image`, favicon requests, and prefetch requests.

### Other headers

`next.config.js` adds:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

The CSP `frame-ancestors 'none'` and XFO are intentionally redundant for older browser behavior.

## HTML and script injection boundaries

Research Markdown is checked into `src/content/research/` and compiled during `next.config.js` load with unified/remark-gfm, sanitized with `rehype-sanitize`, and written as build-generated HTML. The resulting trusted, sanitized HTML is inserted with `dangerouslySetInnerHTML` on the compiled report pages.

This means the accurate boundary is:

- trusted, checked-in Markdown -> deterministic build output -> sanitized HTML -> inserted as HTML
- no visitor-supplied Markdown or HTML input is accepted by the site
- dangerous URL schemes such as `javascript:` and embedded script/event-handler markup are removed rather than rendered
- compilation errors fail the build
- React otherwise escapes ordinary rendered content by default

Documentation claiming that the site never uses `dangerouslySetInnerHTML` is outdated; the precise claim is that it is confined to build-generated, sanitized research HTML.

## Forms and external services

### Formspree

The `/contact` form posts directly to Formspree using `FormData` and an `Accept: application/json` header. `NEXT_PUBLIC_FORMSPREE_ID` can configure the endpoint; a fallback endpoint is compiled into the site when the variable is absent. Submitted message content leaves the site and is processed by Formspree.

The Formspree form id is public configuration, not a credential. It must not be treated as a spam or abuse control by itself.

### Google Analytics

Google Analytics is included only when `NEXT_PUBLIC_GA_ID` is configured. The CSP permits the Google tag host and analytics endpoint required by that integration. Contact-form field values are not sent to Google Analytics by this repository.

### GitHub

There is no active client-side GitHub statistics integration. GitHub links are ordinary outbound links.

## Terminal security model

The homepage terminal is an xterm.js presentation component. It executes a fixed local command registry in the browser. It cannot open sockets, execute host commands, read local files, or contact a remote shell. Its attack simulations are static educational output.

## Dependency and CI controls

- Dependencies are locked with `package-lock.json`.
- `npm ci` is used in CI.
- GitHub Actions runs `npm audit --audit-level=high`.
- The estate `secscan` reusable workflow runs on pushes and pull requests.
- A separate build workflow validates `npm run build` on Node 26.
- GitHub Actions workflows and reusable workflow callers are pinned to full commit SHAs.
- Dependabot monitors npm and GitHub Actions dependencies weekly.

`npm audit` is a gate, not proof that all vulnerabilities are absent. Review dependency advisories in context because this site ships browser code and build tooling rather than a long-lived Node server application.

## Operational guidance

- Never commit real credentials, tokens, exploit material targeting third parties, or private victim data.
- Use RFC 5737 documentation addresses such as `192.0.2.0/24`, `198.51.100.0/24`, and `203.0.113.0/24` in examples.
- Treat research documents as defensive/educational publications; do not add instructions intended for unauthorized access.
- Keep security-header changes synchronized across middleware, the threat model, deployment documentation, and this file.
- Do not add a secscan baseline entry unless the repository owner explicitly accepts the risk. There are no accepted risks today.
