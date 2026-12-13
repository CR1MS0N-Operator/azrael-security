# Performance notes

This document records the current performance shape of the Azrael Security portfolio and the practices that matter when changing it. It replaces older budget tables written before the crimson redesign and nonce-CSP architecture.

## Current build snapshot

Measured locally on 2026-12-13 with Next.js 15.5.29 and Node 26:

- production build: passing
- generated routes: 19
- shared first-load JavaScript: **103 kB**
- homepage route JavaScript: **20.3 kB**
- homepage first-load JavaScript: **164 kB**
- middleware: **34.5 kB**
- only `/research/publications.json` is statically generated in the build table; nonce middleware causes most HTML routes to be server-rendered on demand

These are diagnostic numbers from `next build`, not Lighthouse scores. Re-measure after dependency, layout, font, media, or middleware changes.

## Media footprint

Active primary videos in `public/videos/`:

| File | Dimensions | Duration | Approximate size |
|---|---|---:|---:|
| `homepage.mp4` | 1920x1080 | 8 s | 1.1 MiB |
| `sunrise.mp4` | 1920x1080 | 10 s | 1.4 MiB |
| `sunset.mp4` | 1920x1080 | 12 s | 1.9 MiB |

The active primary set totals about **4.5 MiB**. This corrects the older 9.7 MB documentation and the older claims that `sunrise.mp4` or `sunset.mp4` were multi-megabyte files of 3.4 MB and 4.9 MB.

## Active performance mechanisms

### Rendering and JavaScript

- App Router routes use React Server Components where browser state is not required.
- Client interactivity is concentrated in the intro, scroll scenes, Glassen hero sequence, terminal, MITRE modal, contact form, analytics loader, and carousels.
- xterm.js is imported dynamically with server-side rendering disabled, keeping the terminal implementation out of the initial server-rendered HTML path.
- Framer Motion is already in the client bundle where used; adding additional animation libraries should be justified.
- The CSP nonce middleware intentionally trades static HTML generation for stronger script policy on most routes.

### Fonts and images

- The design uses locally hosted/preloaded font assets rather than runtime Google Fonts.
- Next/image is used in active certificate/profile contexts where appropriate.
- Public imagery should be sized close to its rendered dimensions; avoid dropping multi-megabyte originals into `public/` when a compressed derivative works.

### Video behavior

- Videos are muted and declaratively controlled; autoplay-sensitive playback is handled in client effects.
- Homepage world playback is deferred until intro completion.
- Playback pauses or is avoided for hidden/offscreen/error/reduced-motion states as implemented.
- Fallback poster/gradient rendering prevents a failed video from blocking content.

### Glass hero assets

- `next.config.js` copies Glassen's roughly 46 KiB `goo_core_bg.wasm` optics core into `public/glassen/` while the config loads.
- The component performs its capability checks in the browser after hydration. Browsers without WebGL2 do not initialize the WebGL glass surface; reduced-motion visitors receive the static canvas fallback as the visual path. When the enhanced sequence is used, the browser dynamically imports `glassen` and fetches the copied WASM core during hero initialization.

### Research content

- Research Markdown is compiled when `next.config.js` loads, not converted repeatedly in the browser.
- Compilation failures fail the build.
- Raw Markdown route handlers are dynamic but small and infrequently used.
- `/research/publications.json` is statically generated.

## Practical budgets

Use these as review triggers rather than immutable claims:

| Area | Trigger for scrutiny |
|---|---:|
| Shared first-load JS | growth beyond ~120 kB without a clear dependency reduction elsewhere |
| Homepage first-load JS | growth beyond ~180 kB without a corresponding feature need |
| Active primary video total | growth beyond ~6 MiB |
| Individual image used above the fold | larger than ~500 KiB without strong visual justification |
| New runtime dependency | requires explicit justification in the PR |

If a change exceeds a trigger, measure and explain the tradeoff. These triggers are intentionally close to the current measured footprint so regressions are visible.

## What not to optimize blindly

- Do not remove the nonce CSP merely to recover static HTML generation without a security decision.
- Do not replace xterm.js with a custom terminal unless behavior, accessibility, and maintenance cost are measured.
- Do not strip reduced-motion handling as a performance optimization.
- Do not optimize inactive files as if they affect the production bundle; first verify whether they are imported by the active route tree.
- Do not cite Lighthouse CI as an implemented control; it is not currently configured in this repository.

## Measuring changes

Minimum workflow:

```bash
npm ci
npm run build
```

Record changed route sizes from the build table. For UI/media changes, also test in a browser with network throttling and device emulation. When a performance claim matters, include the measurement method and date in the PR rather than copying old numbers forward.

## Historical documents

`docs/archive/PERFORMANCE-OPTIMIZATION-REPORT.md` and `docs/archive/COMPREHENSIVE-QA-REPORT.md` are point-in-time artifacts. They may explain why decisions were made, but their route counts, bundle figures, screenshots, browser-support statements, and completion percentages are not current truth.
