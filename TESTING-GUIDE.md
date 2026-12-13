# Testing guide

There is no automated unit or end-to-end test suite in this repository. Validation is a production build plus focused manual checks. This guide reflects the current crimson Azrael Security site.

## 1. Automated validation

```bash
npm ci
npm run build
npm run start
```

Open `http://localhost:3001`. Both development and production scripts use port **3001**.

A successful build is the required baseline. Do not run `npm run lint` as a silent gate on a fresh checkout: no ESLint configuration is committed, so `next lint` can enter interactive setup.

## 2. Homepage smoke test

### First visit

1. Open `/` in a fresh profile or clear site storage.
2. The cinematic intro should play for about five seconds: crimson AZRAEL/SECURITY type, sunrise/sunset imagery, and the wing mark docking into the header.
3. **Skip intro** and Escape should both end it immediately.
4. After completion, the world backdrop video may begin; it is muted and should not overlap the footer.
5. The hero should show the Glassen/WebGL2 morphing glass emblem sequence cycling through a shield, crossed daggers, Azrael wings, a cyber lock, and the CR1MS0N wordmark. When WebGL2 is available and reduced motion is off, loading `/` should fetch `/glassen/goo_core_bg.wasm`.

### Repeat and reduced-motion behavior

- Reload within the same session: the intro should be skipped.
- Reload in a new session but within five minutes: `localStorage.introLastSeen` should skip it.
- Emulate `prefers-reduced-motion: reduce`: intro and enhanced scroll scenes should not force animation, and the hero should render the static shield/CR1MS0N canvas fallback rather than the morphing Glassen sequence.
- Narrow and short desktop windows should use normal document flow. The enhanced pinned/horizontal scenes require at least 1024x900, a fine pointer, and no reduced-motion preference.

### Homepage sections

Confirm this order and content:

1. Hero / world backdrop and glass-emblem sequence
2. LayerDive layer narrative
3. Project reel
4. Research rows
5. Certificate cards
6. Interactive terminal invitation
7. Footer contact call-to-action

The navigation should contain Research, Projects, About, Contact, and the Index dialog trigger. There is no Services destination.

## 3. Interactive terminal test

1. Scroll to **Your shell. A different perspective.**
2. Select **Launch interactive terminal**.
3. Verify the prompt is `guest@azrael-security:~$`.
4. Run `help`; compare the visible list with `docs/TERMINAL-COMMANDS.md`.
5. Run `attack-sim`; it should list five simulations: `kerberoast`, `golden-ticket`, `as-rep-roast`, `dcsync`, and `lateral-movement`.
6. Run `attack-sim as-rep-roast`; output should be a browser-only simulation with detection opportunities.
7. Press Tab after a partial command; completion should appear.
8. Press ArrowUp/ArrowDown; history should move through entered commands.
9. Press Escape; keyboard focus should leave xterm and land on the site continuation link.

Expected registry size is 21 command names. `telnet` and `man` should produce unknown-command handling because they are not implemented.

## 4. MITRE matrix test

On `/projects`:

- Summary cards should read **5 Total Techniques**, **5 Fully Automated**, **0 Partial Coverage**, and **100% Coverage Rate**.
- The matrix should include Discovery and Credential Access sections.
- Technique cards should include T1087.002, T1558.003, T1558.004, T1003.006, and T1558.001.
- Selecting T1087.002 opens a modal headed **Account Discovery: Domain Account**.
- Tool coverage in the modal should say **Lant3rn**, not ACLGuard.
- The **View on MITRE ATT&CK** link should point to the corresponding attack.mitre.org technique.
- Escape, the close button, or backdrop interaction should dismiss the modal according to the component implementation.

## 5. Research publication checks

Verify these routes:

| Route | Expected result |
|---|---|
| `/research` | Research library with publication rows/cards |
| `/research/publications.json` | JSON catalog containing exactly two publications |
| `/research/container-boundaries` | Executive report page |
| `/research/container-boundaries/paper` | Compiled HTML paper |
| `/research/container-boundaries/paper.md` | Raw Markdown response |
| `/research/stacksmash-re-2` | Executive report page |
| `/research/stacksmash-re-2/writeup` | Compiled HTML writeup |
| `/research/stacksmash-re-2/writeup.md` | Raw Markdown response |
| `/research/stacksmash-re-1/notes` | Compiled HTML notes |

For compiled reports, confirm tables are horizontally scrollable and figure captions are readable. Build failure is expected if Markdown compilation fails.

## 6. Navigation and redirect checks

- `/projects/aclguard` -> `/projects/lant3rn`
- `/research/evasive-c2-implants` -> `/research/stacksmash-re-2`
- `/services` and `/tools` are not valid site routes
- Research, project, about, and contact links in the footer use the active routes
- The Index dialog exposes the active section map and can be closed with Escape

## 7. Contact and integrations

Without Formspree configuration, do not treat end-to-end delivery as verified. To test the real form:

1. Configure `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local` or rely on the intentional fallback endpoint if appropriate.
2. Restart the server.
3. Submit a harmless test message.
4. Confirm the UI success/error state and the Formspree dashboard.

Google Analytics should appear only when `NEXT_PUBLIC_GA_ID` is configured. There is no active GitHub statistics widget to test.

## 8. Responsive and accessibility checks

Use browser device emulation for at least mobile portrait, tablet, and desktop:

- navigation remains reachable and the mobile menu button stays on screen
- project/research detail pages render one primary title
- contact cards and certificate content wrap without clipping
- tables in compiled research can be scrolled horizontally
- keyboard focus is visible
- the skip link appears on initial Tab focus
- videos are muted and expose pause/play where implemented
- reduced-motion users are not trapped in the intro or pinned scenes

## 9. Security spot checks

In browser developer tools or with `curl -I`, verify:

- a `Content-Security-Policy` response header exists on HTML routes
- the script nonce changes between requests
- `/` includes `'wasm-unsafe-eval'` in `script-src` for the Glassen WebAssembly core; non-homepage HTML routes such as `/projects` omit it
- `script-src` does not contain the exact `'unsafe-inline'` or `'unsafe-eval'` keywords on any route
- `base-uri 'none'`, `frame-ancestors 'none'`, `object-src 'none'`, and a Formspree-scoped `form-action` are present
- XFO, nosniff, referrer-policy, and permissions-policy headers are present
- `secscan scan .` exits 0 with no unsuppressed findings

Do not paste real contact data, tokens, or private report content into public test artifacts.

## 10. Documentation screenshot checks

The README screenshots under `public/screenshots/` should match current UI:

- `homepage-terminal.png`: crimson terminal section, guest prompt, 21-command help output
- `mitre-matrix.png`: 5/5/0/100% matrix summary
- `mitre-technique-detail.png`: T1087.002 modal with Lant3rn coverage

When UI changes alter these elements, recapture all affected screenshots rather than editing images by hand.
