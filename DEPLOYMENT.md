# Deployment guide

This is the current deployment reference for the Azrael Security portfolio. Older launch-checklist material that described a pre-production placeholder state has been replaced.

## Production target

- **Platform:** Vercel
- **Repository:** `CR1MS0N-Operator/azrael-security`
- **Branch:** `main`
- **Production hostname used in metadata:** `https://azraelsecurity.vercel.app`
- **Build command:** `npm run build`
- **Install command:** `npm ci`
- **Node.js:** 26.x (also declared in `package.json`)

No database, cron worker, serverless secret store, or separate backend service is required by this repository.

## Environment variables

Copy `.env.example` to `.env.local` for local development or configure the same variables in Vercel:

| Variable | Required? | Current use |
|---|---:|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Optional | Selects the Formspree form endpoint. A fallback endpoint is compiled in when absent. |
| `NEXT_PUBLIC_GA_ID` | Optional | Enables Google Analytics scripts. Omit it to disable analytics. |
| `NEXT_PUBLIC_BASE_URL` | Optional | Overrides the canonical metadata base URL. |

The site builds with none of these variables set. Configure them before treating form delivery, analytics, or canonical-domain behavior as production-verified.

## Deploying to Vercel

1. Import or open the `azrael-security` project in Vercel.
2. Confirm the framework preset is **Next.js**.
3. Set Node.js to **26.x** if the project settings expose a runtime selection.
4. Use `npm ci` for install and `npm run build` for build. The defaults normally infer both from the repository.
5. Add any needed environment variables for Production and Preview.
6. Deploy `main`.

The research compiler runs while `next.config.js` loads. A Markdown compilation error is a build failure, so Vercel should not publish a partial research page.

## GitHub Actions checks

Pull requests and pushes are covered by these workflows:

- **Build:** Node 26, `npm ci --no-audit --no-fund`, `npm run build`
- **Security:** estate `secscan` reusable workflow, plus Node 26 `npm ci` and `npm audit --audit-level=high`
- **Commitlint:** shared conventional-commit validation

A green build is the primary portability check for documentation/content work because there is no unit-test suite in this repository.

## Local validation before deployment

```bash
npm ci
npm run build
npm run start
```

Then open `http://localhost:3001` and check the routes most affected by the change. Do not use port 3000 unless you have overridden the scripts; both `dev` and `start` use **3001**.

`npm run lint` is not currently an unattended validation step: the command exists, but there is no committed ESLint configuration and `next lint` enters interactive setup on a fresh checkout.

## Post-deployment smoke checks

Verify these items on the deployed site after a production deployment:

1. `/` loads with the crimson editorial design and Glassen morphing-emblem hero; repeat visits within five minutes skip the cinematic intro.
2. The navigation exposes Research, Projects, About, and Contact. There is no Services page.
3. `/projects` shows the MITRE matrix with **5 total / 5 full / 0 partial / 100% coverage**.
4. Selecting a technique opens a modal naming **Lant3rn** coverage.
5. The homepage terminal starts only after selecting **Launch interactive terminal**; `attack-sim` lists five techniques including `lateral-movement`.
6. `/research/publications.json` returns the machine-readable two-publication catalog.
7. `/research/container-boundaries/paper.md` and `/research/stacksmash-re-2/writeup.md` return `text/markdown`.
8. `/projects/aclguard` redirects to `/projects/lant3rn`.
9. The contact form posts to Formspree if `NEXT_PUBLIC_FORMSPREE_ID` or the fallback endpoint is intended for use.
10. Browser response headers include the nonce-based CSP and static security headers; `/` includes `'wasm-unsafe-eval'` in `script-src`, while non-homepage HTML routes such as `/projects` omit it.

## Media deployment notes

The active video files are already committed under `public/videos/`:

| File | Dimensions | Duration | Approximate size |
|---|---|---:|---:|
| `homepage.mp4` | 1920x1080 | 8 s | 1.1 MiB |
| `sunrise.mp4` | 1920x1080 | 10 s | 1.4 MiB |
| `sunset.mp4` | 1920x1080 | 12 s | 1.9 MiB |

They total about 4.5 MiB at repository precision, not the older documented 9.7 MB. Files under `public/videos/optimized/` are alternates/derivatives, not the primary sources referenced by the active components.

## Rollback and troubleshooting

- **Rollback:** redeploy the previous good Vercel deployment or revert the offending merge on `main`.
- **Build fails in research compilation:** inspect the Markdown/compiler error; fix the source document or compiler configuration before retrying.
- **Videos do not play:** confirm the files exist in `public/videos/`, browser autoplay rules are satisfied (the videos are muted), and reduced-motion or intro state is not intentionally preventing playback.
- **Contact form fails:** verify the Formspree endpoint in the deployed environment and check Formspree dashboard/spam settings.
- **Analytics missing:** verify `NEXT_PUBLIC_GA_ID` is present in that Vercel environment; it is intentionally absent otherwise.
- **Security headers differ:** inspect `src/middleware.ts` first. Vercel response transforms can obscure whether middleware ran.

## Scope caution

Utility scripts in `scripts/` are operator helpers rather than deployed application code, and some assume old local paths. Do not treat the presence of a file as evidence that it is deployed behavior. Validate user-facing behavior against `src/app/` composition and the deployed site.
